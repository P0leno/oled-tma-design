---
name: oled-tma-design
description: >-
  Complete OLED dark-commerce design system, variations, and command playbooks for
  Telegram Mini Apps. Features a 3+1 detached-profile dock and unified glass dock
  variations, Liquid Glass bottom sheets, PaperTexture cards, Bento profiles,
  scroll-activated 8-step top blur, and WebGL shaders.
---

# OLED TMA Commerce Design System

Modular **OLED `#000000`** dark-commerce design system for Telegram Mini Apps and mobile digital storefronts: `#151517` `bg-tile` grids, `3+1` detached-profile floating dock, `.rich-quote` striped product sheets, blurred-avatar / concentric-pattern Profile hero, `2×2` Bento stats, scroll-activated 8-step `.tma-topblur`, and WebGL shaders.

## Variations (Pick One or Combine)

| Mode Flag | Base Look & Behavior |
|---|---|
| **`commerce`** *(Default)* | `3+1` glass dock (`Товары · Покупки · О шопе` frosted pill `#18181bd1` + detached circular `Профиль` + optional Voice Orb), Hero wordmark card, `2×2` `bg-tile` cards (`NEW`, amber stock bar, corner stickers), `.rich-quote` sheets with `- 1 +` stepper, blurred avatar / concentric gift ring Profile + `2×2` Bento stats. |
| **`minimal`** | Unified 3-tab labeled pill dock (`#12121299`, `#252525` plate), sticky `56px` `.app-head` with clickable confetti mark & `$ \| ₽` switch, scroll-activated 8-step `.tma-topblur`, Loyalty XP card, golden `#efb14633` Profile glow, `linear()` digit-roll Topup sheet. |
| **`winter`** / **`clean`** | Enables/disables 3D SVG `snowdust` caps on dock/cards, depth-layered falling snow (`z = random()**1.15`), and brand confetti bursts. |

## Commands (Routing)

When the user specifies a command (or clearly asks for one of these scopes), load [references/commands.md](./references/commands.md) and execute its exact playbook:

| Command | Scope | Deliverable |
|---|---|---|
| `scaffold [commerce\|minimal]` | Setup shell | Overrides `--tg-theme-*`, sets `100dvh` + `110px` bottom clearance, imports `tokens.css`, `cards-and-glass.css` & `effects.css`. |
| `dock [commerce\|minimal]` | Bottom navigation | `3+1` frosted dock (`scale(0.84)` compact, pointer scrub, `scale(0.92)` press) or unified labeled pill (`46px` compact). |
| `catalog` | Home & grids | `196px` wallpaper Hero balance card + `2×2` `bg-tile` cards (`[clip-path:inset(0_round_22px)]`, stock bar) + wide banners. |
| `product [standard\|api\|aiphoto\|maker]` | Detail sheets | `.rich-quote` sheet (`0.42s cubic-bezier(.32,.72,0,1)` open/close), `PaperTexture` banner, `- 1 +` stepper, or interactive tool UIs. |
| `profile [commerce\|minimal]` | Profile screen | Blurred avatar backdrop + concentric gift rings + `2×2` Bento stats (or golden glow + XP + `.tma-topblur`). |
| `topup [commerce\|minimal]` | Balance topup | Full-screen `0 ₽` + presets + `СБП/Crypto` (`commerce`) OR `$` modal with `linear()` digit-roll (`minimal`). |
| `effects [shaders\|snow\|voice\|blur]` | Visual polish | `PaperTexture`, FBM Voice Orb GLSL, `GrainGradient`, 8-step `.tma-topblur`, `snowdust` drifts, confetti. |
| `audit` | Verification | Checks OLED overrides, `[data-os="android"]` no-blur fallback, `prefers-reduced-motion`, and `394×757` viewport. |

*(No command given? Default to `commerce` using [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx) as the reference blueprint.)*

## Core Non-Negotiable Rules

1. **Force-Override Telegram Theme Vars**: Always override `--tg-theme-bg-color` (`#212121`) and `--tg-theme-button-color` (`#8774e1`) in `:root` with `#000000` and `#f3f3f3`/`#111111` ([resources/tokens.css](./resources/tokens.css)), and import 1-to-1 glass & card classes from [resources/cards-and-glass.css](./resources/cards-and-glass.css).
2. **Real Motion, Not Static CSS**: Every sheet needs **both** open and close transitions (`animate-product-in`/`out`, `animate-sheet-in`/`out`, `tma-backdrop-in`/`out`), every dock pill needs pointer-drag + `scale(0.92)` press physics, and sticky scrolling needs the 8-step `.tma-topblur` (`scrollY > 2`).
3. **Strict Icon Sourcing**: Follow [references/icons-and-assets.md](./references/icons-and-assets.md) (`lucide-react` for UI chrome, Simple Icons in soft circles for brands, Lottie/TGS for stickers/empty states, `PaperTexture` for 16:9 product banners).

## Deep References

- Commands & variation playbooks: [references/commands.md](./references/commands.md)
- Effects, open/close physics, Profile scroll blur & GLSL shaders: [references/effects-and-shaders.md](./references/effects-and-shaders.md)
- Screen & card anatomy (`2×2` tiles, `.rich-quote`, Bento, tool sheets): [references/screens-and-components.md](./references/screens-and-components.md)
- Icon sourcing & logo placement: [references/icons-and-assets.md](./references/icons-and-assets.md)
- Tokens, 1-to-1 glass & cards CSS: [references/tokens-and-motion.md](./references/tokens-and-motion.md) · [resources/tokens.css](./resources/tokens.css) · [resources/cards-and-glass.css](./resources/cards-and-glass.css) · [resources/effects.css](./resources/effects.css)
- Routes & Telegram `initData` API patterns: [references/site-structure-and-api.md](./references/site-structure-and-api.md)
- Working dual-variation React demo: [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx)
