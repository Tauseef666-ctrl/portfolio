import { useEffect } from "react";

/**
 * Small pointer-driven effects for fine pointers: field spotlights, the hero
 * registration drift, and case-visual tilt. Everything writes CSS custom
 * properties inside one rAF, and the whole hook is skipped for touch and
 * reduced-motion visitors.
 */
export function usePressMotion() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    let frame = 0;
    let event: PointerEvent | null = null;
    let tilted: HTMLElement | null = null;

    const resetTilt = () => {
      if (!tilted) return;
      tilted.style.setProperty("--tilt-x", "0deg");
      tilted.style.setProperty("--tilt-y", "0deg");
      tilted = null;
    };

    const apply = () => {
      frame = 0;
      if (!event || event.pointerType === "touch") return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const spotlight = target.closest<HTMLElement>("[data-spotlight]");
      if (spotlight) {
        const rect = spotlight.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          spotlight.style.setProperty(
            "--mx",
            `${Math.round(event.clientX - rect.left)}px`,
          );
          spotlight.style.setProperty(
            "--my",
            `${Math.round(event.clientY - rect.top)}px`,
          );
        }
      }

      const parallax = target.closest<HTMLElement>("[data-parallax]");
      if (parallax) {
        const rect = parallax.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const px =
            (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
          const py =
            (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
          parallax.style.setProperty(
            "--px",
            `${Math.max(-1, Math.min(1, px)).toFixed(3)}`,
          );
          parallax.style.setProperty(
            "--py",
            `${Math.max(-1, Math.min(1, py)).toFixed(3)}`,
          );
        }
      }

      const nextTilt = target.closest<HTMLElement>("[data-tilt]");
      if (nextTilt !== tilted) {
        resetTilt();
        tilted = nextTilt;
      }
      if (tilted) {
        const rect = tilted.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          tilted.style.setProperty("--tilt-x", `${(-ny * 5).toFixed(2)}deg`);
          tilted.style.setProperty("--tilt-y", `${(nx * 6).toFixed(2)}deg`);
          tilted.style.setProperty(
            "--glare-x",
            `${Math.round((nx + 0.5) * 100)}%`,
          );
          tilted.style.setProperty(
            "--glare-y",
            `${Math.round((ny + 0.5) * 100)}%`,
          );
        }
      }
    };

    const onPointerMove = (next: PointerEvent) => {
      event = next;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onPointerOut = (next: PointerEvent) => {
      if (!tilted) return;
      const to = next.relatedTarget instanceof Node ? next.relatedTarget : null;
      if (!to || !tilted.contains(to)) resetTilt();
    };

    const onLeave = () => {
      event = null;
      resetTilt();
      const hero = document.querySelector<HTMLElement>("[data-parallax]");
      if (hero) {
        hero.style.setProperty("--px", "0");
        hero.style.setProperty("--py", "0");
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resetTilt();
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}
