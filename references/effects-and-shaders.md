# Effects, Shaders, Profile Scroll Animations & Open/Close Physics

Complete visual effects, WebGL shaders, scroll-activated blur, and open/close transitions for OLED Telegram Mini Apps (`commerce` default + `minimal` variation).

---

## 1. Open / Close & State Transition Matrix

| Element | Open / Enter | Close / Exit | Notes & Physics |
|---|---|---|---|
| **Bottom Sheet (`animate-product-*`)** | `0.42s cubic-bezier(0.32, 0.72, 0, 1)` (`translateY(100vh) -> 0`) | `0.42s cubic-bezier(0.4, 0, 0.2, 1)` (`0 -> translateY(100vh)`) | Native iOS sheet glide; `border-radius: 34px 34px 0 0` (`16px` Android) |
| **Compact Sheet (`animate-sheet-*`)** | `0.32s cubic-bezier(0.22, 1, 0.36, 1)` (`opacity: 0; translateY(100%) -> 0`) | `0.32s cubic-bezier(0.4, 0, 0.2, 1)` | Paired with `#0000008c` + `blur(6px)` backdrop (`0.2s` in, `0.32s` out) |
| **Center Dialog (`st-modal-card`)** | `0.22s cubic-bezier(0.22, 1, 0.36, 1)` (`translateY(8px) scale(0.96) -> 1`) | `0.18s ease-out` fade | Width `min(340px, 100%)`, `border-radius: 24px` |
| **Route View Transition** | `0.2s cubic-bezier(0.26, 0.08, 0.25, 1)` (`opacity: 0; blur(2px); scale(0.99) -> 1`) | `0.2s` (`opacity: 0; blur(2px); scale(1.02)`) | Native CSS `::view-transition-old/new(root)` |
| **`commerce` `3+1` Dock Pill** | `420ms cubic-bezier(0.22, 1, 0.36, 1)` slide + pointer scrub (`0ms` while dragging) | `scale(0.92)` (`150ms`) on active press | Compact scroll mode scales dock row to `0.84` (`380ms`) |
| **`minimal` Unified Dock Plate** | `0.42s cubic-bezier(0.32, 1.25, 0.5, 1)` spring slide | `scale(0.92)` on active icon press | `[data-compact]` shrinks height `60px -> 46px` & hides labels |
| **Numeric Digit Roll** | `0.28s` CSS `linear()` spring (`translateY(10px) scale(0.5) blur(2px) -> 0`) | `0.22s cubic-bezier(0.4, 0, 0.2, 1)` (`translateY(-10px) scale(0.5) blur(2px)`) | Fires on currency/amount changes |
| **Scroll Top-Blur** | `opacity 0 -> 1` (`0.18s ease-out`) when `scrollY > 2` | `opacity 1 -> 0` at `scrollY <= 2` | 8 overlapping `12.5%` masked `backdrop-filter` slices (`0.195px` → `25px`) |
| **Split-Word Title (`<h1>`)** | `0.4s cubic-bezier(0.23, 1, 0.32, 1)` (`opacity: 0; translateY(6px) -> 0`) | Replaced on route change (`key={route}`) | Per-token stagger (`calc(var(--delay) + var(--index) * var(--stagger))`) |
| **Voice Assistant Overlay** | `0.2s` fade-in + orb render | `0.36s cubic-bezier(0.55, 0, 1, 0.45)` fade-out + orb `scale(.55)` + controls `translateY(16px)` | Clean staged teardown |
| **Copy-ID Pill Morph** | `0.4s cubic-bezier(0.34, 1.56, 0.64, 1)` (`scale(.3) rotate(-30deg) -> none`) | Reverts after `1800ms` | Pill turns `--ui-confirm` (`#4fb772` / `#4fb7722e`) |
| **Skeleton Shimmer** | `1.2s linear infinite` (`-160px -> calc(100% + 160px)`) or `1.3s` `250%` sweep | Fades out on data load | `.skeleton-tile` (`#232327` / `#303036`), `.tma-skeleton-wide` (`#151517` / `#232327`) |
| **Gradient Text Reveal** | `0.9s cubic-bezier(0.33, 1, 0.68, 1)` (`mask-position: 100% -> 0`) | — | `.animate-text-reveal` (`linear-gradient(90deg,#000 45%,#0000 55%)`) |
| **Top Toast** | `0.38s cubic-bezier(0.22, 1, 0.36, 1)` (`translateY(-100% - safe-top - 24px) -> 0`) | `0.28s` upward exit | `.toast-in` / `.toast-out` |
| **Button Hourglass** | `3.03s steps(91, end) infinite` (`translateX(-1638px)`) | — | `18×18` sprite sheet inside busy CTA buttons |
| **Error & Pulse Feedback** | `.animate-shake` (`-8px, 7px, -5px, 3px`) / `.animate-pick-pulse` (`1.4s`) | — | Input errors and style-selection pulse |

---

## 2. Profile Hero Backdrops & Halo Micro-Animations

### A. `commerce` Profile *(Default)*
- **Blurred User Avatar Backdrop**: `photo_url` / `avatar_url` scaled `scale-125 object-cover blur-[44px] opacity-70` (`bottom: -80px`), faded via `from-transparent via-base/40 to-base`.
- **Concentric Gift Pattern Rings**: 4 rings centered at `calc(var(--safe-top) + 62px)` (`r: 84/128/172/216`, `n: 8/12/16/20`, `alpha: 0.20 -> 0.08`, half-step angular offset) using `mask-image` + dynamic `setHeaderColor()`.
- **Orbiting Collectible Items**: Staggered `70ms * index` fade-in icons with per-item radial glows.

### B. `minimal` Profile
- **Golden Radial Aura**: `width: 150%; height: 420px; top: -80px`, `radial-gradient(closest-side, #efb14633, #efb1460f 55%, #0000 100%)`.
- **Flanking Floating Badges**: `top: 34px; left: calc(50% + 64px)` and `top: 70px; right: calc(50% + 70px)` (`active:scale(.92)`):
  - `.tma-halo`: `3.6s ease-in-out infinite` pulse (`scale 0.94 ↔ 1.06`)
  - `.tma-halo-item`: `4.2s ease-in-out infinite` bob (`translateY(-5px) rotate(±3deg)`)
  - `.tma-spark`: `3px` glowing dots twinkling (`3s ease-in-out infinite`, `scale 0.4 ↔ 1`)
- **Frosted Balance Pill**: `backdrop-filter: blur(12px); background: #ffffff1a; border-radius: 999px`.
- **XP Bar**: `8px` track, `linear-gradient(90deg, #d9d9d9, #fff)` fill, `transition: width .8s cubic-bezier(.22, 1, .36, 1)`.

---

## 3. WebGL Shaders & Festive Physics

- **Login `GrainGradient` (`minimal`)**: Fixed `30vh` bottom canvas (`opacity: 0.26`, vertical alpha mask), `colors: ["#bcd9ea", "#6ea8cc", "#2a3f4d"]`, `softness: 0.7`, `intensity: 0.15`, `noise: 0.5`, `shape: "wave"`, `speed: 0.6`.
- **`PaperTexture` (`commerce`)**: Offscreen WebGL2 canvas (`webp` `0.94`), `u_distortion: 0.75`, `u_angle: 300`, `u_roughness: 0.4`, `u_fiber: 0.4`, `u_folds: 0.5`, `u_wrinkles: 1`, `u_wrinkleSize: 0.65`, `u_drops: 0.4`, `u_edgeFeather: 0.45`.
- **Voice Orb FBM GLSL**:
```glsl
float wave = 0.2 * sin(uv.x * 1.7 + t * 0.33) + 0.07 * sin(uv.x * 3.9 - t * 0.52);
vec2 q = vec2(fbm(uv * 1.5 + vec2(t * 0.07, 0.0)), fbm(uv * 1.5 + vec2(5.2, 1.3) - vec2(0.0, t * 0.05)));
float n = fbm(uv * 2.3 + q * 1.5 + vec2(t * 0.045, 0.0));
float h = uv.y - wave + (n - 0.5) * 0.4;
vec3 col = mix(uBottom, uTop, smoothstep(-0.3, 0.8, h));
float band = exp(-pow((h + 0.06) / 0.27, 2.0));
float cloud = smoothstep(0.32, 0.82, n + band * 0.55) * band;
col = mix(col, uCloud, clamp(cloud * 1.15, 0.0, 1.0));
col += (fbm(uv * 6.0 + q * 3.0 + t * 0.08) - 0.5) * 0.035;
```
- **Seasonal Snow & Confetti**: Snowfall `Nov 15 – Jan 20` (`z = Math.random() ** 1.15`, `size = 1.8 + z*z*12`, `vy = 14 + z*42`, sinusoidal sway), 3D SVG `snowdust` caps (`#06101e` drop-shadow), and dual-wave confetti burst (`56` + `26` particles at `110ms` delay) on header logo tap.
