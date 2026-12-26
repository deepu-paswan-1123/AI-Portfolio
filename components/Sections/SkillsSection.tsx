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
import { SectionHeading } from "@/components/Common/SectionHeading";
import { CutCard } from "@/components/Common/CutCard";
import { SkillConstellation3D } from "@/components/3D/SkillConstellation3D";
import { portfolioData, SkillItem } from "@/data/portfolioData";
import { useAudio } from "@/context/AudioContext";

const CATEGORIES = [
  "ALL NODES",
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

function getTierInfo(proficiency: number): { label: string; colorClass: string } {
  if (proficiency >= 95) {
    return { label: "MASTER", colorClass: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10" };
  }
  if (proficiency >= 92) {
    return { label: "EXPERT", colorClass: "text-primary border-primary/40 bg-primary/10" };
  }
  return { label: "ADVANCED", colorClass: "text-primary-light border-primary-light/40 bg-primary-light/10" };
}

function CircularGauge({ value, id }: { value: number; id: string }) {
  const size = 56;
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center flex-none" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 drop-shadow-[0_0_6px_var(--glow)]">
        <defs>
          <linearGradient id={`gauge-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary-deep)" />
            <stop offset="50%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--primary-light)" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-primary/15"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#gauge-${id})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-[11px] font-bold text-primary leading-none tabular-nums">
          {value}%
        </span>
      </div>
    </div>
  );
}

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL NODES");
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const { playClick, playHover } = useAudio();

  const filteredSkills =
    selectedCategory === "ALL NODES"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === selectedCategory);

  const totalSegments = 12;

  return (
    <section
      id="skills"
      className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="02"
          title="TECHNICAL EXPERTISE & 3D CLOUD"
          subtitle="Explore the interactive 3D skill constellation below. Hover nodes or filter categories to inspect neural proficiency and tech stack capabilities."
          badge="SPATIAL CAPABILITIES"
        />

        {/* 3D Orbiting Constellation Canvas + Live HUD Detail Overlay */}
        <div className="relative mb-12 cut-corner-14 border border-primary/30 bg-bg-secondary/70 backdrop-blur-xl p-4 md:p-6 overflow-hidden">
          {/* Top HUD status bar */}
          <div className="flex items-center justify-between border-b border-primary/20 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-primary font-bold">
                ORBITAL CONSTELLATION
              </span>
              <span className="font-mono text-[10px] text-hud-muted">
                // {portfolioData.skills.length} ACTIVE NODES
              </span>
            </div>

            {/* Hovered Skill HUD readout */}
            <div className="font-mono text-xs text-primary">
              {hoveredSkill ? (
                <span className="animate-pulse">
                  INSPECTING: {hoveredSkill.name} [{hoveredSkill.proficiency}%]
                </span>
              ) : (
                <span className="text-hud-muted">HOVER NODE TO INSPECT</span>
              )}
            </div>
          </div>

          {/* 3D Skill Constellation Canvas */}
          <SkillConstellation3D onHoverSkill={setHoveredSkill} />

          {/* Hover Detail Floating HUD Box */}
          <AnimatePresence>
            {hoveredSkill && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 pointer-events-none"
              >
                <div className="cut-corner-button border border-primary bg-bg/95 p-4 shadow-[0_0_20px_var(--glow)]">
                  <div className="flex items-center justify-between text-xs font-mono text-primary mb-1">
                    <span>{hoveredSkill.category}</span>
                    <span>{hoveredSkill.proficiency}% MASTERY</span>
                  </div>
                  <h4 className="font-display text-base font-bold text-hud-text">
                    {hoveredSkill.name}
                  </h4>
                  <p className="mt-1 text-xs text-hud-muted">
                    {hoveredSkill.desc}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category Filters Bar with Live Counts */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            const count =
              cat === "ALL NODES"
                ? portfolioData.skills.length
                : portfolioData.skills.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => {
                  playClick();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={playHover}
                data-cursor="filter"
                className={`group flex items-center gap-2 cut-corner-button px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? "border border-primary bg-primary text-bg font-bold shadow-[0_0_15px_var(--glow)]"
                    : "border border-primary/25 bg-bg-secondary/80 text-hud-muted hover:border-primary/60 hover:text-hud-text"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 text-[9px] rounded-sm tabular-nums ${
                    isActive
                      ? "bg-bg/20 text-bg font-bold"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Upgraded Telemetry Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const IconComponent = ICON_MAP[skill.icon] || Cpu;
              const tier = getTierInfo(skill.proficiency);
              const nodeId = String(index + 1).padStart(2, "0");
              const filledSegments = Math.round(
                (skill.proficiency / 100) * totalSegments
              );
              const capabilityTags = skill.desc
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean);

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                  onMouseEnter={() => {
                    playHover();
                    setHoveredSkill(skill);
                  }}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="h-full"
                >
                  <CutCard
                    label={`NODE // ${nodeId}`}
                    badge={skill.category}
                    cutSize={14}
                    className="h-full transition-transform duration-300 hover:-translate-y-1"
                    innerClassName="p-5 sm:p-6"
                  >
                    {/* Header Row: Glowing Icon + Name + Tier + Circular Proficiency Gauge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="relative flex h-12 w-12 flex-none items-center justify-center cut-corner-button border border-primary/40 bg-primary/10 text-primary shadow-[0_0_15px_var(--glow)] transition-all duration-300 group-hover:bg-primary group-hover:text-bg group-hover:shadow-[0_0_20px_var(--glow)]">
                          <IconComponent className="h-5 w-5" />
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-display text-base sm:text-lg font-bold text-hud-text leading-tight group-hover:text-primary transition-colors">
                            {skill.name}
                          </h3>
                          <div className="mt-1.5 flex items-center gap-1.5">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 border cut-corner-button font-mono text-[9px] font-bold tracking-widest ${tier.colorClass}`}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                              {tier.label}
                            </span>
                          </div>
                        </div>
                      </div>

                      <CircularGauge value={skill.proficiency} id={nodeId} />
                    </div>

                    {/* Capability Tags Chips */}
                    <div className="flex flex-wrap content-start gap-1.5 py-4 flex-1">
                      {capabilityTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 border border-primary/20 bg-bg/70 text-[10px] font-mono text-hud-muted leading-snug rounded-sm transition-colors duration-200 group-hover:border-primary/40 group-hover:text-hud-text"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Segmented Cyber Power Meter */}
                    <div className="mt-auto pt-3 border-t border-primary/15">
                      <div className="flex items-center justify-between font-mono text-[9px] tracking-widest text-hud-muted mb-1.5">
                        <span>NEURAL SYNC</span>
                        <span className="text-primary font-bold">
                          {filledSegments}/{totalSegments} BLOCKS
                        </span>
                      </div>
                      <div className="grid grid-cols-12 gap-1">
                        {Array.from({ length: totalSegments }).map((_, segIdx) => {
                          const isFilled = segIdx < filledSegments;
                          return (
                            <div
                              key={segIdx}
                              className={`h-2 transition-all duration-500 ${
                                isFilled
                                  ? "bg-gradient-to-t from-primary-deep via-primary to-primary-light shadow-[0_0_8px_var(--glow)]"
                                  : "bg-primary/10 border border-primary/15"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </CutCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
