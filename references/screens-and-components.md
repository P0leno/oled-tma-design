# Screens & Component Blueprints (`394×757` Mobile Viewport)

## 1. Auth Gate (`st-login`)
- Centered vertical card (`width: min(380px, 100%)`, `padding: 40px 32px 28px`, `border-radius: 28px`, `background: var(--ui-card)` or transparent on mobile).
- Top metallic 3D icon (`72px` wide) → `28px` bold title (`letter-spacing: -0.03em`) → `15px` muted subtitle (`--ui-hint`).
- Primary Telegram pill (`48px` tall, `border-radius: 100px`, `#119af5`), `или` divider, secondary translucent pill (`background: #ffffff17`, `48px`), centered `Запомнить меня` checkbox, fixed bottom legal footer (`13px`, `gap: 24px`).

## 2. Sticky App Header (`.app-head`)
- `height: 56px`, `padding: 0 16px`, `position: sticky; top: 0; z-index: 6`.
- Left: `30×30` brand mark (plus `<` back chevron when inside subviews) + lowercase bold `h1` (`каталог`, `аккаунты`, `номера`, `ии-подписки`, `почты`, `чекер`, `покупки`, `профиль`, `история`).
- Right: `82×38` pill segmented currency switch (`$` / `₽`) with dark container (`#ffffff12`) and `#252525` active thumb.

## 3. Floating Bottom Dock (`_dock_a4jor_1`)
- Fixed centered pill (`bottom: max(14px, env(safe-area-inset-bottom))`, `284×69` for 3 tabs: `каталог`, `покупки`, `профиль`).
- `--cw: min(92px, calc((100vw - 32px) / var(--n)))`, `--ch: 60px`, `--icon: 30px` (collapses to `--ch: 46px; --icon: 26px` when scrolled/compact).
- Active pill (`_plate_a4jor_35`) translates via `translateX(calc(var(--i) * var(--cw)))` in `var(--ui-card-raised)`.

## 4. Home Screen (`#/`)
1. **Hero Balance Card (`data-hero-card`)**:
   - `height: 196px`, `border-radius: 28px`, `overflow: hidden`, `padding: 20px`.
   - Background photo (`object-cover`) + overlay `linear-gradient(200deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.72) 100%)`.
   - Top-right: `26×26` translucent wallpaper picker button + `36×36` circular user avatar.
   - Bottom-left: `Баланс` caption + large `0 ₽` figure + `26×26` circular `+` button.
2. **2×2 Category Grid**:
   - `gap: 10px`, cards `~176×132`, `border-radius: 22px`, `background: var(--ui-card)` / `--color-tile`, `1px` subtle border.
   - Top row: category icon (`32–36px`) left + optional dark `NEW` pill (`rounded-full`) top-right.
   - Middle: category title (`15px` medium/semibold).
   - Bottom: `от 52 ₽` left + stock (`1093 шт` or `∞`) right, anchored over a thin subtle horizontal progress-bar accent at the bottom edge.
3. **Checker Utility Banner**:
   - Full-width horizontal card (`362×81`, `border-radius: 22px`): `40×40` sticker left, title + truncated 1-line subtitle center, `32×32` circular `→` button right.

## 5. Catalog Subviews
- **Accounts (`< аккаунты`)**: 3-item segmented pill (`Авторег | С отлегой | Премиум`), full-width pill search (`Страна или код`), grouped card list (`Telegram Premium`, flag + `+1 США` / `+66 Таиланд` with `от X ₽`), centered animated sticker empty footer (`Скоро завезём больше`).
- **SMS Numbers & Mail (`< номера`, `< почты`)**: Optional pill search bar + 2-column grid of service tiles (brand icon top-left, brand name, `от price` left, `183 стран` / `45 доменов` right, bottom hairline).
- **AI Subscriptions (`< ии-подписки`)**: Section labels (`Claude`, `Gemini`, `ChatGPT`) mixing full-width horizontal cards (for single-plan brands) and 2-column cards (for multi-plan ChatGPT variants), with crimson `Популярное ♥` pill badge.

## 6. Detail & Topup Bottom Sheets
- **Sheet Chrome**: Dark `--sheet-bg` (`#141414`), top drag bar (`36×4`), top-right `36×36` circular `×` (`border: 1px solid #ffffff1a`).
- **Product Sheet (`+1 США`)**: Centered `48px` flag with soft halo → Country title + `+1 · С отлегой` → `Отлега` selectable cards (`60+ дн` / `30+ дн` with bright white `1px` active ring) → 2 grouped `--sheet-card` blocks (`Код номера / Отлега / В наличии` and `Цена / Баланс / Не хватает`) → inline hint text → full-width white pill CTA (`Пополнить на 104 ₽`, `height: 52px`).
- **Topup Sheet**: Amount card (`$` huge `44px` bold input + `≈ $10` + inline clear `×`) → horizontal quick-amount chips (`$1`, `$5`, `$10` active white pill, `$25`, `$50`, `$100`) → summary card (`Зачислится на баланс`, `Комиссия`, `К оплате ★`) → `Способ оплаты` grouped rows with white circular checkmark → full-width white pill CTA (`Оплатить 1 250 ★`).

## 7. Profile, Checker, Support & History
- **Profile (`#/profile`)**: Centered `84px` avatar with floating status sticker badge → display name + emoji + `@username` → `Баланс: 0 ₽ ›` pill → 2-column action buttons (`Пополнить`, `Поддержка`) → Loyalty Level card (`Уровень 1 Новичок`, `без скидки` chip, XP progress track with white dot, `Голос за канал` + white pill `Голосовать`) → stacked icon+label+value info cards & legal menu rows.
- **Checker (`#/checker`)**: Centered `88px` robot sticker → right-aligned `Первая проверка бесплатная` pill → large search pill with circular `↑` submit button → `Недавние` card showing `@username`, `май 2023`, green `3 г 6 мес`.
- **Support (`#/support`)**: Custom top bar (`<` circle + centered `Поддержка`), muted hours pill, empty-state greeting + 4 quick-topic pills, pinned bottom composer (`📎` circle + `Сообщение` pill + `↑` circle).
- **History (`#/history`)**: `<` circle + search pill → horizontal scrollable filter chips (`Пополнения`, `Покупки`, `Возвраты`, `Бонусы`) → period dropdown (`Весь период ▼`) + `Операций: 0` → sleeping cat empty state.

---

## 8. Striver Shop (`strivershop.ru`) Variant Patterns

1. **Detached-Profile Dock + Voice Orb**:
   - Bottom `<nav>` (`fixed inset-x-0 bottom-0 z-40`, `84px` high) houses a 3-icon translucent pill (`Товары`, `Покупки`, `О шопе`) + a separate `56px` circular `Профиль` button on the right, with a `56×56` floating animated `Voice Assistant` orb positioned directly above it (`bottom ~90px, right 24px`).
2. **Product Cards (`bg-tile`)**:
   - Exact layout: `grid w-full min-w-0 grid-rows-[58px_36px_auto] content-start gap-y-2.5 rounded-[22px] bg-tile p-3 text-left transition-transform active:scale-[0.97] animate-fade-up [clip-path:inset(0_round_22px)]`.
   - Low-stock indicator turns stock text + bottom hairline bar amber (`--color-warning` `#f5a623`), while out-of-stock cards dim price/label (`нэту`) and may overlay a corner cutout sticker.
3. **Rich Product Sheet (`.rich-quote` + Sticky Checkout Bar)**:
   - Top 16:9 paper-textured media (`aspect ~1.47`) → icon + title + price + stock pill (`4 шт`) → stacked `.rich-quote` callout blocks (`background: #ffffff09`, left diagonal-stripe `.rich-quote-bar`, emoji-led bold headings).
   - Sticky footer: quantity stepper pill (`- 1 +`) | white pill CTA (`Купить · 699 ₽`) | circular share button (`✈`).
4. **Specialized Interactive Sheets**:
   - **API Key Product (`/claude`)**: paper-textured mascot banner, interactive slider, `$1 = 82,33 ₽` expandable model cards with monospace ID + copy icon (`claude-opus-5-5`), and tool/OS segmented tabs for CLI snippets.
   - **AI Generator (`/aiphoto`)**: segmented mode switch (`Создать 10 ₽ | Редактировать 15 ₽`), textarea + prompt suggestion chips, 2-column photo style cards with bottom overlay labels.
   - **Emoji Maker (`/maker`)**: 3-step segmented top progress bar + 3-column animated square preview grid (`С надписью`, `С буквой`).
   - **Profile (`/profile`)**: soft radial dark-blue backdrop glow behind centered avatar + **2×2 Bento stats grid** (`Покупок`, `Потрачено`, `С нами`, `ID` copy) + full-width referral card.
   - **Topup (`/topup`) & Sub-categories**: hide bottom dock completely and delegate back navigation to Telegram `BackButton`.
   - **Voice Overlay**: pure `#000` full-screen view with centered animated cloud orb and two circular bottom controls (`Mic off` dark, `Close ×` white).
