"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutData } from "@/data/about";
import { DiscoveryAcademyIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import { User, MapPin, Mail, Trophy } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="section-alt relative py-16 sm:py-24">
      <div aria-hidden="true" className="about-band-rule" />
      <div aria-hidden="true" className="about-band-fade" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
        >
          <SectionHeader
            index="01"
            label="About"
            icon={User}
            title="Software & Backend Engineer"
            description="Backend software engineer focused on reliable APIs, real-time systems, and algorithmic problem solving."
          />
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
            <div className="surface-card overflow-hidden flex items-center gap-3.5 p-3 lg:block lg:p-0">
              <div className="relative w-20 h-20 rounded-xl lg:rounded-none lg:w-full lg:h-auto lg:aspect-[4/5] shrink-0 overflow-hidden bg-zinc-900">
                <Image
                  src={aboutData.avatarUrl}
                  alt={aboutData.name}
                  fill
                  sizes="(max-width: 1024px) 80px, 380px"
                  className="object-cover object-top"
                />
                <div className="hidden lg:block absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />
                <div className="hidden lg:block absolute bottom-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 font-mono text-xs text-white">
                    <MapPin size={12} aria-hidden="true" className="text-orange-400" />
                    <span>{aboutData.location}</span>
                  </span>
                </div>
              </div>

              <div className="flex-1 min-w-0 lg:p-4 lg:border-t lg:border-[var(--color-border)] lg:bg-[var(--color-bg-tertiary)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1.5 lg:gap-2">
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-[var(--color-text-primary)] truncate">
                    {aboutData.name}
                  </h3>
                  <p className="text-xs font-mono text-[var(--color-text-muted)] mt-0.5 truncate">
                    {aboutData.title}
                  </p>
                </div>
                <div className="flex items-center gap-3 lg:block shrink-0">
                  <span className="lg:hidden inline-flex items-center gap-1 text-[11px] font-mono text-[var(--color-text-muted)]">
                    <MapPin size={11} aria-hidden="true" className="text-[var(--color-accent)]" />
                    <span>{aboutData.location}</span>
                  </span>
                  <span className="text-xs font-mono text-[var(--color-accent)] shrink-0">
                    Class of 2026
                  </span>
                </div>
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
              <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
                Highlights
              </h3>
              <div className="flex flex-wrap gap-2">
                {aboutData.icpcProfileUrl && (
                  <a
                    href={aboutData.icpcProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-xs font-mono text-[var(--color-accent)] hover:border-[var(--color-border-hover)] transition-colors"
                  >
                    <Trophy size={14} aria-hidden="true" />
                    <span>ICPC Profile — 4× ECPC</span>
                  </a>
                )}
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
