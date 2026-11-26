# Screens, Card Anatomy & Quark-Layered Tab Bar (`394×757`)

---

## 1. Quark 4-Layer Tab Bar Architecture (Monochrome Sherdrop Look)

Adopts `P0leno/quark`'s **4-layer floating dock architecture** (`TabBar.jsx` / `TabBar.css`) while keeping `sher.wtf` / `strivershop.ru`'s **OLED monochrome palette** (`resources/tokens.css`):

1. **Layer 0 — `.tma-dock-wrapper` (`z-index: 100`, `pointer-events: none`)**: Fixed bottom flex container (`padding: 0 12px calc(12px + env(safe-area-inset-bottom, 0px))`).
2. **Layer 1 — `.tma-dock-fade` (`z-index: 99`, `height: 96px`, `pointer-events: none`)**: Fixed bottom fade curtain (`linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)`) so scrolling cards smoothly darken underneath the floating dock.
3. **Layer 2 — `.tma-dock-pill` (`z-index: 100`, `pointer-events: auto`)**: Centered pill (`max-width: 296px`, `height: 62px`, `padding: 4px`, `gap: 6px`, `border-radius: 999px`), `rgba(18,18,20,0.78)` + `blur(25px) saturate(180%)` + `0.5px solid rgba(255,255,255,0.12)` + inner top/bottom bevel shadows. *(Optional Striver variant: place a `56×56` detached circular Profile button to the right of `.tma-dock-pill` inside `.tma-dock-wrapper`.)*
4. **Layer 3 — `.tma-dock-selector` (`z-index: 1`, `pointer-events: none`)**: Liquid glass sliding drop (`width: calc((100% - 8px - (var(--n) - 1) * 6px) / var(--n))`), translating via `translate3d(calc(activeIdx * 100% + activeIdx * 6px), 0, 0)` over `320ms cubic-bezier(0.34, 1.3, 0.64, 1)`. During tab switches, add `.is-stretching` for `240ms` with `scaleX(1.08) scaleY(0.96)` for fluid droplet stretch!
5. **Layer 4 — `.tma-dock-item` (`z-index: 2`)**: Flex column (`gap: 2px`), `active:scale(0.93)` (`140ms`), active icon lifts `scale(1.08) translateY(-1px)` (`260ms cubic-bezier(0.34, 1.35, 0.64, 1)`), label `11px` semibold, triggers `Telegram.WebApp.HapticFeedback.selectionChanged()`.

---

## 2. Exact Card Anatomy Inside Every Menu

### A. `2×2` Grid Product / Category Tile (`Home`, `SMS`, `Mail`, `AI Grid`)
- **Container**: `grid w-full min-w-0 grid-rows-[52px_36px_auto] content-start gap-y-2 rounded-[22px] bg-[#151517] p-3 text-left ring-1 ring-white/[0.06] transition-transform active:scale-[0.97] [clip-path:inset(0_round_22px)]`.
- **Row 1 (`52px`)**: Left `36×36` icon/sticker (`rounded-full` soft glow) + Top-right optional `NEW` badge (`bg-[#232327] px-2 py-0.5 rounded-full text-[10px] font-bold`) or crimson `Популярное ♥` badge (`rgba(229,72,77,0.16)` + `#ff6b72`).
- **Row 2 (`36px`)**: 1–2 line title (`14px` semibold, `#f3f3f3`, `leading-snug`).
- **Row 3 (`auto`)**: Left `от X ₽` (`14px` bold) + Right stock (`1093 шт` muted `#8c8c8c`, `4 шт` amber `#f5a623`, `нэту` muted, or `∞`) + bottom `2px` progress bar (`bg-[#303036]` track, white/amber active fill).
- **Out-of-stock / Cutout variant**: Dimmed price text + corner `.webp` sticker anchored bottom-right (`[clip-path:inset(0_round_22px)]` prevents bleed).

### B. Wide Horizontal Menu Card (`Checker Banner`, `Single-Plan AI`, `Referral`, `Category Link`)
- **Container**: Full-width (`col-span-full`), `rounded-[22px]`, `bg-[#121212]` / `#151517`, `p-3.5`–`p-4`, `flex items-center gap-3`, `ring-1 ring-white/[0.05]`, `active:scale-[0.98]`.
- **Slots**: Left `40×40` sticker/icon → Center `flex-1 min-w-0` title (`15px` semibold) + 1-line truncated subtitle (`12.5px` `#8c8c8c`) → Right `32×32` circular `→` button (`bg-white/[0.08]`) OR right-aligned price + stock stack (`2 303 ₽` / `6 шт`).

### C. Grouped Settings / Info / Specs List (`.st-list`)
- **Container**: Single `rounded-[24px]`–`26px` card (`bg-[#121212]` or `#1f1f1f` inside sheets), `overflow: hidden`.
- **Rows**: `min-height: 60–64px`, `padding: 10px 16px 10px 14px`, separated by `1px solid #8c8c8c33` (`border-top` on `.line + .line`).
- **Left**: `36×36` or `40×40` circular icon (`bg-[#252525]`). **Center**: Label (`15–16px` medium) + optional muted subtext (`13px`). **Right**: Tabular-nums value (`19px` bold), `?` info circle, `›` chevron, or green-morphing ID copy pill (`rounded-[14px] h-10 bg-[#252525]`).

### D. Rich Info Callout Cards (`.rich-quote` in Product Sheets)
- **Container**: `relative overflow-hidden rounded-2xl bg-[#ffffff09] p-3 pl-4 text-sm`.
- **Left Accent Bar**: `4px` wide `.rich-quote-bar` (`repeating-linear-gradient(-55deg, #8f8f93 0 5px, #6f6f73 5px 10px, #515155 10px 15px)`).
- **Content**: Emoji (`16px`) + bold heading (`Что входит:`, `Как получить?`, `Как активировать?`) + body (`#bababa`, `13.5px`, `leading-snug`).

### E. Profile Bento Stats (`2×2`) & Loyalty Card
- **Bento Stat Tile**: `rounded-[20px] bg-[#151517] p-3.5 ring-1 ring-white/[0.05]`, top label (`13px` `#8c8c8c`) + optional copy icon, `26px` bold tabular-nums figure, bottom muted note (`12px`).
- **Loyalty Card**: `rounded-[26px] bg-[#121212] p-4`, top `52×52` icon circle + `Уровень 1 / Новичок` + right discount pill (`без скидки`), `8px` `.tma-xp-track` (`linear-gradient(90deg,#d9d9d9,#fff)`), divider + `Голос за канал` row with white pill CTA `Голосовать`.

### F. Payment Method & Variant Selector Cards
- **Variant Selector (`60+ дн` / `30+ дн`)**: Horizontal `rounded-2xl` cards (`bg-[#1f1f1f]`, `p-3`), active gets `1.5px solid #ededed` border, bold duration top + muted price below.
- **Payment Row (`Звёзды Telegram`, `СБП`, `CryptoBot`)**: `rounded-2xl` row (`p-3.5`), `40×40` rounded icon left, method title + 1-line subtitle, white circular `✓` (`22×22`) or `›` chevron right.

---

## 3. Screen-by-Screen Map (`sher.wtf` + `strivershop.ru`)
1. **Login Gate (`sher.wtf`)**: `72px` logo → `28px` title → `#119af5` `48px` Telegram pill → `или` → `#ffffff17` `48px` alt pill → checkbox → fixed bottom legal links, backed by WebGL `GrainGradient`.
2. **Home (`#/`)**: Sticky `.app-head` with `.tma-topblur` → `196px` `rounded-[28px]` wallpaper Hero balance card (`200deg` dark scrim) → `2×2` grid → Checker banner.
3. **Catalog Subviews**: Segmented pill (`Авторег | С отлегой | Премиум`), pill search (`h-11 rounded-full bg-[#151517]`), grouped list or `2×2` grid.
4. **Product & Topup Bottom Sheets**: `backdrop-filter: blur(6px)` `#0000008c` scrim, `34px` top radius, drag handle + circular `×`, `.rich-quote` blocks or amount input with digit-roll animation, sticky footer (`- 1 +` stepper | `[data-shine="true"]` white pill CTA | share circle).
5. **Profile, Checker, Support, History, Tool Sheets (`Claude`, `AI Photo`, `Emoji Maker`, `Voice Overlay`)**: Scroll-blurred golden glow or blurred avatar backdrop, Bento stats, tool/OS CLI tabs, 2-col style cards, 3-col animated maker previews, FBM Voice Orb overlay.
