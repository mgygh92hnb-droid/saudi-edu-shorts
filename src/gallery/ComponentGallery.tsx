import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import "../lib/fonts";
import { COLORS } from "../lib/theme";
import { progress } from "../lib/motion";
import { BlueprintGrid, SvgDefs } from "../components/svg/primitives";
import { GearTrain, PistonEngine, Spring, PipeFlow, Cutaway, HatchDefs, Callout, Graph } from "../components/svg/mechanisms";
import { ThreeStage } from "../components/three/ThreeStage";
import { CutMesh, InkMesh, useCutPlane } from "../components/three/Cutaway3D";

// Visual regression gallery for the component library: render stills at frames 60 and 210 after changes.
const Mechanisms2D: React.FC = () => {
  const f = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const theta = f * 0.12;
  const springX = 820 + 70 * Math.sin(f * 0.15);
  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <svg width={W} height={H}>
        <SvgDefs /><HatchDefs id="hatchShell" color={COLORS.primary} />
        <BlueprintGrid w={W} h={H} />
        <GearTrain x={170} y={300} m={12} angle0={f * 0.05} gears={[{ z: 20, color: COLORS.primary }, { z: 11, color: COLORS.accent }, { z: 27, color: COLORS.steel }]} />
        <PistonEngine x={300} y={1180} theta={theta} r={70} l={210} bore={190} />
        <Callout x={300} y={1180} tx={520} ty={1260} text="عمود المرفق" p={progress(f, 10, 25)} />
        <line x1={600} y1={760} x2={600} y2={880} stroke={COLORS.ink} strokeWidth={10} />
        <Spring x1={600} y1={820} x2={springX} y2={820} coils={8} />
        <rect x={springX} y={770} width={110} height={100} rx={10} fill={COLORS.accent} stroke={COLORS.ink} strokeWidth={5} />
        <PipeFlow d="M 560 1050 L 980 1050 L 980 1300" frame={f} />
        <Cutaway id="cw" x={560} y={1380} w={420} h={170} p={progress(f, 20, 60)}
          outside={<rect x={560} y={1380} width={420} height={170} rx={85} fill={COLORS.primary} stroke={COLORS.ink} strokeWidth={5} />}
          inside={<g><rect x={560} y={1380} width={420} height={170} rx={85} fill="url(#hatchShell)" stroke={COLORS.ink} strokeWidth={5} />
            <rect x={590} y={1410} width={360} height={110} rx={55} fill={COLORS.bgLift} stroke={COLORS.ink} strokeWidth={4} />
            <circle cx={770} cy={1465} r={38} fill={COLORS.accent} stroke={COLORS.ink} strokeWidth={4} /></g>} />
        <Graph f={(x) => Math.exp(-x * 0.35) * Math.cos(x * 2.2)} x0={0} x1={10} y0={-1} y1={1} box={{ x: 140, y: 1600, w: 800, h: 200 }} p={progress(f, 0, 120)} xLabel="الزمن" yLabel="الإزاحة" />
      </svg>
    </AbsoluteFill>
  );
};

const Cut3D: React.FC = () => {
  const f = useCurrentFrame();
  const plane = useCutPlane([0, 0, -1], 2 - 2.2 * progress(f, 10, 60));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${COLORS.bgLift}, ${COLORS.bg})` }}>
      <ThreeStage camera={[5, 4, 12]}>
        <group rotation={[0, f * 0.01, 0]}>
          <CutMesh plane={plane} geometry={<cylinderGeometry args={[1.4, 1.4, 4, 64, 1, true]} />} color={COLORS.primary} sectionColor="#1d4f8f" />
          <CutMesh plane={plane} geometry={<cylinderGeometry args={[1.15, 1.15, 4, 64, 1, true]} />} color={COLORS.steel} sectionColor="#4a5563" />
          <InkMesh geometry={<cylinderGeometry args={[0.9, 0.9, 0.8, 48]} />} color={COLORS.accent} position={[0, Math.sin(f * 0.12) * 1.2, 0]} />
        </group>
      </ThreeStage>
    </AbsoluteFill>
  );
};

export const ComponentGallery: React.FC = () => (
  <>
    <Sequence durationInFrames={150}><Mechanisms2D /></Sequence>
    <Sequence from={150} durationInFrames={150}><Cut3D /></Sequence>
  </>
);
