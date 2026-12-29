"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function PitchRoute({ curve }: { curve: THREE.CatmullRomCurve3 }) {
  const tubeGeo = useMemo(() => {
    return new THREE.TubeGeometry(curve, 140, 0.045, 8, false);
  }, [curve]);

  return (
    <mesh geometry={tubeGeo}>
      <meshStandardMaterial
        color="#C7F36B"
        emissive="#C7F36B"
        emissiveIntensity={0.65}
        transparent
        opacity={0.75}
        roughness={0.3}
      />
    </mesh>
  );
}
