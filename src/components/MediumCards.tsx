"use client";

import { ArrowUpRight } from "lucide-react";
import type { CSSProperties, MouseEvent } from "react";
import type { MediumPost } from "../lib/medium";

type Props = { posts: MediumPost[] };

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

// Medium posts as cards that tilt toward the pointer, with a light that follows it.
export default function MediumCards({ posts }: Props) {
  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
  };
  const onLeave = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <>
      <ul className="medium-grid">
        {posts.map((post, i) => (
          <li key={post.url} className="reveal-on-scroll" style={{ transitionDelay: `${i * 90}ms` } as CSSProperties}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="medium-card"
              onMouseMove={onMove}
              onMouseLeave={onLeave}
            >
              <span className="medium-cover" aria-hidden="true">
                {post.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={post.image} alt="" loading="lazy" />
                ) : (
                  <span className="medium-cover-fallback">
                    <span>{post.tags[0] ?? "Medium"}</span>
                  </span>
                )}
              </span>
              <span className="medium-body">
                <span className="medium-meta">
                  {fmtDate(post.date)} · {post.readMinutes} min read
                </span>
                <span className="medium-title">{post.title.replace(/\.$/, "")}</span>
                <span className="medium-excerpt">{post.excerpt}</span>
                {post.tags.length > 0 && (
                  <span className="medium-tags">
                    {post.tags.map((t) => (
                      <span key={t}>{t.replace(/-/g, " ")}</span>
                    ))}
                  </span>
                )}
                <span className="medium-read">
                  Read on Medium <ArrowUpRight size={13} />
                </span>
              </span>
              <span className="medium-glow" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .medium-grid {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 18px;
          perspective: 1200px;
        }
        .medium-card {
          --mx: 50%;
          --my: 0%;
          --rx: 0deg;
          --ry: 0deg;
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
          overflow: hidden;
          border: 1px solid var(--border-color);
          border-radius: 18px;
          background: var(--bg-secondary);
          transform: rotateX(var(--rx)) rotateY(var(--ry));
          transform-style: preserve-3d;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .medium-card:hover,
        .medium-card:focus-visible {
          border-color: var(--accent-line);
          box-shadow: 0 30px 60px -30px rgba(var(--accent-rgb), 0.35);
        }
        .medium-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          background: radial-gradient(360px circle at var(--mx) var(--my), rgba(var(--accent-rgb), 0.14), transparent 60%);
          transition: opacity 0.3s ease;
        }
        .medium-card:hover .medium-glow {
          opacity: 1;
        }
        .medium-cover {
          position: relative;
          display: block;
          flex-shrink: 0;
          aspect-ratio: 16 / 8;
          overflow: hidden;
          border-bottom: 1px solid var(--border-color);
          background: var(--bg-tertiary);
        }
        /* Pinned to the cover box, so every card's picture is the same height whatever its size */
        .medium-cover img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .medium-card:hover .medium-cover img {
          transform: scale(1.06);
        }
        .medium-cover-fallback {
          display: flex;
          align-items: flex-end;
          width: 100%;
          height: 100%;
          padding: 18px 20px;
          background:
            radial-gradient(120% 140% at 100% 0%, rgba(var(--accent-rgb), 0.35), transparent 55%),
            repeating-linear-gradient(135deg, rgba(var(--fg-rgb), 0.04) 0 1px, transparent 1px 14px),
            var(--bg-tertiary);
        }
        .medium-cover-fallback span {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 34px;
          line-height: 1;
          color: var(--text-primary);
          text-transform: capitalize;
        }
        .medium-body {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          gap: 10px;
          padding: 22px;
        }
        .medium-meta {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
        }
        .medium-title {
          font-size: 19px;
          font-weight: 600;
          line-height: 1.3;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          /* Always two lines tall, so the titles and the text under them line up across cards */
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: calc(2 * 1.3em);
        }
        .medium-excerpt {
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-secondary);
          flex-grow: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .medium-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .medium-tags span {
          font-size: 11px;
          padding: 3px 9px;
          border-radius: 999px;
          border: 1px solid var(--border-hover);
          color: var(--text-secondary);
          text-transform: capitalize;
        }
        .medium-read {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 4px;
          font-size: 13px;
          color: var(--accent-text);
        }
        @media (hover: none) {
          .medium-card {
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
