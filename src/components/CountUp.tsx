"use client";

import { useEffect, useRef } from "react";

type CountUpProps = {
  end: number;
  suffix?: string;
  // Text before the number, like a currency sign
  prefix?: string;
  duration?: number;
  // Digits after the point, for values like 99.5 or 4.8
  decimals?: number;
};

const format = (value: number, decimals = 0) =>
  decimals > 0 ? value.toFixed(decimals) : value >= 1000 ? `${Math.round(value / 1000)}K` : String(Math.round(value));

// Always shows the real number until the element is on screen, then counts up from 0 once.
// Visitors who skip past it, crawlers and no-JS visitors never see a 0.
export default function CountUp({ end, suffix = "", prefix = "", duration = 1600, decimals = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          // The first frame's timestamp can be a little before start, which would count below zero.
          const progress = Math.min(Math.max((now - start) / duration, 0), 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${prefix}${format(decimals > 0 ? end * eased : Math.round(end * eased), decimals)}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = `${prefix}${format(end, decimals)}${suffix}`;
    };
  }, [end, suffix, prefix, duration, decimals]);

  return (
    <span role="text" aria-label={`${prefix}${format(end, decimals)}${suffix}`}>
      <span ref={ref} aria-hidden="true">
        {prefix}
        {format(end, decimals)}
        {suffix}
      </span>
    </span>
  );
}
