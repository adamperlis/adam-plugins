'use client';

import {
  MotionConfig,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { subscribeLenis } from './smooth-scroll';

/**
 * Site-wide motion provider. Honors the user's reduced-motion OS
 * preference by collapsing every spring + whileInView transition to an
 * instant state change. Wrap the root with this in layout.tsx.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// Primary spring — stiffness 300 / damping 30 / mass 1 is the skill's
// default, but it lands in ~350ms which reads "snappy." Editorial motion
// on a paper-stock page wants more body: lower stiffness pushes the
// settle closer to 550–700ms while keeping the natural overshoot.
const SPRING = { type: 'spring', stiffness: 170, damping: 26, mass: 1 } as const;
// Heavier variant for large text entering the page (hero headline,
// section h2s). Reads as considered, not bouncy.
const SPRING_SOFT = { type: 'spring', stiffness: 120, damping: 24, mass: 1 } as const;

/* aria-label is prohibited on bare spans (axe: aria-prohibited-attr), so
 * split-letter text exposes the real string as visually-hidden copy and
 * hides the per-letter markup from AT instead. */
const SR_ONLY: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

/**
 * Editorial letter-stagger entrance. Each grapheme drops in with spring
 * overshoot, 60ms apart. Used for the giant 'zine' wordmark.
 */
export function LetterStagger({
  text,
  className,
  style,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const letters = Array.from(text);
  return (
    <span className={className} style={{ display: 'inline-flex', ...style }}>
      <span style={SR_ONLY}>{text}</span>
      {letters.map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          aria-hidden
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            ...SPRING,
            delay: 0.08 + i * 0.06,
          }}
          style={{ display: 'inline-block', willChange: 'transform' }}
        >
          {ch === ' ' ? '\u00a0' : ch}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Magnetic hover — translate follows cursor with spring damping.
 * Subtle (0.18 factor), releases to origin on leave.
 */
export function Magnetic({
  children,
  className,
  style,
  strength = 0.18,
  as = 'div',
  href,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  strength?: number;
  as?: 'div' | 'a' | 'button';
  href?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function onMove(event: PointerEvent) {
      const rect = el!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((event.clientX - cx) * strength);
      y.set((event.clientY - cy) * strength);
    }
    function reset() {
      x.set(0);
      y.set(0);
    }
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', reset);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', reset);
    };
  }, [strength, x, y]);

  const mergedStyle = { ...style, x: sx, y: sy, display: 'inline-flex' };

  // Entrance animation — every magnetic button fades up on first view.
  // Spring landing so it doesn't feel mechanical.
  const enter = {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-20% 0px' },
    transition: SPRING,
  } as const;

  if (as === 'a') {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={className}
        style={mergedStyle}
        {...enter}
      >
        {children}
      </motion.a>
    );
  }
  if (as === 'button') {
    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={className}
        style={mergedStyle}
        {...enter}
      >
        {children}
      </motion.button>
    );
  }
  return (
    <motion.div
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={mergedStyle}
      {...enter}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-reveal with spring. Slides in from the left (x: -16 → 0), fades up.
 * Triggers once when the element is ~20% past the viewport top — this is
 * tight enough that only one section is animating at a time while
 * scrolling, never multiple sections crossfading simultaneously.
 *
 * `blur` adds the manifesto's defocus to the entrance: the block resolves
 * out of blur rather than simply fading. It is opt-in per call site
 * because it is the homepage's signature and would dilute if every page
 * used it.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  style,
  distance = 16,
  as = 'div',
  immediate = false,
  blur = 0,
  replay = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  distance?: number;
  as?: keyof typeof motion;
  /**
   * Fire on mount instead of on viewport entry. Required for above-the-fold
   * content — whileInView's `-20% 0px` margin means hero elements that are
   * already visible at load never trigger until the user scrolls.
   */
  immediate?: boolean;
  /** Pixels of blur the block resolves out of. 0 disables the effect. */
  blur?: number;
  /**
   * Run in reverse on the way out and again on the way back in, instead of
   * firing once and staying put (Adam). The block leaves the way it
   * arrived, so scrolling back up un-reveals it and scrolling down replays
   * it. Off by default: on a page read top to bottom once, a reveal that
   * keeps re-firing is noise.
   */
  replay?: boolean;
}) {
  const Component = motion[as as 'div'] as typeof motion.div;
  // The blur is a CSS transition, not a framer tween, for two reasons.
  // Framer writes an inline `filter` string every frame in JS, which is
  // the expensive way to animate the one property that forces a repaint
  // (animating filters is what made the manifesto janky, twice). And it
  // leaves the final value behind, so a settled `blur(0px)` keeps a
  // stacking context on every revealed block — 46 of them on the
  // homepage, which shares the GPU with the hero and surfaces canvases.
  // The CSS end state is `filter: none`, so nothing lingers.
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    if (immediate) setEntered(true);
  }, [immediate]);
  // The attribute renders as 'out' on the server, so blocks ship blurred
  // in the static HTML and only resolve once React runs. That is the same
  // bargain this component already makes — framer SSRs `initial`, so the
  // blocks ship at opacity 0 regardless — so the blur adds no failure
  // mode that wasn't already here.

  const target = { opacity: 1, x: 0, y: 0 };
  const motionProps = immediate
    ? { animate: target }
    : {
        whileInView: target,
        // With `once: false` framer reverts to `initial` on exit, so the
        // fade and the slide reverse for free; the blur reverses because
        // the attribute flips back to 'out' and the CSS transition runs
        // both directions.
        viewport: { once: !replay, margin: '-20% 0px' } as const,
        onViewportEnter: () => setEntered(true),
        ...(replay ? { onViewportLeave: () => setEntered(false) } : null),
      };
  return (
    <Component
      className={className}
      data-reveal-blur={blur ? (entered ? 'in' : 'out') : undefined}
      style={
        blur ? ({ ...style, '--reveal-blur': `${blur}px` } as React.CSSProperties) : style
      }
      initial={{ opacity: 0, x: -distance, y: 8 }}
      transition={{ ...SPRING, delay }}
      {...motionProps}
    >
      {children}
    </Component>
  );
}

/**
 * Editorial word-stagger entrance. Each word is wrapped in an
 * overflow: hidden frame; the inner span starts translated below the
 * frame and springs up into view, so words appear to rise from the
 * baseline rather than fading in. This reads as a typographic reveal —
 * the clip-mask edge is what sells it. Much more cinematic than
 * fade+blur for large display type.
 *
 * `paddingBottom` on the outer frame preserves descender space so
 * letters like g/p/y don't clip mid-animation.
 */
export function WordReveal({
  text,
  className,
  style,
  delay = 0,
  gap = 0.06,
  wordSpacing = '0.25em',
  wordClassName,
  wordStyle,
  magnetic = false,
  magneticStrength = 0.35,
  magneticRadius = 180,
  magneticLerp = 0.12,
}: {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  gap?: number;
  wordSpacing?: string | number;
  /**
   * Per-word className resolver. Called with (word, index) and can
   * return a className string (or null) to swap a word into a different
   * typographic treatment — used for mixing the logo font into the
   * headline on specific accent words.
   */
  wordClassName?: (word: string, i: number) => string | null | undefined;
  /** Per-word style resolver, same signature. */
  wordStyle?: (word: string, i: number) => React.CSSProperties | null | undefined;
  /**
   * When true, each word's wrapper follows the cursor with radius-based
   * falloff — closer = stronger pull. Return-to-rest is a RAF-driven
   * lerp so the motion is smooth regardless of pointermove cadence.
   */
  magnetic?: boolean;
  /** 0..1 — fraction of the word→cursor delta applied as translate. */
  magneticStrength?: number;
  /** Pixel radius at which the magnetic pull decays to zero. */
  magneticRadius?: number;
  /** Per-frame lerp factor toward target offset (smaller = slower). */
  magneticLerp?: number;
}) {
  const words = text.split(/\s+/);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);

  // Magnetic RAF loop — iterates over every letter ref and writes its
  // transform directly each frame. Per-letter tracking creates the
  // "breathing typography" feel where each glyph responds independently
  // to cursor proximity. Skip the loop when magnetic=false.
  useEffect(() => {
    if (!magnetic) return;
    const nodes = letterRefs.current.filter((n): n is HTMLSpanElement => n !== null);
    if (nodes.length === 0) return;

    type State = { tx: number; ty: number; x: number; y: number };
    const states: State[] = nodes.map(() => ({ tx: 0, ty: 0, x: 0, y: 0 }));
    const pointer = { x: -9999, y: -9999 };

    function onMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }
    function onLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
    }
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);

    let rafId = 0;
    function tick() {
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i]!;
        const s = states[i]!;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2 - s.x;
        const cy = rect.top + rect.height / 2 - s.y;
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < magneticRadius) {
          const falloff = 1 - dist / magneticRadius;
          s.tx = dx * magneticStrength * falloff;
          s.ty = dy * magneticStrength * falloff;
        } else {
          s.tx = 0;
          s.ty = 0;
        }
        s.x += (s.tx - s.x) * magneticLerp;
        s.y += (s.ty - s.y) * magneticLerp;
        el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [magnetic, magneticStrength, magneticRadius, magneticLerp, text]);

  let letterIdx = 0;

  return (
    <span className={className} style={{ display: 'inline', ...style }}>
      <span style={SR_ONLY}>{text}</span>
      {words.map((word, wi) => {
        const extraClass = wordClassName?.(word, wi) ?? undefined;
        const extraStyle = wordStyle?.(word, wi) ?? undefined;
        const isLastWord = wi === words.length - 1;
        return (
          <span
            key={`w-${wi}-${word}`}
            style={{
              display: 'inline-flex',
              marginRight: isLastWord ? 0 : wordSpacing,
              // Splitting into letters sacrifices kerning but enables
              // per-letter magnetic. Acceptable tradeoff for display type.
            }}
            aria-hidden
          >
            {Array.from(word).map((char, ci) => {
              const myIndex = letterIdx++;
              return (
                <span
                  key={`l-${wi}-${ci}`}
                  ref={(el) => {
                    letterRefs.current[myIndex] = el;
                  }}
                  style={{
                    display: 'inline-flex',
                    willChange: magnetic ? 'transform' : undefined,
                  }}
                >
                  {/* Clip-mask wrapper — entrance animation clips here,
                      magnetic transform sits on the outer letter span so
                      letters can travel freely toward the cursor. */}
                  <span
                    style={{
                      display: 'inline-flex',
                      overflow: 'hidden',
                      paddingBottom: '0.24em',
                      marginBottom: '-0.24em',
                      verticalAlign: 'top',
                    }}
                  >
                    <motion.span
                      className={extraClass}
                      initial={{ y: '110%' }}
                      whileInView={{ y: '0%' }}
                      viewport={{ once: true, margin: '-20% 0px' }}
                      transition={{ ...SPRING_SOFT, delay: delay + wi * gap }}
                      style={{
                        display: 'inline-block',
                        willChange: 'transform',
                        ...extraStyle,
                      }}
                    >
                      {char}
                    </motion.span>
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Hover-lift for cards. Fades up on first view + lifts on hover.
 * Both entrance and hover share the same spring feel.
 */
export function HoverLift({
  children,
  className,
  style,
  lift = 6,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  lift?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className ? `mkt-hoverlift ${className}` : 'mkt-hoverlift'}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20% 0px' }}
      whileHover={{ y: -lift, scale: 1.012 }}
      transition={{ ...SPRING, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger container + item. Drop a <Stagger> around any group and give
 * each child a <StaggerItem> wrapper — they fade up in sequence when the
 * group scrolls into view. Uses variants so children inherit the parent's
 * viewport trigger and stagger timing without per-item delay math.
 */
export function Stagger({
  children,
  stagger = 0.07,
  className,
  style,
  as = 'div',
}: {
  children: React.ReactNode;
  stagger?: number;
  className?: string;
  style?: React.CSSProperties;
  as?: keyof typeof motion;
}) {
  const Component = motion[as as 'div'] as typeof motion.div;
  return (
    <Component
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-20% 0px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  style,
  as = 'div',
  y = 16,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: keyof typeof motion;
  y?: number;
}) {
  const Component = motion[as as 'div'] as typeof motion.div;
  return (
    <Component
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: SPRING },
      }}
    >
      {children}
    </Component>
  );
}

/**
 * Scroll-linked wordmark scale. The word is at `scaleFrom` when the
 * section first enters the viewport bottom, lerps through to `scaleTo`
 * as the section leaves the viewport top. Springs the output so the
 * scroll-linked scale doesn't feel stepped on low-FPS devices.
 *
 * Usage: wrap the section you want to track by passing its ref as
 * `targetRef`, or omit it and the component scales on the page scroll.
 */
export function ScrollScaleWordmark({
  children,
  targetRef,
  scaleFrom = 2.4,
  scaleTo = 0.1,
  className,
  style,
}: {
  children: React.ReactNode;
  targetRef?: React.RefObject<HTMLElement | null>;
  scaleFrom?: number;
  scaleTo?: number;
  className?: string;
  style?: React.ComponentProps<typeof motion.div>['style'];
}) {
  const scale = useMotionValue(scaleFrom);

  useEffect(() => {
    function update() {
      const el = targetRef?.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Progress 0 when section top meets viewport bottom, 1 when
      // section bottom meets viewport top — matches framer-motion's
      // ['start end', 'end start'] offset semantics.
      const raw = (vh - rect.top) / (vh + rect.height);
      const progress = raw < 0 ? 0 : raw > 1 ? 1 : raw;
      scale.set(scaleFrom + (scaleTo - scaleFrom) * progress);
    }

    update();
    // Subscribe to Lenis's internal scroll loop, which fires every
    // animation frame while the smooth-scroll is interpolating. That
    // keeps the scale perfectly continuous instead of stepped.
    const unsub = subscribeLenis(update);
    window.addEventListener('resize', update);
    return () => {
      unsub();
      window.removeEventListener('resize', update);
    };
  }, [scale, scaleFrom, scaleTo, targetRef]);

  return (
    <motion.div className={className} style={{ ...style, scale }}>
      {children}
    </motion.div>
  );
}

/**
 * Inline highlight — wraps a phrase of body text with a hand-drawn
 * translucent peach splotch BEHIND the words (so the phrase stays
 * readable) plus a small stamped uppercase mono label offset into the
 * adjacent whitespace. The splotch stretches to the phrase's actual
 * text bounds, so the highlight is semantically linked to the words it
 * marks — exactly like a highlighter pen, not a free-floating sticker.
 */
export function InlineMark({
  children,
  label,
  labelPlacement = 'above-right',
  rotate = -2,
  shape = 0,
  delay = 0,
  color = '#FF6D5B',
  fillOpacity = 0.55,
  labelColor = '#111',
}: {
  children: React.ReactNode;
  label?: string;
  labelPlacement?: 'above-right' | 'above-left' | 'below-right' | 'below-left';
  rotate?: number;
  shape?: 0 | 1 | 2 | 3;
  delay?: number;
  color?: string;
  fillOpacity?: number;
  labelColor?: string;
}) {
  // Rough polygon paths so the highlight looks ink-stamped, not die-cut.
  const SHAPES = [
    'M4,18 L22,4 L70,3 L118,9 L134,26 L130,46 L104,54 L58,52 L14,46 L2,32 Z',
    'M8,10 L40,2 L96,4 L130,14 L134,36 L118,50 L72,52 L24,48 L6,34 Z',
    'M2,22 L18,6 L64,2 L114,6 L136,20 L128,46 L92,54 L46,52 L10,40 Z',
    'M10,6 L54,2 L112,8 L134,24 L124,48 L86,54 L38,50 L4,38 Z',
  ];

  // Label offsets — pin the stamp to the corner of the phrase box so it
  // lives in the gap between lines, never on top of the next line's words.
  const placements: Record<string, React.CSSProperties> = {
    'above-right': { bottom: '100%', left: '60%', marginBottom: -8 },
    'above-left': { bottom: '100%', right: '60%', marginBottom: -8 },
    'below-right': { top: '100%', left: '60%', marginTop: -8 },
    'below-left': { top: '100%', right: '60%', marginTop: -8 },
  };

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '0 6px',
        // Clones decoration so multi-line phrases get a splotch on every
        // wrapped line instead of one stretched rectangle.
        WebkitBoxDecorationBreak: 'clone',
        boxDecorationBreak: 'clone',
      }}
    >
      {/* Splotch — absolute, stretched to phrase bounds, translucent so
          the text above reads cleanly. */}
      <motion.span
        aria-hidden
        className="mkt-ink-splotch"
        initial={{ opacity: 0, scaleX: 0.4, scaleY: 0.6, rotate: rotate - 8 }}
        whileInView={{ opacity: 1, scaleX: 1, scaleY: 1, rotate }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ type: 'spring', stiffness: 160, damping: 18, mass: 1, delay }}
        style={{
          position: 'absolute',
          inset: '-6% -4%',
          zIndex: 0,
          pointerEvents: 'none',
          transformOrigin: 'center',
          willChange: 'transform, opacity',
        }}
      >
        <svg
          viewBox="0 0 138 56"
          preserveAspectRatio="none"
          style={{ display: 'block', width: '100%', height: '100%' }}
        >
          <path d={SHAPES[shape]} fill={color} fillOpacity={fillOpacity} />
        </svg>
      </motion.span>

      {/* Phrase — sits on top of the splotch, fully readable. */}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>

      {/* Optional stamp label — small badge in the adjacent corner. */}
      {label ? (
        <motion.span
          aria-hidden
          className="zine-mono mkt-ink-stamp"
          initial={{ opacity: 0, scale: 0.6, rotate: rotate - 12 }}
          whileInView={{ opacity: 1, scale: 1, rotate: rotate + 2 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 16,
            mass: 1,
            delay: delay + 0.12,
          }}
          style={{
            position: 'absolute',
            ...placements[labelPlacement],
            zIndex: 2,
            background: color,
            color: labelColor,
            padding: '3px 8px 2px',
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            transformOrigin: 'center',
          }}
        >
          {label}
        </motion.span>
      ) : null}
    </span>
  );
}

/**
 * Hand-drawn highlight splotch — absolutely positioned over body text,
 * with a stamped uppercase mono label baked on top. Nods to editorial
 * zine annotation (think John Cage "Silence" posters, Krzywinski brand
 * manuals). Animates in with rotate + scale spring when scrolled into view.
 *
 * Usage: parent must be `position: relative`. Pass `top`/`left` as %.
 */
export function HighlightMark({
  label,
  top,
  left,
  width = 140,
  height = 54,
  rotate = -4,
  shape = 0,
  delay = 0,
  color = '#FF6D5B',
  labelColor = '#111',
}: {
  label: string;
  top: string | number;
  left: string | number;
  width?: number;
  height?: number;
  rotate?: number;
  shape?: 0 | 1 | 2 | 3;
  delay?: number;
  color?: string;
  labelColor?: string;
}) {
  // Four hand-drawn polygon variants — rough, non-rectangular blobs so
  // each highlight looks ink-stamped, not die-cut.
  const SHAPES = [
    'M4,18 L22,4 L70,3 L118,9 L134,26 L130,46 L104,54 L58,52 L14,46 L2,32 Z',
    'M8,10 L40,2 L96,4 L130,14 L134,36 L118,50 L72,52 L24,48 L6,34 Z',
    'M2,22 L18,6 L64,2 L114,6 L136,20 L128,46 L92,54 L46,52 L10,40 Z',
    'M10,6 L54,2 L112,8 L134,24 L124,48 L86,54 L38,50 L4,38 Z',
  ];
  return (
    <motion.span
      className="mkt-ink-splotch"
      initial={{ opacity: 0, scale: 0.7, rotate: rotate - 12 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: '-15% 0px' }}
      transition={{ type: 'spring', stiffness: 180, damping: 16, mass: 1, delay }}
      style={{
        position: 'absolute',
        top,
        left,
        width,
        height,
        pointerEvents: 'none',
        zIndex: 2,
        willChange: 'transform, opacity',
      }}
    >
      <svg
        viewBox="0 0 138 56"
        width={width}
        height={height}
        style={{ display: 'block', position: 'absolute', inset: 0 }}
        preserveAspectRatio="none"
      >
        <path d={SHAPES[shape]} fill={color} />
      </svg>
      <span
        className="zine-mono"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: labelColor,
          fontSize: 11,
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.16em',
          userSelect: 'none',
        }}
      >
        {label}
      </span>
    </motion.span>
  );
}

/**
 * SVG path draw-on-scroll. Used for the red strike through the 'bad' URL.
 * Animates pathLength 0 → 1 when the element enters the viewport.
 */
export function DrawLine({
  d,
  stroke,
  strokeWidth = 2,
  className,
  style,
}: {
  d: string;
  stroke: string;
  strokeWidth?: number;
  className?: string;
  style?: React.SVGAttributes<SVGSVGElement>['style'];
}) {
  return (
    <motion.svg className={className} style={style} viewBox="0 0 100 4" preserveAspectRatio="none">
      <motion.path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: '-20% 0px' }}
        transition={{ type: 'spring', stiffness: 60, damping: 22, mass: 1 }}
      />
    </motion.svg>
  );
}
