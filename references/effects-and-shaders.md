# Effects, Shaders, Glass Materials & Micro-Interactions

Exact visual effects extracted from `sher.wtf` (`index-BJ1K6W8F.js`, `TopupSheet-DCjKL7r3.css`, `Profile-DSRhTTiD.css`) and `strivershop.ru` (`index-Btrob8JO.js`, `paperTexture-Bb-GHZ26.js`, `index-CcqzN9jm.css`).

## 1. WebGL Login Ambient Glow (`sher.wtf` — Paper Shaders `GrainGradient`)
- Fixed bottom `30vh` container `.st-glow` (`opacity: 0.26; pointer-events: none; z-index: -1`) masked vertically so the wave dissolves seamlessly into `#000`:
  - `mask-image: linear-gradient(#0000 0%, #00000080 55%, #000 100%)`
- Shader uniforms (`@paper-design/shaders` `GrainGradient`):
  - `colors`: `["#bcd9ea", "#6ea8cc", "#2a3f4d"]`
  - `colorBack`: `"#00000000"`
  - `softness`: `0.7`, `intensity`: `0.15`, `noise`: `0.5`, `shape`: `"wave"`, `speed`: `0.6`, `scale`: `1`

## 2. WebGL Paper Texture Photo Pass (`strivershop.ru` — `paperTexture`)
Product banners (`16:9` / `1.47` aspect) are pre-rendered through a WebGL2 `PaperTexture` shader to an offscreen `<canvas>` (`image/webp`, quality `0.94`) and cached, giving flat digital icons/photos a subtle creased-poster texture:
- Uniforms: `u_distortion: 0.75`, `u_angle: 300`, `u_seed: 4`, `u_roughness: 0.4`, `u_roughnessSize: 0.5`, `u_fiber: 0.4`, `u_fiberSize: 0.5`, `u_folds: 0.5`, `u_wrinkles: 1`, `u_wrinkleSize: 0.65`, `u_crumples: 0`, `u_drops: 0.4`, `u_edgeFeather: 0.45`, `u_colorPaper: "#ffffff"`, `u_colorShadow: "#cccccc"`.

## 3. WebGL Voice Assistant Cloud Orb (`strivershop.ru`)
Rendered on a high-DPI WebGL canvas (`dpr = min(devicePixelRatio, size <= 120 ? 3 : 2)`):
- **Colors**: `dark: { top: [0.58, 0.58, 0.58], bottom: [0.81, 0.81, 0.81], cloud: [0.93, 0.93, 0.93] }`
- **Fragment Shader (5-octave FBM + rolling cloud band)**:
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
col += (fbm(uv * 6.0 + q * 3.0 + t * 0.08) - 0.5) * 0.035; // subtle watercolor grain
```

## 4. Apple Liquid Glass & Progressive 8-Step Top Blur
- **Specular Glass Border**: An overlaid `1px` `mask-composite: exclude` ring with `linear-gradient(8deg, #fff0 0%, #ffffffe6 35% 65%, #fff0 100%)` and `mix-blend-mode: overlay` creates crisp iOS-like edge highlights around dark translucent pills and sheets.
- **Native Apple Glass Opt-in**: `@supports (-apple-visual-effect: -apple-system-glass-material)` swaps manual `backdrop-filter: blur(8px)` for native system glass.
- **8-Step Progressive Header Blur**: Instead of a hard `backdrop-filter` bar edge, stack 8 `position: absolute; inset: 0` `<i>` layers with `backdrop-filter: blur()` doubling from `0.195313px` to `25px`, each masked across `12.5%` overlapping bands.

## 5. Motion Signatures & Easing Curves
| Interaction | Curve / Duration | Key Detail |
|---|---|---|
| Bottom dock active plate | `0.42s cubic-bezier(0.32, 1.25, 0.5, 1)` | Spring overshoot on `translateX(calc(var(--i) * var(--cw)))` |
| Product sheet slide-in / out | `0.42s cubic-bezier(0.32, 0.72, 0, 1)` / `cubic-bezier(0.4, 0, 0.2, 1)` | Native iOS full-height sheet curve (`translateY(100vh)` -> `0`) |
| Modal / Popover (`TopupSheet`) | `0.32s cubic-bezier(0.22, 1, 0.36, 1)` | Combines `translateY` + `scale(0.5 -> 1)` + `blur(2px -> 0)` |
| Route View Transition | `0.2s cubic-bezier(0.26, 0.08, 0.25, 1)` | `scale(0.99 -> 1)` in, `scale(1 -> 1.02)` + `blur(2px)` out |
| Tile / Button press | `transition-transform active:scale-[0.97]` | Immediate physical press squish (`[clip-path:inset(0_round_22px)]`) |
| Split-word / letter `<h1>` | `0.26s cubic-bezier(0.22, 1, 0.36, 1)` | Staggered `translateY(6px)` + `opacity: 0` on route title change |
| CTA Specular Shine | `3s cubic-bezier(0.4, 0, 0.6, 1) infinite` | Soft-light white gradient sweep across primary CTAs (`[data-shine="true"]`) |
| Profile Badge Halo | `3.6s` pulse + `4.2s` bob (`±3deg`) + `3s` twinkle | Radial `--glow` aura + `3px` glowing star sparks |
| Error Shake | `0.42s` (`-2px, +4px, -7px, +7px`) | Applied to PIN/code pills and invalid amount inputs |

## 6. Seasonal Snowfall, Snowcaps & Confetti
- **Depth-Layered Snow Canvas** (active `Nov 15 – Jan 20` or `?snow=1`, disabled under `prefers-reduced-motion`):
  - `dpr = Math.min(devicePixelRatio || 1, 1.25)`
  - Per particle: `z = Math.random() ** 1.15`, `size = 1.8 + z * z * 12`, `alpha = 0.45 + z * 0.5`, `vy = 14 + z * 42 + Math.random() * 6`, horizontal sinusoidal `sway = 4 + z * 14`.
- **3D SVG Snowcaps (`strivershop.ru`)**: Soft curved SVG snowdrifts mounted with `top: -s` over hero/card edges with 3D linear highlight gradient + `feGaussianBlur(2.6)` `#06101e` (`0.55` opacity) drop-shadow.
- **Confetti Burst (`sher.wtf`)**: Tapping the top-left brand starburst (`logo-mark`) triggers a radial confetti burst from `event.currentTarget`.
