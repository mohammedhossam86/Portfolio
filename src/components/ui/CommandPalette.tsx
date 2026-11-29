"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  User,
  Code2,
  Route,
  FolderKanban,
  GitMerge,
  Gamepad2,
  GraduationCap,
  Mail,
  Home,
  Sun,
  Moon,
  Copy,
  Check,
  Download,
  ExternalLink,
  CornerDownLeft,
} from "lucide-react";
import { FaGithub, FaGitlab, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useCurrentTheme } from "@/hooks/useCurrentTheme";
import { useToast } from "@/components/providers/MotionProvider";
import { scrollToSection, toggleDocumentTheme } from "@/lib/theme";
import { socialLinks } from "@/data/site";

interface CommandItem {
  id: string;
  group: "Navigation" | "Actions" | "Profiles";
  label: string;
  hint?: string;
  keywords: string;
  icon: ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>;
  onSelect: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const theme = useCurrentTheme();
  const { showToast } = useToast();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      setQuery("");
      setActiveIndex(0);
      setEmailCopied(false);
      inputRef.current?.focus();
    });

    return () => cancelAnimationFrame(frameId);
  }, [isOpen]);

  const commands = useMemo<CommandItem[]>(() => {
    const githubUrl =
      socialLinks.find((s) => s.platform === "github")?.url ??
      "https://github.com/mohammedhossam86";
    const gitlabUrl =
      socialLinks.find((s) => s.platform === "gitlab")?.url ??
      "https://gitlab.com/mohammedhossam86";
    const linkedinUrl =
      socialLinks.find((s) => s.platform === "linkedin")?.url ??
      "https://www.linkedin.com/in/mohammed-hossam-6705a1302/";
    const leetcodeUrl =
      socialLinks.find((s) => s.platform === "leetcode")?.url ??
      "https://leetcode.com/u/mohammedhossam86/";

    const navigateTo = (href: string) => {
      onClose();
      requestAnimationFrame(() => {
        if (!scrollToSection(href)) {
          router.push(`/${href}`);
        }
      });
    };

    return [
      {
        id: "nav-hero",
        group: "Navigation",
        label: "Top / Overview",
        hint: "#hero",
        keywords: "home top hero overview metrics terminal",
        icon: Home,
        onSelect: () => navigateTo("#hero"),
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "01 · About",
        hint: "#about",
        keywords: "about bio philosophy egypt",
        icon: User,
        onSelect: () => navigateTo("#about"),
      },
      {
        id: "nav-skills",
        group: "Navigation",
        label: "02 · Technical Skills",
        hint: "#skills",
        keywords: "skills stack typescript go ruby nestjs nextjs docker",
        icon: Code2,
        onSelect: () => navigateTo("#skills"),
      },
      {
        id: "nav-journey",
        group: "Navigation",
        label: "03 · Experience & Education",
        hint: "#journey",
        keywords: "experience work education career ecpc icpc internship",
        icon: Route,
        onSelect: () => navigateTo("#journey"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "04 · Featured Projects",
        hint: "#projects",
        keywords: "projects mindmate alzheimer portfolio architecture",
        icon: FolderKanban,
        onSelect: () => navigateTo("#projects"),
      },
      {
        id: "nav-opensource",
        group: "Navigation",
        label: "05 · Open Source (GitLab MRs)",
        hint: "#opensource",
        keywords: "open source gitlab merge requests contribution",
        icon: GitMerge,
        onSelect: () => navigateTo("#opensource"),
      },
      {
        id: "nav-arcade",
        group: "Navigation",
        label: "06 · Tom & Jerry Pathfinding Arena",
        hint: "#arcade",
        keywords: "arcade game tom jerry bfs a* dijkstra pathfinding maze",
        icon: Gamepad2,
        onSelect: () => navigateTo("#arcade"),
      },
      {
        id: "nav-teaching",
        group: "Navigation",
        label: "07 · Teaching & Mentoring",
        hint: "#teaching",
        keywords: "teaching youtube mentoring algorithms lectures",
        icon: GraduationCap,
        onSelect: () => navigateTo("#teaching"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "08 · Contact",
        hint: "#contact",
        keywords: "contact email hire reach out",
        icon: Mail,
        onSelect: () => navigateTo("#contact"),
      },
      {
        id: "action-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        keywords: "theme dark light mode appearance color",
        icon: theme === "dark" ? Sun : Moon,
        onSelect: () => {
          toggleDocumentTheme(theme);
          onClose();
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: emailCopied ? "Email Copied to Clipboard" : "Copy Email Address",
        hint: "mohammedhossam343@gmail.com",
        keywords: "copy email mail contact clipboard",
        icon: emailCopied ? Check : Copy,
        onSelect: () => {
          navigator.clipboard?.writeText("mohammedhossam343@gmail.com").catch(() => {});
          setEmailCopied(true);
          showToast("Copied to clipboard");
          onClose();
        },
      },
      {
        id: "action-cv",
        group: "Actions",
        label: "Download CV (PDF)",
        hint: "Mohammed_Hossam_CV.pdf",
        keywords: "cv resume pdf download",
        icon: Download,
        onSelect: () => {
          const link = document.createElement("a");
          link.href = "/cv.pdf";
          link.download = "Mohammed_Hossam_CV.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: "profile-github",
        group: "Profiles",
        label: "GitHub Profile",
        hint: "github.com",
        keywords: "github code repos open source",
        icon: FaGithub,
        onSelect: () => {
          window.open(githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "profile-gitlab",
        group: "Profiles",
        label: "GitLab Profile",
        hint: "gitlab.com",
        keywords: "gitlab mrs core contributor",
        icon: FaGitlab,
        onSelect: () => {
          window.open(gitlabUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "profile-linkedin",
        group: "Profiles",
        label: "LinkedIn Profile",
        hint: "linkedin.com",
        keywords: "linkedin network resume",
        icon: FaLinkedinIn,
        onSelect: () => {
          window.open(linkedinUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "profile-leetcode",
        group: "Profiles",
        label: "LeetCode Profile",
        hint: "leetcode.com",
        keywords: "leetcode algorithms competitive programming",
        icon: SiLeetcode,
        onSelect: () => {
          window.open(leetcodeUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [theme, emailCopied, onClose, router, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q) ||
        (cmd.hint && cmd.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  const clampedIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const grouped = useMemo(() => {
    const order: CommandItem["group"][] = ["Navigation", "Actions", "Profiles"];
    return order
      .map((groupName) => ({
        groupName,
        items: filtered.filter((item) => item.group === groupName),
      }))
      .filter((g) => g.items.length > 0);
  }, [filtered]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (filtered.length === 0) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(filtered.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[clampedIndex]?.onSelect();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[100] bg-black/70 p-4 sm:p-6 flex items-start justify-center pt-[12vh]"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.97, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl rounded-xl border border-[var(--color-border-hover)] bg-[var(--color-bg-secondary)] shadow-2xl overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)]">
              <Search
                size={16}
                aria-hidden="true"
                className="text-[var(--color-text-muted)] shrink-0"
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-palette-list"
                aria-activedescendant={filtered[clampedIndex]?.id}
                aria-label="Search sections, actions, or profiles"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to section, toggle theme, copy email..."
                className="w-full bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none font-sans"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors cursor-pointer"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div
              id="command-palette-list"
              role="listbox"
              aria-label="Available commands"
              className="max-h-[58vh] overflow-y-auto p-2 space-y-3"
            >
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--color-text-muted)]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.groupName}>
                    <div className="px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {group.groupName}
                    </div>
                    <div className="space-y-0.5 mt-1">
                      {group.items.map((item) => {
                        const flatIdx = filtered.indexOf(item);
                        const isActive = flatIdx === clampedIndex;
                        const Icon = item.icon;

                        return (
                          <button
                            key={item.id}
                            id={item.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={item.onSelect}
                            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                              isActive
                                ? "bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)]"
                                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <Icon
                                size={15}
                                aria-hidden={true}
                                className={
                                  isActive
                                    ? "text-[var(--color-accent)] shrink-0"
                                    : "text-[var(--color-text-muted)] shrink-0"
                                }
                              />
                              <span className="font-medium truncate">
                                {item.label}
                              </span>
                            </span>

                            <span className="flex items-center gap-2 shrink-0">
                              {item.hint && (
                                <span className="hidden sm:inline font-mono text-[11px] text-[var(--color-text-muted)]">
                                  {item.hint}
                                </span>
                              )}
                              {item.group === "Profiles" && (
                                <ExternalLink
                                  size={12}
                                  aria-hidden="true"
                                  className="text-[var(--color-text-muted)]"
                                />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Keyboard Hint Footer */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[11px] font-mono text-[var(--color-text-muted)]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                    ↑↓
                  </kbd>
                  <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                    <CornerDownLeft size={10} className="inline" aria-hidden="true" />
                  </kbd>
                  <span>Select</span>
                </span>
              </div>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
