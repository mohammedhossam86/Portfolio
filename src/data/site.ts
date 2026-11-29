import { SiteMetadata, NavItem, SocialLink } from "@/types";

// ─── Site Metadata (used in layout.tsx for SEO) ──────────────────────────────

export const siteMetadata: SiteMetadata = {
  title: "Mohammed Hossam — Backend & AI Engineer",
  description:
    "Software Engineer specializing in backend architecture, distributed systems, algorithmic problem solving, and LLM code evaluation. GitLab core contributor and 4x ECPC contestant.",
  url: "https://mohammedhossam.dev",
  ogImage: "/images/profile.jpg",
  author: "Mohammed Hossam",
};

// ─── Navigation Items ────────────────────────────────────────────────────────

export const navItems: NavItem[] = [
  { label: "About", href: "#about", icon: "User" },
  { label: "Skills", href: "#skills", icon: "Code2" },
  { label: "Experience", href: "#journey", icon: "Route" },
  { label: "Projects", href: "#projects", icon: "FolderKanban" },
  { label: "Open Source", href: "#opensource", icon: "GitMerge" },
  { label: "Arcade", href: "#arcade", icon: "Gamepad2" },
  { label: "Teaching", href: "#teaching", icon: "GraduationCap" },
  { label: "Contact", href: "#contact", icon: "Mail" },
];

// ─── Social Links (Footer) ───────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    platform: "github",
    url: "https://github.com/mohammedhossam86",
    label: "GitHub Profile",
  },
  {
    platform: "gitlab",
    url: "https://gitlab.com/mohammedhossam86",
    label: "GitLab Profile",
  },
  {
    platform: "linkedin",
    url: "https://www.linkedin.com/in/mohammed-hossam-6705a1302/",
    label: "LinkedIn Profile",
  },
  {
    platform: "leetcode",
    url: "https://leetcode.com/u/mohammedhossam86/",
    label: "LeetCode Profile",
  },
  {
    platform: "email",
    url: "mailto:mohammedhossam343@gmail.com",
    label: "Send Email",
  },
];
