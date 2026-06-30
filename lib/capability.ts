import type { QualityTier } from "./store";

/* Capability detection (spec §6, §7). Run once on the client at
   startup to decide (a) whether to load the 3D layer at all, and
   (b) which quality tier to start at. PerformanceMonitor then steps
   the tier *down* at runtime if frame time degrades. */

export type Capability = {
  render3D: boolean;
  tier: QualityTier;
  reason: string;
};

function hasWebGL2(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!canvas.getContext("webgl2");
  } catch {
    return false;
  }
}

export function detectCapability(): Capability {
  if (typeof window === "undefined") {
    return { render3D: false, tier: "low", reason: "ssr" };
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reducedMotion) {
    return { render3D: false, tier: "low", reason: "reduced-motion" };
  }

  if (!hasWebGL2()) {
    return { render3D: false, tier: "low", reason: "no-webgl2" };
  }

  // Data-saver / very slow connections → skip the 3D download.
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (conn?.saveData) {
    return { render3D: false, tier: "low", reason: "save-data" };
  }
  if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) {
    return { render3D: false, tier: "low", reason: "slow-connection" };
  }

  const mem = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  const cores = navigator.hardwareConcurrency ?? 4;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

  // Very low memory → 2D fallback rather than a janky scene.
  if (mem !== undefined && mem <= 2) {
    return { render3D: false, tier: "low", reason: "low-memory" };
  }

  // Tier heuristic. Mobile/coarse-pointer starts a notch lower.
  let tier: QualityTier = "high";
  if (cores <= 4 || (mem !== undefined && mem <= 4) || coarsePointer) {
    tier = "medium";
  }
  if (cores <= 4 && coarsePointer) {
    tier = "low";
  }

  return { render3D: true, tier, reason: "ok" };
}

/** Per-tier scene parameters (spec §7 table). */
export const tierConfig = {
  low: {
    dpr: 1 as number,
    bloom: false,
    shadows: false,
    particles: 0,
    forklifts: 1,
    boxes: 60,
    palletStacks: 2,
  },
  medium: {
    dpr: 1.5,
    bloom: true,
    shadows: false,
    particles: 140,
    forklifts: 1,
    boxes: 150,
    palletStacks: 3,
  },
  high: {
    dpr: 2,
    bloom: true,
    shadows: true,
    particles: 320,
    forklifts: 2,
    boxes: 300,
    palletStacks: 4,
  },
} as const;
