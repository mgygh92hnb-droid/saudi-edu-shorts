import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import "../../lib/fonts";
import { COLORS } from "../../lib/theme";
import { creep, kick, pop, progress } from "../../lib/motion";
import { resolveScenes, wordFrame } from "../../lib/timeline";
import type { EpisodeProps } from "../../lib/episode";
import { ArabicCaptions } from "../../components/ArabicCaptions";
import { SoundLayer } from "../../components/SoundLayer";
import { BlueprintGrid, DrawPath, Gear, SvgDefs, Vector, Dimension } from "../../components/svg/primitives";
import { ParticleField } from "../../components/canvas/ParticleField";
import { ThreeStage } from "../../components/three/ThreeStage";
import { SCENES } from "./storyboard";

const GearsScene: React.FC = () => {
  const f = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const s = creep(f);
  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <svg width={W} height={H} style={{ transform: `scale(${s})` }}>
        <SvgDefs />
        <BlueprintGrid w={W} h={H} drift={f * 0.4} />
        <g opacity={progress(f, 0, 12)}>
          <Gear cx={420} cy={760} r={190} teeth={14} rot={f * 2} color={COLORS.primary} />
          <Gear cx={735} cy={1000} r={130} teeth={10} rot={-f * 2 * (14 / 10) + 9} color={COLORS.accent} />
        </g>
        <DrawPath d="M 180 1480 L 900 1480" p={progress(f, 10, 25)} />
        <Dimension x1={230} y1={540} x2={610} y2={540} label="٣٨ سم" p={progress(f, 25, 10)} />
      </svg>
    </AbsoluteFill>
  );
};

const FlowScene: React.FC = () => {
  const f = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: COLORS.bgLift }}>
      <ParticleField color="#8CC8FF" flowAngle={0} speed={6} />
      <svg width={W} height={H} style={{ position: "absolute" }}>
        <Vector x1={200} y1={900} x2={880} y2={900} p={pop(f, 30, 6)} width={16} />
      </svg>
    </AbsoluteFill>
  );
};

const Beam: React.FC<{ bendAt: number }> = ({ bendAt }) => {
  const f = useCurrentFrame();
  const bend = progress(f, bendAt, 12);
  return (
    <group rotation={[0.25, f * 0.02, bend * 0.12]} position={[kick(f, bendAt, 0.15), 0, 0]}>
      <mesh position={[0, 0.45, 0]}><boxGeometry args={[5, 0.12, 1]} /><meshStandardMaterial color={COLORS.steel} metalness={0.6} roughness={0.35} /></mesh>
      <mesh><boxGeometry args={[5, 0.8, 0.12]} /><meshStandardMaterial color={COLORS.steel} metalness={0.6} roughness={0.35} /></mesh>
      <mesh position={[0, -0.45, 0]}><boxGeometry args={[5, 0.12, 1]} /><meshStandardMaterial color={COLORS.steel} metalness={0.6} roughness={0.35} /></mesh>
    </group>
  );
};

export const FoundationTest: React.FC<EpisodeProps> = ({ slug, words }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const scenes = resolveScenes(SCENES, words, fps, durationInFrames);
  const bendAt = wordFrame(words, 12, fps) - scenes[2].from;
  const X = 8; // crossfade frames
  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <TransitionSeries>
        {scenes.map((s, k) => (
          <React.Fragment key={s.id}>
            <TransitionSeries.Sequence durationInFrames={s.duration + (k < scenes.length - 1 ? X : 0)}>
              {s.id === "svg-gears" && <GearsScene />}
              {s.id === "canvas-flow" && <FlowScene />}
              {s.id === "three-beam" && (
                <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${COLORS.bgLift}, ${COLORS.bg})` }}>
                  <ThreeStage camera={[0, 1.2, 15]}><Beam bendAt={bendAt} /></ThreeStage>
                </AbsoluteFill>
              )}
            </TransitionSeries.Sequence>
            {k < scenes.length - 1 && <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: X })} />}
          </React.Fragment>
        ))}
      </TransitionSeries>
      <ArabicCaptions captions={words} />
      <Sequence layout="none"><SoundLayer voice={`episodes/${slug}/voice.wav`} sfx={[{ at: wordFrame(words, 12, fps), src: `episodes/${slug}/hit.wav`, volume: 0.6 }]} /></Sequence>
    </AbsoluteFill>
  );
};
