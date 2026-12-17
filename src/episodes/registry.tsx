import React from "react";
import { Composition } from "remotion";
import { VIDEO } from "../lib/theme";
import { episodeMetadata, type EpisodeProps } from "../lib/episode";
import { FoundationTest } from "./_foundation-test/Episode";

import { DentRepair } from "./pdr-dent/Episode";
// Register every episode here (tools/new_episode.py adds the lines automatically).
type Entry = { id: string; slug: string; component: React.FC<EpisodeProps> };
export const EPISODES: Entry[] = [
  { id: "FoundationTest", slug: "_foundation-test", component: FoundationTest },
  { id: "DentRepair", slug: "pdr-dent", component: DentRepair },
  // @episodes-insert
];

export const EpisodeCompositions: React.FC = () => (
  <>
    {EPISODES.map((e) => (
      <Composition
        key={e.id}
        id={e.id}
        component={e.component}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={VIDEO.fps}
        durationInFrames={1}
        defaultProps={{ slug: e.slug, words: [] }}
        calculateMetadata={episodeMetadata}
      />
    ))}
  </>
);
