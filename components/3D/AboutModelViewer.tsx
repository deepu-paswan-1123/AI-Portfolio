"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";
import { useAudio } from "@/context/AudioContext";

// 3D Full-Stack AI & API Architecture Core (Frontend / API / Database layers + orbiting data nodes)
function InteractiveCyberMesh({
  wireframe,
  quality,
  themeMode,
  thetaXRef,
  thetaYRef,
}: {
  wireframe: boolean;
  quality: "auto" | "low" | "high";
  themeMode: "cyan" | "navy";
  thetaXRef: React.RefObject<HTMLSpanElement | null>;
  thetaYRef: React.RefObject<HTMLSpanElement | null>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const orbitRingRef = useRef<THREE.Group>(null);
  const layerRefs = useRef<(THREE.Group | null)[]>([]);
  const frameCounter = useRef(0);

  const targetColorRef = useRef(new THREE.Color("#00E5FF"));
  const currentColorRef = useRef(new THREE.Color("#00E5FF"));

  const radialSegs = quality === "low" ? 16 : quality === "high" ? 48 : 32;
  const sphereSegs = quality === "low" ? 10 : quality === "high" ? 24 : 16;

  const primaryHex = themeMode === "navy" ? "#4F539E" : "#00E5FF";
  const accentHex = themeMode === "navy" ? "#9AA0E0" : "#67E8F9";

  useEffect(() => {
    targetColorRef.current.set(primaryHex);
  }, [primaryHex]);

  const stackLayers = useMemo(
    () => [
      { y: 1.0, size: 2.0, height: 0.14, label: "UI" },
      { y: 0.0, size: 1.7, height: 0.16, label: "API" },
      { y: -1.0, size: 2.0, height: 0.14, label: "DB" },
    ],
    []
  );

  // Clean edge geometries (no diagonal triangles, no z-fighting)
  const edgeGeometries = useMemo(() => {
    return stackLayers.map((layer) => {
      const box = new THREE.BoxGeometry(layer.size, layer.height, layer.size);
      const edges = new THREE.EdgesGeometry(box);
      box.dispose();
      return edges;
    });
  }, [stackLayers]);

  useEffect(() => {
    return () => {
      edgeGeometries.forEach((geo) => geo.dispose());
    };
  }, [edgeGeometries]);

  const orbitNodes = useMemo(
    () => [
      { angle: 0, y: 0.3, radius: 1.95 },
      { angle: (Math.PI * 2) / 3, y: -0.25, radius: 1.95 },
      { angle: (Math.PI * 4) / 3, y: 0.15, radius: 1.95 },
      { angle: Math.PI / 3, y: -0.5, radius: 1.95 },
      { angle: Math.PI, y: 0.55, radius: 1.95 },
    ],
    []
  );

  const pillars = useMemo(
    () => [
      [-0.75, -0.75],
      [0.75, -0.75],
      [-0.75, 0.75],
      [0.75, 0.75],
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const lerpFactor = Math.min(delta * 4, 1);
    currentColorRef.current.lerp(targetColorRef.current, lerpFactor);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      frameCounter.current += 1;
      if (frameCounter.current % 6 === 0) {
        if (thetaXRef.current) {
          thetaXRef.current.textContent = `THETA_X: ${groupRef.current.rotation.x.toFixed(2)}`;
        }
        if (thetaYRef.current) {
          thetaYRef.current.textContent = `THETA_Y: ${groupRef.current.rotation.y.toFixed(2)}`;
        }
      }
    }

    // Subtle symmetric vertical float for each architecture layer
    layerRefs.current.forEach((layer, idx) => {
      if (layer) {
        const baseY = stackLayers[idx].y;
        layer.position.y = baseY + Math.sin(t * 1.2 + idx * 0.9) * 0.05;
      }
    });

    // Rotating central AI neural core
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.6;
      coreRef.current.rotation.y -= delta * 0.8;
    }

    // Smooth centered counter-rotation for API/microservice orbit
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.y -= delta * 0.4;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.25, 0.4, 0]}>
      {/* 3-Tier Full-Stack Layers: UI / API / Database */}
      {stackLayers.map((layer, idx) => (
        <group
          key={layer.label}
          position={[0, layer.y, 0]}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
        >
          {/* Main translucent deck plate */}
          <mesh>
            <boxGeometry args={[layer.size, layer.height, layer.size]} />
            <meshStandardMaterial
              color={primaryHex}
              emissive={primaryHex}
              emissiveIntensity={wireframe ? 0.55 : 0.25}
              wireframe={wireframe}
              transparent
              opacity={wireframe ? 0.85 : 0.35}
              roughness={0.2}
              metalness={0.85}
            />
          </mesh>

          {/* Clean edge outline (zero z-fighting) */}
          <lineSegments geometry={edgeGeometries[idx]}>
            <lineBasicMaterial color={accentHex} transparent opacity={0.8} />
          </lineSegments>

          {/* Corner server/status indicator LEDs */}
          {[
            [-layer.size * 0.38, -layer.size * 0.38],
            [layer.size * 0.38, -layer.size * 0.38],
            [-layer.size * 0.38, layer.size * 0.38],
            [layer.size * 0.38, layer.size * 0.38],
          ].map(([cx, cz], ledIdx) => (
            <mesh key={ledIdx} position={[cx, layer.height * 0.65, cz]}>
              <sphereGeometry args={[0.05, sphereSegs, sphereSegs]} />
              <meshBasicMaterial color={accentHex} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Vertical Data-Bus Pillars connecting the layers */}
      {pillars.map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 0, pz]}>
          <cylinderGeometry args={[0.02, 0.02, 2.0, 8]} />
          <meshBasicMaterial
            color={primaryHex}
            transparent
            opacity={0.55}
            wireframe={wireframe}
          />
        </mesh>
      ))}

      {/* Database Cylinder Core on bottom tier */}
      <mesh position={[0, -1.28, 0]}>
        <cylinderGeometry args={[0.52, 0.52, 0.28, radialSegs]} />
        <meshStandardMaterial
          color={primaryHex}
          emissive={primaryHex}
          emissiveIntensity={0.4}
          wireframe={wireframe}
          transparent
          opacity={0.7}
          roughness={0.2}
          metalness={0.85}
        />
      </mesh>

      {/* Central AI Neural Core between API and UI layers */}
      <mesh ref={coreRef} position={[0, 0.5, 0]}>
        <octahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color={accentHex}
          emissive={primaryHex}
          emissiveIntensity={0.95}
          wireframe={wireframe}
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>

      {/* Orbiting API & Microservice Ring + Data Nodes */}
      <group ref={orbitRingRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.95, 0.014, 12, radialSegs * 2]} />
          <meshBasicMaterial color={primaryHex} transparent opacity={0.45} />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, Math.PI / 8, 0]}>
          <torusGeometry args={[1.95, 0.011, 12, radialSegs * 2]} />
          <meshBasicMaterial color={accentHex} transparent opacity={0.35} />
        </mesh>

        {orbitNodes.map((node, idx) => {
          const x = Math.cos(node.angle) * node.radius;
          const z = Math.sin(node.angle) * node.radius;
          return (
            <group key={idx} position={[x, node.y, z]}>
              <mesh>
                <icosahedronGeometry args={[0.1, 0]} />
                <meshStandardMaterial
                  color={accentHex}
                  emissive={primaryHex}
                  emissiveIntensity={0.9}
                  wireframe={wireframe}
                />
              </mesh>
              <mesh scale={1.5}>
                <octahedronGeometry args={[0.095, 0]} />
                <meshBasicMaterial
                  color={primaryHex}
                  wireframe
                  transparent
                  opacity={0.4}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export const AboutModelViewer: React.FC = () => {
  const { theme } = useTheme();
  const { playHover, playClick } = useAudio();

  const [wireframe, setWireframe] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const thetaXRef = useRef<HTMLSpanElement>(null);
  const thetaYRef = useRef<HTMLSpanElement>(null);

  return (
    <div
      data-cursor="drag"
      className="relative flex flex-col items-center justify-center w-full h-full select-none"
    >
      {/* Pure Mid-Air Floating 3D Canvas — Zero Bars, Zero Borders, Zero Boxes */}
      <div
        className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] cursor-grab active:cursor-grabbing"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        <Canvas
          camera={{ position: [0, 0.1, 5.2], fov: 46 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 5, 5]} intensity={1.7} />
          <pointLight position={[-5, -5, -2]} intensity={1.1} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.85}
          />
          <InteractiveCyberMesh
            wireframe={wireframe}
            quality="auto"
            themeMode={theme}
            thetaXRef={thetaXRef}
            thetaYRef={thetaYRef}
          />
        </Canvas>
      </div>

      {/* Tiny Minimal Floating Control Pill (No Header/Footer Strip) */}
      <div className="mt-2 flex items-center gap-3">
        <span className="font-mono text-[10px] tracking-[0.22em] text-primary/90 uppercase">
          {isDragging ? "ORBITING..." : "⇄ DRAG TO ROTATE"}
        </span>
        <button
          type="button"
          onClick={() => {
            playClick();
            setWireframe((w) => !w);
          }}
          onMouseEnter={playHover}
          className={`rounded-full px-3.5 py-1 font-mono text-[10px] font-bold tracking-widest uppercase transition-all ${
            wireframe
              ? "bg-primary text-bg shadow-[0_0_16px_var(--glow)]"
              : "border border-primary/50 bg-bg/70 text-primary backdrop-blur-md hover:bg-primary/20"
          }`}
        >
          {wireframe ? "WIREFRAME" : "SOLID"}
        </button>
      </div>
    </div>
  );
};
