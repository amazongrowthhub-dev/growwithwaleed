"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* Camera choreography (spec §5.1):
   - Intro fly-in on load: the camera eases from a low, distant push-in
     to its resting frame over ~2.6s (the "animation when the site opens").
   - Mouse parallax: subtle, clamped, eased follow of the pointer.
   - Idle dolly: a slow sine drift so the shot is never static.
   All decoupled from the DOM so text never waits on the GPU. */

const BASE = new THREE.Vector3(7.5, 3.4, 9.5);
const START = new THREE.Vector3(2.5, 1.2, 16);
const TARGET = new THREE.Vector3(0, 1.6, -1);

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function CameraRig({ parallax = 1 }: { parallax?: number }) {
  const { camera } = useThree();
  const intro = useRef(0); // 0→1 progress
  const tmp = useRef(new THREE.Vector3());
  const lookAt = useRef(new THREE.Vector3().copy(TARGET));
  // Pointer tracked at the window level — the canvas sits behind the
  // hero content, so R3F's canvas-scoped pointer never fires.
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    // Advance intro progress (~2.6s).
    intro.current = Math.min(1, intro.current + delta / 2.6);
    const e = easeOutCubic(intro.current);

    const t = state.clock.elapsedTime;

    // Idle dolly — gentle drift, only fully active once intro settles.
    const idleX = Math.sin(t * 0.18) * 0.5 * e;
    const idleY = Math.cos(t * 0.13) * 0.25 * e;

    // Pointer parallax (window-tracked, -1..1), clamped + eased.
    const px = THREE.MathUtils.clamp(pointer.current.x, -1, 1);
    const py = THREE.MathUtils.clamp(pointer.current.y, -1, 1);
    const parX = px * 1.6 * parallax * e;
    const parY = py * 0.9 * parallax * e;

    // Target camera position = lerp(start→base during intro) + offsets.
    tmp.current.copy(START).lerp(BASE, e);
    tmp.current.x += idleX + parX;
    tmp.current.y += idleY + parY;

    // Smoothly approach the target (frame-rate independent).
    const k = 1 - Math.pow(0.0015, delta);
    camera.position.lerp(tmp.current, k);

    // Look slightly toward the pointer for depth.
    lookAt.current.lerp(
      new THREE.Vector3(TARGET.x + px * 0.6, TARGET.y + py * 0.4, TARGET.z),
      k,
    );
    camera.lookAt(lookAt.current);
  });

  return null;
}
