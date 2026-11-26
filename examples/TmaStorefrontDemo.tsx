import React, { useState } from "react";

type CategoryTile = {
  id: string;
  title: string;
  priceFrom: string;
  stockLabel: string;
  badge?: string;
  lowStock?: boolean;
  progress?: number;
};

const TILES: CategoryTile[] = [
  { id: "tg", title: "Аккаунты Telegram", priceFrom: "от 52 ₽", stockLabel: "1093 шт", progress: 100 },
  { id: "sms", title: "Номера для SMS", priceFrom: "от 8 ₽", stockLabel: "∞", badge: "NEW", progress: 100 },
  { id: "ai", title: "ИИ-подписки", priceFrom: "от 82 ₽", stockLabel: "4 шт", badge: "NEW", lowStock: true, progress: 22 },
  { id: "mail", title: "Почты", priceFrom: "от 8 ₽", stockLabel: "∞", badge: "NEW", progress: 100 },
];

/** Minimal reference storefront implementing the sherdrop-tma-design OLED shell. */
export function TmaStorefrontDemo() {
  const [tab, setTab] = useState<0 | 1 | 2>(0);
  const [currency, setCurrency] = useState<"RUB" | "USD">("RUB");

  return (
    <div className="sv relative mx-auto min-h-[100dvh] max-w-[430px] bg-base text-[var(--ui-text)]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-10 flex h-[var(--head-h)] items-center justify-between px-4">
        <h1 className="text-[26px] font-bold tracking-[-0.02em]">
          {tab === 0 ? "каталог" : tab === 1 ? "покупки" : "профиль"}
        </h1>
        <div className="flex items-center rounded-full bg-white/[0.08] p-1 text-xs font-semibold">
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
          <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.78)_100%)]" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-end gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4da6ff] text-xs font-bold text-white">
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
                  className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white/15 text-sm font-semibold text-white"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2x2 Category Grid */}
        <section className="mt-2.5 grid grid-cols-2 gap-2.5">
          {TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              className="relative grid h-[132px] w-full grid-rows-[40px_1fr_auto] rounded-[22px] bg-[var(--color-tile)] p-3 text-left ring-1 ring-white/[0.06] transition-transform active:scale-[0.97]"
            >
              <div className="flex items-start justify-between">
                <span className="h-8 w-8 rounded-full bg-white/[0.08]" />
                {tile.badge && (
                  <span className="rounded-full bg-[var(--color-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-ink)]">
                    {tile.badge}
                  </span>
                )}
              </div>
              <span className="self-end text-[14px] font-semibold leading-snug text-[var(--color-ink)]">
                {tile.title}
              </span>
              <div className="mt-2">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-bold text-[var(--color-ink)]">{tile.priceFrom}</span>
                  <span className={tile.lowStock ? "font-semibold text-[var(--color-warning)]" : "text-[var(--ui-hint)]"}>
                    {tile.stockLabel}
                  </span>
                </div>
                <div className="mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-separator)]">
                  <div
                    className={`h-full rounded-full ${tile.lowStock ? "bg-[var(--color-warning)]" : "bg-white/25"}`}
                    style={{ width: `${tile.progress ?? 100}%` }}
                  />
                </div>
              </div>
            </button>
          ))}
        </section>
      </main>

      {/* Floating Pill Bottom Dock */}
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
