"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Gamepad2, Bot } from "lucide-react";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";

const VisualGameCanvas = dynamic(() => import("./VisualGameCanvas"), {
  ssr: false,
  loading: () => (
    <div className="surface-card h-[460px] flex items-center justify-center font-mono text-xs text-[var(--color-text-muted)]">
      Loading interactive pathfinding board...
    </div>
  ),
});

export default function ArcadeHub() {
  return (
    <section
      id="arcade"
      className="relative py-16 sm:py-24 border-b border-[var(--color-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div className="max-w-2xl">
            <div className="section-label">
              <Gamepad2 size={13} aria-hidden="true" />
              <span>Interactive Simulation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)]">
              Tom &amp; Jerry Pathfinding Arena
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-2">
              Compare <strong className="text-[var(--color-text-primary)] font-semibold">A* Search</strong>,{" "}
              <strong className="text-[var(--color-text-primary)] font-semibold">Dijkstra</strong>, and{" "}
              <strong className="text-[var(--color-text-primary)] font-semibold">BFS</strong> in real time while escaping obstacles on a 2D grid.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-text-secondary)] self-start md:self-auto">
            <Bot size={14} aria-hidden="true" className="text-emerald-600 dark:text-emerald-400" />
            <span>WASD / Arrow Keys</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="w-full"
        >
          <VisualGameCanvas />
        </motion.div>
      </div>
    </section>
  );
}
