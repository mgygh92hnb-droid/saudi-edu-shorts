import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { CAPTION, COLORS, FONTS } from "../lib/theme";

// Word-highlight subtitles for Saudi Arabic. Rules (remotion-markup/arabic-text.md):
// dir="rtl" on the line, animate whole WORDS only (never letters), no letterSpacing.
export type CaptionStyle = { centerY?: number; fontSize?: number; activeColor?: string; color?: string; stroke?: number; shadow?: string; combineWithinMs?: number };

const Page: React.FC<{ tokens: { text: string; fromMs: number; toMs: number }[]; startMs: number; st: CaptionStyle }> = ({ tokens, startMs, st }) => {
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
          top: height * (st.centerY ?? CAPTION.centerY),
          transform: `translateY(-50%) scale(${enter})`,
          maxWidth: "86%",
          textAlign: "center",
          fontFamily: FONTS.display,
          fontWeight: 800,
          fontSize: st.fontSize ?? CAPTION.fontSize,
          lineHeight: 1.35,
          color: st.color ?? COLORS.text,
          WebkitTextStroke: `${st.stroke ?? 10}px ${COLORS.textStroke}`,
          textShadow: st.shadow,
          paintOrder: "stroke fill",
        }}
      >
        {tokens.map((t, i) => {
          const active = nowMs >= t.fromMs && nowMs < t.toMs;
          return (
            <span key={i} style={{ display: "inline-block", whiteSpace: "pre", color: active ? (st.activeColor ?? CAPTION.activeColor) : (st.color ?? COLORS.text), transform: `scale(${active ? 1.08 : 1})` }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const ArabicCaptions: React.FC<{ captions: Caption[]; style?: CaptionStyle }> = ({ captions, style = {} }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: style.combineWithinMs ?? CAPTION.combineWithinMs }),
    [captions, style.combineWithinMs],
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
            <Page tokens={p.tokens} startMs={p.startMs} st={style} />
          </Sequence>
        );
      })}
    </>
  );
};
