import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import "../../lib/fonts";
import { COLORS } from "../../lib/theme";
import { creep } from "../../lib/motion";
import { resolveScenes } from "../../lib/timeline";
import type { EpisodeProps } from "../../lib/episode";
import { ArabicCaptions } from "../../components/ArabicCaptions";
import { SoundLayer, type Sfx } from "../../components/SoundLayer";
import { SCENES, XFADE } from "./storyboard";

// One component per storyboard scene id. Every hold creeps; reactions land 0-3 frames before their word.
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: COLORS.bg, transform: `scale(${creep(f)})` }} />;
};
const SCENE_COMPONENTS: Record<string, React.FC> = { hook: Hook };

export const DentRepair: React.FC<EpisodeProps> = ({ slug, words }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const scenes = resolveScenes(SCENES, words, fps, durationInFrames);
  const sfx: Sfx[] = [];
  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <TransitionSeries>
        {scenes.map((s, k) => {
          const C = SCENE_COMPONENTS[s.id];
          const x = k < scenes.length - 1 ? XFADE[scenes[k + 1].id] ?? 0 : 0;
          return (
            <React.Fragment key={s.id}>
              <TransitionSeries.Sequence durationInFrames={s.duration + x}>{C ? <C /> : null}</TransitionSeries.Sequence>
              {x > 0 && <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: x })} />}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
      <ArabicCaptions captions={words} />
      <SoundLayer voice={`episodes/${slug}/voice.wav`} sfx={sfx} />
    </AbsoluteFill>
  );
};
