"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { posts } from "../../content/posts";
import type { MediumPost } from "../../lib/medium";
import PageIntro from "../../components/PageIntro";
import StatStrip from "../../components/StatStrip";
import ClosingCta from "../../components/ClosingCta";
import SplitWords from "../../components/SplitWords";
import CountUp from "../../components/CountUp";
import MediumCards from "../../components/MediumCards";

type Props = { mediumPosts: MediumPost[] };

const share = (slug: string, title: string) => ({
  linkedin: `https://linkedin.com/sharing/share-offsite/?url=https://ashwanisng.com/blog/${slug}`,
  x: `https://twitter.com/intent/tweet?url=https://ashwanisng.com/blog/${slug}&text=${encodeURIComponent(title)}`
});

const minutes = (readTime: string) => Number(readTime.match(/\d+/)?.[0] ?? 0);

export default function ClientBlogPage({ mediumPosts }: Props) {
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  const [topic, setTopic] = useState("all");
  const featured = posts[0];
  const shown = (topic === "all" ? posts.slice(1) : posts.filter((p) => p.category === topic));
  const totalMinutes = posts.reduce((sum, p) => sum + minutes(p.readTime), 0);
  const featuredShare = featured ? share(featured.slug, featured.title) : null;

  return (
    <div className="blog-page">
      <PageIntro
        tag="Blog"
        title={
          <>
            <SplitWords text="Notes on building apps," /> <em><SplitWords text="for founders and developers." start={4} /></em>
          </>
        }
        lede="Founder-centric guides and technical reviews covering mobile development, clean architecture, and AI product execution."
        actions={
          <a href="https://medium.com/@ashwanisng" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            Read my tech reviews on Medium
            <ArrowUpRight size={16} />
          </a>
        }
      >
        <StatStrip
          stats={[
            { value: posts.length, label: "Articles" },
            { value: categories.length, label: "Topics" },
            { value: totalMinutes, suffix: " min", label: "Of reading" },
          ]}
        />
      </PageIntro>

      {/* Featured post */}
      {featured && featuredShare && (
        <section className="block">
          <div className="container">
            <article className="featured reveal-on-scroll">
              <span className="featured-light" aria-hidden="true" />
              <div className="featured-art" aria-hidden="true">
                <span className="featured-bar" style={{ "--h": "38%", "--i": 0 } as CSSProperties} />
                <span className="featured-bar" style={{ "--h": "64%", "--i": 1 } as CSSProperties} />
                <span className="featured-bar" style={{ "--h": "92%", "--i": 2 } as CSSProperties} />
              </div>
              <div className="featured-body">
                <div className="post-meta">
                  <span className="featured-badge">Featured</span>
                  <span className="post-cat">{featured.category}</span>
                  <span className="post-dot" aria-hidden="true" />
                  <span>{featured.date}</span>
                  <span className="post-dot" aria-hidden="true" />
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="featured-title">
                  <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                </h2>
                <p className="featured-excerpt">{featured.excerpt}</p>
                <div className="featured-foot">
                  <Link href={`/blog/${featured.slug}`} className="btn btn-primary btn-sm">
                    Read article
                    <ArrowRight size={14} />
                  </Link>
                  <span className="post-share">
                    Share:
                    <a href={featuredShare.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
                      LinkedIn
                    </a>
                    <a href={featuredShare.x} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter">
                      X
                    </a>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* All posts */}
      <section className="block">
        <div className="container">
          <div className="section-head reveal-on-scroll">
            <div>
              <span className="section-tag">All articles</span>
              <h2 className="section-title">
                <SplitWords text="Read by" /> <em><SplitWords text="topic." start={2} /></em>
              </h2>
            </div>
            <div className="topic-chips" role="group" aria-label="Filter articles by topic">
              <button type="button" aria-pressed={topic === "all"} className={`topic-chip ${topic === "all" ? "on" : ""}`} onClick={() => setTopic("all")}>
                All
                <span className="topic-count">
                  <CountUp end={posts.length} duration={900} />
                </span>
              </button>
              {categories.map((c) => (
                <button key={c} type="button" aria-pressed={topic === c} className={`topic-chip ${topic === c ? "on" : ""}`} onClick={() => setTopic(c)}>
                  {c}
                  <span className="topic-count">
                    <CountUp end={posts.filter((p) => p.category === c).length} duration={900} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <ol className="post-list" key={topic}>
            {shown.map((post, i) => {
              const links = share(post.slug, post.title);
              const number = posts.indexOf(post) + 1;
              return (
                <li key={post.slug} className="post-row" style={{ "--i": i } as CSSProperties}>
                  <span className="post-num">{String(number).padStart(2, "0")}</span>
                  <div className="post-main">
                    <div className="post-meta">
                      <span className="post-cat">{post.category}</span>
                      <span className="post-dot" aria-hidden="true" />
                      <span>{post.date}</span>
                      <span className="post-dot" aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="post-title">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="post-excerpt">{post.excerpt}</p>
                    <span className="post-share">
                      Share:
                      <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
                        LinkedIn
                      </a>
                      <a href={links.x} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter">
                        X
                      </a>
                    </span>
                  </div>
                  <span className="post-arrow" aria-hidden="true">
                    <ArrowUpRight size={20} />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Medium */}
      {mediumPosts.length > 0 && (
        <section className="block">
          <div className="container">
            <div className="section-head reveal-on-scroll">
              <div>
                <span className="section-tag">On Medium</span>
                <h2 className="section-title">
                  <SplitWords text="Latest tech" /> <em><SplitWords text="reviews." start={2} /></em>
                </h2>
              </div>
              <a href="https://medium.com/@ashwanisng" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                All posts on Medium
                <ArrowUpRight size={14} />
              </a>
            </div>
            <MediumCards posts={mediumPosts} />
          </div>
        </section>
      )}

      <ClosingCta
        title={
          <>
            <SplitWords text="Want this thinking" /> <em><SplitWords text="on your app?" start={3} /></em>
          </>
        }
        lede="Tell me what you're building or what's going wrong. I reply within 24 hours with how I'd approach it."
      />

      <style jsx>{`
        .blog-page {
          padding-bottom: 40px;
        }
        .block {
          padding: 112px 0 0;
        }
        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }
        .section-head .section-title {
          margin-bottom: 0;
        }

        /* Shared meta */
        .post-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
          margin-bottom: 14px;
        }
        .post-cat {
          color: var(--accent-text);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .post-dot {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: var(--text-muted);
        }
        .post-share {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
        }
        .post-share {
          position: relative;
          z-index: 2;
        }
        .post-share a {
          position: relative;
          z-index: 2;
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .post-share a:hover {
          color: var(--accent-text);
        }

        /* Featured */
        .featured {
          --mx: 50%;
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
          gap: 48px;
          align-items: center;
          padding: 40px;
          border: 1px solid var(--border-color);
          border-radius: 28px;
          background: var(--bg-secondary);
          overflow: hidden;
          transition: border-color 0.3s ease;
        }
        .featured:hover {
          border-color: var(--accent-line);
        }
        .featured-light {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(520px 300px at 0% 100%, rgba(var(--accent-rgb), 0.1), transparent 70%),
            radial-gradient(rgba(var(--fg-rgb), 0.06) 1px, transparent 1px) 0 0 / 18px 18px;
        }
        .featured-art {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          gap: 18px;
          height: 280px;
          padding: 32px;
          border-radius: 20px;
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
        }
        .featured-bar {
          width: 22%;
          height: var(--h);
          border-radius: 10px 10px 4px 4px;
          background: linear-gradient(180deg, var(--accent), rgba(var(--accent-rgb), 0.35));
          transform-origin: bottom;
          transform: scaleY(0);
          transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
          transition-delay: calc(var(--i) * 140ms + 200ms);
        }
        .featured.in-view .featured-bar {
          transform: scaleY(1);
        }
        .featured:hover .featured-bar {
          filter: brightness(1.08);
        }
        .featured-body {
          position: relative;
        }
        .featured-badge {
          padding: 4px 10px;
          border-radius: 999px;
          background: var(--accent);
          color: var(--accent-ink);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-size: 10px;
        }
        .featured-title {
          font-size: 40px;
          font-weight: 600;
          line-height: 1.08;
          letter-spacing: -0.045em;
          margin-bottom: 16px;
        }
        .featured-title :global(a),
        .post-title :global(a) {
          color: var(--text-primary);
          text-decoration: none;
          background-image: linear-gradient(var(--accent), var(--accent));
          background-size: 0% 2px;
          background-repeat: no-repeat;
          background-position: 0 100%;
          transition: background-size 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .featured-title :global(a:hover),
        .post-row:hover .post-title :global(a),
        .post-title :global(a:focus-visible) {
          background-size: 100% 2px;
        }
        .featured-excerpt {
          font-size: 17px;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 28px;
        }
        .featured-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        /* Topic chips */
        .topic-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          max-width: 760px;
        }
        .topic-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          background: none;
          color: var(--text-secondary);
          font: inherit;
          font-size: 14px;
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
        }
        .topic-chip:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
        }
        .topic-chip.on {
          color: var(--text-primary);
          border-color: var(--accent-line);
          background: rgba(var(--accent-rgb), 0.08);
        }
        .topic-chip:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
        .topic-count {
          display: inline-grid;
          place-items: center;
          min-width: 20px;
          height: 20px;
          padding: 0 6px;
          border-radius: 999px;
          font-family: var(--font-mono);
          font-size: 11px;
          background: rgba(var(--fg-rgb), 0.08);
        }
        .topic-chip.on .topic-count {
          background: var(--accent);
          color: var(--accent-ink);
        }

        /* Post list */
        .post-list {
          list-style: none;
          padding: 0;
          margin: 0;
          border-top: 1px solid var(--border-color);
        }
        .post-row {
          position: relative;
          display: grid;
          grid-template-columns: 56px minmax(0, 1fr) 40px;
          gap: 24px;
          align-items: start;
          padding: 32px 8px;
          border-bottom: 1px solid var(--border-color);
          animation: row-in 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: calc(var(--i) * 70ms);
        }
        .post-row::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(var(--accent-rgb), 0.06), transparent 70%);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        .post-row:hover::before {
          opacity: 1;
        }
        .post-num {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          padding-top: 4px;
          transition: color 0.2s ease;
        }
        .post-row:hover .post-num {
          color: var(--accent-text);
        }
        .post-title {
          font-size: 26px;
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.2;
          margin-bottom: 10px;
        }
        /* The whole row opens the post; share links sit above this */
        .post-title :global(a)::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
        }
        .post-excerpt {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 720px;
          margin-bottom: 14px;
        }
        .post-arrow {
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        .post-row:hover .post-arrow {
          transform: rotate(45deg);
          color: var(--accent-ink);
          background: var(--accent);
          border-color: var(--accent);
        }

        @keyframes row-in {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .post-row {
            animation: none;
          }
          .featured-bar {
            transform: scaleY(1);
            transition: none;
          }
          .post-row:hover .post-arrow {
            transform: none;
          }
        }
        @media (max-width: 1024px) {
          .featured {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .featured-art {
            height: 200px;
          }
        }
        @media (max-width: 768px) {
          .block {
            padding-top: 80px;
          }
          .featured {
            padding: 24px;
          }
          .featured-title {
            font-size: 30px;
          }
          .post-row {
            grid-template-columns: 1fr;
            gap: 8px;
            padding: 24px 4px;
          }
          .post-arrow {
            display: none;
          }
          .post-title {
            font-size: 22px;
          }
        }
      `}</style>
    </div>
  );
}
