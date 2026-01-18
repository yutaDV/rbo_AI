import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Prototype page that visually mimics Raiffeisen Business Online → “Персональні пропозиції”.
 * Focus: layout + draggable AI entry points + simple chat.
 *
 * Updates per request:
 * - Added lightweight “image-like” illustrations (inline SVG) closer to screenshot feel.
 * - Variant 3: replaced visible pill with a small AI badge icon; on hover shows tooltip “Підібрати з AI”.
 * - Chat drawer: added bank-like branding (yellow mark, subtle watermark, “Raiffeisen style” header band).
 * - Added bottom footer bar (as in screenshot) for more realistic banking UI.
 */

// ----------------------
// Small helpers
// ----------------------
function cn(...xs) {
  return xs.filter(Boolean).join(" ");
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function useDraggable({ initial, boundsPadding = 8 } = {}) {
  const [pos, setPos] = useState(() => initial ?? { x: 0, y: 0 });
  const draggingRef = useRef(false);
  const offsetRef = useRef({ x: 0, y: 0 });

  const onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    draggingRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    offsetRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const targetW = 1;
      const targetH = 1;

      const x = clamp(e.clientX - offsetRef.current.x, boundsPadding, vw - boundsPadding - targetW);
      const y = clamp(e.clientY - offsetRef.current.y, boundsPadding, vh - boundsPadding - targetH);
      setPos({ x, y });
    };

    const onUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [boundsPadding]);

  return { pos, setPos, bind: { onPointerDown } };
}

// ----------------------
// Icons (inline SVG)
// ----------------------
function IconChat({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M7 18l-3.5 3.5V6.5A3.5 3.5 0 017 3h10a3.5 3.5 0 013.5 3.5v7A3.5 3.5 0 0117 17H8a1 1 0 00-.7.3L7 18z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M8 8h8M8 11h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function IconSearch({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M16.7 16.7L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function IconSpark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2l1.2 4.2L17 8l-3.8 1.8L12 14l-1.2-4.2L7 8l3.8-1.8L12 2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 12l.8 2.8L22 16l-2.2 1.2L19 20l-.8-2.8L16 16l2.2-1.2L19 12z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BankMark({ className }) {
  // simple “yellow + black” bank mark (not a real logo)
  return (
    <svg viewBox="0 0 36 36" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="1.5" y="1.5" width="33" height="33" rx="6" fill="#ffcc00" stroke="#111827" strokeWidth="1.5" />
      <path
        d="M10 18h16"
        stroke="#111827"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M18 10v16"
        stroke="#111827"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ----------------------
// Offer “image-like” illustrations (SVG)
// ----------------------
function OfferIllustration({ kind }) {
  const common = "w-[92px] h-[62px]";

  if (kind === "growth") {
    return (
      <svg viewBox="0 0 140 96" className={common} xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="18" width="78" height="56" rx="10" fill="#F1F5F9" stroke="#CBD5E1" />
        <rect x="18" y="26" width="40" height="8" rx="4" fill="#CBD5E1" />
        <rect x="18" y="40" width="56" height="8" rx="4" fill="#E2E8F0" />
        <rect x="18" y="54" width="48" height="8" rx="4" fill="#E2E8F0" />
        <circle cx="108" cy="58" r="18" fill="#FFCC00" stroke="#111827" strokeWidth="3" />
        <circle cx="120" cy="46" r="12" fill="#FFCC00" stroke="#111827" strokeWidth="3" />
        <path d="M92 70l10-16 12 10 18-30" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "working") {
    return (
      <svg viewBox="0 0 140 96" className={common} xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="20" width="60" height="52" rx="10" fill="#F1F5F9" stroke="#CBD5E1" />
        <path d="M22 52h40" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
        <path d="M22 38h28" stroke="#E2E8F0" strokeWidth="8" strokeLinecap="round" />
        <rect x="82" y="24" width="46" height="46" rx="12" fill="#FFCC00" stroke="#111827" strokeWidth="3" />
        <path d="M94 50l10-12 12 8" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="105" cy="58" r="5" fill="#111827" />
      </svg>
    );
  }

  if (kind === "revolving") {
    return (
      <svg viewBox="0 0 140 96" className={common} xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="26" width="76" height="44" rx="12" fill="#F1F5F9" stroke="#CBD5E1" />
        <path d="M30 46h52" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
        <path d="M48 22c12-10 34-10 46 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M98 24l-6 0 0-6" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M92 74c-12 10-34 10-46 0" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M42 72l6 0 0 6" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="110" cy="56" r="12" fill="#FFCC00" stroke="#111827" strokeWidth="3" />
      </svg>
    );
  }

  if (kind === "inventory") {
    return (
      <svg viewBox="0 0 140 96" className={common} xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="30" width="54" height="40" rx="10" fill="#F1F5F9" stroke="#CBD5E1" />
        <path d="M26 46h38" stroke="#E2E8F0" strokeWidth="8" strokeLinecap="round" />
        <rect x="82" y="26" width="44" height="44" rx="12" fill="#F1F5F9" stroke="#CBD5E1" />
        <path d="M90 52h28" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
        <path d="M96 26V18h16v8" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="50" y="18" width="64" height="20" rx="10" fill="#FFCC00" stroke="#111827" strokeWidth="3" />
        <path d="M66 28h32" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "investment") {
    return (
      <svg viewBox="0 0 140 96" className={common} xmlns="http://www.w3.org/2000/svg">
        <path d="M22 70V40l30-18 30 18v30" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="3" strokeLinejoin="round" />
        <path d="M42 70V50h20v20" fill="#E2E8F0" />
        <rect x="92" y="26" width="34" height="44" rx="10" fill="#FFCC00" stroke="#111827" strokeWidth="3" />
        <path d="M100 56l8-10 10 7" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 5-7-9
  return (
    <svg viewBox="0 0 140 96" className={common} xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="24" width="90" height="48" rx="14" fill="#FFCC00" stroke="#111827" strokeWidth="3" />
      <path d="M28 52h66" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
      <rect x="110" y="30" width="18" height="36" rx="9" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="3" />
      <path d="M118 42v12" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 40h18M40 64h34" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

// ----------------------
// Chat drawer
// ----------------------
function ChatDrawer({ open, onClose, onSend, messages, draft, setDraft }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      <div className="absolute right-4 bottom-4 w-[392px] max-w-[94vw] h-[540px] max-h-[82vh] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Branding band */}
        <div className="h-14 px-4 flex items-center justify-between bg-[#2d3a4a] text-white border-b border-black/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9">
              <BankMark className="w-9 h-9" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">AI-помічник банку</div>
              <div className="text-[11px] opacity-80">Кредити • Персональні пропозиції</div>
            </div>
          </div>
          <button
            className="text-white/80 hover:text-white text-sm px-2 py-1 rounded-md hover:bg-white/10"
            onClick={onClose}
          >
            Закрити
          </button>
        </div>

        {/* Watermark */}
        <div className="relative flex-1 overflow-hidden">
          <div className="pointer-events-none absolute -right-10 -top-10 opacity-[0.06]">
            <BankMark className="w-[220px] h-[220px]" />
          </div>

          <div className="h-full p-4 overflow-auto bg-white">
            {messages.map((m, idx) => (
              <div key={idx} className={cn("mb-3 flex", m.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[86%] rounded-2xl px-3 py-2 text-sm leading-snug",
                    m.role === "user"
                      ? "bg-slate-900 text-white rounded-br-md"
                      : "bg-slate-100 text-slate-900 rounded-bl-md border border-slate-200"
                  )}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 border-t border-slate-200 bg-white">
          <div className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onSend();
              }}
              placeholder="Напишіть запитання…"
              className="flex-1 h-10 px-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300"
            />
            <button
              onClick={onSend}
              className="h-10 px-3 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
            >
              Надіслати
            </button>
          </div>
          <div className="mt-2 text-[11px] text-slate-500">
            Демонстраційний прототип
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------
// Main
// ----------------------
export default function RBO_PersonalOffers_Prototype() {
  const offers = useMemo(
    () => [
      {
        id: "growth",
        badge: 'Кредит "РОЗВИТОК"',
        title: "Розвиток бізнесу",
        desc: "Вільний cashflow",
        min: "50 000 грн",
        max: "9 000 000 грн",
        rate: "16% річних",
        term: "24–36 місяців",
        validTo: "10.07.2025",
      },
      {
        id: "working",
        badge: 'Кредит "ОВЕРДРАФТ 180 ДНІВ"',
        title: "Підтримка обігових коштів в операційній діяльності",
        desc: "Операційні витрати / оборот",
        min: "50 000 грн",
        max: "9 000 000 грн",
        rate: "14% річних",
        term: "24–36 місяців",
        validTo: "10.07.2025",
      },
      {
        id: "revolving",
        badge: 'Кредит "ВІДНОВЛЮВАЛЬНА КРЕДИТНА ЛІНІЯ "ДОВІРА"',
        title: "Фінансування поточних витрат",
        desc: "Кредитна лінія",
        min: "50 000 грн",
        max: "9 500 000 грн",
        rate: "Індекс UIRD (12міс) + від 7%",
        term: "12–36 місяців",
        validTo: "10.07.2025",
      },
      {
        id: "inventory",
        badge: 'Кредит "ВІДНОВЛЮВАЛЬНА КРЕДИТНА ЛІНІЯ ПІД ЗАСТАВУ"',
        title: "Для поповнення обігових коштів",
        desc: "Під заставу активів",
        min: "100 000 грн",
        max: "72 700 000 грн",
        rate: "16,7%–17,2% річних",
        term: "6–84 місяців",
        validTo: "10.07.2025",
      },
      {
        id: "investment",
        badge: 'Кредит "ІНВЕСТИЦІЙНИЙ КРЕДИТ ПІД ЗАСТАВУ"',
        title: "Фінансування інвестиційних проєктів",
        desc: "Капітальні інвестиції",
        min: "50 000 грн",
        max: "60 300 000 грн",
        rate: "16,7%–17,2% річних",
        term: "від 6 до 60 місяців",
        validTo: "10.07.2025",
      },
      {
        id: "579",
        badge: "Державна програма",
        title: "Кредит з державною програмою 5–7–9%",
        desc: "Для інвестицій та поповнення обігових коштів",
        min: "—",
        max: "—",
        rate: "5–7–9%",
        term: "за умовами програми",
        validTo: "—",
        highlight: true,
      },
    ],
    []
  );

  // Chat
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      role: "bot",
      text: "Привіт! Я AI-помічник банку. Допоможу розібратись у кредитних пропозиціях. Що вас цікавить?",
    },
  ]);
  const [draft, setDraft] = useState("");

  const openChat = () => setChatOpen(true);
  const closeChat = () => setChatOpen(false);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setDraft("");
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "bot",
          text: "",
        },
      ]);
    }, 250);
  };

  // Draggables
  const floatBtn = useDraggable({ initial: { x: window.innerWidth - 170, y: window.innerHeight - 112 } });
  const embeddedBlock = useDraggable({ initial: { x: 332, y: 168 } });

  // Variant 3: AI badge positions inside each card (draggable in card bounds)
  const [aiBadgePos, setAiBadgePos] = useState(() => {
    const base = {};
    offers.forEach((o) => {
      base[o.id] = { x: 0, y: 0 }; // relative to anchor
    });
    return base;
  });

  const startBadgeDrag = (offerId, e) => {
    if (e.button != null && e.button !== 0) return;
    const card = e.currentTarget.closest("[data-card]");
    const badge = e.currentTarget;
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const badgeRect = badge.getBoundingClientRect();
    const offset = { x: e.clientX - badgeRect.left, y: e.clientY - badgeRect.top };

    let dragging = true;
    const onMove = (ev) => {
      if (!dragging) return;
      const x = clamp(ev.clientX - cardRect.left - offset.x, 0, cardRect.width - badgeRect.width);
      const y = clamp(ev.clientY - cardRect.top - offset.y, 0, cardRect.height - badgeRect.height);
      setAiBadgePos((p) => ({ ...p, [offerId]: { x, y } }));
    };
    const onUp = () => {
      dragging = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const sidebarW = 280;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Top header */}
      <header className="h-14 bg-[#2d3a4a] text-white flex items-center justify-between px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#ffcc00] rounded-sm border border-black/60" />
            <div className="leading-tight">
              <div className="text-xs font-semibold tracking-wide">Raiffeisen</div>
              <div className="text-[10px] opacity-80">BUSINESS ONLINE</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 ml-2">
            <span className="text-[11px] bg-white/10 px-2 py-1 rounded-md">УКР</span>
            <span className="text-[11px] opacity-80">▾</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center gap-2 h-9 px-3 rounded-lg bg-white/10 hover:bg-white/15">
            <IconSearch className="w-4 h-4" />
            <span className="text-sm">Пошук</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="text-right leading-tight">
              <div className="text-sm font-semibold">ТОВ «ОМЕГА»</div>
              <div className="text-[11px] opacity-80">Володимир ▾</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-white/15" />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="bg-white border-r border-slate-200 min-h-[calc(100vh-56px-64px)]" style={{ width: sidebarW }}>
          <div className="px-3 py-3 text-[11px] text-slate-500">ГОЛОВНА</div>

          <nav className="px-2 pb-4">
            {[
              "ПЛАТЕЖІ",
              "ВАЛЮТНІ ОПЕРАЦІЇ",
              "ДОКУМЕНТИ",
              "РАХУНКИ",
              "КАРТКИ",
              "ВИПИСКИ ТА ОБОРОТИ",
            ].map((x) => (
              <div key={x} className="h-9 px-3 rounded-lg flex items-center text-[12px] text-slate-700 hover:bg-slate-50">
                <div className="w-5 h-5 rounded bg-slate-200 mr-3" />
                {x}
              </div>
            ))}

            <div className="mt-1">
              {[
                "ДЕПОЗИТИ",
                "ДОВІДНИКИ",
                "ЛИСТИ",
              ].map((x) => (
                <div key={x} className="h-9 px-3 rounded-lg flex items-center text-[12px] text-slate-700 hover:bg-slate-50">
                  <div className="w-5 h-5 rounded bg-slate-200 mr-3" />
                  {x}
                </div>
              ))}

              {/* Active section */}
              <div className="mt-2">
                <div className="h-9 px-3 rounded-lg flex items-center text-[12px] font-semibold bg-amber-50 text-slate-900 border border-amber-200">
                  <div className="w-5 h-5 rounded bg-amber-200 mr-3" />
                  КРЕДИТИ
                </div>
              </div>
            </div>

            <div className="mt-3">
              <div className="h-9 px-3 rounded-lg flex items-center text-[12px] text-slate-700 hover:bg-slate-50">
                <div className="w-5 h-5 rounded bg-slate-200 mr-3" />
                ЗГОРНУТИ
              </div>
            </div>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          {/* Breadcrumb */}
          <div className="px-6 pt-5 text-[11px] text-slate-500">
            <span className="text-slate-400">Головна</span> <span className="mx-1">›</span> Персональні пропозиції
          </div>

          <div className="px-6 pb-10">
            <div className="flex items-start justify-between gap-4 pt-2">
              <h1 className="text-2xl font-semibold">Персональні пропозиції</h1>
              <div className="hidden lg:flex items-center gap-2 text-[12px] text-slate-500">
                <span className="bg-white border border-slate-200 rounded-lg px-3 py-2">Оновлено</span>
                <span className="bg-white border border-slate-200 rounded-lg px-3 py-2">Служба підтримки</span>
              </div>
            </div>

            {/* Tabs / chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="h-9 px-4 rounded-full bg-white border border-slate-300 text-sm font-semibold shadow-sm">Кредити</button>
              <button className="h-9 px-4 rounded-full bg-slate-100 border border-slate-300 text-sm text-slate-700 hover:bg-slate-200/60">
                Тендерні гарантії
              </button>
              <button className="h-9 px-4 rounded-full bg-slate-100 border border-slate-300 text-sm text-slate-700 hover:bg-slate-200/60">
                Кредитні картки
              </button>
            </div>

            {/* Offers list */}
            <div className="mt-5 space-y-3">
              {offers.map((o) => (
                <div
                  key={o.id}
                  data-card
                  className={cn(
                    "relative bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden",
                    o.highlight ? "border-amber-200" : ""
                  )}
                >
                  <div className="flex">
                    {/* Left illustration */}
                    <div className="w-[110px] md:w-[140px] bg-slate-50 border-r border-slate-200 flex items-center justify-center">
                      <OfferIllustration kind={o.id} />
                    </div>

                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-[11px] uppercase tracking-wide text-slate-500">{o.badge}</div>
                          <div className="mt-1 text-[16px] font-semibold text-slate-900">{o.title}</div>
                          <div className="mt-1 text-[12px] text-slate-600">{o.desc}</div>
                        </div>
                        <button className="h-9 px-4 rounded-lg border border-slate-300 bg-white text-sm font-semibold hover:bg-slate-50">
                          Деталі та оформлення
                        </button>
                      </div>

                      <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-3">
                        <InfoCell label="Мінімальний ліміт" value={o.min} />
                        <InfoCell label="Максимальний ліміт" value={o.max} />
                        <InfoCell label="Відсоткова ставка" value={o.rate} />
                        <InfoCell label="Строк" value={o.term} />
                        <InfoCell label="Пропозиція діє" value={o.validTo} />
                      </div>
                    </div>
                  </div>

                  {/* Variant 3: AI badge (small) with hover tooltip; draggable inside card; click opens chat */}
                  <div
                    className="absolute z-10"
                    style={{ left: 18 + (aiBadgePos[o.id]?.x ?? 0), top: 16 + (aiBadgePos[o.id]?.y ?? 0) }}
                  >
                    <button
                      onPointerDown={(e) => startBadgeDrag(o.id, e)}
                      onClick={openChat}
                      className="group cursor-grab active:cursor-grabbing select-none w-8 h-8 rounded-full bg-white border border-slate-300 shadow-sm flex items-center justify-center hover:bg-slate-50"
                      title="Перетягніть або клікніть"
                    >
                      <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-[11px] font-extrabold border border-amber-200">
                        AI
                      </span>
                      <span className="absolute left-10 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="whitespace-nowrap text-[12px] font-semibold bg-slate-900 text-white px-2.5 py-1.5 rounded-lg shadow-lg">
                          Підібрати з AI
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-[11px] text-slate-500">
              * Дані на екрані — демонстраційні
            </div>
          </div>
        </main>
      </div>

      {/* Variant 2: embedded draggable block */}
      <div className="fixed z-40" style={{ left: embeddedBlock.pos.x, top: embeddedBlock.pos.y }}>
        <div
          {...embeddedBlock.bind}
          className="cursor-grab active:cursor-grabbing w-[360px] max-w-[78vw] bg-white border border-slate-200 rounded-xl shadow-sm p-3"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 border border-amber-200">
              <IconSpark className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">Не знаєте, який кредит підійде?</div>
              <div className="text-[12px] text-slate-600 mt-0.5">Запитайте АІ-помічника </div>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={openChat} className="h-9 px-3 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800">
                  Відкрити чат
                </button>
                <div className="text-[11px] text-slate-500"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Variant 1: floating draggable button */}
      <div className="fixed z-40" style={{ left: floatBtn.pos.x, top: floatBtn.pos.y }}>
        <button
          {...floatBtn.bind}
          onClick={openChat}
          className="cursor-grab active:cursor-grabbing select-none flex items-center gap-2 h-12 pl-3 pr-4 rounded-full bg-slate-900 text-white shadow-xl hover:bg-slate-800"
          title="Перетягніть або клікніть"
        >
          <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
            <IconChat className="w-5 h-5" />
          </span>
          <span className="text-sm font-semibold">Потрібна допомога?</span>
        </button>
      </div>

      {/* Bottom footer (like in screenshot) */}
      <footer className="h-16 bg-[#2d3a4a] text-white/90 border-t border-black/20 flex items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8">
            <BankMark className="w-8 h-8" />
          </div>
          <div className="leading-tight">
            <div className="text-[12px] font-semibold">Підтримка клієнтів</div>
            <div className="text-[11px] opacity-80">0 800 505 770 • Пн–Пт 08:30–20:00</div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[12px]">
          <span className="opacity-80">Новини</span>
          <span className="opacity-80">Відділення та банкомати</span>
          <span className="opacity-80">Послуги</span>
          <span className="opacity-80">Замовити готівку</span>
        </div>
        <div className="hidden lg:flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-black/25 flex items-center justify-center font-extrabold">5•7•9</div>
        </div>
      </footer>

      <ChatDrawer open={chatOpen} onClose={closeChat} onSend={send} messages={messages} draft={draft} setDraft={setDraft} />
    </div>
  );
}

function InfoCell({ label, value }) {
  return (
    <div className="min-w-0">
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-0.5 text-sm font-semibold text-slate-900 truncate" title={value}>
        {value}
      </div>
    </div>
  );
}
