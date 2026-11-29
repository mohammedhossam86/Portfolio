import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IconProps {
  size?: number;
  className?: string;
  "aria-hidden"?: boolean;
}

interface SectionHeaderProps {
  index: string;
  label: string;
  icon?: ComponentType<IconProps>;
  title: string;
  description?: ReactNode;
  centered?: boolean;
  noMargin?: boolean;
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  icon: Icon,
  title,
  description,
  centered = false,
  noMargin = false,
  rightSlot,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        !noMargin && "mb-10 sm:mb-12",
        centered && "text-center max-w-2xl mx-auto",
        rightSlot && "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
        className
      )}
    >
      <div>
        <div
          className={cn(
            "section-label inline-flex items-center gap-2",
            centered && "justify-center"
          )}
        >
          <span className="font-mono text-[var(--color-text-muted)]">{index}</span>
          <span aria-hidden="true" className="text-[var(--color-text-muted)]">
            /
          </span>
          {Icon && <Icon size={13} aria-hidden={true} />}
          <span>{label}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-text-primary)]">
          {title}
        </h2>

        {description && (
          <p
            className={cn(
              "mt-2 text-sm sm:text-base text-[var(--color-text-secondary)]",
              !centered && "max-w-xl"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
