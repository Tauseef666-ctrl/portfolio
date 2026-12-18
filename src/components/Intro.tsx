import { useCallback, useEffect, useState } from "react";

const KEY = "tk-intro-seen";

type Phase = "hidden" | "shown" | "leaving";

export function Intro() {
  const [phase, setPhase] = useState<Phase>("hidden");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      // Storage blocked: still show the one-time intro after hydration.
    }
    setPhase("shown");
  }, []);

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
      onClick={finish}
    >
      <button className="intro__skip" type="button" onClick={finish}>
        Skip intro
      </button>
      <div className="intro__mark">
        <p className="intro__eyebrow">Portfolio — 2026</p>
        <p className="intro__word">
          Tauseef
          <em>Khan</em>
        </p>
        <p className="intro__sub">Web · Android · Desktop · Bahraich, India</p>
        <span className="intro__rule" aria-hidden="true" />
      </div>
    </div>
  );
}
