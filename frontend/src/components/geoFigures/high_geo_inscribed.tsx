/**
 * 高校「円周角と中心角」（geo_inscribed_01）の問題の図（HGS）とヒント3の図（HGH）。
 * 円周上の点は、弧の大きさ（中心角）から角度で置く。同じ弧を見ていることは赤い弧で見せる。
 * 円の図の共通部品（Circ・Ang・CP など）は、high_geo_cyclic_tangent・high_geo_power でも使う。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, INK, L, MUTED, Q, Sq, T, Tick, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/* ---------- 円の図の共通部品 ---------- */

/** v から p を見る向き（度・反時計回り）。 */
export const dirTo = (v: Pt, p: Pt) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;
/** 中心 c から角 a の向きに r、文字の高さぶん下げた位置。 */
export const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 4.8];
};
export const Circ = ({ o, r, c = MUTED, dash, w = 1.4 }: { o: Pt; r: number; c?: string; dash?: string; w?: number }) => (
  <circle cx={o[0]} cy={o[1]} r={r} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} />
);
/** 角 pvq（180° 未満）の印と、二等分する向きに置く文字。s が "?" なら求める角。 */
export function Ang({ v, p, q, r = 20, d, s, c = INK, tc = c, w = 1.5, size = 13, bold = false, turn = 0 }: { v: Pt; p: Pt; q: Pt; r?: number; d?: number; s?: string; c?: string; tc?: string; w?: number; size?: number; bold?: boolean; turn?: number }) {
  const a = dirTo(v, p);
  const b = dirTo(v, q);
  const ccw = (((b - a) % 360) + 360) % 360;
  const a1 = ccw <= 180 ? a : b;
  const wide = ccw <= 180 ? ccw : 360 - ccw;
  const pos = at(v, d ?? r + 15, a1 + wide / 2 + turn);
  return (
    <g>
      <Arc o={v} r={r} a1={a1} a2={a1 + wide} c={c} w={w} />
      {s === "?" ? <Q p={pos} /> : s ? <T p={pos} s={s} c={tc} size={size} bold={bold} /> : null}
    </g>
  );
}
/** 円周上の点と、円の外がわに置く名前。 */
export const CP = ({ o, r, a, s, d = 13, c = INK }: { o: Pt; r: number; a: number; s: string; d?: number; c?: string }) => (
  <g>
    <Dot p={pol(o, r, a)} c={c} />
    <T p={at(o, r + d, a)} s={s} />
  </g>
);

/* ---------- 円周角と中心角 ---------- */

const O: Pt = [180, 122];
const R = 96;

/** 弧 AB（下がわ・中心角 arc）を、中心 O と円周の P から見る。given＝問題で与えられている角。 */
function Central({ arc, p, given, hint = false, label, caption }: { arc: number; p: number; given: "O" | "P"; hint?: boolean; label: string; caption: string }) {
  const a = 270 - arc / 2, b = 270 + arc / 2;
  const A = pol(O, R, a), B = pol(O, R, b), P = pol(O, R, p);
  const big = `${arc}°`, half = `${arc / 2}°`;
  return (
    <Fig h={262} label={label} caption={caption}>
      <Circ o={O} r={R} />
      {hint && <Arc o={O} r={R} a1={a} a2={b} c={HOT} w={4.5} />}
      <L a={O} b={A} c={ACC} w={1.6} />
      <L a={O} b={B} c={ACC} w={1.6} />
      <polyline points={poly(A, P, B)} fill="none" stroke={INK} strokeWidth="1.6" />
      <Ang v={O} p={A} q={B} r={18} d={33} s={hint || given === "O" ? big : "?"} c={hint ? HOT : ACC} tc={hint ? HOT : INK} bold={hint && given === "P"} size={hint && given === "P" ? 15 : 13} />
      <Ang v={P} p={A} q={B} r={26} d={hint ? (arc < 70 ? 63 : 48) : 44} turn={hint && arc < 70 ? 2.5 : 0} s={hint || given === "P" ? half : "?"} c={hint ? HOT : INK} bold={hint && given === "O"} size={hint && given === "O" ? (arc < 70 ? 14 : 15) : 13} />
      <Dot p={O} c={ACC} />
      <T p={[O[0] - 1, O[1] - 8]} s="O" />
      <CP o={O} r={R} a={a} s="A" />
      <CP o={O} r={R} a={b} s="B" />
      <CP o={O} r={R} a={p} s="P" />
    </Fig>
  );
}

/** step4：円周角 47°（弧 AB は 94°）を P と Q から見る。 */
function Two({ hint = false }: { hint?: boolean }) {
  const a = 223, b = 317, p = 110, q = 62;
  const A = pol(O, R, a), B = pol(O, R, b), P = pol(O, R, p), Qq = pol(O, R, q);
  return (
    <Fig
      h={262}
      label={hint ? "円周上の点 P と Q が、どちらも同じ弧 AB を見ている。角 APB も角 AQB も 47 度で、弧 AB の中心角は 94 度" : "円周上に 4 点 A、B、P、Q。角 APB は 47 度。角 AQB は はてな"}
      caption={hint ? "P も Q も、同じ赤い弧を見ている" : "同じ弧 AB を、P と Q から見ると？"}
    >
      <Circ o={O} r={R} />
      {hint && (
        <g>
          <Arc o={O} r={R} a1={a} a2={b} c={HOT} w={4.5} />
          <L a={O} b={A} c={MUTED} w={1.2} dash="4 3" />
          <L a={O} b={B} c={MUTED} w={1.2} dash="4 3" />
          <Ang v={O} p={A} q={B} r={16} d={33} s="94°" c={MUTED} tc={INK} />
        </g>
      )}
      <polyline points={poly(A, P, B)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polyline points={poly(A, Qq, B)} fill="none" stroke={ACC} strokeWidth="1.6" />
      <Ang v={P} p={A} q={B} r={22} d={37} s="47°" c={hint ? HOT : INK} />
      <Ang v={Qq} p={A} q={B} r={22} d={hint ? 42 : 37} turn={hint ? 5 : 0} s={hint ? "47°" : "?"} c={hint ? HOT : ACC} bold={hint} size={15} />
      <Dot p={O} />
      <T p={[O[0], O[1] + (hint ? -7 : 18)]} s="O" />
      <CP o={O} r={R} a={a} s="A" />
      <CP o={O} r={R} a={b} s="B" />
      <CP o={O} r={R} a={p} s="P" />
      <CP o={O} r={R} a={q} s="Q" />
    </Fig>
  );
}

/** step5 のヒント：直径 AB。P は既存の図と同じ 120° の向き。 */
function H5() {
  const A = pol(O, R, 180), B = pol(O, R, 0), P = pol(O, R, 120);
  return (
    <Fig h={262} label="AB は直径。P が見ている弧は下の半円で、その中心角は 180 度。角 APB は 90 度" caption="P が見ているのは半円。180° の半分">
      <Circ o={O} r={R} />
      <Arc o={O} r={R} a1={180} a2={360} c={HOT} w={4.5} />
      <L a={A} b={B} c={ACC} w={1.8} />
      <polyline points={poly(A, P, B)} fill="none" stroke={INK} strokeWidth="1.6" />
      <Arc o={O} r={20} a1={180} a2={360} c={HOT} w={1.5} />
      <T p={[O[0], O[1] + 37]} s="180°" c={HOT} />
      <Sq v={P} p={A} q={B} c={HOT} />
      <T p={[P[0] + 9, P[1] + 32]} s="90°" c={HOT} size={15} bold />
      <Dot p={O} c={ACC} />
      <T p={[O[0], O[1] - 8]} s="O" />
      <CP o={O} r={R} a={180} s="A" />
      <CP o={O} r={R} a={0} s="B" />
      <CP o={O} r={R} a={120} s="P" />
    </Fig>
  );
}

/** step6：直径 AB、∠PAB＝23°（だから弧 PB は 46°）。 */
function Dia({ hint = false }: { hint?: boolean }) {
  const A = pol(O, R, 180), B = pol(O, R, 0), P = pol(O, R, 46);
  return (
    <Fig
      h={262}
      label={hint ? "AB は直径。角 APB は 90 度、角 PAB は 23 度、角 PBA は 67 度" : "AB は円 O の直径。角 PAB は 23 度。角 PBA は はてな"}
      caption={hint ? "P が直角。残りの 2 角の和は 90°" : "AB は直径。∠PBA は何度？"}
    >
      <Circ o={O} r={R} />
      {hint && <Arc o={O} r={R} a1={180} a2={360} c={HOT} w={4.5} />}
      <L a={A} b={B} c={ACC} w={1.8} />
      <polyline points={poly(A, P, B)} fill="none" stroke={INK} strokeWidth="1.6" />
      <Ang v={A} p={B} q={P} r={36} d={54} s="23°" />
      <Ang v={B} p={A} q={P} r={18} d={hint ? 38 : 33} s={hint ? "67°" : "?"} c={hint ? INK : ACC} tc={HOT} size={15} bold />
      {hint && <Sq v={P} p={A} q={B} c={HOT} />}
      {hint && <T p={[P[0] - 9, P[1] + 28]} s="90°" c={HOT} />}
      <Dot p={O} c={ACC} />
      <T p={[O[0], O[1] + 18]} s="O" />
      <CP o={O} r={R} a={180} s="A" />
      <CP o={O} r={R} a={0} s="B" />
      <CP o={O} r={R} a={46} s="P" />
    </Fig>
  );
}

/** step7：優弧 AB の中心角 214°。P は劣弧（146°）の上。 */
function Major({ hint = false }: { hint?: boolean }) {
  const a = 163, b = 17, p = 72;
  const A = pol(O, R, a), B = pol(O, R, b), P = pol(O, R, p);
  return (
    <Fig
      h={262}
      label={hint ? "劣弧の上の点 P が見ているのは、下がわの大きい弧 AB。中心角は 214 度で、角 APB は 107 度" : "円 O の弦 AB。大きい弧の側の中心角は 214 度。P は小さい方の弧の上。角 APB は はてな"}
      caption={hint ? "P が見ているのは、下の大きい弧（214°）" : "P は小さい方の弧の上。∠APB は何度？"}
    >
      <Circ o={O} r={R} />
      {hint && <Arc o={O} r={R} a1={a} a2={b + 360} c={HOT} w={4.5} />}
      <L a={O} b={A} c={ACC} w={1.6} />
      <L a={O} b={B} c={ACC} w={1.6} />
      <polyline points={poly(A, P, B)} fill="none" stroke={INK} strokeWidth="1.6" />
      <Arc o={O} r={20} a1={a} a2={b + 360} c={hint ? HOT : ACC} w={1.5} />
      <T p={[O[0], O[1] + 38]} s="214°" c={hint ? HOT : INK} />
      <Ang v={P} p={A} q={B} r={18} d={hint ? 34 : 33} s={hint ? "107°" : "?"} c={hint ? HOT : INK} bold size={15} />
      <Dot p={O} c={ACC} />
      <T p={[O[0], O[1] - 8]} s="O" />
      <CP o={O} r={R} a={a} s="A" />
      <CP o={O} r={R} a={b} s="B" />
      <CP o={O} r={R} a={p} s="P" />
    </Fig>
  );
}

/** step8：弧 AB＝64°・BC＝94°・CD＝78°・DA＝124°。 */
function Chase({ hint = false }: { hint?: boolean }) {
  const o: Pt = [180, 136], r = 106;
  const a = 154, b = a + 64, c = b + 94, d = c + 78;
  const A = pol(o, r, a), B = pol(o, r, b), C = pol(o, r, c), D = pol(o, r, d);
  return (
    <Fig
      h={290}
      label={hint ? "弧 AB は 64 度、弧 BC は 94 度、弧 CD は 78 度。残る弧 DA は 124 度で、角 ACD は 62 度" : "円周上に A、B、C、D がこの順に並ぶ。角 ADB は 32 度、角 BAC は 47 度、角 CBD は 39 度。角 ACD は はてな"}
      caption={hint ? "一周 360° から 3 つの弧をひくと、赤い弧が残る" : "円周上に A、B、C、D の順。∠ACD は何度？"}
    >
      <Circ o={o} r={r} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={A} b={C} />
      <L a={B} b={D} />
      <Ang v={D} p={A} q={B} r={38} d={56} s="32°" />
      <Ang v={A} p={B} q={C} r={24} d={40} s="47°" />
      <Ang v={B} p={C} q={D} r={28} d={45} s="39°" />
      <Ang v={C} p={A} q={D} r={22} d={37} s={hint ? "62°" : "?"} c={hint ? HOT : ACC} bold size={15} />
      {hint && (
        <g>
          <Arc o={o} r={r} a1={a} a2={d} c={ACC} w={4} />
          <Arc o={o} r={r} a1={d - 360} a2={a} c={HOT} w={5} />
          <T p={at(o, r + 20, a + 32)} s="64°" c={ACC} bold />
          <T p={at(o, r + 13, b + 47)} s="94°" c={ACC} bold />
          <T p={at(o, r + 22, c + 39)} s="78°" c={ACC} bold />
          <T p={at(o, r + 12, (d - 360 + a) / 2)} s="124°" c={HOT} bold />
        </g>
      )}
      <CP o={o} r={r} a={a} s="A" />
      <CP o={o} r={r} a={b} s="B" />
      <CP o={o} r={r} a={c} s="C" />
      <CP o={o} r={r} a={d} s="D" />
    </Fig>
  );
}

/** step9：弦 AB を同じ側から 58° で見込む C・D。問題の図には円をかかない。 */
function Converse({ hint = false }: { hint?: boolean }) {
  const a = 212, b = 328, c = 122, d = 58;
  const A = pol(O, R, a), B = pol(O, R, b), C = pol(O, R, c), D = pol(O, R, d);
  return (
    <Fig
      h={hint ? 262 : 216}
      label={hint ? "C と D が、直線 AB の同じ側から AB を 58 度で見ている。4 点 A、B、C、D は同じ円の上にある" : "直線 AB の同じ側に 2 点 C と D。角 ADB は 58 度。角 ACB は はてな"}
      caption={hint ? "角が等しいときだけ、C も D も同じ円の上" : "∠ACB が何度なら、4 点は 1 つの円に乗る？"}
    >
      {hint && <Circ o={O} r={R} c={HOT} dash="6 4" w={1.8} />}
      <L a={A} b={B} c={ACC} w={2} />
      <polyline points={poly(A, C, B)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polyline points={poly(A, D, B)} fill="none" stroke={INK} strokeWidth="1.6" />
      <Ang v={C} p={A} q={B} r={20} d={hint ? 43 : 37} s={hint ? "58°" : "?"} c={hint ? HOT : ACC} bold size={15} />
      <Ang v={D} p={A} q={B} r={20} d={36} s="58°" c={hint ? HOT : INK} />
      <CP o={O} r={R} a={a} s="A" />
      <CP o={O} r={R} a={b} s="B" />
      <CP o={O} r={R} a={c} s="C" />
      <CP o={O} r={R} a={d} s="D" />
    </Fig>
  );
}

/** step10：外心 O、∠OBC＝32°（だから ∠BOC＝116°）。 */
function Outer({ hint = false }: { hint?: boolean }) {
  const a = 64, b = 212, c = 328;
  const A = pol(O, R, a), B = pol(O, R, b), C = pol(O, R, c);
  return (
    <Fig
      h={262}
      label={hint ? "三角形 OBC は OB と OC が等しい二等辺三角形で、底角は 32 度ずつ、角 BOC は 116 度。同じ弧 BC を見る角 BAC は 58 度" : "三角形 ABC の外心 O。OA、OB、OC は等しい。角 OBC は 32 度。角 BAC は はてな"}
      caption={hint ? "二等辺三角形 OBC → 中心角 → 円周角" : "OA ＝ OB ＝ OC。∠BAC は何度？"}
    >
      <Circ o={O} r={R} />
      {hint && <polygon points={poly(O, B, C)} fill="color-mix(in oklch, var(--accent) 16%, transparent)" stroke="none" />}
      {hint && <Arc o={O} r={R} a1={b} a2={c} c={HOT} w={4.5} />}
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.7" />
      {[A, B, C].map((p, i) => (
        <g key={i}>
          <L a={O} b={p} c={ACC} w={1.5} />
          <Tick a={O} b={p} c={ACC} />
        </g>
      ))}
      <Ang v={B} p={C} q={O} r={32} d={49} s="32°" size={12} />
      {hint && <Ang v={C} p={B} q={O} r={32} d={49} s="32°" size={12} />}
      {hint && <Ang v={O} p={B} q={C} r={14} d={27} s="116°" c={HOT} />}
      <Ang v={A} p={B} q={C} r={24} d={hint ? 52 : 40} turn={hint ? 12 : 9} s={hint ? "58°" : "?"} c={hint ? HOT : INK} bold size={15} />
      <Dot p={O} c={ACC} />
      <T p={[O[0] + 13, O[1] - 1]} s="O" />
      <CP o={O} r={R} a={a} s="A" />
      <CP o={O} r={R} a={b} s="B" />
      <CP o={O} r={R} a={c} s="C" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_geo_inscribed_01_1>>": () => <Central arc={96} p={90} given="O" label="円 O の周上に A、B、P。中心角 AOB は 96 度。円周角 APB は はてな" caption="中心角 96°。同じ弧を P から見ると？" />,
  "<<HGS_geo_inscribed_01_9>>": () => <Converse />,
  "<<HGS_geo_inscribed_01_2>>": () => <Central arc={58} p={104} given="O" label="円 O の周上に A、B、P。中心角 AOB は 58 度。円周角 APB は はてな" caption="中心角 58°。円周角 ∠APB は？" />,
  "<<HGS_geo_inscribed_01_3>>": () => <Central arc={78} p={76} given="P" label="円 O の周上に A、B、P。円周角 APB は 39 度。中心角 AOB は はてな" caption="円周角 39°。中心角 ∠AOB は？" />,
  "<<HGS_geo_inscribed_01_4>>": () => <Two />,
  "<<HGS_geo_inscribed_01_6>>": () => <Dia />,
  "<<HGS_geo_inscribed_01_7>>": () => <Major />,
  "<<HGS_geo_inscribed_01_8>>": () => <Chase />,
  "<<HGS_geo_inscribed_01_10>>": () => <Outer />,
  "<<HGH_geo_inscribed_01_1>>": () => <Central arc={96} p={90} given="O" hint label="中心 O と円周の点 P が、同じ弧 AB を見ている。中心角は 96 度、円周角は 48 度" caption="O も P も、同じ赤い弧を見ている" />,
  "<<HGH_geo_inscribed_01_2>>": () => <Central arc={58} p={104} given="O" hint label="中心 O と円周の点 P が、同じ弧 AB を見ている。中心角は 58 度、円周角は 29 度" caption="同じ赤い弧。円周角は中心角の半分" />,
  "<<HGH_geo_inscribed_01_3>>": () => <Central arc={78} p={76} given="P" hint label="中心 O と円周の点 P が、同じ弧 AB を見ている。円周角は 39 度、中心角は 78 度" caption="同じ赤い弧。中心角は円周角の 2 倍" />,
  "<<HGH_geo_inscribed_01_4>>": () => <Two hint />,
  "<<HGH_geo_inscribed_01_5>>": () => <H5 />,
  "<<HGH_geo_inscribed_01_6>>": () => <Dia hint />,
  "<<HGH_geo_inscribed_01_7>>": () => <Major hint />,
  "<<HGH_geo_inscribed_01_8>>": () => <Chase hint />,
  "<<HGH_geo_inscribed_01_9>>": () => <Converse hint />,
  "<<HGH_geo_inscribed_01_10>>": () => <Outer hint />,
};
