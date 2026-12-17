import React from "react";
import { Audio } from "@remotion/media";
import { Sequence, interpolate, staticFile } from "remotion";

export type Sfx = { at: number; src: string; volume?: number; durationInFrames?: number };

/** Voice + music bed (ducked under speech) + SFX hits. Final loudness is normalised in tools/render/finalize.py. */
export const SoundLayer: React.FC<{
  voice: string;
  music?: string;
  musicVolume?: number;       // linear gain of the bed under speech (≈ -18 dB = 0.125)
  speechSpans?: [number, number][]; // frames where the voice speaks, for ducking
  sfx?: Sfx[];
}> = ({ voice, music, musicVolume = 0.12, speechSpans = [], sfx = [] }) => {
  const duck = (f: number) => {
    const inSpeech = speechSpans.some(([a, b]) => f >= a - 4 && f <= b + 4);
    return inSpeech ? musicVolume : musicVolume * 2.2;
  };
  return (
    <>
      <Audio src={staticFile(voice)} />
      {music ? <Audio src={staticFile(music)} loop volume={(f) => duck(f) * interpolate(f, [0, 15], [0, 1], { extrapolateRight: "clamp" })} /> : null}
      {sfx.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={s.durationInFrames} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume ?? 0.5} />
        </Sequence>
      ))}
    </>
  );
};
