import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";
type Origin = { x: number; y: number };
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => {
    finished: Promise<void>;
    ready?: Promise<void>;
    updateCallbackDone?: Promise<void>;
    skipTransition?: () => void;
  };
};

const listeners = new Set<() => void>();
let transitionId = 0;
let pendingTheme: Theme | null = null;
let skipActive: (() => void) | null = null;

function currentTheme(): Theme {
  const stored = document.documentElement.dataset.theme;
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function commitTheme(theme: Theme) {
  pendingTheme = null;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the site still works for this visit.
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0d0f15" : "#f2eadb");
  listeners.forEach((listener) => listener());
}

function applyTheme(theme: Theme, origin?: Origin) {
  const root = document.documentElement;
  const doc = document as ViewTransitionDocument;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // A transition already in flight is cancelled instead of stacking a second
  // one, so rapid clicks always commit the latest state immediately.
  if (root.classList.contains("theme-vt") || skipActive) {
    transitionId++;
    root.classList.remove("theme-vt");
    try {
      skipActive?.();
    } catch {
      // The browser may have already finished the transition.
    }
    skipActive = null;
    commitTheme(theme);
    return;
  }

  if (!doc.startViewTransition || reduce || !origin) {
    commitTheme(theme);
    return;
  }

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  root.style.setProperty("--vt-x", `${origin.x}px`);
  root.style.setProperty("--vt-y", `${origin.y}px`);
  root.style.setProperty("--vt-r", `${radius}px`);
  root.classList.add("theme-vt");

  const id = ++transitionId;
  const finish = () => {
    if (id !== transitionId) return;
    skipActive = null;
    root.classList.remove("theme-vt");
  };

  try {
    const transition = doc.startViewTransition(() => {
      if (id !== transitionId) return;
      flushSync(() => commitTheme(theme));
    });
    skipActive = () => transition.skipTransition?.();
    // A skipped transition rejects `ready` (and `updateCallbackDone`); handle
    // them so cancellation never surfaces as an unhandled rejection.
    transition.ready?.catch(() => undefined);
    transition.updateCallbackDone?.catch(() => undefined);
    transition.finished.then(finish, finish);
  } catch {
    skipActive = null;
    finish();
    commitTheme(theme);
  }
}

/**
 * Theme lives on <html data-theme>, set before paint by the inline script.
 * The server snapshot is "light" so hydration matches the prerendered markup;
 * React swaps to the live attribute right after hydration.
 */
export function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    currentTheme,
    () => "light" as Theme,
  );

  return {
    theme,
    toggle: (origin?: Origin) => {
      // Track the last requested theme so rapid clicks invert intent, not the
      // not-yet-committed DOM attribute.
      const live =
        pendingTheme ??
        (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
      const next: Theme = live === "dark" ? "light" : "dark";
      pendingTheme = next;
      applyTheme(next, origin);
    },
  };
}
