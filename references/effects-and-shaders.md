# Effects, Shaders, Profile Scroll Animations & Micro-Interactions

Exact visual effects extracted from `sher.wtf` (`index-BJ1K6W8F.js`, `Profile-CsCT5nLt.js`, `Profile-DSRhTTiD.css`, `TopupSheet-DCjKL7r3.css`, `Checker-CJKuYruy.css`) and `strivershop.ru` (`index-Btrob8JO.js`, `paperTexture-Bb-GHZ26.js`, `index-CcqzN9jm.css`).

---

## 1. Scroll-Activated 8-Step Top Progressive Blur (`sher.wtf` Profile & Sticky Header)
When scrolling down in `Profile`, `Catalog`, or `Orders`, `sher.wtf` does **not** put an ugly solid background or border on `<header class="app-head">`. Instead:
- An `rAF`-throttled passive `scroll` listener toggles `scrolled = Math.max(window.scrollY, document.scrollingElement?.scrollTop ?? 0) > 2`.
- When `scrolled` becomes `true`, it mounts/reveals `<TopBlur height={100} />` (or `150px` on Orders/AI views) inside `.app-head`:
  - 8 stacked `position: absolute; inset: 0` `<i>` layers whose `backdrop-filter: blur()` doubles exponentially: `0.195313px`, `0.390625px`, `0.78125px`, `1.5625px`, `3.125px`, `6.25px`, `12.5px`, `25px`.
  - Each slice is masked to an overlapping `12.5%` band (`linear-gradient(to top, transparent calc(var(--s) * 12.5%), #000 calc((var(--s) + 1) * 12.5%), #000 calc((var(--s) + 2) * 12.5%), transparent calc((var(--s) + 3) * 12.5%))`) and fades in over `0.16s ease-out`.
  - Result: as you scroll down the Profile screen, the golden radial glow, floating gifts, and avatar slide smoothly into progressive iOS frosted glass behind the sticky `профиль` title!

---

## 2. Profile Hero Backdrops, Halos & Orbiting Gifts (Both Apps)

### A. `sher.wtf` Profile Hero
- **Golden Radial Aura (`_glow_176yt_17`)**: `width: 150%; height: 420px; top: -80px; left: 50%; transform: translateX(-50%)`, `background: radial-gradient(closest-side, #efb14633, #efb1460f 55%, #0000 100%)`.
- **Flanking Interactive Gifts (`_gift` / `_gift2`)**: Positioned at `top: 34px; left: calc(50% + 64px)` and `top: 70px; right: calc(50% + 70px)` (`active:scale(.92)`), wrapped in a floating halo:
  - Radial aura: `radial-gradient(circle, color-mix(in srgb, var(--glow) 50%, transparent) 0%, transparent 68%)`, `3.6s ease-in-out infinite` scale `0.94 ↔ 1.06`.
  - Bobbing icon: `drop-shadow(0 4px 10px #00000073)`, `4.2s ease-in-out infinite` (`translateY(-5px) rotate(±3deg)`).
  - Twinkling star sparks: `3px × 3px` `#ededed` dots with `box-shadow: 0 0 6px 1px #edededb3`, `3s ease-in-out infinite` (`opacity 0 ↔ 1`, `scale 0.4 ↔ 1`).
- **Frosted Balance Pill**: `backdrop-filter: blur(12px); background: #ffffff1a; border-radius: 999px; font-variant-numeric: tabular-nums`.
- **XP Progress Bar**: `8px` track with `linear-gradient(90deg, #d9d9d9, #fff)` fill animating over `0.8s cubic-bezier(.22, 1, .36, 1)`.
- **Copy-ID Spring Morph**: Pill switches to `#4fb7722e` / `--ui-confirm` (`#4fb772`) while the copy SVG morphs into a checkmark (`0.4s cubic-bezier(.34, 1.56, .64, 1)` from `scale(.3) rotate(-30deg)`).

### B. `strivershop.ru` Profile Hero (`Ww`, `Uw`, `Hw`, `Iw`)
- **Blurred User Avatar Backdrop (`Ww`)**: Takes the user's `photo_url` / `avatar_url`, expands `bottom: -80px`, scales `scale-125 object-cover blur-[44px] opacity-70` (`transition-opacity duration-500`), and dissolves via `bg-gradient-to-b from-transparent via-base/40 to-base`.
- **Concentric Gift Pattern Stamp Rings (`Hw`)**: When a collectible look is active, renders 4 concentric rings of masked SVG stamps centered at `calc(var(--safe-top) + 62px)` with half-step angular stagger `(o + (i % 2) * 0.5) / r.n * 2π`:
  - `{ r: 84, n: 8, size: 22, alpha: 0.20 }`
  - `{ r: 128, n: 12, size: 20, alpha: 0.16 }`
  - `{ r: 172, n: 16, size: 18, alpha: 0.12 }`
  - `{ r: 216, n: 20, size: 16, alpha: 0.08 }`
  - Masked onto a `radial-gradient(circle at 50% top, c0 0, c1 260px)` and faded to `#000` at the bottom, syncing Telegram `setHeaderColor()` with the look's top color!
- **Orbiting Collectible Gifts (`Iw`)**: Non-overlapping gift buttons (`70ms * index` staggered fade-in) with colored `radial-gradient` halos and `active:scale-90` press.

---

## 3. WebGL Shaders

### A. Login Ambient Glow (`sher.wtf` — Paper Shaders `GrainGradient`)
- Fixed bottom `30vh` container `.st-glow` (`opacity: 0.26; pointer-events: none; z-index: -1`) masked with `linear-gradient(#0000 0%, #00000080 55%, #000 100%)`.
- Uniforms: `colors: ["#bcd9ea", "#6ea8cc", "#2a3f4d"]`, `colorBack: "#00000000"`, `softness: 0.7`, `intensity: 0.15`, `noise: 0.5`, `shape: "wave"`, `speed: 0.6`, `scale: 1`.

### B. Paper Texture Photo Pass (`strivershop.ru` — `paperTexture`)
Pre-renders 16:9 product banners (`aspect ~1.47`) onto an offscreen WebGL2 `<canvas>` (`webp`, quality `0.94`) with folded-paper grain:
- `u_distortion: 0.75`, `u_angle: 300`, `u_seed: 4`, `u_roughness: 0.4`, `u_roughnessSize: 0.5`, `u_fiber: 0.4`, `u_fiberSize: 0.5`, `u_folds: 0.5`, `u_wrinkles: 1`, `u_wrinkleSize: 0.65`, `u_crumples: 0`, `u_drops: 0.4`, `u_edgeFeather: 0.45`, `u_colorPaper: "#ffffff"`, `u_colorShadow: "#cccccc"`.

### C. Voice Assistant Cloud Orb (`strivershop.ru`)
High-DPI WebGL canvas (`dpr = min(devicePixelRatio, size <= 120 ? 3 : 2)`), `dark: { top: [0.58, 0.58, 0.58], bottom: [0.81, 0.81, 0.81], cloud: [0.93, 0.93, 0.93] }`:
```glsl
float wave = 0.2 * sin(uv.x * 1.7 + t * 0.33) + 0.07 * sin(uv.x * 3.9 - t * 0.52);
vec2 q = vec2(
  fbm(uv * 1.5 + vec2(t * 0.07, 0.0)),
  fbm(uv * 1.5 + vec2(5.2, 1.3) - vec2(0.0, t * 0.05))
);
float n = fbm(uv * 2.3 + q * 1.5 + vec2(t * 0.045, 0.0));
float h = uv.y - wave + (n - 0.5) * 0.4;
vec3 col = mix(uBottom, uTop, smoothstep(-0.3, 0.8, h));
float band = exp(-pow((h + 0.06) / 0.27, 2.0));
float cloud = smoothstep(0.32, 0.82, n + band * 0.55) * band;
col = mix(col, uCloud, clamp(cloud * 1.15, 0.0, 1.0));
col += (fbm(uv * 6.0 + q * 3.0 + t * 0.08) - 0.5) * 0.035;
```

---

## 4. Liquid Glass, Motion Curves & Festive Physics

- **Apple Liquid Glass Border**: `1px` `mask-composite: exclude` ring with `linear-gradient(8deg, #fff0 0%, #ffffffe6 35% 65%, #fff0 100%)` and `mix-blend-mode: overlay` (`@supports (-apple-visual-effect: -apple-system-glass-material)` uses native Apple glass).
- **Motion Curves**:
  - Floating dock active plate: `0.42s cubic-bezier(0.32, 1.25, 0.5, 1)` (spring overshoot)
  - Product sheet slide-in / out: `0.42s cubic-bezier(0.32, 0.72, 0, 1)` / `cubic-bezier(0.4, 0, 0.2, 1)`
  - Popover/Topup modal: `0.32s cubic-bezier(0.22, 1, 0.36, 1)` (`translateY` + `scale(0.5 -> 1)` + `blur(2px -> 0)`)
  - Route View Transition: `0.2s cubic-bezier(0.26, 0.08, 0.25, 1)` (`blur(2px)` + `scale(0.99 -> 1 -> 1.02)`)
  - Split-word header `<h1>`: `0.4s cubic-bezier(0.23, 1, 0.32, 1)` (`translateY(6px)` + `opacity: 0` with per-token `--stagger`)
  - CTA Specular Shine: `3s cubic-bezier(0.4, 0, 0.6, 1) infinite` (`[data-shine="true"]`)
  - Claude API Slider: 4 staggered `.flow-dot` pulses (`0s, 0.6s, 1.2s, 1.8s` over `2.4s`) + `3s steps(36, end)` pixel-sprite animation.
- **Winter & Confetti Engine**:
  - Seasonal snow (`Nov 15 – Jan 20` or `?snow=1`): `dpr <= 1.25`, `z = Math.random() ** 1.15`, `size = 1.8 + z*z*12`, `alpha = 0.45 + z*0.5`, `vy = 14 + z*42`, sinusoidal `sway = 4 + z*14`.
  - 3D SVG snow-cap drifts (`snowdust`) over card edges with `#06101e` `feGaussianBlur(2.6)` shadow.
  - Brand-mark click burst (`un` / `Pe`): fires `56` particles immediately + `26` secondary particles after `110ms` from `getBoundingClientRect()` center with Telegram `HapticFeedback.impactOccurred("light")`.
