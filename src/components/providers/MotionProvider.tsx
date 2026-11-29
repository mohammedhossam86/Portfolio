"use client";

import { MotionConfig } from "framer-motion";

export const REVEAL_VIEWPORT = { once: true, amount: "some" as const };
export const REVEAL_TRANSITION = { duration: 0.3, ease: "easeOut" as const };

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

