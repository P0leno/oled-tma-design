# Design Tokens, Surfaces, Shaders & Motion

Standardized OLED dark-commerce token system (`--ui-*` shell tokens and `.sv` Tailwind v4 tokens).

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
| `--ui-star` | `#efb146` | Stars / reward highlights |
| `--toast-background` | `#242424f0` | Floating snackbar/toast pill |

### Storefront `.sv` Tokens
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
| `--color-danger` / `--color-warning` | `#ff4d4f` / `#f5a623` | Alerts & low-stock accents |

### Accent Badges
- **External Auth CTA** (login screen only): `#119af5` (hover `#2fa8f9`), `height: 48px`, `border-radius: 100px`.
- **Popular Badge**: Deep crimson tinted pill (`rgba(229, 72, 77, 0.16)` background, `#ff6b72` text/heart).
- **Verified / Positive Readout**: `#22c55e` / `--ui-confirm` `#4fb772`.

## 2. Typography & Spacing

- **Primary UI Stack**: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter Variable", "Segoe UI", Roboto, sans-serif`
- **Rounded Stack**: `"Google Sans", "SF Pro Rounded", ui-rounded, -apple-system, system-ui, sans-serif`
- **Mono Stack**: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`
- **Header Title (`h1`)**: `font-size: clamp(22px, 7vw, 28px)`, `font-weight: 700`, `letter-spacing: -0.02em`, lowercase.
- **Spacing**: `--side-padding: 16px`, `--head-h: 56px`, grid gap `10px`, `.app-body` bottom padding `calc(110px + env(safe-area-inset-bottom, 0px))`.
- **Radii**: Hero card `28px`, category cards `22px`, login card `28px`, sheets `34px 34px 0 0` (`16px` Android), pills/docks/buttons `999px` / `100px`.

## 3. Shadows & Glassmorphism

- `--spot-bg`: `radial-gradient(closest-side, #ffffff1c, #ffffff08 60%, transparent)`
- `--hero-shine`: `radial-gradient(110% 90% at 100% 0%, #ffffff13, transparent 62%)`
- `--shadow-card`: `0 14px 40px #0000008c`
- `--shadow-nav`: `0 10px 34px #00000073`
- `--shadow-float`: `0 8px 26px #00000061`
- `--shadow-stack`: `0 3px 8px #00000080`
- `--scrim`: `#0000008c`
