"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Billboard, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";
import { portfolioData, SkillItem } from "@/data/portfolioData";
import { useAudio } from "@/context/AudioContext";

interface NodeProps {
  skill: SkillItem;
  position: [number, number, number];
  themeColor: THREE.Color;
  labelColor: string;
  outlineColor: string;
  isSelected: boolean;
  onHover: (skill: SkillItem | null) => void;
}

function SkillNode({
  skill,
  position,
  themeColor,
  labelColor,
  outlineColor,
  isSelected,
  onHover,
}: NodeProps) {
  const [hovered, setHovered] = useState(false);
  const active = hovered || isSelected;
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { playHover } = useAudio();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * (active ? 1.8 : 0.45);
      meshRef.current.rotation.y += delta * (active ? 1.8 : 0.65);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.4;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.35}>
      <group position={position}>
        {/* Central Glowing Gem Node */}
        <mesh
          ref={meshRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            playHover();
            onHover(skill);
          }}
          onPointerOut={() => {
            setHovered(false);
            onHover(null);
          }}
        >
          <octahedronGeometry args={[active ? 0.32 : 0.2, 0]} />
          <meshStandardMaterial
            color={active ? "#ffffff" : themeColor}
            emissive={themeColor}
            emissiveIntensity={active ? 1.8 : 0.75}
            roughness={0.15}
            metalness={0.5}
          />
        </mesh>

        {/* Camera-Facing Pulse Ring on Hover/Select */}
        {active && (
          <Billboard>
            <mesh ref={ringRef}>
              <ringGeometry args={[0.42, 0.47, 32]} />
              <meshBasicMaterial
                color={themeColor}
                side={THREE.DoubleSide}
                transparent
                opacity={0.9}
              />
            </mesh>
          </Billboard>
        )}

        {/* Billboard ensures text NEVER mirrors backwards when orbiting! */}
        <Billboard position={[0, -0.46, 0]}>
          <Text
            fontSize={active ? 0.23 : 0.17}
            color={active ? "#ffffff" : labelColor}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor={outlineColor}
            fontWeight={active ? 700 : 500}
          >
            {skill.name}
          </Text>
        </Billboard>
      </group>
    </Float>
  );
}

// Connected Neural Constellation Lines
function ConstellationLines({
  positions,
  color,
}: {
  positions: [number, number, number][];
  color: THREE.Color;
}) {
  const lineGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const dist = new THREE.Vector3(...positions[i]).distanceTo(
          new THREE.Vector3(...positions[j])
        );
        if (dist < 4.0) {
          points.push(new THREE.Vector3(...positions[i]));
          points.push(new THREE.Vector3(...positions[j]));
        }
      }
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [positions]);

  useEffect(() => {
    return () => lineGeometry.dispose();
  }, [lineGeometry]);

  return (
    <lineSegments geometry={lineGeometry}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={0.28}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

function ConstellationOrbit({
  onHover,
  selectedSkillName,
  themeMode,
}: {
  onHover: (s: SkillItem | null) => void;
  selectedSkillName?: string | null;
  themeMode: "cyan" | "navy";
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const targetColorRef = useRef(new THREE.Color("#00E5FF"));
  const currentColorRef = useRef(new THREE.Color("#00E5FF"));
  const labelColor = themeMode === "navy" ? "#9AA0E0" : "#67E8F9";
  const outlineColor = themeMode === "navy" ? "#0B0C1E" : "#020B0F";

  useEffect(() => {
    if (themeMode === "navy") {
      targetColorRef.current.set("#4F539E");
    } else {
      targetColorRef.current.set("#00E5FF");
    }
  }, [themeMode]);

  const nodePositions = useMemo<[number, number, number][]>(() => {
    const total = portfolioData.skills.length;
    return portfolioData.skills.map((_, i) => {
      const phi = Math.acos(-1 + (2 * (i + 0.5)) / total);
      const theta = Math.sqrt(total * Math.PI) * phi;
      const radius = 3.0;
      return [
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi) * 0.85,
        radius * Math.cos(phi),
      ];
    });
  }, []);

  useFrame((_, delta) => {
    const lerpFactor = Math.min(delta * 4, 1);
    currentColorRef.current.lerp(targetColorRef.current, lerpFactor);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x -= delta * 0.2;
      coreRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Subtle Inner Glowing Wireframe Core Sphere */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial
          color={currentColorRef.current}
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      <ConstellationLines
        positions={nodePositions}
        color={currentColorRef.current}
      />

      {portfolioData.skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          skill={skill}
          position={nodePositions[index]}
          themeColor={currentColorRef.current}
          labelColor={labelColor}
          outlineColor={outlineColor}
          isSelected={selectedSkillName === skill.name}
          onHover={onHover}
        />
      ))}
    </group>
  );
}

export const SkillConstellation3D: React.FC<{
  onHoverSkill: (skill: SkillItem | null) => void;
  selectedSkillName?: string | null;
}> = ({ onHoverSkill, selectedSkillName }) => {
  const { theme } = useTheme();

  return (
    <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 7.6], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[6, 6, 6]} intensity={1.6} />
        <pointLight position={[-6, -6, -6]} intensity={1} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.7}
        />
        <ConstellationOrbit
          onHover={onHoverSkill}
          selectedSkillName={selectedSkillName}
          themeMode={theme}
        />
      </Canvas>
    </div>
  );
};
