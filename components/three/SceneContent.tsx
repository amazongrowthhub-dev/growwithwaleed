"use client";

import { Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import { tierConfig } from "@/lib/capability";
import type { QualityTier } from "@/lib/store";
import { LabeledBox, MouseFollowBox, useBoxMaterials } from "./BrandedBox";

/* The stylized cinematic warehouse (spec §5.1). Built from instanced
   primitives — no GLTF payload — so it stays well under the asset
   budget while reading as a fulfillment center: concrete floor, steel
   racking full of cartons, foreground pallets, a running conveyor, and
   forklifts moving on baked paths. drei <Environment> supplies real
   reflections for a premium look without shipping HDRIs of our own. */

const TAN = ["#c8a16a", "#bd9559", "#d4ad77", "#b3884c"];

/* Seeded PRNG (mulberry32) — deterministic, so it's a pure function of
   its seed and safe to call during render (unlike Math.random). */
function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** All static storage cartons (shelf rows + foreground pallet stacks)
    in a single instanced mesh = one draw call. */
function StorageBoxes({ tier }: { tier: QualityTier }) {
  const cfg = tierConfig[tier];
  const ref = useRef<THREE.InstancedMesh>(null);

  const { matrices, colors } = useMemo(() => {
    const m: THREE.Matrix4[] = [];
    const c: THREE.Color[] = [];
    const dummy = new THREE.Object3D();
    const pushBox = (
      x: number,
      y: number,
      z: number,
      s = 1,
      rotY = 0,
    ) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rotY, 0);
      dummy.scale.set(0.9 * s, 0.7 * s, 0.9 * s);
      dummy.updateMatrix();
      m.push(dummy.matrix.clone());
      c.push(new THREE.Color(TAN[(m.length + (x | 0)) % TAN.length]));
    };

    // --- Back wall racking: rows of shelves stacked with cartons ---
    const rackZ = [-8, -10.5];
    const shelfYs = [0.8, 2.4, 4.0];
    rackZ.forEach((z, ri) => {
      shelfYs.forEach((y) => {
        for (let x = -11; x <= 11; x += 1.15) {
          if (m.length >= cfg.boxes) break;
          const jitter = (Math.sin(x * 12.9 + ri) + 1) * 0.04;
          pushBox(x, y + jitter, z, 1, Math.sin(x) * 0.05);
        }
      });
    });

    // --- Foreground pallet stacks (hero props) ---
    const palletSpots: [number, number][] = [
      [-3.2, -1.5],
      [2.6, -2.2],
      [-0.2, -3.6],
      [4.4, -4.8],
      [-5.0, -4.0],
    ];
    palletSpots.slice(0, cfg.palletStacks + 1).forEach(([px, pz]) => {
      // 2x2 footprint, 2–3 high
      const levels = 2 + (Math.abs(px * pz) % 2 ? 1 : 0);
      for (let ly = 0; ly < levels; ly++) {
        for (let bx = 0; bx < 2; bx++) {
          for (let bz = 0; bz < 2; bz++) {
            if (m.length >= cfg.boxes) break;
            pushBox(
              px + bx * 0.95 - 0.475,
              0.55 + ly * 0.72,
              pz + bz * 0.95 - 0.475,
              1.05,
              (bx + bz) * 0.02,
            );
          }
        }
      }
    });

    return { matrices: m, colors: c };
  }, [cfg.boxes, cfg.palletStacks]);

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh || mesh.userData.set) return;
    matrices.forEach((mat, i) => {
      mesh.setMatrixAt(i, mat);
      mesh.setColorAt(i, colors[i]);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.userData.set = true;
  });

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, matrices.length]}
      castShadow={cfg.shadows}
      receiveShadow={cfg.shadows}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.85} metalness={0.05} />
    </instancedMesh>
  );
}

/** Dark steel racking uprights/beams behind the cartons. */
function Racking() {
  const beams = useMemo(() => {
    const items: { pos: [number, number, number]; size: [number, number, number] }[] =
      [];
    [-8, -10.5].forEach((z) => {
      for (let x = -12; x <= 12; x += 4) {
        items.push({ pos: [x, 2.6, z], size: [0.14, 5.4, 0.14] });
      }
      [0.45, 2.05, 3.65, 5.0].forEach((y) =>
        items.push({ pos: [0, y, z], size: [24, 0.1, 0.3] }),
      );
    });
    return items;
  }, []);

  return (
    <group>
      {beams.map((b, i) => (
        <mesh key={i} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color="#3a3340" roughness={0.5} metalness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/** Conveyor belt with cartons advancing and recycling (instanced). */
function Conveyor({ tier }: { tier: QualityTier }) {
  const cfg = tierConfig[tier];
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 9;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const beltZ = 1.2;
  const beltY = 0.75;

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      // Travel along +x and recycle.
      const span = 18;
      const speed = 1.4;
      let x = ((i / count) * span + t * speed) % span;
      x -= span / 2;
      dummy.position.set(x, beltY + 0.28, beltZ);
      dummy.rotation.set(0, 0.05 * Math.sin(t + i), 0);
      dummy.scale.setScalar(0.75);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* belt */}
      <mesh position={[0, beltY, beltZ]} receiveShadow={cfg.shadows}>
        <boxGeometry args={[18, 0.25, 1.2]} />
        <meshStandardMaterial color="#23222b" roughness={0.6} metalness={0.4} />
      </mesh>
      {/* legs */}
      {[-7, -2.5, 2.5, 7].map((x) => (
        <mesh key={x} position={[x, beltY / 2 - 0.1, beltZ]}>
          <boxGeometry args={[0.18, beltY, 0.18]} />
          <meshStandardMaterial color="#2a2a33" metalness={0.6} roughness={0.5} />
        </mesh>
      ))}
      <instancedMesh
        ref={ref}
        args={[undefined, undefined, count]}
        castShadow={cfg.shadows}
      >
        <boxGeometry args={[0.7, 0.55, 0.7]} />
        <meshStandardMaterial color="#cda36b" roughness={0.85} />
      </instancedMesh>
    </group>
  );
}

/** Forklift built from primitives, gliding on a baked path while its
    fork carriage rises and lowers. */
function Forklift({
  offset,
  z,
  shadows,
}: {
  offset: number;
  z: number;
  shadows: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const fork = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.18 + offset;
    // Ping-pong along x between -8 and 8.
    const x = Math.sin(t) * 8;
    const dir = Math.cos(t) >= 0 ? 1 : -1;
    if (group.current) {
      group.current.position.set(x, 0, z);
      group.current.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
    if (fork.current) {
      fork.current.position.y = 0.25 + (Math.sin(t * 2) * 0.5 + 0.5) * 1.1;
    }
  });

  return (
    <group ref={group}>
      {/* body */}
      <mesh position={[0, 0.7, 0]} castShadow={shadows}>
        <boxGeometry args={[1.5, 0.9, 1.1]} />
        <meshStandardMaterial color="#e8a020" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* cabin */}
      <mesh position={[-0.35, 1.5, 0]} castShadow={shadows}>
        <boxGeometry args={[0.7, 0.8, 1.0]} />
        <meshStandardMaterial color="#2b2b33" roughness={0.4} metalness={0.5} />
      </mesh>
      {/* mast */}
      <mesh position={[0.85, 1.3, 0]}>
        <boxGeometry args={[0.12, 2.4, 0.6]} />
        <meshStandardMaterial color="#26262e" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* fork carriage (animated) */}
      <group ref={fork} position={[1.05, 0.25, 0]}>
        {[-0.3, 0.3].map((fz) => (
          <mesh key={fz} position={[0.25, 0, fz]} castShadow={shadows}>
            <boxGeometry args={[0.8, 0.08, 0.12]} />
            <meshStandardMaterial color="#1d1d24" metalness={0.6} roughness={0.5} />
          </mesh>
        ))}
      </group>
      {/* wheels */}
      {[
        [-0.5, -0.45],
        [0.5, -0.45],
        [-0.5, 0.45],
        [0.5, 0.45],
      ].map(([wx, wz], i) => (
        <mesh
          key={i}
          position={[wx, 0.28, wz]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow={shadows}
        >
          <cylinderGeometry args={[0.28, 0.28, 0.22, 16]} />
          <meshStandardMaterial color="#15151a" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/** Floating dust motes drifting through the light shafts. */
function DustParticles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const rng = makeRng(1337);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rng() - 0.5) * 26;
      arr[i * 3 + 1] = rng() * 8;
      arr[i * 3 + 2] = (rng() - 0.5) * 18 - 2;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    const pts = ref.current;
    if (!pts) return;
    const pos = pts.geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + delta * 0.18;
      if (y > 8) y = 0;
      pos.setY(i, y);
      pos.setX(i, pos.getX(i) + Math.sin(t * 0.3 + i) * 0.0015);
    }
    pos.needsUpdate = true;
  });

  if (count === 0) return null;

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffd9a0"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* Foreground cartons with the printed label, placed in open floor
   space in front of the conveyor (z≈3) so they never overlap the
   instanced racking/pallet boxes behind them. */
const HERO_BOX_SPOTS: { pos: [number, number, number]; rotY: number; scale: number }[] = [
  { pos: [-3.4, 0.42, 3.1], rotY: 0.35, scale: 1.05 },
  { pos: [-1.2, 0.42, 3.6], rotY: -0.5, scale: 0.95 },
  { pos: [1.5, 0.42, 3.0], rotY: 0.6, scale: 1.15 },
  { pos: [3.6, 0.42, 3.5], rotY: -0.25, scale: 1.0 },
];

export function SceneContent({ tier }: { tier: QualityTier }) {
  const cfg = tierConfig[tier];
  const { faceMaterials } = useBoxMaterials();

  return (
    <>
      {/* Lighting: warm key + cool fill + soft ambient (spec §5.1). */}
      <ambientLight intensity={0.35} color="#bcd0ff" />
      <directionalLight
        position={[8, 12, 4]}
        intensity={2.4}
        color="#ffce8a"
        castShadow={cfg.shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-16, 16, 16, -16, 0.1, 40]}
        />
      </directionalLight>
      <pointLight position={[-10, 6, 6]} intensity={40} color="#4a7dff" distance={40} />
      <spotLight
        position={[2, 14, 8]}
        angle={0.5}
        penumbra={0.8}
        intensity={120}
        color="#ffd9a0"
        distance={50}
      />

      {/* Reflections + subtle image-based lighting. Own Suspense so the
          warehouse renders immediately and reflections pop in when the
          HDRI finishes loading (or never, if offline). */}
      <Suspense fallback={null}>
        <Environment preset="warehouse" environmentIntensity={0.5} />
      </Suspense>

      {/* Atmosphere */}
      <fog attach="fog" args={["#0a0a0d", 14, 38]} />

      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow={cfg.shadows}
      >
        <planeGeometry args={[80, 60]} />
        <meshStandardMaterial color="#15151c" roughness={0.35} metalness={0.55} />
      </mesh>

      <Racking />
      <StorageBoxes tier={tier} />
      <Conveyor tier={tier} />

      {Array.from({ length: cfg.forklifts }).map((_, i) => (
        <Forklift
          key={i}
          offset={i * Math.PI}
          z={i === 0 ? -1.5 : -4.5}
          shadows={cfg.shadows}
        />
      ))}

      <DustParticles count={cfg.particles} />

      {/* Branded foreground cartons (Amazon-labeled face) — skipped at
          low tier to keep the extra draw calls off weak devices. */}
      {tier !== "low" &&
        HERO_BOX_SPOTS.map((b, i) => (
          <LabeledBox
            key={i}
            position={b.pos}
            rotationY={b.rotY}
            scale={b.scale}
            faceMaterials={faceMaterials}
            castShadow={cfg.shadows}
          />
        ))}

      {/* Interactive box that tracks the cursor through 3D space. */}
      {tier !== "low" && (
        <MouseFollowBox faceMaterials={faceMaterials} castShadow={cfg.shadows} />
      )}
    </>
  );
}
