"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/data/site";
import { NavItem } from "@/types";
import { useCurrentTheme } from "@/hooks/useCurrentTheme";
import { Menu, X, Sun, Moon, Download, Mail } from "lucide-react";
import { FaGithub, FaGitlab, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("#hero");
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const theme = useCurrentTheme();
  const lastScrollY = useRef(0);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    const applyTheme = () => {
      if (newTheme === "light") {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.add("dark");
      }
      localStorage.setItem("theme", newTheme);
    };

    if (typeof document !== "undefined" && "startViewTransition" in document) {
      (document as unknown as { startViewTransition: (cb: () => void) => void }).startViewTransition(
        applyTheme
      );
    } else {
      applyTheme();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 40) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 5) {
        setIsVisible(false);
        setIsMobileMenuOpen(false);
      } else if (currentScrollY < lastScrollY.current - 6) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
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
      const targetId = href.replace("#", "");
      const el = document.getElementById(targetId);

      if (el) {
        const navHeight = 70;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }

      setActiveSection(href);
      setIsMobileMenuOpen(false);
    },
    []
  );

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
            onClick={(e) => handleNavClick(e, "#hero")}
            className="font-mono text-xs sm:text-sm font-bold tracking-tight text-stone-900 dark:text-zinc-100 hover:text-[#c2410c] dark:hover:text-orange-400 transition-colors shrink-0"
          >
            <span className="inline lg:hidden">M. Hossam</span>
            <span className="hidden lg:inline">Mohammed Hossam</span>
          </a>

          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item: NavItem) => {
              const isActive = activeSection === item.href;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block px-2.5 lg:px-3 py-1.5 rounded-lg text-xs font-mono transition-colors duration-150 ${
                      isActive
                        ? "text-stone-900 dark:text-white font-semibold bg-stone-100 dark:bg-zinc-800"
                        : "text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/cv.pdf"
              download="Mohammed_Hossam_CV.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-mono text-xs font-semibold transition-colors"
            >
              <Download size={12} aria-hidden="true" />
              <span>CV</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:border-stone-300 dark:hover:border-zinc-600 transition-colors"
            >
              {theme === "dark" ? (
                <Sun size={14} aria-hidden="true" className="text-amber-400" />
              ) : (
                <Moon size={14} aria-hidden="true" className="text-[#c2410c]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="md:hidden flex items-center justify-center w-8 h-8 rounded-lg border border-stone-200 dark:border-zinc-800 bg-stone-50 dark:bg-zinc-900 text-stone-700 dark:text-zinc-300 hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? (
                <X size={15} aria-hidden="true" />
              ) : (
                <Menu size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed top-16 left-3 right-3 z-50 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#121215] shadow-xl p-4 md:hidden max-h-[82vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200 dark:border-zinc-800">
                <span className="font-mono text-xs uppercase tracking-wider text-stone-600 dark:text-zinc-400 font-semibold">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 rounded-lg text-stone-500 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-white"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {navItems.map((item: NavItem) => {
                  const isActive = activeSection === item.href;

                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`p-2.5 rounded-lg border text-xs font-mono transition-colors truncate ${
                        isActive
                          ? "border-stone-300 dark:border-zinc-700 bg-stone-100 dark:bg-zinc-800 text-stone-900 dark:text-white font-semibold"
                          : "border-stone-200 dark:border-zinc-800 bg-stone-50/70 dark:bg-zinc-900/50 text-stone-700 dark:text-zinc-300 hover:border-stone-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-stone-200 dark:border-zinc-800">
                <a
                  href="/cv.pdf"
                  download="Mohammed_Hossam_CV.pdf"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 font-mono text-xs font-semibold transition-colors"
                >
                  <Download size={13} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-stone-900 dark:text-zinc-100 font-mono text-xs font-semibold transition-colors"
                >
                  <Mail size={13} aria-hidden="true" />
                  <span>Contact</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-stone-200 dark:border-zinc-800 text-stone-600 dark:text-zinc-400">
                <a
                  href="https://github.com/mohammedhossam86"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:text-stone-900 dark:hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <FaGithub size={16} role={undefined} aria-hidden="true" />
                </a>
                <a
                  href="https://gitlab.com/mohammedhossam86"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:text-[#c2410c] dark:hover:text-orange-400 transition-colors"
                  aria-label="GitLab"
                >
                  <FaGitlab size={16} role={undefined} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammed-hossam-6705a1302/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:text-[#0A66C2] transition-colors"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={16} role={undefined} aria-hidden="true" />
                </a>
                <a
                  href="https://leetcode.com/u/mohammedhossam86/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:text-[#FFA116] transition-colors"
                  aria-label="LeetCode"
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
