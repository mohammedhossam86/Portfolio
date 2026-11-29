"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

const EET_TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function LiveClock() {
  const [timeText, setTimeText] = useState("--:--:-- Port Said (EET)");

  useEffect(() => {
    const updateClock = () => {
      setTimeText(`${EET_TIME_FORMATTER.format(new Date())} Port Said (EET)`);
    };

    const rafId = requestAnimationFrame(updateClock);
    const interval = window.setInterval(updateClock, 1000);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="pt-4 border-t border-[var(--color-border)] flex items-center gap-2 font-mono text-xs text-[var(--color-text-muted)] tabular-nums">
      <Clock size={12} aria-hidden="true" className="text-[var(--color-accent)] shrink-0" />
      <span>{timeText}</span>
    </div>
  );
}
