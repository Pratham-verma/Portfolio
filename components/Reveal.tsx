"use client";

import { useEffect } from "react";

/**
 * Adds `.is-in` to every `[data-reveal]` element as it scrolls into view.
 * On the first visit it waits for the intro loader (`app:booted`), so the
 * hero animates in after the loader instead of silently behind it.
 */
export default function Reveal() {
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let fallback = 0;

    const start = () => {
      clearTimeout(fallback);
      if (io) return;
      const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
      if (!("IntersectionObserver" in window)) {
        els.forEach((el) => el.classList.add("is-in"));
        return;
      }
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
      );
      els.forEach((el) => io!.observe(el));
    };

    if (document.documentElement.dataset.booted) {
      start();
    } else {
      window.addEventListener("app:booted", start, { once: true });
      fallback = window.setTimeout(start, 6000); // never leave content hidden
    }

    return () => {
      clearTimeout(fallback);
      window.removeEventListener("app:booted", start);
      io?.disconnect();
    };
  }, []);
  return null;
}
