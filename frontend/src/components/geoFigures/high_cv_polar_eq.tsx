/** 高校・いろいろな曲線「極方程式」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, Head, INK, L, MUTED, Sq, T, pol, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, CircleEq, LineEq, at } from "./highCoordKit";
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
/** 極方程式 r = f(θ)（θ は度）の曲線を from から to までかく。 */
function PolCurve({ g, f, from, to, c = INK, w = 1.9, dash }: { g: Plane; f: (a: number) => number; from: number; to: number; c?: string; w?: number; dash?: string }) {
  const q = Array.from({ length: 241 }, (_, i) => from + ((to - from) * i) / 240).map((a) => at(g, ...pc(f(a), a)));
  return <polyline points={q.map((p) => p.map((v) => v.toFixed(2)).join(",")).join(" ")} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} />;
}

const R3 = Math.sqrt(3);
const cos = (a: number) => Math.cos(rad(a));
const sin = (a: number) => Math.sin(rad(a));

/* ---------- 問題の図 ---------- */

const G1: Plane = { o: [176, 112], s: 34, x: [-4.6, 4.9], y: [-2.5, 2.8] };
const f1 = (a: number) => 3 + cos(2 * a);
function S1() {
  const g = G1, p = pc(f1(60), 60);
  return (
    <Fig h={232} label="極方程式 r ＝ 3 ＋ cos 2θ の曲線。極 O から π/3 の向きにのばした線と曲線の交わる点が、θ ＝ π/3 の点 P" caption="θ を決めると r が決まり、点が 1 つ決まる">
      <Axes g={g} />
      <PolCurve g={g} f={f1} from={0} to={360} />
      <Sg g={g} a={[0, 0]} b={p} c={ACC} w={2.2} />
      <Ang g={g} r={26} a2={60} />
      <At g={g} r={46} a={27} s="π/3" c={ACC} />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={-11} dy={-3} s="r" c={ACC} size={15} it />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={8} dy={-7} s="P" />
      <Lb g={g} x={-1.6} y={-2.3} dx={-14} dy={14} s="r ＝ 3 ＋ cos 2θ" size={13} />
    </Fig>
  );
}

const G7: Plane = { o: [92, 212], s: 35, x: [-1.8, 7], y: [-0.7, 5.6] };
function Base7() {
  const g = G7;
  return (
    <g>
      <Axes g={g} />
      <Ang g={g} r={28} a2={60} />
      <At g={g} r={47} a={43} s="π/3" c={ACC} />
    </g>
  );
}
function S7() {
  const g = G7, p = pc(4 / cos(40), 20);
  return (
    <Fig h={262} label="極 O から π/3 の向きにのばした破線と、角 θ・距離 r の点 P。r cos(θ − π/3) ＝ 4 をみたす点の 1 つ" caption="r cos(θ − π/3) ＝ 4 の点 P は、どこに並ぶ？">
      <Base7 />
      <Sg g={g} a={[0, 0]} b={pc(5.8, 60)} c={MUTED} dash="5 4" />
      <Sg g={g} a={[0, 0]} b={p} w={2} />
      <Ang g={g} r={84} a2={20} c={INK} />
      <At g={g} r={98} a={9} s="θ" />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={22} dy={-16} s="r" size={15} it />
      <P g={g} p={[0, 0]} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={9} dy={-4} s="P(r, θ)" size={13} anchor="start" />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  const g = G1, p = pc(f1(60), 60), h: Pt = [p[0], 0];
  return (
    <Fig h={232} label="曲線 r ＝ 3 ＋ cos 2θ の上の θ ＝ π/3 の点。極からの長さは 5/2。x 軸に下ろした赤い横の長さが x ＝ 5/4" caption="長さ 5/2、角 π/3 の直角三角形の横が x">
      <Axes g={g} />
      <PolCurve g={g} f={f1} from={0} to={360} />
      <Sg g={g} a={h} b={p} c={ACC} />
      <Sq v={at(g, ...h)} p={at(g, ...p)} q={at(g, 3, 0)} c={ACC} />
      <Sg g={g} a={[0, 0]} b={p} c={ACC} w={2.2} />
      <Ang g={g} r={17} a2={60} />
      <Lb g={g} x={h[0]} y={0} dx={14} dy={-14} s="π/3" c={ACC} anchor="start" />
      <Sg g={g} a={[0, 0]} b={h} c={HOT} w={3.6} />
      <Lb g={g} x={0} y={0} dx={8} dy={21} s="x ＝ 5/4" c={HOT} size={16} bold anchor="start" />
      <Lb g={g} x={0} y={1.4} dx={-10} dy={0} s="r ＝ 5/2" c={ACC} anchor="end" />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={8} dy={-7} s="P" />
      <Lb g={g} x={-1.6} y={-2.3} dx={-14} dy={14} s="r ＝ 3 ＋ cos 2θ" size={13} />
    </Fig>
  );
}

function H2() {
  const g = G1, p = pc(f1(135), 135), h: Pt = [p[0], 0];
  return (
    <Fig h={232} label="曲線 r ＝ 3 ＋ cos 2θ の上の θ ＝ 3π/4 の点。極からの長さは 3。x 軸からの赤い高さが y ＝ 3√2/2" caption="長さ 3、角 3π/4 の点の高さが y">
      <Axes g={g} />
      <PolCurve g={g} f={f1} from={0} to={360} />
      <Sq v={at(g, ...h)} p={at(g, ...p)} q={g.o} c={ACC} />
      <Sg g={g} a={[0, 0]} b={p} c={ACC} w={2.2} />
      <Ang g={g} r={24} a2={135} />
      <At g={g} r={46} a={40} s="3π/4" c={ACC} />
      <Sg g={g} a={h} b={p} c={HOT} w={3.6} />
      <Lb g={g} x={h[0]} y={0} dx={0} dy={21} s="y ＝ 3√2/2" c={HOT} size={16} bold />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={10} dy={-8} s="3" c={ACC} size={15} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={-8} dy={-7} s="P" />
      <Lb g={g} x={-1.6} y={-2.3} dx={-14} dy={14} s="r ＝ 3 ＋ cos 2θ" size={13} />
    </Fig>
  );
}

function H3() {
  const g: Plane = { o: [56, 134], s: 23, x: [-1.8, 12], y: [-5.4, 5.6] }, p = pc(10 * cos(35), 35);
  return (
    <Fig h={286} label="極 O と点 (10, 0) を直径の両端とする円。赤い直径が 10 で、中心は (5, 0)、半径は 5。円の上の点と直径で直角三角形ができ、r ＝ 10 cos θ" caption="直角三角形の斜辺 10 が、円の直径">
      <Axes g={g} />
      <CircleEq g={g} p={5} q={0} r={5} w={1.9} />
      <Sg g={g} a={[0, 0]} b={p} c={ACC} w={2} />
      <Sg g={g} a={p} b={[10, 0]} c={ACC} w={2} />
      <Sq v={at(g, ...p)} p={g.o} q={at(g, 10, 0)} c={ACC} />
      <Ang g={g} r={30} a2={35} />
      <At g={g} r={43} a={17} s="θ" c={ACC} />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={-6} dy={-10} s="r" c={ACC} size={16} it />
      <Sg g={g} a={[0, 0]} b={[10, 0]} c={HOT} w={3.4} />
      <P g={g} p={[5, 0]} c={HOT} />
      <Lb g={g} x={5} y={0} dy={22} s="直径 10 → 半径 5" c={HOT} size={16} bold />
      <Lb g={g} x={5} y={0} dy={42} s="中心 (5, 0)" size={13} />
      <P g={g} p={p} />
      <P g={g} p={[10, 0]} />
      <Lb g={g} x={10} y={0} dx={6} dy={18} s="10" size={13} anchor="start" />
    </Fig>
  );
}

function H4() {
  const g: Plane = { o: [180, 224], s: 23, x: [-5.6, 6], y: [-0.8, 9.2] }, p = pc(8 * sin(55), 55);
  return (
    <Fig h={272} label="極 O と点 (0, 8) を直径の両端とする円。赤い直径 8 は y 軸の上にあり、中心は (0, 4)" caption="sin θ なら、直径 8 は y 軸の上">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={4} r={4} w={1.9} />
      <Sg g={g} a={[0, 0]} b={p} c={ACC} w={2} />
      <Sg g={g} a={p} b={[0, 8]} c={ACC} w={2} />
      <Sq v={at(g, ...p)} p={g.o} q={at(g, 0, 8)} c={ACC} />
      <Ang g={g} r={28} a2={55} />
      <At g={g} r={44} a={31} s="θ" c={ACC} />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={-8} dy={-6} s="r" c={ACC} size={16} it />
      <Sg g={g} a={[0, 0]} b={[0, 8]} c={HOT} w={3.4} />
      <P g={g} p={[0, 4]} c={HOT} />
      <Lb g={g} x={0} y={4} dx={-7} dy={5} s="中心 (0, 4)" c={HOT} size={14} bold anchor="end" />
      <Lb g={g} x={0} y={6} dx={-7} dy={5} s="直径 8" c={HOT} size={14} bold anchor="end" />
      <P g={g} p={p} />
      <P g={g} p={[0, 8]} />
      <Lb g={g} x={0} y={8} dx={-8} dy={-7} s="8" size={13} anchor="end" />
    </Fig>
  );
}

function H5() {
  const g: Plane = { o: [106, 172], s: 45, x: [-1, 5.2], y: [-1.5, 3.7] };
  return (
    <Fig h={276} label="極 O を通り、中心 (2, 1) の円。O から中心までの赤い線が半径で √5。x 軸とは 4、y 軸とは 2 で交わる" caption="円は極 O を通る → O から中心までが半径">
      <Axes g={g} />
      <CircleEq g={g} p={2} q={1} r={Math.sqrt(5)} w={1.9} />
      <Sg g={g} a={[0, 0]} b={[2, 0]} c={ACC} w={2} />
      <Sg g={g} a={[2, 0]} b={[2, 1]} c={ACC} w={2} />
      <Sq v={at(g, 2, 0)} p={at(g, 2, 1)} q={g.o} c={ACC} />
      <Lb g={g} x={1} y={0} dy={18} s="2" c={ACC} />
      <Lb g={g} x={2} y={0.5} dx={9} dy={5} s="1" c={ACC} />
      <Sg g={g} a={[0, 0]} b={[2, 1]} c={HOT} w={3.4} />
      <Lb g={g} x={1} y={0.5} dx={-8} dy={-9} s="√5" c={HOT} size={17} bold />
      <P g={g} p={[0, 0]} />
      <P g={g} p={[2, 1]} c={HOT} />
      <Lb g={g} x={2} y={1} dx={2} dy={-10} s="中心 (2, 1)" c={HOT} bold anchor="start" />
      <P g={g} p={[4, 0]} />
      <P g={g} p={[0, 2]} />
      <Lb g={g} x={4} y={0} dx={10} dy={18} s="4" size={13} />
      <Lb g={g} x={0} y={2} dx={-12} dy={-4} s="2" size={13} />
    </Fig>
  );
}

function H6() {
  const g: Plane = { o: [292, 132], s: 16.5, x: [-16.8, 3.4], y: [-7.6, 7.6] }, e = at(g, -14, 0);
  return (
    <Fig h={288} label="中心 (−7, 0)、半径 7 の円。θ ＝ 0 では r ＝ −14 で、始線と反対の向きへ赤い矢印のように 14 進む" caption="r が負 → 始線と反対の向きへ 14">
      <Axes g={g} />
      <CircleEq g={g} p={-7} q={0} r={7} w={1.9} />
      <L a={g.o} b={[e[0] + 6, e[1]]} c={HOT} w={3.4} />
      <Head from={g.o} to={e} c={HOT} s={11} />
      <Lb g={g} x={-7} y={0} dy={-14} s="θ ＝ 0 で r ＝ −14" c={HOT} size={16} bold />
      <P g={g} p={[-7, 0]} />
      <Lb g={g} x={-7} y={0} dy={20} s="中心 (−7, 0)" size={13} />
      <P g={g} p={[0, 0]} />
      <Lb g={g} x={-14} y={0} dx={-6} dy={18} s="−14" size={13} anchor="end" />
      <Lb g={g} x={-7} y={-4} s="x² ＋ y² ＝ −14x" size={13} />
    </Fig>
  );
}

function H7() {
  const g = G7, h = pc(4, 60);
  return (
    <Fig h={262} label="極 O から π/3 の向きに 4 進んだ点を通り、その向きに垂直な赤い直線。y 軸と 8√3/3 で交わる" caption="π/3 の向きに 4 進み、そこで垂直に交わる直線">
      <Base7 />
      <Sg g={g} a={[0, 0]} b={h} c={ACC} w={2.2} />
      <LineEq g={g} a={1} b={R3} c={-8} col={HOT} w={3} />
      <Sq v={at(g, ...h)} p={g.o} q={at(g, 5, 3 / R3)} c={ACC} />
      <Lb g={g} x={h[0] / 2} y={h[1] / 2} dx={-9} dy={-6} s="4" c={ACC} size={16} />
      <P g={g} p={[0, 0]} />
      <P g={g} p={h} />
      <P g={g} p={[0, 8 / R3]} c={HOT} />
      <Lb g={g} x={0} y={8 / R3} dx={-8} dy={14} s="8√3/3" c={HOT} size={16} bold anchor="end" />
      <Lb g={g} x={3.4} y={4.6 / R3} dx={8} dy={-8} s="x/2 ＋ √3y/2 ＝ 4" c={HOT} size={13} anchor="start" />
    </Fig>
  );
}

function H8() {
  const g: Plane = { o: [70, 158], s: 19.5, x: [-2, 12.6], y: [-5.3, 7.8] }, c = pc(5, 30), e = pc(10, 30);
  return (
    <Fig h={294} label="点線の円 r ＝ 10 cos θ を、極 O のまわりに π/6 回した円。中心は極座標で (5, π/6)、赤い高さが y ＝ 5/2" caption="点線の円を、極のまわりに π/6 回した円">
      <Axes g={g} />
      <CircleEq g={g} p={5} q={0} r={5} col={MUTED} dash="4 3" />
      <CircleEq g={g} p={c[0]} q={c[1]} r={5} w={1.9} />
      <Sg g={g} a={[0, 0]} b={e} c={ACC} w={1.8} />
      <Ang g={g} r={5 * g.s} a2={30} />
      <Lb g={g} x={5} y={0.9} dx={5} dy={3} s="π/6" c={ACC} anchor="start" />
      <Sg g={g} a={[c[0], 0]} b={c} c={HOT} w={3.4} />
      <Lb g={g} x={c[0]} y={0} dx={-6} dy={-5} s="5/2" c={HOT} size={16} bold anchor="end" />
      <Lb g={g} x={c[0] / 2} y={c[1] / 2} dx={-4} dy={-8} s="5" c={ACC} size={15} />
      <P g={g} p={[5, 0]} c={MUTED} />
      <P g={g} p={[0, 0]} />
      <P g={g} p={c} c={HOT} />
      <Lb g={g} x={4.33} y={5.6} s="中心 (5, π/6)" c={HOT} bold />
      <Lb g={g} x={5} y={0} dx={4} dy={18} s="もとの中心" c={MUTED} size={12} />
    </Fig>
  );
}

function H9() {
  const g: Plane = { o: [70, 190], s: 38, x: [-1.4, 7.2], y: [-0.7, 4.5] }, h = pc(3, 60);
  return (
    <Fig h={240} label="直線 x ＋ √3y ＝ 6 に、極 O から下ろした赤い垂線。長さが p ＝ 3、向きが π/3" caption="p は、極 O から直線までの距離">
      <Axes g={g} />
      <LineEq g={g} a={1} b={R3} c={-6} w={2} />
      <Lb g={g} x={3} y={R3} dx={8} dy={-8} s="x ＋ √3y ＝ 6" anchor="start" />
      <Ang g={g} r={28} a2={60} />
      <At g={g} r={64} a={26} s="α ＝ π/3" c={ACC} />
      <Sg g={g} a={[0, 0]} b={h} c={HOT} w={3.4} />
      <Sq v={at(g, ...h)} p={g.o} q={at(g, 6, 0)} c={HOT} />
      <Lb g={g} x={h[0] / 2} y={h[1] / 2} dx={-6} dy={-8} s="3" c={HOT} size={18} bold />
      <P g={g} p={[0, 0]} />
      <P g={g} p={h} />
      <Lb g={g} x={6} y={0} dy={18} s="6" size={13} />
    </Fig>
  );
}

function H10() {
  const g: Plane = { o: [210, 138], s: 27, x: [-7.2, 4.8], y: [-4.6, 4.9] };
  const f = (a: number) => 12 / (3 + cos(a));
  return (
    <Fig h={292} label="極 O を焦点とする楕円 r ＝ 12/(3 ＋ cos θ)。始線の向きに 3、反対の向きに 6 で端に着く。赤い長軸は 3 ＋ 6 ＝ 9" caption="極 O をはさんで、右に 3・左に 6">
      <Axes g={g} />
      <PolCurve g={g} f={f} from={0} to={360} />
      <Sg g={g} a={[-6, 0]} b={[3, 0]} c={HOT} w={3.6} />
      <P g={g} p={[0, 0]} />
      <P g={g} p={[3, 0]} />
      <P g={g} p={[-6, 0]} />
      <Lb g={g} x={1.5} y={0} dy={-9} s="3" c={HOT} size={18} bold />
      <Lb g={g} x={-3} y={0} dy={-9} s="6" c={HOT} size={18} bold />
      <Lb g={g} x={1.5} y={0} dx={2} dy={20} s="θ ＝ 0" size={13} />
      <Lb g={g} x={-3} y={0} dy={20} s="θ ＝ π" size={13} />
      <Lb g={g} x={-2.6} y={-2} s="長軸 3 ＋ 6 ＝ 9" c={HOT} size={16} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_polar_eq_01_1>>": S1,
  "<<HGS_math3_cv_polar_eq_01_7>>": S7,
  "<<HGH_math3_cv_polar_eq_01_1>>": H1,
  "<<HGH_math3_cv_polar_eq_01_2>>": H2,
  "<<HGH_math3_cv_polar_eq_01_3>>": H3,
  "<<HGH_math3_cv_polar_eq_01_4>>": H4,
  "<<HGH_math3_cv_polar_eq_01_5>>": H5,
  "<<HGH_math3_cv_polar_eq_01_6>>": H6,
  "<<HGH_math3_cv_polar_eq_01_7>>": H7,
  "<<HGH_math3_cv_polar_eq_01_8>>": H8,
  "<<HGH_math3_cv_polar_eq_01_9>>": H9,
  "<<HGH_math3_cv_polar_eq_01_10>>": H10,
};
