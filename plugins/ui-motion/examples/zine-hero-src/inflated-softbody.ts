/**
 * True soft-body dynamics for the inflated-type hero.
 *
 * Each letter is a lattice of NX×NY point masses (Verlet-integrated)
 * connected by structural + shear springs, with weak "shape springs"
 * pulling every point back toward its target slot. The letter's real
 * glyph outline (parsed from the font with opentype.js) is deformed
 * through the lattice by bilinear free-form deformation, so contact
 * genuinely dents the letterform: a letter shoved into a wall flattens
 * on the wall side and bulges elsewhere, instead of scaling uniformly.
 *
 * Collisions: panel walls, the centered label rectangle, the pointer
 * (a circle collider), and letter-vs-letter via point-circle repulsion
 * — the jostling between letters is emergent, not solved in closed
 * form.
 */

export const NX = 4;
export const NY = 3;
const N = NX * NY;

// Spring stiffness as positional-correction fractions per iteration.
const STIFF_STRUCT = 0.85;
const STIFF_SHEAR = 0.55;
const STIFF_BEND = 0.55; // second-neighbor springs — resist folding
const SHAPE_K = 0.13; // pull toward target slot, per substep
// Heavier velocity damping kills the high-frequency ringing between
// springs and collisions; the render-side smoothing (updateDisplay)
// hides what remains.
const DAMPING = 0.9;
const EDGE_SAMPLES = [0.25, 0.5, 0.75];
const ITERATIONS = 4;
export const SUBSTEPS = 2;

export interface PathCmd {
  type: 'M' | 'L' | 'C' | 'Q' | 'Z';
  // Normalized (u,v) pairs against the glyph bbox; length 0, 1, 2 or 3
  // pairs depending on the command type.
  uv: number[];
}

export interface GlyphOutline {
  cmds: PathCmd[];
  advance: number; // at 100px
}

export interface Slot {
  cx: number;
  cy: number;
  w: number;
  h: number;
}

/** Fetch the display font and extract outlines for the given chars. */
export async function loadOutlines(
  fontUrl: string,
  chars: Iterable<string>,
): Promise<{ outlines: Map<string, GlyphOutline>; capH100: number }> {
  const buf = await (await fetch(fontUrl)).arrayBuffer();
  return parseOutlines(buf, chars);
}

/**
 * Parse an already-loaded font buffer. Split from loadOutlines so the
 * same extraction runs headlessly (scripts/favicon.ts reads the TTF
 * from disk — Node's fetch has no file:// support).
 */
export async function parseOutlines(
  buf: ArrayBuffer,
  chars: Iterable<string>,
): Promise<{ outlines: Map<string, GlyphOutline>; capH100: number }> {
  const mod = await import('opentype.js');
  // v2 ships both ESM named exports and a UMD default — take whichever.
  const opentype = ((mod as { default?: unknown }).default ?? mod) as typeof import('opentype.js');
  const font = opentype.parse(buf);

  const capH100 = -font.charToGlyph('H').getPath(0, 0, 100).getBoundingBox().y1 || 70;

  const outlines = new Map<string, GlyphOutline>();
  for (const c of new Set(chars)) {
    if (c === ' ') continue;
    const p = font.getPath(c, 0, 0, 100);
    const bb = p.getBoundingBox();
    const bw = Math.max(1e-6, bb.x2 - bb.x1);
    const bh = Math.max(1e-6, bb.y2 - bb.y1);
    const uv = (x: number, y: number) => [(x - bb.x1) / bw, (y - bb.y1) / bh];
    const cmds: PathCmd[] = p.commands.map((cmd) => {
      switch (cmd.type) {
        case 'M':
        case 'L':
          return { type: cmd.type, uv: uv(cmd.x, cmd.y) };
        case 'Q':
          return { type: 'Q', uv: [...uv(cmd.x1, cmd.y1), ...uv(cmd.x, cmd.y)] };
        case 'C':
          return {
            type: 'C',
            uv: [...uv(cmd.x1, cmd.y1), ...uv(cmd.x2, cmd.y2), ...uv(cmd.x, cmd.y)],
          };
        default:
          return { type: 'Z', uv: [] };
      }
    });
    outlines.set(c, { cmds, advance: font.getAdvanceWidth(c, 100) });
  }
  return { outlines, capH100 };
}

interface SpringSet {
  a: number[];
  b: number[];
  rest: number[];
  stiff: number[];
}

export class SoftLetter {
  readonly outline: GlyphOutline;
  slot: Slot;
  scale = 0.001;

  px = new Float64Array(N);
  py = new Float64Array(N);
  ox = new Float64Array(N);
  oy = new Float64Array(N);
  tx = new Float64Array(N);
  ty = new Float64Array(N);
  // Display lattice — an exponentially-smoothed copy of the sim state
  // that the outline is drawn through, so residual solver jitter never
  // reaches the screen.
  dx = new Float64Array(N);
  dy = new Float64Array(N);
  radius = 10;

  private springs: SpringSet = { a: [], b: [], rest: [], stiff: [] };

  constructor(outline: GlyphOutline, slot: Slot) {
    this.outline = outline;
    this.slot = slot;
    // Build spring topology once: structural (H/V) + shear (diagonals).
    const add = (a: number, b: number, stiff: number) => {
      this.springs.a.push(a);
      this.springs.b.push(b);
      this.springs.rest.push(0);
      this.springs.stiff.push(stiff);
    };
    for (let j = 0; j < NY; j++)
      for (let i = 0; i < NX; i++) {
        const k = j * NX + i;
        if (i + 1 < NX) add(k, k + 1, STIFF_STRUCT);
        if (j + 1 < NY) add(k, k + NX, STIFF_STRUCT);
        if (i + 1 < NX && j + 1 < NY) {
          add(k, k + NX + 1, STIFF_SHEAR);
          add(k + 1, k + NX, STIFF_SHEAR);
        }
        // Anti-fold springs: distance constraints alone allow mirrored
        // and creased equilibria; skip-one springs penalize them.
        if (i + 2 < NX) add(k, k + 2, STIFF_BEND);
        if (j + 2 < NY) add(k, k + 2 * NX, STIFF_BEND);
      }
    this.setTarget(0.001);
    // Spawn collapsed at the slot center.
    for (let k = 0; k < N; k++) {
      this.px[k] = this.tx[k]!;
      this.py[k] = this.ty[k]!;
      this.ox[k] = this.px[k]!;
      this.oy[k] = this.py[k]!;
      this.dx[k] = this.px[k]!;
      this.dy[k] = this.py[k]!;
    }
  }

  /** Ease the display lattice toward the sim state. */
  updateDisplay(alpha: number): void {
    for (let k = 0; k < N; k++) {
      this.dx[k] = this.dx[k]! + (this.px[k]! - this.dx[k]!) * alpha;
      this.dy[k] = this.dy[k]! + (this.py[k]! - this.dy[k]!) * alpha;
    }
  }

  /** Retarget the rest shape: the slot rect scaled about its center. */
  setTarget(scale: number): void {
    this.scale = scale;
    const { cx, cy, w, h } = this.slot;
    for (let j = 0; j < NY; j++)
      for (let i = 0; i < NX; i++) {
        const k = j * NX + i;
        this.tx[k] = cx + (i / (NX - 1) - 0.5) * w * scale;
        this.ty[k] = cy + (j / (NY - 1) - 0.5) * h * scale;
      }
    // Rest lengths follow the target grid, so inflating a letter makes
    // it physically demand more space.
    const s = this.springs;
    for (let m = 0; m < s.a.length; m++) {
      const dx = this.tx[s.b[m]!]! - this.tx[s.a[m]!]!;
      const dy = this.ty[s.b[m]!]! - this.ty[s.a[m]!]!;
      s.rest[m] = Math.hypot(dx, dy);
    }
    // Collision radius must be small enough that neighboring letters'
    // rest shapes barely graze — oversized radii make collisions fight
    // the shape springs at rest and the lattices never settle.
    this.radius = 0.22 * Math.min((w * scale) / (NX - 1), (h * scale) / (NY - 1));
  }

  /**
   * Strong kinematic pull toward the target lattice — used while a
   * letter inflates in, so it grows through valid (unfolded) shapes
   * instead of relying on springs to untangle a collapsed cluster.
   */
  pullToTarget(k: number): void {
    for (let m = 0; m < N; m++) {
      this.px[m] = this.px[m]! + (this.tx[m]! - this.px[m]!) * k;
      this.py[m] = this.py[m]! + (this.ty[m]! - this.py[m]!) * k;
      this.ox[m] = this.ox[m]! + (this.tx[m]! - this.ox[m]!) * k;
      this.oy[m] = this.oy[m]! + (this.ty[m]! - this.oy[m]!) * k;
    }
  }

  /** Hard-set the lattice to its targets (reduced-motion / first paint). */
  snapToTarget(): void {
    for (let k = 0; k < N; k++) {
      this.px[k] = this.tx[k]!;
      this.py[k] = this.ty[k]!;
      this.ox[k] = this.px[k]!;
      this.oy[k] = this.py[k]!;
      this.dx[k] = this.px[k]!;
      this.dy[k] = this.py[k]!;
    }
  }

  integrate(): void {
    for (let k = 0; k < N; k++) {
      const vx = (this.px[k]! - this.ox[k]!) * DAMPING;
      const vy = (this.py[k]! - this.oy[k]!) * DAMPING;
      this.ox[k] = this.px[k]!;
      this.oy[k] = this.py[k]!;
      this.px[k] = this.px[k]! + vx;
      this.py[k] = this.py[k]! + vy;
      // Shape spring: weak pull toward the target lattice.
      this.px[k] = this.px[k]! + (this.tx[k]! - this.px[k]!) * SHAPE_K;
      this.py[k] = this.py[k]! + (this.ty[k]! - this.py[k]!) * SHAPE_K;
    }
  }

  relaxSprings(): void {
    const s = this.springs;
    for (let it = 0; it < ITERATIONS; it++) {
      for (let m = 0; m < s.a.length; m++) {
        const a = s.a[m]!;
        const b = s.b[m]!;
        const dx = this.px[b]! - this.px[a]!;
        const dy = this.py[b]! - this.py[a]!;
        const d = Math.hypot(dx, dy) || 1e-6;
        const corr = ((d - s.rest[m]!) / d) * 0.5 * s.stiff[m]!;
        this.px[a] = this.px[a]! + dx * corr;
        this.py[a] = this.py[a]! + dy * corr;
        this.px[b] = this.px[b]! - dx * corr;
        this.py[b] = this.py[b]! - dy * corr;
      }
    }
  }

  collideWalls(x1: number, y1: number, x2: number, y2: number): void {
    for (let k = 0; k < N; k++) {
      if (this.px[k]! < x1) {
        this.px[k] = x1;
        this.ox[k] = x1;
      } else if (this.px[k]! > x2) {
        this.px[k] = x2;
        this.ox[k] = x2;
      }
      if (this.py[k]! < y1) {
        this.py[k] = y1;
        this.oy[k] = y1;
      } else if (this.py[k]! > y2) {
        this.py[k] = y2;
        this.oy[k] = y2;
      }
    }
  }

  /**
   * Push the lattice out of an axis-aligned rect (label/copy keep-out).
   * Tests every point AND every structural-edge midpoint — thin rects
   * (a one-line label) can sit entirely between two lattice rows, so
   * point tests alone tunnel straight through them.
   */
  collideRect(x1: number, y1: number, x2: number, y2: number): void {
    const pushPoint = (k: number, w: number) => {
      const x = this.px[k]!;
      const y = this.py[k]!;
      if (x <= x1 || x >= x2 || y <= y1 || y >= y2) return;
      const dl = x - x1;
      const dr = x2 - x;
      const dt = y - y1;
      const db = y2 - y;
      const m = Math.min(dl, dr, dt, db);
      if (m === dl) this.px[k] = this.px[k]! - dl * w;
      else if (m === dr) this.px[k] = this.px[k]! + dr * w;
      else if (m === dt) this.py[k] = this.py[k]! - dt * w;
      else this.py[k] = this.py[k]! + db * w;
    };
    for (let k = 0; k < N; k++) pushPoint(k, 1);

    // Sample along each structural edge (not just the midpoint): on
    // large viewports lattice cells are huge, and a shallow, tilted
    // edge can otherwise slip between sample points across a corner.
    const edge = (a: number, b: number) => {
      for (const t of EDGE_SAMPLES) {
        const mx = this.px[a]! + (this.px[b]! - this.px[a]!) * t;
        const my = this.py[a]! + (this.py[b]! - this.py[a]!) * t;
        if (mx <= x1 || mx >= x2 || my <= y1 || my >= y2) continue;
        const dl = mx - x1;
        const dr = x2 - mx;
        const dt = my - y1;
        const db = y2 - my;
        const m = Math.min(dl, dr, dt, db);
        let ox = 0;
        let oy = 0;
        if (m === dl) ox = -dl;
        else if (m === dr) ox = dr;
        else if (m === dt) oy = -dt;
        else oy = db;
        // Weight the correction toward the endpoint nearest the sample.
        this.px[a] = this.px[a]! + ox * (1 - t);
        this.py[a] = this.py[a]! + oy * (1 - t);
        this.px[b] = this.px[b]! + ox * t;
        this.py[b] = this.py[b]! + oy * t;
      }
    };
    for (let j = 0; j < NY; j++)
      for (let i = 0; i < NX; i++) {
        const k = j * NX + i;
        if (i + 1 < NX) edge(k, k + 1);
        if (j + 1 < NY) edge(k, k + NX);
      }
  }

  /** Soft circular collider (the pointer). */
  collideCircle(cx: number, cy: number, r: number): void {
    for (let k = 0; k < N; k++) {
      const dx = this.px[k]! - cx;
      const dy = this.py[k]! - cy;
      const d = Math.hypot(dx, dy);
      if (d >= r || d < 1e-6) continue;
      const push = ((r - d) / d) * 0.38;
      this.px[k] = this.px[k]! + dx * push;
      this.py[k] = this.py[k]! + dy * push;
    }
  }

  aabb(): [number, number, number, number] {
    let x1 = Infinity,
      y1 = Infinity,
      x2 = -Infinity,
      y2 = -Infinity;
    for (let k = 0; k < N; k++) {
      if (this.px[k]! < x1) x1 = this.px[k]!;
      if (this.px[k]! > x2) x2 = this.px[k]!;
      if (this.py[k]! < y1) y1 = this.py[k]!;
      if (this.py[k]! > y2) y2 = this.py[k]!;
    }
    return [x1, y1, x2, y2];
  }

  center(): [number, number] {
    let x = 0,
      y = 0;
    for (let k = 0; k < N; k++) {
      x += this.px[k]!;
      y += this.py[k]!;
    }
    return [x / N, y / N];
  }

  /**
   * Bilinear FFD of one normalized (u,v) glyph-bbox point through the
   * lattice. Public so headless consumers (scripts/favicon.ts) can map
   * their own sampled outlines, not just pathD()'s vertices.
   */
  ffd(u: number, v: number): [number, number] {
    const gx = Math.min(Math.max(u, 0), 1) * (NX - 1);
    const gy = Math.min(Math.max(v, 0), 1) * (NY - 1);
    const i = Math.min(NX - 2, Math.floor(gx));
    const j = Math.min(NY - 2, Math.floor(gy));
    const fx = gx - i;
    const fy = gy - j;
    const k00 = j * NX + i;
    const k10 = k00 + 1;
    const k01 = k00 + NX;
    const k11 = k01 + 1;
    const w00 = (1 - fx) * (1 - fy);
    const w10 = fx * (1 - fy);
    const w01 = (1 - fx) * fy;
    const w11 = fx * fy;
    // Drawn through the smoothed display lattice, not the raw sim.
    return [
      this.dx[k00]! * w00 + this.dx[k10]! * w10 + this.dx[k01]! * w01 + this.dx[k11]! * w11,
      this.dy[k00]! * w00 + this.dy[k10]! * w10 + this.dy[k01]! * w01 + this.dy[k11]! * w11,
    ];
  }

  /** Deform the glyph outline through the current lattice. */
  pathD(): string {
    let d = '';
    for (const cmd of this.outline.cmds) {
      const p: number[] = [];
      for (let m = 0; m < cmd.uv.length; m += 2) {
        const [x, y] = this.ffd(cmd.uv[m]!, cmd.uv[m + 1]!);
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
}

// Perimeter lattice indices in polygon order (top → right → bottom →
// left), used for boundary contact between letters.
const PERIM: number[] = (() => {
  const idx: number[] = [];
  for (let i = 0; i < NX; i++) idx.push(i);
  for (let j = 1; j < NY; j++) idx.push(j * NX + NX - 1);
  for (let i = NX - 2; i >= 0; i--) idx.push((NY - 1) * NX + i);
  for (let j = NY - 2; j >= 1; j--) idx.push(j * NX);
  return idx;
})();

function insidePerimeter(l: SoftLetter, x: number, y: number): boolean {
  let inside = false;
  const m = PERIM.length;
  for (let i = 0, j = m - 1; i < m; j = i++) {
    const xi = l.px[PERIM[i]!]!;
    const yi = l.py[PERIM[i]!]!;
    const xj = l.px[PERIM[j]!]!;
    const yj = l.py[PERIM[j]!]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/**
 * Resolve every point of `probe` that has penetrated `solid`'s
 * boundary polygon: push the point to the nearest boundary edge and
 * apply the equal-and-opposite reaction to that edge's endpoints
 * (weighted by where along the edge the contact lands). This is real
 * boundary contact — flat sides press flush, points can't tunnel
 * between lattice nodes the way point-circle repulsion allowed.
 */
function resolvePenetrations(probe: SoftLetter, solid: SoftLetter): void {
  const m = PERIM.length;
  for (let k = 0; k < N; k++) {
    const x = probe.px[k]!;
    const y = probe.py[k]!;
    if (!insidePerimeter(solid, x, y)) continue;
    // Nearest point on the boundary.
    let bestD2 = Infinity;
    let bestX = x;
    let bestY = y;
    let bestI = 0;
    let bestT = 0;
    for (let i = 0, j = m - 1; i < m; j = i++) {
      const ax = solid.px[PERIM[j]!]!;
      const ay = solid.py[PERIM[j]!]!;
      const bx = solid.px[PERIM[i]!]!;
      const by = solid.py[PERIM[i]!]!;
      const ex = bx - ax;
      const ey = by - ay;
      const len2 = ex * ex + ey * ey || 1e-9;
      const t = Math.min(1, Math.max(0, ((x - ax) * ex + (y - ay) * ey) / len2));
      const cx = ax + ex * t;
      const cy = ay + ey * t;
      const d2 = (x - cx) * (x - cx) + (y - cy) * (y - cy);
      if (d2 < bestD2) {
        bestD2 = d2;
        bestX = cx;
        bestY = cy;
        bestI = i;
        bestT = t;
      }
    }
    // Split the correction: the point escapes halfway, the edge
    // recoils the other half.
    const outX = (bestX - x) * 0.5;
    const outY = (bestY - y) * 0.5;
    probe.px[k] = x + outX;
    probe.py[k] = y + outY;
    const j = (bestI + m - 1) % m;
    const ia = PERIM[j]!;
    const ib = PERIM[bestI]!;
    solid.px[ia] = solid.px[ia]! - outX * (1 - bestT);
    solid.py[ia] = solid.py[ia]! - outY * (1 - bestT);
    solid.px[ib] = solid.px[ib]! - outX * bestT;
    solid.py[ib] = solid.py[ib]! - outY * bestT;
  }
}

/** Boundary contact between two letters' lattices, both directions. */
export function collideLetters(a: SoftLetter, b: SoftLetter): void {
  const [ax1, ay1, ax2, ay2] = a.aabb();
  const [bx1, by1, bx2, by2] = b.aabb();
  if (ax1 > bx2 || bx1 > ax2 || ay1 > by2 || by1 > ay2) return;
  resolvePenetrations(a, b);
  resolvePenetrations(b, a);
}
