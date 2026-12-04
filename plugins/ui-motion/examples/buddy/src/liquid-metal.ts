// Paper's liquid-metal shader (Apache-2.0, https://shaders.paper.design)
// mounted without React. ShaderMount owns the canvas, sizing and frame loop.
//
// Morphing: Paper's processed shape image carries an edge field in R and the
// shape's opacity in G. Our build step adds a soft field in B (the shape's
// alpha, heavily blurred, 0.5 on the outline). With a second shape loaded,
// the patched shader blends the two B fields and thresholds at 0.5, so the
// outline flows from one shape to the other like goo instead of
// crossfading. Near the ends of the morph it hands back to the crisp G mask.
import { gsap } from 'gsap';
import {
	ShaderMount,
	liquidMetalFragmentShader,
	LiquidMetalShapes,
	ShaderFitOptions,
	getShaderColorFromString,
	emptyPixel,
	type LiquidMetalShape,
} from '@paper-design/shaders';

/** The tweakable look: stripe density, edge softness, distortion, size. */
export type Look = { repetition?: number; softness?: number; distortion?: number; scale?: number };

export interface LiquidMetalOptions {
	shape?: LiquidMetalShape;
	/** Full-fill mode only: fill a wobbling blob instead of the whole canvas,
	 *  set with setFlood (the page transition uses it). */
	flood?: boolean;
	/** URL of a mask already run through Paper's toProcessedLiquidMetal
	 *  (done once ahead of time, see public/brand/), so the browser skips the
	 *  Poisson solve. */
	image?: string;
	/** A second processed mask to morph to and from. */
	image2?: string;
	/** Processed masks to cycle through in order, starting with `image`.
	 *  Defaults to image ⇄ image2. */
	sequence?: string[];
	/** Seconds to rest on the first shape (holdA) and the others (holdB),
	 *  and to flow between them. */
	morph?: { holdA?: number; holdB?: number; travel?: number };
	/** Where the morph starts (0 = image, 1 = image2). */
	initialMorph?: number;
	/** Start the image ⇄ image2 loop on mount (default true). */
	autoMorph?: boolean;
	colorBack?: string;
	colorTint?: string;
	repetition?: number;
	softness?: number;
	shiftRed?: number;
	shiftBlue?: number;
	distortion?: number;
	contour?: number;
	angle?: number;
	scale?: number;
	speed?: number;
}

// The page transition's flood: in full-fill mode, the metal fills a
// wobbling blob around u_floodX/Y (0..1 across the canvas, y up) with radius
// u_floodR (in canvas heights), and its chrome rim follows the blob's edge.
function patchForFlood(src: string) {
	const from = '      edge = clamp(1. - maskX * maskY, 0., 1.);';
	const at = src.indexOf(from);
	if (at === -1 || !src.includes('uniform float u_shape;')) return null;
	const blob = `${from}
      vec2 floodP = (borderUV - vec2(u_floodX, u_floodY)) * vec2(ratio, 1.);
      float floodA = atan(floodP.y, floodP.x);
      float floodWob = 1. + .07 * sin(3. * floodA + u_time * 1.7) + .05 * sin(5. * floodA - u_time * 2.3) + .05 * snoise(floodP * 2.5 + u_time * .35);
      float floodIn = (u_floodR * floodWob - length(floodP)) / .16;
      edge = max(edge, 1. - clamp(floodIn, 0., 1.));`;
	return src
		.replace('uniform float u_shape;', 'uniform float u_shape;\nuniform float u_floodX;\nuniform float u_floodY;\nuniform float u_floodR;')
		.replace(from, blob);
}

function patchForMorph(src: string) {
	const steps: [string, string][] = [
		['uniform sampler2D u_image;', 'uniform sampler2D u_image;\nuniform sampler2D u_image2;\nuniform float u_morph;\nuniform float u_melt;'],
		[
			'vec4 img = textureGrad(u_image, uv, dudx, dudy);',
			`float mt = u_morph;
  float swell = sin(3.14159265 * mt);
  // Flow: the metal's surface drifts like liquid (a slow domain warp of the
  // shapes), a touch at rest and strongly while it changes shape.
  float warpAmp = 0.006 + 0.028 * swell;
  vec2 fuv = uv + warpAmp * vec2(
    sin(uv.y * 6.0 + u_time * 1.3) + 0.5 * sin(uv.y * 11.0 - u_time * 1.7),
    cos(uv.x * 5.5 - u_time * 1.1) + 0.5 * cos(uv.x * 9.0 + u_time * 1.5));
  vec4 imgA = textureGrad(u_image, fuv, dudx, dudy);
  vec4 imgB = textureGrad(u_image2, fuv, dudx, dudy);
  // a fine wobble: a hair of life at rest, and what breaks the shape into
  // blobs as the hero scrolls away
  float wob = sin(uv.x * 8.0 + u_time * 1.3) * sin(uv.y * 6.5 - u_time * 1.05)
            + 0.6 * sin((uv.x - uv.y) * 11.0 + u_time * 1.7)
            + 0.35 * sin(length(uv - 0.5) * 18.0 - u_time * 2.1);
  // the morph's own undulation: slow and large, so mid-transit the metal
  // breathes like a blob instead of rippling
  float wobSlow = sin(uv.x * 4.5 + u_time * 1.1) * sin(uv.y * 3.8 - u_time * 0.9)
                + 0.5 * sin((uv.x + uv.y) * 6.0 + u_time * 1.25);
  // The blue channel is each shape's signed distance field: 0.5 on the
  // outline, more inside, less outside (scripts/liquid-sdf.mjs). Blending two
  // distance fields makes one outline flow continuously into the other.
  float ease = mt * mt * (3.0 - 2.0 * mt);
  float lin = mix(imgA.b, imgB.b, ease);
  // Shapes that barely overlap thin out mid-way in a plain blend, so lean on
  // a smooth union while the metal travels: the goo that bridges them. At
  // rest (a morph of 0 or 1) it's exactly one shape.
  float gooK = 0.08 + 0.06 * swell; // fatter bridges mid-flow, like metaballs
  float gooH = clamp(0.5 + 0.5 * (imgB.b - imgA.b) / gooK, 0.0, 1.0);
  float goo = mix(imgA.b, imgB.b, gooH) + gooK * gooH * (1.0 - gooH);
  float blend = mix(lin, mix(goo, lin, ease), 0.5 * swell);
  // Metaballs: while the metal changes, droplets bud off it, orbit and fold
  // back in (a smooth union with the shape). At rest they vanish entirely.
  float drops = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float a = u_time * (0.9 + 0.35 * fi) + fi * 2.1;
    float orbit = 0.2 + 0.07 * sin(u_time * 0.7 + fi * 1.7);
    vec2 c = vec2(0.5) + orbit * vec2(cos(a), sin(a * 1.3));
    float r = (0.045 + 0.015 * sin(u_time * 1.9 + fi)) * swell;
    drops = max(drops, 0.48 + (r - length(uv - c)) * 2.67);
  }
  float dk = 0.001 + 0.12 * swell;
  float dh = clamp(0.5 + 0.5 * (drops - blend) / dk, 0.0, 1.0);
  blend = mix(blend, drops, dh) + dk * dh * (1.0 - dh);
  // a slow undulation mid-travel; u_melt erodes the shape into wobbling
  // blobs as the hero scrolls away
  // The metal breathes: a slow undulation that never stops (so even at rest
  // it reads as liquid, not a sticker), swelling while it flows between
  // shapes. u_melt erodes it into wobbling blobs as the hero scrolls away.
  float field = blend + wob * (0.004 + 0.08 * u_melt) + wobSlow * (0.018 + 0.03 * swell) - u_melt * 0.12;
  float aa = max(fwidth(field), 0.002) * 1.2;
  float flowing = smoothstep(0.5 - aa, 0.5 + aa, field);
  // Mid-morph the rim comes from the live outline, so the chrome follows the
  // moving shape instead of painting old edges onto new metal (the pale
  // patches). At rest it's Paper's own rim, so each shape looks as designed.
  float liveRim = clamp(1.0 - (field - 0.5) * 4.0, 0.0, 1.0);
  float rimMix = smoothstep(0.0, 0.35, swell);
  vec4 img = vec4(mix(mix(imgA.r, imgB.r, mt), liveRim, rimMix), flowing, 0.0, 1.0);`,
		],
		[
			'edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);',
			'edge = mix(mix(blurEdge3x3(u_image, fuv, dudx, dudy, 6., edgeRaw), blurEdge3x3(u_image2, fuv, dudx, dudy, 6., edgeRaw), u_morph), liveRim, rimMix);',
		],
	];
	let out = src;
	for (const [from, to] of steps) {
		if (!out.includes(from)) return null; // Paper changed its shader; skip the morph
		out = out.replace(from, to);
	}
	return out;
}

function loadImage(src: string) {
	const img = new Image();
	img.crossOrigin = 'anonymous';
	img.src = src;
	return img.decode().then(() => img);
}

export async function mountLiquidMetal(el: HTMLElement, o: LiquidMetalOptions = {}) {
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const morphShader = o.image && o.image2 ? patchForMorph(liquidMetalFragmentShader) : null;
	const floodShader = o.flood && !o.image ? patchForFlood(liquidMetalFragmentShader) : null;
	// Shape mode still binds a sampler, so it gets a 1px placeholder.
	const [image, image2] = await Promise.all([loadImage(o.image ?? emptyPixel), morphShader ? loadImage(o.image2!) : null]);

	const uniforms: Record<string, unknown> = {
		u_colorBack: getShaderColorFromString(o.colorBack ?? '#ffffff'),
		u_colorTint: getShaderColorFromString(o.colorTint ?? '#ffffff'),
		u_image: image,
		u_isImage: !!o.image,
		u_shape: LiquidMetalShapes[o.shape ?? 'metaballs'],
		u_repetition: o.repetition ?? 2,
		u_softness: o.softness ?? 0.1,
		u_shiftRed: o.shiftRed ?? 0.3,
		u_shiftBlue: o.shiftBlue ?? 0.3,
		u_distortion: o.distortion ?? 0.07,
		u_contour: o.contour ?? 0.4,
		u_angle: o.angle ?? 70,
		u_fit: ShaderFitOptions.contain,
		u_scale: o.scale ?? 0.6,
		u_rotation: 0,
		u_offsetX: 0,
		u_offsetY: 0,
		u_originX: 0.5,
		u_originY: 0.5,
		u_worldWidth: 0,
		u_worldHeight: 0,
	};
	if (floodShader) Object.assign(uniforms, { u_floodX: 0.5, u_floodY: 0.5, u_floodR: 0 });
	if (morphShader && image2) {
		uniforms.u_image2 = image2;
		uniforms.u_morph = o.initialMorph ?? 0;
		uniforms.u_melt = 0;
	}

	const mount = new ShaderMount(
		el,
		morphShader ?? floodShader ?? liquidMetalFragmentShader,
		uniforms as ConstructorParameters<typeof ShaderMount>[2],
		undefined,
		reduced ? 0 : (o.speed ?? 1),
		// a fixed start frame so the still (reduced motion) looks composed
		2400,
		// performance: render at device resolution but never more than ~1.6M px
		1,
		1280 * 1280,
	);

	// The loop rests on a shape, then flows to the next: eased travel with
	// short rests, so it reads as one continuous flow rather than
	// a switch. The shader only ever blends two textures, so the two slots
	// take turns: while the metal rests in one, the next shape is fetched and
	// loaded into the other (unseen at a morph of exactly 0 or 1), and then
	// the metal flows across to it.
	const m = { v: o.initialMorph ?? 0 };
	const set = () => mount.setUniforms({ u_morph: m.v });

	// One rhythmic flow: each shape eases out of its rest, changes quickly
	// through the middle and eases into the next. power3.inOut peaks at 3x the
	// average speed (sine.inOut only 1.6x), so the change itself is brisk while
	// the starts and landings stay soft. No anticipation, squash or spring; the
	// shader's breathing keeps it liquid while it rests.
	const flow = (to: number, duration: number) => gsap.to(m, { v: to, duration, ease: 'power3.inOut', onUpdate: set, overwrite: true });
	const shapes = new Map<string, Promise<HTMLImageElement>>();
	const shapeImage = (src: string) => {
		// a failed load is forgotten, so the next lap tries it again
		if (!shapes.has(src)) shapes.set(src, loadImage(src).catch((err) => (shapes.delete(src), Promise.reject(err))));
		return shapes.get(src)!;
	};
	let loop: gsap.core.Animation | null = null;
	let looping = false;
	const stopLoop = () => {
		looping = false;
		loop?.kill();
		loop = null;
	};
	const sequence = o.sequence ?? [o.image, o.image2].filter((s): s is string => !!s);
	/** `at`: the index in the sequence of the shape already on screen */
	const startLoop = (at = 0) => {
		if (!morphShader || reduced || looping || sequence.length < 2) return;
		looping = true;
		const holdA = o.morph?.holdA ?? 1;
		const holdB = o.morph?.holdB ?? 0.6;
		const travel = o.morph?.travel ?? 0.75;
		let i = at; // the shape on screen
		const next = () => {
			const j = (i + 1) % sequence.length;
			const ready = shapeImage(sequence[j]);
			loop = gsap.delayedCall(i === 0 ? holdA : holdB, async () => {
				const img = await ready.catch(() => null);
				if (!looping) return;
				// a shape that won't load is skipped, not allowed to stall the loop
				if (!img) return (i = j), next();
				const toB = m.v < 0.5;
				mount.setUniforms(toB ? { u_image2: img } : { u_image: img });
				loop = flow(toB ? 1 : 0, travel).eventCallback('onComplete', () => ((i = j), next()));
			});
		};
		next();
	};
	if (o.autoMorph !== false) startLoop();

	const current: Look = {};

	return {
		mount,
		startLoop,
		/** Flow to a morph value (0 = image, 1 = image2). */
		morphTo(v: number, duration = 2, ease = 'sine.inOut') {
			stopLoop();
			return gsap.to(m, { v, duration, ease, onUpdate: set, overwrite: true });
		},
		/** Stop the loop and flow into one shape (an image URL), wherever it is. */
		async formInto(src: string, duration = 0.6, ease = 'power3.inOut') {
			stopLoop();
			const img = await shapeImage(src).catch(() => null);
			if (!img || !morphShader) return;
			// into whichever slot isn't on screen, then flow across to it
			const toB = m.v < 0.5;
			mount.setUniforms(toB ? { u_image2: img } : { u_image: img });
			return gsap.to(m, { v: toB ? 1 : 0, duration, ease, onUpdate: set, overwrite: true });
		},
		/** Hold the morph at a value (0 = image, 1 = image2), e.g. from a scroll. */
		setMorph(v: number) {
			stopLoop();
			gsap.killTweensOf(m);
			m.v = v;
			set();
		},
		/** Where `src` is in the loop's sequence (-1 if it isn't). */
		indexOf: (src: string) => sequence.indexOf(src),
		/** Ease the look (stripe density, edge softness, distortion) somewhere new. */
		tweenLook(to: Look, duration = 2, ease = 'sine.inOut') {
			const look = { repetition: o.repetition ?? 2, softness: o.softness ?? 0.1, distortion: o.distortion ?? 0.07, scale: o.scale ?? 0.6, ...current };
			Object.assign(current, look);
			return gsap.to(current, {
				...to,
				duration,
				ease,
				onUpdate: () =>
					mount.setUniforms({ u_repetition: current.repetition, u_softness: current.softness, u_distortion: current.distortion, u_scale: current.scale }),
			});
		},
		/** Set the look immediately. */
		setLook(to: Look) {
			Object.assign(current, to);
			mount.setUniforms({
				...(to.repetition != null && { u_repetition: to.repetition }),
				...(to.softness != null && { u_softness: to.softness }),
				...(to.distortion != null && { u_distortion: to.distortion }),
				...(to.scale != null && { u_scale: to.scale }),
			});
		},
		/** 0..1: erode the shape into blobs. */
		/** Flood mode: the blob's centre (0..1, y up) and radius (canvas heights). */
		setFlood(x: number, y: number, r: number) {
			if (floodShader) mount.setUniforms({ u_floodX: x, u_floodY: y, u_floodR: r });
		},
		setMelt(v: number) {
			if (morphShader) mount.setUniforms({ u_melt: v });
		},
		dispose() {
			stopLoop();
			mount.dispose();
		},
	};
}
