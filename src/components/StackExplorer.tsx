"use client";

import { useState } from "react";
import type { StackGroup } from "../content/stack";

type Props = { groups: StackGroup[] };

// Tabs of tools by area. Pointing at a tool shows the projects it was used in.
export default function StackExplorer({ groups }: Props) {
  const [groupId, setGroupId] = useState(groups[0].id);
  const group = groups.find((g) => g.id === groupId) ?? groups[0];
  const [toolName, setToolName] = useState(group.tools[0].name);
  const tool = group.tools.find((t) => t.name === toolName) ?? group.tools[0];

  const selectGroup = (id: string) => {
    const next = groups.find((g) => g.id === id);
    if (!next) return;
    setGroupId(id);
    setToolName(next.tools[0].name);
  };

  return (
    <div className="stack">
      <div className="stack-tabs" role="tablist" aria-label="Stack areas">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            id={`stack-tab-${g.id}`}
            aria-selected={g.id === group.id}
            aria-controls="stack-panel"
            className={`stack-tab ${g.id === group.id ? "active" : ""}`}
            onClick={() => selectGroup(g.id)}
          >
            <span>{g.label}</span>
            <span className="stack-tab-count">{g.tools.length}</span>
          </button>
        ))}
      </div>

      <div className="stack-panel" id="stack-panel" role="tabpanel" aria-labelledby={`stack-tab-${group.id}`}>
        {/* Re-keyed per group so the chips replay their entrance */}
        <div key={group.id} className="stack-panel-inner">
          <p className="stack-blurb">{group.blurb}</p>
          <ul className="stack-tools">
            {group.tools.map((t, i) => (
              <li key={t.name} style={{ animationDelay: `${i * 45}ms` }}>
                <button
                  type="button"
                  className={`stack-tool ${t.name === tool.name ? "active" : ""}`}
                  onMouseEnter={() => setToolName(t.name)}
                  onFocus={() => setToolName(t.name)}
                  onClick={() => setToolName(t.name)}
                  aria-pressed={t.name === tool.name}
                >
                  {t.name}
                  {t.usedIn.length > 0 && <span className="stack-tool-count">{t.usedIn.length}</span>}
                </button>
              </li>
            ))}
          </ul>

          <div className="stack-used" aria-live="polite">
            <span className="stack-used-label">{tool.name}</span>
            {tool.usedIn.length > 0 ? (
              <ul className="stack-used-list">
                {tool.usedIn.map((p, i) => (
                  <li key={`${tool.name}-${p}`} style={{ animationDelay: `${i * 35}ms` }}>
                    {p}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="stack-used-none">For native features the platform needs</span>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .stack {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 24px;
        }
        .stack-tabs {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .stack-tab {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border-radius: 12px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--text-secondary);
          font: inherit;
          font-size: 15px;
          text-align: left;
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .stack-tab:hover {
          color: var(--text-primary);
          background: rgba(var(--fg-rgb), 0.03);
        }
        .stack-tab.active {
          color: var(--text-primary);
          border-color: var(--border-color);
          background: var(--bg-secondary);
        }
        .stack-tab-count {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
        }
        .stack-tab.active .stack-tab-count {
          color: var(--accent-text);
        }
        .stack-panel {
          position: relative;
          overflow: hidden;
          min-height: 280px;
          padding: 32px;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          background:
            radial-gradient(500px 220px at 100% 0%, rgba(var(--accent-rgb), 0.08), transparent 70%),
            var(--bg-secondary);
        }
        .stack-blurb {
          max-width: 520px;
          font-size: 17px;
          line-height: 1.6;
          margin-bottom: 24px;
          animation: stackIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .stack-tools {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 28px;
        }
        .stack-tools li {
          animation: stackIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .stack-tool {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 999px;
          border: 1px solid var(--border-hover);
          background: rgba(var(--fg-rgb), 0.02);
          color: var(--text-primary);
          font: inherit;
          font-size: 14px;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .stack-tool:hover {
          transform: translateY(-2px);
        }
        .stack-tool.active {
          border-color: var(--accent);
          background: var(--accent);
          color: var(--accent-ink);
        }
        .stack-tool-count {
          font-family: var(--font-mono);
          font-size: 11px;
          opacity: 0.7;
        }
        .stack-used {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          padding-top: 20px;
          border-top: 1px dashed var(--border-hover);
          font-size: 13px;
        }
        .stack-used-label {
          font-family: var(--font-mono);
          color: var(--text-muted);
          margin-right: 4px;
        }
        .stack-used-label::after {
          content: " · used in";
        }
        .stack-used-list {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .stack-used-list li {
          padding: 4px 10px;
          border-radius: 8px;
          background: var(--accent-soft);
          border: 1px solid var(--accent-line);
          color: var(--accent-text);
          animation: stackIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .stack-used-none {
          color: var(--text-secondary);
        }
        @keyframes stackIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }

        @media (max-width: 860px) {
          .stack {
            grid-template-columns: 1fr;
          }
          .stack-tabs {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 4px;
          }
          .stack-tab {
            flex-shrink: 0;
            gap: 10px;
          }
          .stack-panel {
            padding: 24px 20px;
          }
        }
      `}</style>
    </div>
  );
}
