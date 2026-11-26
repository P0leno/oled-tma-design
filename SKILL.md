---
name: sherdrop-tma-design
description: >-
  Complete design system, shaders, materials, animations, and component blueprints
  extracted from sher.wtf (Sherdrop) and strivershop.ru (StriverAI Shop). Use when
  building, styling, or cloning OLED-black Telegram Mini Apps, digital storefronts,
  floating-dock navigation, Liquid Glass bottom sheets, WebGL gradient/orb shaders,
  paper-textured cards, or high-contrast dark commerce UIs.
---

# Sherdrop TMA Design System

Reproduce the **OLED-black + layered charcoal + Apple Liquid Glass + high-contrast white CTA** aesthetic, physical motion curves, and WebGL/canvas effects of `sher.wtf` and `strivershop.ru`.

## Core Visual & Material DNA

1. **True OLED `#000000` Canvas**: Force-override Telegram's injected `--tg-theme-bg-color` (`#212121`) with `#000000` (`--ui-bg: #000`, `--color-base: #000`). Build depth strictly through calibrated dark steps and hairline borders (`#ffffff0d` / `#ffffff12`):
   - Canvas: `#000000` → Tile: `#151517` (`--color-tile`) / `#121212` (`--ui-card`) → Sheet: `#141414` (`--sheet-bg`) / `#09090a` (`--color-sheet`) → Surface/Input: `#232327` (`--color-surface`) → Raised Active: `#252525` (`--ui-card-raised`) / `#2c2c31`.
2. **Achromatic Hierarchy + White Pill CTAs**: Primary text `#ededed`/`#f3f3f3`, hints `#8c8c8c`/`#9a9a9a`. Inside the app, primary CTAs are **pure light pills** (`#f3f3f3` bg, `#111111` ink) — never generic Telegram blue or purple. Reserve `#119af5` only for the external `Войти через Telegram` login button.
3. **Liquid Glass, Specular Borders & Progressive Top Blur** (see [resources/effects.css](./resources/effects.css)):
   - Translucent pills/sheets use a `1px` `mask-composite: exclude` specular border (`linear-gradient(8deg, #fff0 0%, #ffffffe6 35% 65%, #fff0 100%)` + `mix-blend-mode: overlay`) and `@supports (-apple-visual-effect: -apple-system-glass-material)`.
   - Sticky headers fade smoothly into content via an **8-step progressive `backdrop-filter` mask** (`0.195px` doubling to `25px`) rather than a hard header bar line.
   - Disable `backdrop-filter` on `[data-os="android"]` nav bars (`#141416` solid) to prevent frame drops.
4. **Signature Motion & Tactile Physics** (never flat CSS `ease` defaults):
   - **Floating dock plate**: `0.42s cubic-bezier(0.32, 1.25, 0.5, 1)` spring overshoot.
   - **Full-height product sheet**: `0.42s cubic-bezier(0.32, 0.72, 0, 1)` iOS sheet glide.
   - **Popover/Topup modal**: `0.32s cubic-bezier(0.22, 1, 0.36, 1)` combining `translateY` + `scale(0.5 -> 1)` + `blur(2px -> 0)`.
   - **Route View Transition**: `0.2s cubic-bezier(0.26, 0.08, 0.25, 1)` blur-scale crossfade (`blur(2px)` + `scale(0.99 -> 1 -> 1.02)`).
   - **Tile press**: `active:scale-[0.97]` clipped via `[clip-path:inset(0_round_22px)]`.
   - **CTA Shine**: `[data-shine="true"]` soft-light specular sweep (`3s`) across featured action pills.
5. **Atmospheric & WebGL Effects** (see [references/effects-and-shaders.md](./references/effects-and-shaders.md)):
   - **Login Ambient Wave**: Bottom `30vh` WebGL `GrainGradient` (`["#bcd9ea", "#6ea8cc", "#2a3f4d"]`, `softness: 0.7`, `noise: 0.5`, `opacity: 0.26`, vertical alpha mask).
   - **Paper Texture Photos**: Offscreen WebGL2 `PaperTexture` shader pass (`u_folds: 0.5`, `u_wrinkles: 1`, `u_drops: 0.4`, `u_edgeFeather: 0.45`) on 16:9 product banners.
   - **Voice Orb**: 5-octave FBM watercolor cloud GLSL shader inside a circular canvas (`top: 0.58`, `bottom: 0.81`, `cloud: 0.93`).
   - **Profile Badge Halo**: Radial `--glow` pulse (`3.6s`) + floating bob (`4.2s`, `±3deg`) + `3px` twinkling star sparks (`3s`).
   - **Seasonal Snow & Confetti**: Depth-layered snow canvas (`z = random()**1.15`, `size = 1.8 + z*z*12`), 3D SVG snowcaps (`#06101e` shadow), and radial confetti burst on brand mark tap.

## Implementation Workflow

1. **Import Tokens & Effects**: Load [resources/tokens.css](./resources/tokens.css) and [resources/effects.css](./resources/effects.css) into your global stylesheet so Telegram's theme variables are overridden and all glass/blur/motion primitives are available.
2. **Build the Mobile Shell (`394×757` baseline, `100dvh`)**:
   - Sticky header (`56px`) backed by `.tma-topblur` (8 `<i>` blur layers), left brand mark + split-word animated lowercase `<h1>` (`каталог`), right `$ | ₽` segmented toggle.
   - Floating bottom dock (`bottom: max(14px, env(safe-area-inset-bottom))`): either a unified 3-tab pill (`284px`) with sliding spring plate, or a 3-tab pill + detached circular Profile button + floating `56×56` Voice Orb (`app-body` reserves `110px` bottom clearance).
3. **Compose Screens & Components**:
   - Follow [references/screens-and-components.md](./references/screens-and-components.md) for Home Hero (`196px`, `rounded-[28px]`, `200deg` scrim), `2×2` `bg-tile` grids (`grid-rows-[58px_36px_auto]`, bottom stock bar), `.rich-quote` diagonal-stripe info blocks, sticky checkout bar (`- 1 +` | white CTA | share), Profile Bento `2×2`, and interactive tool sheets (`Claude`, `AI Photo`, `Emoji Maker`).
   - Use [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx) as a working React + Tailwind v4 starter with progressive blur, spring dock, and interactive `.rich-quote` product sheet.
4. **Integrate Telegram `initData` Auth** (if connecting a backend): See [references/site-structure-and-api.md](./references/site-structure-and-api.md) (`Authorization: tma <initData>`).

## Anti-Patterns to Avoid

- Do **not** skip `--tg-theme-*` overrides (host `#212121` and `#8774e1` instantly ruin the obsidian look).
- Do **not** build static dark Tailwind cards without `active:scale-[0.97]`, `.tma-topblur`, specular borders, or spring dock motion — those micro-details are what separate this system from generic dark mode.
- Do **not** use `100vh` or omit `prefers-reduced-motion` / `[data-os="android"]` fallbacks.
