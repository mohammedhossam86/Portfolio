"use client";

import { useState, useEffect, useMemo } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { GitLabMergeRequest } from "@/types";
import { fallbackGitLabMRs } from "@/data/opensource";
import { formatDate, stripMarkdown } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowSwapIcon, HairlineText } from "@/components/ui/MotionLinkParts";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import {
  GitMerge,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react";
import { FaGitlab } from "react-icons/fa";

interface GitlabTelemetry {
  status: "loading" | "ok" | "fallback" | "error";
  count: number;
  latencyMs: number | null;
  fromCache: boolean;
}

export default function OpenSourceWidget() {
  const [mrs, setMrs] = useState<GitLabMergeRequest[]>(fallbackGitLabMRs);
  const [telemetry, setTelemetry] = useState<GitlabTelemetry>({
    status: "loading",
    count: fallbackGitLabMRs.length,
    latencyMs: null,
    fromCache: false,
  });
  const [isExpanded, setIsExpanded] = useState(true);
  const [filter, setFilter] = useState<"all" | "merged" | "closed">("merged");
  const [visibleCount, setVisibleCount] = useState(3);
  const [expandedMrId, setExpandedMrId] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMRs() {
      const t0 = performance.now();
      try {
        const res = await fetch("/api/gitlab", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            if (cancelled) return;
            setMrs(data);
            setTelemetry({
              status: "ok",
              count: data.length,
              latencyMs: Math.max(1, Math.round(performance.now() - t0)),
              fromCache: res.headers.get("x-nextjs-cache") === "HIT",
            });
            return;
          }
        }
        if (!cancelled) {
          setTelemetry({
            status: "fallback",
            count: fallbackGitLabMRs.length,
            latencyMs: Math.max(1, Math.round(performance.now() - t0)),
            fromCache: false,
          });
        }
      } catch {
        if (!cancelled) {
          setTelemetry({
            status: "error",
            count: fallbackGitLabMRs.length,
            latencyMs: null,
            fromCache: false,
          });
        }
      }
    }
    loadMRs();

    return () => {
      cancelled = true;
    };
  }, []);

  const toggleMrDetails = (id: number) => {
    setExpandedMrId((prev) => (prev === id ? null : id));
  };

  const filteredMrs = useMemo(() => {
    if (filter === "all") return mrs;
    return mrs.filter((m) => m.state === filter);
  }, [filter, mrs]);

  const displayedMrs = filteredMrs.slice(0, visibleCount);

  const mergedCount = useMemo(
    () => mrs.filter((m) => m.state === "merged").length,
    [mrs]
  );
  const closedCount = useMemo(
    () => mrs.filter((m) => m.state === "closed").length,
    [mrs]
  );

  return (
    <section
      id="opensource"
      className="relative py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <SectionHeader
            index="05"
            label="Open Source"
            icon={FaGitlab}
            title="GitLab Contributions"
            description={
              <>
                Merge requests authored for GitLab&apos;s core repository (
                <code className="font-mono text-xs text-[var(--color-accent)]">
                  gitlab-org/gitlab
                </code>
                ), synced via the GitLab API.
              </>
            }
            noMargin
          />

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-xs font-mono font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-colors cursor-pointer"
            >
              <span>{isExpanded ? "Collapse MRs" : "Expand MRs"}</span>
              {isExpanded ? (
                <ChevronUp size={14} aria-hidden="true" />
              ) : (
                <ChevronDown size={14} aria-hidden="true" />
              )}
            </button>

            <a
              href="https://gitlab.com/mohammedhossam86"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitLab Profile"
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-colors font-mono font-semibold text-xs"
            >
              <FaGitlab size={14} role={undefined} aria-hidden="true" className="text-[#C2410C] dark:text-orange-400" />
              <HairlineText>GitLab Profile</HairlineText>
              <ArrowSwapIcon size={12} />
            </a>
          </div>
        </motion.div>

        {/* Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
        >
          <div className="surface-card p-4 flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-accent)] shrink-0">
              <ShieldCheck size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-xs text-[var(--color-text-muted)] font-mono block">
                Repository
              </span>
              <span className="text-sm font-bold text-[var(--color-text-primary)] truncate block">
                gitlab-org/gitlab
              </span>
            </div>
          </div>

          <div className="surface-card p-4 flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-400 shrink-0">
              <CheckCircle2 size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-xs text-[var(--color-text-muted)] font-mono block">
                Production Merged
              </span>
              <span className="text-sm font-bold text-emerald-800 dark:text-emerald-400 truncate block">
                {mergedCount} Merged MRs
              </span>
            </div>
          </div>

          <div className="surface-card p-4 flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-primary)] shrink-0">
              <GitMerge size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-xs text-[var(--color-text-muted)] font-mono block">
                Recent Synced MRs
              </span>
              <span className="text-sm font-bold text-[var(--color-text-primary)] truncate block">
                {mrs.length} Contributions
              </span>
            </div>
          </div>
        </motion.div>

        {/* API Telemetry Strip (fixed height — zero CLS) */}
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2.5 h-10 px-3.5 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] mb-6 overflow-hidden whitespace-nowrap"
        >
          <span className="shrink-0">
            {telemetry.status === "loading" ? (
              <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            ) : telemetry.status === "ok" || telemetry.status === "fallback" ? (
              <CheckCircle2 size={13} aria-hidden="true" className="text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle size={13} aria-hidden="true" className="text-rose-600 dark:text-rose-400" />
            )}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[var(--color-text-secondary)] truncate">
            {telemetry.status === "loading"
              ? "GET /api/gitlab · pending…"
              : telemetry.status === "ok"
              ? `GET /api/gitlab · 200 OK · ${telemetry.count} records · ${telemetry.latencyMs}ms${telemetry.fromCache ? " · from cache" : ""}`
              : telemetry.status === "fallback"
              ? `GET /api/gitlab · 200 OK · ${telemetry.count} records · static snapshot · ${telemetry.latencyMs}ms`
              : "GET /api/gitlab · offline · static snapshot"}
          </span>
        </div>

        {/* Filter Tabs */}
        {isExpanded && (
          <LayoutGroup id="gitlab-filters">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <button
                type="button"
                onClick={() => {
                  setFilter("merged");
                  setVisibleCount(6);
                }}
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  filter === "merged"
                    ? "border-transparent text-white"
                    : "bg-[var(--color-bg-secondary)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)]"
                }`}
              >
                {filter === "merged" && (
                  <motion.span
                    layoutId="gitlab-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute -inset-px rounded-lg bg-[#C2410C]"
                  />
                )}
                <CheckCircle2 size={12} aria-hidden="true" className="relative z-10" />
                <span className="relative z-10">Merged ({mergedCount})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setFilter("all");
                  setVisibleCount(6);
                }}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  filter === "all"
                    ? "border-transparent text-white"
                    : "bg-[var(--color-bg-secondary)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)]"
                }`}
              >
                {filter === "all" && (
                  <motion.span
                    layoutId="gitlab-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute -inset-px rounded-lg bg-[#C2410C]"
                  />
                )}
                <span className="relative z-10">All MRs ({mrs.length})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setFilter("closed");
                  setVisibleCount(6);
                }}
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  filter === "closed"
                    ? "border-transparent text-white"
                    : "bg-[var(--color-bg-secondary)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)]"
                }`}
              >
                {filter === "closed" && (
                  <motion.span
                    layoutId="gitlab-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute -inset-px rounded-lg bg-[#C2410C]"
                  />
                )}
                <XCircle size={12} aria-hidden="true" className="relative z-10" />
                <span className="relative z-10">Closed ({closedCount})</span>
              </button>
            </div>
          </LayoutGroup>
        )}

        {/* Merge Requests List */}
        {isExpanded && (
          <div className="space-y-3 w-full">
            {displayedMrs.map((mr, mrIdx) => {
              const isCardExpanded = expandedMrId === mr.id;
              const isMerged = mr.state === "merged";
              const cleanSummary = stripMarkdown(mr.description);

              return (
                <motion.div
                  key={mr.id}
                  initial={mrIdx < 3 ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ ...REVEAL_TRANSITION, delay: Math.min((mrIdx % 6) * 0.03, 0.14) }}
                  className="surface-card p-4 sm:p-5 w-full overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full min-w-0">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {isMerged ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 border border-emerald-500/30">
                            <CheckCircle2 size={11} aria-hidden="true" />
                            <span>Merged</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] border border-[var(--color-border)]">
                            <XCircle size={11} aria-hidden="true" />
                            <span>Closed</span>
                          </span>
                        )}
                        <span className="text-xs font-mono text-[var(--color-text-secondary)] font-semibold">
                          {mr.projectName} !{mr.iid || mr.id}
                        </span>
                        {mr.createdAt && (
                          <span className="text-xs font-mono text-[var(--color-text-muted)] hidden sm:inline">
                            • {formatDate(mr.createdAt)}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-[var(--color-text-primary)] break-words">
                        {mr.title}
                      </h3>

                      {cleanSummary && (
                        <p className="text-xs text-[var(--color-text-secondary)] break-words line-clamp-2">
                          {cleanSummary}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleMrDetails(mr.id)}
                        aria-expanded={isCardExpanded}
                        className="px-2.5 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] text-xs font-mono text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-colors cursor-pointer"
                      >
                        {isCardExpanded ? "Less" : "Details"}
                      </button>

                      <a
                        href={mr.webUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View MR !${mr.iid || mr.id} — ${mr.title}`}
                        className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] text-xs font-mono text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-colors"
                      >
                        <HairlineText>View MR</HairlineText>
                        <ArrowSwapIcon size={11} />
                      </a>
                    </div>
                  </div>

                  {isCardExpanded && (
                    <div className="mt-3 pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] space-y-2">
                      {mr.labels && mr.labels.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {mr.labels.map((label) => (
                            <span key={label} className="tech-chip">
                              {label}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="text-xs font-mono text-[var(--color-text-muted)]">
                        {mr.mergedAt
                          ? `Merged: ${formatDate(mr.mergedAt)}`
                          : `Created: ${formatDate(mr.createdAt)}`}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}

            {filteredMrs.length > visibleCount && (
              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => Math.min(prev + 10, filteredMrs.length))
                  }
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-xs font-mono font-semibold text-[var(--color-text-primary)] transition-colors"
                >
                  <Layers size={13} aria-hidden="true" />
                  <span>Show More ({filteredMrs.length - visibleCount} remaining)</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
