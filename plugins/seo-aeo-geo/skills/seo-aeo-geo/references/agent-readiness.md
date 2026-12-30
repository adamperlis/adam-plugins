# Agent readiness for production sites

Use this playbook when auditing with Is It Agent Ready, improving a site's machine-readable surfaces, or verifying that an agent can complete a real product task.

## Establish the baseline

1. Inventory the requested domains and resolve redirects. Score canonical public production sites. Track staging, intentionally private or noindex sites, retired domains, redirect-only aliases, and unreachable hosts separately so the portfolio totals are interpretable.
2. Run the scanner on each canonical URL (see "Run the scanner" below). Record the date, scanner or rules version when available, selected profile, final URL, raw results, and exact check names. Report Content Site and All Checks separately when both exist. Compare like-for-like runs and inspect failures at the underlying endpoint before changing code. Record checks that are inapplicable or outside your control.
3. Measure search visibility separately. Test representative branded and unbranded questions. Record the engine, question, date, claims, source URLs and whether those sources actually support the answer. For category benchmarks, use the same checks and outcome criteria against comparable products. A scanner percentage measures the checks in that run. Category leadership and AI citation visibility require their own evidence. [Scanner](https://isitagentready.com/) · [Cloudflare scoring methodology](https://blog.cloudflare.com/agent-readiness/) · [Google's guide to generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Use Zine's MCP server

Zine runs a public MCP server with one tool, `check_agent_readiness`. It checks a public URL with the same checks and rules as Cloudflare's Is It Agent Ready and returns the **score out of 100**, the level from 0 to 5, and the fix for each failing check. No account and no key. The seo-aeo-geo plugin connects it in Claude Code and Codex (its `.mcp.json`); in any other client add `https://tryzine.ai/mcp` as a Streamable HTTP server.

- **Arguments:** `url` (for example `example.com`) and optional `site_type`: `all` (the default, twelve scored checks) or `content` (the seven foundation checks, for a site that runs no API or MCP server).
- **Result:** markdown for the reader, plus structured content with `score`, `scoredPassed`, `scoredTotal`, `level`, `levelName`, `nextLevel`, `parts` and `checks` (each with `status`, `bucket`, `message`, `howToFix`).
- **Without the connector**, call it over HTTP:

```bash
curl -sS -m 90 -X POST https://tryzine.ai/mcp \
  -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"check_agent_readiness","arguments":{"url":"example.com"}}}' \
  | jq '.result.structuredContent | {score, scoredPassed, scoredTotal, level, levelName}'
```

- It reaches public sites only, and has a burst limit (a few checks a minute per caller and per site). Use the local scan below for localhost, preview and staging.
- Checked on 2026-12-02: isitagentready.com scored 83 (10 of 12), level 4, matching the score Cloudflare's page shows.

## Run the local scan first

`scripts/agent-ready.mjs` in this skill's folder runs the same checks, with the same check ids and level rules, from this machine. It has no dependencies (Node 20+). Use it for the fix loop, because it reaches what the hosted scanner cannot: localhost, preview deployments and staging.

```bash
SCAN=<this skill folder>/scripts/agent-ready.mjs   # e.g. ~/.claude/skills/seo-aeo-geo or the plugin's skills/seo-aeo-geo
node $SCAN http://localhost:3000                    # readable report, failures sorted into the three buckets
node $SCAN http://localhost:3000 --plan             # markdown fix list with the exact robots.txt block
node $SCAN http://localhost:3000 --page /pricing    # fetch-as-agent test on more pages (repeatable)
node $SCAN https://www.example.com --remote         # also runs the hosted scan and lists where they disagree
node $SCAN https://www.example.com --json --out "$OUT/local.json"
node $SCAN https://preview.example.com --min-level 3   # exit 1 below that level, for CI
```

- **It also checks three things the hosted scanner does not:** which bots robots.txt turns away (search, user-initiated and training reported separately), what each agent's user agent is actually served compared with a browser, and discovery routes that answer 200 with the HTML page (the soft 404 every single-page app has).
- **Policy lives in one place.** The `POLICY` block at the top of the script holds the Content-Signal values and any training crawlers to block. `--plan` generates the robots.txt text from it; `--signals search=yes,ai-input=yes,ai-train=no` overrides it for one run. These are the site owner's decisions. Confirm them before shipping a robots.txt, and never infer them.
- **Score and site type.** It prints the score out of 100 (`--site-type content` for the seven foundation checks) and the level. A scored check it cannot run here, such as DNS-AID on localhost or WebMCP tools registered by a script, counts as not passing and is named in the report.
- **Limits.** The level is the All Checks level. It reads served HTML, so WebMCP tools registered by a script come back `unableToCheck`. Auth.md is a partial check. Commerce checks are not run. The hosted scan stays the score of record for a production URL.
- **Drift.** `--remote` names any check where the two scanners disagree and any hosted check the script does not know. When that happens, read `https://isitagentready.com/llms-full.txt` and update the script.

## Run the hosted scanner

Cloudflare's API returns the level and every check, but not the score its page shows. Work the score out from the checks (passing scored checks over scored checks), or run the local scan with `--remote`, which does it for you. No key is needed. Behavior below was observed on 2026-11-08 and rechecked on 2026-12-02; if a call fails or the shape changed, read `https://isitagentready.com/llms.txt` and adapt.

```bash
OUT=<scratchpad>/agent-ready; mkdir -p "$OUT"
SITE=https://www.example.com
# All Checks, structured JSON (the score of record)
curl -sS -m 90 -X POST https://isitagentready.com/api/scan \
  -H 'content-type: application/json' -d "{\"url\":\"$SITE\"}" -o "$OUT/all.json"
# Content Site profile (fewer checks; a content site often scores higher here)
curl -sS -m 90 -X POST https://isitagentready.com/api/scan \
  -H 'content-type: application/json' -d "{\"url\":\"$SITE\",\"profile\":\"content\"}" -o "$OUT/content.json"
# The same failures as one markdown fix list, with a guide link per check
curl -sS -m 90 -X POST https://isitagentready.com/api/scan \
  -H 'content-type: application/json' -d "{\"url\":\"$SITE\",\"format\":\"agent\"}" -o "$OUT/fixes.md"

jq '{level, levelName, scannedAt, url}' "$OUT/all.json"
jq -r '.checks | to_entries[] | .key as $c | .value | to_entries[] | "\($c).\(.key)\t\(.value.status)\t\(.value.message)"' "$OUT/all.json"
jq '.nextLevel' "$OUT/all.json"   # what the next level requires, with a short prompt per check
```

- **Response:** `level` (0 to 5), `levelName`, `nextLevel` (target, requirements with `check`, `description`, `shortPrompt`, `specUrls`), and `checks` grouped as `discoverability`, `contentAccessibility`, `botAccessControl`, `discovery`, `commerce`. Each check has `status` (`pass`, `fail` or `neutral`), `message`, `details` and `evidence` (the exact requests the scanner made and what came back). Commerce checks do not count toward the score.
- **Field names:** the live API returns camelCase (`levelName`, `scannedAt`, `nextLevel`, `isCommerce`). The scanner's own `llms-full.txt` shows snake_case; trust the response (checked 2026-12-02).
- **Checks (24 as of 2026-12-02):** `searchForAgents`, `ard` and `personalAgentProtocol` are new since November. Informational checks that never change the level: `searchForAgents`, `webBotAuth`, `personalAgentProtocol`. The three auth checks count only toward level 5.
- **Levels:** 1 = any 2 of robots.txt, sitemap, Link headers. 2 = AI bot rules and Content Signals. 3 = Markdown negotiation. 4 = any 1 of MCP Server Card, A2A Agent Card, Agent Skills, API Catalog. 5 = 2 of 3: Web Bot Auth, all four integration checks, one auth metadata check. A content site with no real capability to describe tops out at level 3 honestly.
- **Profiles:** `"profile":"content"` matched the Content Site profile in testing (academyux.com scored 4 on All Checks and 5 on content). The parameter is still undocumented, and on 2026-12-02 it returned the same 24 checks, so confirm it still changes the level before quoting a Content Site number. The API profile name for "API / Application" is undocumented; record which profile each number came from.
- **MCP alternative:** the same scan is the `scan_site` tool (argument `url`) on the Streamable HTTP server `https://isitagentready.com/mcp`.
- **Per-check guides:** each failure in `fixes.md` links an implementation guide at `https://isitagentready.com/.well-known/agent-skills/<check>/SKILL.md`. The scanner says its fix text is AI-generated and provided as-is.

## Apply the results

Treat the scan as a to-do list to triage, not a script to execute.

1. **Read the evidence first.** For each `fail`, look at `evidence` and fetch the endpoint yourself. A failure can be a firewall challenge, a redirect, an HTML fallback served with a 200, or a cached old response, and the fix for those is not the file the scanner asked for.
2. **Sort every failure into one of three buckets** and show the table to the user before changing anything:
   - **Fix now:** public crawl and retrieval (robots, sitemap, Link headers, AI bot rules, Content Signals, Markdown negotiation, llms.txt). These help every site.
   - **Fix only if real:** discovery files (API catalog, OAuth metadata, MCP Server Card, A2A card, Agent Skills, Auth.md, WebMCP, DNS-AID). Publish one only when it describes a capability the site actually runs. A card for a service that does not exist raises the score and misleads every agent that reads it.
   - **Out of scope:** checks that need DNS, registrar or account changes the user has not authorized, and checks that do not fit the site (OAuth on a brochure site). Record them with the reason.
3. **Implement from the guide and the spec**, not only from the scanner's short prompt. Follow the linked SKILL.md and the spec URL, and match the project's own framework and hosting.
4. **Loop locally until it is clean.** Run the dev server or preview, rerun `agent-ready.mjs` against it after each fix, and stop when every "fix now" check passes and the fetch-as-agent rows match the browser. Fix one check per pass so a regression is easy to place.
5. **Verify each fix directly** (status, media type, body, headers) in preview, then on production after an authorized deploy.
6. **Rescan production with the hosted scanner and the same profile** (`--remote` does both) and report before and after: level, the checks that changed, and any that still fail with the reason.

What may be fixed without asking: only the "fix now" bucket, and only in the working tree. Content-Signal values, blocking any bot, anything in the "only if real" bucket, DNS, and every deploy need the user's decision first.

## Make useful public content easy to retrieve

- Check canonical URLs, robots directives, sitemap entries, status codes, and CDN or WAF behavior on representative public pages. Test the home page and pages agents need to answer specific questions, such as product documentation, case studies, pricing, service descriptions and comparisons. Check that missing URLs return an appropriate error.
- Document the publisher's choices for search crawling, user-triggered retrieval and model training. Consult each provider's current bot documentation, then check that robots rules, edge policy and any Content Signals express those choices consistently. Keep an optional `llms.txt` or similar discovery file focused on canonical, maintained sources. Treat it as an optional discovery aid. [Content Signals](https://contentsignals.org/) · [Google's guide to generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- If offering Markdown over HTTP, derive it from the same published source as the HTML. Verify `Accept: text/markdown`, ordinary browser requests, and explicit exclusion such as `text/markdown;q=0` under the site's negotiation policy. Check status, representation, `Content-Type`, `Vary: Accept` on both variants, HEAD when supported, and cache isolation after alternating requests. Verify redirects and missing pages. Limit alternate representations to content approved for public access. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html) · [Cloudflare Markdown for Agents](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)

## Expose a capability that solves a real task

Choose one high-value task, the minimum inputs and access it needs, and an output the user or calling agent can verify. Start with read-only or draft output where that completes the job. Check actual outputs, the source of each claim, and what happens with missing, invalid, or unauthorized inputs.

- **Public API.** Publish an accurate OpenAPI document where useful. For RFC 9727 discovery, serve a valid linkset at `/.well-known/api-catalog` with the appropriate media type, such as `application/linkset+json` for JSON, and consider a `Link` header with `rel="api-catalog"`. Fetch every target and call representative operations. Bound returned data and inputs, and expose only published data on anonymous routes. [RFC 9727](https://www.rfc-editor.org/rfc/rfc9727.html)
- **Browser tools.** Feature-detect WebMCP, verify tool availability and input/output behavior in a supporting browser, and preserve the standard page and form experience. For a prefilled draft, assert that the action sends no submission and leaves the final decision to the user. [Chrome WebMCP documentation](https://developer.chrome.com/blog/webmcp-epp)
- **Server tools.** For a protected HTTP MCP service, verify discovery from the real endpoint, its unauthenticated `401` and `WWW-Authenticate` challenge, protected resource metadata, issuer metadata, and minimum scope. Use a compatible real client or SDK to initialize, list and call tools. Test expired, wrong-audience or insufficient credentials and enforce account boundaries on each tool call. Use the exact registered redirect URI when testing OAuth and verify PKCE for a public client. Publish metadata for the endpoints and grants the product actually supports. [MCP authorization specification](https://modelcontextprotocol.io/specification/latest/basic/authorization)
- **Optional discovery.** Consider an MCP Server Card, Agent Skills discovery, Auth.md or A2A only when it describes a working capability and the intended clients support it. Check the adopted version, JSON shape, media type, endpoint and links. For skill indexes that declare digests, hash the exact bytes clients download, check referenced files are available, and publish the complete bundle where the skill needs multiple files. Fetch each discovery route directly to catch successful HTTP responses that contain an HTML fallback. [MCP Server Card extension](https://github.com/modelcontextprotocol/experimental-ext-server-card) · [Agent Skills discovery draft](https://github.com/cloudflare/agent-skills-discovery-rfc) · [Auth.md](https://workos.com/auth-md/docs) · [A2A specification](https://a2a-protocol.org/v1.0.1/specification/)

### poppy.json (Personal Agent Protocol)

An open standard from Sierra and Meta, nicknamed Poppy. A company publishes `/.well-known/poppy.json` so a customer's own agent knows which channels it can use (website, APIs, MCP servers, a company agent) and how the customer signs in. Read from the 1.0 spec and schema on 2026-12-30, with 1.1 in draft: check the [changelog](https://personalagentprotocol.org/docs/changelog) before relying on this. [Spec 1.0](https://personalagentprotocol.org/docs/1.0/spec) · [JSON Schema](https://github.com/personal-agent-protocol/personal-agent-protocol/blob/main/kit/company/schemas/poppy.schema.json)

- **What it is worth:** Cloudflare's scanner checks it (`personalAgentProtocol`) as informational, so it changes neither the score nor the level. It helps agents act. It is not a ranking or citation signal, so never sell it as one. One count puts about 99% of published files down to Shopify and Wix defaults ([Aissist](https://aissist.io/insights/personal-agent-protocol)). On those platforms, check whether the file already exists before adding one.
- **When to add it:** the site runs a public API, MCP server, company agent or agent sign-in. For a brochure site or plain blog, `web` alone is valid but tells an agent almost nothing, so skip it.
- **Required:** `protocol_version` (`"1.0"`), `organization.name`, `organization.domain`, and at least one of `agent`, `apis` or `web`. Every URL is HTTPS.
- **`organization.domain` must equal the host that serves the file** after redirects, or agents discard it. With www redirecting to the apex, use the apex. A file on an API subdomain does not speak for the main domain.
- **`apis` entries** take `type` (`mcp` or `openapi`), `url` and `description`. `mcp` points at a Streamable HTTP endpoint on MCP 2025-06-18 or later; `openapi` points at the 3.0 or 3.1 description, not the API itself. They may be on another host.
- **Listed APIs must accept the `Poppy-Session` header.** One that uses no session data can ignore it. Call each API with `Poppy-Session` and `Poppy-Version: 1.0` set and confirm it still answers. If it sends CORS headers, allow both.
- **Do not list sign-in casually.** An OAuth issuer has to be linked both ways: `/.well-known/oauth-protected-resource` on the main domain, with `resource` exactly `https://{domain}`, and `protected_resources` in the issuer's metadata. Poppy agents are confidential clients, so a server that only takes public clients (`token_endpoint_auth_methods_supported: ["none"]`) does not qualify. Leave that server out until it does.
- **Verify:** validate against the JSON Schema, fetch the production URL (200, JSON, no HTML fallback), and compare `organization.domain` with the final host.

```json
{
  "protocol_version": "1.0",
  "organization": { "name": "Example", "domain": "example.com" },
  "apis": [
    { "type": "mcp", "url": "https://example.com/mcp", "description": "What an agent can do here, in one sentence" }
  ],
  "web": {}
}
```

### DNS discovery and DNSSEC

Use DNS-AID where there is a service to advertise and a client or scanner that understands the record. Verify the owner name and SVCB answer against the supported draft, and distinguish a signed zone from a validated chain. With Cloudflare, use the `cf` CLI by default and follow the project's Wrangler workflow when it has a Wrangler configuration. For DNSSEC, inspect authoritative DNS and confirm the parent DS matches the active signing key. Check whether the registrar publishes it automatically or needs an authorized manual change. After propagation, query the actual discovery name through a trusted validating resolver and check the expected answer and authenticated-data (`AD`) flag. Report pending propagation separately, then rerun the scanner. [DNS-AID draft](https://datatracker.ietf.org/doc/draft-mozleywilliams-dnsop-dnsaid/) · [Cloudflare DNSSEC](https://developers.cloudflare.com/dns/dnssec/)

## Verify the user outcome before and after release

1. Test public discovery, unauthenticated behavior and the real user workflow as distinct checks. For a protected workflow, prefer synthetic fixtures with predictable results and a test identity when isolation is needed. If an existing authorized account can isolate the necessary synthetic data, it can serve the same test purpose. Read the consent scopes, keep calls limited to approved fixtures, and record identifiers or counts without including private content or tokens. Verify revocation and remove temporary fixtures or grants created for the test where applicable.
2. Test the normal entry point and confirm the answer against known data. Include the boundary most likely to break the workflow, such as older records, ambiguous inputs, missing sources, time zones, denied access, or a failed write. Capture evidence of each completed stage. A successful sign-in and tool listing establish connectivity. Mark workflow verification complete after a tool call returns the expected result.
3. Verify in preview where available, deploy when authorized, and confirm that the expected release serves on the canonical production host. Rerun direct protocol checks, the workflow smoke test and the same scanner profile. Report before and after scores, exact changed checks, task outcomes, any untested stages and remaining limitations.

## Field examples

These are test patterns from the Walkie, Academy UX and Gaia rollout. Reconfirm current availability and behavior when reusing them.

- **Walkie meeting evidence.** Use a synthetic meeting with known transcript segments. Search, fetch, and verify that a citation opens the right authorized meeting at the recorded timestamp. Cover older untimed segments, disabled transcript access, and a meeting owned by a different account. [Walkie MCP](https://trywalkie.com/en/mcp)
- **Academy UX hiring brief.** Turn a buyer's request into an editable draft with role, seniority, engagement, location, budget, timeline and open questions. Check cited salary or case-study URLs and compare the prefill to the actual form options. Verify that the form remains unsubmitted. [Academy UX API catalog](https://www.academyux.com/.well-known/api-catalog)
- **Gaia caregiver handoff.** Produce a read-only summary for one authorized child over a named interval in an explicit IANA time zone. Verify against synthetic event records, including another child, sleep spanning the window edge and missing data. Keep observations distinguishable from gaps and confirm another family's records are inaccessible. [Gaia MCP](https://gaiababy.app/mcp)
