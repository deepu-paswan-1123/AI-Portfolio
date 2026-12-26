"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface Particle {
  nx: number; // horizontal offset normalized to portrait height (0 = center)
  ny: number; // vertical offset normalized to portrait height (0 = platform base, -1 = top of hair)
  nz: number; // sculpted 3D depth relief
  sx: number; // stardust disperse direction X
  sy: number; // stardust disperse direction Y
  sz: number; // stardust disperse direction Z
  r: number;
  g: number;
  b: number;
  lum: number;
  cellNorm: number; // 1 / bboxH for this particle's layer (supports crisp body + 1:1 HD face micro-dots)
  minDot: number;
  maxDot: number;
  baseAlpha: number;
  phase: number;
  delay: number;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function enhanceNaturalChannel(
  channel255: number,
  gamma: number,
  contrastPow: number,
  floorVal: number
): number {
  const n = clamp01(channel255 / 255);
  const gLift = Math.pow(n, gamma);
  // Gentle natural S-curve contrast keeps eyes, brows, nose & beard razor crisp without ANY cyan wash
  const s =
    gLift < 0.5
      ? 0.5 * Math.pow(Math.max(0, gLift * 2), contrastPow)
      : 1 - 0.5 * Math.pow(Math.max(0, (1 - gLift) * 2), contrastPow);
  return Math.round(Math.min(255, (floorVal + s * (1 - floorVal)) * 255));
}

export const ParticlePortrait3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const imgSrc = `${basePath}/profile-cutout.png`;

    let animationId = 0;
    let isCancelled = false;
    let particles: Particle[] = [];
    let subjectAspect = 0.578;
    let viewW = 480;
    let viewH = 670;
    let dpr = 1;

    // Reusable offscreen pixel buffer for zero-GC 60fps rendering of ~50k crisp circular dots
    const dotCanvas = document.createElement("canvas");
    const dotCtx = dotCanvas.getContext("2d");
    let dotW = 1;
    let dotH = 1;
    let dotImg: ImageData | null = null;
    let dotData: Uint8ClampedArray | null = null;
    let dotBuf32: Uint32Array | null = null;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    // Theme accent applies ONLY to the emitter platform, ambient glow & subtle scanline — never to silhouette edges
    const accent =
      theme === "navy"
        ? { r: 154, g: 160, b: 224 }
        : { r: 0, g: 229, b: 255 };

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = Math.max(300, parent.clientWidth);
      viewH = Math.max(500, parent.clientHeight);
      dotW = Math.round(viewW * dpr);
      dotH = Math.round(viewH * dpr);
      canvas.width = dotW;
      canvas.height = dotH;
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dotCanvas.width = dotW;
      dotCanvas.height = dotH;
      if (dotCtx) {
        dotImg = dotCtx.createImageData(dotW, dotH);
        dotData = dotImg.data;
        dotBuf32 = new Uint32Array(dotImg.data.buffer);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      } else {
        pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 0.55;
        pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 0.35;
      }
    };
    window.addEventListener("mousemove", handlePointerMove);

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = imgSrc;

    const sampleLayer = (
      sourceImg: HTMLImageElement,
      natW: number,
      natH: number,
      natBBoxH: number,
      targetBBoxH: number,
      mode: "body" | "face",
      out: Particle[]
    ): number => {
      const scaleRatio = targetBBoxH / Math.max(1, natBBoxH);
      const sampleW = Math.max(100, Math.round(natW * scaleRatio));
      const sampleH = Math.max(120, Math.round(natH * scaleRatio));

      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const offCtx = off.getContext("2d");
      if (!offCtx) return subjectAspect;

      offCtx.imageSmoothingEnabled = true;
      offCtx.imageSmoothingQuality = "high";
      offCtx.drawImage(sourceImg, 0, 0, sampleW, sampleH);
      const data = offCtx.getImageData(0, 0, sampleW, sampleH).data;

      const alphaAt = (x: number, y: number): number => {
        if (x < 0 || x >= sampleW || y < 0 || y >= sampleH) return 0;
        return data[(y * sampleW + x) * 4 + 3];
      };

      const rgbAt = (x: number, y: number) => {
        const cx = Math.max(0, Math.min(sampleW - 1, x));
        const cy = Math.max(0, Math.min(sampleH - 1, y));
        const idx = (cy * sampleW + cx) * 4;
        return {
          r: data[idx],
          g: data[idx + 1],
          b: data[idx + 2],
          a: data[idx + 3],
        };
      };

      let minX = sampleW;
      let maxX = 0;
      let minY = sampleH;
      let maxY = 0;
      for (let py = 0; py < sampleH; py++) {
        for (let px = 0; px < sampleW; px++) {
          if (alphaAt(px, py) > 165) {
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
            if (py < minY) minY = py;
            if (py > maxY) maxY = py;
          }
        }
      }

      const bboxW = Math.max(1, maxX - minX);
      const bboxH = Math.max(1, maxY - minY);
      const aspect = bboxW / bboxH;
      const cellNorm = 1 / bboxH;
      const isFaceLayer = mode === "face";

      for (let py = minY; py <= maxY; py++) {
        for (let px = minX; px <= maxX; px++) {
          const a = alphaAt(px, py);
          // Tight threshold completely eliminates fuzzy halo dots around hair & shoulders
          if (a < 165) continue;

          const uRaw = (px - minX) / bboxW;
          const vRaw = (py - minY) / bboxH;

          // Ultra-soft feathered oval over face, eyes, ear & hairline (zero visible seam!)
          const fDist = Math.hypot((uRaw - 0.6) / 0.21, (vRaw - 0.165) / 0.125);
          const faceW = 1 - smoothstep(0.55, 1.25, fDist);

          let layerAlpha = 1;
          if (isFaceLayer) {
            if (faceW < 0.02) continue;
            layerAlpha = faceW;
          } else {
            if (faceW > 0.98) continue;
            layerAlpha = 1 - faceW;
          }

          const c0 = rgbAt(px, py);
          const cL = rgbAt(px - 1, py);
          const cR = rgbAt(px + 1, py);
          const cU = rgbAt(px, py - 1);
          const cD = rgbAt(px, py + 1);

          // Natural unsharp mask ONLY on interior opaque pixels so edges never halo
          const allOpaque =
            cL.a > 165 && cR.a > 165 && cU.a > 165 && cD.a > 165;
          const unsharp = isFaceLayer ? 0.72 : 0.95 + faceW * 0.35;
          let rr = c0.r;
          let gg = c0.g;
          let bb = c0.b;
          if (allOpaque) {
            rr = c0.r + (c0.r - (cL.r + cR.r + cU.r + cD.r) * 0.25) * unsharp;
            gg = c0.g + (c0.g - (cL.g + cR.g + cU.g + cD.g) * 0.25) * unsharp;
            bb = c0.b + (c0.b - (cL.b + cR.b + cU.b + cD.b) * 0.25) * unsharp;
          }
          rr = Math.max(0, Math.min(255, rr));
          gg = Math.max(0, Math.min(255, gg));
          bb = Math.max(0, Math.min(255, bb));

          // Gentle shadow lift inside face so shadowed cheek, eye, ear & jawline stay razor sharp
          const rawLum = (rr * 0.299 + gg * 0.587 + bb * 0.114) / 255;
          const shadowLift = faceW * clamp01((0.52 - rawLum) / 0.38);
          const gamma = 0.85 - shadowLift * 0.18;
          const contrastPow = 1.12 - faceW * 0.08;
          const floorVal = 0.045 + faceW * 0.015;

          const r = enhanceNaturalChannel(rr, gamma, contrastPow, floorVal);
          const g = enhanceNaturalChannel(gg, gamma, contrastPow, floorVal);
          const b = enhanceNaturalChannel(bb, gamma, contrastPow, floorVal);
          const lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;

          const edgeAlpha = clamp01((a - 165) / 80);
          const bottomFade = clamp01((1 - vRaw) / 0.022);
          if (bottomFade < 0.08) continue;

          // Aligned crisp micro-dot grid (zero alternating row blur!)
          const nx = (uRaw - 0.5) * aspect;
          // Pivot anchored strictly at platform base plane (0 = standing on emitter pad, -1 = top of hair)
          const ny = vRaw - 1.0;

          // Smooth gentle 3D cylindrical relief (tiny +0.002 bias keeps HD face layer crisp on seam)
          const bodyDist = Math.abs(uRaw - 0.48) * 1.95;
          const bodyCurve = Math.max(0, 1 - bodyDist * bodyDist);
          const nz =
            bodyCurve * 0.68 +
            (lum - 0.3) * 0.14 +
            (isFaceLayer ? 0.002 : 0);

          // Graceful 3D radial stardust dispersion offsets
          const angle = Math.random() * Math.PI * 2;
          const elev = (Math.random() - 0.5) * Math.PI * 0.92;
          const dist = 0.45 + Math.random() * 0.8;
          const sx = Math.cos(angle) * Math.cos(elev) * dist;
          const sy = Math.sin(elev) * dist * 0.72 - 0.15;
          const sz = Math.sin(angle) * Math.cos(elev) * dist;

          const minDot = isFaceLayer ? 0.44 : 0.4;
          const maxDot = isFaceLayer ? 0.52 : 0.5;
          const baseAlpha = clamp01(
            edgeAlpha * bottomFade * layerAlpha * (0.94 + lum * 0.06)
          );
          const distFromFace = Math.hypot(uRaw - 0.5, vRaw - 0.2);
          const delay = clamp01(distFromFace * 0.45 + Math.random() * 0.14);

          out.push({
            nx,
            ny,
            nz,
            sx,
            sy,
            sz,
            r,
            g,
            b,
            lum,
            cellNorm,
            minDot,
            maxDot,
            baseAlpha,
            phase: Math.random() * Math.PI * 2,
            delay,
          });
        }
      }

      return aspect;
    };

    img.onload = () => {
      if (isCancelled) return;

      const natW = img.naturalWidth;
      const natH = img.naturalHeight;
      const natCanvas = document.createElement("canvas");
      natCanvas.width = natW;
      natCanvas.height = natH;
      const natCtx = natCanvas.getContext("2d");
      if (!natCtx) return;

      natCtx.drawImage(img, 0, 0);
      const natData = natCtx.getImageData(0, 0, natW, natH).data;
      let nMinY = natH;
      let nMaxY = 0;
      for (let y = 0; y < natH; y++) {
        for (let x = 0; x < natW; x++) {
          if (natData[(y * natW + x) * 4 + 3] > 165) {
            if (y < nMinY) nMinY = y;
            if (y > nMaxY) nMaxY = y;
          }
        }
      }
      const natBBoxH = Math.max(1, nMaxY - nMinY);

      // Hybrid pure-dot layers:
      // - Body at crisp 295 rows (iconic holographic dot-matrix blazer/shirt)
      // - Face at FULL 600 rows (~1:1 native cutout resolution HD micro-dots, feathered seamlessly!)
      const isMobile = window.innerWidth < 640;
      const bodyRows = isMobile ? 200 : 295;
      const faceRows = isMobile ? 390 : 600;

      const built: Particle[] = [];
      subjectAspect = sampleLayer(
        img,
        natW,
        natH,
        natBBoxH,
        bodyRows,
        "body",
        built
      );
      sampleLayer(img, natW, natH, natBBoxH, faceRows, "face", built);

      built.sort((a, b) => a.nz - b.nz);
      particles = built;
    };

    // ── SILKY 16-SECOND CINEMATIC CYCLE (starts fully formed so visitor sees crisp dots immediately) ──
    const CYCLE_MS = 16000;
    const INITIAL_OFFSET_MS = CYCLE_MS * 0.24;
    const startTime = performance.now();

    const getBaseMorph = (p: number): number => {
      if (p < 0.2) return p / 0.2;
      if (p < 0.64) return 1;
      if (p < 0.84) return 1 - (p - 0.64) / 0.2;
      return 0;
    };

    const drawEllipseRing = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      color: string,
      width: number,
      dash?: number[],
      dashOffset = 0,
      startAngle = 0,
      endAngle = Math.PI * 2
    ) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) {
        ctx.setLineDash(dash);
        ctx.lineDashOffset = dashOffset;
      }
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, startAngle, endAngle);
      ctx.stroke();
      ctx.restore();
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, viewW, viewH);

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      const elapsed = now - startTime + INITIAL_OFFSET_MS;
      const tSec = elapsed / 1000;
      const cyclePos = (elapsed % CYCLE_MS) / CYCLE_MS;
      const isAssembling = cyclePos < 0.2;
      const isDispersing = cyclePos >= 0.64 && cyclePos < 0.84;
      const baseMorph = getBaseMorph(cyclePos);

      // Height aligned cleanly with SYSTEM READY badge down to the glowing orbital platform at baseY
      const portraitH = Math.min(
        viewH * 0.9,
        (viewW * 0.9) / Math.max(0.45, subjectAspect)
      );
      const portraitW = portraitH * subjectAspect;
      const cx = viewW / 2;
      const baseY = viewH * 0.915;
      const topY = baseY - portraitH;

      // Gentle 3D sway + pointer parallax (tighter Y angle keeps both sides of face razor sharp)
      const rotY = Math.max(
        -0.15,
        Math.min(0.15, Math.sin(tSec * 0.44) * 0.06 + pointer.x * 0.1)
      );
      const rotX = Math.max(
        -0.05,
        Math.min(0.05, Math.cos(tSec * 0.36) * 0.018 - pointer.y * 0.035)
      );
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const fov = 1100;
      const depthAmp = portraitH * 0.1;

      // Clamp outer ring width so it never clips narrow screens
      const platformRX = Math.min(portraitW * 0.56, viewW * 0.43);
      const platformRY = platformRX * (0.175 + rotX * 0.25);

      // 1. Soft theme-tinted ambient halo behind chest/shoulders
      const aura = ctx.createRadialGradient(
        cx,
        topY + portraitH * 0.36,
        12,
        cx,
        topY + portraitH * 0.36,
        portraitH * 0.54
      );
      aura.addColorStop(
        0,
        `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${0.09 + baseMorph * 0.04})`
      );
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, viewW, viewH);

      // 2. Glowing elliptical holographic emitter pad DIRECTLY under Deepu's trousers
      ctx.save();
      ctx.translate(cx, baseY);
      ctx.scale(1, Math.max(0.08, platformRY / Math.max(1, platformRX)));
      const padGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, platformRX * 1.16);
      padGrad.addColorStop(
        0,
        `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${0.28 + baseMorph * 0.1})`
      );
      padGrad.addColorStop(
        0.55,
        `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.09)`
      );
      padGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = padGrad;
      ctx.beginPath();
      ctx.arc(0, 0, platformRX * 1.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Full rotating 3D orbital emitter rings BEHIND the standing portrait
      drawEllipseRing(
        cx,
        baseY,
        platformRX * 1.08,
        platformRY * 1.08,
        `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.24)`,
        1.0
      );
      drawEllipseRing(
        cx,
        baseY,
        platformRX,
        platformRY,
        `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.56)`,
        1.5,
        [10, 6],
        -tSec * 22
      );
      drawEllipseRing(
        cx,
        baseY,
        platformRX * 0.72,
        platformRY * 0.72,
        `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.42)`,
        1.0,
        [6, 10],
        tSec * 16
      );

      // 4. Hybrid pure circular dots stamped into reusable pixel buffer (locked 60 FPS)
      if (dotCtx && dotImg && dotData && dotBuf32 && particles.length > 0) {
        dotBuf32.fill(0);

        const scanPos = ((tSec * 0.22) % 1.45) - 1.25;
        const centerMidY = -0.5;
        const accR = accent.r;
        const accG = accent.g;
        const accB = accent.b;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          let morph = baseMorph;
          if (isAssembling) {
            const local = clamp01((cyclePos / 0.2 - p.delay * 0.4) / 0.6);
            morph = easeInOutCubic(local);
          } else if (isDispersing) {
            const local = clamp01(
              ((cyclePos - 0.64) / 0.2 - (1 - p.delay) * 0.4) / 0.6
            );
            morph = 1 - easeInOutCubic(local);
          }

          const inv = 1 - morph;
          const driftX = inv * Math.sin(tSec * 0.75 + p.phase) * portraitH * 0.04;
          const driftY = inv * Math.cos(tSec * 0.65 + p.phase) * portraitH * 0.035;

          const swirl = inv * 0.6;
          const cs = Math.cos(swirl);
          const sn = Math.sin(swirl);
          const sxRot = p.sx * cs - p.sz * sn;
          const szRot = p.sx * sn + p.sz * cs;

          const lx =
            p.nx * portraitH * morph + sxRot * portraitH * 0.48 * inv + driftX;
          const ly =
            p.ny * portraitH * morph +
            (centerMidY + p.sy * 0.48) * portraitH * inv +
            driftY;
          const lz = p.nz * depthAmp * morph + szRot * depthAmp * 2.2 * inv;

          const rx = lx * cosY - lz * sinY;
          const rz1 = lx * sinY + lz * cosY;
          const ry = ly * cosX - rz1 * sinX;
          const rz = ly * sinX + rz1 * cosX;

          // Zero artificial +80 shrink keeps the face sharp at true scale
          const scale = fov / (fov + rz);
          if (scale <= 0) continue;

          const px = (cx + rx * scale) * dpr;
          const py = (baseY + ry * scale) * dpr;

          const scanDist = Math.abs(p.ny - scanPos);
          const scanBoost =
            morph > 0.85 && scanDist < 0.035 ? 1 - scanDist / 0.035 : 0;

          const cellPx = portraitH * p.cellNorm;
          const rPx =
            Math.max(
              0.42,
              cellPx *
                (p.minDot + p.lum * (p.maxDot - p.minDot)) *
                (0.88 + morph * 0.12) +
                scanBoost * 0.08
            ) *
            scale *
            dpr;

          const ir = Math.ceil(rPx + 0.5);
          const x0 = Math.max(0, Math.floor(px - ir));
          const x1 = Math.min(dotW - 1, Math.ceil(px + ir));
          const y0 = Math.max(0, Math.floor(py - ir));
          const y1 = Math.min(dotH - 1, Math.ceil(py + ir));
          if (x0 > x1 || y0 > y1) continue;

          const twinkle = 0.96 + Math.sin(tSec * 2.0 + p.phase) * 0.04;
          const dotAlpha = clamp01(
            p.baseAlpha * (0.72 + morph * 0.28) * twinkle + scanBoost * 0.06
          );

          let rr = p.r;
          let gg = p.g;
          let bb = p.b;
          if (scanBoost > 0.15) {
            const mix = scanBoost * 0.14;
            rr = Math.min(255, Math.round(p.r * (1 - mix) + accR * mix));
            gg = Math.min(255, Math.round(p.g * (1 - mix) + accG * mix));
            bb = Math.min(255, Math.round(p.b * (1 - mix) + accB * mix));
          }

          const edgeOuter = rPx + 0.5;
          for (let iy = y0; iy <= y1; iy++) {
            const dy = iy + 0.5 - py;
            const dy2 = dy * dy;
            const rowOff = iy * dotW;
            for (let ix = x0; ix <= x1; ix++) {
              const dx = ix + 0.5 - px;
              const dist = Math.sqrt(dx * dx + dy2);
              const cov = edgeOuter - dist;
              if (cov <= 0.02) continue;

              const srcA = (cov >= 1 ? 1 : cov) * dotAlpha;
              if (srcA <= 0.02) continue;

              const off = (rowOff + ix) * 4;
              const dstA255 = dotData[off + 3];
              if (dstA255 === 0 || srcA >= 0.97) {
                dotData[off] = rr;
                dotData[off + 1] = gg;
                dotData[off + 2] = bb;
                dotData[off + 3] = Math.round(srcA * 255);
              } else {
                const dstA = dstA255 / 255;
                const invSrc = 1 - srcA;
                const outA = srcA + dstA * invSrc;
                dotData[off] = Math.round(
                  (rr * srcA + dotData[off] * dstA * invSrc) / outA
                );
                dotData[off + 1] = Math.round(
                  (gg * srcA + dotData[off + 1] * dstA * invSrc) / outA
                );
                dotData[off + 2] = Math.round(
                  (bb * srcA + dotData[off + 2] * dstA * invSrc) / outA
                );
                dotData[off + 3] = Math.round(outA * 255);
              }
            }
          }
        }

        dotCtx.putImageData(dotImg, 0, 0);
        ctx.drawImage(dotCanvas, 0, 0, viewW, viewH);
      }

      // 5. Crisp glowing front rim arc strictly along the bottom edge of the emitter pad
      drawEllipseRing(
        cx,
        baseY,
        platformRX,
        platformRY,
        theme === "navy"
          ? "rgba(186, 192, 245, 0.72)"
          : "rgba(130, 245, 255, 0.72)",
        1.5,
        undefined,
        0,
        0,
        Math.PI
      );

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
    };
  }, [theme]);

  return (
    <div className="relative w-full h-full min-h-[500px] sm:min-h-[590px] lg:min-h-[670px] flex items-center justify-center overflow-visible">
      {/* 100% Pure Open-Space 3D Dot Portrait + Synchronized Rotating Orbital Platform */}
      <canvas
        ref={canvasRef}
        aria-label="3D dot hologram standing portrait of Deepu Paswan"
        className="relative z-10 w-full h-full pointer-events-none"
      />
    </div>
  );
};
