// Buddy, the site's guide, in 3D: a floating head, a chrome pebble, that
// reflects the site's own liquid metal. The shader (src/lib/liquid-metal.ts,
// full-fill) runs on a small hidden canvas, one frame drawn per bot frame;
// that frame is painted twice, side by side and mirrored, into a 2:1 world
// that wraps round without a seam, and the head reflects that world like a
// mirror. So the bands flow, warp and split red and blue as they do in the
// hero, bent by the head's curve the way chrome bends a room. The face is
// ink on chrome: two small black eyes, each with a white glint, whose lids
// are a cut across their tops (a clipping plane: the chrome is the lid), and
// a black smile.
//
// His performance, after the 12 principles: his eyes lead and his head
// follows (the face shifts on a stiff spring, the head turns on a soft one,
// and the tilt lags both, so a look overlaps and settles). He breathes in
// before he speaks, and his jaw really opens: wide and tall, a little
// tongue showing, following the voice's loudness (setMouth, from an audio
// analyser) or a pulse per word when there's no audio (word).
// Motion carries him: the page's scroll, or his own flight when he travels
// the page (setTravel). He leans and looks the way he's going, banks into
// turns, stretches a touch with the speed, and settles with a little
// overshoot when it stops. Left alone he has small habits: a glance away, a curious tilt,
// a double blink, a squint. Every squash and stretch stays within ±6%.
// Moods are targets the springs chase every frame. Used by
// src/components/Buddy.astro, which flies him from spot to spot on the page
// and moves the same head into the menu.
//
//   const buddy = mountBuddy(el, { shadow });  buddy.setMood('thinking');
//   buddy.poke();  buddy.hop();  buddy.inhale();  buddy.word();  buddy.setMouth(level);
//   buddy.lookToward(x, y, ms);  buddy.setTravel(vx, vy);
//   buddy.setActive(false);  // pauses rendering
//
// A film (scripts/film) can run him on its own clock instead of the
// browser's: pass `clock` ({ now(), random(), after(fn, ms) }) and he doesn't
// animate himself; `advance(dt, draw)` moves him on by dt seconds, so a frame
// of the film is a pure function of its time. `metal` lends him a liquid
// metal mount to reflect (one shared by every head in the film), so each head
// costs one WebGL context rather than two.
import * as THREE from 'three';
import { mountLiquidMetal } from './liquid-metal';

const TAU = Math.PI * 2;
const INK = 0x0b0b0d;

// a point on the head's ellipsoid surface, and its outward normal
function onEllipsoid(radii, x, y) {
	const [a, b, c] = radii;
	const z = c * Math.sqrt(Math.max(0, 1 - (x / a) ** 2 - (y / b) ** 2));
	const p = new THREE.Vector3(x, y, z);
	const n = new THREE.Vector3(x / (a * a), y / (b * b), z / (c * c)).normalize();
	return { p, n };
}

// a damped spring toward a target, per frame
function spring(value = 0, stiffness = 120, damping = 14) {
	return { value, velocity: 0, target: value, stiffness, damping };
}
function step(s, dt) {
	const force = (s.target - s.value) * s.stiffness - s.velocity * s.damping;
	s.velocity += force * dt;
	s.value += s.velocity * dt;
	return s.value;
}

// a soft radial glow, for halos and the ground shadow
function radial(stops) {
	const c = document.createElement('canvas');
	c.width = c.height = 128;
	const g = c.getContext('2d');
	const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
	stops.forEach(([o, col]) => r.addColorStop(o, col));
	g.fillStyle = r;
	g.fillRect(0, 0, 128, 128);
	return new THREE.CanvasTexture(c);
}

// cue: called with a sound's name at the moments a bit makes one (the
// espresso's 'sip' and 'clink'), for the page to play (src/lib/sfx.ts)
export function mountBuddy(el, { shadow: withShadow = true, cue = () => {}, clock = null, metal: lent = null } = {}) {
	const reduced = !clock && matchMedia('(prefers-reduced-motion: reduce)').matches;
	const clockNow = clock ? clock.now : () => performance.now();
	const random = clock ? clock.random : Math.random;
	const after = clock ? clock.after : (fn, ms) => setTimeout(fn, ms);
	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
	renderer.localClippingEnabled = true; // the lids
	el.appendChild(renderer.domElement);

	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
	camera.position.set(0, 0, 6.2);
	camera.lookAt(0, 0, 0);

	// ---- the metal: the site's shader on a hidden square, read every frame ----
	const source = document.createElement('div');
	Object.assign(source.style, { position: 'absolute', left: '0', top: '0', width: '256px', height: '256px', opacity: '0', pointerEvents: 'none' });
	if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
	el.appendChild(source);
	// the world the head reflects: the shader's frame and its mirror image,
	// side by side, so the wrap from one edge to the other has no seam. Grey
	// until the shader is up, so the head is never empty.
	const world = document.createElement('canvas');
	world.width = 1024;
	world.height = 512;
	const paint = world.getContext('2d');
	const grey = paint.createLinearGradient(0, 0, 0, 512);
	grey.addColorStop(0, '#ffffff');
	grey.addColorStop(0.5, '#9aa0aa');
	grey.addColorStop(1, '#f2f3f6');
	paint.fillStyle = grey;
	paint.fillRect(0, 0, 1024, 512);
	const live = new THREE.CanvasTexture(world);
	live.colorSpace = THREE.SRGBColorSpace;
	// no mipmaps: where the panorama wraps, the lookup jumps from one edge to
	// the other, and a mipmapped texture would draw that jump as a grey seam
	live.generateMipmaps = false;
	live.minFilter = THREE.LinearFilter;
	// a mirror that reads the world straight from the live canvas each frame
	// (three's own envMap turns a picture into a cube map once and caches it,
	// so it would keep reflecting the first frame)
	const chrome = new THREE.ShaderMaterial({
		// tint and lift: the playground's dials (white and 0.2 are how he's built)
		uniforms: { world: { value: live }, tint: { value: new THREE.Color(1, 1, 1) }, lift: { value: 0.2 } },
		vertexShader: /* glsl */ `
			varying vec3 vNormal;
			varying vec3 vPos;
			void main() {
				vec4 wp = modelMatrix * vec4(position, 1.0);
				vPos = wp.xyz;
				vNormal = normalize(mat3(transpose(inverse(modelMatrix))) * normal); // the head is scaled unevenly
				gl_Position = projectionMatrix * viewMatrix * wp;
			}`,
		fragmentShader: /* glsl */ `
			uniform sampler2D world;
			uniform vec3 tint;
			uniform float lift;
			varying vec3 vNormal;
			varying vec3 vPos;
			void main() {
				vec3 n = normalize(vNormal);
				vec3 v = normalize(vPos - cameraPosition);
				vec3 r = reflect(v, n);
				// the world is a 2:1 panorama: longitude across, latitude up
				vec2 uv = vec2(atan(r.z, r.x) * 0.15915494 + 0.5, asin(clamp(r.y, -1.0, 1.0)) * 0.31830989 + 0.5);
				vec3 col = texture2D(world, uv).rgb;
				// a little shade toward the rim, so the form reads
				col *= 0.9 + 0.1 * pow(max(dot(n, -v), 0.0), 0.6);
				col = (col * (1.0 - lift) + lift) * tint; // the darks lifted: bright chrome, not gunmetal
				gl_FragColor = vec4(col, 1.0);
				#include <colorspace_fragment>
			}`,
	});
	let metal = null;
	let shaderCanvas = null;
	let flow = 1; // how fast the metal he reflects moves (the playground's dial)
	// ready: he's drawn with the metal in his chrome, not the grey stand-in
	// (or the metal failed, and grey is all there'll be)
	let markReady = null;
	const ready = new Promise((r) => (markReady = r));
	let painted = false;
	(lent ? Promise.resolve(lent) : mountLiquidMetal(source, { shape: 'none', colorBack: '#ffffff', colorTint: '#ffffff', scale: 1.3, repetition: 2.2, softness: 0.14, shiftRed: 0.35, shiftBlue: 0.35, distortion: 0.09, contour: 0.6, angle: 70, speed: 0, autoMorph: false }))
		.then((m) => {
			metal = m;
			shaderCanvas = lent ? lent.canvas : source.querySelector('canvas');
			if (reduced) frame(); // one still frame, in the metal
		})
		.catch((err) => (console.warn('liquid metal:', err), markReady?.())); // no WebGL2: the grey world stays

	// ---- the head ----
	const radii = [1.2, 1.0, 1.05];
	const float = new THREE.Group(); // the whole bot bobs on this
	scene.add(float);
	const pivot = new THREE.Group(); // turns and tilts about the head's centre
	float.add(pivot);
	const head = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), chrome);
	head.scale.set(...radii);
	pivot.add(head);

	// the face, set low: two black eyes with a glint, cut flat by their lids, and a smile
	const face = new THREE.Group();
	pivot.add(face);
	const ink = new THREE.MeshBasicMaterial({ color: INK });
	const EYE_R = 0.175;
	const eyeGeo = new THREE.SphereGeometry(EYE_R, 32, 24);
	const eyes = [-0.36, 0.36].map((x) => {
		const { p, n } = onEllipsoid(radii, x, -0.28);
		const socket = new THREE.Group();
		socket.position.copy(p.multiplyScalar(0.985));
		socket.lookAt(socket.position.clone().add(n)); // +z points out of the face
		socket.scale.set(1, 1.36, 0.5); // tall eyes read eager
		const plane = new THREE.Plane(); // the lid: everything above its line is cut
		const ball = new THREE.Group(); // squashes for a blink, glint and all
		const eye = new THREE.Mesh(eyeGeo, new THREE.MeshBasicMaterial({ color: INK, clippingPlanes: [plane] }));
		const white = new THREE.MeshBasicMaterial({ color: 0xffffff, clippingPlanes: [plane] });
		const glint = new THREE.Mesh(new THREE.SphereGeometry(EYE_R * 0.34, 16, 12), white);
		glint.position.set(EYE_R * 0.3, EYE_R * 0.34, EYE_R * 0.86);
		const sparkle = new THREE.Mesh(new THREE.SphereGeometry(EYE_R * 0.14, 12, 8), white); // the second catchlight: a twinkle
		sparkle.position.set(-EYE_R * 0.3, -EYE_R * 0.36, EYE_R * 0.9);
		ball.add(eye, glint, sparkle);
		socket.add(ball);
		face.add(socket);
		return { socket, ball, plane, glint, sparkle };
	});
	const lidLocal = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
	const mouthSpot = onEllipsoid(radii, 0, -0.56);
	const mouth = new THREE.Group();
	mouth.position.copy(mouthSpot.p.multiplyScalar(1.004));
	mouth.lookAt(mouth.position.clone().add(mouthSpot.n));
	face.add(mouth);
	const arc = Math.PI * 0.8; // a wide grin
	const smile = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.036, 12, 32, arc), ink);
	smile.rotation.z = (3 * Math.PI) / 2 - arc / 2; // the arc's middle at the bottom: a smile
	smile.position.y = 0.1;
	mouth.add(smile);
	// the open mouth: an oval that grows wide and tall as the jaw drops, and a
	// tongue in its lower half once it's open enough to see
	const MOUTH_R = 0.12;
	const mouthOpen = new THREE.Mesh(new THREE.SphereGeometry(MOUTH_R, 32, 20), ink);
	mouthOpen.visible = false;
	mouth.add(mouthOpen);
	const tongue = new THREE.Mesh(new THREE.SphereGeometry(MOUTH_R, 24, 16), new THREE.MeshBasicMaterial({ color: 0xc4505f }));
	tongue.visible = false;
	mouth.add(tongue);

	// ---- props for his bits (perform): a top hat, a little book, a phone ----
	// In the site's colours: ink, and his own chrome for the bright parts (the
	// page has no red, so neither do his things).
	const propInk = new THREE.MeshBasicMaterial({ color: INK });
	const propChrome = chrome;
	// a top hat, ink with a chrome band: it sits on his head, so it turns with it
	const hat = new THREE.Group();
	{
		const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.38, 40), propInk); // short enough to stay in his frame
		crown.position.y = 0.21;
		const band = new THREE.Mesh(new THREE.CylinderGeometry(0.407, 0.407, 0.09, 40), propChrome);
		band.position.y = 0.08;
		const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.045, 48), propInk);
		hat.add(crown, band, brim);
	}
	hat.visible = false;
	pivot.add(hat);
	// a little open book, floating in front of him: two lined pages hinged at
	// the spine (they close by folding back together)
	const pageTex = (() => {
		const c = document.createElement('canvas');
		c.width = 128;
		c.height = 160;
		const g = c.getContext('2d');
		g.fillStyle = '#ffffff';
		g.fillRect(0, 0, 128, 160);
		g.fillStyle = '#b9b9b3';
		for (let y = 24, k = 0; y < 146; y += 15, k++) g.fillRect(16, y, 96 - (k % 3) * 18, 5);
		return new THREE.CanvasTexture(c);
	})();
	const book = new THREE.Group();
	const pageGeo = new THREE.PlaneGeometry(0.44, 0.56);
	pageGeo.translate(0.22, 0, 0); // hinged at the spine
	const pageMat = new THREE.MeshBasicMaterial({ map: pageTex, side: THREE.DoubleSide });
	const pageL = new THREE.Mesh(pageGeo, pageMat);
	const pageR = new THREE.Mesh(pageGeo, pageMat);
	const spine = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.58, 0.04), propInk);
	book.add(pageL, pageR, spine);
	book.position.set(0, -0.72, 1.32);
	book.rotation.x = -0.45;
	book.visible = false;
	float.add(book);
	// a phone, held out to his right and turned to face him: we see its back,
	// with the lens, which flashes
	const phone = new THREE.Group();
	{
		const body = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.7, 0.05), propInk);
		const lens = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), new THREE.MeshBasicMaterial({ color: 0x5b5b60 }));
		lens.position.set(-0.09, 0.25, 0.026);
		phone.add(body, lens);
	}
	const flash = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.8)'], [1, 'rgba(255,255,255,0)']]), transparent: true, depthWrite: false }));
	flash.position.set(-0.09, 0.25, 0.05);
	flash.visible = false;
	phone.add(flash);
	phone.position.set(0.86, 0.2, 1.18);
	phone.rotation.y = 0.85; // its back to us, its screen to him
	phone.visible = false;
	float.add(phone);
	// an espresso: an ink demitasse with its crema on a chrome saucer, below
	// him on his right. The cup lifts off the saucer for the sip.
	const espresso = new THREE.Group();
	const cup = new THREE.Group();
	{
		const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.22, 0.035, 40), propChrome);
		const body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.105, 0.2, 32), propInk);
		body.position.y = 0.1;
		const crema = new THREE.Mesh(new THREE.CircleGeometry(0.135, 32), new THREE.MeshBasicMaterial({ color: 0x8a5a33 }));
		crema.rotation.x = -Math.PI / 2;
		crema.position.y = 0.19;
		const handle = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 10, 20, Math.PI * 1.3), propInk);
		handle.position.set(0.15, 0.11, 0);
		handle.rotation.z = -Math.PI * 0.65;
		cup.add(body, crema, handle);
		espresso.add(saucer, cup);
	}
	espresso.position.set(0.62, -0.86, 1.2);
	espresso.rotation.x = 0.28; // tipped a little toward us, so the crema shows
	espresso.visible = false;
	float.add(espresso);

	// ---- outfits: tap him and he spins round into something else ----
	// dapper: his top hat, worn properly, and a black bow tie under his chin
	const dapper = new THREE.Group();
	{
		const top = hat.clone();
		top.visible = true;
		top.position.y = 0.93;
		top.rotation.z = -0.1;
		const bow = new THREE.Group();
		const wing = new THREE.ConeGeometry(0.15, 0.3, 4);
		const left = new THREE.Mesh(wing, propInk);
		left.rotation.z = -Math.PI / 2; // its point at the knot
		left.position.x = -0.15;
		const right = new THREE.Mesh(wing, propInk);
		right.rotation.z = Math.PI / 2;
		right.position.x = 0.15;
		const knot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), propInk);
		bow.add(left, right, knot);
		bow.position.set(0, -1.06, 0.38);
		dapper.add(top, bow);
	}
	// cool: round shades on his eyes, and headphones (their own piece: he puts
	// them on to dance to the film's track, too)
	const cool = new THREE.Group();
	const phones = new THREE.Group();
	{
		const lensMat = new THREE.MeshBasicMaterial({ color: 0x141416 });
		const glareMat = new THREE.MeshBasicMaterial({ color: 0x55555e });
		for (const x of [-0.37, 0.37]) {
			const { p, n } = onEllipsoid(radii, x, -0.27);
			const lens = new THREE.Mesh(new THREE.CircleGeometry(0.27, 40), lensMat);
			lens.position.copy(p).add(n.clone().multiplyScalar(0.1));
			lens.lookAt(lens.position.clone().add(n));
			const glare = new THREE.Mesh(new THREE.CircleGeometry(0.065, 20), glareMat);
			glare.position.set(0.09, 0.1, 0.005);
			lens.add(glare);
			cool.add(lens);
		}
		const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.04), lensMat);
		bridge.position.copy(onEllipsoid(radii, 0, -0.2).p).add(new THREE.Vector3(0, 0, 0.1));
		const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.055, 12, 64, Math.PI), propInk); // ear to ear, over the top
		band.scale.set(1.3, 1.12, 1); // just clear of his head (1.2 wide, 1 tall)
		cool.add(bridge);
		phones.add(band);
		for (const side of [-1, 1]) {
			const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 36), propChrome);
			cup.rotation.z = Math.PI / 2;
			cup.position.x = side * 1.27;
			phones.add(cup);
		}
	}
	// build: a yellow hard hat (he designs and builds, after all)
	const build = new THREE.Group();
	{
		const yellow = new THREE.MeshBasicMaterial({ color: 0xf2c230 });
		const dome = new THREE.Mesh(new THREE.SphereGeometry(0.95, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), yellow);
		dome.scale.set(1.04, 0.78, 0.98);
		const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.045, 48), yellow);
		const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 1.5), new THREE.MeshBasicMaterial({ color: 0xe0ae1c }));
		ridge.position.y = 0.72;
		build.add(dome, brim, ridge);
		build.position.y = 0.45;
		build.rotation.z = 0.06; // worn a touch jaunty
	}
	// a thong, ink, on the back of him: he turns round to show it in the
	// twerk (Adam: "can he turn around and twerk and we see his thong?").
	// It follows his chrome: a waistband high at the hips and dipping to the
	// middle of his back, a little triangle under it, and the string on down.
	const thong = new THREE.Group();
	{
		const [a, b, c] = radii;
		const back = (x, y, out = 1.012) => {
			const z = -c * Math.sqrt(Math.max(0, 1 - (x / a) ** 2 - (y / b) ** 2));
			return new THREE.Vector3(x, y, z).multiplyScalar(out);
		};
		const around = (phi, y, out = 1.012) => {
			const k = Math.sqrt(1 - (y / b) ** 2); // the head's slice at this height
			return new THREE.Vector3(a * k * Math.sin(phi), y, -c * k * Math.cos(phi)).multiplyScalar(out);
		};
		const tube = (pts, r) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, r, 8, false), propInk);
		const band = [];
		for (let i = 0; i <= 24; i++) {
			const phi = -Math.PI / 2 + (i / 24) * Math.PI;
			band.push(around(phi, -0.45 + 0.2 * Math.sin(phi) ** 2));
		}
		const string = [0, 0.25, 0.5, 0.75, 1].map((k) => back(0, -0.78 - k * 0.2));
		// the triangle, in rows down his back so it lies on his curve
		const rows = 8;
		const pos = [];
		for (let i = 0; i < rows; i++) {
			const [y0, y1] = [-0.45 - (i / rows) * 0.33, -0.45 - ((i + 1) / rows) * 0.33];
			const [w0, w1] = [0.2 * (1 - i / rows), 0.2 * (1 - (i + 1) / rows)];
			const [p0, p1, p2, p3] = [back(-w0, y0, 1.008), back(w0, y0, 1.008), back(-w1, y1, 1.008), back(w1, y1, 1.008)];
			pos.push(...p0.toArray(), ...p2.toArray(), ...p1.toArray(), ...p1.toArray(), ...p2.toArray(), ...p3.toArray());
		}
		const tri = new THREE.BufferGeometry();
		tri.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
		thong.add(tube(band, 0.026), tube(string, 0.017), new THREE.Mesh(tri, new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide })));
	}
	dapper.visible = cool.visible = build.visible = phones.visible = thong.visible = false;
	pivot.add(dapper, cool, build, phones, thong);
	let outfit = 'none';
	const wear = (name) => {
		outfit = name;
		dapper.visible = name === 'dapper';
		cool.visible = phones.visible = name === 'cool';
		build.visible = name === 'build';
	};
	// the spin: a full turn, eased in and out, the change landing at the
	// halfway point, while he faces away
	const SPIN_MS = 950;
	const spinning = { t0: -1, to: 'none', swapped: false };
	const spin = (to) => {
		if (reduced) return (wear(to), 0);
		Object.assign(spinning, { t0: clockNow(), to, swapped: false });
		return SPIN_MS;
	};

	// a soft shadow on the ground below the floating head
	const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.55), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(0,0,0,0.3)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false }));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = -1.55;
	if (withShadow) scene.add(shadow);

	// ---- moods: targets the springs chase ----
	const moods = {
		// lid: where the cut sits, as a share of the eye (1 = wide open, 0 = half)
		// he sits below the page, so at rest he looks up at it (negative pitch is up)
		// he's thrilled to be showing you round: eyes wide, chin up, quick
		idle: { lid: 1, tilt: 0.05, pitch: -0.18, look: [0, 0.3], pace: 1.25 },
		listening: { lid: 1, tilt: 0.16, pitch: -0.14, look: [0, 0.4], pace: 1.15 },
		thinking: { lid: 0.6, tilt: -0.08, pitch: -0.22, look: [-0.35, 0.6], pace: 1.6 },
		talking: { lid: 1, tilt: 0.03, pitch: -0.16, look: [0, 0.3], pace: 1.35 },
		sleepy: { lid: -0.45, tilt: -0.12, pitch: 0.18, look: [0, 0], pace: 0.55 },
	};
	let mood = moods.idle;
	const s = {
		lid: spring(mood.lid, 120, 15),
		blink: spring(1, 420, 26),
		// the eyes lead (stiff), the head follows (soft), the tilt lags both
		eyeX: spring(0, 260, 24),
		eyeY: spring(0, 260, 24),
		yaw: spring(0, 46, 11),
		pitch: spring(0, 46, 11),
		tilt: spring(0, 34, 6),
		squash: spring(0, 320, 16), // + stretches tall, - squashes flat
		lift: spring(0, 120, 10), // a hop's height
		mouth: spring(0, 420, 26), // how open: the voice's loudness, or a pulse per word
		// his looks (express): each eye's lid and openness, eye size, glints, smile
		lidE: [spring(0.55, 160, 18), spring(0.55, 160, 18)],
		openE: [spring(1, 420, 26), spring(1, 420, 26)],
		big: spring(1, 220, 14), // a little overshoot: eyes pop
		glint: spring(1, 220, 16),
		smileK: spring(1, 220, 15),
	};
	const MAX_DEFORM = 0.06;

	// the pointer: the head turns toward it
	const pointer = { x: 0, y: 0, active: false };
	if (!clock) addEventListener('pointermove', (e) => {
		const r = el.getBoundingClientRect();
		pointer.x = THREE.MathUtils.clamp(((e.clientX - (r.left + r.width / 2)) / innerWidth) * 2, -1, 1);
		pointer.y = THREE.MathUtils.clamp(((e.clientY - (r.top + r.height * 0.45)) / innerHeight) * 2, -1, 1);
		pointer.active = true;
	});
	// a tap: he flinches flat, springs back and grins with his eyes shut
	let happyUntil = 0;
	const poke = () => {
		s.squash.velocity -= 2.2;
		happyUntil = clockNow() + 650;
	};
	el.addEventListener('pointerdown', poke);
	// a hop: crouch first (anticipation), then up, stretched; he lands and settles
	const hop = () => {
		s.squash.velocity -= 1.6;
		after(() => {
			s.lift.velocity += 2.4;
			s.squash.velocity += 2.6;
		}, 110);
	};
	// ---- looks: a face he pulls for a moment (express(name, ms)) ----
	// lids: each eye's cut (1 wide open, 0 half, below that heavy); closed:
	// an eye squeezed shut; big: eye size; glint: catchlights; smile: its size;
	// mouth: a little 'o'; tilt and pitch (negative is chin up); dizzy: eyes
	// going round
	const LOOKS = {
		wink: { closed: [false, true], smile: 1.18, tilt: 0.1 },
		smug: { lids: [0.15, 0.15], smile: 1.28, pitch: -0.14, tilt: -0.07 },
		skeptic: { lids: [1, 0.02], smile: 0.72, tilt: -0.17 },
		starry: { big: 1.2, glint: 1.75, pitch: -0.1 },
		surprised: { big: 1.24, mouth: 0.34, pitch: -0.12 },
		happy: { closed: [true, true], smile: 1.3, tilt: 0.09 },
		shy: { lids: [0.45, 0.45], look: [-0.55, 0.6], smile: 1.1, tilt: 0.15 },
		dizzy: { dizzy: true, tilt: 0.12, smile: 0.85 },
	};
	let expr = null;
	let exprUntil = 0;
	const express = (name, ms = 1500) => {
		expr = LOOKS[name] ?? null;
		exprUntil = clockNow() + ms;
	};
	// ---- bits: little things he does when he's left alone (perform(name)) ----
	// hat: one drops onto his head, he wears it rakishly, then hops it off.
	// dance: a sway on the beat, eyes shut, a hop each beat (his own beat, or a
	// track's, for as long as it plays: the home page's film). read: a book
	// floats up, his eyes run along its lines, he looks up at you, it snaps
	// shut. selfie: a phone pops up, he turns to it, winks, flash, a grin.
	// espresso (after a line, not on his own): a cup and saucer pop up, he
	// lifts the cup and sips with his eyes shut, sets it down, and the
	// caffeine perks him up. peek: in his shades, he slides them down his
	// face, looks at you over the top of them and winks (Adam, 2026-10-21:
	// "just him putting his glasses down and winking", for the site promo's
	// end). Each is a timeline over its own clock, cut short by stopBit().
	const BITS = { hat: 4400, dance: 3900, read: 5000, selfie: 4000, espresso: 3300, peek: 4400 };
	const bit = { name: null, t0: 0, beat: -1, half: -1, phrase: -1, flags: {}, beatAt: null };
	let bitTilt = 0;
	let bitYaw = 0;
	let bitPitch = 0;
	let bitX = 0; // a step to the side
	let bitY = 0; // a drop
	const hideProps = () => {
		hat.visible = book.visible = phone.visible = flash.visible = espresso.visible = false;
		bitTilt = bitYaw = bitPitch = bitX = bitY = 0;
		phones.visible = outfit === 'cool';
		thong.visible = false;
		phones.scale.setScalar(1);
		phones.rotation.x = 0;
		cool.position.set(0, 0, 0);
		cool.rotation.x = 0;
		loosen();
	};
	const perform = (name, beatAt = null) => {
		if (name === 'hat' && outfit !== 'none') name = 'dance'; // (never two hats)
		if (reduced || !BITS[name]) return 0;
		hideProps();
		Object.assign(bit, { name, t0: clockNow(), beat: -1, half: -1, phrase: -1, flags: {}, beatAt });
		return beatAt ? Infinity : BITS[name];
	};
	const stopBit = () => {
		if (!bit.name) return;
		bit.name = null;
		hideProps();
	};
	const easeOutBack = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
	const smooth = (x) => x * x * (3 - 2 * x);
	const once = (key, fn) => !bit.flags[key] && ((bit.flags[key] = true), fn());

	// Dancing to a track (the home page's film): headphones on, and a new move
	// every two bars, on the track's chord changes (Adam: "some more dance moves
	// and have him like twerking, doing the dougie some tiktok dances fortnite
	// dances"). He's a head, so each move is what a head can do of it: turn,
	// tilt, nod, hop, squash, drop and a small step to the side (within his
	// frame). His turn, nod and tilt springs are tightened while he dances, so
	// the moves land on the beat rather than drifting after it.
	const MOVES = ['bounce', 'dougie', 'woah', 'floss', 'twerk', 'takeTheL', 'headbang'];
	const FACE = { bounce: 'happy', dougie: 'smug', woah: 'smug', floss: 'starry', twerk: 'smug', takeTheL: 'smug', headbang: 'happy' };
	const LOOSE = { yaw: [46, 11], pitch: [46, 11], tilt: [34, 6] }; // how he's built
	const TIGHT = { yaw: [220, 22], pitch: [220, 22], tilt: [160, 16] };
	const tune = (k) => Object.entries(k).forEach(([n, [stiffness, damping]]) => Object.assign(s[n], { stiffness, damping }));
	const loosen = () => tune(LOOSE);
	const tri = (x) => 1 - 4 * Math.abs((((x % 1) + 1) % 1) - 0.5); // a triangle wave, -1..1 a cycle: snappy where a sine is lazy
	function danceTo(b, t, now) {
		tune(TIGHT);
		phones.visible = true;
		phones.scale.setScalar(t < 0.35 ? Math.max(0.001, easeOutBack(t / 0.35)) : 1); // on they pop
		phones.rotation.x = outfit === 'dapper' || outfit === 'build' ? -0.7 : 0; // under a hat, the band goes round the back
		const n = Math.floor(b / 8);
		const move = MOVES[((n % MOVES.length) + MOVES.length) % MOVES.length];
		const p = b - n * 8; // beats into the move
		const side = Math.floor(p / 4) ? -1 : 1; // some moves swap sides for their second bar
		const beat = Math.floor(b);
		const onBeat = beat !== bit.beat;
		const half = Math.floor(b * 2);
		const onHalf = half !== bit.half;
		bit.beat = beat;
		bit.half = half;
		if (n !== bit.phrase) ((bit.phrase = n), now >= exprUntil && express(FACE[move], 1800));
		thong.visible = false; // (only the twerk shows it)
		if (move === 'bounce') {
			// a hop on every beat, a sway across two
			if (onBeat) ((s.lift.velocity += 1.15), (s.squash.velocity -= 0.7));
			const sway = Math.sin(b * Math.PI);
			bitTilt = sway * 0.24;
			bitYaw = sway * 0.16;
		} else if (move === 'dougie') {
			// leaning back, rocking side to side a beat at a time, looking over each shoulder
			const sway = Math.sin(b * Math.PI);
			bitPitch = -0.2;
			bitX = sway * 0.07;
			bitTilt = -sway * 0.2;
			bitYaw = Math.sin(b * Math.PI + 1) * 0.32;
			if (onBeat) s.squash.velocity -= 0.5;
		} else if (move === 'woah') {
			// the Woah: on the one and the three, a sharp drop to the side, frozen, then up
			const q = p % 4;
			const hit = q < 0.12 ? q / 0.12 : q < 2 ? 1 : Math.max(0, 1 - (q - 2) / 1.2);
			bitY = -0.1 * hit;
			bitTilt = 0.24 * hit * side;
			bitYaw = 0.22 * hit * side;
			bitPitch = 0.12 * hit;
			if (onBeat && q < 0.5) s.squash.velocity -= 1.6;
		} else if (move === 'floss') {
			// the Floss: side to side every beat, turning against it twice as fast
			bitX = tri(b / 2) * 0.08;
			bitTilt = tri(b / 2) * 0.14;
			bitYaw = -tri(b) * 0.3;
			if (onBeat) s.lift.velocity += 0.5;
		} else if (move === 'twerk') {
			// turned right round, thong and all, low and tipped toward you, a
			// jiggle every half-beat; back round to face you on the last beat
			const turned = p < 7.25;
			thong.visible = p < 7.75;
			bitY = -0.08;
			bitYaw = turned ? Math.PI : 0;
			bitPitch = turned ? -0.16 : 0; // (turned round, chin up is bottom out)
			bitTilt = Math.sin(b * Math.PI * 4) * 0.08;
			bitX = Math.sin(b * Math.PI * 2) * 0.03;
			if (onHalf) ((s.squash.velocity += half % 2 ? 1.7 : -1.7), (s.lift.velocity += 0.35));
			if (!turned) once(`face-${n}`, () => express('smug', 1500));
		} else if (move === 'takeTheL') {
			// Take the L: hopping from side to side, leaning into each landing
			const lean = Math.cos(b * Math.PI);
			bitX = lean * 0.07;
			bitTilt = lean * 0.2;
			bitYaw = -lean * 0.12;
			if (onBeat) ((s.lift.velocity += 1.3), (s.squash.velocity -= 0.6));
		} else {
			// a headbang: the chin snaps down on every beat and comes back up, chin high between
			bitPitch = 0.3 * Math.exp(-(b % 1) * 6) - 0.14;
			bitTilt = Math.sin(b * Math.PI * 0.5) * 0.06;
			if (onBeat) s.squash.velocity -= 0.6;
		}
	}
	function playBit(now) {
		bitTilt = bitYaw = bitPitch = bitX = bitY = 0;
		if (!bit.name) return;
		const t = (now - bit.t0) / 1000;
		const end = BITS[bit.name] / 1000;
		if (t >= end && !bit.beatAt) return stopBit();
		if (bit.name === 'hat') {
			hat.visible = true;
			if (t < 0.42) {
				const k = (t / 0.42) ** 2; // falls, gathering speed
				hat.position.y = 1.9 + (0.93 - 1.9) * k; // dropping in from above his frame
				hat.rotation.z = 0.5 - 0.62 * k;
				hat.scale.setScalar(1);
			} else if (t < end - 0.55) {
				once('land', () => ((s.squash.velocity -= 1.9), express('smug', (end - 1) * 1000)));
				hat.position.y = 0.93;
				hat.rotation.z = -0.12 + Math.sin((t - 0.42) * 9) * Math.exp(-(t - 0.42) * 5) * 0.12; // a wobble as it settles
				bitTilt = -0.12;
			} else {
				const k = (t - (end - 0.55)) / 0.55; // and off it hops
				once('off', () => (s.lift.velocity += 1.1));
				hat.position.y = 0.93 + k * k * 1.6;
				hat.rotation.z = -0.12 + k * 2.6;
				hat.scale.setScalar(1 - k * 0.5);
			}
		} else if (bit.name === 'dance' && bit.beatAt) {
			danceTo(bit.beatAt(), t, now);
		} else if (bit.name === 'dance') {
			// on his own beat: eyes shut, a sway, a hop each beat
			once('start', () => express('happy', BITS.dance - 300));
			const b = t / 0.48;
			const beat = Math.floor(b);
			if (beat !== bit.beat) ((bit.beat = beat), (s.lift.velocity += 1.15), (s.squash.velocity -= 0.7));
			const sway = Math.sin(b * Math.PI);
			bitTilt = sway * 0.24;
			bitYaw = sway * 0.16;
		} else if (bit.name === 'read') {
			book.visible = true;
			const open = t < 0.35 ? easeOutBack(t / 0.35) : 1;
			const shut = t > end - 0.85 ? Math.min(1, (t - (end - 0.85)) / 0.2) : 0; // snaps shut
			const leave = t > end - 0.4 ? (t - (end - 0.4)) / 0.4 : 0;
			book.scale.setScalar(Math.max(0.001, open * (1 - leave)));
			const theta = 0.42 + shut * (Math.PI / 2 - 0.42);
			pageR.rotation.y = theta;
			pageL.rotation.y = Math.PI - theta;
			if (t < end - 1.5) lookToward(-0.42 + ((t * 0.85) % 1) * 0.84, 0.95, 200); // along each line
			else (lookToward(0, -0.08, 200), once('huh', () => express('skeptic', 1100))); // and up at you
		} else if (bit.name === 'selfie') {
			phone.visible = true;
			const pop = t < 0.3 ? easeOutBack(t / 0.3) : 1;
			const leave = t > end - 0.4 ? (t - (end - 0.4)) / 0.4 : 0;
			phone.scale.setScalar(Math.max(0.001, pop * (1 - leave)));
			if (t > 0.3 && t < 2.6) lookToward(0.9, -0.3, 200); // into the lens
			else if (t >= 2.6) lookToward(0, 0, 200);
			if (t > 0.95) once('pose', () => express('wink', 900));
			const f = t - 1.6; // the flash
			flash.visible = f > 0 && f < 0.32;
			if (flash.visible) (flash.scale.setScalar(0.3 + f * 7), (flash.material.opacity = 1 - f / 0.32));
			if (t > 1.95) once('grin', () => (express('happy', 1300), (s.squash.velocity += 0.8)));
		} else if (bit.name === 'espresso') {
			espresso.visible = true;
			const pop = t < 0.3 ? easeOutBack(t / 0.3) : 1;
			const leave = t > end - 0.4 ? (t - (end - 0.4)) / 0.4 : 0;
			espresso.scale.setScalar(Math.max(0.001, pop * (1 - leave)));
			// the cup up to his mouth: in front of it, its rim at his lip, tipped
			// back toward him (we see a little of its base), held for the sip, and
			// back down onto its saucer. Where his mouth is: on
			// the head at (0, -0.56), z 0.87; the saucer sits at (0.62, -0.86).
			const up = t < 0.35 ? 0 : t < 0.8 ? smooth((t - 0.35) / 0.45) : t < 1.65 ? 1 : t < 2.05 ? 1 - smooth((t - 1.65) / 0.4) : 0;
			const sipping = t > 0.8 && t < 1.65;
			if (t > 1.98) once('clink', () => cue('clink')); // back on its saucer
			cup.position.set(-0.52 * up, 0.34 * up, 0.12 * up);
			cup.rotation.x = -up * (0.75 + (sipping ? Math.sin((t - 0.8) * 6) * 0.08 : 0));
			cup.rotation.z = up * 0.25;
			if (t < 0.35) lookToward(0.5, 0.75, 200); // at the cup
			else if (t < 0.8) lookToward(0.1, 0.25, 200); // following it up, so it meets his mouth square on
			else if (sipping) (once('sip', () => (express('happy', 850), cue('sip'))), lookToward(0.05, 0.1, 200)); // eyes shut, facing the cup: savouring it
			else if (t < 2.05) lookToward(0.4, 0.6, 200);
			else (lookToward(0, -0.05, 200), once('kick', () => (express('starry', 1100), (s.lift.velocity += 1.7), (s.squash.velocity += 1.1)))); // and the caffeine lands
		} else if (bit.name === 'peek') {
			if (outfit !== 'cool') wear('cool');
			// down his face, eased, then held; back up at the end
			const down = t < 0.2 ? 0 : t < 0.62 ? smooth((t - 0.2) / 0.42) : t < end - 0.5 ? 1 : 1 - smooth((t - (end - 0.5)) / 0.5);
			cool.position.y = -0.17 * down; // down to the bottom of his eyes: he looks over the rims
			cool.position.z = 0.04 * down;
			cool.rotation.x = 0.12 * down;
			bitPitch = 0.08 * down; // chin down a touch, to look over them
			if (t > 0.5) lookToward(0, -0.6, 200); // at you, eyes up, over the top of them
			if (t > 0.9) once('wink', () => (express('wink', 1400), (s.squash.velocity += 0.9)));
		}
	}
	// eyes held shut: asleep until he's woken (shutEyes(false))
	let eyesShut = false;
	const shutEyes = (on) => (eyesShut = on);
	// touching down after a flight: flattened a touch on contact, springing back
	const land = () => (s.squash.velocity -= 1.5);
	// before he speaks: a breath in, eyes up and a touch wider
	let inhaleUntil = 0;
	const inhale = () => {
		s.squash.velocity += 0.9;
		inhaleUntil = clockNow() + 260;
	};
	// a syllable: the mouth opens and the spring closes it again
	const word = () => (s.mouth.velocity += 15 + random() * 5);
	// the voice's loudness, 0..1, from whoever's playing it
	let voiced = 0;
	const setMouth = (v) => (voiced = Math.max(0, Math.min(1, v)));
	// a look somewhere for a while (a tour's destination, a habit)
	let lookUntil = 0;
	const lookAt = { x: 0, y: 0 };
	const lookToward = (x, y, ms = 1200) => {
		lookAt.x = x;
		lookAt.y = y;
		lookUntil = clockNow() + ms;
	};

	// small habits when nothing's happening: a glance, a tilt, a double blink, a squint
	let habitAt = clockNow() + 5000;
	let tiltUntil = 0;
	let tiltBy = 0;
	let squintUntil = 0;
	const habit = (now) => {
		const pick = random();
		if (pick < 0.35) lookToward((random() - 0.5) * 1.4, (random() - 0.4) * 0.6, 900 + random() * 700);
		else if (pick < 0.6) ((tiltBy = (random() < 0.5 ? -1 : 1) * 0.13), (tiltUntil = now + 1400));
		else if (pick < 0.75) ((blinkUntil = now + 120), after(() => (blinkUntil = clockNow() + 120), 260));
		else if (pick < 0.84) squintUntil = now + 700;
		else if (pick < 0.93) express('wink', 650);
		else express('skeptic', 1100);
	};

	// the page's scroll: its speed carries him
	let lastScroll = scrollY;
	let scrollV = 0; // px per second, smoothed
	// or his own flight, when he travels the page (px per second on screen):
	// then that's what he leans into and looks along, not the page's scroll
	let travel = null;
	const setTravel = (vx, vy) => (travel = { x: vx, y: vy });

	let blinkAt = clockNow() + 2500;
	let blinkUntil = 0;
	const timer = new THREE.Timer();
	let t = 0;

	// by: on a film's clock, the seconds to move on by (else the browser's
	// frame time); draw: false to move him on without drawing (a film catching up)
	function frame(time, by, draw = true) {
		let dt = 0;
		if (by != null) dt = by;
		else if (!clock) (timer.update(time), (dt = Math.min(timer.getDelta(), 1 / 30)));
		t += dt * mood.pace;
		const now = clockNow();

		// the metal: one frame of the shader, painted into the world (read in
		// the same task it's drawn, while its buffer is still there)
		if (draw && metal && shaderCanvas?.width) {
			metal.mount.setFrame(t * 1000 * flow);
			paint.drawImage(shaderCanvas, 0, 0, 512, 512);
			paint.save();
			paint.translate(1024, 0);
			paint.scale(-1, 1);
			paint.drawImage(shaderCanvas, 0, 0, 512, 512);
			paint.restore();
			live.needsUpdate = true;
			painted = true;
		}

		// the scroll: how fast the page is moving, smoothed, signed (down +)
		const dy = scrollY - lastScroll;
		lastScroll = scrollY;
		scrollV += ((dy / Math.max(dt, 1 / 120)) - scrollV) * 0.18;
		const tx = travel ? THREE.MathUtils.clamp(travel.x / 1400, -1, 1) : 0;
		const sv = travel ? THREE.MathUtils.clamp(travel.y / 1400, -1, 1) : THREE.MathUtils.clamp(scrollV / 2400, -1, 1); // -1..1
		const flying = Math.hypot(tx, sv) > 0.06;

		// where he looks: a set look, else ahead along his flight, else the pointer
		const looking = now < lookUntil;
		const lx = looking ? lookAt.x : flying ? tx * 1.6 : pointer.active ? pointer.x : 0;
		const ly = looking ? lookAt.y : flying ? sv * 0.9 : pointer.active ? pointer.y * 0.6 : 0;
		// his habits, only when he's left alone
		if (mood === moods.idle && !looking && !flying && Math.abs(sv) < 0.05 && now > habitAt) ((habitAt = now + 4000 + random() * 5000), habit(now));

		// the look he's pulling, if any
		playBit(now); // a bit he's doing, if any: props, and offsets to his pose
		const L = now < exprUntil ? expr : null;
		// the eyes get there first...
		const lookX = (L?.look?.[0] ?? 0) * 0.12 + (L?.dizzy ? Math.cos(t * 7.5) * 0.1 : 0);
		const lookY = (L?.look?.[1] ?? 0) * 0.06 + (L?.dizzy ? Math.sin(t * 7.5) * 0.07 : 0);
		s.eyeX.target = THREE.MathUtils.clamp(lx * 0.09 + mood.look[0] * 0.12 + lookX, -0.12, 0.12);
		s.eyeY.target = THREE.MathUtils.clamp(-ly * 0.06 + mood.look[1] * 0.06 + Math.abs(sv) * 0.02 + (now < inhaleUntil ? 0.03 : 0) + lookY, -0.09, 0.09);
		face.position.x = step(s.eyeX, dt);
		face.position.y = step(s.eyeY, dt);
		// ...the head follows, lifting a little with the scroll's speed (eager,
		// never hanging his head)...
		s.yaw.target = lx * 0.42 * (bit.beatAt ? 0.4 : 1) + mood.look[0] + bitYaw; // (dancing to a track, he mostly keeps to his moves)
		s.pitch.target = ly * 0.22 * (bit.beatAt ? 0.4 : 1) + mood.pitch - Math.abs(sv) * 0.1 + (L?.pitch ?? 0) + bitPitch;
		// ...and the tilt lags both, overshooting as it settles
		s.tilt.target = mood.tilt + (L?.tilt ?? 0) + bitTilt + (now < tiltUntil ? tiltBy : 0) + Math.sin((t * TAU) / 6.8 - 0.5) * 0.03 - s.yaw.velocity * 0.05 - tx * 0.22; // banks into a turn
		let spinYaw = 0;
		if (spinning.t0 >= 0) {
			const k = Math.min(1, (now - spinning.t0) / SPIN_MS);
			spinYaw = (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2) * TAU;
			if (k >= 0.5 && !spinning.swapped) ((spinning.swapped = true), wear(spinning.to));
			if (k >= 1) spinning.t0 = -1;
		}
		pivot.rotation.set(step(s.pitch, dt), step(s.yaw, dt) + spinYaw, step(s.tilt, dt));

		// floating: a slow bob, lifted by a hop, sinking a touch into a fast scroll
		float.position.y = Math.sin((t * TAU) / 4.6) * 0.022 + step(s.lift, dt) * 0.35 - Math.abs(sv) * 0.06 + bitY; // a gentle float: still enough to sit in place
		float.position.x = bitX;


		// blinks: quick down, a beat, softer up
		if (now > blinkAt && mood !== moods.sleepy) ((blinkUntil = now + 140), (blinkAt = now + 3200 + random() * 2600));
		const shut = eyesShut || now < blinkUntil || now < happyUntil;
		s.blink.target = shut ? 0.08 : 1;
		const open = step(s.blink, dt);
		s.lid.target = now < inhaleUntil ? Math.max(mood.lid, 0.9) : now < squintUntil ? Math.min(mood.lid, 0.15) : mood.lid;
		const lid = step(s.lid, dt);
		// the lids are cut in world space: place their planes from the head as it
		// is now, not as the last draw left it (so a film's frame is the same
		// reached in order or on its own)
		float.updateMatrixWorld(true);
		s.big.target = L?.big ?? 1;
		s.glint.target = L?.glint ?? 1;
		const big = step(s.big, dt);
		const glint = step(s.glint, dt);
		eyes.forEach((e, k) => {
			// each eye on its own: a look can lower one lid, or squeeze one shut
			s.lidE[k].target = L?.lids ? Math.min(lid, L.lids[k]) : lid;
			s.openE[k].target = L?.closed?.[k] ? 0.08 : 1;
			const eyeOpen = Math.min(open, step(s.openE[k], dt));
			e.ball.scale.set(big, big * Math.max(0.05, eyeOpen), big);
			e.glint.scale.setScalar(glint);
			e.sparkle.scale.setScalar(glint);
			lidLocal.constant = step(s.lidE[k], dt) * EYE_R; // the cut, in the eye's own space, into the world
			e.plane.copy(lidLocal).applyMatrix4(e.socket.matrixWorld);
		});

		// talking: the jaw follows the voice (setMouth) or a pulse per word (word()); a tap grins wider
		s.mouth.target = Math.max(voiced, L?.mouth ?? 0);
		const m = THREE.MathUtils.clamp(step(s.mouth, dt), 0, 1);
		smile.visible = m < 0.08;
		mouthOpen.visible = !smile.visible;
		const sx = 1 + m * 1.0; // wider...
		const sy = 0.25 + m * 2.2; // ...and much taller as the jaw drops: a real gape
		mouthOpen.scale.set(sx, sy, 0.45);
		mouthOpen.position.y = 0.02 - MOUTH_R * sy * 0.55; // the top lip stays put; the jaw drops
		tongue.visible = m > 0.35;
		tongue.scale.set(sx * 0.6, sy * 0.4, 0.5); // in front of the dark, or it hides
		tongue.position.y = mouthOpen.position.y - MOUTH_R * sy * 0.5;
		s.smileK.target = L?.smile ?? 1;
		smile.scale.setScalar((now < happyUntil ? 1.18 : 1) * step(s.smileK, dt));

		// squash and stretch, volume kept and never past ±6%: taps, hops, breaths,
		// and a stretch with the scroll's speed
		s.squash.target = Math.hypot(tx, sv) * 0.04 + m * 0.035; // speed and the jaw's drop stretch him
		const q = THREE.MathUtils.clamp(step(s.squash, dt), -MAX_DEFORM, MAX_DEFORM);
		float.scale.set(1 - q * 0.5, 1 + q, 1 - q * 0.5);
		shadow.scale.setScalar(1 - float.position.y * 0.9);
		shadow.material.opacity = 1 - float.position.y * 2;

		if (!draw) return;
		renderer.render(scene, camera);
		if (painted && markReady) (markReady(), (markReady = null));
	}

	function resize() {
		const width = el.clientWidth; // the layout size: a scale on a parent doesn't count
		const height = el.clientHeight;
		if (!width || !height) return;
		renderer.setSize(width, height, false);
		renderer.domElement.style.width = '100%';
		renderer.domElement.style.height = '100%';
		renderer.domElement.style.position = 'relative';
		camera.aspect = width / height;
		camera.updateProjectionMatrix();
		frame();
	}
	new ResizeObserver(resize).observe(el);
	resize();
	let active = !reduced && !clock;
	if (active) renderer.setAnimationLoop(frame);

	return {
		setMood(name) {
			mood = moods[name] ?? moods.idle;
			if (reduced) frame();
		},
		poke,
		/** A hop: crouch, up, land. */
		hop,
		/** Touching down: a squash on contact. */
		land,
		/** Hold his eyes shut (true), or let them open (false). */
		shutEyes,
		/** Pull a face for a while: wink, smug, skeptic, starry, surprised, happy, shy, dizzy. */
		express,
		/** A bit: hat, dance, read or selfie when he's left alone; espresso after a line. Returns how long it runs (ms).
		 *  A dance can follow a track: give it the beat the track's on (a function,
		 *  in beats), and he dances on it until stopBit(). */
		perform,
		/** Cut a bit short (you're back). */
		stopBit,
		/** Dancing to a track (perform('dance', beatAt)). */
		get dancing() {
			return bit.name === 'dance' && !!bit.beatAt;
		},
		/** Spin round into an outfit ('none', 'dapper', 'cool' or 'build'). Returns how long the spin takes (ms). */
		spin,
		/** What he's wearing. */
		get outfit() {
			return outfit;
		},
		/** Resolves once he's drawn with the metal in his chrome. */
		ready,
		/** A breath in, before he speaks. */
		inhale,
		/** One word said: the mouth opens and closes. */
		word,
		/** How open the mouth is, 0..1: the voice's loudness, each frame. */
		setMouth,
		/** His own flight across the page, px per second: he leans and looks along it. */
		setTravel,
		/** Look toward a point (-1..1 across, -1..1 down) for a while. While a
		 *  bit plays it aims his head itself (the espresso to his mouth), so
		 *  the page's looks (his eyes on the ball) wait till it's done. */
		lookToward: (x, y, ms) => !bit.name && lookToward(x, y, ms),
		/** The playground: his proportions, across and up (1, 1 is how he's built). */
		setShape(across = 1, up = 1) {
			pivot.scale.set(across, up, (across + up) / 2);
			if (reduced) frame();
		},
		/** The playground: his chrome. A tint over the reflection, how far its
		 *  darks are lifted, how fast the metal moves, and the liquid metal's own
		 *  settings (repetition, softness, distortion, shiftRed, shiftBlue,
		 *  contour, angle). */
		setChrome({ tint, lift, flow: f, ...look } = {}) {
			if (tint) chrome.uniforms.tint.value.set(tint);
			if (lift != null) chrome.uniforms.lift.value = lift;
			if (f != null) flow = f;
			const u = Object.fromEntries(Object.entries(look).filter(([, v]) => v != null).map(([k, v]) => [`u_${k}`, v]));
			if (metal && Object.keys(u).length) metal.mount.setUniforms(u);
			if (reduced) frame();
		},
		/** Pause (false) or resume (true) rendering, e.g. while it's out of sight. */
		setActive(on) {
			active = on && !reduced && !clock;
			renderer.setAnimationLoop(active ? frame : null);
		},
		/** On a film's clock: move him on by dt seconds, drawing (or not) at the end. */
		advance: (dt, draw = true) => frame(undefined, dt, draw),
		/** Put an outfit on at once, no spin (a film's opening state). */
		dress: (name) => wear(name),
		/** Let go of his WebGL context (a film starting a head over). */
		dispose() {
			renderer.setAnimationLoop(null);
			renderer.dispose();
			renderer.forceContextLoss();
			renderer.domElement.remove();
			if (!lent) metal?.mount?.dispose?.();
			source.remove();
		},
	};
}
