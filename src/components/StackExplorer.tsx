"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { StackGroup } from "../content/stack";
import { ARC_R, C, CORE_R, OUTER_R, RINGS, arcPath, layoutRadar, polar, wedgePath } from "../lib/radar";

type Props = { groups: StackGroup[] };

const SWEEP_S = 8;

// A radar of the tools behind the work, with a panel that lists each area's tools and the
// projects they were used in. Distance from the core is a project count, not a self-rated score.

export default function StackExplorer({ groups }: Props) {
  const [groupId, setGroupId] = useState(groups[0].id);
  const group = groups.find((g) => g.id === groupId) ?? groups[0];
  const [toolName, setToolName] = useState(group.tools[0].name);
  const tool = group.tools.find((t) => t.name === toolName) ?? group.tools[0];

  const projectCount = useMemo(() => new Set(groups.flatMap((g) => g.tools.flatMap((t) => t.usedIn))).size, [groups]);

  const sectors = useMemo(() => layoutRadar(groups), [groups]);

  const onRadar = sectors.reduce((n, s) => n + s.dots.length, 0);
  const toolbox = groups.flatMap((g) => g.tools.filter((t) => t.usedIn.length === 0).map((t) => t.name));

  const selectGroup = (id: string, firstTool?: string) => {
    const next = groups.find((g) => g.id === id);
    if (!next) return;
    setGroupId(id);
    setToolName(firstTool ?? next.tools[0].name);
  };

  // With a mouse, pointing at an area (a tab or a slice of the radar) is enough to show it.
  // A short pause before switching keeps the panel from flickering while the cursor passes
  // over other areas on its way somewhere. Touch and keyboard still switch on tap and focus.
  const hoverTimer = useRef<number | undefined>(undefined);
  const groupIdRef = useRef(groupId);
  groupIdRef.current = groupId;
  const previewGroup = (id: string | null, delay = 90) => {
    window.clearTimeout(hoverTimer.current);
    if (!id || id === groupIdRef.current) return;
    hoverTimer.current = window.setTimeout(() => {
      if (id !== groupIdRef.current) selectGroup(id);
    }, delay);
  };
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const pointTool = (gid: string, name: string) => {
    window.clearTimeout(hoverTimer.current);
    if (gid === groupIdRef.current) setToolName(name);
    else selectGroup(gid, name);
  };

  const activeDot = sectors.find((s) => s.group.id === group.id)?.dots.find((d) => d.tool.name === tool.name);
  const sweepEdge = polar(OUTER_R, -52);

  // Pointer tracking: the card tilts a little toward the cursor, a faint beam points at it and
  // the area under it lights up. Only the area changes React state; the rest is written straight
  // to the DOM so moving the mouse doesn't re-render the radar.
  const cardRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const beamRef = useRef<SVGLineElement>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = cardRef.current;
    const svg = svgRef.current;
    if (!card || !svg) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const box = card.getBoundingClientRect();
      const nx = (e.clientX - box.left) / box.width - 0.5;
      const ny = (e.clientY - box.top) / box.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-ny * 8).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(nx * 8).toFixed(2)}deg`);
    }
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    const dx = pt.x - C;
    const dy = pt.y - C;
    const dist = Math.hypot(dx, dy);
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (deg < -90) deg += 360;
    const inside = dist <= ARC_R + 24;
    const beam = beamRef.current;
    if (beam) {
      const end = polar(OUTER_R, deg);
      beam.setAttribute("x2", end.x.toFixed(1));
      beam.setAttribute("y2", end.y.toFixed(1));
      beam.style.opacity = inside && dist > CORE_R ? "1" : "0";
    }
    const over = inside && dist > CORE_R ? sectors.find((s) => deg >= s.from && deg < s.to)?.group.id ?? null : null;
    if (over !== hoverId) {
      setHoverId(over);
      previewGroup(over, 140);
    }
  };

  const onPointerLeave = () => {
    cardRef.current?.style.setProperty("--tilt-x", "0deg");
    cardRef.current?.style.setProperty("--tilt-y", "0deg");
    if (beamRef.current) beamRef.current.style.opacity = "0";
    window.clearTimeout(hoverTimer.current);
    setHoverId(null);
  };

  // Arrow keys move between the area tabs, as in any tab list.
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = groups.findIndex((g) => g.id === group.id);
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % groups.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + groups.length) % groups.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = groups.length - 1;
    if (next < 0) return;
    e.preventDefault();
    document.getElementById(`stack-tab-${groups[next].id}`)?.focus();
  };

  const onDotKey = (e: KeyboardEvent<SVGGElement>, gid: string, name: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectGroup(gid, name);
    }
  };

  // When the sweep's leading edge passes a dot, the dot pings. The sweep starts at -52° and
  // turns once every SWEEP_S seconds, so each dot's ping is delayed by how far round it sits.
  const pingDelay = (angle: number) => ((((angle + 52) % 360) + 360) % 360) / 360 * SWEEP_S;

  return (
    <div className="stack">
      <div className="radar-card" ref={cardRef} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <svg
          ref={svgRef}
          className="radar"
          viewBox="-95 -20 810 650"
          role="group"
          aria-label={`Radar of ${onRadar} tools. The closer a tool is to the centre, the more projects it was used in.`}
        >
          <defs>
            <radialGradient id="radar-sweep" cx={C} cy={C} r={OUTER_R} gradientUnits="userSpaceOnUse">
              <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.42 }} />
              <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0.02 }} />
            </radialGradient>
            <radialGradient id="radar-core" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.2 }} />
              <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0.02 }} />
            </radialGradient>
          </defs>

          {/* Sector fills and dividers */}
          {sectors.map((s) => (
            <path
              key={`w-${s.group.id}`}
              d={wedgePath(OUTER_R, s.from, s.to)}
              className={`radar-wedge ${s.group.id === group.id ? "active" : ""} ${s.group.id === hoverId ? "hovered" : ""}`}
              onClick={() => selectGroup(s.group.id)}
            />
          ))}
          {sectors.map((s) => {
            const p = polar(OUTER_R, s.from);
            return <line key={`d-${s.group.id}`} x1={C} y1={C} x2={p.x} y2={p.y} className="radar-divider" />;
          })}

          {/* Rings */}
          {RINGS.map((ring) => (
            <circle key={ring.r} cx={C} cy={C} r={ring.r} className="radar-ring" />
          ))}
          <circle cx={C} cy={C} r={OUTER_R} className="radar-ring outer" />
          {RINGS.map((ring) => (
            <text key={`rl-${ring.r}`} x={C - 7} y={C - ring.r + 15} textAnchor="end" className="radar-ring-label">
              {ring.label}
            </text>
          ))}

          {/* Faint beam toward the cursor */}
          <line ref={beamRef} x1={C} y1={C} x2={C} y2={C - OUTER_R} className="radar-beam" />

          {/* Sweep */}
          <g className="radar-sweep">
            <path d={wedgePath(OUTER_R, -90, -52)} fill="url(#radar-sweep)" />
            <line x1={C} y1={C} x2={sweepEdge.x} y2={sweepEdge.y} className="radar-sweep-edge" />
          </g>

          {/* Group arcs and names */}
          {sectors.map((s) => {
            return (
              <g
                key={`a-${s.group.id}`}
                className={`radar-arc-group ${s.group.id === group.id ? "active" : ""} ${s.group.id === hoverId ? "hovered" : ""}`}
                onClick={() => selectGroup(s.group.id)}
              >
                <path d={arcPath(ARC_R, s.from + 1.5, s.to - 1.5)} className="radar-arc" />
                <text x={s.label.x} y={s.label.y} textAnchor={s.label.anchor} dominantBaseline="middle" className="radar-group-label">
                  {s.group.label.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Line from the core to the picked tool */}
          {activeDot && (
            <line key={`link-${activeDot.tool.name}`} x1={C} y1={C} x2={activeDot.x} y2={activeDot.y} className="radar-link" />
          )}

          {/* Tools */}
          {sectors.map((s) =>
            s.dots.map((d, di) => {
              const isGroup = s.group.id === group.id;
              const isTool = isGroup && d.tool.name === tool.name;
              const order = sectors.slice(0, s.gi).reduce((n, x) => n + x.dots.length, 0) + di;
              return (
                <g
                  key={`${s.group.id}-${d.tool.name}`}
                  className={`radar-dot ${isGroup ? "in-group" : "dim"} ${isTool ? "picked" : ""} ${s.group.id === hoverId ? "hover-group" : ""}`}
                  style={{ animationDelay: `${120 + order * 18}ms` }}
                  role="button"
                  tabIndex={isGroup ? 0 : -1}
                  aria-label={`${d.tool.name}, used in ${d.tool.usedIn.length} of ${projectCount} projects`}
                  aria-pressed={isTool}
                  onMouseEnter={() => pointTool(s.group.id, d.tool.name)}
                  onFocus={() => isGroup && setToolName(d.tool.name)}
                  onKeyDown={(e) => onDotKey(e, s.group.id, d.tool.name)}
                  onClick={() => selectGroup(s.group.id, d.tool.name)}
                >
                  <title>{`${d.tool.name}: used in ${d.tool.usedIn.length} of ${projectCount} projects`}</title>
                  <circle
                    cx={d.x}
                    cy={d.y}
                    r={12}
                    className="radar-dot-ping"
                    style={{ animationDelay: `${pingDelay(d.angle).toFixed(2)}s` }}
                  />
                  <circle cx={d.x} cy={d.y} r={isTool ? 18 : 12} className="radar-dot-halo" />
                  <circle cx={d.x} cy={d.y} r={5.5} className="radar-dot-core" />
                  <text x={d.lx} y={d.ly} textAnchor={d.anchor} dominantBaseline="middle" className="radar-label">
                    {d.tool.short ?? d.tool.name}
                  </text>
                </g>
              );
            })
          )}

          {/* Core */}
          <circle cx={C} cy={C} r={CORE_R} className="radar-core" />
          <circle cx={C} cy={C} r={CORE_R} fill="url(#radar-core)" />
          <text x={C} y={C - 2} textAnchor="middle" className="radar-core-num">
            {onRadar}
          </text>
          <text x={C} y={C + 24} textAnchor="middle" className="radar-core-label">
            TOOLS IN USE
          </text>
        </svg>
        <p className="radar-legend">
          Closer to the core = used in more projects<span className="radar-legend-rings"> · rings at 5+ / 3 / 2 / 1</span>
        </p>
      </div>

      <div className="stack-side">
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
              onClick={() => g.id !== group.id && selectGroup(g.id)}
              onPointerEnter={(e) => e.pointerType === "mouse" && previewGroup(g.id)}
              onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
              onFocus={() => g.id !== group.id && selectGroup(g.id)}
              tabIndex={g.id === group.id ? 0 : -1}
              onKeyDown={onTabKey}
            >
              <span className="stack-tab-dot" aria-hidden="true" />
              <span className="stack-tab-name">{g.label}</span>
              <span className="stack-tab-count">
                {g.tools.length}
                <span className="stack-tab-unit"> tools</span>
              </span>
            </button>
          ))}
        </div>

        <div className="stack-panel" id="stack-panel" role="tabpanel" aria-labelledby={`stack-tab-${group.id}`}>
          {/* Re-keyed per group so the rows replay their entrance */}
          <div key={group.id} className="stack-panel-inner">
            <div className="stack-panel-head">
              <h3>{group.label}</h3>
              <span>Projects out of {projectCount}</span>
            </div>
            <p className="stack-blurb">{group.blurb}</p>
            <ul className="stack-tools">
              {group.tools.map((t, i) => (
                <li key={t.name} style={{ animationDelay: `${i * 50}ms` }}>
                  <button
                    type="button"
                    className={`stack-tool ${t.name === tool.name ? "active" : ""}`}
                    onMouseEnter={() => setToolName(t.name)}
                    onFocus={() => setToolName(t.name)}
                    onClick={() => setToolName(t.name)}
                    aria-pressed={t.name === tool.name}
                  >
                    <span className="stack-tool-row">
                      <span className="stack-tool-name">{t.name}</span>
                      <span className="stack-tool-count">{t.usedIn.length > 0 ? `${t.usedIn.length} / ${projectCount}` : "native"}</span>
                    </span>
                    <span className="stack-meter" aria-hidden="true">
                      {Array.from({ length: projectCount }, (_, k) => (
                        <span
                          key={k}
                          className={k < t.usedIn.length ? "on" : ""}
                          style={{ animationDelay: `${150 + i * 50 + k * 35}ms` }}
                        />
                      ))}
                    </span>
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

        {toolbox.length > 0 && (
          <p className="stack-toolbox">
            Also in the toolbox for native work: <strong>{toolbox.join(" and ")}</strong>
          </p>
        )}
      </div>

      <style jsx>{`
        .stack {
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
          gap: 28px;
          align-items: start;
        }

        /* Radar */
        .radar-card {
          position: relative;
          padding: 20px 16px 18px;
          border: 1px solid var(--border-color);
          border-radius: 24px;
          background:
            radial-gradient(circle at 50% 46%, rgba(var(--accent-rgb), 0.07), transparent 60%),
            radial-gradient(rgba(var(--fg-rgb), 0.07) 1px, transparent 1px) 0 0 / 22px 22px,
            var(--bg-secondary);
          overflow: hidden;
          --tilt-x: 0deg;
          --tilt-y: 0deg;
          transform: perspective(1400px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y));
          transition: transform 0.25s ease-out, border-color 0.3s ease;
          will-change: transform;
        }
        .radar-card:hover {
          border-color: var(--accent-line);
        }
        .radar {
          display: block;
          width: 100%;
          height: auto;
        }
        .radar-wedge {
          fill: transparent;
          cursor: pointer;
          transition: fill 0.4s ease;
        }
        .radar-wedge:hover {
          fill: rgba(var(--fg-rgb), 0.025);
        }
        .radar-wedge.active {
          fill: rgba(var(--accent-rgb), 0.07);
        }
        .radar-wedge.hovered {
          fill: rgba(var(--accent-rgb), 0.05);
        }
        .radar-wedge.active.hovered {
          fill: rgba(var(--accent-rgb), 0.1);
        }
        .radar-beam {
          stroke: var(--accent);
          stroke-width: 1;
          stroke-dasharray: 2 6;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s ease;
        }
        .radar-divider {
          stroke: rgba(var(--fg-rgb), 0.07);
          stroke-width: 1;
        }
        .radar-ring {
          fill: none;
          stroke: rgba(var(--fg-rgb), 0.1);
          stroke-width: 1;
          stroke-dasharray: 3 5;
        }
        .radar-ring.outer {
          stroke: rgba(var(--fg-rgb), 0.14);
          stroke-dasharray: none;
        }
        .radar-ring-label {
          paint-order: stroke;
          stroke: var(--bg-secondary);
          stroke-width: 4px;
          font-family: var(--font-mono);
          font-size: 12px;
          fill: var(--text-muted);
        }
        .radar-sweep {
          transform-box: view-box;
          transform-origin: 300px 300px;
          animation: radarSweep 8s linear infinite;
          pointer-events: none;
        }
        .radar-sweep-edge {
          stroke: var(--accent);
          stroke-opacity: 0.6;
          stroke-width: 1.5;
        }
        .radar-arc {
          fill: none;
          stroke: rgba(var(--fg-rgb), 0.16);
          stroke-width: 3;
          stroke-linecap: round;
          transition: stroke 0.3s ease, stroke-width 0.3s ease;
        }
        .radar-arc-group {
          cursor: pointer;
        }
        .radar-arc-group:hover .radar-arc,
        .radar-arc-group.hovered .radar-arc {
          stroke: rgba(var(--fg-rgb), 0.32);
        }
        .radar-arc-group.active .radar-arc {
          stroke: var(--accent);
          stroke-width: 4;
          filter: drop-shadow(0 0 6px rgba(var(--accent-rgb), 0.55));
        }
        .radar-group-label {
          paint-order: stroke;
          stroke: var(--bg-secondary);
          stroke-width: 6px;
          stroke-linejoin: round;
          font-family: var(--font-mono);
          font-size: 13px;
          letter-spacing: 0.14em;
          fill: var(--text-muted);
          transition: fill 0.3s ease;
        }
        .radar-arc-group.hovered .radar-group-label {
          fill: var(--text-primary);
        }
        .radar-arc-group.active .radar-group-label {
          fill: var(--accent-text);
        }
        .radar-link {
          stroke: var(--accent);
          stroke-width: 1.5;
          stroke-dasharray: 4 4;
          opacity: 0.8;
          animation: radarFade 0.5s ease both;
        }
        .radar-dot {
          cursor: pointer;
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
        }
        :global(.in-view) .radar-dot {
          animation: radarDotIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .radar-dot:focus {
          outline: none;
        }
        .radar-dot:focus-visible .radar-dot-halo {
          stroke: var(--accent);
          stroke-width: 3;
        }
        .radar-dot-ping {
          fill: none;
          stroke: var(--accent);
          stroke-width: 2;
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
          pointer-events: none;
          animation: radarPing 8s linear infinite;
        }
        .radar-dot.hover-group.dim .radar-label {
          opacity: 0.9;
        }
        .radar-dot.hover-group.dim .radar-dot-core {
          fill: var(--text-secondary);
        }
        .radar-dot-halo {
          fill: rgba(var(--fg-rgb), 0.05);
          stroke: rgba(var(--fg-rgb), 0.14);
          transition: fill 0.3s ease, stroke 0.3s ease;
        }
        .radar-dot-core {
          fill: var(--text-muted);
          transition: fill 0.3s ease;
        }
        .radar-label {
          font-size: 19px;
          paint-order: stroke;
          stroke: var(--bg-secondary);
          stroke-width: 6px;
          stroke-linejoin: round;
          fill: var(--text-secondary);
          transition: fill 0.3s ease, opacity 0.3s ease;
        }
        .radar-dot.dim .radar-label {
          opacity: 0.6;
        }
        .radar-dot.in-group .radar-dot-core {
          fill: var(--accent);
        }
        .radar-dot.in-group .radar-dot-halo {
          fill: rgba(var(--accent-rgb), 0.12);
          stroke: rgba(var(--accent-rgb), 0.4);
        }
        .radar-dot.in-group .radar-label {
          fill: var(--text-primary);
        }
        .radar-dot.picked .radar-dot-halo {
          fill: rgba(var(--accent-rgb), 0.2);
          stroke: var(--accent);
          animation: radarPulse 1.8s ease-in-out infinite;
        }
        .radar-dot.picked .radar-label {
          font-weight: 600;
          fill: var(--accent-text);
        }
        .radar-core {
          fill: var(--bg-primary);
          stroke: rgba(var(--accent-rgb), 0.45);
          stroke-width: 1;
        }
        .radar-core-num {
          font-size: 42px;
          font-weight: 600;
          fill: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .radar-core-label {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.16em;
          fill: var(--text-muted);
        }
        .radar-legend {
          margin-top: 4px;
          text-align: center;
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        /* Side */
        .stack-side {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .stack-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .stack-tab {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font: inherit;
          font-size: 15px;
          text-align: left;
          cursor: pointer;
          transition: border-color 0.25s ease, background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .stack-tab:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
          transform: translateY(-1px);
        }
        .stack-tab.active {
          color: var(--text-primary);
          border-color: var(--accent-line);
          background: linear-gradient(180deg, rgba(var(--accent-rgb), 0.09), rgba(var(--accent-rgb), 0.02)), var(--bg-secondary);
        }
        .stack-tab-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(var(--fg-rgb), 0.25);
          flex-shrink: 0;
          transition: background 0.25s ease, box-shadow 0.25s ease;
        }
        .stack-tab.active .stack-tab-dot {
          background: var(--accent);
          box-shadow: 0 0 0 4px rgba(var(--accent-rgb), 0.18);
        }
        .stack-tab-name {
          flex: 1;
          font-weight: 500;
        }
        .stack-tab-count {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .stack-panel {
          position: relative;
          overflow: hidden;
          padding: 24px;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          background:
            radial-gradient(420px 200px at 100% 0%, rgba(var(--accent-rgb), 0.08), transparent 70%),
            var(--bg-secondary);
        }
        .stack-panel::before {
          content: "";
          position: absolute;
          top: 0;
          left: 24px;
          right: 24px;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          opacity: 0.6;
        }
        .stack-panel-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
          margin-bottom: 6px;
          animation: stackIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .stack-panel-head h3 {
          font-size: 24px;
          letter-spacing: -0.02em;
        }
        .stack-panel-head span {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .stack-blurb {
          font-size: 15px;
          line-height: 1.55;
          color: var(--text-secondary);
          margin-bottom: 16px;
          animation: stackIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .stack-tools {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 2px;
          margin-bottom: 16px;
        }
        .stack-tools li {
          animation: stackIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .stack-tool {
          display: flex;
          flex-direction: column;
          gap: 7px;
          width: 100%;
          padding: 9px 10px;
          border-radius: 10px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--text-primary);
          font: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .stack-tool:hover {
          background: rgba(var(--fg-rgb), 0.03);
        }
        .stack-tool.active {
          background: rgba(var(--accent-rgb), 0.07);
          border-color: var(--accent-line);
        }
        .stack-tool-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
        }
        .stack-tool-name {
          font-size: 14px;
          font-weight: 500;
        }
        .stack-tool-count {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
        }
        .stack-tool.active .stack-tool-count {
          color: var(--accent-text);
        }
        .stack-meter {
          display: flex;
          gap: 3px;
        }
        .stack-meter span {
          flex: 1;
          height: 5px;
          border-radius: 2px;
          background: rgba(var(--fg-rgb), 0.08);
        }
        .stack-meter span.on {
          background: var(--accent);
          transform-origin: left;
          animation: meterIn 0.35s ease both;
        }
        .stack-used {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          padding-top: 16px;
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
          gap: 6px;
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
        .stack-toolbox {
          font-size: 13px;
          color: var(--text-muted);
          padding: 0 4px;
        }
        .stack-toolbox strong {
          color: var(--text-secondary);
          font-weight: 500;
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
        @keyframes meterIn {
          from {
            opacity: 0;
            transform: scaleX(0.2);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes radarSweep {
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes radarDotIn {
          from {
            opacity: 0;
            transform: scale(0.4);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes radarPing {
          0% {
            opacity: 0.9;
            transform: scale(1);
          }
          7% {
            opacity: 0;
            transform: scale(2.4);
          }
          100% {
            opacity: 0;
            transform: scale(2.4);
          }
        }
        @keyframes radarPulse {
          0%,
          100% {
            stroke-opacity: 1;
          }
          50% {
            stroke-opacity: 0.35;
          }
        }
        @keyframes radarFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 0.8;
          }
        }
        :global(:root[data-theme="light"]) .radar-dot.dim .radar-label {
          opacity: 0.85;
        }
        :global(:root[data-theme="light"]) .radar-group-label {
          fill: var(--text-secondary);
        }
        :global(:root[data-theme="light"]) .radar-ring-label {
          fill: var(--text-secondary);
        }
        @media (prefers-reduced-motion: reduce) {
          .radar-sweep,
          .radar-dot-ping,
          .radar-beam {
            display: none;
          }
          .radar-card {
            transform: none;
          }
          .radar-dot {
            opacity: 1;
          }
        }

        @media (max-width: 960px) {
          .stack {
            grid-template-columns: 1fr;
          }
          .radar-card {
            max-width: 640px;
            width: 100%;
            margin: 0 auto;
          }
        }
        @media (max-width: 560px) {
          .radar-card {
            width: calc(100% + 24px);
            max-width: none;
            margin: 0 -12px;
            padding: 8px 0 14px;
            border-radius: 20px;
            transform: none;
          }
          .radar-arc-group .radar-group-label {
            display: none;
          }
          .radar-legend-rings {
            display: none;
          }
          .stack-tab {
            padding: 12px;
          }
          .stack-tab-unit {
            display: none;
          }
          .stack-panel {
            padding: 20px 16px;
          }
        }
      `}</style>
    </div>
  );
}
