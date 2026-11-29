"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiGo,
  SiPostgresql,
  SiC,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiMysql,
  SiDocker,
  SiGitlab,
  SiLinux,
  SiGnubash,
  SiGithubactions,
  SiNextdotjs,
  SiReact,
  SiFastapi,
  SiDjango,
  SiGit,
  SiGithub,
  SiPostman,
  SiJest,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
  TbTopologyComplex,
  TbNetwork,
  TbTrendingUp,
  TbApi,
  TbCpu,
  TbGauge,
  TbBrandVscode,
} from "react-icons/tb";
import {
  Terminal,
  Zap,
  ShieldCheck,
  GitBranch,
  Activity,
  Trophy,
  ChevronDown,
  ChevronUp,
  Code2,
  type LucideIcon,
} from "lucide-react";
import { type IconType } from "react-icons";

const iconDictionary: Record<string, IconType | LucideIcon> = {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiGo,
  SiPostgresql,
  SiC,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiMysql,
  SiDocker,
  SiGitlab,
  SiLinux,
  SiGnubash,
  SiGithubactions,
  SiNextdotjs,
  SiReact,
  SiFastapi,
  SiDjango,
  SiGit,
  SiGithub,
  SiPostman,
  SiJest,
  FaJava,
  TbTopologyComplex,
  TbNetwork,
  TbTrendingUp,
  TbApi,
  TbCpu,
  TbGauge,
  TbBrandVscode,
  Bot: Terminal,
  BrainCircuit: Zap,
  ShieldCheck,
  Network: GitBranch,
  Cpu: Activity,
  Trophy,
};

export default function SkillsGrid() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 border-b border-[var(--color-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="mb-10 sm:mb-12"
        >
          <div className="section-label">
            <Code2 size={13} aria-hidden="true" />
            <span>Technical Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)]">
            Skills &amp; Technologies
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-2 max-w-2xl">
            Languages, backend frameworks, databases, and tooling used across production projects and evaluations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ ...REVEAL_TRANSITION, delay: Math.min(groupIdx * 0.03, 0.15) }}
              className={`surface-card p-5 flex-col justify-start ${
                !isExpanded && groupIdx >= 4 ? "hidden sm:flex" : "flex"
              }`}
            >
              <div className="flex items-center gap-2 mb-4">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: group.dotColor }}
                />
                <h3 className="text-xs font-mono font-semibold tracking-wider text-[var(--color-text-primary)] uppercase">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const IconComponent = iconDictionary[skill.iconName] || Terminal;

                  return (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-text-secondary)]"
                    >
                      <IconComponent
                        size={14}
                        role={undefined}
                        aria-hidden="true"
                        style={skill.color ? { color: skill.color } : undefined}
                      />
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {skillGroups.length > 4 && (
          <div className="mt-6 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-xs font-mono font-semibold text-[var(--color-text-primary)]"
            >
              {isExpanded ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp size={14} aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Show All Categories ({skillGroups.length})</span>
                  <ChevronDown size={14} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
