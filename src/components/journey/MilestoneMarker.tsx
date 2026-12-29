"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { CATEGORY_META } from "@/components/shared/SectionHeading";
import type { TimelineItem } from "@/lib/content-schema";

const HEX_BY_CATEGORY: Record<TimelineItem["category"], string> = {
  prologue: "#D5DDD8",
  foundation: "#C7F36B",
  achievement: "#C99B36",
  project: "#61B8A8",
  research: "#8A7AD8",
  leadership: "#6AA3D8",
};

export function MilestoneMarker({
  item,
  curve,
  isActive,
}: {
  item: TimelineItem;
  curve: THREE.CatmullRomCurve3;
  isActive: boolean;
}) {
  const pos = useMemo(
    () => curve.getPointAt(THREE.MathUtils.clamp(item.progress, 0, 1)),
    [curve, item.progress]
  );

  const color = HEX_BY_CATEGORY[item.category] ?? CATEGORY_META.achievement.color;

  return (
    <group position={[pos.x, 0.03, pos.z]}>
      {/* Outer ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[isActive ? 0.88 : 0.65, isActive ? 1.08 : 0.78, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isActive ? 0.95 : 0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Inner core dot */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[isActive ? 0.25 : 0.14, 20]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isActive ? 0.9 : 0.5}
        />
      </mesh>

      {/* Vertical flood-beacon beam when active */}
      {isActive && (
        <mesh position={[0, 1.4, 0]}>
          <cylinderGeometry args={[0.025, 0.08, 2.8, 12]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.38}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
