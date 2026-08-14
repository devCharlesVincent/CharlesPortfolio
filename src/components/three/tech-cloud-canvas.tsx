"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { techCloudItems, categoryColors, categoryColorsLight, type TechNode } from "@/content/tech-cloud";
import { techIcons } from "@/components/icons/tech-icons";
import { cn } from "@/lib/utils";

function fibonacciSphere(count: number, radius: number) {
  const points: [number, number, number][] = [];
  const offset = 2 / count;
  const increment = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * increment;
    const x = Math.cos(phi) * r;
    const z = Math.sin(phi) * r;
    points.push([x * radius, y * radius, z * radius]);
  }
  return points;
}

function TechNode3D({
  item,
  position,
  matched,
  dimmed,
  selected,
  onSelect,
  onHoverChange,
  isLight,
}: {
  item: TechNode;
  position: [number, number, number];
  matched: boolean;
  dimmed: boolean;
  selected: boolean;
  onSelect: () => void;
  onHoverChange: (hovering: boolean) => void;
  isLight: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = techIcons[item.name];
  const color = (isLight ? categoryColorsLight : categoryColors)[item.category];

  return (
    <Html position={position} center sprite distanceFactor={8} zIndexRange={[10, 0]} pointerEvents="auto">
      <button
        type="button"
        onClick={onSelect}
        onMouseEnter={() => {
          setHovered(true);
          onHoverChange(true);
        }}
        onMouseLeave={() => {
          setHovered(false);
          onHoverChange(false);
        }}
        className={cn(
          "flex flex-col items-center gap-1.5 rounded-xl px-2.5 py-2 cursor-pointer transition-all duration-200 select-none",
          "hover:bg-white/10",
          selected && "bg-white/10 ring-1 ring-accent-cyan/60",
          dimmed && "opacity-20"
        )}
        style={{
          transform: hovered || selected ? "scale(1.25)" : matched ? "scale(1.12)" : "scale(1)",
        }}
      >
        {Icon ? (
          <Icon size={26} className="drop-shadow-[0_0_6px_rgba(0,0,0,0.5)]" />
        ) : (
          <span className="h-[26px] w-[26px] rounded-full" style={{ background: color }} />
        )}
        <span
          className="whitespace-nowrap text-[11px] font-medium tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
          style={{ color }}
        >
          {item.name}
        </span>
      </button>
    </Html>
  );
}

function RotatingGroup({
  query,
  selected,
  onSelect,
  paused,
  onHoverChange,
  isLight,
}: {
  query: string;
  selected: string | null;
  onSelect: (name: string) => void;
  paused: boolean;
  onHoverChange: (hovering: boolean) => void;
  isLight: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const positions = useMemo(() => fibonacciSphere(techCloudItems.length, 3.6), []);

  useFrame((_, delta) => {
    if (groupRef.current && !paused) {
      groupRef.current.rotation.y += delta * 0.12;
    }
  });

  const q = query.trim().toLowerCase();

  return (
    <group ref={groupRef}>
      {techCloudItems.map((item, i) => {
        const matched = q.length > 0 && item.name.toLowerCase().includes(q);
        const dimmed = q.length > 0 && !matched;
        return (
          <TechNode3D
            key={item.name}
            item={item}
            position={positions[i]}
            matched={matched}
            dimmed={dimmed}
            selected={selected === item.name}
            onSelect={() => onSelect(item.name)}
            onHoverChange={onHoverChange}
            isLight={isLight}
          />
        );
      })}
    </group>
  );
}

export function TechCloudCanvas({
  query,
  onSelect,
  isLight = false,
}: {
  query: string;
  onSelect?: (name: string | null) => void;
  isLight?: boolean;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hoverCount, setHoverCount] = useState(0);
  const hovering = hoverCount > 0;

  const handleSelect = (name: string) => {
    setSelected((prev) => {
      const next = prev === name ? null : name;
      onSelect?.(next);
      return next;
    });
  };

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.1} />
      <pointLight position={[6, 6, 6]} intensity={40} color="#00D4FF" />
      <pointLight position={[-6, -4, -4]} intensity={30} color="#7F5AF0" />
      <RotatingGroup
        query={query}
        selected={selected}
        onSelect={handleSelect}
        paused={hovering}
        onHoverChange={(h) => setHoverCount((c) => Math.max(0, c + (h ? 1 : -1)))}
        isLight={isLight}
      />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!hovering}
        autoRotateSpeed={0.6}
        rotateSpeed={0.5}
      />
    </Canvas>
  );
}
