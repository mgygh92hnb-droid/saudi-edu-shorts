import React, { useMemo } from "react";
import * as THREE from "three";
import { Edges } from "@react-three/drei";
import { COLORS } from "../../lib/theme";

// three.js cutaway: a clipping plane slices the object; the BackSide pass paints the exposed interior a flat
// "section" colour so the cut reads as solid (cheap cap without stencil).
// Solid bodies: bright section colour (accent). Hollow parts (tubes, housings): a DARKER shade of the part colour,
// otherwise the interior reads as paint instead of an inner wall (lesson from the gallery review). Requires gl.localClippingEnabled
// (ThreeStage sets it). `cut` moves the plane along its normal (world units) — animate it from the frame.
export const useCutPlane = (normal: [number, number, number], cut: number) =>
  useMemo(() => new THREE.Plane(new THREE.Vector3(...normal).normalize(), cut), [normal[0], normal[1], normal[2], cut]);

export const CutMesh: React.FC<{
  geometry: React.ReactNode;           // e.g. <cylinderGeometry args={[1, 1, 3, 48]} />
  plane: THREE.Plane | null;
  color?: string;
  sectionColor?: string;
  ink?: boolean;
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ geometry, plane, color = COLORS.steel, sectionColor = COLORS.accent, ink = true, position, rotation }) => {
  const planes = plane ? [plane] : [];
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        {geometry}
        <meshStandardMaterial color={color} metalness={0.35} roughness={0.45} clippingPlanes={planes} side={THREE.FrontSide} />
        {ink && <Edges threshold={25} color={COLORS.ink} />}
      </mesh>
      <mesh>
        {geometry}
        <meshBasicMaterial color={sectionColor} clippingPlanes={planes} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};

/** Toon-ish material + ink edges for non-cut parts (consistent with the 2D ink line). */
export const InkMesh: React.FC<{ geometry: React.ReactNode; color: string; position?: [number, number, number]; rotation?: [number, number, number]; scale?: number | [number, number, number] }> = ({ geometry, color, position, rotation, scale }) => (
  <mesh position={position} rotation={rotation} scale={scale}>
    {geometry}
    <meshToonMaterial color={color} />
    <Edges threshold={25} color={COLORS.ink} />
  </mesh>
);
