<div align="center">

# 🌑 sherdrop-tma-design

**Дизайн-система, архитектурные паттерны и готовые CSS-токены для OLED-чёрных Telegram Mini Apps и digital-витрин**

[![Skill Format](https://img.shields.io/badge/Agent_Skill-SKILL.md-000000?style=flat-square&logo=markdown&logoColor=white)](./SKILL.md)
[![Design System](https://img.shields.io/badge/Theme-OLED_%23000000-151517?style=flat-square)](#цветовая-система)
[![Tailwind v4](https://img.shields.io/badge/Tailwind-v4_Tokens-232327?style=flat-square&logo=tailwindcss&logoColor=38bdf8)](./resources/tokens.css)
[![License: MIT](https://img.shields.io/badge/License-MIT-252525?style=flat-square)](./LICENSE)

<br />

<img src="./assets/palette-and-components.svg" alt="Sherdrop TMA Design System Preview" width="880" />

</div>

---

## Зачем этот скилл

Скилл обучает AI-агентов (Antigravity, Claude Code, Cursor и др.) проектировать и верстать **Telegram Mini Apps** и мобильные магазины цифровых товаров в эстетике **`sher.wtf` (Sherdrop)** и **`strivershop.ru` (StriverAI Shop)**:

- **Настоящий OLED `#000000`**: принудительно переопределяет дефолтные `--tg-theme-bg-color: #212121` и фиолетовые акценты Telegram WebApp, сохраняя глубокий чёрный фон и слоистую графитовую иерархию (`#121212` → `#151517` → `#232327`).
- **Ахроматический контраст + белые CTA-пилюли**: ключевые кнопки действий выполнены в ярком `#F3F3F3` с тёмным текстом `#111111`, без «замыленных» градиентов и лишних теней.
- **Проверенные мобильные паттерны (`394×757`)**: Hero-карточка баланса с обоями, `2×2` плитки каталога с прогресс-индикатором остатка, плавающий стеклянный док с пружинной анимацией (`cubic-bezier(.32, 1.25, .5, 1)`), bottom-sheets и `.rich-quote`-блоки.

---

## Быстрая установка

### Antigravity / Gemini (глобальный скилл)

```bash
git clone https://github.com/P0leno/sherdrop-tma-design.git ~/.gemini/config/skills/sherdrop-tma-design
```

### Через `skills` CLI (если используете универсальный менеджер скиллов)

```bash
npx skills add P0leno/sherdrop-tma-design
```

### Локально в проекте

```bash
git clone https://github.com/P0leno/sherdrop-tma-design.git .agents/skills/sherdrop-tma-design
```

После установки достаточно написать агенту в промпте:
> *«Сделай Telegram Mini App витрину в стиле `sherdrop-tma-design` с каталогом, bottom-sheet карточкой товара и пополнением баланса»*

---

## Что внутри

| Файл | Назначение |
|---|---|
| [`SKILL.md`](./SKILL.md) | Главная инструкция для агента: визуальная ДНК, Quark 4-layer TabBar, иконки и чеклист |
| [`references/icons-and-assets.md`](./references/icons-and-assets.md) | Откуда брать иконки (`lucide-react`, Simple Icons, `.tgs`/Lottie), где ставить логотип и как резать стикеры |
| [`references/effects-and-shaders.md`](./references/effects-and-shaders.md) | Анимации открытия/закрытия, Quark 4-слойный док, `linear()` spring цифр, GLSL-шейдеры и снег |
| [`references/tokens-and-motion.md`](./references/tokens-and-motion.md) | Все CSS-токены (`--ui-*` и `.sv`), типографика, тени, progressive top-blur и кривые |
| [`references/screens-and-components.md`](./references/screens-and-components.md) | Детальный разбор всех карточек внутри меню (`2×2`, wide, `.st-list`, `.rich-quote`, Bento) и Quark TabBar |
| [`references/site-structure-and-api.md`](./references/site-structure-and-api.md) | Архитектура роутов, авторизация `Authorization: tma <initData>` и карта API-эндпоинтов |
| [`resources/tokens.css`](./resources/tokens.css) | Готовые OLED-токены + 4-слойный Quark TabBar в монохроме Sherdrop |
| [`resources/effects.css`](./resources/effects.css) | Liquid Glass рамки, 8-step top-blur, open/close анимации, digit-roll spring и `.rich-quote` |
| [`examples/TmaStorefrontDemo.tsx`](./examples/TmaStorefrontDemo.tsx) | Интерактивное демо: Quark 4-слойный TabBar, open/close sheet, scroll-blur профиля и digit-roll |

---

## Ключевые принципы дизайна

### Цветовая система

| Роль | Токен | Значение |
|---|---|---|
| Холст (OLED) | `--ui-bg` / `--color-base` | `#000000` |
| Карточка / тайл | `--ui-card` / `--color-tile` | `#121212` / `#151517` |
| Поверхность / ввод | `--color-surface` | `#232327` |
| Bottom Sheet | `--sheet-bg` / `--sheet-card` | `#141414` / `#1F1F1F` |
| Основная кнопка (CTA) | `--color-cta` / `--color-cta-ink` | `#F3F3F3` на `#111111` |
| Малый остаток | `--color-warning` | `#F5A623` |
| Опасное / `Hot` | `--ui-destructive` | `#E5484D` |
| Подтверждено / возраст | `--ui-confirm` | `#4FB772` |
| Внешний вход Telegram | `.st-tg` | `#119AF5` |

### Таб-бар: 4-слойная система Quark в монохроме Sherdrop

Архитектура слоёв взята из `P0leno/quark` (`TabBar.jsx`/`TabBar.css`), а цвета и форма полностью сохраняют стиль `sher.wtf`:

1. **Layer 0 (`.tma-dock-wrapper`)** — фиксированный контейнер снизу с `safe-area-inset-bottom`.
2. **Layer 1 (`.tma-dock-fade`)** — градиентная шторка затемнения `96px` под таб-баром (`rgba(0,0,0,0.95) → transparent`).
3. **Layer 2 (`.tma-dock-pill`)** — парящая пилюля `blur(25px) saturate(180%)` с внутренними бликами и тенью.
4. **Layer 3 (`.tma-dock-selector`)** — скользящая стеклянная капля (`320ms cubic-bezier(0.34, 1.3, 0.64, 1)`), которая **растягивается (`.is-stretching`: `scaleX(1.08) scaleY(0.96)`, `240ms`)** при переключении вкладки.
5. **Layer 4 (`.tma-dock-item`)** — кнопки с `active:scale(0.93)` и подпрыгиванием активной иконки (`scale(1.08) translateY(-1px)`).

### Все ключевые «красивости» и эффекты (оба приложения)

| Эффект | Приложение | Как устроено |
|---|---|---|
| **Scroll-blur шапки профиля и каталога** | `sher.wtf` | При `scrollY > 2` (через `rAF`) в sticky header включается 8-слойный `.tma-topblur` (`0.195px` → `25px`) с масками по `12.5%` — аватар, ореолы и карточки мягко тают под заголовком |
| **Золотое свечение + парящие подарки** | `sher.wtf` | В профиле над аватаром `radial-gradient(#efb14633 → #0000)`, бейджи с пульсирующим ореолом (`3.6s`), покачиванием (`4.2s ±3deg`) и искрами `3px` (`3s`) |
| **Размытый фон аватара + кольца штампов** | `strivershop.ru` | Фото пользователя `scale(1.25) blur(44px)` с плавным фейдом в `#000`, либо 4 концентрических кольца масок подарков (`r: 84/128/172/216`) + синхронизация `setHeaderColor()` |
| **Apple Liquid Glass & Specular Border** | `sher.wtf` | `1px` градиентная обводка (`mask-composite: exclude`, `8deg`, `mix-blend-mode: overlay`) и нативный `-apple-system-glass-material` |
| **Блеск CTA и физика нажатий** | Оба | Волна `[data-shine="true"]` (`3s`, `soft-light`), `active:scale-[0.97]`, spring-морфинг иконки копирования ID в зелёный `✓` |
| **WebGL-шейдеры** | Оба | `GrainGradient` на экране входа, `PaperTexture` (эффект помятой бумаги на баннерах товаров), 5-октавный FBM-шейдер голосового орба |
| **Зимний движок и конфетти** | Оба | Глубинный снегопад (`z = random()**1.15`), 3D SVG-сугробы `snowdust` и двойной залп конфетти (`56 + 26` частиц) по тапу на логотип |

### Обязательные технические правила

- **Никаких `100vh`**: используйте `100dvh` (`--shell-height`), `env(safe-area-inset-top)` и нижний отступ `calc(110px + env(safe-area-inset-bottom, 0px))` под плавающий док.
- **Override темы Telegram**: переопределяйте `--tg-theme-*` в `:root`, чтобы клиент Telegram не перекрашивал интерфейс в `#212121` или фиолетовый.
- **Производительность на Android**: при `[data-os="android"]` отключайте тяжёлый `backdrop-filter` на навигации и используйте плотный `#141416`.
- **`prefers-reduced-motion`**: отключайте декоративный снег, WebGL-свечение и пульсации при включённой настройке пользователя.

---

## Лицензия

[MIT](./LICENSE) — свободное использование в личных и коммерческих проектах.
