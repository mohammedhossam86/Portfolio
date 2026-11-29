"use client";

import type { PointerEvent, ReactNode } from "react";
import { useCallback } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  featuredBeam?: boolean;
}

export function SpotlightCard({
  children,
  className,
  innerClassName,
  featuredBeam = false,
}: SpotlightCardProps) {
  const handlePointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  if (featuredBeam) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl p-px bg-[var(--color-border)]",
          className
        )}
      >
        <div aria-hidden="true" className="featured-beam-rotor" />
        <div
          onPointerMove={handlePointerMove}
          className="spotlight-card relative z-10 h-full rounded-[11px] border-0"
        >
          <div className={cn("relative z-10 h-full", innerClassName)}>{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div onPointerMove={handlePointerMove} className={cn("spotlight-card", className)}>
      <div className={cn("relative z-10 h-full", innerClassName)}>{children}</div>
    </div>
  );
}
