"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { achievementPhotos } from "@/data/gallery";
import { AchievementPhoto } from "@/types";
import { formatDate } from "@/lib/utils";
import { Trophy, X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export default function AchievementsGallery() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Moments" },
    { id: "competition", label: "Competitions & ECPC" },
    { id: "college", label: "Graduation & College" },
  ];

  const filteredPhotos =
    selectedCategory === "all"
      ? achievementPhotos
      : achievementPhotos.filter((p) => p.category === selectedCategory);

  const rowOne = filteredPhotos.slice(0, Math.ceil(filteredPhotos.length / 2));
  const rowTwo = filteredPhotos.slice(Math.ceil(filteredPhotos.length / 2));

  const openModal = (photo: AchievementPhoto) => {
    const idx = filteredPhotos.findIndex((p) => p.id === photo.id);
    setSelectedPhotoIndex(idx !== -1 ? idx : 0);
  };

  const closeModal = () => setSelectedPhotoIndex(null);

  const prevPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) =>
      prev! > 0 ? prev! - 1 : filteredPhotos.length - 1
    );
  };

  const nextPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((prev) =>
      prev! < filteredPhotos.length - 1 ? prev! + 1 : 0
    );
  };

  const activePhoto =
    selectedPhotoIndex !== null ? filteredPhotos[selectedPhotoIndex] : null;

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const isDialogOpen = selectedPhotoIndex !== null;

  useEffect(() => {
    if (!isDialogOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    restoreFocusRef.current = previouslyFocused;

    const focusFrame = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setSelectedPhotoIndex(null);
        return;
      }
      if (e.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown, true);
      restoreFocusRef.current?.focus?.();
    };
  }, [isDialogOpen]);

  return (
    <section id="gallery" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="section-label">
              <Trophy size={13} aria-hidden="true" />
              <span>Competitions &amp; Milestones</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)]">
              Achievements &amp; Highlights
            </h2>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-2 max-w-xl">
              Moments from ECPC contests, coding challenges, and graduation day.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-[var(--color-accent-solid)] text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative space-y-6 select-none">
        <div className="absolute left-0 inset-y-0 w-20 sm:w-32 bg-gradient-to-r from-[var(--color-bg-primary)] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-20 sm:w-32 bg-gradient-to-l from-[var(--color-bg-primary)] to-transparent z-20 pointer-events-none" />

        <MarqueeRow photos={rowOne} onPhotoClick={openModal} direction="left" />
        <MarqueeRow
          photos={rowTwo.length > 0 ? rowTwo : rowOne}
          onPhotoClick={openModal}
          direction="right"
        />
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${activePhoto.caption || activePhoto.alt} — photo ${selectedPhotoIndex! + 1} of ${filteredPhotos.length}`}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--color-accent)]">
                    {selectedPhotoIndex! + 1} / {filteredPhotos.length}
                  </span>
                  {activePhoto.date && (
                    <span className="text-xs text-[var(--color-text-muted)] font-mono">
                      • {formatDate(activePhoto.date)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label="Previous photo"
                    className="inline-flex items-center justify-center w-11 h-11 -m-2 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Next photo"
                    className="inline-flex items-center justify-center w-11 h-11 -m-2 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeModal}
                    aria-label="Close modal"
                    className="inline-flex items-center justify-center w-11 h-11 -m-2 rounded-lg border border-[var(--color-border)] hover:border-red-500/50 text-[var(--color-text-secondary)] hover:text-red-400 transition-colors ml-2"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 min-h-[340px] sm:min-h-[480px] w-full bg-black flex items-center justify-center p-2">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="p-5 border-t border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                <h4 className="text-base font-bold text-[var(--color-text-primary)]">
                  {activePhoto.caption || activePhoto.alt}
                </h4>
                {activePhoto.category && (
                  <span className="inline-block mt-1 text-xs font-mono uppercase tracking-wider text-[var(--color-accent)]">
                    {activePhoto.category}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface MarqueeRowProps {
  photos: AchievementPhoto[];
  onPhotoClick: (photo: AchievementPhoto) => void;
  direction?: "left" | "right";
}

function MarqueeRow({ photos, onPhotoClick, direction = "left" }: MarqueeRowProps) {
  const repeated = [...photos, ...photos, ...photos];

  return (
    <div className="flex overflow-hidden py-2">
      <motion.div
        className="flex gap-4 sm:gap-6 shrink-0"
        animate={{
          x: direction === "left" ? ["0%", "-33.333%"] : ["-33.333%", "0%"],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {repeated.map((photo, i) => (
          <button
            type="button"
            key={`${photo.id}-${i}`}
            onClick={() => onPhotoClick(photo)}
            aria-label={`View ${photo.caption || photo.alt}`}
            className="group relative h-56 sm:h-64 w-72 sm:w-80 shrink-0 rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-secondary)] cursor-pointer transition-colors hover:border-[var(--color-border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-primary)] text-left"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 288px, 320px"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/70 text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 size={14} aria-hidden="true" />
            </div>

            <div className="absolute bottom-0 inset-x-0 p-4">
              {photo.date && (
                <span className="text-[11px] font-mono text-orange-300 font-semibold block mb-0.5">
                  {formatDate(photo.date)}
                </span>
              )}
              <span className="text-sm font-bold text-white line-clamp-1 block">
                {photo.caption || photo.alt}
              </span>
            </div>
          </button>
        ))}
      </motion.div>
    </div>
  );
}
