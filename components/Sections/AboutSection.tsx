"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Box, Download, Expand, ExternalLink, X } from "lucide-react";
import { AboutModelViewer } from "@/components/3D/AboutModelViewer";
import { portfolioData } from "@/data/portfolioData";
import { useAudio } from "@/context/AudioContext";

// Subtle twinkling highlight word inside description prose
const GlowWord: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => (
  <motion.span
    animate={{
      color: ["var(--primary)", "var(--light)", "#ffffff", "var(--primary)"],
      textShadow: [
        "0 0 0px transparent",
        "0 0 10px var(--glow)",
        "0 0 16px var(--primary)",
        "0 0 0px transparent",
      ],
    }}
    transition={{
      duration: 3.4,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
    className="font-semibold inline-block"
  >
    {children}
  </motion.span>
);

export const AboutSection: React.FC = () => {
  const { aboutMe } = portfolioData;
  const { playClick, playHover, playLaser } = useAudio();
  const [imageOpen, setImageOpen] = useState(false);
  const [archOpen, setArchOpen] = useState(false);

  const avatarSrc =
    aboutMe.avatar || `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/profile.png`;

  const handleScrollTo = (id: string) => {
    playClick();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!imageOpen && !archOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setImageOpen(false);
        setArchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [imageOpen, archOpen]);

  const satellites = [
    { label: "8.82 CGPA", pos: "-top-2 left-2 sm:left-0", delay: 0 },
    { label: "5+ LIVE", pos: "top-12 -right-2 sm:-right-4", delay: 0.7 },
    { label: "3 INTERNSHIPS", pos: "bottom-16 -left-3 sm:-left-6", delay: 1.4 },
    { label: "95.8% 12TH", pos: "-bottom-2 right-4 sm:right-2", delay: 2.1 },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient Radial Aura Behind Portrait */}
      <div className="pointer-events-none absolute top-40 left-1/4 -translate-x-1/2 h-[480px] w-[480px] rounded-full bg-primary/12 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ── LIVE CONTINUOUS 3D KINETIC HEADING (NO STATIC TITLE!) ── */}
        <div
          className="mb-16 flex flex-col items-start"
          style={{ perspective: "900px" }}
        >
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.28em] text-primary uppercase">
            <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
            <span>01 // IDENTITY MATRIX</span>
          </div>

          <h2
            aria-label="ABOUT THE ARCHITECT"
            className="font-display font-black uppercase leading-[0.98] tracking-[0.03em] select-none"
            style={{ fontSize: "clamp(2.3rem, 5.6vw, 4.4rem)" }}
          >
            {/* Top Words Gently Drifting */}
            <span className="inline-flex items-center gap-4 text-hud-text">
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block"
              >
                ABOUT
              </motion.span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
                className="inline-block text-primary/70 font-light"
              >
                THE
              </motion.span>
            </span>

            <br />

            {/* ARCHITECT — Continuous 3D Tilting + Expanding Laser Line */}
            <motion.span
              animate={{
                rotateY: [-4, 4, -4],
                letterSpacing: ["0.03em", "0.08em", "0.03em"],
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              style={{
                display: "inline-block",
                transformStyle: "preserve-3d",
                textShadow:
                  "0 1px 0 var(--primary-deep, var(--deep)), 0 2px 0 var(--primary-deep, var(--deep)), 0 12px 32px var(--glow)",
              }}
              className="text-primary"
            >
              ARCHITECT
            </motion.span>
          </h2>

          {/* Sweeping Horizon Ruler */}
          <div className="relative mt-4 h-[2px] w-56 sm:w-96 overflow-hidden bg-primary/20 rounded-full">
            <motion.div
              animate={{ x: ["-100%", "240%"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-1/2 bg-gradient-to-r from-transparent via-primary-light to-transparent shadow-[0_0_14px_var(--primary)]"
            />
          </div>
        </div>

        {/* ── OPEN-SPACE 3D IDENTITY STAGE (ZERO BOXES!) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* LEFT: Floating 3D Holographic Portrait Portal (NO Box!) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]"
            >
              {/* Outer Rotating Dashed Energy Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-5 sm:-inset-7 rounded-full border border-dashed border-primary/45"
              />

              {/* Counter-Rotating Inner Glow Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-2 rounded-full border-2 border-transparent border-t-primary border-b-primary/50 shadow-[0_0_40px_var(--glow)]"
              />

              {/* Clickable Circular 3D Portrait Orb */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  playClick();
                  setImageOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    playClick();
                    setImageOpen(true);
                  }
                }}
                onMouseEnter={playHover}
                title="Click to view full portrait"
                className="group relative h-full w-full rounded-full overflow-hidden border-2 border-primary/70 shadow-[0_0_55px_var(--glow)] cursor-zoom-in bg-bg-secondary"
              >
                <Image
                  src={avatarSrc}
                  alt={aboutMe.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 280px, 340px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />

                {/* Animated Vertical Holographic Scan Beam */}
                <motion.div
                  animate={{ y: ["-10%", "115%"] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 0.6,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-primary-light to-transparent shadow-[0_0_18px_var(--primary)]"
                />

                {/* Hover Expand Prompt */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-bg/45 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 cut-corner-button bg-primary px-3.5 py-1.5 font-mono text-[10px] font-bold text-bg shadow-[0_0_20px_var(--glow)]">
                    <Expand className="h-3.5 w-3.5" />
                    EXPAND
                  </span>
                </div>
              </div>

              {/* Orbiting Verified Satellite Pills */}
              {satellites.map((sat) => (
                <motion.span
                  key={sat.label}
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: sat.delay,
                  }}
                  className={`pointer-events-none absolute ${sat.pos} z-20 cut-corner-button border border-primary/50 bg-bg/90 px-2.5 py-1 font-mono text-[9.5px] font-bold text-primary backdrop-blur-md shadow-[0_0_14px_var(--glow)] whitespace-nowrap`}
                >
                  {sat.label}
                </motion.span>
              ))}
            </motion.div>

            {/* Minimal Signature Under Portrait */}
            <div className="mt-10 text-center">
              <div className="font-display text-lg font-black tracking-wider text-hud-text uppercase">
                {aboutMe.name}
              </div>
              <div className="font-mono text-[10.5px] tracking-[0.2em] text-primary uppercase mt-0.5">
                {aboutMe.location}
              </div>
            </div>
          </div>

          {/* RIGHT: Open-Space Editorial Narrative (Animated + Glowing Key Terms!) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col gap-7"
          >
            <div className="space-y-4">
              {/* Animated Introduction Headline */}
              <motion.p
                className="font-display font-bold leading-[1.38] text-hud-text"
                style={{ fontSize: "clamp(1.25rem, 2.3vw, 1.88rem)" }}
              >
                Hello, I&apos;m{" "}
                <motion.span
                  animate={{
                    y: [0, -3, 0],
                    textShadow: [
                      "0 0 8px var(--glow)",
                      "0 0 22px var(--primary)",
                      "0 0 8px var(--glow)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block text-primary"
                >
                  {aboutMe.name}
                </motion.span>{" "}
                — a Full-Stack Developer crafting scalable{" "}
                <motion.span
                  animate={{
                    y: [0, -2.5, 0],
                    color: ["var(--light)", "#ffffff", "var(--primary)", "var(--light)"],
                  }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.4,
                  }}
                  className="inline-block font-black"
                >
                  .NET Core
                </motion.span>{" "}
                &amp;{" "}
                <motion.span
                  animate={{
                    y: [0, -2.5, 0],
                    color: ["var(--light)", "#ffffff", "var(--primary)", "var(--light)"],
                  }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.9,
                  }}
                  className="inline-block font-black"
                >
                  MERN
                </motion.span>{" "}
                systems with{" "}
                <motion.span
                  animate={{
                    letterSpacing: ["0em", "0.04em", "0em"],
                    textShadow: [
                      "0 0 4px var(--glow)",
                      "0 0 18px var(--primary)",
                      "0 0 4px var(--glow)",
                    ],
                  }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.3,
                  }}
                  className="inline-block text-primary"
                >
                  real-time AI
                </motion.span>
                .
              </motion.p>

              {/* Description Prose with Staggered Shining Keywords */}
              <p className="text-sm sm:text-base leading-relaxed text-hud-muted">
                Full-Stack Developer with{" "}
                <GlowWord delay={0}>2+ years</GlowWord> of experience in the{" "}
                <GlowWord delay={0.5}>MERN stack</GlowWord> (including 3
                internships) and <GlowWord delay={1.0}>1+ year</GlowWord> in{" "}
                <GlowWord delay={1.5}>.NET Core</GlowWord>. Skilled in building{" "}
                <GlowWord delay={2.0}>scalable web applications</GlowWord>,
                responsive UIs, and robust{" "}
                <GlowWord delay={2.4}>RESTful APIs</GlowWord>. Proficient in{" "}
                <GlowWord delay={2.8}>MongoDB</GlowWord> and{" "}
                <GlowWord delay={3.1}>MySQL</GlowWord> with strong full-stack
                engineering expertise.
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-hud-muted">
                Specialized in architecting enterprise-grade solutions across
                the entire lifecycle — from{" "}
                <GlowWord delay={0.4}>.NET Core Web APIs</GlowWord> and{" "}
                <GlowWord delay={1.1}>Angular</GlowWord> modules to real-time{" "}
                <GlowWord delay={1.8}>OpenAI</GlowWord> automation,{" "}
                <GlowWord delay={2.3}>WebSockets</GlowWord>, and{" "}
                <GlowWord delay={2.9}>SSMS</GlowWord> database optimization.
              </p>
            </div>

            {/* Open-Space Dual Core Pillars with Animated Laser Edges & Motion Headings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-primary/20">
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative pl-5 overflow-hidden"
              >
                {/* Animated Vertical Laser Pulse Edge */}
                <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary/25 overflow-hidden">
                  <motion.span
                    animate={{ y: ["-100%", "220%"] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="block h-1/2 w-full bg-gradient-to-b from-transparent via-primary-light to-transparent shadow-[0_0_12px_var(--primary)]"
                  />
                </span>

                <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.2em] text-primary font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
                  CORE // 01
                </span>

                <motion.h3
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-1 font-display text-base sm:text-lg font-black text-hud-text uppercase group-hover:text-primary transition-colors"
                >
                  .NET &amp; Enterprise APIs
                </motion.h3>

                <p className="mt-1.5 text-xs text-hud-muted leading-relaxed">
                  High-throughput <GlowWord delay={0.3}>C# .NET Core</GlowWord>{" "}
                  RESTful APIs, Angular modules,{" "}
                  <GlowWord delay={1.2}>SQL Server SSMS</GlowWord> optimization
                  &amp; clean architecture.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative pl-5 overflow-hidden"
              >
                {/* Animated Vertical Laser Pulse Edge */}
                <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary/25 overflow-hidden">
                  <motion.span
                    animate={{ y: ["-100%", "220%"] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 1.1,
                    }}
                    className="block h-1/2 w-full bg-gradient-to-b from-transparent via-primary-light to-transparent shadow-[0_0_12px_var(--primary)]"
                  />
                </span>

                <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.2em] text-primary-light font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-light animate-ping" />
                  CORE // 02
                </span>

                <motion.h3
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.0,
                  }}
                  className="mt-1 font-display text-base sm:text-lg font-black text-hud-text uppercase group-hover:text-primary transition-colors"
                >
                  MERN &amp; AI Automation
                </motion.h3>

                <p className="mt-1.5 text-xs text-hud-muted leading-relaxed">
                  <GlowWord delay={0.7}>React &amp; Next.js</GlowWord>{" "}
                  interfaces, real-time{" "}
                  <GlowWord delay={1.6}>WebSocket</GlowWord> pipelines,{" "}
                  <GlowWord delay={2.2}>OpenAI</GlowWord> agents &amp; full
                  workflow automation.
                </p>
              </motion.div>
            </div>

            {/* Clean Action Links */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={aboutMe.contact.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={playHover}
                onClick={playClick}
                className="inline-flex items-center gap-2 cut-corner-button bg-primary px-6 py-3 font-mono text-xs font-bold text-bg transition-all hover:bg-primary-light hover:shadow-[0_0_24px_var(--glow)]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>DOWNLOAD RESUME</span>
              </a>

              <button
                type="button"
                onClick={() => handleScrollTo("contact")}
                onMouseEnter={playHover}
                className="inline-flex items-center gap-2 cut-corner-button border border-primary/50 px-6 py-3 font-mono text-xs font-bold text-primary transition-all hover:bg-primary/15 hover:border-primary"
              >
                <span>INITIALIZE CONTACT</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* ── ROUND 3D TRIGGER ORB BUTTON (Side/Bottom — Launches Mid-Air 3D Architecture!) ── */}
        <div className="mt-14 flex items-center justify-center lg:justify-end">
          <motion.button
            type="button"
            onClick={() => {
              playLaser();
              setArchOpen(true);
            }}
            onMouseEnter={playHover}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Open 3D Architecture Model"
            className="group relative flex items-center gap-4 focus:outline-none"
          >
            <span className="font-mono text-[10.5px] font-bold tracking-[0.22em] text-primary/90 uppercase group-hover:text-primary transition-colors">
              3D ARCHITECTURE MODEL
            </span>

            {/* Round 3D Floating Orb Button */}
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary/70 bg-primary/15 text-primary backdrop-blur-md shadow-[0_0_28px_var(--glow)] transition-all group-hover:bg-primary group-hover:text-bg group-hover:shadow-[0_0_40px_var(--primary)]">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-primary/55"
              />
              <Box className="h-6 w-6 transition-transform duration-500 group-hover:rotate-180" />
            </span>
          </motion.button>
        </div>
      </div>

      {/* ── MID-AIR FLOATING 3D ARCHITECTURE OVERLAY (No Box, No Top/Bottom Bars!) ── */}
      <AnimatePresence>
        {archOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setArchOpen(false)}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg/85 p-4 backdrop-blur-xl"
          >
            {/* Floating Minimal Close Button in Top-Right Corner */}
            <button
              type="button"
              onClick={() => setArchOpen(false)}
              aria-label="Close 3D Architecture"
              className="fixed top-6 right-6 z-[110] flex h-11 w-11 items-center justify-center rounded-full border border-primary/60 bg-bg/80 text-primary backdrop-blur-md shadow-[0_0_22px_var(--glow)] transition-all hover:bg-primary hover:text-bg hover:rotate-90"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Hologram Rises Upward Straight Out of Thin Air */}
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.55 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 70, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl flex flex-col items-center"
            >
              <AboutModelViewer />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Portrait Lightbox */}
      <AnimatePresence>
        {imageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setImageOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/92 p-4 sm:p-8 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full cut-corner-14 border border-primary/60 bg-bg-secondary p-3 shadow-[0_0_50px_var(--glow)]"
            >
              <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-primary/20">
                <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">
                  {aboutMe.name} // PORTRAIT
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={avatarSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 cut-corner-button border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] text-primary hover:bg-primary hover:text-bg transition-colors"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>OPEN</span>
                  </a>
                  <button
                    onClick={() => setImageOpen(false)}
                    aria-label="Close image preview"
                    className="flex h-7 w-7 items-center justify-center cut-corner-button border border-primary/40 bg-bg text-hud-muted hover:border-primary hover:text-primary"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden cut-corner-10 border border-primary/30 bg-bg">
                <Image
                  src={avatarSrc}
                  alt={aboutMe.name}
                  fill
                  sizes="(max-width: 640px) 95vw, 512px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
