/** 複素数平面 系列5「極形式とかけ算・割り算」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の長さと角から計算する。
 *  上の部品（CAxes・Arw・Turn・onCircle）は、系列6〜8（high_cpx_demoivre・nthroot・rotate）でも使う。 */

import type { ReactElement } from "react";
import { ACC, Dot, Fig, HOT, Head, INK, L, MUTED, Sq, T, pol, rad, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/** 長さ r・角 a（度）の複素数の、画面の点。 */
export const onCircle = (g: Plane, r: number, a: number): Pt => at(g, r * Math.cos(rad(a)), r * Math.sin(rad(a)));

/** 実軸・虚軸・O。 */
export function CAxes({ g, o = [-9, 15] }: { g: Plane; o?: Pt }) {
  const xe = at(g, g.x[1], 0);
  const ye = at(g, 0, g.y[1]);
  return (
    <g>
      <L a={at(g, g.x[0], 0)} b={xe} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={ye} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      <T p={[xe[0] + 2, xe[1] - 8]} s="実軸" c={MUTED} size={12} anchor="end" />
      <T p={[ye[0] + 8, ye[1] + 9]} s="虚軸" c={MUTED} size={12} anchor="start" />
      <T p={[g.o[0] + o[0], g.o[1] + o[1]]} s="O" size={13} />
    </g>
  );
}
/** a→b の矢印。 */
export function Arw({ a, b, c = INK, w = 1.8, dash }: { a: Pt; b: Pt; c?: string; w?: number; dash?: string }) {
  const u = unit(a, b);
  const s = 6 + w;
  return (
    <g>
      <L a={a} b={[b[0] - u[0] * s * 0.7, b[1] - u[1] * s * 0.7]} c={c} w={w} dash={dash} />
      <Head from={a} to={b} c={c} s={s} />
    </g>
  );
}
/** 角 a1 から a2 まで回る弧の矢印（a2 < a1 なら時計回り、360° を超えてもよい）。r2 を渡すと、半径が r から r2 へ変わるうずまき。 */
export function Turn({ o, r, r2 = r, a1, a2, c = INK, w = 1.8, head = true, dash }: { o: Pt; r: number; r2?: number; a1: number; a2: number; c?: string; w?: number; head?: boolean; dash?: string }) {
  const n = Math.max(12, Math.ceil(Math.abs(a2 - a1) / 3));
  const s = 6 + w;
  // 矢じりは弧の終わりの向きに合わせ、線は矢じりの根もとで止める
  const back = head ? ((s * 0.7) / r2) * (180 / Math.PI) * Math.sign(a2 - a1) : 0;
  const p = (t: number, end: number): Pt => pol(o, r + (r2 - r) * t, a1 + (end - a1) * t);
  const pts = Array.from({ length: n + 1 }, (_, i) => p(i / n, a2 - back).map((v) => v.toFixed(2)).join(","));
  const tip = pol(o, r2, a2);
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} />
      {head && <Head from={pol(o, r2, a2 - back * 1.4)} to={tip} c={c} s={s} />}
    </g>
  );
}
/** 中心 o から角 a の向きに r 離れた所を中心にした文字。 */
export const Lab = ({ o, r, a, s, c = INK, size = 14, bold = false }: { o: Pt; r: number; a: number; s: string; c?: string; size?: number; bold?: boolean }) => {
  const p = pol(o, r, a);
  return <T p={[p[0], p[1] + 5]} s={s} c={c} size={size} bold={bold} />;
};

/* ---- step1：5√3 + 5i の絶対値（もとの図と同じ向き・30°） ---- */
const g1: Plane = { o: [78, 162], s: 23, x: [-1.6, 11.6], y: [-0.9, 6.2] };
function H1() {
  const z = at(g1, 5 * Math.sqrt(3), 5);
  const k = at(g1, 5 * Math.sqrt(3), 0);
  return (
    <Fig h={216} label="原点から 5√3 足す 5i までの線分は、横 5√3、縦 5 の直角三角形の斜辺で、長さは 10" caption="斜辺が、原点からの距離 10">
      <CAxes g={g1} />
      <L a={z} b={k} dash="5 4" w={1.4} />
      <L a={g1.o} b={k} w={2} />
      <Sq v={k} p={z} q={g1.o} />
      <L a={g1.o} b={z} c={HOT} w={3} />
      <Dot p={z} />
      <T p={[z[0] - 4, z[1] - 11]} s="z ＝ 5√3 ＋ 5i" />
      <T p={[(g1.o[0] + k[0]) / 2, k[1] + 18]} s="5√3" />
      <T p={[k[0] + 9, (z[1] + k[1]) / 2 + 5]} s="5" anchor="start" />
      <T p={[(g1.o[0] + z[0]) / 2 - 12, (g1.o[1] + z[1]) / 2 - 10]} s="10" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step2：−3 − 3i の偏角 ---- */
const g2: Plane = { o: [196, 92], s: 32, x: [-4.6, 3.6], y: [-3.8, 2.4] };
function H2() {
  const w = at(g2, -3, -3);
  const k = at(g2, -3, 0);
  return (
    <Fig h={246} label="マイナス 3 マイナス 3i は、横も縦もマイナス 3。実軸の正の向きから、180° とあと 45° 回った 225° の向きにある" caption="180° と、あと 45°">
      <CAxes g={g2} o={[11, 16]} />
      <L a={k} b={w} dash="5 4" w={1.4} />
      <Sq v={k} p={w} q={g2.o} />
      <L a={g2.o} b={w} w={2} />
      <Turn o={g2.o} r={38} a1={0} a2={225} c={HOT} w={2.6} />
      <Dot p={w} />
      <T p={[w[0] + 6, w[1] + 20]} s="w ＝ −3 − 3i" />
      <T p={[k[0] + 32, k[1] - 7]} s="−3" />
      <T p={[k[0] - 8, (k[1] + w[1]) / 2 + 5]} s="−3" anchor="end" />
      <Lab o={g2.o} r={57} a={200} s="45°" size={13} />
      <Lab o={g2.o} r={62} a={42} s="225°" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step3：5(cos300° ＋ i sin300°) の実部 ---- */
const g3: Plane = { o: [92, 62], s: 32, x: [-2.4, 5.8], y: [-4.8, 1.5] };
function H3() {
  const z = onCircle(g3, 5, 300);
  const k = at(g3, 2.5, 0);
  return (
    <Fig h={250} label="長さ 5、角 300° の点 z。z から実軸に下ろした足までの横の長さ 2 分の 5 が実部" caption="長さ 5 の矢印の、横のぶんが実部">
      <CAxes g={g3} />
      <L a={z} b={k} dash="5 4" w={1.4} />
      <Sq v={k} p={z} q={g3.o} />
      <Turn o={g3.o} r={24} a1={0} a2={300} w={1.4} />
      <Arw a={g3.o} b={z} w={2.2} />
      <L a={g3.o} b={k} c={HOT} w={4} />
      <Dot p={z} />
      <T p={[z[0] + 9, z[1] + 5]} s="z" anchor="start" />
      <T p={[(g3.o[0] + z[0]) / 2 - 12, (g3.o[1] + z[1]) / 2 + 12]} s="5" />
      <Lab o={g3.o} r={44} a={165} s="300°" />
      <T p={[k[0] + 9, k[1] + 26]} s="5 cos300° ＝ 5/2" c={HOT} bold size={15} anchor="start" />
    </Fig>
  );
}

/* ---- step4：絶対値 15・偏角 330° の虚部 ---- */
const g4: Plane = { o: [84, 74], s: 13.6, x: [-4.4, 18.8], y: [-9, 3.6] };
function H4() {
  const z = onCircle(g4, 15, 330);
  const k = at(g4, 15 * Math.cos(rad(330)), 0);
  return (
    <Fig h={226} label="長さ 15、角 330° の点。実軸から下へ 2 分の 15 だけ下がっているので、虚部はマイナス 2 分の 15" caption="長さ 15 の矢印の、縦のぶんが虚部">
      <CAxes g={g4} />
      <Turn o={g4.o} r={24} a1={0} a2={330} w={1.4} />
      <Arw a={g4.o} b={z} w={2.2} />
      <L a={k} b={z} c={HOT} w={4} />
      <Sq v={k} p={z} q={g4.o} />
      <Dot p={z} />
      <T p={[(g4.o[0] + z[0]) / 2 - 8, (g4.o[1] + z[1]) / 2 + 18]} s="15" />
      <Lab o={g4.o} r={46} a={155} s="330°" />
      <T p={[k[0] + 9, (k[1] + z[1]) / 2 + 6]} s="−15/2" c={HOT} bold size={16} anchor="start" />
    </Fig>
  );
}

/* ---- step5：長さ 3・40° と 長さ 4・95° の積 ---- */
const g5s: Plane = { o: [172, 158], s: 30, x: [-3.4, 4.8], y: [-0.7, 4.9] };
function S5() {
  const a = onCircle(g5s, 3, 40);
  const b = onCircle(g5s, 4, 95);
  return (
    <Fig h={208} label="原点から出る 2 本の矢印。z1 は長さ 3 で角 40°、z2 は長さ 4 で角 95°" caption="積 z₁z₂ は、どちらを向く？">
      <CAxes g={g5s} />
      <Turn o={g5s.o} r={46} a1={0} a2={40} c={ACC} w={1.6} />
      <Turn o={g5s.o} r={26} a1={0} a2={95} c={ACC} w={1.6} />
      <Arw a={g5s.o} b={a} w={2.2} />
      <Arw a={g5s.o} b={b} w={2.2} />
      <T p={[a[0] + 8, a[1] + 1]} s="z₁（長さ 3）" anchor="start" />
      <T p={[b[0] - 8, b[1] + 8]} s="z₂（長さ 4）" anchor="end" />
      <Lab o={g5s.o} r={64} a={17} s="40°" c={ACC} />
      <Lab o={g5s.o} r={42} a={66} s="95°" c={ACC} />
    </Fig>
  );
}
const g5: Plane = { o: [196, 164], s: 13, x: [-12, 10.8], y: [-1.2, 11.2] };
function H5() {
  const a = onCircle(g5, 3, 40);
  const b = onCircle(g5, 4, 95);
  const p = onCircle(g5, 12, 135);
  return (
    <Fig h={214} label="長さ 3 で角 40° の z1 と、長さ 4 で角 95° の z2。z2 の向きからさらに 40° 回った 135° の向きに、長さ 12 の積がある" caption="95° の向きから、もう 40° 回す">
      <CAxes g={g5} />
      <L a={g5.o} b={pol(g5.o, 100, 95)} c={MUTED} w={1.2} dash="4 4" />
      <Turn o={g5.o} r={26} a1={0} a2={40} w={1.4} />
      <Turn o={g5.o} r={74} a1={0} a2={95} w={1.4} />
      <Arw a={g5.o} b={p} c={HOT} w={2.6} />
      <Turn o={g5.o} r={74} a1={95} a2={135} c={HOT} w={2.8} />
      <Arw a={g5.o} b={a} w={2.2} />
      <Arw a={g5.o} b={b} w={2.2} />
      <T p={[a[0] + 5, a[1] - 3]} s="z₁" anchor="start" />
      <T p={[b[0] + 7, b[1] + 6]} s="z₂" anchor="start" />
      <Lab o={g5.o} r={44} a={15} s="40°" size={13} />
      <Lab o={g5.o} r={92} a={40} s="95°" />
      <Lab o={g5.o} r={90} a={113} s="40°" c={HOT} bold />
      <T p={[p[0] - 2, p[1] - 9]} s="z₁z₂" c={HOT} bold />
      <T p={[p[0] + 40, p[1] + 68]} s="12" c={HOT} anchor="end" />
      <T p={[278, 40]} s="40° ＋ 95°" c={HOT} size={15} />
      <T p={[278, 62]} s="＝ 135°" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step6：長さ 6・230° ÷ 長さ 2・75° ---- */
const g6: Plane = { o: [196, 122], s: 22, x: [-6.4, 6.4], y: [-5.2, 4.9] };
function H6() {
  const a = onCircle(g6, 6, 230);
  const b = onCircle(g6, 2, 75);
  const q = onCircle(g6, 3, 155);
  return (
    <Fig h={262} label="長さ 6 で角 230° の z3 から、z4 の角 75° のぶんだけもどると、155° の向きになる。商の長さは 3" caption="230° から、75° ぶんもどす">
      <CAxes g={g6} o={[12, 16]} />
      <Turn o={g6.o} r={24} a1={0} a2={75} w={1.4} />
      <Turn o={g6.o} r={80} a1={0} a2={230} w={1.4} />
      <L a={q} b={pol(g6.o, 100, 155)} c={MUTED} w={1.2} dash="4 4" />
      <Arw a={g6.o} b={a} w={2.2} />
      <Arw a={g6.o} b={b} w={2.2} />
      <Turn o={g6.o} r={92} a1={230} a2={155} c={HOT} w={2.8} />
      <Arw a={g6.o} b={q} c={HOT} w={2.8} />
      <T p={[a[0] + 10, a[1] + 6]} s="z₃" anchor="start" />
      <T p={[b[0] + 6, b[1] + 1]} s="z₄" anchor="start" />
      <Lab o={g6.o} r={44} a={24} s="75°" size={13} />
      <Lab o={g6.o} r={101} a={38} s="230°" />
      <Lab o={g6.o} r={116} a={196} s="−75°" c={HOT} bold />
      <T p={[q[0] + 18, q[1] - 14]} s="z₃/z₄" c={HOT} bold size={13} />
      <T p={[298, 200]} s="230° − 75°" c={HOT} size={15} />
      <T p={[298, 222]} s="＝ 155°" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step7：長さ 7・310° ÷ 長さ 4・100° ---- */
const g7: Plane = { o: [176, 112], s: 21, x: [-5, 8], y: [-5.8, 4.8] };
function H7() {
  const a = onCircle(g7, 7, 310);
  const b = onCircle(g7, 4, 100);
  const q = onCircle(g7, 7 / 4, 210);
  return (
    <Fig h={262} label="長さ 7 で角 310° の z5、長さ 4 で角 100° の z6。商は角 210° の向きで、長さは 4 分の 7" caption="角は引き算、長さは 7 ÷ 4">
      <CAxes g={g7} o={[12, -6]} />
      <Arw a={g7.o} b={a} w={2.2} />
      <Arw a={g7.o} b={b} w={2.2} />
      <Arw a={g7.o} b={q} c={HOT} w={3.4} />
      <T p={[a[0] + 9, a[1] + 4]} s="z₅" anchor="start" />
      <T p={[b[0] - 8, b[1] + 4]} s="z₆" anchor="end" />
      <T p={[(g7.o[0] + a[0]) / 2 + 10, (g7.o[1] + a[1]) / 2]} s="長さ 7（310°）" anchor="start" />
      <T p={[(g7.o[0] + b[0]) / 2 - 8, (g7.o[1] + b[1]) / 2 + 4]} s="長さ 4（100°）" anchor="end" />
      <T p={[q[0] - 6, q[1] + 16]} s="長さ 7/4（210°）" c={HOT} bold anchor="end" />
    </Fig>
  );
}

/* ---- step8：110° に何度を足すと 45° の向き？ ---- */
const g8: Plane = { o: [178, 136], s: 20, x: [-6.4, 7.6], y: [-5, 6.2] };
function H8() {
  const a = onCircle(g8, 5, 110);
  return (
    <Fig h={272} label="z7 は長さ 5 で角 110°。そこから左回りに 295° 回ると、積の向き 45° に着く。右回りに 65° もどるのと同じ" caption="65° もどる ＝ 左回りに 295°">
      <CAxes g={g8} />
      <L a={g8.o} b={pol(g8.o, 108, 45)} c={ACC} w={1.8} dash="6 4" />
      <Turn o={g8.o} r={26} a1={0} a2={110} w={1.4} />
      <Arw a={g8.o} b={a} w={2.2} />
      <Turn o={g8.o} r={80} a1={110} a2={45} w={1.4} dash="4 3" />
      <Turn o={g8.o} r={62} a1={110} a2={405} c={HOT} w={2.8} />
      <T p={[a[0] - 6, a[1] - 5]} s="z₇" />
      <Lab o={g8.o} r={44} a={21} s="110°" size={12} />
      <T p={[pol(g8.o, 108, 45)[0] + 6, pol(g8.o, 108, 45)[1] + 3]} s="z₇w（45°）" c={ACC} anchor="start" size={13} />
      <Lab o={g8.o} r={93} a={66} s="−65°" />
      <Lab o={g8.o} r={90} a={212} s="295°" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step10：(−6 + 6i)(2 + 2√3 i) ---- */
const g10: Plane = { o: [248, 84], s: 6.4, x: [-37, 15], y: [-12, 11.6] };
function H10() {
  const p = at(g10, -12 - 12 * Math.sqrt(3), 12 - 12 * Math.sqrt(3));
  const k = at(g10, -12 - 12 * Math.sqrt(3), 0);
  const a = at(g10, -6, 6);
  const b = at(g10, 2, 2 * Math.sqrt(3));
  return (
    <Fig h={218} label="αβ は長さ 24√2、角 195° の点。同じ点の実部はマイナス 12 マイナス 12√3。長さとこの横のぶんの比が cos195°" caption="cosθ ＝（赤い横）÷（矢印の長さ）">
      <CAxes g={g10} o={[11, 16]} />
      <L a={k} b={p} dash="4 4" w={1.4} />
      <Arw a={g10.o} b={p} w={2.4} />
      <L a={g10.o} b={k} c={HOT} w={4} />
      <Turn o={g10.o} r={27} a1={0} a2={195} c={ACC} w={1.6} />
      <Arw a={g10.o} b={a} w={1.8} />
      <Arw a={g10.o} b={b} w={1.8} />
      <Dot p={p} />
      <T p={[a[0] - 7, a[1] + 1]} s="α（135°）" anchor="end" size={13} />
      <T p={[b[0] + 7, b[1] - 1]} s="β（60°）" anchor="start" size={13} />
      <T p={[g10.o[0] + 30, g10.o[1] + 22]} s="θ ＝ 195°" c={ACC} anchor="start" />
      <T p={[p[0] - 2, p[1] + 20]} s="αβ" />
      <T p={[(p[0] + g10.o[0]) / 2 + 12, (p[1] + g10.o[1]) / 2 + 22]} s="24√2" />
      <T p={[k[0] + 4, k[1] - 10]} s="−12 − 12√3" c={HOT} bold size={15} anchor="start" />
      <T p={[180, 184]} s="cos195° ＝ −（√6 ＋ √2）/4" c={HOT} bold size={16} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cpx_polar_01_5>>": S5,
  "<<HGH_math3_cpx_polar_01_1>>": H1,
  "<<HGH_math3_cpx_polar_01_2>>": H2,
  "<<HGH_math3_cpx_polar_01_3>>": H3,
  "<<HGH_math3_cpx_polar_01_4>>": H4,
  "<<HGH_math3_cpx_polar_01_5>>": H5,
  "<<HGH_math3_cpx_polar_01_6>>": H6,
  "<<HGH_math3_cpx_polar_01_7>>": H7,
  "<<HGH_math3_cpx_polar_01_8>>": H8,
  "<<HGH_math3_cpx_polar_01_10>>": H10,
};
