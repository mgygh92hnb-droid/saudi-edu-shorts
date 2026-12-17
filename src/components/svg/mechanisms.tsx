import React from "react";
import { evolvePath } from "@remotion/paths";
import { COLORS, FONTS } from "../../lib/theme";

// Engineering-correct 2D mechanisms. Every pose is a pure function of its inputs (angle, p, t),
// so animation = pass a frame-derived value. Units: SVG px. Angles: radians unless named *Deg.

const INK = COLORS.ink;
const LINE = 5;

/* ---------- gears ---------- */
/** Spur gear outline: z teeth, module m (pitch radius = m*z/2), trapezoid teeth (addendum m, dedendum 1.25 m). */
export const gearPath = (z: number, m: number) => {
  const rp = (m * z) / 2, ra = rp + m, rf = rp - 1.25 * m, pts: string[] = [];
  const step = (Math.PI * 2) / z;
  for (let i = 0; i < z; i++) {
    const a = i * step;
    const ang = [a - step * 0.25, a - step * 0.13, a + step * 0.13, a + step * 0.25];
    const rad = [rf, ra, ra, rf];
    ang.forEach((q, k) => pts.push(`${(Math.cos(q) * rad[k]).toFixed(2)},${(Math.sin(q) * rad[k]).toFixed(2)}`));
  }
  return { d: `M ${pts.join(" L ")} Z`, rp, ra };
};

export type GearSpec = { z: number; color?: string; label?: string };
/**
 * Meshing gear train laid out along a direction. Gear k turns at -(z0/zk) of gear 0 with alternating sign and
 * the half-tooth phase offset that keeps teeth interlocked. `angle0` = rotation of the driver (rad).
 */
export const GearTrain: React.FC<{ gears: GearSpec[]; m: number; x: number; y: number; angle0: number; dirDeg?: number; hub?: boolean }> = ({ gears, m, x, y, angle0, dirDeg = 0, hub = true }) => {
  const dir = (dirDeg * Math.PI) / 180;
  let cx = x, cy = y, ang = angle0;
  const out: React.ReactNode[] = [];
  gears.forEach((g, k) => {
    const { d, rp } = gearPath(g.z, m);
    if (k > 0) {
      const prev = gears[k - 1], rPrev = (m * prev.z) / 2;
      cx += Math.cos(dir) * (rPrev + rp); cy += Math.sin(dir) * (rPrev + rp);
      // Mesh condition: when a tooth of the previous gear points along `dir`, this gear must show a tooth GAP
      // along dir+π. Rolling ratio -z_prev/z. ⇒ a = -r·a_prev + dir·(1+r) + π + π/z   (r = z_prev/z)
      const r = prev.z / g.z;
      ang = -ang * r + dir * (1 + r) + Math.PI + Math.PI / g.z;
    }
    out.push(
      <g key={k} transform={`translate(${cx} ${cy}) rotate(${(ang * 180) / Math.PI})`}>
        <path d={d} fill={g.color ?? COLORS.steel} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        {hub && <circle r={Math.max(10, rp * 0.22)} fill={COLORS.bg} stroke={INK} strokeWidth={LINE} />}
        {hub && <line x1={0} y1={0} x2={rp * 0.7} y2={0} stroke={INK} strokeWidth={LINE} strokeLinecap="round" />}
      </g>,
    );
  });
  return <g>{out}</g>;
};

/* ---------- crank-slider (piston engine / pump / compressor) ---------- */
/** Exact kinematics: piston pin position along the cylinder axis for crank angle θ. */
export const crankSlider = (theta: number, r: number, l: number) => {
  const s = r * Math.cos(theta) + Math.sqrt(l * l - (r * Math.sin(theta)) ** 2);
  return { crankPin: { x: r * Math.sin(theta), y: -r * Math.cos(theta) }, pistonY: -s };
};

/** Vertical single-cylinder cutaway: crank at (x,y), piston above. θ = crank angle (0 = TDC). */
export const PistonEngine: React.FC<{ x: number; y: number; theta: number; r?: number; l?: number; bore?: number; showGas?: boolean }> = ({ x, y, theta, r = 90, l = 260, bore = 230, showGas = true }) => {
  const { crankPin, pistonY } = crankSlider(theta, r, l);
  const ph = 120, top = -(r + l) - ph / 2 - 70;
  const pistonTop = pistonY - ph / 2;
  const fill = (pistonTop - top) / ((-(l - r) - ph / 2) - top);    // 0 at TDC .. 1 at BDC
  return (
    <g transform={`translate(${x} ${y})`}>
      <HatchDefs />
      {/* cylinder walls in section */}
      <rect x={-bore / 2 - 40} y={top} width={40} height={-top - r * 0.6} fill="url(#hatch)" stroke={INK} strokeWidth={LINE} />
      <rect x={bore / 2} y={top} width={40} height={-top - r * 0.6} fill="url(#hatch)" stroke={INK} strokeWidth={LINE} />
      <rect x={-bore / 2 - 40} y={top - 40} width={bore + 80} height={40} fill="url(#hatch)" stroke={INK} strokeWidth={LINE} />
      {showGas && <rect x={-bore / 2} y={top} width={bore} height={pistonTop - top} fill={COLORS.accent} opacity={0.25 + 0.5 * (1 - fill)} />}
      {/* rod */}
      <line x1={crankPin.x} y1={crankPin.y} x2={0} y2={pistonY} stroke={COLORS.steel} strokeWidth={34} strokeLinecap="round" />
      {/* piston */}
      <rect x={-bore / 2 + 4} y={pistonTop} width={bore - 8} height={ph} rx={8} fill={COLORS.steel} stroke={INK} strokeWidth={LINE} />
      {[18, 34, 50].map((dy) => <line key={dy} x1={-bore / 2 + 4} x2={bore / 2 - 4} y1={pistonTop + dy} y2={pistonTop + dy} stroke={INK} strokeWidth={3} />)}
      <circle cx={0} cy={pistonY} r={14} fill={COLORS.bg} stroke={INK} strokeWidth={LINE} />
      {/* crank web + pin */}
      <g transform={`rotate(${(theta * 180) / Math.PI})`}>
        <path d={`M ${-r * 0.55} 0 A ${r * 0.55} ${r * 0.55} 0 0 0 ${r * 0.55} 0 L 22 ${-r} A 22 22 0 0 0 -22 ${-r} Z`} fill={COLORS.primary} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      </g>
      <circle cx={crankPin.x} cy={crankPin.y} r={14} fill={COLORS.bg} stroke={INK} strokeWidth={LINE} />
      <circle r={20} fill={COLORS.bg} stroke={INK} strokeWidth={LINE} />
    </g>
  );
};

/* ---------- spring ---------- */
/** Coil spring between (x1,y1)-(x2,y2) with n coils; drawn as a zig-zag that compresses with the distance. */
export const Spring: React.FC<{ x1: number; y1: number; x2: number; y2: number; coils?: number; width?: number; color?: string }> = ({ x1, y1, x2, y2, coils = 9, width = 50, color = COLORS.steel }) => {
  const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), lead = 20, pts = [`0,0`, `${lead},0`];
  for (let i = 0; i < coils * 2; i++) pts.push(`${lead + ((i + 0.5) / (coils * 2)) * (L - 2 * lead)},${(i % 2 ? 1 : -1) * width / 2}`);
  pts.push(`${L - lead},0`, `${L},0`);
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${(a * 180) / Math.PI})`}>
      <polyline points={pts.join(" ")} fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={7} strokeLinejoin="round" />
    </g>
  );
};

/* ---------- flow in a pipe ---------- */
/** Pipe along path d with fluid dashes moving at `speed` px/frame (frame-driven). */
export const PipeFlow: React.FC<{ d: string; frame: number; speed?: number; width?: number; fluid?: string }> = ({ d, frame, speed = 6, width = 60, fluid = COLORS.primary }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={INK} strokeWidth={width + 2 * LINE} />
    <path d={d} stroke={COLORS.bgLift} strokeWidth={width} />
    <path d={d} stroke={fluid} strokeWidth={width * 0.45} strokeDasharray="40 30" strokeDashoffset={-frame * speed} />
  </g>
);

/* ---------- cross-section / cutaway ---------- */
export const HatchDefs: React.FC<{ id?: string; color?: string; spacing?: number }> = ({ id = "hatch", color = COLORS.steel, spacing = 16 }) => (
  <defs>
    <pattern id={id} patternUnits="userSpaceOnUse" width={spacing} height={spacing} patternTransform="rotate(45)">
      <rect width={spacing} height={spacing} fill={COLORS.bgLift} />
      <line x1={0} y1={0} x2={0} y2={spacing} stroke={color} strokeWidth={3} />
    </pattern>
  </defs>
);

/**
 * Cutaway reveal: `outside` is drawn, then a cut line sweeps across (p 0→1) and everything past the cut shows
 * `inside` instead (the section). Classic "slice the object open" move for internal components.
 */
export const Cutaway: React.FC<{ id: string; x: number; y: number; w: number; h: number; p: number; outside: React.ReactNode; inside: React.ReactNode; vertical?: boolean }> = ({ id, x, y, w, h, p, outside, inside, vertical = true }) => {
  const cut = vertical ? x + w * p : y + h * p;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-in`}>{vertical ? <rect x={x} y={y} width={w * p} height={h} /> : <rect x={x} y={y} width={w} height={h * p} />}</clipPath>
        <clipPath id={`${id}-out`}>{vertical ? <rect x={cut} y={y} width={w * (1 - p)} height={h} /> : <rect x={x} y={cut} width={w} height={h * (1 - p)} />}</clipPath>
      </defs>
      <g clipPath={`url(#${id}-out)`}>{outside}</g>
      <g clipPath={`url(#${id}-in)`}>{inside}</g>
      {p > 0 && p < 1 && (vertical
        ? <line x1={cut} y1={y - 20} x2={cut} y2={y + h + 20} stroke={COLORS.accent} strokeWidth={6} strokeDasharray="18 10" />
        : <line x1={x - 20} y1={cut} x2={x + w + 20} y2={cut} stroke={COLORS.accent} strokeWidth={6} strokeDasharray="18 10" />)}
    </g>
  );
};

/* ---------- callout label ---------- */
/** Leader line from a point to an Arabic label; draws on with p (0→1). Label is RTL. */
export const Callout: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; p: number; color?: string; size?: number }> = ({ x, y, tx, ty, text, p, color = COLORS.paper, size = 46 }) => {
  const d = `M ${x} ${y} L ${tx} ${ty}`;
  const line = evolvePath(Math.min(1, Math.max(0.0001, p * 1.6)), d);
  const tp = Math.min(1, Math.max(0, (p - 0.45) / 0.55));
  const right = tx >= x;
  return (
    <g>
      <circle cx={x} cy={y} r={10 * Math.min(1, p * 4)} fill={color} stroke={INK} strokeWidth={3} />
      <path d={d} stroke={color} strokeWidth={4} fill="none" strokeDasharray={line.strokeDasharray} strokeDashoffset={line.strokeDashoffset} />
      <text x={tx + (right ? 14 : -14)} y={ty + size * 0.35} fill={color} opacity={tp} fontSize={size} fontWeight={700} fontFamily={FONTS.body}
        direction="rtl" textAnchor={right ? "end" : "start"} stroke={INK} strokeWidth={8} paintOrder="stroke">{text}</text>
    </g>
  );
};

/* ---------- graph ---------- */
/** Plot y=f(x) over [x0,x1] into a box; curve draws on with p; optional tracer dot at p. */
export const Graph: React.FC<{ f: (x: number) => number; x0: number; x1: number; y0: number; y1: number; box: { x: number; y: number; w: number; h: number }; p: number; color?: string; xLabel?: string; yLabel?: string; dot?: boolean }> = ({ f, x0, x1, y0, y1, box, p, color = COLORS.accent, xLabel, yLabel, dot = true }) => {
  const N = 160, X = (v: number) => box.x + ((v - x0) / (x1 - x0)) * box.w, Y = (v: number) => box.y + box.h - ((v - y0) / (y1 - y0)) * box.h;
  const pts = Array.from({ length: N + 1 }, (_, i) => x0 + ((x1 - x0) * i) / N);
  const d = pts.map((v, i) => `${i ? "L" : "M"} ${X(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`).join(" ");
  const ev = evolvePath(Math.max(0.0001, p), d), xv = x0 + (x1 - x0) * p;
  return (
    <g>
      <line x1={box.x} y1={box.y + box.h} x2={box.x + box.w} y2={box.y + box.h} stroke={COLORS.paper} strokeWidth={4} />
      <line x1={box.x} y1={box.y} x2={box.x} y2={box.y + box.h} stroke={COLORS.paper} strokeWidth={4} />
      {xLabel && <text x={box.x + box.w} y={box.y + box.h + 56} fill={COLORS.paper} fontSize={38} fontFamily={FONTS.body} textAnchor="end" direction="rtl">{xLabel}</text>}
      {yLabel && <text x={box.x - 10} y={box.y - 20} fill={COLORS.paper} fontSize={38} fontFamily={FONTS.body} textAnchor="start" direction="rtl">{yLabel}</text>}
      <path d={d} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} />
      {dot && p > 0 && <circle cx={X(xv)} cy={Y(f(xv))} r={14} fill={color} stroke={INK} strokeWidth={4} />}
    </g>
  );
};
