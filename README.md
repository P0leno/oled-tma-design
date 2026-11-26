<div align="center">

# 🌑 sherdrop-tma-design

**OLED-дизайн-система, вариации и команды для Telegram Mini Apps на базе `strivershop.ru` (основа) и `sher.wtf`**

[![Skill Format](https://img.shields.io/badge/Agent_Skill-SKILL.md-000000?style=flat-square&logo=markdown&logoColor=white)](./SKILL.md)
[![Primary Base](https://img.shields.io/badge/Primary-StriverAI_Shop-151517?style=flat-square)](#вариации)
[![Variant](https://img.shields.io/badge/Variant-Sherdrop-232327?style=flat-square)](#вариации)
[![License: MIT](https://img.shields.io/badge/License-MIT-252525?style=flat-square)](./LICENSE)

<br />

<img src="./assets/palette-and-components.svg" alt="StriverAI Shop & Sherdrop TMA Design System" width="880" />

</div>

---

## Основа и вариации

За главную основу взята архитектура и стилистика **`strivershop.ru` (StriverAI Shop)** с поддержкой вариаций из **`sher.wtf`** и физики перетягивания таблетки из **`P0leno/quark`**:

| Вариация | Док-панель | Профиль | Карточки и экраны |
|---|---|---|---|
| **`striver`** *(по умолчанию)* | `3+1`: матовая пилюля (`Товары · Покупки · О шопе`, `#18181bd1` + `blur(24px)`) + отдельная круглая кнопка `Профиль` + `Voice Orb` (`56×56`) | Размытый фон из аватара (`scale(1.25) blur(44px)`) или 4 концентрических кольца подарков (`r: 84/128/172/216`) + Bento `2×2` | Hero с логотипом слева сверху, `2×2` плитки `bg-tile` (`NEW`, amber остаток, стикеры), `.rich-quote` шторка с `- 1 +` |
| **`sherdrop`** | Единая 3-таб пилюля с подписями (`#12121299`, `blur(12px)`, `#252525`) | Золотая аура `#efb14633` + парящие бейджи с искрами + Loyalty XP + scroll-blur `.tma-topblur` | Sticky-шапка `56px` с конфетти-лого, выбор отлеги `60+ / 30+ дн`, `$` пополнение с `linear()` digit-roll |
| **`quark-motion`** *(аддон)* | Растяжение таблетки при клике и перетягивании пальцем (`scaleX(1.08) scaleY(0.94)`) + смена оттенка под таблеткой (`rgba(255,255,255,0.18)`) | — | — |
| **`winter`** / **`clean`** | 3D SVG-сугробы `snowdust` поверх дока + глубинный снегопад (`z = random()**1.15`) | Орбитальные подарки вокруг аватара | Конфетти-взрыв по тапу на логотип |

---

## Команды скилла

После установки можно вызывать конкретные команды из [`references/commands.md`](./references/commands.md):

| Команда | Что делает |
|---|---|
| `scaffold [striver\|sherdrop]` | Подключает `tokens.css` и `effects.css`, переопределяет `--tg-theme-*`, ставит `100dvh` и отступ `110px` |
| `dock [striver\|sherdrop] [+quark-motion]` | Собирает `3+1` док Striver (`scale(0.84)` при скролле) или единую пилюлю Sherdrop со скраббингом, растяжением и сменой оттенка |
| `catalog` | Собирает Hero-карточку баланса (`196px`) + сетку `2×2` (`[clip-path:inset(0_round_22px)]`) со строкой остатка |
| `product [standard\|claude\|aiphoto\|maker]` | Собирает bottom-sheet товара (`.rich-quote`, `PaperTexture` 16:9, `- 1 +`, `[data-shine]`) или экраны `Claude API`, `GPT Image`, `Emoji Maker` |
| `profile [striver\|sherdrop]` | Собирает профиль с размытым фоном аватара + кольцами подарков + Bento `2×2` (или золотым свечением и XP-баром) |
| `topup [striver\|sherdrop]` | Полноэкранное пополнение `0 ₽` + `СБП/Crypto/CryptoBot` (Striver) или шторка с `linear()` пружиной цифр (Sherdrop) |
| `effects [shaders\|snow\|voice\|blur]` | Добавляет WebGL-шейдеры (`PaperTexture`, FBM Voice Orb, `GrainGradient`), 8-слойный `.tma-topblur` и `snowdust` |
| `audit` | Проверяет override темы Telegram, fallback для Android без `backdrop-filter`, `prefers-reduced-motion` и сетку `394×757` |

---

## Быстрая установка

```bash
git clone https://github.com/P0leno/sherdrop-tma-design.git ~/.gemini/config/skills/sherdrop-tma-design
```

Локально в проект:

```bash
git clone https://github.com/P0leno/sherdrop-tma-design.git .agents/skills/sherdrop-tma-design
```

Примеры промптов:
- *«`scaffold striver` + `catalog` — собери витрину Telegram Mini App в стиле StriverAI Shop со стеклянным `3+1` доком и растяжением таблетки»*
- *«`product claude` — сделай страницу API-ключа с `.flow-dot` треком, табами ОС/IDE и `.rich-quote` блоками»*
- *«`profile striver` — добавь профиль с размытым фоном аватара, Bento `2×2` статистикой и scroll-blur шапкой»*

---

## Структура репозитория

| Файл | Назначение |
|---|---|
| [`SKILL.md`](./SKILL.md) | Главный вход: вариации, таблица команд, базовые правила |
| [`references/commands.md`](./references/commands.md) | Подробные сценарии для каждой команды и матрицы вариаций |
| [`references/screens-and-components.md`](./references/screens-and-components.md) | Анатомия `3+1` и `sherdrop` доков, карточек `2×2`, `.rich-quote`, Bento и tool-экранов |
| [`references/effects-and-shaders.md`](./references/effects-and-shaders.md) | Open/close анимации, scroll-blur `.tma-topblur`, `linear()` spring цифр, GLSL-шейдеры и `snowdust` |
| [`references/icons-and-assets.md`](./references/icons-and-assets.md) | Источники иконок (`lucide-react`, Simple Icons, `.tgs`/Lottie), баннеры и позиции логотипа |
| [`references/tokens-and-motion.md`](./references/tokens-and-motion.md) | Токены `--color-*` (`.sv`) и `--ui-*`, типографика, тени и кривые |
| [`references/site-structure-and-api.md`](./references/site-structure-and-api.md) | Роуты, `Authorization: tma <initData>` и карта API для `strivershop.ru` и `sher.wtf` |
| [`resources/tokens.css`](./resources/tokens.css) | OLED-токены (`--spot-bg`, `--hero-shine`) + стили обоих доков со stretch и сменой оттенка |
| [`resources/cards-and-glass.css`](./resources/cards-and-glass.css) | **1-в-1 стили всех стёкол и карточек** (`tma-hero-*`, `tma-tile-card`, `st-card`, `tma-bento-tile`, `tma-cell-group`, `tma-method-row`, `.rich-quote`, `tma-share-btn`) |
| [`resources/effects.css`](./resources/effects.css) | 8-step `.tma-topblur`, blur-фон профиля, open/close анимации шторки, `[data-shine]` и `.rich-quote` |
| [`examples/TmaStorefrontDemo.tsx`](./examples/TmaStorefrontDemo.tsx) | Живое React-демо с переключателем `striver ↔ sherdrop`, drag-доком, `.rich-quote` и Bento-профилем |

---

## Лицензия

[MIT](./LICENSE)
