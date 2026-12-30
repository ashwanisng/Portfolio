"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

export type Offering = { title: string; desc: string; meta: string };
export type ProcessStep = { title: string; desc: string };

type Props = {
  offerings: Offering[];
  steps: ProcessStep[];
  bookingHref: string;
  bookingLabel: string;
};

// Small line icons drawn here, one per service, in the order the services are listed.
const ICONS: ReactNode[] = [
  // AI features: a spark
  <path key="ai" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />,
  // Check-up: a pulse line
  <path key="fix" d="M3 12h4l2-5 4 10 2-5h6" />,
  // Payments: a card
  <g key="pay">
    <rect x="3" y="6" width="18" height="12" rx="2.5" />
    <path d="M3 10h18M7 14.5h4" />
  </g>,
  // Live data: a rising chart
  <path key="live" d="M4 18l5-6 4 3 7-9M15 6h5v5" />,
  // Part-time: two people
  <g key="team">
    <circle cx="9" cy="8.5" r="3" />
    <path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" />
    <circle cx="17" cy="9.5" r="2.4" />
    <path d="M16 14.6c2.4-.2 4 1.1 4.6 3.9" />
  </g>
];

// The services as a list beside one detail panel: point at or pick a service and the panel
// shows it. On phones each service opens in place. The four steps below draw their line in
// once they are on screen.
export default function ServiceExplorer({ offerings, steps, bookingHref, bookingLabel }: Props) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [stepsOn, setStepsOn] = useState(false);

  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStepsOn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStepsOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = offerings.length - 1;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  // A soft light follows the pointer across the panel
  const onPanelMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = panelRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const current = offerings[active];

  return (
    <div className="svc">
      <div className="svc-layout">
        <div className="svc-list" role="tablist" aria-label="Services" aria-orientation="vertical">
          {offerings.map((o, i) => {
            const on = i === active;
            return (
              <div key={o.title} className={`svc-item ${on ? "on" : ""}`} style={{ "--i": i } as CSSProperties}>
                <button
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`svc-tab-${i}`}
                  aria-selected={on}
                  aria-controls="svc-panel"
                  tabIndex={on ? 0 : -1}
                  className="svc-tab"
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setActive(i);
                  }}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="svc-title">{o.title}</span>
                  <span className="svc-meta">{o.meta}</span>
                  <span className="svc-chevron" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="14" height="14">
                      <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                {/* On phones the details open under the service itself */}
                <div className="svc-inline">
                  <p>{o.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div
          ref={panelRef}
          id="svc-panel"
          role="tabpanel"
          aria-labelledby={`svc-tab-${active}`}
          className="svc-panel"
          onPointerMove={onPanelMove}
        >
          <div key={active} className="svc-panel-body">
            <div className="svc-panel-top">
              <span className="svc-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[active % ICONS.length]}
                </svg>
              </span>
              <span className="svc-panel-num">
                {String(active + 1).padStart(2, "0")} / {String(offerings.length).padStart(2, "0")}
              </span>
            </div>
            <h3>{current.title}</h3>
            <p>{current.desc}</p>
            <div className="svc-panel-foot">
              <span className="svc-price">{current.meta}</span>
              <a
                href={bookingHref}
                target={bookingHref.startsWith("http") ? "_blank" : undefined}
                rel={bookingHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className="btn btn-primary btn-sm"
              >
                {bookingLabel}
              </a>
            </div>
          </div>
          <div className="svc-progress" aria-hidden="true">
            {offerings.map((o, i) => (
              <span key={o.title} className={i === active ? "on" : ""} />
            ))}
          </div>
        </div>
      </div>

      <p className="svc-steps-head">How a project runs</p>
      <div ref={stepsRef} className={`svc-steps-wrap ${stepsOn ? "on" : ""}`}>
        <span className="svc-steps-line" aria-hidden="true" />
        <ol className="svc-steps">
        {steps.map((s, i) => (
          <li key={s.title} style={{ "--i": i } as CSSProperties}>
            <span className="svc-step-dot" aria-hidden="true">
              {i + 1}
            </span>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </li>
        ))}
        </ol>
      </div>

      <style jsx>{`
        .svc-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
          gap: 20px;
          align-items: stretch;
        }
        .svc-list {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--border-color);
        }
        .svc-item {
          border-bottom: 1px solid var(--border-color);
          position: relative;
        }
        .svc-item::before {
          content: "";
          position: absolute;
          left: 0;
          top: -1px;
          height: 2px;
          width: 100%;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .svc-item.on::before {
          transform: scaleX(1);
        }
        .svc-tab {
          display: grid;
          grid-template-columns: 40px 1fr auto;
          grid-template-rows: auto auto;
          column-gap: 12px;
          row-gap: 4px;
          align-items: center;
          width: 100%;
          padding: 22px 8px 22px 0;
          text-align: left;
          background: none;
          border: 0;
          color: inherit;
          cursor: pointer;
          font: inherit;
        }
        .svc-tab:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
          border-radius: 6px;
        }
        .svc-num {
          grid-row: 1 / span 2;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          transition: color 0.3s ease;
        }
        .svc-title {
          font-size: 22px;
          font-weight: 600;
          letter-spacing: -0.03em;
          color: var(--text-muted);
          transition: color 0.3s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .svc-meta {
          grid-column: 2;
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          opacity: 0.7;
        }
        .svc-chevron {
          grid-column: 3;
          grid-row: 1 / span 2;
          display: inline-flex;
          color: var(--text-muted);
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
        .svc-item.on .svc-num,
        .svc-item.on .svc-chevron {
          color: var(--accent-text);
        }
        .svc-item.on .svc-title {
          color: var(--text-primary);
          transform: translateX(6px);
        }
        .svc-item.on .svc-chevron {
          opacity: 1;
          transform: none;
        }
        .svc-tab:hover .svc-title {
          color: var(--text-primary);
        }
        .svc-inline {
          display: none;
        }
        .svc-panel {
          --mx: 50%;
          --my: 0%;
          position: relative;
          display: flex;
          flex-direction: column;
          min-height: 100%;
          padding: 36px;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          background:
            radial-gradient(420px circle at var(--mx) var(--my), rgba(var(--accent-rgb), 0.12), transparent 60%),
            radial-gradient(120% 90% at 100% 0%, rgba(var(--accent-rgb), 0.08), transparent 55%),
            var(--bg-secondary);
          overflow: hidden;
          transition: border-color 0.3s ease;
        }
        .svc-panel:hover {
          border-color: var(--accent-line);
        }
        .svc-panel::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(rgba(var(--fg-rgb), 0.07) 1px, transparent 1px);
          background-size: 18px 18px;
          mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.7), transparent 70%);
          -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.7), transparent 70%);
        }
        .svc-panel-body {
          position: relative;
          display: flex;
          flex-direction: column;
          flex: 1;
          animation: svcIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes svcIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        .svc-panel-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .svc-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 16px;
          color: var(--accent-text);
          border: 1px solid var(--accent-line);
          background: rgba(var(--accent-rgb), 0.08);
          box-shadow: 0 0 0 6px rgba(var(--accent-rgb), 0.04);
        }
        .svc-panel-num {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
        }
        .svc-panel h3 {
          font-size: 30px;
          letter-spacing: -0.04em;
          line-height: 1.1;
          margin-bottom: 14px;
        }
        .svc-panel p {
          font-size: 16px;
          line-height: 1.65;
          color: var(--text-secondary);
          margin-bottom: 28px;
          max-width: 46ch;
        }
        .svc-panel-foot {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .svc-price {
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-primary);
          padding: 8px 12px;
          border-radius: 999px;
          border: 1px solid var(--border-hover);
          background: var(--bg-primary);
        }
        .svc-progress {
          position: relative;
          display: flex;
          gap: 6px;
          margin-top: 28px;
        }
        .svc-progress span {
          height: 3px;
          flex: 1;
          border-radius: 3px;
          background: rgba(var(--fg-rgb), 0.08);
          transition: background 0.3s ease;
        }
        .svc-progress span.on {
          background: var(--accent);
        }

        .svc-steps-head {
          margin: 72px 0 24px;
          font-family: var(--font-mono);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }
        .svc-steps-wrap {
          position: relative;
        }
        .svc-steps {
          position: relative;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .svc-steps-line {
          position: absolute;
          top: 17px;
          left: 18px;
          right: 18px;
          height: 1px;
          background: var(--border-hover);
          overflow: hidden;
        }
        .svc-steps-line::after {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 1.4s cubic-bezier(0.65, 0, 0.35, 1);
        }
        .svc-steps-wrap.on .svc-steps-line::after {
          transform: scaleX(1);
        }
        .svc-steps li {
          position: relative;
          opacity: 0.35;
          transform: translateY(8px);
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 0.32s + 0.1s);
        }
        .svc-steps-wrap.on li {
          opacity: 1;
          transform: none;
        }
        .svc-step-dot {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          border: 1px solid var(--border-hover);
          background: var(--bg-primary);
          transition: color 0.4s ease, border-color 0.4s ease, background 0.4s ease, box-shadow 0.4s ease;
          transition-delay: calc(var(--i) * 0.32s + 0.2s);
        }
        .svc-steps-wrap.on .svc-step-dot {
          color: var(--accent-ink);
          border-color: var(--accent);
          background: var(--accent);
          box-shadow: 0 0 0 6px rgba(var(--accent-rgb), 0.12);
        }
        .svc-steps h4 {
          font-size: 17px;
          margin: 16px 0 6px;
          letter-spacing: -0.02em;
        }
        .svc-steps p {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        @media (max-width: 900px) {
          .svc-layout {
            grid-template-columns: 1fr;
          }
          .svc-panel {
            display: none;
          }
          .svc-chevron {
            opacity: 1;
            transform: rotate(90deg);
            transition: transform 0.3s ease;
          }
          .svc-item.on .svc-chevron {
            transform: rotate(-90deg);
          }
          .svc-item.on .svc-title {
            transform: none;
          }
          .svc-inline {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .svc-inline > p {
            overflow: hidden;
            min-height: 0;
            padding-left: 52px;
            font-size: 15px;
            line-height: 1.6;
            color: var(--text-secondary);
          }
          .svc-item.on .svc-inline {
            grid-template-rows: 1fr;
          }
          .svc-item.on .svc-inline > p {
            padding-bottom: 20px;
          }
          .svc-title {
            font-size: 19px;
          }
          .svc-steps {
            grid-template-columns: repeat(2, 1fr);
            row-gap: 32px;
          }
          .svc-steps-line {
            display: none;
          }
        }
        @media (max-width: 560px) {
          .svc-steps {
            grid-template-columns: 1fr;
          }
          .svc-inline > p {
            padding-left: 0;
          }
          .svc-tab {
            grid-template-columns: 32px 1fr auto;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .svc-panel-body {
            animation: none;
          }
          .svc-steps li,
          .svc-step-dot,
          .svc-steps-line::after,
          .svc-item::before,
          .svc-title {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
