/** 高校・いろいろな曲線「外の点から引く接線」：問題の図（HGS）とヒント3の図（HGH）。曲線・接線・接点は、問題の式から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, Head, HOT, INK, L, MUTED, Sq, T, poly } from "../figuresMiddleGeoKit";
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

/** 横と縦の赤い道のり a → c → b（傾き・座標の読みとり）。 */
function Leg({ g, a, c, b, w = 3 }: { g: Plane; a: Pt; c: Pt; b: Pt; w?: number }) {
  return <polyline points={poly(at(g, ...a), at(g, ...c), at(g, ...b))} fill="none" stroke={HOT} strokeWidth={w} />;
}

function Big({ g, x, y }: { g: Plane; x: number; y: number }) {
  const p = at(g, x, y);
  return <circle cx={p[0]} cy={p[1]} r="4.6" fill={HOT} />;
}

const G1 = mk([-8.6, 10.8], [-6.2, 8.6], 16);
const G2 = mk([-13, 13], [-7, 16], 11.5);
const G3 = mk([-19, 19], [-7.6, 28.6], 7.4);
const G4 = mk([-9.5, 10], [-5.6, 11.4], 15.5);
const G7 = mk([-11.4, 9.8], [-5.6, 11], 15.5);
const G8 = mk([-6.5, 13], [-5.6, 12], 14.5);
const G10 = mk([-8.2, 8.2], [-6.6, 7.8], 18);

function S1() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="楕円 x²/54＋y²/30＝1 と、外の点 Q(6, 4) から引いた 2 本の接線。2 つの接点はたずねているもの" caption="2 つの接点の x 座標は？">
      <Axes2 g={g} />
      <Ell g={g} a2={54} b2={30} />
      <LineEq g={g} a={1} b={3} c={-18} w={1.8} />
      <LineEq g={g} a={7} b={3} c={-54} w={1.8} />
      <Dot p={at(g, 6, 4)} />
      <Dot p={at(g, 3, 5)} c={ACC} />
      <Dot p={at(g, 7, 5 / 3)} c={ACC} />
      <Labs g={g} v={[
        { x: -8.6, y: -6.2, dx: 0, dy: 4, s: "x²/54＋y²/30＝1", anchor: "start" },
        { x: 6, y: 4, dx: 8, dy: -4, s: "Q(6, 4)", anchor: "start" },
        { x: 3, y: 5, dx: 0, dy: -9, s: "?", c: ACC, size: 16, bold: true },
        { x: 7, y: 1.67, dx: 10, dy: 4, s: "? ", c: ACC, size: 16, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H1() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="楕円 x²/54＋y²/30＝1 と、外の点 Q(6, 4) からの 2 本の接線。接点は (3, 5) と (7, 5/3) で、どちらも楕円の上にある" caption="接点 (s, t) は、楕円の上に 2 つ">
      <Axes2 g={g} />
      <Ell g={g} a2={54} b2={30} />
      <LineEq g={g} a={1} b={3} c={-18} w={1.8} />
      <LineEq g={g} a={7} b={3} c={-54} w={1.8} />
      <L a={at(g, 3, 5)} b={at(g, 3, 0)} c={HOT} w={2} dash="5 3" />
      <L a={at(g, 7, 5 / 3)} b={at(g, 7, 0)} c={HOT} w={2} dash="5 3" />
      <Dot p={at(g, 6, 4)} />
      <Big g={g} x={3} y={5} />
      <Big g={g} x={7} y={5 / 3} />
      <Labs g={g} v={[
        { x: -8.6, y: -6.2, dx: 0, dy: 4, s: "x²/54＋y²/30＝1", anchor: "start" },
        { x: 6, y: 4, dx: 8, dy: -4, s: "Q(6, 4)", anchor: "start" },
        { x: 3, y: 5, dx: 2, dy: -9, s: "(3, 5)", c: HOT, bold: true },
        { x: 7, y: 1.67, dx: 10, dy: 2, s: "(7, 5/3)", c: HOT, bold: true, anchor: "start" },
        { x: 3, y: 0, dx: 0, dy: 18, s: "3", c: HOT, size: 18, bold: true },
        { x: 7, y: 0, dx: -4, dy: 18, s: "7", c: HOT, size: 18, bold: true },
      ]} />
    </Fig>
  );
}
function H2() {
  const g = G2;
  return (
    <Fig h={hOf(g)} label="楕円 x²/52＋y²/39＝1 と、外の点 Q(4, 12) からの 2 本の接線。接点は (−5, 9/2) と (7, 3/2)" caption="接点の高さは 9/2 と 3/2">
      <Axes2 g={g} />
      <Ell g={g} a2={52} b2={39} />
      <LineEq g={g} a={7} b={2} c={-52} w={1.8} />
      <LineEq g={g} a={-5} b={6} c={-52} w={1.8} />
      <L a={at(g, -5, 4.5)} b={at(g, 0, 4.5)} c={HOT} w={2} dash="5 3" />
      <L a={at(g, 7, 1.5)} b={at(g, 0, 1.5)} c={HOT} w={2} dash="5 3" />
      <Dot p={at(g, 4, 12)} />
      <Big g={g} x={-5} y={4.5} />
      <Big g={g} x={7} y={1.5} />
      <Labs g={g} v={[
        { x: -13, y: -6.2, dx: 0, dy: 4, s: "x²/52＋y²/39＝1", anchor: "start" },
        { x: 4, y: 12, dx: 10, dy: 2, s: "Q(4, 12)", anchor: "start" },
        { x: -5, y: 4.5, dx: -8, dy: -5, s: "(−5, 9/2)", c: HOT, bold: true, anchor: "end" },
        { x: 7, y: 1.5, dx: 10, dy: 2, s: "(7, 3/2)", c: HOT, bold: true, anchor: "start" },
        { x: 0, y: 4.5, dx: 6, dy: 5, s: "9/2", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: 0, y: 1.5, dx: -6, dy: 5, s: "3/2", c: HOT, size: 16, bold: true, anchor: "end" },
      ]} />
    </Fig>
  );
}
function S3() {
  const g = G3;
  return (
    <Fig h={hOf(g)} label="楕円 x²/52＋y²/39＝1 と、外の点 Q(4, 12) から引いた 2 本の接線。接点の x 座標が正のほうの接線が y 軸と交わる高さは、たずねている値" caption="y 軸と交わる高さは？">
      <Axes2 g={g} yLeft />
      <Ell g={g} a2={52} b2={39} />
      <LineEq g={g} a={7} b={2} c={-52} w={1.8} />
      <LineEq g={g} a={-5} b={6} c={-52} w={1.8} />
      <Dot p={at(g, 4, 12)} />
      <Dot p={at(g, 0, 26)} c={ACC} />
      <Labs g={g} v={[
        { x: -19, y: 10, dx: 0, dy: 0, s: "x²/52＋y²/39＝1", anchor: "start" },
        { x: 4, y: 12, dx: 9, dy: 8, s: "Q(4, 12)", anchor: "start" },
        { x: 0, y: 26, dx: 10, dy: 2, s: "?", c: ACC, size: 16, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H3() {
  const g = G3;
  return (
    <Fig h={hOf(g)} label="楕円 x²/52＋y²/39＝1 と、外の点 Q(4, 12) からの 2 本の接線。接点 (7, 3/2) での接線は、Q を通り、y 軸と 26 で交わる" caption="接点 (7, 3/2) の接線は、26 まで上がる">
      <Axes2 g={g} yLeft />
      <Ell g={g} a2={52} b2={39} />
      <LineEq g={g} a={-5} b={6} c={-52} />
      <LineEq g={g} a={7} b={2} c={-52} col={HOT} w={2.8} />
      <Dot p={at(g, 4, 12)} />
      <Dot p={at(g, 7, 1.5)} />
      <Big g={g} x={0} y={26} />
      <Labs g={g} v={[
        { x: -19, y: 10, dx: 0, dy: 0, s: "x²/52＋y²/39＝1", anchor: "start" },
        { x: 4, y: 12, dx: 9, dy: 8, s: "Q(4, 12)", anchor: "start" },
        { x: 7, y: 1.5, dx: 9, dy: 2, s: "(7, 3/2)", anchor: "start" },
        { x: 0, y: 26, dx: 10, dy: 2, s: "26", c: HOT, size: 18, bold: true, anchor: "start" },
        { x: 1, y: 22.6, dx: 9, dy: 0, s: "7x/52＋y/26＝1", c: HOT, size: 12, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H4() {
  const g = G4;
  return (
    <Fig h={hOf(g)} label="楕円 x²/28＋y²/21＝1 と、外の点 Q(2, 9) からの 2 本の接線。接点 (5, 3/2) の接線は、Q から下へ 7.5、右へ 3 進んだ点" caption="Q から下へ 7.5、右へ 3 で接点">
      <Axes2 g={g} />
      <Ell g={g} a2={28} b2={21} />
      <LineEq g={g} a={1} b={-1} c={7} w={1.8} />
      <LineEq g={g} a={5} b={2} c={-28} w={1.8} />
      <Leg g={g} a={[2, 9]} c={[2, 1.5]} b={[5, 1.5]} />
      <Dot p={at(g, 2, 9)} />
      <Dot p={at(g, -4, 3)} />
      <Dot p={at(g, 5, 1.5)} c={HOT} />
      <Labs g={g} v={[
        { x: -9.5, y: -5, dx: 0, dy: 4, s: "x²/28＋y²/21＝1", anchor: "start" },
        { x: 2, y: 9, dx: 12, dy: 6, s: "Q(2, 9)", anchor: "start" },
        { x: -4, y: 3, dx: -9, dy: -3, s: "(−4, 3)", anchor: "end" },
        { x: 5, y: 1.5, dx: 9, dy: 4, s: "(5, 3/2)", c: HOT, bold: true, anchor: "start" },
        { x: 3.5, y: 1.5, dx: 0, dy: 16, s: "3", c: HOT, size: 16, bold: true },
        { x: 2, y: 2.5, dx: -4, dy: 0, s: "−7.5", c: HOT, size: 12, anchor: "end" },
        { x: -6.4, y: 0.6, dx: 0, dy: -14, s: "傾き 1", anchor: "end" },
        { x: 3.8, y: 4.8, dx: 8, dy: 0, s: "傾き −5/2", c: HOT, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H5() {
  const g = G4;
  return (
    <Fig h={hOf(g)} label="楕円の 2 つの接点 (−4, 3) と (5, 3/2) を通る直線。右へ 9 進むと 1.5 下がり、y 軸と 7/3 で交わる" caption="2 つの接点を結ぶと、y 切片は 7/3">
      <Axes2 g={g} />
      <Ell g={g} a2={28} b2={21} />
      <LineEq g={g} a={1} b={-1} c={7} col={MUTED} w={1.4} />
      <LineEq g={g} a={5} b={2} c={-28} col={MUTED} w={1.4} />
      <L a={at(g, -9, 23 / 6)} b={at(g, 8.4, 5.6 / 6)} c={HOT} w={2.8} />
      <L a={at(g, -4, 3)} b={at(g, -4, 1.5)} c={HOT} w={1.6} dash="4 3" />
      <L a={at(g, -4, 1.5)} b={at(g, 5, 1.5)} c={HOT} w={1.6} dash="4 3" />
      <Dot p={at(g, 2, 9)} />
      <Dot p={at(g, -4, 3)} />
      <Dot p={at(g, 5, 1.5)} />
      <Big g={g} x={0} y={7 / 3} />
      <Labs g={g} v={[
        { x: -9.5, y: -5, dx: 0, dy: 4, s: "x²/28＋y²/21＝1", anchor: "start" },
        { x: 2, y: 9, dx: 12, dy: 6, s: "Q(2, 9)", anchor: "start" },
        { x: -4, y: 3, dx: -7, dy: -13, s: "(−4, 3)", anchor: "end" },
        { x: 5, y: 1.5, dx: 8, dy: -8, s: "(5, 3/2)", anchor: "start" },
        { x: 0, y: 2.33, dx: 7, dy: -8, s: "7/3", c: HOT, size: 18, bold: true, anchor: "start" },
        { x: 2, y: 1.5, dx: 8, dy: 16, s: "9", c: HOT, size: 14 },
        { x: -4, y: 1.5, dx: 4, dy: -3, s: "−1.5", c: HOT, size: 12, anchor: "start" },
      ]} />
    </Fig>
  );
}
function S6() {
  const g = G4;
  return (
    <Fig h={hOf(g)} label="楕円 x²/28＋y²/21＝1 と、外の点 Q(2, 9)。直線はかかれていない" caption="Q を公式に入れた直線は、どこを通る？">
      <Axes2 g={g} />
      <Ell g={g} a2={28} b2={21} />
      <Dot p={at(g, 2, 9)} />
      <Labs g={g} v={[
        { x: -9.5, y: -5, dx: 0, dy: 4, s: "x²/28＋y²/21＝1", anchor: "start" },
        { x: 2, y: 9, dx: 10, dy: 2, s: "Q(2, 9)", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H6() {
  const g = G4;
  return (
    <Fig h={hOf(g)} label="楕円 x²/28＋y²/21＝1 と、外の点 Q(2, 9) からの 2 本の接線。公式に Q を入れた直線 x/14＋3y/7＝1 は、2 つの接点を通り、y 軸と 7/3 で交わる" caption="Q を入れた直線は、2 つの接点を通る">
      <Axes2 g={g} />
      <Ell g={g} a2={28} b2={21} />
      <LineEq g={g} a={1} b={-1} c={7} w={1.8} />
      <LineEq g={g} a={5} b={2} c={-28} w={1.8} />
      <L a={at(g, -9, 23 / 6)} b={at(g, 8.4, 5.6 / 6)} c={HOT} w={2.8} />
      <Dot p={at(g, 2, 9)} />
      <Big g={g} x={-4} y={3} />
      <Big g={g} x={5} y={1.5} />
      <Big g={g} x={0} y={7 / 3} />
      <Labs g={g} v={[
        { x: -9.5, y: -5, dx: 0, dy: 4, s: "x²/28＋y²/21＝1", anchor: "start" },
        { x: 2, y: 9, dx: 12, dy: 6, s: "Q(2, 9)", anchor: "start" },
        { x: -4, y: 3, dx: -9, dy: -9, s: "(−4, 3)", anchor: "end" },
        { x: 5, y: 1.5, dx: 8, dy: -8, s: "(5, 3/2)", anchor: "start" },
        { x: 0, y: 2.33, dx: 7, dy: -8, s: "7/3", c: HOT, size: 18, bold: true, anchor: "start" },
        { x: -9.5, y: 5.1, dx: -8, dy: 0, s: "x/14＋3y/7＝1", c: HOT, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function S7() {
  const g = G7;
  return (
    <Fig h={hOf(g)} label="楕円 x²/50＋y²/18＝1 と直線 y＝9。直線の上の点 Q(u, 9) から引いた接線の 1 本は、傾きが −21/5" caption="Q の x 座標 u は？">
      <Axes2 g={g} oRight yLeft />
      <Ell g={g} a2={50} b2={18} />
      <LineEq g={g} a={0} b={1} c={-9} col={MUTED} w={1.6} />
      <LineEq g={g} a={4.2} b={1} c={-30} w={1.8} />
      <Dot p={at(g, 5, 9)} c={ACC} />
      <Labs g={g} v={[
        { x: 0.3, y: -5.6, dx: 2, dy: 4, s: "x²/50＋y²/18＝1", anchor: "start" },
        { x: 5, y: 9, dx: 8, dy: -8, s: "Q(u, 9)", c: ACC, bold: true, anchor: "start" },
        { x: -7, y: 9, dx: 0, dy: -7, s: "y ＝ 9" },
        { x: 5.8, y: 5.64, dx: -8, dy: 4, s: "傾き −21/5", anchor: "end" },
      ]} />
    </Fig>
  );
}
function H7() {
  const g = G7;
  return (
    <Fig h={hOf(g)} label="楕円 x²/50＋y²/18＝1 に傾き −21/5 の接線は 2 本。直線 y＝9 と x＝5、x＝−65/7 で交わる。u が正なのは 5" caption="傾き −21/5 の接線は 2 本、u も 2 つ">
      <Axes2 g={g} oRight yLeft />
      <Ell g={g} a2={50} b2={18} />
      <LineEq g={g} a={0} b={1} c={-9} col={MUTED} w={1.6} />
      <LineEq g={g} a={4.2} b={1} c={-30} col={HOT} w={2.8} />
      <LineEq g={g} a={4.2} b={1} c={30} col={HOT} w={1.8} dash="6 4" />
      <Dot p={at(g, -65 / 7, 9)} c={HOT} />
      <Big g={g} x={5} y={9} />
      <Dot p={at(g, 7, 0.6)} />
      <Dot p={at(g, -7, -0.6)} />
      <Labs g={g} v={[
        { x: 0.3, y: -5.6, dx: 2, dy: 4, s: "x²/50＋y²/18＝1", anchor: "start" },
        { x: 5, y: 9, dx: 8, dy: -8, s: "u ＝ 5", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: -9.2857, y: 9, dx: 8, dy: -8, s: "u ＝ −65/7", c: HOT, anchor: "start" },
        { x: -2, y: 9, dx: 0, dy: 16, s: "y ＝ 9" },
        { x: 5.8, y: 5.64, dx: -8, dy: 4, s: "傾き −21/5", anchor: "end" },
        { x: 7, y: 0.6, dx: -8, dy: 2, s: "(7, 3/5)", anchor: "end" },
      ]} />
    </Fig>
  );
}
function S8() {
  const g = G8;
  return (
    <Fig h={hOf(g)} label="双曲線 x²/6−y²/8＝1 と、左右の曲線の間にある点 Q(4, 4)。接線はかかれていない" caption="Q から引いた接線は、どこでふれる？">
      <Axes2 g={g} />
      <Hyp g={g} a2={6} b2={8} />
      <Dot p={at(g, 4, 4)} />
      <Labs g={g} v={[
        { x: 4.6, y: -4.6, dx: 8, dy: 4, s: "x²/6−y²/8＝1", anchor: "start" },
        { x: 4, y: 4, dx: -9, dy: 0, s: "Q(4, 4)", anchor: "end" },
      ]} />
    </Fig>
  );
}
function H8() {
  const g = G8;
  return (
    <Fig h={hOf(g)} label="双曲線 x²/6−y²/8＝1 と、点 Q(4, 4) からの 2 本の接線。接点は (3, 2) と (9, 10) で、どちらも右の曲線の上" caption="接点は 2 つとも、右の曲線の上">
      <Axes2 g={g} />
      <Hyp g={g} a2={6} b2={8} />
      <LineEq g={g} a={2} b={-1} c={-4} w={1.8} />
      <LineEq g={g} a={6} b={-5} c={-4} w={1.8} />
      <L a={at(g, 3, 2)} b={at(g, 3, 0)} c={HOT} w={2} dash="5 3" />
      <L a={at(g, 9, 10)} b={at(g, 9, 0)} c={HOT} w={2} dash="5 3" />
      <Dot p={at(g, 4, 4)} />
      <Big g={g} x={3} y={2} />
      <Big g={g} x={9} y={10} />
      <Labs g={g} v={[
        { x: 4.6, y: -4.6, dx: 8, dy: 4, s: "x²/6−y²/8＝1", anchor: "start" },
        { x: 4, y: 4, dx: -9, dy: -2, s: "Q(4, 4)", anchor: "end" },
        { x: 3, y: 2, dx: 9, dy: 10, s: "(3, 2)", c: HOT, bold: true, anchor: "start" },
        { x: 9, y: 10, dx: 8, dy: 12, s: "(9, 10)", c: HOT, bold: true, anchor: "start" },
        { x: 3, y: 0, dx: 8, dy: 18, s: "3", c: HOT, size: 18, bold: true },
        { x: 9, y: 0, dx: 0, dy: 18, s: "9", c: HOT, size: 18, bold: true },
      ]} />
    </Fig>
  );
}
function H9() {
  const g = G2;
  return (
    <Fig h={hOf(g)} label="楕円 x²/52＋y²/39＝1 と、点 Q(4, 12) からの 2 本の接線。接点 (−5, 9/2) から Q へは右へ 9、上へ 7.5。Q から接点 (7, 3/2) へは右へ 3、下へ 10.5" caption="2 本の傾きは 5/6 と −7/2">
      <Axes2 g={g} />
      <Ell g={g} a2={52} b2={39} />
      <LineEq g={g} a={7} b={2} c={-52} w={1.8} />
      <LineEq g={g} a={-5} b={6} c={-52} w={1.8} />
      <Leg g={g} a={[-5, 4.5]} c={[-5, 12]} b={[4, 12]} />
      <Leg g={g} a={[4, 12]} c={[7, 12]} b={[7, 1.5]} />
      <Dot p={at(g, 4, 12)} />
      <Dot p={at(g, -5, 4.5)} />
      <Dot p={at(g, 7, 1.5)} />
      <Labs g={g} v={[
        { x: -13, y: -6.2, dx: 0, dy: 4, s: "x²/52＋y²/39＝1", anchor: "start" },
        { x: 0.4, y: 7.9, dx: 0, dy: 0, s: "Q(4, 12)", anchor: "start" },
        { x: -2, y: 12, dx: 0, dy: -7, s: "9", c: HOT, size: 16, bold: true },
        { x: -5, y: 8.6, dx: -7, dy: 5, s: "7.5", c: HOT, size: 16, bold: true, anchor: "end" },
        { x: 5.9, y: 12, dx: 2, dy: 16, s: "3", c: HOT, size: 16, bold: true },
        { x: 7, y: 7, dx: 7, dy: 5, s: "−10.5", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: -5, y: 4.5, dx: -8, dy: 2, s: "(−5, 9/2)", anchor: "end" },
        { x: 7, y: 1.5, dx: 9, dy: 2, s: "(7, 3/2)", anchor: "start" },
      ]} />
    </Fig>
  );
}
/** 楕円 x²/20 ＋ y²/16 ＝ 1 に、Q(2, 4√2) から引いた 2 本の接線の傾き（16m² ＋ 4vm ＋ 16 − v² ＝ 0 の解）と接点。 */
const V = 4 * Math.sqrt(2);
const M1 = (-Math.sqrt(2) + Math.sqrt(6)) / 2;
const M2 = (-Math.sqrt(2) - Math.sqrt(6)) / 2;
const touch = (m: number): Pt => [(-20 * m) / (V - 2 * m), 16 / (V - 2 * m)];

function S10() {
  const g = G10;
  return (
    <Fig h={hOf(g)} label="楕円 x²/20＋y²/16＝1 と、外の点 Q(2, v) から引いた 2 本の接線。2 本は直交している" caption="2 本が直交するとき、v は？">
      <Axes2 g={g} yLeft />
      <Ell g={g} a2={20} b2={16} />
      <LineEq g={g} a={M1} b={-1} c={V - 2 * M1} w={1.8} />
      <LineEq g={g} a={M2} b={-1} c={V - 2 * M2} w={1.8} />
      <Sq v={at(g, 2, V)} p={at(g, ...touch(M1))} q={at(g, ...touch(M2))} />
      <Dot p={at(g, 2, V)} c={ACC} />
      <Labs g={g} v={[
        { x: -8.2, y: -6.6, dx: 0, dy: 4, s: "x²/20＋y²/16＝1", anchor: "start" },
        { x: 2, y: 5.66, dx: 14, dy: 13, s: "Q(2, v)", c: ACC, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H10() {
  const g = G10;
  return (
    <Fig h={hOf(g)} label="楕円 x²/20＋y²/16＝1 と、点 Q(2, 4√2) から引いた直交する 2 本の接線。Q は円 x²＋y²＝36 の上にある" caption="2 本の傾きの積が −1。Q は円の上">
      <Axes2 g={g} yLeft />
      <Ell g={g} a2={20} b2={16} />
      <CircleEq g={g} p={0} q={0} r={6} col={HOT} w={1.6} dash="6 4" />
      <LineEq g={g} a={M1} b={-1} c={V - 2 * M1} w={1.8} />
      <LineEq g={g} a={M2} b={-1} c={V - 2 * M2} w={1.8} />
      <Sq v={at(g, 2, V)} p={at(g, ...touch(M1))} q={at(g, ...touch(M2))} c={HOT} />
      <Big g={g} x={2} y={V} />
      <Labs g={g} v={[
        { x: -8.2, y: -6.6, dx: 0, dy: 4, s: "x²/20＋y²/16＝1", anchor: "start" },
        { x: 3.7, y: 5.2, dx: 0, dy: 0, s: "Q(2, 4√2)", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 4.9, y: 3.46, dx: 10, dy: 6, s: "x²＋y²＝36", c: HOT, anchor: "start" },
        { x: -5.5, y: 1.8, dx: -8, dy: -10, s: "傾き m₁", anchor: "end" },
        { x: 6.5, y: -3, dx: 8, dy: 4, s: "傾き m₂", anchor: "start" },
      ]} />
    </Fig>
  );
}
export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_tangent_from_01_1>>": S1,
  "<<HGS_math3_cv_tangent_from_01_3>>": S3,
  "<<HGS_math3_cv_tangent_from_01_6>>": S6,
  "<<HGS_math3_cv_tangent_from_01_7>>": S7,
  "<<HGS_math3_cv_tangent_from_01_8>>": S8,
  "<<HGS_math3_cv_tangent_from_01_10>>": S10,
  "<<HGH_math3_cv_tangent_from_01_1>>": H1,
  "<<HGH_math3_cv_tangent_from_01_2>>": H2,
  "<<HGH_math3_cv_tangent_from_01_3>>": H3,
  "<<HGH_math3_cv_tangent_from_01_4>>": H4,
  "<<HGH_math3_cv_tangent_from_01_5>>": H5,
  "<<HGH_math3_cv_tangent_from_01_6>>": H6,
  "<<HGH_math3_cv_tangent_from_01_7>>": H7,
  "<<HGH_math3_cv_tangent_from_01_8>>": H8,
  "<<HGH_math3_cv_tangent_from_01_9>>": H9,
  "<<HGH_math3_cv_tangent_from_01_10>>": H10,
};
