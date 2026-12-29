"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createFootballTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#F3F5F1";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle panel seams
    ctx.strokeStyle = "#18231E";
    ctx.lineWidth = 3;

    const cols = 8;
    const rows = 4;
    const cellW = canvas.width / cols;
    const cellH = canvas.height / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * cellW + (r % 2 === 0 ? cellW * 0.5 : 0);
        const cy = r * cellH + cellH * 0.5;

        // Pentagon-like dark patch on alternating cells
        if ((r + c) % 2 === 0) {
          ctx.fillStyle = "#121A16";
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
            const px = cx + Math.cos(angle) * 18;
            const py = cy + Math.sin(angle) * 18;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }

        // Crisp lime geometric accent ring on select seams
        if ((r + c) % 3 === 0) {
          ctx.strokeStyle = "#C7F36B";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 22, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function Football({
  curve,
  progressRef,
}: {
  curve: THREE.CatmullRomCurve3;
  progressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const smoothedProgress = useRef(0);
  const prevPos = useRef(new THREE.Vector3());
  const initialized = useRef(false);

  const texture = useMemo(() => createFootballTexture(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!initialized.current) {
      smoothedProgress.current = progressRef.current;
    } else {
      smoothedProgress.current = THREE.MathUtils.damp(
        smoothedProgress.current,
        progressRef.current,
        7,
        dt
      );
    }

    const p = THREE.MathUtils.clamp(smoothedProgress.current, 0, 1);
    const point = curve.getPointAt(p);
    const tangent = curve.getTangentAt(p).normalize();

    if (!initialized.current) {
      prevPos.current.copy(point);
      initialized.current = true;
    }

    if (groupRef.current) {
      groupRef.current.position.copy(point);
    }

    if (shadowRef.current) {
      shadowRef.current.position.set(point.x, 0.02, point.z);
      const heightFactor = Math.max(0.45, 1 - (point.y - 0.34) * 0.8);
      shadowRef.current.scale.setScalar(heightFactor);
    }

    if (meshRef.current) {
      const moveDelta = point.clone().sub(prevPos.current);
      const dist = moveDelta.length();
      if (dist > 0.0001) {
        const forwardSign = moveDelta.dot(tangent) >= 0 ? 1 : -1;
        const rollAngle = (dist / 0.34) * forwardSign;
        const rollAxis = new THREE.Vector3()
          .crossVectors(new THREE.Vector3(0, 1, 0), tangent)
          .normalize();
        if (rollAxis.lengthSq() > 0.001) {
          meshRef.current.rotateOnWorldAxis(rollAxis, rollAngle);
        }
      }
    }

    prevPos.current.copy(point);
  });

  return (
    <>
      <group ref={groupRef}>
        <mesh ref={meshRef} castShadow>
          <sphereGeometry args={[0.34, 28, 28]} />
          <meshStandardMaterial
            map={texture}
            roughness={0.42}
            metalness={0.08}
          />
        </mesh>
        {/* Subtle lime energy halo around ball */}
        <pointLight
          color="#C7F36B"
          intensity={1.1}
          distance={4.5}
          decay={2}
        />
      </group>

      {/* Contact shadow on turf */}
      <mesh
        ref={shadowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.02, 36]}
      >
        <circleGeometry args={[0.42, 24]} />
        <meshBasicMaterial
          color="#020504"
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
