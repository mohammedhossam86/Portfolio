"use client";

import Image from "next/image";
import { JourneyMilestone } from "@/types";
import { formatDate } from "@/lib/utils";
import {
  Trophy,
  GraduationCap,
  Briefcase,
  Code2,
  Images,
  ExternalLink,
  Compass,
} from "lucide-react";

interface MilestoneStationProps {
  milestone: JourneyMilestone;
  index: number;
  total: number;
  isActive: boolean;
  onSelect?: () => void;
  onOpenDetails?: (milestone: JourneyMilestone) => void;
}

function getCategoryMeta(category: JourneyMilestone["category"]) {
  switch (category) {
    case "achievement":
      return {
        label: "Achievement",
        icon: Trophy,
        badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      };
    case "education":
      return {
        label: "Education",
        icon: GraduationCap,
        badgeClass: "bg-zinc-800 text-zinc-300 border-zinc-700",
      };
    case "work":
    case "internship":
      return {
        label: category === "work" ? "Career" : "Internship",
        icon: Briefcase,
        badgeClass: "bg-zinc-800 text-zinc-200 border-zinc-700",
      };
    case "opensource":
      return {
        label: "Open Source",
        icon: Code2,
        badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      };
    default:
      return {
        label: "Milestone",
        icon: Compass,
        badgeClass: "bg-zinc-800 text-zinc-200 border-zinc-700",
      };
  }
}

export default function MilestoneStation({
  milestone,
  index,
  total,
  isActive,
  onSelect,
  onOpenDetails,
}: MilestoneStationProps) {
  const meta = getCategoryMeta(milestone.category);
  const Icon = meta.icon;
  const photoCount = milestone.images?.length || (milestone.imageUrl ? 1 : 0);

  const handleClick = () => {
    if (isActive && onOpenDetails) {
      onOpenDetails(milestone);
    } else if (onSelect) {
      onSelect();
    }
  };

  const isDiscovery = milestone.id === "discovery-academy";

  return (
    <div
      onClick={handleClick}
      className={`group relative flex-shrink-0 w-[310px] sm:w-[360px] md:w-[400px] cursor-pointer transition-all duration-300 ${
        isActive ? "scale-100 opacity-100 z-20" : "scale-[0.95] opacity-75 hover:opacity-100 z-10"
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl border transition-colors ${
          isActive
            ? "border-[var(--color-accent)] bg-[var(--color-bg-secondary)] shadow-lg"
            : "border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)]"
        }`}
      >
        {milestone.imageUrl ? (
          <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-zinc-900 flex items-center justify-center">
            <Image
              src={milestone.imageUrl}
              alt={milestone.title}
              fill
              sizes="(max-width: 640px) 310px, (max-width: 768px) 360px, 400px"
              className={
                isDiscovery
                  ? "object-contain p-4 bg-white"
                  : "object-cover object-center"
              }
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

            <div className="absolute top-3 left-3">
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-black/75 text-white border border-white/15 font-semibold">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="absolute top-3 right-3">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md border ${meta.badgeClass}`}
              >
                <Icon size={12} aria-hidden="true" />
                {meta.label}
              </span>
            </div>

            {photoCount > 1 && (
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 border border-white/15 text-white text-xs font-mono">
                <Images size={13} aria-hidden="true" />
                <span>{photoCount} Photos</span>
              </div>
            )}
          </div>
        ) : (
          <div className="relative h-24 w-full bg-[var(--color-bg-tertiary)] p-4 flex items-center justify-between border-b border-[var(--color-border)]">
            <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] font-semibold">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md border ${meta.badgeClass}`}
            >
              <Icon size={12} aria-hidden="true" />
              {meta.label}
            </span>
          </div>
        )}

        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-[var(--color-accent)] font-mono">
            <span className="font-semibold uppercase">{formatDate(milestone.date)}</span>
            <span className="text-[11px] text-[var(--color-text-muted)] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              Inspect <ExternalLink size={11} aria-hidden="true" />
            </span>
          </div>

          <h3 className="text-lg font-bold text-[var(--color-text-primary)] line-clamp-2">
            {milestone.title}
          </h3>

          <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed line-clamp-3">
            {milestone.description}
          </p>

          {milestone.tags && milestone.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {milestone.tags.map((tag) => (
                <span key={tag} className="tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
