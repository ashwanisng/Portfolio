"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";

export type Client = {
  slug: string;
  name: string;
  initials: string;
  useLogo: boolean;
  logoBg?: string;
  work: string;
  meta: string;
  href: string;
};

type Props = {
  clients: Client[];
  logos: Record<string, string | undefined>;
};

type Region = "All" | "India" | "Gulf" | "US";

// The place is the first part of each client's line, like "Qatar · 2025 – 26".
const regionOf = (meta: string): Exclude<Region, "All"> => {
  const place = meta.split("·")[0].trim();
  if (place === "US") return "US";
  if (["Qatar", "UAE", "Saudi Arabia", "Kuwait", "Oman", "Bahrain"].includes(place)) return "Gulf";
  return "India";
};

const isExternal = (href: string) => !href.startsWith("/");

// Clients as cards that light up under the pointer, with a filter by region. A filter
// only dims the other cards, so nothing jumps around and every card stays reachable.
export default function ClientWall({ clients, logos }: Props) {
  const [region, setRegion] = useState<Region>("All");
  const wallRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  const counts = useMemo(() => {
    const c: Record<Region, number> = { All: clients.length, India: 0, Gulf: 0, US: 0 };
    for (const cl of clients) c[regionOf(cl.meta)]++;
    return c;
  }, [clients]);
  const regions = (["All", "India", "Gulf", "US"] as Region[]).filter((r) => r === "All" || counts[r] > 0);

  useEffect(() => {
    const el = wallRef.current;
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Each card keeps the pointer's position, which drives its light and a slight tilt
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    }
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="cw">
      <div className="cw-filter" role="group" aria-label="Filter clients by region">
        {regions.map((r) => (
          <button
            key={r}
            type="button"
            className={`cw-chip ${region === r ? "on" : ""}`}
            aria-pressed={region === r}
            onClick={() => setRegion(r)}
          >
            {r === "All" ? "All clients" : r}
            <span className="cw-count">{counts[r]}</span>
          </button>
        ))}
      </div>

      <div ref={wallRef} className={`cw-grid client-wall ${on ? "on" : ""}`}>
        {clients.map((client, i) => {
          const logo = client.useLogo ? logos[client.slug] : undefined;
          const dim = region !== "All" && regionOf(client.meta) !== region;
          const body = (
            <>
              <span className="cw-light" aria-hidden="true" />
              <span className="cw-top">
                <span
                  className={`cw-mark ${logo ? "has-logo" : ""}`}
                  style={logo && client.logoBg ? { background: client.logoBg } : undefined}
                >
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={logo} alt="" />
                  ) : (
                    client.initials
                  )}
                </span>
                <span className="cw-region">{regionOf(client.meta)}</span>
              </span>
              <span className="cw-name client-name">{client.name}</span>
              <span className="cw-work">{client.work}</span>
              <span className="cw-meta">
                {client.meta}
                <ArrowUpRight size={15} className="cw-arrow" />
              </span>
            </>
          );
          const props = {
            className: `cw-card client-cell ${dim ? "dim" : ""}`,
            style: { "--i": i } as CSSProperties,
            onPointerMove: onMove,
            onPointerLeave: onLeave
          };
          return isExternal(client.href) ? (
            <a key={client.slug} href={client.href} target="_blank" rel="noopener noreferrer" {...props}>
              {body}
            </a>
          ) : (
            <Link key={client.slug} href={client.href} {...props}>
              {body}
            </Link>
          );
        })}
      </div>

      <style jsx>{`
        .cw-filter {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }
        .cw-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-secondary);
          font: inherit;
          font-size: 14px;
          cursor: pointer;
          transition: color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .cw-chip:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
        }
        .cw-chip.on {
          color: var(--text-primary);
          border-color: var(--accent-line);
          background: rgba(var(--accent-rgb), 0.1);
        }
        .cw-chip:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
        .cw-count {
          font-family: var(--font-mono);
          font-size: 11px;
          min-width: 20px;
          padding: 1px 6px;
          border-radius: 999px;
          text-align: center;
          color: var(--text-muted);
          background: rgba(var(--fg-rgb), 0.06);
        }
        .cw-chip.on .cw-count {
          color: var(--accent-ink);
          background: var(--accent);
        }
        .cw-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          perspective: 1200px;
        }
        .cw-grid :global(.cw-card) {
          --mx: 50%;
          --my: 0%;
          --rx: 0deg;
          --ry: 0deg;
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 22px;
          min-height: 172px;
          border: 1px solid var(--border-color);
          border-radius: 18px;
          background: var(--bg-secondary);
          color: inherit;
          overflow: hidden;
          opacity: 0;
          transform: translateY(16px) rotateX(var(--rx)) rotateY(var(--ry));
          transition:
            opacity 0.5s ease,
            transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            filter 0.3s ease;
          transition-delay: calc(var(--i) * 55ms), calc(var(--i) * 55ms), 0s, 0s, 0s;
        }
        .cw-grid.on :global(.cw-card) {
          opacity: 1;
          transform: rotateX(var(--rx)) rotateY(var(--ry));
        }
        /* Once the cards are in, the tilt follows the pointer without a delay */
        .cw-grid.on :global(.cw-card:hover) {
          transition-delay: 0s;
          transition-duration: 0.5s, 0.15s, 0.25s, 0.25s, 0.3s;
          border-color: var(--accent-line);
          box-shadow: 0 24px 50px -30px rgba(var(--accent-rgb), 0.45);
        }
        .cw-grid :global(.cw-card:focus-visible) {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }
        .cw-grid.on :global(.cw-card.dim) {
          opacity: 0.28;
          filter: grayscale(1);
        }
        .cw-light {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          background: radial-gradient(260px circle at var(--mx) var(--my), rgba(var(--accent-rgb), 0.16), transparent 60%);
          transition: opacity 0.3s ease;
        }
        .cw-grid :global(.cw-card:hover) .cw-light {
          opacity: 1;
        }
        .cw-top {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 18px;
        }
        .cw-mark {
          height: 44px;
          min-width: 44px;
          border-radius: 11px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          border: 1px solid var(--border-hover);
          background: var(--bg-tertiary);
          overflow: hidden;
        }
        .cw-mark.has-logo {
          max-width: 140px;
          background: #fff;
          border-color: transparent;
          padding: 7px 10px;
        }
        .cw-mark img {
          display: block;
          height: 100%;
          width: auto;
          max-width: 100%;
          object-fit: contain;
        }
        .cw-region {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          padding: 3px 8px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
        }
        .cw-name {
          position: relative;
          font-size: 18px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .cw-work {
          position: relative;
          font-size: 14px;
          color: var(--text-secondary);
        }
        .cw-meta {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 14px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
        }
        .cw-meta :global(.cw-arrow) {
          color: var(--text-muted);
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .cw-grid :global(.cw-card:hover) .cw-meta :global(.cw-arrow) {
          color: var(--accent-text);
          transform: translate(2px, -2px);
        }
        @media (max-width: 1024px) {
          .cw-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 560px) {
          .cw-grid {
            gap: 10px;
          }
          .cw-grid :global(.cw-card) {
            padding: 16px;
            min-height: 150px;
          }
          .cw-mark {
            height: 36px;
            min-width: 36px;
          }
          .cw-mark.has-logo {
            max-width: 100px;
          }
          .cw-region {
            display: none;
          }
          .cw-name {
            font-size: 15px;
          }
          .cw-work {
            font-size: 13px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .cw-grid :global(.cw-card) {
            transition: border-color 0.25s ease, opacity 0.3s ease, filter 0.3s ease;
          }
        }
      `}</style>
    </div>
  );
}
