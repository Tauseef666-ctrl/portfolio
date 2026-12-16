import type { AnchorHTMLAttributes, PointerEvent } from "react";
import { useRef } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * A small pull toward the pointer. It moves the link by a few pixels at most
 * and turns itself off for touch and reduced-motion users.
 */
export function MagneticLink({ children, className = "", ...props }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const node = ref.current;
    if (!node || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    node.style.setProperty("--pull-x", `${x * 4}px`);
    node.style.setProperty("--pull-y", `${y * 3}px`);
  };

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--pull-x", "0px");
    node.style.setProperty("--pull-y", "0px");
  };

  return (
    <a
      ref={ref}
      className={`${className} magnetic`}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      {...props}
    >
      {children}
    </a>
  );
}
