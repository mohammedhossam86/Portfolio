"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import {
  FolderKanban,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function ProjectsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showAllProjects, setShowAllProjects] = useState<boolean>(false);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "graduation", label: "Graduation & AI" },
    { id: "backend", label: "Backend Systems" },
    { id: "game", label: "Games & Algorithms" },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const displayedProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, 4);

  return (
    <section
      id="projects"
      className="section-alt relative py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <SectionHeader
            index="04"
            label="Selected Work"
            icon={FolderKanban}
            title="Projects"
            description="Backend APIs, real-time collaborative tools, and applied algorithm projects."
            className="mb-0"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setShowAllProjects(false);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#c2410c] text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {displayedProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isFeatured={Boolean(project.isFeatured && idx === 0)}
              />
            ))}
          </div>

          {filteredProjects.length > 4 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-xs font-mono font-semibold text-[var(--color-text-primary)] transition-colors cursor-pointer"
              >
                {showAllProjects ? (
                  <>
                    <span>Show Less</span>
                    <ChevronUp size={14} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>View All Projects ({filteredProjects.length})</span>
                    <ChevronDown size={14} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  isFeatured?: boolean;
  index?: number;
}

function ProjectCard({ project, isFeatured = false, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ ...REVEAL_TRANSITION, delay: Math.min(index * 0.04, 0.16) }}
      className={isFeatured ? "md:col-span-2" : ""}
    >
      <SpotlightCard
        featuredBeam={Boolean(isFeatured)}
        className="h-full"
        innerClassName="p-6 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-3 mb-3">
            {isFeatured ? (
              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-[var(--color-bg-tertiary)] text-[var(--color-accent)] border border-[var(--color-border)]">
                Featured
              </span>
            ) : (
              <span />
            )}
            <span className="text-xs font-mono text-[var(--color-text-muted)] uppercase tracking-wider">
              {project.category}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-primary)] mb-2">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
            {project.description}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.techStack.map((t) => (
              <span key={t} className="tech-chip">
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target={project.liveUrl.startsWith("#") ? "_self" : "_blank"}
                rel={project.liveUrl.startsWith("#") ? undefined : "noopener noreferrer"}
                aria-label={`Live Demo — ${project.title}`}
                className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 text-xs font-semibold font-mono transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight
                  size={12}
                  aria-hidden="true"
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source Code — ${project.title}`}
                className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] text-xs font-semibold font-mono transition-colors"
              >
                <FaGithub size={12} role={undefined} aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}
