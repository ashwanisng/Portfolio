"use client";

import { useEffect, useState } from "react";

const CALL_URL = "https://calendly.com/ashwanisng/";
const WHATSAPP_URL = "https://wa.me/919999848986";
const EMAIL = "mailto:ashwanicena5@gmail.com";
const DISMISS_KEY = "booking-bar-closed";

// A slim bar at the bottom of the screen with the ways to get in touch. It slides up once the
// hero is out of view, steps aside when the footer (which has the same links) comes into view,
// and stays closed for the rest of the visit if someone closes it. It replaces the old
// floating WhatsApp button, which covered content on phones.
export default function BookingBar() {
  const [scrolled, setScrolled] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    setClosed(sessionStorage.getItem(DISMISS_KEY) === "1");

    const onScroll = () => setScrolled(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const footer = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footer && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), { threshold: 0 });
      observer.observe(footer);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const close = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setClosed(true);
  };

  const shown = scrolled && !footerInView && !closed;

  return (
    <aside className={`booking-bar ${shown ? "shown" : ""}`} aria-label="Get in touch" aria-hidden={!shown} inert={!shown}>
      <span className="bar-status">
        <span className="bar-dot" aria-hidden="true" />
        <span className="bar-status-text">
          <strong>Available now</strong>
          <span className="bar-status-more"> for app and AI work</span>
        </span>
      </span>
      <a className="bar-call" href={CALL_URL} target="_blank" rel="noopener noreferrer">
        Book a free call
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <a className="bar-icon whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M12.004 2C6.48 2 2 6.48 2 12c0 2.17.7 4.19 1.89 5.83L2.05 22l4.3-1.84C7.88 21.2 9.87 22 12.004 22c5.52 0 10-4.48 10-10S17.524 2 12.004 2zm3.36 14.3c-.22.62-1.25 1.18-1.72 1.25-.47.07-.94.12-2.93-.67-2.55-1.02-4.18-3.62-4.31-3.79-.12-.17-1.03-1.37-1.03-2.62 0-1.25.65-1.86.88-2.1.23-.24.5-.3.67-.3.17 0 .34 0 .49.01.15.01.35-.06.55.43.2.49.69 1.68.75 1.8.06.12.1.26.02.43-.08.17-.12.28-.24.43-.12.15-.26.33-.37.44-.12.12-.25.25-.11.49.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.17.62-.72.79-.97.17-.25.34-.21.57-.12.23.09 1.48.7 1.73.82.25.12.42.18.48.28.06.1.06.59-.16 1.21z" />
        </svg>
      </a>
      <a className="bar-icon" href={EMAIL} aria-label="Email Ashwani">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <button type="button" className="bar-close" onClick={close} aria-label="Close this bar">
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      <style jsx>{`
        .booking-bar {
          position: fixed;
          left: 50%;
          bottom: 20px;
          z-index: 990;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 8px 7px 16px;
          border-radius: 999px;
          border: 1px solid var(--border-hover);
          background: rgba(var(--surface-rgb), 0.82);
          backdrop-filter: blur(16px) saturate(1.4);
          -webkit-backdrop-filter: blur(16px) saturate(1.4);
          box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.55);
          transform: translate(-50%, 140%);
          opacity: 0;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
        }
        .booking-bar.shown {
          transform: translate(-50%, 0);
          opacity: 1;
        }
        .bar-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-right: 6px;
          font-size: 13px;
          color: var(--text-secondary);
          white-space: nowrap;
        }
        .bar-status strong {
          color: var(--text-primary);
          font-weight: 500;
        }
        .bar-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0.6);
          animation: barPulse 2.4s ease-out infinite;
        }
        .bar-call {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 16px;
          border-radius: 999px;
          background: var(--accent);
          color: var(--accent-ink);
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .bar-call:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 20px -8px rgba(var(--accent-rgb), 0.8);
        }
        .bar-icon,
        .bar-close {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid transparent;
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
          transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .bar-icon:hover,
        .bar-close:hover {
          color: var(--text-primary);
          background: rgba(var(--fg-rgb), 0.06);
          border-color: var(--border-color);
        }
        .bar-icon.whatsapp:hover {
          color: #22c55e;
        }
        .bar-close {
          width: 30px;
          height: 30px;
          margin-left: 2px;
        }
        @keyframes barPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(var(--accent-rgb), 0.55);
          }
          70%,
          100% {
            box-shadow: 0 0 0 8px rgba(var(--accent-rgb), 0);
          }
        }
        @media (max-width: 640px) {
          .booking-bar {
            left: 12px;
            right: 12px;
            bottom: 12px;
            transform: translateY(140%);
            justify-content: space-between;
            padding: 6px 6px 6px 14px;
          }
          .booking-bar.shown {
            transform: none;
          }
          .bar-status-more {
            display: none;
          }
          .bar-call {
            padding: 9px 14px;
          }
        }
        @media (max-width: 400px) {
          .bar-status-text {
            display: none;
          }
        }
        @media print {
          .booking-bar {
            display: none;
          }
        }
      `}</style>
    </aside>
  );
}
