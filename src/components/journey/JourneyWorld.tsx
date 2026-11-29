"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { JourneyMilestone } from "@/types";
import TopDownCar from "./TopDownCar";
import { DiscoveryAcademyIcon } from "@/components/ui/BrandIcons";
import CelestialSphere from "@/components/ui/CelestialSphere";
import { useCurrentTheme } from "@/hooks/useCurrentTheme";
import {
  Trophy,
  Briefcase,
  GraduationCap,
  Compass,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Play,
  Images,
  Maximize2,
  ChevronRight,
  ChevronLeft,
  Sun,
} from "lucide-react";

interface JourneyWorldProps {
  milestones: JourneyMilestone[];
  onInspectMilestone: (milestone: JourneyMilestone) => void;
  isModalOpen?: boolean;
}

const STATION_START_X = 420;
const STATION_GAP = 780;
const ROAD_MIN_Y = 370;
const ROAD_MAX_Y = 740;
const MAX_SPEED = 500;

export default function JourneyWorld({
  milestones,
  onInspectMilestone,
  isModalOpen = false,
}: JourneyWorldProps) {
  const currentTheme = useCurrentTheme();
  const isSunWorld = currentTheme === "light";
  const totalWorldWidth = STATION_START_X + milestones.length * STATION_GAP + 500;

  const [carX, setCarX] = useState(STATION_START_X);
  const [carY, setCarY] = useState(580);
  const [cameraX, setCameraX] = useState(0);
  const [carAngle, setCarAngle] = useState(0);
  const [isDriving, setIsDriving] = useState(false);
  const [speedKmh, setSpeedKmh] = useState(0);
  const [autoCruise, setAutoCruise] = useState(false);
  const [activeStationIdx, setActiveStationIdx] = useState(0);
  const [focusedMilestone, setFocusedMilestone] = useState<JourneyMilestone | null>(
    milestones[0] || null
  );

  const carPhysics = useRef({
    x: STATION_START_X,
    y: 580,
    camX: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    targetAngle: 0,
    targetX: null as number | null,
    isDriving: false,
    autoCruiseActive: false,
    autoCruiseTimer: null as NodeJS.Timeout | null,
  });

  const focusedMilestoneRef = useRef<JourneyMilestone | null>(milestones[0] || null);
  const activeStationIdxRef = useRef<number>(0);
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const animFrameRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportWidthRef = useRef(1200);

  useEffect(() => {
    focusedMilestoneRef.current = focusedMilestone;
  }, [focusedMilestone]);

  useEffect(() => {
    activeStationIdxRef.current = activeStationIdx;
  }, [activeStationIdx]);

  useEffect(() => {
    carPhysics.current.autoCruiseActive = autoCruise;
  }, [autoCruise]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        viewportWidthRef.current = containerRef.current.clientWidth;
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const getStationX = (index: number) => STATION_START_X + index * STATION_GAP;

  const driveToStation = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(milestones.length - 1, index));
      const targetX = getStationX(clamped);
      carPhysics.current.targetX = targetX;
      carPhysics.current.isDriving = true;
      setActiveStationIdx(clamped);
    },
    [milestones.length]
  );

  const calculateProximity = useCallback(
    (x: number, y: number) => {
      let closestIdx = -1;
      let minDistance = Infinity;

      for (let i = 0; i < milestones.length; i++) {
        const sx = getStationX(i);
        const dx = Math.abs(x - sx);
        if (dx < minDistance) {
          minDistance = dx;
          closestIdx = i;
        }
      }

      const isNearCurb = y <= 540;
      const isHorizontallyAligned = minDistance < 210;
      const isStationNear =
        (isNearCurb && isHorizontallyAligned) ||
        (carPhysics.current.autoCruiseActive && minDistance < 120);

      if (isStationNear && closestIdx !== -1) {
        if (activeStationIdxRef.current !== closestIdx) {
          setActiveStationIdx(closestIdx);
        }
        if (focusedMilestoneRef.current?.id !== milestones[closestIdx].id) {
          setFocusedMilestone(milestones[closestIdx]);
        }
      } else if (focusedMilestoneRef.current !== null) {
        setFocusedMilestone(null);
      }
    },
    [milestones]
  );

  useEffect(() => {
    let lastTime = performance.now();
    const physics = carPhysics.current;

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      const p = physics;
      const keys = keysPressed.current;

      let ax = 0;
      let ay = 0;
      if (keys["ArrowRight"] || keys["d"] || keys["D"]) ax += 1;
      if (keys["ArrowLeft"] || keys["a"] || keys["A"]) ax -= 1;
      if (keys["ArrowUp"] || keys["w"] || keys["W"]) ay -= 1;
      if (keys["ArrowDown"] || keys["s"] || keys["S"]) ay += 1;

      if (ax !== 0 || ay !== 0) {
        p.targetX = null;
        if (p.autoCruiseActive) {
          setAutoCruise(false);
          p.autoCruiseActive = false;
        }

        const accel = 1200 * dt;
        p.vx += ax * accel;
        p.vy += ay * accel;

        const currentSpeed = Math.hypot(p.vx, p.vy);
        if (currentSpeed > MAX_SPEED) {
          p.vx = (p.vx / currentSpeed) * MAX_SPEED;
          p.vy = (p.vy / currentSpeed) * MAX_SPEED;
        }

        p.targetAngle = (Math.atan2(p.vy, p.vx) * 180) / Math.PI;
        p.isDriving = true;
      } else if (p.targetX !== null) {
        const dx = p.targetX - p.x;
        const dist = Math.abs(dx);

        if (dist <= 4) {
          p.x = p.targetX;
          p.vx = 0;
          p.vy = 0;
          p.targetX = null;
          p.isDriving = false;

          if (p.autoCruiseActive) {
            if (p.autoCruiseTimer) clearTimeout(p.autoCruiseTimer);
            p.autoCruiseTimer = setTimeout(() => {
              if (physics.autoCruiseActive) {
                const nextIdx = (activeStationIdxRef.current + 1) % milestones.length;
                driveToStation(nextIdx);
              }
            }, 2600);
          }
        } else {
          const dir = Math.sign(dx);
          const desiredSpeed = dir * Math.min(MAX_SPEED, Math.max(120, dist * 3.2));
          p.vx += (desiredSpeed - p.vx) * Math.min(1, 10 * dt);
          p.vy += (540 - p.y) * Math.min(1, 6 * dt);

          p.targetAngle = dir > 0 ? 0 : 180;
          p.isDriving = true;
        }
      } else {
        p.vx *= Math.pow(0.04, dt);
        p.vy *= Math.pow(0.04, dt);
        if (Math.hypot(p.vx, p.vy) < 3) {
          p.vx = 0;
          p.vy = 0;
          p.isDriving = false;
        }
      }

      let angleDiff = ((p.targetAngle - p.angle + 180) % 360) - 180;
      if (angleDiff < -180) angleDiff += 360;
      p.angle += angleDiff * Math.min(1, 14 * dt);

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      p.x = Math.max(140, Math.min(totalWorldWidth - 160, p.x));
      p.y = Math.max(ROAD_MIN_Y, Math.min(ROAD_MAX_Y, p.y));

      const vpWidth = viewportWidthRef.current;
      const maxScroll = Math.max(0, totalWorldWidth - vpWidth);
      const idealCamX = Math.max(0, Math.min(maxScroll, p.x - vpWidth / 2));
      p.camX += (idealCamX - p.camX) * Math.min(1, 10 * dt);
      setCameraX(Math.round(p.camX));

      calculateProximity(p.x, p.y);

      setCarX(p.x);
      setCarY(p.y);
      setCarAngle(p.angle);
      setIsDriving(p.isDriving);
      setSpeedKmh(Math.round(Math.hypot(p.vx, p.vy) * 0.28));

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (physics.autoCruiseTimer) clearTimeout(physics.autoCruiseTimer);
    };
  }, [calculateProximity, driveToStation, milestones.length, totalWorldWidth]);

  useEffect(() => {
    keysPressed.current = {};
    if (isModalOpen) {
      carPhysics.current.vx = 0;
      carPhysics.current.vy = 0;
      carPhysics.current.isDriving = false;
    } else {
      containerRef.current?.focus();
    }
  }, [isModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;

      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (
        target?.closest("#arcade") !== null ||
        document.getElementById("arcade")?.matches(":hover") ||
        document.activeElement?.closest("#arcade") !== null
      ) {
        return;
      }

      const key = e.key;
      const isNavKey = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "w",
        "a",
        "s",
        "d",
        "W",
        "A",
        "S",
        "D",
      ].includes(key);

      if (isNavKey || key === " ") {
        e.preventDefault();
        e.stopPropagation();
      }

      if (key === " ") {
        const milestoneTarget =
          focusedMilestoneRef.current || milestones[activeStationIdxRef.current];
        if (milestoneTarget) {
          keysPressed.current = {};
          carPhysics.current.vx = 0;
          carPhysics.current.vy = 0;
          carPhysics.current.isDriving = false;
          onInspectMilestone(milestoneTarget);
        }
      } else if (isNavKey) {
        keysPressed.current[key] = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (isModalOpen) {
        keysPressed.current = {};
        return;
      }
      delete keysPressed.current[e.key];
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [onInspectMilestone, isModalOpen, milestones]);

  const toggleAutoCruise = () => {
    if (autoCruise) {
      setAutoCruise(false);
      carPhysics.current.autoCruiseActive = false;
      carPhysics.current.targetX = null;
    } else {
      setAutoCruise(true);
      carPhysics.current.autoCruiseActive = true;
      const nextIdx = (activeStationIdxRef.current + 1) % milestones.length;
      driveToStation(nextIdx);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "education":
        return <GraduationCap size={16} aria-hidden="true" className="text-sky-400" />;
      case "achievement":
        return <Trophy size={16} aria-hidden="true" className="text-amber-400" />;
      case "work":
        return <Briefcase size={16} aria-hidden="true" className="text-orange-400" />;
      default:
        return <Compass size={16} aria-hidden="true" className="text-emerald-400" />;
    }
  };

  const effectiveDriving = isDriving && !isModalOpen;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onMouseLeave={() => {
        keysPressed.current = {};
      }}
      className="relative w-full h-[680px] sm:h-[780px] overflow-hidden select-none outline-none touch-pan-y border-y border-[var(--color-border)]"
    >
      {/* Top Floating HUD */}
      <div className="absolute top-5 left-5 right-5 z-40 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="flex items-center gap-3 p-2.5 px-4 rounded-xl bg-[var(--color-bg-secondary)]/95 border border-[var(--color-border)] shadow-md pointer-events-auto">
          <div className="flex items-center gap-2 font-mono text-xs">
            {isSunWorld && <Sun size={14} aria-hidden="true" className="text-amber-600" />}
            <span className="text-[var(--color-text-muted)]">SPEED:</span>
            <strong className="text-[var(--color-text-primary)] text-sm">{speedKmh}</strong>
            <span className="text-[11px] text-[var(--color-accent)] font-semibold">KM/H</span>
          </div>

          <div className="h-4 w-px bg-[var(--color-border)]" />

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-[var(--color-text-muted)]">STOP:</span>
            <strong className="text-[var(--color-accent)] text-sm">
              {activeStationIdx + 1} / {milestones.length}
            </strong>
          </div>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => driveToStation(activeStationIdx - 1)}
            disabled={activeStationIdx === 0}
            aria-label="Previous milestone"
            className="p-2.5 rounded-xl bg-[var(--color-bg-secondary)]/95 border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] disabled:opacity-35 transition-colors shadow-sm"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleAutoCruise}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold transition-colors border shadow-sm ${
              autoCruise
                ? "bg-[#c2410c] text-white border-[#c2410c]"
                : "bg-[var(--color-bg-secondary)]/95 border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)]"
            }`}
          >
            <Play size={13} aria-hidden="true" />
            <span>{autoCruise ? "Auto-Cruise Active" : "Auto-Cruise"}</span>
          </button>

          <button
            type="button"
            onClick={() => driveToStation(activeStationIdx + 1)}
            disabled={activeStationIdx === milestones.length - 1}
            aria-label="Next milestone"
            className="p-2.5 rounded-xl bg-[var(--color-bg-secondary)]/95 border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] disabled:opacity-35 transition-colors shadow-sm"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* World Canvas */}
      <div
        className="absolute top-0 bottom-0 left-0 h-full will-change-transform"
        style={{
          width: `${totalWorldWidth}px`,
          transform: `translateX(-${cameraX}px)`,
        }}
      >
        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            isSunWorld ? "bg-[#fafaf9]" : "bg-[#09090b]"
          }`}
        >
          <div
            className="absolute top-8 left-[22%] pointer-events-none z-10 will-change-transform"
            style={{ transform: `translateX(${cameraX * 0.2}px)` }}
          >
            <CelestialSphere
              size={150}
              forceVariant={isSunWorld ? "sun" : "moon"}
              showRays={false}
            />
          </div>
        </div>

        {milestones.map((milestone, idx) => {
          const sx = getStationX(idx);
          const isNear = focusedMilestone?.id === milestone.id;

          return (
            <div
              key={milestone.id}
              style={{
                left: `${sx}px`,
                top: "85px",
                opacity: isNear ? 1 : 0.85,
                transform: `scale(${isNear ? 1.02 : 0.98})`,
                transition: "opacity 0.2s ease-out, transform 0.2s ease-out",
              }}
              className="absolute -translate-x-1/2 w-[300px] sm:w-[340px] z-20 flex flex-col items-center select-none"
            >
              <div
                onClick={() => onInspectMilestone(milestone)}
                className={`relative w-full rounded-xl bg-[var(--color-bg-secondary)] p-4 sm:p-5 border cursor-pointer transition-colors shadow-md ${
                  isNear
                    ? "border-[var(--color-accent)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-xs font-mono font-semibold text-[var(--color-text-primary)]">
                      {getCategoryIcon(milestone.category)}
                      <span>{milestone.date}</span>
                    </div>
                    {milestone.id === "discovery-academy" && (
                      <DiscoveryAcademyIcon className="w-5 h-5" variant="round" />
                    )}
                  </div>
                  <span className="text-xs font-mono text-[var(--color-text-muted)]">
                    #{idx + 1}
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-bold text-[var(--color-text-primary)] line-clamp-1 mb-1.5">
                  {milestone.title}
                </h4>

                <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed mb-4">
                  {milestone.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border)]">
                  {milestone.imageUrl ? (
                    <div className="relative w-18 h-11 rounded-md overflow-hidden border border-[var(--color-border)]">
                      <Image
                        src={milestone.imageUrl}
                        alt={milestone.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                      {milestone.images && milestone.images.length > 1 && (
                        <div className="absolute bottom-0.5 right-0.5 px-1 rounded bg-black/80 text-[9px] font-mono text-white flex items-center gap-0.5">
                          <Images size={9} aria-hidden="true" />
                          <span>{milestone.images.length}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {milestone.tags?.slice(0, 3).map((tag) => (
                        <span key={tag} className="tech-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white font-mono text-xs font-semibold transition-colors"
                  >
                    <span>Inspect</span>
                    <Maximize2 size={11} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="w-1.5 h-12 bg-zinc-700 mt-1 rounded-full" />
              <div
                className="w-12 h-2.5 rounded-full -mt-0.5"
                style={{
                  backgroundColor: isNear ? "#c2410c" : "#3f3f46",
                }}
              />
            </div>
          );
        })}

        {/* Ground Track */}
        <div
          style={{
            top: `${ROAD_MIN_Y - 40}px`,
            bottom: "0px",
          }}
          className={`absolute left-0 right-0 border-t-2 transition-colors duration-300 ${
            isSunWorld
              ? "bg-stone-100 border-stone-300"
              : "bg-[#121215] border-zinc-800"
          }`}
        >
          <div
            className="absolute top-48 left-0 right-0 h-1 opacity-70"
            style={{
              backgroundImage: isSunWorld
                ? "repeating-linear-gradient(to right, #c2410c 0px, #c2410c 40px, transparent 40px, transparent 84px)"
                : "repeating-linear-gradient(to right, #52525b 0px, #52525b 40px, transparent 40px, transparent 84px)",
            }}
          />

          {milestones.map((m, i) => (
            <div
              key={m.id}
              style={{ left: `${getStationX(i) - 60}px` }}
              className="absolute top-36 font-mono text-xs font-semibold tracking-wider uppercase text-[var(--color-text-muted)] pointer-events-none select-none"
            >
              Milestone {i + 1} · {m.date}
            </div>
          ))}
        </div>

        {/* Rover */}
        <div
          style={{
            left: `${carX}px`,
            top: `${carY}px`,
            transform: `translate(-50%, -50%) rotate(${carAngle - 90}deg) scale(0.85)`,
          }}
          className="absolute z-30 pointer-events-none will-change-transform"
        >
          <TopDownCar
            isDriving={effectiveDriving}
            forceTheme={isSunWorld ? "light" : "dark"}
          />
        </div>

        {focusedMilestone && (
          <div
            style={{
              left: `${carX}px`,
              top: `${carY - 72}px`,
            }}
            className="absolute -translate-x-1/2 z-40 pointer-events-auto"
          >
            <button
              type="button"
              onClick={() => onInspectMilestone(focusedMilestone)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white font-mono text-xs font-semibold shadow-md cursor-pointer transition-colors"
            >
              <span>[SPACE] Inspect {focusedMilestone.date}</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom Controls Legend & Mobile Touch D-Pad */}
      <div className="absolute bottom-5 left-5 right-5 z-40 flex items-center justify-between gap-4 pointer-events-none">
        <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--color-bg-secondary)]/95 border border-[var(--color-border)] text-xs font-mono text-[var(--color-text-secondary)] shadow-sm">
          <span>Drive: WASD / Arrows</span>
          <span>•</span>
          <span>Inspect: SPACE</span>
        </div>

        <div className="flex sm:hidden items-center gap-2 pointer-events-auto bg-[var(--color-bg-secondary)]/95 p-2 rounded-xl border border-[var(--color-border)] shadow-lg">
          <button
            type="button"
            aria-label="Drive left"
            onTouchStart={() => (keysPressed.current["ArrowLeft"] = true)}
            onTouchEnd={() => delete keysPressed.current["ArrowLeft"]}
            onMouseDown={() => (keysPressed.current["ArrowLeft"] = true)}
            onMouseUp={() => delete keysPressed.current["ArrowLeft"]}
            className="p-2.5 rounded-lg bg-zinc-800 text-white active:bg-[#c2410c] transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <div className="flex flex-col gap-1">
            <button
              type="button"
              aria-label="Drive up"
              onTouchStart={() => (keysPressed.current["ArrowUp"] = true)}
              onTouchEnd={() => delete keysPressed.current["ArrowUp"]}
              onMouseDown={() => (keysPressed.current["ArrowUp"] = true)}
              onMouseUp={() => delete keysPressed.current["ArrowUp"]}
              className="p-2 rounded-lg bg-zinc-800 text-white active:bg-[#c2410c] transition-colors"
            >
              <ArrowUp size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Drive down"
              onTouchStart={() => (keysPressed.current["ArrowDown"] = true)}
              onTouchEnd={() => delete keysPressed.current["ArrowDown"]}
              onMouseDown={() => (keysPressed.current["ArrowDown"] = true)}
              onMouseUp={() => delete keysPressed.current["ArrowDown"]}
              className="p-2 rounded-lg bg-zinc-800 text-white active:bg-[#c2410c] transition-colors"
            >
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            aria-label="Drive right"
            onTouchStart={() => (keysPressed.current["ArrowRight"] = true)}
            onTouchEnd={() => delete keysPressed.current["ArrowRight"]}
            onMouseDown={() => (keysPressed.current["ArrowRight"] = true)}
            onMouseUp={() => delete keysPressed.current["ArrowRight"]}
            className="p-2.5 rounded-lg bg-zinc-800 text-white active:bg-[#c2410c] transition-colors"
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
