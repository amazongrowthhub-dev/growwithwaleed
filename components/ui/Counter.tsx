"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/* Animated counter for the trust bar (spec §4 #2). Counts up from 0
   to the target when scrolled into view. Under reduced-motion it
   shows the final value immediately (spec §8). The static value is
   already in the SSR HTML (Trust.tsx) — this only enhances. */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  duration = 1600,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  // Initialize to the real value so SSR / no-JS shows the true number
  // (matches the server HTML — no hydration mismatch). The client then
  // animates from 0 once the counter scrolls into view.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    // display already initializes to `value`, so the no-animation
    // cases (offscreen / reduced motion) need no state write here.
    if (!inView || reduce) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
