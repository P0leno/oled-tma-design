# Extracted Site Structure & Telegram `initData` API Architecture

## 1. `https://sher.wtf` (Sherdrop)

### Authentication Pattern
- **Web Login Gate**: Checks `GET /auth/session`, `GET /auth/status`, `GET /auth/pending`; supports `GET /auth/telegram/start?remember=1&next=%2F` and `POST /auth/code`.
- **Telegram Mini App (`initData`)**: Reads `window.Telegram.WebApp.initData` or URL hash parameter `tgWebAppData` (`#tgWebAppData=<encoded_init_data>`).
- **API Header**: All `/api/*` requests send `Authorization: tma <initData>` (plus `Content-Type: application/json` for JSON `POST` bodies).

### Client Routes
- `#/` — Catalog Home + in-place subviews (`accounts`, `sms`, `ai`, `mail`)
- `#/orders` — Orders list / empty state
- `#/profile` — Profile, loyalty level, stats, referral, guides/legal links, language switch
- `#/checker` — Account age checker
- `#/support` — In-app support chat
- `#/history` — Transaction ledger with type & period filters
- `#/legal/terms`, `#/legal/privacy`, `#/legal/prices` — Legal documents (fetched via `/legal/<slug>?fragment=1`)

### Observed `/api/*` Endpoints (Live `200 OK`)
| Endpoint | Purpose |
|---|---|
| `GET /api/me` | User profile, balance, XP/level, FX rate, payment methods/fees, feature flags |
| `GET /api/catalog` | Account inventory (`items[]`: `id`, `price`, `dial`, `country`, `age`, `year`, `kind`, `tier`, `premiumDays`, `insurance`) |
| `GET /api/premium` | Telegram Premium plans (`3`, `6`, `12` months + prices) |
| `GET /api/gifts` & `GET /api/gifts/file/:id` | Animated gift/sticker assets |
| `GET /api/svc/summary` | Summary counts & starting prices for `sms`, `mail`, `ai` |
| `GET /api/svc/sms/catalog` & `/api/svc/sms/prices?service=` | SMS activation services & per-country pricing |
| `GET /api/svc/mail/sites` | Domain-matched email account sites |
| `GET /api/svc/ai/catalog` | AI subscription offers (Claude, Gemini, ChatGPT) |
| `GET /api/orders` & `GET /api/svc/orders?limit=100` | User orders & service orders |
| `GET /api/ledger?limit=500` | Balance/operations history |
| `GET /api/checker/history` | Past age-checker lookups & rate limits |
| `GET /api/support/unread` & `/api/support/{chat,read,send,photo,file/:id}` | Support messaging |
| `POST /api/t` | Telemetry events |

---

## 2. `https://strivershop.ru` (StriverAI Shop — Live Authenticated + Bundle)

### Authentication Pattern
- Uses `@telegram-apps/sdk-react`: reads `tgWebAppData` from launch params or `launchKey`, sending `Authorization: tma <initData>` or `Authorization: key <launchKey>` on `/api/*`.

### Client Routes (`index-Btrob8JO.js`)
`/`, `/category/:id`, `/product/:id`, `/purchases`, `/purchases/:id`, `/about`, `/profile`, `/topup`, `/donate`, `/transfer`, `/invoice`, `/invoices`, `/direct`, `/success`, `/referral`, `/maker`, `/aiphoto`, `/claude`, `*`.

### Observed Live `/api/*` Endpoints (`200 OK` unless noted)
| Endpoint | Purpose / Key Fields |
|---|---|
| `GET /api/bootstrap` | `subscribed`, `channel_url`, `docs` (`terms`, `privacy`), `user`, `shop` |
| `GET /api/catalog` | `showcase[]` items (`type: "product"` / category entries with `id`, `name`, `emoji_id`, `price`, `stock`, `hype`, `media`, `new`, `snippet`) |
| `GET /api/me` | `id`, `balance`, `transferable`, `purchases`, `spent`, `registered`, `wallpaper_id`, `wallpapers_owned`, `voice`, `ref` |
| `GET /api/product/:id` | Full product details + structured `description[]` (`quote`, `emoji`, `b`, `text`) |
| `GET /api/purchases`, `/api/invoices`, `/api/gifts?fresh=1` | User purchases, payment invoices, gift assets |
| `GET /api/maker` | Custom emoji maker templates (`id`, `name`, `kind`, `max_len`), `price`, `packs`, `paint` |
| `GET /api/aiphoto` | AI image generator pricing (`price_gen`, `price_edit`), limits, `styles[]` |
| `GET /api/claude` | `base_url`, `rate`, `models[]` (`id`, `in_usd`/`in_rub`, `out_usd`/`out_rub`), `presets`, `limits` |
| `POST /api/voice/session` | Starts voice assistant session |
| `GET /api/media/{card/*,product/*,wallpaper/*,maker/*}` & `/api/emoji/:id` | Video/image cards (`200`/`206`), wallpapers, TGS/Lottie JSONs, `.mask.png` + `.dark.mp4` |
| `GET /api/wallpaper` (`405`), `GET /api/requisites` (`400`) | Method/param-restricted endpoints |
