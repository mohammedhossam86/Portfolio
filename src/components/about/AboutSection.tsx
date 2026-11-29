"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutData } from "@/data/about";
import { DiscoveryAcademyIcon } from "@/components/ui/BrandIcons";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import { User, MapPin, Mail } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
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
            <User size={13} aria-hidden="true" />
            <span>About</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)]">
            Software &amp; Backend Engineer
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-2 max-w-2xl">
            Focused on reliable backend services, clean data models, and algorithmic problem solving.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="lg:col-span-4"
          >
            <div className="surface-card overflow-hidden">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-900">
                <Image
                  src={aboutData.avatarUrl}
                  alt={aboutData.name}
                  fill
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 font-mono text-xs text-white">
                    <MapPin size={12} aria-hidden="true" className="text-orange-400" />
                    <span>{aboutData.location}</span>
                  </span>
                </div>
              </div>

              <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-bg-tertiary)] flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-sm text-[var(--color-text-primary)]">
                    {aboutData.name}
                  </h3>
                  <p className="text-xs font-mono text-[var(--color-text-muted)] mt-0.5">
                    {aboutData.title}
                  </p>
                </div>
                <span className="text-xs font-mono text-[var(--color-accent)] shrink-0">
                  Class of 2026
                </span>
              </div>
            </div>
          </motion.div>

          {/* Narrative & Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ ...REVEAL_TRANSITION, delay: 0.05 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--color-text-secondary)]">
              {aboutData.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
                Highlights
              </h4>
              <div className="flex flex-wrap gap-2">
                {aboutData.pills.map((pill, idx) => {
                  const isDiscovery = pill.includes("Discovery Academy");

                  return (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-text-secondary)]"
                    >
                      {isDiscovery ? (
                        <>
                          <DiscoveryAcademyIcon className="w-4 h-4" variant="round" />
                          <span>{pill}</span>
                        </>
                      ) : (
                        pill
                      )}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] font-mono text-xs font-semibold transition-colors"
              >
                <Mail size={14} aria-hidden="true" />
                <span>Get in Touch</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
