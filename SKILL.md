---
name: sherdrop-tma-design
description: >-
  Complete OLED dark-commerce design system, variations, and command playbooks based
  primarily on strivershop.ru (StriverAI Shop) with sher.wtf (Sherdrop) and stretch-glass
  tab bar physics. Use when building, styling, or cloning OLED-black Telegram Mini Apps,
  digital storefronts, 3+1 or unified floating docks, Liquid Glass bottom sheets,
  PaperTexture cards, Bento profiles, or WebGL shaders.
---

# Striver & Sherdrop TMA Design System

Primary aesthetic is **`strivershop.ru` (StriverAI Shop)** — OLED `#000000` canvas, `#151517` `bg-tile` grids, `3+1` detached-profile floating dock, `.rich-quote` striped product sheets, blurred-avatar / concentric-pattern Profile hero, `2×2` Bento stats, and `PaperTexture` banners — paired with **`sher.wtf` (Sherdrop)** variations (scroll-activated 8-step `.tma-topblur`, Loyalty XP card, golden glow, `GrainGradient` login) and **stretch + tint-shift pill motion**.

## Variations (Pick One or Combine)

| Mode Flag | Base Look & Behavior |
|---|---|
| **`striver`** *(Default)* | StriverAI Shop: `3+1` dock (`Товары · Покупки · О шопе` frosted pill + detached circular `Профиль` + optional Voice Orb), Hero wordmark card, `2×2` `bg-tile` cards (`NEW`, amber stock bar, corner stickers), `.rich-quote` sheets with `- 1 +` stepper, blurred avatar / concentric gift ring Profile + `2×2` Bento stats. |
| **`sherdrop`** | Sherdrop (`sher.wtf`): Unified 3-tab labeled pill dock (`#12121299`), sticky `56px` `.app-head` with clickable confetti mark & `$ \| ₽` switch, scroll-activated 8-step `.tma-topblur`, Loyalty XP card, golden `#efb14633` Profile glow, `linear()` digit-roll Topup sheet. |
| **`quark-motion`** *(Add-on)* | Adds `.is-stretching` (`scaleX(1.08) scaleY(0.95)`) + subtle brightening tint under the active pill while sliding/dragging (`rgba(255,255,255,0.16)`), keeping the original dock glass look. |
| **`winter`** / **`clean`** | Enables/disables 3D SVG `snowdust` caps on dock/cards, depth-layered falling snow (`z = random()**1.15`), and brand confetti bursts. |

## Commands (Routing)

When the user specifies a command (or clearly asks for one of these scopes), load [references/commands.md](./references/commands.md) and execute its exact playbook:

| Command | Scope | Deliverable |
|---|---|---|
| `scaffold [striver\|sherdrop]` | Setup shell | Overrides `--tg-theme-*`, sets `100dvh` + `110px` bottom clearance, imports `tokens.css` & `effects.css`. |
| `dock [striver\|sherdrop] [+quark-motion]` | Bottom navigation | `3+1` Striver dock (`scale(0.84)` compact) or unified Sherdrop pill, with drag scrubbing, stretch & pill tint-shift. |
| `catalog` | Home & grids | `196px` wallpaper Hero balance card + `2×2` `bg-tile` cards (`[clip-path:inset(0_round_22px)]`, stock bar) + wide banners. |
| `product [standard\|claude\|aiphoto\|maker]` | Detail sheets | `.rich-quote` sheet (`0.42s cubic-bezier(.32,.72,0,1)` open/close), `PaperTexture` banner, `- 1 +` stepper, or AI/Claude/Maker UI. |
| `profile [striver\|sherdrop]` | Profile screen | Blurred avatar backdrop + concentric gift rings + `2×2` Bento stats (or Sherdrop golden glow + XP + `.tma-topblur`). |
| `topup [striver\|sherdrop]` | Balance topup | Full-screen `0 ₽` + presets + `СБП/Crypto/CryptoBot` (Striver) OR `$` modal with `linear()` digit-roll (Sherdrop). |
| `effects [shaders\|snow\|voice\|blur]` | Visual polish | `PaperTexture`, FBM Voice Orb GLSL, `GrainGradient`, 8-step `.tma-topblur`, `snowdust` drifts, confetti. |
| `audit` | Verification | Checks OLED overrides, `[data-os="android"]` no-blur fallback, `prefers-reduced-motion`, and `394×757` viewport. |

*(No command given? Default to `striver` + `quark-motion` using [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx) as the reference blueprint.)*

## Core Non-Negotiable Rules

1. **Force-Override Telegram Theme Vars**: Always override `--tg-theme-bg-color` (`#212121`) and `--tg-theme-button-color` (`#8774e1`) in `:root` with `#000000` and `#f3f3f3`/`#111111` ([resources/tokens.css](./resources/tokens.css)), and import 1-to-1 glass & card classes from [resources/cards-and-glass.css](./resources/cards-and-glass.css).
2. **Real Motion, Not Static CSS**: Every sheet needs **both** open and close transitions (`animate-product-in`/`out`, `animate-sheet-in`/`out`, `tma-backdrop-in`/`out`), every dock pill needs pointer-drag + `.is-stretching` + tint-shift, and sticky scrolling needs the 8-step `.tma-topblur` (`scrollY > 2`).
3. **Strict Icon Sourcing**: Follow [references/icons-and-assets.md](./references/icons-and-assets.md) (`lucide-react` for UI chrome, Simple Icons in soft circles for brands, Lottie/TGS for stickers/empty states, `PaperTexture` for 16:9 product banners).

## Deep References

- Commands & variation playbooks: [references/commands.md](./references/commands.md)
- Effects, open/close physics, Profile scroll blur & GLSL shaders: [references/effects-and-shaders.md](./references/effects-and-shaders.md)
- Screen & card anatomy (`2×2` tiles, `.rich-quote`, Bento, tool sheets): [references/screens-and-components.md](./references/screens-and-components.md)
- Icon sourcing & logo placement: [references/icons-and-assets.md](./references/icons-and-assets.md)
- Tokens, 1-to-1 glass & cards CSS: [references/tokens-and-motion.md](./references/tokens-and-motion.md) · [resources/tokens.css](./resources/tokens.css) · [resources/cards-and-glass.css](./resources/cards-and-glass.css) · [resources/effects.css](./resources/effects.css)
- Routes & Telegram `initData` API schemas: [references/site-structure-and-api.md](./references/site-structure-and-api.md)
- Working dual-variation React demo: [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx)
