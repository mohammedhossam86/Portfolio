"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from "react";
import { navItems, socialLinks } from "@/data/site";
import { SocialLink, SocialPlatform } from "@/types";
import { FaGithub, FaGitlab, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Mail, FileDown, ArrowUp, Clock } from "lucide-react";
import { type IconType } from "react-icons";
import { type LucideIcon } from "lucide-react";
import { useCommandPalette } from "@/components/providers/MotionProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { ArrowSwapIcon, HairlineText } from "@/components/ui/MotionLinkParts";
import { scrollToSection } from "@/lib/theme";

const platformIconMap: Record<SocialPlatform, IconType | LucideIcon> = {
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
  const wordmarkRef = useRef<HTMLDivElement>(null);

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
    (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      const el = wordmarkRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--wx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--wy", `${e.clientY - rect.top}px`);
    },
    []
  );

  const handleWordmarkPointerLeave = useCallback(() => {
    const el = wordmarkRef.current;
    if (!el) return;
    el.style.setProperty("--wx", "-999px");
    el.style.setProperty("--wy", "-999px");
  }, []);

  return (
    <footer
      onPointerMove={handleWordmarkPointerMove}
      onPointerLeave={handleWordmarkPointerLeave}
      className="footer-curtain border-t border-[var(--color-border)] bg-[var(--color-bg-primary)] overflow-hidden"
    >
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
              <ul className="space-y-2.5">
                {socialLinks.map((link: SocialLink) => {
                  const Icon = platformIconMap[link.platform];
                  const isExternal = link.platform !== "cv";
                  const linkProps = isExternal
                    ? { target: "_blank" as const, rel: "noopener noreferrer" }
                    : { download: true as const };

                  return (
                    <li key={link.platform}>
                      <a
                        href={link.url}
                        {...linkProps}
                        aria-label={link.label}
                        className="group inline-flex items-center gap-2 font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                      >
                        <Icon size={13} role={undefined} aria-hidden="true" />
                        <HairlineText>
                          {link.label.replace(" Profile", "").replace("Send Email", "Email")}
                        </HairlineText>
                        <ArrowSwapIcon
                          size={11}
                          className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text-primary)]"
                        />
                      </a>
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
          ref={wordmarkRef}
          aria-hidden="true"
          className="relative select-none pointer-events-none pt-1 pb-2 overflow-hidden"
        >
          <div className="font-sans font-black uppercase tracking-[-0.04em] leading-[0.86] whitespace-nowrap text-center text-[clamp(1.8rem,7.2vw,6.2rem)] text-[var(--color-wordmark-base)]">
            MOHAMMED HOSSAM
          </div>
          <div className="wordmark-spotlight-lit absolute inset-x-0 top-1 pb-2 font-sans font-black uppercase tracking-[-0.04em] leading-[0.86] whitespace-nowrap text-center text-[clamp(1.8rem,7.2vw,6.2rem)] text-[var(--color-wordmark-lit)]">
            MOHAMMED HOSSAM
          </div>
        </div>
      </div>
    </footer>
  );
}
