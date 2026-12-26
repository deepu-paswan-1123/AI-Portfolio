"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

// Modern Circular Orbital Ring Gauge (NO flat bars, NO rectangular cards!)
const OrbitalSkillGauge: React.FC<{
  skill: SkillItem;
  index: number;
  isActive: boolean;
  onHover: (s: SkillItem | null) => void;
}> = ({ skill, index, isActive, onHover }) => {
  const { playHover } = useAudio();
  const Icon = ICON_MAP[skill.icon] || Cpu;

  const size = 86;
  const stroke = 4.5;
  const radius = (size - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.proficiency / 100) * circumference;

  // Endpoint angle (in degrees) for the glowing orbiting tip dot
  const tipAngle = (skill.proficiency / 100) * 360 - 90;
  const gradId = `skill-ring-${index}-${skill.name.replace(/[^a-z0-9]/gi, "")}`;

  return (
    <motion.div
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

      {/* Dual-Ring SVG Radial Gauge */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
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

          {/* Outer Subtle Dashed Orbit Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius + 4}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            strokeDasharray="2 5"
            className={`transition-colors duration-300 ${
              isActive ? "text-primary/65" : "text-primary/20"
            }`}
          />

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

          {/* Animated Progress Arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={isActive ? stroke + 1 : stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{
              duration: 1.0,
              delay: index * 0.04,
              ease: "easeOut",
            }}
          />
        </svg>

        {/* Glowing Tip Dot at End of Progress Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `rotate(${tipAngle}deg)`,
          }}
        >
          <span
            className={`block mx-auto -mt-[1px] h-2 w-2 rounded-full transition-all duration-300 ${
              isActive
                ? "bg-white shadow-[0_0_12px_var(--primary)] scale-125"
                : "bg-primary-light shadow-[0_0_6px_var(--primary)]"
            }`}
            style={{
              marginTop: `${stroke - 1}px`,
            }}
          />
        </div>

        {/* Center Icon + Mastery % */}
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
            {skill.proficiency}%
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
