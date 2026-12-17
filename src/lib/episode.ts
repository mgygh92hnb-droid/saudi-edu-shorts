import type { CalculateMetadataFunction } from "remotion";
import { staticFile } from "remotion";
import type { Caption } from "@remotion/captions";
import { VIDEO } from "./theme";
import { totalFrames } from "./timeline";

export type EpisodeProps = { slug: string; words: Caption[] };

/** Every episode's length comes from its narration: public/episodes/<slug>/words.json. */
export const episodeMetadata: CalculateMetadataFunction<EpisodeProps> = async ({ props }) => {
  const res = await fetch(staticFile(`episodes/${props.slug}/words.json`));
  if (!res.ok) throw new Error(`missing public/episodes/${props.slug}/words.json — run tools/voice/tts.py first`);
  const words = (await res.json()) as Caption[];
  return { durationInFrames: totalFrames(words, VIDEO.fps), props: { ...props, words } };
};
