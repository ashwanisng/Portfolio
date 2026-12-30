"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Experience } from "../content/experience";

type Props = { items: Experience[] };

// Career timeline for the home page. The line fills in as you scroll, and each stop lights up as the line reaches it.
export default function ExperienceTimeline({ items }: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1); // full on the server and for reduced motion

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = listRef.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.6; // the line's tip sits a little below the middle of the screen
      const p = (anchor - rect.top) / rect.height;
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={listRef} className="timeline-wrap" style={{ "--progress": progress } as CSSProperties}>
      <span className="timeline-rail" aria-hidden="true">
        <span className="timeline-fill" />
      </span>
      <ol className="timeline">
      {items.map((item, i) => {
        const reached = progress >= (i + 0.35) / items.length;
        const current = /present/i.test(item.period);
        return (
          <li key={item.company} className={`timeline-item ${reached ? "reached" : ""}`}>
            <div className="timeline-meta">
              <span className="timeline-period">{item.period}</span>
              <span className="timeline-company">{item.company}</span>
              <span className="timeline-location">{item.location}</span>
            </div>
            <span className="timeline-node" aria-hidden="true" />
            <div className="timeline-body">
              <div className="timeline-index">
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                {current && <span className="timeline-now">Now</span>}
              </div>
              <h3 className="timeline-role">{item.role}</h3>
              <ul className="timeline-highlights">
                {(item.highlights ?? item.achievements.slice(0, 2)).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
      </ol>

      <style jsx>{`
        .timeline-wrap {
          position: relative;
        }
        .timeline {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 56px;
        }
        .timeline-rail {
          position: absolute;
          top: 8px;
          bottom: 8px;
          left: calc(34% + 32px + 8px);
          width: 1px;
          background: var(--border-color);
        }
        .timeline-fill {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, var(--accent), rgba(var(--accent-rgb), 0.2));
          transform-origin: top;
          transform: scaleY(var(--progress));
          transition: transform 0.15s linear;
        }
        .timeline-item {
          position: relative;
          display: grid;
          grid-template-columns: 34% 17px 1fr;
          gap: 0 32px;
          align-items: start;
        }
        .timeline-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          text-align: right;
          gap: 4px;
          padding-top: 2px;
        }
        .timeline-period {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.04em;
          color: var(--text-muted);
        }
        .timeline-company {
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .timeline-location {
          font-size: 13px;
          color: var(--text-muted);
        }
        .timeline-node {
          position: relative;
          z-index: 1;
          width: 17px;
          height: 17px;
          margin-top: 4px;
          border-radius: 50%;
          border: 1px solid var(--border-hover);
          background: var(--bg-primary);
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }
        .timeline-node::after {
          content: "";
          position: absolute;
          inset: 4px;
          border-radius: 50%;
          background: var(--border-hover);
          transition: background 0.4s ease;
        }
        .reached .timeline-node {
          border-color: var(--accent-line);
          box-shadow: 0 0 0 5px rgba(var(--accent-rgb), 0.08), 0 0 18px rgba(var(--accent-rgb), 0.35);
        }
        .reached .timeline-node::after {
          background: var(--accent);
        }
        .timeline-body {
          opacity: 0.45;
          transform: translateX(-6px);
          transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reached .timeline-body {
          opacity: 1;
          transform: none;
        }
        .timeline-index {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .timeline-now {
          padding: 2px 8px;
          border-radius: 999px;
          border: 1px solid var(--accent-line);
          background: var(--accent-soft);
          color: var(--accent-text);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .timeline-role {
          font-size: clamp(20px, 2.4vw, 26px);
          letter-spacing: -0.03em;
          margin-bottom: 12px;
        }
        .timeline-highlights {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .timeline-highlights li {
          position: relative;
          padding-left: 18px;
          font-size: 15px;
          line-height: 1.55;
          color: var(--text-secondary);
        }
        .timeline-highlights li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.7em;
          width: 8px;
          height: 1px;
          background: var(--accent-text);
        }

        @media (max-width: 768px) {
          .timeline {
            gap: 40px;
          }
          .timeline-rail {
            left: 8px;
          }
          .timeline-item {
            grid-template-columns: 17px 1fr;
            gap: 8px 20px;
          }
          .timeline-node {
            grid-row: 1 / span 2;
          }
          .timeline-meta {
            grid-column: 2;
            grid-row: 1;
            align-items: flex-start;
            text-align: left;
          }
          .timeline-body {
            grid-column: 2;
            grid-row: 2;
          }
        }
      `}</style>
    </div>
  );
}
