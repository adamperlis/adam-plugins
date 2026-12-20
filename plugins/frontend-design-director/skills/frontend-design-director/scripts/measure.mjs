#!/usr/bin/env node
// Measure rendered pages against the frontend-design-director default system.
//
//   node measure.mjs <url> [url...] [--width 1440,390] [--component <selector>]...
//                    [--open <selector>]... [--browser <path>] [--wait <ms>] [--json]
//
// For each page and width it reports:
//   fonts         families in use, whether each face loaded, weights the face does not have
//   type          components with more than three sizes or three weights
//   radii         values off the 4px scale, and nested corners that are not concentric
//   spacing       padding, vertical margin, and gaps off the 8px grid (4px half-steps listed apart)
//   contrast      text under 4.5:1 (3:1 for large text) against the pixels drawn behind it,
//                 and control borders under 3:1
//   clipping      text cut off by an overflow-hidden box without an ellipsis or line clamp
//   overflow      horizontal scrolling and the elements that cause it
//   layout shift  how far the page jumps while it loads and is scrolled once
//   not opened    controls that open a menu, dialog or panel which nobody opened
//
// --open "<selector>" clicks each match and measures what appears. `--help` gives the rule
// behind every message, and what is deliberately left unchecked.
//
// Component boundaries: elements with data-component="name", or --component selectors.
// Without either it falls back to common containers and says so.
//
// It needs Playwright (`npm i -D playwright-core` in the project) and a Chromium browser.
// It looks for Chrome, then Chromium, Brave, and Edge; pass --browser <path> otherwise.
// Exit code: 0 clean, 1 failures found, 2 could not run.
//
// The numbers replace guesses. They do not replace looking at the page.

import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { inflateSync } from "node:zlib";
import path from "node:path";

const DEFAULT_COMPONENTS = [
  "article", "li", "figure", "header", "footer", "nav", "form", "dialog",
  "table", "aside", "[class*='card' i]",
];

// Layout shift, summed the way Cumulative Layout Shift is: above SHIFT_FAIL fails, above SHIFT_NOTE is a note.
const SHIFT_FAIL = 0.1;
const SHIFT_NOTE = 0.01;
// Images, fonts and media are held back this long, so the first paint happens without them as it
// does on a real connection. On localhost they otherwise arrive first and every shift goes unseen.
const LATE_RESOURCE_MS = 150;
// A component taller than this many screens is read as a page region and left out of the type budget.
const TALL_SCREENS = 2;
// --open clicks at most this many matches of one selector.
const OPEN_LIMIT = 12;
// Contrast is judged on the worst tenth of the pixels under a text's glyphs.
const WORST_SHARE = 0.1;
// Reading the ground: a pixel belongs to a glyph when recolouring the text moves a channel this far;
// a text needs this many such pixels; and the recoloured, thickened text must reach between these
// shares of full strength, or something other than the text's own colour decides how it looks.
const INK_DIFF = 3;
const MIN_INK = 6;
const COVERAGE = [0.85, 1.1];
const PROBE = [255, 0, 255];
const SAMPLE_CAP = 40000;
const SWEEP_LIMIT = 80;
const RETRY_LIMIT = 12;

const HELP = `usage: node measure.mjs <url> [url...] [--width 1440,390] [--component <selector>]...
                        [--open <selector>]... [--browser <path>] [--wait <ms>] [--json]

  --width 1440,390     viewport widths to render at
  --component <sel>    a component boundary for the type budget. Repeat it, or separate with commas.
                       Without it: elements with data-component, else common containers.
  --open <sel>         after the resting page, click each visible match (the first ${OPEN_LIMIT}), one at a
                       time on a fresh load, and measure what appeared or changed. Repeat it for more
                       selectors; one selector may contain commas. It clicks: what shows only on hover
                       (a tooltip) is not opened.
  --browser <path>     the Chromium-family browser to use
  --wait <ms>          time to settle after loading and after each click (default 300)
  --json               print the results as JSON
  -h, --help           this text

Exit code: 0 clean, 1 failures found, 2 could not run.

What each check measures, and the rule behind its messages

  fonts         Two families at most. A family is the first name in a font stack that text is set in.
                Generic names (system-ui, ui-monospace, sans-serif…) are listed and not counted.
                Fails when a face is missing or has not loaded, or text asks for a weight or style the
                page does not load.
  type budget   Three sizes and three weights at most inside one component: an element with
                data-component, or a --component match. A component taller than ${TALL_SCREENS} screens is read as a
                page region, not a component: it is not checked, and is listed with the sizes it holds.
  radii         Corner radii of painted boxes sit on the 4px scale; pills are exempt. Nested corners
                follow inner = outer − inset, which is 0 once the inset reaches the outer radius. A
                corner is checked only where the inner box paints something at it (a fill, a shadow,
                or a border on a side that meets it) and the outer box does not clip it away.
  spacing       Padding, vertical margins and gaps are multiples of 8px. Multiples of 4 are notes,
                never failures. It reads the computed value, which is the space declared, not the
                distance between two boxes. Not checked: 1px and less, horizontal margins, negative
                margins (an offset, as a transform is), padding cancelled by an equal negative margin
                on a box that paints nothing (a larger hit area), and anything inside an svg.
  contrast      Each run of text is found in a screenshot by recolouring it, then hidden, and the
                pixels that sat under its glyphs are the ground: a pseudo-element, gradient, image or
                sibling counts as whatever it painted there. Fails when the text's colour on that
                ground is under 4.5:1 (3:1 at 24px, or at 18.66px bold) across the worst tenth of the
                glyph pixels, and only after a screenshot confirms the text is drawn in that colour.
                Text is named as not read, never failed, when what is drawn does not match its colour
                (blend mode, filter, mask, a layer over it), when its fill is a gradient, or when a
                fixed or sticky bar covers it wherever the page is scrolled. Text that draws no pixels
                at rest (clipped, covered, off screen) is counted apart.
                Control borders: a note under 3:1 when the border is the control's only edge.
  clipping      Text cut by an overflow hidden or clip box that has no ellipsis or line clamp.
  overflow      The page is wider than the viewport, with the elements that stick out.
  layout shift  The sum of the browser's layout-shift scores (as in Cumulative Layout Shift) from
                load through one scroll to the bottom and back. Images, fonts and media are held
                back ${LATE_RESOURCE_MS}ms so the first paint comes before them, as on a real connection.
                Fails above ${SHIFT_FAIL}; a note above ${SHIFT_NOTE}. After an --open click, movement is a note only.
  not opened    Visible controls that open something (aria-haspopup, aria-expanded="false",
                a closed <summary>, popovertarget) and were not clicked by --open are listed in a
                note: what they reveal was not measured. A control marked only data-state="closed"
                is a tooltip or hover card: it is listed apart, because a click does not open it.

Not checked at all: hover and focus states, form field text, text inside canvas, video, images,
iframes or shadow roots, motion, pages behind a sign-in, more than the first 12 matches of an
--open selector, and whether the page looks right. It replaces guesses, not looking.`;

function parseArgs(argv) {
  const opts = { urls: [], widths: [1440, 390], components: [], open: [], browser: null, wait: 300, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) fail(`${a} needs a value`);
      return v;
    };
    if (a === "--width" || a === "--widths") opts.widths = next().split(",").map(Number).filter(Boolean);
    else if (a === "--component") opts.components.push(...next().split(",").map((s) => s.trim()).filter(Boolean));
    else if (a === "--open") opts.open.push(next().trim());
    else if (a === "--browser") opts.browser = next();
    else if (a === "--wait") opts.wait = Number(next());
    else if (a === "--json") opts.json = true;
    else if (a === "-h" || a === "--help") { console.log(HELP); process.exit(0); }
    else if (a.startsWith("-")) fail(`unknown option ${a}`);
    else opts.urls.push(a);
  }
  opts.open = [...new Set(opts.open.filter(Boolean))];
  if (!opts.urls.length) { usage(); process.exit(2); }
  return opts;
}

function usage() {
  console.log(`${HELP.split("\n\n")[0]}\n\nnode measure.mjs --help explains every check and the rule behind its messages.`);
}

function fail(msg) {
  console.error(`measure: ${msg}`);
  process.exit(2);
}

// Resolve Playwright from the project being measured, then from the global npm root:
// this file lives in the skill's folder, which has no node_modules of its own.
function loadPlaywright() {
  const bases = [path.join(process.cwd(), "noop.js")];
  try {
    const root = execSync("npm root -g", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (root) bases.push(path.join(root, "..", "noop.js"));
  } catch {}
  for (const base of bases) {
    const req = createRequire(base);
    for (const name of ["playwright", "playwright-core", "@playwright/test"]) {
      try {
        const mod = req(name);
        if (mod?.chromium) return mod;
      } catch {}
    }
  }
  return null;
}

const BROWSER_PATHS = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];

async function launch(chromium, explicit) {
  const attempts = explicit
    ? [{ executablePath: explicit }]
    : [
        ...(process.env.BROWSER_PATH ? [{ executablePath: process.env.BROWSER_PATH }] : []),
        { channel: "chrome" },
        ...BROWSER_PATHS.filter((p) => existsSync(p)).map((p) => ({ executablePath: p })),
        {}, // Playwright's own Chromium, if it was downloaded
      ];
  let last;
  for (const opts of attempts) {
    try {
      // Greyscale text edges: coloured subpixel fringes would blur the reading of a text's colour.
      return await chromium.launch({ headless: true, args: ["--disable-lcd-text"], ...opts });
    } catch (e) {
      last = e;
    }
  }
  fail(`could not start a Chromium browser; pass --browser <path>.\n${String(last?.message || last).split("\n")[0]}`);
}

// Runs in the page before any of its own scripts: keeps every layout shift the browser reports.
function watchShifts() {
  if (window.top !== window) return;
  const M = (window.__measure = window.__measure || {});
  M.shifts = [];
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        M.shifts.push({
          value: e.value,
          input: e.hadRecentInput,
          at: e.startTime,
          sources: (e.sources || []).map((s) => ({ node: s.node, from: s.previousRect, to: s.currentRect })),
        });
    }).observe({ type: "layout-shift", buffered: true });
  } catch {
    M.shifts = null;
  }
}

// Runs inside the page. Must be self-contained: no closures over Node scope.
// mode "rest" measures the whole page; "mark" remembers what is on it before a click;
// "open" measures only what appeared or changed since the mark.
function audit({ selectors, defaults, mode, target, open, openLimit, tallScreens }) {
  const M = (window.__measure = window.__measure || {});
  const vw = document.documentElement.clientWidth;
  const vh = innerHeight;
  const GENERIC = new Set([
    "serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "ui-serif",
    "ui-sans-serif", "ui-monospace", "ui-rounded", "math", "emoji", "fangsong",
    "-apple-system", "blinkmacsystemfont",
  ]);
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "HEAD", "META", "LINK", "TITLE", "BR", "WBR"]);
  const CONTROL = "a, button, input, select, textarea, summary, [role='button'], [role='tab'], [role='combobox'], [role='menuitem'], [tabindex]";

  const firstFamily = (stack) => stack.split(",")[0].trim().replace(/^["']|["']$/g, "");
  const norm = (name) =>
    name.replace(/^["']|["']$/g, "").replace(/^__/, "").replace(/_[0-9a-f]{6}$/i, "").replace(/_/g, " ").trim();
  const px = (v) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };
  const r1 = (n) => Math.round(n * 10) / 10;

  const describe = (el) => {
    if (!el || el.nodeType !== 1) return "";
    const dc = el.getAttribute("data-component");
    if (dc) return `[data-component="${dc}"]`;
    const tag = el.tagName.toLowerCase();
    // An id a library generated (radix-_r_0_, :r1:) is not in anyone's source: use the classes.
    if (el.id && !/^(radix-|headlessui-|react-aria)|^[:«_]r\w*[:»_]$/.test(el.id)) return `${tag}#${el.id}`;
    const cls = [...el.classList].filter((c) => /^[a-z][\w-]*$/i.test(c)).slice(0, 2);
    return cls.length ? `${tag}.${cls.join(".")}` : tag;
  };
  const where = (el) => {
    const p = el.parentElement;
    return (p && p !== document.body && p !== document.documentElement ? describe(p) + " > " : "") + describe(el);
  };
  const snippet = (el) => {
    const t = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" ").replace(/\s+/g, " ").trim();
    return t.length > 40 ? t.slice(0, 39) + "…" : t;
  };
  const label = (el) => {
    const t = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
    return where(el) + (t ? ` "${t.length > 30 ? t.slice(0, 29) + "…" : t}"` : "");
  };

  // Any CSS color (oklch, lab, color-mix…) to sRGB through a 1x1 canvas.
  const cv = document.createElement("canvas");
  cv.width = cv.height = 1;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  const colorCache = new Map();
  const rgba = (c) => {
    if (colorCache.has(c)) return colorCache.get(c);
    // Computed colours are mostly plain rgb(): read those as written. Some browsers add noise to
    // canvas pixels, which would shift every colour by a step.
    const plain = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/.exec(c);
    if (plain) {
      const v = [+plain[1], +plain[2], +plain[3], plain[4] === undefined ? 1 : plain[5] ? plain[4] / 100 : +plain[4]];
      colorCache.set(c, v);
      return v;
    }
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = "rgba(0,0,0,0)";
    cx.fillStyle = c;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    const v = [d[0], d[1], d[2], d[3] / 255];
    colorCache.set(c, v);
    return v;
  };

  // One pass in document order, so a parent's hidden state and opacity are known before its children.
  const hidden = new Set();
  const opacity = new Map([[document.body, px(getComputedStyle(document.body).opacity) || 1]]);
  const items = [];
  for (const el of document.body.querySelectorAll("*")) {
    if (SKIP.has(el.tagName)) continue;
    const parent = el.parentElement;
    if (hidden.has(parent)) { hidden.add(el); continue; }
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse" || el.closest("[hidden]")) {
      hidden.add(el);
      continue;
    }
    // Laid out but not rendered: the content of a closed <details>, or content-visibility: hidden.
    if (cs.display !== "contents" && el.checkVisibility && !el.checkVisibility()) {
      hidden.add(el);
      continue;
    }
    const rect = el.getBoundingClientRect();
    const clipped = (cs.clip && /rect\(0(px)?,?\s*0(px)?/.test(cs.clip)) || cs.clipPath === "inset(50%)";
    if (clipped || (rect.width <= 1 && rect.height <= 1 && cs.overflow !== "visible")) {
      hidden.add(el); // screen-reader-only text and its contents
      continue;
    }
    const op = (opacity.get(parent) ?? 1) * px(cs.opacity === "" ? "1" : cs.opacity);
    opacity.set(el, op);
    if (!el.getClientRects().length) continue;
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    items.push({ el, cs, rect, op, hasText });
  }
  const shown = new Set(items.map((i) => i.el));
  const matches = (s) => {
    try {
      return [...document.querySelectorAll(s)].filter((el) => shown.has(el) && !el.disabled);
    } catch {
      return [];
    }
  };

  // ---------- what a click changed ----------
  const signature = (i) => `${i.cs.color}|${i.cs.backgroundColor}|${i.cs.borderTopColor}|${i.cs.fontSize}|${i.cs.fontWeight}|${i.cs.opacity}`;
  if (mode === "mark") {
    M.seen = new Map(items.map((i) => [i.el, signature(i)]));
    const found = matches(target.selector);
    M.target = found[target.index] || null;
    M.since = performance.now();
    return { count: found.length, label: M.target ? label(M.target) : null };
  }
  let fresh = null; // elements that appeared, or whose colours or type changed, and everything inside them
  let appeared = null;
  if (mode === "open") {
    if (!M.seen) return { lost: true };
    fresh = new Set();
    appeared = new Set();
    for (const i of items) {
      const was = M.seen.get(i.el);
      if (was === undefined) { appeared.add(i.el); fresh.add(i.el); }
      else if (was !== signature(i) || fresh.has(i.el.parentElement)) fresh.add(i.el);
    }
  }
  const isFresh = fresh ? (el) => fresh.has(el) : () => true;
  const roots = appeared ? [...appeared].filter((el) => !appeared.has(el.parentElement)) : [];
  const texts = items.filter((i) => i.hasText && i.op > 0.05);
  const scope = texts.filter((t) => isFresh(t.el));

  // ---------- fonts ----------
  const faces = [...document.fonts].map((f) => ({ fam: norm(f.family), weight: f.weight, style: f.style, status: f.status }));
  const weightRange = (w) => {
    const parts = String(w).trim().split(/\s+/).map((x) => (x === "normal" ? 400 : x === "bold" ? 700 : parseFloat(x)));
    return [parts[0], parts[1] ?? parts[0]];
  };
  const italic = (s) => s !== "normal";
  // The budget counts named families across the whole page. A generic name is not a family.
  const named = new Set();
  const namedBefore = new Set();
  for (const t of texts) {
    const fam = norm(firstFamily(t.cs.fontFamily));
    if (GENERIC.has(fam.toLowerCase())) continue;
    named.add(fam);
    if (!isFresh(t.el)) namedBefore.add(fam);
  }
  const used = new Map(); // family -> { raw, count, combos: Map("weight|italic" -> count) }
  for (const t of scope) {
    const raw = firstFamily(t.cs.fontFamily);
    const fam = norm(raw);
    if (!used.has(fam)) used.set(fam, { raw, count: 0, combos: new Map() });
    const u = used.get(fam);
    u.count++;
    const key = `${px(t.cs.fontWeight)}|${italic(t.cs.fontStyle) ? 1 : 0}`;
    u.combos.set(key, (u.combos.get(key) || 0) + 1);
  }
  const probe = document.createElement("span");
  probe.textContent = "mmmmmmmmmmlli1WQ@#0";
  probe.style.cssText = "position:absolute;left:-9999px;top:0;font-size:72px;white-space:nowrap;visibility:hidden";
  document.body.appendChild(probe);
  const widthOf = (stack) => {
    probe.style.fontFamily = stack;
    return probe.getBoundingClientRect().width;
  };
  const installed = (raw) => ["monospace", "serif", "sans-serif"].some((g) => widthOf(`"${raw}", ${g}`) !== widthOf(g));

  const fonts = [];
  for (const [fam, u] of used) {
    const entry = { family: fam, uses: u.count, weights: [...new Set([...u.combos.keys()].map((k) => +k.split("|")[0]))].sort((a, b) => a - b), status: "loaded", problems: [] };
    if (GENERIC.has(fam.toLowerCase())) entry.status = "generic";
    else {
      const own = faces.filter((f) => f.fam === fam);
      if (!own.length) entry.status = installed(u.raw) ? "installed locally, no @font-face" : "missing, renders the fallback";
      else {
        const shipped = [...new Set(own.map((f) => `${f.weight}${italic(f.style) ? " italic" : ""}`))];
        entry.shipped = shipped;
        for (const [key, n] of u.combos) {
          const [w, it] = key.split("|").map(Number);
          const match = own.filter((f) => {
            const [lo, hi] = weightRange(f.weight);
            return w >= lo && w <= hi && italic(f.style) === !!it;
          });
          const label = `${w}${it ? " italic" : ""}`;
          if (!match.length) entry.problems.push(`asks for ${label} in ${n} place${n > 1 ? "s" : ""}; the page loads only ${shipped.join(", ")}, so the browser substitutes or synthesizes it`);
          else if (!match.some((f) => f.status === "loaded"))
            entry.problems.push(`${label} ${match.every((f) => f.status === "error") ? "failed to load" : "has not loaded"} (${n} place${n > 1 ? "s" : ""})`);
        }
        if (!own.some((f) => f.status === "loaded")) entry.status = "not loaded";
      }
    }
    fonts.push(entry);
  }
  probe.remove();

  // ---------- type budget per component ----------
  let sel = selectors;
  let usedDefaults = false;
  if (!sel.length) {
    if (document.querySelector("[data-component]")) sel = ["[data-component]"];
    else { sel = defaults; usedDefaults = true; }
  }
  const boundaries = new Map();
  const addBoundary = (el) => {
    if (boundaries.has(el) || hidden.has(el) || !el.getClientRects().length) return;
    const height = el.getBoundingClientRect().height;
    boundaries.set(el, { sizes: new Set(), weights: new Set(), sizesBefore: new Set(), weightsBefore: new Set(), hasFresh: false, height });
  };
  for (const s of sel) {
    let found;
    try { found = document.querySelectorAll(s); } catch { continue; }
    for (const el of found) addBoundary(el);
  }
  for (const el of roots) addBoundary(el); // a menu or dialog that opened is one panel
  for (const t of texts) {
    const size = r1(px(t.cs.fontSize));
    const weight = px(t.cs.fontWeight);
    const f = isFresh(t.el);
    for (let n = t.el; n && n !== document.body; n = n.parentElement) {
      const b = boundaries.get(n);
      if (!b) continue;
      b.sizes.add(size);
      b.weights.add(weight);
      if (f) b.hasFresh = true;
      else { b.sizesBefore.add(size); b.weightsBefore.add(weight); }
    }
  }
  const overBudget = new Map();
  const tall = [];
  let checked = 0;
  const asc = (set) => [...set].sort((a, c) => a - c);
  for (const [el, b] of boundaries) {
    if (!b.sizes.size || !b.hasFresh) continue;
    if (b.height > vh * tallScreens) {
      tall.push({ component: where(el), height: Math.round(b.height), sizes: asc(b.sizes), weights: asc(b.weights) });
      continue;
    }
    checked++;
    if (b.sizes.size <= 3 && b.weights.size <= 3) continue;
    // Already over before the click: the resting page reported it.
    if (fresh && !fresh.has(el) && (b.sizesBefore.size > 3 || b.weightsBefore.size > 3)) continue;
    const sizes = asc(b.sizes);
    const weights = asc(b.weights);
    const key = `${describe(el)}|${sizes}|${weights}`;
    const g = overBudget.get(key) || { component: where(el), sizes, weights, count: 0 };
    g.count++;
    overBudget.set(key, g);
  }

  // ---------- radii ----------
  const sideOn = (cs, side) =>
    px(cs[`border${side}Width`]) > 0 && !/^(none|hidden)$/.test(cs[`border${side}Style`]) && rgba(cs[`border${side}Color`])[3] > 0;
  const filled = (i) =>
    rgba(i.cs.backgroundColor)[3] > 0 || i.cs.backgroundImage !== "none" || i.cs.boxShadow !== "none" ||
    /^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/.test(i.el.tagName);
  const surface = (i) => filled(i) || sideOn(i.cs, "Top") || sideOn(i.cs, "Left");
  const cornerRadius = (v, rect) => {
    const first = String(v).split(" ")[0];
    return first.endsWith("%") ? (parseFloat(first) / 100) * Math.min(rect.width, rect.height) : px(first);
  };
  const radiusInfo = new Map();
  const radiusCounts = new Map();
  for (const i of items) {
    const { cs, rect } = i;
    const radii = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map((v) => cornerRadius(v, rect));
    const pill = radii.some((r) => r > 0 && r >= Math.min(rect.width, rect.height) / 2 - 0.5);
    const isSurface = surface(i);
    const clips = cs.overflow !== "visible" || cs.overflowX !== "visible";
    // What the box paints at each corner: its fill, or a border on a side that meets the corner.
    const fill = filled(i);
    const [top, right, bottom, left] = ["Top", "Right", "Bottom", "Left"].map((s) => sideOn(cs, s));
    const paints = [fill || top || left, fill || top || right, fill || bottom || right, fill || bottom || left];
    const edge = ["Top", "Right", "Bottom", "Left"].map((s) => px(cs[`border${s}Width`]));
    radiusInfo.set(i.el, { radii, pill, isSurface, clips, rect, paints, edge });
    if (isSurface && !pill && isFresh(i.el)) for (const r of radii) if (r > 0) radiusCounts.set(r1(r), (radiusCounts.get(r1(r)) || 0) + 1);
  }
  const offScale = [...radiusCounts.keys()].filter((r) => r % 4 !== 0);
  const concentric = new Map();
  const CORNERS = [
    (c, p) => [c.left - p.left, c.top - p.top],
    (c, p) => [p.right - c.right, c.top - p.top],
    (c, p) => [p.right - c.right, p.bottom - c.bottom],
    (c, p) => [c.left - p.left, p.bottom - c.bottom],
  ];
  // The parent's border widths beside each corner: [horizontal side, vertical side] into `edge`.
  const BESIDE = [[3, 0], [1, 0], [1, 2], [3, 2]];
  for (const [el, info] of radiusInfo) {
    if (!info.isSurface || info.pill || !isFresh(el)) continue;
    let parent = el.parentElement;
    let pinfo;
    while (parent && parent !== document.body) {
      pinfo = radiusInfo.get(parent);
      if (pinfo && !pinfo.pill && pinfo.radii.some((r) => r > 0) && (pinfo.isSurface || pinfo.clips)) break;
      parent = parent.parentElement;
      pinfo = null;
    }
    if (!pinfo) continue;
    CORNERS.forEach((offsets, k) => {
      const outer = pinfo.radii[k];
      if (!outer) return;
      if (!info.paints[k]) return; // nothing is drawn at this corner, so there is no corner to see
      const [dx, dy] = offsets(info.rect, pinfo.rect);
      if (dx < -0.5 || dy < -0.5 || dx > outer || dy > outer || Math.abs(dx - dy) > 1) return;
      // Flush against a clipping parent, on or inside its border: the parent's corner wins.
      if (pinfo.clips && dx <= pinfo.edge[BESIDE[k][0]] + 0.5 && dy <= pinfo.edge[BESIDE[k][1]] + 0.5) return;
      const expected = Math.max(0, outer - dx);
      const actual = info.radii[k];
      if (Math.abs(actual - expected) <= 1) return;
      const key = `${r1(outer)}|${r1(dx)}|${r1(actual)}`;
      const g = concentric.get(key) || { outer: r1(outer), inset: r1(dx), actual: r1(actual), expected: r1(expected), where: where(el), count: 0 };
      g.count++;
      concentric.set(key, g);
    });
  }

  // ---------- spacing ----------
  const SPACING = ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "marginTop", "marginBottom", "rowGap", "columnGap"];
  const off = new Map();
  const half = new Map();
  let pulls = 0; // negative margins: they move a box, as a transform does, and are not space on the grid
  let hitAreas = 0; // padding undone by an equal negative margin on a box that paints nothing
  for (const i of items) {
    if (!isFresh(i.el) || i.el.closest("svg")) continue;
    const invisibleBox = !filled(i) && !["Top", "Right", "Bottom", "Left"].some((s) => sideOn(i.cs, s));
    for (const prop of SPACING) {
      const raw = i.cs[prop];
      if (!raw || !raw.endsWith("px")) continue;
      const v = px(raw);
      if (Math.abs(v) <= 1 || Math.abs(v) % 8 === 0) continue;
      if (v < 0) { pulls++; continue; }
      if (invisibleBox && prop.startsWith("padding") && Math.abs(px(i.cs[`margin${prop.slice(7)}`]) + v) < 0.5) { hitAreas++; continue; }
      const bucket = v % 4 === 0 ? half : off;
      const name = prop.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
      const key = `${name} ${r1(v)}px`;
      const g = bucket.get(key) || { value: key, where: where(i.el), count: 0, target: 0 };
      g.count++;
      // Padding that brings a control to a 44px touch target: said, so the reader knows why it is there.
      if (bucket === half && prop.startsWith("padding") && i.el.matches(CONTROL)) {
        const along = /Top|Bottom/.test(prop) ? i.rect.height : i.rect.width;
        if (Math.abs(along - 44) < 0.5) g.target++;
      }
      bucket.set(key, g);
    }
  }

  // ---------- contrast ----------
  // The page says what colour each text is and where it sits. The ground behind it is read from
  // screenshots afterwards (readGrounds), never from an ancestor's background-color.
  const textEls = [];
  const candidates = [];
  for (const t of scope) {
    const isSvg = t.el instanceof SVGElement;
    const paint = isSvg ? t.cs.fill : t.cs.webkitTextFillColor || t.cs.color;
    const size = px(t.cs.fontSize);
    const need = size >= 24 || (size >= 18.66 && px(t.cs.fontWeight) >= 700) ? 3 : 4.5;
    let fg = null;
    let why = null;
    if (!paint || paint === "none" || paint.startsWith("url")) why = "pattern";
    else {
      fg = rgba(paint);
      if (fg[3] < 0.02) {
        why = "none";
        for (let n = t.el; n && n !== document.documentElement; n = n.parentElement) {
          const c = n === t.el ? t.cs : getComputedStyle(n);
          if (c.webkitBackgroundClip === "text" || c.backgroundClip === "text") { why = "clip"; break; }
        }
      }
    }
    candidates.push({ fg, op: t.op, need, text: snippet(t.el), where: where(t.el), top: t.rect.top + scrollY, why });
    textEls.push(t.el);
  }
  // A control whose only edge is its border needs 3:1 against what is around it (WCAG 1.4.11).
  const controlEls = [];
  const controls = [];
  for (const i of items) {
    if (!isFresh(i.el)) continue;
    if (!i.el.matches("a, button, input, select, textarea, [role='button'], [role='tab']")) continue;
    // Boxed on all four sides: a link with only an underline border is not a control's edge.
    const sides = ["Top", "Right", "Bottom", "Left"];
    if (!sides.every((s) => px(i.cs[`border${s}Width`]) > 0 && i.cs[`border${s}Style`] !== "none")) continue;
    const border = rgba(i.cs.borderTopColor);
    if (!border[3]) continue;
    controls.push({ border: [border[0], border[1], border[2], border[3] * i.op], width: px(i.cs.borderTopWidth), where: where(i.el), top: i.rect.top + scrollY });
    controlEls.push(i.el);
  }
  M.texts = textEls;
  M.controls = controlEls;

  // ---------- clipping ----------
  const clippedText = [];
  for (const t of scope) {
    if (clippedText.length >= 10) break;
    const range = document.createRange();
    range.selectNodeContents(t.el);
    const tr = range.getBoundingClientRect();
    // The range covers the line box. Half the leading above and below holds no ink, so allow it.
    const fs = px(t.cs.fontSize);
    const lh = t.cs.lineHeight === "normal" ? fs * 1.2 : px(t.cs.lineHeight);
    const tolY = Math.max(1, (lh - fs) / 2 + 1);
    for (let n = t.el; n && n !== document.body; n = n.parentElement) {
      const cs = n === t.el ? t.cs : getComputedStyle(n);
      const hideX = /hidden|clip/.test(cs.overflowX);
      const hideY = /hidden|clip/.test(cs.overflowY);
      if (!hideX && !hideY) continue;
      if (cs.textOverflow === "ellipsis" || t.cs.textOverflow === "ellipsis" || cs.webkitLineClamp !== "none" || t.cs.webkitLineClamp !== "none") break;
      const r = n.getBoundingClientRect();
      const cutX = hideX && (tr.right > r.right + 1 || tr.left < r.left - 1);
      const cutY = hideY && (tr.bottom > r.bottom + tolY || tr.top < r.top - tolY);
      if (cutX || cutY) clippedText.push({ text: snippet(t.el), where: where(t.el), by: describe(n) });
      break;
    }
  }

  // ---------- horizontal overflow ----------
  const scrollW = document.documentElement.scrollWidth;
  const causes = [];
  if (scrollW > vw + 1) {
    for (const i of items) {
      if (i.rect.right <= vw + 1 || !isFresh(i.el)) continue;
      const p = i.el.parentElement;
      if (p && p !== document.body && p.getBoundingClientRect().right > vw + 1) continue;
      causes.push({ where: where(i.el), by: r1(i.rect.right - vw) });
      if (causes.length >= 5) break;
    }
  }

  // ---------- layout shift ----------
  // After a click every movement counts and is only a note: the browser excuses what follows input.
  let layoutShift = null;
  if (M.shifts) {
    const since = mode === "open" ? M.since || 0 : 0;
    const entries = M.shifts.filter((e) => e.at >= since && (mode === "open" || !e.input));
    const moved = (a, b) => {
      if (!b.width && !b.height) return "was pushed off screen";
      if (!a.width && !a.height) return "was pushed on screen";
      const parts = [];
      const dy = Math.round(b.y - a.y);
      const dx = Math.round(b.x - a.x);
      if (dy) parts.push(`moved ${Math.abs(dy)}px ${dy > 0 ? "down" : "up"}`);
      if (dx) parts.push(`moved ${Math.abs(dx)}px ${dx > 0 ? "right" : "left"}`);
      // Sizes are of the part on screen, so they say something only for a box that stayed put.
      if (!parts.length && (Math.round(b.width - a.width) || Math.round(b.height - a.height)))
        parts.push(`went from ${Math.round(a.width)}×${Math.round(a.height)} to ${Math.round(b.width)}×${Math.round(b.height)}px`);
      return parts.join(" and ");
    };
    const movers = [];
    const told = new Set();
    for (const e of [...entries].sort((a, b) => b.value - a.value).slice(0, 3)) {
      for (const s of e.sources) {
        const el = s.node && (s.node.nodeType === 1 ? s.node : s.node.parentElement);
        if (!el || !el.isConnected || movers.length >= 3 || told.has(el)) continue;
        const how = moved(s.from, s.to);
        if (!how) continue; // moved by less than a pixel
        told.add(el);
        movers.push(`${where(el)} ${how}`);
      }
    }
    layoutShift = { value: Math.round(entries.reduce((a, e) => a + e.value, 0) * 1000) / 1000, shifts: entries.length, movers };
  }

  // ---------- controls that open something, and were not opened ----------
  const list = (m) => [...m.values()].sort((a, b) => b.count - a.count);
  const notOpened = new Map();
  const openTargets = [];
  if (mode === "rest") {
    const planned = new Set();
    for (const s of open) {
      const found = matches(s);
      openTargets.push({ selector: s, count: found.length });
      for (const el of found.slice(0, openLimit)) planned.add(el);
    }
    const KINDS = [
      ['[aria-haspopup]:not([aria-haspopup="false"])', (el) => `[aria-haspopup="${el.getAttribute("aria-haspopup")}"]`],
      ['[aria-expanded="false"]', () => '[aria-expanded="false"]'],
      ['[data-state="closed"]', () => '[data-state="closed"]'],
      ["details:not([open]) > summary", () => "summary"],
      ["[popovertarget]", () => "[popovertarget]"],
      ["[commandfor]", () => "[commandfor]"],
    ];
    const taken = new Set();
    for (const [s, how] of KINDS) {
      for (const el of matches(s)) {
        if (taken.has(el)) continue;
        if (s.startsWith("[data-state") && !el.matches(CONTROL)) continue; // a closed panel, not its trigger
        taken.add(el);
        if (planned.has(el)) continue;
        // data-state="closed" alone, with no aria-expanded or aria-haspopup, is how a tooltip or
        // hover card marks its trigger: it shows on hover or focus, and a click does not open it.
        const hover = s.startsWith("[data-state");
        const key = `${describe(el)}|${how(el)}`;
        const g = notOpened.get(key) || { control: describe(el), selector: how(el), hover, count: 0 };
        g.count++;
        notOpened.set(key, g);
      }
    }
  }

  return {
    fonts,
    familyCount: named.size,
    families: [...named],
    newFamilies: fresh ? [...named].filter((f) => !namedBefore.has(f)) : [],
    type: { checked, usedDefaults, selectors: sel, tooTall: tall.length, tall, overBudget: list(overBudget) },
    radii: {
      values: Object.fromEntries([...radiusCounts].sort((a, b) => b[1] - a[1])),
      offScale,
      notConcentric: list(concentric),
    },
    spacing: { offGrid: list(off), halfSteps: list(half), offsets: pulls, hitAreas },
    contrast: { candidates, controls },
    clippedText,
    overflow: { scrollWidth: scrollW, viewport: vw, causes },
    layoutShift,
    notOpened: list(notOpened),
    openTargets,
    state: fresh ? { changed: fresh.size, appeared: appeared.size, roots: roots.slice(0, 3).map(where) } : null,
  };
}

// Runs inside the page: the three stylesheets the ground reading switches between. They are
// constructed sheets, so the page's DOM is not touched and its style policy does not block them.
function sheets(action) {
  const M = window.__measure;
  if (action === "add") {
    const make = (css) => {
      const s = new CSSStyleSheet();
      s.replaceSync(css);
      return s;
    };
    // No transitions while reading: a text colour that fades back in would be read half-way.
    M.calm = make("*, *::before, *::after { transition: none !important; }");
    M.hide = make("* { -webkit-text-fill-color: transparent !important; -webkit-text-stroke-color: transparent !important; } svg text, svg tspan, svg textPath { fill: transparent !important; }");
    // The probe is stroked as well as filled, so even hairline type has pixels it covers in full.
    M.probe = make("* { -webkit-text-fill-color: #f0f !important; -webkit-text-stroke: 1.5px #f0f !important; } svg text, svg tspan, svg textPath { fill: #f0f !important; }");
    M.hide.disabled = M.probe.disabled = true;
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, M.calm, M.hide, M.probe];
  } else if (action === "remove") {
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== M.calm && s !== M.hide && s !== M.probe);
  } else {
    M.hide.disabled = action !== "hide";
    M.probe.disabled = action !== "probe";
  }
  void getComputedStyle(document.documentElement).color;
  return [Math.round(scrollX), Math.round(scrollY)];
}

// Runs inside the page: scroll if asked, then say where the pending texts and controls are in the
// viewport, and which of them sit under a fixed or sticky bar that is not theirs.
async function view({ texts, controls, y, into }) {
  const M = window.__measure;
  if (into !== undefined) M.texts[into]?.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
  else if (y !== undefined) scrollTo({ top: y, left: 0, behavior: "instant" });
  if (into !== undefined || y !== undefined)
    await Promise.race([
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      new Promise((r) => setTimeout(r, 200)),
    ]);
  const vw = document.documentElement.clientWidth;
  const vh = innerHeight;
  const name = (el) => {
    const tag = el.tagName.toLowerCase();
    if (el.id && !/^(radix-|headlessui-|react-aria)|^[:«_]r\w*[:»_]$/.test(el.id)) return `${tag}#${el.id}`;
    const cls = [...el.classList].filter((c) => /^[a-z][\w-]*$/i.test(c)).slice(0, 2);
    return cls.length ? `${tag}.${cls.join(".")}` : tag;
  };
  // Something that stays put while the page scrolls, drawn over this point, and not part of el.
  const coverOf = (el, x, y) => {
    for (const top of document.elementsFromPoint(x, y)) {
      if (top === el || top.contains(el) || el.contains(top)) return null;
      for (let n = top; n && n !== document.documentElement; n = n.parentElement) {
        const pos = getComputedStyle(n).position;
        if ((pos === "fixed" || pos === "sticky") && !n.contains(el)) return name(n);
      }
    }
    return null;
  };
  const out = { vw, vh, scroll: [Math.round(scrollX), Math.round(scrollY)], texts: [], controls: [] };
  const range = document.createRange();
  for (const i of texts) {
    const el = M.texts[i];
    if (!el || !el.isConnected) continue;
    const box = el.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= vh || box.right <= 0 || box.left >= vw) continue;
    const rects = [];
    let cover = null;
    for (const n of el.childNodes) {
      if (rects.length >= 6) break;
      if (n.nodeType !== 3 || !n.textContent.trim()) continue;
      range.selectNodeContents(n);
      for (const r of range.getClientRects()) {
        if (rects.length >= 6) break;
        const x0 = Math.max(0, Math.floor(r.left));
        const y0 = Math.max(0, Math.floor(r.top));
        const x1 = Math.min(vw, Math.ceil(r.right));
        const y1 = Math.min(vh, Math.ceil(r.bottom));
        if (x1 - x0 < 2 || y1 - y0 < 4) continue;
        const over = coverOf(el, (x0 + x1) / 2, (y0 + y1) / 2);
        if (over) cover = over;
        else rects.push([x0, y0, x1, y1]);
      }
    }
    if (rects.length || cover) out.texts.push([i, rects, cover]);
  }
  for (const j of controls) {
    const el = M.controls[j];
    if (!el || !el.isConnected) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8 || r.left < 3 || r.top < 3 || r.right > vw - 3 || r.bottom > vh - 3) continue;
    if (coverOf(el, (r.left + r.right) / 2, (r.top + r.bottom) / 2)) continue;
    out.controls.push([j, [r.left, r.top, r.right, r.bottom]]);
  }
  return out;
}

// ---------- reading pixels ----------

// Enough of PNG for a browser screenshot: 8-bit RGB or RGBA, not interlaced.
function decodePng(buf) {
  let pos = 8;
  let w = 0, h = 0, depth = 0, type = 0, interlace = 0;
  const idat = [];
  while (pos + 8 <= buf.length) {
    const len = buf.readUInt32BE(pos);
    const tag = buf.toString("latin1", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (tag === "IHDR") {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4);
      depth = data[8]; type = data[9]; interlace = data[12];
    } else if (tag === "IDAT") idat.push(data);
    else if (tag === "IEND") break;
    pos += 12 + len;
  }
  if (depth !== 8 || (type !== 2 && type !== 6) || interlace) throw new Error("a screenshot in a PNG format this script does not read");
  const bpp = type === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const px = new Uint8Array(h * stride);
  for (let y = 0, p = 0; y < h; y++) {
    const f = raw[p++];
    const row = y * stride;
    const up = row - stride;
    if (f === 0) px.set(raw.subarray(p, p + stride), row);
    else if (f === 1) for (let x = 0; x < stride; x++) px[row + x] = raw[p + x] + (x >= bpp ? px[row + x - bpp] : 0);
    else if (f === 2) for (let x = 0; x < stride; x++) px[row + x] = raw[p + x] + (y ? px[up + x] : 0);
    else if (f === 3) for (let x = 0; x < stride; x++) px[row + x] = raw[p + x] + (((x >= bpp ? px[row + x - bpp] : 0) + (y ? px[up + x] : 0)) >> 1);
    else if (f === 4)
      for (let x = 0; x < stride; x++) {
        const a = x >= bpp ? px[row + x - bpp] : 0;
        const b = y ? px[up + x] : 0;
        const c = x >= bpp && y ? px[up + x - bpp] : 0;
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        px[row + x] = raw[p + x] + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
      }
    else throw new Error("a screenshot with a PNG filter this script does not read");
    p += stride;
  }
  return { w, h, bpp, px };
}

const LINEAR = Float64Array.from({ length: 256 }, (_, v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
const lum = (c) => 0.2126 * LINEAR[c[0]] + 0.7152 * LINEAR[c[1]] + 0.0722 * LINEAR[c[2]];
const contrast = (a, b) => {
  const la = lum(a);
  const lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};
const byte = (v) => Math.max(0, Math.min(255, Math.round(v)));
const blend = (top, alpha, under) => [0, 1, 2].map((i) => byte(top[i] * alpha + under[i] * (1 - alpha)));
const hex = (c) => "#" + c.slice(0, 3).map((v) => byte(v).toString(16).padStart(2, "0")).join("");
const quantile = (values, q) => {
  const s = Float64Array.from(values).sort();
  return s[Math.min(s.length - 1, Math.floor(s.length * q))];
};

// One text against screenshots of the same view: hidden (the ground alone), probe (every text
// repainted and thickened in one known colour, so its glyphs show whatever the ground is), and,
// when there is doubt, natural. The ground is read under and just around the glyphs. The text's
// colour is the declared one, and a failure is kept only if the natural screenshot shows that
// colour there. Returns { state }: "none" no glyph pixels in view, "doubt" needs the natural
// screenshot, "read", or "mismatch" when the colour cannot be established.
function readText(hidden, probe, natural, rects, cand, k) {
  const W = hidden.w;
  const H = hidden.h;
  let area = 0;
  for (const r of rects) area += (r[2] - r[0]) * (r[3] - r[1]) * k * k;
  const step = Math.max(1, Math.floor(Math.sqrt(area / SAMPLE_CAP)));
  const cover = [];
  const astray = [];
  const moved = [];
  const at = [];
  for (const r of rects) {
    const x0 = Math.max(0, Math.round(r[0] * k));
    const y0 = Math.max(0, Math.round(r[1] * k));
    const x1 = Math.min(W, Math.round(r[2] * k));
    const y1 = Math.min(H, Math.round(r[3] * k));
    for (let y = y0; y < y1; y += step) {
      for (let x = x0; x < x1; x += step) {
        const p = y * W + x;
        const ih = p * hidden.bpp;
        const ip = p * probe.bpp;
        const gr = hidden.px[ih], gg = hidden.px[ih + 1], gb = hidden.px[ih + 2];
        const dr = probe.px[ip] - gr, dg = probe.px[ip + 1] - gg, db = probe.px[ip + 2] - gb;
        if (Math.abs(dr) < INK_DIFF && Math.abs(dg) < INK_DIFF && Math.abs(db) < INK_DIFF) continue;
        // Where the probe colour, at this text's opacity, would take this pixel if it covered it.
        const vr = (PROBE[0] - gr) * cand.op, vg = (PROBE[1] - gg) * cand.op, vb = (PROBE[2] - gb) * cand.op;
        const vv = vr * vr + vg * vg + vb * vb;
        if (vv < 400) continue; // the ground is the probe's own colour here: nothing to tell apart
        const c = (dr * vr + dg * vg + db * vb) / vv;
        const dd = dr * dr + dg * dg + db * db;
        const er = dr - c * vr, eg = dg - c * vg, eb = db - c * vb;
        cover.push(c);
        astray.push(Math.sqrt((er * er + eg * eg + eb * eb) / dd));
        moved.push(dd);
        at.push(p);
      }
    }
  }
  if (cover.length < MIN_INK) return { state: "none" };
  const alpha = cand.fg[3] * cand.op;
  const pixel = (shot, i) => {
    const n = at[i] * shot.bpp;
    return [shot.px[n], shot.px[n + 1], shot.px[n + 2]];
  };

  // The probe's strongest pixels must be the probe colour at this text's opacity. Fainter, stronger
  // or off-colour, and something else decides how the text looks: a blend, a filter, a faded layer
  // with a fill of its own, a layer above. Then its declared colour says nothing about its pixels.
  const full = quantile(cover, 0.95);
  const body = [];
  for (let i = 0; i < cover.length; i++) if (cover[i] >= full * 0.5) body.push(i);
  const plain = full >= COVERAGE[0] && full <= COVERAGE[1] && body.length >= MIN_INK && quantile(body.map((i) => astray[i]), 0.5) <= 0.3;
  if (plain) {
    // The worst tenth of these pixels, by the contrast the declared colour has on each one's ground.
    const judge = (pixels) => {
      const ratios = pixels.map((i) => {
        const g = pixel(hidden, i);
        return contrast(blend(cand.fg, alpha, g), g);
      });
      const order = ratios.map((_, n) => n).sort((a, b) => ratios[a] - ratios[b]);
      const worst = order[Math.min(order.length - 1, Math.floor(order.length * WORST_SHARE))];
      const median = ratios[order[order.length >> 1]];
      const g = pixel(hidden, pixels[worst]);
      return { state: "read", ratio: ratios[worst], median, ground: g, shown: blend(cand.fg, alpha, g), varies: median / ratios[worst] > 1.15 };
    };
    const read = judge(body);
    if (read.ratio >= cand.need) return read;
    if (!natural) return { state: "doubt" };
    // Proof before a failure. Keep only the pixels where the untouched screenshot shows this text:
    // its declared colour laid on that ground, at some strength, and never beyond it. That drops
    // the glyphs of a neighbouring line that reach into this one, and it drops everything if the
    // text is not drawn in its declared colour at all. Where the declared colour is the ground's
    // own, the proof is that nothing shows on a pixel the probe covered in full.
    const kept = [];
    for (const i of body) {
      const gi = pixel(hidden, i);
      const ni = pixel(natural, i);
      const want = blend(cand.fg, alpha, gi);
      const d = [ni[0] - gi[0], ni[1] - gi[1], ni[2] - gi[2]];
      const v = [want[0] - gi[0], want[1] - gi[1], want[2] - gi[2]];
      const dd = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
      const vv = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
      if (vv < 36) {
        if (dd <= 100 && cover[i] >= full * 0.9) kept.push(i);
        continue;
      }
      const c = (d[0] * v[0] + d[1] * v[1] + d[2] * v[2]) / vv;
      if (c < 0.2 || c > 1.12) continue;
      if (Math.hypot(d[0] - c * v[0], d[1] - c * v[1], d[2] - c * v[2]) > Math.sqrt(dd) * 0.3 + 6) continue;
      kept.push(i);
    }
    if (kept.length >= MIN_INK && kept.length >= body.length * 0.2) return judge(kept);
  } else if (!natural) return { state: "doubt" };

  // The declared colour does not hold. The untouched pixels still give a floor: a glyph pixel is
  // never further from its ground than the text's true colour is. Enough for a pass on a flat
  // ground, never for a failure.
  const most = quantile(moved, 0.95);
  const strong = [];
  for (let i = 0; i < moved.length; i++) if (moved[i] >= most * 0.25) strong.push(i);
  if (strong.length < MIN_INK) return { state: "mismatch" };
  const lums = strong.map((i) => lum(pixel(hidden, i)));
  if ((quantile(lums, 0.9) + 0.05) / (quantile(lums, 0.1) + 0.05) > 1.1) return { state: "mismatch" };
  const floor = quantile(strong.map((i) => contrast(pixel(natural, i), pixel(hidden, i))), 0.9);
  if (floor >= cand.need) return { state: "read", ratio: floor, median: floor, ground: pixel(hidden, strong[0]), shown: pixel(natural, strong[0]), varies: false };
  return { state: "mismatch" };
}

// A control's border against what is outside it, both read from the screenshot with text hidden.
// Returns null when it cannot be read in this view, { drop } when it needs no note.
function readBorder(shot, rect, ctrl, k) {
  const [l, t, r, b] = rect.map((v) => v * k);
  const bw = Math.max(1, ctrl.width * k);
  const pick = (x, y) => {
    x = Math.floor(x);
    y = Math.floor(y);
    if (x < 0 || y < 0 || x >= shot.w || y >= shot.h) return null;
    const i = (y * shot.w + x) * shot.bpp;
    return [shot.px[i], shot.px[i + 1], shot.px[i + 2]];
  };
  const outside = [], inside = [], line = [];
  for (const f of [0.35, 0.5, 0.65]) {
    const x = l + (r - l) * f;
    const y = t + (b - t) * f;
    outside.push(pick(x, t - 2), pick(x, b + 1), pick(l - 2, y), pick(r + 1, y));
    inside.push(pick(x, t + bw + 1), pick(x, b - bw - 2), pick(l + bw + 1, y), pick(r - bw - 2, y));
    line.push(pick(x, t + bw / 2), pick(x, b - bw / 2 - 0.01), pick(l + bw / 2, y), pick(r - bw / 2 - 0.01, y));
  }
  if ([...outside, ...inside, ...line].some((p) => !p)) return null;
  const mid = (pts) => [0, 1, 2].map((ch) => quantile(pts.map((p) => p[ch]), 0.5));
  const out = mid(outside);
  const drawn = mid(line);
  const want = blend(ctrl.border, ctrl.border[3], out);
  const v = want.map((c, i) => c - out[i]);
  const d = drawn.map((c, i) => c - out[i]);
  const vv = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
  if (vv < 9) {
    if (Math.max(...d.map(Math.abs)) > 6) return { drop: true }; // not drawn as declared: say nothing
  } else {
    const c = (d[0] * v[0] + d[1] * v[1] + d[2] * v[2]) / vv;
    const err = Math.hypot(d[0] - c * v[0], d[1] - c * v[1], d[2] - c * v[2]);
    if (c < 0.5 || c > 1.15 || err > Math.hypot(...d) * 0.35 + 4) return { drop: true };
  }
  if (contrast(mid(inside), out) >= 1.1) return { drop: true }; // its fill is an edge too
  const ratio = contrast(want, out);
  if (ratio >= 3) return { drop: true };
  return { ratio, border: hex(want), bg: hex(out) };
}

const WHY = {
  pattern: "its fill is a pattern or gradient, not one colour",
  clip: "gradient text (background-clip: text)",
  mismatch: "what is drawn there does not match its colour (a blend mode, filter, mask, faded layer, or something over the text)",
  none: "",
};

// Scroll the page through the texts and controls the audit listed, screenshot each view with the
// text hidden and with it repainted, and turn the audit's candidates into contrast results.
async function readGrounds(page, r, mode) {
  const cands = r.contrast.candidates;
  const ctrls = r.contrast.controls;
  const pending = new Set();
  const pendingControls = new Set(ctrls.keys());
  const why = new Map();
  const readings = new Map();
  const borders = [];
  cands.forEach((c, i) => (c.why ? why.set(i, c.why) : pending.add(i)));

  if (pending.size || pendingControls.size) {
    let cdp = null;
    try { cdp = await page.context().newCDPSession(page); } catch {}
    const snap = async () => {
      let buf;
      try {
        buf = Buffer.from((await cdp.send("Page.captureScreenshot", { format: "png", optimizeForSpeed: true })).data, "base64");
      } catch {
        buf = await page.screenshot({ type: "png", animations: "allow", caret: "initial", scale: "css" });
      }
      return decodePng(buf);
    };
    const set = (state) => page.evaluate(sheets, state);
    let vh = 900;
    try {
      await set("add");
      // One view: returns the texts it could say something about, read or not.
      const pass = async (move) => {
        const v = await page.evaluate(view, { texts: [...pending], controls: [...pendingControls], ...move });
        vh = v.vh;
        const judged = v.texts.filter((t) => t[2]).map((t) => t[0]);
        const readable = v.texts.filter((t) => t[1].length);
        if (!readable.length && !v.controls.length) {
          for (const [i, , cover] of v.texts) if (cover && why.get(i) !== "mismatch") why.set(i, `under ${cover}`);
          return judged;
        }
        await set("hide");
        const hidden = await snap();
        let probe = null;
        if (readable.length) {
          await set("probe");
          probe = await snap();
        }
        const k = hidden.w / v.vw;
        const got = [];
        const doubt = [];
        for (const [i, rects] of readable) {
          const read = readText(hidden, probe, null, rects, cands[i], k);
          if (read.state === "doubt") doubt.push([i, rects]);
          else got.push([i, read]);
        }
        const [sx, sy] = await set("show");
        if (doubt.length) {
          const natural = await snap();
          for (const [i, rects] of doubt) got.push([i, readText(hidden, probe, natural, rects, cands[i], k)]);
        }
        if (sx !== v.scroll[0] || sy !== v.scroll[1]) return judged; // the page moved under the camera
        for (const [i, , cover] of v.texts) if (cover && why.get(i) !== "mismatch") why.set(i, `under ${cover}`);
        for (const [i, read] of got) {
          if (read.state !== "none") judged.push(i);
          if (read.state === "read") { readings.set(i, read); pending.delete(i); why.delete(i); }
          else if (read.state === "mismatch") why.set(i, "mismatch");
        }
        for (const [j, rect] of v.controls) {
          const read = readBorder(hidden, rect, ctrls[j], k);
          if (!read) continue;
          pendingControls.delete(j);
          if (!read.drop) borders.push({ ...read, where: ctrls[j].where });
        }
        return judged;
      };

      // Where the page stands, then down the page to each text not yet read.
      await pass({});
      const tried = new Set();
      for (let n = 0; n < SWEEP_LIMIT; n++) {
        let next = null;
        for (const i of pending) if (!tried.has(`t${i}`) && (!next || cands[i].top < next.top)) next = { top: cands[i].top };
        for (const j of pendingControls) if (!tried.has(`c${j}`) && (!next || ctrls[j].top < next.top)) next = { top: ctrls[j].top };
        if (!next) break;
        // The next unread text goes a little below the top, clear of most sticky headers.
        const y = Math.max(0, Math.round(next.top - vh * 0.15));
        for (const i of pending) if (cands[i].top >= next.top && cands[i].top < y + vh * 0.95) tried.add(`t${i}`);
        for (const j of pendingControls) if (ctrls[j].top >= next.top && ctrls[j].top < y + vh * 0.95) tried.add(`c${j}`);
        await pass({ y });
      }
      // What is left sits in a scroller of its own, or under a bar: bring each into view itself.
      // Text whose pixels did not match its colour was in view already; scrolling will not change it.
      const retried = new Set();
      for (let n = 0, idle = 0; n < RETRY_LIMIT && idle < 3; n++) {
        let next = null;
        for (const i of pending) if (!retried.has(i) && why.get(i) !== "mismatch") { next = i; break; }
        if (next === null) break;
        retried.add(next);
        const before = pending.size;
        for (const i of await pass({ into: next })) retried.add(i);
        idle = pending.size < before ? 0 : idle + 1;
      }
    } catch (e) {
      WHY.capture = `the page could not be captured (${String(e.message || e).split("\n")[0]})`;
      for (const i of pending) why.set(i, "capture");
    } finally {
      try {
        await set("remove");
        if (mode === "rest") await page.evaluate(() => scrollTo({ top: 0, left: 0, behavior: "instant" }));
        await cdp?.detach();
      } catch {}
    }
  }

  const failures = new Map();
  for (const [i, read] of readings) {
    const c = cands[i];
    if (read.ratio >= c.need) continue;
    const key = `${hex(read.shown)}|${hex(read.ground.map((v) => Math.round(v / 16) * 16))}|${c.need}`;
    const g = failures.get(key) || {
      ratio: Math.floor(read.ratio * 10) / 10, need: c.need, fg: hex(read.shown), bg: hex(read.ground),
      text: c.text, where: c.where, count: 0, median: read.varies ? Math.floor(read.median * 10) / 10 : null,
    };
    g.count++;
    failures.set(key, g);
  }
  // Not read, by reason. "none" is text that draws nothing at rest; the others could not be judged.
  const groups = new Map();
  for (const i of cands.keys()) {
    if (readings.has(i)) continue;
    const reason = why.get(i) || "none";
    const g = groups.get(reason) || { reason, why: reason.startsWith("under ") ? `it stays ${reason} wherever the page is scrolled` : WHY[reason], count: 0, examples: [] };
    g.count++;
    if (g.examples.length < 3) g.examples.push(`"${cands[i].text}" (${cands[i].where})`);
    groups.set(reason, g);
  }
  const notDrawn = groups.get("none") || null;
  groups.delete("none");
  const covered = [...groups.values()].filter((g) => g.reason.startsWith("under "));
  const unread = [...groups.values()].filter((g) => !g.reason.startsWith("under "));
  const borderGroups = new Map();
  for (const b of borders) {
    const key = `${b.border}|${b.bg}`;
    const g = borderGroups.get(key) || { ratio: Math.floor(b.ratio * 10) / 10, border: b.border, bg: b.bg, where: b.where, count: 0 };
    g.count++;
    borderGroups.set(key, g);
  }
  r.contrast = {
    failures: [...failures.values()].sort((a, b) => a.ratio - b.ratio),
    measured: readings.size,
    unknown: unread.reduce((a, g) => a + g.count, 0),
    unread,
    covered,
    notDrawn,
    controlBorders: [...borderGroups.values()].sort((a, b) => b.count - a.count),
  };
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const times = (n) => (n > 1 ? ` ×${n}` : "");

function report(url, width, r) {
  const lines = [];
  let failures = 0;
  const bad = (s) => { failures++; lines.push(`  FAIL ${s}`); };
  const note = (s) => lines.push(`  note ${s}`);
  const o = r.opened;
  lines.push(`\n== ${url} @ ${width}px${o ? (o.control ? `, after clicking ${o.control} (--open "${o.selector}", ${o.index} of ${o.of})` : `, --open "${o.selector}"`) : ""}`);
  if (r.skipped) {
    note(r.skipped);
    return { text: lines.join("\n"), failures };
  }
  if (o) {
    if (!r.state.changed) {
      note("nothing appeared or changed after the click, so there is nothing more to measure");
      return { text: lines.join("\n"), failures };
    }
    lines.push(`opened: ${plural(r.state.changed, "element")} appeared or changed${r.state.roots.length ? ` (${r.state.roots.join(", ")})` : ""}; only those are measured here`);
  }

  const fams = r.fonts.map((f) => `${f.family} (${f.status}; ${f.weights.join("/")})`).join(", ");
  lines.push(`fonts: ${fams || "no text"}`);
  if (r.familyCount > 2 && (!o || r.newFamilies.length))
    bad(`${r.familyCount} families on one page; the budget is two (${o ? `this adds ${r.newFamilies.join(", ")}` : r.families.join(", ")}; generic names are not counted)`);
  for (const f of r.fonts) {
    if (/^(missing|not loaded)/.test(f.status)) bad(`${f.family}: ${f.status}`);
    for (const p of f.problems) bad(`${f.family} ${p}`);
  }

  const t = r.type;
  lines.push(`type budget: ${plural(t.checked, "component")} checked${t.usedDefaults ? " (common containers; mark roots with data-component for exact boundaries)" : ` (${t.selectors.join(", ")})`}${t.tooTall ? `, ${t.tooTall} taller than ${TALL_SCREENS === 2 ? "two" : TALL_SCREENS} screens not checked` : ""}`);
  for (const g of t.overBudget.slice(0, 8))
    bad(`${g.component}${times(g.count)}: ${g.sizes.length} sizes (${g.sizes.join(", ")}), ${g.weights.length} weights (${g.weights.join(", ")}); the budget is three of each in one component`);
  for (const g of t.tall.slice(0, 6))
    note(`type budget not checked for ${g.component}: at ${g.height}px it is taller than ${TALL_SCREENS === 2 ? "two" : TALL_SCREENS} screens, so it is read as a page region, not one component. It holds ${plural(g.sizes.length, "size")} (${g.sizes.join(", ")}) and ${plural(g.weights.length, "weight")} (${g.weights.join(", ")}); mark its parts with data-component to check them`);
  if (t.tall.length > 6) note(`and ${t.tall.length - 6} more taller than two screens`);

  lines.push(`radii: ${Object.entries(r.radii.values).map(([v, n]) => `${v}px ×${n}`).join(", ") || "none"}`);
  if (r.radii.offScale.length) bad(`radii off the 4px scale: ${r.radii.offScale.map((v) => v + "px").join(", ")} (shadcn's derived scale gives 6, 10, 14, 18, 22)`);
  for (const g of r.radii.notConcentric.slice(0, 6))
    bad(`${g.actual}px inside ${g.outer}px at ${g.inset}px inset; concentric is ${g.expected}px${times(g.count)} (${g.where}); inner = outer − inset${g.expected === 0 ? ", which is square once the inset reaches the outer radius" : ""}`);

  const sp = r.spacing;
  const unchecked = [sp.offsets ? `${plural(sp.offsets, "negative margin")} read as ${sp.offsets === 1 ? "an offset" : "offsets"}` : "", sp.hitAreas ? `${plural(sp.hitAreas, "hit-area padding")} cancelled by ${sp.hitAreas === 1 ? "its" : "their"} margin` : ""].filter(Boolean);
  lines.push(`spacing: ${plural(sp.offGrid.length, "off-grid value")}, ${plural(sp.halfSteps.length, "half-step value")}${unchecked.length ? `; not checked: ${unchecked.join(", ")}` : ""}`);
  for (const g of sp.offGrid.slice(0, 8)) bad(`off the 8px grid: ${g.value}${times(g.count)} (${g.where})`);
  for (const g of sp.halfSteps.slice(0, 5))
    note(`half-step ${g.value}${times(g.count)} (${g.where}); legal only where 8px overflows${g.target ? `${g.target < g.count ? ` (${g.target} of them make` : " (it makes"} a 44px touch target)` : ""}`);

  const c = r.contrast;
  const under = c.covered.reduce((a, g) => a + g.count, 0);
  const aside = [
    c.unknown ? `${plural(c.unknown, "text element")} could not be read` : "",
    under ? `${under} covered by a fixed layer` : "",
    c.notDrawn ? `${c.notDrawn.count} not drawn at rest` : "",
  ].filter(Boolean);
  lines.push(`contrast: ${c.failures.length ? `${plural(c.failures.length, "color pair")} below the minimum` : c.measured ? "all measured text passes" : "no text measured"}${aside.length ? `; ${aside.join(", ")}` : ""}`);
  for (const g of c.failures.slice(0, 8))
    bad(`${g.ratio}:1, needs ${g.need}:1: ${g.fg} on ${g.bg}${times(g.count)}, "${g.text}" (${g.where})${g.median ? `; the ground varies, this is its worst tenth (${g.median}:1 at the middle)` : ""}`);
  for (const g of [...c.unread, ...c.covered].slice(0, 8))
    note(`contrast not read${times(g.count)}: ${g.examples.join(", ")}${g.count > g.examples.length ? "…" : ""}: ${g.why}`);
  if (c.notDrawn)
    note(`contrast not read for ${plural(c.notDrawn.count, "text element")} that ${c.notDrawn.count === 1 ? "draws" : "draw"} no pixels at rest (clipped, covered, off screen or transparent): ${c.notDrawn.examples.join(", ")}${c.notDrawn.count > c.notDrawn.examples.length ? "…" : ""}`);
  for (const g of c.controlBorders.slice(0, 4))
    note(`control border ${g.ratio}:1 (${g.border} on ${g.bg})${times(g.count)} (${g.where}); needs 3:1 when the border is the control's only edge`);

  if (r.clippedText.length) for (const g of r.clippedText) bad(`text clipped by ${g.by}, which hides overflow without an ellipsis or line clamp: "${g.text}" (${g.where})`);
  else lines.push("clipping: none");

  const wide = r.overflow.scrollWidth > r.overflow.viewport + 1;
  if (wide && (!o || r.overflow.causes.length)) {
    bad(`page scrolls sideways: ${r.overflow.scrollWidth}px wide in a ${r.overflow.viewport}px viewport`);
    for (const g of r.overflow.causes) note(`${g.where} sticks out ${g.by}px`);
  } else lines.push("overflow: none");

  const ls = r.layoutShift;
  if (!ls) lines.push("layout shift: not measured, this browser does not report it");
  else if (o) {
    if (ls.value > SHIFT_NOTE) note(`the click moved what was already on the page (layout shift ${ls.value}): ${ls.movers.join("; ") || "sources not reported"}. Fine where it opens in place, a jump where it was meant to float`);
    else lines.push("layout shift: nothing already on the page moved");
  } else {
    const what = `${ls.value}${ls.movers.length ? `: ${ls.movers.join("; ")}` : ""}`;
    if (ls.value > SHIFT_FAIL) bad(`layout shift ${what}; the limit is ${SHIFT_FAIL}, with images and fonts arriving ${LATE_RESOURCE_MS}ms late`);
    else if (ls.value > SHIFT_NOTE) note(`layout shift ${what}; fails above ${SHIFT_FAIL}, with images and fonts arriving ${LATE_RESOURCE_MS}ms late`);
    else lines.push(`layout shift: ${ls.value}`);
  }

  const byClick = r.notOpened.filter((g) => !g.hover);
  const byHover = r.notOpened.filter((g) => g.hover);
  if (byClick.length) {
    const n = byClick.reduce((a, g) => a + g.count, 0);
    note(`${plural(n, "control")} that ${n === 1 ? "opens" : "open"} something ${n === 1 ? "was" : "were"} not opened, so what ${n === 1 ? "it shows" : "they show"} is unmeasured: ${byClick.slice(0, 6).map((g) => `${g.control}${times(g.count)} ${g.selector}`).join(", ")}${byClick.length > 6 ? "…" : ""}. Measure with --open "<selector>"`);
  }
  if (byHover.length) {
    const n = byHover.reduce((a, g) => a + g.count, 0);
    note(`${plural(n, "control")} ${n === 1 ? "shows" : "show"} something on hover or focus (data-state="closed" with no aria-expanded: a tooltip or hover card), unmeasured and out of reach of --open, which clicks: ${byHover.slice(0, 6).map((g) => `${g.control}${times(g.count)}`).join(", ")}${byHover.length > 6 ? "…" : ""}`);
  }

  return { text: lines.join("\n"), failures };
}

// Load the page and bring it to rest: fonts in, one scroll to the bottom and back, animations done.
async function load(page, url, opts, again) {
  if (again) await page.goto("about:blank"); // so the same address loads afresh, even with a #fragment
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  // Scroll through once so lazy images and in-view reveals reach their final state.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
      scrollTo({ top: y, left: 0, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 50));
    }
    scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
  await page.waitForTimeout(opts.wait);
  await settle(page);
}

// Wait, up to a second, for animations that end. Ones that loop are left running.
async function settle(page) {
  await page.evaluate(async () => {
    const until = performance.now() + 1000;
    for (;;) {
      const running = document.getAnimations().filter((a) => {
        if (a.playState !== "running" || a.timeline !== document.timeline) return false;
        const end = a.effect?.getComputedTiming().endTime;
        return Number.isFinite(Number(end));
      });
      const left = until - performance.now();
      if (!running.length || left <= 0) return;
      await Promise.race([Promise.allSettled(running.map((a) => a.finished)), new Promise((r) => setTimeout(r, left))]);
    }
  }).catch(() => {});
}

async function measure(page, opts, state) {
  const r = await page.evaluate(audit, {
    selectors: opts.components, defaults: DEFAULT_COMPONENTS, open: opts.open, openLimit: OPEN_LIMIT,
    tallScreens: TALL_SCREENS, target: null, ...state,
  });
  if (!r.lost) await readGrounds(page, r, state.mode);
  return r;
}

const samePage = (a, b) => a.split("#")[0] === b.split("#")[0];

const opts = parseArgs(process.argv.slice(2));
const pw = loadPlaywright();
if (!pw) fail("Playwright not found. In the project, run: npm i -D playwright-core");
const browser = await launch(pw.chromium, opts.browser);
if (opts.open.length) {
  const page = await browser.newPage();
  const wrong = await page.evaluate((list) => list.filter((s) => { try { document.querySelector(s); return false; } catch { return true; } }), opts.open);
  await page.close();
  if (wrong.length) {
    await browser.close();
    fail(`--open ${JSON.stringify(wrong[0])} is not a CSS selector`);
  }
}
const results = [];
let failures = 0;
try {
  for (const url of opts.urls) {
    for (const width of opts.widths) {
      const context = await browser.newContext({
        viewport: { width, height: width < 600 ? 844 : 900 },
        reducedMotion: "reduce",
        deviceScaleFactor: 1,
      });
      await context.addInitScript(watchShifts);
      const page = await context.newPage();
      await page.route("**/*", async (route) => {
        if (/^(image|font|media)$/.test(route.request().resourceType())) await new Promise((r) => setTimeout(r, LATE_RESOURCE_MS));
        await route.continue().catch(() => {});
      });
      const record = (r) => {
        results.push({ url, width, ...r });
        if (opts.json) return;
        const out = report(url, width, r);
        failures += out.failures;
        console.log(out.text);
      };
      try {
        await load(page, url, opts, false);
        const rest = await measure(page, opts, { mode: "rest" });
        record(rest);
        for (const { selector, count } of rest.openTargets) {
          if (!count) { record({ opened: { selector }, skipped: "it matches nothing visible on this page at this width" }); continue; }
          const n = Math.min(count, OPEN_LIMIT);
          for (let index = 0; index < n; index++) {
            await load(page, url, opts, true);
            const here = page.url();
            const mark = await page.evaluate(audit, { selectors: [], defaults: [], mode: "mark", target: { selector, index } });
            const opened = { selector, index: index + 1, of: count, control: mark.label };
            if (!mark.label) { record({ opened: { selector }, skipped: `match ${index + 1} of ${count} was not there after a fresh load` }); continue; }
            try {
              const handle = await page.evaluateHandle(() => window.__measure.target);
              await handle.asElement().click({ timeout: 4000 });
            } catch (e) {
              record({ opened, skipped: `could not click it: ${String(e.message || e).split("\n")[0]}` });
              continue;
            }
            await page.waitForTimeout(opts.wait);
            await settle(page);
            if (!samePage(here, page.url())) { record({ opened, skipped: `the click went to ${page.url()}; measure that page by its address` }); continue; }
            const r = await measure(page, opts, { mode: "open" });
            record(r.lost ? { opened, skipped: "the click loaded another page; measure that page by its address" } : { ...r, opened });
          }
          if (count > n) record({ opened: { selector }, skipped: `the first ${n} of ${count} matches were opened; narrow the selector to reach the rest` });
        }
      } catch (e) {
        failures++;
        console.error(`\n== ${url} @ ${width}px\n  could not measure: ${String(e.message || e).split("\n")[0]}`);
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
}
const renders = results.filter((r) => !r.opened).length;
const states = results.filter((r) => r.opened && !r.skipped).length;
if (opts.json) {
  console.log(JSON.stringify(results, null, 2));
  for (const r of results) failures += report(r.url, r.width, r).failures;
} else {
  console.log(`\n${failures ? plural(failures, "failure") : "no failures"} across ${plural(renders, "page render")}${states ? ` and ${plural(states, "opened state")}` : ""}`);
}
process.exit(failures ? 1 : 0);
