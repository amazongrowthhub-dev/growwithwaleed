"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { detectCapability } from "@/lib/capability";
import { useUiStore } from "@/lib/store";

/* Client-only entry point for the 3D layer (spec §5.5, §6).
   - `ssr:false` dynamic import keeps Three.js out of the server bundle
     and off the LCP path (loaded after first paint).
   - Capability detection decides 3D vs. the 2D fallback (the hero's
     CSS backdrop, which stays rendered underneath).
   - The canvas pauses when scrolled out of view or the tab is hidden. */

const WarehouseScene = dynamic(
  () => import("./WarehouseScene").then((m) => m.WarehouseScene),
  {
    ssr: false,
    loading: () => <LoadingCurtain />,
  },
);

function LoadingCurtain() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent/30 border-t-accent" />
        <span className="text-xs tracking-widest text-fg-subtle">
          LOADING SCENE
        </span>
      </div>
    </div>
  );
}

export function HeroCanvas() {
  const setQualityTier = useUiStore((s) => s.setQualityTier);
  const reduceEffects = useUiStore((s) => s.reduceEffects);
  const [render3D, setRender3D] = useState(false);
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Capability detection must run after mount — it reads browser APIs
  // (WebGL2, deviceMemory, connection) unavailable during SSR. This is
  // the "read from an external system once" case; the one-shot setState
  // is intentional.
  useEffect(() => {
    const cap = detectCapability();
    setQualityTier(cap.tier);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRender3D(cap.render3D);
    setMounted(true);
  }, [setQualityTier]);

  // Pause when offscreen (battery / GPU) — spec §5.5.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setActive(e.isIntersecting),
      { threshold: 0.01 },
    );
    io.observe(el);

    const onVis = () => {
      if (document.hidden) setActive(false);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // User opted out of effects → don't load the 3D layer at all.
  const show3D = render3D && !reduceEffects;

  return (
    <div ref={wrapRef} className="absolute inset-0">
      {mounted && show3D && (
        <div
          className="absolute inset-0 animate-[fadein_1.2s_ease-out]"
          style={{ opacity: 1 }}
        >
          <WarehouseScene active={active} />
        </div>
      )}
    </div>
  );
}
