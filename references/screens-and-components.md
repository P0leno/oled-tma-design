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

## 2. Exact Card Anatomy Inside Every Menu

### A. `2×2` Grid Product / Category Tile (`Home`, `Category`, `Purchases Suggestions`)
- **Container**: `grid w-full min-w-0 grid-rows-[58px_36px_auto] content-start gap-y-2.5 rounded-[22px] bg-[#151517] p-3 text-left ring-1 ring-white/[0.06] transition-transform active:scale-[0.97] [clip-path:inset(0_round_22px)]`.
- **Row 1 (`58px`)**: Left `36–44px` animated emoji/brand icon + Top-right `NEW` pill (`bg-[#232327] px-2.5 py-0.5 rounded-full text-[11px] font-bold`).
- **Row 2 (`36px`)**: 1–2 line title (`14px` semibold, `#f3f3f3`, `leading-snug`).
- **Row 3 (`auto`)**: Left `от X ₽` / `699 ₽` (`15px` bold, tabular-nums) + Right stock (`4 шт` amber `#f5a623`, `нэту` muted `#616161`, `∞` muted) + `2px` bottom stock bar (`bg-[#303036]` track, amber/white fill).
- **Cutout Sticker Overlay**: Out-of-stock or hyped items anchor a cutout `.webp` sticker (`right-0 bottom-0`), cleanly clipped by `[clip-path:inset(0_round_22px)]`.

### B. Wide Horizontal Cards (`Category Link`, `Checker`, `Referral`, `Out-of-Stock Featured`)
- Full-width (`col-span-full`), `rounded-[22px]`, `bg-[#151517]` / `#121212`, `p-3.5`–`p-4`, `flex items-center gap-3`, `active:scale-[0.98]`: left `40×40` icon, center title + 1-line truncated subtitle (`#9a9a9a`), right `→` / `›` chevron or price + stock stack.

### C. Rich Info Callout Cards (`.rich-quote` in Product Sheets)
- `relative overflow-hidden rounded-2xl bg-[#ffffff09] p-3 pl-4 text-sm` with a `4px` left vertical `.rich-quote-bar` (`repeating-linear-gradient(-55deg, #8f8f93 0 5px, #6f6f73 5px 10px, #515155 10px 15px)`), emoji + bold heading (`Что входит:`, `Как получить?`, `Как активировать?`) + body (`#bababa`).

### D. Profile Bento `2×2` Stats (`striver`) & Loyalty Card (`sherdrop`)
- **Striver Profile Hero**: Blurred user avatar backdrop (`scale-125 blur-[44px] opacity-70`) OR 4 concentric gift stamp rings (`r: 84/128/172/216`) + `setHeaderColor()` sync, orbiting gifts (`70ms` stagger), frosted `Баланс: 0 ₽ >` pill, 2-col `Пополнить | Передать`, **`2×2` Bento grid** (`rounded-[20px] bg-[#151517] p-3.5`: `Покупок`, `Потрачено`, `С нами`, `ID` copy), and referral card.
- **Sherdrop Profile**: Golden `#efb14633` radial aura, flanking halo gift badges, Loyalty XP card (`8px` gradient track + `Голос за канал`), and grouped `.st-list` menu rows (`min-height: 64px`, `1px solid #8c8c8c33`).

### E. Interactive Tool Sheets (`striver`)
- **Claude API (`/claude`)**: Paper-textured mascot card, `.flow-dot` animated track + `steps(36,end)` pixel sprite, `$1` FX rate, expandable model accordions with copyable monospace slugs, tool/OS CLI tabs, sticky `Купить ключ · от 149 ₽` + share button.
- **AI Photo (`/aiphoto`)**: `Создать | Редактировать` toggle, textarea + prompt chips, `2`-col `Стили` image cards.
- **Emoji Maker (`/maker`)**: 3-step top progress bar + `3`-col animated preview grid (`С надписью`, `С буквой`).
- **Topup (`/topup`)**: Full-screen subview (hides dock), cash sticker, oversized `0 ₽` input, 4 preset chips (`100..1 000 ₽`), `Способ оплаты` list (`СБП`, `Crypto`, `CryptoBot`), legal links footer.
- **Voice Overlay**: Pure `#000` full-screen view, centered 5-octave FBM cloud orb, `.voice-thinking` shimmer text, and circular `Mic off` + white `×` controls.
