"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { tierConfig } from "@/lib/capability";
import type { QualityTier } from "@/lib/store";

/* Tier-gated post-processing (spec §5.3, §7):
   - high/medium: bloom on the bright fixtures + a soft vignette
   - low: nothing (flat tone-mapped render)
   Kept light — luminance-threshold bloom only, no SSAO/DOF stack on
   the hero, to protect the frame budget on mid-range hardware. */
export function Effects({ tier }: { tier: QualityTier }) {
  const cfg = tierConfig[tier];
  if (!cfg.bloom) return null;

  return (
    <EffectComposer enableNormalPass={false}>
      <Bloom
        intensity={tier === "high" ? 0.9 : 0.6}
        luminanceThreshold={0.6}
        luminanceSmoothing={0.3}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.25} darkness={0.75} />
    </EffectComposer>
  );
}
