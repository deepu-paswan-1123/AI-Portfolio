"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Cpu,
  Layers,
  Sparkles,
  Server,
  Code2,
  Zap,
  Box,
  Activity,
  Compass,
  Radio,
  Flame,
  Palette,
  LucideIcon,
} from "lucide-react";
import { SkillConstellation3D } from "@/components/3D/SkillConstellation3D";
import { portfolioData, SkillItem } from "@/data/portfolioData";
import { useAudio } from "@/context/AudioContext";

const CATEGORIES = [
  "ALL",
  "Frontend & UI",
  "Backend & API",
  "Databases & Tools",
  "AI & Real-Time",
  "Architecture & Soft Skills",
] as const;

const ICON_MAP: Record<string, LucideIcon> = {
  Cpu,
  Layers,
  Sparkles,
  Server,
  Code2,
  Zap,
  Box,
  Activity,
  Compass,
  Radio,
  Flame,
  Palette,
};

// Modern Circular Orbital Ring Gauge — Live Fill-Up Loader + Continuous Orbit & Energy Sweep!
const OrbitalSkillGauge: React.FC<{
  skill: SkillItem;
  index: number;
  isActive: boolean;
  onHover: (s: SkillItem | null) => void;
}> = ({ skill, index, isActive, onHover }) => {
  const { playHover } = useAudio();
  const Icon = ICON_MAP[skill.icon] || Cpu;
  const gaugeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gaugeRef, { once: false, amount: 0.25 });
  const [displayPct, setDisplayPct] = useState(0);

  const size = 90;
  const stroke = 4.5;
  const radius = (size - stroke * 2) / 2 - 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayPct / 100) * circumference;

  // Endpoint angle tracks the live animated arc head!
  const tipAngle = (displayPct / 100) * 360;
  const gradId = `skill-ring-${index}-${skill.name.replace(/[^a-z0-9]/gi, "")}`;
  const spinDir = index % 2 === 0 ? 360 : -360;
  const outerDuration = 12 + (index % 4) * 3;
  const sweepDuration = 2.8 + (index % 5) * 0.45;

  // Smooth animated counter + ring loader whenever gauge enters view or filter changes
  useEffect(() => {
    if (!isInView) {
      setDisplayPct(0);
      return;
    }

    let raf = 0;
    let startTimer = 0;
    const target = skill.proficiency;
    const duration = 1150;
    const delayMs = Math.min(index * 65, 520);

    startTimer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        // Smooth easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplayPct(eased * target);
        if (t < 1) {
          raf = window.requestAnimationFrame(tick);
        } else {
          setDisplayPct(target);
        }
      };
      raf = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(raf);
    };
  }, [isInView, skill.proficiency, index]);

  const roundedPct = Math.round(displayPct);

  return (
    <motion.div
      ref={gaugeRef}
      layout
      initial={{ opacity: 0, scale: 0.72, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.7 }}
      transition={{ duration: 0.38, delay: index * 0.035 }}
      whileHover={{ scale: 1.12, y: -4 }}
      onMouseEnter={() => {
        playHover();
        onHover(skill);
      }}
      onMouseLeave={() => onHover(null)}
      className="group relative flex flex-col items-center justify-center py-2 cursor-pointer select-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Glowing Orbital Halo Behind Active Ring */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 h-20 w-20 rounded-full bg-primary/25 blur-xl transition-opacity duration-300 ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-75"
        }`}
      />

      {/* Live Dual-Ring SVG Radial Gauge */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        {/* Continuously Rotating Outer Dashed Orbit Ring */}
        <motion.svg
          aria-hidden="true"
          width={size}
          height={size}
          animate={{ rotate: spinDir }}
          transition={{ duration: outerDuration, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-0"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius + 5.5}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.1}
            strokeDasharray="3 6"
            className={`transition-colors duration-300 ${
              isActive ? "text-primary/80" : "text-primary/35"
            }`}
          />
        </motion.svg>

        {/* Main Progress SVG */}
        <svg
          width={size}
          height={size}
          className={`-rotate-90 transition-all duration-300 ${
            isActive ? "drop-shadow-[0_0_12px_var(--primary)]" : ""
          }`}
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary-deep, var(--deep))" />
              <stop offset="55%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--light)" />
            </linearGradient>
          </defs>

          {/* Base Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            className="text-primary/15"
          />

          {/* Live Loading Progress Arc (0% -> target%) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={isActive ? stroke + 1 : stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>

        {/* Continuously Sweeping Energy Comet Along Progress Ring */}
        <motion.svg
          aria-hidden="true"
          width={size}
          height={size}
          animate={{ rotate: 360 }}
          transition={{
            duration: sweepDuration,
            repeat: Infinity,
            ease: "linear",
            delay: index * 0.18,
          }}
          className="pointer-events-none absolute inset-0"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth={stroke - 1.5}
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.12} ${circumference * 0.88}`}
            style={{
              filter: "drop-shadow(0 0 6px var(--primary))",
              opacity: isActive ? 0.95 : 0.65,
            }}
          />
        </motion.svg>

        {/* Glowing Tip Dot Travelling at the Live Head of the Progress Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `rotate(${tipAngle}deg)`,
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.38, 1], opacity: [0.85, 1, 0.85] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.12,
            }}
            className={`block mx-auto h-2.5 w-2.5 rounded-full ${
              isActive
                ? "bg-white shadow-[0_0_14px_var(--primary)]"
                : "bg-primary-light shadow-[0_0_8px_var(--primary)]"
            }`}
            style={{
              marginTop: `${size / 2 - radius - 5}px`,
            }}
          />
        </div>

        {/* Center Icon + Live Counting Mastery % */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <Icon
            className={`h-4 w-4 transition-all duration-300 ${
              isActive
                ? "text-primary scale-110 drop-shadow-[0_0_8px_var(--primary)]"
                : "text-primary/80"
            }`}
          />
          <span
            className={`font-mono text-[11px] font-black tabular-nums leading-none transition-colors ${
              isActive ? "text-hud-text" : "text-primary"
            }`}
          >
            {roundedPct}%
          </span>
        </div>
      </div>

      {/* Clean Minimal Label Below Ring */}
      <span
        className={`mt-2 max-w-[120px] text-center font-display text-[11.5px] font-bold leading-tight transition-colors ${
          isActive ? "text-primary" : "text-hud-text/90 group-hover:text-primary"
        }`}
      >
        {skill.name}
      </span>
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const { playClick, playHover } = useAudio();

  const filteredSkills =
    selectedCategory === "ALL"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-20 overflow-hidden flex flex-col justify-center"
    >
      {/* Ambient Radial Halo behind the Open-Space 3D Sphere */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full bg-primary/12 blur-[140px]" />

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* ── TRUE 3D EXTRUDED DEPTH HEADING ── */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotateX: -20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-10 flex flex-col items-start"
          style={{ perspective: "900px" }}
        >
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.26em] text-primary uppercase">
            <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
            <span>
              02 // SPATIAL CAPABILITIES • {portfolioData.skills.length} NODES
            </span>
          </div>

          <motion.h2
            animate={{
              rotateY: [-2.5, 2.5, -2.5],
              rotateX: [2, -2, 2],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.03, rotateY: 0, rotateX: 0 }}
            className="font-display font-black uppercase tracking-[0.04em] leading-[1.05] text-hud-text cursor-default select-none"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              textShadow:
                "0 1px 0 var(--primary-deep, var(--deep)), 0 2px 0 var(--primary-deep, var(--deep)), 0 3px 0 rgba(0,0,0,0.45), 0 4px 0 rgba(0,0,0,0.35), 0 12px 30px var(--glow)",
              transformStyle: "preserve-3d",
            }}
          >
            TECHNICAL EXPERTISE{" "}
            <span className="text-primary">&amp; 3D CLOUD</span>
          </motion.h2>

          <p className="mt-3 max-w-2xl text-xs sm:text-sm text-hud-muted leading-relaxed">
            Drag the floating 3D neural sphere to explore every technology in
            real space, or hover any orbital dial to ignite its node live.
          </p>
        </motion.div>

        {/* ── LEFT: BORDERLESS 3D CLOUD | RIGHT: 3D ORBITAL GAUGE CLUSTER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Pure Open-Space Floating 3D Constellation (NO BOX!) */}
          <div className="lg:col-span-6 relative flex flex-col items-center">
            <SkillConstellation3D
              onHoverSkill={setHoveredSkill}
              selectedSkillName={hoveredSkill?.name || null}
            />

            {/* Floating Live HUD Readout beneath sphere */}
            <div className="mt-2 min-h-[54px] flex flex-col items-center justify-center text-center px-4">
              <AnimatePresence mode="wait">
                {hoveredSkill ? (
                  <motion.div
                    key={hoveredSkill.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="font-display text-base sm:text-lg font-black text-primary tracking-wide">
                      {hoveredSkill.name}{" "}
                      <span className="font-mono text-xs text-hud-text">
                        [{hoveredSkill.proficiency}%]
                      </span>
                    </div>
                    <div className="font-mono text-[10.5px] text-hud-muted mt-0.5 max-w-md">
                      {hoveredSkill.desc}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-mono text-[10px] tracking-[0.25em] text-hud-muted uppercase"
                  >
                    ⇄ DRAG 3D SPHERE  •  HOVER ANY ORBITAL DIAL
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Category Tabs + Open-Space Floating Circular Orbital Gauges (NO BARS, NO CARDS!) */}
          <div
            className="lg:col-span-6 flex flex-col"
            style={{ perspective: "1000px" }}
          >
            {/* Minimal Underline Filter Tabs */}
            <div className="mb-6 flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-2 border-b border-primary/20 pb-3">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                const shortLabel =
                  cat === "Architecture & Soft Skills"
                    ? "Soft Skills"
                    : cat === "Databases & Tools"
                    ? "Databases"
                    : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      playClick();
                      setSelectedCategory(cat);
                    }}
                    onMouseEnter={playHover}
                    className={`relative pb-1 font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-hud-muted hover:text-hud-text"
                    }`}
                  >
                    {shortLabel}
                    {isActive && (
                      <motion.span
                        layoutId="skillFilterLine"
                        className="absolute left-0 right-0 -bottom-[13px] h-[2px] bg-primary shadow-[0_0_12px_var(--primary)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Floating Circular Orbital Gauges Cluster */}
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-5 justify-items-center"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => (
                  <OrbitalSkillGauge
                    key={skill.name}
                    skill={skill}
                    index={idx}
                    isActive={hoveredSkill?.name === skill.name}
                    onHover={setHoveredSkill}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
