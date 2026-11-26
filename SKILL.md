---
name: sherdrop-tma-design
description: >-
  Complete design system, shaders, materials, scroll animations, and component blueprints
  extracted from sher.wtf (Sherdrop) and strivershop.ru (StriverAI Shop). Use when
  building, styling, or cloning OLED-black Telegram Mini Apps, digital storefronts,
  scroll-blurred headers, floating-dock navigation, Liquid Glass bottom sheets, WebGL
  gradient/orb/paper shaders, or high-contrast dark commerce UIs.
---

# Sherdrop TMA Design System

Reproduce the **OLED-black + layered charcoal + Apple Liquid Glass + scroll-melted progressive blur + WebGL shaders** aesthetic and motion physics of `sher.wtf` and `strivershop.ru`.

## Core Visual & Material DNA

1. **True OLED `#000000` Canvas**: Force-override Telegram's `--tg-theme-bg-color` (`#212121`) with `#000000` (`--ui-bg: #000`, `--color-base: #000`). Build depth via calibrated charcoal steps and hairline `4%–7%` white borders:
   - Canvas: `#000000` → Tile: `#151517` (`--color-tile`) / `#121212` (`--ui-card`) → Sheet: `#141414` (`--sheet-bg`) / `#09090a` (`--color-sheet`) → Surface/Input: `#232327` (`--color-surface`) → Raised Active: `#252525` (`--ui-card-raised`) / `#2c2c31`.
2. **Achromatic Hierarchy + White Pill CTAs**: Primary text `#ededed`/`#f3f3f3`, hints `#8c8c8c`/`#9a9a9a`. In-app primary CTAs are **bright white pills** (`#f3f3f3` bg, `#111111` ink) with `[data-shine="true"]` soft-light specular sweep (`3s`). Reserve `#119af5` solely for the external `Войти через Telegram` login button.
3. **Scroll-Activated 8-Step Progressive Top Blur & Liquid Glass** (see [resources/effects.css](./resources/effects.css)):
   - **Never put a hard solid bar on sticky headers**. On `scrollY > 2` (rAF-throttled), activate `.tma-topblur`: 8 overlapping `12.5%` gradient-masked `<i>` layers whose `backdrop-filter: blur()` doubles from `0.195313px` to `25px` (`0.16s ease-out`), melting scrolled Profile avatars, glows, and cards cleanly under the sticky title.
   - Translucent pills/sheets use a `1px` `mask-composite: exclude` specular border (`linear-gradient(8deg, #fff0 0%, #ffffffe6 35% 65%, #fff0 100%)` + `mix-blend-mode: overlay`) and `@supports (-apple-visual-effect: -apple-system-glass-material)`.
   - Disable `backdrop-filter` on `[data-os="android"]` nav bars (`#141416` solid).
4. **Profile Hero Glow, Blurred Backdrop & Halo Micro-Animations** (signature highlight of both apps):
   - **`sher.wtf` Profile**: Golden radial glow (`#efb14633` → `#efb1460f` → `#0000`, `420px` tall) behind the `104px` avatar, flanking floating gift badges with `3.6s` pulsing `--glow` halos + `4.2s` `±3deg` bob + `3px` twinkling star sparks (`3s`), frosted balance pill (`#ffffff1a`), `0.8s` XP bar, and `0.4s` spring-morphing green copy-ID pill (`cubic-bezier(.34,1.56,.64,1)`). As you scroll down, everything melts smoothly into the 8-step `.tma-topblur` header.
   - **`strivershop.ru` Profile**: User's own avatar stretched behind the header (`scale-125 blur-[44px] opacity-70`) fading into `#000` (or 4 concentric rings of masked gift pattern stamps `r: 84/128/172/216` with half-step offset + dynamic `setHeaderColor`), orbiting collectible gifts (`70ms` stagger), and a `2×2` Bento stats grid.
5. **Tactile Motion Curves & WebGL Shaders** (see [references/effects-and-shaders.md](./references/effects-and-shaders.md)):
   - **Dock active plate**: `0.42s cubic-bezier(0.32, 1.25, 0.5, 1)` spring overshoot.
   - **Product sheet**: `0.42s cubic-bezier(0.32, 0.72, 0, 1)` iOS sheet glide; **Topup popover**: `0.32s cubic-bezier(0.22, 1, 0.36, 1)` with `scale(0.5 -> 1)` + `blur(2px -> 0)`.
   - **Route View Transition**: `0.2s cubic-bezier(0.26, 0.08, 0.25, 1)` blur-scale crossfade.
   - **Split-word `<h1>`**: `0.4s cubic-bezier(0.23, 1, 0.32, 1)` staggered `translateY(6px)`.
   - **Shaders & Festive Layer**: Login `GrainGradient` (`["#bcd9ea", "#6ea8cc", "#2a3f4d"]`), `PaperTexture` 16:9 product photo shader, FBM watercolor Voice Orb GLSL, depth-layered falling snow (`z = random()**1.15`), 3D SVG snowcaps (`snowdust`), and `56+26` dual-wave confetti burst on brand mark tap.

## Implementation Workflow

1. **Import Tokens & Effects**: Load [resources/tokens.css](./resources/tokens.css) and [resources/effects.css](./resources/effects.css) first so Telegram theme variables are overridden and `.tma-topblur`, Liquid Glass, `.rich-quote`, halo/spark, and spring curves are ready.
2. **Build the Mobile Shell (`394×757` baseline, `100dvh`)**:
   - Sticky header (`56px`) backed by scroll-activated `.tma-topblur` (`scrollY > 2`), left brand mark (tappable confetti/snowball burst) + animated lowercase `<h1>`, right `$ | ₽` segmented toggle.
   - Floating bottom dock (`bottom: max(14px, env(safe-area-inset-bottom))`): unified 3-tab spring pill (`sher.wtf`) OR 3-tab pill + detached circular Profile button + `56×56` Voice Orb (`strivershop.ru`), with `110px` `.app-body` bottom clearance.
3. **Compose Screens & Interactive Flows**:
   - See [references/screens-and-components.md](./references/screens-and-components.md) for all screens (`Home Hero`, `2×2` tiles, `Accounts/SMS/AI/Mail`, `Product .rich-quote Sheet`, `Profile`, `Topup`, `Checker`, `Support`, `History`, `Claude API`, `AI Photo`, `Emoji Maker`, `Voice Overlay`).
   - Use [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx) as the working React + Tailwind v4 starter implementing Home, Profile (with scroll-activated 8-step blur, golden aura, halo gift badge, XP bar, and copy-ID spring), `.rich-quote` Product Sheet, and spring dock.
4. **Integrate Telegram `initData` Auth**: See [references/site-structure-and-api.md](./references/site-structure-and-api.md) (`Authorization: tma <initData>`).

## Anti-Patterns to Avoid

- Do **not** skip `--tg-theme-*` overrides (host `#212121` and `#8774e1` kill the OLED contrast).
- Do **not** use a solid/opaque sticky header background — use the 8-step `.tma-topblur` triggered on scroll.
- Do **not** build static dark cards without `active:scale-[0.97]`, `.tma-glass-border`, `[data-shine="true"]`, or spring dock motion.
- Do **not** use `100vh` or omit `prefers-reduced-motion` / `[data-os="android"]` fallbacks.
