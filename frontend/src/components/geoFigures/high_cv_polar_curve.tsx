/** 高校・いろいろな曲線「極方程式のまま調べる」：ヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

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

const R2 = Math.SQRT2;
const R3 = Math.sqrt(3);
const sin = (a: number) => Math.sin(rad(a));
const cos = (a: number) => Math.cos(rad(a));
/** step1〜3・5・7・8 の花びら r = 2 sin 2θ。 */
const petal = (a: number) => 2 * sin(2 * a);

/* ---------- ヒント3の図 ---------- */

function H3() {
  const g: Plane = { o: [84, 262], s: 70, x: [-0.6, 3.5], y: [-0.25, 3.6] }, p = pc(petal(30), 30), q: Pt = [p[0] + R3 / 2, p[1] + 5 / 2];
  return (
    <Fig h={312} label="花びら r ＝ 2 sin 2θ の θ ＝ π/6 の点 P と赤い接線。横に √3/2、縦に 5/2 の直角三角形の斜辺が接線の向きで、傾きは 5√3/3" caption="接線の傾きは、縦 5/2 ÷ 横 √3/2">
      <Axes g={g} />
      <PolCurve g={g} f={petal} from={0} to={90} />
      <Sg g={g} a={[0, 0]} b={p} c={MUTED} w={1.2} dash="4 3" />
      <Ang g={g} r={30} a2={30} />
      <At g={g} r={50} a={-16} s="π/6" c={ACC} />
      <Sg g={g} a={p} b={[q[0], p[1]]} c={ACC} w={2.2} />
      <Sg g={g} a={[q[0], p[1]]} b={q} c={ACC} w={2.2} />
      <Sq v={at(g, q[0], p[1])} p={at(g, ...p)} q={at(g, ...q)} c={ACC} />
      <Sg g={g} a={[p[0] - 0.25, p[1] - 0.25 * (5 / R3)]} b={[q[0] + 0.03, q[1] + 0.03 * (5 / R3)]} c={HOT} w={3} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={-8} dy={-8} s="P" />
      <Lb g={g} x={p[0]} y={p[1]} dx={10} dy={20} s="dx/dθ ＝ √3/2" c={ACC} size={13} anchor="start" />
      <Lb g={g} x={q[0]} y={p[1] + 1.25} dx={7} dy={5} s="dy/dθ ＝ 5/2" c={ACC} size={13} anchor="start" />
      <Lb g={g} x={p[0] + R3 / 4} y={p[1] + 1.25} dx={-10} dy={0} s="傾き 5√3/3" c={HOT} size={16} bold anchor="end" />
    </Fig>
  );
}

function H4() {
  const g: Plane = { o: [84, 136], s: 48, x: [-0.8, 5.2], y: [-2.2, 2.6] };
  return (
    <Fig h={280} label="円 r ＝ 4 cos θ。いちばん上の点 (2, 2) で、赤い接線が x 軸に平行になる。その点の角は θ ＝ π/4" caption="円のいちばん上の点で、接線が水平になる">
      <Axes g={g} />
      <CircleEq g={g} p={2} q={0} r={2} w={1.9} />
      <Sg g={g} a={[0, 0]} b={[2, 2]} c={ACC} w={2} />
      <Ang g={g} r={32} a2={45} c={HOT} w={2.4} />
      <At g={g} r={76} a={18} s="θ ＝ π/4" c={HOT} size={15} bold />
      <Sg g={g} a={[0.5, 2]} b={[3.9, 2]} c={HOT} w={3} />
      <P g={g} p={[2, 2]} />
      <Lb g={g} x={2} y={2} dy={-10} s="(2, 2)" size={13} />
      <P g={g} p={[2, 0]} />
      <P g={g} p={[4, 0]} />
      <Lb g={g} x={2} y={0} dy={18} s="2" size={13} />
      <Lb g={g} x={4} y={0} dx={9} dy={18} s="4" size={13} />
      <Lb g={g} x={2} y={-1} dx={0} dy={5} s="r ＝ 4 cos θ" size={13} />
    </Fig>
  );
}

const G5: Plane = { o: [84, 230], s: 122, x: [-0.4, 2.1], y: [-0.15, 1.78] };
function H5() {
  const g = G5;
  const top = pc(petal(Math.atan(R2) * (180 / Math.PI)), Math.atan(R2) * (180 / Math.PI));
  return (
    <Fig h={270} label="花びら r ＝ 2 sin 2θ。r がいちばん大きい点は θ ＝ π/4 の (√2, √2)。いちばん高い点はそれより左上にあり、赤い高さが 8√3/9" caption="いちばん高い点は、r が最大の点より左上">
      <Axes g={g} />
      <PolCurve g={g} f={petal} from={0} to={90} />
      <Sg g={g} a={[0, 0]} b={[R2, R2]} c={ACC} w={1.8} />
      <Sg g={g} a={[R2, 0]} b={[R2, R2]} c={ACC} w={1.8} dash="5 4" />
      <Sg g={g} a={[0.35, top[1]]} b={[1.25, top[1]]} c={HOT} w={1.8} />
      <Sg g={g} a={[top[0], 0]} b={top} c={HOT} w={3.4} />
      <P g={g} p={[R2, R2]} c={ACC} />
      <P g={g} p={top} c={HOT} />
      <Lb g={g} x={top[0]} y={1.06} dx={-6} dy={0} s="8√3/9" c={HOT} size={15} bold anchor="end" />
      <Lb g={g} x={R2} y={0.35} dx={7} dy={5} s="√2" c={ACC} size={15} anchor="start" />
      <Lb g={g} x={R2} y={R2} dx={12} dy={-13} s="r が最大" c={ACC} size={13} anchor="start" />
      <Lb g={g} x={R2} y={R2} dx={12} dy={4} s="θ ＝ π/4" c={ACC} size={13} anchor="start" />
      <Lb g={g} x={top[0]} y={top[1]} dy={-10} s="いちばん高い点" c={HOT} bold />
    </Fig>
  );
}

function H6() {
  const g: Plane = { o: [46, 124], s: 132, x: [-0.2, 2.25], y: [-0.12, 0.82] };
  const a6 = Math.asin(1 / Math.sqrt(6)) * (180 / Math.PI), t = pc(2 * cos(2 * a6), a6);
  return (
    <Fig h={176} label="曲線 r ＝ 2 cos 2θ（0 ≦ θ ≦ π/4）。r がいちばん大きい点は (2, 0) で高さ 0。いちばん高い点は途中にあり、赤い高さが 2√6/9" caption="r が最大の点は、高さが 0">
      <Axes g={g} />
      <PolCurve g={g} f={(a) => 2 * cos(2 * a)} from={0} to={45} />
      <Sg g={g} a={[t[0] - 0.4, t[1]]} b={[t[0] + 0.4, t[1]]} c={HOT} w={1.8} />
      <Sg g={g} a={[t[0], 0]} b={t} c={HOT} w={3.4} />
      <P g={g} p={t} c={HOT} />
      <P g={g} p={[2, 0]} c={ACC} />
      <Lb g={g} x={t[0]} y={t[1] / 2} dx={8} dy={6} s="2√6/9" c={HOT} size={16} bold anchor="start" />
      <Lb g={g} x={t[0]} y={t[1]} dy={-10} s="いちばん高い点" c={HOT} bold />
      <Lb g={g} x={2} y={0} dx={-22} dy={20} s="r が最大（θ ＝ 0）" c={ACC} size={13} />
    </Fig>
  );
}

const G7: Plane = { o: [84, 226], s: 118, x: [-0.4, 2.1], y: [-0.15, 1.72] };
function H7() {
  const g = G7, p = pc(1, 15), q = pc(1, 75);
  return (
    <Fig h={264} label="花びら r ＝ 2 sin 2θ と円 r ＝ 1 の一部。交わる点は赤い 2 点で、角は π/12 と 5π/12。どちらも極から 1 の距離" caption="同じ θ で、どちらの r も 1 になる 2 点">
      <Axes g={g} />
      <PolCurve g={g} f={petal} from={0} to={90} />
      <Arc o={g.o} r={g.s} a1={-7} a2={97} c={ACC} w={1.9} />
      <Sg g={g} a={[0, 0]} b={p} c={HOT} w={2.4} />
      <Sg g={g} a={[0, 0]} b={q} c={HOT} w={2.4} />
      <P g={g} p={p} c={HOT} />
      <P g={g} p={q} c={HOT} />
      <Lb g={g} x={p[0]} y={p[1]} dx={12} dy={14} s="θ ＝ π/12" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} x={q[0]} y={q[1]} dx={16} dy={-8} s="θ ＝ 5π/12" c={HOT} size={15} bold anchor="start" />
      <At g={g} r={g.s - 18} a={45} s="r ＝ 1" c={ACC} />
      <Lb g={g} x={1.45} y={1.38} dx={6} dy={-4} s="r ＝ 2 sin 2θ" size={13} anchor="start" />
    </Fig>
  );
}

function H8() {
  const g = G7, p = pc(R3, 30), q = pc(R3, 60);
  return (
    <Fig h={264} label="花びら r ＝ 2 sin 2θ の上で、極から √3 の距離にある赤い 2 点。角は π/6 と π/3 で、θ ＝ π/4 の線について対称" caption="2 つの点は、θ ＝ π/4 の線について対称">
      <Axes g={g} />
      <PolCurve g={g} f={petal} from={0} to={90} />
      <Arc o={g.o} r={g.s * R3} a1={26} a2={64} c={MUTED} w={1.2} />
      <Sg g={g} a={[0, 0]} b={pc(2.1, 45)} c={MUTED} w={1.3} dash="5 4" />
      <Sg g={g} a={[0, 0]} b={p} c={HOT} w={2.4} />
      <Sg g={g} a={[0, 0]} b={q} c={HOT} w={2.4} />
      <P g={g} p={p} c={HOT} />
      <P g={g} p={q} c={HOT} />
      <Lb g={g} x={p[0]} y={p[1]} dx={14} dy={6} s="θ ＝ π/6" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} x={q[0]} y={q[1]} dx={-14} dy={-6} s="θ ＝ π/3" c={HOT} size={15} bold anchor="end" />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={14} dy={14} s="√3" size={15} />
      <Lb g={g} x={q[0] / 2} y={q[1] / 2} dx={-16} dy={-6} s="√3" size={15} />
      <Lb g={g} x={1.48} y={1.48} dx={10} dy={4} s="π/4" c={MUTED} size={13} anchor="start" />
    </Fig>
  );
}

function H9() {
  const g: Plane = { o: [150, 144], s: 29, x: [-4.4, 6.6], y: [-4.3, 4.6] }, p = pc(4, 30);
  return (
    <Fig h={300} label="花びら 3 枚の曲線 r ＝ 4 sin 3θ。θ ＝ π/6 の点は花びらの先で、極から 4。赤い接線は O と点を結ぶ線に垂直で、傾きは −√3" caption="花びらの先では、接線が極からの線に垂直">
      <L a={at(g, g.x[0], 0)} b={at(g, g.x[1], 0)} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={at(g, 0, g.y[1])} c={MUTED} w={1.2} />
      <Head from={g.o} to={at(g, g.x[1], 0)} c={MUTED} />
      <Head from={g.o} to={at(g, 0, g.y[1])} c={MUTED} />
      <Lb g={g} x={g.x[1]} y={0} dx={2} dy={-8} s="x" c={MUTED} size={13} it />
      <Lb g={g} x={0} y={g.y[1]} dx={11} dy={8} s="y" c={MUTED} size={13} it />
      <Lb g={g} x={0} y={0} dx={18} dy={18} s="O" size={13} />
      <PolCurve g={g} f={(a) => 4 * sin(3 * a)} from={0} to={180} />
      <Sg g={g} a={[0, 0]} b={p} c={ACC} w={2} />
      <Ang g={g} r={34} a2={30} />
      <At g={g} r={62} a={-16} s="π/6" c={ACC} />
      <Sg g={g} a={[p[0] - 1.35, p[1] + 1.35 * R3]} b={[p[0] + 1.55, p[1] - 1.55 * R3]} c={HOT} w={3} />
      <Sq v={at(g, ...p)} p={g.o} q={at(g, p[0] - 1, p[1] + R3)} c={HOT} />
      <P g={g} p={p} />
      <Lb g={g} x={p[0]} y={p[1]} dx={10} dy={-2} s="r ＝ 4" anchor="start" />
      <Lb g={g} x={p[0] - 1.1} y={p[1] + 1.1 * R3} dx={12} dy={2} s="傾き −√3" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}

function H10() {
  const g: Plane = { o: [44, 154], s: 23, x: [-1.4, 13.2], y: [-5.4, 6.4] }, p: Pt = [8, 4];
  return (
    <Fig h={308} label="円 r ＝ 10 cos θ は中心 (5, 0)、半径 5。点 (8, 4) へ向かう半径は横 3、縦 4 で傾き 4/3。赤い接線はそれに垂直で、傾きは −3/4" caption="半径の傾き 4/3 に垂直 → −3/4">
      <Axes g={g} />
      <CircleEq g={g} p={5} q={0} r={5} w={1.9} />
      <Sg g={g} a={[0, 0]} b={p} c={MUTED} w={1.3} dash="4 3" />
      <Sg g={g} a={[5, 0]} b={[8, 0]} c={ACC} w={2} />
      <Sg g={g} a={[8, 0]} b={p} c={ACC} w={2} />
      <Sq v={at(g, 8, 0)} p={at(g, 5, 0)} q={at(g, ...p)} c={ACC} />
      <Sg g={g} a={[5, 0]} b={p} w={2} />
      <LineEq g={{ ...g, x: [4.8, 12.4], y: [0.4, 6.4] }} a={3} b={4} c={-40} col={HOT} w={3} />
      <Sq v={at(g, ...p)} p={at(g, 5, 0)} q={at(g, 4, 7)} c={HOT} />
      <P g={g} p={[5, 0]} />
      <P g={g} p={p} />
      <Lb g={g} x={6.5} y={0} dy={18} s="3" c={ACC} />
      <Lb g={g} x={8} y={2} dx={9} dy={8} s="4" c={ACC} />
      <Lb g={g} x={5} y={0} dx={-6} dy={18} s="(5, 0)" size={13} />
      <Lb g={g} x={8} y={4} dx={8} dy={-6} s="(8, 4)" size={13} anchor="start" />
      <Lb g={g} x={6.3} y={5.6} dx={8} dy={-4} s="傾き −3/4" c={HOT} size={16} bold anchor="start" />
      <Lb g={g} x={3.4} y={1.7} dx={-14} dy={-15} s="tan θ ＝ 1/2" c={MUTED} size={12} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_math3_cv_polar_curve_01_3>>": H3,
  "<<HGH_math3_cv_polar_curve_01_4>>": H4,
  "<<HGH_math3_cv_polar_curve_01_5>>": H5,
  "<<HGH_math3_cv_polar_curve_01_6>>": H6,
  "<<HGH_math3_cv_polar_curve_01_7>>": H7,
  "<<HGH_math3_cv_polar_curve_01_8>>": H8,
  "<<HGH_math3_cv_polar_curve_01_9>>": H9,
  "<<HGH_math3_cv_polar_curve_01_10>>": H10,
};
