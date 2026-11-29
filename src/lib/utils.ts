import { type ClassValue, clsx } from "clsx";

// ─── Utility Functions ───────────────────────────────────────────────────────

/**
 * Merge Tailwind CSS class names safely.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format a date string to a human-readable format.
 * Handles both "YYYY-MM" and full ISO date strings.
 */
export function formatDate(dateStr: string): string {
  if (/^\d{4}-\d{2}$/.test(dateStr)) {
    const [year, month] = dateStr.split("-");
    const date = new Date(Number(year), Number(month) - 1);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
  }

  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Generate a YouTube thumbnail URL via i.ytimg.com (no third-party cookies).
 */
export function getYouTubeThumbnail(
  videoId: string,
  quality: "default" | "hqdefault" | "maxresdefault" = "hqdefault"
): string {
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}

/**
 * Generate a privacy-enhanced YouTube embed URL.
 */
export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}

/**
 * Strip Markdown headings, code fences, inline backticks, HTML comments,
 * checkboxes, and links into a clean plain-text preview snippet.
 */
export function stripMarkdown(input: string): string {
  if (!input) return "";

  return input
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/```[\w-]*/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s*(?:what does this mr do and why\??|description|summary|references|screenshots?|how to set up and validate locally|mr acceptance checklist)\s*$/gim, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+\[[ xX]\]\s*/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/`/g, "")
    .replace(/\*\*([^*\n]+?)\*\*/g, "$1")
    .replace(/(^|[^\w_])__([^_\n]+?)__(?=[^\w_]|$)/g, "$1$2")
    .replace(/(^|[^\w*])\*([^*\n]+?)\*(?=[^\w*]|$)/g, "$1$2")
    .replace(/(^|[^\w_])_([^_\n]+?)_(?=[^\w_]|$)/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}
