import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "Asia/Kolkata",
});

/** Live Indian Standard Time, hydrated after mount so SSR stays deterministic. */
export function LocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="hero__clock" title="Local time in Bahraich (IST)">
      <span className="dot" aria-hidden="true" />
      <span className="hero__clock-time">{time ?? "--:--:--"}</span> IST
    </span>
  );
}
