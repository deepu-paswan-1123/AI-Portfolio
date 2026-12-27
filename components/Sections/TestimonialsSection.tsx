"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useAudio } from "@/context/AudioContext";

const BRAND_RIBBON =
  "PIZONE INFOTECH  ★  URBANCHAT / VOKARI  ★  ALCOKAB PERFUMES  ★  APPRIDO SOLUTION  ★  ";

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = portfolioData;
  const total = testimonials.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const { playClick, playHover } = useAudio();

  const active = testimonials[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [total]);

  const headingLine1 = "CLIENT & TEAM";
  const headingLine2 = "ENDORSEMENTS";

  return (
    <section
      id="testimonials"
      className="relative min-h-screen w-full py-24 overflow-hidden flex flex-col justify-between"
    >
      {/* Massive Ambient Pulse Aura behind the open-space quote */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.14, 0.28, 0.14],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[820px] rounded-full bg-primary/30 blur-[160px]"
      />

      {/* ── CENTERED KINETIC WAVE HEADING (Real Continuous Letter Motion!) ── */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 text-center mb-10">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.3em] text-primary uppercase mb-4"
        >
          <span className="h-[1px] w-8 bg-primary/60" />
          <span>05 // VOICES FROM COLLABORATORS</span>
          <span className="h-[1px] w-8 bg-primary/60" />
        </motion.div>

        <h2
          aria-label="CLIENT & TEAM ENDORSEMENTS"
          className="font-display font-black uppercase tracking-[0.06em] leading-[1.06] select-none"
          style={{ fontSize: "clamp(2rem, 5.2vw, 4.1rem)" }}
        >
          {/* Line 1: Kinetic Sine-Wave Letters */}
          <span className="inline-flex flex-wrap justify-center">
            {headingLine1.split("").map((char, idx) =>
              char === " " ? (
                <span key={`l1-${idx}`} className="inline-block w-3 sm:w-5" />
              ) : (
                <motion.span
                  key={`l1-${idx}`}
                  animate={{
                    y: [0, -9, 0, 5, 0],
                    rotateZ: [0, -3, 0, 3, 0],
                  }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.1,
                  }}
                  whileHover={{
                    scale: 1.25,
                    y: -14,
                    color: "var(--primary)",
                    textShadow: "0 0 24px var(--primary)",
                  }}
                  className="inline-block text-hud-text cursor-default"
                >
                  {char}
                </motion.span>
              )
            )}
          </span>

          <br />

          {/* Line 2: Reverse Kinetic Wave in Glowing Primary */}
          <span className="inline-flex flex-wrap justify-center mt-1">
            {headingLine2.split("").map((char, idx) => (
              <motion.span
                key={`l2-${idx}`}
                animate={{
                  y: [0, 7, 0, -8, 0],
                  textShadow: [
                    "0 0 10px var(--glow)",
                    "0 0 28px var(--primary)",
                    "0 0 10px var(--glow)",
                  ],
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.12,
                }}
                whileHover={{ scale: 1.28, y: -14 }}
                className="inline-block text-primary cursor-default"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </h2>
      </div>

      {/* ── FLOATING 3D AVATAR ORB ARC (NO CARDS!) ── */}
      <div className="relative z-10 max-w-4xl w-full mx-auto px-6">
        <div className="relative flex items-center justify-center gap-5 sm:gap-10 md:gap-14 mb-8">
          {/* Glowing Horizontal Signal Line Connecting All 4 Orbs */}
          <div className="pointer-events-none absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary/45 to-transparent" />

          {testimonials.map((item, idx) => {
            const isActive = idx === activeIndex;
            // Subtle curved arch depth
            const archY = Math.abs(idx - 1.5) * 14;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => {
                  playClick();
                  setActiveIndex(idx);
                }}
                onMouseEnter={playHover}
                animate={{
                  y: [archY - 6, archY + 6, archY - 6],
                  scale: isActive ? 1.22 : 0.84,
                  opacity: isActive ? 1 : 0.52,
                }}
                transition={{
                  y: {
                    duration: 3.5 + idx * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  scale: { type: "spring", stiffness: 260, damping: 20 },
                  opacity: { duration: 0.3 },
                }}
                whileHover={{ scale: isActive ? 1.26 : 1.0, opacity: 1 }}
                className="relative group flex flex-col items-center focus:outline-none"
                aria-label={`View endorsement from ${item.company}`}
              >
                {/* Rotating Energy Orbit Ring Around Active Orb */}
                {isActive && (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-primary shadow-[0_0_26px_var(--glow)]"
                  />
                )}

                <div
                  className={`relative h-14 w-14 sm:h-20 sm:w-20 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                    isActive
                      ? "border-primary shadow-[0_0_32px_var(--glow)]"
                      : "border-primary/35 grayscale group-hover:grayscale-0"
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Tiny Floating Company Label Below Orb */}
                <span
                  className={`mt-2.5 font-mono text-[9px] sm:text-[10px] tracking-widest uppercase whitespace-nowrap transition-colors ${
                    isActive ? "text-primary font-bold" : "text-hud-muted/70"
                  }`}
                >
                  {item.company.split(" ")[0]}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* ── OPEN-SPACE FLOATING 3D EDITORIAL QUOTE (ZERO CARD BOX!) ── */}
        <div
          className="relative min-h-[210px] sm:min-h-[230px] flex flex-col items-center justify-center text-center px-2 sm:px-6"
          style={{ perspective: "1000px" }}
        >
          {/* Floating Giant Translucent Quote Mark */}
          <motion.span
            animate={{ y: [0, -10, 0], rotateZ: [-4, 4, -4] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 left-4 sm:left-10 font-display text-8xl sm:text-9xl font-black text-primary/15 leading-none select-none"
          >
            &ldquo;
          </motion.span>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 26, rotateX: -22, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -22, rotateX: 20, filter: "blur(8px)" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              {/* Stars Row */}
              <div className="mb-4 flex items-center gap-1.5">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: i * 0.06, type: "spring" }}
                  >
                    <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-primary text-primary drop-shadow-[0_0_10px_var(--primary)]" />
                  </motion.span>
                ))}
              </div>

              {/* Huge Open Typography Quote — Live Word-by-Word Reveal + Rolling Spotlight Wave */}
              <blockquote
                className="font-display font-semibold leading-[1.35] text-hud-text max-w-3xl flex flex-wrap justify-center gap-x-[0.3em] gap-y-0.5"
                style={{ fontSize: "clamp(1.15rem, 2.5vw, 1.95rem)" }}
              >
                <span className="text-primary">&ldquo;</span>
                {active.quote.split(" ").map((word, wIdx) => (
                  <motion.span
                    key={`${active.id}-w-${wIdx}`}
                    initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                    animate={{
                      opacity: [0.78, 1, 0.78],
                      y: 0,
                      filter: "blur(0px)",
                      textShadow: [
                        "0 0 0px transparent",
                        "0 0 18px var(--glow)",
                        "0 0 0px transparent",
                      ],
                    }}
                    transition={{
                      opacity: {
                        duration: 3.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: wIdx * 0.08,
                      },
                      y: { duration: 0.4, delay: wIdx * 0.03 },
                      filter: { duration: 0.4, delay: wIdx * 0.03 },
                      textShadow: {
                        duration: 3.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: wIdx * 0.08,
                      },
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
                <span className="text-primary">&rdquo;</span>
              </blockquote>

              {/* Minimal Signature Line with Gleaming Author Name */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 font-mono text-xs sm:text-sm">
                <motion.span
                  animate={{ scaleX: [0.6, 1.15, 0.6] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-[1px] w-6 bg-primary origin-right"
                />
                <motion.span
                  animate={{
                    textShadow: [
                      "0 0 0px transparent",
                      "0 0 14px var(--glow)",
                      "0 0 0px transparent",
                    ],
                  }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="font-bold text-primary uppercase tracking-wider"
                >
                  {active.author}
                </motion.span>
                <span className="text-hud-muted">//</span>
                <span className="text-hud-muted">
                  {active.role}, {active.company}
                </span>
                <motion.span
                  animate={{ scaleX: [0.6, 1.15, 0.6] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="h-[1px] w-6 bg-primary origin-left"
                />
              </div>

              {/* Thin Animated Countdown Beam */}
              <div className="mt-6 h-[2px] w-40 overflow-hidden bg-primary/15 rounded-full">
                <motion.div
                  key={`beam-${active.id}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 4.8, ease: "linear" }}
                  className="origin-left h-full bg-gradient-to-r from-primary via-primary-light to-primary shadow-[0_0_10px_var(--primary)]"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── BOTTOM CONTINUOUS BRAND MARQUEE ── */}
      <div className="relative z-10 mt-14 w-full overflow-hidden border-y border-primary/15 bg-primary/[0.03] py-3 select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap w-max font-display text-lg sm:text-2xl font-bold tracking-[0.2em] text-primary/45 uppercase"
        >
          {[0, 1].map((dup) => (
            <span key={dup} className="pr-8">
              {BRAND_RIBBON}
              {BRAND_RIBBON}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
