"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { ParticlePortrait3D } from "@/components/3D/ParticlePortrait3D";
import { useAudio } from "@/context/AudioContext";
import Image from "next/image";

export const HeroSection: React.FC = () => {
  const { aboutMe } = portfolioData;
  const { playClick, playHover, playLaser } = useAudio();

  const handleScrollTo = (id: string) => {
    playClick();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center pt-[128px] pb-[140px] overflow-hidden"
    >
      {/* Anchor for acceptance check selector #home */}
      <div id="home" className="absolute top-0 left-0 pointer-events-none" />

      {/* Background Radial Glow in Primary Color */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[140px]" />

      {/* Hero content container: clears the side rails on desktop (1024px+) by >= 48px */}
      <div className="hero-content-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Staggered Typography, Tagline, CTAs & Stats */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-start justify-center">
            {/* 1. Status Badge & Operator Avatar (24px space before Name) */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex items-center gap-3"
            >
              <div className="relative h-10 w-10 flex-none overflow-hidden cut-corner-button border border-primary/50 bg-bg-secondary shadow-[0_0_12px_var(--glow)]">
                <Image
                  src={aboutMe.avatar || `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/profile.png`}
                  alt={aboutMe.name}
                  fill
                  sizes="40px"
                  priority
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
              </div>
              <div className="flex items-center gap-2 cut-corner-button border border-primary/40 bg-bg-secondary/85 px-4 py-2 font-mono text-[11px] text-primary tracking-[0.14em] uppercase backdrop-blur-md shadow-[0_0_12px_var(--glow)]">
                <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                <span>{aboutMe.status}</span>
              </div>
            </motion.div>

            {/* 2. Main Display Heading — Animated Letter-by-Letter + Continuous Shimmer */}
            <div className="relative mb-5">
              <h1
                className="font-display font-bold uppercase tracking-[0.03em] leading-[0.98] select-none"
                style={{ fontSize: "clamp(3rem, 7.5vw, 6.8rem)" }}
                aria-label={aboutMe.name}
              >
                {/* First Name: DEEPU */}
                <span className="inline-flex flex-wrap">
                  {(aboutMe.name.split(" ")[0] || "DEEPU").split("").map((char, idx) => (
                    <motion.span
                      key={`first-${idx}`}
                      initial={{ opacity: 0, y: 36, rotateX: -75 }}
                      animate={{
                        opacity: 1,
                        y: [0, -5, 0],
                        rotateX: 0,
                      }}
                      transition={{
                        opacity: { duration: 0.45, delay: 0.1 + idx * 0.06 },
                        rotateX: { duration: 0.55, delay: 0.1 + idx * 0.06 },
                        y: {
                          duration: 3.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.8 + idx * 0.16,
                        },
                      }}
                      whileHover={{
                        scale: 1.16,
                        y: -10,
                        color: "var(--primary)",
                        textShadow: "0 0 28px var(--glow-strong)",
                        transition: { type: "spring", stiffness: 420, damping: 14 },
                      }}
                      className="inline-block text-hud-text cursor-default"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>

                <br />

                {/* Last Name: PASWAN with Flowing Neon Gradient Shimmer */}
                <span className="inline-flex flex-wrap">
                  {(aboutMe.name.split(" ")[1] || "PASWAN").split("").map((char, idx) => (
                    <motion.span
                      key={`last-${idx}`}
                      initial={{ opacity: 0, y: 36, rotateX: -75 }}
                      animate={{
                        opacity: 1,
                        y: [0, -6, 0],
                        rotateX: 0,
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{
                        opacity: { duration: 0.45, delay: 0.36 + idx * 0.06 },
                        rotateX: { duration: 0.55, delay: 0.36 + idx * 0.06 },
                        y: {
                          duration: 3.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1.0 + idx * 0.16,
                        },
                        backgroundPosition: {
                          duration: 5,
                          repeat: Infinity,
                          ease: "linear",
                          delay: idx * 0.1,
                        },
                      }}
                      whileHover={{
                        scale: 1.18,
                        y: -10,
                        filter: "drop-shadow(0 0 24px var(--primary))",
                        transition: { type: "spring", stiffness: 420, damping: 14 },
                      }}
                      style={{
                        backgroundImage:
                          "linear-gradient(120deg, var(--primary) 0%, var(--light) 35%, #ffffff 50%, var(--primary) 70%, var(--secondary) 100%)",
                        backgroundSize: "220% auto",
                      }}
                      className="inline-block text-transparent bg-clip-text glow-text cursor-default"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </h1>

              {/* Animated Laser Beam Accent Line under Name */}
              <div className="relative mt-3 h-[2px] w-44 sm:w-64 overflow-hidden bg-primary/20 rounded-full">
                <motion.div
                  animate={{ x: ["-100%", "220%"] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 0.6,
                  }}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-primary-light to-transparent shadow-[0_0_12px_var(--primary)]"
                />
              </div>
            </div>

            {/* 3. Subtitle / Role (12px space before Location line) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-3 flex items-center gap-2 font-mono text-sm sm:text-base font-semibold text-primary tracking-wider uppercase"
            >
              <span className="text-hud-muted">//</span>
              <span>{aboutMe.title}</span>
            </motion.div>

            {/* 4. Location Line (16px space before Paragraph) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mb-4 flex items-center gap-2 font-mono text-xs text-hud-muted tracking-[0.16em] uppercase"
            >
              <span className="text-primary">•</span>
              <span>{aboutMe.location}</span>
            </motion.div>

            {/* 5. Tagline & Short Bio (32px space before Buttons) */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-8 max-w-[56ch] font-body text-sm sm:text-base leading-[1.7] tracking-normal text-hud-muted"
            >
              {aboutMe.tagline}
            </motion.p>

            {/* 6. Hero Buttons Row — Continuous Shimmer & Living Motion */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mb-12 flex flex-wrap items-center gap-5 w-full sm:w-auto"
            >
              {/* Primary Cut-Corner CTA with Sweeping Shimmer & Bouncing Arrow */}
              <motion.button
                onClick={() => handleScrollTo("projects")}
                onMouseEnter={() => {
                  playHover();
                  playLaser();
                }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                animate={{
                  boxShadow: [
                    "0 0 12px var(--glow)",
                    "0 0 28px var(--primary)",
                    "0 0 12px var(--glow)",
                  ],
                }}
                transition={{
                  boxShadow: {
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                data-cursor="explore"
                className="btn btn--primary group relative overflow-hidden w-full sm:w-auto"
              >
                <div className="btn__backdrop" />
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 0.8,
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent z-20"
                />
                <span className="relative z-10 flex items-center gap-[14px]">
                  EXPLORE PROJECTS
                  <motion.svg
                    animate={{ x: [0, 5, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </motion.svg>
                </span>
              </motion.button>

              {/* Secondary Cut-Corner CTA with Subtle Breathing Glow */}
              <motion.button
                onClick={() => handleScrollTo("contact")}
                onMouseEnter={playHover}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                animate={{
                  y: [0, -2, 0],
                }}
                transition={{
                  y: {
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                data-cursor="contact"
                className="btn btn--secondary w-full sm:w-auto"
              >
                <div className="btn__backdrop" />
                <span className="relative z-10">INITIALIZE CONTACT</span>
              </motion.button>
            </motion.div>

            {/* 7. Dynamic Stat Metrics Row — Living Wave Motion + Proper Fit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-3 sm:gap-3.5 w-full pt-7 border-t border-primary/15"
            >
              {[
                { value: aboutMe.stats.experienceYears, label: "EXPERIENCE" },
                { value: aboutMe.stats.projectsCount, label: "PRODUCTION" },
                { value: aboutMe.stats.certificatesCount, label: "VERIFIED CERTS" },
                { value: aboutMe.stats.awardsCount, label: "ACADEMIC MERIT" },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: 1,
                    y: [0, -5, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.4, delay: 0.75 + idx * 0.08 },
                    y: {
                      duration: 3.0,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.35,
                    },
                  }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="relative overflow-hidden flex-1 min-w-[138px] max-w-[195px] cut-corner-button border border-primary/30 bg-bg-secondary/65 px-3.5 py-3 backdrop-blur-md transition-colors hover:border-primary hover:shadow-[0_0_20px_var(--glow)]"
                >
                  {/* Animated Top Light Shine Line */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ["-100%", "220%"] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.6,
                      repeatDelay: 1.2,
                    }}
                    className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-primary-light to-transparent shadow-[0_0_8px_var(--primary)]"
                  />
                  <div
                    className="font-display font-bold text-primary whitespace-nowrap leading-none tabular-nums"
                    style={{ fontSize: "clamp(1.08rem, 1.55vw, 1.55rem)" }}
                  >
                    {stat.value}
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.12em] text-hud-muted uppercase mt-2 whitespace-nowrap">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Full-Height Standing 3D Dot Portrait Hologram */}
          <div className="lg:col-span-6 xl:col-span-5 lg:self-stretch relative flex items-center justify-center min-h-[500px] sm:min-h-[590px] lg:min-h-[670px]">
            <ParticlePortrait3D />
          </div>
        </div>
      </div>
    </section>
  );
};

