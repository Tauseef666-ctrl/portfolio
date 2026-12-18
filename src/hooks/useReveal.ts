import { useEffect } from "react";

const selector = "[data-reveal]";

export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (elements.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    const root = document.documentElement;
    const viewport = window.innerHeight;

    // Everything already on screen is shown before reveal-ready is switched on,
    // so the first paint never flashes hidden and a failed bundle leaves content visible.
    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < viewport * 0.94 && rect.bottom > 0) {
        element.classList.add("is-revealed");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => {
      if (!element.classList.contains("is-revealed")) observer.observe(element);
    });

    root.classList.add("reveal-ready");
    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
}
