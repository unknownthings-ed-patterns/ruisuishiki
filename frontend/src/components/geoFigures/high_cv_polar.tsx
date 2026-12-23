/** 高校・いろいろな曲線「極座標」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, Head, INK, L, MUTED, Sq, T, pol, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; x: number; y: number; dx?: number; dy?: number };
/** 座標 (x, y) の点から画面で (dx, dy) ずらした所に置く文字。 */
const Lb = ({ g, x, y, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, x, y)[0] + dx, at(g, x, y)[1] + dy]} {...r} />;
/** 座標で両端を決める線分。 */
const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
const P = ({ g, p, c }: { g: Plane; p: Pt; c?: string }) => <Dot p={at(g, ...p)} c={c} />;
/** 極座標 (r, a 度) の点の直交座標。 */
const pc = (r: number, a: number): Pt => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
/** 極 O のまわりの角 a1→a2（度）の弧。先に矢じりが付く。r は画面の px。 */
function Ang({ g, r, a1 = 0, a2, c = ACC, w = 1.6 }: { g: Plane; r: number; a1?: number; a2: number; c?: string; w?: number }) {
  return (
    <g>
      <Arc o={g.o} r={r} a1={a1} a2={a2} c={c} w={w} />
      <Head from={pol(g.o, r, a2 - (6 / r) * 57.3)} to={pol(g.o, r, a2)} c={c} s={6} />
    </g>
  );
}
/** 極から角 a の向きに画面で r px の所に置く文字。 */
const At = ({ g, r, a, ...o }: Omit<ComponentProps<typeof T>, "p"> & { g: Plane; r: number; a: number }) => <T p={[pol(g.o, r, a)[0], pol(g.o, r, a)[1] + 5]} {...o} />;
/** 始線（極から x 軸の正の向き）を太くかき足す。 */
const Ray0 = ({ g }: { g: Plane }) => (
  <g>
    <L a={g.o} b={at(g, g.x[1], 0)} w={2} />
    <Lb g={g} x={g.x[1]} y={0} dx={-20} dy={18} s="始線" size={12} />
  </g>
);

const R3 = Math.sqrt(3);

/* ---------- 問題の図 ---------- */

const G1: Plane = { o: [226, 142], s: 31, x: [-6.6, 3.7], y: [-0.9, 4] };
const P1 = pc(6, 150);
function S1() {
  const g = G1;
  return (
    <Fig h={194} label="極 O から右へ始線。始線から角 5π/6 だけ回った向きに、O から 6 進んだ点 P" caption="P の x 座標は、r と θ でどう書ける？">
      <L a={g.o} b={at(g, 3.7, 0)} w={2} />
      <Lb g={g} x={3.7} y={0} dx={-20} dy={18} s="始線" size={12} />
      <Sg g={g} a={[0, 0]} b={P1} c={ACC} w={2.2} />
      <Ang g={g} r={30} a2={150} />
      <At g={g} r={48} a={66} s="5π/6" c={ACC} />
      <Lb g={g} x={P1[0] / 2} y={P1[1] / 2} dx={-4} dy={20} s="6" c={ACC} size={15} />
      <P g={g} p={[0, 0]} />
      <P g={g} p={P1} />
      <Lb g={g} x={P1[0]} y={P1[1]} dy={-10} s="P" />
      <Lb g={g} x={0} y={0} dx={-4} dy={20} s="O" />
    </Fig>
  );
}

const G8: Plane = { o: [160, 182], s: 20, x: [-8, 8.4], y: [-1, 8] };
const A8 = pc(6, 15), B8 = pc(10, 135);
function Base8() {
  const g = G8;
  return (
    <g>
      <polygon points={poly(g.o, at(g, ...A8), at(g, ...B8))} fill="color-mix(in oklch, var(--accent) 14%, transparent)" stroke={INK} strokeWidth={1.8} />
      <P g={g} p={A8} />
      <P g={g} p={B8} />
      <Lb g={g} x={A8[0] / 2} y={A8[1] / 2} dx={16} dy={-10} s="6" size={15} />
      <Lb g={g} x={B8[0] / 2} y={B8[1] / 2} dx={-14} dy={12} s="10" size={15} />
      <Lb g={g} x={A8[0]} y={A8[1]} dx={-2} dy={-8} s="A(6, π/12)" size={13} anchor="start" />
      <Lb g={g} x={B8[0]} y={B8[1]} dx={8} dy={-6} s="B(10, 3π/4)" size={13} anchor="start" />
    </g>
  );
}
function S8() {
  const g = G8;
  return (
    <Fig h={232} label="極 O と始線。始線から π/12 の向きに 6 進んだ点 A、3π/4 の向きに 10 進んだ点 B。三角形 OAB の面積は「?」" caption="三角形 OAB の面積は？">
      <Base8 />
      <Ray0 g={g} />
      <Ang g={g} r={24} a2={135} />
      <At g={g} r={42} a={82} s="3π/4" c={ACC} size={13} />
      <Ang g={g} r={84} a2={15} />
      <At g={g} r={106} a={7} s="π/12" c={ACC} size={13} />
      <P g={g} p={[0, 0]} />
      <Lb g={g} x={0} y={0} dx={-4} dy={20} s="O" />
      <Lb g={g} x={-2.2} y={3.4} s="?" c={ACC} size={16} bold />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  const g = G1, h: Pt = [P1[0], 0];
  return (
    <Fig h={204} label="極座標 (6, 5π/6) の点 P から x 軸に垂線を下ろした直角三角形。赤い横の長さが x 座標で、x ＝ 6 cos(5π/6) ＝ −3√3。高さは 3" caption="x 座標は、6 の線を x 軸に下ろした影">
      <Axes g={g} />
      <Sg g={g} a={h} b={P1} c={ACC} w={2} />
      <Sq v={at(g, ...h)} p={at(g, ...P1)} q={g.o} c={ACC} />
      <Sg g={g} a={[0, 0]} b={P1} w={2} />
      <Ang g={g} r={30} a2={150} />
      <At g={g} r={52} a={58} s="5π/6" c={ACC} />
      <Sg g={g} a={[0, 0]} b={h} c={HOT} w={3.4} />
      <Lb g={g} x={P1[0] / 2} y={0} dy={20} s="x ＝ −3√3" c={HOT} size={15} bold />
      <Lb g={g} x={P1[0] / 2} y={P1[1] / 2} dx={4} dy={-10} s="6" size={15} />
      <Lb g={g} x={h[0]} y={1.5} dx={-10} dy={5} s="3" c={ACC} />
      <P g={g} p={P1} />
      <Lb g={g} x={P1[0]} y={P1[1]} dx={-8} dy={-10} s="P(6, 5π/6)" size={13} anchor="start" />
    </Fig>
  );
}

function H2() {
  const g: Plane = { o: [96, 66], s: 24, x: [-2.8, 9.5], y: [-6.6, 2.2] }, p = pc(8, 315), h: Pt = [p[0], 0];
  return (
    <Fig h={256} label="極座標 (8, 7π/4) の点 P。第 4 象限にあり、x 軸から下へ赤い線で 4√2。y ＝ −4√2" caption="7π/4 の向きは x 軸より下 → y は負">
      <Axes g={g} />
      <Sg g={g} a={[0, 0]} b={h} c={ACC} w={2} />
      <Sq v={at(g, ...h)} p={at(g, ...p)} q={g.o} c={ACC} />
      <Sg g={g} a={[0, 0]} b={p} w={2} />
      <Ang g={g} r={28} a2={315} />
      <At g={g} r={48} a={140} s="7π/4" c={ACC} />
      <Sg g={g} a={h} b={p} c={HOT} w={3.4} />
      <Lb g={g} x={p[0]} y={p[1] / 2} dx={9} dy={5} s="y ＝ −4√2" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={-10} dy={12} s="8" size={15} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={9} dy={8} s="P(8, 7π/4)" size={13} anchor="start" />
    </Fig>
  );
}

function H3() {
  const g: Plane = { o: [226, 126], s: 42, x: [-4.4, 2.6], y: [-0.8, 2.7] }, p: Pt = [-2 * R3, 2], h: Pt = [p[0], 0];
  return (
    <Fig h={190} label="直交座標 (−2√3, 2) の点と O を結ぶ赤い線が r。横 2√3、縦 2 の直角三角形の斜辺で、r ＝ 4" caption="r は、横 2√3・縦 2 の直角三角形の斜辺">
      <Axes g={g} />
      <Sg g={g} a={[0, 0]} b={h} c={ACC} w={2} />
      <Sg g={g} a={h} b={p} c={ACC} w={2} />
      <Sq v={at(g, ...h)} p={at(g, ...p)} q={g.o} c={ACC} />
      <Sg g={g} a={[0, 0]} b={p} c={HOT} w={3.2} />
      <Lb g={g} x={p[0] / 2} y={1} dx={10} dy={-12} s="r ＝ 4" c={HOT} size={16} bold />
      <Lb g={g} x={p[0] / 2} y={0} dy={18} s="2√3" c={ACC} />
      <Lb g={g} x={p[0]} y={1} dx={-11} dy={5} s="2" c={ACC} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dy={-10} s="(−2√3, 2)" size={13} />
    </Fig>
  );
}

function H4() {
  const g: Plane = { o: [136, 66], s: 31, x: [-2.8, 5.6], y: [-5.6, 1.8] }, p: Pt = [3, -3 * R3], h: Pt = [3, 0];
  return (
    <Fig h={272} label="直交座標 (3, −3√3) の点は第 4 象限にある。O からの距離は 6。始線からそこまで回った赤い角が θ ＝ 5π/3" caption="点は第 4 象限 → 角は 5π/3">
      <Axes g={g} />
      <Sg g={g} a={[0, 0]} b={h} c={ACC} w={2} />
      <Sg g={g} a={h} b={p} c={ACC} w={2} />
      <Sq v={at(g, ...h)} p={at(g, ...p)} q={g.o} c={ACC} />
      <Sg g={g} a={[0, 0]} b={p} w={2} />
      <Ang g={g} r={28} a2={300} c={HOT} w={2.6} />
      <At g={g} r={66} a={146} s="θ ＝ 5π/3" c={HOT} size={15} bold />
      <Lb g={g} x={1.9} y={0} dy={-8} s="3" c={ACC} />
      <Lb g={g} x={3} y={p[1] / 2} dx={8} dy={5} s="3√3" c={ACC} anchor="start" />
      <Lb g={g} x={1.5} y={p[1] / 2} dx={-12} dy={10} s="6" size={15} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={9} dy={6} s="(3, −3√3)" size={13} anchor="start" />
    </Fig>
  );
}

function H5() {
  const g: Plane = { o: [180, 122], s: 18, x: [-8, 8.6], y: [-5.8, 5.8] }, w = pc(6, 60), p = pc(6, 240);
  return (
    <Fig h={260} label="π/3 の向きと反対の向きへ、赤い線で 6 進んだ点。始線からの角は 4π/3。(6, π/3) は反対側の別の点" caption="反対の向きは、角に π を足した向き">
      <L a={g.o} b={at(g, 8.6, 0)} w={2} />
      <Lb g={g} x={8.6} y={0} dx={-20} dy={18} s="始線" size={12} />
      <Sg g={g} a={[0, 0]} b={w} c={MUTED} w={1.8} dash="5 4" />
      <circle cx={at(g, ...w)[0]} cy={at(g, ...w)[1]} r={3.6} fill="none" stroke={MUTED} strokeWidth={1.6} />
      <Lb g={g} x={w[0]} y={w[1]} dx={10} dy={2} s="(6, π/3) は別の点" c={MUTED} size={13} anchor="start" />
      <Ang g={g} r={24} a2={60} />
      <At g={g} r={58} a={22} s="π/3" c={ACC} />
      <Sg g={g} a={[0, 0]} b={p} c={HOT} w={3.2} />
      <Ang g={g} r={36} a2={240} c={HOT} w={2.4} />
      <At g={g} r={60} a={152} s="4π/3" c={HOT} size={16} bold />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={12} dy={14} s="6" c={HOT} size={16} bold />
      <P g={g} p={[0, 0]} />
      <Lb g={g} x={0} y={0} dx={12} dy={18} s="O" />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={-10} dy={-2} s="(−6, π/3)" size={13} anchor="end" />
      <Lb g={g} x={p[0]} y={p[1]} dx={-10} dy={16} s="＝ (6, 4π/3)" c={HOT} bold anchor="end" />
    </Fig>
  );
}

/** 角 a1→a2（度）を、半径を r1→r2 px に変えながら回る線（1 周をこえる角をかくため）。 */
function Turn({ g, a1, a2, r1, r2, c, w }: { g: Plane; a1: number; a2: number; r1: number; r2: number; c: string; w: number }) {
  const q = Array.from({ length: 73 }, (_, i) => pol(g.o, r1 + ((r2 - r1) * i) / 72, a1 + ((a2 - a1) * i) / 72));
  return (
    <g>
      <polyline points={poly(...q)} fill="none" stroke={c} strokeWidth={w} />
      <Head from={pol(g.o, r2, a2 - (7 / r2) * 57.3)} to={q[72]} c={c} />
    </g>
  );
}
function H6() {
  const g: Plane = { o: [212, 116], s: 31, x: [-5, 4], y: [-2, 3] }, p = pc(5, 150);
  return (
    <Fig h={208} label="始線から 1 周 2π 回ってもどり、さらに赤い角 5π/6 だけ回った向きに 5 進んだ点" caption="17π/6 は、1 周 2π と、あと 5π/6">
      <L a={g.o} b={at(g, 4, 0)} w={2} />
      <Lb g={g} x={4} y={0} dx={-20} dy={18} s="始線" size={12} />
      <Sg g={g} a={[0, 0]} b={p} w={2} />
      <Turn g={g} a1={0} a2={360} r1={18} r2={36} c={ACC} w={1.8} />
      <Turn g={g} a1={360} a2={510} r1={42} r2={50} c={HOT} w={2.8} />
      <Lb g={g} x={0} y={0} dy={54} s="1 周 2π" c={ACC} />
      <At g={g} r={70} a={62} s="5π/6" c={HOT} size={16} bold />
      <Lb g={g} x={p[0] * 0.7} y={p[1] * 0.7} dx={-4} dy={20} s="5" size={15} />
      <P g={g} p={[0, 0]} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={-14} dy={-10} s="(5, 17π/6) ＝ (5, 5π/6)" size={13} anchor="start" />
    </Fig>
  );
}

function H7() {
  const g: Plane = { o: [130, 216], s: 31, x: [-2.6, 5.6], y: [-0.8, 6.2] }, a = pc(4, 45), b = pc(6, 105);
  return (
    <Fig h={262} label="O から π/4 の向きに 4 の点 A、7π/12 の向きに 6 の点 B。角 AOB は π/3。赤い辺 AB は 2√7" caption="2 辺 4・6 と、その間の角 π/3 の三角形">
      <Ray0 g={g} />
      <Sg g={g} a={[0, 0]} b={a} w={2} />
      <Sg g={g} a={[0, 0]} b={b} w={2} />
      <Sg g={g} a={a} b={b} c={HOT} w={3.2} />
      <Arc o={g.o} r={34} a1={45} a2={105} c={HOT} w={2.6} />
      <At g={g} r={52} a={74} s="π/3" c={HOT} size={16} bold />
      <Ang g={g} r={24} a2={45} />
      <At g={g} r={44} a={20} s="π/4" c={ACC} size={13} />
      <Lb g={g} x={a[0] / 2} y={a[1] / 2} dx={12} dy={14} s="4" size={15} />
      <Lb g={g} x={b[0] / 2} y={b[1] / 2} dx={-12} dy={4} s="6" size={15} />
      <Lb g={g} x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2} dx={12} dy={-6} s="AB ＝ 2√7" c={HOT} size={16} bold anchor="start" />
      <P g={g} p={[0, 0]} />
      <P g={g} p={a} />
      <P g={g} p={b} />
      <Lb g={g} x={0} y={0} dx={-4} dy={20} s="O" />
      <Lb g={g} x={a[0]} y={a[1]} dx={9} dy={6} s="A(4, π/4)" size={13} anchor="start" />
      <Lb g={g} x={b[0]} y={b[1]} dx={9} dy={-4} s="B(6, 7π/12)" size={13} anchor="start" />
    </Fig>
  );
}

function H8() {
  const g = G8;
  return (
    <Fig h={232} label="三角形 OAB。OA ＝ 6、OB ＝ 10、赤い角 AOB は 3π/4 − π/12 ＝ 2π/3。面積は 15√3" caption="間の角は、2 つの角の差 3π/4 − π/12">
      <Base8 />
      <Ray0 g={g} />
      <Arc o={g.o} r={26} a1={15} a2={135} c={HOT} w={2.8} />
      <At g={g} r={46} a={78} s="2π/3" c={HOT} size={16} bold />
      <P g={g} p={[0, 0]} />
      <Lb g={g} x={0} y={0} dx={-4} dy={20} s="O" />
      <Lb g={g} x={2} y={5.2} s="面積 15√3" c={HOT} size={15} bold />
    </Fig>
  );
}

function H9() {
  const g: Plane = { o: [150, 222], s: 30, x: [-4.4, 5.8], y: [-0.6, 7] }, p = pc(6, 60), q = pc(6, 105);
  return (
    <Fig h={286} label="(3, 3√3) の点は極座標で (6, π/3)。赤い矢印のように π/4 回すと (6, 7π/12)。x 座標は (3√2 − 3√6)/2" caption="長さ 6 はそのまま、角だけ π/4 増える">
      <Axes g={g} />
      <Sg g={g} a={[0, 0]} b={p} w={2} />
      <Sg g={g} a={[0, 0]} b={q} w={2} />
      <Sg g={g} a={q} b={[q[0], 0]} c={MUTED} w={1.2} dash="4 3" />
      <Sg g={g} a={[0, 0]} b={[q[0], 0]} c={HOT} w={3.4} />
      <Ang g={g} r={24} a2={60} />
      <At g={g} r={42} a={26} s="π/3" c={ACC} />
      <Ang g={g} r={6 * g.s} a1={62} a2={103} c={HOT} w={2.6} />
      <At g={g} r={6 * g.s + 14} a={78} s="π/4" c={HOT} size={16} bold />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={14} dy={6} s="6" size={15} />
      <Lb g={g} x={q[0] / 2} y={q[1] / 2} dx={-12} dy={0} s="6" size={15} />
      <Lb g={g} x={q[0]} y={0} dx={28} dy={36} s="x ＝ (3√2 − 3√6)/2" c={HOT} bold />
      <P g={g} p={p} />
      <P g={g} p={q} />
      <Lb g={g} x={p[0]} y={p[1]} dx={9} dy={0} s="(3, 3√3)" size={13} anchor="start" />
      <Lb g={g} x={p[0]} y={p[1]} dx={9} dy={17} s="＝ (6, π/3)" size={13} anchor="start" />
      <Lb g={g} x={q[0]} y={q[1]} dx={-9} dy={0} s="(6, 7π/12)" size={13} anchor="end" />
    </Fig>
  );
}

function H10() {
  const g: Plane = { o: [122, 150], s: 56, x: [-1.8, 3.9], y: [-0.5, 2.4] }, a: Pt = [3, R3], b: Pt = [-1, R3];
  return (
    <Fig h={208} label="A(3, √3) の向きは π/6、B(−1, √3) の向きは 2π/3。その差の角 AOB は赤い直角で π/2" caption="2 つの向きの差 2π/3 − π/6 が ∠AOB">
      <Axes g={g} />
      <Sg g={g} a={[0, 0]} b={a} w={2} />
      <Sg g={g} a={[0, 0]} b={b} w={2} />
      <Ang g={g} r={92} a2={30} />
      <At g={g} r={112} a={14} s="π/6" c={ACC} />
      <Ang g={g} r={62} a2={120} />
      <At g={g} r={82} a={105} s="2π/3" c={ACC} size={13} />
      <Sq v={g.o} p={at(g, ...a)} q={at(g, ...b)} c={HOT} />
      <At g={g} r={39} a={57} s="π/2" c={HOT} size={17} bold />
      <P g={g} p={[0, 0]} />
      <P g={g} p={a} />
      <P g={g} p={b} />
      <Lb g={g} x={a[0]} y={a[1]} dx={2} dy={-10} s="A(3, √3)" size={13} />
      <Lb g={g} x={b[0]} y={b[1]} dx={-4} dy={-10} s="B(−1, √3)" size={13} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_polar_01_1>>": S1,
  "<<HGS_math3_cv_polar_01_8>>": S8,
  "<<HGH_math3_cv_polar_01_1>>": H1,
  "<<HGH_math3_cv_polar_01_2>>": H2,
  "<<HGH_math3_cv_polar_01_3>>": H3,
  "<<HGH_math3_cv_polar_01_4>>": H4,
  "<<HGH_math3_cv_polar_01_5>>": H5,
  "<<HGH_math3_cv_polar_01_6>>": H6,
  "<<HGH_math3_cv_polar_01_7>>": H7,
  "<<HGH_math3_cv_polar_01_8>>": H8,
  "<<HGH_math3_cv_polar_01_9>>": H9,
  "<<HGH_math3_cv_polar_01_10>>": H10,
};
