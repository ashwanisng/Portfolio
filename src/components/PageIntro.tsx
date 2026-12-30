"use client";

import type { ReactNode } from "react";

type Props = {
  tag: string;
  // Usually <SplitWords /> parts with the accent words in <em>
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
};

// The opening block of an inner page, in the same type and motion as the home page hero:
// a mono tag, a large heading whose accent words are in the serif italic, a lede and actions.
export default function PageIntro({ tag, title, lede, actions, children }: Props) {
  return (
    <section className="page-intro">
      <div className="page-intro-glow" aria-hidden="true" />
      <div className="container">
        <div className="reveal-on-scroll">
          <span className="section-tag pi-in pi-1">{tag}</span>
          <h1 className="page-intro-title">{title}</h1>
          {lede && <p className="page-intro-lede pi-in pi-3">{lede}</p>}
          {actions && <div className="page-intro-actions pi-in pi-4">{actions}</div>}
        </div>
        {children}
      </div>

      <style jsx>{`
        .page-intro {
          position: relative;
          padding: 112px 0 72px;
          overflow: hidden;
        }
        .page-intro-glow {
          position: absolute;
          inset: -20% -10% auto auto;
          width: 640px;
          height: 420px;
          background: radial-gradient(closest-side, rgba(var(--accent-rgb), 0.09), transparent);
          pointer-events: none;
        }
        .page-intro .container {
          position: relative;
        }
        .page-intro-title {
          font-size: 72px;
          font-weight: 600;
          line-height: 0.98;
          letter-spacing: -0.055em;
          max-width: 900px;
          margin-bottom: 28px;
        }
        .page-intro-title :global(em) {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          letter-spacing: -0.02em;
          color: var(--accent-text);
        }
        .page-intro-lede {
          font-size: 19px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 620px;
        }
        .page-intro-lede :global(strong) {
          color: var(--text-primary);
          font-weight: 600;
        }
        .page-intro-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 32px;
        }
        .pi-in {
          opacity: 0;
          animation: piRise 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .pi-3 {
          animation-delay: 0.16s;
        }
        .pi-4 {
          animation-delay: 0.24s;
        }
        @keyframes piRise {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .pi-in {
            opacity: 1;
            animation: none;
          }
        }
        @media (max-width: 768px) {
          .page-intro {
            padding: 72px 0 48px;
          }
          .page-intro-title {
            font-size: 44px;
          }
          .page-intro-lede {
            font-size: 17px;
          }
        }
        @media (max-width: 400px) {
          .page-intro-title {
            font-size: 38px;
          }
        }
      `}</style>
    </section>
  );
}
