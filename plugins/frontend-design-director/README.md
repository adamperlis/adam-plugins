# frontend-design-director

Frontend design without AI slop. Builds on Tailwind, shadcn and Radix.

## Skills

| Skill | Notes |
|---|---|
| `frontend-design-director` | The main skill. Names the type of design first (portfolio, studio, SaaS landing page, SaaS product UI, mobile app, shop, editorial, launch page) and follows that type's own rules. Studies reference sites at the level to aim for, from a saved design library when the machine has one, sets a direction from the product's own world and proves it on one built first screen before the rest is built, gives every page one dominant element with the real work shown large, and ends with a side-by-side comparison and a fresh-eyes critique; refuses the current generated defaults; supplies a default grid, radius, type and color system for projects that have none; and catalogs component and effect libraries. |
| `animate`, `animate-expo`, `choreograph`, `animation-performance`, `animation-vocabulary`, `apple-design`, `gestures`, `interrupt-ui` | Emil Kowalski's motion skills: building, coordinating and fixing animation. |
| `review-animations`, `improve-animations`, `find-animation-opportunities`, `remove-animations` | Emil Kowalski's motion review and audit skills. |
| `emil-design-eng`, `break-ui`, `fix-layout-shift`, `mobile-native`, `prototype`, `learn-taste` | Emil Kowalski's design-engineering and polish skills. |
| `pick-ui-library`, `ask-sonner` | Emil Kowalski's library picks and Sonner guide. |

Emil Kowalski's skills are copied unchanged from [emilkowalski/skills](https://github.com/emilkowalski/skills) under the MIT license; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the commit and license text.

## Design types and the reference library

The skill sorts every request into one of eight types and reads that type's card in `references/types.md`: what the type leads with, the default to refuse, and which rules change. A dashboard is not judged by a portfolio's rules.

It can also pull references from a design library on the machine: a folder of sites collected from design galleries, reviewed, and sorted by the same types. The library is separate from this plugin and optional. When `~/.config/design-library/path` names a folder, the skill asks it for references of the right type (`dl pick --type <type>`); when it does not, the skill uses Godly's current list and the sites named in `references/bar.md`. No screenshots of other people's sites ship in this plugin.

## Invocation

Claude Code commonly exposes skills as slash commands, for example `/frontend-design-director`. Codex supports explicit skill invocation with a dollar prefix, for example `$frontend-design-director`. You can also ask for the skill by name in plain language.
