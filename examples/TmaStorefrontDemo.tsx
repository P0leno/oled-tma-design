import React, { useEffect, useRef, useState } from "react";

type Variant = "striver" | "sherdrop";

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
    id: "gemini",
    title: "Gemini Plus на 6 месяцев",
    price: 325,
    priceLabel: "325 ₽",
    stockLabel: "нэту",
    badge: "NEW",
    progress: 0,
    accent: "#4da6ff",
    description: [
      { heading: "Что входит:", body: "Gemini Pro, Deep Research, VEO, 400 GB облака — подписка на 6 месяцев." },
      { heading: "Как получить?", body: "После оплаты бот выдаст ссылку на страницу активации." },
    ],
  },
  {
    id: "claude",
    title: "Claude API для любых агентов",
    price: 149,
    priceLabel: "от 149 ₽",
    stockLabel: "∞",
    badge: "NEW",
    progress: 100,
    accent: "#e07a5f",
    description: [
      { heading: "Что входит:", body: "Единый API-ключ для Claude Code, Cursor, Codex и OpenCode по ценам Anthropic." },
    ],
  },
  {
    id: "chatgpt-go",
    title: "ChatGPT GO 1 месяц",
    price: 699,
    priceLabel: "699 ₽",
    stockLabel: "4 шт",
    badge: "NEW",
    lowStock: true,
    progress: 24,
    accent: "#ededed",
    description: [
      { heading: "Что входит:", body: "Официальная подписка на ваш аккаунт, память, проекты, голосовой режим." },
      { heading: "Как активировать?", body: "Вставьте session-токен на странице активации после оплаты." },
    ],
  },
  {
    id: "aiphoto",
    title: "Создать/редакт фото GPT Image",
    price: 10,
    priceLabel: "от 10 ₽",
    stockLabel: "∞",
    badge: "NEW",
    progress: 100,
    accent: "#efb146",
    description: [
      { heading: "Как работает:", body: "Выберите стиль (PS2, 80-е, 16-bit) или опишите сцену — результат придёт в чат без сжатия." },
    ],
  },
];

const ShopIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 7h12l1 12H5L6 7Z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </svg>
);

const PurchasesIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="5" width="16" height="14" rx="3" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const AboutIcon = () => (
  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" />
    <circle cx="12" cy="8" r="0.6" fill="currentColor" />
  </svg>
);

const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </svg>
);

const STRIVER_TABS = [
  { id: 0 as const, label: "Товары", Icon: ShopIcon },
  { id: 1 as const, label: "Покупки", Icon: PurchasesIcon },
  { id: 2 as const, label: "О шопе", Icon: AboutIcon },
];

const SHERDROP_TABS = [
  { id: 0 as const, label: "каталог", Icon: ShopIcon },
  { id: 1 as const, label: "покупки", Icon: PurchasesIcon },
  { id: 3 as const, label: "профиль", Icon: ProfileIcon },
];

/**
 * Interactive reference storefront defaulting to StriverAI Shop (strivershop.ru)
 * with live variant switcher (Striver <-> Sherdrop):
 * - Striver (default): 3+1 frosted dock (drag-scrub + stretch + pill tint-shift) + detached Profile button + Voice Orb
 * - Sherdrop (variant): unified 3-tab glass pill + sticky header + 8-step scroll blur + Loyalty XP card
 * - Open & close animated .rich-quote Product Sheet + [data-shine="true"] CTA
 */
export function TmaStorefrontDemo() {
  const [variant, setVariant] = useState<Variant>("striver");
  // tab: 0=Shop, 1=Purchases, 2=About (Striver), 3=Profile
  const [tab, setTab] = useState<0 | 1 | 2 | 3>(0);
  const [dragProgress, setDragProgress] = useState<number | null>(null);
  const [isStretching, setIsStretching] = useState(false);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; moved: boolean } | null>(null);
  const prevTabRef = useRef(tab);

  const [selected, setSelected] = useState<ProductItem | null>(null);
  const [closingSheet, setClosingSheet] = useState(false);
  const [qty, setQty] = useState(1);
  const [scrolled, setScrolled] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const activePillTabs = variant === "striver" ? STRIVER_TABS : SHERDROP_TABS;
  const pillIndex = activePillTabs.findIndex((t) => t.id === tab);

  useEffect(() => {
    if (prevTabRef.current !== tab) {
      setIsStretching(true);
      const timer = setTimeout(() => setIsStretching(false), 240);
      prevTabRef.current = tab;
      return () => clearTimeout(timer);
    }
  }, [tab]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(Math.max(window.scrollY, document.scrollingElement?.scrollTop ?? 0) > 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const closeSheet = () => {
    if (closingSheet) return;
    setClosingSheet(true);
    setTimeout(() => {
      setSelected(null);
      setClosingSheet(false);
    }, 360);
  };

  const handleSelectTab = (nextTab: 0 | 1 | 2 | 3) => {
    (window as unknown as { Telegram?: { WebApp?: { HapticFeedback?: { selectionChanged?: () => void } } } })
      .Telegram?.WebApp?.HapticFeedback?.selectionChanged?.();
    window.scrollTo(0, 0);
    setTab(nextTab);
  };

  const handleDockPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, moved: false };
  };

  const handleDockPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    const grid = dockRef.current;
    if (!start || !grid) return;
    if (!start.moved && Math.abs(e.clientX - start.x) < 6) return;
    start.moved = true;
    if (!grid.hasPointerCapture(e.pointerId)) grid.setPointerCapture(e.pointerId);
    const rect = grid.getBoundingClientRect();
    const cellW = rect.width / activePillTabs.length;
    const relX = e.clientX - rect.left - cellW / 2;
    setDragProgress(Math.max(0, Math.min(activePillTabs.length - 1, relX / cellW)));
  };

  const handleDockPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start?.moved || dragProgress === null) {
      setDragProgress(null);
      return;
    }
    if (dockRef.current?.hasPointerCapture(e.pointerId)) {
      dockRef.current.releasePointerCapture(e.pointerId);
    }
    const snapped = activePillTabs[Math.round(dragProgress)].id;
    setDragProgress(null);
    handleSelectTab(snapped);
  };

  const copyId = async () => {
    try {
      await navigator.clipboard?.writeText("100042");
    } catch {
      // Optional in sandboxed preview
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1800);
  };

  const currentSlideIdx = dragProgress ?? (pillIndex === -1 ? 0 : pillIndex);
  const pillVisible = dragProgress !== null || pillIndex !== -1;
  const pillStretching = dragProgress !== null || isStretching;

  return (
    <div className="sv relative mx-auto min-h-[100dvh] max-w-[430px] overflow-x-clip bg-base text-[var(--color-ink)]">
      {/* Scroll-Activated 8-Step Top Blur */}
      <div className="tma-topblur" data-active={scrolled ? "true" : undefined} aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </div>

      {/* Variation Switcher Bar (for previewing Striver default vs Sherdrop variant) */}
      <div className="sticky top-0 z-20 flex items-center justify-between px-4 pt-2 pb-1">
        {variant === "sherdrop" ? (
          <div className="flex items-center gap-2.5">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/[0.08] text-sm">✦</span>
            <h1 className="animate-word-in text-[24px] font-bold tracking-[-0.02em]">
              {tab === 0 ? "каталог" : tab === 1 ? "покупки" : "профиль"}
            </h1>
          </div>
        ) : (
          <span className="text-xs font-medium text-[var(--color-ink-dim)]">StriverAI Shop · Base</span>
        )}
        <div className="flex items-center rounded-full bg-white/[0.08] p-0.5 text-[11px] font-semibold">
          {(["striver", "sherdrop"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setVariant(v);
                if (v === "sherdrop" && tab === 2) setTab(3);
              }}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                variant === v ? "bg-[var(--ui-card-raised)] text-white" : "text-[var(--ui-hint)]"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <main className="app-body px-4 pt-1.5">
        {tab === 0 && (
          <>
            {/* Hero Balance Card */}
            <section className="relative h-[196px] overflow-hidden rounded-[28px] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(110,168,204,0.28),transparent_55%),linear-gradient(200deg,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.78)_100%)]" />
              <div className="tma-glass-border tma-glass-border--muted" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="text-[17px] font-bold tracking-[-0.02em] text-white">
                    {variant === "striver" ? "StriverAI Shop" : ""}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white/15 text-xs">🖼</span>
                    <button
                      type="button"
                      onClick={() => handleSelectTab(3)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4da6ff] text-xs font-bold text-white shadow-[var(--shadow-stack)]"
                    >
                      UI
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-white/70 uppercase">Баланс</p>
                  <div className="mt-1 flex items-center gap-2.5">
                    <span className="text-[28px] font-bold leading-none text-white">0 ₽</span>
                    <button
                      type="button"
                      aria-label="Пополнить баланс"
                      className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-white/15 text-sm font-semibold text-white active:scale-95"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 2x2 bg-tile Product Grid */}
            <section className="mt-2.5 grid grid-cols-2 gap-2.5">
              {PRODUCTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelected(item);
                    setClosingSheet(false);
                    setQty(1);
                  }}
                  className="animate-fade-up relative grid w-full min-w-0 grid-rows-[58px_36px_auto] content-start gap-y-2.5 rounded-[22px] bg-[var(--color-tile)] p-3 text-left ring-1 ring-white/[0.06] transition-transform active:scale-[0.97] [clip-path:inset(0_round_22px)]"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className="h-10 w-10 rounded-full"
                      style={{ background: `radial-gradient(circle, ${item.accent}44, ${item.accent}18)` }}
                    />
                    {item.badge && (
                      <span className="rounded-full bg-[var(--color-surface)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--color-ink)]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="self-start text-[13.5px] font-semibold leading-snug text-[var(--color-ink)]">
                    {item.title}
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between text-xs">
                      <span className={`font-bold ${item.progress === 0 ? "text-[var(--color-ink-faint)]" : "text-[var(--color-ink)]"}`}>
                        {item.priceLabel}
                      </span>
                      <span className={item.lowStock ? "font-semibold text-[var(--color-warning)]" : "text-[var(--color-ink-faint)]"}>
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
          </>
        )}

        {tab === 1 && (
          <section className="animate-fade-up flex min-h-[55dvh] flex-col items-center justify-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-tile)] text-2xl ring-1 ring-white/[0.06]">
              🛍
            </div>
            <p className="mt-3 text-[15px] text-[var(--color-ink-dim)]">Здесь будут ваши покупки</p>
          </section>
        )}

        {tab === 2 && (
          <section className="animate-fade-up flex flex-col items-center pt-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-surface)] text-2xl">✦</div>
            <h2 className="mt-3 text-2xl font-bold">StriverAI Shop</h2>
            <p className="text-sm text-[var(--color-ink-dim)]">магазин цифровых товаров</p>
            <div className="mt-5 grid w-full max-w-xs grid-cols-4 gap-3 text-xs text-[var(--color-ink-dim)]">
              {["Канал", "YouTube", "На чай", "Саппорт"].map((item) => (
                <div key={item} className="flex flex-col items-center gap-1.5">
                  <span className="h-12 w-12 rounded-full bg-[var(--color-tile)] ring-1 ring-white/[0.06]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 3 && (
          <section className="animate-fade-up relative flex flex-col gap-2.5 pb-6">
            <div className="relative flex flex-col items-center pt-5 pb-3 text-center">
              {variant === "striver" ? (
                <div className="tma-avatar-backdrop" aria-hidden="true">
                  <div className="h-full w-full scale-125 bg-[radial-gradient(circle_at_50%_20%,rgba(77,166,255,0.45),rgba(17,24,39,0.25)_55%,transparent_80%)] blur-[44px]" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-base)]/40 to-[var(--color-base)]" />
                </div>
              ) : (
                <div className="tma-profile-glow" aria-hidden="true" />
              )}

              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#4da6ff] text-[32px] font-bold text-white shadow-[var(--shadow-card)]">
                UI
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-[-0.03em]">Demo User</h2>
              <p className="text-[15px] text-[var(--color-ink-dim)]">@demo_handle</p>
              <button type="button" className="tma-frosted-pill mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 text-[15px] font-semibold">
                <span className="text-white/70">Баланс:</span>
                <span>0 ₽</span>
                <span className="text-white/50">›</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button type="button" className="h-14 rounded-[22px] bg-[var(--color-tile)] text-[15px] font-semibold ring-1 ring-white/[0.05] active:scale-[0.97]">
                Пополнить
              </button>
              <button type="button" className="h-14 rounded-[22px] bg-[var(--color-tile)] text-[15px] font-semibold ring-1 ring-white/[0.05] active:scale-[0.97]">
                {variant === "striver" ? "Передать" : "Поддержка"}
              </button>
            </div>

            {/* 2x2 Bento Stats Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-[20px] bg-[var(--color-tile)] p-3.5 ring-1 ring-white/[0.05]">
                <p className="text-xs text-[var(--color-ink-dim)]">Покупок</p>
                <p className="mt-1 text-2xl font-bold">0</p>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-faint)]">за 30 дней — ни одной</p>
              </div>
              <div className="rounded-[20px] bg-[var(--color-tile)] p-3.5 ring-1 ring-white/[0.05]">
                <p className="text-xs text-[var(--color-ink-dim)]">Потрачено</p>
                <p className="mt-1 text-2xl font-bold">0 ₽</p>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-faint)]">пока без покупок</p>
              </div>
              <div className="rounded-[20px] bg-[var(--color-tile)] p-3.5 ring-1 ring-white/[0.05]">
                <p className="text-xs text-[var(--color-ink-dim)]">С нами</p>
                <p className="mt-1 text-2xl font-bold">1 день</p>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-faint)]">новичок</p>
              </div>
              <button
                type="button"
                onClick={copyId}
                className="rounded-[20px] bg-[var(--color-tile)] p-3.5 text-left ring-1 ring-white/[0.05] active:scale-[0.97]"
              >
                <div className="flex items-center justify-between text-xs text-[var(--color-ink-dim)]">
                  <span>ID</span>
                  <span className={copiedId ? "text-[var(--ui-confirm)]" : ""}>{copiedId ? "✓" : "⧉"}</span>
                </div>
                <p className="mt-1 text-xl font-bold tabular-nums">100042</p>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-faint)]">нужен для поддержки</p>
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Open + Close Animated .rich-quote Product Detail Sheet */}
      {selected && (
        <div
          className={`fixed inset-0 z-[120] flex items-end justify-center bg-[var(--scrim)] backdrop-blur-sm ${
            closingSheet ? "tma-backdrop-out" : "tma-backdrop-in"
          }`}
          onClick={closeSheet}
        >
          <div
            className={`relative w-full max-w-[430px] rounded-t-[34px] bg-[var(--sheet-bg)] p-4 pb-6 ring-1 ring-white/[0.08] ${
              closingSheet ? "animate-product-out" : "animate-product-in"
            }`}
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
                onClick={closeSheet}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-lg text-[var(--ui-text)] active:scale-90"
              >
                ×
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              {selected.description.map((block) => (
                <div key={block.heading} className="rich-quote relative overflow-hidden rounded-2xl p-3 pl-4 text-sm">
                  <span className="rich-quote-bar absolute inset-y-0 left-0 w-1" aria-hidden="true" />
                  <p className="font-semibold text-[var(--ui-text)]">{block.heading}</p>
                  <p className="mt-0.5 leading-snug text-[var(--ui-text-2)]">{block.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <div className="flex h-12 items-center gap-3 rounded-full bg-[var(--sheet-card)] px-3.5 text-sm font-semibold">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span key={qty} className="tma-digit-in min-w-4 text-center">{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
              <button
                type="button"
                data-shine="true"
                className="h-12 flex-1 rounded-full bg-[var(--color-cta)] text-[15px] font-semibold text-[var(--color-cta-ink)] active:scale-[0.98]"
              >
                Купить · {selected.price * qty} ₽
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dock Variation Renderer: Striver 3+1 (Default) vs Sherdrop Unified */}
      {variant === "striver" ? (
        <nav className="striver-dock-wrap" aria-label="Навигация">
          <div className="striver-dock-row" data-compact={scrolled ? "true" : undefined}>
            <div className="striver-dock-pill">
              <div className="striver-dock-glass" aria-hidden="true" />
              <div
                ref={dockRef}
                className="striver-dock-grid"
                onPointerDown={handleDockPointerDown}
                onPointerMove={handleDockPointerMove}
                onPointerUp={handleDockPointerEnd}
                onPointerCancel={handleDockPointerEnd}
              >
                <div
                  aria-hidden="true"
                  className={`striver-dock-selector ${pillVisible ? "opacity-100" : "opacity-0"} ${
                    pillStretching ? "is-stretching" : ""
                  } ${dragProgress !== null ? "is-dragging" : ""}`}
                  style={{ transform: `translate3d(${currentSlideIdx * 100}%, 0, 0)` }}
                >
                  <div className="striver-dock-selector-inner" />
                </div>

                {STRIVER_TABS.map(({ id, label, Icon }) => {
                  const isActive = tab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-label={label}
                      onClick={() => handleSelectTab(id)}
                      className={`striver-dock-btn ${isActive ? "active" : ""}`}
                    >
                      <Icon />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detached Circular Profile Button */}
            <button
              type="button"
              aria-label="Профиль"
              onClick={() => handleSelectTab(3)}
              className={`striver-dock-profile ${tab === 3 ? "active" : ""}`}
            >
              <span className="striver-dock-glass" aria-hidden="true" />
              <span className="relative z-10"><ProfileIcon /></span>
            </button>
          </div>
        </nav>
      ) : (
        <div className="tma-dock">
          <nav
            ref={dockRef}
            className="tma-dock-bar"
            aria-label="Навигация"
            style={{ ["--n" as string]: SHERDROP_TABS.length, ["--i" as string]: currentSlideIdx }}
            onPointerDown={handleDockPointerDown}
            onPointerMove={handleDockPointerMove}
            onPointerUp={handleDockPointerEnd}
            onPointerCancel={handleDockPointerEnd}
          >
            <span
              aria-hidden="true"
              className={`tma-dock-plate ${pillStretching ? "is-stretching" : ""} ${
                dragProgress !== null ? "is-dragging" : ""
              }`}
            />
            {SHERDROP_TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                className={`tma-dock-tab ${tab === id ? "active" : ""}`}
                aria-label={label}
              >
                <span className="tma-dock-icon"><Icon /></span>
                <span className="tma-dock-label">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
