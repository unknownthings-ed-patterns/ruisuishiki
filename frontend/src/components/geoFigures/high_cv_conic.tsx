/** 高校・いろいろな曲線「2 次曲線」：問題の図（HGS）とヒント3の図（HGH）。曲線・焦点・直線は、問題の式から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, Head, HOT, INK, L, MUTED, Sq, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at, LineEq } from "./highCoordKit";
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

/** 軸（目盛りなし）。O の字を右下・左の遠くに置けるもの。 */
function Axes2({ g, oRight = false, far = false }: { g: Plane; oRight?: boolean; far?: boolean }) {
  const xe = at(g, g.x[1], 0);
  const ye = at(g, 0, g.y[1]);
  return (
    <g>
      <L a={at(g, g.x[0], 0)} b={xe} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={ye} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      <T p={[xe[0] + 2, xe[1] - 8]} s="x" c={MUTED} size={13} it />
      <T p={[ye[0] + 11, ye[1] + 8]} s="y" c={MUTED} size={13} it />
      <T p={[g.o[0] + (oRight ? 9 : far ? -24 : -9), g.o[1] + 15]} s="O" size={13} />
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

const G1 = mk([-11.6, 3.4], [-3.4, 5.6], 21);
const G3 = mk([-6.5, 9], [-5.6, 7.6], 18);
const G5 = mk([-6.4, 9.8], [-5, 5.8], 20);
const G7 = mk([-4.4, 10.2], [-3.8, 4.6], 22);
const G8 = mk([-6.4, 7.4], [-5.2, 6], 22);
const G10 = mk([-13.6, 10.6], [-6, 6.8], 13.6);

function H1() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="楕円 (x＋5)²/25＋(y−1)²/11＝1。中心 C は、原点から左へ 5、上へ 1 の (−5, 1)" caption="中心 C は、左へ 5、上へ 1">
      <Axes2 g={g} oRight />
      <Ell g={g} a2={25} b2={11} p={-5} q={1} />
      <Leg g={g} a={[0, 0]} c={[-5, 0]} b={[-5, 1]} />
      <Big g={g} x={-5} y={1} />
      <Labs g={g} v={[
        { x: -11.4, y: -3.2, dx: 0, dy: 2, s: "(x＋5)²/25＋(y−1)²/11＝1", anchor: "start" },
        { x: -2.4, y: 0, dx: 0, dy: 19, s: "−5", c: HOT, size: 18, bold: true },
        { x: -5, y: 0.5, dx: -7, dy: 6, s: "1", c: HOT, size: 16, bold: true, anchor: "end" },
        { x: -5, y: 1, dx: 0, dy: -10, s: "C(−5, 1)", c: HOT, bold: true },
      ]} />
    </Fig>
  );
}
function H2() {
  const g = G1;
  return (
    <Fig h={hOf(g)} label="楕円 (x＋5)²/25＋(y−1)²/11＝1。中心から左右の端まで 5 ずつ、長軸の長さは 10" caption="中心から左右へ 5 ずつで、長軸は 10">
      <Axes2 g={g} oRight />
      <Ell g={g} a2={25} b2={11} p={-5} q={1} />
      <L a={at(g, -10, 1)} b={at(g, 0, 1)} c={HOT} w={3} />
      <Dot p={at(g, -5, 1)} />
      <Dot p={at(g, -10, 1)} c={HOT} />
      <Dot p={at(g, 0, 1)} c={HOT} />
      <Labs g={g} v={[
        { x: -11.4, y: -3.2, dx: 0, dy: 2, s: "(x＋5)²/25＋(y−1)²/11＝1", anchor: "start" },
        { x: -7.5, y: 1, dx: 0, dy: -8, s: "5", c: HOT, size: 16, bold: true },
        { x: -2.5, y: 1, dx: 0, dy: -8, s: "5 ", c: HOT, size: 16, bold: true },
        { x: -5, y: 1, dx: 0, dy: -24, s: "10", c: HOT, size: 18, bold: true },
        { x: -5, y: 1, dx: 0, dy: 18, s: "C(−5, 1)" },
      ]} />
    </Fig>
  );
}
function H3() {
  const g = G3;
  return (
    <Fig h={hOf(g) + 16} label="双曲線 (x−1)²/4−(y−1)²/5＝1。中心 (1, 1) から左右へ 3 ずつの所に焦点があり、右の焦点の x 座標は 4" caption="中心から右へ 3 進むと、焦点">
      <Axes2 g={g} />
      <Hyp g={g} a2={4} b2={5} p={1} q={1} />
      <L a={at(g, 1, 1)} b={at(g, 4, 1)} c={HOT} w={3} />
      <L a={at(g, 4, 1)} b={at(g, 4, 0)} c={HOT} w={1.6} dash="4 3" />
      <Dot p={at(g, 1, 1)} />
      <Dot p={at(g, -2, 1)} />
      <Big g={g} x={4} y={1} />
      <Labs g={g} v={[
        { x: 1, y: 1, dx: 0, dy: -10, s: "(1, 1)" },
        { x: 2.2, y: 1, dx: 0, dy: 17, s: "3", c: HOT, size: 16, bold: true },
        { x: 4, y: 1, dx: 8, dy: -6, s: "焦点", c: HOT, bold: true, anchor: "start" },
        { x: 4, y: 0, dx: 4, dy: 19, s: "4", c: HOT, size: 18, bold: true },
        { x: -2, y: 1, dx: -8, dy: -5, s: "焦点 ", anchor: "end" },
        { x: 1.25, y: -5.6, dx: 0, dy: 17, s: "(x−1)²/4−(y−1)²/5＝1" },
      ]} />
    </Fig>
  );
}
/** 5 つの式の図を並べるための小さい座標平面（1 目盛り 9px）。左上 (px, py)、原点の位置 (ox, oy)。 */
function Mini({ g, name, eq, res, hot = false, children }: { g: Plane; name: string; eq: string; res: string; hot?: boolean; children?: ReactNode }) {
  const cx = g.o[0] + ((g.x[0] + g.x[1]) / 2) * g.s;
  const top = g.o[1] - g.y[1] * g.s;
  const bot = g.o[1] - g.y[0] * g.s;
  return (
    <g>
      <L a={at(g, g.x[0], 0)} b={at(g, g.x[1], 0)} c={MUTED} w={1} />
      <L a={at(g, 0, g.y[0])} b={at(g, 0, g.y[1])} c={MUTED} w={1} />
      {children}
      <T p={[cx, top - 24]} s={name} size={13} bold />
      <T p={[cx, top - 8]} s={eq} size={12} />
      <T p={[cx, bot + 16]} s={res} c={hot ? HOT : INK} size={14} bold={hot} />
    </g>
  );
}
function H4() {
  const a: Plane = { o: [58, 90], s: 9, x: [-5, 5.5], y: [-4.2, 4.2] };
  const i: Plane = { o: [184, 90], s: 9, x: [-5.2, 5.2], y: [-4.2, 4.2] };
  const u: Plane = { o: [308, 90], s: 9, x: [-5.2, 4.6], y: [-4.2, 4.2] };
  const e: Plane = { o: [105, 259], s: 9, x: [-5.2, 5.2], y: [-1.8, 6.8] };
  const o: Plane = { o: [255, 232], s: 9, x: [-6, 5], y: [-4.8, 3.8] };
  return (
    <Fig h={326} label="5 つの式を平方完成して図にしたもの。(ア) は楕円、(イ) は 1 点、(ウ) は何もない、(エ) は楕円、(オ) は双曲線。楕円は 2 つ" caption="右辺が 0 なら 1 点、負なら何もない">
      <Mini g={a} name="(ア)" eq="(x−1)²＋3y²＝9" res="楕円" hot>
        <Ell g={a} a2={9} b2={3} p={1} col={HOT} w={2.4} />
      </Mini>
      <Mini g={i} name="(イ)" eq="2(x＋1)²＋3(y−1)²＝0" res="1 点だけ">
        <Dot p={at(i, -1, 1)} />
      </Mini>
      <Mini g={u} name="(ウ)" eq="(x＋3)²＋2y²＝−3" res="何もない" />
      <Mini g={e} name="(エ)" eq="3x²＋(y−3)²＝9" res="楕円" hot>
        <Ell g={e} a2={3} b2={9} q={3} col={HOT} w={2.4} />
      </Mini>
      <Mini g={o} name="(オ)" eq="(x＋1)²−3y²＝1" res="双曲線">
        <Hyp g={o} a2={1} b2={1 / 3} p={-1} />
      </Mini>
    </Fig>
  );
}
function S5() {
  const g = G5;
  return (
    <Fig h={hOf(g)} label="楕円 x²/25＋y²/16＝1 と焦点 F(3, 0)、縦の直線 x＝25/3。楕円の上の点 P(−4, 12/5) から F までと、直線に下ろした垂線 PH の長さは、たずねている値" caption="PF は PH の何倍？">
      <Axes2 g={g} />
      <Ell g={g} a2={25} b2={16} />
      <LineEq g={g} a={3} b={0} c={-25} w={1.8} />
      <L a={at(g, -4, 2.4)} b={at(g, 3, 0)} c={ACC} w={2.2} />
      <L a={at(g, -4, 2.4)} b={at(g, 25 / 3, 2.4)} c={ACC} w={2.2} />
      <Sq v={at(g, 25 / 3, 2.4)} p={at(g, 0, 2.4)} q={at(g, 25 / 3, 0)} />
      <Dot p={at(g, 3, 0)} />
      <Dot p={at(g, -4, 2.4)} />
      <Labs g={g} v={[
        { x: -6.2, y: -4.6, dx: 0, dy: 4, s: "x²/25＋y²/16＝1", anchor: "start" },
        { x: 8.333, y: -4.4, dx: -6, dy: 4, s: "x ＝ 25/3", anchor: "end" },
        { x: 3, y: 0, dx: 0, dy: 18, s: "F(3, 0)" },
        { x: -4, y: 2.4, dx: -22, dy: -20, s: "P(−4, 12/5)" },
        { x: 8.333, y: 2.4, dx: 7, dy: 5, s: "H", anchor: "start" },
        { x: -1, y: 1.4, dx: -2, dy: 16, s: "?", c: ACC, size: 16, bold: true },
        { x: 1.7, y: 2.4, dx: 0, dy: -8, s: "? ", c: ACC, size: 16, bold: true },
      ]} />
    </Fig>
  );
}
function H5() {
  const g = G5;
  return (
    <Fig h={hOf(g)} label="楕円の上の点 P(−4, 12/5) から焦点 F(3, 0) までは 37/5、直線 x＝25/3 に下ろした垂線 PH は 37/3" caption="PF ＝ 37/5、PH ＝ 37/3">
      <Axes2 g={g} />
      <Ell g={g} a2={25} b2={16} />
      <LineEq g={g} a={3} b={0} c={-25} w={1.8} />
      <L a={at(g, -4, 2.4)} b={at(g, 3, 0)} c={HOT} w={3} />
      <L a={at(g, -4, 2.4)} b={at(g, 25 / 3, 2.4)} c={HOT} w={3} />
      <Sq v={at(g, 25 / 3, 2.4)} p={at(g, 0, 2.4)} q={at(g, 25 / 3, 0)} c={HOT} />
      <Dot p={at(g, 3, 0)} />
      <Dot p={at(g, -4, 2.4)} />
      <Labs g={g} v={[
        { x: -6.2, y: -4.6, dx: 0, dy: 4, s: "x²/25＋y²/16＝1", anchor: "start" },
        { x: 8.333, y: -4.4, dx: -6, dy: 4, s: "x ＝ 25/3", anchor: "end" },
        { x: 3, y: 0, dx: 0, dy: 18, s: "F(3, 0)" },
        { x: -4, y: 2.4, dx: -22, dy: -20, s: "P(−4, 12/5)" },
        { x: 8.333, y: 2.4, dx: 7, dy: 5, s: "H", anchor: "start" },
        { x: -1, y: 1.4, dx: -8, dy: 18, s: "37/5", c: HOT, size: 16, bold: true },
        { x: 1.7, y: 2.4, dx: 0, dy: -8, s: "37/3", c: HOT, size: 16, bold: true },
      ]} />
    </Fig>
  );
}
function S6() {
  const g = G5;
  return (
    <Fig h={hOf(g)} label="楕円 x²/25＋y²/16＝1 と焦点 F(3, 0)、縦の直線 x＝25/3。楕円の右の端 A(5, 0) から F までと、直線までの垂線 AH の長さは、たずねている値" caption="AF は AH の何倍？">
      <Axes2 g={g} />
      <Ell g={g} a2={25} b2={16} />
      <LineEq g={g} a={3} b={0} c={-25} w={1.8} />
      <L a={at(g, 3, 0)} b={at(g, 5, 0)} c={ACC} w={3} />
      <L a={at(g, 5, 0)} b={at(g, 25 / 3, 0)} c={ACC} w={3} />
      <Dot p={at(g, 3, 0)} />
      <Dot p={at(g, 5, 0)} />
      <Dot p={at(g, 25 / 3, 0)} />
      <Labs g={g} v={[
        { x: -6.2, y: -4.6, dx: 0, dy: 4, s: "x²/25＋y²/16＝1", anchor: "start" },
        { x: 8.333, y: -4.4, dx: -6, dy: 4, s: "x ＝ 25/3", anchor: "end" },
        { x: 3, y: 0, dx: -4, dy: 18, s: "F(3, 0)" },
        { x: 5, y: 0, dx: 5, dy: 18, s: "A(5, 0)", anchor: "start" },
        { x: 8.333, y: 0, dx: 7, dy: 17, s: "H", anchor: "start" },
        { x: 4, y: 0, dx: 0, dy: -8, s: "?", c: ACC, size: 16, bold: true },
        { x: 6.6, y: 0, dx: 0, dy: -8, s: "? ", c: ACC, size: 16, bold: true },
      ]} />
    </Fig>
  );
}
function H6() {
  const g = G5;
  return (
    <Fig h={hOf(g)} label="楕円の右の端 A(5, 0) から焦点 F(3, 0) までは 2、直線 x＝25/3 までは 10/3" caption="AF ＝ 2、AH ＝ 10/3">
      <Axes2 g={g} />
      <Ell g={g} a2={25} b2={16} />
      <LineEq g={g} a={3} b={0} c={-25} w={1.8} />
      <L a={at(g, 3, 0)} b={at(g, 5, 0)} c={HOT} w={3.4} />
      <L a={at(g, 5, 0)} b={at(g, 25 / 3, 0)} c={HOT} w={3.4} />
      <Dot p={at(g, 3, 0)} />
      <Dot p={at(g, 5, 0)} />
      <Dot p={at(g, 25 / 3, 0)} />
      <Labs g={g} v={[
        { x: -6.2, y: -4.6, dx: 0, dy: 4, s: "x²/25＋y²/16＝1", anchor: "start" },
        { x: 8.333, y: -4.4, dx: -6, dy: 4, s: "x ＝ 25/3", anchor: "end" },
        { x: 3, y: 0, dx: -4, dy: 18, s: "F(3, 0)" },
        { x: 5, y: 0, dx: 5, dy: 18, s: "A(5, 0)", anchor: "start" },
        { x: 8.333, y: 0, dx: 7, dy: 17, s: "H", anchor: "start" },
        { x: 4, y: 0, dx: 0, dy: -8, s: "2", c: HOT, size: 16, bold: true },
        { x: 6.6, y: 0, dx: 0, dy: -8, s: "10/3", c: HOT, size: 16, bold: true },
      ]} />
    </Fig>
  );
}
function S7() {
  const g = G7;
  return (
    <Fig h={hOf(g)} label="点 F(1, 0) と縦の直線 x＝9。点 P から F までの距離と、直線までの距離 PH の比は 1：3" caption="PF：PH ＝ 1：3 の点 P の集まりは？">
      <Axes2 g={g} />
      <LineEq g={g} a={1} b={0} c={-9} w={1.8} />
      <L a={at(g, 2, Math.sqrt(40) / 3)} b={at(g, 1, 0)} c={ACC} w={2.2} />
      <L a={at(g, 2, Math.sqrt(40) / 3)} b={at(g, 9, Math.sqrt(40) / 3)} c={ACC} w={2.2} />
      <Sq v={at(g, 9, Math.sqrt(40) / 3)} p={at(g, 0, Math.sqrt(40) / 3)} q={at(g, 9, 0)} />
      <Dot p={at(g, 1, 0)} />
      <Dot p={at(g, 2, Math.sqrt(40) / 3)} />
      <Labs g={g} v={[
        { x: 1, y: 0, dx: 4, dy: 18, s: "F(1, 0)" },
        { x: 9, y: -3.5, dx: -6, dy: 4, s: "x ＝ 9", anchor: "end" },
        { x: 2, y: 2.108, dx: 4, dy: -9, s: "P" },
        { x: 9, y: 2.108, dx: 7, dy: 5, s: "H", anchor: "start" },
        { x: 1.5, y: 1.05, dx: 8, dy: 8, s: "①", c: ACC, size: 16, bold: true, anchor: "start" },
        { x: 5.5, y: 2.108, dx: 0, dy: -8, s: "③", c: ACC, size: 16, bold: true },
      ]} />
    </Fig>
  );
}
function H7() {
  const g = G7;
  return (
    <Fig h={hOf(g)} label="PF：PH ＝ 1：3 の点 P の集まりは、楕円 x²/9＋y²/8＝1。x 軸の端は 3 と −3" caption="P の集まりは、x 軸の端が ±3 の楕円">
      <Axes2 g={g} />
      <Ell g={g} a2={9} b2={8} col={HOT} w={2.8} />
      <LineEq g={g} a={1} b={0} c={-9} w={1.8} />
      <L a={at(g, 2, Math.sqrt(40) / 3)} b={at(g, 1, 0)} c={ACC} w={1.8} />
      <L a={at(g, 2, Math.sqrt(40) / 3)} b={at(g, 9, Math.sqrt(40) / 3)} c={ACC} w={1.8} />
      <Sq v={at(g, 9, Math.sqrt(40) / 3)} p={at(g, 0, Math.sqrt(40) / 3)} q={at(g, 9, 0)} />
      <Dot p={at(g, 1, 0)} />
      <Dot p={at(g, 2, Math.sqrt(40) / 3)} />
      <Dot p={at(g, 3, 0)} c={HOT} />
      <Dot p={at(g, -3, 0)} c={HOT} />
      <Labs g={g} v={[
        { x: 1, y: 0, dx: 4, dy: 18, s: "F(1, 0)" },
        { x: 9, y: -3.5, dx: -6, dy: 4, s: "x ＝ 9", anchor: "end" },
        { x: 2, y: 2.108, dx: 4, dy: -9, s: "P" },
        { x: 9, y: 2.108, dx: 7, dy: 5, s: "H", anchor: "start" },
        { x: 1.5, y: 1.05, dx: 8, dy: 8, s: "①", c: ACC, size: 16, bold: true, anchor: "start" },
        { x: 5.5, y: 2.108, dx: 0, dy: -8, s: "③", c: ACC, size: 16, bold: true },
        { x: 3, y: 0, dx: 6, dy: 18, s: "3", c: HOT, size: 16, bold: true, anchor: "start" },
        { x: -3, y: 0, dx: -6, dy: 18, s: "−3", c: HOT, size: 16, bold: true, anchor: "end" },
        { x: 2.2, y: -2, dx: 14, dy: 3, s: "x²/9＋y²/8＝1", c: HOT, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function S8() {
  const g = G8;
  return (
    <Fig h={hOf(g)} label="点 F(3, 0) と縦の直線 x＝4/3。点 P から F までの距離と、直線までの距離 PH の比は 3：2。曲線はかかれていない" caption="PF：PH ＝ 3：2 の点 P の集まりは？">
      <Axes2 g={g} />
      <LineEq g={g} a={3} b={0} c={-4} w={1.8} />
      <L a={at(g, 4, Math.sqrt(15))} b={at(g, 3, 0)} c={ACC} w={2.2} />
      <L a={at(g, 4, Math.sqrt(15))} b={at(g, 4 / 3, Math.sqrt(15))} c={ACC} w={2.2} />
      <Sq v={at(g, 4 / 3, Math.sqrt(15))} p={at(g, 4, Math.sqrt(15))} q={at(g, 4 / 3, 0)} />
      <Dot p={at(g, 3, 0)} />
      <Dot p={at(g, 4, Math.sqrt(15))} />
      <Labs g={g} v={[
        { x: 3, y: 0, dx: 4, dy: 18, s: "F(3, 0)", anchor: "start" },
        { x: 1.333, y: -4.8, dx: 8, dy: 4, s: "x ＝ 4/3", anchor: "start" },
        { x: 4, y: 3.873, dx: 9, dy: 2, s: "P", anchor: "start" },
        { x: 1.333, y: 3.873, dx: -6, dy: -4, s: "H", anchor: "end" },
        { x: 3.5, y: 1.94, dx: 8, dy: 8, s: "③", c: ACC, size: 16, bold: true, anchor: "start" },
        { x: 2.67, y: 3.873, dx: 0, dy: -8, s: "②", c: ACC, size: 16, bold: true },
      ]} />
    </Fig>
  );
}
function H8() {
  const g = G8;
  return (
    <Fig h={hOf(g)} label="PF：PH ＝ 3：2 の点 P の集まりは、双曲線 5x²−4y²＝20。左右 2 つの曲線になる" caption="比が 1 より大きいと、双曲線">
      <Axes2 g={g} />
      <Hyp g={g} a2={4} b2={5} col={HOT} w={2.8} />
      <LineEq g={g} a={3} b={0} c={-4} w={1.8} />
      <L a={at(g, 4, Math.sqrt(15))} b={at(g, 3, 0)} c={ACC} w={1.8} />
      <L a={at(g, 4, Math.sqrt(15))} b={at(g, 4 / 3, Math.sqrt(15))} c={ACC} w={1.8} />
      <Sq v={at(g, 4 / 3, Math.sqrt(15))} p={at(g, 4, Math.sqrt(15))} q={at(g, 4 / 3, 0)} />
      <Dot p={at(g, 3, 0)} />
      <Dot p={at(g, 4, Math.sqrt(15))} />
      <Labs g={g} v={[
        { x: 3, y: 0, dx: 4, dy: 18, s: "F(3, 0)", anchor: "start" },
        { x: 1.333, y: -4.8, dx: 8, dy: 4, s: "x ＝ 4/3", anchor: "start" },
        { x: 4, y: 3.873, dx: 9, dy: 2, s: "P", anchor: "start" },
        { x: 1.333, y: 3.873, dx: -6, dy: -4, s: "H", anchor: "end" },
        { x: 3.5, y: 1.94, dx: 8, dy: 8, s: "③", c: ACC, size: 16, bold: true, anchor: "start" },
        { x: 2.67, y: 3.873, dx: 0, dy: -8, s: "②", c: ACC, size: 16, bold: true },
        { x: -3, y: -2.4, dx: -4, dy: 4, s: "5x²−4y²＝20", c: HOT, bold: true, anchor: "end" },
      ]} />
    </Fig>
  );
}
function H9() {
  const g = G8;
  return (
    <Fig h={hOf(g)} label="双曲線 x²/4−y²/5＝1 と漸近線。原点から右へ 2、上へ √5 進む向きが、傾きが正の漸近線" caption="右へ 2、上へ √5 の向き">
      <Axes2 g={g} far />
      <Hyp g={g} a2={4} b2={5} />
      <LineEq g={g} a={Math.sqrt(5)} b={2} c={0} col={MUTED} w={1.5} dash="6 4" />
      <LineEq g={g} a={Math.sqrt(5)} b={-2} c={0} col={HOT} w={2.4} dash="6 4" />
      <Leg g={g} a={[0, 0]} c={[2, 0]} b={[2, Math.sqrt(5)]} />
      <Labs g={g} v={[
        { x: 1.6, y: 0, dx: 0, dy: 17, s: "2", c: HOT, size: 16, bold: true },
        { x: 2, y: 0.3, dx: -4, dy: 0, s: "√5", c: HOT, size: 14, bold: true, anchor: "end" },
        { x: 4.6, y: 5.14, dx: -12, dy: -4, s: "傾き √5/2", c: HOT, bold: true, anchor: "end" },
        { x: 3.2, y: -2, dx: 0, dy: 4, s: "x²/4−y²/5＝1", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H10() {
  const g = G10;
  return (
    <Fig h={hOf(g)} label="楕円 x²＋3y²＝72 と放物線 y²＝2x。共有点は x＝6 の 2 点だけで、x＝−12 の所には楕円も放物線もない" caption="x ＝ −12 の所には、どちらの曲線もない">
      <Axes2 g={g} />
      <Ell g={g} a2={72} b2={24} />
      <Par g={g} k={2} to={4.45} />
      <LineEq g={g} a={1} b={0} c={12} col={MUTED} w={1.4} dash="5 4" />
      <L a={at(g, 6, 2 * Math.sqrt(3))} b={at(g, 6, -2 * Math.sqrt(3))} c={HOT} w={2} dash="5 3" />
      <Big g={g} x={6} y={2 * Math.sqrt(3)} />
      <Big g={g} x={6} y={-2 * Math.sqrt(3)} />
      <Labs g={g} v={[
        { x: 6, y: 0, dx: -6, dy: -6, s: "6", c: HOT, size: 18, bold: true, anchor: "end" },
        { x: 6, y: 3.46, dx: 2, dy: -22, s: "(6, 2√3)", c: HOT, anchor: "start" },
        { x: 6, y: -3.46, dx: 2, dy: 32, s: "(6, −2√3)", c: HOT, anchor: "start" },
        { x: -12, y: -5, dx: 6, dy: 8, s: "x ＝ −12", c: MUTED, anchor: "start" },
        { x: -5.4, y: 4.2, dx: -8, dy: -8, s: "x²＋3y²＝72" },
        { x: 0.4, y: -3.8, dx: 0, dy: 0, s: "y²＝2x", anchor: "start" },
      ]} />
    </Fig>
  );
}
export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_conic_01_5>>": S5,
  "<<HGS_math3_cv_conic_01_6>>": S6,
  "<<HGS_math3_cv_conic_01_7>>": S7,
  "<<HGS_math3_cv_conic_01_8>>": S8,
  "<<HGH_math3_cv_conic_01_1>>": H1,
  "<<HGH_math3_cv_conic_01_2>>": H2,
  "<<HGH_math3_cv_conic_01_3>>": H3,
  "<<HGH_math3_cv_conic_01_4>>": H4,
  "<<HGH_math3_cv_conic_01_5>>": H5,
  "<<HGH_math3_cv_conic_01_6>>": H6,
  "<<HGH_math3_cv_conic_01_7>>": H7,
  "<<HGH_math3_cv_conic_01_8>>": H8,
  "<<HGH_math3_cv_conic_01_9>>": H9,
  "<<HGH_math3_cv_conic_01_10>>": H10,
};
