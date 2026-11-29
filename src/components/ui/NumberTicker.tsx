"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  value: string;
  durationMs?: number;
  className?: string;
}

function parseMetric(raw: string) {
  const match = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
  if (!match) {
    return null;
  }
  const [, prefix, digits, suffix] = match;
  const target = Number.parseInt(digits.replace(/,/g, ""), 10);
  if (Number.isNaN(target)) {
    return null;
  }
  return {
    prefix,
    target,
    suffix,
    useComma: digits.includes(","),
  };
}

const NUMBER_FORMATTER = new Intl.NumberFormat("en-US");

export function NumberTicker({
  value,
  durationMs = 800,
  className,
}: NumberTickerProps) {
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = displayRef.current;
    if (!el) return;

    const parsed = parseMetric(value);
    if (!parsed) {
      el.textContent = value;
      return;
    }

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.textContent = value;
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * parsed.target);
      const formatted = parsed.useComma
        ? NUMBER_FORMATTER.format(current)
        : String(current);

      el.textContent = `${parsed.prefix}${formatted}${parsed.suffix}`;

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        el.textContent = value;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      el.textContent = value;
    };
  }, [value, durationMs]);

  return (
    <span className={cn("relative inline-grid tabular-nums", className)}>
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 select-none"
      >
        {value}
      </span>
      <span ref={displayRef} className="col-start-1 row-start-1">
        {value}
      </span>
    </span>
  );
}
