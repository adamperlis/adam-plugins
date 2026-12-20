# Types of Design

A portfolio, a pricing page, and a dashboard are different jobs. They lead with different things, fall into different defaults, and are measured against different references. Rules written for one damage another: a display headline four times the body size is right on a portfolio and wrong in a settings screen.

So name the type before anything else. It decides three things:

1. which references you study
2. which card below you follow
3. which of the skill's rules apply as written, and which change

## Name the type

| The request is about | Type |
|---|---|
| One person's site: a portfolio, a personal site, a CV, "my work" | `portfolio` |
| A studio, agency, consultancy, or firm, and its clients | `studio` |
| A marketing site, landing page, or pricing page for software, AI, a developer tool, or fintech | `saas-landing` |
| The software itself: a dashboard, table, settings, editor, onboarding flow, internal tool | `product-ui` |
| Screens for a phone or tablet app | `mobile-app` |
| A store, product page, cart, or checkout; a physical product | `shop` |
| A blog, magazine, docs, report, or long read | `editorial` |
| One page with one idea: a waitlist, event, campaign, or announcement | `launch` |

- **Say it in the first line of the direction**, with the part when the request names one: `Type: SaaS landing page, pricing`.
- **A part is a piece of a site or a kind of screen.** Use the library's own ids, since an id it does not know returns nothing useful: `hero`, `nav`, `features`, `pricing`, `testimonials`, `cta`, `faq`, `footer`, `about`, `careers`, `case-study`, `sign-up`, `404`, `motion`, and for product UI `dashboard`, `table`, `settings`, `navigation`, `form`, `empty-state`. A request for one part gets references for that part, plus one whole site of the type to set the level.
- **One product can hold two types.** A company's marketing site is `saas-landing` and its app is `product-ui`. Give each surface its own type. Do not carry the landing page's scale and spectacle into the app.
- **When nothing fits**, take the type closest in structure and say so. A museum or a brand site is usually `shop` if it sells objects, `editorial` if it is mostly reading, `studio` if it presents an organization and its work.
- **Do not ask the user which type it is** unless the request could be two different jobs, such as "design Acme" with nothing else.

## Get the references

Take them in this order, and stop when you have three or four:

1. **Sites the user gave.**
2. **The saved library**, if this machine has one. It is a folder of reference designs collected from design galleries, reviewed, and sorted by these types.

   ```bash
   cat ~/.config/design-library/path
   ```

   If that prints a folder, ask it for references:

   ```bash
   node "<folder>/bin/dl.mjs" pick --type saas-landing
   node "<folder>/bin/dl.mjs" pick --type saas-landing --part pricing
   ```

   It returns four references, each with a note on what to learn and its first screen on disk. A studied site also comes with a whole-site study: a study sheet (`study.md`), each main page full length at 1440 and 390 wide, its measured fonts, type sizes, layout and colours, hover and focus before and after, a scroll recording with a strip of frames, the page transition, and how it behaves with reduced motion. Read the study sheet first, then the page tiles it links, and the recording when motion matters to the job. A thin red line in a tile marks where a page was taken screen by screen. Do not capture the sites again. When the type has at least as many of the user's own picks as the job asks for, it returns only those: they are sites the user graded A, and they are the bar. Otherwise it puts the user's picks first and fills the rest, with at least one recent find, mixing loud with quiet. Either way it rotates, so that repeat jobs do not study the same four. When a pattern has become common for the type, the pick lists it under "Becoming the default"; no such list means none has. Treat those like the [current generated default](../SKILL.md#the-current-generated-default): do not reach for one first.

   The pick matches the type, not the kind of work. Check that the four include work of the same kind as the job: a product designer's portfolio for a product designer, a developer tool's page for a developer tool. When they do not, run the pick again, or choose by hand: first from the user's picks, `node "<folder>/bin/dl.mjs" list --type <type> --kept`, then from `list --type <type> --verdict study`. Skip a reference whose study is broken, such as an error page or a cookie wall, and say which in the report.

   For product UI the library holds screenshots of real, shipped screens and hands those out first. Ask for the kind of screen you are building with `--part dashboard`, `table`, `settings`, `navigation`, `form`, or `empty-state`. A product behind a login cannot be studied live, so each comes as one screenshot with a note, not a whole-site study.
3. **Godly's current list**, then **the proven sites** named in the card below and in [bar.md](bar.md).

Whatever the source, references are only useful beside your own pages at one width. They do not arrive that way: the library's are 1440 wide, Godly's vary, and many are whole pages. Scale them down to the narrowest, crop each to the part being compared, and shoot your pages at that width.

When the user names a site they like, during or after the job, save it so that it ranks first next time: `node "<folder>/bin/dl.mjs" add <url> --type <type> --keep`.

## The cards

Each card says what the type leads with, how it is usually structured, the default to refuse, and which rules change. Where a card says nothing about a rule, the rule in SKILL.md applies as written.

### Portfolio

- **Job.** Make one person's work and judgement visible within seconds.
- **Leads with.** A [centrepiece](../SKILL.md#direction): the work at full size, an object made for the site, real footage, lettering used with conviction, or one strong colour. A statement in the person's own voice works when it is set in a face that is itself the idea, not when it is only large. A portrait only when it is a good photograph.
- **Structure.** Few pages, each built differently: a home, the work or case studies, an about, and writing or speaking if they have it. A case study shows the work large and keeps the text short.
- **The default to refuse.** A cream ground with a serif and a rust accent. Rows with a date column on every page. The work as small thumbnails. A headline on the left and a portrait on the right. A centred "Hi, I'm" with a wave. A grid of rounded tiles holding facts about the person. A profile card: avatar, a short bio, two buttons and a row of stats. Being well known is not a reason to copy a site. Seven famous product designers' sites, shown beside the sites in [bar.md](bar.md#personal-sites-and-portfolios), were none of them graded A.
- **When there is little visual work**, as for a writer, a strategist, or an engineer: type at scale and real artifacts carry the page, such as a document, a talk, a number that matters. Give the roles that have work to show more room than those that do not, and say less about the rest. Do not invent a diagram to fill the gap.
- **Rules that change.** None. [Composition and Scale](../SKILL.md#composition-and-scale) applies in full.
- **Proven.** [bar.md, personal sites](bar.md#personal-sites-and-portfolios).

### Studio

- **Job.** Sell a service through the work already done.
- **Leads with.** Client work at full bleed, or one statement and then the work immediately. The people, when they are the reason to hire.
- **Structure.** A work index of large images in varied sizes, the case study, the team, and a way to get in touch that is never more than one click away.
- **The default to refuse.** The standard studio opener: a statement on the left, a grey paragraph on the right, pill navigation, then rounded case-study cards with tag chips. The studio's name in huge type on a flat colour, with nothing else on the screen. A statement in very large type that could belong to any studio, over an autoplaying reel. A marquee of client logos. A hover-preview list as the only way to see work. Page transitions that make the visitor wait for the work.
- **Rules that change.** Motion can carry more here than elsewhere, as long as it never delays the work.
- **Proven.** [bar.md, studios and agencies](bar.md#studios-and-agencies).

### SaaS landing page

- **Job.** Say what the product does, show it, and get the visitor to the next step.
- **Leads with.** The product's real interface, large, or the product's subject or output made into one image nobody else has. One sentence that says what it does in plain words.
- **Structure.** No fixed order. A visitor looks for five things, and the product's own story decides where each goes: what it is, the product working with its real interface, proof when there is real proof, the price, and one action to take. The sections differ from one another in layout and scale.
- **The default to refuse.** A centred headline, two buttons, and a screenshot. A row of logos directly beneath. Three feature cards, or a grid of rounded cards in mixed sizes. A dark page lit by a gradient glow. The product's interface floating over a landscape photograph, a painting, or a sky.
- **Rules that change.** One dominant element applies to each section, not only to the page, and on the first screen that element is the product: display type leads only when the product cannot be shown. The primary action is visible on the first screen and pricing is one click away: conversion basics are not up for redesign. Show real screenshots, not drawings of an interface.
- **When the product has no screen to show**, as with a voice tool, an API, or something that runs in the background: show what it produces or the moment it is used, such as the text it wrote or the before and after, at the size the interface would have had.
- **When there is no proof yet**, leave the proof out. Do not fill the gap with invented logos, counts, or quotes, and do not keep an empty section for it.
- **When the product is an app to download**, the primary action is the download, with the platforms and the price beside it.
- **Parts.** hero, features, pricing, testimonials, cta, faq, footer, nav, sign-up.
- **Proven.** [bar.md, products](bar.md#products) and [bar.md, Godly](bar.md#start-with-godly).

### SaaS product UI

- **Job.** Let someone do the same task quickly, many times a day.
- **Leads with.** The primary task and its data. What is used most gets the most space and the shortest path.
- **Structure.** Navigation, content, and detail. Every state is designed: empty, loading, error, selected, disabled. It works from the keyboard.
- **The default to refuse.** Four stat cards over an area chart over a table of recent activity. A sidebar of a dozen icons. Everything in a rounded card with a shadow. A purple accent and decorative gradients. Padding so generous that a table shows six rows. A chart with no decision behind it. An emoji in the empty state. A "Welcome back" greeting where the screen's title or the day's work should be. A search field with a keyboard chip, or a box for asking an assistant, in a product that has neither.
- **Rules that change.**
  - **Composition and Scale does not apply as written.** No display type, no full-bleed imagery. "One dominant element" becomes "one primary task per screen". The direction still has Composition, Moments, and Signature lines; [Direction](../SKILL.md#direction) says how each reads for product UI.
  - **The 24px card and the 12 / 16 / 24 scale give way** to the values in [Dense product UI](../SKILL.md#dense-product-ui).
  - **Character lives in the details**: the typeface, the density, how color is used, how a control responds. Not in spectacle.
  - **Color carries meaning**, such as status, selection, and danger. A color used for decoration cannot also be used for meaning, and an accent that marks a status cannot also be the primary button.
  - **Convention is a feature.** Tables, forms, menus, and shortcuts behave the way people expect. Spend originality where it helps the task.
  - **Density follows the task.** Body text at 13 to 14px is normal. The limit of three sizes and three weights per component matters more here than anywhere.
  - **Moments are few**: the empty state, first run, a finished task.
  - **An existing design system wins.** Read its tokens and components first.
- **Check it with real data**: long names, empty fields, a thousand rows, the error case.
- **The name-swap test** is passed by a screen whose organising idea comes from this product's data or task. Tables, forms, and menus that behave as expected neither pass nor fail it.
- **Proven.** [bar.md, product UI](bar.md#product-ui). Study real screens, not marketing pages: the saved library returns them by kind of screen.

### Mobile app

- **Job.** One job per screen, done with a thumb.
- **Leads with.** The content, and the single main action within reach.
- **Structure.** The platform's own: tab bar, navigation stack, sheets, system gestures.
- **The default to refuse.** Cards with drop shadows on every screen. A gradient header. A custom tab bar that ignores the platform. A web layout made narrow, with a hamburger menu. Three illustrated onboarding slides. Glass and gradients on everything.
- **Rules that change.**
  - **The platform's guidelines come first**: Apple's Human Interface Guidelines or Material. System components keep their own sizes and radii.
  - **Tap targets are at least 44 points.**
  - **Type follows the platform's scale** and responds to the user's text size setting.
  - **The 24px card rule gives way** to the device: nested corners stay concentric with the screen's corners.
  - **Composition and Scale applies only to content**, such as a photograph or a piece of media. It does not apply to controls.
- **Proven.** The level is set by apps such as Things, Flighty, Halide, Family, and Airbnb.

### Shop

- **Job.** Make someone want the object, then make buying it easy.
- **Leads with.** The object, photographed well, large.
- **Structure.** Home, collection, product page, cart. On the product page, the price, the options, and the button to buy are always reachable.
- **The default to refuse.** A full-width lifestyle carousel with "Shop now". A four-column grid of small thumbnails on white. A newsletter popup on arrival. A beige page with an italic serif.
- **Rules that change.** The path to buying follows convention and is not redesigned. Photography is the design: when the photographs are weak, fix the crop, the scale, and the background before adding anything. Color comes from the products.
- **Proven.** teenage.engineering in [bar.md, products](bar.md#products).

### Editorial

- **Job.** Get someone to start reading, and keep them reading.
- **Leads with.** The headline and the first paragraph, or one large piece of art made for the piece.
- **Structure.** An index with a real hierarchy, the article, and the archive. Docs put navigation and search first.
- **The default to refuse.** A grid of cards with same-size thumbnails, tag pills, and "5 min read". A serif on cream.
- **Rules that change.** Reading comfort outranks spectacle. Body text runs larger, 18 to 21px, on a measure of 60 to 75 characters. The dominant element is the headline or the lead image.
- **Proven.** [bar.md, editorial](bar.md#editorial).

### Launch page

- **Job.** Land one idea and collect one action.
- **Leads with.** The idea itself, as one image, one interaction, or one statement. Everything else is small.
- **Structure.** One screen or a short scroll, and one action: join, reply, buy.
- **The default to refuse.** A centred headline over an email field and a gradient blob. A row of avatars with "Join 2,000 others". A countdown. A dark page with a glow.
- **Rules that change.** This is the type that can be loudest and strangest. With one page there is no system to keep consistent, so the concept outranks the system. The moment is the page. It still has to load fast and work on a phone.
