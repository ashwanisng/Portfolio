"use client";

import { useEffect, useRef } from "react";

// A ring that follows the mouse a little behind the pointer and grows over anything you can
// click. Only for a real mouse: touch screens, pens and people who turn motion off never see it.
const INTERACTIVE = "a, button, [role='button'], [role='tab'], input, textarea, select, summary, label";

export default function CursorRing() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || still.matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    let visible = false;

    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        document.documentElement.classList.add("has-cursor-ring");
      }
      const target = e.target instanceof Element ? e.target : null;
      ring.classList.toggle("is-hovering", Boolean(target?.closest(INTERACTIVE)));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onDown = () => ring.classList.add("is-pressed");
    const onUp = () => ring.classList.remove("is-pressed");
    const onLeave = () => {
      visible = false;
      document.documentElement.classList.remove("has-cursor-ring");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor-ring");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <style jsx>{`
        .cursor-ring,
        .cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 2000;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        :global(.has-cursor-ring) .cursor-ring,
        :global(.has-cursor-ring) .cursor-dot {
          opacity: 1;
        }
        .cursor-ring::before {
          content: "";
          position: absolute;
          left: -16px;
          top: -16px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1.5px solid rgba(var(--fg-rgb), 0.55);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, background 0.25s ease;
        }
        .cursor-ring.is-hovering::before {
          transform: scale(1.6);
          border-color: var(--accent);
          background: rgba(var(--accent-rgb), 0.08);
        }
        .cursor-ring.is-pressed::before {
          transform: scale(0.8);
        }
        .cursor-dot::before {
          content: "";
          position: absolute;
          left: -2.5px;
          top: -2.5px;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--accent);
        }
        @media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
          .cursor-ring,
          .cursor-dot {
            display: none;
          }
        }
        @media print {
          .cursor-ring,
          .cursor-dot {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
