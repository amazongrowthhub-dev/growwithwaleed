"use client";

import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useState } from "react";
import { SceneContent } from "./SceneContent";
import { CameraRig } from "./CameraRig";
import { Effects } from "./Effects";
import { tierConfig } from "@/lib/capability";
import { useUiStore, type QualityTier } from "@/lib/store";

/* The <Canvas> root (spec §5.5: mounted once, never per-section).
   Quality tier comes from the store (set by capability detection) and
   is stepped *down* at runtime by PerformanceMonitor — never up, to
   avoid oscillation (spec §7). */
export function WarehouseScene({ active = true }: { active?: boolean }) {
  const tier = useUiStore((s) => s.qualityTier);
  const setQualityTier = useUiStore((s) => s.setQualityTier);
  const [dpr, setDpr] = useState<number>(tierConfig[tier].dpr);

  const stepDown = () => {
    const order: QualityTier[] = ["low", "medium", "high"];
    const idx = order.indexOf(tier);
    if (idx > 0) {
      const next = order[idx - 1];
      setQualityTier(next);
      setDpr(tierConfig[next].dpr);
    }
  };

  return (
    <Canvas
      shadows={tierConfig[tier].shadows}
      dpr={[1, dpr]}
      gl={{
        antialias: tier !== "low",
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      camera={{ position: [2.5, 1.2, 16], fov: 42, near: 0.1, far: 100 }}
      // Pause rendering when the canvas scrolls out of view (battery).
      frameloop={active ? "always" : "never"}
    >
      <color attach="background" args={["#0a0a0d"]} />

      <PerformanceMonitor
        onDecline={stepDown}
        flipflops={3}
        onFallback={stepDown}
      />
      <AdaptiveDpr pixelated={false} />

      <CameraRig parallax={1} />
      <SceneContent tier={tier} />
      <Effects tier={tier} />
    </Canvas>
  );
}
