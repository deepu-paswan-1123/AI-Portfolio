"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  FileBadge2,
  GraduationCap,
  Pause,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAudio } from "@/context/AudioContext";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface CredentialItem {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  date: string;
  credentialId: string;
  kind: "MARKSHEET" | "EXPERIENCE" | "MERIT";
  highlight: string;
  details: string;
  image?: string;
}

const CREDENTIALS: CredentialItem[] = [
  {
    id: "01",
    title: "B.Tech CSE — 8th Semester Marksheet",
    shortTitle: "B.TECH 8TH SEM",
    issuer: "Bikaner Technical University (BTU)",
    date: "MAY 2026",
    credentialId: "22ESUCS004",
    kind: "MARKSHEET",
    highlight: "8.82 CGPA • DISTINCTION",
    details:
      "168 Credits Earned • First Division With Distinction • Surendera Group of Institutions",
    image: `${BASE_PATH}/documents/btech-marksheet-8th-sem.jpg`,
  },
  {
    id: "02",
    title: "12th Senior Secondary (Science)",
    shortTitle: "12TH RBSE",
    issuer: "RBSE, Ajmer (Rajasthan)",
    date: "JULY 2021",
    credentialId: "1705520",
    kind: "MARKSHEET",
    highlight: "95.80% • 479/500",
    details:
      "Physics 97D • Chemistry 97D • Maths 95D • Hindi 95 • English 95 • Add. 100/100",
    image: `${BASE_PATH}/documents/12th-marksheet-2021.jpg`,
  },
  {
    id: "03",
    title: "10th Secondary Examination",
    shortTitle: "10TH RBSE",
    issuer: "RBSE, Ajmer (Rajasthan)",
    date: "JUNE 2019",
    credentialId: "2147956",
    kind: "MARKSHEET",
    highlight: "86.50% • 519/600",
    details:
      "Hindi 94D • Punjabi 92D • English 87D • Science 86D • FIT 96 • Physical Ed. 98",
    image: `${BASE_PATH}/documents/10th-marksheet-2019.jpg`,
  },
  {
    id: "04",
    title: "Software Engineer Experience Letter",
    shortTitle: "PIZONE EXP.",
    issuer: "PiZone Infotech Solution Pvt. Ltd",
    date: "JUN 2026",
    credentialId: "10 MAR 25 – 29 MAY 26",
    kind: "EXPERIENCE",
    highlight: "VERIFIED FULL-TIME",
    details:
      "C# .NET Core Web APIs • Angular • SQL Server (SSMS) • Issued by Kopal Agarwal (HR)",
    image: `${BASE_PATH}/documents/pizone-experience-letter.jpg`,
  },
  {
    id: "05",
    title: "Certificate of Merit (Cricket & Kabbadi)",
    shortTitle: "SGI MERIT",
    issuer: "Surendera Group of Institutions",
    date: "MAR 2025",
    credentialId: "SESSION 2024–25",
    kind: "MERIT",
    highlight: "2 YRS TEAM LEADER",
    details:
      "Outstanding performance in Cricket & Kabbadi • Led college Cricket team for 2 years",
    image: `${BASE_PATH}/documents/merit-certificate-2025.jpg`,
  },
  {
    id: "06",
    title: "RS-CIT Computer Certification",
    shortTitle: "RS-CIT",
    issuer: "VMOU / RKCL Rajasthan",
    date: "VERIFIED",
    credentialId: "75 / 100 MARKS",
    kind: "MERIT",
    highlight: "75% SCORE",
    details:
      "Computer Fundamentals • MS Office • Digital Literacy & Productivity Certification",
  },
  {
    id: "07",
    title: "PiZone Internship Certificates (×2)",
    shortTitle: "PIZONE ×2",
    issuer: "PiZone Infotech",
    date: "MAY 2023+",
    credentialId: "PIZONE-INT-202305",
    kind: "EXPERIENCE",
    highlight: "2 INTERNSHIPS",
    details:
      "Full-Stack Development • Angular • .NET Core Web APIs • SQL Server Optimization",
  },
  {
    id: "08",
    title: "Urbanchat Internship Certificate",
    shortTitle: "URBANCHAT",
    issuer: "urbanchat",
    date: "SEP 2023",
    credentialId: "URBAN-INT-202309",
    kind: "EXPERIENCE",
    highlight: "1 INTERNSHIP",
    details:
      "MERN Stack • React.js • Node.js • OpenAI Integration • Real-Time WebSockets",
  },
  {
    id: "09",
    title: "11th Senior Secondary (Science)",
    shortTitle: "11TH RBSE",
    issuer: "Seth G.L. Bihani S.D. Sr. Sec. School, SGNR",
    date: "APR 2020",
    credentialId: "ROLL 11202 • SR 35850",
    kind: "MARKSHEET",
    highlight: "88.80% • 444/500 • RANK 3",
    details:
      "Hindi 91 • English 90 • Maths 90 • Chemistry 88 • Physics 85 • Jeevan Kaushal 84/100 (Grade A) • First Division",
    image: `${BASE_PATH}/documents/11th-marksheet-2020.jpg`,
  },
  {
    id: "10",
    title: "9th Secondary Examination",
    shortTitle: "9TH GRADE",
    issuer: "Shri Girdhari Lal Sr. Sec. School, SGNR",
    date: "APR 2018",
    credentialId: "ROLL 907 • SR 2152",
    kind: "MARKSHEET",
    highlight: "88.17% • 1058/1200 • RANK 2",
    details:
      "Social Science 186D • Maths 181D • Punjabi 176D • Hindi 175D • English 172D • Science 168D • FIT 193/200 (A) • First Division",
    image: `${BASE_PATH}/documents/9th-marksheet-2018.jpg`,
  },
  {
    id: "11",
    title: "8th Board Elementary Education Certificate",
    shortTitle: "8TH BOARD",
    issuer: "Rajasthan Elementary Education Board",
    date: "JUN 2017",
    credentialId: "SR 0226186 • ENR 0946699",
    kind: "MARKSHEET",
    highlight: "OVERALL GRADE A",
    details:
      "Hindi A+ • Punjabi A+ • English A • Science A • Maths A • Social Science B • Work Exp. A+ • Health & PE A+ • Art Ed. A+",
    image: `${BASE_PATH}/documents/8th-marksheet-2017.jpg`,
  },
  {
    id: "12",
    title: "Domino's Junior Pizza Maker Certificate",
    shortTitle: "DOMINO'S",
    issuer: "Domino's Pizza / Jubilant FoodWorks",
    date: "DEC 2022",
    credentialId: "10-12-2022",
    kind: "MERIT",
    highlight: "TRAINING CERTIFICATE",
    details:
      "Hands-on Domino's Pizza store training • Dough flipping, sauce, cheese & toppings • Signed by Store Manager",
    image: `${BASE_PATH}/documents/dominos-certificate-2022.jpg`,
  },
  {
    id: "13",
    title: "Bhartiya Sanskriti Gyan Pariksha",
    shortTitle: "BSGP 2017",
    issuer: "Gayatri Teerth, Shantikunj, Haridwar",
    date: "2016–17",
    credentialId: "ROLL 2842 • REF 0581/9",
    kind: "MERIT",
    highlight: "BEST CATEGORY (श्रेष्ठ)",
    details:
      "Class 8 National Moral & Cultural Values Exam • Best Category (51–80 Marks) • Akhil Vishwa Gayatri Pariwar",
    image: `${BASE_PATH}/documents/bhartiya-sanskriti-certificate-2017.jpg`,
  },
];

// Unique Hologram-Seal Stamp + Skew Ribbon + Rotating Emblem + Watermark Ripple Heading
// (Distinct from Hero float, About bob, Skills 3D tilt, Projects shutter-boot/slot-roll, Testimonials sine wave, Awards scramble, Contact laser-tracking)
const WordByWordHeading: React.FC = () => {
  const accChars = "ACCREDITATIONS".split("");
  return (
    <h2
      aria-label="CERTIFICATES & ACCREDITATIONS"
      className="font-display font-black uppercase tracking-[0.04em] leading-[1.12] flex flex-wrap items-center gap-x-3.5 gap-y-2 select-none"
      style={{ fontSize: "clamp(1.8rem, 4vw, 3.1rem)" }}
    >
      {/* CERTIFICATES — Diagonal Skew Entrance + Solid Crisp White + Moving Light Glow */}
      <motion.span
        initial={{ opacity: 0.9, x: -24, skewX: -14 }}
        whileInView={{ opacity: 1, x: 0, skewX: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative inline-block overflow-hidden"
      >
        <motion.span
          animate={{
            y: [0, -3, 0],
            textShadow: [
              "0 0 0px rgba(255,255,255,0)",
              "0 0 22px rgba(255,255,255,0.45)",
              "0 0 0px rgba(255,255,255,0)",
            ],
          }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block text-hud-text"
        >
          CERTIFICATES
        </motion.span>
      </motion.span>

      {/* & — Spinning Accreditation Hologram Seal Emblem */}
      <motion.span
        initial={{ opacity: 1, scale: 0.6, rotate: -180 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.14 }}
        className="relative inline-flex h-[1.12em] w-[1.12em] items-center justify-center shrink-0"
      >
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-dashed border-primary/80 shadow-[0_0_16px_var(--glow)]"
        />
        <motion.span
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[14%] rounded-[4px] border border-primary-light/60"
        />
        <span className="relative text-[0.68em] font-black text-hud-text drop-shadow-[0_0_12px_var(--primary)]">
          &amp;
        </span>
      </motion.span>

      {/* ACCREDITATIONS — Solid Crisp White + Continuous Domino ScaleY Ripple */}
      <motion.span
        initial={{ opacity: 0.9, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-baseline flex-wrap"
      >
        {accChars.map((ch, idx) => (
          <motion.span
            key={`acc-${idx}`}
            animate={{
              scaleY: [1, 1.18, 0.94, 1],
              textShadow: [
                "0 0 0px rgba(255,255,255,0)",
                "0 0 18px var(--primary)",
                "0 0 6px var(--glow)",
                "0 0 0px rgba(255,255,255,0)",
              ],
            }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: "easeInOut",
              delay: idx * 0.08,
            }}
            whileHover={{ scaleY: 1.3 }}
            className="inline-block origin-bottom text-hud-text cursor-default"
          >
            {ch}
          </motion.span>
        ))}
      </motion.span>
    </h2>
  );
};

export const CertificatesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [previewDoc, setPreviewDoc] = useState<CredentialItem | null>(null);
  const dragStartRef = useRef<number | null>(null);
  const { playClick, playHover, playLaser } = useAudio();

  const total = CREDENTIALS.length;
  const activeDoc = CREDENTIALS[activeIndex];
  const angleStep = 360 / total; // 45deg per item
  const ringAngle = -activeIndex * angleStep;

  const rotateNext = () => {
    playClick();
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const rotatePrev = () => {
    playClick();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // True auto-advance every 3.6s (only stops when user clicks PAUSE or opens lightbox)
  useEffect(() => {
    if (!isAutoPlaying || previewDoc) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, previewDoc, total]);

  useEffect(() => {
    if (!previewDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewDoc(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewDoc]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartRef.current === null) return;
    const delta = e.clientX - dragStartRef.current;
    dragStartRef.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) rotateNext();
      else rotatePrev();
    }
  };

  return (
    <section
      id="certificates"
      className="relative min-h-screen w-full py-24 overflow-hidden flex flex-col justify-center"
    >
      {/* Ambient Hologram Aura */}
      <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[740px] rounded-full bg-primary/10 blur-[150px]" />

      {/* Header + Subtle Scrolling Ticker */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 lg:px-20 mb-8">
        <div className="mb-3 inline-flex items-center gap-2 cut-corner-button border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.22em] text-primary uppercase shadow-[0_0_14px_var(--glow)]">
          <ShieldCheck className="h-3.5 w-3.5 animate-pulse" />
          <span>04 // 3D CREDENTIAL VAULT</span>
        </div>

        <WordByWordHeading />

        {/* Subtle Auto-Scrolling Ribbon Under Heading */}
        <div className="mt-3 w-full overflow-hidden border-y border-primary/20 bg-primary/[0.04] py-1.5 select-none">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap w-max font-mono text-[10.5px] tracking-[0.28em] text-primary/85 uppercase"
          >
            {[0, 1].map((dup) => (
              <span key={dup} className="pr-10">
                8.82 CGPA BTU  •  95.80% 12TH  •  88.80% 11TH  •  86.50% 10TH  •  88.17% 9TH  •  8TH GRADE A  •  PIZONE ENGINEER  •  3 INTERNSHIPS  •  SGI CRICKET CAPTAIN  •  DOMINO'S 2022  •  BSGP BEST  •  RS-CIT 75%  •  
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── RESPONSIVE SPLIT STAGE: LEFT = 3D HOLOGRAM RING | RIGHT = SPOTLIGHT + INDEX ── */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: 3D Revolving Hologram Cylinder + Pedestal */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative w-full flex flex-col items-center justify-center py-4 sm:py-6 select-none cursor-grab active:cursor-grabbing"
              style={{ perspective: "1450px" }}
            >
              {/* 3D Ring */}
              <div className="relative h-[280px] sm:h-[320px] w-full flex items-center justify-center">
                <motion.div
                  animate={{ rotateY: ringAngle }}
                  transition={{
                    type: "spring",
                    stiffness: 65,
                    damping: 18,
                    mass: 1,
                  }}
                  className="relative w-[170px] sm:w-[192px] h-[225px] sm:h-[255px]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {CREDENTIALS.map((doc, idx) => {
                    const isFront = idx === activeIndex;
                    const itemAngle = idx * angleStep;
                    const Icon =
                      doc.kind === "MARKSHEET"
                        ? GraduationCap
                        : doc.kind === "EXPERIENCE"
                        ? FileBadge2
                        : Award;

                    return (
                      <div
                        key={doc.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isFront && doc.image) {
                            playLaser();
                            setPreviewDoc(doc);
                          } else {
                            playClick();
                            setActiveIndex(idx);
                          }
                        }}
                        style={{
                          transform: `rotateY(${itemAngle}deg) translateZ(340px)`,
                          backfaceVisibility: "hidden",
                        }}
                        className={`absolute inset-0 cursor-pointer overflow-hidden cut-corner-14 border transition-all duration-500 ${
                          isFront
                            ? "border-primary bg-bg shadow-[0_0_42px_var(--glow)] opacity-100"
                            : "border-primary/30 bg-bg/90 opacity-60 hover:opacity-95"
                        }`}
                      >
                        {doc.image ? (
                          <div className="relative h-full w-full bg-bg flex items-center justify-center p-1">
                            <img
                              src={doc.image}
                              alt={doc.title}
                              draggable={false}
                              className="h-full w-full object-contain rounded-[6px]"
                            />
                          </div>
                        ) : (
                          <div className="h-full w-full flex flex-col items-center justify-center gap-3 p-4 bg-[radial-gradient(circle_at_center,var(--glow),transparent_72%)]">
                            <Icon className="h-11 w-11 text-primary drop-shadow-[0_0_14px_var(--primary)]" />
                            <span className="font-mono text-[9px] tracking-[0.2em] text-primary uppercase">
                              VERIFIED
                            </span>
                            <span className="font-display text-sm font-black text-hud-text text-center">
                              {doc.highlight}
                            </span>
                            <span className="font-mono text-[9px] text-hud-muted text-center">
                              {doc.shortTitle}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Rotating Laser Pedestal Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none -mt-12 h-20 w-full flex items-center justify-center"
                style={{ perspective: "600px" }}
              >
                <div
                  className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-full border border-primary/45 shadow-[0_0_55px_var(--glow)]"
                  style={{ transform: "rotateX(77deg)" }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 18,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-primary/50"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-7 rounded-full border border-primary-light/40"
                  />
                  <div className="absolute inset-12 rounded-full bg-primary/20 blur-xl" />
                </div>
              </div>
            </div>

            {/* Compact Controls Under 3D Ring */}
            <div className="mt-2 flex items-center gap-2.5">
              <button
                type="button"
                onClick={rotatePrev}
                onMouseEnter={playHover}
                aria-label="Previous credential"
                className="flex h-9 w-9 items-center justify-center cut-corner-button border border-primary/40 bg-bg-secondary text-primary hover:bg-primary hover:text-bg transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setIsAutoPlaying((v) => !v);
                }}
                onMouseEnter={playHover}
                className={`inline-flex items-center gap-1.5 cut-corner-button border px-4 py-2 font-mono text-[10px] font-bold tracking-widest uppercase transition-all ${
                  isAutoPlaying
                    ? "border-primary bg-primary/15 text-primary shadow-[0_0_12px_var(--glow)]"
                    : "border-primary/30 bg-bg-secondary text-hud-muted hover:border-primary hover:text-primary"
                }`}
              >
                {isAutoPlaying ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
                <span>{isAutoPlaying ? "AUTO ON" : "PAUSED"}</span>
              </button>
              <button
                type="button"
                onClick={rotateNext}
                onMouseEnter={playHover}
                aria-label="Next credential"
                className="flex h-9 w-9 items-center justify-center cut-corner-button border border-primary/40 bg-bg-secondary text-primary hover:bg-primary hover:text-bg transition-all"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* RIGHT: Active Spotlight Readout + Interactive Ledger List */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Active Credential Spotlight */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDoc.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden border-l-2 border-primary bg-bg-secondary/65 px-5 sm:px-6 py-5 backdrop-blur-xl"
              >
                {/* Live Auto-Advance Progress Line */}
                {isAutoPlaying && !previewDoc && (
                  <motion.div
                    key={`bar-${activeDoc.id}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 3.6, ease: "linear" }}
                    className="origin-left absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-primary-light to-primary shadow-[0_0_10px_var(--primary)]"
                  />
                )}

                <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-primary uppercase">
                  <span className="truncate">{activeDoc.issuer}</span>
                  <span className="shrink-0 text-hud-muted">
                    {activeDoc.id} / {String(total).padStart(2, "0")}
                  </span>
                </div>

                <motion.h3
                  initial={{ opacity: 1, y: 8 }}
                  animate={{
                    opacity: 1,
                    y: [0, -2, 0],
                    textShadow: [
                      "0 0 0px rgba(255,255,255,0)",
                      "0 0 16px rgba(255,255,255,0.32)",
                      "0 0 0px rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{
                    y: { duration: 3.0, repeat: Infinity, ease: "easeInOut" },
                    textShadow: { duration: 3.0, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="mt-1.5 font-display text-lg sm:text-2xl font-black text-hud-text leading-tight"
                >
                  {activeDoc.title}
                </motion.h3>

                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 0px transparent",
                      "0 0 16px var(--glow)",
                      "0 0 0px transparent",
                    ],
                  }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mt-2 inline-block overflow-hidden cut-corner-button border border-primary/50 bg-primary/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-primary"
                >
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ["-140%", "220%"] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                      repeatDelay: 1.0,
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <span className="relative z-10">{activeDoc.highlight}</span>
                </motion.div>

                <p className="mt-2.5 font-mono text-xs text-hud-muted leading-relaxed flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  {activeDoc.details.split("•").map((part, pIdx, arr) => (
                    <motion.span
                      key={`${activeDoc.id}-d-${pIdx}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.08 + pIdx * 0.06 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <span className="hover:text-hud-text transition-colors">
                        {part.trim()}
                      </span>
                      {pIdx < arr.length - 1 && (
                        <motion.span
                          animate={{ opacity: [0.35, 1, 0.35] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: pIdx * 0.25,
                          }}
                          className="text-primary"
                        >
                          •
                        </motion.span>
                      )}
                    </motion.span>
                  ))}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {activeDoc.image ? (
                    <button
                      type="button"
                      onClick={() => {
                        playLaser();
                        setPreviewDoc(activeDoc);
                      }}
                      onMouseEnter={playHover}
                      className="inline-flex items-center gap-2 cut-corner-button bg-primary px-4 py-2 font-mono text-xs font-bold text-bg hover:bg-primary-light hover:shadow-[0_0_20px_var(--glow)] transition-all"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>INSPECT DOCUMENT</span>
                    </button>
                  ) : (
                    <span className="font-mono text-[10px] text-emerald-400">
                      ● RECORDED &amp; VERIFIED
                    </span>
                  )}
                  <span className="font-mono text-[10px] text-hud-muted">
                    ID: {activeDoc.credentialId}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Minimal Ledger Index (No Cards!) */}
            <div className="divide-y divide-primary/15 border-y border-primary/20">
              {CREDENTIALS.map((doc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      setActiveIndex(idx);
                    }}
                    onMouseEnter={playHover}
                    className={`group w-full flex items-center justify-between gap-3 py-2.5 px-3 text-left transition-all duration-200 ${
                      isActive
                        ? "bg-primary/15 text-hud-text border-l-2 border-primary"
                        : "hover:bg-primary/[0.06] text-hud-muted"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums ${
                          isActive ? "text-primary" : "text-primary/50"
                        }`}
                      >
                        {doc.id}
                      </span>
                      <span className="font-display text-xs sm:text-sm font-bold truncate group-hover:text-hud-text">
                        {doc.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline font-mono text-[9.5px] text-primary font-semibold">
                        {doc.date}
                      </span>
                      {doc.image && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            playLaser();
                            setPreviewDoc(doc);
                          }}
                          className="font-mono text-[9.5px] font-bold text-primary hover:underline cursor-pointer"
                        >
                          VIEW ↗
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Document Lightbox */}
      <AnimatePresence>
        {previewDoc && previewDoc.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewDoc(null)}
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
                    {previewDoc.title}
                  </div>
                  <div className="font-mono text-[10px] text-primary">
                    {previewDoc.issuer} • {previewDoc.highlight}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewDoc.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 cut-corner-button border border-primary/40 bg-primary/15 px-3 py-1.5 font-mono text-[10px] font-bold text-primary hover:bg-primary hover:text-bg transition-colors"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>OPEN</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    aria-label="Close document preview"
                    className="flex h-8 w-8 items-center justify-center cut-corner-button border border-primary/40 bg-bg text-hud-muted hover:border-primary hover:text-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto flex items-center justify-center bg-bg cut-corner-10 border border-primary/25 p-2">
                <img
                  src={previewDoc.image}
                  alt={previewDoc.title}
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
