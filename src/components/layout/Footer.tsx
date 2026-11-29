"use client";

import { useSyncExternalStore } from "react";
import { socialLinks } from "@/data/site";
import { SocialLink, SocialPlatform } from "@/types";
import { FaGithub, FaGitlab, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Mail, FileDown } from "lucide-react";
import { type IconType } from "react-icons";
import { type LucideIcon } from "lucide-react";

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

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getYearSnapshot,
    getYearServerSnapshot
  );

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-[var(--color-text-muted)]">
          © {currentYear} Mohammed Hossam · Built with Next.js &amp; TypeScript
        </p>

        <div className="flex items-center gap-4">
          {socialLinks.map((link: SocialLink) => {
            const Icon = platformIconMap[link.platform];
            const isExternal = link.platform !== "cv";
            const linkProps = isExternal
              ? { target: "_blank" as const, rel: "noopener noreferrer" }
              : { download: true as const };

            return (
              <a
                key={link.platform}
                href={link.url}
                {...linkProps}
                aria-label={link.label}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                <Icon size={17} role={undefined} aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
