"use client";

import { useEffect, useState } from "react";

// Example ClosePitch follow-up, typed out as if the AI were writing it.
const DRAFT =
  "Hi Neha, thanks for the demo on Tuesday. As you asked, here's the pricing for your 6 designers. Would Thursday at 4 work to set up your team?";
const CHANNELS = ["WhatsApp", "Email", "LinkedIn"];
const TYPE_MS = 28;
const THINK_MS = 900;
const HOLD_MS = 3600;

const BASE_PRICE = 24812.4;
const START_POINTS = [
  24790, 24796, 24788, 24801, 24806, 24799, 24812, 24808, 24815, 24811, 24820, 24814,
  24809, 24818, 24823, 24817, 24826, 24821, 24816, 24824, 24830, 24822, 24819, 24812.4
];

// Illustrative UI only: a ClosePitch-style AI follow-up being written, and a sample price feed.
export default function HeroTicket() {
  // Starts fully written, so the server render and reduced-motion users see the finished draft.
  const [typed, setTyped] = useState(DRAFT.length);
  const [points, setPoints] = useState(START_POINTS);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout>;
    const write = (n: number) => {
      setTyped(n);
      if (n < DRAFT.length) {
        timer = setTimeout(() => write(n + 1), TYPE_MS);
      } else {
        timer = setTimeout(() => {
          setTyped(-1); // "thinking" before the next draft
          timer = setTimeout(() => write(0), THINK_MS);
        }, HOLD_MS);
      }
    };
    timer = setTimeout(() => {
      setTyped(-1);
      timer = setTimeout(() => write(0), THINK_MS);
    }, HOLD_MS);

    const priceTimer = setInterval(() => {
      setPoints((prev) => {
        const last = prev[prev.length - 1];
        const next = Math.round((last + (Math.random() - 0.48) * 9) * 100) / 100;
        return [...prev.slice(1), next];
      });
    }, 1400);

    return () => {
      clearTimeout(timer);
      clearInterval(priceTimer);
    };
  }, []);

  const done = typed >= DRAFT.length;
  const price = points[points.length - 1];
  const change = ((price - BASE_PRICE) / BASE_PRICE) * 100 + 0.42;
  const up = change >= 0;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const line = points
    .map((p, i) => `${(i / (points.length - 1)) * 100},${36 - ((p - min) / (max - min || 1)) * 32 - 2}`)
    .join(" ");

  return (
    <div className="ticket-stack" aria-hidden="true">
      <div className="ticket">
        <div className="ticket-head">
          <span>ClosePitch · AI follow-up</span>
          <span className={`ticket-state ${done ? "done" : ""}`}>{done ? "Ready" : "Writing"}</span>
        </div>

        <div className="ticket-item">
          <div>
            <span className="ticket-item-name">Neha, Brightway Interiors</span>
            <span className="ticket-item-sub">Demo call · Tue, 16:00</span>
          </div>
          <div className="lead-score">
            <span className="lead-score-num">82</span>
            <span className="lead-score-label">Lead score</span>
          </div>
        </div>

        <div className="draft-channels">
          {CHANNELS.map((c, i) => (
            <span key={c} className={`draft-channel ${i === 0 ? "active" : ""}`}>
              {c}
            </span>
          ))}
        </div>

        <div className="draft">
          {/* The full text holds the box at its final height while the draft is typed over it. */}
          <span className="draft-ghost">{DRAFT}</span>
          <span className="draft-text">
            {typed < 0 ? <span className="draft-thinking">Reading the call notes…</span> : DRAFT.slice(0, typed)}
            {!done && typed >= 0 && <span className="draft-caret" />}
          </span>
        </div>

        <div className="ticket-foot">
          <span>Example draft</span>
          <span>Claude · Gemini backup</span>
        </div>
      </div>

      <div className="ticker">
        <div className="ticker-row">
          <span className="ticker-symbol">NIFTY 50</span>
          <span className="ticker-tag">Example live chart</span>
        </div>
        <div className="ticker-row">
          <span className="ticker-price">{price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          <span className={`ticker-change ${up ? "up" : "down"}`}>
            {up ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
          </span>
        </div>
        <svg className="ticker-spark" viewBox="0 0 100 36" preserveAspectRatio="none">
          <polyline points={line} fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <style jsx>{`
        .ticket-stack {
          position: relative;
          width: 100%;
          max-width: 420px;
          margin-left: auto;
          padding-bottom: 116px;
        }
        .ticket {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 18px;
          padding: 22px;
          font-family: var(--font-mono);
          box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.8);
        }
        .ticket-head,
        .ticket-foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .ticket-state {
          padding: 3px 8px;
          border-radius: 999px;
          border: 1px solid var(--border-hover);
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }
        .ticket-state.done {
          background: var(--accent);
          border-color: var(--accent);
          color: var(--accent-ink);
        }
        .ticket-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding: 22px 0;
          margin: 18px 0;
          border-top: 1px dashed var(--border-hover);
          border-bottom: 1px dashed var(--border-hover);
        }
        .ticket-item-name {
          display: block;
          font-family: var(--font-body);
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .ticket-item-sub {
          font-size: 12px;
          color: var(--text-muted);
        }
        .lead-score {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }
        .lead-score-num {
          font-size: 22px;
          color: var(--accent-text);
          letter-spacing: -0.03em;
          line-height: 1;
        }
        .lead-score-label {
          font-size: 10px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-top: 4px;
        }
        .draft-channels {
          display: flex;
          gap: 6px;
          margin-bottom: 12px;
        }
        .draft-channel {
          font-size: 11px;
          padding: 3px 9px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          color: var(--text-muted);
        }
        .draft-channel.active {
          border-color: var(--accent-line, var(--accent));
          color: var(--accent-text);
        }
        .draft {
          display: grid;
          font-family: var(--font-body);
          font-size: 14px;
          line-height: 1.55;
          color: var(--text-primary);
          background: var(--bg-primary, transparent);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 14px;
          margin-bottom: 20px;
        }
        .draft-ghost,
        .draft-text {
          grid-area: 1 / 1;
        }
        .draft-ghost {
          visibility: hidden;
        }
        .draft-thinking {
          color: var(--text-muted);
          font-style: italic;
        }
        .draft-caret {
          display: inline-block;
          width: 2px;
          height: 1em;
          margin-left: 2px;
          vertical-align: -2px;
          background: var(--accent);
          animation: caretBlink 0.9s steps(1) infinite;
        }
        @keyframes caretBlink {
          50% { opacity: 0; }
        }

        .ticker {
          position: absolute;
          left: -48px;
          bottom: 0;
          width: 230px;
          background: rgba(var(--surface-rgb), 0.92);
          backdrop-filter: blur(10px);
          border: 1px solid var(--border-hover);
          border-radius: 14px;
          padding: 14px 16px 10px;
          font-family: var(--font-mono);
          box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.9);
        }
        .ticker-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }
        .ticker-symbol {
          font-size: 11px;
          color: var(--text-secondary);
          letter-spacing: 0.06em;
        }
        .ticker-tag {
          font-size: 9px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .ticker-price {
          font-size: 20px;
          color: var(--text-primary);
          letter-spacing: -0.03em;
          margin-top: 4px;
          font-variant-numeric: tabular-nums;
        }
        .ticker-change {
          font-size: 12px;
        }
        .ticker-change.up { color: var(--accent-text); }
        .ticker-change.down { color: var(--accent-red); }
        .ticker-spark {
          display: block;
          width: 100%;
          height: 36px;
          margin-top: 8px;
        }
        .ticker-spark polyline {
          stroke: var(--accent);
          stroke-width: 1.5;
          stroke-linejoin: round;
          transition: all 0.6s ease;
        }

        @media (max-width: 1024px) {
          .ticket-stack {
            margin: 0 auto;
          }
          .ticker {
            left: auto;
            right: -12px;
          }
        }
        @media (max-width: 480px) {
          .ticker {
            right: 0;
            width: 200px;
          }
        }
      `}</style>
    </div>
  );
}
