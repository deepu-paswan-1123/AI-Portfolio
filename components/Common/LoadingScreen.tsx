"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface LoadingScreenProps {
  onComplete?: () => void;
}

type Stage = "boot" | "welcome" | "done";

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<Stage>("boot");
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "INITIALIZING DP PORTFOLIO ENGINE...",
  ]);
  const finishedRef = useRef(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: `${(i * 17 + 7) % 94}%`,
        top: `${(i * 29 + 11) % 88}%`,
        size: 3 + (i % 4),
        delay: (i % 6) * 0.18,
        duration: 2.2 + (i % 5) * 0.4,
      })),
    []
  );

  const finishWelcome = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setStage("done");
    onComplete?.();
  };

  useEffect(() => {
    const logsSequence = [
      { at: 20, msg: "MOUNTING 3D WEBGL SCENE..." },
      { at: 45, msg: "LOADING DEEPU PASWAN DOSSIER..." },
      { at: 70, msg: "ACTIVATING GROQ AI TERMINAL..." },
      { at: 90, msg: "CALIBRATING DUAL-THEME HUD..." },
      { at: 100, msg: "ALL SYSTEMS READY." },
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setStage("welcome");
          }, 260);
          return 100;
        }

        const increment = Math.floor(Math.random() * 10) + 6;
        const next = Math.min(100, prev + increment);

        const foundLog = logsSequence.find(
          (l) => prev < l.at && next >= l.at
        );
        if (foundLog) {
          setSystemLogs((logs) => [...logs.slice(-2), foundLog.msg]);
        }

        return next;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Celebratory burst + auto-enter once the Welcome banner appears
  useEffect(() => {
    if (stage !== "welcome") return;

    const primary =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim() || "#00E5FF";
    const light =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--light")
        .trim() || "#67E8F9";

    try {
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.56 },
        colors: [primary, light, "#FFFFFF"],
        ticks: 130,
        gravity: 0.75,
        scalar: 0.85,
      });
    } catch {
      // Ignore if canvas unavailable
    }

    const timer = window.setTimeout(() => {
      finishWelcome();
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [stage]);

  const welcomeWords = ["WELCOME", "TO", "THE"];

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          onClick={stage === "welcome" ? finishWelcome : undefined}
          className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg px-6 overflow-hidden select-none ${
            stage === "welcome" ? "cursor-pointer" : ""
          }`}
        >
          {/* Cyber Grid + Radial Glow */}
          <div className="pointer-events-none absolute inset-0 opacity-10 cyber-grid" />
          <motion.div
            animate={
              stage === "welcome"
                ? { scale: [0.85, 1.25, 1.1], opacity: [0.2, 0.45, 0.3] }
                : { scale: 1, opacity: 0.16 }
            }
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-primary/30 blur-[120px]"
          />

          {/* Floating Sparkle Particles during Welcome */}
          {stage === "welcome" &&
            particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, y: 20, scale: 0 }}
                animate={{
                  opacity: [0, 0.9, 0],
                  y: [20, -35],
                  scale: [0, 1.2, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: "easeOut",
                }}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
                className="pointer-events-none absolute rounded-full bg-primary-light shadow-[0_0_12px_var(--primary)]"
              />
            ))}

          <AnimatePresence mode="wait">
            {stage === "boot" ? (
              <motion.div
                key="boot-stage"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -16 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 flex flex-col items-center max-w-md w-full"
              >
                {/* Spinning Polygonal HUD Ring */}
                <div className="relative mb-8 h-28 w-28 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-primary/25 animate-spin-slow" />
                  <div className="absolute inset-2 cut-corner-12 border border-primary/70 animate-pulse shadow-[0_0_25px_var(--glow)]" />
                  <span className="font-display text-2xl font-black text-primary tabular-nums">
                    {progress}%
                  </span>
                </div>

                {/* Title */}
                <div className="text-center mb-6">
                  <h1 className="font-display text-lg font-bold tracking-[0.2em] text-hud-text uppercase">
                    DP PORTFOLIO
                  </h1>
                  <p className="font-mono text-xs text-primary/80 mt-1">
                    DEEPU PASWAN // INITIALIZING
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="w-full cut-corner-button border border-primary/40 bg-bg-secondary p-1">
                  <div
                    className="h-2 bg-gradient-to-r from-primary-deep via-primary to-primary-light transition-all duration-100 ease-out shadow-[0_0_12px_var(--glow)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Terminal Logs */}
                <div className="mt-4 w-full font-mono text-[11px] text-hud-muted space-y-1 text-center">
                  {systemLogs.map((log, i) => (
                    <div key={i} className="tracking-wide">
                      <span className="text-primary mr-1">&gt;</span> {log}
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="welcome-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="relative z-10 flex flex-col items-center text-center max-w-3xl"
              >
                {/* Expanding Shockwave Rings */}
                <motion.div
                  initial={{ scale: 0.4, opacity: 0.8 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="pointer-events-none absolute h-44 w-44 rounded-full border-2 border-primary/60"
                />
                <motion.div
                  initial={{ scale: 0.3, opacity: 0.7 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 1.2, delay: 0.15, ease: "easeOut" }}
                  className="pointer-events-none absolute h-44 w-44 rounded-full border border-primary-light/70"
                />

                {/* Glowing DP Monogram Crest */}
                <motion.div
                  initial={{ scale: 0, rotate: -25, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 16,
                  }}
                  className="relative mb-6 flex h-20 w-20 items-center justify-center cut-corner-12 border-2 border-primary bg-primary/15 shadow-[0_0_35px_var(--glow)]"
                >
                  <span className="font-display text-3xl font-black tracking-wider text-primary glow-text">
                    DP
                  </span>
                </motion.div>

                {/* Staggered "WELCOME TO THE" */}
                <div className="flex flex-wrap items-center justify-center gap-3 mb-2">
                  {welcomeWords.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.15 + idx * 0.1,
                        ease: "easeOut",
                      }}
                      className="font-mono text-sm sm:text-base font-semibold tracking-[0.35em] text-hud-muted uppercase"
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>

                {/* Grand Animated Headline: "DP PORTFOLIO" */}
                <motion.h1
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.42,
                    type: "spring",
                    stiffness: 180,
                    damping: 18,
                  }}
                  className="font-display font-black uppercase tracking-[0.06em] leading-none text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-hud-text to-primary glow-text"
                  style={{ fontSize: "clamp(2.5rem, 8vw, 5.5rem)" }}
                >
                  DP PORTFOLIO
                </motion.h1>

                {/* Animated Laser Divider */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.65, ease: "easeOut" }}
                  className="my-5 h-[2px] w-48 sm:w-72 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_15px_var(--glow)]"
                />

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="font-mono text-xs sm:text-sm tracking-[0.2em] text-primary uppercase"
                >
                  DEEPU PASWAN // FULL-STACK • .NET CORE • MERN • AI
                </motion.p>

                {/* Interactive Enter Button */}
                <motion.button
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 1.05 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    finishWelcome();
                  }}
                  className="mt-8 cut-corner-button border border-primary/60 bg-primary/15 px-6 py-2.5 font-mono text-xs font-bold tracking-[0.2em] text-primary uppercase transition-all duration-300 hover:bg-primary hover:text-bg hover:shadow-[0_0_25px_var(--glow)]"
                >
                  ENTER EXPERIENCE →
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
