<div align="center">

# 🌑 oled-tma-design

**OLED dark-commerce design system, variations and commands for Telegram Mini Apps**

[![Skill](https://img.shields.io/badge/Agent_Skill-SKILL.md-000000?style=flat-square&logo=markdown&logoColor=white)](./SKILL.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-252525?style=flat-square)](./LICENSE)

<img src="./assets/palette-and-components.svg" alt="OLED TMA Design System" width="880" />

</div>

---

## Variations

| Variation | Dock | Profile | Cards & screens |
|---|---|---|---|
| **`commerce`** *(default)* | `3+1`: frosted pill (`#18181bd1`, `blur(24px)`) + detached circular Profile button + optional Voice Orb | Blurred avatar backdrop or concentric gift rings + `2×2` Bento | Hero card, `2×2` `bg-tile` grid, `.rich-quote` sheet with `- 1 +` stepper |
| **`minimal`** | Unified labeled 3-tab pill (`#12121299`, `blur(12px)`, `#252525` plate) | Golden glow + halo badges + Loyalty XP + scroll blur | Sticky header, tier chips, `linear()` digit-roll topup |
| **`winter`** / **`clean`** | 3D `snowdust` caps + snowfall | Orbiting gifts | Confetti burst |

## Commands

`scaffold` · `dock` · `catalog` · `product [standard|api|aiphoto|maker]` · `profile` · `topup` · `effects [shaders|snow|voice|blur]` · `audit` — see [`references/commands.md`](./references/commands.md).

## Install

```bash
git clone https://github.com/P0leno/oled-tma-design.git ~/.gemini/config/skills/oled-tma-design
```

## Structure

| File | Purpose |
|---|---|
| [`SKILL.md`](./SKILL.md) | Entry: variations, commands, rules |
| [`references/commands.md`](./references/commands.md) | Command playbooks |
| [`references/screens-and-components.md`](./references/screens-and-components.md) | Dock, glass and card anatomy |
| [`references/effects-and-shaders.md`](./references/effects-and-shaders.md) | Open/close physics, scroll blur, GLSL |
| [`references/icons-and-assets.md`](./references/icons-and-assets.md) | Icon sourcing, logo placement |
| [`references/tokens-and-motion.md`](./references/tokens-and-motion.md) | Tokens & typography |
| [`references/site-structure-and-api.md`](./references/site-structure-and-api.md) | Routes & `initData` auth pattern |
| [`resources/tokens.css`](./resources/tokens.css) | Tokens + both docks |
| [`resources/cards-and-glass.css`](./resources/cards-and-glass.css) | Glass & card styles |
| [`resources/effects.css`](./resources/effects.css) | Blur, animations, shine |
| [`examples/TmaStorefrontDemo.tsx`](./examples/TmaStorefrontDemo.tsx) | React demo |

## License

[MIT](./LICENSE)
