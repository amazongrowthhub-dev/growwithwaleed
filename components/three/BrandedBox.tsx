"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* Amazon-wordmark shipping-label texture, drawn at runtime onto a
   canvas (no external image fetch). Used on the foreground "hero"
   cartons and the cursor-follow box so they read as real Amazon
   FBA shipments. Canvas-only API — must run client-side, which is
   guaranteed here since this whole module is mounted via the
   ssr:false dynamic import in HeroCanvas. */
function createLabelTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 320;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Cardboard base.
  ctx.fillStyle = "#c8a16a";
  ctx.fillRect(0, 0, w, h);

  // Flute seam lines for texture.
  ctx.strokeStyle = "rgba(0,0,0,0.06)";
  ctx.lineWidth = 1;
  for (let x = 8; x < w; x += 13) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Packing-tape strip across the middle.
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(0, h * 0.4, w, h * 0.18);

  // "amazon" wordmark.
  ctx.fillStyle = "#161616";
  ctx.font = `700 ${Math.round(h * 0.32)}px Arial, sans-serif`;
  ctx.textBaseline = "alphabetic";
  const text = "amazon";
  const textX = w * 0.1;
  const textY = h * 0.46;
  ctx.fillText(text, textX, textY);
  const textWidth = ctx.measureText(text).width;

  // Smile-arrow swoosh under the wordmark, orange.
  const startX = textX + textWidth * 0.05;
  const endX = textX + textWidth * 0.97;
  const midY = textY + h * 0.1;
  ctx.strokeStyle = "#e8a020";
  ctx.lineWidth = h * 0.045;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(startX, midY);
  ctx.quadraticCurveTo((startX + endX) / 2, midY + h * 0.12, endX, midY);
  ctx.stroke();
  // arrow head
  ctx.beginPath();
  ctx.moveTo(endX - h * 0.05, midY - h * 0.025);
  ctx.lineTo(endX + h * 0.02, midY + h * 0.02);
  ctx.lineTo(endX - h * 0.02, midY + h * 0.07);
  ctx.closePath();
  ctx.fillStyle = "#e8a020";
  ctx.fill();

  // Barcode block, bottom-right (deterministic pattern).
  const bx = w * 0.68;
  const by = h * 0.68;
  const bw = w * 0.24;
  const bh = h * 0.22;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = "#111111";
  let bxCursor = bx + 4;
  let seed = 7;
  const lcg = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return (seed % 1000) / 1000;
  };
  while (bxCursor < bx + bw - 4) {
    const lineW = 1 + Math.floor(lcg() * 3);
    if (lcg() > 0.4) ctx.fillRect(bxCursor, by + 3, lineW, bh - 6);
    bxCursor += lineW + 2;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** Hook: one shared label texture + plain/labeled materials per <Canvas>. */
export function useBoxMaterials() {
  return useMemo(() => {
    const texture = createLabelTexture();
    const plain = new THREE.MeshStandardMaterial({
      color: "#c8a16a",
      roughness: 0.85,
      metalness: 0.05,
    });
    const labeled = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.7,
      metalness: 0.05,
    });
    // BoxGeometry's default 6-group order is [+x,-x,+y,-y,+z,-z].
    // Put the label on the +x and +z faces — the two sides facing the
    // camera's resting position in the +x/+z octant.
    const faceMaterials = [labeled, plain, plain, plain, labeled, plain];
    return { faceMaterials, plain };
  }, []);
}

/** A single foreground carton with the printed label visible. */
export function LabeledBox({
  position,
  rotationY = 0,
  scale = 1,
  faceMaterials,
  castShadow,
}: {
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
  faceMaterials: THREE.Material[];
  castShadow: boolean;
}) {
  return (
    <mesh
      position={position}
      rotation={[0, rotationY, 0]}
      scale={[0.9 * scale, 0.7 * scale, 0.9 * scale]}
      castShadow={castShadow}
      receiveShadow={castShadow}
    >
      <boxGeometry args={[1, 1, 1]} />
      {faceMaterials.map((m, i) => (
        <primitive key={i} object={m} attach={`material-${i}`} dispose={null} />
      ))}
    </mesh>
  );
}

/* A branded box that tracks the mouse cursor through 3D space.
   World-space range the follow-box can roam, mapped directly from
   screen position. Deliberately *not* derived from a camera ray —
   the camera itself also parallaxes toward the cursor (CameraRig),
   and raycasting through a moving camera partly cancels the
   apparent motion. A direct mapping keeps the box's movement
   obvious and 1:1 with the cursor. */
const FOLLOW_X_RANGE = 7.5;
const FOLLOW_Y_CENTER = 2.6;
const FOLLOW_Y_RANGE = 1.9;
const FOLLOW_Z = 1.4;

export function MouseFollowBox({
  faceMaterials,
  castShadow,
}: {
  faceMaterials: THREE.Material[];
  castShadow: boolean;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const target = useRef(new THREE.Vector3(0, FOLLOW_Y_CENTER, FOLLOW_Z));

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const ndcX = (e.clientX / window.innerWidth) * 2 - 1;
      const ndcY = -((e.clientY / window.innerHeight) * 2 - 1);
      target.current.set(
        ndcX * FOLLOW_X_RANGE,
        FOLLOW_Y_CENTER + ndcY * FOLLOW_Y_RANGE,
        FOLLOW_Z,
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;
    // Snappier than the camera rig — the box should read as directly
    // "held" by the cursor, not lazily drifting after it.
    const k = 1 - Math.pow(0.0035, delta);
    m.position.lerp(target.current, k);
    m.rotation.y += delta * 0.5;
    m.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.1;
  });

  return (
    <mesh ref={mesh} scale={[1.05, 0.85, 1.05]} castShadow={castShadow}>
      <boxGeometry args={[1, 1, 1]} />
      {faceMaterials.map((m, i) => (
        <primitive key={i} object={m} attach={`material-${i}`} dispose={null} />
      ))}
    </mesh>
  );
}
