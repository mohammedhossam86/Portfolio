"use client";

import { motion } from "framer-motion";
import { REVEAL_VIEWPORT } from "@/components/providers/MotionProvider";
import { cn } from "@/lib/utils";

interface ScrollHairlineProps {
  position?: "top" | "bottom" | "inline";
  className?: string;
}

export function ScrollHairline({
  position = "top",
  className,
}: ScrollHairlineProps) {
  const posClass =
    position === "top"
      ? "absolute top-0 left-0 right-0"
      : position === "bottom"
      ? "absolute bottom-0 left-0 right-0"
      : "w-full";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "left" }}
      className={cn(
        "h-px bg-[var(--color-border)] pointer-events-none",
        posClass,
        className
      )}
    />
  );
}
