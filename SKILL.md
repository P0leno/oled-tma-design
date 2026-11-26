---
name: sherdrop-tma-design
description: >-
  Complete design system, Quark 4-layer floating TabBar, shaders, Liquid Glass materials,
  scroll animations, icon sourcing, and component blueprints extracted from sher.wtf
  (Sherdrop), strivershop.ru (StriverAI Shop), and P0leno/quark. Use when building,
  styling, or cloning OLED-black Telegram Mini Apps, digital storefronts, scroll-blurred
  headers, stretching glass tab bars, Liquid Glass bottom sheets, or WebGL shaders.
---

# Sherdrop TMA Design System

Reproduce the **OLED-black + layered charcoal + Apple Liquid Glass + scroll-melted progressive blur + Quark 4-layer stretching TabBar** aesthetic and motion physics of `sher.wtf` and `strivershop.ru`.

## Core Visual, Icon & Motion Architecture

1. **True OLED `#000000` Canvas**: Force-override Telegram's `--tg-theme-bg-color` (`#212121`) with `#000000` (`--ui-bg: #000`, `--color-base: #000`). Step elevation strictly through dark surfaces and `4%–7%` white hairlines (`#000000` → `#121212`/`#151517` → `#141414` → `#232327` → `#252525`).
2. **Achromatic Hierarchy + Shine White CTAs**: Text uses `#ededed`/`#f3f3f3` and `#8c8c8c`/`#9a9a9a`. Primary in-app CTAs are `#f3f3f3` pills with `#111111` ink and `[data-shine="true"]` soft-light specular wave (`3s`). Reserve `#119af5` only for the external `Войти через Telegram` login button.
3. **Original Sherdrop Glass Dock + Stretch & Tint-Shift Physics** (in [resources/tokens.css](./resources/tokens.css)):
   - **Preserve the exact `sher.wtf` glass look**: `.tma-dock` centered floating pill (`#12121299`, `backdrop-filter: blur(12px)`, `border-top: 1px solid #ffffff0d`, `border-radius: 999px`, `--cw: min(92px, calc((100vw - 32px) / var(--n)))`, `--ch: 60px`, `[data-compact]` shrink to `46px` without labels, `#252525` resting plate). Do **not** add Quark's fade curtain or heavy `saturate(180%)` styling.
   - **Carry over only the stretching/drag animation + tint-shift under the pill**: when clicking or dragging across tabs (`onPointerDown/Move/Up`), `.tma-dock-plate.is-stretching` stretches (`scaleX(1.08) scaleY(0.95)`) over `0.42s cubic-bezier(0.32, 1.25, 0.5, 1)` and subtly shifts/brightens the tint under the pill (`rgba(255, 255, 255, 0.16)` + top specular edge `inset 0 1px 0 rgba(255, 255, 255, 0.2)`), smoothly settling back to `#252525` (`--ui-card-raised`) on release. Active icon lifts `scale(1.06) translateY(-1px)` + `HapticFeedback.selectionChanged()`.
4. **Icons, Stickers & Logo Placement** (full guide in [references/icons-and-assets.md](./references/icons-and-assets.md)):
   - **UI Chrome**: `lucide-react` (`1.75–2.2` stroke) + crisp `24×24` `currentColor` icons in dock.
   - **Expressive Tiles & Empty States**: Telegram `.tgs` / Lottie JSON (`lottie_light`) for category icons, empty-state stickers, Profile action pills, and level emblems.
   - **Brands**: Simple Icons SVGs inside `36–40px` tinted circles; **Banners**: 16:9 artwork run through `PaperTexture` WebGL2 shader.
   - **Logo Placement**: Login gate (`72px` centered above `h1`), `sher.wtf` header (`30×30` left of lowercase `h1`, clickable for `56+26` confetti burst), or `strivershop.ru` Hero card top-left wordmark (`About` uses centered `80×80` avatar).
5. **Scroll Blur, Profile Glows & Open/Close Physics** (in [resources/effects.css](./resources/effects.css) & [references/effects-and-shaders.md](./references/effects-and-shaders.md)):
   - **Scroll-Activated 8-Step Top Blur**: On `scrollY > 2` (rAF), `.tma-topblur` reveals 8 overlapping `12.5%` gradient-masked blur slices (`0.195313px` → `25px`) so Profile avatars, `.tma-profile-glow` (`#efb14633`), and cards melt cleanly behind the sticky header.
   - **Profile Hero**: Golden aura + floating halo badges (`3.6s` pulse, `4.2s ±3deg` bob, `3px` sparks) + `.tma-xp-fill` (`0.8s`) + spring copy-ID pill (`0.4s cubic-bezier(.34,1.56,.64,1)`), OR Striver's `scale(1.25) blur(44px)` user-avatar backdrop + 4 concentric gift stamp rings (`r: 84/128/172/216`).
   - **Open/Close Animations**: Full product sheets (`0.42s cubic-bezier(0.32, 0.72, 0, 1)` in / `cubic-bezier(0.4, 0, 0.2, 1)` out), compact sheets (`0.32s`), center dialogs (`0.22s` scale `0.96->1`), `linear()` CSS spring digit-roll (`0.28s`), blur-scale `::view-transition-*` (`0.2s`), and `0.36s` staged Voice Overlay exit.

## Implementation Workflow

1. **Load Stylesheets**: Import [resources/tokens.css](./resources/tokens.css) and [resources/effects.css](./resources/effects.css).
2. **Build Shell & Cards**: Follow [references/screens-and-components.md](./references/screens-and-components.md) for the Quark 4-layer dock, `2×2` `bg-tile` cards (`grid-rows-[52px_36px_auto]`, bottom stock bar, `[clip-path:inset(0_round_22px)]`), wide banners, `.st-list` grouped rows, `.rich-quote` striped callouts, and Profile Bento/Loyalty cards.
3. **Reference Starter**: Copy [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx) for working scroll-blur, Quark 4-layer stretching dock, digit-roll currency toggle, Profile halo/XP/ID morph, and `.rich-quote` open/close Product Sheet.
4. **Auth & API**: See [references/site-structure-and-api.md](./references/site-structure-and-api.md) (`Authorization: tma <initData>`).

## Anti-Patterns to Avoid

- Do **not** skip `--tg-theme-*` overrides or use an opaque header bar instead of the 8-step `.tma-topblur`.
- Do **not** omit sheet/dialog **close** animations (`animate-sheet-out` / `animate-product-out` / `tma-backdrop-out`) or dock `.is-stretching` physics.
- Do **not** mix random icon packs without separating `lucide-react` chrome, Simple Icons brands, and Lottie/TGS expressive stickers.
- Do **not** use `100vh` or omit `prefers-reduced-motion` / `[data-os="android"]` fallbacks.
