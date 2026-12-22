import { useEffect, useRef, useState } from "react";

/**
 * A trailing registration ring for mouse users. The native pointer stays
 * visible and clickable; this only adds a soft print-registration follow.
 */
export function PressCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const node = ring.current;
    if (!node) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { ...pos };
    let frame = 0;
    let visible = false;

    const render = () => {
      frame = 0;
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      node.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        frame = requestAnimationFrame(render);
      } else {
        pos.x = target.x;
        pos.y = target.y;
        node.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        node.classList.add("is-visible");
      }
      const el = event.target instanceof Element ? event.target : null;
      node.classList.toggle(
        "is-active",
        Boolean(el?.closest('a, button, summary, [role="button"]')),
      );
      start();
    };

    const onDown = () => node.classList.add("is-down");
    const onUp = () => node.classList.remove("is-down");
    const onLeave = () => {
      visible = false;
      node.classList.remove("is-visible", "is-active", "is-down");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={ring} className="press-cursor" aria-hidden="true" />;
}
