import * as THREE from "three";

/**
 * Canonical 3D pitch spline from kickoff (z = +36) to the goal net (z = -45).
 * Kept pure so Football, PitchRoute, MilestoneMarker, and Camera share one path.
 */
export function createPitchSpline(): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0, 0.34, 36), // T0/T1 Kickoff zone
      new THREE.Vector3(-4.2, 0.34, 26), // Left midfield channel
      new THREE.Vector3(3.6, 0.34, 16), // Center-right progression
      new THREE.Vector3(-5.0, 0.34, 4), // Halfway line switch
      new THREE.Vector3(4.8, 0.34, -8), // Right wing run
      new THREE.Vector3(-3.2, 0.34, -20), // Attacking third entry
      new THREE.Vector3(2.4, 0.34, -31), // Edge of penalty box
      new THREE.Vector3(0, 0.36, -39), // Penalty spot alignment
      new THREE.Vector3(0, 0.65, -45.2), // Final shot crossing goal line
    ],
    false,
    "catmullrom",
    0.45
  );
}
