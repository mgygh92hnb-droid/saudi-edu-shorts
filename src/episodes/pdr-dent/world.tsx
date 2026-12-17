import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";

// Toon world kit for pdr-dent: 3-step toon shading + black inverted-hull ink, contact-shadow blobs,
// Riyadh street props. All posing comes from props (driven by the Remotion frame in Episode.tsx).

export const INK = "#0b0a0c";

const gradient = (() => {
  const t = new THREE.DataTexture(new Uint8Array([105, 105, 105, 255, 185, 185, 185, 255, 255, 255, 255, 255]), 3, 1);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

export const Toon: React.FC<{ color: string; emissive?: string; ei?: number }> = ({ color, emissive, ei = 0 }) => (
  <meshToonMaterial color={color} gradientMap={gradient} emissive={emissive ?? "#000"} emissiveIntensity={ei} />
);

type V3 = [number, number, number];
type MeshProps = { position?: V3; rotation?: V3; scale?: number | V3; color: string; ink?: number; emissive?: string; ei?: number };

const HullMat: React.FC = () => <meshBasicMaterial color={INK} side={THREE.BackSide} />;

// Ink = inverted hull: a slightly bigger black copy rendered back-faces only (reliable in headless renders).
export const Box: React.FC<MeshProps & { size: V3; r?: number }> = ({ size, r = 0, color, ink = 0.055, emissive, ei, ...p }) => {
  const big: V3 = [size[0] + ink * 2, size[1] + ink * 2, size[2] + ink * 2];
  return r > 0 ? (
    <group {...p}>
      <RoundedBox args={size} radius={r} smoothness={3}><Toon color={color} emissive={emissive} ei={ei} /></RoundedBox>
      {ink > 0 && <RoundedBox args={big} radius={r + ink} smoothness={3}><HullMat /></RoundedBox>}
    </group>
  ) : (
    <group {...p}>
      <mesh><boxGeometry args={size} /><Toon color={color} emissive={emissive} ei={ei} /></mesh>
      {ink > 0 && <mesh><boxGeometry args={big} /><HullMat /></mesh>}
    </group>
  );
};

export const Cyl: React.FC<MeshProps & { r: number; r2?: number; h: number; seg?: number }> = ({ r, r2, h, seg = 24, color, ink = 0.045, emissive, ei, ...p }) => (
  <group {...p}>
    <mesh><cylinderGeometry args={[r, r2 ?? r, h, seg]} /><Toon color={color} emissive={emissive} ei={ei} /></mesh>
    {ink > 0 && <mesh><cylinderGeometry args={[r + ink, (r2 ?? r) + ink, h + ink * 2, seg]} /><HullMat /></mesh>}
  </group>
);

export const Ball: React.FC<MeshProps & { r: number }> = ({ r, color, ink = 0.035, emissive, ei, ...p }) => (
  <group {...p}>
    <mesh><sphereGeometry args={[r, 24, 16]} /><Toon color={color} emissive={emissive} ei={ei} /></mesh>
    {ink > 0 && <mesh><sphereGeometry args={[r + ink, 24, 16]} /><HullMat /></mesh>}
  </group>
);

/** soft dark ellipse on the ground (contact shadow) */
export const Blob: React.FC<{ position: V3; w: number; d: number; o?: number }> = ({ position, w, d, o = 0.35 }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64);
    gr.addColorStop(0, "rgba(20,24,40,1)");
    gr.addColorStop(1, "rgba(20,24,40,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[w, d]} />
      <meshBasicMaterial map={tex} transparent opacity={o} depthWrite={false} />
    </mesh>
  );
};

/** Dent decal: dark concave shading + a bright rim, strength 0..1 */
const DentDecal: React.FC<{ amount: number; position: V3; rotation?: V3; size?: number }> = ({ amount, position, rotation, size = 0.9 }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 160;
    const g = c.getContext("2d")!;
    const gr = g.createRadialGradient(118, 86, 4, 128, 80, 120);
    gr.addColorStop(0, "rgba(15,18,30,0.95)");
    gr.addColorStop(0.45, "rgba(40,45,60,0.45)");
    gr.addColorStop(0.75, "rgba(255,255,255,0.35)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.ellipse(128, 80, 124, 76, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "rgba(11,10,12,0.9)";
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(60, 70);
    g.quadraticCurveTo(120, 115, 190, 78);
    g.stroke();
    return new THREE.CanvasTexture(c);
  }, []);
  if (amount <= 0.01) return null;
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[size * 1.6, size]} />
      <meshBasicMaterial map={tex} transparent opacity={Math.min(1, amount)} depthWrite={false} polygonOffset polygonOffsetFactor={-4} />
    </mesh>
  );
};

/** Sedan, length along local +x (front). */
export const Car: React.FC<{ color: string; position: V3; rotY?: number; dent?: number; wheelRot?: number; shine?: number; doorOpen?: number }> = ({
  color, position, rotY = 0, dent = 0, wheelRot = 0, shine = 0, doorOpen = 0,
}) => {
  const glass = "#24344a";
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Blob position={[0, 0.01, 0]} w={5.4} d={2.6} o={0.45} />
      <Box size={[4.6, 0.72, 1.86]} r={0.22} position={[0, 0.66, 0]} color={color} emissive="#ffffff" ei={shine * 0.35} />
      <Box size={[2.35, 0.66, 1.62]} r={0.24} position={[-0.25, 1.28, 0]} color={color} emissive="#ffffff" ei={shine * 0.35} />
      {/* glass band */}
      <Box size={[2.1, 0.44, 1.66]} r={0.12} position={[-0.25, 1.32, 0]} color={glass} ink={0.02} />
      <Box size={[0.08, 0.5, 1.45]} position={[0.9, 1.3, 0]} rotation={[0, 0, -0.75]} color={glass} ink={0.02} />
      {/* B pillar */}
      <Box size={[0.12, 0.46, 1.68]} position={[-0.2, 1.32, 0]} color={color} ink={0.015} />
      {/* lights */}
      <Box size={[0.08, 0.16, 0.42]} position={[2.3, 0.78, 0.62]} color="#fff3c4" emissive="#fff3c4" ei={0.6} ink={0.015} />
      <Box size={[0.08, 0.16, 0.42]} position={[2.3, 0.78, -0.62]} color="#fff3c4" emissive="#fff3c4" ei={0.6} ink={0.015} />
      <Box size={[0.08, 0.16, 0.46]} position={[-2.3, 0.82, 0.6]} color="#d8322b" emissive="#d8322b" ei={0.5} ink={0.015} />
      <Box size={[0.08, 0.16, 0.46]} position={[-2.3, 0.82, -0.6]} color="#d8322b" emissive="#d8322b" ei={0.5} ink={0.015} />
      {/* door seam + handle on the camera side */}
      <Box size={[0.025, 0.6, 0.01]} position={[0.55, 0.72, 0.935]} color={INK} ink={0} />
      <Box size={[0.025, 0.6, 0.01]} position={[-0.95, 0.72, 0.935]} color={INK} ink={0} />
      {/* driver door (opens around its front hinge) */}
      <group position={[0.55, 0, 0.93]} rotation={[0, doorOpen * 1.0, 0]}>
        <Box size={[1.45, 0.62, 0.05]} position={[-0.73, 0.72, 0.02]} color={color} ink={doorOpen > 0.02 ? 0.02 : 0} />
      </group>
      {[[1.45, 0.86], [1.45, -0.86], [-1.45, 0.86], [-1.45, -0.86]].map(([x, z], i) => (
        <group key={i} position={[x, 0.38, z]} rotation={[Math.PI / 2, 0, 0]}>
          <Cyl r={0.38} h={0.3} color="#1d1f24" ink={0.02} />
          <Cyl r={0.2} h={0.32} color="#b9c0c9" ink={0} rotation={[0, wheelRot, 0]} />
        </group>
      ))}
      <DentDecal amount={dent} position={[-1.35, 0.8, 0.98]} size={0.95} />
    </group>
  );
};

/** Service van (PLAN-B): white with an orange stripe. */
export const Van: React.FC<{ position: V3; rotY?: number; wheelRot?: number }> = ({ position, rotY = 0, wheelRot = 0 }) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <Blob position={[0, 0.01, 0]} w={6} d={2.8} o={0.45} />
    <Box size={[5.0, 1.9, 2.0]} r={0.25} position={[-0.2, 1.35, 0]} color="#f7f5f0" />
    <Box size={[1.2, 1.1, 1.96]} r={0.25} position={[2.6, 0.95, 0]} color="#f7f5f0" />
    <Box size={[0.1, 0.7, 1.7]} position={[2.62, 1.75, 0]} rotation={[0, 0, -0.5]} color="#24344a" ink={0.02} />
    <Box size={[5.02, 0.32, 2.03]} position={[-0.2, 1.05, 0]} color="#eb8e4a" ink={0.015} />
    <Box size={[5.02, 0.08, 2.03]} position={[-0.2, 1.27, 0]} color="#d9752d" ink={0} />
    {[[1.9, 0.92], [1.9, -0.92], [-1.8, 0.92], [-1.8, -0.92]].map(([x, z], i) => (
      <group key={i} position={[x, 0.4, z]} rotation={[Math.PI / 2, 0, 0]}>
        <Cyl r={0.4} h={0.3} color="#1d1f24" ink={0.02} />
        <Cyl r={0.2} h={0.32} color="#b9c0c9" ink={0} rotation={[0, wheelRot, 0]} />
      </group>
    ))}
  </group>
);

/** Saudi man in thobe + shmagh, faces local +z. slap 0..1 swings the right arm. */
export const Person: React.FC<{ position: V3; rotY?: number; shmagh?: string; slap?: number; walk?: number; angry?: boolean; scale?: number; lean?: number }> = ({
  position, rotY = 0, shmagh = "#c8312b", slap = 0, walk = 0, angry = false, scale = 1, lean = 0,
}) => {
  const bob = Math.abs(Math.sin(walk * Math.PI)) * 0.04;
  const swing = Math.sin(walk * Math.PI) * 0.35;
  const arm = -0.2 - slap * 2.4;
  return (
    <group position={position} rotation={[0, rotY, 0]} scale={scale}>
      <Blob position={[0, 0.01, 0]} w={0.9} d={0.7} o={0.5} />
      <group position={[0, bob, 0]} rotation={[lean, 0, 0]}>
        <Cyl r={0.2} r2={0.31} h={1.25} position={[0, 0.63, 0]} color="#f4f1ea" seg={20} />
        {/* left arm */}
        <group position={[-0.27, 1.17, 0]} rotation={[swing, 0, 0.18]}>
          <Cyl r={0.065} h={0.6} position={[0, -0.3, 0]} color="#f4f1ea" ink={0.02} />
        </group>
        {/* right arm — the slap */}
        <group position={[0.27, 1.17, 0]} rotation={[-swing + arm * 0.55, slap * 0.9, -0.18 - slap * 0.9]}>
          <Cyl r={0.065} h={0.6} position={[0, -0.3, 0]} color="#f4f1ea" ink={0.02} />
          <Ball r={0.07} position={[0, -0.62, 0]} color="#c98e64" ink={0.015} />
        </group>
        <Ball r={0.19} position={[0, 1.47, 0]} color="#c98e64" />
        {/* shmagh: draped half-sphere + side flaps, black agal */}
        <mesh position={[0, 1.5, -0.01]} scale={[1.12, 1.1, 1.12]}>
          <sphereGeometry args={[0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <Toon color={shmagh} />
        </mesh>
        <mesh position={[0, 1.5, -0.01]} scale={[1.22, 1.2, 1.22]}>
          <sphereGeometry args={[0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          <HullMat />
        </mesh>
        <Box size={[0.07, 0.34, 0.24]} position={[-0.2, 1.33, -0.05]} color={shmagh} ink={0.015} />
        <Box size={[0.07, 0.34, 0.24]} position={[0.2, 1.33, -0.05]} color={shmagh} ink={0.015} />
        <mesh position={[0, 1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.18, 0.025, 8, 24]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        {/* face */}
        <Ball r={0.022} position={[-0.065, 1.5, 0.175]} color={INK} ink={0} />
        <Ball r={0.022} position={[0.065, 1.5, 0.175]} color={INK} ink={0} />
        <Box size={[0.08, 0.016, 0.01]} position={[-0.065, 1.56, 0.18]} rotation={[0, 0, angry ? -0.45 : 0.1]} color={INK} ink={0} />
        <Box size={[0.08, 0.016, 0.01]} position={[0.065, 1.56, 0.18]} rotation={[0, 0, angry ? 0.45 : -0.1]} color={INK} ink={0} />
        <Box size={[0.09, 0.014, 0.01]} position={[0, 1.4, 0.18]} rotation={[0, 0, 0]} color="#5a2f22" ink={0} />
      </group>
    </group>
  );
};

export const Palm: React.FC<{ position: V3; h?: number }> = ({ position, h = 5 }) => (
  <group position={position}>
    <Blob position={[0, 0.01, 0]} w={1.6} d={1.6} o={0.3} />
    <Cyl r={0.16} r2={0.24} h={h} position={[0, h / 2, 0]} color="#9a6f45" seg={10} />
    {Array.from({ length: 8 }, (_, i) => (
      <group key={i} position={[0, h, 0]} rotation={[0, (i / 8) * Math.PI * 2, 0]}>
        <Box size={[1.9, 0.06, 0.42]} position={[0.85, -0.25, 0]} rotation={[0, 0, -0.42]} color={i % 2 ? "#4c8a3a" : "#5f9e45"} ink={0.02} />
      </group>
    ))}
  </group>
);

/** Riyadh block: cream box, parapet band, dark windows. */
export const Building: React.FC<{ position: V3; w: number; h: number; d?: number; color?: string }> = ({ position, w, h, d = 8, color = "#e8dcc6" }) => {
  const cols = Math.max(1, Math.floor(w / 2.6));
  const rows = Math.max(1, Math.floor((h - 1) / 3.2));
  return (
    <group position={position}>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} color={color} />
      <Box size={[w + 0.2, 0.5, d + 0.2]} position={[0, h + 0.25, 0]} color="#d6c6a8" ink={0.03} />
      {Array.from({ length: rows * cols }, (_, k) => {
        const c = k % cols, r = Math.floor(k / cols);
        return <Box key={k} size={[1.1, 1.4, 0.1]} position={[-w / 2 + (c + 0.5) * (w / cols), 2.2 + r * 3.2, d / 2 + 0.03]} color="#3b4a5e" ink={0.015} />;
      })}
    </group>
  );
};

export const Signal: React.FC<{ position: V3; red?: boolean }> = ({ position, red = true }) => (
  <group position={position}>
    <Cyl r={0.08} h={4.2} position={[0, 2.1, 0]} color="#4b5058" seg={10} />
    <Box size={[0.45, 1.2, 0.4]} position={[0, 4.4, 0]} color="#2f3238" ink={0.02} />
    <Ball r={0.13} position={[0, 4.78, 0.2]} color={red ? "#ff3b30" : "#5a2220"} emissive={red ? "#ff3b30" : "#000"} ei={red ? 1.2 : 0} ink={0} />
    <Ball r={0.13} position={[0, 4.4, 0.2]} color="#5a4a20" ink={0} />
    <Ball r={0.13} position={[0, 4.02, 0.2]} color={red ? "#1f4a2a" : "#34c759"} emissive={red ? "#000" : "#34c759"} ei={red ? 0 : 1.2} ink={0} />
  </group>
);

/** Open workshop bay facing the road (+z). */
export const Workshop: React.FC<{ position: V3 }> = ({ position }) => (
  <group position={position}>
    <Box size={[10, 0.1, 9]} position={[0, 0.05, 0]} color="#7d8590" ink={0} />
    <Box size={[0.4, 5, 9]} position={[-5, 2.5, 0]} color="#c9cfd6" />
    <Box size={[0.4, 5, 9]} position={[5, 2.5, 0]} color="#c9cfd6" />
    <Box size={[10.4, 5, 0.4]} position={[0, 2.5, -4.5]} color="#b8bfc8" />
    <Box size={[10.8, 0.5, 9.4]} position={[0, 5.2, 0]} color="#a7afb9" />
    <Box size={[10.6, 0.7, 0.3]} position={[0, 4.6, 4.55]} color="#eb8e4a" ink={0.03} />
    {/* tool wall + lift posts */}
    <Box size={[3, 1.6, 0.2]} position={[-2, 2.2, -4.25]} color="#6b7480" ink={0.02} />
    <Box size={[0.3, 3, 0.3]} position={[-3.2, 1.5, 1.6]} color="#d64541" ink={0.02} />
    <Box size={[0.3, 3, 0.3]} position={[3.2, 1.5, 1.6]} color="#d64541" ink={0.02} />
    <Box size={[0.8, 0.7, 0.6]} position={[3.8, 0.35, -3.6]} color="#2f6fd6" ink={0.02} />
  </group>
);

/** Villa wall + gate door (the customer's "باب البيت"), facing +z. */
export const House: React.FC<{ position: V3 }> = ({ position }) => (
  <group position={position}>
    <Box size={[16, 9, 10]} position={[0, 4.5, -7]} color="#efe4d0" />
    <Box size={[16.2, 0.6, 10.2]} position={[0, 9.3, -7]} color="#dccbab" ink={0.03} />
    {[-5, 0, 5].map((x) => <Box key={x} size={[1.6, 2, 0.1]} position={[x, 6.4, -1.95]} color="#3b4a5e" ink={0.015} />)}
    <Box size={[20, 2.6, 0.5]} position={[0, 1.3, 0]} color="#e2d3b8" />
    <Box size={[20.2, 0.25, 0.7]} position={[0, 2.7, 0]} color="#cdb994" ink={0.02} />
    <Box size={[2.2, 2.3, 0.2]} position={[3, 1.2, 0.3]} color="#6d4a2f" ink={0.03} />
    <Ball r={0.06} position={[3.7, 1.15, 0.45]} color="#d9b45a" ink={0} />
    <Box size={[0.9, 0.5, 0.1]} position={[-5.8, 2.0, 0.3]} color="#2a241f" ink={0.015} />
  </group>
);

/** Road along x with dashed centre line, curbs and sand. */
export const Ground: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[40, -0.02, 0]}>
      <planeGeometry args={[400, 400]} />
      <Toon color="#d8c49e" />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[40, 0, 0]}>
      <planeGeometry args={[400, 9]} />
      <Toon color="#4a4f57" />
    </mesh>
    {Array.from({ length: 70 }, (_, i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-90 + i * 4.5, 0.01, 0]}>
        <planeGeometry args={[2.2, 0.16]} />
        <meshBasicMaterial color="#f2efe6" />
      </mesh>
    ))}
    <Box size={[400, 0.22, 2.4]} position={[40, 0.11, -5.7]} color="#cfc4b0" ink={0.02} />
    <Box size={[400, 0.22, 2.4]} position={[40, 0.11, 5.7]} color="#cfc4b0" ink={0.02} />
  </group>
);
