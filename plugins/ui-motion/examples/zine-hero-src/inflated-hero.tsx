'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Matter from 'matter-js';
import { Magnetic, Reveal } from './motion';
import { loadOutlines, type GlyphOutline } from './inflated-softbody';

/**
 * Inflated-type hero — Studio Kilns "Too Much To Watch" energy, built
 * on Matter.js.
 *
 * One LLM name at a time fills the panel. Each letter is a Matter
 * SOFT BODY: a lattice of circle particles joined by constraints
 * (structural + shear + anti-fold), with shape-memory forces pulling
 * every particle back to its planned slot. The glyph outline renders
 * through the particle lattice via bilinear FFD, so contact genuinely
 * dents and squishes the letterform — but every collision (letters,
 * copy, walls, pointer) is resolved by Matter's engine, not hand-rolled
 * math.
 *
 * The copy — centered label, subtitle, CTA buttons, nav items — are
 * static bodies built from measured DOM rects, so avoidance is genuine
 * collision detection, engine-grade. A render-level SVG mask cut from
 * the same rects guarantees ink can never paint over the copy even
 * mid-impact (the goo filter's fringe is clipped too).
 *
 * Every CYCLE_MS the word pops letter by letter into white confetti
 * (synced with the label's "invisible" defocus wash), then the next
 * name balloons in — kinematic Body.scale growth that shoulders the
 * neighbors aside through the solver.
 */

const { Engine, Bodies, Body, Composite } = Matter;

// The rotation — mirrors the terrain hero's list.
const WORDS = ['CHATGPT', 'CLAUDE', 'GEMINI', 'PERPLEXITY', 'GROK'];

// Panel matches the Zine logo color and letters the paper tone, both
// via theme vars so the swiss/lightfield toggle restyles the hero
// (lightfield remaps --mkt-electric to #00f). Fallbacks mirror the
// swiss palette.
const PANEL = 'var(--mkt-electric, #2E5BAE)';
const LETTER = 'var(--mkt-paper, #F4F2ED)';

const VB_W = 1000;
const VB_H_DEFAULT = 640;
// OT2049 Bold on every screen. The composition is viewBox-relative, so
// the SAME letterforms paint at every size — only their pixel size
// changes. Black was tried for wide screens (≥1800px) and read as
// bloated: the goo dilate on top of Black's mass closes the counters
// into pin-holes once a letter is 400px tall. Bold keeps the balloon
// mass but draws real counters at any scale.
const FONT_BOLD = '/fonts/OT2049-Bold.ttf';
const LABEL_MARGIN_Y = 20; // keep-out gap above/below the label
const MAX_ROWS = 3;

// ── Layout tuning (locked — the live Typeface-lab controls are gone) ──
const CFG = {
  /** Fraction of each row the glyph caps occupy (text size). */
  textFill: 0.84,
  /** Margin between the letters and the panel edge, viewBox units. */
  pad: 30,
  /** Keep-out gap beside the centered label, viewBox units. */
  labelGapX: 26,
  /** Goo filter strength at full hover (0 = never melts, 2 = soup). */
  goo: 1,
};

// ── Physics tuning ──
// Each letter is a Matter soft body: a GRID_X×GRID_Y lattice of circle
// particles joined by constraints. The engine owns every collision;
// the glyph outline renders through the lattice via bilinear FFD, so
// contact genuinely dents and squishes the letterform.
const GRID_X = 4;
const GRID_Y = 3;
const GN = GRID_X * GRID_Y;
const STIFF_STRUCT = 0.9;
const STIFF_SHEAR = 0.6;
const STIFF_BEND = 0.75; // skip-one constraints — resist folding
const CON_DAMP = 0.18;
const HOME_K = 5e-4; // shape-memory pull toward the target lattice (×mass)
const FRICTION_AIR = 0.12;
const RESTITUTION = 0.2;
const POINTER_R = 46;
const BUMP_AMP = 0.85; // hovered letter grows up to +85%
const BUMP_SIGMA = 140;
const GOO_EASE = 0.12; // per-frame easing of the hover goo strength (~300ms ramp)
const DISPLAY_SMOOTH = 0.22; // render-lattice easing per frame (jitter filter)
const OBSTACLE_MARGIN = 22;
const LETTER_GAP = 0.16; // resting gap between letters, as a fraction of avg letter width
const INK_OVERHANG = 30; // glyph ink reach past particle edges (FFD outset + goo)
const VMAX = 26; // particle speed cap — no catapults, no tunneling
const RESCUE_BLEND = 0.09; // per-frame kinematic melt toward home when snagged

interface Rect {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

// ── Lifecycle tuning ──
const CYCLE_MS = 4_000;
const INFLATE_MS = 700;
const INFLATE_STAGGER_MS = 40;
const PRE_POP_MS = 170;
const POP_STAGGER_MS = 60;
const PART_LIFE_MS = 950;
const PARTS_PER = 10;
const GRAVITY = 1_150;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function elasticOut(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return Math.pow(2, -10 * t) * Math.sin(((t * 10 - 0.75) * (2 * Math.PI)) / 3) + 1;
}

/** Split chars into `r` contiguous chunks balanced by natural width. */
function chunk(nat: number[], r: number): number[][] {
  const total = nat.reduce((a, b) => a + b, 0);
  const rows: number[][] = [];
  let acc = 0;
  let row: number[] = [];
  nat.forEach((w, i) => {
    row.push(i);
    acc += w;
    const remainingRows = r - rows.length - 1;
    const remainingChars = nat.length - i - 1;
    if (
      rows.length < r - 1 &&
      remainingChars >= remainingRows &&
      acc >= (total * (rows.length + 1)) / r
    ) {
      rows.push(row);
      row = [];
    }
  });
  if (row.length) rows.push(row);
  return rows;
}

interface WordPlan {
  rows: Array<Array<{ char: string; adv: number }>>; // includes spaces
  fs: number;
}

interface Home {
  cx: number;
  cy: number;
  w: number;
  h: number;
}

/**
 * Home slots for every non-space glyph (in row order), planned around
 * the current obstacle rects: rows that the label overlaps split into
 * side intervals, rows grazed by edge copy shift away. The engine's
 * collision resolution handles everything finer than this.
 */
function buildHomes(
  plan: WordPlan,
  obstacles: Rect[],
  pad: number,
  textFill: number,
  vbH: number,
): Home[] {
  const innerH = vbH - pad * 2;
  const rowH = innerH / plan.rows.length;
  const portrait = vbH > VB_W * 0.9;

  // Pass 1 — per row: carve free intervals around the obstacles and
  // assign letters to them, then find the single proportional scale
  // that lets EVERY group fit its interval with margin. Letters
  // conform to the space the copy leaves instead of being crammed
  // into it at full size.
  interface Group {
    a: number;
    b: number;
    vTop: number;
    vBot: number;
    letters: Array<{ char: string; adv: number }>;
  }
  const rowPlans: Array<{ rowTop: number; groups: Group[] }> = [];
  plan.rows.forEach((row, ri) => {
    const rowTop = pad + rowH * ri;
    const slotH = rowH * textFill;
    let cy = rowTop + rowH / 2;

    const blockers: Rect[] = [];
    const bandTop = cy - slotH / 2;
    const bandBot = cy + slotH / 2;
    obstacles.forEach((o, oi) => {
      // The label floats mid-panel: on many viewports it lands exactly
      // in the seam BETWEEN row bands, where plain overlap tests miss
      // it — but letter ink reaches past the bands, so it must still
      // split the rows it nearly touches.
      // Landscape-only: there the label sits tightly between rows and
      // near-misses must split them. In portrait rows slice around the
      // label vertically — a reach-split would tear the top row apart
      // around a label far below it.
      const reach = oi === 0 && vbH <= VB_W * 0.9 ? 44 : 0;
      const ov = Math.min(bandBot, o.y2 + reach) - Math.max(bandTop, o.y1 - reach);
      if (ov <= 0) return;
      const interiorish = o.y1 > bandTop - 40 && o.y2 < bandBot + 40;
      const room = rowH - slotH;
      // The label splits rows horizontally ONLY in landscape, where it
      // sits tightly between rows. Portrait has vertical room: the
      // label acts as a vertical obstacle (vTop/vBot) and splitting a
      // tall row band that merely grazes it tears the row apart.
      const labelBlocks = oi === 0 && !portrait;
      // Portrait NEVER splits horizontally — the single wordmark line
      // places itself in the tallest free band instead (ditto-style).
      if (!portrait && (labelBlocks || interiorish || ov > slotH * 0.5 || room <= 4)) {
        blockers.push(o);
      } else if (!portrait) {
        cy += o.y1 > cy ? -Math.min(ov, room) : Math.min(ov, room);
      }
    });

    // Portrait wordmark runs full-bleed: letters press to the screen
    // edges and against each other.
    const edge = portrait ? 4 : pad;
    let iv: Array<[number, number]> = [[edge, VB_W - edge]];
    for (const o of blockers) {
      iv = iv.flatMap(([a, b]) => {
        if (o.x2 <= a || o.x1 >= b) return [[a, b] as [number, number]];
        const out: Array<[number, number]> = [];
        if (o.x1 - a > 60) out.push([a, o.x1]);
        if (b - o.x2 > 60) out.push([o.x2, b]);
        return out;
      });
    }
    if (!iv.length) iv = [[edge, VB_W - edge]];
    const totalAvail = iv.reduce((s, [a, b]) => s + (b - a), 0);
    const natTotal = row.reduce((a, g) => a + g.adv, 0);
    const shares: number[] = [];
    let cum = 0;
    iv.forEach(([a, b]) => {
      cum += (b - a) / totalAvail;
      shares.push(cum);
    });
    const groups: Group[] = iv.map(([a, b]) => {
      // Vertical free band for this group: between the padded obstacles
      // that overlap it horizontally (above and below the row center).
      let vTop = pad;
      let vBot = vbH - pad;
      const straddlers: Rect[] = [];
      for (const o of obstacles) {
        if (o.x2 <= a || o.x1 >= b) continue;
        if (o.y2 <= cy) vTop = Math.max(vTop, o.y2);
        else if (o.y1 >= cy) vBot = Math.min(vBot, o.y1);
        else straddlers.push(o); // spans the row center (single-row + mid label)
      }
      for (const o of straddlers) {
        // Keep whichever side has more room.
        if (o.y1 - vTop >= vBot - o.y2) vBot = Math.min(vBot, o.y1);
        else vTop = Math.max(vTop, o.y2);
      }
      return { a, b, vTop, vBot, letters: [] };
    });
    let acc = 0;
    row.forEach((g) => {
      const mid = (acc + g.adv / 2) / natTotal;
      acc += g.adv;
      let gi = shares.findIndex((sh) => mid <= sh + 1e-9);
      if (gi < 0) gi = iv.length - 1;
      groups[gi]!.letters.push(g);
    });
    rowPlans.push({ rowTop, groups });
  });

  // Pass 2 — every group sizes to ITS OWN pocket: proportional scale
  // from the tighter of horizontal and vertical fit, so a lone letter
  // in a wide pocket grows large while a crowded group shrinks —
  // different sizes jostling, always filling the available space.
  const homes: Home[] = [];
  const baseSlotH = rowH * textFill;
  const R = rowPlans.length;
  rowPlans.forEach((rp, ri) => {
    rp.groups.forEach((grp) => {
      if (!grp.letters.length) return;
      const gNat = grp.letters.reduce((a, g) => a + g.adv * (plan.fs / 100), 0);
      const nL = grp.letters.length;
      // Reserve LETTER_GAP of average letter width between letters so
      // the resting composition breathes — the gap scales with the
      // letters and is budgeted INTO the fit, not stolen from it.
      const gapNat = (gNat / nL) * (portrait ? 0.015 : LETTER_GAP);
      // Rows PARTITION the free band: each row gets its slice, so two
      // rows squeezed into the same clear zone stack instead of
      // converging onto each other.
      const bandH = (grp.vBot - grp.vTop) / R;
      const hFit = ((grp.b - grp.a) * (portrait ? 0.995 : 0.92)) / (gNat + gapNat * (nL - 1));
      const vFit = (bandH * 0.92) / baseSlotH;
      // No scale floor: it was relative to the row-height-derived font
      // size, which explodes for single-line portrait rows — the
      // conform fits alone decide size. Portrait gets extra air.
      const shrink = 1;
      const gScale = Math.min(hFit, vFit, 1.5) * shrink;
      const slotH = baseSlotH * Math.min(gScale, (rowH * 0.98) / baseSlotH);
      const cyG = grp.vTop + bandH * (ri + 0.5);
      const totalW = grp.letters.reduce((a, g) => a + g.adv * (plan.fs / 100) * gScale, 0);
      // Justify: at least the reserved breathing gap, plus leftover
      // space spread between letters (capped) so the group fills its
      // pocket instead of huddling in the middle.
      const leftover = Math.max(0, grp.b - grp.a - totalW);
      const gap = Math.min(
        Math.max(gapNat * gScale, nL > 1 ? leftover / (nL - 1) : 0),
        (gNat / nL) * gScale * 0.4,
      );
      let x = grp.a + (grp.b - grp.a - totalW - gap * (nL - 1)) / 2;
      grp.letters.forEach((g) => {
        // Aspect cap: in very short pockets, uncapped widths squash
        // letters pancake-flat — keep them letter-shaped.
        const w = Math.min(g.adv * (plan.fs / 100) * gScale, slotH * 2.4);
        const bodyW = portrait ? w * 0.98 : w * 0.92; // portrait: shoulder-to-shoulder
        if (g.char !== ' ') homes.push({ cx: x + w / 2, cy: cyG, w: bodyW, h: slotH });
        x += w + gap;
      });
    });
  });
  return homes;
}

/**
 * Deform a glyph outline through a lattice of points via bilinear FFD.
 * `ext` outsets the uv mapping so ink reaches past the particle centers
 * to the visual slot bounds (bilinear extrapolation handles fx/fy
 * outside [0,1]).
 */
function ffdPathD(
  outline: GlyphOutline,
  xs: Float64Array,
  ys: Float64Array,
  extX: number,
  extY: number,
): string {
  const map = (u: number, v: number): [number, number] => {
    const uu = (u - 0.5) * extX + 0.5;
    const vv = (v - 0.5) * extY + 0.5;
    const gx = uu * (GRID_X - 1);
    const gy = vv * (GRID_Y - 1);
    const i = Math.min(GRID_X - 2, Math.max(0, Math.floor(gx)));
    const j = Math.min(GRID_Y - 2, Math.max(0, Math.floor(gy)));
    const fx = gx - i;
    const fy = gy - j;
    const k00 = j * GRID_X + i;
    const k10 = k00 + 1;
    const k01 = k00 + GRID_X;
    const k11 = k01 + 1;
    const w00 = (1 - fx) * (1 - fy);
    const w10 = fx * (1 - fy);
    const w01 = (1 - fx) * fy;
    const w11 = fx * fy;
    return [
      xs[k00]! * w00 + xs[k10]! * w10 + xs[k01]! * w01 + xs[k11]! * w11,
      ys[k00]! * w00 + ys[k10]! * w10 + ys[k01]! * w01 + ys[k11]! * w11,
    ];
  };
  let d = '';
  for (const cmd of outline.cmds) {
    const p: number[] = [];
    for (let m = 0; m < cmd.uv.length; m += 2) {
      const [x, y] = map(cmd.uv[m]!, cmd.uv[m + 1]!);
      p.push(x, y);
    }
    switch (cmd.type) {
      case 'M':
        d += `M${p[0]!.toFixed(1)} ${p[1]!.toFixed(1)}`;
        break;
      case 'L':
        d += `L${p[0]!.toFixed(1)} ${p[1]!.toFixed(1)}`;
        break;
      case 'Q':
        d += `Q${p[0]!.toFixed(1)} ${p[1]!.toFixed(1)} ${p[2]!.toFixed(1)} ${p[3]!.toFixed(1)}`;
        break;
      case 'C':
        d += `C${p[0]!.toFixed(1)} ${p[1]!.toFixed(1)} ${p[2]!.toFixed(1)} ${p[3]!.toFixed(1)} ${p[4]!.toFixed(1)} ${p[5]!.toFixed(1)}`;
        break;
      case 'Z':
        d += 'Z';
        break;
    }
  }
  return d;
}

export function InflatedTypeBox({
  words = WORDS,
  label,
  ariaLabel,
}: {
  words?: string[];
  label: ReactNode;
  ariaLabel: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const debugRef = useRef<SVGGElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const nodeRefs = useRef<Array<SVGPathElement | null>>([]);
  // Per-letter goo primitives, driven per frame by the sim (see renderLetter).
  const morphRefs = useRef<Array<SVGFEMorphologyElement | null>>([]);
  const blurRefs = useRef<Array<SVGFEGaussianBlurElement | null>>([]);
  const partRefs = useRef<Array<SVGRectElement | null>>([]);
  const [wordIndex, setWordIndex] = useState(0);
  const [font, setFont] = useState<{
    outlines: Map<string, GlyphOutline>;
    capRatio: number;
  } | null>(null);

  // ViewBox height tracks the container's aspect so 1 unit is the
  // same physical size in both axes on ANY screen — portrait phones
  // included. Everything (layout, physics, mask) lives in this space.
  const [vbH, setVbH] = useState(VB_H_DEFAULT);
  const vbHRef = useRef(vbH);
  // Keep-out rects (label + marked overlays) in viewBox units.
  const obstaclesRef = useRef<Rect[]>([
    { x1: VB_W / 2 - 160, y1: 290, x2: VB_W / 2 + 160, y2: 350 },
  ]);
  const obstaclesDirty = useRef(false);
  // Mirrored into state so the render-level mask (the hard guarantee
  // that ink can never paint over the copy) tracks the same rects the
  // physics uses.
  const [maskRects, setMaskRects] = useState<Rect[]>([]);
  // One-shot "invisible" wash timer — survives word-to-word effect
  // swaps so the class comes off after the animation finishes.
  const washTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cfg = CFG;
  const cfgRef = useRef(cfg);

  // Parse glyph outlines once.
  useEffect(() => {
    let alive = true;
    loadOutlines(FONT_BOLD, words.join(''))
      .then(({ outlines, capH100 }) => {
        if (alive) setFont({ outlines, capRatio: capH100 / 100 });
      })
      .catch((err) => console.error('[InflatedHero] font parse failed', err));
    return () => {
      alive = false;
    };
  }, [words]);

  // Measure every overlay the letters must avoid into viewBox rects.
  // The svg is stretched, so the ratio of DOM sizes is the conversion.
  useEffect(() => {
    const measure = () => {
      const svg = svgRef.current;
      const lab = labelRef.current;
      if (!svg || !lab) return;
      const sr = svg.getBoundingClientRect();
      if (sr.width <= 0 || sr.height <= 0) return;
      // Floor at 240 (≈4.2:1): preserveAspectRatio="none" stretches the
      // viewBox to the panel, so any floor above the true aspect widens
      // every glyph. 400 fattened ultrawides (32:9 → 0.28 → +43%).
      const nextVbH = Math.min(2400, Math.max(240, Math.round((sr.height / sr.width) * VB_W)));
      vbHRef.current = nextVbH;
      setVbH(nextVbH);
      const toVB = (r: DOMRect, gapX: number, gapY: number): Rect => ({
        x1: ((r.left - sr.left) / sr.width) * VB_W - gapX,
        y1: ((r.top - sr.top) / sr.height) * nextVbH - gapY,
        x2: ((r.right - sr.left) / sr.width) * VB_W + gapX,
        y2: ((r.bottom - sr.top) / sr.height) * nextVbH + gapY,
      });
      // The goo filter's dilate+blur pushes ink past the body edge —
      // bake that fringe into every keep-out rect.
      const fringe = 10 * cfgRef.current.goo;
      // Two boundaries: the MASK clips at the visual keep-out, while the
      // PHYSICS rects extend INK_OVERHANG further out — glyph ink hangs
      // past the particle edges (FFD outset + goo), so bodies must stop
      // early enough that ink never reaches the mask. The mask then goes
      // back to being pure insurance instead of a visible feathered cut.
      const mask: Rect[] = [];
      const phys: Rect[] = [];
      const push = (r: DOMRect, gapX: number, gapY: number) => {
        mask.push(toVB(r, gapX + fringe, gapY + fringe));
        phys.push(toVB(r, gapX + fringe + INK_OVERHANG, gapY + fringe + INK_OVERHANG));
      };
      push(lab.getBoundingClientRect(), cfg.labelGapX, LABEL_MARGIN_Y);
      // The whole topbar is one full-width band — per-element nav
      // shells left x-range gaps letters slipped through.
      const bar = document.querySelector('.mkt-topbar');
      if (bar) {
        const br = bar.getBoundingClientRect();
        if (br.bottom > sr.top) push(br, 2000, OBSTACLE_MARGIN);
      }
      document.querySelectorAll('.zine-hero-obstacle').forEach((el) => {
        push(el.getBoundingClientRect(), OBSTACLE_MARGIN, OBSTACLE_MARGIN);
      });
      obstaclesRef.current = phys;
      obstaclesDirty.current = true;
      setMaskRects(mask);
    };
    measure();
    const settle = setTimeout(measure, 1_200);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(settle);
      window.removeEventListener('resize', measure);
    };
  }, [font, cfg.labelGapX, cfg.goo]);

  const word = words[wordIndex % words.length]!;

  // Row plan for the current word: pick the row count that keeps
  // horizontal squish closest to 1.
  const plan = useMemo<WordPlan | null>(() => {
    if (!font) return null;
    const innerW = VB_W - cfg.pad * 2;
    const innerH = vbH - cfg.pad * 2;
    const chars = Array.from(word);
    const nat = chars.map((c) => (c === ' ' ? 20 : (font.outlines.get(c)?.advance ?? 60)));
    // Deterministic rows by orientation: 2 in landscape, 3 in portrait
    // (short words drop a row). Cost-based selection kept degenerating
    // to a single cramped row once the label splits and vertical
    // squeezes were applied downstream.
    const portrait = vbH > VB_W * 0.9;
    // Readability: landscape splits into two rows; portrait sets the
    // whole name on ONE line (ditto.site-style wordmark) and lets the
    // conform model size it to the width.
    const r = portrait ? 1 : Math.min(chars.length, 2);
    const idx = chunk(nat, r);
    const fs = ((innerH / r) * cfg.textFill) / font.capRatio;
    const best = { idx, fs };
    const rows = best.idx.map((row) => row.map((i) => ({ char: chars[i]!, adv: nat[i]! })));
    const letters = rows.flat().filter((g) => g.char !== ' ').length;
    nodeRefs.current = new Array(letters).fill(null);
    morphRefs.current = new Array(letters).fill(null);
    blurRefs.current = new Array(letters).fill(null);
    partRefs.current = new Array(letters * PARTS_PER).fill(null);
    return { rows, fs: best.fs };
  }, [font, word, cfg.textFill, cfg.pad, vbH]);

  const letterChars = useMemo(
    () => (plan ? plan.rows.flat().filter((g) => g.char !== ' ') : []),
    [plan],
  );

  // ── Matter.js world + lifecycle ──
  useEffect(() => {
    if (!plan || !font) return;
    const svg = svgRef.current;
    if (!svg) return;

    const PAD = cfgRef.current.pad;
    const VBH = vbHRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rand = mulberry32(wordIndex * 7919 + 17);

    const engine = Engine.create();
    engine.gravity.x = 0;
    engine.gravity.y = 0;
    const world = engine.world;

    // Panel walls — thick static slabs just outside the padding.
    const W = 200;
    const WALL_OUT = 18; // walls sit outside the layout pad — resting
    // letters must never touch them (permanent wall contact wedges the
    // outermost letters into their neighbors). Portrait runs full-bleed,
    // so walls sit just past the screen edge.
    const WP = VBH > VB_W * 0.9 ? -14 : PAD - WALL_OUT;
    Composite.add(world, [
      Bodies.rectangle(VB_W / 2, WP - W / 2, VB_W * 2, W, { isStatic: true }),
      Bodies.rectangle(VB_W / 2, VBH - WP + W / 2, VB_W * 2, W, { isStatic: true }),
      Bodies.rectangle(WP - W / 2, VBH / 2, W, VBH * 2, { isStatic: true }),
      Bodies.rectangle(VB_W - WP + W / 2, VBH / 2, W, VBH * 2, { isStatic: true }),
    ]);

    // Copy obstacles — static bodies rebuilt whenever measures change.
    let obstacleBodies: Matter.Body[] = [];
    const syncObstacles = () => {
      obstacleBodies.forEach((b) => Composite.remove(world, b));
      obstacleBodies = obstaclesRef.current
        .filter((o) => o.x2 > o.x1 && o.y2 > o.y1)
        .map((o) =>
          Bodies.rectangle((o.x1 + o.x2) / 2, (o.y1 + o.y2) / 2, o.x2 - o.x1, o.y2 - o.y1, {
            isStatic: true,
          }),
        );
      Composite.add(world, obstacleBodies);
    };
    syncObstacles();
    obstaclesDirty.current = false;

    // ── Soft-body letters ──
    // Each letter is a lattice of circle particles joined by Matter
    // constraints (structural + shear + anti-fold), with shape-memory
    // forces pulling every particle to its target lattice point. The
    // glyph renders through the particle positions via FFD.
    let homes = buildHomes(plan, obstaclesRef.current, PAD, cfgRef.current.textFill, VBH);
    const glyphs = letterChars;
    const n = Math.min(glyphs.length, homes.length);

    interface Soft {
      parts: Matter.Body[];
      cons: Matter.Constraint[];
      conPairs: Array<[number, number]>;
      comp: Matter.Composite;
      outline: GlyphOutline;
      rr: number; // base particle radius (at scale 1)
      curR: number; // current particle radius
      scale: number; // current target scale
      tx: Float64Array;
      ty: Float64Array;
      dispX: Float64Array;
      dispY: Float64Array;
      extX: number;
      extY: number;
      phase: number;
      goo: number; // current goo strength 0..1 (eased)
      gooT: number; // goo target: hover proximity while live, else 0
    }
    const letters: Soft[] = [];

    // Target lattice for a home at a given scale, inset by the base
    // particle radius so circle EDGES align with the visual bounds.
    const targetsFor = (soft: Soft, home: Home, scale: number) => {
      const gw = Math.max(4, (home.w - 2 * soft.rr) * scale);
      const gh = Math.max(4, (home.h - 2 * soft.rr) * scale);
      for (let j = 0; j < GRID_Y; j++)
        for (let i = 0; i < GRID_X; i++) {
          const k = j * GRID_X + i;
          soft.tx[k] = home.cx + (i / (GRID_X - 1) - 0.5) * gw;
          soft.ty[k] = home.cy + (j / (GRID_Y - 1) - 0.5) * gh;
        }
    };

    for (let idx = 0; idx < n; idx++) {
      const home = homes[idx]!;
      const outline = font.outlines.get(glyphs[idx]!.char);
      if (!outline) continue;
      const cellW = home.w / (GRID_X - 1);
      const cellH = home.h / (GRID_Y - 1);
      const rr = Math.max(
        4,
        Math.min(0.5 * Math.min(cellW, cellH), 0.16 * Math.min(home.w, home.h)),
      );
      const group = Body.nextGroup(true); // particles within a letter don't self-collide
      const soft: Soft = {
        parts: [],
        cons: [],
        conPairs: [],
        comp: Composite.create(),
        outline,
        rr,
        curR: rr * 0.06,
        scale: 0.06,
        tx: new Float64Array(GN),
        ty: new Float64Array(GN),
        dispX: new Float64Array(GN),
        dispY: new Float64Array(GN),
        // FFD outset: ink reaches past particle centers to slot bounds.
        extX: home.w / Math.max(4, home.w - 2 * rr),
        extY: home.h / Math.max(4, home.h - 2 * rr),
        phase: rand() * Math.PI * 2,
        goo: 0,
        gooT: 0,
      };
      targetsFor(soft, home, 0.06);
      for (let k = 0; k < GN; k++) {
        const part = Bodies.circle(soft.tx[k]!, soft.ty[k]!, rr * 0.06, {
          restitution: RESTITUTION,
          frictionAir: FRICTION_AIR,
          friction: 0.01,
          collisionFilter: { group },
        });
        soft.parts.push(part);
        soft.dispX[k] = soft.tx[k]!;
        soft.dispY[k] = soft.ty[k]!;
      }
      const link = (a: number, b: number, stiffness: number) => {
        soft.cons.push(
          Matter.Constraint.create({
            bodyA: soft.parts[a]!,
            bodyB: soft.parts[b]!,
            length: Math.hypot(soft.tx[b]! - soft.tx[a]!, soft.ty[b]! - soft.ty[a]!),
            stiffness,
            damping: CON_DAMP,
          }),
        );
        soft.conPairs.push([a, b]);
      };
      for (let j = 0; j < GRID_Y; j++)
        for (let i = 0; i < GRID_X; i++) {
          const k = j * GRID_X + i;
          if (i + 1 < GRID_X) link(k, k + 1, STIFF_STRUCT);
          if (j + 1 < GRID_Y) link(k, k + GRID_X, STIFF_STRUCT);
          if (i + 1 < GRID_X && j + 1 < GRID_Y) {
            link(k, k + GRID_X + 1, STIFF_SHEAR);
            link(k + 1, k + GRID_X, STIFF_SHEAR);
          }
          if (i + 2 < GRID_X) link(k, k + 2, STIFF_BEND);
          if (j + 2 < GRID_Y) link(k, k + 2 * GRID_X, STIFF_BEND);
        }
      Composite.add(soft.comp, [...soft.parts, ...soft.cons]);
      Composite.add(world, soft.comp);
      letters.push(soft);
    }

    // Retarget a letter: move its target lattice + constraint lengths
    // + particle radii to a new scale. The engine resolves the growth
    // against neighbors and obstacles.
    const setScale = (soft: Soft, idx: number, scale: number) => {
      const home = homes[idx]!;
      soft.scale = scale;
      targetsFor(soft, home, scale);
      soft.conPairs.forEach(([a, b], m) => {
        soft.cons[m]!.length = Math.hypot(soft.tx[b]! - soft.tx[a]!, soft.ty[b]! - soft.ty[a]!);
      });
      const r = Math.max(2, soft.rr * scale);
      if (Math.abs(r - soft.curR) / soft.curR > 0.01) {
        const f = r / soft.curR;
        soft.parts.forEach((p) => Body.scale(p, f, f));
        soft.curR = r;
      }
    };

    // Pointer — kinematic circle parked offscreen until the mouse moves.
    const pointerBody = Bodies.circle(-9999, -9999, POINTER_R, { isStatic: true });
    Composite.add(world, pointerBody);
    const pointer = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * VB_W;
      pointer.y = ((e.clientY - r.top) / r.height) * VBH;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerleave', onLeave);

    // Confetti state.
    const popAt = new Float64Array(n);
    const popped = new Uint8Array(n);
    const np = n * PARTS_PER;
    const px = new Float64Array(np);
    const py = new Float64Array(np);
    const pvx = new Float64Array(np);
    const pvy = new Float64Array(np);
    const prot = new Float64Array(np);
    const pvr = new Float64Array(np);

    let phase: 'inflate' | 'live' | 'explode' = 'inflate';
    let phaseT0 = -1;
    let lastT = -1;
    let done = false;
    let raf = 0;

    const renderLetter = (soft: Soft, i: number) => {
      for (let k = 0; k < GN; k++) {
        const part = soft.parts[k]!;
        soft.dispX[k] = soft.dispX[k]! + (part.position.x - soft.dispX[k]!) * DISPLAY_SMOOTH;
        soft.dispY[k] = soft.dispY[k]! + (part.position.y - soft.dispY[k]!) * DISPLAY_SMOOTH;
      }
      const node = nodeRefs.current[i];
      if (!node) return;
      node.setAttribute('d', ffdPathD(soft.outline, soft.dispX, soft.dispY, soft.extX, soft.extY));

      // Hover goo: the raw outline paints unfiltered at rest; as the
      // pointer nears, dilate+blur ramp up and the letter melts into a
      // balloon. The filter attribute comes off entirely at rest so
      // nothing rounds the OT2049 letterform.
      soft.goo += (soft.gooT - soft.goo) * GOO_EASE;
      const morph = morphRefs.current[i];
      const blur = blurRefs.current[i];
      if (soft.goo < 0.02 || !morph || !blur) {
        if (node.hasAttribute('filter')) node.removeAttribute('filter');
        return;
      }
      if (!node.hasAttribute('filter')) node.setAttribute('filter', `url(#zine-inflate-${i})`);
      morph.setAttribute('radius', (2.5 * cfgRef.current.goo * soft.goo).toFixed(2));
      blur.setAttribute('stdDeviation', (4 * cfgRef.current.goo * soft.goo).toFixed(2));
    };

    if (reduced) {
      // Static composition: full size at homes, no engine stepping.
      letters.forEach((soft, i) => {
        setScale(soft, i, 1);
        for (let k = 0; k < GN; k++) {
          soft.dispX[k] = soft.tx[k]!;
          soft.dispY[k] = soft.ty[k]!;
        }
        nodeRefs.current[i]?.setAttribute(
          'd',
          ffdPathD(soft.outline, soft.dispX, soft.dispY, soft.extX, soft.extY),
        );
      });
      return () => {
        svg.removeEventListener('pointermove', onMove);
        svg.removeEventListener('pointerleave', onLeave);
        Composite.clear(world, false);
        Engine.clear(engine);
      };
    }

    const tick = (now: number) => {
      if (done) return;
      if (phaseT0 < 0) phaseT0 = now;
      const dtMs = 16.7; // fixed step — variable deltas destabilize the solver
      lastT = now;
      const t = now / 1000;

      // Re-plan homes + obstacle bodies when measurements change.
      if (obstaclesDirty.current) {
        obstaclesDirty.current = false;
        syncObstacles();
        const nh = buildHomes(plan, obstaclesRef.current, PAD, cfgRef.current.textFill, VBH);
        if (nh.length === homes.length) {
          const moved = nh.some(
            (h, i) => Math.abs(h.cx - homes[i]!.cx) > 8 || Math.abs(h.cy - homes[i]!.cy) > 8,
          );
          if (moved) homes = nh;
        }
      }

      // Phase transitions.
      if (phase === 'inflate' && now - phaseT0 >= INFLATE_MS + n * INFLATE_STAGGER_MS) {
        phase = 'live';
        phaseT0 = now;
      } else if (phase === 'live' && now - phaseT0 >= CYCLE_MS) {
        phase = 'explode';
        phaseT0 = now;
        const order = Array.from({ length: n }, (_, i) => i);
        for (let i = n - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [order[i], order[j]] = [order[j]!, order[i]!];
        }
        order.forEach((gi, rank) => {
          popAt[gi] = now + PRE_POP_MS + rank * POP_STAGGER_MS;
        });
        popped.fill(0);
        // Sync the "invisible" defocus wash to the pop.
        const lab = labelRef.current;
        if (lab) {
          lab.classList.remove('zine-label-wash');
          void lab.offsetWidth;
          lab.classList.add('zine-label-wash');
          if (washTimer.current) clearTimeout(washTimer.current);
          washTimer.current = setTimeout(() => {
            labelRef.current?.classList.remove('zine-label-wash');
          }, 4_200);
        }
      }

      Body.setPosition(pointerBody, { x: pointer.x, y: pointer.y });

      for (let i = 0; i < n; i++) {
        if (popped[i]) continue;
        const soft = letters[i]!;
        if (!soft) continue;
        const home = homes[i]!;

        // Scale target: balloon-in, hover bump + idle breath, pre-pop swell.
        let target = 1;
        soft.gooT = 0;
        if (phase === 'inflate') {
          const local = (now - phaseT0 - i * INFLATE_STAGGER_MS) / INFLATE_MS;
          target = Math.max(0.06, elasticOut(local));
        } else if (phase === 'live') {
          let cx = 0;
          let cy = 0;
          for (let k = 0; k < GN; k++) {
            cx += soft.parts[k]!.position.x;
            cy += soft.parts[k]!.position.y;
          }
          cx /= GN;
          cy /= GN;
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const bump = Math.exp(-(dx * dx + dy * dy) / (2 * BUMP_SIGMA * BUMP_SIGMA));
          target = 1 + BUMP_AMP * bump + 0.008 * Math.sin(t * 0.5 + soft.phase);
          soft.gooT = bump;
        } else {
          const until = popAt[i]! - now;
          target = until < PRE_POP_MS ? 1 + 0.18 * (1 - until / PRE_POP_MS) : 1;
          if (until <= 0) {
            // Pop: confetti from the lattice's last extent, body removed.
            popped[i] = 1;
            let bx = 0;
            let by = 0;
            for (let k = 0; k < GN; k++) {
              bx += soft.parts[k]!.position.x;
              by += soft.parts[k]!.position.y;
            }
            bx /= GN;
            by /= GN;
            const hw = (home.w * soft.scale) / 2;
            const hh = (home.h * soft.scale) / 2;
            for (let k = 0; k < PARTS_PER; k++) {
              const j = i * PARTS_PER + k;
              px[j] = bx + (rand() * 2 - 1) * hw;
              py[j] = by + (rand() * 2 - 1) * hh;
              const ang = rand() * Math.PI * 2;
              const speed = 260 + rand() * 560;
              pvx[j] = Math.cos(ang) * speed;
              pvy[j] = Math.sin(ang) * speed - 170;
              prot[j] = rand() * 360;
              pvr[j] = (rand() * 2 - 1) * 1_440;
            }
            Composite.remove(world, soft.comp);
            nodeRefs.current[i]?.setAttribute('d', '');
            continue;
          }
        }
        if (Math.abs(target - soft.scale) > 0.015) setScale(soft, i, target);
        else if (homes[i] !== home) setScale(soft, i, soft.scale);

        // Shape truth: blend particles kinematically toward their
        // targets — strong while ballooning in (a growing cluster can
        // otherwise lock in rotated/mirrored), gentle while live so
        // letterforms always relax back to their true orientation.
        if (phase === 'inflate') {
          // Kinematic growth: a lattice inflating under solver forces
          // can tangle with neighbors mid-growth and never recover —
          // so the pop-in tracks its targets directly.
          for (let k = 0; k < GN; k++) {
            const part = soft.parts[k]!;
            Body.setPosition(part, {
              x: part.position.x + (soft.tx[k]! - part.position.x) * 0.55,
              y: part.position.y + (soft.ty[k]! - part.position.y) * 0.55,
            });
            Body.setVelocity(part, { x: 0, y: 0 });
          }
        } else {
          // Rigid shape matching (Müller et al.): fit the target lattice
          // onto the particles with the best rigid transform, then blend
          // particles toward that fitted shape. Constraint springs alone
          // equilibrate buckled/oversized; this makes the letterform
          // geometrically unable to buckle while still denting, tilting
          // on impact, and squishing against obstacles.
          let cX = 0;
          let cY = 0;
          let tXm = 0;
          let tYm = 0;
          for (let k = 0; k < GN; k++) {
            cX += soft.parts[k]!.position.x;
            cY += soft.parts[k]!.position.y;
            tXm += soft.tx[k]!;
            tYm += soft.ty[k]!;
          }
          cX /= GN;
          cY /= GN;
          tXm /= GN;
          tYm /= GN;
          let D = 0;
          let C = 0;
          for (let k = 0; k < GN; k++) {
            const ux = soft.parts[k]!.position.x - cX;
            const uy = soft.parts[k]!.position.y - cY;
            const vx = soft.tx[k]! - tXm;
            const vy = soft.ty[k]! - tYm;
            D += ux * vx + uy * vy;
            C += uy * vx - ux * vy;
          }
          // Upright bias: shrink the fitted angle so letters recover
          // from tilts instead of keeping them forever.
          const phi = Math.atan2(C, D) * 0.75;
          const cos = Math.cos(phi);
          const sin = Math.sin(phi);
          const beta = 0.22;
          // Anchor the fit partway back toward the home centroid —
          // shape matching alone restores form but not position, and
          // wedged letters never un-wedge on a weak spring alone.
          const ax = cX + (tXm - cX) * 0.12;
          const ay = cY + (tYm - cY) * 0.12;
          for (let k = 0; k < GN; k++) {
            const part = soft.parts[k]!;
            const vx = soft.tx[k]! - tXm;
            const vy = soft.ty[k]! - tYm;
            const gx = ax + vx * cos - vy * sin;
            const gy = ay + vx * sin + vy * cos;
            Body.setPosition(part, {
              x: part.position.x + (gx - part.position.x) * beta,
              y: part.position.y + (gy - part.position.y) * beta,
            });
          }
        }

        // Un-snag rescue: a lattice can get draped OVER a thin copy rect
        // (particles hooked on both sides, springs stretched around it,
        // home pull unable to unhook it). If the letter's centroid sits
        // inside a copy rect, melt it kinematically back toward home —
        // the mask hides the brief transit.
        let cx0 = 0;
        let cy0 = 0;
        for (let k = 0; k < GN; k++) {
          cx0 += soft.parts[k]!.position.x;
          cy0 += soft.parts[k]!.position.y;
        }
        cx0 /= GN;
        cy0 /= GN;
        const snagged = obstaclesRef.current.some(
          (o) =>
            cx0 > o.x1 + INK_OVERHANG &&
            cx0 < o.x2 - INK_OVERHANG &&
            cy0 > o.y1 + INK_OVERHANG &&
            cy0 < o.y2 - INK_OVERHANG,
        );

        // Shape memory: pull every particle toward its target point;
        // clamp speeds; re-home anything that tunnels out.
        for (let k = 0; k < GN; k++) {
          const part = soft.parts[k]!;
          if (snagged) {
            Body.setPosition(part, {
              x: part.position.x + (soft.tx[k]! - part.position.x) * RESCUE_BLEND,
              y: part.position.y + (soft.ty[k]! - part.position.y) * RESCUE_BLEND,
            });
            Body.setVelocity(part, { x: 0, y: 0 });
            continue;
          }
          const fx = (soft.tx[k]! - part.position.x) * HOME_K * part.mass;
          const fy = (soft.ty[k]! - part.position.y) * HOME_K * part.mass;
          Body.applyForce(part, part.position, { x: fx, y: fy });
          const sp = Math.hypot(part.velocity.x, part.velocity.y);
          if (sp > VMAX) {
            Body.setVelocity(part, {
              x: (part.velocity.x / sp) * VMAX,
              y: (part.velocity.y / sp) * VMAX,
            });
          }
          if (
            part.position.x < -100 ||
            part.position.x > VB_W + 100 ||
            part.position.y < -100 ||
            part.position.y > VBH + 100
          ) {
            Body.setPosition(part, { x: soft.tx[k]!, y: soft.ty[k]! });
            Body.setVelocity(part, { x: 0, y: 0 });
          }
        }
      }

      Engine.update(engine, dtMs);

      // Render: FFD the glyph through the smoothed particle lattice.
      for (let i = 0; i < n; i++) {
        if (!popped[i] && letters[i]) renderLetter(letters[i]!, i);
      }

      // Debug metrics: per-letter particle-vs-target rms and constraint
      // rest-length error vs target spacing (window.__heroDebug).
      if (debugRef.current) {
        const metrics = letters.map((soft, i) => {
          if (popped[i]) return null;
          let rms = 0;
          for (let k = 0; k < GN; k++) {
            const dx = soft.parts[k]!.position.x - soft.tx[k]!;
            const dy = soft.parts[k]!.position.y - soft.ty[k]!;
            rms += dx * dx + dy * dy;
          }
          rms = Math.sqrt(rms / GN);
          let consErr = 0;
          soft.conPairs.forEach(([a, b], m) => {
            const want = Math.hypot(soft.tx[b]! - soft.tx[a]!, soft.ty[b]! - soft.ty[a]!);
            const cur = Math.hypot(
              soft.parts[b]!.position.x - soft.parts[a]!.position.x,
              soft.parts[b]!.position.y - soft.parts[a]!.position.y,
            );
            consErr = Math.max(
              consErr,
              Math.abs(soft.cons[m]!.length - want),
              Math.abs(cur - want),
            );
          });
          return {
            i,
            rms: Math.round(rms),
            consErr: Math.round(consErr),
            scale: soft.scale.toFixed(2),
            curR: Math.round(soft.curR),
          };
        });
        (window as unknown as { __heroDebug?: unknown }).__heroDebug = { phase, metrics };
      }

      // Debug overlay: targets (green), particles (red), shells (white).
      const dbg = debugRef.current;
      if (dbg) {
        let out = '';
        for (const o of obstaclesRef.current) {
          out += `<rect x="${o.x1}" y="${o.y1}" width="${o.x2 - o.x1}" height="${o.y2 - o.y1}" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.7"/>`;
        }
        letters.forEach((soft, i) => {
          if (popped[i]) return;
          for (let k = 0; k < GN; k++) {
            out += `<circle cx="${soft.tx[k]}" cy="${soft.ty[k]}" r="3" fill="#4f4"/>`;
            out += `<circle cx="${soft.parts[k]!.position.x}" cy="${soft.parts[k]!.position.y}" r="${Math.max(2, soft.curR)}" fill="none" stroke="#f44" stroke-width="1.5"/>`;
          }
        });
        dbg.innerHTML = out;
      }

      // Confetti flight.
      if (phase === 'explode') {
        const dt = dtMs / 1000;
        for (let i = 0; i < n; i++) {
          if (!popped[i]) continue;
          const life = (now - popAt[i]!) / PART_LIFE_MS;
          for (let k = 0; k < PARTS_PER; k++) {
            const j = i * PARTS_PER + k;
            const p = partRefs.current[j];
            if (!p) continue;
            if (life >= 1) {
              p.setAttribute('opacity', '0');
              continue;
            }
            pvy[j] = pvy[j]! + GRAVITY * dt;
            pvx[j] = pvx[j]! * (1 - 1.4 * dt);
            px[j] = px[j]! + pvx[j]! * dt;
            py[j] = py[j]! + pvy[j]! * dt;
            prot[j] = prot[j]! + pvr[j]! * dt;
            const fade = life > 0.55 ? 1 - (life - 0.55) / 0.45 : 1;
            p.setAttribute('opacity', fade.toFixed(3));
            p.setAttribute(
              'transform',
              `translate(${px[j]!.toFixed(1)} ${py[j]!.toFixed(1)}) rotate(${prot[j]!.toFixed(1)})`,
            );
          }
        }
        const lastPop = popAt.reduce((a, b) => Math.max(a, b), 0);
        if (now >= lastPop + PART_LIFE_MS) {
          done = true;
          setWordIndex((w) => (w + 1) % words.length);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      done = true;
      cancelAnimationFrame(raf);
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
      Composite.clear(world, false);
      Engine.clear(engine);
    };
  }, [plan, font, letterChars, wordIndex, words.length]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* React hoists this to <head>. Rendered here (not on the page shell)
          so terrain-variant visitors don't preload a font they never fetch;
          crossOrigin matches opentype's fetch() default cors/same-origin
          mode so the preload is reused. */}
      <link rel="preload" href={FONT_BOLD} as="fetch" crossOrigin="anonymous" />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VB_W} ${vbH}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
        style={{ display: 'block', width: '100%', height: '100%', touchAction: 'pan-y' }}
      >
        <defs>
          {/* One goo filter per letter, hover-driven. Fatten the strokes,
              melt the corners, snap the edge back to a hard threshold —
              heavy glyphs become balloons. radius/stdDeviation start at 0
              and are set per frame from pointer proximity; the path only
              references its filter while the strength is non-zero. */}
          {letterChars.map((_, i) => (
            <filter
              key={`f-${word}-${i}`}
              id={`zine-inflate-${i}`}
              x="-60%"
              y="-60%"
              width="220%"
              height="220%"
              colorInterpolationFilters="sRGB"
            >
              <feMorphology
                ref={(el) => {
                  morphRefs.current[i] = el;
                }}
                in="SourceAlpha"
                operator="dilate"
                radius="0"
                result="fat"
              />
              <feGaussianBlur
                ref={(el) => {
                  blurRefs.current[i] = el;
                }}
                in="fat"
                stdDeviation="0"
                result="blur"
              />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 22 -10"
                result="goo"
              />
              <feFlood style={{ floodColor: LETTER }} />
              <feComposite operator="in" in2="goo" />
            </filter>
          ))}
          <filter id="zine-mask-soften">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
          {/* THE hard guarantee: letter ink is clipped out of every
              measured copy rect at render time, no matter what the
              physics does. Soft-edged so contact reads as pressing
              against an invisible boundary. */}
          <mask
            id="zine-copy-mask"
            maskUnits="userSpaceOnUse"
            x={0}
            y={0}
            width={VB_W}
            height={vbH}
          >
            <rect x={0} y={0} width={VB_W} height={vbH} fill="#fff" />
            <g filter="url(#zine-mask-soften)">
              {maskRects.map((o, i) => (
                <rect
                  key={i}
                  x={o.x1}
                  y={o.y1}
                  width={Math.max(0, o.x2 - o.x1)}
                  height={Math.max(0, o.y2 - o.y1)}
                  rx={16}
                  fill="#000"
                />
              ))}
            </g>
          </mask>
        </defs>
        <rect x={0} y={0} width={VB_W} height={vbH} style={{ fill: PANEL }} />
        <g mask="url(#zine-copy-mask)">
          {letterChars.map((g, i) => (
            <path
              key={`${word}-${i}`}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              style={{ fill: LETTER }}
            />
          ))}
        </g>
        {/* Confetti pool — plain unfiltered rects, positioned per-frame
            when a letter bursts. Deterministic size variety by index. */}
        {letterChars.flatMap((_, i) =>
          Array.from({ length: PARTS_PER }, (_, k) => {
            const j = i * PARTS_PER + k;
            const w = 6 + ((i * 31 + k * 17) % 9);
            const h = 4 + ((i * 13 + k * 7) % 7);
            return (
              <rect
                key={`p-${word}-${j}`}
                ref={(el) => {
                  partRefs.current[j] = el;
                }}
                x={-w / 2}
                y={-h / 2}
                width={w}
                height={h}
                style={{ fill: LETTER }}
                opacity={0}
              />
            );
          }),
        )}
      </svg>
      {typeof window !== 'undefined' && window.location.search.includes('heroDebug') && (
        <svg
          viewBox={`0 0 ${VB_W} ${vbH}`}
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <g ref={debugRef} />
        </svg>
      )}
      <span
        ref={labelRef}
        className="zine-hero-label"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'var(--mkt-paper)',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          fontSize: 'clamp(15px, 1.5vw, 22px)',
          fontWeight: 500,
          letterSpacing: '-0.02em',
          pointerEvents: 'none',
        }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * "invisible", losing focus letter by letter. Each letter runs the same
 * blur/fade keyframe with a staggered delay, so the defocus washes
 * across the word — triggered as a one-shot by the sim when the word
 * pops.
 */
function InvisibleWord({ word = 'invisible' }: { word?: string }) {
  return (
    <span style={{ whiteSpace: 'nowrap' }}>
      {/* aria-label is prohibited on a bare span; expose the word as
          visually-hidden text instead and hide the animated letters. */}
      <span
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {word}
      </span>
      {Array.from(word).map((c, i) => (
        <span
          key={i}
          aria-hidden
          className="zine-word-invisible-letter"
          style={{ animationDelay: `${(i * 0.05).toFixed(2)}s` }}
        >
          {c}
        </span>
      ))}
    </span>
  );
}

/**
 * Full hero section — drop-in alternative to HeroAlt. Always full-bleed:
 * the panel spans the viewport top-to-bottom and edge-to-edge, with the
 * nav, support copy, and CTAs overlaying it.
 */
export function HeroInflated() {
  const llms = ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'Grok'];
  const statement = `Your site is invisible to ${llms.join(', ')}.`;

  // Flag the document while the hero is still under the sticky topbar
  // so the nav can invert (see globals.css [data-hero-overlay] rules),
  // and un-flag once scrolled past.
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const clear = () => {
      delete document.documentElement.dataset.heroOverlay;
    };
    // Pull the section up by exactly the chrome height above it
    // (announcement + topbar, whatever they measure), so the panel
    // spans the viewport edge to edge with everything overlaying it.
    const fit = () => {
      const el = sectionRef.current;
      if (!el) return;
      el.style.marginTop = '0px';
      const chromeH = el.getBoundingClientRect().top + window.scrollY;
      el.style.marginTop = `-${chromeH}px`;
    };
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const bottom = el.getBoundingClientRect().bottom;
      // Scroll-scrubbed light↔dark progress: 1 fully over the hero,
      // fading to 0 across the last 300px of hero. Drives color-mix()
      // blends in CSS (nav, logo, announce, mobile menu).
      const prog = Math.min(1, Math.max(0, (bottom - 100) / 300));
      document.documentElement.style.setProperty('--hero-p', prog.toFixed(3));
      document.documentElement.dataset.heroScrub = '1';
      if (bottom > 100) {
        document.documentElement.dataset.heroOverlay = '1';
      } else {
        clear();
      }
    };
    const onResize = () => {
      fit();
      update();
    };
    fit();
    update();
    // The chrome-height pull happens after first paint; if the browser
    // restored a small scroll offset it reads as "loaded scrolled
    // down" — pin back to the top.
    if (window.scrollY > 0 && window.scrollY < 200) window.scrollTo(0, 0);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', onResize);
    // Theme switches show/hide chrome (e.g. lightfield drops the
    // announcement bar) — refit whenever the page layout changes.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
      clear();
      delete document.documentElement.dataset.heroScrub;
      document.documentElement.style.removeProperty('--hero-p');
    };
  }, []);

  const supportCopy = (
    <>
      {/* .zine-hero-obstacle marks overlays the letters must deflect
          around — measured into the physics as static bodies and into
          the render mask. */}
      <Reveal
        as="p"
        className="zine-hero-obstacle"
        delay={0.2}
        distance={0}
        style={{
          fontSize: 'clamp(15px, 1.22vw, 18px)',
          lineHeight: 1.55,
          maxWidth: 720,
          margin: '0 auto',
          userSelect: 'none',
          color: 'rgba(244, 242, 237, 0.85)',
          fontWeight: 400,
          textAlign: 'center',
          textWrap: 'balance',
        }}
      >
        Zine is your always-on growth marketing engine. Agents that write, optimize, and watch your
        competitors across every channel, so you show up where your customers are looking.
      </Reveal>

      <Reveal
        delay={0.3}
        distance={0}
        style={{
          display: 'flex',
          marginTop: 20,
          justifyContent: 'center',
        }}
      >
        {/* Inner wrapper shrink-wraps the buttons so the obstacle rect
            hugs them instead of spanning the row. */}
        <div
          className="zine-hero-obstacle mkt-hero-ctas"
          style={{ display: 'inline-flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <Magnetic as="a" href="/sign-up" className="zine-mkt-btn-danger">
            Start free →
          </Magnetic>
          <Magnetic as="a" href="#cms" className="zine-mkt-btn-ghost">
            See how it works
          </Magnetic>
        </div>
      </Reveal>
    </>
  );

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: '100svh',
        // marginTop is set by the fit() effect to exactly the chrome
        // height, so the panel pins to the viewport top edge.
      }}
    >
      <div style={{ position: 'absolute', inset: 0 }}>
        <InflatedTypeBox
          label={
            <>
              Your site is <InvisibleWord /> to
            </>
          }
          ariaLabel={statement}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 40,
          zIndex: 2,
          padding: '0 24px',
          pointerEvents: 'none',
        }}
      >
        {/* pointer events restored on the buttons themselves */}
        <div style={{ pointerEvents: 'auto' }}>{supportCopy}</div>
      </div>
    </section>
  );
}
