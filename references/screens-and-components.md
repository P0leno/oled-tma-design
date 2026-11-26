# Screens, Variations & 1-to-1 Card Anatomy (`394×757`)

**Default: `commerce` (`3+1` dock, Bento profile, `.rich-quote` sheets)** · **Secondary: `minimal` (unified dock, Loyalty XP, golden glow)**

---

## 1. Bottom Dock Variations

### A. `commerce` *(Default — 3+1 Glass Dock + Voice Orb)*
- Container `.tma-dock-3p1-wrap` (`px-5 pb-[calc(var(--safe-bottom)+12px)]`), row `.tma-dock-3p1-row` (`max-w-sm`, `gap-2`).
- Left `flex-1` pill `.tma-dock-3p1-pill`: frosted `#18181bd1` + `backdrop-filter: blur(24px)` + `1px solid rgba(255,255,255,0.035)` + `--shadow-nav`; optional 3D `snowdust` drifts on top.
  - 3 icon-only tabs (`Товары`, `Покупки`, `О шопе`, `h-14`, `27px` icons), pointer scrubbing (`onPointerDown/Move/Up`), sliding `.tma-dock-3p1-selector` (`420ms cubic-bezier(0.22, 1, 0.36, 1)`, `0ms` while dragging) with `#ffffff12` inner pill that squishes `scale(0.92)` on press.
- Right detached circular `Профиль` button `.tma-dock-3p1-profile` (`64×64`) on the same frosted surface.
- On scroll the whole row scales to `0.84` (`380ms cubic-bezier(0.22, 1, 0.36, 1)`, `transform-origin: 50% 100%`).
- Optional floating `56×56` Voice Orb above the Profile button on Home.

### B. `minimal` *(Unified 3-Tab Glass Pill)*
- `.tma-dock-bar`: `#12121299`, `backdrop-filter: blur(12px)`, `border-top: 1px solid #ffffff0d`, `--cw: min(92px, …)`, `--ch: 60px`, labeled tabs; `[data-compact="true"]` → `46px`, labels hidden.
- Resting plate `#252525` sliding with `0.42s cubic-bezier(0.32, 1.25, 0.5, 1)`.

---

## 2. 1-to-1 Glass Surfaces & Cards (verbatim CSS in `resources/cards-and-glass.css`)

### Glass
- **Hero glass buttons `.tma-hero-glass-btn`**: `26×26`, `rounded-full`, `border: 1px solid rgba(255,255,255,0.04)`, `bg rgba(255,255,255,0.05)`, `color rgba(255,255,255,0.75)`, `blur(12px)`, `active:scale(0.9)`. `+` variant: border `0.06`, bg `0.08`, color `#fff`.
- **Frosted pill `.tma-frosted-pill`**: `32px` high, `px-4 pr-3`, `rgba(255,255,255,0.08)` (`0.14` on media), `blur(12px)`, `active:scale(0.95)`.
- **Liquid button `.tma-liquid-btn`**: `44×44`, `rounded-[22px]`, `blur(8px)`, `box-shadow: 0 0 10px #0000001a`, native `-apple-system-glass-material` when supported.
- **Specular ring `.tma-glass-border`**: `1px` `mask-composite: exclude`, `linear-gradient(8deg, #fff0 0%, #ffffffe6 35% 65%, #fff0 100%)`, `mix-blend-mode: overlay`.
- **Sheet overlay `.tma-sheet-overlay`**: `#0000008c` + `blur(6px)`, `z-index: 1000`.

### Cards
- **Hero `.tma-hero-card`**: `196px`, `rounded-[28px]`, `#232327`, `--shadow-card`; scrim `linear-gradient(200deg, #0000000d 0%, #00000040 45%, #000000b8 100%)`; `--hero-shine`.
- **Icon spotlight `.tma-spot`**: `58×58` on tiles / `46×46` on method rows, `--spot-bg: radial-gradient(closest-side, #ffffff1c, #ffffff08 60%, transparent)`.
- **`2×2` tile `.tma-tile-card`**: `grid-rows 58px 36px auto`, `row-gap 10px`, `p-3`, `rounded-[22px]`, `#151517`, `clip-path: inset(0 round 22px)`, `active:scale(0.97)`.
  - `NEW` `.tma-badge-new`: `top-3 right-3`, `rgba(255,255,255,0.08)`, `px-2.5 py-[3px]`, `11.5px/16px` bold.
  - Title `.tma-tile-title`: 2-line clamp, `18px` line-height, weight 500.
  - Price `.tma-tile-price`: `от` `13px` dim + value `17px`/`19px` semibold `-0.02em` tabular + `₽` `13px` dim; sold-out `#616161`; stock right (`4 шт` `#f5a623`, `∞` `#616161`); `2px` bottom bar `#303036`.
- **`.st-card` / `.st-card.wide`** (minimal): `min-height 148px`, `p-18px`, `rounded-[22px]`, `#121212`, `gap 22px`; wide = row, `grid-column: 1/-1`, `padding 16px 20px`; `.st-go` pill `#ffffff14`.
- **Bento `.tma-bento-tile`**: `rounded-[22px]`, `#151517`, `p-4`; label `12.5px` dim, value `19px` semibold tabular, hint `12px` faint.
- **Cell group `.tma-cell-group`**: `rounded-[28px]`, `#232327`, divider `ml-[18px] h-px #303036`.
- **Method row `.tma-method-row`**: `rounded-[20px]`, `#151517`, `py-2.5 pr-4 pl-2.5`, `gap-3`, `active:scale(0.985)`.
- **`.rich-quote`**: `rounded-[10px]`, `#ffffff09`, `py-2.5 pr-3.5 pl-[15px]`, `4px` `.rich-quote-bar` striped `-55deg` (`#8f8f93/#6f6f73/#515155`).
- **Share `.tma-share-btn`**: `54×54`, `rounded-[22px]`, `#121214`, `active:scale(0.9)`.
- **Loyalty `.tma-loyalty-card`** (`rounded-[26px]`, `#121212`) & **list `.tma-profile-list`** (rows `min-height 64px`, divider `#8c8c8c33`).

---

## 3. Interactive Tool, Checker, Support & Checkout Screens
- **API key sheet**: paper-textured banner, `.flow-dot` track, FX rate, expandable model accordions with copyable monospace slugs, tool/OS CLI tabs, sticky CTA + share.
- **AI generator sheet**: mode toggle, textarea (`.animate-text-reveal` on style injection) + `.tma-prompt-chip` pills, `2`-col masonry style cards.
- **Maker sheet**: 3-step progress bar + `3`-col animated previews.
- **Topup**: full-screen (`commerce`, dock hidden, `BackButton`) with `0 ₽` input, 4 presets, `.tma-method-row` list; or bottom sheet (`minimal`) with `linear()` digit-roll.
- **Checker**: `58px` `.tma-checker-form` pill (`#151517 -> #1c1c1f`), `44px` circular `↑` button, limit badge (`#ffffff0f` / `#ffb02024` / `#e5484d24`), `.tma-checker-plate` (`rounded-[24px] p-[18px]`) with horizontal gauge + ticks + `2`-col mini stat plates, `.tma-age-aged` (`#46d36d`) / `.tma-age-fresh` (`#ffb020`).
- **Support Chat**: `.tma-support-round` `40px` header buttons, hours pill, `.tma-support-chip` quick-topics, `.tma-chat-mine` (`rounded-[20px]`) bubbles, pinned composer.
- **Orders & History**: `.tma-order-row` (`#8080801a rounded-xl`, `[data-best]` `#4fb77224`), `.tma-order-pill` (`#4f8ef729 #5aa0ff`), `.tma-snackbar` (`#242424f0 blur(25px)`).
- **Voice overlay**: `#000` full-screen, FBM cloud orb, `.voice-thinking` shimmer, mic-off + `×` circles.
