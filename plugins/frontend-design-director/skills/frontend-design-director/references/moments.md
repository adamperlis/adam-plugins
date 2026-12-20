# Moments

A moment is the one place on a surface where color, material, and detail concentrate, so the surface reads at once and could only belong to this product. The chrome around it stays quiet. The [direction](../SKILL.md#direction) names each moment; this file covers choosing, making, and placing one.

## Kinds of moment, most honest first

1. **The product's own content, set with care.** A chart that is clearly the main thing on the screen, a key figure set large, a real photograph cropped with intent, a real quote set as an object, real places drawn as a route on a map. It costs nothing to invent and can't be fake. Try this first. On a person's site, their own work and photographs, shown large, are the first choice and usually the best one.
2. **An object from the world.** A payment card, a parcel, a notebook, a ticket. Build it in code when you can (a soft tonal gradient, a chip, a number, a hairline) or render it with an image tool. Place it so it overlaps the edge of a card or window, with a soft shadow in the ramp's darkest tone, so it sits in the same space as the UI. One object, not a pile; tilt it only if the real object would sit tilted. A spread of rotated cards with shadows reads as a scrapbook template.
3. **A scene from the world.** One generated image behind a hero, with its subject on one side and calm, empty space where the headline sits.
4. **A treatment of a real image.** A duotone into the ramp, halftone dots, an ordered dither, or glyphs drawn from the product's own material: digits and currency signs for finance, brackets for code, the letters of a word for writing. It makes an existing supporting photo feel made for the page. Never apply it to a photograph of a person or to the work itself: a portrait or a project shown through a filter looks broken, and it hides the thing the visitor came to see.

Dashboards, settings, and most app screens take their moments from kind 1 or 2 and rarely need a generated scene. A landing hero starts from kind 1 as well, with the product's real interface or its output, as the SaaS card in [types.md](types.md) says; kinds 3 and 4 are for a product with nothing to show. Empty states and onboarding often benefit from kind 3 or 4. A personal site that has real work or photographs starts from kind 1.

## The five-second test

Before keeping a moment, look at a screenshot of it alone and ask whether someone who has not read the direction could say what it is within five seconds. A real photograph, the work, a chart of real figures with labels, and type set at scale pass. A diagram invented to carry the direction's metaphor, such as a career drawn as layers of rock, usually fails: the idea lives in the report, and on screen it looks like a broken chart. When a moment fails, make the real content bigger before inventing anything else.

## Write the subject in one sentence

Before generating or building anything, write what the visual shows as one plain, physical sentence drawn from the world. If it will not fit in one sentence, it is not clear yet.

- A recipe app → one cast-iron pan on a worn wooden table in late afternoon light
- A sailing-forecast API → a single sail seen from straight above on grey, wind-ruffled water
- A bookkeeping tool → a short stack of receipts held by a bulldog clip, lit from one side

These show the shape of a sentence. Derive yours from the product.

## Styles that work

Pick one that fits the character, and keep it for the whole site.

- **Painted landscape.** A calm sky or land with one subject, crisp clouds and soft light, open sky left for text. Suits warm, hopeful, human products.
- **One object in dramatic light.** A single real thing on a plain field. Suits calm, serious, trustworthy products.
- **Matte stylized 3D.** One small scene or object, gentle light, restrained palette. Suits playful or friendly products.
- **Product object render.** A real-looking object from the product, studio lit, with true materials. Suits anything that touches the physical world.
- **Light and optics.** One physical phenomenon on a dark field, such as light through a prism. Suits technical and data products.
- **Engraving or print.** One ink on a soft tinted page. It works only when the whole site lives in it, with type and palette from the same world; on one image in an otherwise plain interface it reads as a filter.
- **A treatment of a real image** (kind 4 above).

What fails:

- Asking the image model for film grain, paper grain, or a mottled texture. Models bake a fine checker pattern into the image; add texture in code if you need it.
- Several subjects or a collage. The idea stops reading in a second.
- Glossy purple-and-blue abstractions, orbs, nebulas, chrome liquid, floating cubes, neon circuits, holograms, glowing brains, and robots, unless the product is literally about them.

## Generate it

Look among your tools for an image generator, such as an MCP server for fal, Replicate, OpenAI images, or a design tool.

- Show the user the prompt, the model, the size, and the likely cost, and ask before any paid run.
- Run once. Judge the result against the sentence and the palette, and change the prompt rather than rerolling the same one.
- Save the result into the project's assets, never a temporary URL.

Before falling back, look for a free local path. Blender, if installed, can model and render a real-looking object or small scene, and Remotion or Motion Canvas can make a recorded loop; see [libraries.md](libraries.md#making-motion-and-image-assets).

Without a tool, build what code can build, put the prompt in the report rather than on the page, and leave the slot as a plain surface of the exact size and radius with no text in it, so nothing unfinished ships by accident. Name the kind of service that could generate it and the file name to save it under.

## Prompt recipe

Build the prompt in this order:

1. **Subject.** The one sentence.
2. **Setting.** Where it is, kept simple.
3. **Light and palette.** Name the page background's hex value so the edges can blend, and the direction of the light.
4. **Style.** One of the styles above.
5. **Composition.** Where the subject sits so the text has room, such as "subject on the right half, calm empty space on the left". For a scene behind a hero, ask for 16:9 or wider. Do not plan for a product view to sit on top of it: an interface floating over a landscape is a default the SaaS card refuses.
6. **Exclusions.** No text, letters, logos, UI, or watermark.
7. **Format.** The slot's aspect ratio at twice its display size.

## Place it

- Export WebP or AVIF at twice the display size, with `alt` text that says what is shown. When the source has fewer pixels than that, show it smaller: a soft image at a large size reads worse than a sharp one at a modest size.
- Match a generated image's edges to the page. Real work, screenshots, and photographs keep their own edges: show them whole, in a frame or at full bleed, with no fade. For a generated scene or object, fade the edges with a mask, such as `mask-image: radial-gradient(closest-side, #000 70%, transparent)`, or a gradient in the page color. A hard rectangle of a different color is a tell. A fade into the page is not a surface gradient, so the rule against hue-to-hue gradients does not cover it. When a direction rules out fades as well, crop the image to a hard edge that follows the page's own geometry, on a ground of the page color.
- Give the hero image fixed dimensions and high loading priority so the layout does not shift.
- Keep it still, or give it one slow motion that fits the subject. No parallax. Reduced motion gets the still version.
- Everything inside one visual tells the same story: if a list in the preview shows an invoice for a client, the object beside it shows the same client and amount.

## Code treatments

- Read the image's pixels once, when it loads, never inside an animation loop.
- Prepare glyph atlases or dot sprites ahead of time and draw them with `drawImage`.
- If it animates, step at 8 to 12 frames a second, change a small share of cells per step, and pause when the canvas is off screen.
- Size the canvas for the device pixel ratio, capped at 2.
- Canvas UI, Magic UI's dither, and the chart libraries in [libraries.md](libraries.md) can build several of these. Retune them to the ramp and the direction.
- A canvas can read only pixels from its own origin. An image from another origin taints it and `getImageData` throws, unless that server sends CORS headers and the image loads with `crossOrigin="anonymous"`. Copy the file into the project when its license allows, or load it through a same-origin image route, such as Next.js's `/_next/image`.
- When the pixels can't be read, and for any tonal treatment, use an SVG filter applied with CSS. It reads no pixels, so origin does not matter, and the `<img>` keeps its alt text and lazy loading. Grey the image with `feColorMatrix`, then map tones with `feComponentTransfer`: `type="table"` for a duotone into the ramp, `type="discrete"` for posterized bands. Keep the SVG in the page at zero size, not `display: none`, which turns the filter off in some browsers. Don't animate the filter's values: repainting a large image every frame is costly.

```html
<svg width="0" height="0" aria-hidden="true" style="position: absolute">
  <filter id="duotone" color-interpolation-filters="sRGB">
    <feColorMatrix type="saturate" values="0" />
    <feComponentTransfer>
      <!-- darkest ramp tone, then lightest, as 0–1 channel values -->
      <feFuncR type="table" tableValues="0.16 0.96" />
      <feFuncG type="table" tableValues="0.12 0.93" />
      <feFuncB type="table" tableValues="0.10 0.88" />
    </feComponentTransfer>
  </filter>
</svg>
<img src="https://example.com/photo.jpg" alt="…" style="filter: url(#duotone)" />
```

## The failure this file exists for

A site can pass every measurement in this skill, with an 8px grid, two families, a clean type budget, concentric radii, ruled lists and no accent, and still read as anyone's, because it has no moments and no world. Take a weather-data API built that way. Its direction could have come entirely from what it already has: the forecaster's world of pressure charts and instrument dials as the world, a live pressure map as the hero instead of a code sample in a card, its coverage as a globe of real weather stations, and wind barbs as the signature on every chart. Every one of those uses material the product already has. Restraint without a moment reads as absence, not taste.

The opposite failure is as common. A site can name a moment for every page and still have none that works, because each one is an invented picture of the metaphor rather than the content itself: a timeline drawn as strata on the home page, a bar of colored layers beside each list, the portrait posterized into bands to match. Each seems to pass the name-swap test when judged by its data, because no one else's career makes the same chart. Judged by its form, as the test asks, each fits anyone, and none can be read. The work, the photographs, and the person's own words at a confident size would have been the moments. A moment is chosen from what is there before anything is invented.

---

Parts of this file adapt [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with changes.
