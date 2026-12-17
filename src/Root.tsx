import React from "react";
import { Composition } from "remotion";
import { EpisodeCompositions } from "./episodes/registry";
import { ComponentGallery } from "./gallery/ComponentGallery";
import { VIDEO } from "./lib/theme";

export const RemotionRoot: React.FC = () => (
  <>
    <EpisodeCompositions />
    <Composition id="ComponentGallery" component={ComponentGallery} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps} durationInFrames={300} />
  </>
);
