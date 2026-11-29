"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { journeyMilestones } from "@/data/journey";
import { JourneyMilestone } from "@/types";
import { DiscoveryAcademyIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import {
  Compass,
  Trophy,
  Briefcase,
  GraduationCap,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Car,
} from "lucide-react";

const JourneyWorld = dynamic(() => import("./JourneyWorld"), {
  ssr: false,
  loading: () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="h-[680px] sm:h-[780px] rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex items-center justify-center font-mono text-xs text-[var(--color-text-muted)]">
        Loading interactive rover view...
      </div>
    </div>
  ),
});

export default function JourneyTimeline() {
  const [viewMode, setViewMode] = useState<"drive" | "cards">("cards");
  const [selectedCategory, setSelectedCategory] = useState<string>("work");
  const [selectedMilestone, setSelectedMilestone] = useState<JourneyMilestone | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const openModal = (milestone: JourneyMilestone) => {
    setSelectedMilestone(milestone);
    setActivePhotoIdx(0);
  };

  const closeModal = () => {
    setSelectedMilestone(null);
    setActivePhotoIdx(0);
  };

  const modalPhotos = selectedMilestone
    ? selectedMilestone.images && selectedMilestone.images.length > 0
      ? selectedMilestone.images
      : selectedMilestone.imageUrl
      ? [selectedMilestone.imageUrl]
      : []
    : [];

  useEffect(() => {
    if (!selectedMilestone) return;

    const handleModalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        e.stopPropagation();
        if (modalPhotos.length > 1) {
          setActivePhotoIdx((prev) => (prev + 1) % modalPhotos.length);
        } else {
          const currentIdx = journeyMilestones.findIndex(
            (m) => m.id === selectedMilestone.id
          );
          const nextIdx = (currentIdx + 1) % journeyMilestones.length;
          setSelectedMilestone(journeyMilestones[nextIdx]);
          setActivePhotoIdx(0);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        e.stopPropagation();
        if (modalPhotos.length > 1) {
          setActivePhotoIdx((prev) =>
            prev === 0 ? modalPhotos.length - 1 : prev - 1
          );
        } else {
          const currentIdx = journeyMilestones.findIndex(
            (m) => m.id === selectedMilestone.id
          );
          const prevIdx =
            currentIdx <= 0 ? journeyMilestones.length - 1 : currentIdx - 1;
          setSelectedMilestone(journeyMilestones[prevIdx]);
          setActivePhotoIdx(0);
        }
      }
    };

    window.addEventListener("keydown", handleModalKeyDown, { capture: true });
    return () => {
      window.removeEventListener("keydown", handleModalKeyDown, { capture: true });
    };
  }, [selectedMilestone, modalPhotos.length]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "education":
        return <GraduationCap size={15} aria-hidden="true" className="text-sky-600 dark:text-sky-400" />;
      case "achievement":
        return <Trophy size={15} aria-hidden="true" className="text-amber-600 dark:text-amber-400" />;
      case "work":
        return <Briefcase size={15} aria-hidden="true" className="text-[#c2410c] dark:text-orange-400" />;
      default:
        return <Compass size={15} aria-hidden="true" className="text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const categories = [
    { id: "work", label: "Work Experience", icon: Briefcase },
    { id: "all", label: "All Milestones", icon: Compass },
    { id: "achievement", label: "Competitions & Awards", icon: Trophy },
    { id: "education", label: "Education", icon: GraduationCap },
  ];

  const filteredMilestones =
    selectedCategory === "all"
      ? journeyMilestones
      : journeyMilestones.filter((m) => m.category === selectedCategory);

  return (
    <section
      id="journey"
      className="relative py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <SectionHeader
            index="03"
            label="Experience & Milestones"
            icon={Compass}
            title="Experience & Timeline"
            description="Work history, competitive programming milestones, and education. Switch to the interactive Rover view to browse milestones along a timeline."
            noMargin
          />

          {/* View Mode Switcher */}
          <LayoutGroup id="journey-view-mode">
            <div className="inline-flex items-center gap-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] p-1 rounded-xl self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  viewMode === "cards"
                    ? "text-white dark:text-zinc-950"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {viewMode === "cards" && (
                  <motion.span
                    layoutId="journey-view-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-[#c2410c] dark:bg-zinc-100"
                  />
                )}
                <LayoutGrid size={14} aria-hidden="true" className="relative z-10" />
                <span className="relative z-10">Cards ({journeyMilestones.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("drive")}
                className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  viewMode === "drive"
                    ? "text-white dark:text-zinc-950"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {viewMode === "drive" && (
                  <motion.span
                    layoutId="journey-view-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-[#c2410c] dark:bg-zinc-100"
                  />
                )}
                <Car size={14} aria-hidden="true" className="relative z-10" />
                <span className="relative z-10">Rover View</span>
              </button>
            </div>
          </LayoutGroup>
        </motion.div>

        {/* Category Filter Tabs */}
        {viewMode === "cards" && (
          <LayoutGroup id="journey-categories">
            <div className="mt-8 flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible no-scrollbar snap-x border-b border-[var(--color-border)] pb-4 -mx-1 px-1 sm:mx-0 sm:px-0">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const count =
                  cat.id === "all"
                    ? journeyMilestones.length
                    : journeyMilestones.filter((m) => m.category === cat.id).length;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`tactile-press shrink-0 snap-start relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? "border-transparent text-white dark:text-zinc-950"
                        : "bg-[var(--color-bg-secondary)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="journey-category-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                        className="absolute -inset-px rounded-lg bg-[#c2410c] dark:bg-zinc-100"
                      />
                    )}
                    <Icon size={13} aria-hidden="true" className="relative z-10" />
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={`relative z-10 px-1.5 py-0.5 rounded text-[10px] ${
                        isSelected
                          ? "bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                          : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        )}
      </div>

      {viewMode === "drive" ? (
        <div className="relative w-full">
          <JourneyWorld
            milestones={journeyMilestones}
            onInspectMilestone={openModal}
            isModalOpen={selectedMilestone !== null}
          />
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div
            className={`grid grid-cols-1 gap-5 ${
              filteredMilestones.length <= 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {filteredMilestones.map((m, mIdx) => {
              const isAiTrainer = m.id === "ai-trainer";
              const isDiscovery = m.id === "discovery-academy";

              return (
                <motion.article
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{ ...REVEAL_TRANSITION, delay: Math.min(mIdx * 0.04, 0.16) }}
                >
                  <SpotlightCard
                    className="h-full"
                    innerClassName="p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] shrink-0">
                            {getCategoryIcon(m.category)}
                          </span>
                          {isAiTrainer && (
                            <span className="px-2 py-1 rounded-md bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[11px] font-mono font-medium text-[var(--color-text-secondary)] truncate">
                              Outlier &amp; Alignerr
                            </span>
                          )}
                          {isDiscovery && (
                            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[11px] font-mono font-medium text-[var(--color-text-secondary)]">
                              <DiscoveryAcademyIcon className="w-4 h-4" variant="round" />
                              <span>Discovery</span>
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono font-semibold text-[var(--color-accent)] shrink-0">
                          {m.date}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[var(--color-text-primary)] mb-2">
                        {m.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed line-clamp-3 mb-4">
                        {m.description}
                      </p>
                    </div>

                    {m.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => openModal(m)}
                        aria-label={`Inspect photos for ${m.title}`}
                        className="group relative w-full h-40 rounded-lg overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-border-hover)] mt-2 bg-zinc-900/40 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <Image
                          src={m.imageUrl}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 90vw, 420px"
                          className={
                            isDiscovery
                              ? "object-contain p-3 bg-white group-hover:scale-[1.02] transition-transform duration-300"
                              : "object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          }
                        />
                        {m.images && m.images.length > 1 && (
                          <span className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/80 text-[11px] font-mono text-white flex items-center gap-1.5 border border-white/15">
                            <Images size={12} aria-hidden="true" />
                            <span>{m.images.length} photos</span>
                          </span>
                        )}
                      </button>
                    ) : (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {m.tags?.map((t, idx) => (
                          <span key={idx} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      )}

      {/* Multi-Photo Modal */}
      <AnimatePresence>
        {selectedMilestone && modalPhotos.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-6 select-none"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                    {selectedMilestone.title}
                  </h3>
                  <span className="text-xs font-mono text-[var(--color-text-muted)]">
                    {selectedMilestone.date} • Photo {activePhotoIdx + 1} of{" "}
                    {modalPhotos.length}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--color-bg-secondary)] text-[11px] font-mono text-[var(--color-text-muted)] border border-[var(--color-border)]">
                    ← → Arrows • ESC to close
                  </span>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close photo modal"
                    className="p-2 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[340px] sm:min-h-[480px] bg-black flex items-center justify-center overflow-hidden">
                <Image
                  src={modalPhotos[activePhotoIdx]}
                  alt={`${selectedMilestone.title} photo ${activePhotoIdx + 1}`}
                  fill
                  sizes="(max-width: 1200px) 100vw, 960px"
                  className="object-contain"
                />

                {modalPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoIdx((prev) =>
                          prev === 0 ? modalPhotos.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-colors"
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoIdx((prev) =>
                          (prev + 1) % modalPhotos.length
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 transition-colors"
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-4 border-t border-[var(--color-border)] bg-[var(--color-bg-tertiary)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2 max-w-xl">
                  {selectedMilestone.description}
                </p>

                {modalPhotos.length > 1 && (
                  <div className="flex items-center gap-2">
                    {modalPhotos.map((photo, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setActivePhotoIdx(i)}
                        aria-label={`View photo ${i + 1}`}
                        className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                          i === activePhotoIdx
                            ? "border-[var(--color-accent)]"
                            : "border-[var(--color-border)] opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={photo}
                          alt=""
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
