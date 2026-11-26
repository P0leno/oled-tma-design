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
| [`SKILL.md`](./SKILL.md) | Главная инструкция для агента: визуальная ДНК, материалы, кривые движения и чеклист |
| [`references/effects-and-shaders.md`](./references/effects-and-shaders.md) | GLSL-шейдеры (`GrainGradient`, `PaperTexture`, FBM Voice Orb), снег, конфетти и Liquid Glass |
| [`references/tokens-and-motion.md`](./references/tokens-and-motion.md) | Все CSS-токены (`--ui-*` и `.sv`), типографика, тени, progressive top-blur и анимации |
| [`references/screens-and-components.md`](./references/screens-and-components.md) | Спецификации 15+ экранов и компонентов: Hero, 2×2 плитки, плавающий док, Profile Bento, Topup, Claude API, AI Photo, Emoji Maker |
| [`references/site-structure-and-api.md`](./references/site-structure-and-api.md) | Архитектура роутов, авторизация `Authorization: tma <initData>` и карта API-эндпоинтов |
| [`resources/tokens.css`](./resources/tokens.css) | Готовый CSS-файл с переменными, Android-фоллбэком без `backdrop-filter` и стилями дока |
| [`resources/effects.css`](./resources/effects.css) | Готовые CSS-примитивы: Liquid Glass рамки, 8-ступенчатый top-blur, `[data-shine]`, `.rich-quote` и View Transitions |
| [`examples/TmaStorefrontDemo.tsx`](./examples/TmaStorefrontDemo.tsx) | Интерактивный React + Tailwind компонент с 8-step blur, пружинным доком, `.rich-quote` sheet и блеском CTA |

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

### Варианты навигации

1. **Единый плавающий док (`sher.wtf`)** — центрированная пилюля (`max-width: 284px`, `border-radius: 999px`) со скользящей пружинной подложкой (`0.42s cubic-bezier(.32, 1.25, .5, 1)`).
2. **Док + отдельный профиль (`strivershop.ru`)** — `3`-вкладочная пилюля (`Товары | Покупки | О шопе`) + отдельная круглая кнопка профиля справа и парящий голосовой орб `56×56`.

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
