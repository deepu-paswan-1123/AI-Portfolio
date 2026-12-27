"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export type RevealVariant =
  | "hero"
  | "lift3d"
  | "slideLeft"
  | "slideRight"
  | "zoomCurtain"
  | "aperture"
  | "zoomRise";

interface SectionRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  /** Controlled trigger (used for above-the-fold Hero after LoadingScreen completes) */
  active?: boolean;
  /** Show brief glowing horizontal scanline sweep at section entry */
  withScanBar?: boolean;
}

const PRESETS: Record<
  RevealVariant,
  {
    initial: Record<string, string | number>;
    visible: Record<string, string | number>;
    duration: number;
  }
> = {
  hero: {
    initial: { opacity: 0, y: 36, scale: 0.95, filter: "blur(6px)" },
    visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
    duration: 0.85,
  },
  lift3d: {
    initial: { opacity: 0, y: 54, rotateX: 5, scale: 0.97 },
    visible: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
    duration: 0.8,
  },
  slideLeft: {
    initial: { opacity: 0, x: -46, scale: 0.97 },
    visible: { opacity: 1, x: 0, scale: 1 },
    duration: 0.8,
  },
  slideRight: {
    initial: { opacity: 0, x: 46, scale: 0.97 },
    visible: { opacity: 1, x: 0, scale: 1 },
    duration: 0.8,
  },
  zoomCurtain: {
    initial: { opacity: 0, y: 40, scale: 0.93 },
    visible: { opacity: 1, y: 0, scale: 1 },
    duration: 0.85,
  },
  aperture: {
    initial: { opacity: 0, y: 44, filter: "blur(6px)", scale: 0.98 },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", scale: 1 },
    duration: 0.85,
  },
  zoomRise: {
    initial: { opacity: 0, y: 48, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
    duration: 0.8,
  },
};

export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  variant = "lift3d",
  delay = 0,
  active,
  withScanBar = true,
}) => {
  const [settled, setSettled] = useState(false);
  const preset = PRESETS[variant];
  const isControlled = typeof active === "boolean";

  // After the entrance finishes, clear transform/filter/perspective so any
  // position: fixed modal or lightbox inside a section stays viewport-scoped.
  const settledClear = { transform: "none", filter: "none" };

  return (
    <motion.div
      initial={preset.initial}
      {...(isControlled
        ? { animate: active ? preset.visible : preset.initial }
        : {
            whileInView: preset.visible,
            viewport: { once: true, amount: 0.08 },
          })}
      transition={{
        duration: preset.duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      onAnimationComplete={() => {
        if (!isControlled || active) {
          setSettled(true);
        }
      }}
      style={
        settled
          ? settledClear
          : variant === "lift3d"
          ? { perspective: "1400px" }
          : undefined
      }
      className={`relative w-full ${settled ? "" : "will-change-transform"}`}
    >
      {/* Subtle Horizontal Laser Sweep Triggered on First Reveal */}
      {withScanBar && !settled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] overflow-hidden z-30"
        >
          <motion.div
            initial={{ x: "-100%", opacity: 0 }}
            {...(isControlled
              ? { animate: active ? { x: "100%", opacity: [0, 1, 0] } : { x: "-100%", opacity: 0 } }
              : {
                  whileInView: { x: "100%", opacity: [0, 1, 0] },
                  viewport: { once: true, amount: 0.08 },
                })}
            transition={{
              duration: 1.0,
              delay: delay + 0.05,
              ease: "easeInOut",
            }}
            className="h-full w-2/3 bg-gradient-to-r from-transparent via-primary-light to-transparent shadow-[0_0_16px_var(--primary)]"
          />
        </div>
      )}
      {children}
    </motion.div>
  );
};
