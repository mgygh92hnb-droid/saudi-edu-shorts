import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { CAPTION, COLORS, FONTS } from "../lib/theme";

// Word-highlight subtitles for Saudi Arabic. Rules (remotion-markup/arabic-text.md):
// dir="rtl" on the line, animate whole WORDS only (never letters), no letterSpacing.
const Page: React.FC<{ tokens: { text: string; fromMs: number; toMs: number }[]; startMs: number }> = ({ tokens, startMs }) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const nowMs = startMs + (frame / fps) * 1000;
  const enter = interpolate(frame, [0, 4], [0.92, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
      <div
        dir="rtl"
        lang="ar"
        style={{
          position: "absolute",
          top: height * CAPTION.centerY,
          transform: `translateY(-50%) scale(${enter})`,
          maxWidth: "86%",
          textAlign: "center",
          fontFamily: FONTS.display,
          fontWeight: 800,
          fontSize: CAPTION.fontSize,
          lineHeight: 1.35,
          color: COLORS.text,
          WebkitTextStroke: `10px ${COLORS.textStroke}`,
          paintOrder: "stroke fill",
        }}
      >
        {tokens.map((t, i) => {
          const active = nowMs >= t.fromMs && nowMs < t.toMs;
          return (
            <span key={i} style={{ display: "inline-block", whiteSpace: "pre", color: active ? CAPTION.activeColor : COLORS.text, transform: `scale(${active ? 1.08 : 1})` }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const ArabicCaptions: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: CAPTION.combineWithinMs }),
    [captions],
  );
  return (
    <>
      {pages.map((p, i) => {
        const next = pages[i + 1];
        const from = Math.round((p.startMs / 1000) * fps);
        const endMs = next ? next.startMs : p.startMs + p.durationMs;
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Page tokens={p.tokens} startMs={p.startMs} />
          </Sequence>
        );
      })}
    </>
  );
};
