/** 高校・図形と方程式「円の接線の公式」：問題の図（HGS）とヒント3の図（HGH）。円・接線・接点は、問題の式から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, Head, HOT, INK, L, MUTED, Q, Sq, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at, Axes, CircleEq, LineEq } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/** 図の中の文字：座標 (x, y) に置く。 */
type Lab = { x: number; y: number; s: string; c?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" };
function Labs({ g, v }: { g: Plane; v: Lab[] }) {
  return (
    <g>
      {v.map((t) => (
        <T key={t.s} p={at(g, t.x, t.y)} s={t.s} c={t.c} size={t.size ?? 13} bold={t.bold} anchor={t.anchor} />
      ))}
    </g>
  );
}

/** 軸（目盛りなし）。O の字を右下に、y の字を左に置けるもの（線と重なる図で使う）。 */
function Axes2({ g, oRight = false, yLeft = false }: { g: Plane; oRight?: boolean; yLeft?: boolean }) {
  const xe = at(g, g.x[1], 0);
  const ye = at(g, 0, g.y[1]);
  return (
    <g>
      <L a={at(g, g.x[0], 0)} b={xe} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={ye} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      <T p={[xe[0] + 2, xe[1] - 8]} s="x" c={MUTED} size={13} it />
      <T p={[ye[0] + (yLeft ? -11 : 11), ye[1] + 8]} s="y" c={MUTED} size={13} it />
      <T p={[g.o[0] + (oRight ? 9 : -9), g.o[1] + 15]} s="O" size={13} />
    </g>
  );
}

/** 円 x² + y² = r2 と、円の上の点 (a, b) での接線。半径 OP を、横 a と縦 b（赤）に分ける。 */
function Tangent({ g, r2, a, b, labs }: { g: Plane; r2: number; a: number; b: number; labs: Lab[] }) {
  const p = at(g, a, b);
  const c = at(g, a, 0);
  return (
    <g>
      <Axes2 g={g} oRight={a < 0} />
      <CircleEq g={g} p={0} q={0} r={Math.sqrt(r2)} fill={FILL} />
      <LineEq g={g} a={a} b={b} c={-r2} w={1.8} />
      <L a={g.o} b={p} c={INK} w={1.6} />
      <L a={g.o} b={c} c={HOT} w={3} />
      <L a={c} b={p} c={HOT} w={3} />
      <Sq v={p} p={g.o} q={at(g, a + b, b - a)} />
      <Dot p={p} />
      <Labs g={g} v={labs} />
    </g>
  );
}

function H1() {
  const g: Plane = { o: [140, 142], s: 32, x: [-3.9, 5.6], y: [-3.6, 3.9] };
  return (
    <Fig h={286} label="円 x²＋y²＝10 と、点 P(3, 1) での接線 3x＋y＝10。半径 OP は横に 3、縦に 1 進み、接線と垂直" caption="係数 3 と 1 は、半径 OP の横と縦">
      <Tangent g={g} r2={10} a={3} b={1} labs={[
        { x: 1.5, y: -0.55, s: "3", c: HOT, size: 16, bold: true },
        { x: 2.6, y: 0.25, s: "1", c: HOT, size: 16, bold: true },
        { x: 1.35, y: 0.7, s: "√10", size: 13 },
        { x: 3.2, y: 1.1, s: "P(3, 1)", anchor: "start" },
        { x: 2.75, y: 2.9, s: "3x＋y＝10", bold: true, anchor: "start" },
        { x: -3.9, y: 3.1, s: "x²＋y²＝10", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [140, 160], s: 29, x: [-4.3, 6.4], y: [-3.9, 5] };
  return (
    <Fig h={296} label="円 x²＋y²＝13 と、点 P(2, 3) での接線 2x＋3y＝13。半径 OP は横に 2、縦に 3 進み、OP の 2 乗が 13" caption="横 2 と縦 3 が係数、OP² ＝ 13 が右辺">
      <Tangent g={g} r2={13} a={2} b={3} labs={[
        { x: 1, y: -0.6, s: "2", c: HOT, size: 16, bold: true },
        { x: 2.2, y: 1.2, s: "3", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 2.15, y: 3.25, s: "P(2, 3)", anchor: "start" },
        { x: 3.7, y: 2.2, s: "2x＋3y＝13", bold: true, anchor: "start" },
        { x: -4.4, y: 3.5, s: "x²＋y²＝13", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [130, 148], s: 20, x: [-5.9, 9.6], y: [-5.7, 6.5] };
  return (
    <Fig h={286} label="円 x²＋y²＝25 と、点 P(4, 3) での接線 4x＋3y＝25。半径 OP は横に 4、縦に 3 進み、長さは 5" caption="横 4・縦 3・半径 5 の直角三角形">
      <Tangent g={g} r2={25} a={4} b={3} labs={[
        { x: 2, y: -0.85, s: "4", c: HOT, size: 16, bold: true },
        { x: 3.6, y: 0.75, s: "3", c: HOT, size: 16, bold: true, anchor: "end" },
        { x: 1.7, y: 1.8, s: "5", size: 14, anchor: "end" },
        { x: 4.4, y: 3.1, s: "P(4, 3)", anchor: "start" },
        { x: 2.9, y: 5.4, s: "4x＋3y＝25", bold: true, anchor: "start" },
        { x: -6.3, y: 4.8, s: "x²＋y²＝25", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H4() {
  const g: Plane = { o: [180, 158], s: 25, x: [-6.6, 6.6], y: [-4.6, 5.9] };
  return (
    <Fig h={296} label="円 x²＋y²＝17 と、点 P(−1, 4) での接線 −x＋4y＝17。半径 OP は左へ 1、上へ 4 進む" caption="左へ 1、上へ 4 だから、係数は −1 と 4">
      <Tangent g={g} r2={17} a={-1} b={4} labs={[
        { x: -0.6, y: -0.8, s: "−1", c: HOT, size: 16, bold: true },
        { x: -1.2, y: 1.8, s: "4", c: HOT, size: 16, bold: true, anchor: "end" },
        { x: -1.2, y: 4.25, s: "P(−1, 4)", anchor: "end" },
        { x: 2.6, y: 4.1, s: "−x＋4y＝17", bold: true, anchor: "start" },
        { x: -6.6, y: -3.7, s: "x²＋y²＝17", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H5() {
  const g: Plane = { o: [180, 158], s: 20, x: [-8, 8], y: [-5.8, 7.4] };
  return (
    <Fig h={300} label="円 x²＋y²＝29 と、点 P(−2, 5) での接線 −2x＋5y＝29。半径 OP は左へ 2、上へ 5 進む" caption="左へ 2、上へ 5。係数は −2 と 5">
      <Tangent g={g} r2={29} a={-2} b={5} labs={[
        { x: -1.2, y: -0.9, s: "−2", c: HOT, size: 16, bold: true },
        { x: -2.3, y: 2, s: "5", c: HOT, size: 16, bold: true, anchor: "end" },
        { x: -2.3, y: 5.4, s: "P(−2, 5)", anchor: "end" },
        { x: 2.7, y: 5.6, s: "−2x＋5y＝29", bold: true, anchor: "start" },
        { x: -8.2, y: -4.8, s: "x²＋y²＝29", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H6() {
  const g: Plane = { o: [160, 134], s: 21, x: [-6.6, 8.6], y: [-6.6, 5.4] };
  return (
    <Fig h={300} label="円 x²＋y²＝20 と、点 P(2, −4) での接線 2x−4y＝20。半径 OP は右へ 2、下へ 4 進む" caption="右へ 2、下へ 4 だから、係数は 2 と −4">
      <Tangent g={g} r2={20} a={2} b={-4} labs={[
        { x: 1, y: 0.35, s: "2", c: HOT, size: 16, bold: true },
        { x: 2.3, y: -2, s: "−4", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 2.3, y: -5, s: "P(2, −4)", anchor: "start" },
        { x: 4.8, y: -3.6, s: "2x−4y＝20", bold: true, anchor: "start" },
        { x: -7, y: 4.2, s: "x²＋y²＝20", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [140, 178], s: 17.5, x: [-7, 11.6], y: [-5.8, 9.6] };
  const p = at(g, 3, 4);
  const w = at(g, 6, 8);
  return (
    <Fig h={312} label="円 x²＋y²＝25 と接線 6x＋8y＝50。点 (6, 8) は円の外にあり、原点との真ん中の点 (3, 4) が円の上の接点" caption="(6, 8) は円の外。半分の (3, 4) が接点">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={5} fill={FILL} />
      <LineEq g={g} a={6} b={8} c={-50} w={1.8} />
      <L a={p} b={w} c={MUTED} w={1.5} dash="4 3" />
      <L a={g.o} b={p} c={HOT} w={3} />
      <Sq v={p} p={g.o} q={at(g, 7, 1)} />
      <Dot p={w} c={MUTED} />
      <circle cx={p[0]} cy={p[1]} r="4.6" fill={HOT} />
      <Labs g={g} v={[
        { x: 4.3, y: 4.2, s: "P(3, 4)", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 6.4, y: 7.8, s: "(6, 8)", c: MUTED, anchor: "start" },
        { x: 5.1, y: 2.9, s: "6x＋8y＝50", bold: true, anchor: "start" },
        { x: 6.4, y: 1.7, s: "（3x＋4y＝25）", anchor: "start" },
        { x: -7.4, y: 5.2, s: "x²＋y²＝25", anchor: "start" },
      ]} />
    </Fig>
  );
}

/** 円 x² + y² = r2 と、2 つの接点 t・u で引いた接線（同じ色）。 */
function Two({ g, r2, t, u, w = 1.8, yLeft = false }: { yLeft?: boolean; g: Plane; r2: number; t: Pt; u: Pt; w?: number }) {
  return (
    <g>
      <Axes2 g={g} yLeft={yLeft} />
      <CircleEq g={g} p={0} q={0} r={Math.sqrt(r2)} fill={FILL} />
      <LineEq g={g} a={t[0]} b={t[1]} c={-r2} w={w} />
      <LineEq g={g} a={u[0]} b={u[1]} c={-r2} w={w} />
    </g>
  );
}
const G8: Plane = { o: [140, 144], s: 39, x: [-3, 5.2], y: [-2.9, 3.3] };
const G9: Plane = { o: [140, 148], s: 31, x: [-3.9, 6.6], y: [-3.8, 4.4] };
const G10: Plane = { o: [130, 142], s: 20, x: [-6, 10.6], y: [-6, 6.4] };

function S8() {
  const g = G8;
  return (
    <Fig h={286} label="円 x²＋y²＝5 と、外側の点 (3, 1) から引いた 2 本の接線。2 つの接点の座標はたずねている値" caption="接点 (a, b) は 2 つ。大きいほうの a は？">
      <Two g={g} r2={5} t={[1, 2]} u={[2, -1]} />
      <Dot p={at(g, 1, 2)} c={ACC} />
      <Dot p={at(g, 2, -1)} c={ACC} />
      <Dot p={at(g, 3, 1)} />
      <Labs g={g} v={[
        { x: 3.25, y: 1.1, s: "(3, 1)", anchor: "start" },
        { x: 1.1, y: 2.3, s: "接点", c: ACC, anchor: "start" },
        { x: 2.2, y: -1.3, s: "接点 ", c: ACC, anchor: "start" },
        { x: -3.2, y: 2.3, s: "x²＋y²＝5", anchor: "start" },
      ]} />
    </Fig>
  );
}
function S9() {
  const g = G9;
  return (
    <Fig h={292} label="円 x²＋y²＝10 と、外側の点 (4, 2) から引いた 2 本の接線。2 つの接点の座標はたずねている値" caption="接点 (a, b) は 2 つ。大きいほうの a は？">
      <Two g={g} r2={10} t={[1, 3]} u={[3, -1]} />
      <Dot p={at(g, 1, 3)} c={ACC} />
      <Dot p={at(g, 3, -1)} c={ACC} />
      <Dot p={at(g, 4, 2)} />
      <Labs g={g} v={[
        { x: 4.3, y: 2.2, s: "(4, 2)", anchor: "start" },
        { x: 1.1, y: 3.35, s: "接点", c: ACC, anchor: "start" },
        { x: 3.25, y: -1.35, s: "接点 ", c: ACC, anchor: "start" },
        { x: -4.2, y: 3.2, s: "x²＋y²＝10", anchor: "start" },
      ]} />
    </Fig>
  );
}
function S10() {
  const g = G10;
  return (
    <Fig h={286} label="円 x²＋y²＝25 と、接点 (3, 4)、(4, −3) での 2 本の接線。2 本は円の外の点 Q から引いたもの" caption="点 Q の x 座標は？">
      <Two g={g} r2={25} t={[3, 4]} u={[4, -3]} yLeft />
      <Dot p={at(g, 3, 4)} />
      <Dot p={at(g, 4, -3)} />
      <Dot p={at(g, 7, 1)} c={ACC} />
      <Q p={at(g, 8.3, 1.1)} s="Q" />
      <Labs g={g} v={[
        { x: 3.2, y: 4.6, s: "(3, 4)", anchor: "start" },
        { x: 4.5, y: -3.7, s: "(4, −3)", anchor: "start" },
        { x: -6.3, y: 4.8, s: "x²＋y²＝25", anchor: "start" },
      ]} />
    </Fig>
  );
}

function H8() {
  const g = G8;
  return (
    <Fig h={286} label="円 x²＋y²＝5 と外側の点 (3, 1) からの接線。2 つの接点 (1, 2) と (2, −1) は、直線 3x＋y＝5 と円の交点" caption="接点は、円と直線 3x＋y＝5 の交点">
      <Two g={g} r2={5} t={[1, 2]} u={[2, -1]} w={1.5} />
      <LineEq g={g} a={3} b={1} c={-5} col={HOT} w={2.8} />
      <Dot p={at(g, 1, 2)} c={HOT} />
      <circle cx={at(g, 2, -1)[0]} cy={at(g, 2, -1)[1]} r="4.6" fill={HOT} />
      <Dot p={at(g, 3, 1)} />
      <Labs g={g} v={[
        { x: 3.25, y: 1.1, s: "(3, 1)", anchor: "start" },
        { x: 1.25, y: 2.1, s: "(1, 2)", c: HOT, anchor: "start" },
        { x: 2.25, y: -1.2, s: "(2, −1)", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 0.95, y: 2.85, s: "3x＋y＝5", c: HOT, size: 14, bold: true, anchor: "start" },
        { x: -3.2, y: 2.3, s: "x²＋y²＝5", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H9() {
  const g = G9;
  return (
    <Fig h={292} label="円 x²＋y²＝10 と外側の点 (4, 2) からの接線。2 つの接点 (1, 3) と (3, −1) は、直線 4x＋2y＝10 と円の交点" caption="接点は、円と直線 4x＋2y＝10 の交点">
      <Two g={g} r2={10} t={[1, 3]} u={[3, -1]} w={1.5} yLeft />
      <LineEq g={g} a={4} b={2} c={-10} col={HOT} w={2.8} />
      <Dot p={at(g, 1, 3)} c={HOT} />
      <circle cx={at(g, 3, -1)[0]} cy={at(g, 3, -1)[1]} r="4.6" fill={HOT} />
      <Dot p={at(g, 4, 2)} />
      <Labs g={g} v={[
        { x: 4.3, y: 2.2, s: "(4, 2)", anchor: "start" },
        { x: 1.4, y: 3.1, s: "(1, 3)", c: HOT, anchor: "start" },
        { x: 3.35, y: -1.2, s: "(3, −1)", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 0.75, y: 4, s: "4x＋2y＝10", c: HOT, size: 14, bold: true, anchor: "start" },
        { x: -4.2, y: 3.2, s: "x²＋y²＝10", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H10() {
  const g = G10;
  const z = at(g, 7, 1);
  return (
    <Fig h={286} label="円 x²＋y²＝25 と、接点 (3, 4) での接線 3x＋4y＝25、接点 (4, −3) での接線 4x−3y＝25。2 本の交点が Q(7, 1)" caption="Q は、2 本の接線がともに通る点">
      <Two g={g} r2={25} t={[3, 4]} u={[4, -3]} yLeft />
      <LineEq g={g} a={3} b={4} c={-25} col={HOT} w={2.4} />
      <LineEq g={g} a={4} b={-3} c={-25} col={HOT} w={2.4} />
      <Dot p={at(g, 3, 4)} />
      <Dot p={at(g, 4, -3)} />
      <circle cx={z[0]} cy={z[1]} r="4.6" fill={HOT} />
      <Labs g={g} v={[
        { x: 7.8, y: 0.9, s: "Q(7, 1)", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 3.2, y: 4.6, s: "(3, 4)", anchor: "start" },
        { x: 4.5, y: -3.7, s: "(4, −3)", anchor: "start" },
        { x: 4.6, y: 3.6, s: "3x＋4y＝25", c: HOT, anchor: "start" },
        { x: 5.9, y: -1.9, s: "4x−3y＝25", c: HOT, anchor: "start" },
        { x: -6.3, y: 4.8, s: "x²＋y²＝25", anchor: "start" },
      ]} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_adv_circle_tangent_01_8>>": S8,
  "<<HGS_adv_circle_tangent_01_9>>": S9,
  "<<HGS_adv_circle_tangent_01_10>>": S10,
  "<<HGH_adv_circle_tangent_01_1>>": H1,
  "<<HGH_adv_circle_tangent_01_2>>": H2,
  "<<HGH_adv_circle_tangent_01_3>>": H3,
  "<<HGH_adv_circle_tangent_01_4>>": H4,
  "<<HGH_adv_circle_tangent_01_5>>": H5,
  "<<HGH_adv_circle_tangent_01_6>>": H6,
  "<<HGH_adv_circle_tangent_01_7>>": H7,
  "<<HGH_adv_circle_tangent_01_8>>": H8,
  "<<HGH_adv_circle_tangent_01_9>>": H9,
  "<<HGH_adv_circle_tangent_01_10>>": H10,
};
