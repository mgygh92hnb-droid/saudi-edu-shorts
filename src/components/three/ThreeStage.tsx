import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";

// Wrapper for three.js scenes. Everything inside must be driven by useCurrentFrame()
// (never useFrame / clocks) so renders are deterministic. See remotion-markup/3d.md.
export const ThreeStage: React.FC<{ children: React.ReactNode; fov?: number; camera?: [number, number, number] }> = ({ children, fov = 35, camera = [0, 1.6, 9] }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} camera={{ fov, position: camera }} gl={{ antialias: true, preserveDrawingBuffer: true }} onCreated={({ gl }) => { gl.localClippingEnabled = true; }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 8, 6]} intensity={1.6} />
      <directionalLight position={[-6, 2, -4]} intensity={0.5} color="#7fb2ff" />
      {children}
    </ThreeCanvas>
  );
};
