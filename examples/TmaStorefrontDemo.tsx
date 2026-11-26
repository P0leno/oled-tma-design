import React, { useState } from "react";

type ProductItem = {
  id: string;
  title: string;
  price: number;
  priceLabel: string;
  stockLabel: string;
  badge?: string;
  lowStock?: boolean;
  progress: number;
  accent: string;
  description: { heading: string; body: string }[];
};

const PRODUCTS: ProductItem[] = [
  {
    id: "tg-aged",
    title: "Аккаунты Telegram",
    price: 104,
    priceLabel: "от 52 ₽",
    stockLabel: "1093 шт",
    progress: 100,
    accent: "#119af5",
    description: [
      { heading: "Что входит:", body: "Аккаунты с отлегой 30–60+ дней, чистая история, выдача сразу после оплаты." },
      { heading: "Как получить?", body: "После оплаты код входа и данные появятся в разделе «Покупки»." },
    ],
  },
  {
    id: "sms",
    title: "Номера для SMS",
    price: 12,
    priceLabel: "от 8 ₽",
    stockLabel: "4 шт",
    badge: "NEW",
    lowStock: true,
    progress: 22,
    accent: "#4fb772",
    description: [
      { heading: "Что входит:", body: "Одноразовый номер для приёма SMS под OpenAI, Claude, Google и 700+ сервисов." },
    ],
  },
  {
    id: "ai",
    title: "ИИ-подписки",
    price: 699,
    priceLabel: "от 82 ₽",
    stockLabel: "21 шт",
    badge: "NEW",
    progress: 68,
    accent: "#8ab4f8",
    description: [
      { heading: "Что входит:", body: "Официальные подписки и API-ключи (Claude, ChatGPT, Gemini) с гарантией срока." },
    ],
  },
  {
    id: "mail",
    title: "Почты",
    price: 10,
    priceLabel: "от 8 ₽",
    stockLabel: "∞",
    badge: "NEW",
    progress: 100,
    accent: "#efb146",
    description: [
      { heading: "Что входит:", body: "Почтовые аккаунты с проверкой пригодности под выбранный сервис и домен." },
    ],
  },
];

/**
 * Interactive reference storefront implementing the sherdrop-tma-design shell:
 * - 8-step progressive top-blur header + split-word animated title
 * - Hero balance card with 200deg scrim & Liquid Glass utility controls
 * - 2x2 bg-tile grid with tactile active:scale-[0.97] & stock bars
 * - Spring-overshoot floating dock + iOS-curve bottom product sheet with .rich-quote & [data-shine]
 */
export function TmaStorefrontDemo() {
  const [tab, setTab] = useState<0 | 1 | 2>(0);
  const [currency, setCurrency] = useState<"RUB" | "USD">("RUB");
  const [selected, setSelected] = useState<ProductItem | null>(null);
  const [qty, setQty] = useState(1);

  const title = tab === 0 ? "каталог" : tab === 1 ? "покупки" : "профиль";

  return (
    <div className="sv relative mx-auto min-h-[100dvh] max-w-[430px] bg-base text-[var(--ui-text)]">
      {/* 8-Step Progressive Header Blur */}
      <div className="tma-topblur" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-10 flex h-[var(--head-h)] items-center justify-between px-4">
        <h1 key={title} className="animate-word-in text-[26px] font-bold tracking-[-0.02em]">
          {title}
        </h1>
        <div className="relative flex items-center rounded-full bg-white/[0.08] p-1 text-xs font-semibold">
          {(["USD", "RUB"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCurrency(item)}
              className={`rounded-full px-3 py-1 transition-colors ${
                currency === item ? "bg-[var(--ui-card-raised)] text-white" : "text-[var(--ui-hint)]"
              }`}
            >
              {item === "USD" ? "$" : "₽"}
            </button>
          ))}
        </div>
      </header>

      <main className="app-body px-4 pt-2">
        {/* Hero Balance Card */}
        <section className="relative h-[196px] overflow-hidden rounded-[28px] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(110,168,204,0.28),transparent_55%),linear-gradient(200deg,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.78)_100%)]" />
          <div className="tma-glass-border tma-glass-border--muted" aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-end gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4da6ff] text-xs font-bold text-white shadow-[var(--shadow-stack)]">
                UI
              </span>
            </div>
            <div>
              <p className="text-xs text-[var(--ui-text-2)]">Баланс</p>
              <div className="mt-1 flex items-center gap-2.5">
                <span className="text-[28px] font-bold leading-none">
                  {currency === "RUB" ? "0 ₽" : "$0"}
                </span>
                <button
                  type="button"
                  aria-label="Пополнить баланс"
                  className="relative flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white/15 text-sm font-semibold text-white transition-transform active:scale-95"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2x2 Category / Product Grid */}
        <section className="mt-2.5 grid grid-cols-2 gap-2.5">
          {PRODUCTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelected(item);
                setQty(1);
              }}
              className="animate-fade-up relative grid w-full min-w-0 grid-rows-[52px_36px_auto] content-start gap-y-2 rounded-[22px] bg-[var(--color-tile)] p-3 text-left ring-1 ring-white/[0.06] transition-transform active:scale-[0.97] [clip-path:inset(0_round_22px)]"
            >
              <div className="flex items-start justify-between">
                <span
                  className="h-9 w-9 rounded-full"
                  style={{ background: `radial-gradient(circle, ${item.accent}44, ${item.accent}18)` }}
                />
                {item.badge && (
                  <span className="rounded-full bg-[var(--color-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-ink)]">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="self-end text-[14px] font-semibold leading-snug text-[var(--color-ink)]">
                {item.title}
              </span>
              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-bold text-[var(--color-ink)]">{item.priceLabel}</span>
                  <span className={item.lowStock ? "font-semibold text-[var(--color-warning)]" : "text-[var(--ui-hint)]"}>
                    {item.stockLabel}
                  </span>
                </div>
                <div className="mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-separator)]">
                  <div
                    className={`h-full rounded-full ${item.lowStock ? "bg-[var(--color-warning)]" : "bg-white/25"}`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </section>
      </main>

      {/* Product Detail Bottom Sheet */}
      {selected && (
        <div
          className="fixed inset-0 z-30 flex items-end justify-center bg-[var(--scrim)] backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-product-in relative w-full max-w-[430px] rounded-t-[28px] bg-[var(--sheet-bg)] p-4 pb-6 ring-1 ring-white/[0.08]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-white/20" />
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[var(--ui-text)]">{selected.title}</h2>
                <p className="mt-1 text-lg font-bold text-[var(--ui-text)]">
                  {selected.price} ₽{" "}
                  <span className="ml-1.5 rounded-full bg-[var(--sheet-card)] px-2.5 py-0.5 text-xs font-medium text-[var(--ui-hint)]">
                    {selected.stockLabel}
                  </span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Закрыть"
                onClick={() => setSelected(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-lg text-[var(--ui-text)]"
              >
                ×
              </button>
            </div>

            {/* Striver-style .rich-quote Info Blocks */}
            <div className="mt-4 flex flex-col gap-2.5">
              {selected.description.map((block) => (
                <div key={block.heading} className="rich-quote relative overflow-hidden rounded-2xl p-3 pl-4 text-sm">
                  <span className="rich-quote-bar absolute inset-y-0 left-0 w-1" aria-hidden="true" />
                  <p className="font-semibold text-[var(--ui-text)]">{block.heading}</p>
                  <p className="mt-0.5 leading-snug text-[var(--ui-text-2)]">{block.body}</p>
                </div>
              ))}
            </div>

            {/* Sticky Action Bar: Stepper + Shine White CTA */}
            <div className="mt-5 flex items-center gap-2.5">
              <div className="flex h-12 items-center gap-3 rounded-full bg-[var(--sheet-card)] px-3.5 text-sm font-semibold">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span className="min-w-4 text-center">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
              <button
                type="button"
                data-shine="true"
                className="h-12 flex-1 rounded-full bg-[var(--color-cta)] text-[15px] font-semibold text-[var(--color-cta-ink)] transition-transform active:scale-[0.98]"
              >
                Купить · {selected.price * qty} ₽
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Pill Bottom Dock with Spring Active Plate */}
      <nav className="tma-dock" aria-label="Навигация">
        <div className="tma-dock-bar" style={{ ["--n" as string]: 3, ["--i" as string]: tab }}>
          <span className="tma-dock-plate" aria-hidden="true" />
          {(["каталог", "покупки", "профиль"] as const).map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setTab(idx as 0 | 1 | 2)}
              className={`relative z-10 flex h-[60px] items-center justify-center text-[12px] font-semibold transition-colors ${
                tab === idx ? "text-[var(--ui-text)]" : "text-[var(--ui-hint)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
