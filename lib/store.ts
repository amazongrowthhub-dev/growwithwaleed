import { create } from "zustand";

/* Shared UI state between the DOM and (Phase 3) the 3D scene
   (spec §3, §7). Kept deliberately small. */

export type QualityTier = "low" | "medium" | "high";

type UiState = {
  /** Currently in-view section id, drives nav highlight (spec §4). */
  activeSection: string;
  setActiveSection: (id: string) => void;

  /** Quality tier for the 3D scene; chosen at startup (Phase 3),
      may step down at runtime via PerformanceMonitor. */
  qualityTier: QualityTier;
  setQualityTier: (t: QualityTier) => void;

  /** "Reduce visual effects" toggle (spec §8) — forces low tier /
      2D mode, persisted to localStorage by the toggle component. */
  reduceEffects: boolean;
  setReduceEffects: (v: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  activeSection: "top",
  setActiveSection: (id) => set({ activeSection: id }),

  qualityTier: "high",
  setQualityTier: (t) => set({ qualityTier: t }),

  reduceEffects: false,
  setReduceEffects: (v) => set({ reduceEffects: v }),
}));
