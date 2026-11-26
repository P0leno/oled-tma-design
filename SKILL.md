---
name: sherdrop-tma-design
description: >-
  Design system, layout architecture, and component blueprint extracted from sher.wtf
  (Sherdrop) and the shared Tailwind v4 dark-commerce token system of strivershop.ru.
  Use when building, styling, or cloning OLED-black Telegram Mini Apps, digital goods
  storefronts, mobile-first crypto/bot shops, floating-dock navigation, bottom-sheet
  checkout flows, or dark glassmorphic service grids.
---

# Sherdrop TMA Design System

Reproduce the **OLED-black + layered charcoal + high-contrast white pill CTA** visual language of `sher.wtf` (and the shared `.sv` Tailwind v4 token palette used in `strivershop.ru`).

## Core Visual DNA

1. **True OLED `#000000` Canvas**: Always force-override Telegram's injected `--tg-theme-bg-color` (`#212121`) with `#000000` (`--ui-bg: #000`, `--color-base: #000`). Use elevated charcoal steps instead of drop shadows to define hierarchy:
   - Base canvas: `#000000`
   - Tile / default card: `#121212` (`--ui-card`) / `#151517` (`--color-tile`)
   - Modal sheet: `#141414` (`--sheet-bg`) / `#09090a` (`--color-sheet`)
   - Sheet card / grouped row: `#1f1f1f` (`--sheet-card`) / `#232327` (`--color-surface`)
   - Raised pill / active segment: `#252525` (`--ui-card-raised`) / `#2c2c31` (`--color-surface-2`)
2. **Achromatic Hierarchy + High-Contrast White CTAs**: Primary text is `#ededed` / `#f3f3f3`, muted hints `#8c8c8c` / `#9a9a9a`. Primary action buttons inside the app are **bright white pills** (`#f3f3f3` / `#ffffff`) with dark ink (`#111111`), never generic Telegram blue or purple. Reserve `#119af5` solely for the external `Войти через Telegram` login button.
3. **Hairline Borders Over Heavy Shadows**: Separate dark cards using `1px` borders at `4%–7%` white opacity (`#ffffff0d` / `#ffffff12`), reserving shadows (`--shadow-card`, `--shadow-nav`) for floating surfaces and photo cards.
4. **Compact Mobile-First Shell (`394px` reference)**:
   - Sticky header (`56px`), `16px` horizontal page padding (`--side-padding`), `10px` grid gaps (`gap-2.5`).
   - `100dvh` shell height (`--shell-height`) with `env(safe-area-inset-top)` and `110px + env(safe-area-inset-bottom)` body clearance so content clears the floating dock.
5. **Tactile Motion & Micro-Details**:
   - Floating bottom dock (`border-radius: 999px`, `backdrop-filter: blur(12px)`) with a spring-sliding active pill (`cubic-bezier(.32, 1.25, .5, 1)`, `0.42s`).
   - Bottom modal sheets sliding in with `0.32s cubic-bezier(.22, 1, .36, 1)`, top drag handle (`36×4px`), and circular `×` dismiss button.
   - Android performance fallback: disable `backdrop-filter` on `[data-os="android"]` nav bars and use solid `#141416`.

## Implementation Workflow

1. **Apply Base Tokens**: Start from [resources/tokens.css](./resources/tokens.css) and override Telegram WebApp theme CSS variables in `:root` so host theme colors never bleed into the OLED palette.
2. **Build the App Shell**:
   - Sticky `.app-head` (`56px`) with compact brand mark + lowercase bold `h1` (`clamp(22px, 7vw, 28px)`, `letter-spacing: -0.02em`) + right-aligned segmented currency/mode pill (`$ | ₽`) — or full-bleed wallpaper hero card at top (Striver Shop variant).
   - Floating bottom dock (`position: fixed`, `bottom: max(14px, env(safe-area-inset-bottom))`): either a unified 3-tab pill (`284px` wide) with sliding active plate, or a 3-tab pill (`Товары | Покупки | О шопе`) paired with a detached circular `Профиль` button on the right (and optional `56×56` floating Voice/AI orb above it).
3. **Compose Screen Archetypes** (see [references/screens-and-components.md](./references/screens-and-components.md)):
   - **Home**: `196px` `rounded-[28px]` wallpaper hero balance card (`200deg` dark scrim gradient, top-right circular utility buttons, bottom-left balance + `+` pill) → `2×2` category/product grid (`rounded-[22px]`, `grid-rows-[58px_36px_auto]`, `[clip-path:inset(0_round_22px)]`, `active:scale-[0.97]`, icon top-left, optional `NEW` pill top-right, title, `от X ₽` + stock count + bottom hairline/amber stock bar) → full-width utility/category banners (`→`).
   - **Catalog Subviews & Rich Product Sheets**: Top segmented tabs + pill search bar → either grouped rows or 2-column service tiles. Product detail sheets use a 16:9 paper-textured header image, `.rich-quote` diagonal-stripe info callouts, interactive tool/model/style selectors, and a sticky bottom bar (`- 1 +` stepper | white pill CTA | circular share button).
   - **Profile & Topup**: Centered avatar (with optional soft radial dark-blue backdrop glow), balance pill, dual action pills (`Пополнить | Поддержка` or `Передать`), either a Loyalty XP card or a `2×2` Bento stats grid (`Покупок`, `Потрачено`, `С нами`, `ID` copy), and grouped menu/referral rows.
   - **Empty States & Utility Views**: Centered animated/vector sticker (`96–150px`) + muted 1-line caption (or `Советуем начать с` featured grid below).
4. **Reference Details**:
   - Exact CSS variables, shaders, progressive top-blur, and animations: [references/tokens-and-motion.md](./references/tokens-and-motion.md)
   - Screen-by-screen specs & measurements: [references/screens-and-components.md](./references/screens-and-components.md)
   - Extracted routes & Telegram `initData` API patterns: [references/site-structure-and-api.md](./references/site-structure-and-api.md)
   - Starter React + Tailwind v4 showcase component: [examples/TmaStorefrontDemo.tsx](./examples/TmaStorefrontDemo.tsx)

## Anti-Patterns to Avoid

- Do **not** leave `--tg-theme-bg-color` un-overridden (Telegram Desktop/Web injects `#212121` and `#8774e1`, washing out the obsidian contrast).
- Do **not** use `100vh`; always use `100dvh` with safe-area bottom clearance (`110px`) when a floating dock is present.
- Do **not** add gradients, multi-line descriptions, or action buttons inside `2×2` category cards—keep them strictly to icon, badge, title, `от price`, stock count, and bottom hairline.
- Do **not** omit `@media (prefers-reduced-motion: reduce)` guards on ambient canvas/twinkle/sheet animations.

## Verification Checklist

- [ ] Test at `394×757` mobile viewport: home screen fits cleanly above the floating dock with crisp `16px` outer margins and `10px` grid gutters.
- [ ] Verify contrast: `#ededed`/`#f3f3f3` text on `#000`/`#121212`/`#151517` cards, `#111111` text on `#f3f3f3`/`#ffffff` pill CTAs.
- [ ] Verify bottom sheets (`Topup`, `Product`) dim backdrop (`#0000008c`), align `×` button top-right, and keep CTA reachable above mobile safe-area inset.
- [ ] Check reduced-motion and Android non-blur fallback (`[data-os="android"]`).
