"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Globe,
  Orbit,
  Pause,
  Play,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useAudio } from "@/context/AudioContext";
import Image from "next/image";

const SHORT_LABELS: Record<string, string> = {
  "01": "FLEX ERM",
  "02": "VOKARI AI",
  "03": "ALCOKAB",
  "04": "TRF SCAN",
  "05": "INFINITY BYTE",
};

// Unique Mechanical Shutter-Boot + Slot-Roll + Hollow-Echo + Viewfinder Heading
// (Distinct from Hero float, About bob, Skills 3D tilt, Certs blur-type, Testimonials sine wave, Awards scramble, Contact laser-tracking)
const FeaturedProductionHeading: React.FC<{
  activeIndex: number;
  total: number;
  autoRotate: boolean;
}> = ({ activeIndex, total, autoRotate }) => {
  const headingRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [rollCycle, setRollCycle] = useState(0);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        } else {
          setInView(false);
          setLoadPct(0);
          setRollCycle(0);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Crisp 0% -> 100% reel boot loader on arrival
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1150;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setLoadPct(Math.round(eased * 100));
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView]);

  // Periodic mechanical departure-board slot-roll on "PRODUCTION"
  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      setRollCycle((c) => c + 1);
    }, 4800);
    return () => window.clearInterval(id);
  }, [inView]);

  const featuredChars = "FEATURED".split("");

  return (
    <div ref={headingRef} className="relative">
      {/* Live Reel Boot Telemetry Strip */}
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center gap-2 cut-corner-button border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.22em] text-primary uppercase shadow-[0_0_16px_var(--glow)]">
          <Orbit className="h-3.5 w-3.5 animate-spin-slow" />
          <span>03 // 3D ORBITAL SHOWCASE • {total} LIVE</span>
        </div>

        <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-primary/90 uppercase">
          <span className="tabular-nums">{loadPct < 100 ? `LOADING ${loadPct}%` : "REEL SYNCED 100%"}</span>
          <span className="relative h-[4px] w-20 overflow-hidden rounded-full bg-primary/20">
            <motion.span
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary-deep via-primary to-primary-light shadow-[0_0_10px_var(--primary)]"
              initial={{ width: "0%" }}
              animate={{ width: `${loadPct}%` }}
              transition={{ duration: 0.12, ease: "linear" }}
            />
          </span>
        </div>
      </div>

      {/* Main Kinetic Heading with Hollow Wireframe Echo + Shutter Curtain + Slot-Roll + Brackets */}
      <div className="relative inline-block">
        {/* Drifting Hollow Blueprint Wireframe Echo Behind Title */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [-6, 6, -6], y: [3, -2, 3], opacity: [0.18, 0.34, 0.18] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none select-none absolute -top-2 left-0.5 font-display font-black uppercase tracking-[0.03em] leading-[1.06] whitespace-nowrap"
          style={{
            fontSize: "clamp(2rem, 4.8vw, 3.5rem)",
            WebkitTextStroke: "1px var(--primary)",
            color: "transparent",
          }}
        >
          FEATURED
        </motion.div>

        <h2
          aria-label="FEATURED PRODUCTION WORK"
          className="relative z-10 font-display font-black uppercase tracking-[0.03em] leading-[1.06] flex flex-wrap items-center gap-x-3.5 gap-y-1 select-none"
          style={{
            fontSize: "clamp(2rem, 4.8vw, 3.5rem)",
            perspective: "900px",
          }}
        >
          {/* Word 1: FEATURED — Horizontal Shutter Reveal + Sequential Mechanical Slot-Roll */}
          <motion.span
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
            animate={
              inView
                ? { clipPath: "inset(0 0% 0 0)", opacity: 1 }
                : { clipPath: "inset(0 100% 0 0)", opacity: 0 }
            }
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex overflow-hidden py-0.5"
          >
            {featuredChars.map((ch, idx) => (
              <motion.span
                key={`feat-${idx}-${rollCycle}`}
                initial={
                  rollCycle === 0
                    ? { y: "105%", opacity: 0 }
                    : { y: "0%" }
                }
                animate={
                  !inView
                    ? { y: "105%", opacity: 0 }
                    : rollCycle === 0
                    ? { y: "0%", opacity: 1 }
                    : { y: ["0%", "-110%", "110%", "0%"], opacity: 1 }
                }
                transition={{
                  duration: rollCycle === 0 ? 0.55 : 0.65,
                  delay: rollCycle === 0 ? 0.08 + idx * 0.055 : idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-hud-text drop-shadow-[0_0_16px_var(--glow)]"
              >
                {ch}
              </motion.span>
            ))}
          </motion.span>

          {/* Word 2: PRODUCTION — Opposite-Side Curtain + Mechanical 3D Drum Flip */}
          <motion.span
            initial={{ clipPath: "inset(0 0 0 100%)", opacity: 0 }}
            animate={
              inView
                ? { clipPath: "inset(0 0 0 0%)", opacity: 1 }
                : { clipPath: "inset(0 0 0 100%)", opacity: 0 }
            }
            transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-flex overflow-hidden py-0.5"
          >
            <motion.span
              key={`prod-${rollCycle}`}
              initial={{ rotateX: rollCycle === 0 ? -90 : 0 }}
              animate={
                !inView
                  ? { rotateX: -90 }
                  : rollCycle === 0
                  ? { rotateX: 0 }
                  : { rotateX: [0, 90, -90, 0] }
              }
              transition={{
                duration: 0.72,
                delay: rollCycle === 0 ? 0.32 : 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: "preserve-3d", transformOrigin: "50% 50%" }}
              className="inline-block text-primary drop-shadow-[0_0_24px_var(--glow)]"
            >
              PRODUCTION
            </motion.span>
          </motion.span>

          {/* Word 3: WORK — Locked Inside Breathing Camera Viewfinder Brackets [ WORK ] */}
          <motion.span
            initial={{ opacity: 0, scale: 0.82 }}
            animate={
              inView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.82 }
            }
            transition={{ duration: 0.55, delay: 0.45, ease: "easeOut" }}
            className="inline-flex items-center gap-1.5"
          >
            <motion.span
              animate={{ x: [-4, 1, -4], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="font-mono font-light text-primary"
            >
              [
            </motion.span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-hud-text to-primary glow-text">
              WORK
            </span>
            <motion.span
              animate={{ x: [4, -1, 4], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="font-mono font-light text-primary"
            >
              ]
            </motion.span>
          </motion.span>
        </h2>
      </div>

      {/* Live Orbit Cycle Sync Rail (fills 0 -> 100% smoothly for each active project slide) */}
      <div className="relative mt-3 h-[3px] w-56 sm:w-96 overflow-hidden bg-primary/15 rounded-full">
        {autoRotate ? (
          <motion.div
            key={`orbit-bar-${activeIndex}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.8, ease: "linear" }}
            style={{ transformOrigin: "left" }}
            className="h-full w-full bg-gradient-to-r from-primary-deep via-primary to-primary-light shadow-[0_0_14px_var(--primary)]"
          />
        ) : (
          <div className="h-full w-1/3 rounded-full bg-primary/50" />
        )}
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const { projects } = portfolioData;
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartXRef = useRef<number | null>(null);
  const router = useRouter();
  const { playClick, playHover, playLaser } = useAudio();

  const activeProject = projects[activeIndex];

  const nextProject = () => {
    playClick();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevProject = () => {
    playClick();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const openProjectSpecs = (projectId: string) => {
    playLaser();
    router.push(`/project/${projectId}`);
  };

  // Continuous auto-orbit every 3.8s by default (never gets permanently stuck on hover!)
  useEffect(() => {
    if (!autoRotate || isDragging) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoRotate, isDragging, total]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartXRef.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextProject();
      else prevProject();
    }
  };

  // Compute orbital 3D position for each project around the cylinder ring
  const getOrbitalTransform = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const abs = Math.abs(diff);
    const angleDeg = diff * 62;
    const xPct = diff * 68;
    const zPx = -abs * 190;
    const scale = diff === 0 ? 1 : abs === 1 ? 0.76 : 0.56;
    const opacity = diff === 0 ? 1 : abs === 1 ? 0.58 : 0.16;
    const blur = diff === 0 ? "blur(0px)" : abs === 1 ? "blur(0.6px)" : "blur(2.5px)";

    return {
      isCurrent: diff === 0,
      diff,
      x: `${xPct}%`,
      z: zPx,
      rotateY: -angleDeg,
      scale,
      opacity,
      zIndex: 30 - abs * 10,
      filter: blur,
    };
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 lg:px-16 overflow-hidden"
    >
      {/* Ambient Radial Aura */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[620px] w-[960px] rounded-full bg-primary/10 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Unique Shutter-Boot / Slot-Roll / Viewfinder Title Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <FeaturedProductionHeading
            activeIndex={activeIndex}
            total={total}
            autoRotate={autoRotate}
          />

          {/* Orbit Controls */}
          <div className="flex items-center gap-2.5 self-start md:self-end">
            <button
              type="button"
              onClick={() => {
                playClick();
                setAutoRotate((v) => !v);
              }}
              onMouseEnter={playHover}
              className={`inline-flex items-center gap-1.5 cut-corner-button border px-3 py-2 font-mono text-[10px] font-bold tracking-widest uppercase transition-all ${
                autoRotate
                  ? "border-primary bg-primary/15 text-primary shadow-[0_0_12px_var(--glow)]"
                  : "border-primary/30 bg-bg-secondary/80 text-hud-muted hover:border-primary hover:text-primary"
              }`}
            >
              {autoRotate ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{autoRotate ? "ORBIT ON" : "ORBIT PAUSED"}</span>
            </button>
          </div>
        </div>

        {/* ── 3D REVOLVING HOLOGRAPHIC CYLINDER STAGE ── */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => setIsDragging(false)}
          onPointerLeave={() => setIsDragging(false)}
          className="relative flex flex-col items-center justify-center pt-4 pb-10 select-none cursor-grab active:cursor-grabbing"
          style={{ perspective: "1600px" }}
        >
          {/* Floating Left / Right Orbital Arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevProject();
            }}
            onMouseEnter={playHover}
            aria-label="Rotate to previous project"
            className="hidden sm:flex absolute left-0 md:left-2 top-1/2 -translate-y-1/2 z-40 h-12 w-12 items-center justify-center cut-corner-button border border-primary/50 bg-bg/85 text-primary backdrop-blur-md transition-all hover:bg-primary hover:text-bg hover:shadow-[0_0_24px_var(--glow)]"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextProject();
            }}
            onMouseEnter={playHover}
            aria-label="Rotate to next project"
            className="hidden sm:flex absolute right-0 md:right-2 top-1/2 -translate-y-1/2 z-40 h-12 w-12 items-center justify-center cut-corner-button border border-primary/50 bg-bg/85 text-primary backdrop-blur-md transition-all hover:bg-primary hover:text-bg hover:shadow-[0_0_24px_var(--glow)]"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* 3D Revolving Monolith Stage */}
          <div
            className="relative w-full h-[360px] sm:h-[420px] md:h-[460px] flex items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {projects.map((project, index) => {
              const t = getOrbitalTransform(index);

              return (
                <motion.div
                  key={project.id}
                  animate={{
                    x: t.x,
                    z: t.z,
                    rotateY: t.rotateY,
                    scale: t.scale,
                    opacity: t.opacity,
                    filter: t.filter,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 150,
                    damping: 22,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: t.zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (t.isCurrent) {
                      openProjectSpecs(project.id);
                    } else {
                      playClick();
                      setActiveIndex(index);
                    }
                  }}
                  data-cursor={t.isCurrent ? "view" : "select"}
                  className="absolute w-[90%] sm:w-[68%] md:w-[58%] max-w-[660px] aspect-[16/10] cursor-pointer"
                >
                  {/* Floating Holographic Glass Monitor */}
                  <div
                    className={`group relative h-full w-full overflow-hidden cut-corner-16 p-[1.5px] transition-all duration-500 ${
                      t.isCurrent
                        ? "bg-gradient-to-br from-primary-light via-primary to-primary-secondary shadow-[0_0_55px_var(--glow)]"
                        : "bg-gradient-to-br from-primary/35 via-primary/10 to-primary/25 shadow-[0_20px_40px_rgba(0,0,0,0.65)]"
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden cut-corner-16 bg-bg">
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(max-width: 768px) 90vw, 660px"
                        priority={index === 0}
                        className={`object-cover transition-transform duration-700 ${
                          t.isCurrent ? "group-hover:scale-105" : ""
                        }`}
                      />

                      {/* Sci-Fi Vignette + Scanlines */}
                      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-bg/40 opacity-85" />
                      <div className="absolute inset-0 scanlines opacity-25 pointer-events-none" />

                      {/* Animated Laser Scanner Beam on Active Monolith */}
                      {t.isCurrent && (
                        <motion.div
                          animate={{ y: ["-10%", "115%"] }}
                          transition={{
                            duration: 3.2,
                            repeat: Infinity,
                            ease: "linear",
                            repeatDelay: 0.6,
                          }}
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-transparent via-primary-light to-transparent shadow-[0_0_18px_var(--primary)]"
                        />
                      )}

                      {/* Top Monitor Telemetry Bar */}
                      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 cut-corner-button border border-primary/50 bg-bg/85 px-2.5 py-1 font-mono text-[10px] font-bold text-primary backdrop-blur-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                          {project.id} // LIVE
                        </span>

                        <span className="hidden sm:inline-block cut-corner-button border border-primary/35 bg-bg/85 px-2.5 py-1 font-mono text-[9.5px] text-hud-text backdrop-blur-md">
                          {project.category} • {project.year}
                        </span>
                      </div>

                      {/* Oversized Watermark Number */}
                      <span className="pointer-events-none absolute bottom-12 right-5 font-display text-6xl sm:text-8xl font-black text-primary/20 leading-none select-none">
                        {project.id}
                      </span>

                      {/* Bottom Overlay Title inside Hologram Screen */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="font-mono text-[10px] text-primary/90 tracking-widest uppercase mb-1 flex items-center gap-1.5">
                          <Globe className="h-3 w-3" />
                          <span className="truncate">
                            {project.liveLink.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                          </span>
                        </div>
                        <h3 className="font-display text-lg sm:text-2xl font-black text-hud-text tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                          {project.name}
                        </h3>
                      </div>

                      {/* Center Hover CTA on Active Monitor */}
                      {t.isCurrent && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-bg/40 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
                          <span className="inline-flex items-center gap-2 cut-corner-button bg-primary px-5 py-2.5 font-display text-xs font-bold text-bg shadow-[0_0_30px_var(--glow)]">
                            OPEN PROJECT SPECS
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ── 3D HOLOGRAPHIC ROTATING FLOOR RING ── */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative -mt-8 h-24 w-full max-w-[760px] flex items-center justify-center overflow-visible"
            style={{ perspective: "600px" }}
          >
            <div
              className="relative h-56 w-56 sm:h-72 sm:w-72 rounded-full border border-primary/40 shadow-[0_0_60px_var(--glow)]"
              style={{ transform: "rotateX(76deg)" }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/50"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 rounded-full border border-primary-light/40"
              />
              <div className="absolute inset-12 rounded-full bg-primary/15 blur-xl" />
            </div>
          </div>
        </div>

        {/* ── ACTIVE PROJECT SPOTLIGHT DOCK (No Heavy Cards!) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-4xl border-t border-b border-primary/25 bg-bg-secondary/45 px-5 sm:px-8 py-6 backdrop-blur-xl"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-primary uppercase tracking-widest mb-1.5">
                  <span>{activeProject.metrics}</span>
                  <span className="text-hud-muted">//</span>
                  <span className="text-hud-muted">{activeProject.role}</span>
                </div>
                <p className="text-sm text-hud-muted leading-relaxed">
                  {activeProject.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="cut-corner-button border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Actions */}
              <div className="flex flex-row md:flex-col items-stretch gap-2.5 shrink-0">
                <a
                  href={activeProject.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playLaser()}
                  onMouseEnter={playHover}
                  className="inline-flex items-center justify-center gap-2 cut-corner-button bg-primary px-5 py-2.5 font-mono text-xs font-bold text-bg transition-all hover:bg-primary-light hover:shadow-[0_0_20px_var(--glow)] whitespace-nowrap"
                >
                  <span>LAUNCH LIVE</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => openProjectSpecs(activeProject.id)}
                  onMouseEnter={playHover}
                  className="inline-flex items-center justify-center gap-2 cut-corner-button border border-primary/50 bg-bg px-5 py-2.5 font-mono text-xs font-bold text-primary transition-all hover:bg-primary/15 whitespace-nowrap"
                >
                  <span>FULL SPECS</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {activeProject.githubLink && (
                  <a
                    href={activeProject.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={playHover}
                    className="inline-flex items-center justify-center gap-2 cut-corner-button border border-primary/30 bg-bg px-5 py-2 font-mono text-[11px] text-hud-muted transition-all hover:border-primary hover:text-primary whitespace-nowrap"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>CODE</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── 4-NODE ORBITAL SELECTOR DOCK ── */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {projects.map((p, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  playClick();
                  setActiveIndex(idx);
                }}
                onMouseEnter={playHover}
                className={`group relative flex items-center gap-2 cut-corner-button border px-4 py-2 font-mono text-[11px] font-bold tracking-wider transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-bg shadow-[0_0_20px_var(--glow)] scale-105"
                    : "border-primary/25 bg-bg-secondary/75 text-hud-muted hover:border-primary/60 hover:text-hud-text"
                }`}
              >
                <span className={isActive ? "text-bg/80" : "text-primary/70"}>
                  {p.id}
                </span>
                <span>{SHORT_LABELS[p.id] || p.name.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

