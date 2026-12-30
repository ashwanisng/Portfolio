"use client";

import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import availability from "../config/availability.json";

type Props = {
  tag?: string;
  title: ReactNode;
  lede?: ReactNode;
};

// The closing panel used at the end of the home page, for inner pages.
export default function ClosingCta({ tag = "Next step", title, lede }: Props) {
  const bookingHref = availability.bookingUrl || "/contact";
  const bookingLabel = availability.bookingUrl ? "Book a free call" : "Tell me about your app";
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-panel reveal-on-scroll">
          <span className="section-tag">{tag}</span>
          <h2 className="cta-title">{title}</h2>
          {lede && <p className="cta-lede">{lede}</p>}
          <div className="cta-actions">
            <a
              href={bookingHref}
              target={availability.bookingUrl ? "_blank" : undefined}
              rel={availability.bookingUrl ? "noopener noreferrer" : undefined}
              className="btn btn-primary"
            >
              {bookingLabel}
              <ArrowRight size={16} />
            </a>
            <a href="mailto:ashwanicena5@gmail.com" className="btn btn-outline">
              ashwanicena5@gmail.com
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cta {
          padding: 112px 0 40px;
        }
        .cta-panel {
          padding: 72px 64px;
          border: 1px solid var(--border-color);
          border-radius: 24px;
          background:
            radial-gradient(600px 240px at 85% 0%, rgba(var(--accent-rgb), 0.08), transparent 70%),
            var(--bg-secondary);
        }
        .cta-title {
          font-size: 56px;
          font-weight: 600;
          line-height: 1.02;
          letter-spacing: -0.05em;
          max-width: 760px;
          margin-bottom: 20px;
        }
        .cta-title :global(em) {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          letter-spacing: -0.02em;
          color: var(--accent-text);
        }
        .cta-lede {
          font-size: 18px;
          color: var(--text-secondary);
          margin-bottom: 32px;
          max-width: 520px;
        }
        .cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        @media (max-width: 768px) {
          .cta {
            padding-top: 80px;
          }
          .cta-panel {
            padding: 44px 24px;
          }
          .cta-title {
            font-size: 36px;
          }
        }
      `}</style>
    </section>
  );
}
