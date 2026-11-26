# Design Tokens, Surfaces, Shaders & Motion

Extracted from `sher.wtf` (`index-XLEe9IOW.css`, `TopupSheet-DCjKL7r3.css`, `index-BJ1K6W8F.js`) and `strivershop.ru` (`index-CcqzN9jm.css`).

## 1. Color System

### Shell Tokens (`:root`)
| Token | Value | Role |
|---|---|---|
| `--ui-bg` | `#000` | True OLED page canvas |
| `--ui-card` | `#121212` (`#121212e6` translucent) | Default card & dock base |
| `--ui-card-raised` | `#252525` (`#252525eb`) | Active dock plate, raised pills |
| `--sheet-bg` | `#141414` | Modal bottom sheet surface |
| `--sheet-card` | `#1f1f1f` | Grouped cards inside sheets |
| `--ui-text` | `#ededed` | Primary headings & values |
| `--ui-text-2` | `#bababa` | Secondary body copy |
| `--ui-hint` | `#8c8c8c` | Subtitles, placeholders, footer links |
| `--ui-separator` | `#8c8c8c33` | Hairline dividers |
| `--ui-destructive` | `#e5484d` | Errors, deficits, destructive links |
| `--ui-confirm` | `#4fb772` | Verified / age badge / positive status |
| `--ui-star` | `#efb146` | Telegram Stars / reward highlights |
| `--toast-background` | `#242424f0` | Floating snackbar/toast pill |

### Storefront `.sv` Tokens (Shared with `strivershop.ru`)
| Token | Value | Role |
|---|---|---|
| `--color-base` | `#000` | Base OLED background |
| `--color-nav` | `#18181bd1` (`#141416` on Android) | Frosted nav/header backdrop |
| `--color-nav-pill` | `#ffffff12` | Translucent pill inside nav |
| `--color-tile` | `#151517` | 2-col service/product tile background |
| `--color-raised` | `#121214` | Elevated container |
| `--color-layer-1` / `-2` | `#101012` / `#0b0b0c` | Subtle stacked background layers |
| `--color-sheet` | `#09090a` | Deep sheet backdrop |
| `--color-surface` / `-2` / `-3` | `#232327` / `#2c2c31` / `#36363c` | Search inputs, hover states, active controls |
| `--color-chip` | `#1c1c1f` | Quick-amount & filter chips |
| `--color-separator` | `#303036` | List row dividers |
| `--color-border` / `-strong` | `#ffffff12` / `#ffffff24` | Hairline borders |
| `--color-ink` / `-dim` / `-faint` | `#f3f3f3` / `#9a9a9a` / `#616161` | Text hierarchy |
| `--color-cta` / `--color-cta-ink` | `#f3f3f3` / `#111` | High-contrast white pill button |
| `--color-link` | `#8ab4f8` | Inline links |
| `--color-danger` / `--color-warning` | `#ff4d4f` / `#f5a623` | Alerts & warnings |

### Accent Badges Observed in UI
- **Telegram Auth CTA** (login screen only): `#119af5` (hover `#2fa8f9`), `height: 48px`, `border-radius: 100px`.
- **`Популярное ♥` Badge**: Deep crimson tinted pill (`rgba(229, 72, 77, 0.16)` background, `#ff6b72` text/heart).
- **Checker Age Output**: Bright green (`#22c55e` / `--ui-confirm` `#4fb772`).

## 2. Typography & Spacing

- **Primary UI Stack**: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter Variable", "Segoe UI", Roboto, sans-serif`
- **Rounded Stack**: `"Google Sans", "SF Pro Rounded", ui-rounded, -apple-system, system-ui, sans-serif`
- **Mono Stack**: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`
- **Header Title (`h1`)**: `font-size: clamp(22px, 7vw, 28px)`, `font-weight: 700`, `letter-spacing: -0.02em`, lowercase (`каталог`, `покупки`, `профиль`).
- **Spacing**: `--side-padding: 16px` (Apple/iOS feel), `--head-h: 56px`, grid gap `10px`, `--bottom-clearance` / `.app-body` bottom padding `calc(110px + env(safe-area-inset-bottom, 0px))`.
- **Radii**: Hero card `28px`, category cards `22px`, login card `28px`, sheets `24px–28px` top corners, pills/docks/buttons `999px` / `100px`.

## 3. Shadows & Glassmorphism

- `--shadow-card`: `0 14px 40px #0000008c`
- `--shadow-nav`: `0 10px 34px #00000073`
- `--shadow-float`: `0 8px 26px #00000061`
- `--shadow-stack`: `0 3px 8px #00000080`
- `--scrim`: `#0000008c`
- **Material Surface**: `background: rgb(from var(--tg-theme-section-bg-color) r g b / 84%)`, `backdrop-filter: blur(30px) saturate(10)`
- **Floating Dock Bar**: `background: #12121299`, `backdrop-filter: blur(12px)`, `border-top: 1px solid #ffffff0d`, `border-radius: 999px`.
- **Progressive 8-Step Top Blur** (for sticky sheet/scroll edges): 8 layered `<i>` strips with stepped `backdrop-filter: blur(0.195313px)` doubling up to `blur(25px)` masked by `linear-gradient(to top, transparent calc(var(--s) * 12.5%), #000 ...)`.

## 4. Motion & Atmospheric Effects

- **Dock Active Plate**: `transition: transform .42s cubic-bezier(.32,1.25,.5,1), width .42s ..., height .42s ...` (slight spring overshoot).
- **Sheet Entrance**: `.32s cubic-bezier(.22,1,.36,1) both sheet-in`.
- **Content Entrance**: `.animate-fade-up` with `cubic-bezier(.22,1,.36,1)`.
- **Login Background Glow (`.st-glow`)**: Fixed bottom `30vh` WebGL2 Paper Shaders canvas at `opacity: 0.26` with vertical alpha mask `linear-gradient(#0000 0%, #00000080 55%, #000 100%)`.
- **Ambient Seasonal Snow**: Lightweight low-opacity particle `<canvas>` across authenticated screens, respecting `prefers-reduced-motion`.
