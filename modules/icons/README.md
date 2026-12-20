# Najjar icons

One icon family for mohammadnajjar.com and web-development.ae. The same source lives in both repos under `modules/icons/`.

## Use

```tsx
import { Icon } from '@/modules/icons'
<Icon name="mail" size={20} />                 // decorative: aria-hidden
<Icon name="whatsapp" size={22} title="WhatsApp" /> // meaningful: role="img" + <title>
<Icon name="storefront" size={28} duotone />  // tile: turns on the accent fill layer

// Tree-shakeable per-icon components (use these in client components)
import { MailIcon } from '@/modules/icons'
<MailIcon size={20} />
```

- `size`: number (px) or any CSS length. Default `1em`, so inline icons follow the font size.
- `title`: makes the icon meaningful (`role="img"`, `<title>`). Without it the icon is `aria-hidden`.
- `duotone` / `accentOpacity`: show the accent fill layer. Its colour is `--ni-accent-color` (defaults to currentColor).
- `mirror`: directional icons (marked below) flip on `[dir=rtl]` pages automatically; pass `mirror={false}` when a parent already flips.
- CSS-only places: `<span class="ni-mask" style="--ni-src: var(--ni-check)">` or `mask: var(--ni-check)` in a `::before`.
- Tech and brand logos from Simple Icons: `<TechLogo src="/icons/laravel-FF2D20.svg" size={20} />` renders the official shape in one colour (`currentColor`) through a CSS mask.
- Arrows and checks inside translated strings: `<IconText text={t('cta')} />` swaps `→ ← ↗ ✓ ✕ ★` for icons.

## Grid and rules

- 24 x 24 grid, 2 px padding: nothing (stroke included) leaves the 2 to 22 live area.
- One stroke: 1.75, round caps, round joins. Never scale a stroke to fake a lighter weight.
- Corners: 2.5 outer, 1.5 inner. Small solid dots are about 1.1 radius.
- Colour: `currentColor` only. The optional accent layer is the same body shape filled and stays hidden (opacity 0) until a tile turns it on.
- Keylines: circle r = 9, square 18 x 18, portrait 14 x 18, landscape 18 x 14.
- No letters inside icons, front view, one metaphor per idea.
- Animations on icons use transform and opacity only and stop under `prefers-reduced-motion`.

## Add an icon

1. Add it to `icons.json` (shapes on the 24 grid, `"mirror": true` if it points somewhere).
2. `python <generate-icons skill>/scripts/validate.py modules/icons/icons.json`
3. `node modules/icons/scripts/build-icons.mjs` and copy the folder to the other repo so both stay identical.

## Sources and licences

Everything is drawn for this set on the 24 grid. Glyphs marked *Lucide basis* start from the geometry of the matching [Lucide](https://lucide.dev) icon (ISC licence, Copyright (c) Lucide Contributors), scaled by 0.89 into this live area and drawn at the set stroke. Brand glyphs (WhatsApp, LinkedIn, GitHub, Telegram, Facebook, X, Instagram) are simplified single-stroke versions of the official marks for contact links. Tech logos are the official Simple Icons paths (CC0) shown in one colour; the marks stay the property of their owners.

## Icons (92)

### ui

| name | label | notes |
|---|---|---|
| `arrow-right` | Arrow right | mirrors in RTL |
| `arrow-left` | Arrow left | mirrors in RTL |
| `arrow-up` | Arrow up |  |
| `arrow-down` | Arrow down |  |
| `arrow-up-right` | Arrow up right | mirrors in RTL |
| `chevron-right` | Chevron right | mirrors in RTL |
| `chevron-left` | Chevron left | mirrors in RTL |
| `chevron-down` | Chevron down |  |
| `chevron-up` | Chevron up |  |
| `check` | Check |  |
| `x` | Close |  |
| `plus` | Plus |  |
| `minus` | Minus |  |
| `menu` | Menu |  |
| `check-circle` | Check circle | accent layer |
| `x-circle` | X circle | accent layer |
| `info` | Info | accent layer |
| `external-link` | External link | mirrors in RTL |
| `download` | Download |  |
| `copy` | Copy | accent layer |
| `link` | Link |  |
| `search` | Search |  |
| `star` | Star | accent layer |
| `diamond` | Diamond | accent layer |
| `globe` | Globe / language |  |
| `home` | Home | accent layer |

### contact

| name | label | notes |
|---|---|---|
| `mail` | Mail | accent layer |
| `at` | At sign |  |
| `phone` | Phone |  |
| `chat` | Chat | accent layer |
| `chat-text` | Chat with text | accent layer |
| `chats` | Conversation | accent layer |
| `calendar` | Calendar | accent layer |
| `calendar-check` | Calendar check | accent layer |
| `clock` | Clock | accent layer |
| `timer` | Timer | accent layer |
| `map-pin` | Map pin | accent layer |
| `lightning` | Lightning | accent layer |
| `send` | Send | mirrors in RTL |

### brand

| name | label | notes |
|---|---|---|
| `whatsapp` | WhatsApp | accent layer |
| `linkedin` | LinkedIn | accent layer |
| `github` | GitHub | Lucide basis |
| `telegram` | Telegram | accent layer |
| `facebook` | Facebook | Lucide basis |
| `x-twitter` | X (Twitter) |  |
| `instagram` | Instagram |  |

### content

| name | label | notes |
|---|---|---|
| `tag` | Tag | accent layer |
| `article` | Article | accent layer |
| `document` | Document | accent layer |
| `invoice` | Invoice | accent layer |
| `wrench` | Wrench | Lucide basis |
| `scales` | Scales | Lucide basis |

### system

| name | label | notes |
|---|---|---|
| `tree-structure` | System structure | accent layer |
| `workflow` | Workflow | accent layer |
| `browser` | Browser | accent layer |
| `device-mobile` | Mobile | accent layer |
| `code` | Code |  |
| `brackets-curly` | Curly brackets |  |
| `database` | Database | accent layer |
| `cloud` | Cloud | Lucide basis, accent layer |
| `shield` | Shield | accent layer |
| `shield-check` | Shield check | accent layer |
| `lock` | Lock | accent layer |
| `chart` | Chart |  |
| `chart-bar` | Bar chart |  |
| `robot` | AI assistant | accent layer |
| `sparkle` | Sparkle | accent layer |
| `layers` | Layers | accent layer |
| `plug` | Integration | accent layer |
| `api` | API | accent layer |
| `webhook` | Webhook |  |
| `git-branch` | Git branch |  |
| `flask` | Flask | accent layer |
| `test-tube` | Test tube | accent layer |
| `infinity` | Infinity |  |
| `queue` | Queue | mirrors in RTL, accent layer |
| `settings` | Settings | Lucide basis |
| `users` | Team |  |
| `user` | Person |  |
| `rocket` | Rocket | Lucide basis |
| `briefcase` | Briefcase | accent layer |
| `list-checks` | Checklist |  |

### sector

| name | label | notes |
|---|---|---|
| `storefront` | Storefront | Lucide basis, accent layer |
| `truck` | Truck | Lucide basis, accent layer |
| `first-aid` | First aid | Lucide basis, accent layer |
| `buildings` | Buildings | Lucide basis, accent layer |
| `building` | Building | accent layer |
| `currency` | Currency | accent layer |
| `address-book` | Address book | accent layer |
| `graduation-cap` | Graduation cap | Lucide basis, accent layer |
| `recycle` | Recycle | Lucide basis |
| `leaf` | Leaf | accent layer |

