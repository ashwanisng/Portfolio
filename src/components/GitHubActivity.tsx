"use client";

import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { GitHubActivity as Activity } from "../lib/github";

type Props = { activity: Activity };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmtDay = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

function streaks(days: Activity["days"]) {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 || d.level > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // Current streak counts back from today; an empty today doesn't break it yet.
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    const active = days[i].count > 0 || days[i].level > 0;
    if (active) current++;
    else if (i === days.length - 1) continue;
    else break;
  }
  return { longest, current };
}

// A year of public GitHub activity, read on the server once a day.
// The grid fills in column by column when the section scrolls into view.
export default function GitHubActivity({ activity }: Props) {
  const { days } = activity;

  // Pad the first week so every column starts on Sunday, like GitHub's own graph
  const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells = [...Array.from({ length: firstDow }, () => null), ...days];
  const weeks = Math.ceil(cells.length / 7);

  // Month totals for the bar chart, in calendar order ending with the current month
  const byMonth = new Map<string, number>();
  for (const d of days) byMonth.set(d.date.slice(0, 7), (byMonth.get(d.date.slice(0, 7)) ?? 0) + d.count);
  const months = Array.from(byMonth.entries()).slice(-12);
  const peak = Math.max(1, ...months.map(([, n]) => n));
  const busiest = months.reduce((a, b) => (b[1] > a[1] ? b : a), months[0]);
  const hasCounts = months.some(([, n]) => n > 0);
  const { longest, current } = streaks(days);
  const activeDays = days.filter((d) => d.count > 0 || d.level > 0).length;

  const stats = [
    { value: activity.total.toLocaleString("en-US"), label: "contributions in the last year" },
    { value: activeDays.toLocaleString("en-US"), label: "days with commits" },
    { value: `${longest}`, label: longest === 1 ? "day longest streak" : "days longest streak" },
    ...(activity.publicRepos !== undefined ? [{ value: `${activity.publicRepos}`, label: "public repositories" }] : [])
  ];

  return (
    <div className="gh">
      <dl className="gh-stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="gh-graph-card">
        <div className="gh-graph-head">
          <span className="gh-live">
            <span className="live-dot" />
            Live from GitHub
          </span>
          {current > 1 && <span className="gh-streak">{current}-day streak going</span>}
        </div>

        <div className="gh-graph-scroll" tabIndex={0} aria-label="Contribution graph for the last year">
          <div className="gh-graph" style={{ "--weeks": weeks } as CSSProperties} role="img" aria-label={`${activity.total} contributions in the last year`}>
            {cells.map((d, i) =>
              d ? (
                <span
                  key={d.date}
                  className={`gh-cell l${Math.min(4, d.level)}`}
                  style={{ "--col": Math.floor(i / 7) } as CSSProperties}
                  title={`${d.count > 0 ? `${d.count} contribution${d.count === 1 ? "" : "s"}` : d.level > 0 ? "Contributions" : "No contributions"} on ${fmtDay(d.date)}`}
                />
              ) : (
                <span key={`pad-${i}`} className="gh-cell pad" />
              )
            )}
          </div>
        </div>

        <div className="gh-legend" aria-hidden="true">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className={`gh-cell static l${l}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      {hasCounts && (
        <div className="gh-months">
          <div className="gh-months-head">
            <span>Contributions by month</span>
            <span>
              Busiest: {MONTHS[Number(busiest[0].slice(5, 7)) - 1]} · {busiest[1].toLocaleString("en-US")}
            </span>
          </div>
          <ol className="gh-bars">
            {months.map(([key, n], i) => (
              <li key={key} title={`${n} contributions`}>
                <span className="gh-bar-track">
                  <span className="gh-bar" style={{ "--h": n / peak, "--i": i } as CSSProperties} />
                </span>
                <span className="gh-bar-label">{MONTHS[Number(key.slice(5, 7)) - 1]}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <a href={`https://github.com/${activity.user}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm gh-link">
        @{activity.user} on GitHub
        <ArrowUpRight size={14} />
      </a>

      <style jsx>{`
        .gh {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        .gh-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 1px;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          overflow: hidden;
          background: var(--border-color);
        }
        .gh-stats div {
          display: flex;
          flex-direction: column-reverse;
          gap: 4px;
          padding: 20px 22px;
          background: var(--bg-secondary);
        }
        .gh-stats dd {
          font-size: 30px;
          font-weight: 600;
          letter-spacing: -0.04em;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
        }
        .gh-stats dt {
          font-size: 13px;
          color: var(--text-muted);
        }
        .gh-graph-card,
        .gh-months {
          padding: 24px;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          background: var(--bg-secondary);
        }
        .gh-graph-head,
        .gh-months-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 18px;
        }
        .gh-live {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .gh-streak {
          color: var(--accent-text);
        }
        .gh-graph-scroll {
          overflow-x: auto;
          padding-bottom: 6px;
        }
        .gh-graph {
          display: grid;
          grid-template-rows: repeat(7, 1fr);
          grid-auto-flow: column;
          grid-auto-columns: minmax(9px, 1fr);
          gap: 3px;
          min-width: calc(var(--weeks) * 12px);
        }
        .gh-cell {
          aspect-ratio: 1;
          border-radius: 3px;
          background: rgba(var(--fg-rgb), 0.05);
        }
        .gh-cell.pad {
          visibility: hidden;
        }
        .gh-cell.l1 { background: rgba(var(--accent-rgb), 0.28); }
        .gh-cell.l2 { background: rgba(var(--accent-rgb), 0.5); }
        .gh-cell.l3 { background: rgba(var(--accent-rgb), 0.75); }
        .gh-cell.l4 { background: var(--accent); }
        .gh-graph .gh-cell {
          opacity: 0;
          transform: scale(0.4);
          transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--col, 0) * 14ms);
        }
        :global(.in-view) .gh-graph .gh-cell {
          opacity: 1;
          transform: none;
        }
        .gh-legend {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
          margin-top: 12px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .gh-legend .gh-cell {
          width: 10px;
        }
        .gh-legend span:first-child {
          margin-right: 4px;
        }
        .gh-legend span:last-child {
          margin-left: 4px;
        }
        .gh-bars {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 8px;
          align-items: end;
        }
        .gh-bars li {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .gh-bar-track {
          display: flex;
          align-items: flex-end;
          width: 100%;
          height: 96px;
        }
        .gh-bar {
          width: 100%;
          height: calc(var(--h) * 100%);
          min-height: 2px;
          border-radius: 6px 6px 2px 2px;
          background: linear-gradient(180deg, var(--accent), rgba(var(--accent-rgb), 0.35));
          transform-origin: bottom;
          transform: scaleY(0);
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 45ms + 0.3s);
        }
        :global(.in-view) .gh-bar {
          transform: scaleY(1);
        }
        .gh-bar-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text-muted);
        }
        .gh-link {
          justify-self: start;
        }
        @media (max-width: 640px) {
          .gh-graph-card,
          .gh-months {
            padding: 18px;
          }
          .gh-bars {
            gap: 4px;
          }
        }
      `}</style>
    </div>
  );
}
