# Libraries

Sources for components, effects, transitions, animation engines, and motion assets, checked 16 December 2026. Install with the project's tools so the code lands in the repo and can be restyled; do not hand-roll what these do well.

## Before reaching for one

- Start from a shadcn primitive on Radix, restyled to the system. Reach for an effect when it builds a moment named in the [direction](../SKILL.md#direction), such as Bklit or EvilCharts for a chart that is the moment, or Canvas UI or Magic UI's dither for a treatment of a real image. Otherwise reach for one only after the [removal test](../SKILL.md#removal-test) says the surface needs it.
- The most-copied effects are now tells of a generated site: beams, spotlights, meteors, shimmer buttons, logo marquees, animated gradient backgrounds. Use one only when it does a job on this page.
- Libraries bring their own easing, durations, radii, and colors. Retune what you install to the system's timing and tokens, especially when two libraries meet on one page.
- Check the license column before copying source anywhere you redistribute it, such as a template, a kit, or another component library. Using any of these inside a product or site is fine unless marked paid or unverified.

| License | Meaning |
|---|---|
| MIT | Use, modify, and redistribute with the notice kept. |
| Use only | Free inside your own products. No reselling or redistributing the components as a library, kit, or bundle. |
| Free tier MIT | The free items are MIT; paid items have their own terms. |
| Paid | Needs a license per developer. |
| Unverified | No license found. Ask before shipping it. |

## Stack and primitives

| Library | For | Install | License |
|---|---|---|---|
| [shadcn/ui](https://ui.shadcn.com) | Components as editable source, on Radix | `npx shadcn@latest add <name>` | MIT |
| [Radix Primitives](https://www.radix-ui.com) | Accessible dialogs, menus, popovers, selects | via shadcn | MIT |
| [Tailwind CSS](https://tailwindcss.com) | Styling and tokens | `npm install tailwindcss` | MIT |

Emil Kowalski's `pick-ui-library` covers the rest of the foundation: cmdk, Sonner, motion, NumberFlow, recharts, dnd kit, Virtuoso, zustand, clsx, cva, next-themes. Use Radix through shadcn where it says Base UI.

## Component registries

All install with the shadcn CLI. Where only a URL form is known, it is marked.

| Library | Good for | Install example | License |
|---|---|---|---|
| [Magic UI](https://magicui.design) | Landing-page effects: globe, dither, marquee, beams | `npx shadcn@latest add @magicui/globe` | MIT |
| [Fancy Components](https://fancycomponents.dev) | Microinteractions: image trail, text highlighter, physics (Gravity), marquee along an SVG path | `npx shadcn@latest add "https://fancycomponents.dev/r/text-cursor-proximity.json"` | MIT |
| [Animate UI](https://animate-ui.com) | Animated drop-in replacements for shadcn primitives: tabs, accordion, sliding number | `npx shadcn@latest add @animate-ui/<name>` | Use only (MIT + Commons Clause) |
| [React Bits](https://reactbits.dev) | Text animation (SplitText) and backgrounds | `npx shadcn@latest add @react-bits/SplitText-TS-TW` | Use only (MIT + Commons Clause) |
| [Aceternity UI](https://ui.aceternity.com) | 3D cards, globes, carousels, beams | `npx shadcn@latest add @aceternity/bento-grid` | Use only |
| [Arc](https://uiarc.dev) | Calm-motion components: command palette, morph select, elastic slider | `npx shadcn@latest add @uiarc/button` | Free tier MIT |
| [Componentry](https://componentry.dev) | Magnetic dock, liquid chrome, particle typography, image ripple | `npx shadcn@latest add @componentry/magnetic-dock` | MIT |
| [ObsidianUI](https://obsidianui.dev) | Menus, galleries, cursor effects, text reveals | `npx shadcn@latest add https://www.obsidianui.dev/r/<name>.json` (form unconfirmed) | MIT |
| [Space UI](https://spaceui.one) | Primitives, hooks, orbs, timeline; built on Base UI | `pnpm dlx shadcn@latest add @spaceui/essentials` | Free tier MIT |
| [Canvas UI](https://canvasui.dev) | WebGL and WebGPU effects over live HTML; needs Chrome 157+ | `npx shadcn@latest add @canvas-ui/particle-reveal-react` | Use only (MIT + Commons Clause) |
| [Skecher UI](https://skecher-ui.com) | Motion components such as Apple Mail tabs and a sliding panel | `npx shadcn@latest add CoDesign-Spa27/skecher-ui/apple-mail-tabs` | Unverified |

## Charts

| Library | Good for | Install example | License |
|---|---|---|---|
| [Bklit UI](https://bklit.com) | Animated d3 charts: area, sparkline, heatmap, sankey; React Native beta | `npx shadcn@latest add @bklit/area-chart` | MIT |
| [EvilCharts](https://evilcharts.com) | Animated, shadcn-styled Recharts and ECharts | `npx shadcn@latest add https://evilcharts.com/r/<name>.json` (form unconfirmed) | MIT |

## Effects and transitions

| Library | Good for | Install | License |
|---|---|---|---|
| [Libraries.dev](https://libraries.dev) | Border beam, thinking orbs, bot avatars, gooey, voice glow, liquid metal, image-generation loader. Each wraps an existing element. | `npm install border-beam` (or `thinking-orbs`, `bot-avatars`, `liquid-gooey`, `voice-glow`, `metal-fx`, `img-fx`) | MIT. Its on-device ML models have a separate license. |
| [Transitions.dev](https://transitions.dev) | 48 CSS transitions with reduced-motion guards: card resize, number pop-in, menu dropdown, modal, panel reveal, tabs sliding, toast, success check | `npx transitions-dev add card-resize`, or `--free` for every free one | Use only: free in products, but the collection may not be republished |
| [Blossom Carousel](https://blossom-carousel.com) | Carousel on native scrolling, with mouse-drag physics | npm, or its skill: `npx skills add https://blossom-carousel.com` | Apache-2.0 |
| [Annnimate](https://annnimate.com) | GSAP motion components | MCP or copy-paste | Freemium, use only |

## Animation engines

For motion inside the page that CSS and the stack's picks do not cover. Motion (`motion`, formerly Framer Motion) stays the default for React and is covered by `pick-ui-library`; reach for these when a moment needs something it does not do well.

| Library | Good for | Install | License |
|---|---|---|---|
| [anime.js](https://github.com/juliangarnier/anime) | Timelines, staggers, SVG line drawing and morphing, and scroll-linked motion, with or without React. Now on version 5 | `npm install animejs` | MIT |
| [Lottie](https://github.com/airbnb/lottie-web) | Playing After Effects animations exported as JSON, such as an illustrated moment a motion designer made | `npm install lottie-web` | MIT. Changes rarely; last updated September 2025 |
| [Two.js](https://github.com/jonobr1/two.js) | Drawing and animating 2D shapes in code on SVG, canvas or WebGL: generative illustration, diagrams that draw themselves | `npm install two.js` | MIT |
| [Konva](https://github.com/konvajs/konva) | Interactive canvas graphics: dragging, transforming, whiteboard and editor surfaces. `react-konva` for React | `npm install konva` | MIT |
| [Lume](https://github.com/lume/lume) | 3D as HTML custom elements on WebGL: a rendered object as a moment without building a three.js scene. Still alpha | `npm install lume` | MIT |
| [Shifty](https://github.com/jeremyckahn/shifty), [Ola](https://github.com/franciscop/ola) | Tiny tweening and number-interpolation engines, for when a full animation library is too much | `npm install shifty`, `npm install ola` | MIT |

Not listed: CreateJS TweenJS, unchanged since 2023.

## Making motion and image assets

Tools that run outside the page to make a video, a render or a GIF that the page then shows. Use one when a moment is a recorded piece rather than live UI, such as a product loop in a hero or an object rendered for a card. Export at twice the display size and give the slot fixed dimensions, as [moments.md](moments.md) describes.

| Tool | Good for | Install | License |
|---|---|---|---|
| [Remotion](https://github.com/remotion-dev/remotion) | Videos written in React: product demos, launch loops, animated explainers | `npx create-video@latest` | Remotion License: free for individuals and small companies; larger for-profit companies need a company license |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | Animated explainers and diagrams written in TypeScript, rendered to video | `npm init @motion-canvas@latest` | MIT |
| [Manim](https://github.com/ManimCommunity/manim) | Precise mathematical and diagram animation in Python, rendered to video | `pip install manim` | MIT |
| [Blender](https://github.com/blender/blender) | Modeling and rendering a real-looking object or small scene for a moment, free and local, scriptable from Python with `blender -b -P make.py` | Download from blender.org | GPL for the program; what you render is yours |
| [gifenc](https://github.com/mattdesl/gifenc) | Encoding a canvas animation as a GIF in JavaScript, for places that cannot play video | `npm install gifenc` | MIT |

## AI-interface UI

| Library | Good for | Install | License |
|---|---|---|---|
| [AffectUI](https://www.affectui.com) | Agent runs, tool calls, approval cards, token flow | `npx shadcn@latest add @affectui/reaction-bar` | Free tier MIT |
| [AICSS](https://aicss.dev) | Agent states: thinking, tool calls, streaming, tables | Copy-paste | MIT (Pro unverified) |
| [Beautiful UI](https://beautifului.dev) | Primitives for AI-native interfaces | Copy-paste | Unverified |
| [Agentation](https://agentation.com) | Dev tool: click UI elements, annotate, hand structured notes to a coding agent | `npm install agentation -D` | PolyForm Shield: fine to use, not for a competing product |

## Larger systems and kits

| Library | Good for | Install | License |
|---|---|---|---|
| [Untitled UI React](https://www.untitledui.com/react) | A full design system on React Aria and Tailwind v4 | `npx untitledui@latest init --nextjs` | Free tier MIT |
| [Astryx](https://astryx.atmeta.com) | 200+ accessible components and themes, on StyleX rather than Tailwind | CLI and MCP | MIT |
| [21st.dev](https://21st.dev) | Community marketplace of React and Tailwind components and shaders | `npx @21st-dev/cli@latest init --client claude` | Varies by author; check each |
| [HorizonX](https://horizonx.so), [Planes](https://useplanes.com), [Scrolltide](https://scrolltide.co) | Commercial kits: heroes, shaders, scroll sections, 3D mockups | After purchase | Paid |

## Assets

- [svgl](https://svgl.app): SVG brand logos. The code is MIT; the logos are their owners' trademarks.
- [Neat Icons](https://neaticons.com): animated icons, `@neaticons/react`. Freemium; license unverified.

## Reference only

These are for looking, not copying: extract hierarchy, pacing, and interaction principles, never identity or layout.

- Real product screens: [Mobbin](https://mobbin.com), [Refero](https://refero.design) and [Refero Styles](https://styles.refero.design)
- Components across design systems: [Component Gallery](https://component.gallery)
- Motion: [60fps](https://60fps.design), [Movin](https://movin.design)
- Sites and brands: [Memorabl.es](https://memorabl.es), [Logosystem](https://logosystem.co), [Vibrant](https://vibrant.design), [Inspora](https://inspora.design), [Posts](https://posts.design)
- Collections: [Design Bookmark](https://designbookmark.com), [Shotreel](https://shotreel.app), [Slidshift](https://slidshift.com)
- DESIGN.md and agent-facing design rules: [Open Design](https://open-design.ai), [Neuform](https://neuform.ai)

## More skills worth installing

Not bundled here; install them alongside this plugin.

| Skill | Teaches | Source | License |
|---|---|---|---|
| make-interfaces-feel-better | Surfaces, shadows, borders, type, icons, enter and exit motion | `npx skills add https://github.com/jakubkrehel/make-interfaces-feel-better --skill make-interfaces-feel-better` | MIT |
| fixing-accessibility | ARIA, keyboard, focus, contrast, form errors | `npx skills add https://github.com/ibelick/skills --skill fixing-accessibility` | MIT |
| userinterface-wiki | 152 review rules across animation, easing, springs, type, and UX | [raphaelsalaja/userinterface-wiki](https://github.com/raphaelsalaja/userinterface-wiki) | MIT |
| shadcn | Working with shadcn projects, registries, and components.json | [shadcn-ui/ui `skills/shadcn`](https://github.com/shadcn-ui/ui) | MIT |
| transitions-dev, transitions-polish | Applying Transitions.dev transitions and refining motion | [Jakubantalik/transitions.dev `skills/`](https://github.com/Jakubantalik/transitions.dev) | Use only |
| libraries-dev | Wiring in the Libraries.dev effects | [Jakubantalik/Libraries.dev `skills/`](https://github.com/Jakubantalik/Libraries.dev) | MIT |
| bklit-ui | Building with Bklit charts | `npx skills add bklit/bklit-ui` | MIT |
| playwright-cli | Driving a browser for render checks | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | Apache-2.0 |
| Remotion skills | Building videos with Remotion | `npx skills add remotion-dev/skills` | Unverified: the skills repo has no license file |
