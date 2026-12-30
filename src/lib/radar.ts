// Layout for the stack radar on the home page. Pure maths, no React, so it can be checked on its own.
import type { StackGroup, StackTool } from "../content/stack";

// A radar of the tools behind the work. Distance from the core is a real count, not a
// self-rated score: the more projects a tool was used in, the closer it sits to the centre.
export const SIZE = 600;
export const C = SIZE / 2;
export const CORE_R = 62;
export const OUTER_R = 268;
export const ARC_R = 284;
// Ring radii for "used in 5+ / 3–4 / 2 / 1 projects"
export const RINGS = [
  { r: 108, label: "5+" },
  { r: 160, label: "3" },
  { r: 206, label: "2" },
  { r: 248, label: "1" }
];
// Rough text sizes in viewBox units, used to keep names apart. They match the font sizes in
// StackExplorer: tool names at 19px, group names at 13px mono with wide letter spacing.
const LABEL_CHAR_W = 10.6;
const LABEL_H = 24;
const GROUP_CHAR_W = 9.9;
const GROUP_H = 19;
const ringFor = (count: number) => (count >= 5 ? 0 : count >= 3 ? 1 : count === 2 ? 2 : 3);

export const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
};

export const arcPath = (r: number, from: number, to: number) => {
  const s = polar(r, from);
  const e = polar(r, to);
  const large = to - from > 180 ? 1 : 0;
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
};

export const wedgePath = (r: number, from: number, to: number) => {
  const s = polar(r, from);
  const e = polar(r, to);
  const large = to - from > 180 ? 1 : 0;
  return `M ${C} ${C} L ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)} Z`;
};

export type Anchor = "start" | "middle" | "end";
export type Dot = { tool: StackTool; angle: number; x: number; y: number; lx: number; ly: number; anchor: Anchor };

const anchorAt = (deg: number): Anchor => {
  const cos = Math.cos((deg * Math.PI) / 180);
  return Math.abs(cos) < 0.3 ? "middle" : cos > 0 ? "start" : "end";
};

// Where a tool's name goes: beside the dot, or above/below it near the top and bottom of the radar.
const labelFor = (x: number, y: number, angle: number) => {
  const cos = Math.cos((angle * Math.PI) / 180);
  if (Math.abs(cos) < 0.3) {
    return { lx: x, ly: y < C ? y - 25 : y + 26, anchor: "middle" as const };
  }
  return x >= C ? { lx: x + 16, ly: y, anchor: "start" as const } : { lx: x - 16, ly: y, anchor: "end" as const };
};

export type Box = { x0: number; y0: number; x1: number; y1: number };
export const boxFor = (x: number, y: number, anchor: Anchor, width: number, height: number): Box => {
  const x0 = anchor === "start" ? x : anchor === "end" ? x - width : x - width / 2;
  return { x0, y0: y - height / 2, x1: x0 + width, y1: y + height / 2 };
};
export const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

// Each group gets a slice of the circle sized to how many tools it has, and the tools on
// each ring are spread evenly across that slice so their names don't collide.
export function layoutRadar(groups: StackGroup[]) {
  const used = groups.map((g) => g.tools.filter((t) => t.usedIn.length > 0));
  const total = used.reduce((n, u) => n + u.length, 0) || 1;
  let start = -90;
  const built = groups.map((g, gi) => {
    const span = (360 * used[gi].length) / total;
    const from = start;
    const to = start + span;
    start = to;
    const pad = Math.min(6, span / 6);
    const dots: Dot[] = [];
    let filled = 0;
    RINGS.forEach((ring, ri) => {
      const onRing = used[gi].filter((t) => ringFor(t.usedIn.length) === ri);
      if (onRing.length === 0) return;
      const step = (span - pad * 2) / onRing.length;
      // Neighbouring rings are nudged opposite ways so names on one ring don't sit on dots of the next.
      const nudge = onRing.length > 1 ? (filled++ % 2 === 0 ? -0.2 : 0.2) * step : 0;
      onRing.forEach((t, ti) => {
        const angle = from + pad + step * (ti + 0.5) + nudge;
        const p = polar(ring.r, angle);
        dots.push({ tool: t, angle, ...p, ...labelFor(p.x, p.y, angle) });
      });
    });
    return { group: g, gi, from, to, mid: (from + to) / 2, dots };
  });
  // If a tool's name would cover another dot or name, try it on the other side of its dot.
  const dotBoxes = built.flatMap((s) => s.dots.map((d) => ({ d, box: { x0: d.x - 14, y0: d.y - 14, x1: d.x + 14, y1: d.y + 14 } })));
  const placed: Box[] = [{ x0: C - CORE_R - 6, y0: C - CORE_R - 6, x1: C + CORE_R + 6, y1: C + CORE_R + 6 }];
  for (const s of built) {
    for (const d of s.dots) {
      const width = (d.tool.short ?? d.tool.name).length * LABEL_CHAR_W;
      const flipped =
        d.anchor === "middle"
          ? { lx: d.x, ly: d.ly < d.y ? d.y + 26 : d.y - 25, anchor: "middle" as const }
          : d.anchor === "start"
            ? { lx: d.x - 16, ly: d.y, anchor: "end" as const }
            : { lx: d.x + 16, ly: d.y, anchor: "start" as const };
      const clashes = (c: { lx: number; ly: number; anchor: Anchor }) => {
        const box = boxFor(c.lx, c.ly, c.anchor, width, LABEL_H);
        return (
          dotBoxes.filter((o) => o.d !== d && overlaps(o.box, box)).length + placed.filter((p) => overlaps(p, box)).length
        );
      };
      const current = { lx: d.lx, ly: d.ly, anchor: d.anchor };
      if (clashes(current) > 0 && clashes(flipped) < clashes(current)) Object.assign(d, flipped);
      placed.push(boxFor(d.lx, d.ly, d.anchor, width, LABEL_H));
    }
  }

  // Group names sit just outside their arc; if one would cover a tool's name, slide it along
  // the arc or a little further out until it's clear.
  const toolBoxes = built.flatMap((s) =>
    s.dots.map((d) => boxFor(d.lx, d.ly, d.anchor, (d.tool.short ?? d.tool.name).length * LABEL_CHAR_W, LABEL_H))
  );
  return built.map((s) => {
    const text = s.group.label.toUpperCase();
    const half = (s.to - s.from) / 2 - 2;
    const tries: { r: number; a: number }[] = [];
    for (const dr of [24, 38, 52]) for (const da of [0, 5, -5, 10, -10, 15, -15]) if (Math.abs(da) <= half) tries.push({ r: ARC_R + dr, a: s.mid + da });
    let pick: { r: number; a: number; anchor: Anchor } | null = null;
    for (const t of tries) {
      const p = polar(t.r, t.a);
      const anchor = anchorAt(t.a);
      const box = boxFor(p.x, p.y, anchor, text.length * GROUP_CHAR_W, GROUP_H);
      if (!toolBoxes.some((b) => overlaps(b, box))) {
        pick = { r: t.r, a: t.a, anchor };
        break;
      }
    }
    const chosen = pick ?? { r: ARC_R + 24, a: s.mid, anchor: anchorAt(s.mid) };
    const lp = polar(chosen.r, chosen.a);
    return { ...s, label: { x: lp.x, y: lp.y, anchor: chosen.anchor } };
  });
}
