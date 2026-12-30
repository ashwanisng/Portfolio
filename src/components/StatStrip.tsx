"use client";

import CountUp from "./CountUp";

export type Stat = {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

// A row of big numbers that count up once on screen, as on the home page.
export default function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <div className="stat-strip">
      {stats.map((s) => (
        <div key={s.label} className="stat-strip-item">
          <span className="stat-strip-value">
            <CountUp end={s.value} suffix={s.suffix} decimals={s.decimals} />
          </span>
          <span className="stat-strip-label">{s.label}</span>
        </div>
      ))}

      <style jsx>{`
        .stat-strip {
          display: grid;
          grid-template-columns: repeat(${stats.length}, minmax(0, 1fr));
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          margin-top: 56px;
        }
        .stat-strip-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 32px 28px;
          border-left: 1px solid var(--border-color);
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
