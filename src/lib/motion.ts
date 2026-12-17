import { Easing, interpolate, spring } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Smootherstep glide (camera moves / object travel)
export const smoother = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
};

/** 0→1 over [from, from+dur] with an ease (default: ease-out cubic). */
export const progress = (frame: number, from: number, dur: number, ease = Easing.out(Easing.cubic)) =>
  interpolate(frame, [from, from + dur], [0, 1], { ...clamp, easing: ease });

/** Spring presets tuned for 30 fps educational motion. */
export const SPRINGS = {
  pop: { damping: 12, stiffness: 180, mass: 0.6 },
  soft: { damping: 200 },
  snappy: { damping: 20, stiffness: 300 },
} as const;
export const pop = (frame: number, fps: number, delay = 0) =>
  spring({ frame: frame - delay, fps, config: SPRINGS.pop });

/** Creeping push-in so no hold is ever frozen (rate = scale gain per frame). */
export const creep = (frame: number, rate = 0.0025) => 1 + frame * rate;

/** Impact shake: flips sign each frame, decays over `len` frames. */
export const kick = (frame: number, at: number, amp = 14, len = 7) => {
  const k = frame - at;
  if (k < 0 || k >= len) return 0;
  return (k % 2 === 0 ? 1 : -1) * amp * (1 - k / len);
};
