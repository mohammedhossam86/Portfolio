import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArrowSwapIconProps {
  size?: number;
  className?: string;
}

export function ArrowSwapIcon({ size = 12, className }: ArrowSwapIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden shrink-0",
        className
      )}
      style={{ width: size, height: size }}
    >
      <ArrowUpRight
        size={size}
        aria-hidden="true"
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
      />
      <ArrowUpRight
        size={size}
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden"
      />
    </span>
  );
}

interface HairlineTextProps {
  children: ReactNode;
  className?: string;
}

export function HairlineText({ children, className }: HairlineTextProps) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 -bottom-px h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
      />
    </span>
  );
}
