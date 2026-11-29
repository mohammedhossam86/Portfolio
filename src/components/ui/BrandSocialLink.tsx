"use client";

import { type CSSProperties } from "react";
import { type IconType } from "react-icons";
import { type LucideIcon } from "lucide-react";

export type BrandPlatform = "github" | "gitlab" | "linkedin" | "leetcode" | "email" | "cv";

interface BrandColors {
  dark: string;
  light: string;
}

const BRAND_COLORS: Record<BrandPlatform, BrandColors> = {
  github:   { dark: "#f4f4f5", light: "#18181b" },
  gitlab:   { dark: "#fb923c", light: "#c2410c" },
  linkedin: { dark: "#38bdf8", light: "#0A66C2" },
  leetcode: { dark: "#fbbf24", light: "#b45309" },
  email:    { dark: "#fb923c", light: "#c2410c" },
  cv:       { dark: "#f4f4f5", light: "#18181b" },
};

interface BrandSocialLinkProps {
  platform: BrandPlatform;
  href: string;
  label: string;
  icon: IconType | LucideIcon;
  iconSize?: number;
  showLabel?: boolean;
  isExternal?: boolean;
  download?: string | boolean;
  className?: string;
}

export function BrandSocialLink({
  platform,
  href,
  label,
  icon: Icon,
  iconSize = 15,
  showLabel = true,
  isExternal = true,
  download,
  className = "",
}: BrandSocialLinkProps) {
  const colors = BRAND_COLORS[platform];

  const externalProps = isExternal
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
  const downloadProps = download ? { download } : {};

  return (
    <a
      href={href}
      aria-label={label}
      {...externalProps}
      {...downloadProps}
      style={
        {
          "--brand-dark": colors.dark,
          "--brand-light": colors.light,
        } as CSSProperties
      }
      className={`brand-link group inline-flex items-center gap-2 font-mono text-xs text-[var(--color-text-secondary)] transition-colors active:scale-95 ${className}`}
    >
      {/* Icon badge with SVG ring trace */}
      <span className="relative flex shrink-0 items-center justify-center w-[34px] h-[34px] rounded-full overflow-hidden">
        {/* Background fill on hover */}
        <span
          aria-hidden="true"
          className="brand-link-fill absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 transition-opacity duration-300"
          style={{ background: "color-mix(in srgb, var(--brand-color) 14%, transparent)" }}
        />

        {/* SVG ring track + trace */}
        <svg
          aria-hidden="true"
          viewBox="0 0 34 34"
          fill="none"
          className="absolute inset-0 w-full h-full overflow-visible"
        >
          {/* Static track ring */}
          <circle
            cx="17"
            cy="17"
            r="16"
            stroke="currentColor"
            strokeWidth="1"
            className="text-[var(--color-border)] opacity-70"
            pathLength="1"
          />
          {/* Animated trace ring */}
          <circle
            cx="17"
            cy="17"
            r="16"
            strokeWidth="1.5"
            pathLength="1"
            strokeLinecap="round"
            transform="rotate(-90 17 17)"
            className="brand-link-trace"
            style={{ stroke: "var(--brand-color)" }}
          />
        </svg>

        {/* Icon */}
        <span className="relative z-10 transition-transform duration-200 group-hover:scale-[1.06] group-focus-visible:scale-[1.06]">
          <Icon
            size={iconSize}
            role={undefined}
            aria-hidden="true"
            className="transition-colors duration-200 group-hover:text-[var(--brand-color)] group-focus-visible:text-[var(--brand-color)] group-active:text-[var(--brand-color)]"
          />
        </span>
      </span>

      {/* Label with hairline underline sweep */}
      {showLabel && (
        <span className="relative overflow-hidden group-hover:text-[var(--brand-color)] group-focus-visible:text-[var(--brand-color)] transition-colors duration-200">
          {label.replace(" Profile", "").replace("Send Email", "Email")}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px bg-current origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-out"
          />
        </span>
      )}
    </a>
  );
}
