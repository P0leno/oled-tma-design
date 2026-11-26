# Telegram Mini App Architecture & `initData` API Patterns

---

## 1. Telegram `initData` Authentication Pattern

- **Client Launch Resolution**:
  - Reads `window.Telegram?.WebApp?.initData` or URL hash parameter `tgWebAppData` (`#tgWebAppData=<encoded_init_data>`), or an optional web session `launchKey`.
  - Web fallback (outside Telegram): renders a clean OLED gate (`#000` + `GrainGradient` glow or `"Откройте приложение в Telegram"`).
- **API Request Header**:
  - Every `/api/*` request attaches `Authorization: tma <initData>` (or `Authorization: key <launchKey>`), with `Content-Type: application/json` for `POST` payloads.

---

## 2. Standard Route Map (`commerce` + `minimal` modes)

| Route | Purpose | Key UI Pattern |
|---|---|---|
| `/` | Home Showcase / Catalog | `196px` Hero balance card + `2×2` `bg-tile` grid + wide category/utility banners |
| `/category/:id` | Filtered Category List | Full-screen subview (hides dock, uses Telegram `BackButton`) or inline segmented tabs + search pill |
| `/product/:id` | Product Detail Sheet | Slide-up `34px` bottom sheet over occluded Home, 16:9 `PaperTexture` banner, `.rich-quote` blocks, sticky `- 1 +` CTA bar |
| `/purchases` / `/orders` | Orders & Purchases | Empty state with centered Lottie sticker + suggested featured grid |
| `/about` | Brand / Info Page | Centered `80×80` avatar + quick circular link buttons + rounded media preview card |
| `/profile` | Account & Loyalty | Blurred avatar / concentric pattern backdrop OR golden glow + Bento `2×2` stats / Loyalty XP card |
| `/topup` | Balance Deposit | Full-screen `0 ₽` preset selector + payment rows OR modal `$` sheet with `linear()` digit-roll |
| `/history` | Operations Ledger | Search pill + horizontal filter chips + period dropdown |
| `/support` | In-App Chat | Centered hours pill + quick-topic chips + pinned bottom composer |
| `/legal/:slug` | Terms / Privacy | Clean typography sheet or view |

---

## 3. Recommended Backend Endpoint Structure

- `GET /api/bootstrap` & `GET /api/me` — user profile, balance, XP/level, FX rate, active payment methods/fees, feature flags.
- `GET /api/catalog` & `GET /api/product/:id` — showcase items (`price`, `stock`, `badge`, `new`, `media`, structured `description[]` quote blocks).
- `GET /api/purchases` / `GET /api/orders` & `GET /api/ledger` — user purchase history and balance transactions.
- `POST /api/order/*` & `POST /api/topup/*` — balance, crypto, or SBP checkout flows.
- `GET /api/media/*` & `GET /api/emoji/:id` — cached media assets, wallpapers, and Lottie/TGS sticker JSONs.
