"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { TimelineItem } from "@/lib/content-schema";
import { createPitchSpline } from "@/components/journey/pitch-curve";
import { Football } from "@/components/journey/Football";
import { PitchRoute } from "@/components/journey/PitchRoute";
import { MilestoneMarker } from "@/components/journey/MilestoneMarker";

function createTurfTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const bands = 16;
    const bandHeight = canvas.height / bands;
    for (let i = 0; i < bands; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#0B1611" : "#0F1D16";
      ctx.fillRect(0, i * bandHeight, canvas.width, bandHeight);
    }

    // Chalk pitch markings
    ctx.strokeStyle = "rgba(243, 245, 241, 0.32)";
    ctx.lineWidth = 4;

    // Outer boundary
    ctx.strokeRect(28, 36, canvas.width - 56, canvas.height - 72);

    // Halfway line
    ctx.beginPath();
    ctx.moveTo(28, canvas.height / 2);
    ctx.lineTo(canvas.width - 28, canvas.height / 2);
    ctx.stroke();

    // Center circle
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, 62, 0, Math.PI * 2);
    ctx.stroke();

    // Top penalty area (Attacking goal end)
    ctx.strokeRect(126, 36, canvas.width - 252, 130);
    ctx.strokeRect(190, 36, canvas.width - 380, 52);

    // Bottom penalty area (Kickoff end)
    ctx.strokeRect(126, canvas.height - 166, canvas.width - 252, 130);
    ctx.strokeRect(190, canvas.height - 88, canvas.width - 380, 52);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function FollowCamera({
  curve,
  progressRef,
}: {
  curve: THREE.CatmullRomCurve3;
  progressRef: React.MutableRefObject<number>;
}) {
  const smoothedProgress = useRef(0);
  const initialized = useRef(false);
  const targetLookAt = useRef(new THREE.Vector3(0, 0.5, 30));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!initialized.current) {
      smoothedProgress.current = progressRef.current;
      initialized.current = true;
    } else {
      smoothedProgress.current = THREE.MathUtils.damp(
        smoothedProgress.current,
        progressRef.current,
        6,
        dt
      );
    }

    const p = THREE.MathUtils.clamp(smoothedProgress.current, 0, 1);
    const ballPos = curve.getPointAt(p);

    // Low/mid close-follow camera keeping ball in lower-middle foreground
    const desiredCamPos = new THREE.Vector3(
      ballPos.x * 0.55,
      2.35 - p * 0.35,
      ballPos.z + 6.4
    );

    const desiredTarget = new THREE.Vector3(
      ballPos.x * 0.4,
      0.85,
      ballPos.z - 5.5
    );

    const cam = state.camera;
    const nextX = THREE.MathUtils.damp(cam.position.x, desiredCamPos.x, 5, dt);
    const nextY = THREE.MathUtils.damp(cam.position.y, desiredCamPos.y, 5, dt);
    const nextZ = THREE.MathUtils.damp(cam.position.z, desiredCamPos.z, 5, dt);
    cam.position.set(nextX, nextY, nextZ);

    targetLookAt.current.x = THREE.MathUtils.damp(targetLookAt.current.x, desiredTarget.x, 6, dt);
    targetLookAt.current.y = THREE.MathUtils.damp(targetLookAt.current.y, desiredTarget.y, 6, dt);
    targetLookAt.current.z = THREE.MathUtils.damp(targetLookAt.current.z, desiredTarget.z, 6, dt);

    cam.lookAt(targetLookAt.current);
  });

  return null;
}

function PitchEnvironment({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  const turfTex = useMemo(() => createTurfTexture(), []);
  const goalGlowRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (goalGlowRef.current) {
      const p = progressRef.current;
      goalGlowRef.current.intensity = p > 0.88 ? 2.4 : 0.7;
    }
  });

  return (
    <group>
      {/* Night pitch turf plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[46, 98]} />
        <meshStandardMaterial
          map={turfTex}
          roughness={0.88}
          metalness={0.04}
        />
      </mesh>

      {/* Dark obsidian stadium surround */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[180, 220]} />
        <meshBasicMaterial color="#060A08" />
      </mesh>

      {/* Restrained distant stadium tier silhouettes */}
      <mesh position={[-30, 5, -10]}>
        <boxGeometry args={[4, 10, 120]} />
        <meshStandardMaterial color="#0B110E" roughness={0.95} />
      </mesh>
      <mesh position={[30, 5, -10]}>
        <boxGeometry args={[4, 10, 120]} />
        <meshStandardMaterial color="#0B110E" roughness={0.95} />
      </mesh>
      <mesh position={[0, 6, -58]}>
        <boxGeometry args={[70, 12, 4]} />
        <meshStandardMaterial color="#0B110E" roughness={0.95} />
      </mesh>

      {/* Floodlight accent pillars */}
      {[
        [-24, 16, -42],
        [24, 16, -42],
        [-24, 16, 15],
        [24, 16, 15],
      ].map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh>
            <boxGeometry args={[2.4, 0.7, 0.5]} />
            <meshBasicMaterial color="#E6F8B2" />
          </mesh>
        </group>
      ))}

      {/* Goalposts + crossbar + translucent net at z = -44.2 */}
      <group position={[0, 0, -44.2]}>
        {/* Left post */}
        <mesh position={[-3.66, 1.22, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 2.44, 12]} />
          <meshStandardMaterial color="#F3F5F1" roughness={0.3} metalness={0.4} />
        </mesh>
        {/* Right post */}
        <mesh position={[3.66, 1.22, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 2.44, 12]} />
          <meshStandardMaterial color="#F3F5F1" roughness={0.3} metalness={0.4} />
        </mesh>
        {/* Crossbar */}
        <mesh position={[0, 2.44, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 7.44, 12]} />
          <meshStandardMaterial color="#F3F5F1" roughness={0.3} metalness={0.4} />
        </mesh>
        {/* Net back */}
        <mesh position={[0, 1.22, -1.6]}>
          <boxGeometry args={[7.32, 2.44, 0.04]} />
          <meshBasicMaterial
            color="#C7F36B"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
        {/* Net sides */}
        <mesh position={[-3.66, 1.22, -0.8]}>
          <boxGeometry args={[0.04, 2.44, 1.6]} />
          <meshBasicMaterial color="#C7F36B" wireframe transparent opacity={0.18} />
        </mesh>
        <mesh position={[3.66, 1.22, -0.8]}>
          <boxGeometry args={[0.04, 2.44, 1.6]} />
          <meshBasicMaterial color="#C7F36B" wireframe transparent opacity={0.18} />
        </mesh>

        <pointLight
          ref={goalGlowRef}
          position={[0, 2.2, 0.5]}
          color="#C7F36B"
          intensity={0.8}
          distance={14}
        />
      </group>
    </group>
  );
}

export default function StadiumScene({
  items,
  activeIndex,
  progressRef,
}: {
  items: TimelineItem[];
  activeIndex: number;
  progressRef: React.MutableRefObject<number>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const curve = useMemo(() => createPitchSpline(), []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && !document.hidden);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onVisibility = () => {
      if (document.hidden) setIsVisible(false);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full"
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={isVisible ? "always" : "never"}
        camera={{ fov: 46, near: 0.2, far: 180, position: [0, 2.35, 42.4] }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#070B09"]} />
        <fog attach="fog" args={["#070B09", 24, 92]} />

        <ambientLight intensity={0.45} color="#D8E8DE" />
        <directionalLight
          position={[14, 24, 18]}
          intensity={1.35}
          color="#F3F7EC"
        />
        <directionalLight
          position={[-16, 12, -25]}
          intensity={0.55}
          color="#C7F36B"
        />

        <PitchEnvironment progressRef={progressRef} />
        <PitchRoute curve={curve} />

        {items.map((item, idx) => (
          <MilestoneMarker
            key={item.id}
            item={item}
            curve={curve}
            isActive={idx === activeIndex}
          />
        ))}

        <Football curve={curve} progressRef={progressRef} />
        <FollowCamera curve={curve} progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
