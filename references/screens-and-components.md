# Screens, Variations & Card Anatomy (`394×757`)

**Primary Base: `strivershop.ru` (StriverAI Shop)** · **Secondary Variation: `sher.wtf` (Sherdrop)**

---

## 1. Bottom Dock Variations

### A. `striver` *(Default — 3+1 Glass Dock + Voice Orb)*
- Fixed container `.striver-dock-wrap` (`px-5 pb-[calc(var(--safe-bottom)+12px)]`, `max-w-sm`, `gap-2`).
- Left `flex-1` pill (`.striver-dock-pill`): frosted `bg-nav` (`#18181bd1`) + `backdrop-blur-xl` + `1px solid rgba(255,255,255,0.04)` + `shadow-[var(--shadow-nav)]`, optional 3D `snowdust` drifts on top (`radius: 32, height: 19`).
  - Contains 3 icon-only tabs (`Товары`, `Покупки`, `О шопе`, `h-14`, `27px` icons) with pointer-scrubbing (`onPointerDown/Move/Up`), sliding `.striver-dock-selector`, and `.is-stretching` (`scaleX(1.08) scaleY(0.94)` + brightening pill tint `rgba(255,255,255,0.18)`).
- Right detached circular `Профиль` button (`64×64`, `.striver-dock-profile`) sharing the same frosted `bg-nav` surface.
- On scroll (`compact`), the entire dock scales smoothly to `0.84` (`380ms cubic-bezier(0.22, 1, 0.36, 1)`).
- Floating `56×56` Voice Assistant orb hovers above the right Profile button (`bottom ~90px, right 20px`) on Home `/`.

### B. `sherdrop` *(Unified 3-Tab Glass Pill)*
- Single `.tma-dock-bar` (`#12121299`, `backdrop-filter: blur(12px)`, `border-top: 1px solid #ffffff0d`, `--cw: min(92px, ...)`, `--ch: 60px`, labeled tabs `каталог · покупки · профиль`).
- Resting plate `#252525`, stretches `scaleX(1.08) scaleY(0.95)` + shifts tint to `rgba(255,255,255,0.16)` while dragging/switching; `[data-compact="true"]` shrinks height to `46px` without labels.

---

## 2. 1-to-1 Glass Surfaces & Cards (Verbatim CSS in `resources/cards-and-glass.css`)

### Glass Surfaces (Exact 1-to-1)
- **Hero Utility Glass Buttons (`.tma-hero-glass-btn`)**:
  - `Обои` button: `26×26`, `rounded-full`, `border: 1px solid rgba(255,255,255,0.04)`, `background: rgba(255,255,255,0.05)`, `color: rgba(255,255,255,0.75)`, `backdrop-filter: blur(12px)`, `active:scale(0.90)`.
  - `+` Balance button: `26×26`, `border: 1px solid rgba(255,255,255,0.06)`, `background: rgba(255,255,255,0.08)`, `color: #ffffff`, `backdrop-filter: blur(12px)`, `active:scale(0.90)`.
- **Frosted Balance Pill (`.tma-frosted-pill`)**: `h-8 (32px)`, `px-4 pr-3`, `rounded-full`, `background: rgba(255,255,255,0.08)` (`rgba(255,255,255,0.14)` on-media), `backdrop-filter: blur(12px)`, `active:scale(0.95)`.
- **Liquid Glass Modal Button (`.tma-liquid-btn`)**: `44×44`, `rounded-[22px]`, `background: var(--glass-tint-background)`, `backdrop-filter: blur(8px)`, `box-shadow: 0 0 10px #0000001a`, native `-apple-visual-effect: -apple-system-glass-material` when supported.
- **Specular Ring (`.tma-glass-border`)**: `1px` `mask-composite: exclude` ring with `linear-gradient(8deg, #fff0 0%, #ffffffe6 35% 65%, #fff0 100%)` + `mix-blend-mode: overlay`.
- **Dock Glass**: Striver (`#18181bd1`, `backdrop-filter: blur(24px)`, `border: 1px solid rgba(255,255,255,0.04)`, `shadow-[var(--shadow-nav)]`); Sherdrop (`#12121299`, `backdrop-filter: blur(12px)`, `border-top: 1px solid #ffffff0d`).

### Cards (Exact 1-to-1)
- **Hero Balance Card (`.tma-hero-card`)**: `h-[196px] rounded-[28px] bg-surface (#232327) shadow-[var(--shadow-card)]` + `200deg` scrim `linear-gradient(200deg,#0000000d 0%,#00000040 45%,#000000b8 100%)` + `--hero-shine`.
- **Icon Spotlight (`.tma-spot`)**: `58×58` (on `2×2` tiles) or `46×46` (on method rows) circle with `background-image: var(--spot-bg)` (`radial-gradient(closest-side, #ffffff1c, #ffffff08 60%, transparent)`).
- **`2×2` Product Tile (`.tma-tile-card`)**: `grid grid-rows-[58px_36px_auto] content-start gap-y-2.5 rounded-[22px] bg-tile (#151517) p-3 [clip-path:inset(0_round_22px)] active:scale-[0.97]`:
  - `NEW` badge (`.tma-badge-new`): `top-3 right-3`, `rounded-full bg-overlay/[0.08] px-2.5 py-[3px] text-[11.5px] leading-4 font-bold text-ink`.
  - Title (`.tma-tile-title`): `line-clamp-2 leading-[18px] font-medium`.
  - Price (`.tma-tile-price`): `от` (`13px` `#9a9a9a`) + value (`17px` or `19px` `font-semibold tracking-[-0.02em] tabular-nums`) + `₽` (`13px` `#9a9a9a`); stock right (`4 шт` `#f5a623`, `нэту` `#616161`, `∞` `#616161`); `2px` bottom bar (`#303036` track). Add `pr-[84px]` when cutout sticker sits bottom-right.
- **Sherdrop Tile (`.st-card` / `.st-card.wide`)**: `min-height: 148px; padding: 18px; border-radius: 22px; background: #121212; gap: 22px` (`wide` = `flex-row grid-column: 1/-1 padding: 16px 20px`), `.st-go` pill (`#ffffff14`, `padding: 8px 16px`, `rounded-full`).
- **Profile Bento Tile (`.tma-bento-tile`)**: `rounded-[22px] bg-tile (#151517) p-4`, label `12.5px` `#9a9a9a`, value `19px font-semibold tracking-[-0.02em] tabular-nums`, hint `12px` `#616161`.
- **Grouped Cell List (`.tma-cell-group`)**: `overflow-hidden rounded-[28px] bg-cell (#232327)` with `ml-[18px] h-px bg-separator (#303036)` dividers.
- **Payment / Method Row (`.tma-method-row`)**: `rounded-[20px] bg-[#151517] py-2.5 pr-4 pl-2.5 gap-3 active:scale-[0.985]` + `46×46` `.tma-spot` icon left + `15px font-semibold` title + `12.5px` `#9a9a9a` subtitle.
- **Rich Quote Block (`.rich-quote`)**: `rounded-[10px] bg-[#ffffff09] py-2.5 pr-3.5 pl-[15px]` + `4px` `.rich-quote-bar` (`repeating-linear-gradient(-55deg, #8f8f93 0 5px, #6f6f73 5px 10px, #515155 10px 15px)`).
- **Share Circle (`.tma-share-btn`)**: `54×54 rounded-[22px] bg-raised (#121214) active:scale-90`.
- **Loyalty & Profile List**: `.tma-loyalty-card` (`rounded-[26px] bg-[#121212] p-[14px_16px_12px]`) & `.tma-profile-list` (`rounded-[26px] bg-[#121212]`, rows `min-height: 64px` divided by `1px solid #8c8c8c33`).

### E. Interactive Tool Sheets (`striver`)
- **Claude API (`/claude`)**: Paper-textured mascot card, `.flow-dot` animated track + `steps(36,end)` pixel sprite, `$1` FX rate, expandable model accordions with copyable monospace slugs, tool/OS CLI tabs, sticky `Купить ключ · от 149 ₽` + share button.
- **AI Photo (`/aiphoto`)**: `Создать | Редактировать` toggle, textarea + prompt chips, `2`-col `Стили` image cards.
- **Emoji Maker (`/maker`)**: 3-step top progress bar + `3`-col animated preview grid (`С надписью`, `С буквой`).
- **Topup (`/topup`)**: Full-screen subview (hides dock), cash sticker, oversized `0 ₽` input, 4 preset chips (`100..1 000 ₽`), `Способ оплаты` list (`СБП`, `Crypto`, `CryptoBot`), legal links footer.
- **Voice Overlay**: Pure `#000` full-screen view, centered 5-octave FBM cloud orb, `.voice-thinking` shimmer text, and circular `Mic off` + white `×` controls.
