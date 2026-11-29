"use client";

import type { PointerEvent, ReactNode } from "react";
import { useCallback } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  maxPull?: number;
}

export function Magnetic({
  children,
  className,
  maxPull = 4,
}: MagneticProps) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.25 });

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (
        e.pointerType === "touch" ||
        shouldReduceMotion ||
        (typeof window !== "undefined" &&
          window.matchMedia("(hover: none), (pointer: coarse)").matches)
      ) {
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      x.set(Math.max(-maxPull, Math.min(maxPull, relX * maxPull)));
      y.set(Math.max(-maxPull, Math.min(maxPull, relY * maxPull)));
    },
    [maxPull, shouldReduceMotion, x, y]
  );

  const handlePointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}
