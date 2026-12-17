import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { clamp } from "../../lib/motion";

// Flat 2D inserts in our own design: cream cards, thick ink outline, one colour per state
// (red = mistake / loss, orange = PLAN-B fix, green = ok). Coordinates are 1080x1920 px.
export const C = {
  ink: "#0b0a0c", card: "#fffaf2", cream: "#F5F0E8", red: "#e5483c", orange: "#eb8e4a", orangeDark: "#d9752d",
  green: "#2fb36d", steel: "#8f9aa8", steelDark: "#5f6a78", filler: "#d9c08a", paint: "#f2f4f7", text: "#2a241f",
};
const FONT = "Tajawal";

/** pop-in scale with overshoot from a 0..1 spring value */
const pscale = (p: number) => (p <= 0 ? 0 : p);

export const Card: React.FC<{ x: number; y: number; w: number; h: number; p: number; children?: React.ReactNode; rot?: number }> = ({ x, y, w, h, p, children, rot = 0 }) => {
  if (p <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${pscale(p)}) rotate(${rot}deg)`, opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", inset: 0, background: C.card, border: `9px solid ${C.ink}`, borderRadius: 44, boxShadow: "0 18px 0 rgba(11,10,12,0.25)" }} />
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>
    </div>
  );
};

export const Chip: React.FC<{ x: number; y: number; p: number; text: string; bg?: string; fg?: string; icon?: React.ReactNode; size?: number }> = ({ x, y, p, text, bg = C.card, fg = C.text, icon, size = 64 }) => {
  if (p <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pscale(p)})`, opacity: Math.min(1, p * 2) }}>
      <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 18, background: bg, color: fg, border: `8px solid ${C.ink}`, borderRadius: 999, padding: `${size * 0.22}px ${size * 0.6}px`, fontFamily: FONT, fontWeight: 800, fontSize: size, whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(11,10,12,0.25)" }}>
        {icon}
        <span>{text}</span>
      </div>
    </div>
  );
};

export const Phone: React.FC<{ s?: number }> = ({ s = 70 }) => (
  <svg width={s} height={s} viewBox="0 0 64 64"><rect x="16" y="4" width="32" height="56" rx="7" fill={C.text} stroke={C.ink} strokeWidth="4" /><rect x="21" y="11" width="22" height="36" rx="2" fill="#8fd3ff" /><circle cx="32" cy="53" r="3" fill="#fff" /></svg>
);

/** side-view sedan icon, facing right */
export const CarIcon: React.FC<{ x: number; y: number; w: number; color: string; flip?: boolean }> = ({ x, y, w, color, flip }) => {
  const s = w / 200;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s}) translate(-100,-50)`}>
      <path d="M10 62 Q10 44 30 42 L62 40 L84 18 Q90 12 100 12 L140 12 Q150 12 158 20 L176 40 L188 44 Q196 46 196 58 L196 66 L10 66 Z" fill={color} stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
      <path d="M90 22 L104 22 L104 40 L72 40 Z M114 22 L140 22 Q146 22 150 28 L160 40 L114 40 Z" fill="#24344a" />
      <circle cx="52" cy="68" r="17" fill="#1d1f24" stroke={C.ink} strokeWidth="6" /><circle cx="52" cy="68" r="7" fill="#b9c0c9" />
      <circle cx="154" cy="68" r="17" fill="#1d1f24" stroke={C.ink} strokeWidth="6" /><circle cx="154" cy="68" r="7" fill="#b9c0c9" />
    </g>
  );
};

/** red ✗ / green ✓ mark */
export const Mark: React.FC<{ x: number; y: number; ok: boolean; p: number; r?: number; color?: string }> = ({ x, y, ok, p, r = 46, color }) => {
  if (p <= 0.001) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${pscale(p)})`}>
      <circle r={r} fill={color ?? (ok ? C.green : C.red)} stroke={C.ink} strokeWidth="7" />
      {ok ? <path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
        : <path d={`M${-r * 0.38} ${-r * 0.38} L${r * 0.38} ${r * 0.38} M${r * 0.38} ${-r * 0.38} L${-r * 0.38} ${r * 0.38}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" />}
    </g>
  );
};

export const Txt: React.FC<{ x: number; y: number; size: number; children: React.ReactNode; color?: string; weight?: number; anchor?: "middle" | "start" | "end" }> = ({ x, y, size, children, color = C.text, weight = 800, anchor = "middle" }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={weight} fontSize={size} fill={color} textAnchor={anchor} direction="rtl" dominantBaseline="middle">{children}</text>
);

/** Comic impact star */
export const Pow: React.FC<{ x: number; y: number; p: number; text?: string }> = ({ x, y, p, text = "طاخ!" }) => {
  if (p <= 0.001) return null;
  const pts = Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 150 : 230; const a = (i / 24) * Math.PI * 2; return `${Math.cos(a) * r},${Math.sin(a) * r * 0.8}`; }).join(" ");
  return (
    <svg style={{ position: "absolute", left: x - 260, top: y - 220, overflow: "visible" }} width={520} height={440}>
      <g transform={`translate(260,220) scale(${p}) rotate(-8)`}>
        <polygon points={pts} fill="#ffd23f" stroke={C.ink} strokeWidth="10" strokeLinejoin="round" />
        <Txt x={0} y={6} size={108} color={C.red}>{text}</Txt>
      </g>
    </svg>
  );
};

/** Cross-section of the body panel: dent depth, filler, paint coats. All 0..1. */
export const Layers: React.FC<{ w: number; y: number; dent: number; filler: number; paint: number; spray: number; extraPaint?: number; label?: boolean }> = ({ w, y, dent, filler, paint, spray, extraPaint = 0 }) => {
  const x0 = 70, x1 = w - 70, cx = w / 2, depth = 120 * dent;
  const steel = (yy: number) => `M${x0} ${yy} L${cx - 200} ${yy} C${cx - 110} ${yy} ${cx - 90} ${yy + depth} ${cx} ${yy + depth} C${cx + 90} ${yy + depth} ${cx + 110} ${yy} ${cx + 200} ${yy} L${x1} ${yy}`;
  const top = y;
  const fillTop = top - 4;
  return (
    <g>
      {/* steel sheet */}
      <path d={steel(top + 17)} fill="none" stroke={C.ink} strokeWidth="46" strokeLinecap="round" />
      <path d={steel(top + 17)} fill="none" stroke={C.steel} strokeWidth="30" strokeLinecap="round" />
      {/* filler fills the dent up to the flat line */}
      {filler > 0 && (
        <path d={`M${cx - 200} ${fillTop} C${cx - 110} ${fillTop} ${cx - 90} ${fillTop + depth} ${cx} ${fillTop + depth} C${cx + 90} ${fillTop + depth} ${cx + 110} ${fillTop} ${cx + 200} ${fillTop} Z`}
          fill={C.filler} stroke={C.ink} strokeWidth="6" opacity={Math.min(1, filler * 1.5)} transform={`translate(0,${(1 - filler) * 0}) `} />
      )}
      {/* factory paint (thin) */}
      {paint > 0 && <path d={steel(top - 8)} fill="none" stroke="#3a7bd5" strokeWidth={10} opacity={paint} />}
      {/* repaint coats on top */}
      {extraPaint > 0 && (
        <>
          <rect x={x0} y={top - 8 - 16 - 30 * extraPaint} width={x1 - x0} height={16 + 30 * extraPaint} rx={6} fill="#5b8fe0" stroke={C.ink} strokeWidth="6" />
        </>
      )}
      {/* spray mist */}
      {spray > 0 && spray < 1 && Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={x0 + ((i * 97) % (x1 - x0))} cy={top - 70 - ((i * 53) % 110) + spray * 40} r={6 + (i % 3) * 3} fill="#9cc3ff" opacity={0.7 * (1 - Math.abs(spray - 0.5) * 2)} />
      ))}
    </g>
  );
};

/** Paint-thickness gauge with a numeric readout. */
export const Gauge: React.FC<{ x: number; y: number; p: number; value: number; bad: boolean }> = ({ x, y, p, value, bad }) => {
  if (p <= 0.001) return null;
  return (
    <svg style={{ position: "absolute", left: x - 170, top: y - 250, overflow: "visible" }} width={340} height={500}>
      <g transform={`translate(170,250) scale(${p})`}>
        <rect x={-130} y={-230} width={260} height={400} rx={50} fill="#2f3238" stroke={C.ink} strokeWidth="10" />
        <rect x={-95} y={-190} width={190} height={130} rx={18} fill={bad ? "#ffdad6" : "#d7f7e6"} stroke={C.ink} strokeWidth="6" />
        <text x={0} y={-118} fontFamily={FONT} fontWeight={800} fontSize={86} fill={bad ? C.red : C.green} textAnchor="middle" dominantBaseline="middle">{Math.round(value)}</text>
        <text x={0} y={-30} fontFamily={FONT} fontWeight={700} fontSize={34} fill="#cfd5dc" textAnchor="middle">µm</text>
        <circle cx={0} cy={60} r={34} fill={bad ? C.red : C.green} stroke={C.ink} strokeWidth="6" />
        <rect x={-40} y={170} width={80} height={70} rx={14} fill="#55595f" stroke={C.ink} strokeWidth="8" />
      </g>
    </svg>
  );
};

/** Price tag whose number rolls down. */
export const PriceTag: React.FC<{ x: number; y: number; p: number; price: number; drop: number }> = ({ x, y, p, price, drop }) => {
  if (p <= 0.001) return null;
  return (
    <svg style={{ position: "absolute", left: x - 260, top: y - 130, overflow: "visible" }} width={520} height={260}>
      <g transform={`translate(260,130) scale(${p}) rotate(-6)`}>
        <path d="M-230 -90 L170 -90 L240 0 L170 90 L-230 90 Z" fill={drop > 0.05 ? "#ffe1dc" : "#fff6d9"} stroke={C.ink} strokeWidth="10" strokeLinejoin="round" />
        <circle cx={175} cy={0} r={16} fill={C.ink} />
        <text x={-30} y={6} fontFamily={FONT} fontWeight={800} fontSize={96} fill={drop > 0.05 ? C.red : C.text} textAnchor="middle" dominantBaseline="middle">{Math.round(price).toLocaleString("en-US")}</text>
        {drop > 0.05 && <path d="M-200 -150 L-200 -40 M-235 -80 L-200 -40 L-165 -80" stroke={C.red} strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0,${drop * 30})`} />}
      </g>
    </svg>
  );
};

/** Steel bends, doesn't break: a strip bent into a dent with strain arrows. */
export const SteelBend: React.FC<{ w: number; y: number; bend: number; crackP: number; okP: number }> = ({ w, y, bend, crackP, okP }) => {
  const cx = w / 2, d = 140 * bend;
  const path = `M70 ${y} L${cx - 230} ${y} C${cx - 120} ${y} ${cx - 100} ${y + d} ${cx} ${y + d} C${cx + 100} ${y + d} ${cx + 120} ${y} ${cx + 230} ${y} L${w - 70} ${y}`;
  return (
    <g>
      <path d={path} stroke={C.ink} strokeWidth="64" fill="none" strokeLinecap="round" />
      <path d={path} stroke={C.steel} strokeWidth="46" fill="none" strokeLinecap="round" />
      <path d={path} stroke="#3a7bd5" strokeWidth="10" fill="none" transform="translate(0,-24)" />
      {/* grain lines stay continuous = not broken */}
      <path d={path} stroke={C.steelDark} strokeWidth="4" strokeDasharray="22 16" fill="none" />
      <g opacity={crackP}>
        <path d={`M${cx - 40} ${y + d + 260} l30 -40 l-24 -24 l36 -44`} stroke={C.red} strokeWidth="12" fill="none" strokeLinecap="round" />
        <Mark x={cx + 60} y={y + d + 230} ok={false} p={crackP} r={40} />
        <Txt x={cx - 150} y={y + d + 230} size={54} color={C.red}>انكسر؟</Txt>
      </g>
      {okP > 0 && (
        <g>
          <path d={`M${cx - 170} ${y - 120} q 60 60 120 50`} stroke={C.orange} strokeWidth="14" fill="none" strokeLinecap="round" markerEnd="url(#arrowO)" opacity={okP} />
          <path d={`M${cx + 170} ${y - 120} q -60 60 -120 50`} stroke={C.orange} strokeWidth="14" fill="none" strokeLinecap="round" markerEnd="url(#arrowO)" opacity={okP} />
          <Mark x={cx} y={y - 160} ok p={okP} r={44} />
        </g>
      )}
      <defs>
        <marker id="arrowO" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={C.orange} /></marker>
      </defs>
    </g>
  );
};

/** Close-up of the door with LED-board reflection stripes bent by the dent; glue tab, puller, rod. */
export const PdrPanel: React.FC<{ w: number; h: number; dent: number; tabP: number; pull: number; rodP: number; boardP: number; color?: string }> = ({ w, h, dent, tabP, pull, rodP, boardP, color = "#f3f5f8" }) => {
  const cx = w * 0.52, cy = h * 0.5;
  const stripes = 9;
  const line = (k: number) => {
    const y0 = 60 + (k / (stripes - 1)) * (h - 120);
    const pts: string[] = [];
    for (let x = 30; x <= w - 30; x += 12) {
      const dx = (x - cx) / 190, dy = (y0 - cy) / 150;
      const g = Math.exp(-(dx * dx + dy * dy));
      const yy = y0 + dent * 70 * g * Math.sign(y0 - cy || 1) * -1 + dent * 30 * g * Math.sin((x - cx) / 40);
      pts.push(`${x},${yy.toFixed(1)}`);
    }
    return pts.join(" ");
  };
  return (
    <g>
      <rect x={0} y={0} width={w} height={h} rx={36} fill={color} />
      {boardP > 0 && Array.from({ length: stripes }, (_, k) => (
        <polyline key={k} points={line(k)} fill="none" stroke="#2a3340" strokeWidth={14} strokeLinecap="round" opacity={0.85 * boardP} />
      ))}
      {/* dent shading */}
      <ellipse cx={cx} cy={cy} rx={170 * Math.max(0.2, dent)} ry={120 * Math.max(0.2, dent)} fill="rgba(20,25,40,0.28)" opacity={Math.min(1, dent * 1.3)} />
      {/* glue tab + puller */}
      {tabP > 0 && (
        <g transform={`translate(${cx},${cy}) scale(${tabP})`}>
          <line x1={0} y1={0} x2={0} y2={-150 - pull * 50} stroke={C.ink} strokeWidth="22" />
          <line x1={0} y1={0} x2={0} y2={-150 - pull * 50} stroke="#c9cfd6" strokeWidth="12" />
          <rect x={-70} y={-200 - pull * 50} width={140} height={46} rx={14} fill={C.orange} stroke={C.ink} strokeWidth="7" />
          <circle r={46} fill={C.orange} stroke={C.ink} strokeWidth="8" />
          <circle r={16} fill={C.orangeDark} />
        </g>
      )}
      {/* rod pushing from behind: dashed outline = behind the panel */}
      {rodP > 0 && (
        <g opacity={rodP}>
          <path d={`M${w + 40} ${cy + 220} L${cx + 40} ${cy + 20}`} stroke={C.ink} strokeWidth="24" strokeLinecap="round" strokeDasharray="38 22" />
          <path d={`M${w + 40} ${cy + 220} L${cx + 40} ${cy + 20}`} stroke="#9aa7b8" strokeWidth="12" strokeLinecap="round" strokeDasharray="38 22" />
        </g>
      )}
      <rect x={0} y={0} width={w} height={h} rx={36} fill="none" stroke={C.ink} strokeWidth="10" />
    </g>
  );
};

export const EndCard: React.FC<{ p: number; tag: number }> = ({ p, tag }) => {
  const s = interpolate(p, [0, 1], [0.85, 1], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, background: C.cream, opacity: Math.min(1, p * 1.4), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("episodes/pdr-dent/brand/logo.jpg")} style={{ width: 700, transform: `scale(${s}) translateY(-90px)`, mixBlendMode: "multiply" }} />
      <div dir="rtl" style={{ fontFamily: FONT, fontWeight: 800, fontSize: 70, color: C.text, opacity: tag, transform: `translateY(${-60 + (1 - tag) * 30}px)` }}>شفط صدمات متنقل</div>
      <div dir="rtl" style={{ marginTop: 22, fontFamily: FONT, fontWeight: 800, fontSize: 56, color: "#fff", background: C.orange, border: `8px solid ${C.ink}`, borderRadius: 999, padding: "8px 44px", opacity: tag, transform: `translateY(${-50 + (1 - tag) * 30}px)` }}>نجيك لين بيتك</div>
    </div>
  );
};
