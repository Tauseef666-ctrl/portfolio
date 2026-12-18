import { useEffect } from "react";

/**
 * Pauses looping CSS marquees while they are off screen, so decoration does
 * not keep the compositor awake for the whole page visit.
 */
export function useMarqueePause() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-marquee]"));
    if (nodes.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-paused", !entry.isIntersecting);
        });
      },
      { rootMargin: "80px 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
