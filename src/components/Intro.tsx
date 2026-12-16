import { useCallback, useEffect, useState } from "react";

const KEY = "tk-intro-seen";

type Phase = "hidden" | "shown" | "leaving";

export function Intro() {
  const [phase, setPhase] = useState<Phase>(() => {
    if (typeof window === "undefined") return "hidden";
    try {
      if (sessionStorage.getItem(KEY)) return "hidden";
    } catch {
      return "hidden";
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "hidden";
    return "shown";
  });

  const finish = useCallback(() => {
    setPhase((current) => (current === "shown" ? "leaving" : current));
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // A blocked session store only costs a repeat intro.
    }
  }, []);

  useEffect(() => {
    if (phase !== "shown") return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // A blocked session store only costs a repeat intro.
    }
    const timer = window.setTimeout(finish, 850);
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish, phase]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = window.setTimeout(() => setPhase("hidden"), 260);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "hidden") return null;

  return (
    <div
      className={`intro${phase === "leaving" ? " intro--leaving" : ""}`}
      role="presentation"
      onClick={finish}
    >
      <button className="intro__skip" type="button" onClick={finish}>
        Skip intro
      </button>
      <div className="intro__mark">
        <p className="intro__eyebrow">Tauseef Khan · Bahraich, India</p>
        <p className="intro__word">Field notes</p>
        <p className="intro__sub">Portfolio · 2026</p>
        <span className="intro__rule" aria-hidden="true" />
      </div>
    </div>
  );
}
