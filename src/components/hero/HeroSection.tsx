"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { heroData } from "@/data/hero";

function RoleRotator({ roles }: { roles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] max-w-full">
      <span
        aria-hidden="true"
        className="text-[var(--color-accent)] font-mono font-bold text-xs select-none shrink-0"
      >
        &gt;
      </span>
      <div className="relative overflow-hidden min-h-[20px] flex items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={roles[currentIndex]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="text-xs sm:text-sm font-mono font-medium text-[var(--color-text-primary)] whitespace-nowrap"
          >
            {roles[currentIndex]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { name, tagline, roles, stats, resumeUrl } = heroData;

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-[var(--color-border)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-start gap-5 sm:gap-6">
        <p className="font-mono text-xs sm:text-sm tracking-wide text-[var(--color-text-muted)]">
          Software Engineer · Cairo, Egypt
        </p>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[var(--color-text-primary)] leading-[1.08]">
          {name}
        </h1>

        <RoleRotator roles={roles} />

        <p className="max-w-2xl text-[var(--color-text-secondary)] text-base sm:text-lg leading-relaxed">
          {tagline}
        </p>

        {/* CTA Row */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1 w-full sm:w-auto">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs sm:text-sm font-semibold bg-[#c2410c] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors"
          >
            View Projects
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </a>

          <a
            href={resumeUrl}
            download="Mohammed_Hossam_CV.pdf"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs sm:text-sm font-semibold border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] transition-colors"
          >
            <Download size={15} aria-hidden="true" />
            Download CV
          </a>
        </div>

        {/* Single Concise Metrics Row */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full pt-8 mt-4 border-t border-[var(--color-border)]">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="text-xs font-mono text-[var(--color-text-muted)]">
                {stat.label}
              </dt>
              <dd className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-[var(--color-text-primary)]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
