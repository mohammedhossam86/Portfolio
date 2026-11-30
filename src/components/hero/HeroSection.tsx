"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Download, Terminal } from "lucide-react";
import { heroData } from "@/data/hero";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { Magnetic } from "@/components/ui/Magnetic";
import { ScrollHairline } from "@/components/ui/ScrollHairline";
import { useCommandPalette } from "@/components/providers/MotionProvider";

type TerminalTab = "profile" | "stack" | "gitlog";

const TERMINAL_TABS: { id: TerminalTab; label: string }[] = [
  { id: "profile", label: "profile.json" },
  { id: "stack", label: "stack.ts" },
  { id: "gitlog", label: "git log" },
];

function KineticHeroName({ name }: { name: string }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchPlaying, setIsTouchPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const touchTimerRef = useRef<number | null>(null);
  const wordTokens = name.split(" ").map((word, wordIdx, allWords) => ({
    word,
    wordIdx,
    startOffset: allWords
      .slice(0, wordIdx)
      .reduce((acc, w) => acc + w.length + 1, 0),
  }));

  const triggerTouchRoll = useCallback(() => {
    if (shouldReduceMotion) return;
    if (touchTimerRef.current !== null) {
      window.clearTimeout(touchTimerRef.current);
    }
    setIsTouchPlaying(false);
    requestAnimationFrame(() => {
      setIsTouchPlaying(true);
      touchTimerRef.current = window.setTimeout(() => {
        setIsTouchPlaying(false);
        touchTimerRef.current = null;
      }, name.length * 15 + 320);
    });
  }, [name.length, shouldReduceMotion]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      shouldReduceMotion ||
      !window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    const startTimer = window.setTimeout(() => {
      triggerTouchRoll();
    }, 350);

    return () => {
      window.clearTimeout(startTimer);
      if (touchTimerRef.current !== null) {
        window.clearTimeout(touchTimerRef.current);
      }
    };
  }, [shouldReduceMotion, triggerTouchRoll]);

  return (
    <div
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") {
          setIsHovered(true);
        }
      }}
      onPointerLeave={() => setIsHovered(false)}
      onClick={() => {
        if (
          typeof window !== "undefined" &&
          window.matchMedia("(hover: none)").matches
        ) {
          triggerTouchRoll();
        }
      }}
      className={`slot-roll-trigger relative inline-block cursor-default ${
        isTouchPlaying ? "slot-roll-playing" : ""
      }`}
    >
      <AnimatePresence>
        {isHovered && !shouldReduceMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
             className="pointer-events-none hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] font-mono text-[11px] font-medium text-[var(--color-accent)] absolute right-0 -top-7 whitespace-nowrap"
          >
            @mohammedhossam86
          </motion.span>
        )}
      </AnimatePresence>

      <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-[var(--color-text-primary)] leading-[1.1]">
        <span className="sr-only">{name}</span>
        <span aria-hidden="true">
          {wordTokens.map(({ word, wordIdx, startOffset }) => (
            <span key={wordIdx}>
              {wordIdx > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, charIdx) => (
                  <span
                    key={charIdx}
                    style={
                      {
                        "--char-delay": `${(startOffset + charIdx) * 15}ms`,
                      } as CSSProperties
                    }
                    className="relative inline-block overflow-hidden align-top"
                  >
                    <span className="slot-roll-primary inline-block">
                      {char}
                    </span>
                    <span
                      aria-hidden="true"
                      className="slot-roll-secondary absolute left-0 top-0 inline-block text-[var(--color-accent)]"
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </span>
            </span>
          ))}
        </span>
      </h1>
    </div>
  );
}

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

function DeveloperTerminalCard() {
  const [activeTab, setActiveTab] = useState<TerminalTab>("profile");
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const { open: openCommandPalette } = useCommandPalette();
  const activeTabLabel =
    TERMINAL_TABS.find((t) => t.id === activeTab)?.label ?? "profile.json";

  return (
    <div className="surface-card overflow-hidden">
      {/* Mobile Collapsible Trigger (< lg) */}
      <button
        type="button"
        onClick={() => setIsMobileExpanded((prev) => !prev)}
        aria-expanded={isMobileExpanded}
        aria-label={
          isMobileExpanded
            ? "Collapse developer terminal"
            : "Expand developer terminal"
        }
        className="tactile-press lg:hidden w-full flex items-center justify-between gap-3 px-4 py-3 bg-[var(--color-bg-tertiary)] text-left font-mono text-xs cursor-pointer"
      >
        <span className="flex items-center gap-2 min-w-0">
          <Terminal
            size={13}
            aria-hidden="true"
            className="text-[var(--color-accent)] shrink-0"
          />
          <span className="text-[var(--color-text-primary)] font-medium truncate">
            ~/mohammed-hossam
          </span>
          <span className="text-[var(--color-text-muted)] truncate">
            · Inspect {activeTabLabel}
          </span>
        </span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`text-[var(--color-text-muted)] shrink-0 transition-transform duration-200 ${
            isMobileExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Desktop Terminal Top Bar (lg+) */}
      <div className="hidden lg:flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-text-muted)]">
          <Terminal
            size={13}
            aria-hidden="true"
            className="text-[var(--color-accent)]"
          />
          <span>~/mohammed-hossam</span>
        </div>

        <Magnetic>
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[11px] font-mono text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
          >
            <span aria-hidden="true">⌘K</span>
          </button>
        </Magnetic>
      </div>

      {/* Collapsible Content on Mobile, Always Open on Desktop */}
      <div
        className={
          isMobileExpanded
            ? "block border-t border-[var(--color-border)] lg:border-t-0"
            : "hidden lg:block"
        }
      >

      {/* File Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Developer inspector files"
        className="flex border-b border-[var(--color-border)] bg-[var(--color-bg-primary)] px-2 pt-1.5 gap-1 overflow-x-auto"
      >
        {TERMINAL_TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`hero-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`hero-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 font-mono text-xs rounded-t-md border border-b-0 transition-colors cursor-pointer shrink-0 ${
                isSelected
                  ? "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border-[var(--color-border)] font-semibold"
                  : "bg-transparent text-[var(--color-text-muted)] border-transparent hover:text-[var(--color-text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-5 min-h-[228px] font-mono text-xs sm:text-sm leading-relaxed bg-[var(--color-bg-secondary)]">
        {activeTab === "profile" && (
          <div
            id="hero-panel-profile"
            role="tabpanel"
            aria-labelledby="hero-tab-profile"
            className="space-y-1.5 text-[var(--color-text-secondary)]"
          >
            <div className="text-[var(--color-text-muted)]">{"{"}</div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">&quot;role&quot;</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">
                &quot;Backend &amp; AI Engineer&quot;
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">&quot;focus&quot;</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">
                [&quot;APIs&quot;, &quot;Distributed Systems&quot;, &quot;LLM Eval&quot;]
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">&quot;gitlab_mrs&quot;</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">&quot;37+&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">&quot;ecpc&quot;</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">&quot;4× contestant&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">&quot;education&quot;</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">&quot;CS Graduate &apos;26&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">&quot;location&quot;</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">&quot;Port Said, Egypt&quot;</span>
            </div>
            <div className="text-[var(--color-text-muted)]">{"}"}</div>
          </div>
        )}

        {activeTab === "stack" && (
          <div
            id="hero-panel-stack"
            role="tabpanel"
            aria-labelledby="hero-tab-stack"
            className="space-y-1.5 text-[var(--color-text-secondary)]"
          >
            <div>
              <span className="text-[var(--color-accent)]">export const</span>{" "}
              <span className="text-[var(--color-text-primary)]">stack</span>{" "}
              <span className="text-[var(--color-text-muted)]">= {"{"}</span>
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">languages</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">
                [&quot;TypeScript&quot;, &quot;JavaScript&quot;, &quot;Python&quot;, &quot;C++&quot;]
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">backend</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">
                [&quot;Node.js&quot;, &quot;Express&quot;, &quot;FastAPI&quot;, &quot;MongoDB&quot;, &quot;SQL&quot;, &quot;Socket.IO&quot;, &quot;Docker&quot;]
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">frontend</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">
                [&quot;Next.js&quot;, &quot;React&quot;, &quot;Tailwind&quot;]
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-[var(--color-accent)]">infra</span>
              <span className="text-[var(--color-text-muted)]">: </span>
              <span className="text-[var(--color-text-primary)]">
                [&quot;Docker&quot;, &quot;Linux&quot;, &quot;GitLab CI&quot;]
              </span>
            </div>
            <div className="text-[var(--color-text-muted)]">{"} as const;"}</div>
          </div>
        )}

        {activeTab === "gitlog" && (
          <ul
            id="hero-panel-gitlog"
            role="tabpanel"
            aria-labelledby="hero-tab-gitlog"
            className="space-y-2.5 text-[var(--color-text-secondary)]"
          >
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="text-[var(--color-accent)] font-bold">
                *
              </span>
              <div>
                <div className="text-[var(--color-text-primary)] font-semibold">
                  gitlab-org/gitlab — 37+ core MRs
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)]">
                  Vue UI standards, ESLint rules, CI configuration &amp; docs
                </div>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="text-[var(--color-accent)] font-bold">
                *
              </span>
              <div>
                <div className="text-[var(--color-text-primary)] font-semibold">
                  mindmate — Graduation flagship
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)]">
                  Multimodal Alzheimer&apos;s assistant · RAG &amp; telemetry
                </div>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="text-[var(--color-accent)] font-bold">
                *
              </span>
              <div>
                <div className="text-[var(--color-text-primary)] font-semibold">
                  ecpc-finals — 4× Regional Finalist
                </div>
                <div className="text-[11px] text-[var(--color-text-muted)]">
                  2,500+ algorithmic problems solved · 200+ mentored
                </div>
              </div>
            </li>
          </ul>
        )}
      </div>

      {/* Terminal Footer Bar */}
      <div className="px-4 py-2 border-t border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-between text-[11px] font-mono text-[var(--color-text-muted)]">
        <span>branch: main</span>
        <button
          type="button"
          onClick={openCommandPalette}
          className="hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
        >
          Quick jump (Ctrl+K)
        </button>
      </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { name, tagline, roles, stats, resumeUrl } = heroData;

  return (
    <section
      id="hero"
      className="hero-dot-grid relative pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp Typography & CTAs (Immediate opacity: 1 for LCP) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5 sm:gap-6">
            <p className="font-mono text-xs sm:text-sm tracking-wide text-[var(--color-text-muted)]">
               Software Engineer · Port Said, Egypt
            </p>

            <KineticHeroName name={name} />

            <RoleRotator roles={roles} />

            <p className="max-w-xl text-[var(--color-text-secondary)] text-base sm:text-lg leading-relaxed">
              {tagline}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1 w-full sm:w-auto">
              <Magnetic className="block w-full sm:inline-block sm:w-auto">
                <a
                  href="#projects"
                  className="tactile-press group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs sm:text-sm font-semibold bg-[var(--color-accent-solid)] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors"
                >
                  <span>View Projects</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </a>
              </Magnetic>

              <Magnetic className="block w-full sm:inline-block sm:w-auto">
                <a
                  href={resumeUrl}
                  download="Mohammed_Hossam_CV.pdf"
                  aria-label="Download CV"
                  className="tactile-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs sm:text-sm font-semibold border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] transition-colors"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right Column: Interactive Developer Status Terminal */}
          <div className="lg:col-span-5 w-full">
            <DeveloperTerminalCard />
          </div>
        </div>

        {/* Full-Width Metrics Row with SSR Value + NumberTicker */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full pt-8 mt-10 sm:mt-12 border-t border-[var(--color-border)]">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="text-xs font-mono text-[var(--color-text-muted)]">
                {stat.label}
              </dt>
              <dd className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-[var(--color-text-primary)]">
                <NumberTicker value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ScrollHairline position="bottom" />
    </section>
  );
}
