// The Buddy lab, on the playground: a second Buddy on DialKit's dials. His
// size, his shape, his chrome (the liquid metal he reflects), his face and
// his voice. The voice runs through Web Audio, so it can go robot (a ring
// modulator) and his mouth can follow how loud it is.
import { createDialKit, createDialRoot } from 'dialkit/vanilla';
import 'dialkit/vanilla/styles.css';
import { mountBuddy } from './head.js';

// lines he already has takes for (buddy/voice/manifest.json)
const LINES: Record<string, string> = {
	Hello: 'Oh! Hi! I’m Buddy.',
	'Built with': 'He built me with Claude Code, Codex and a little bit of love. Mostly the first two.',
	Taller: 'That’s Adam. He made me. I’d have gone taller.',
	'Request denied': 'His AI asks before it acts. I asked to be taller. Request denied.',
	Naked: 'Naked again. Don’t look. It’s all head, all the way down.',
};
const SIZE = 240; // his box at size 1, in px

const stage = document.querySelector<HTMLElement>('[data-lab-stage]');
const panel = document.querySelector<HTMLElement>('[data-lab-panel]');
if (stage && panel) start(stage, panel);

function start(stage: HTMLElement, panel: HTMLElement) {
	const box = stage.querySelector<HTMLElement>('[data-lab-head]')!;
	const caption = stage.querySelector<HTMLElement>('[data-lab-line]')!;
	const head = mountBuddy(box, { shadow: true });
	const takes: Promise<Record<string, { src: string }>> = fetch('buddy/voice/manifest.json')
		.then((r) => r.json())
		.catch(() => ({}));

	// ---- the voice ----
	const audio = new Audio();
	audio.preload = 'auto';
	let ctx: AudioContext | null = null;
	let analyser: AnalyserNode;
	let dry: GainNode;
	let wet: GainNode;
	let ringOsc: OscillatorNode;
	const level = new Float32Array(1024);
	// made on the first tap (a browser only lets sound start from one)
	const graph = () => {
		if (ctx) return ctx;
		ctx = new AudioContext();
		const src = ctx.createMediaElementSource(audio);
		analyser = ctx.createAnalyser();
		analyser.fftSize = level.length;
		dry = ctx.createGain();
		wet = ctx.createGain();
		// a ring modulator: the voice times a low sine, the classic robot
		const ring = ctx.createGain();
		ring.gain.value = 0;
		ringOsc = ctx.createOscillator();
		ringOsc.frequency.value = 60;
		ringOsc.connect(ring.gain);
		ringOsc.start();
		src.connect(dry).connect(analyser);
		src.connect(ring).connect(wet).connect(analyser);
		analyser.connect(ctx.destination);
		return ctx;
	};
	// his mouth follows the voice's loudness, frame by frame
	const mouth = () => {
		if (audio.paused || !ctx) return void head.setMouth(0);
		analyser.getFloatTimeDomainData(level);
		let sum = 0;
		for (const v of level) sum += v * v;
		head.setMouth(Math.min(1, Math.sqrt(sum / level.length) * 7));
		requestAnimationFrame(mouth);
	};
	audio.addEventListener('play', () => requestAnimationFrame(mouth));
	audio.addEventListener('ended', () => caption.classList.remove('is-on'));

	// ---- the dials ----
	createDialRoot({ mode: 'inline', target: panel, theme: 'light' });
	const kit = createDialKit(
		'Buddy',
		{
			size: [1, 0.5, 1.5, 0.01],
			shape: { across: [1, 0.75, 1.35, 0.01], up: [1, 0.75, 1.35, 0.01] },
			chrome: {
				tint: '#ffffff',
				brightness: [0.2, 0, 0.6, 0.01],
				stripes: [2.2, 0.5, 6, 0.1],
				warp: [0.09, 0, 0.4, 0.01],
				softness: [0.14, 0, 1, 0.01],
				rainbow: [0.35, 0, 1, 0.01],
				angle: [70, 0, 360, 1],
				flow: [1, 0, 4, 0.1],
			},
			face: {
				mood: { type: 'select', options: ['happy', 'wink', 'smug', 'skeptic', 'starry', 'surprised', 'shy', 'dizzy'] },
				outfit: { type: 'select', options: ['none', 'dapper', 'cool', 'build'] },
			},
			voice: {
				line: { type: 'select', options: Object.keys(LINES) },
				speed: [1, 0.5, 2, 0.05],
				pitch: [0, -12, 12, 1],
				robot: false,
			},
			say: { type: 'action' },
			hop: { type: 'action' },
		},
		{ onAction: (path: string) => (path === 'say' ? say() : path === 'hop' ? head.hop() : undefined) },
	);

	type V = typeof kit.values;
	let last: V | null = null;
	kit.subscribe((v: V) => {
		box.style.width = box.style.height = `${Math.round(SIZE * v.size)}px`;
		head.setShape(v.shape.across, v.shape.up);
		head.setChrome({
			tint: hex(v.chrome.tint),
			lift: v.chrome.brightness,
			flow: v.chrome.flow,
			repetition: v.chrome.stripes,
			distortion: v.chrome.warp,
			softness: v.chrome.softness,
			shiftRed: v.chrome.rainbow,
			shiftBlue: v.chrome.rainbow,
			angle: v.chrome.angle,
		});
		if (last && v.face.mood !== last.face.mood) head.express(v.face.mood, 2400);
		if (last && v.face.outfit !== last.face.outfit && v.face.outfit !== head.outfit) head.spin(v.face.outfit);
		voice(v);
		if (last && v.voice.line !== last.voice.line) say();
		last = v;
	});

	// speed changes the pace and keeps the pitch; pitch, like a tape, moves both
	function voice(v: V) {
		audio.playbackRate = v.voice.speed * 2 ** (v.voice.pitch / 12);
		audio.preservesPitch = v.voice.pitch === 0;
		if (ctx) {
			dry.gain.value = v.voice.robot ? 0 : 1;
			wet.gain.value = v.voice.robot ? 1.6 : 0;
		}
	}

	async function say() {
		const v = kit.values as V;
		const text = LINES[v.voice.line];
		const take = (await takes)[text];
		caption.textContent = text;
		caption.classList.add('is-on');
		if (!take) return;
		graph();
		await ctx!.resume();
		audio.src = take.src;
		voice(v);
		head.inhale();
		audio.play().then(() => voice(v), () => {});
	}
}

// DialKit's colour can come back in any CSS colour space; the head takes hex
function hex(color: string) {
	const c = document.createElement('canvas').getContext('2d')!;
	c.fillStyle = '#ffffff';
	c.fillStyle = color;
	return c.fillStyle;
}
