"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import { motion } from "framer-motion";
import { navItems, socialLinks } from "@/data/site";
import { SocialLink } from "@/types";
import { FaGithub, FaGitlab, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Mail, FileDown, ArrowUp, Clock } from "lucide-react";
import { type IconType } from "react-icons";
import { type LucideIcon } from "lucide-react";
import { useCommandPalette } from "@/components/providers/MotionProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { BrandSocialLink, type BrandPlatform } from "@/components/ui/BrandSocialLink";
import { ArrowSwapIcon, HairlineText } from "@/components/ui/MotionLinkParts";
import { scrollToSection } from "@/lib/theme";

const platformIconMap: Record<BrandPlatform, IconType | LucideIcon> = {
  github: FaGithub,
  gitlab: FaGitlab,
  linkedin: FaLinkedinIn,
  leetcode: SiLeetcode,
  email: Mail,
  cv: FileDown,
};

const emptySubscribe = () => () => {};
const getYearSnapshot = () => new Date().getFullYear();
const getYearServerSnapshot = () => 2026;

const CAIRO_TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getYearSnapshot,
    getYearServerSnapshot
  );
  const [cairoTime, setCairoTime] = useState("--:--:-- EET");
  const { open: openCommandPalette } = useCommandPalette();

  useEffect(() => {
    const updateClock = () => {
      setCairoTime(`${CAIRO_TIME_FORMATTER.format(new Date())} Cairo (EET)`);
    };

    const rafId = requestAnimationFrame(updateClock);
    const interval = window.setInterval(updateClock, 1000);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(interval);
    };
  }, []);

  const handleWordmarkPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") return;
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--wx", `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty("--wy", `${e.clientY - rect.top}px`);
    },
    []
  );

  const handleWordmarkPointerLeave = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      e.currentTarget.style.setProperty("--wx", "-999px");
      e.currentTarget.style.setProperty("--wy", "-999px");
    },
    []
  );

  return (
    <footer className="footer-curtain border-t border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-14 pb-4">
        {/* Architectural 3-Column Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 border border-[var(--color-border)] rounded-xl overflow-hidden bg-[var(--color-bg-secondary)] divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)]">
          {/* Column 1: Brand, Bio, Availability & Command Palette */}
          <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-sm font-bold tracking-tight text-[var(--color-text-primary)]">
                Mohammed Hossam
              </p>
              <p className="mt-2.5 text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-sm">
                Backend &amp; AI Engineer focused on scalable APIs, distributed systems,
                and deterministic LLM code evaluations.
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs text-[var(--color-text-muted)]">
                Open to backend &amp; software engineering roles
              </p>
              <Magnetic>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  aria-label="Open command palette"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-primary)] hover:border-[var(--color-border-hover)] font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
                >
                  <span aria-hidden="true">Command palette</span>
                  <kbd
                    aria-hidden="true"
                    className="px-1.5 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] text-[11px] text-[var(--color-text-primary)]"
                  >
                    ⌘K
                  </kbd>
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Column 2: 2-Column Index Navigation */}
          <div className="md:col-span-4 p-6 sm:p-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
              Index
            </h2>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {navItems.map((item, idx) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                    >
                      <span aria-hidden="true" className="text-[var(--color-text-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <HairlineText>{item.label}</HairlineText>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Profiles & Live Cairo Local Time */}
          <div className="md:col-span-3 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
                Connect
              </h2>
              <ul className="space-y-3">
                {socialLinks.map((link: SocialLink) => {
                  if (link.platform === "cv") {
                    const Icon = platformIconMap["cv"];
                    return (
                      <li key="cv">
                        <a
                          href="/cv.pdf"
                          download="Mohammed_Hossam_CV.pdf"
                          aria-label={link.label}
                          className="group inline-flex items-center gap-2 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                        >
                          <Icon size={13} role={undefined} aria-hidden="true" />
                          <HairlineText>Download CV</HairlineText>
                          <ArrowSwapIcon
                            size={11}
                            className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text-primary)]"
                          />
                        </a>
                      </li>
                    );
                  }

                  const Icon = platformIconMap[link.platform as BrandPlatform];
                  const isExternal = link.platform !== "email";

                  return (
                    <li key={link.platform}>
                      <BrandSocialLink
                        platform={link.platform as BrandPlatform}
                        href={link.url}
                        label={link.label}
                        icon={Icon}
                        iconSize={13}
                        isExternal={isExternal}
                      />
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-4 border-t border-[var(--color-border)] flex items-center gap-2 font-mono text-xs text-[var(--color-text-muted)] tabular-nums">
              <Clock size={12} aria-hidden="true" className="text-[var(--color-accent)] shrink-0" />
              <span>{cairoTime}</span>
            </div>
          </div>
        </div>

        {/* Utility Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs font-mono text-[var(--color-text-muted)]">
          <span>© {currentYear} Mohammed Hossam</span>
          <span>Next.js · TypeScript · Tailwind CSS</span>
          <button
            type="button"
            onClick={() => scrollToSection("#hero")}
            className="group inline-flex items-center gap-1.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
          >
            <HairlineText>Back to top</HairlineText>
            <ArrowUp
              size={13}
              aria-hidden="true"
              className="group-hover:-translate-y-0.5 transition-transform"
            />
          </button>
        </div>

        {/* Oversized Editorial Bottom Wordmark with Subtle Cursor Spotlight */}
        <div
          aria-hidden="true"
          onPointerMove={handleWordmarkPointerMove}
          onPointerLeave={handleWordmarkPointerLeave}
          className="relative select-none pt-1 pb-2 overflow-hidden"
        >
          {/* Scroll-driven reveal on touch/mobile (non-hover devices) */}
          <motion.div
            initial={{ opacity: 0.3, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pointer-events-none font-sans font-black uppercase tracking-[-0.04em] leading-[0.86] whitespace-nowrap text-center text-[clamp(1.8rem,7.2vw,6.2rem)] text-[var(--color-wordmark-base)]"
          >
            MOHAMMED HOSSAM
          </motion.div>
          <div className="wordmark-spotlight-lit pointer-events-none absolute inset-x-0 top-1 pb-2 font-sans font-black uppercase tracking-[-0.04em] leading-[0.86] whitespace-nowrap text-center text-[clamp(1.8rem,7.2vw,6.2rem)] text-[var(--color-wordmark-lit)]">
            MOHAMMED HOSSAM
          </div>
        </div>
      </div>
    </footer>
  );
}
