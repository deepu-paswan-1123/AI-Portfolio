"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface AmbientWeatherOverlayProps {
  active?: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  kind: "petal" | "snow" | "rain";
}

export const AmbientWeatherOverlay: React.FC<AmbientWeatherOverlayProps> = ({
  active = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Palette harmonizes with active Cyan or Navy theme
    const palette =
      theme === "navy"
        ? {
            petalA: "rgba(154, 160, 224, ",
            petalB: "rgba(230, 234, 255, ",
            snow: "rgba(220, 228, 255, ",
            rain: "rgba(140, 150, 225, ",
          }
        : {
            petalA: "rgba(103, 232, 249, ",
            petalB: "rgba(230, 251, 255, ",
            snow: "rgba(210, 250, 255, ",
            rain: "rgba(0, 229, 255, ",
          };

    const createParticle = (initial = false): Petal => {
      const roll = Math.random();
      const kind: Petal["kind"] =
        roll < 0.34 ? "petal" : roll < 0.72 ? "snow" : "rain";

      if (kind === "petal") {
        return {
          kind,
          x: Math.random() * width,
          y: initial ? Math.random() * height : -20,
          size: 5 + Math.random() * 6,
          speedY: 0.55 + Math.random() * 0.75,
          speedX: -0.25 + Math.random() * 0.5,
          swayAmp: 0.5 + Math.random() * 0.9,
          swayFreq: 0.008 + Math.random() * 0.012,
          phase: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.025,
          opacity: 0.3 + Math.random() * 0.42,
        };
      }

      if (kind === "snow") {
        return {
          kind,
          x: Math.random() * width,
          y: initial ? Math.random() * height : -10,
          size: 1.5 + Math.random() * 2.8,
          speedY: 0.7 + Math.random() * 1.1,
          speedX: -0.15 + Math.random() * 0.3,
          swayAmp: 0.35 + Math.random() * 0.55,
          swayFreq: 0.01 + Math.random() * 0.015,
          phase: Math.random() * Math.PI * 2,
          rotation: 0,
          rotSpeed: 0,
          opacity: 0.28 + Math.random() * 0.5,
        };
      }

      // Gentle cool rain streak
      return {
        kind: "rain",
        x: Math.random() * width,
        y: initial ? Math.random() * height : -30,
        size: 10 + Math.random() * 14,
        speedY: 3.2 + Math.random() * 2.2,
        speedX: -0.45,
        swayAmp: 0,
        swayFreq: 0,
        phase: 0,
        rotation: 0,
        rotSpeed: 0,
        opacity: 0.09 + Math.random() * 0.14,
      };
    };

    const total = Math.min(85, Math.max(45, Math.floor(width / 18)));
    const particles: Petal[] = Array.from({ length: total }, () =>
      createParticle(true)
    );

    let tick = 0;

    const drawPetal = (p: Petal, idx: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const colorPrefix = idx % 2 === 0 ? palette.petalA : palette.petalB;
      ctx.fillStyle = `${colorPrefix}${p.opacity})`;
      ctx.shadowColor = `${colorPrefix}0.5)`;
      ctx.shadowBlur = 8;

      // Delicate 2-curve blossom petal shape
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.85,
        -p.size * 0.55,
        p.size * 0.75,
        p.size * 0.65,
        0,
        p.size
      );
      ctx.bezierCurveTo(
        -p.size * 0.75,
        p.size * 0.65,
        -p.size * 0.85,
        -p.size * 0.55,
        0,
        -p.size
      );
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (p.kind === "petal") {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
          p.rotation += p.rotSpeed;
          drawPetal(p, i);
        } else if (p.kind === "snow") {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
          ctx.beginPath();
          ctx.fillStyle = `${palette.snow}${p.opacity})`;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.y += p.speedY;
          p.x += p.speedX;
          ctx.beginPath();
          ctx.strokeStyle = `${palette.rain}${p.opacity})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2, p.y + p.size);
          ctx.stroke();
        }

        if (p.y > height + 25 || p.x < -30 || p.x > width + 30) {
          particles[i] = createParticle(false);
        }
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [active, theme]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] h-full w-full"
    />
  );
};
