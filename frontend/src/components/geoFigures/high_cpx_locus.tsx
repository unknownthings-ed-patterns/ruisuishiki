/** 高校・複素数平面「軌跡と円の方程式」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, Fig, HOT, INK, L, MUTED, Sq, T, Tick, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { CircleEq, LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";
import { Ar, Arrow, CAxes, Lb, P, Sg, Turn, arg } from "./high_cpx_angle";

/** 中心 c・半径 r の円の上で、角 t の点。 */
const on = (c: Pt, r: number, t: number): Pt => [c[0] + r * Math.cos(rad(t)), c[1] + r * Math.sin(rad(t))];

/* ---------- 問題の図 ---------- */

const G4: Plane = { o: [206, 218], s: 19.5, x: [-8.8, 7.2], y: [-1, 10.6] };
const A4: Pt = [-6, 3];
const B4: Pt = [4, 9];
/** AB の中点 (−1, 6) から (3, −5) の向きに進んだ、等距離の点。 */
const Z4: Pt = [-1 + 3 * 0.75, 6 - 5 * 0.75];
function S4() {
  const g: Plane = { ...G4, o: [206, 192] };
  const a = at(g, ...A4), b = at(g, ...B4), z = at(g, ...Z4);
  return (
    <Fig h={188} label="2 点 A、B と点 z。z から A までと z から B までの 2 本の線分に、等しい長さの印" caption="A からも B からも同じ距離の点 z を、全部集めると？">
      <L a={z} b={a} />
      <L a={z} b={b} />
      <Tick a={z} b={a} c={ACC} />
      <Tick a={z} b={b} c={ACC} />
      <Dot p={a} />
      <Dot p={b} />
      <Dot p={z} c={ACC} />
      <T p={[a[0] - 10, a[1] + 4]} s="A" anchor="end" />
      <T p={[b[0] + 10, b[1] + 4]} s="B" anchor="start" />
      <T p={[z[0] + 10, z[1] + 12]} s="z" c={ACC} size={16} it />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  const g: Plane = { o: [208, 178], s: 12.4, x: [-16.2, 11.6], y: [-6.8, 12] };
  const c: Pt = [-9, 5], z = on(c, 6, 35);
  return (
    <Fig h={292} label="中心 −9 ＋ 5i、半径 6 の円。符号を直さずに読んだ 9 − 5i は、原点をはさんで正反対の所にある" caption="符号を直さないと、正反対の所を中心にしてしまう">
      <CAxes g={g} od={[-10, 15]} />
      <Sg g={g} a={[-4.6, 4.6 * (5 / 9)]} b={[9, -5]} c={MUTED} w={1} dash="3 4" />
      <CircleEq g={g} p={-9} q={5} r={6} />
      <Sg g={g} a={c} b={z} c={ACC} w={2} />
      <Lb g={g} z={on(c, 3, 35)} dx={-5} dy={-6} s="6" c={ACC} size={15} bold />
      <P g={g} z={z} />
      <Lb g={g} z={z} dx={9} dy={-4} s="z" size={15} it />
      <P g={g} z={c} c={HOT} />
      <Lb g={g} z={c} dx={-2} dy={21} s="中心 −9 ＋ 5i" c={HOT} size={14} bold />
      <Sg g={g} a={[-9, 3]} b={[-9, 0]} c={HOT} w={1.2} dash="4 3" />
      <P g={g} z={[-9, 0]} c={HOT} />
      <Lb g={g} z={[-9, 0]} dx={-17} dy={-5} s="−9" c={HOT} size={15} bold />
      <P g={g} z={[9, -5]} c={MUTED} />
      <Lb g={g} z={[9, -5]} dx={-8} dy={20} s="9 − 5i ではない" c={MUTED} size={13} />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [130, 44], s: 13, x: [-6, 14], y: [-17, 2.4] };
  const c: Pt = [4, -11], z = on(c, 5, 35);
  return (
    <Fig h={292} label="中心 4 − 11i、半径 5 の円。中心は実軸の 4 から下に 11 の所" caption="中心は、右へ 4、下へ 11 の所">
      <CAxes g={g} od={[-10, -6]} />
      <CircleEq g={g} p={4} q={-11} r={5} />
      <Sg g={g} a={c} b={z} c={ACC} w={2} />
      <Lb g={g} z={on(c, 2.5, 35)} dx={-5} dy={-6} s="5" c={ACC} size={15} bold />
      <P g={g} z={z} />
      <Lb g={g} z={z} dx={10} dy={-3} s="z" size={15} it />
      <Sg g={g} a={c} b={[4, 0]} c={MUTED} w={1.2} dash="4 3" />
      <Lb g={g} z={[4, 0]} dy={-8} s="4" c={ACC} size={14} />
      <Sg g={g} a={c} b={[0, -11]} c={HOT} w={1.2} dash="4 3" />
      <P g={g} z={[0, -11]} c={HOT} />
      <Lb g={g} z={[0, -11]} dx={-20} dy={6} s="−11" c={HOT} size={17} bold anchor="end" />
      <P g={g} z={c} c={HOT} />
      <Lb g={g} z={c} dx={6} dy={21} s="中心 4 − 11i" c={HOT} size={14} bold />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [48, 124], s: 19, x: [-1.8, 15.6], y: [-9.6, 4.6] };
  const c: Pt = [8, -3], r = Math.sqrt(33), d = Math.sqrt(73);
  const t = arg(c) + (Math.asin(r / d) * 180) / Math.PI;
  const e: Pt = [Math.sqrt(40) * Math.cos(rad(t)), Math.sqrt(40) * Math.sin(rad(t))];
  return (
    <Fig h={336} label="中心 8 − 3i の円。原点から中心までの距離は √73、原点から円に引いた接線の長さは √40、半径は √33。直角三角形なので 33 ＋ 40 ＝ 73" caption="直角三角形：半径の 2 乗 ＝ 73 − 40 ＝ 33">
      <CAxes g={g} od={[-10, 15]} />
      <CircleEq g={g} p={8} q={-3} r={r} />
      <Sg g={g} a={[0, 0]} b={c} c={ACC} w={2} />
      <Sg g={g} a={[0, 0]} b={e} c={INK} w={1.8} />
      <Sg g={g} a={c} b={e} c={HOT} w={3} />
      <Sq v={at(g, ...e)} p={g.o} q={at(g, ...c)} />
      <Lb g={g} z={[4, -1.5]} dx={-6} dy={19} s="√73" c={ACC} size={15} bold />
      <Lb g={g} z={[e[0] / 2, e[1] / 2]} dx={-4} dy={-8} s="√40" size={15} />
      <Lb g={g} z={[(c[0] + e[0]) / 2, (c[1] + e[1]) / 2]} dx={14} dy={20} s="半径 √33" c={HOT} size={15} bold anchor="start" />
      <P g={g} z={[0, 0]} />
      <P g={g} z={e} />
      <P g={g} z={c} />
      <Lb g={g} z={c} dx={6} dy={21} s="中心 8 − 3i" size={13} />
    </Fig>
  );
}
function H4() {
  const g = G4, m: Pt = [-1, 6], mp = at(g, ...m), a = at(g, ...A4), b = at(g, ...B4);
  return (
    <Fig h={272} label="A(−6 ＋ 3i) と B(4 ＋ 9i) を結ぶ線分は、中点から右へ 5、上へ 3。垂直二等分線は、中点から右へ 3、下へ 5 の向きに進む" caption="90° 回すと、横と縦が入れかわる">
      <CAxes g={g} od={[-10, 15]} />
      <LineEq g={g} a={5} b={3} c={-13} col={HOT} w={2.6} />
      <L a={a} b={b} />
      <Tick a={a} b={mp} />
      <Tick a={mp} b={b} />
      <Sg g={g} a={m} b={[4, 6]} c={ACC} w={2} />
      <Sg g={g} a={[4, 6]} b={B4} c={ACC} w={2} />
      <Lb g={g} z={[2.4, 6]} dy={16} s="5" c={ACC} size={15} bold />
      <Lb g={g} z={[4, 7.5]} dx={11} dy={5} s="3" c={ACC} size={15} bold />
      <Sg g={g} a={m} b={[-1, 1]} c={HOT} w={1.8} dash="4 3" />
      <Sg g={g} a={[-1, 1]} b={[2, 1]} c={HOT} w={1.8} dash="4 3" />
      <Lb g={g} z={[-1, 3.5]} dx={-10} dy={5} s="5" c={HOT} size={16} bold />
      <Lb g={g} z={[0.75, 1]} dy={-6} s="3" c={HOT} size={16} bold />
      <Sq v={mp} p={at(g, ...Z4)} q={a} />
      <Dot p={a} />
      <Dot p={b} />
      <Dot p={mp} />
      <T p={[a[0] + 2, a[1] + 20]} s="A(−6 ＋ 3i)" size={13} />
      <T p={[b[0] - 6, b[1] - 10]} s="B(4 ＋ 9i)" size={13} />
      <Lb g={g} z={[2, 1]} dx={8} dy={-6} s="傾き −5/3" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H5() {
  const g: Plane = { o: [84, 258], s: 18.4, x: [-2.4, 12.6], y: [-0.9, 13.4] };
  const m: Pt = [5, 5], mp = at(g, ...m), a = at(g, 1, 2), b = at(g, 9, 8), y0: Pt = [0, 35 / 3];
  return (
    <Fig h={302} label="A(1 ＋ 2i) と B(9 ＋ 8i) の中点は 5 ＋ 5i。垂直二等分線は中点から左へ 5、上へ 20/3 進んだ 35/3 で虚軸と交わる" caption="中点から左へ 5 戻ると、20/3 だけ上がる">
      <CAxes g={g} od={[-10, 15]} />
      <LineEq g={g} a={4} b={3} c={-35} col={HOT} w={2.6} />
      <L a={a} b={b} />
      <Tick a={a} b={mp} />
      <Tick a={mp} b={b} />
      <Sq v={mp} p={at(g, 2, 9)} q={b} />
      <Sg g={g} a={m} b={[0, 5]} c={ACC} w={2} />
      <Sg g={g} a={[0, 5]} b={y0} c={ACC} w={3} />
      <Lb g={g} z={[2, 5]} dy={-7} s="5" c={ACC} size={15} bold />
      <Lb g={g} z={[0, 8.4]} dx={-9} dy={5} s="20/3" c={ACC} size={15} bold anchor="end" />
      <Dot p={a} />
      <Dot p={b} />
      <Dot p={mp} />
      <T p={[a[0] + 10, a[1] + 14]} s="A(1 ＋ 2i)" size={13} anchor="start" />
      <T p={[b[0] - 4, b[1] - 10]} s="B(9 ＋ 8i)" size={13} />
      <T p={[mp[0] + 11, mp[1] + 7]} s="中点 5 ＋ 5i" size={13} anchor="start" />
      <P g={g} z={y0} c={HOT} />
      <Lb g={g} z={y0} dx={11} dy={2} s="y 切片 35/3" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
/** アポロニウスの円：円の上の z から A・B への線と、その比。 */
function Apo({ g, a, b, c, r, t, na, nb }: { g: Plane; a: Pt; b: Pt; c: Pt; r: number; t: number; na: string; nb: string }) {
  const z = on(c, r, t);
  return (
    <g>
      <CircleEq g={g} p={c[0]} q={c[1]} r={r} />
      <Sg g={g} a={z} b={a} c={ACC} w={2} />
      <Sg g={g} a={z} b={b} c={ACC} w={2} />
      <Lb g={g} z={[(z[0] + a[0]) / 2, (z[1] + a[1]) / 2]} dx={2} dy={-7} s={na} c={ACC} size={16} bold />
      <Lb g={g} z={[(z[0] + b[0]) / 2, (z[1] + b[1]) / 2]} dx={8} dy={-6} s={nb} c={ACC} size={16} bold />
      <P g={g} z={z} />
      <Lb g={g} z={z} dx={11} dy={2} s="z" size={16} it />
      <P g={g} z={a} />
      <P g={g} z={b} />
    </g>
  );
}
function H6() {
  const g: Plane = { o: [72, 208], s: 20, x: [-2, 12.6], y: [-3.8, 10] };
  const a: Pt = [4, 3], b: Pt = [2, 9], c: Pt = [14 / 3, 1];
  return (
    <Fig h={312} label="A(4 ＋ 3i) と B(2 ＋ 9i) からの距離の比が 1 対 2 の点 z の円。中心は直線 BA を A の先へ延ばした 14/3 ＋ i" caption="中心は、B から A を通りすぎた線の先">
      <CAxes g={g} od={[-10, 15]} />
      <Apo g={g} a={a} b={b} c={c} r={(4 * Math.sqrt(10)) / 3} t={38} na="1" nb="2" />
      <Sg g={g} a={b} b={c} c={HOT} w={1.8} dash="5 4" />
      <P g={g} z={a} />
      <Lb g={g} z={a} dx={8} dy={16} s="A(4 ＋ 3i)" size={13} anchor="start" />
      <Lb g={g} z={b} dx={9} dy={-5} s="B(2 ＋ 9i)" size={13} anchor="start" />
      <P g={g} z={c} c={HOT} />
      <Lb g={g} z={c} dx={9} dy={2} s="中心" c={HOT} size={14} bold anchor="start" />
      <Sg g={g} a={c} b={[c[0], 0]} c={HOT} w={1.4} dash="3 3" />
      <P g={g} z={[c[0], 0]} c={HOT} />
      <Lb g={g} z={[c[0], 0]} dy={20} s="14/3" c={HOT} size={17} bold />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [76, 252], s: 22, x: [-2, 11.6], y: [-0.9, 11] };
  const a: Pt = [5, 4], b: Pt = [7, 10], c: Pt = [19 / 4, 13 / 4], r = (3 * Math.sqrt(10)) / 4;
  const e = on(c, r, -20);
  return (
    <Fig h={296} label="A(5 ＋ 4i) と B(7 ＋ 10i) からの距離の比が 1 対 3 の点 z の円。中心は (19 ＋ 13i)/4、半径の 2 乗は 45/8" caption="A の近くを、小さく囲む円になる">
      <CAxes g={g} od={[-10, 15]} />
      <Apo g={g} a={a} b={b} c={c} r={r} t={25} na="1" nb="3" />
      <Sg g={g} a={a} b={b} c={MUTED} w={1.2} dash="4 3" />
      <Lb g={g} z={[6, 7]} dx={-8} dy={2} s="2√10" size={13} anchor="end" />
      <Lb g={g} z={a} dx={-6} dy={-9} s="A" size={13} />
      <Lb g={g} z={b} dx={9} dy={2} s="B(7 ＋ 10i)" size={13} anchor="start" />
      <Sg g={g} a={c} b={e} c={HOT} w={3} />
      <P g={g} z={c} c={HOT} />
      <Lb g={g} z={c} dx={-6} dy={17} s="中心" c={HOT} size={13} bold />
      <Lb g={g} z={e} dx={8} dy={8} s="r² ＝ 45/8" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
function H8() {
  const g: Plane = { o: [196, 262], s: 12.4, x: [-12.4, 11.8], y: [-1.2, 20.2] };
  const a: Pt = [6, 2], b: Pt = [1, 7], c: Pt = [-3, 11];
  return (
    <Fig h={306} label="中心 −3 ＋ 11i、B(1 ＋ 7i)、A(6 ＋ 2i) は一直線に並ぶ。横の距離は、中心から B までが 4、中心から A までが 9" caption="中心からの横の距離 4 と 9 の比が k²">
      <CAxes g={g} od={[-10, 15]} />
      <CircleEq g={g} p={-3} q={11} r={6 * Math.SQRT2} />
      <Sg g={g} a={c} b={a} w={1.8} />
      <Sg g={g} a={c} b={[-3, 0]} c={MUTED} w={1.1} dash="3 3" />
      <Sg g={g} a={b} b={[1, 0]} c={MUTED} w={1.1} dash="3 3" />
      <Arrow a={at(g, -3, 4)} b={at(g, 1, 4)} c={HOT} w={2.4} />
      <Arrow a={at(g, -3, 0)} b={at(g, 6, 0)} c={HOT} w={2.4} />
      <Sg g={g} a={a} b={[6, 0]} c={MUTED} w={1.1} dash="3 3" />
      <Lb g={g} z={[-1.5, 4]} dy={-7} s="4" c={HOT} size={16} bold />
      <Lb g={g} z={[3.4, 0]} dy={-6} s="9" c={HOT} size={16} bold />
      <Lb g={g} z={[-3, 0]} dy={17} s="−3" size={13} />
      <Lb g={g} z={[1, 0]} dy={17} s="1" size={13} />
      <Lb g={g} z={[6, 0]} dy={17} s="6" size={13} />
      <P g={g} z={a} />
      <P g={g} z={b} />
      <P g={g} z={c} />
      <Lb g={g} z={a} dx={8} dy={-5} s="A(6 ＋ 2i)" size={13} anchor="start" />
      <Lb g={g} z={b} dx={6} dy={-6} s="B" size={13} anchor="start" />
      <Lb g={g} z={c} dx={14} dy={-10} s="中心 −3 ＋ 11i" size={13} anchor="end" />
      <Lb g={g} z={[6.6, 15]} s="k² ＝ 4/9" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} z={[6.6, 13]} s="k ＝ 2/3" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [58, 126], s: 3.6, x: [-14, 81], y: [-54, 33.4] };
  const c: Pt = [2, -5], l = 6 * Math.sqrt(29), t = arg(c) + 50;
  const d: Pt = [l * Math.cos(rad(t)), l * Math.sin(rad(t))];
  const z = on(c, 7, 200), w = on(d, 42, 250);
  return (
    <Fig h={348} label="中心 2 − 5i、半径 7 の小さい円が、原点を中心に 50° 回って 6 倍に広がり、半径 42 の大きい円になる" caption="50° 回って 6 倍に広がる。半径も 7 × 6">
      <CAxes g={g} od={[-9, -6]} />
      <CircleEq g={g} p={c[0]} q={c[1]} r={7} col={ACC} w={2} />
      <CircleEq g={g} p={d[0]} q={d[1]} r={42} w={2} />
      <Sg g={g} a={[0, 0]} b={c} c={ACC} w={1.4} />
      <Sg g={g} a={[0, 0]} b={d} c={MUTED} w={1.3} dash="4 3" />
      <Turn o={g.o} r={46} a1={arg(c)} a2={t} c={ACC} w={1.6} />
      <T p={[g.o[0] + 46, g.o[1] + 42]} s="50°" c={ACC} size={13} anchor="start" />
      <Sg g={g} a={c} b={z} c={ACC} w={2} />
      <P g={g} z={c} c={ACC} />
      <Lb g={g} z={z} dx={-7} dy={7} s="7" c={ACC} size={15} bold anchor="end" />
      <Sg g={g} a={d} b={w} c={HOT} w={3} />
      <P g={g} z={d} />
      <Lb g={g} z={on(d, 21, 250)} dx={10} dy={6} s="42" c={HOT} size={18} bold anchor="start" />
      <Lb g={g} z={d} dx={8} dy={5} s="もとの中心の行き先" size={12} anchor="start" />
      <Lb g={g} z={[1.5, -19]} dy={2} s="z の円" c={ACC} size={13} anchor="start" />
      <Lb g={g} z={on(d, 42, 48)} dx={10} dy={-6} s="w の円" size={13} anchor="start" />
    </Fig>
  );
}
function H10() {
  const g: Plane = { o: [250, 210], s: 4.2, x: [-58, 20], y: [-26, 46] };
  const c: Pt = [-1, 4], d: Pt = [-24, 11], e: Pt = [-18, 8], R = 5 * Math.sqrt(41);
  return (
    <Fig h={346} label="中心 −1 ＋ 4i の円が、4 ＋ 5i をかけて −24 ＋ 11i へ、6 − 3i を足して −18 ＋ 8i へ移る。大きい円の中心は −18 ＋ 8i" caption="中心だけを追う：かけて、足して −18 ＋ 8i">
      <CAxes g={g} od={[10, 15]} />
      <CircleEq g={g} p={c[0]} q={c[1]} r={5} col={ACC} w={2} />
      <CircleEq g={g} p={d[0]} q={d[1]} r={R} col={MUTED} w={1.2} dash="4 4" />
      <CircleEq g={g} p={e[0]} q={e[1]} r={R} w={2} />
      <Ar g={g} a={c} b={d} c={ACC} w={1.8} dash="5 3" />
      <Ar g={g} a={d} b={e} c={HOT} w={2.4} />
      <P g={g} z={c} c={ACC} />
      <P g={g} z={d} c={MUTED} />
      <P g={g} z={e} c={HOT} />
      <Lb g={g} z={c} dx={-3} dy={39} s="−1 ＋ 4i" c={ACC} size={13} anchor="end" />
      <Lb g={g} z={[-12.5, 7.5]} dy={-12} s="× (4 ＋ 5i)" c={ACC} size={13} />
      <Lb g={g} z={d} dx={-7} dy={-7} s="−24 ＋ 11i" size={13} anchor="end" />
      <Lb g={g} z={d} dx={-4} dy={16} s="＋ (6 − 3i)" c={HOT} size={13} anchor="end" />
      <Lb g={g} z={e} dx={-54} dy={54} s="中心 −18 ＋ 8i" c={HOT} size={16} bold />
      <Lb g={g} z={on(e, R, 50)} dx={8} dy={-4} s="w の円" size={13} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_math3_cpx_locus_01_1>>": H1,
  "<<HGH_math3_cpx_locus_01_2>>": H2,
  "<<HGH_math3_cpx_locus_01_3>>": H3,
  "<<HGH_math3_cpx_locus_01_4>>": H4,
  "<<HGH_math3_cpx_locus_01_5>>": H5,
  "<<HGH_math3_cpx_locus_01_6>>": H6,
  "<<HGH_math3_cpx_locus_01_7>>": H7,
  "<<HGH_math3_cpx_locus_01_8>>": H8,
  "<<HGH_math3_cpx_locus_01_9>>": H9,
  "<<HGH_math3_cpx_locus_01_10>>": H10,
  "<<HGS_math3_cpx_locus_01_4>>": S4,
};
