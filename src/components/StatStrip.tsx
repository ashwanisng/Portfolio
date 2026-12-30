"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import CountUp from "./CountUp";

export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  // Shows a row of five stars that fills to the value, for a rating out of 5
  stars?: boolean;
};

const STAR = "M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.6z";

// A row of big numbers that count up once on screen, as on the home page. Each number rises
// in after the one before it, a line sweeps along the top, and a rating fills its stars.
export default function StatStrip({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`stat-strip ${on ? "on" : ""}`}>
      {stats.map((s, i) => (
        <div key={s.label} className="stat-strip-item" style={{ "--i": i } as CSSProperties}>
          <span className="stat-strip-value">
            <CountUp end={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
          </span>
          {s.stars && (
            <span className="stat-stars" aria-hidden="true" style={{ "--fill": `${Math.min(Math.max(s.value / 5, 0), 1) * 100}%` } as CSSProperties}>
              <span className="stat-stars-row">
                {[0, 1, 2, 3, 4].map((n) => (
                  <svg key={n} viewBox="0 0 24 24" width="16" height="16">
                    <path d={STAR} />
                  </svg>
                ))}
              </span>
              <span className="stat-stars-row stat-stars-fill">
                {[0, 1, 2, 3, 4].map((n) => (
                  <svg key={n} viewBox="0 0 24 24" width="16" height="16">
                    <path d={STAR} />
                  </svg>
                ))}
              </span>
            </span>
          )}
          <span className="stat-strip-label">{s.label}</span>
        </div>
      ))}
      {/* Kept last so the items' :first-child and :nth-child rules still count only items */}
      <span className="stat-strip-sweep" aria-hidden="true" />

      <style jsx>{`
        .stat-strip {
          position: relative;
          display: grid;
          grid-template-columns: repeat(${stats.length}, minmax(0, 1fr));
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          margin-top: 56px;
        }
        .stat-strip-sweep {
          position: absolute;
          top: -1px;
          left: 0;
          height: 1px;
          width: 100%;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          transform-origin: left;
          transform: scaleX(0);
          opacity: 0;
        }
        .stat-strip.on .stat-strip-sweep {
          animation: ss-sweep 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .stat-strip-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 32px 28px;
          border-left: 1px solid var(--border-color);
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 90ms);
        }
        .stat-strip.on .stat-strip-item {
          opacity: 1;
          transform: none;
        }
        .stat-strip-item:first-child {
          border-left: none;
          padding-left: 0;
        }
        .stat-strip-value {
          font-size: 48px;
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.05em;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
        }
        .stat-strip-label {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .stat-stars {
          position: relative;
          display: inline-block;
          width: max-content;
          line-height: 0;
        }
        .stat-stars-row {
          display: inline-flex;
          gap: 3px;
        }
        .stat-stars-row :global(svg) {
          fill: rgba(var(--fg-rgb), 0.14);
        }
        .stat-stars-fill {
          position: absolute;
          inset: 0;
          clip-path: inset(0 100% 0 0);
          transition: clip-path 1.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s;
        }
        .stat-stars-fill :global(svg) {
          fill: var(--accent);
        }
        .stat-strip.on .stat-stars-fill {
          clip-path: inset(0 calc(100% - var(--fill)) 0 0);
        }
        @keyframes ss-sweep {
          0% {
            transform: scaleX(0);
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: scaleX(1);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .stat-strip-item,
          .stat-stars-fill {
            transition: none;
          }
          .stat-strip.on .stat-strip-sweep {
            animation: none;
          }
        }
        @media (max-width: 768px) {
          .stat-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            margin-top: 40px;
          }
          .stat-strip-item {
            padding: 24px 16px;
          }
          .stat-strip-item:nth-child(odd) {
            border-left: none;
            padding-left: 0;
          }
          .stat-strip-item:nth-child(n + 3) {
            border-top: 1px solid var(--border-color);
          }
          .stat-strip-value {
            font-size: 36px;
          }
        }
      `}</style>
    </div>
  );
}
