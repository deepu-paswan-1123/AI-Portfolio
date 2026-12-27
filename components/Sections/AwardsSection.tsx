"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Eye,
  GraduationCap,
  Medal,
  Shield,
  Trophy,
  X,
} from "lucide-react";
import { useAudio } from "@/context/AudioContext";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface HonorItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  badge: string;
  category: string;
  description: string;
  icon: "trophy" | "briefcase" | "medal" | "cap" | "code" | "shield" | "award";
  image?: string;
}

const HONORS: HonorItem[] = [
  {
    id: "01",
    year: "2026",
    title: "B.Tech CSE — First Division With Distinction",
    organization: "Bikaner Technical University (SGI, Sri Ganganagar)",
    badge: "8.82 CGPA",
    category: "ACADEMIC EXCELLENCE",
    description:
      "Graduated with 168 credits, A++ in Project-II, Seminar & SODECA Co-Curricular Activities, and approx. 83.79% equivalent.",
    icon: "cap",
    image: `${BASE_PATH}/documents/btech-marksheet-8th-sem.jpg`,
  },
  {
    id: "02",
    year: "2025 – 2026",
    title: "Software Engineer — Full-Time Recognition",
    organization: "PiZone Infotech Solution Pvt. Ltd",
    badge: "VERIFIED EXP",
    category: "INDUSTRY DELIVERY",
    description:
      "Recognized for full-stack enterprise contributions across C# .NET Core Web APIs, Angular modules, and SQL Server (SSMS).",
    icon: "briefcase",
    image: `${BASE_PATH}/documents/pizone-experience-letter.jpg`,
  },
  {
    id: "03",
    year: "2025",
    title: "Certificate of Merit — Cricket & Kabbadi",
    organization: "Surendera Group of Institutions",
    badge: "2 YRS CAPTAIN",
    category: "SPORTS LEADERSHIP",
    description:
      "Honored for outstanding performance in Cricket & Kabbadi; led the college Cricket team for 2 consecutive years.",
    icon: "trophy",
    image: `${BASE_PATH}/documents/merit-certificate-2025.jpg`,
  },
  {
    id: "04",
    year: "2023 – 2024",
    title: "Triple Internship Milestone (×3)",
    organization: "PiZone Infotech (×2) & urbanchat (×1)",
    badge: "3 INTERNSHIPS",
    category: "EARLY CAREER",
    description:
      "Completed 3 hands-on industry internships mastering MERN stack, OpenAI integration, WebSockets, and .NET Core APIs.",
    icon: "code",
  },
  {
    id: "05",
    year: "2021",
    title: "Senior Secondary Distinction (Science)",
    organization: "RBSE, Ajmer (Seth GLB SD SR SS)",
    badge: "95.80%",
    category: "BOARD HONOR",
    description:
      "Scored 479/500 with Distinction in Physics (97), Chemistry (97), Mathematics (95), and 100/100 in additional subject.",
    icon: "medal",
    image: `${BASE_PATH}/documents/12th-marksheet-2021.jpg`,
  },
  {
    id: "06",
    year: "2021",
    title: "NDA Examination Appearance",
    organization: "National Defence Academy (UPSC)",
    badge: "NDA 2021",
    category: "COMPETITIVE EXAM",
    description:
      "Appeared for the prestigious National Defence Academy examination alongside senior secondary board preparations.",
    icon: "shield",
  },
  {
    id: "07",
    year: "2019",
    title: "Secondary Examination — First Division",
    organization: "RBSE, Ajmer (Shri Girdhari Lal Model SR SS)",
    badge: "86.50%",
    category: "BOARD HONOR",
    description:
      "Scored 519/600 with Distinction across all 6 core subjects including 96 in IT and 98 in Physical & Health Education.",
    icon: "award",
    image: `${BASE_PATH}/documents/10th-marksheet-2019.jpg`,
  },
  {
    id: "08",
    year: "VERIFIED",
    title: "RS-CIT Computer Certification",
    organization: "VMOU / RKCL Rajasthan",
    badge: "75 / 100",
    category: "CERTIFICATION",
    description:
      "Certified in computer fundamentals, productivity suites, and digital literacy with 75% marks.",
    icon: "award",
  },
];

const GLYPHS = "█▓▒░#01*+<>";

// Unique Cyber-Decode Scramble Heading Animation (completely distinct from other sections)
const ScrambleTitle: React.FC<{ text: string }> = ({ text }) => {
  const [display, setDisplay] = useState(text);
  const [triggerCount, setTriggerCount] = useState(0);

  useEffect(() => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      iteration += 1 / 2;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 28);
    return () => window.clearInterval(interval);
  }, [text, triggerCount]);

  return (
    <motion.h2
      onMouseEnter={() => setTriggerCount((c) => c + 1)}
      initial={{ opacity: 0, letterSpacing: "0.28em" }}
      whileInView={{ opacity: 1, letterSpacing: "0.04em" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="font-display font-black uppercase leading-[1.08] text-transparent bg-clip-text bg-gradient-to-r from-hud-text via-primary-light to-primary glow-text cursor-pointer select-none"
      style={{ fontSize: "clamp(1.85rem, 4.8vw, 3.6rem)" }}
      title="Hover to replay decode animation"
    >
      {display}
    </motion.h2>
  );
};

const getIcon = (icon: HonorItem["icon"]) => {
  switch (icon) {
    case "trophy":
      return Trophy;
    case "briefcase":
      return Briefcase;
    case "medal":
      return Medal;
    case "cap":
      return GraduationCap;
    case "code":
      return Code2;
    case "shield":
      return Shield;
    default:
      return Award;
  }
};

export const AwardsSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [previewHonor, setPreviewHonor] = useState<HonorItem | null>(null);
  const { playHover, playLaser } = useAudio();

  useEffect(() => {
    if (!previewHonor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewHonor(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewHonor]);

  return (
    <section
      id="awards"
      className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Vertical Ambient Glow Beam */}
      <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[320px] bg-primary/[0.06] blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Centered Scramble-Decode Title */}
        <div className="mb-16 text-center flex flex-col items-center">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.28em] text-primary uppercase">
            <Trophy className="h-3.5 w-3.5 animate-pulse" />
            <span>06 // HALL OF HONORS &amp; MILESTONES</span>
          </div>

          <ScrambleTitle text="INDUSTRY AWARDS & RECOGNITION" />

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="mt-4 h-[2px] w-48 sm:w-80 bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_16px_var(--primary)]"
          />

          <p className="mt-4 max-w-xl text-xs sm:text-sm text-hud-muted leading-relaxed">
            Academic distinctions, verified engineering delivery, sports
            leadership, and milestone certifications along an interactive 3D
            laser timeline. Click any verified honor to inspect its document.
          </p>
        </div>

        {/* ── 3D ALTERNATING TROPHY SPINE TIMELINE (ZERO CARDS!) ── */}
        <div className="relative">
          {/* Central Glowing Energy Spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-primary/45 to-transparent overflow-hidden"
          >
            <motion.div
              animate={{ y: ["-20%", "140%"] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "linear",
              }}
              className="h-28 w-full bg-gradient-to-b from-transparent via-primary-light to-transparent shadow-[0_0_18px_var(--primary)]"
            />
          </div>

          <div className="flex flex-col gap-12 sm:gap-14">
            {HONORS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isHovered = hoveredId === item.id;
              const Icon = getIcon(item.icon);

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => {
                    setHoveredId(item.id);
                    playHover();
                  }}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center"
                >
                  {/* 3D Spinning Medal Node on the Center Spine */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      animate={
                        isHovered
                          ? { rotateY: 360, scale: 1.25 }
                          : { rotateY: 0, scale: 1 }
                      }
                      transition={{ duration: 0.7, ease: "easeInOut" }}
                      style={{ transformStyle: "preserve-3d" }}
                      className={`relative flex h-12 w-12 items-center justify-center cut-corner-10 border-2 transition-all duration-300 ${
                        isHovered
                          ? "border-primary-light bg-primary text-bg shadow-[0_0_32px_var(--primary)]"
                          : "border-primary/60 bg-bg-secondary text-primary shadow-[0_0_18px_var(--glow)]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                  </div>

                  {/* Open-Space Content Wing (Alternates Left / Right on Desktop) */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isLeft ? -36 : 36,
                    }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.05,
                      ease: "easeOut",
                    }}
                    className={`pl-16 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-14 md:text-right"
                        : "md:col-start-2 md:pl-14 md:text-left"
                    }`}
                  >
                    {/* Minimal Glowing Line Accent (NO Box/Card!) */}
                    <div
                      className={`flex flex-wrap items-center gap-2.5 mb-2 font-mono text-[10px] tracking-[0.18em] uppercase ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      <span className="text-primary font-bold">
                        {item.year}
                      </span>
                      <span className="text-hud-muted">//</span>
                      <span className="text-hud-muted">{item.category}</span>
                      <motion.span
                        animate={{
                          boxShadow: [
                            "0 0 0px transparent",
                            "0 0 14px var(--glow)",
                            "0 0 0px transparent",
                          ],
                        }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.35,
                        }}
                        className="relative overflow-hidden cut-corner-button border border-primary/50 bg-primary/15 px-2 py-0.5 font-bold text-primary"
                      >
                        <motion.span
                          aria-hidden="true"
                          animate={{ x: ["-140%", "220%"] }}
                          transition={{
                            duration: 3.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: idx * 0.45,
                            repeatDelay: 1.4,
                          }}
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                        />
                        <span className="relative z-10">{item.badge}</span>
                      </motion.span>
                    </div>

                    {/* Engraved Trophy Heading — Crisp Solid White + Smooth Moving Wave Animation */}
                    <motion.h3
                      initial={{ opacity: 0.9, x: isLeft ? -16 : 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      whileHover={{ scale: 1.03 }}
                      className={`font-display text-lg sm:text-2xl font-black text-hud-text leading-tight cursor-default origin-left ${
                        isLeft ? "md:origin-right" : ""
                      }`}
                    >
                      {item.title.split(" ").map((word, wIdx) => (
                        <motion.span
                          key={`${item.id}-hw-${wIdx}`}
                          animate={{
                            y: [0, -3.5, 0],
                            textShadow: [
                              "0 0 0px rgba(255,255,255,0)",
                              isHovered
                                ? "0 0 18px rgba(255,255,255,0.55)"
                                : "0 0 12px rgba(255,255,255,0.28)",
                              "0 0 0px rgba(255,255,255,0)",
                            ],
                          }}
                          transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: idx * 0.22 + wIdx * 0.14,
                          }}
                          className="inline-block mr-[0.28em] text-hud-text"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.h3>

                    <div className="mt-1 font-mono text-xs text-primary/85 font-semibold">
                      {item.organization}
                    </div>

                    <p className="mt-2 text-xs sm:text-sm text-hud-muted leading-relaxed">
                      {item.description}
                    </p>

                    {item.image && (
                      <div
                        className={`mt-3 flex ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            playLaser();
                            setPreviewHonor(item);
                          }}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-primary hover:underline"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>VIEW VERIFIED DOCUMENT ↗</span>
                        </button>
                      </div>
                    )}

                    {/* Subtle Horizontal Laser Rule */}
                    <div
                      className={`mt-4 h-[1px] w-full transition-all duration-300 ${
                        isHovered
                          ? "bg-gradient-to-r from-primary/70 via-primary-light to-transparent shadow-[0_0_10px_var(--primary)]"
                          : "bg-primary/15"
                      } ${isLeft ? "md:bg-gradient-to-l" : ""}`}
                    />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Screen Document Lightbox */}
      <AnimatePresence>
        {previewHonor && previewHonor.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewHonor(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/92 p-4 sm:p-8 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, rotateX: 12 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col max-w-3xl max-h-[90vh] w-full cut-corner-14 border border-primary/60 bg-bg-secondary p-3 sm:p-4 shadow-[0_0_55px_var(--glow)]"
            >
              <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-primary/20">
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-bold text-hud-text truncate">
                    {previewHonor.title}
                  </div>
                  <div className="font-mono text-[10px] text-primary">
                    {previewHonor.organization} • {previewHonor.badge}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewHonor.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 cut-corner-button border border-primary/40 bg-primary/15 px-3 py-1.5 font-mono text-[10px] font-bold text-primary hover:bg-primary hover:text-bg transition-colors"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>OPEN</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewHonor(null)}
                    aria-label="Close document preview"
                    className="flex h-8 w-8 items-center justify-center cut-corner-button border border-primary/40 bg-bg text-hud-muted hover:border-primary hover:text-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto flex items-center justify-center bg-bg cut-corner-10 border border-primary/25 p-2">
                <img
                  src={previewHonor.image}
                  alt={previewHonor.title}
                  className="max-h-[72vh] w-auto object-contain rounded"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
