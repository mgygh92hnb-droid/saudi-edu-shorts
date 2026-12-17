import React, { useEffect, useRef } from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";

// Deterministic Canvas2D particles (dust, sparks, fluid tracers). Seeded with remotion.random.
export const ParticleField: React.FC<{ count?: number; color?: string; speed?: number; seed?: string; flowAngle?: number }> = ({ count = 220, color = "#FFFFFF", speed = 2.2, seed = "p", flowAngle = -Math.PI / 2 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < count; i++) {
      const x0 = random(`${seed}x${i}`) * width, y0 = random(`${seed}y${i}`) * height;
      const v = speed * (0.4 + random(`${seed}v${i}`));
      const x = (((x0 + Math.cos(flowAngle) * v * frame) % width) + width) % width;
      const y = (((y0 + Math.sin(flowAngle) * v * frame) % height) + height) % height;
      const r = 1.5 + random(`${seed}r${i}`) * 3.5;
      ctx.globalAlpha = 0.25 + 0.6 * random(`${seed}a${i}`);
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }, [frame, width, height, count, color, speed, seed, flowAngle]);
  return <canvas ref={ref} width={width} height={height} style={{ position: "absolute", inset: 0 }} />;
};
