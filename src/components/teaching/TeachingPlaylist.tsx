"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { teachingSessions } from "@/data/teaching";
import { TeachingSession } from "@/types";
import { getYouTubeThumbnail, getYouTubeEmbedUrl } from "@/lib/utils";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import {
  GraduationCap,
  Play,
  Clock,
  BookOpen,
  ExternalLink,
} from "lucide-react";

export default function TeachingPlaylist() {
  const [activeSessionId, setActiveSessionId] = useState<string>(
    teachingSessions[0]?.id || ""
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const activeSession =
    teachingSessions.find((s) => s.id === activeSessionId) ||
    teachingSessions[0];

  const handleSelectSession = (session: TeachingSession) => {
    setActiveSessionId(session.id);
    setIsPlaying(false);
  };

  return (
    <section
      id="teaching"
      className="relative py-16 sm:py-24 border-b border-[var(--color-border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div>
            <div className="section-label">
              <GraduationCap size={13} aria-hidden="true" />
              <span>Teaching &amp; Mentorship</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)]">
              Teaching Playlist
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-2 max-w-xl">
              Recorded problem-solving lectures covering arrays, loops, strings, and prefix sums.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-text-secondary)] bg-[var(--color-bg-secondary)] px-3.5 py-2 rounded-lg border border-[var(--color-border)] self-start md:self-auto">
            <BookOpen size={14} aria-hidden="true" className="text-[var(--color-accent)]" />
            <span>4 Sessions · 5.5+ Hours</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Active Video Player (8 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="lg:col-span-8 space-y-4"
          >
            <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[var(--color-border)] bg-black">
              {isPlaying ? (
                <iframe
                  src={`${getYouTubeEmbedUrl(activeSession.youtubeVideoId)}?autoplay=1&rel=0`}
                  title={activeSession.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={`Play ${activeSession.title}`}
                  className="group relative w-full h-full cursor-pointer overflow-hidden flex items-center justify-center text-left"
                >
                  <Image
                    src={getYouTubeThumbnail(activeSession.youtubeVideoId, "hqdefault")}
                    alt={activeSession.title}
                    fill
                    sizes="(max-width: 1024px) 95vw, 760px"
                    className="object-cover object-center opacity-85 group-hover:opacity-95 transition-opacity"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <span className="w-16 h-16 rounded-full bg-[#c2410c] text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Play size={26} aria-hidden="true" className="ml-0.5 fill-white" />
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white font-mono">
                      Click to Watch Session
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 border border-white/15 text-white text-xs font-mono">
                    <Clock size={12} aria-hidden="true" />
                    <span>{activeSession.duration}</span>
                  </div>
                </button>
              )}
            </div>

            <div className="surface-card p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[var(--color-accent)] font-semibold">
                  Session {String(activeSession.order).padStart(2, "0")} / 04
                </span>
                <a
                  href={`https://youtu.be/${activeSession.youtubeVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-primary)]">
                {activeSession.title}
              </h3>

              <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {activeSession.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeSession.topics.map((topic) => (
                  <span key={topic} className="tech-chip">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Playlist Queue (4 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="lg:col-span-4 space-y-3"
          >
            <div className="surface-card p-3.5 flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
                Curriculum
              </span>
              <span className="text-xs font-mono text-[var(--color-accent)] font-semibold">
                {teachingSessions.length} Videos
              </span>
            </div>

            <div className="space-y-2.5">
              {teachingSessions.map((session) => {
                const isCurrent = session.id === activeSession.id;

                return (
                  <button
                    type="button"
                    key={session.id}
                    onClick={() => handleSelectSession(session)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors flex items-center gap-3 ${
                      isCurrent
                        ? "border-[var(--color-accent)] bg-[var(--color-bg-secondary)]"
                        : "border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)]"
                    }`}
                  >
                    <div className="relative h-14 w-22 shrink-0 rounded-lg overflow-hidden bg-zinc-900 border border-[var(--color-border)]">
                      <Image
                        src={getYouTubeThumbnail(session.youtubeVideoId, "default")}
                        alt=""
                        fill
                        sizes="88px"
                        className="object-cover"
                        unoptimized
                      />
                      {isCurrent && (
                        <div className="absolute inset-0 bg-black/55 flex items-center justify-center">
                          <Play size={14} aria-hidden="true" className="fill-white text-white" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono mb-0.5">
                        <span
                          className={
                            isCurrent
                              ? "text-[var(--color-accent)] font-semibold"
                              : "text-[var(--color-text-muted)]"
                          }
                        >
                          Part {session.order}
                        </span>
                        <span className="text-[var(--color-text-muted)]">
                          · {session.duration}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-[var(--color-text-primary)] line-clamp-1">
                        {session.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
