export type PortfolioTheme = "dark" | "light";

export function toggleDocumentTheme(currentTheme: PortfolioTheme): PortfolioTheme {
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

  if (typeof document !== "undefined" && "startViewTransition" in document) {
    (
      document as unknown as { startViewTransition: (cb: () => void) => void }
    ).startViewTransition(applyTheme);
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
