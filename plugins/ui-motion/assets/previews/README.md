# README motion previews

Recorded on December 5, 2026 from the running [UI Motion demos](https://adamperlis.github.io/adam-plugins/plugins/ui-motion/examples/zine-hero-demo.html), after reviewing [Adam's playground](https://adamperlis.com/playground/).

These are browser recordings of the examples in this repository. No mockups or generated artwork are used. DialKit panels are hidden for the recordings. Buddy's stage fills the frame, and the photo demo's slider is hidden; the effects retain their default settings.

| Preview | Source | Recorded interaction |
|---|---|---|
| `buddy-lab.gif` | [`buddy-lab-demo.html`](../../examples/buddy-lab-demo.html) | Move the pointer around the head. |
| `thermal-finger-trail.gif` | [`thermal-finger-trail-demo.html`](../../examples/thermal-finger-trail-demo.html) | Drag a curved path across the disc and press to ripple. |
| `inflated-type.gif` | [`zine-hero-demo.html`](../../examples/zine-hero-demo.html) | Let the production font-outline physics run. |
| `rainbow-text.gif` | [`clicker-rainbow-demo.html`](../../examples/clicker-rainbow-demo.html) | Scrub the existing word-reveal tween forward, hold, then reverse. |
| `call-orb.gif` | [`walkie-call-orb-demo.html`](../../examples/walkie-call-orb-demo.html) | Let the default scripted call run. No microphone is used. |
| `photo-to-line-drawing.gif` | [`photo-to-line-drawing-demo.html`](../../examples/photo-to-line-drawing-demo.html) | Move the existing reveal slider forward, hold, then reverse. |
| `scroll-blur-manifesto.gif` | [`zine-hero-demo.html#manifesto`](../../examples/zine-hero-demo.html#manifesto) | Scroll through the manifesto, hold, then reverse. |

Each GIF has 60 frames at 10 fps and loops after six seconds. Chrome renders at 800 × 600; FFmpeg scales to 480 × 360 with a 128-colour palette and Bayer dithering. The rainbow and manifesto loops begin partway through the reveal so their first frames also show the effect when animation is disabled. Files are stored here so the README does not depend on remotely hosted preview images.

The Zine capture uses the licensed OT2049 face served by adamperlis.com to the GitHub Pages demo. The font file is not included in these assets. See the [font notes](../../README.md#playground-demos) before reusing the demo elsewhere.
