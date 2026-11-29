import { HeroData } from "@/types";

export const heroData: HeroData = {
  name: "Mohammed Hossam",
  headline: "Backend Engineer & AI Evaluator",
  tagline:
    "Software engineer building scalable backend services, low-latency APIs, and code evaluation benchmarks for LLMs. GitLab core contributor and 4x ECPC contestant.",
  roles: [
    "Backend Engineer",
    "AI & RLHF Code Evaluator",
    "GitLab Core Contributor",
    "Competitive Programmer (ECPC)",
    "STEM & Robotics Instructor",
  ],
  stats: [
    { label: "Problems Solved", value: "2,500+", icon: "Code2" },
    { label: "GitLab Core MRs", value: "37+", icon: "GitMerge" },
    { label: "Students Mentored", value: "200+", icon: "Users" },
    { label: "Projects Built", value: "15+", icon: "FolderGit2" },
  ],
  resumeUrl: "/cv.pdf",
  avatarUrl: "/images/profile.jpg",
};
