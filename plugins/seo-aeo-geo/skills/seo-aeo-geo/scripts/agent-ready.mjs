#!/usr/bin/env node
/**
 * agent-ready.mjs: a local agent-readiness scan. No dependencies, Node 20+.
 *
 * Runs the same checks as Cloudflare's Is It Agent Ready (isitagentready.com),
 * with the same check ids and statuses, from this machine. That means it works
 * where the hosted scanner cannot reach: localhost, preview deployments and
 * staging. It also runs three checks the hosted scanner does not: which bots
 * robots.txt turns away, what each agent's user agent actually gets served,
 * and discovery routes that answer 200 with the HTML page (a soft 404).
 *
 *   node agent-ready.mjs <url>                      readable report
 *   node agent-ready.mjs <url> --json               JSON (same grouping as the hosted API)
 *   node agent-ready.mjs <url> --plan               markdown fix list for what failed
 *   node agent-ready.mjs <url> --remote             also run the hosted scan and diff the two
 *   node agent-ready.mjs <url> --page /pricing      fetch-as-agent test on more pages (repeatable)
 *   node agent-ready.mjs <url> --min-level 3        exit 1 below that level (for CI)
 *   node agent-ready.mjs <url> --min-score 50       exit 1 below that score (for CI)
 *   node agent-ready.mjs <url> --site-type content  score the seven foundation checks only
 *   node agent-ready.mjs <url> --out scan.json      also write the JSON to a file
 *   --signals search=yes,ai-input=yes,ai-train=no   override POLICY.signals for this run
 *   --no-dns                                        skip the DNS-AID lookup
 *
 * Two readings, both Cloudflare's. The SCORE (0 to 100) is the share of scored
 * checks that pass: twelve by default, seven for a content site. Cloudflare
 * shows it on its page but not in its API and publishes no formula, so it was
 * measured there (6 of 12 reads 50, 4 of 12 reads 33). The LEVEL (0 to 5) is
 * cumulative: each needs every level below it. Zine's MCP server
 * (https://tryzine.ai/mcp, tool check_agent_readiness) returns both by the
 * same rules for a public URL.
 *
 * The hosted scan stays the score of record for a production URL. This script
 * is the fast loop: scan, fix, rescan, before anything is deployed. Level rules
 * and pass criteria follow https://isitagentready.com/llms-full.txt as read on
 * 2026-12-02; --remote shows any check where the two disagree.
 */
import { writeFileSync } from 'node:fs';

// ── Policy: the publisher's choices. The fix plan is generated from this. ────
// These are decisions, not facts. Change them here, or per run with --signals.
const POLICY = {
  // Content-Signal values for robots.txt (contentsignals.org).
  //   search   = may appear in search results and AI answers with a link
  //   ai-input = an assistant may read the page to answer a live question
  //   ai-train = may be used to train models
  signals: { search: 'yes', 'ai-input': 'yes', 'ai-train': 'yes' },
  // Training crawlers to turn away in robots.txt, e.g. ['GPTBot', 'CCBot'].
  // Blocking these does not affect whether a site shows up in AI answers.
  blockTraining: [],
};

// ── Arguments ───────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
const opts = (name) => args.flatMap((a, i) => (a === `--${name}` ? [args[i + 1]] : []));

if (!args[0] || args[0].startsWith('--')) {
  console.error('Usage: node agent-ready.mjs <url> [--json] [--plan] [--remote] [--page /path] [--site-type all|content] [--min-level N] [--min-score N]');
  process.exit(2);
}
const start = new URL(/^https?:\/\//i.test(args[0]) ? args[0] : `https://${args[0]}`);
const origin = start.origin;
const host = start.hostname;
const isPrivate =
  /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?$)/.test(host) ||
  /\.(localhost|test|local|internal)$/.test(host);
if (opt('signals')) {
  POLICY.signals = Object.fromEntries(opt('signals').split(',').map((pair) => pair.trim().split('=')));
}

// ── HTTP ────────────────────────────────────────────────────────────────────
const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

async function get(path, headers = {}) {
  const url = new URL(path, origin).href;
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': BROWSER_UA, accept: '*/*', ...headers },
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    });
    const text = await res.text();
    return {
      url,
      finalUrl: res.url,
      status: res.status,
      ok: res.ok,
      type: (res.headers.get('content-type') || '').toLowerCase(),
      headers: res.headers,
      text,
    };
  } catch (err) {
    return { url, finalUrl: url, status: 0, ok: false, type: '', headers: new Headers(), text: '', error: err.cause?.code || err.name };
  }
}
const isHtml = (r) => r.type.includes('text/html') || /^\s*<(!doctype|html)/i.test(r.text);
const parseJson = (r) => {
  if (!r.ok || isHtml(r)) return null;
  try {
    return JSON.parse(r.text);
  } catch {
    return null;
  }
};
const result = (status, message, details) => ({ status, message, ...(details ? { details } : {}) });

/** Try each path; pass on the first that returns JSON the validator accepts. */
async function wellKnown(paths, validate, label) {
  let softFallback = null;
  for (const path of paths) {
    const r = await get(path);
    if (r.ok && isHtml(r)) softFallback = path;
    const body = parseJson(r);
    if (body && validate(body)) return result('pass', `${label} found at ${path}`, { path });
    if (body) return result('fail', `${path} exists but is missing required fields`, { path });
  }
  return softFallback
    ? result('fail', `${label} not found. ${softFallback} answers 200 with the HTML page, so agents read a soft 404 as a broken file`, { softFallback })
    : result('fail', `${label} not found`);
}

// ── robots.txt ──────────────────────────────────────────────────────────────
const BOTS = [
  ['OAI-SearchBot', 'search'], ['Claude-SearchBot', 'search'], ['PerplexityBot', 'search'],
  ['Googlebot', 'search'], ['Bingbot', 'search'],
  ['ChatGPT-User', 'user'], ['Claude-User', 'user'], ['Perplexity-User', 'user'], ['meta-externalfetcher', 'user'],
  ['GPTBot', 'training'], ['ClaudeBot', 'training'], ['Google-Extended', 'training'],
  ['Applebot-Extended', 'training'], ['CCBot', 'training'], ['meta-externalagent', 'training'], ['Bytespider', 'training'],
];
const STALE_BOT_NAMES = ['claude-web', 'anthropic-ai'];

function parseRobots(text) {
  const groups = [];
  const sitemaps = [];
  const signals = [];
  let current = null;
  let collecting = false;
  for (const raw of text.split(/\r?\n/)) {
    const match = raw.replace(/#.*$/, '').trim().match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!match) continue;
    const field = match[1].toLowerCase();
    const value = match[2].trim();
    if (field === 'user-agent') {
      if (!current || !collecting) {
        current = { agents: [], rules: [] };
        groups.push(current);
        collecting = true;
      }
      current.agents.push(value.toLowerCase());
    } else if (field === 'allow' || field === 'disallow') {
      if (!current) {
        current = { agents: ['*'], rules: [] };
        groups.push(current);
      }
      collecting = false;
      current.rules.push({ allow: field === 'allow', path: value });
    } else if (field === 'sitemap') sitemaps.push(value);
    else if (field === 'content-signal') signals.push(value);
  }
  return { groups, sitemaps, signals };
}

/** Is this bot allowed to fetch "/"? Its own group wins over "*"; longest rule wins. */
function allowedAtRoot(robots, bot) {
  const name = bot.toLowerCase();
  const own = robots.groups.filter((g) => g.agents.includes(name));
  const groups = own.length ? own : robots.groups.filter((g) => g.agents.includes('*'));
  let best = { allow: true, length: -1 };
  for (const rule of groups.flatMap((g) => g.rules)) {
    if (!rule.path) continue; // "Disallow:" with no path allows everything
    const pattern = rule.path.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\?\$$/, '$');
    if (!new RegExp(`^${pattern}`).test('/')) continue;
    if (rule.path.length > best.length || (rule.path.length === best.length && rule.allow)) {
      best = { allow: rule.allow, length: rule.path.length };
    }
  }
  return { allowed: best.allow, named: own.length > 0 };
}

// ── Link header ─────────────────────────────────────────────────────────────
const AGENT_RELS = new Set(['api-catalog', 'service-desc', 'service-doc', 'service-meta', 'describedby', 'status']);
function parseLinkHeader(value) {
  return [...(value || '').matchAll(/<([^>]*)>([^,<]*)/g)].map(([, href, params]) => ({
    href,
    rels: (params.match(/rel\s*=\s*"?([^";]+)"?/i)?.[1] || '').toLowerCase().split(/\s+/).filter(Boolean),
    type: params.match(/type\s*=\s*"?([^";]+)"?/i)?.[1]?.toLowerCase(),
  }));
}

// ── DNS-AID ─────────────────────────────────────────────────────────────────
async function dnsAid() {
  if (isPrivate) return result('unableToCheck', 'Local or private host. DNS discovery only exists on the production domain');
  if (flag('no-dns')) return result('unableToCheck', 'Skipped (--no-dns)');
  const apex = host.replace(/^www\./, '');
  let unsigned = null;
  for (const name of [`_index._agents.${apex}`, `_a2a._agents.${apex}`, `_mcp._agents.${apex}`]) {
    for (const type of ['SVCB', 'HTTPS']) {
      try {
        const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${name}&type=${type}&do=1`, {
          headers: { accept: 'application/dns-json' },
          signal: AbortSignal.timeout(8000),
        });
        const body = await res.json();
        if (!body.Answer?.length) continue;
        if (body.AD) return result('pass', `DNSSEC-validated ${type} record at ${name}`, { name, type });
        unsigned = name;
      } catch {
        return result('unableToCheck', 'DNS-over-HTTPS lookup failed');
      }
    }
  }
  return unsigned
    ? result('fail', `Record found at ${unsigned} but the answer is not DNSSEC-validated`)
    : result('fail', 'No DNS-AID records under _agents');
}

// ── The scan ────────────────────────────────────────────────────────────────
const FETCH_AS = ['ChatGPT-User', 'OAI-SearchBot', 'GPTBot', 'Claude-User', 'Claude-SearchBot', 'ClaudeBot', 'Perplexity-User', 'PerplexityBot'];

async function scan() {
  const [home, robotsRes, sitemapRes, markdown] = await Promise.all([
    get(start.pathname || '/'),
    get('/robots.txt'),
    get('/sitemap.xml'),
    get(start.pathname || '/', { accept: 'text/markdown, text/html;q=0.5' }),
  ]);
  if (home.status === 0) {
    console.error(`Could not reach ${origin} (${home.error}). Is the server running?`);
    process.exit(2);
  }

  const robotsOk = robotsRes.ok && !isHtml(robotsRes) && /^\s*user-agent\s*:/im.test(robotsRes.text);
  const robots = parseRobots(robotsOk ? robotsRes.text : '');
  const links = parseLinkHeader(home.headers.get('link'));
  const agentLinks = links.filter((l) => l.rels.some((rel) => AGENT_RELS.has(rel)));
  const aiNamed = BOTS.filter(([bot, kind]) => kind !== 'search' || !/^(Googlebot|Bingbot)$/.test(bot))
    .filter(([bot]) => robots.groups.some((g) => g.agents.includes(bot.toLowerCase())))
    .map(([bot]) => bot);
  const hasWildcard = robots.groups.some((g) => g.agents.includes('*'));
  const markdownOk = markdown.ok && markdown.type.startsWith('text/markdown');

  const checks = { discoverability: {}, contentAccessibility: {}, botAccessControl: {}, discovery: {} };

  // Discoverability
  checks.discoverability.robotsTxt = robotsOk
    ? result('pass', 'robots.txt found with User-agent rules')
    : robotsRes.ok && isHtml(robotsRes)
      ? result('fail', '/robots.txt answers 200 with an HTML page, not a robots file')
      : result('fail', robotsRes.ok ? 'robots.txt has no User-agent directive' : `robots.txt not found (${robotsRes.status || robotsRes.error})`);
  const sitemapXml = sitemapRes.ok && /<(urlset|sitemapindex)[\s>]/i.test(sitemapRes.text);
  checks.discoverability.sitemap = sitemapXml
    ? result('pass', '/sitemap.xml is valid', { inRobots: robots.sitemaps.length > 0 })
    : robots.sitemaps.length
      ? result('pass', `Sitemap directive in robots.txt: ${robots.sitemaps[0]}`)
      : result('fail', 'No /sitemap.xml and no Sitemap directive in robots.txt');
  checks.discoverability.linkHeaders = agentLinks.length
    ? result('pass', `Link header with ${agentLinks.flatMap((l) => l.rels).join(', ')}`, { links: agentLinks })
    : result('fail', links.length ? 'Link header present but with no agent-useful relation (api-catalog, service-desc, service-doc, describedby)' : 'No Link header on the page', { links });
  checks.discoverability.dnsAid = await dnsAid();

  // Content accessibility
  checks.contentAccessibility.markdownNegotiation = markdownOk
    ? result('pass', 'Accept: text/markdown returns text/markdown', {
        varyAccept: /accept/i.test(markdown.headers.get('vary') || ''),
        browserStillGetsHtml: isHtml(home),
        bytes: { html: home.text.length, markdown: markdown.text.length },
      })
    : result('fail', `Accept: text/markdown returns ${markdown.type || 'no content type'}`);
  const search = await get('/.well-known/search?q=test', { accept: 'text/markdown' });
  checks.contentAccessibility.searchForAgents =
    search.ok && search.type.startsWith('text/markdown') && (search.headers.has('accept-query') || /^# Search results for:/m.test(search.text))
      ? result('pass', 'Search for Agents endpoint at /.well-known/search')
      : result('fail', 'No Search for Agents endpoint (informational)');

  // Bot access control
  checks.botAccessControl.robotsTxtAiRules = !robotsOk
    ? result('fail', 'Cannot check AI rules without robots.txt')
    : aiNamed.length || hasWildcard
      ? result('pass', aiNamed.length ? `Rules name ${aiNamed.join(', ')}` : 'Wildcard rules apply to AI crawlers')
      : result('fail', 'robots.txt has no rule that applies to AI crawlers');
  checks.botAccessControl.contentSignals = !robotsOk
    ? result('fail', 'Cannot check Content Signals without robots.txt')
    : robots.signals.some((s) => /(ai-train|search|ai-input)\s*=/i.test(s))
      ? result('pass', `Content-Signal: ${robots.signals[0]}`)
      : result('fail', 'No Content-Signal directive in robots.txt');
  const botAuth = parseJson(await get('/.well-known/http-message-signatures-directory'));
  checks.botAccessControl.webBotAuth = Array.isArray(botAuth?.keys)
    ? result('pass', 'Web Bot Auth key directory found')
    : result('neutral', 'No Web Bot Auth directory (informational: only sites that send bot traffic need one)');

  // Discovery
  const d = checks.discovery;
  [d.mcpServerCard, d.a2aAgentCard, d.agentSkills, d.apiCatalog, d.oauthDiscovery, d.oauthProtectedResource, d.ard] = await Promise.all([
    wellKnown(['/.well-known/mcp/server-card.json', '/.well-known/mcp/server-cards.json', '/.well-known/mcp.json'], (j) => j.serverInfo?.name || j.name, 'MCP Server Card'),
    wellKnown(['/.well-known/agent-card.json'], (j) => j.name && j.version && j.supportedInterfaces, 'A2A Agent Card'),
    wellKnown(['/.well-known/agent-skills/index.json', '/.well-known/skills/index.json'], (j) => Array.isArray(j.skills), 'Agent Skills index'),
    wellKnown(['/.well-known/api-catalog'], (j) => Array.isArray(j.linkset) && j.linkset.length > 0, 'API Catalog'),
    wellKnown(['/.well-known/openid-configuration', '/.well-known/oauth-authorization-server'], (j) => j.issuer && j.token_endpoint, 'OAuth discovery metadata'),
    wellKnown(['/.well-known/oauth-protected-resource'], (j) => j.resource && Array.isArray(j.authorization_servers), 'OAuth Protected Resource metadata'),
    wellKnown(['/.well-known/ai-catalog.json'], (j) => j.specVersion && Array.isArray(j.entries) && j.entries.length > 0, 'ARD manifest'),
  ]);
  const authMd = await get('/auth.md');
  d.authMd =
    authMd.ok && !isHtml(authMd)
      ? d.oauthProtectedResource.status === 'pass'
        ? result('pass', '/auth.md and Protected Resource Metadata found (agent_auth metadata is not verified locally)')
        : result('fail', '/auth.md found but no OAuth Protected Resource Metadata to go with it')
      : result('fail', 'auth.md not found');
  d.webMcp = /modelContext\s*\.\s*registerTool|<form[^>]+\btoolname\s*=/i.test(home.text)
    ? result('pass', 'WebMCP tools declared in the served HTML')
    : result('unableToCheck', 'No WebMCP tools in the served HTML. Tools registered by a script only show in a browser, so use --remote for this check');
  // Poppy 1.0 section 3.1: version, organization, and at least one of agent, apis or web.
  const poppyResponse = await get('/.well-known/poppy.json');
  const poppy = parseJson(poppyResponse);
  const poppyHost = new URL(poppyResponse.finalUrl || origin).host;
  const poppyDomain = poppy?.organization?.domain;
  d.personalAgentProtocol = !poppy
    ? result('fail', 'No Personal Agent Protocol manifest (informational)')
    : !(poppy.protocol_version && poppy.organization?.name && poppyDomain && (poppy.agent || poppy.apis || poppy.web))
      ? result('fail', '/.well-known/poppy.json exists but is missing required fields (informational)')
      : result('pass', String(poppyDomain).toLowerCase() === poppyHost.toLowerCase()
          ? 'Personal Agent Protocol manifest found'
          : `Personal Agent Protocol manifest found, but organization.domain is ${poppyDomain} and this host is ${poppyHost}. Agents discard it unless they match (expected on a preview)`);

  // Beyond the hosted scanner
  const botAccess = robotsOk
    ? BOTS.map(([bot, kind]) => ({ bot, kind, ...allowedAtRoot(robots, bot) }))
    : [];
  const staleNames = STALE_BOT_NAMES.filter((name) => robots.groups.some((g) => g.agents.includes(name)));
  const pages = ['/', ...opts('page')].filter((p, i, all) => p && all.indexOf(p) === i);
  const agentFetch = [];
  for (const page of pages) {
    const browser = await get(page);
    const agents = await Promise.all(
      FETCH_AS.map(async (bot) => {
        const r = await get(page, { 'user-agent': `Mozilla/5.0 (compatible; ${bot}/1.0)` });
        const challenged = /just a moment|attention required|cf-chl|captcha/i.test(r.text.slice(0, 5000));
        const differs = r.status !== browser.status || challenged || (browser.text.length > 500 && r.text.length < browser.text.length * 0.5);
        return { bot, status: r.status || r.error, bytes: r.text.length, differs };
      }),
    );
    agentFetch.push({
      page,
      browser: { status: browser.status, bytes: browser.text.length },
      redirectedTo: new URL(browser.finalUrl).pathname !== new URL(page, origin).pathname ? browser.finalUrl : undefined,
      agents,
    });
  }

  return { checks, extras: { botAccess, staleNames, agentFetch } };
}

// ── Score (0 to 100) ────────────────────────────────────────────────────────
// The checks the score counts, per site type, as Cloudflare counts them. The
// A2A card and the sign-in files decide levels 4 and 5 but are never scored.
const FOUNDATIONS = ['robotsTxt', 'sitemap', 'linkHeaders', 'dnsAid', 'markdownNegotiation', 'robotsTxtAiRules', 'contentSignals'];
const SCORED = {
  all: [...FOUNDATIONS, 'mcpServerCard', 'agentSkills', 'webMcp', 'apiCatalog', 'ard'],
  content: FOUNDATIONS,
};
const SITE_TYPE = opt('site-type') === 'content' ? 'content' : 'all';

/** The share of scored checks that pass. A check this machine could not run counts as not passing. */
function scoreFor(flat, siteType = SITE_TYPE) {
  const ids = SCORED[siteType];
  const passed = ids.filter((id) => flat[id]?.status === 'pass');
  const unchecked = ids.filter((id) => flat[id]?.status === 'unableToCheck');
  return {
    score: Math.round((100 * passed.length) / ids.length),
    siteType,
    scoredPassed: passed.length,
    scoredTotal: ids.length,
    scoredUnchecked: unchecked,
  };
}

// ── Levels (All Checks profile) ─────────────────────────────────────────────
const LEVELS = ['Not Ready', 'Basic Web Presence', 'Bot-Aware', 'Agent-Readable', 'Agent-Integrated', 'Agent-Native'];
const INTEGRATION = ['mcpServerCard', 'a2aAgentCard', 'agentSkills', 'apiCatalog'];
const AUTH = ['oauthDiscovery', 'oauthProtectedResource', 'authMd'];

function scoreLevel(flat) {
  const pass = (id) => flat[id]?.status === 'pass';
  const missing = (ids) => ids.filter((id) => !pass(id));
  const steps = [
    { ok: ['robotsTxt', 'sitemap', 'linkHeaders'].filter(pass).length >= 2, needs: missing(['robotsTxt', 'sitemap', 'linkHeaders']), rule: 'any 2 of 3' },
    { ok: pass('robotsTxtAiRules') && pass('contentSignals'), needs: missing(['robotsTxtAiRules', 'contentSignals']), rule: 'both' },
    { ok: pass('markdownNegotiation'), needs: missing(['markdownNegotiation']), rule: 'required' },
    { ok: INTEGRATION.some(pass), needs: missing(INTEGRATION), rule: 'any 1 of 4' },
    {
      ok: [pass('webBotAuth'), INTEGRATION.every(pass), AUTH.some(pass)].filter(Boolean).length >= 2,
      needs: missing(['webBotAuth', ...INTEGRATION, ...AUTH]),
      rule: '2 of 3: Web Bot Auth, all four integration checks, one auth metadata check',
    },
  ];
  let level = 0;
  while (level < steps.length && steps[level].ok) level++;
  const next = steps[level];
  return {
    level,
    levelName: LEVELS[level],
    nextLevel: next ? { target: level + 1, name: LEVELS[level + 1], rule: next.rule, missing: next.needs } : null,
  };
}

// ── Triage and fixes ────────────────────────────────────────────────────────
// fix-now: public crawl and retrieval, safe on any site.
// only-if-real: describes a capability. Publish it only if the site runs one.
// informational: does not change the level.
const BUCKET = {
  robotsTxt: 'fix-now', sitemap: 'fix-now', linkHeaders: 'fix-now', robotsTxtAiRules: 'fix-now',
  contentSignals: 'fix-now', markdownNegotiation: 'fix-now',
  mcpServerCard: 'only-if-real', a2aAgentCard: 'only-if-real', agentSkills: 'only-if-real', apiCatalog: 'only-if-real',
  oauthDiscovery: 'only-if-real', oauthProtectedResource: 'only-if-real', authMd: 'only-if-real', webMcp: 'only-if-real',
  ard: 'only-if-real', dnsAid: 'only-if-real',
  searchForAgents: 'informational', webBotAuth: 'informational', personalAgentProtocol: 'informational',
};

function robotsBlock() {
  const signals = Object.entries(POLICY.signals).map(([key, value]) => `${key}=${value}`).join(', ');
  return [
    'User-agent: *',
    `Content-Signal: ${signals}`,
    'Allow: /',
    ...POLICY.blockTraining.flatMap((bot) => ['', `User-agent: ${bot}`, 'Disallow: /']),
    '',
    `Sitemap: ${origin}/sitemap.xml`,
  ].join('\n');
}

const GUIDE = 'https://isitagentready.com/.well-known/agent-skills';
const FIX = {
  robotsTxt: () => `Serve /robots.txt as text/plain:\n\n\`\`\`\n${robotsBlock()}\n\`\`\``,
  robotsTxtAiRules: () => 'Covered by the robots.txt block above: the wildcard group applies to AI crawlers. Name a bot only to treat it differently.',
  contentSignals: () => `Add to the \`User-agent: *\` group in robots.txt:\n\n\`\`\`\nContent-Signal: ${Object.entries(POLICY.signals).map(([k, v]) => `${k}=${v}`).join(', ')}\n\`\`\`\n\nThese values come from POLICY in agent-ready.mjs. Confirm them with the site owner before shipping.`,
  sitemap: () => `Generate /sitemap.xml from the site's routes (the framework's own sitemap route, not a hand-written file) and add \`Sitemap: ${origin}/sitemap.xml\` to robots.txt.`,
  linkHeaders: () => `Send a Link response header on the home page that points at something real, for example:\n\n\`\`\`\nLink: </.well-known/api-catalog>; rel="api-catalog", </docs>; rel="service-doc"\n\`\`\`\n\nUse only relations whose target exists. A content site with no API can point \`rel="describedby"\` at its machine-readable description.`,
  markdownNegotiation: () => 'When a request sends `Accept: text/markdown`, answer with `Content-Type: text/markdown` built from the same source as the HTML page. Send `Vary: Accept` on both versions so a cache never serves one in place of the other. Browsers must still get HTML by default. On a Cloudflare zone this is the "Markdown for Agents" setting; elsewhere it is middleware or an edge function.',
};
const GUIDE_SLUG = {
  robotsTxt: 'robots-txt', robotsTxtAiRules: 'ai-rules', contentSignals: 'content-signals', sitemap: 'sitemap',
  linkHeaders: 'link-headers', markdownNegotiation: 'markdown-negotiation', mcpServerCard: 'mcp-server-card',
  a2aAgentCard: 'a2a-agent-card', agentSkills: 'agent-skills', apiCatalog: 'api-catalog', oauthDiscovery: 'oauth-discovery',
  oauthProtectedResource: 'oauth-protected-resource', authMd: 'auth-md', webMcp: 'webmcp', ard: 'ard', dnsAid: 'dns-aid',
};

// ── Output ──────────────────────────────────────────────────────────────────
const flatten = (checks) => Object.assign({}, ...Object.values(checks));

function printReport(report) {
  const flat = flatten(report.checks);
  const line = (id) => `  ${flat[id].status.padEnd(14)}${id.padEnd(24)}${flat[id].message}`;
  const failing = (bucket) => Object.keys(flat).filter((id) => BUCKET[id] === bucket && flat[id].status !== 'pass');
  console.log(`\nAgent readiness, local scan of ${report.url}`);
  console.log(`Score ${report.score} of 100: ${report.scoredPassed} of ${report.scoredTotal} scored checks pass (${report.siteType === 'content' ? 'content site' : 'all checks'})`);
  if (report.scoredUnchecked.length) {
    console.log(`  Could not check here, counted as not passing: ${report.scoredUnchecked.join(', ')}`);
  }
  console.log(`Level ${report.level} of 5: ${report.levelName}`);
  if (report.nextLevel) {
    console.log(`Next: ${report.nextLevel.name} (${report.nextLevel.rule}). Not passing: ${report.nextLevel.missing.join(', ')}`);
  }
  const sections = [
    ['FIX NOW (safe on any site)', failing('fix-now')],
    ['ONLY IF REAL (publish only for a capability the site runs)', failing('only-if-real')],
    ['INFORMATIONAL (does not change the level)', failing('informational')],
    ['PASSING', Object.keys(flat).filter((id) => flat[id].status === 'pass')],
  ];
  for (const [title, ids] of sections) {
    if (ids.length) console.log(`\n${title}\n${ids.map(line).join('\n')}`);
  }

  const { botAccess, staleNames, agentFetch } = report.extras;
  const blocked = botAccess.filter((b) => !b.allowed);
  console.log('\nROBOTS ACCESS (not part of the hosted scan)');
  if (!botAccess.length) console.log('  No robots.txt, so every bot is allowed by default.');
  else if (!blocked.length) console.log('  Every tracked bot may fetch "/".');
  for (const b of blocked) {
    const why = { search: 'drops the site from that engine\'s answers', user: 'refuses a person\'s own assistant', training: 'a publisher choice, no effect on AI answers' }[b.kind];
    console.log(`  blocked  ${b.bot.padEnd(22)}${b.kind.padEnd(10)}${why}`);
  }
  if (staleNames.length) console.log(`  Rules for ${staleNames.join(', ')} match no current crawler.`);

  console.log('\nFETCH AS AGENTS (not part of the hosted scan)');
  for (const row of agentFetch) {
    const odd = row.agents.filter((a) => a.differs);
    console.log(`  ${row.page}  browser ${row.browser.status}, ${row.browser.bytes} bytes${row.redirectedTo ? `, redirected to ${row.redirectedTo}` : ''}`);
    if (!odd.length) console.log('    All 8 agent user agents got the same response as a browser.');
    for (const a of odd) console.log(`    differs  ${a.bot.padEnd(18)}${a.status}, ${a.bytes} bytes`);
    if (odd.length) console.log('    A firewall that verifies bots by IP also turns away this test, so confirm a block in the firewall log before changing rules.');
  }
  console.log('');
}

function printPlan(report) {
  const flat = flatten(report.checks);
  const out = [`# Agent-readiness fix plan for ${report.url}`, '', `Local scan, ${report.scannedAt}. Score ${report.score} of 100 (${report.scoredPassed} of ${report.scoredTotal} checks). Level ${report.level} of 5 (${report.levelName}).`, ''];
  const fixNow = Object.keys(FIX).filter((id) => flat[id].status === 'fail');
  out.push('## Fix now', '');
  if (!fixNow.length) out.push('Nothing. Every crawl and retrieval check passes.', '');
  for (const id of fixNow) {
    out.push(`### ${id}`, '', `Found: ${flat[id].message}`, '', FIX[id](), '');
    if (GUIDE_SLUG[id]) out.push(`Guide: ${GUIDE}/${GUIDE_SLUG[id]}/SKILL.md`, '');
  }
  const ifReal = Object.keys(flat).filter((id) => BUCKET[id] === 'only-if-real' && flat[id].status === 'fail');
  out.push('## Only if the site really has it', '', 'Each of these describes a capability. Skip any the site does not run: a card for a service that does not exist raises the score and misleads every agent that reads it.', '');
  for (const id of ifReal) out.push(`- **${id}**: ${flat[id].message}. Guide: ${GUIDE}/${GUIDE_SLUG[id]}/SKILL.md`);
  out.push('', '## Verify', '', `Rerun \`node agent-ready.mjs ${report.url}\` after each fix. After the deploy, rerun with \`--remote\` on the production URL for the score of record.`, '');
  console.log(out.join('\n'));
}

async function remoteDiff(report) {
  if (isPrivate) {
    console.log('--remote skipped: the hosted scanner cannot reach a local or private host.');
    return;
  }
  const res = await fetch('https://isitagentready.com/api/scan', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ url: report.url }),
    signal: AbortSignal.timeout(90000),
  }).catch((err) => ({ ok: false, status: err.name }));
  if (!res.ok) {
    console.log(`Hosted scan failed (${res.status}). Read https://isitagentready.com/llms.txt in case the API changed.`);
    return;
  }
  const remote = await res.json();
  const local = flatten(report.checks);
  const theirs = flatten(remote.checks);
  // The hosted API returns the level but not the score, so it is worked out
  // here from the hosted checks, by the same rule as the local one.
  const theirScore = scoreFor(theirs, report.siteType);
  console.log(`HOSTED SCAN (score of record): score ${theirScore.score} of 100, level ${remote.level} of 5, ${remote.levelName}. Local scan: score ${report.score}, level ${report.level}.`);
  const differing = Object.keys(theirs).filter((id) => local[id] && local[id].status !== theirs[id].status && local[id].status !== 'unableToCheck');
  if (!differing.length) console.log('  Every check both scanners run agrees.');
  for (const id of differing) console.log(`  differs  ${id.padEnd(24)}local ${local[id].status}, hosted ${theirs[id].status}: ${theirs[id].message}`);
  const unknown = Object.keys(theirs).filter((id) => !local[id] && !remote.checks.commerce?.[id]);
  if (unknown.length) console.log(`  The hosted scanner has checks this script does not know: ${unknown.join(', ')}. Add them here.`);
  console.log('');
}

// ── Main ────────────────────────────────────────────────────────────────────
const { checks, extras } = await scan();
const report = {
  url: start.href,
  scanner: 'local',
  scannedAt: new Date().toISOString(),
  ...scoreFor(flatten(checks)),
  ...scoreLevel(flatten(checks)),
  checks,
  extras,
};
for (const group of Object.values(report.checks)) {
  for (const [id, check] of Object.entries(group)) check.bucket = BUCKET[id];
}
if (opt('out')) writeFileSync(opt('out'), JSON.stringify(report, null, 2));
if (flag('json')) console.log(JSON.stringify(report, null, 2));
else if (flag('plan')) printPlan(report);
else printReport(report);
if (flag('remote')) await remoteDiff(report);
if (opt('min-level') && report.level < Number(opt('min-level'))) {
  console.error(`Level ${report.level} is below the required ${opt('min-level')}.`);
  process.exit(1);
}
if (opt('min-score') && report.score < Number(opt('min-score'))) {
  console.error(`Score ${report.score} is below the required ${opt('min-score')}.`);
  process.exit(1);
}
