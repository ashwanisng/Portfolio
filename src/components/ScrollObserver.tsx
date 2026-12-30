"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const observerOptions = {
      root: null,
      // Start revealing a little before a block scrolls into view, so fast scrolling never
      // lands on blank space.
      rootMargin: "0px 0px 12% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => {
      if (el.classList.contains("in-view")) {
        return;
      }
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => {
        try {
          observer.unobserve(el);
        } catch (e) {
          // Ignore
        }
      });
    };
  }, [pathname]);

  return null;
}
