---
name: frontend-design-director
metadata:
  version: 0.9.0
description: Design, build, restyle, or review websites, apps, components, mockups, and design code so the result belongs to its product instead of looking generic. Names the type of design first (portfolio, studio, SaaS landing page, SaaS product UI, mobile app, shop, editorial, launch page) and follows that type's rules and references. Sets a direction from the product's own world, proves it on one built first screen before building the rest, gives every page one dominant element, shows the real work large, refuses generated defaults, and ends with a comparison against references and a fresh-eyes critique. Supplies an 8px grid, concentric radii, and a type budget when the project has no system. Use for landing pages, marketing sites, portfolios, product UI, and anti-slop cleanups, and whenever a result "looks AI-generated", "looks generic", "feels bland", "is too minimal", or "doesn't feel designed". Preserve an established design system or art direction instead of forcing a neutral redesign.
---

# Frontend Design Director

Make the work specific to its product, and keep reflexive choices out of it. Keep the product's direction, personality, and useful choices. Catch generic defaults and design failures before they compound.

Removing generic choices is half the job. A surface that is clean but could belong to any product is the next template. Every build or redesign ends with something only this product could have.

## Core Judgment

Slop is not a color, font, gradient, card, or animation. It is a choice made by reflex rather than for the product.

Treat a choice as suspect when several of these are true:

- it could be pasted into an unrelated product unchanged
- it repeats a familiar generated-design pattern
- it conflicts with the local design system or nearby sections
- it communicates no useful information, state, action, hierarchy, or brand meaning
- it competes with content, weakens trust, or makes the interface harder to use

Do not guess whether AI made the artifact. Judge the visible result.

Richness is not the problem; where it goes is. Generated design spreads color and effects across the chrome: backgrounds, buttons, borders, labels. Designed work keeps the chrome quiet and spends its richness on one or two moments of content that people remember, such as the real work at full size, a photograph, a chart of real data drawn with care, or a scene from the product's world.

Rules alone do not get there. They keep the worst out, and a model that has only rules lands on the safest average. [bar.md](references/bar.md) shows the level to aim for; study it before choosing a direction and compare against it before finishing.

### The current generated default

Generated design has a house style, and it changes as models change. The current one looks tasteful, which is why it slips through:

- a cream or warm off-white ground, a classic serif for everything, and a terracotta, rust, or clay accent
- monospace for dates, labels, and eyebrows on a product that has nothing to do with code
- every page built the same way: a title at top left, a narrow rail, then hairline-ruled rows with a small date column
- tilted, overlapping cards with drop shadows, like a scrapbook or a specimen tray
- posterize, duotone, halftone, or dither applied to a photograph of a person or to the work itself
- the work shown as small thumbnails, and photographs listed as captions
- an invented chart or diagram that illustrates the direction's metaphor, repeated page after page

None of these is forbidden forever. Do not reach for one first. If one is still right after you have tried two other directions, say why in the report, and take it further than the default goes; [bar.md](references/bar.md) shows how far.

The list is about choices made now, on sites people read. It does not cover what the product already owns: a brand's own salmon, a logo that is drawn dithered, or the monospace labels in the product's real interface stay, unaltered. In product UI, a title over a rail of ruled rows is convention, not a default; that type's own defaults are on its card in [types.md](references/types.md).

## How to Work

For every applicable design task:

1. Read the local instructions, tokens, `DESIGN.md`, screenshots, references, and existing components before choosing a direction.
2. Name the type of design: portfolio, studio, SaaS landing page, SaaS product UI, mobile app, shop, editorial, or launch page. Read its card in [types.md](references/types.md). The card says what the type leads with, the default to refuse, and which rules below change. A dashboard and a portfolio are not judged by the same rules.
3. On a new build or a redesign, study the bar. [types.md](references/types.md#get-the-references) gives the order: sites the user supplied, then the saved design library when this machine has one, then Godly's current list and [bar.md](references/bar.md). Study three or four of the same type and the same kind of work, at least one loud and one quiet: a product designer's portfolio for a product designer, a dense business tool for a business tool. Answer the five questions in [bar.md](references/bar.md#how-to-use-it) for each. Take principles from them, never identity.
4. Write the [direction](#direction): type, then product, character, world, moments, signature, composition for every page type, and type candidates. Identify the audience, primary task, primary action, and content hierarchy alongside it.
5. Preserve established decisions unless the user asks for a redesign. When the project has no system, adopt the [default system](#default-system); when it has no stack, set one up as [Stack](#stack) says. Both come before the first built screen.
6. [Prove the direction](#prove-the-direction) before anyone approves it: check its numbers against the real files, build the first screen of its hardest page, and put that screen through the [fresh-eyes critique](#fresh-eyes-critique) beside the references.
7. On a new build or a redesign, show the direction with that first screen and wait for an answer before building the rest. Go ahead without waiting only when the user already said to, or nobody can answer; then record the direction in the report. A direction handed to you already approved is proved the same way, but it is not yours to change: [Prove the direction](#prove-the-direction) says what to do with a fault in it.
8. Lay out each page around its dominant element and its moment. Reserve their space first, then fit the rest around them; anything added last gets squeezed into leftover space. Build from the product's real content where you can, with [libraries.md](references/libraries.md) for code and [moments.md](references/moments.md) for scenes, objects, and image treatments.
9. During implementation, run the compact gates below whenever adding a section, component, effect, or state.
10. Render the result at relevant viewports and inspect the actual interface, not only the source.
11. Run the checks in [Verification](#verification): the name-swap test, the side-by-side comparison with the references, and the fresh-eyes critique again, this time on every page type. Then fix the highest-impact problems they expose.

When the scope is cut partway, to fewer pages or less time, drop pages before dropping the critique. It is the check that finds what the measurements cannot.

For a narrow edit, do not widen the task into a site audit, and do not write a new direction or study the bar: follow the existing direction, and skip the comparison with references and the fresh-eyes critique. Still name the type, so that the right card's rules apply. Fix the requested surface and avoid introducing new slop.

If the user asks only for a review, report the findings ranked by impact and do not edit the artifact.

## Direction

Before building or redesigning, name the type on the first line, with the part when the request is for one, such as `Type: SaaS landing page, pricing`. Then write eight short lines. Derive them from what the product does and who it is for, never from what is fashionable. For a person's site, the product is the person's work.

- **Product.** What it does and for whom, in one plain sentence.
- **Character.** Two or three concrete words, such as `exact, warm, unhurried` or `fast, technical, playful`. Not clean, modern, sleek, minimal, elegant, or premium: those describe every template.
- **World.** The place, material, or practice the product belongs to. A note app lives near paper and ink, a monitoring tool near instruments and night shifts, a travel app near maps and window light. The world is a mood and a material: it sets the palette, the imagery, and the texture. It is not a metaphor to illustrate. If a metaphor carries the site, let it shape the structure, such as the navigation and the order of pages. Never draw it as a chart or diagram on every page.
- **Moments.** One or two places on each surface where color, material, and detail concentrate. The best ones are what the product already has: the real work at full size, a photograph, a chart of real data, type set at dramatic scale. Write what each one is. A moment has to read within five seconds for someone who has not seen this direction, and an invented diagram usually does not. On a multi-page site, every page names its own moment or the shared one it carries.
- **Centrepiece.** The one thing on the home page's first screen that only this site has. It takes one of four forms:
  - an object made for the site, such as a rendered model, a drawn character, or a toy that answers the cursor;
  - real footage or photography of the work or its world;
  - a typeface or lettering used with conviction;
  - one strong colour filling the page.
  
  Say how everything else on that screen stays small and tidy, out of its way. Large type in an ordinary face is not a centrepiece. In one test, eight first screens that made large type the main thing were all graded B- by the person they were for. The 25 sites that person graded A beside them nearly all had one of these four. [bar.md](references/bar.md#personal-sites-and-portfolios) has them. On product UI and mobile apps the centrepiece is the primary task.
- **Signature.** One small detail only this product would have, used consistently: keycaps for a developer tool, a live status dot for monitoring, a hand-drawn underline for a teaching app. One detail, not five.
- **Composition.** For each page type, what dominates it, at what scale, and how its structure differs from the other pages. A list of talks, a gallery of photographs, and an essay do not share one template. Give every page type its own line: the home page, an index, a detail page, pricing. An idea that is only a treatment of the headline has nothing to say about a list of work or a table of prices, and those pages fall back to a template. See [Composition and Scale](#composition-and-scale).
- **Type.** Two or three candidate families, and the measurement that will decide between them. See [Choose type for the project](#choose-type-for-the-project).

The examples show the shape of an answer. Derive yours from the product in front of you, even when an example happens to fit.

For product UI and mobile apps three of the lines read differently, because those cards in [types.md](references/types.md) set Composition and Scale aside. **Composition** names each screen's primary task and what gets the most space. **Moments** are the few the card allows, such as the empty state, first run, and a finished task. **Signature** is a detail of behaviour or of how data is drawn, such as the mark for a status.

To find the direction, write two or three candidate worlds and test each against the real content. Drop any that needs content the product does not have, such as a grid of project tiles for someone with no case studies. Keep the one that shows the real content largest and most specifically, and check it against the [current generated default](#the-current-generated-default) and the references you studied.

A real brand, such as a logo, a color, or a typeface that is not generic, stays: build the direction around it, even when its colour or its mark sits on the generated-default list.

The direction replaces a one-line visual thesis. The world and the moments are the thesis, stated concretely enough to build.

### Prove the direction

A direction is a guess until a page exists. In one test of six directions, three named a colour, a column width, or a line count that the real files and the real typeface could not deliver, and two had an idea that ran out after the first screen. Each was found after approval, when only the build could be patched. So before showing a direction:

- **Check its numbers against the files.** Sample colours from the real assets with a tool, never by eye: a screenshot's grey judged by eye to be #E9E9E9 measured #E4E4E4. Fit the longest real string into the column the direction gives it, in the candidate typeface at the stated size. Count the lines the real headline takes. Compute contrast for every pair of text and ground, including text on the accent. Check each inset and radius against [concentric radii](#nest-radii-concentrically), and each list of sizes against the [type budget](#keep-to-the-type-budget).
- **Check the assets.** List each image with its size in pixels. An image shown 720px wide needs 1440 pixels to stay sharp. When the only capture is smaller, or the screen is a tall phone shape that cannot fill half a desktop viewport, sharpness wins over scale: show it at the largest size that stays sharp, give a tall screen its share of the height instead of the width, and ask for a better capture.
- **Choose the type on a specimen.** Set the real headline, a paragraph, an action, and real figures in each candidate at the direction's sizes, and decide by a measurement you can state.
- **Build the first screen of the hardest page.** That is usually the home page; on product UI it is the densest screen, with real data. When the direction leaves the first screen open, build it two or three genuinely different ways and compare them with each other and with the references. A user who is there to choose can run the `prototype` companion to flip between the versions live. Keep the losing versions' screenshots for the report.
- **Put it through the [fresh-eyes critique](#fresh-eyes-critique)** beside the references before building anything else. This is the cheapest moment to hear that a page reads as templated. In that test the critique found the real problems on pages that had passed every measurement.
- **Walk the other page types.** For each, write in a line what its first screen is under this direction, and build the one you are least sure of. If a page type has no answer of its own, the direction is not finished.

Some faults belong to the direction, not the build: a signature that reads as a formula applied by rule, or a main image that is washed out because the direction asked for grey on grey. Patching the build around one leaves the fault in place.

- **In a direction you wrote:** change the direction. If a user approved it, tell them what was found and what you would change before changing it. When nobody can answer, change it and record both versions in the report.
- **In a direction someone else wrote and approved:** it is not yours to change, and alternatives to it are not yours to build. Send them the fault with the screenshot that shows it. When nobody can answer, build it as approved, and put the fault and the change you would make at the top of the report.

If the direction is yours, the first screen ranks in the bottom half of the critique's set, and the top finding is about the idea, write a second direction and build its first screen too. In that test one direction of each pair read as a senior designer's work and the other only partly, and nothing in the written directions predicted which.

### Hand it off

When someone else builds from the direction, another agent or a person, eight lines are too thin. Add a build sheet:

- every asset, with its path and its size in pixels
- the palette as values, each with its job
- the grid, insets, and radii
- the type choice, the candidates it beat, and the measurement that decided
- what moves, what stays still, and what reduced motion shows
- each page type's layout on a phone
- the states each component needs
- which of the checks above were run and what they found, and what is left for the builder to decide

## Design Principles

### Start from context

- Prompt and design from evidence: product content, real constraints, references, and the local system.
- Use references to extract hierarchy, pacing, contrast, material, and interaction principles. Do not copy identity, layout, assets, or copy.
- When no system exists, define a compact one before polishing: type roles, spacing rhythm, palette, radii, borders, shadows, imagery, icons, and motion. Start from the default system below.

### Choose one coherent idea

- Give each viewport one focal point and each flow one clear primary action.
- Let typography, media, color, material, and motion support the same direction.
- Keep the chrome quiet and spend richness on the moments: one or two per surface, not many unrelated effects. Every surface needs something worth a second look; the real work shown large, or type set with conviction, counts.
- Use contrast and asymmetry deliberately; do not neutralize character in the name of cleanliness.

### Make relationships visible

- Use proximity before containers. Related items sit closer than unrelated items.
- Use hierarchy before labels. Size, weight, placement, and contrast should do more work than pills, eyebrows, numbers, and captions.
- Use depth only when the interface has a real layering model.
- Let repeated components express a real repeated content type, not a convenient template.

### Make the product specific

- Choose sections from the product's story, buying journey, and usage flow instead of a default landing-page sequence.
- Show real product behavior, useful screenshots, or honest placeholders. Do not manufacture proof.
- Art direction is not fabrication. A scene, object, or illustration from the product's world is a design choice. A metric, quote, logo, or screenshot that did not happen is fabrication. Do not let the ban on the second stop the first.
- Art-direct imagery and iconography to the subject. Generic stock, abstract SVG filler, and default icon tiles are not substitutes for product meaning. [moments.md](references/moments.md) covers choosing, generating, and placing a visual.
- Adapt imported patterns to the current typography, palette, shape language, and density.
- Supplied content carries defaults too: a stock opening line, slogans in Title Case, filler text inside a screenshot, stock-looking portraits. A critic reads those as generated however good the layout is. Do not rewrite the user's words unasked. Name each one in the report, offer a plainer line or a better capture, and ask.

### Make motion explain something

- Motion may explain state, causality, hierarchy, continuity, or spatial change.
- Do not animate merely to prove that the page is interactive.
- Keep reading and controls stable. Support reduced motion and complete static states.
- When several elements move together, as in an entrance, a stagger, or a page transition, plan it with `choreograph` first. Never give every item the same delay: vary delay and distance by each element's role. Never stagger UI that people open many times a day.

## Composition and Scale

The default system below fixes geometry. It says nothing about how a page is composed, and a page can obey every value in it and still read as a document. These rules cover what it leaves out.

They are written for sites people read and look at: portfolios, studios, landing pages, shops, editorial, and launch pages. Product UI and mobile apps are composed around a task, not a spectacle, and follow their own cards in [types.md](references/types.md) instead.

- **One dominant element per page.** Each page has one thing at a scale nothing else on it approaches: display type at least four times the body size, the work at half the viewport width or more, or a photograph at or near full bleed. Text at 16 to 24px from top to bottom reads as a document, however well it is set.
- **Show the work big and early.** On a portfolio or a product page, the real work or product appears on the first or second screen at large size. Thumbnails under about a third of the viewport width belong in an index the visitor chose to open, not in the first impression. Show photographs as photographs: at size, with no filter. Size never beats sharpness: an image needs twice as many pixels as the width it is shown at, and [Prove the direction](#prove-the-direction) says what gives way when it has fewer.
- **Give different content different pages.** A multi-page site uses two or three different page structures at least, chosen by content type: a gallery, a reading column, an index, a timeline. When every page is a title, a rail, and a column of rows, the site is a template.
- **Use the width.** A column that is mostly empty is wasted. Put something in it, such as the work or a sticky image, or centre the composition.
- **Rows need conviction.** A true index of many items can be rows, and a short list can be rows set at display scale. Two dozen rows of body text, each with a date, is a spreadsheet, not a design.
- **Full bleed is allowed.** Photographs and work often belong edge to edge. The 24px card rule is for cards, not for every image.
- **Quiet is a risk, not a default.** A first screen of small type and little else can still be graded A. Several of the sites in [bar.md](references/bar.md#personal-sites-and-portfolios) are, and they are the exception to one dominant element. They earn it with no visible fault anywhere, and usually with one thing still their own, such as a whole page in olive with a live clock, or a single rendered object. A quiet page with a fault, or with nothing of its own, reads as unfinished.
- **Keep the chrome small.** Navigation and metadata at 12 to 14px let the dominant element look as big as it is.

## Default System

Use these values when the project has no design system. When it has one, its tokens win: read them first and apply what is there. These rules govern geometry, hierarchy, and color, not the composition of each page: the [direction](#direction) and [Composition and Scale](#composition-and-scale) carry composition.

A model left to invent spacing, radii, and type produces the average of everything it has seen. Fixing them to a small set of legal values removes those guesses and leaves attention for the actual problem.

### Build in four layers, in order

1. **Base grid.** 8px. Every margin, padding, and gap comes from 8, 16, 24, 32, 40, 48, 64, 80, 96. A 4px half-step is legal only where the full step causes a demonstrated fit problem; it is not a general escape hatch.
2. **Safe area and content.** Cards and panels get a 24px radius and a 24px outer inset; a tool people work in all day uses the smaller values in [Dense product UI](#dense-product-ui). Treat the safe rectangle and the content area as separate things. 24px is the card's outer inset, not the padding of every child: a wrapper and its body that each carry 24px nest to 48px and push every sibling out of line. Group related label and control pairs more tightly than unrelated groups.
3. **Anatomy.** Lay out the headline, supporting text, media slot, and controls before any decoration. A media slot needs a focal point, a crop boundary, and a mobile alternative. Unequal grid spans should express importance. Keep controls outside faded or clipped illustration layers.
4. **Type.** Declare the actual sizes and weights for each component before styling it.

These are not grid violations: 1px rules, icon glyphs at their designed size (such as 15px), fractional grid tracks, intrinsic image proportions, font sizes, and optical letterspacing. Nor are a control held at a 44px touch target, invisible padding that enlarges a hit area, the 2 to 3px offset of a focus ring, or padding set in em so that it follows the type, such as the box around a highlighted word.

### Nest radii concentrically

```
inner radius = outer radius − inset
```

- 24px outer, 8px inset → 16px inner.
- 24px outer, 24px inset → square inner corners.

Do not give every nested surface the same 24px rounding. An equal radius reads as a sticker laid on top; a larger one visibly fattens at the arc. A derived radius of zero is correct, not a defect. The rule binds where the inner box sits within the outer radius of the corner. A box set further in than that is no longer read against the corner, and keeps its own radius. A content safe area and a media frame inset may differ; note it when they do.

The 24px radius is for cards. It does not make every block a card: ruled rows and flat editorial lists are a legitimate alternative.

### Keep to the type budget

- **Two font families maximum** across the page. Two is a ceiling, not a requirement: one strong family may be enough.
- **At most three sizes and three weights per component.** This is per component, not a site-wide cap of three. A component is a block a reader takes in as one unit: a card, a row, a panel, a hero's text with its action. A full-width band that holds several such blocks is a section, not a component, so budget each block inside it. Do not split labels into fictitious components to dodge the budget. Useful audit boundaries are a feature cell including its illustration, or one complete panel.
- Build hierarchy from size, color, space, position, and line length before weight. Four weights on one card reads as noise, not structure.

Example budgets, not universal sizes:

| Component | Sizes (px) | Weights |
|---|---|---|
| Editorial hero | 12 label · 16 explanation and action · 64 display | 400 / 500 / 600 |
| Feature cell, including its UI illustration | 12 metadata · 16 content · 24 heading or key figure | 400 / 500 / 600 |
| Data panel | 12 labels · 16 entries and totals · 24 title | 400 / 500 / 600 |
| Essay page in a text serif | 14 metadata · 18 body · 40 title | 400 / 700 |

Count only the weights the family ships. Many text serifs have 400 and 700 alone, and some display faces have one. A component that asks for a weight the face lacks gets a substitute: the code says 500 and the page shows 400. Components from shadcn and its registries bring their own weights, such as `font-medium` on tabs and buttons; map them to weights the family has.

On mobile, recompose and choose a smaller display size, around 40px. Do not shrink operational text into 8px labels to keep desktop density. An inner inset may drop one full step, from 24 to 16, to keep text usable.

### Dense product UI

The 24px card and the 12 / 16 / 24 scale are sized for pages people read. A tool someone works in all day is denser, and the product UI card in [types.md](references/types.md) sets Composition and Scale aside. When the product has no system of its own, start from these values and adjust them to the task:

| | Start from |
|---|---|
| Body and cell text | 13 or 14px, with 12px for metadata and 16 to 20px for a screen title |
| Table or list row | 32 to 40px high on desktop, 44px or more where rows are tapped |
| Cell and control padding | 8 or 12px across |
| Control height | 28 or 32px on desktop, 44px on touch |
| Radius | 8px for controls, 12px for panels and dialogs, 4px for tags |
| Panel inset | 16px, which is further in than the panel's radius, so controls keep their own 8px. A box only 4px inside a 12px panel takes 8px |

Here 4px is the working step, so the 4px values `measure.mjs` lists as half-steps are expected. On a phone, recompose instead of shrinking: a table becomes a list whose rows carry the two or three columns that matter, a sidebar becomes a tab bar or a sheet, and a side panel becomes its own screen. Measured references outrank this table: when the design library returns real product screens, take row heights and text sizes from them.

### Choose type for the project

No named font or pairing is the default. Choose for voice, audience, reading task, density, numerals, language coverage, and license. The direction names two or three candidates. The choice is made on a rendered specimen while [proving the direction](#prove-the-direction), and a builder may overturn it later on a measurement they state. Compare candidates on the actual headline, a paragraph, an action, and representative numbers; check mobile wraps, italics, punctuation, tabular numerals, and loading. Record why the chosen family fits.

Look beyond Google Fonts. Its sans-serifs are where generated sites land, and the same few come back build after build: Archivo, Inter, Geist, Manrope. Put at least one candidate from somewhere else in every comparison, with its foundry, licence, and price. [fonts.md](references/fonts.md) lists them: paid typefaces whose foundries offer trials, by role and by type of site, and fonts from beyond Google Fonts that are free for commercial use, by role and licence. A Google face may still win, but only against that candidate, and by a measurement you can state: how many lines the real headline takes and how wide it runs, whether the longest real strings fit their columns unwrapped, whether the figures are tabular, which weights the family ships. On product UI there is no headline, so compare on real rows at their real size.

Ask the user once, before the comparison, whether paid licences are acceptable and at roughly what cost. A trial font may be used in a mockup; the licence has to be bought before the site ships, so name the font, the foundry, and the price in the report, or say that the foundry's price could not be read. Requesting a trial means giving the foundry a name and an email address and accepting its licence, so it is the user's step. They request it themselves, or tell you in so many words to do it in their name; never request or download a trial, or accept a licence, on your own initiative. Downloading a free font accepts its licence too, so read the licence first. An open licence such as the SIL Open Font License can be taken without asking. A free font under a foundry's own licence, such as Fontshare's, is the user's call, like a trial. When nobody can answer, choose from open-licence fonts, still looking beyond Google Fonts, and list the paid and foundry-licensed alternatives you would have compared. Foundry pages drawn by script often cannot be read for a price or a licence: say so in the report instead of guessing.

Trial files are private. When `~/.config/design-fonts/path` exists, the folder it names holds the trials this user already has, and its `INDEX.md` lists them with what each trial contains: compare those first. To use one in a mockup, add the mockup's trial-font folder (such as `public/fonts/trial/`) to `.gitignore`, then copy the files there. Never commit trial files, deploy them, put them on a server other people can reach, attach them to a message, or include them in a published page: no foundry's trial allows it. Most trials hold only letters, digits, and a few punctuation marks, and a font subset made for the web can drop the arrows, currency signs, and accents a page uses. Set a fallback font, look at the rendered page for characters that fell back, and say in the report which did.

Do not add a serif to make a page feel premium or a monospace to make it look technical. The reason for a face has to come from what it does on this page's real text: how the headline sets, how a long passage reads, how the figures align. A reason that comes from what the person or the product is, such as "they write essays" or "it is an AI tool", is the same reflex. A serif that wins the comparison on the real headline is a choice. Verify web-embedding and redistribution terms from the foundry before adopting any face.

### Tint color toward the world

- Build from one neutral ramp, tinted toward the world: warm for paper, wood, food, and craft; cool for night, water, and instruments. Keep saturation low enough that no surface reads as a color of its own. Apps and dashboards stay close to grey; landing pages and personal sites can tint further. A warm tint lands on cream more often than not, and cream is part of the current generated default: compare it with pure white, a true dark, and a strong field color taken from the work before keeping it. Color can also come from the content, such as photographs and artwork, rather than from the ground.
- Use three text roles: primary, secondary, and muted. Muted text reaches 4.5:1 on every surface it sits on.
- Give the chrome one accent, taken from the brand or the world and used rarely: the primary action, the selection, or the one figure that matters. Having no accent at all is a choice to justify, not a default.
- Check the accent as text and under text before giving it a job. One that fails 4.5:1 both ways, as a salmon at 2.0:1 on white does, is a fill under dark text or a mark, never a text colour. In product UI an accent that already carries a meaning, such as a status, cannot also be the primary action: name the primary button's colour separately, usually the darkest neutral.
- Inside a moment, color can be rich, as long as each hue belongs to the world or means something, such as a series in a chart.
- No hue-to-hue gradients on surfaces, gradient text, colored glows, or blobs behind content.

## Stack

Build on **Tailwind CSS, shadcn/ui, and Radix** when appropriate: when the project has no frontend stack yet, or already uses them. An existing stack wins; do not migrate a project to get these.

No framework is prescribed. A site of several pages wants routing and image handling, as Next.js and Astro give; a product UI, or a prototype of one, is quicker in Vite with React. Choose one and record why in the report.

- **Set shadcn up without prompts.** In an existing project: `npx shadcn@latest init -b radix -p nova -y`. For a new one, add a template and a name: `npx shadcn@latest init -t vite -b radix -p nova -n <name> --no-monorepo -y`, where the template is `next`, `vite`, `start`, `react-router`, `astro`, or `laravel`. Without `-b` and `-p` it stops to ask, even with `-y`, and `-d` installs Base UI. The second command was run on shadcn 4.24 on 17 Dec 2026; if a flag is refused, read `npx shadcn@latest init --help`.
- **Know what it installs.** The `radix-nova` style, the single `radix-ui` package, `class-variance-authority`, `lucide-react`, `tw-animate-css`, a `cn` helper imported from the `cn` package, and Geist as `--font-sans`. Geist is one of the faces generated sites land on: replace it with the project's choice, and remove its package if it goes unused.
- **Use Radix.** It is this plugin's standing choice, and the reason for `-b radix`. `pick-ui-library` recommends Base UI for the same job; inside this skill follow this line, and its other picks.
- Add components with the CLI so the code lands in the repo and can be edited: `npx shadcn@latest add dialog`. Pull third-party components from their shadcn registries the same way (see [libraries.md](references/libraries.md)).
- Restyle what shadcn installs to the system. Its defaults are a starting point, not the design. Its components pair `outline-none` with a focus ring, so a restyle that drops the ring removes focus altogether: keep a visible focus style, and check it by tabbing through the page.
- **Fix the radius scale.** `init` sets `--radius: 0.625rem` and derives seven tokens from it, so `rounded-3xl` renders at 22px, `rounded-2xl` at 18px, and `rounded-sm` at 6px, and nested corners stop being concentric. In the `@theme inline` block it writes, replace all seven: `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 8px`, `--radius-xl: 12px`, `--radius-2xl: 16px`, `--radius-3xl: 24px`, `--radius-4xl: 32px`. Then measure the rendered radii.
- **Keep the root font size at 16px.** Tailwind's spacing is a multiple of `0.25rem`, so a 14px root, set to make an interface dense, moves `p-4` to 14px and every step off the grid. Set sizes on the text instead. To pin the grid whatever the root size, set `--spacing: 4px` in `@theme`.
- **Define custom breakpoints in rem.** Tailwind's own are in rem, and it sorts a breakpoint given in px ahead of all of them, whatever its size. A `--breakpoint-tablet: 900px` then loses to `md:`, and a desktop page renders with its tablet sizes while every class looks right. Write `56.25rem`, and check one computed size at each width.
- A text size named in `@theme`, such as `text-cell`, can vanish when `cn` merges classes, because the merge can take it for a colour. When a size goes missing, read the merged class list before the CSS.

Map the default system onto Tailwind's 4px spacing unit:

| Rule | Tailwind |
|---|---|
| 8px grid | even steps only: `2` `4` `6` `8` `10` `12` `16` `20` `24` (8–96px) |
| 4px half-step | `1`, only where 8px overflows |
| Card radius and inset | `rounded-3xl p-6` (24px, 24px) |
| Nested surface in a card with 8px inset | card `rounded-3xl p-2`, child `rounded-2xl` (24 − 8 = 16px) |
| Nested surface in a card with 24px inset | card `rounded-3xl p-6`, child `rounded-none` |

## Companion Skills and Libraries

This plugin carries Emil Kowalski's design-engineering skills. Use them for depth this skill only gestures at:

| When | Skill |
|---|---|
| Adding or building any animation | `animate` (web), `animate-expo` (React Native and Expo) |
| Several elements move together: hero entrances, staggers, page transitions | `choreograph` |
| Reviewing motion code, or the whole codebase's motion | `review-animations`, `improve-animations` |
| Deciding what should and should not move | `find-animation-opportunities`, `remove-animations` |
| Janky, dropped-frame, or uninterruptible animation | `animation-performance`, `interrupt-ui` |
| Drag, swipe, sheets, springs, momentum | `gestures`, `apple-design` |
| Naming a motion effect precisely | `animation-vocabulary` |
| Component polish: press states, popover origin, tooltip timing | `emil-design-eng` |
| Stress-testing UI with worst-case data | `break-ui` |
| Content jumping as fonts, images, or data load | `fix-layout-shift` |
| A web app that should feel native on a phone | `mobile-native` |
| Several directions for one piece of UI, flipped live, including the direction of a new build | `prototype` (the user runs it) |
| Turning a session's design corrections into rules | `learn-taste` |
| Picking a library for a task (toasts, ⌘K, charts, drag and drop) | `pick-ui-library`, `ask-sonner` |

During a build, run the companions that fit the work, not only their principles:

- `find-animation-opportunities` once the layout works, before adding motion by hand.
- `choreograph` before any entrance, stagger, or transition that moves more than one element.
- `break-ui` on lists, cards, and tables that take real or user data.
- `fix-layout-shift` on surfaces that load images, fonts, or data.

Four companions can be started only by the user: `prototype`, `pick-ui-library`, `learn-taste`, and `review-animations`. Do not try to invoke them. Tell the user which would help and why. When nobody is there, read that companion's `SKILL.md` in this plugin's `skills/` folder and apply its checks by hand.

Where a companion's workflow stops to ask the user and nobody can answer, run it anyway, apply the fixes that are not design decisions, and list the rest in the report. On a static page with no data, no loading, and no gestures, skip `break-ui`, `fix-layout-shift`, `gestures`, and `interrupt-ui`, and say so.

When a companion's rule and the direction disagree, sort the rule first. A rule that protects input or access wins over the direction: reduced motion, an animation that can be interrupted, no animation on an action that is triggered from the keyboard or repeated all day. A rule of style gives way to the direction in the moments the direction names, and holds everywhere else: the shape of a stagger, a press scale, an easing curve. Record each exception in the report.

Quick fixes live in [ui-cheatsheet.md](references/ui-cheatsheet.md) and [performance-cheatsheet.md](references/performance-cheatsheet.md).

For effects, transitions, charts, animation engines, video and render tools, and component sources beyond those picks, read [libraries.md](references/libraries.md), especially when building a moment. A library makes an effect easy, not right: everything installed from it has to express the direction's world or pass the removal test.

## Compact Quality Gates

Before keeping a choice, check:

- **Direction:** Does the surface carry the moment its direction names, follow the world, and use the signature where it belongs?
- **Scale:** Does the page have one dominant element at a scale nothing else approaches, and does the real work appear large and early?
- **Bar:** Would this page sit beside the reference screenshots without being the weakest of them?
- **Default:** Has any item from the [current generated default](#the-current-generated-default) crept in without a reason written down?
- **System:** Does it use the established type, color, spacing, radius, icon, and motion language, or, where there is none, the default grid, radii, and type budget?
- **Hierarchy:** Is the most important content or action obvious without decorative labels?
- **Composition:** Are alignment, balance, proximity, overlap, and negative space intentional at every relevant viewport?
- **Typography:** Are roles distinct, readable, and optically spaced without oversized tracking or forced display treatments?
- **Color and material:** Does each gradient, glow, glass layer, border, shadow, and accent have a clear role?
- **Product truth:** Are imagery, copy, metrics, screenshots, logos, and states specific and honest?
- **Interaction:** Are active, hover, focus, loading, empty, error, disabled, selected, and success states present when needed?
- **Motion and access:** Does motion help, remain performant, preserve input, and respect reduced-motion preferences?

## Removal Test

For every suspect element:

1. Name it precisely: selected state, eyebrow, radial light, nested card, icon tile, marquee, fake proof, clipped popover, or another concrete pattern.
2. State what job it performs.
3. Remove it mentally. If meaning, state, action, hierarchy, or brand character survives and clarity improves, delete it.
4. If deletion creates a real loss, make the smallest correction using the existing system.
5. Add a replacement only when the interface needs one. Do not compensate with a new effect.

The removal test is for chrome and decoration. A moment named in the direction is not suspect by default: judge whether it is the right moment, and when it is weak, make a better one rather than none. The better one is often the real work shown larger, not a new invention. An invented diagram that cannot be read within five seconds is decoration, and it goes. If removals leave a page with nothing worth a second look, the work is not finished.

## Boundaries

- Do not treat a technique as slop in isolation.
- Do not replace a distinctive choice with a fashionable neutral template.
- Do not prescribe a new font, palette, layout, component library, or art direction unless the task authorizes it.
- Do not turn every content block into a card or every improvement into decoration.
- Do not add new sections, effects, colors, fonts, assets, or dependencies during a cleanup unless they solve a demonstrated loss. On a build or redesign, a page with nothing worth a second look is a demonstrated loss.
- Do not swap one trend for another and call it a moment. Glass, grain, neon, bento grids, and glowing blobs are not moments, and neither is a chart of a metaphor.
- Do not remove useful density, edge, humor, asymmetry, or expressive motion merely because it is unusual.
- Do not invent customers, metrics, testimonials, awards, ratings, product screens, or activity.

## Verification

Before finishing:

- compare the rendered result with the local system and supplied references
- inspect the primary flow, relevant states, and responsive breakpoints
- measure rendered padding, radii, and computed type at each declared component boundary, counting sizes and weights including metadata and buttons
- confirm that each font actually loaded; a computed family name does not prove the face rendered
- confirm that text does not clip, overlap, overflow, or lose contrast, and that nothing crowds at a narrow viewport
- confirm that controls remain labeled, reachable, stable, and responsive
- confirm that every remaining decorative layer has a defensible role
- run the name-swap test: replace the product's name with a competitor's or a peer's, and its content with that peer's equivalent, such as their roles, talks, products, or data. Judge the form, the world, and the signature, not the data: a chart of one career fits any career. If a surface still fits, it is not finished: push the world, the moments, and the signature harder, then test again. Record pass, partial, or fail for each page. Passing does not make a moment good: it also has to pass the [five-second test](references/moments.md#the-five-second-test). On product UI convention is expected, so a table that behaves like a table neither passes nor fails. A screen passes when its organising idea comes from this product's data or task, such as a grid of roles by stage in a hiring tool, and is partial when only its labels and status words are specific
- confirm that each surface has the moment its direction names, and that the chrome around it stays quiet
- check the result against the type's card in [types.md](references/types.md): it leads with what the card says, and it is not the default the card says to refuse
- put your pages beside the reference screenshots of the same type and the same kind of work, home page first. Bring them to one width first: scale the references down to the narrowest among them, and shoot yours at that width. If yours would be the weakest in the set, name the biggest gap and close it before anything else
- run the fresh-eyes critique below

`scripts/measure.mjs`, in this skill's folder, takes most of these measurements in one pass. Run it from the project, against a running page: `node <this skill's folder>/scripts/measure.mjs http://localhost:3000/ http://localhost:3000/work`. At 1440 and 390 it reports, for each page:

- fonts that did not load, and weights or styles the page asks for but does not load
- components over the type budget; a section taller than two screens is listed with the sizes it holds, not checked
- radii off the 4px scale, and corners that are not concentric
- spacing off the 8px grid, with multiples of 4 listed as notes
- text below 4.5:1 against the ground actually painted behind it, read from the rendered pixels, and control borders below 3:1
- clipped text and sideways scrolling
- layout shift over the load and one scroll down and back, with images and fonts held back 150ms: a failure above 0.1, a note above 0.01
- controls that open something and were not opened

It measures the page at rest. Pass `--open "<selector>"` for every control the last note lists, such as `--open '[aria-haspopup="menu"]'`: it clicks each match and measures the menu, dialog, or panel that appears. Mark component roots with `data-component="name"`, or pass `--component <selector>`, so it audits the boundaries you declared. It needs Playwright in the project (`npm i -D playwright-core`) and a Chromium browser; pass `--browser <path>` if it cannot find one. `--help` gives the rule behind each message.

It does not check hover and focus states, pages behind a sign-in, motion, text typed into form fields, text inside a canvas, a video, or an image, or anything inside an iframe. Text it could not judge, under a blend, a filter, or a faded layer, is listed as "contrast not read": check that by eye. It cannot tell padding set in em from padding set in px, so it reports the first as off the grid: record that as a deliberate exception.

A clean run means the geometry is in order, and nothing more. In one test, two pages passed every check and a fresh eye ranked them last. Its numbers replace guesses. They do not replace looking at the page, or the critique.

A debugging overlay showing the 8px grid and 24px safe areas helps, but it is not proof by itself; keep it out of the visitor's experience. Record the actual values and any deliberate exceptions.

### Fresh-eyes critique

Once you have written the direction, you see the idea in the page even where it does not show. Someone who has not read it sees only the page. Run this at least twice on a build or redesign: on the first screen while [proving the direction](#prove-the-direction), and on every page type before finishing.

1. Start a subagent that has not seen the direction, the code, or this conversation: the Agent tool in Claude Code, or the host's equivalent.
2. Give it only images, in a folder that holds nothing else, and tell it to open no other file and no web page. A critic that can read the repository judges what the code intends, not what the page shows.
3. Mix your pages with three or four reference screenshots of the same type and the same kind of work. References arrive at different widths and often as whole pages: scale them down to one width, never up, and crop every image to the same part of the page, which is the first screen in the first round. Shoot your own pages at that width. Label them A, B, C in shuffled order, and do not say which are yours. Put phone screens in a set of their own: one phone screen ranked among desktop pages comes near last whatever it shows.
4. Ask it to rank them by design quality, to say which look generated or templated and why, to name the first thing it notices on each, and to say what a senior designer would change first on the weakest. In the final round, with several of your page types in the set, ask also whether the first screen's idea carries to the other pages or runs out.
5. Sort each finding that lands on your pages. A fault in the build gets fixed. A fault in the direction goes back to the direction, as [Prove the direction](#prove-the-direction) says.
6. Run it again, with new screenshots and a new subagent, when a fix changed what a page leads with. Smaller fixes need no new round. Say in the report which fixes were ranked again and which were not.
7. Report what it said, including where your pages ranked each time.

A ranking means little against the wrong references. When none of the same kind could be found, say so in the report beside the ranking. Stills cannot show motion: where movement carries the idea, as in a film or a scroll sequence, add a strip of frames from it, and say in the report what the critic could not see.

If no subagent can be started, ask the user to look. If nobody can, write the critique yourself, but only after rereading your notes on the references.

Report the type, the direction, the reference sites you studied and where they came from, the moments and how they were made, the critique and where your pages ranked, and the material removals or corrections and why they improved the design. Do not return an AI-authorship guess or a generic numeric taste score.

## Credit

The grid, radius, and type rules follow Marvin Schwaibold's approach: give the model explicit constraints instead of letting it guess. The exceptions and checks come from applying those rules to real pages.

The direction lines (character, world, moments, signature), quiet chrome with rich moments, the tinted neutral ramp, the name-swap test, and parts of [moments.md](references/moments.md) are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They have been reworded and changed to fit this skill.
