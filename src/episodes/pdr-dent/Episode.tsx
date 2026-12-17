import React, { useLayoutEffect } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import "../../lib/fonts";
import { clamp, kick, pop, progress, smoother } from "../../lib/motion";
import { wordFrame } from "../../lib/timeline";
import type { EpisodeProps } from "../../lib/episode";
import { ArabicCaptions } from "../../components/ArabicCaptions";
import { SoundLayer, type Sfx } from "../../components/SoundLayer";
import { Box, Building, Car, Ground, House, Palm, Person, Signal, Van, Workshop } from "./world";
import { C, Card, CarIcon, Chip, EndCard, Gauge, Layers, Mark, PdrPanel, Phone, Pow, PriceTag, SteelBend, Txt } from "./overlays";

type V3 = [number, number, number];
type Key = { f: number; pos: V3; look: V3; fov?: number; cut?: boolean };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/** Camera: smootherstep glides between keys, hard cut on `cut`, creeping push-in on holds. */
const camAt = (keys: Key[], f: number) => {
  let k = 0;
  while (k + 1 < keys.length && keys[k + 1].f <= f) k++;
  const a = keys[k], b = keys[k + 1];
  if (b && !b.cut) {
    const t = smoother((f - a.f) / (b.f - a.f));
    return { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov ?? 40, b.fov ?? 40, t) };
  }
  const held = f - a.f;
  const s = Math.max(0.6, 1 - held * 0.0022); // creep toward the subject
  const pos: V3 = [a.look[0] + (a.pos[0] - a.look[0]) * s, a.look[1] + (a.pos[1] - a.look[1]) * s, a.look[2] + (a.pos[2] - a.look[2]) * s];
  return { pos, look: a.look, fov: a.fov ?? 40 };
};

const Rig: React.FC<{ pos: V3; look: V3; fov: number }> = ({ pos, look, fov }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...pos);
    cam.fov = fov;
    cam.near = 0.1;
    cam.far = 600;
    cam.lookAt(...look);
    cam.updateProjectionMatrix();
  });
  return null;
};

export const DentRepair: React.FC<EpisodeProps> = ({ slug, words }) => {
  const f = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const W = (i: number) => wordFrame(words, i, fps);
  const sp = (at: number) => pop(f, fps, at);          // spring 0..1 (overshoot)
  const on = (a: number, b: number) => f >= a && f < b; // visibility window
  const out = (a: number, b: number) => (f < b - 6 ? 1 : interpolate(f, [b - 6, b], [1, 0], clamp)) * (f >= a ? 1 : 0);

  // ---------- story beats (frames) ----------
  const IMPACT = 10;
  const SLAP = W(7);
  const DRIVE0 = W(26) + 4, DRIVE1 = W(33) - 6;
  const SELL = W(50), HOWQ = W(67), BEND = W(75), VAN = W(83), PDR = W(88), DONE = W(111), END = W(122);

  // ---------- world state ----------
  const suvX = f < IMPACT ? -4.75 - (IMPACT - f) * 0.55 : -4.75 - Math.min(0.5, (f - IMPACT) * 0.08);
  const nudge = f < IMPACT ? 0 : Math.min(0.35, (f - IMPACT) * 0.06);
  // our car path: signal → workshop (x 45, far lane)
  const dT = progress(f, DRIVE0, DRIVE1 - DRIVE0, (t) => smoother(t));
  const ourX = f < DRIVE0 ? nudge : lerp(nudge, 45, dT);
  const lane = interpolate(dT, [0.7, 1], [2, -3], clamp);
  let car = { x: ourX, z: lane, dent: f >= IMPACT ? Math.min(1, (f - IMPACT) / 3) : 0, shine: 0, wheel: -ourX / 0.38, rot: interpolate(dT, [0.7, 0.85, 1], [0, 0.18, 0], clamp) };
  // workshop repair: dent hidden under filler + paint (shine) after "دهان"
  if (f >= W(41)) car = { ...car, dent: 0, shine: progress(f, W(42), 10) * (1 - progress(f, W(44), 20)) };
  // selling scene: repainted car at x 70
  if (f >= SELL) car = { x: 70, z: -3, dent: 0, shine: 0, wheel: 0, rot: 0 };
  // "how": back to the dented car at the house (x 95)
  if (f >= HOWQ) car = { x: 95, z: -3, dent: 1, shine: 0, wheel: 0, rot: 0 };
  // PDR: dent shrinks with each pull / push, gone when the board reads straight
  const pdrDent = f < W(93) ? 1 : f < W(95) ? 0.68 : f < W(96) ? 0.48 : f < W(99) ? 0.32 : f < W(102) ? interpolate(f, [W(99), W(101)], [0.32, 0.14], clamp) : interpolate(f, [W(106), W(110)], [0.14, 0], clamp);
  if (f >= PDR) car = { ...car, dent: pdrDent };
  if (f >= DONE) car = { ...car, dent: 0, shine: 0.25 + 0.15 * Math.sin(f / 9) };

  const vanX = f < VAN ? -40 : interpolate(f, [VAN, W(87)], [70, 99], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const najmX = f < W(11) ? 60 : interpolate(f, [W(11), W(13)], [40, 7], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });

  // people at the crash
  const meX = interpolate(f, [W(4), W(6)], [0.4, -3.1], clamp);
  const meZ = interpolate(f, [W(4), W(4) + 12], [2.2, 3.7], clamp);
  const himX = interpolate(f, [W(5), W(6) + 4], [-4.6, -4.25], clamp);
  const himZ = interpolate(f, [W(5), W(5) + 12], [2.4, 3.7], clamp);
  const slap = f < SLAP - 6 ? 0 : f < SLAP ? (f - SLAP + 6) / 6 : Math.max(0, 1 - (f - SLAP) / 10);
  const recoil = f >= SLAP ? Math.max(0, 0.35 - (f - SLAP) * 0.02) : 0;
  const peopleOn = f >= W(4) && f < DRIVE0;

  // golden hour at the end
  const gold = progress(f, DONE, 40);
  const skyTop = gold > 0 ? `color-mix(in srgb, #3e7fd2 ${100 - gold * 100}%, #f2a65a)` : "#3e7fd2";
  const skyLow = gold > 0 ? `color-mix(in srgb, #b8d0ec ${100 - gold * 100}%, #ffd08a)` : "#b8d0ec";
  const fogColor = new THREE.Color("#c9dbef").lerp(new THREE.Color("#ffd3a0"), gold);
  const sunColor = new THREE.Color("#fff4e2").lerp(new THREE.Color("#ffb36b"), gold);

  // ---------- camera ----------
  const carLook: V3 = [car.x, 0.9, car.z];
  const KEYS: Key[] = [
    { f: 0, pos: [-11, 2.6, 12], look: [-2, 1.6, 2], fov: 42 },
    { f: W(4), pos: [-10, 2.5, 11.5], look: [-2.2, 1.6, 2.4], fov: 42 },
    { f: W(6), pos: [-7.4, 2.2, 11.2], look: [-3.7, 1.5, 3.6], fov: 38 },
    { f: W(8), pos: [-6.5, 4.2, 17], look: [1, 1.2, 0], fov: 44, cut: true },
    { f: W(26), pos: [-6, 4.4, 16], look: [1, 1.2, 0], fov: 44 },
    { f: DRIVE0, pos: [-6, 3.2, 13], look: [0, 1, 1.5], fov: 42, cut: true },
    { f: DRIVE1, pos: [36, 3.2, 12], look: [44, 1, -2], fov: 42 },
    { f: W(33), pos: [39.5, 2.6, 8.5], look: [44, 1.4, -3], fov: 42, cut: true },
    { f: SELL, pos: [61.5, 2.8, 11], look: [69.5, 1.6, -2.5], fov: 42, cut: true },
    { f: W(58), pos: [63.5, 2.4, 8.2], look: [69, 1.3, -2.4], fov: 40 },
    { f: HOWQ, pos: [100, 2.8, 12], look: [95, 1.4, -2.5], fov: 42, cut: true },
    { f: BEND - 2, pos: [96.5, 1.8, 5.2], look: [94, 1.0, -2.4], fov: 38 },
    { f: VAN, pos: [86, 3.4, 15], look: [96, 1.3, -1.5], fov: 44, cut: true },
    { f: W(87) + 6, pos: [88, 3, 14], look: [96, 1.2, -1.5], fov: 42 },
    { f: DONE, pos: [84, 2.2, 13], look: [96, 1.6, -2], fov: 42, cut: true },
    { f: END, pos: [86, 3.4, 16], look: [96, 2.2, -2], fov: 44 },
  ];
  const cam = camAt(KEYS, f);
  // drive shot: track the car
  if (f >= DRIVE0 && f < W(33)) {
    cam.pos = [car.x - 7, 3.0, 12.5];
    cam.look = [car.x + 1.5, 1, car.z * 0.5];
  }
  const shake = kick(f, IMPACT, 0.12) + kick(f, SLAP, 0.06);
  cam.pos = [cam.pos[0] + shake, cam.pos[1] + shake * 0.5, cam.pos[2]];

  // ---------- SFX ----------
  const sfx: Sfx[] = [
    { at: IMPACT - 1, src: "sfx/impact_boom.wav", volume: 0.6 }, { at: IMPACT, src: "sfx/metal_clank.wav", volume: 0.45 },
    { at: SLAP - 1, src: "sfx/hit.wav", volume: 0.7 }, { at: W(8), src: "sfx/pop.wav", volume: 0.4 },
    { at: W(11), src: "sfx/whoosh.wav", volume: 0.3 }, { at: W(16), src: "sfx/pop.wav", volume: 0.4 },
    { at: W(19), src: "sfx/error.wav", volume: 0.45 }, { at: W(21), src: "sfx/whoosh.wav", volume: 0.4 },
    { at: W(24), src: "sfx/hit.wav", volume: 0.35 }, { at: DRIVE0, src: "sfx/whoosh.wav", volume: 0.35 },
    { at: W(35), src: "sfx/metal_clank.wav", volume: 0.4 }, { at: W(38), src: "sfx/swipe.wav", volume: 0.4 },
    { at: W(40), src: "sfx/whoosh_rev.wav", volume: 0.3 }, { at: W(43), src: "sfx/ding.wav", volume: 0.4 },
    { at: W(45), src: "sfx/error.wav", volume: 0.4 }, { at: W(48), src: "sfx/pop.wav", volume: 0.4 },
    { at: W(56), src: "sfx/pop.wav", volume: 0.4 }, { at: W(59), src: "sfx/tick.wav", volume: 0.4 },
    { at: W(64), src: "sfx/error.wav", volume: 0.5 }, { at: W(65), src: "sfx/whoosh_rev.wav", volume: 0.4 },
    { at: HOWQ, src: "sfx/pop.wav", volume: 0.4 }, { at: BEND, src: "sfx/whoosh.wav", volume: 0.35 },
    { at: W(79), src: "sfx/error.wav", volume: 0.35 }, { at: W(82), src: "sfx/success.wav", volume: 0.4 },
    { at: VAN, src: "sfx/whoosh.wav", volume: 0.35 }, { at: PDR, src: "sfx/pop.wav", volume: 0.4 },
    { at: W(93), src: "sfx/click.wav", volume: 0.6 }, { at: W(95), src: "sfx/click.wav", volume: 0.6 },
    { at: W(96), src: "sfx/click.wav", volume: 0.6 }, { at: W(99), src: "sfx/tick.wav", volume: 0.5 },
    { at: W(103), src: "sfx/swipe.wav", volume: 0.35 }, { at: W(110), src: "sfx/ding.wav", volume: 0.45 },
    { at: W(112), src: "sfx/error.wav", volume: 0.3 }, { at: W(114), src: "sfx/error.wav", volume: 0.3 },
    { at: W(116), src: "sfx/success.wav", volume: 0.4 }, { at: W(121), src: "sfx/ding.wav", volume: 0.5 },
    { at: END, src: "sfx/riser.wav", volume: 0.3 },
  ];

  // ---------- overlays ----------
  const faultCardP = on(W(13) - 4, DRIVE0) ? sp(W(13) - 4) * out(W(13), DRIVE0) : 0;
  const tagMove = progress(f, W(21), 12, (t) => smoother(t));
  const layersP = on(W(33), W(44)) ? sp(W(33)) * out(W(33), W(44)) : 0;
  const compareP = on(W(44), SELL) ? sp(W(44)) * out(W(44), SELL) : 0;
  const gaugeP = on(W(56), HOWQ) ? sp(W(56)) * out(W(56), W(65) + 4) : 0;
  const gaugeVal = f < W(59) ? 0 : f < W(63) ? interpolate(f, [W(59), W(60)], [0, 118], clamp) + Math.sin(f) * 2 : interpolate(f, [W(63), W(63) + 6], [118, 386], clamp);
  const priceP = on(W(65), HOWQ) ? sp(W(65)) * out(W(65), HOWQ) : 0;
  const priceDrop = progress(f, W(66), 18);
  const bendP = on(BEND, VAN) ? sp(BEND) * out(BEND, VAN) : 0;
  const pdrP = on(PDR, DONE) ? sp(PDR) * out(PDR, DONE) : 0;
  const listP = on(DONE, END) ? sp(DONE) * out(DONE, END) : 0;

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${skyTop} 0%, ${skyLow} 48%, ${skyLow} 100%)` }}>
      <ThreeCanvas width={width} height={height} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} camera={{ fov: 40, position: [0, 2, 10] }}>
        <Rig pos={cam.pos} look={cam.look} fov={cam.fov} />
        <fog attach="fog" args={[fogColor, 45, 190]} />
        <hemisphereLight args={["#dbe9ff", "#b49a72", 0.95]} />
        <directionalLight position={[-20, 30, 25]} intensity={1.9 - gold * 0.4} color={sunColor} />
        <Ground />
        {[-30, -12, 8, 24, 40, 58, 76, 112, 130].map((x, i) => (
          <Building key={x} position={[x, 0, -30]} w={14 + (i % 3) * 3} h={6 + ((i * 5) % 7)} color={i % 2 ? "#e8dcc6" : "#f0e6d4"} />
        ))}
        {[-24, -8, 14, 30, 52, 64, 82, 108, 122].map((x) => <Palm key={x} position={[x, 0, -6.4]} h={5 + (x % 3)} />)}
        <Signal position={[4.2, 0, -5.2]} />
        <Workshop position={[45, 0, -11.5]} />
        <House position={[96, 0, -7]} />
        {/* our car */}
        <Car color="#f4f6f8" position={[car.x, 0, car.z]} rotY={car.rot} dent={car.dent} wheelRot={car.wheel} shine={car.shine} doorOpen={interpolate(f, [W(4) - 6, W(4) + 4, W(6), W(6) + 8], [0, 1, 1, 0], clamp)} />
        {/* the other car (only around the crash) */}
        {f < DRIVE0 && <Car color="#7b8794" position={[suvX, 0, 2]} wheelRot={-suvX / 0.38} />}
        {/* Najm surveyor's car: white, orange light bar */}
        {f >= W(11) && f < DRIVE0 && (
          <group>
            <Car color="#ffffff" position={[najmX, 0, -2.2]} rotY={Math.PI} wheelRot={najmX / 0.38} />
            <Box size={[0.4, 0.16, 1.2]} position={[najmX + 0.25, 1.7, -2.2]} color="#ff9f1c" emissive="#ff9f1c" ei={0.8 * (Math.floor(f / 6) % 2)} ink={0.02} />
          </group>
        )}
        {peopleOn && (
          <>
            <Person position={[meX, 0, meZ]} rotY={-Math.PI / 2} slap={slap} walk={(f - W(4)) / 9} angry shmagh="#c8312b" />
            {f >= W(5) && <Person position={[himX, 0, himZ]} rotY={Math.PI / 2 - recoil} shmagh="#f2f2ef" lean={-recoil} angry={f < SLAP} />}
          </>
        )}
        {/* buyer with the gauge */}
        {f >= SELL && f < HOWQ && <Person position={[interpolate(f, [W(53), W(57)], [75, 68.6], clamp), 0, -1.4]} rotY={f < W(57) ? -Math.PI / 2 : Math.PI} walk={(f - W(53)) / 9} shmagh="#c8312b" />}
        {/* PLAN-B van + technician */}
        <Van position={[vanX, 0, 2.2]} wheelRot={-vanX / 0.4} />
        {f >= PDR && f < DONE && <Person position={[93.6, 0, -1.5]} rotY={Math.PI} shmagh="#f2f2ef" />}
      </ThreeCanvas>

      {/* ---------- 2D inserts ---------- */}
      <Pow x={300} y={560} p={on(SLAP - 1, SLAP + 16) ? sp(SLAP - 1) * out(SLAP, SLAP + 16) : 0} />
      <Chip x={540} y={420} p={on(W(8) - 2, W(13)) ? sp(W(8) - 2) * out(W(8), W(13)) : 0} text="نجم" icon={<Phone />} size={78} />
      <Card x={540} y={720} w={940} h={600} p={faultCardP}>
        <CarIcon x={680} y={300} w={300} color="#f4f6f8" />
        <CarIcon x={260} y={300} w={300} color="#7b8794" />
        <Txt x={680} y={430} size={58}>أنت</Txt>
        <Txt x={260} y={430} size={58}>هو</Txt>
        {f >= W(16) && (() => {
          const tx = lerp(260, 680, tagMove), ty = 150 - Math.sin(tagMove * Math.PI) * 110;
          return (
            <g transform={`translate(${tx},${ty}) scale(${sp(W(16))})`}>
              <rect x={-120} y={-48} width={240} height={96} rx={48} fill={C.red} stroke={C.ink} strokeWidth="8" />
              <Txt x={0} y={4} size={56} color="#fff">الغلط</Txt>
            </g>
          );
        })()}
        <Mark x={820} y={210} ok={false} p={f >= W(22) ? sp(W(22)) : 0} r={44} />
        {f >= W(24) && (
          <g transform={`translate(470,520) scale(${sp(W(24))}) rotate(-6)`}>
            <rect x={-150} y={-42} width={300} height={84} rx={42} fill="#ffd23f" stroke={C.ink} strokeWidth="7" />
            <Txt x={0} y={4} size={50} color={C.red}>بسبب الكف!</Txt>
          </g>
        )}
      </Card>
      <Chip x={540} y={440} p={on(DRIVE0 + 20, W(33)) ? sp(DRIVE0 + 20) * out(DRIVE0, W(33)) : 0} text="الصناعية" bg={C.card} size={70} />
      <Card x={540} y={700} w={960} h={620} p={layersP}>
        <Layers w={960} y={380} dent={1} filler={progress(f, W(38), 14)} paint={f < W(39) ? 1 : 0} spray={progress(f, W(40), 26)} extraPaint={progress(f, W(40), 26)} />
        {[["نفك", W(35)], ["معجون", W(38)], ["رش", W(40)]].map(([t, at], i) => (
          <g key={i} transform={`translate(${760 - i * 260},110) scale(${f >= (at as number) ? sp(at as number) : 0})`}>
            <rect x={-110} y={-46} width={220} height={92} rx={46} fill={i === 0 ? "#e9eef4" : i === 1 ? C.filler : "#cfe0ff"} stroke={C.ink} strokeWidth="7" />
            <Txt x={0} y={4} size={52}>{t as string}</Txt>
          </g>
        ))}
        {f >= W(42) && <Txt x={480} y={540} size={56} color={C.green}>✨ زي الجديدة</Txt>}
      </Card>
      <Card x={540} y={720} w={980} h={700} p={compareP}>
        <Txt x={745} y={80} size={56} color={C.green}>جديدة</Txt>
        <Txt x={245} y={80} size={56} color={C.red}>زي الجديدة</Txt>
        <rect x={600} y={260} width={290} height={50} rx={10} fill={C.steel} stroke={C.ink} strokeWidth="6" />
        <rect x={600} y={244} width={290} height={14} fill="#3a7bd5" />
        <rect x={100} y={260} width={290} height={50} rx={10} fill={C.steel} stroke={C.ink} strokeWidth="6" />
        <rect x={100} y={206} width={290} height={54} rx={8} fill={C.filler} stroke={C.ink} strokeWidth="6" />
        <rect x={100} y={160} width={290} height={46} rx={8} fill="#5b8fe0" stroke={C.ink} strokeWidth="6" />
        <Txt x={490} y={250} size={140} color={C.red}>{f >= W(48) ? "≠" : ""}</Txt>
        <Txt x={745} y={400} size={44}>حديد + دهان المصنع</Txt>
        <Txt x={245} y={400} size={44}>حديد + معجون + رش</Txt>
        <Mark x={745} y={540} ok p={f >= W(48) ? sp(W(48)) : 0} r={52} />
        <Mark x={245} y={540} ok={false} p={f >= W(48) ? sp(W(48) + 3) : 0} r={52} />
      </Card>
      <Chip x={540} y={420} p={on(SELL + 4, W(56)) ? sp(SELL + 4) * out(SELL, W(56)) : 0} text="للبيع" bg="#fff6d9" size={74} />
      <Gauge x={760} y={620} p={gaugeP} value={gaugeVal} bad={f >= W(63)} />
      <Chip x={330} y={470} p={f >= W(63) && f < HOWQ ? sp(W(63)) * out(W(63), W(65) + 4) : 0} text="مرشوشة" bg={C.red} fg="#fff" size={70} />
      <PriceTag x={540} y={640} p={priceP} price={lerp(85000, 64000, priceDrop)} drop={priceDrop} />
      <Chip x={540} y={460} p={on(HOWQ + 2, BEND) ? sp(HOWQ + 2) * out(HOWQ, BEND) : 0} text="بدون رش؟" bg={C.card} size={76} />
      <Card x={540} y={740} w={980} h={720} p={bendP}>
        <Txt x={490} y={80} size={56}>الحديد</Txt>
        <SteelBend w={980} y={330} bend={1} crackP={on(W(78), W(80)) ? progress(f, W(78), 6) : 0} okP={f >= W(81) ? progress(f, W(81), 10) : 0} />
        {f >= W(81) && <Txt x={490} y={640} size={62} color={C.orangeDark}>انثنى… ما انكسر</Txt>}
      </Card>
      <Chip x={540} y={420} p={on(VAN + 8, PDR) ? sp(VAN + 8) * out(VAN, PDR) : 0} text="نجيك لين بيتك" bg={C.orange} fg="#fff" size={70} />
      <Card x={540} y={730} w={980} h={720} p={pdrP}>
        <g transform="translate(40,40)">
          <PdrPanel w={900} h={640} dent={pdrDent} tabP={f >= W(88) ? sp(W(88)) : 0} pull={f >= W(93) ? Math.max(0, 1 - ((f - W(93)) % 12) / 6) * (f < W(97) ? 1 : 0) : 0}
            rodP={on(W(97), W(102)) ? progress(f, W(97), 8) : 0} boardP={f >= W(102) ? progress(f, W(102), 12) : 0.35} />
        </g>
        {f >= W(110) && <Mark x={860} y={110} ok p={sp(W(110))} r={50} />}
      </Card>
      <Card x={540} y={660} w={820} h={560} p={listP}>
        <Txt x={500} y={110} size={64}>معجون</Txt>
        <Mark x={690} y={110} ok={false} p={f >= W(112) ? sp(W(112)) : 0} />
        <Txt x={500} y={260} size={64}>رش</Txt>
        <Mark x={690} y={260} ok={false} p={f >= W(114) ? sp(W(114)) : 0} />
        <Txt x={430} y={410} size={64}>الدهان الأصلي</Txt>
        <Mark x={690} y={410} ok p={f >= W(116) ? sp(W(116)) : 0} />
      </Card>
      <Chip x={540} y={1060} p={on(W(121) - 2, END) ? sp(W(121) - 2) * out(W(121), END) : 0} text="وكالة ✓" bg={C.orange} fg="#fff" size={96} />
      {f >= END - 2 && <EndCard p={progress(f, END - 2, 12)} tag={progress(f, W(124), 12)} />}

      {f < END - 2 && <ArabicCaptions captions={words} style={{ centerY: 0.72, combineWithinMs: 0, fontSize: 92, activeColor: "#ffffff", stroke: 0, shadow: "0 6px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.45)" }} />}
      <SoundLayer voice={`episodes/${slug}/voice.wav`} sfx={sfx} />
    </AbsoluteFill>
  );
};
