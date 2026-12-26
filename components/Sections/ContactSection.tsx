"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Check,
  ChevronDown,
  Code2,
  Copy,
  Globe,
  Briefcase,
  Mail,
  Phone,
  Radio,
  Send,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useAudio } from "@/context/AudioContext";

const PROJECT_TYPES = [
  { label: "Full-Stack Web App (.NET / MERN)", tag: "ENTERPRISE" },
  { label: "AI Automation & Agents", tag: "OPENAI / AI" },
  { label: "E-Commerce Storefront", tag: "COMMERCE" },
  { label: "Freelance Website & Design", tag: "INFINITY BYTE" },
  { label: "Full-Time Role / Hiring", tag: "CAREER" },
];

export const ContactSection: React.FC = () => {
  const { contact, status, name } = portfolioData.aboutMe;
  const { playClick, playHover, playSuccess, playLaser } = useAudio();

  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    senderName: "",
    senderEmail: "",
    projectType: PROJECT_TYPES[0].label,
    message: "",
  });

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    playSuccess();
    setTimeout(() => setCopied(false), 3000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSuccess();
    setFormSent(true);

    const primary =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--primary")
        .trim() || "#00E5FF";
    try {
      confetti({
        particleCount: 65,
        spread: 80,
        origin: { y: 0.6 },
        colors: [primary, "#FFFFFF"],
      });
    } catch {
      // Ignore if canvas unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-20 overflow-hidden flex flex-col justify-between"
    >
      {/* ── PULSING 3D SONAR / PORTAL RINGS IN BACKGROUND ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        {[340, 520, 720].map((size, idx) => (
          <motion.span
            key={size}
            animate={{
              scale: [0.92, 1.06, 0.92],
              opacity: [0.06, 0.16, 0.06],
            }}
            transition={{
              duration: 5 + idx * 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: idx * 0.6,
            }}
            style={{ width: size, height: size }}
            className="absolute rounded-full border border-primary/40"
          />
        ))}
        <div className="h-[460px] w-[460px] rounded-full bg-primary/10 blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* ── UNIQUE SPLIT-PORTAL LASER CONVERGENCE HEADING ── */}
        <div
          className="mb-16 text-center flex flex-col items-center"
          style={{ perspective: "1000px" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.32em] text-primary uppercase"
          >
            <Radio className="h-3.5 w-3.5 animate-ping" />
            <span>07 // SECURE TRANSMISSION PORTAL</span>
          </motion.div>

          {/* 3-Part Live Continuous Kinetic Title — Real Constant Motion */}
          <div className="relative flex items-center justify-center">
            {/* Orbiting Crosshair Pulse behind "DIRECT" */}
            <motion.span
              animate={{ scale: [0.85, 1.55, 0.85], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
              aria-hidden="true"
              className="pointer-events-none absolute h-20 w-44 rounded-full border border-primary/70"
            />

            <h2
              aria-label="INITIALIZE DIRECT PROTOCOL"
              className="relative z-10 font-display font-black uppercase leading-[1.05] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 select-none"
              style={{ fontSize: "clamp(2rem, 5.2vw, 4.1rem)" }}
            >
              {/* INITIALIZE — continuous breathing tracking motion */}
              <motion.span
                animate={{
                  letterSpacing: ["0.03em", "0.1em", "0.03em"],
                  x: [-4, 0, -4],
                }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block text-hud-text"
              >
                INITIALIZE
              </motion.span>

              {/* DIRECT — continuous 3D pulse + letter-by-letter floating bounce */}
              <span className="inline-flex items-center">
                {"DIRECT".split("").map((char, idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      y: [0, -10, 0, 4, 0],
                      scale: [1, 1.15, 1],
                      rotateY: [0, 18, 0, -18, 0],
                    }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.14,
                    }}
                    className="inline-block text-primary drop-shadow-[0_0_24px_var(--primary)]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>

              {/* PROTOCOL — continuous mirror breathing tracking motion */}
              <motion.span
                animate={{
                  letterSpacing: ["0.03em", "0.1em", "0.03em"],
                  x: [4, 0, 4],
                }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block text-hud-text"
              >
                PROTOCOL
              </motion.span>
            </h2>

            {/* Continuous Sweeping Vertical Laser Bar Across Heading */}
            <motion.span
              animate={{ x: ["-240%", "240%"] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-primary/25 to-transparent blur-[2px] z-20"
            />
          </div>

          {/* Expanding Energy Collision Shockwave Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="mt-5 h-[2px] w-60 sm:w-[460px] bg-gradient-to-r from-transparent via-primary-light to-transparent shadow-[0_0_22px_var(--primary)]"
          />

          <p className="mt-4 max-w-xl text-xs sm:text-sm text-hud-muted leading-relaxed">
            Open for full-stack roles (.NET Core &amp; MERN), AI automation
            systems, and freelance web development via Infinity Byte.
          </p>
        </div>

        {/* ── OPEN-SPACE 2-COLUMN PORTAL (ZERO HEAVY BOXES!) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Open-Space Direct Signal Channels */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 flex flex-col gap-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-emerald-400 uppercase mb-3">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span>{status}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-black text-hud-text leading-tight">
                LET&apos;S BUILD SOMETHING{" "}
                <span className="text-primary">UNFORGETTABLE.</span>
              </h3>

              <p className="mt-3 text-sm text-hud-muted leading-relaxed">
                Whether you&apos;re hiring a full-stack engineer, planning an AI
                workflow, or launching a brand storefront — send a direct signal
                anytime.
              </p>
            </div>

            {/* Sleek Email Copy Row (Open-space underline style) */}
            <div className="border-y border-primary/20 py-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <span className="font-mono text-xs sm:text-sm text-hud-text truncate">
                    {contact.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={playHover}
                  className={`inline-flex items-center gap-1.5 cut-corner-button border px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase transition-all ${
                    copied
                      ? "border-emerald-400 bg-emerald-400/20 text-emerald-400"
                      : "border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-bg"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      COPY
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a
                  href={`tel:${contact.phone}`}
                  className="font-mono text-xs sm:text-sm text-hud-muted hover:text-primary transition-colors"
                >
                  {contact.phone}
                </a>
              </div>
            </div>

            {/* Minimal Floating Link Pills */}
            <div className="flex flex-wrap gap-3">
              {[
                { label: "GITHUB", href: contact.github, icon: Code2 },
                { label: "LINKEDIN", href: contact.linkedin, icon: Briefcase },
                {
                  label: "INFINITY BYTE",
                  href: "https://infinity-byte-1ort.vercel.app/",
                  icon: Globe,
                },
                { label: "EMAIL", href: `mailto:${contact.email}`, icon: Mail },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={playHover}
                    className="group inline-flex items-center gap-2 cut-corner-button border border-primary/25 bg-bg-secondary/40 px-4 py-2 font-mono text-[10px] font-bold text-hud-muted backdrop-blur-md transition-all hover:border-primary hover:text-primary hover:shadow-[0_0_16px_var(--glow)]"
                  >
                    <Icon className="h-3.5 w-3.5 text-primary/80 group-hover:scale-110 transition-transform" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT: Open-Space Futuristic Underline Form + 3D Glass Dropdown */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {formSent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.9, rotateX: -15 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-12 px-6 text-center border-y border-primary/40 bg-primary/[0.06] backdrop-blur-xl flex flex-col items-center gap-4"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-primary/20 shadow-[0_0_30px_var(--glow)]">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-black text-hud-text">
                    TRANSMISSION DISPATCHED ✓
                  </h3>
                  <p className="max-w-md font-mono text-xs text-hud-muted">
                    Thank you,{" "}
                    <span className="text-primary font-bold">
                      {formData.senderName || "Operator"}
                    </span>
                    . Your message regarding{" "}
                    <span className="text-primary">{formData.projectType}</span>{" "}
                    has been received.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      setFormSent(false);
                      setFormData({
                        senderName: "",
                        senderEmail: "",
                        projectType: PROJECT_TYPES[0].label,
                        message: "",
                      });
                    }}
                    className="mt-2 cut-corner-button border border-primary/50 bg-bg px-5 py-2 font-mono text-xs font-bold text-primary hover:bg-primary hover:text-bg transition-all"
                  >
                    SEND ANOTHER →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleFormSubmit}
                  className="flex flex-col gap-7"
                >
                  {/* Name & Email Side-by-Side Underline Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <label className="group relative flex flex-col">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-primary/85 uppercase mb-2">
                        01 // NAME / CALLSIGN
                      </span>
                      <input
                        type="text"
                        required
                        value={formData.senderName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            senderName: e.target.value,
                          })
                        }
                        placeholder="e.g. Rahul Sharma"
                        className="w-full bg-transparent border-b border-primary/30 py-2.5 font-mono text-sm text-hud-text placeholder:text-hud-muted/45 focus:outline-none focus:border-primary transition-colors"
                      />
                      <span className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 bg-primary shadow-[0_0_12px_var(--primary)] transition-transform duration-300 group-focus-within:scale-x-100" />
                    </label>

                    <label className="group relative flex flex-col">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-primary/85 uppercase mb-2">
                        02 // EMAIL ADDRESS
                      </span>
                      <input
                        type="email"
                        required
                        value={formData.senderEmail}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            senderEmail: e.target.value,
                          })
                        }
                        placeholder="you@company.com"
                        className="w-full bg-transparent border-b border-primary/30 py-2.5 font-mono text-sm text-hud-text placeholder:text-hud-muted/45 focus:outline-none focus:border-primary transition-colors"
                      />
                      <span className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 bg-primary shadow-[0_0_12px_var(--primary)] transition-transform duration-300 group-focus-within:scale-x-100" />
                    </label>
                  </div>

                  {/* CUSTOM 3D GLASS DROPDOWN — High z-index & Solid Opaque Surface */}
                  <div
                    ref={dropdownRef}
                    className={`relative flex flex-col ${
                      dropdownOpen ? "z-[80]" : "z-20"
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] text-primary/85 uppercase mb-2">
                      03 // PROJECT CLASSIFICATION
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setDropdownOpen((v) => !v);
                      }}
                      onMouseEnter={playHover}
                      className={`w-full flex items-center justify-between gap-3 border-b py-2.5 text-left font-mono text-sm transition-all ${
                        dropdownOpen
                          ? "border-primary text-primary shadow-[0_4px_18px_-6px_var(--glow)]"
                          : "border-primary/30 text-hud-text hover:border-primary/70"
                      }`}
                    >
                      <span>{formData.projectType}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-primary transition-transform duration-300 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            rotateX: -24,
                            y: -6,
                            scale: 0.98,
                          }}
                          animate={{ opacity: 1, rotateX: 0, y: 4, scale: 1 }}
                          exit={{
                            opacity: 0,
                            rotateX: -18,
                            y: -6,
                            scale: 0.98,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 24,
                          }}
                          style={{
                            transformOrigin: "top center",
                            backgroundColor: "var(--bg-2)",
                          }}
                          className="absolute top-full left-0 right-0 z-[90] mt-1.5 overflow-hidden cut-corner-12 border border-primary/70 shadow-[0_28px_65px_rgba(0,0,0,0.92),0_0_28px_var(--glow)] divide-y divide-primary/15"
                        >
                          {PROJECT_TYPES.map((opt) => {
                            const selected =
                              formData.projectType === opt.label;
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => {
                                  playClick();
                                  setFormData({
                                    ...formData,
                                    projectType: opt.label,
                                  });
                                  setDropdownOpen(false);
                                }}
                                onMouseEnter={playHover}
                                className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left font-mono text-xs sm:text-sm transition-all ${
                                  selected
                                    ? "bg-primary/20 text-primary font-bold"
                                    : "text-hud-text hover:bg-primary/12 hover:text-primary hover:pl-5"
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  {selected && (
                                    <Check className="h-3.5 w-3.5 text-primary" />
                                  )}
                                  {opt.label}
                                </span>
                                <span className="text-[9px] tracking-widest text-primary/75 border border-primary/35 px-1.5 py-0.5 cut-corner-button">
                                  {opt.tag}
                                </span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Message Underline Textarea */}
                  <label className="group relative z-0 flex flex-col">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-primary/85 uppercase mb-2">
                      04 // MESSAGE TRANSMISSION
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Describe project scope, timeline, or opportunity..."
                      className="w-full resize-none bg-transparent border-b border-primary/30 py-2.5 font-mono text-sm text-hud-text placeholder:text-hud-muted/45 focus:outline-none focus:border-primary transition-colors"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 bg-primary shadow-[0_0_12px_var(--primary)] transition-transform duration-300 group-focus-within:scale-x-100" />
                  </label>

                  {/* Glowing Transmit CTA */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onMouseEnter={() => {
                      playHover();
                      playLaser();
                    }}
                    className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 cut-corner-button bg-primary px-8 py-3.5 font-display text-sm font-black uppercase tracking-[0.14em] text-bg shadow-[0_0_30px_var(--glow)] hover:bg-primary-light transition-all"
                  >
                    <span>DISPATCH TRANSMISSION</span>
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="relative z-10 max-w-7xl w-full mx-auto mt-20 pt-6 border-t border-primary/15 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-hud-muted">
        <span>
          © 2026 {name.toUpperCase()} // FULL-STACK DEVELOPER • .NET CORE &amp;
          MERN
        </span>
        <span className="text-primary">
          PORTAL STATUS: ACTIVE • DUAL-THEME ENGINE
        </span>
      </footer>
    </section>
  );
};
