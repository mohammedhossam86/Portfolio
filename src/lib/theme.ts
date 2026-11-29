export type PortfolioTheme = "dark" | "light";

interface ViewTransitionLike {
  ready: Promise<void>;
}

export function toggleDocumentTheme(
  currentTheme: PortfolioTheme,
  origin?: { x: number; y: number }
): PortfolioTheme {
  const nextTheme: PortfolioTheme = currentTheme === "dark" ? "light" : "dark";

  const applyTheme = () => {
    if (nextTheme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    }
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Ignore storage access failures in restricted environments
    }
  };

  if (typeof document === "undefined" || typeof window === "undefined") {
    return nextTheme;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => ViewTransitionLike;
  };

  if (!prefersReducedMotion && typeof doc.startViewTransition === "function") {
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? 28;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(applyTheme);
    if (
      transition?.ready &&
      typeof document.documentElement.animate === "function"
    ) {
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 450,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
    }
  } else {
    applyTheme();
  }

  return nextTheme;
}

export function scrollToSection(href: string): boolean {
  if (typeof window === "undefined") return false;
  const targetId = href.replace(/^#/, "");
  const el = document.getElementById(targetId);

  if (!el) {
    return false;
  }

  const navHeight = 70;
  const elementPosition = el.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.scrollY - navHeight;
  window.scrollTo({
    top: offsetPosition,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
  return true;
}
