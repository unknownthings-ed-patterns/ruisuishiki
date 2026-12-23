/** 高校・いろいろな曲線「接線の公式」：問題の図（HGS）とヒント3の図（HGH）。曲線・接線・接点は、問題の式から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, Head, HOT, INK, L, MUTED, T, poly, Arc } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at, CircleEq, LineEq } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/** x・y の範囲と 1 目盛り s px から、図の幅 360 のまん中に座標平面を置く。 */
function mk(x: Pt, y: Pt, s: number): Plane {
  return { o: [180 - (s * (x[0] + x[1])) / 2, 14 + y[1] * s], s, x, y };
}
const hOf = (g: Plane) => 14 + (g.y[1] - g.y[0]) * g.s + 38;

/** 図の中の文字：座標 (x, y) から画面で (dx, dy) だけずらして置く。 */
type Lab = { x: number; y: number; dx?: number; dy?: number; s: string; c?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" };
function Labs({ g, v }: { g: Plane; v: Lab[] }) {
  return (
    <g>
      {v.map((t) => {
        const p = at(g, t.x, t.y);
        return <T key={t.s} p={[p[0] + (t.dx ?? 0), p[1] + (t.dy ?? 0)]} s={t.s} c={t.c} size={t.size ?? 13} bold={t.bold} anchor={t.anchor} />;
      })}
    </g>
  );
}

/** 軸（目盛りなし）。O の字を右下に、y の字を左に置けるもの。 */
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

/** 楕円 (x − p)²/a2 ＋ (y − q)²/b2 ＝ 1。 */
function Ell({ g, a2, b2, p = 0, q = 0, col = INK, w = 1.8, fill = FILL }: { g: Plane; a2: number; b2: number; p?: number; q?: number; col?: string; w?: number; fill?: string }) {
  const c = at(g, p, q);
  return <ellipse cx={c[0]} cy={c[1]} rx={Math.sqrt(a2) * g.s} ry={Math.sqrt(b2) * g.s} fill={fill} stroke={col} strokeWidth={w} />;
}

/** 双曲線 (x − p)²/a2 − (y − q)²/b2 ＝ 1 の左右の曲線（見せる範囲の中だけ）。 */
function Hyp({ g, a2, b2, p = 0, q = 0, col = INK, w = 1.8 }: { g: Plane; a2: number; b2: number; p?: number; q?: number; col?: string; w?: number }) {
  const ys = Array.from({ length: 241 }, (_, i) => g.y[0] + ((g.y[1] - g.y[0]) * i) / 240);
  return (
    <g>
      {[1, -1].map((k) => {
        const pts = ys.map((y): Pt => [p + k * Math.sqrt(a2 * (1 + (y - q) ** 2 / b2)), y]).filter(([x]) => x >= g.x[0] && x <= g.x[1]);
        return <polyline key={k} points={poly(...pts.map(([x, y]) => at(g, x, y)))} fill="none" stroke={col} strokeWidth={w} />;
      })}
    </g>
  );
}

/** 放物線 y² ＝ k x。 */
function Par({ g, k, to, col = INK, w = 1.8 }: { g: Plane; k: number; to: number; col?: string; w?: number }) {
  const ys = Array.from({ length: 121 }, (_, i) => -to + (2 * to * i) / 120);
  return <polyline points={poly(...ys.map((y) => at(g, (y * y) / k, y)))} fill="none" stroke={col} strokeWidth={w} />;
}

/** 横と縦の赤い道のり a → c → b（傾き・座標の読みとり）。 */
function Leg({ g, a, c, b, w = 3 }: { g: Plane; a: Pt; c: Pt; b: Pt; w?: number }) {
  return <polyline points={poly(at(g, ...a), at(g, ...c), at(g, ...b))} fill="none" stroke={HOT} strokeWidth={w} />;
}

function Big({ g, x, y }: { g: Plane; x: number; y: number }) {
  const p = at(g, x, y);
  return <circle cx={p[0]} cy={p[1]} r="4.6" fill={HOT} />;
}

const G1 = mk([-6.5, 10], [-5.6, 7.4], 19);
const G4 = mk([-6, 9.4], [-7.6, 5.6], 18);
const G5 = mk([-7.2, 10.8], [-4.8, 6.4], 17.5);
const G6 = mk([-7, 9], [-7, 9], 15.5);
const G7 = mk([-5, 11.5], [-4.6, 18.6], 11.5);
const G8 = mk([-7.5, 10.5], [-8, 9], 15);
const G9 = mk([-7, 7], [-6.2, 6.4], 21);
const G10 = mk([-4.8, 9.2], [-4.6, 5.4], 23);

function S1() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="楕円 x²/27＋y²/24＝1 と、点 (3, 4) での接線。接線の傾きはたずねている値" caption="点 (3, 4) での接線の傾きは？">
      <Axes2 g={g} />
      <Ell g={g} a2={27} b2={24} />
      <LineEq g={g} a={2} b={3} c={-18} w={1.8} />
      <Dot p={at(g, 3, 4)} />
      <Labs g={g} v={[
        { x: -6.5, y: 6.4, dx: -14, dy: 2, s: "x²/27＋y²/24＝1", anchor: "start" },
        { x: 3, y: 4, dx: 6, dy: -8, s: "(3, 4)", anchor: "start" },
        { x: 6.5, y: 1.67, dx: 8, dy: -6, s: "傾きは？", c: ACC, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H1() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="楕円 x²/27＋y²/24＝1 と、点 (3, 4) での接線。接点から右へ 3 進むと 2 下がる" caption="接点から右へ 3 進むと、2 下がる">
      <Axes2 g={g} />
      <Ell g={g} a2={27} b2={24} />
      <LineEq g={g} a={2} b={3} c={-18} w={1.8} />
      <Leg g={g} a={[3, 4]} c={[6, 4]} b={[6, 2]} />
      <Dot p={at(g, 3, 4)} />
      <Labs g={g} v={[
        { x: -6.5, y: 6.4, dx: -14, dy: 2, s: "x²/27＋y²/24＝1", anchor: "start" },
        { x: 3, y: 4, dx: -8, dy: -10, s: "(3, 4)", anchor: "start" },
        { x: 5, y: 4, dx: 4, dy: -8, s: "3", c: HOT, size: 16, bold: true },
        { x: 6, y: 3, dx: 7, dy: 6, s: "−2", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 4, y: 5.8, dx: 0, dy: 0, s: "傾き −2/3", c: HOT, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H2() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="点 (3, 4) を通る傾き −2/3 の接線。接点から左へ 3 もどると 2 上がり、y 軸と高さ 6 で交わる" caption="左へ 3 もどると、4 から 2 上がる">
      <Axes2 g={g} yLeft />
      <Ell g={g} a2={27} b2={24} />
      <LineEq g={g} a={2} b={3} c={-18} w={1.8} />
      <Leg g={g} a={[3, 4]} c={[0, 4]} b={[0, 6]} />
      <Dot p={at(g, 3, 4)} />
      <Big g={g} x={0} y={6} />
      <Labs g={g} v={[
        { x: -6.5, y: 6.4, dx: -14, dy: 2, s: "x²/27＋y²/24＝1", anchor: "start" },
        { x: 3, y: 4, dx: 6, dy: -8, s: "(3, 4)", anchor: "start" },
        { x: 1.5, y: 4, dx: 0, dy: 17, s: "3", c: HOT, size: 16, bold: true },
        { x: 0, y: 5.3, dx: -8, dy: 4, s: "2", c: HOT, size: 15, bold: true, anchor: "end" },
        { x: 0, y: 6, dx: 8, dy: -8, s: "6", c: HOT, size: 18, bold: true, anchor: "start" },
        { x: 6, y: 2, dx: 8, dy: -4, s: "傾き −2/3", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H3() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="直線 x/9＋y/6＝1 は、x 軸と 9、y 軸と 6 で交わり、楕円 x²/27＋y²/24＝1 に点 (3, 4) でふれる" caption="置きかえた直線は、(3, 4) でふれる">
      <Axes2 g={g} yLeft />
      <Ell g={g} a2={27} b2={24} />
      <LineEq g={g} a={2} b={3} c={-18} col={HOT} w={2.8} />
      <Dot p={at(g, 3, 4)} />
      <Dot p={at(g, 9, 0)} c={HOT} />
      <Big g={g} x={0} y={6} />
      <Labs g={g} v={[
        { x: -6.5, y: 6.4, dx: -14, dy: 2, s: "x²/27＋y²/24＝1", anchor: "start" },
        { x: 3, y: 4, dx: 6, dy: -8, s: "(3, 4)", anchor: "start" },
        { x: 9, y: 0, dx: -4, dy: 18, s: "9", c: HOT, size: 14 },
        { x: 0, y: 6, dx: 8, dy: -8, s: "6", c: HOT, size: 18, bold: true, anchor: "start" },
        { x: 5.6, y: 2.3, dx: 10, dy: -4, s: "x/9＋y/6＝1", c: HOT, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H4() {
  const g = G4;
  return (
    <Fig h={hOf(g)} label="楕円 3x²＋2y²＝35 と、点 (3, 2) での接線 9x＋4y＝35。右へ 4 進むと 9 下がる。傾き −1 の点線は、楕円の中を通ってしまう" caption="傾き −1 の直線は、楕円の中を通る">
      <Axes2 g={g} />
      <Ell g={g} a2={35 / 3} b2={35 / 2} />
      <LineEq g={g} a={1} b={1} c={-5} col={MUTED} w={1.5} dash="5 4" />
      <LineEq g={g} a={9} b={4} c={-35} w={1.8} />
      <Leg g={g} a={[3, 2]} c={[7, 2]} b={[7, -7]} />
      <Dot p={at(g, 3, 2)} />
      <Labs g={g} v={[
        { x: -5.8, y: -5, dx: 0, dy: 0, s: "3x²＋2y²＝35", anchor: "start" },
        { x: 3, y: 2, dx: 8, dy: -7, s: "(3, 2)", anchor: "start" },
        { x: 5.6, y: 2, dx: 4, dy: -8, s: "4", c: HOT, size: 16, bold: true },
        { x: 7, y: -4.6, dx: 7, dy: 6, s: "−9", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 5.6, y: -6, dx: -4, dy: 4, s: "9x＋4y＝35", bold: true, anchor: "end" },
        { x: 0.2, y: 4.8, dx: -14, dy: -2, s: "傾き −1", c: MUTED, anchor: "end" },
      ]} />
    </Fig>
  );
}
function H5() {
  const g = G5;
  return (
    <Fig h={hOf(g)} label="楕円 x²/40＋y²/15＝1 と直線 x＋2y＝10。ふれる点は、右へ 4、上へ 3 の (4, 3)" caption="ふれる点は、右へ 4、上へ 3">
      <Axes2 g={g} />
      <Ell g={g} a2={40} b2={15} />
      <LineEq g={g} a={1} b={2} c={-10} w={1.8} />
      <Leg g={g} a={[0, 0]} c={[4, 0]} b={[4, 3]} />
      <Big g={g} x={4} y={3} />
      <Labs g={g} v={[
        { x: -7, y: -4.8, dx: 0, dy: 4, s: "x²/40＋y²/15＝1", anchor: "start" },
        { x: 2, y: 0, dx: 0, dy: 18, s: "4", c: HOT, size: 18, bold: true },
        { x: 4, y: 1.5, dx: 7, dy: 5, s: "3", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 4, y: 3, dx: 6, dy: -9, s: "(4, 3)", c: HOT, bold: true, anchor: "start" },
        { x: 7.4, y: 1.3, dx: 4, dy: -8, s: "x＋2y＝10", anchor: "start" },
      ]} />
    </Fig>
  );
}
function S6() {
  const g = G6;
  return (
    <Fig h={hOf(g)} label="双曲線 x²/4−y²/12＝1 と、右の曲線の上の点 (4, 6) での接線。接線の傾きはたずねている値" caption="点 (4, 6) での接線の傾きは？">
      <Axes2 g={g} />
      <Hyp g={g} a2={4} b2={12} />
      <LineEq g={g} a={2} b={-1} c={-2} w={1.8} />
      <Dot p={at(g, 4, 6)} />
      <Labs g={g} v={[
        { x: 4.1, y: -5.5, dx: 12, dy: 4, s: "x²/4−y²/12＝1", anchor: "start" },
        { x: 4, y: 6, dx: 10, dy: 8, s: "(4, 6)", anchor: "start" },
        { x: 4, y: 3.4, dx: 4, dy: 0, s: "傾きは？", c: ACC, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H6() {
  const g = G6;
  return (
    <Fig h={hOf(g)} label="双曲線 x²/4−y²/12＝1 と、点 (4, 6) での接線 x−y/2＝1。x 軸の点 (1, 0) から右へ 3、上へ 6 で接点に着く" caption="(1, 0) から右へ 3、上へ 6 で接点">
      <Axes2 g={g} />
      <Hyp g={g} a2={4} b2={12} />
      <LineEq g={g} a={2} b={-1} c={-2} w={1.8} />
      <Leg g={g} a={[1, 0]} c={[4, 0]} b={[4, 6]} />
      <Dot p={at(g, 4, 6)} />
      <Dot p={at(g, 1, 0)} />
      <Labs g={g} v={[
        { x: 4.1, y: -5.5, dx: 12, dy: 4, s: "x²/4−y²/12＝1", anchor: "start" },
        { x: 4, y: 6, dx: 10, dy: 8, s: "(4, 6)", anchor: "start" },
        { x: 2.8, y: 0, dx: 4, dy: 18, s: "3", c: HOT, size: 16, bold: true },
        { x: 4, y: 2.2, dx: 7, dy: 5, s: "6", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 1, y: 0, dx: -2, dy: -8, s: "1", anchor: "end" },
        { x: 4, y: 4, dx: 10, dy: 0, s: "傾き 6/3 ＝ 2", c: HOT, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H7() {
  const g = G7;
  return (
    <Fig h={hOf(g)} label="中心 C(2, 1) の楕円と、点 (7, 3) での接線。中心から接点までは右へ 5、上へ 2。接線は y 軸と 17 で交わる" caption="中心 C から見ると、接点は (5, 2)">
      <Axes2 g={g} />
      <Ell g={g} a2={30} b2={24} p={2} q={1} />
      <LineEq g={g} a={2} b={1} c={-17} w={1.8} />
      <Leg g={g} a={[2, 1]} c={[7, 1]} b={[7, 3]} />
      <Dot p={at(g, 2, 1)} />
      <Dot p={at(g, 7, 3)} />
      <Big g={g} x={0} y={17} />
      <Labs g={g} v={[
        { x: 2, y: 1, dx: -6, dy: -8, s: "C(2, 1)", anchor: "start" },
        { x: 4.6, y: 1, dx: 0, dy: 29, s: "5", c: HOT, size: 16, bold: true },
        { x: 7, y: 2, dx: 10, dy: 7, s: "2", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 7, y: 3, dx: 9, dy: -3, s: "(7, 3)", anchor: "start" },
        { x: 0, y: 17, dx: 10, dy: 9, s: "17", c: HOT, size: 18, bold: true, anchor: "start" },
        { x: 3.6, y: 9.8, dx: 10, dy: 0, s: "(x−2)/6＋(y−1)/12＝1", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H8() {
  const g = G8;
  return (
    <Fig h={hOf(g)} label="放物線 y²＝6x と、点 (6, 6) での接線。y 軸の点 (0, 3) から右へ 6、上へ 3 で接点に着く" caption="(0, 3) から右へ 6、上へ 3 で接点">
      <Axes2 g={g} />
      <Par g={g} k={6} to={7.6} />
      <LineEq g={g} a={1} b={-2} c={6} w={1.8} />
      <Leg g={g} a={[0, 3]} c={[6, 3]} b={[6, 6]} />
      <Dot p={at(g, 6, 6)} />
      <Dot p={at(g, 0, 3)} />
      <Labs g={g} v={[
        { x: 6, y: -6, dx: 8, dy: -2, s: "y²＝6x", anchor: "start" },
        { x: 6, y: 6, dx: -6, dy: -9, s: "(6, 6)", anchor: "end" },
        { x: 4, y: 3, dx: 0, dy: 18, s: "6", c: HOT, size: 16, bold: true },
        { x: 6, y: 4.5, dx: 7, dy: 5, s: "3", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 0, y: 3, dx: -6, dy: -8, s: "3", anchor: "end" },
        { x: -6.5, y: 0.2, dx: 20, dy: -24, s: "6y＝3(x＋6)" },
        { x: 7, y: 2, dx: 0, dy: 8, s: "傾き 1/2", c: HOT, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H9() {
  const g = G9;
  return (
    <Fig h={hOf(g)} label="楕円 x²/21＋y²/4＝1 に、傾き 1 の接線が 2 本。接点は原点について反対側にあり、y 切片は 5 と −5" caption="接点は、原点について反対側の 2 点">
      <Axes2 g={g} oRight />
      <Ell g={g} a2={21} b2={4} />
      <LineEq g={g} a={1} b={-1} c={5} w={1.8} />
      <LineEq g={g} a={1} b={-1} c={-5} w={1.8} />
      <L a={at(g, -4.2, 0.8)} b={at(g, 4.2, -0.8)} c={HOT} w={1.6} dash="5 4" />
      <Dot p={at(g, -4.2, 0.8)} c={HOT} />
      <Dot p={at(g, 4.2, -0.8)} c={HOT} />
      <Big g={g} x={0} y={5} />
      <Big g={g} x={0} y={-5} />
      <Labs g={g} v={[
        { x: 0, y: 5, dx: 9, dy: 8, s: "5", c: HOT, size: 18, bold: true, anchor: "start" },
        { x: 0, y: -5, dx: -9, dy: 2, s: "−5", c: HOT, size: 18, bold: true, anchor: "end" },
        { x: -4.2, y: 0.8, dx: -8, dy: -6, s: "y ＝ 4/5", c: HOT, anchor: "end" },
        { x: 4.2, y: -0.8, dx: 8, dy: 14, s: "y ＝ −4/5", c: HOT, anchor: "start" },
        { x: 1.8, y: 2, dx: 4, dy: -6, s: "x²/21＋y²/4＝1", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H10() {
  const g = G10;
  return (
    <Fig h={hOf(g)} label="楕円 x²/16＋y²/9＝1 と、もとの円（半径 4・点線）。θ＝π/3 の接点は、円の点 (2, 2√3) を縦にちぢめた (2, 3√3/2)。円の接線と楕円の接線は、x 軸の同じ点 8 で交わる" caption="円の接線も楕円の接線も、x 軸の 8 で交わる">
      <Axes2 g={g} />
      <CircleEq g={g} p={0} q={0} r={4} col={MUTED} w={1.4} dash="5 4" />
      <Ell g={g} a2={16} b2={9} />
      <LineEq g={g} a={1} b={Math.sqrt(3)} c={-8} col={MUTED} w={1.4} dash="5 4" />
      <L a={at(g, 0, 0)} b={at(g, 2, 2 * Math.sqrt(3))} c={HOT} w={1.6} />
      <L a={at(g, 2, 2 * Math.sqrt(3))} b={at(g, 2, 0)} c={MUTED} w={1.2} dash="3 3" />
      <Arc o={g.o} r={16} a1={0} a2={60} c={HOT} w={2} />
      <LineEq g={g} a={3} b={4 * Math.sqrt(3)} c={-24} col={HOT} w={2.8} />
      <Dot p={at(g, 2, 2 * Math.sqrt(3))} c={MUTED} />
      <Dot p={at(g, 2, 1.5 * Math.sqrt(3))} />
      <Big g={g} x={8} y={0} />
      <Labs g={g} v={[
        { x: 0.8, y: 0.3, dx: 1, dy: 0, s: "π/3", c: HOT, size: 12, anchor: "start" },
        { x: 8, y: 0, dx: 0, dy: 20, s: "8", c: HOT, size: 18, bold: true },
        { x: 2, y: 3.5, dx: 6, dy: -8, s: "円の点", c: MUTED, anchor: "start" },
        { x: 2, y: 2.6, dx: 5, dy: 29, s: "接点", anchor: "start" },
        { x: 2, y: 0, dx: 0, dy: 16, s: "2" },
        { x: 4.4, y: -2.8, dx: 0, dy: 0, s: "x²/16＋y²/9＝1", anchor: "start" },
      ]} />
    </Fig>
  );
}
export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_tangent_01_1>>": S1,
  "<<HGS_math3_cv_tangent_01_6>>": S6,
  "<<HGH_math3_cv_tangent_01_1>>": H1,
  "<<HGH_math3_cv_tangent_01_2>>": H2,
  "<<HGH_math3_cv_tangent_01_3>>": H3,
  "<<HGH_math3_cv_tangent_01_4>>": H4,
  "<<HGH_math3_cv_tangent_01_5>>": H5,
  "<<HGH_math3_cv_tangent_01_6>>": H6,
  "<<HGH_math3_cv_tangent_01_7>>": H7,
  "<<HGH_math3_cv_tangent_01_8>>": H8,
  "<<HGH_math3_cv_tangent_01_9>>": H9,
  "<<HGH_math3_cv_tangent_01_10>>": H10,
};
