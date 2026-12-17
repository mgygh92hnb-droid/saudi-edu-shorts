import React from "react";
import { evolvePath } from "@remotion/paths";
import { COLORS } from "../../lib/theme";

/** Draw-on stroke for any SVG path d (p = 0..1). */
export const DrawPath: React.FC<{ d: string; p: number; color?: string; width?: number; fill?: string }> = ({ d, p, color = COLORS.paper, width = 6, fill = "none" }) => {
  const { strokeDasharray, strokeDashoffset } = evolvePath(Math.max(0.0001, p), d);
  return <path d={d} fill={fill} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />;
};

/** Force / velocity vector with arrow head; grows with p. */
export const Vector: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; width?: number }> = ({ x1, y1, x2, y2, p = 1, color = COLORS.accent, width = 10 }) => {
  const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p;
  const a = Math.atan2(y - y1, x - x1), h = width * 3.2;
  const head = `M ${x} ${y} L ${x - h * Math.cos(a - 0.45)} ${y - h * Math.sin(a - 0.45)} L ${x - h * Math.cos(a + 0.45)} ${y - h * Math.sin(a + 0.45)} Z`;
  return p <= 0 ? null : (
    <g>
      <line x1={x1} y1={y1} x2={x - Math.cos(a) * h * 0.6} y2={y - Math.sin(a) * h * 0.6} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={head} fill={color} />
    </g>
  );
};

/** Gear with n teeth, rotation in degrees. */
export const Gear: React.FC<{ cx: number; cy: number; r: number; teeth?: number; rot?: number; color?: string }> = ({ cx, cy, r, teeth = 12, rot = 0, color = COLORS.steel }) => {
  const pts: string[] = [], depth = r * 0.16;
  for (let i = 0; i < teeth * 4; i++) {
    const ang = (i / (teeth * 4)) * Math.PI * 2;
    const rr = i % 4 < 2 ? r + depth : r - depth * 0.2;
    pts.push(`${(Math.cos(ang) * rr).toFixed(2)},${(Math.sin(ang) * rr).toFixed(2)}`);
  }
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <polygon points={pts.join(" ")} fill={color} stroke={COLORS.ink} strokeWidth={5} strokeLinejoin="round" />
      <circle r={r * 0.28} fill={COLORS.bg} stroke={COLORS.ink} strokeWidth={5} />
    </g>
  );
};

/** Engineering dimension line with Arabic/Latin label (label is rendered RTL-safe). */
export const Dimension: React.FC<{ x1: number; y1: number; x2: number; y2: number; label: string; p?: number; color?: string }> = ({ x1, y1, x2, y2, label, p = 1, color = COLORS.paper }) => (
  <g opacity={p}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} markerStart="url(#dimArrow)" markerEnd="url(#dimArrow)" />
    <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 18} fill={color} fontSize={44} fontFamily="IBM Plex Sans Arabic" fontWeight={700} textAnchor="middle" direction="rtl">{label}</text>
  </g>
);

export const SvgDefs: React.FC = () => (
  <defs>
    <marker id="dimArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill={COLORS.paper} />
    </marker>
  </defs>
);

/** Blueprint background grid with a slow drift. */
export const BlueprintGrid: React.FC<{ w: number; h: number; drift?: number }> = ({ w, h, drift = 0 }) => {
  const s = 60, off = drift % s, lines: React.ReactNode[] = [];
  for (let x = -s; x <= w + s; x += s) lines.push(<line key={`x${x}`} x1={x + off} y1={0} x2={x + off} y2={h} stroke={COLORS.grid} strokeWidth={x % (s * 5) === 0 ? 2.5 : 1} />);
  for (let y = -s; y <= h + s; y += s) lines.push(<line key={`y${y}`} x1={0} y1={y + off} x2={w} y2={y + off} stroke={COLORS.grid} strokeWidth={y % (s * 5) === 0 ? 2.5 : 1} />);
  return <g opacity={0.55}>{lines}</g>;
};
