# Skill Commands & Variation Playbooks

Use these commands and variation flags when invoking this design system. **Default variation is `commerce`.**

---

## Variations Matrix

| Variation | Dock Layout | Profile Style | Header & Hero | Product Sheet |
|---|---|---|---|---|
| **`commerce`** *(Default)* | `3+1` glass dock (`Товары · Покупки · О шопе` pill + detached circular `Профиль` button + optional `56×56` Voice Orb) | Blurred user avatar backdrop (`scale-125 blur-[44px]`) or 4 concentric gift stamp rings + `2×2` Bento stats | Top-left wordmark inside `196px` Hero card (`Обои` + avatar + `БАЛАНС` + `+`), no extra top bar | 16:9 `PaperTexture` banner + `.rich-quote` striped blocks + `- 1 +` stepper + white CTA + share |
| **`minimal`** | Unified 3-tab labeled pill (`каталог · покупки · профиль`, `#12121299`, `blur(12px)`, `#252525` plate) | Golden `#efb14633` radial glow + floating halo badges + Loyalty XP bar + scroll-activated `.tma-topblur` | Sticky `56px` `.app-head` (`30×30` confetti mark + split-word lowercase `h1` + `$ \| ₽` switch) | Flag + duration tier chips + grouped key-value specs + `[data-shine]` CTA |
| **`winter`** / **`clean`** | Adds 3D SVG `snowdust` caps on top of the dock & Hero + depth-layered falling snow canvas | Optional orbiting gifts | Optional confetti burst on mark tap | — |

---

## Commands Reference

### `scaffold [commerce|minimal]`
1. Copy `resources/tokens.css`, `resources/cards-and-glass.css`, and `resources/effects.css` into the project styles.
2. Mount `:root` `--tg-theme-*` overrides immediately so `#212121` / `#8774e1` never flash.
3. Build the `100dvh` shell (`--shell-height`) with `110px + env(safe-area-inset-bottom)` clearance (`app-body`).
4. Add `[data-os="android"]` detection to disable heavy `backdrop-filter` on nav bars.

### `dock [commerce|minimal]`
- **`commerce` (default)**: `max-w-sm gap-2` container; left `flex-1` frosted pill (`#18181bd1`, `backdrop-blur-xl`, `border-white/[0.035]`, `h-14` icon tabs) + right `64×64` circular Profile button; scales to `0.84` on scroll (`compact`). Supports pointer scrubbing (`onPointerDown/Move/Up`), `scale(0.92)` active press, and `420ms cubic-bezier(0.22, 1, 0.36, 1)` slide.
- **`minimal`**: Single `tma-dock-bar` pill (`#12121299`, `backdrop-filter: blur(12px)`, `border-top: 1px solid #ffffff0d`, `h-[60px]` labeled tabs, `[data-compact]` `46px`), sliding `#252525` plate (`0.42s cubic-bezier(.32,1.25,.5,1)`).

### `catalog`
1. Render the `196px` `rounded-[28px]` Hero Balance Card (`200deg` dark scrim, top-right `Обои` + circular avatar, bottom-left `БАЛАНС` + `+`).
2. Render the `2×2` `bg-tile` (`#151517`) grid (`grid-rows-[58px_36px_auto]`, `gap-2.5`, `rounded-[22px]`, `[clip-path:inset(0_round_22px)]`, `active:scale-[0.97]`) with `NEW` pill, price, stock (`4 шт` amber `#f5a623`), `2px` bottom progress bar, and optional corner cutout sticker.
3. Add full-width horizontal cards below (`col-span-full`) for categories or utility banners.

### `product [standard|api|aiphoto|maker]`
- **`standard`**: Slide-up sheet (`0.42s cubic-bezier(0.32,0.72,0,1)` open/close), 16:9 `PaperTexture` image, `.rich-quote` + `.rich-quote-bar` callouts, sticky footer (`- 1 +` stepper | `[data-shine="true"]` white pill CTA | circular share).
- **`api`**: Paper-textured banner, `.flow-dot` animated track (`0s..1.8s`), FX rate header, expandable model cards with copyable monospace slugs, tool/OS segmented CLI snippet tabs.
- **`aiphoto`**: Mode toggle (`Создать | Редактировать`), prompt textarea + suggestion chips, `2`-col `Стили` image cards.
- **`maker`**: 3-step top progress bar + `3`-col animated preview tiles.

### `profile [commerce|minimal]`
- **`commerce` (default)**: Blurred user avatar backdrop (`scale-125 blur-[44px] opacity-70`) OR 4 concentric gift stamp rings (`r: 84/128/172/216`) + `setHeaderColor()` sync, orbiting gifts (`70ms` stagger), frosted balance pill, 2-col action buttons, `2×2` Bento stats (`Покупок`, `Потрачено`, `С нами`, `ID` copy), and referral row.
- **`minimal`**: Golden `#efb14633` radial glow, flanking halo badges (`3.6s` pulse, `4.2s` bob, `3px` sparks), Loyalty XP bar (`0.8s`), grouped `.tma-profile-list` rows, and scroll-activated 8-step `.tma-topblur` (`scrollY > 2`).

### `topup [commerce|minimal]`
- **`commerce` (default)**: Full-screen subview hiding the dock (uses Telegram `BackButton`), cash sticker, oversized `0 ₽` input, 4 preset chips (`100 ₽..1 000 ₽`), `Способ оплаты` rows (`СБП`, `Crypto`), legal links footer.
- **`minimal`**: Bottom modal sheet (`34px` top radius), `$` input with `linear()` digit-roll spring, `$1..$100` chips, conversion summary card, and `[data-shine="true"]` CTA.

### `effects [shaders|snow|voice|blur]`
- Load exact shaders and formulas from `references/effects-and-shaders.md` (`PaperTexture`, Voice Orb 5-octave FBM GLSL, `GrainGradient`, 8-step `.tma-topblur`, `snowdust` 3D drifts, and depth-layered snowfall).

### `audit`
- Verify: `--tg-theme-*` overrides present, `100dvh` used (no `100vh`), `110px` dock clearance, `[data-os="android"]` non-blur fallback, `prefers-reduced-motion` respected, and `394×757` mobile fit checked.
