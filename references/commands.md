# Skill Commands & Variation Playbooks

Use these commands and variation flags when invoking `sherdrop-tma-design`. **Default variation is `striver` (StriverAI Shop).**

---

## Variations Matrix

| Variation | Dock Layout | Profile Style | Header & Hero | Product Sheet |
|---|---|---|---|---|
| **`striver`** *(Default)* | `3+1` glass dock (`Товары · Покупки · О шопе` pill + detached circular `Профиль` button + optional `56×56` Voice Orb) | Blurred user avatar backdrop (`scale-125 blur-[44px]`) or 4 concentric gift stamp rings + `2×2` Bento stats | Top-left wordmark inside `196px` Hero card (`Обои` + avatar + `БАЛАНС` + `+`), no extra top bar | 16:9 `PaperTexture` banner + `.rich-quote` striped blocks + `- 1 +` stepper + white CTA + share |
| **`sherdrop`** | Unified 3-tab labeled pill (`каталог · покупки · профиль`, `#12121299`, `blur(12px)`, `#252525` plate) | Golden `#efb14633` radial glow + floating halo badges + Loyalty XP bar + scroll-activated `.tma-topblur` | Sticky `56px` `.app-head` (`30×30` confetti mark + split-word lowercase `h1` + `$ \| ₽` switch) | Flag + duration tier chips + grouped key-value specs + `[data-shine]` CTA |
| **`quark-motion`** *(Add-on)* | Adds `.is-stretching` (`scaleX(1.08) scaleY(0.95)`, `240ms`) + subtle brightening tint under the sliding pill during drag/switch | — | — | — |
| **`winter`** / **`clean`** | Adds 3D SVG `snowdust` caps on top of the dock & Hero + depth-layered falling snow canvas | Optional orbiting gifts | Optional confetti burst on mark tap | — |

---

## Commands Reference

### `scaffold [striver|sherdrop]`
1. Copy `resources/tokens.css` and `resources/effects.css` into the project styles.
2. Mount `:root` `--tg-theme-*` overrides immediately so `#212121` / `#8774e1` never flash.
3. Build the `100dvh` shell (`--shell-height`) with `110px + env(safe-area-inset-bottom)` clearance (`app-body`).
4. Add `[data-os="android"]` detection to disable heavy `backdrop-filter` on nav bars.

### `dock [striver|sherdrop] [+quark-motion]`
- **`striver` (default)**: `max-w-sm gap-2` container; left `flex-1` frosted pill (`bg-nav` `#18181bd1`, `backdrop-blur-xl`, `border-white/[0.035]`, `h-14` icon tabs) + right `56×56` circular Profile button; scales to `0.84` on scroll (`compact`).
- **`sherdrop`**: Single `tma-dock-bar` pill (`#12121299`, `backdrop-filter: blur(12px)`, `border-top: 1px solid #ffffff0d`, `h-[60px]` labeled tabs, `[data-compact]` `46px`).
- **Both**: Attach pointer scrubbing (`onPointerDown/Move/Up`) + `.is-stretching` (`scaleX(1.08) scaleY(0.95)`) + subtle pill tint-shift (`rgba(255,255,255,0.16)`) while moving, plus `HapticFeedback.selectionChanged()`.

### `catalog`
1. Render the `196px` `rounded-[28px]` Hero Balance Card (`200deg` dark scrim, top-right `Обои` + circular avatar, bottom-left `БАЛАНС` + `+`).
2. Render the `2×2` `bg-tile` (`#151517`) grid (`grid-rows-[58px_36px_auto]`, `gap-2.5`, `rounded-[22px]`, `[clip-path:inset(0_round_22px)]`, `active:scale-[0.97]`) with `NEW` pill, price, stock (`4 шт` amber `#f5a623`), `2px` bottom progress bar, and optional corner cutout sticker.
3. Add full-width horizontal cards below (`col-span-full`) for categories or utility banners.

### `product [standard|claude|aiphoto|maker]`
- **`standard`**: Slide-up sheet (`0.42s cubic-bezier(0.32,0.72,0,1)` open/close), 16:9 `PaperTexture` image, `.rich-quote` + `.rich-quote-bar` callouts, sticky footer (`- 1 +` stepper | `[data-shine="true"]` white pill CTA | circular share).
- **`claude`**: Paper-textured mascot banner, `.flow-dot` animated track (`0s..1.8s`), `$1` FX rate header, expandable model cards with copyable monospace slugs, tool/OS segmented CLI snippet tabs.
- **`aiphoto`**: Mode toggle (`Создать | Редактировать`), prompt textarea + suggestion chips, `2`-col `Стили` image cards.
- **`maker`**: 3-step top progress bar + `3`-col animated preview tiles (`С надписью` / `С буквой`).

### `profile [striver|sherdrop]`
- **`striver` (default)**: Blurred user avatar backdrop (`scale-125 blur-[44px] opacity-70`) OR 4 concentric gift stamp rings (`r: 84/128/172/216`) + `setHeaderColor()` sync, orbiting gifts (`70ms` stagger), frosted balance pill, 2-col `Пополнить | Передать`, `2×2` Bento stats (`Покупок`, `Потрачено`, `С нами`, `ID` copy), and referral row.
- **`sherdrop`**: Golden `#efb14633` radial glow, flanking halo badges (`3.6s` pulse, `4.2s` bob, `3px` sparks), Loyalty XP bar (`0.8s`), grouped `.st-list` rows, and scroll-activated 8-step `.tma-topblur` (`scrollY > 2`).

### `topup [striver|sherdrop]`
- **`striver` (default)**: Full-screen subview hiding the dock (uses Telegram `BackButton`), cash sticker, oversized `0 ₽` input, 4 preset chips (`100 ₽..1 000 ₽`), `Способ оплаты` rows (`СБП`, `Crypto`, `CryptoBot`), legal links footer.
- **`sherdrop`**: Bottom modal sheet (`34px` top radius), `$` input with `linear()` digit-roll spring, `$1..$100` chips, conversion summary card, and `[data-shine="true"]` CTA.

### `effects [shaders|snow|voice|blur]`
- Load exact shaders and formulas from `references/effects-and-shaders.md` (`PaperTexture`, Voice Orb 5-octave FBM GLSL, `GrainGradient`, 8-step `.tma-topblur`, `snowdust` 3D drifts, and depth-layered snowfall).

### `audit`
- Verify: `--tg-theme-*` overrides present, `100dvh` used (no `100vh`), `110px` dock clearance, `[data-os="android"]` non-blur fallback, `prefers-reduced-motion` respected, and `394×757` mobile fit checked.
