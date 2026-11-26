# Icons, Brand Marks, Stickers & Asset Sourcing Guide

Exact rules for **where to source every icon/illustration**, **how to style/size it**, and **where to place the brand logo**.

---

## 1. Where to Get Each Icon Type

| Visual Role | Recommended Source | Size & Styling Rules |
|---|---|---|
| **UI Chrome & Navigation** (`<`, `×`, search, copy, `✓`, `→`, `↑`, `📎`, mic, tab bar icons) | **`lucide-react`** (or custom clean `24×24` single-path SVGs matching iOS weight) | `strokeWidth={1.75–2.2}` (`20–24px` in headers/tab bar, `16–18px` inline). Tab bar icons use `fill="currentColor"` or `2px` strokes and animate `scale(1.06) translateY(-1px)` when active. |
| **Animated Stickers & Expressive Tiles** (empty states, robot/cat/folder/cash/plane, profile gifts, level badges) | **Telegram `.tgs` / Lottie JSON** via `lottie-web` or `lottie-react` (`lottie_light`), loaded from `public/stickers/*.json` or emoji CDN | Category tiles: `36–44px` inside a `58×58` `.tma-spot` circle. Empty states: `88–150px` centered above 1-line muted copy. Play once on mount (`loop={false}`) for action buttons; loop gently on empty states. |
| **Third-Party Brand Icons** (service/provider logos) | **Simple Icons** (`simpleicons.org` / `lucide` / official brand SVGs) | Inside `36×36` or `40×40` circular container with soft tinted background (`rgba(255,255,255,0.06)` or brand glow). Monochrome white (`#fff`) for dark-invertible logos; full-color for multicolor brands. |
| **Country Flags & Currency Badges** | **Apple/Twemoji SVG flags** (`flag-icons` or SVG sprite) | `28–32px` rounded/circular in list rows, `48px` with soft radial halo at the top of product detail sheets. |
| **16:9 Product Banners** (subscriptions, API keys, promo tiles) | Custom dark-background graphic / mascot rendered through **WebGL `PaperTexture`** (`references/effects-and-shaders.md`) | `aspect-[16/10]` or `aspect-[1.47]`, `rounded-[20px]`, `overflow-hidden`, folded-paper grain shader so flat artwork feels tactile. |
| **3D Seasonal Snowcaps & Cutout Stickers** | Inline SVG snowdrift path (`snowdust`) or transparent `.webp` cutout sticker | Positioned `bottom-0 right-0` inside `rounded-[22px]` cards clipped by `[clip-path:inset(0_round_22px)]` (never overflowing card corners). |

---

## 2. Exact Brand Logo Placement

Never scatter giant logos everywhere. Place the logo in **exactly 1 primary anchor per context**:

1. **Login Gate (`minimal` mode)**:
   - Centered above the `<h1>` title inside `.st-login-card` (`width: min(380px, 100%)`): `72px` wide metallic/3D brand icon (`margin: 0 auto 20px`), followed by `28px` bold title (`letter-spacing: -0.03em`) and `15px` muted subtitle (`--ui-hint`).
2. **App Header (`minimal` `.app-head`)**:
   - Far left of the `56px` sticky header (`30×30` compact mark, `gap: 10px` before the lowercase `<h1>` title).
   - Acts as an interactive easter-egg button: tapping fires a dual-wave confetti/snowball burst from its `getBoundingClientRect()` center + `HapticFeedback.impactOccurred("light")`.
   - When entering a sub-route, a crisp `9px` `<` back chevron inserts smoothly between the logo mark and `<h1>`.
3. **Hero Balance Card (`commerce` mode)**:
   - Clean `17px` bold text wordmark pinned **top-left** inside the `196px` wallpaper Hero card (`padding: 20px`), opposite the top-right `Обои` icon button and `36×36` user avatar. No separate header bar above it.
4. **About Screen (`commerce` mode)**:
   - Centered `80×80` circular shop avatar at the top, followed by shop title (`22–26px` bold), 1-line subtitle/handle, and 4 circular `48×48` quick-action buttons (`Канал`, `YouTube`, `На чай`, `Поддержка`).
