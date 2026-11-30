"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { navItems } from "@/data/site";
import { NavItem } from "@/types";
import { useCurrentTheme } from "@/hooks/useCurrentTheme";
import { useCommandPalette, useToast } from "@/components/providers/MotionProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { scrollToSection, toggleDocumentTheme } from "@/lib/theme";
import { Menu, X, Sun, Moon, Download, Search, Copy, Gamepad2 } from "lucide-react";
import { FaGithub, FaGitlab, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const FULL_BRAND = "Mohammed Hossam";
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("#hero");
  const [isVisible, setIsVisible] = useState(true);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [showFloatingPill, setShowFloatingPill] = useState(false);
  const [brandLabel, setBrandLabel] = useState(FULL_BRAND);
  const theme = useCurrentTheme();
  const { open: openCommandPalette } = useCommandPalette();
  const { showToast } = useToast();
  const lastScrollY = useRef(0);
  const scrambleTimerRef = useRef<number | null>(null);

  const stopScramble = useCallback(() => {
    if (scrambleTimerRef.current !== null) {
      window.clearInterval(scrambleTimerRef.current);
      scrambleTimerRef.current = null;
    }
    setBrandLabel(FULL_BRAND);
  }, []);

  const startScramble = useCallback(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none), (pointer: coarse)").matches
    ) {
      return;
    }

    if (scrambleTimerRef.current !== null) {
      window.clearInterval(scrambleTimerRef.current);
    }

    let iteration = 0;
    scrambleTimerRef.current = window.setInterval(() => {
      const next = FULL_BRAND.split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < iteration) return FULL_BRAND[idx];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      setBrandLabel(next);
      iteration += 1;

      if (iteration > FULL_BRAND.length) {
        if (scrambleTimerRef.current !== null) {
          window.clearInterval(scrambleTimerRef.current);
          scrambleTimerRef.current = null;
        }
        setBrandLabel(FULL_BRAND);
      }
    }, 24);
  }, []);

  useEffect(() => {
    return () => {
      if (scrambleTimerRef.current !== null) {
        window.clearInterval(scrambleTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isKeyboard = e.clientX === 0 && e.clientY === 0;
    const x = isKeyboard ? rect.left + rect.width / 2 : e.clientX;
    const y = isKeyboard ? rect.top + rect.height / 2 : e.clientY;
    toggleDocumentTheme(theme, { x, y });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroEl = document.getElementById("hero");
      const heroThreshold = heroEl ? Math.max(320, heroEl.offsetHeight - 120) : 420;
      setShowFloatingPill(currentScrollY > heroThreshold);

      if (currentScrollY < 40) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 5) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current - 6) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isBottomSheetOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsBottomSheetOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isBottomSheetOpen]);

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((item) => item.href.replace("#", ""))];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${id}`);
          }
        },
        {
          threshold: 0.25,
          rootMargin: "-70px 0px -40% 0px",
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      scrollToSection(href);
      setActiveSection(href);
      setIsBottomSheetOpen(false);
    },
    []
  );

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText("mohammedhossam343@gmail.com").catch(() => {});
    showToast("Copied to clipboard");
    setIsBottomSheetOpen(false);
  }, [showToast]);

  const activeNavLabel =
    navItems.find((item) => item.href === activeSection)?.label ?? "Top";

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: isVisible ? 0 : -90 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-3 pt-3"
      >
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-4 px-4 h-12 rounded-xl border border-stone-200 dark:border-zinc-800/80 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md shadow-sm w-full max-w-6xl"
        >
          <a
            href="#hero"
            aria-label="Mohammed Hossam — Back to top"
            onClick={(e) => handleNavClick(e, "#hero")}
            onMouseEnter={startScramble}
            onMouseLeave={stopScramble}
            className="font-mono text-xs sm:text-sm font-bold tracking-tight text-stone-900 dark:text-zinc-100 hover:text-[var(--color-accent-solid)] dark:hover:text-orange-400 transition-colors shrink-0"
          >
            <span aria-hidden="true" className="inline lg:hidden">
              M. Hossam
            </span>
            <span aria-hidden="true" className="hidden lg:inline">
              {brandLabel}
            </span>
          </a>

          <LayoutGroup id="navbar-nav">
            <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
              {navItems.map((item: NavItem) => {
                const isActive = activeSection === item.href;

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`relative block px-2.5 lg:px-3 py-1.5 rounded-lg text-xs font-mono transition-colors duration-150 ${
                        isActive
                          ? "text-stone-900 dark:text-white font-semibold"
                          : "text-stone-700 dark:text-zinc-300 hover:text-stone-900 dark:hover:text-zinc-100"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-lg bg-stone-100 dark:bg-zinc-800 -z-10"
                        />
                      )}
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>

          <div className="flex items-center gap-2 shrink-0">
            <Magnetic className="hidden sm:inline-block">
              <button
                type="button"
                onClick={openCommandPalette}
                aria-label="Open command palette"
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:border-stone-300 dark:hover:border-zinc-600 hover:text-stone-900 dark:hover:text-white font-mono text-[11px] font-medium transition-colors cursor-pointer"
              >
                <Search size={11} aria-hidden="true" />
                <span aria-hidden="true">⌘K</span>
              </button>
            </Magnetic>

            <Magnetic className="hidden sm:inline-block">
              <a
                href="/cv.pdf"
                download="Mohammed_Hossam_CV.pdf"
                aria-label="Download CV"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-accent-solid)] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-mono text-xs font-semibold transition-colors"
              >
                <Download size={12} aria-hidden="true" />
                <span>CV</span>
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:border-stone-300 dark:hover:border-zinc-600 transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun size={14} aria-hidden="true" className="text-amber-400" />
              ) : (
                <Moon size={14} aria-hidden="true" className="text-[var(--color-accent-solid)]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsBottomSheetOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isBottomSheetOpen}
              className="tactile-press md:hidden flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:text-stone-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              {isBottomSheetOpen ? (
                <X size={15} aria-hidden="true" />
              ) : (
                <Menu size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Floating Bottom Pill Trigger (mobile only, after scrolling past Hero) */}
      <AnimatePresence>
        {showFloatingPill && !isBottomSheetOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden pb-[env(safe-area-inset-bottom)]"
          >
            <button
              type="button"
              onClick={() => setIsBottomSheetOpen(true)}
              aria-label={`Open navigation menu (current section: ${activeNavLabel})`}
              className="tactile-press inline-flex items-center gap-2.5 pl-3.5 pr-3 py-2 rounded-full border border-stone-200 dark:border-zinc-700/80 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-md shadow-lg text-xs font-mono text-stone-900 dark:text-zinc-100 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0"
              />
              <span className="font-semibold max-w-[140px] truncate">
                {activeNavLabel}
              </span>
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-stone-200 dark:bg-zinc-700"
              />
              <span className="inline-flex items-center gap-1 text-[var(--color-accent)] font-medium">
                <Menu size={13} aria-hidden="true" />
                <span>Menu</span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Sheet Navigation */}
      <AnimatePresence>
        {isBottomSheetOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsBottomSheetOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0, bottom: 0.35 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 70 || info.velocity.y > 400) {
                  setIsBottomSheetOpen(false);
                }
              }}
              className="fixed bottom-0 inset-x-0 z-50 rounded-t-2xl border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-2xl px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] md:hidden max-h-[85vh] overflow-y-auto"
            >
              {/* Drag Handle */}
              <div className="flex justify-center pb-3">
                <span
                  aria-hidden="true"
                  className="w-10 h-1 rounded-full bg-stone-300 dark:bg-zinc-700"
                />
              </div>

              <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200 dark:border-zinc-800">
                <span className="font-mono text-xs uppercase tracking-wider text-stone-700 dark:text-zinc-300 font-semibold">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setIsBottomSheetOpen(false)}
                  aria-label="Close navigation menu"
                  className="tactile-press p-1.5 rounded-lg text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsBottomSheetOpen(false);
                  openCommandPalette();
                }}
                className="tactile-press w-full flex items-center justify-between px-3 py-2.5 mb-3 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 font-mono text-xs cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Search size={13} aria-hidden="true" />
                  <span>Quick Jump &amp; Actions</span>
                </span>
                <span className="text-[11px] text-stone-600 dark:text-zinc-400">⌘K</span>
              </button>

              {/* 8 Numbered Section Links */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {navItems.map((item: NavItem, idx: number) => {
                  const isActive = activeSection === item.href;

                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`tactile-press flex items-center gap-2 p-2.5 rounded-xl border text-xs font-mono transition-colors truncate ${
                        isActive
                          ? "border-stone-300 dark:border-zinc-700 bg-stone-100 dark:bg-zinc-800 text-stone-900 dark:text-white font-semibold"
                          : "border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900/50 text-stone-700 dark:text-zinc-300 hover:border-stone-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={
                          isActive
                            ? "text-[var(--color-accent)]"
                            : "text-stone-600 dark:text-zinc-400"
                        }
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </a>
                  );
                })}
              </div>

              {/* Quick Actions Row */}
              <div className="pt-3 border-t border-stone-200 dark:border-zinc-800">
                <p className="font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-zinc-400 mb-2">
                  Quick Actions
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="tactile-press flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-900 dark:text-zinc-100 font-mono text-xs font-medium cursor-pointer"
                  >
                    <Copy size={13} aria-hidden="true" className="text-[var(--color-accent)]" />
                    <span>Copy Email</span>
                  </button>
                  <a
                    href="/cv.pdf"
                    download="Mohammed_Hossam_CV.pdf"
                    aria-label="Download CV"
                    onClick={() => setIsBottomSheetOpen(false)}
                    className="tactile-press flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[var(--color-accent-solid)] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs font-semibold transition-colors"
                  >
                    <Download size={13} aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleToggleTheme}
                    className="tactile-press flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-900 dark:text-zinc-100 font-mono text-xs font-medium cursor-pointer"
                  >
                    {theme === "dark" ? (
                      <>
                        <Sun size={13} aria-hidden="true" className="text-amber-400" />
                        <span>Light Mode</span>
                      </>
                    ) : (
                      <>
                        <Moon size={13} aria-hidden="true" className="text-[var(--color-accent-solid)]" />
                        <span>Dark Mode</span>
                      </>
                    )}
                  </button>
                  <a
                    href="#arcade"
                    onClick={(e) => handleNavClick(e, "#arcade")}
                    className="tactile-press flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-900 dark:text-zinc-100 font-mono text-xs font-medium"
                  >
                    <Gamepad2 size={13} aria-hidden="true" className="text-[var(--color-accent)]" />
                    <span>Jump to Arcade</span>
                  </a>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-stone-200 dark:border-zinc-800 text-stone-700 dark:text-zinc-300">
                <a
                  href="https://github.com/mohammedhossam86"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press p-2 rounded-lg hover:text-stone-900 dark:hover:text-white transition-colors"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={16} role={undefined} aria-hidden="true" />
                </a>
                <a
                  href="https://gitlab.com/mohammedhossam86"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press p-2 rounded-lg hover:text-[var(--color-accent-solid)] dark:hover:text-orange-400 transition-colors"
                  aria-label="GitLab Profile"
                >
                  <FaGitlab size={16} role={undefined} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammed-hossam-6705a1302/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press p-2 rounded-lg hover:text-[#0A66C2] transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedinIn size={16} role={undefined} aria-hidden="true" />
                </a>
                <a
                  href="https://leetcode.com/u/mohammedhossam86/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press p-2 rounded-lg hover:text-[#FFA116] transition-colors"
                  aria-label="LeetCode Profile"
                >
                  <SiLeetcode size={16} role={undefined} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
