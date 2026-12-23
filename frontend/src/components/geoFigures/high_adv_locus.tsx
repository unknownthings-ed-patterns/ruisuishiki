/** 高校・図形と方程式「軌跡」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Dot, Fig, HOT, INK, L, MUTED, Sq, T, Tick, pol, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, CircleEq, Curve, LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; x: number; y: number; dx?: number; dy?: number };
/** 座標 (x, y) の点から画面で (dx, dy) ずらした所に置く文字。 */
const Lb = ({ g, x, y, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, x, y)[0] + dx, at(g, x, y)[1] + dy]} {...r} />;
/** 座標で両端を決める線分。 */
const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
const P = ({ g, x, y, c }: { g: Plane; x: number; y: number; c?: string }) => <Dot p={at(g, x, y)} c={c} />;

/* ---------- 問題の図 ---------- */

const G5: Plane = { o: [180, 226], s: 15.5, x: [-7, 7], y: [-0.8, 13] };
function S5() {
  const g = G5;
  return (
    <Fig h={268} label="座標平面。原点 O、点 A(0, 8)、中心 (0, 9)・半径 3 の円。この円が、OP と AP の比が k 対 1 の点 P の軌跡" caption="この円の上の点 P は、どれも OP：AP ＝ k：1">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={9} r={3} />
      <Sg g={g} a={[0, 9]} b={[3, 9]} dash="4 3" />
      <Lb g={g} x={1.5} y={9} dy={-5} s="3" />
      <P g={g} x={0} y={9} />
      <Lb g={g} x={-3} y={9} dx={-8} dy={-6} s="中心 (0, 9)" size={13} anchor="end" />
      <P g={g} x={0} y={8} c={ACC} />
      <Sg g={g} a={[0, 8]} b={[3.4, 8]} c={ACC} w={1} dash="2 3" />
      <Lb g={g} x={3.4} y={8} dx={4} dy={5} s="A(0, 8)" c={ACC} size={13} anchor="start" />
      <P g={g} x={0} y={0} />
    </Fig>
  );
}

const G8: Plane = { o: [166, 190], s: 23, x: [-6.8, 7.6], y: [-0.6, 7.2] };
/** x 軸と A(0, 4) から等しい距離（6.5）にある点 (6, 6.5)。 */
const P8: Pt = [6, 6.5];
function Equal8({ c = ACC }: { c?: string }) {
  const g = G8, p = at(g, ...P8), a = at(g, 0, 4), h = at(g, 6, 0);
  return (
    <g>
      <L a={p} b={a} c={c} w={1.8} />
      <L a={p} b={h} c={c} w={1.8} />
      <Tick a={p} b={a} c={c} />
      <Tick a={p} b={h} c={c} />
      <Sq v={h} p={p} q={g.o} c={c} />
      <Dot p={p} />
      <Dot p={a} />
      <Lb g={g} x={6} y={6.5} dx={12} dy={-4} s="P" />
      <Lb g={g} x={0} y={4} dx={-8} dy={-4} s="A(0, 4)" size={13} anchor="end" />
    </g>
  );
}
function S8() {
  return (
    <Fig h={234} label="座標平面。点 A(0, 4) と、x 軸との距離と A からの距離が等しい点 P" caption="A までと x 軸までが、等しい距離の点 P">
      <Axes g={G8} />
      <Equal8 />
    </Fig>
  );
}

const G10: Plane = { o: [48, 78], s: 20, x: [-2.3, 15.2], y: [-2.7, 3] };
const Q10: Pt = [2 * Math.cos(rad(60)), 2 * Math.sin(rad(60))];
const M10: Pt = [(14 + Q10[0]) / 2, Q10[1] / 2];
function Base10() {
  const g = G10, q = at(g, ...Q10), a = at(g, 14, 0), m = at(g, ...M10);
  return (
    <g>
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={2} />
      <L a={q} b={a} />
      <Tick a={q} b={m} />
      <Tick a={m} b={a} />
      <Dot p={q} />
      <Dot p={a} />
      <Lb g={g} x={Q10[0]} y={Q10[1]} dx={8} dy={-6} s="Q" anchor="start" />
      <Lb g={g} x={14} y={0} dy={18} s="A(14, 0)" size={13} />
      <Lb g={g} x={M10[0]} y={M10[1]} dx={6} dy={-8} s="M" anchor="start" />
    </g>
  );
}
function S10() {
  return (
    <Fig h={166} label="原点を中心とする半径 2 の円の上の点 Q と、点 A(14, 0) を結ぶ線分。その中点 M" caption="Q が円の上を回ると、中点 M はどう動く？">
      <Base10 />
      <Sg g={G10} a={[0, 0]} b={Q10} dash="4 3" />
      <Lb g={G10} x={0.5} y={0.87} dx={9} dy={9} s="2" size={13} />
      <P g={G10} x={M10[0]} y={M10[1]} c={ACC} />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

/** 中心 (p, q)・半径 r の円の上の点（角 t）と、横・縦・斜辺の直角三角形。 */
function Tri({ g, p, q, r, t, sx, sy, sr, k = 0.5 }: { g: Plane; p: number; q: number; r: number; t: number; sx: string; sy: string; sr: string; k?: number }) {
  const c = at(g, p, q), e = pol(c, r * g.s, t), f: Pt = [e[0], c[1]];
  return (
    <g>
      <L a={c} b={f} c={ACC} w={2} />
      <L a={f} b={e} c={ACC} w={2} />
      <Sq v={f} p={c} q={e} c={ACC} />
      <L a={c} b={e} c={HOT} w={3} />
      <Dot p={c} />
      <Dot p={e} />
      <T p={[(c[0] + f[0]) / 2, c[1] + 16]} s={sx} c={ACC} size={13} it />
      <T p={[f[0] + 5, (f[1] + e[1]) / 2 + 6]} s={sy} c={ACC} size={13} anchor="start" it />
      <T p={[c[0] + (e[0] - c[0]) * k - 9, c[1] + (e[1] - c[1]) * k - 6]} s={sr} c={HOT} size={16} bold />
    </g>
  );
}
function H1() {
  const g: Plane = { o: [160, 118], s: 28, x: [-4.6, 6.3], y: [-3.5, 3.6] };
  return (
    <Fig h={246} label="原点を中心とする半径 3 の円の上の点 P。横 x、縦 y、斜辺 3 の直角三角形ができ、x² ＋ y² ＝ 9" caption="横 x、縦 y、斜辺 3 の直角三角形">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={3} />
      <Tri g={g} p={0} q={0} r={3} t={42} sx="x" sy="y" sr="3" />
      <Lb g={g} x={3 * Math.cos(rad(42))} y={3 * Math.sin(rad(42))} dx={8} dy={-6} s="P(x, y)" anchor="start" />
      <Lb g={g} x={2.6} y={-2.6} dx={4} s="x² ＋ y² ＝ 9" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [160, 118], s: 17.5, x: [-7.5, 10], y: [-5.6, 5.8] };
  return (
    <Fig h={246} label="原点を中心とする半径 5 の円の上の点 P。前題の半径 3 の円は点線。半径が 5 なので x² ＋ y² ＝ 25" caption="点線が前題の円。半径だけが 3 → 5">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={3} col={MUTED} dash="4 3" />
      <CircleEq g={g} p={0} q={0} r={5} />
      <Tri g={g} p={0} q={0} r={5} t={53.13} sx="x" sy="y" sr="5" k={0.76} />
      <Lb g={g} x={3} y={4} dx={8} dy={-6} s="P(x, y)" anchor="start" />
      <Lb g={g} x={-1.2} y={-1.8} dx={-2} s="半径 3" c={MUTED} size={12} />
      <Lb g={g} x={4.4} y={-4.6} dx={4} s="x² ＋ y² ＝ 25" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [116, 224], s: 28, x: [-3.7, 8.4], y: [-1.5, 7.5] };
  const e: Pt = [1 + 4 * Math.cos(rad(40)), 3 + 4 * Math.sin(rad(40))];
  return (
    <Fig h={296} label="中心 A(1, 3)、半径 4 の円の上の点 P。横 x − 1、縦 y − 3、斜辺 4 の直角三角形" caption="横と縦は、A からの差 x − 1 と y − 3">
      <Axes g={g} tx={[1]} ty={[3]} />
      <Sg g={g} a={[1, 0]} b={[1, 3]} c={MUTED} w={1} dash="3 3" />
      <Sg g={g} a={[0, 3]} b={[1, 3]} c={MUTED} w={1} dash="3 3" />
      <CircleEq g={g} p={1} q={3} r={4} />
      <Tri g={g} p={1} q={3} r={4} t={40} sx="x − 1" sy="" sr="4" />
      <Lb g={g} x={5} y={4.3} dx={8} dy={4} s="y − 3" c={ACC} size={13} anchor="start" it />
      <Lb g={g} x={e[0]} y={e[1]} dx={8} dy={-6} s="P(x, y)" anchor="start" />
      <Lb g={g} x={1} y={3} dx={-6} dy={-7} s="A" anchor="end" />
      <Lb g={g} x={2.1} y={-1.35} dy={4} s="(x−1)² ＋ (y−3)² ＝ 16" c={HOT} size={14} bold anchor="start" />
    </Fig>
  );
}
function H4() {
  const g: Plane = { o: [34, 116], s: 42, x: [-0.6, 7.4], y: [-2.3, 2.5] };
  const p: Pt = [4 + 2 * Math.cos(rad(110)), 2 * Math.sin(rad(110))];
  return (
    <Fig h={240} label="O と A(3, 0) からの距離の比が 2 対 1 の点の円。x 軸とは (2, 0) と (6, 0) で交わり、中心はそのまん中の (4, 0)、半径 2" caption="(2, 0) と (6, 0) のまん中 (4, 0) が中心">
      <Axes g={g} />
      <CircleEq g={g} p={4} q={0} r={2} />
      <Sg g={g} a={[0, 0]} b={p} c={ACC} w={1.8} />
      <Sg g={g} a={[3, 0]} b={p} c={ACC} w={1.8} />
      <Lb g={g} x={p[0] / 2} y={p[1] / 2} dx={-6} dy={-8} s="2" c={ACC} size={15} bold />
      <Lb g={g} x={(p[0] + 3) / 2} y={p[1] / 2} dx={11} dy={2} s="1" c={ACC} size={15} bold />
      <Lb g={g} x={p[0]} y={p[1]} dx={-4} dy={-8} s="P" />
      <P g={g} x={p[0]} y={p[1]} />
      <P g={g} x={0} y={0} />
      <P g={g} x={3} y={0} />
      <Lb g={g} x={3} y={0} dy={18} s="A(3, 0)" size={13} />
      <Sg g={g} a={[4, 0]} b={[6, 0]} c={HOT} w={3} />
      <Lb g={g} x={5} y={0} dy={-7} s="半径 2" c={HOT} size={14} bold />
      <P g={g} x={2} y={0} c={HOT} />
      <P g={g} x={6} y={0} c={HOT} />
      <P g={g} x={4} y={0} c={HOT} />
      <Lb g={g} x={2} y={0} dx={-6} dy={18} s="(2, 0)" c={HOT} size={13} anchor="end" />
      <Lb g={g} x={6} y={0} dx={6} dy={18} s="(6, 0)" c={HOT} size={13} anchor="start" />
      <Lb g={g} x={4} y={0} dx={6} dy={36} s="中心 (4, 0)" c={HOT} size={14} bold />
    </Fig>
  );
}
function H5() {
  const g = G5;
  return (
    <Fig h={268} label="中心 (0, 9)、半径 3 の円は y 軸と (0, 6) と (0, 12) で交わる。(0, 6) では OP が 6、AP が 2。(0, 12) では OP が 12、AP が 4。どちらも 3 対 1" caption="y 軸の上の点で測ると、どちらも 3：1">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={9} r={3} />
      {[6, 8, 0].map((y) => <Sg key={y} g={g} a={[-3.7, y]} b={[0, y]} c={MUTED} w={0.9} dash="3 3" />)}
      {[12, 8, 0].map((y) => <Sg key={y} g={g} a={[3.7, y]} b={[0, y]} c={MUTED} w={0.9} dash="3 3" />)}
      <Sg g={g} a={[-3.7, 0]} b={[-3.7, 6]} c={HOT} w={3} />
      <Sg g={g} a={[-3.7, 6.15]} b={[-3.7, 8]} c={HOT} w={3} />
      <Lb g={g} x={-3.7} y={3} dx={-6} dy={5} s="OP ＝ 6" c={HOT} size={14} bold anchor="end" />
      <Lb g={g} x={-3.7} y={7} dx={-6} dy={5} s="AP ＝ 2" c={HOT} size={14} bold anchor="end" />
      <Sg g={g} a={[3.7, 0]} b={[3.7, 12]} c={ACC} w={2} />
      <Sg g={g} a={[4.1, 8]} b={[4.1, 12]} c={ACC} w={2} />
      <Lb g={g} x={3.7} y={4} dx={8} dy={5} s="OP ＝ 12" c={ACC} size={14} anchor="start" />
      <Lb g={g} x={4.1} y={10} dx={6} dy={5} s="AP ＝ 4" c={ACC} size={14} anchor="start" />
      <P g={g} x={0} y={0} />
      <P g={g} x={0} y={8} />
      <Lb g={g} x={0} y={8} dx={6} dy={-5} s="A" anchor="start" />
      <P g={g} x={0} y={6} c={HOT} />
      <Lb g={g} x={0} y={6} dx={6} dy={17} s="(0, 6)" c={HOT} size={12} anchor="start" />
      <P g={g} x={0} y={12} c={ACC} />
      <Lb g={g} x={0} y={12} dx={-6} dy={-6} s="(0, 12)" c={ACC} size={12} anchor="end" />
    </Fig>
  );
}
function H6() {
  const g: Plane = { o: [70, 126], s: 34, x: [-1.3, 7.8], y: [-2.4, 3] };
  const p = at(g, 3, 2.1), a = at(g, 0, 0), b = at(g, 6, 0), m = at(g, 3, 0);
  return (
    <Fig h={240} label="A(0, 0) と B(6, 0) から等しい距離の点 P は、AB のまん中 (3, 0) を通り x 軸に垂直な直線 x ＝ 3 の上にある" caption="等距離の点は、まん中を通る縦の直線の上">
      <Axes g={g} />
      <L a={a} b={p} w={1.6} />
      <L a={b} b={p} w={1.6} />
      <Tick a={a} b={p} />
      <Tick a={b} b={p} />
      <LineEq g={g} a={1} b={0} c={-3} col={HOT} w={3} />
      <Sq v={m} p={b} q={p} />
      <Dot p={a} />
      <Dot p={b} />
      <Dot p={p} />
      <Lb g={g} x={3} y={2.1} dx={8} dy={-6} s="P" anchor="start" />
      <Lb g={g} x={0} y={0} dx={-8} dy={-7} s="A" anchor="end" />
      <Lb g={g} x={6} y={0} dy={18} s="B(6, 0)" size={13} />
      <Lb g={g} x={1.5} y={0} dy={17} s="3" c={ACC} />
      <Lb g={g} x={4.3} y={0} dy={17} s="3" c={ACC} />
      <Lb g={g} x={3} y={-1.9} dx={9} s="x ＝ 3" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [150, 128], s: 20.5, x: [-6, 8.8], y: [-5.4, 5.6] };
  const p = at(g, 3, 4), h = at(g, 3, 0);
  return (
    <Fig h={262} label="直線 x ＝ 3 と、A を中心とする半径 5 の円は (3, 4) と (3, −4) で交わる。横 3、斜辺 5 の直角三角形の高さが 4" caption="直線と円の交点。横 3、斜辺 5 → 高さ 4">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={5} />
      <LineEq g={g} a={1} b={0} c={-3} />
      <L a={g.o} b={p} c={ACC} w={2} />
      <L a={g.o} b={h} c={ACC} w={2} />
      <L a={h} b={p} c={HOT} w={3.4} />
      <Sq v={h} p={g.o} q={p} />
      <Lb g={g} x={1.5} y={2} dx={-9} dy={-5} s="5" c={ACC} size={15} />
      <Lb g={g} x={1.5} y={0} dy={16} s="3" c={ACC} size={15} />
      <Lb g={g} x={3} y={2} dx={11} dy={5} s="4" c={HOT} size={17} bold />
      <Dot p={g.o} />
      <Lb g={g} x={0} y={0} dx={-8} dy={-7} s="A" anchor="end" />
      <P g={g} x={6} y={0} />
      <Lb g={g} x={6} y={0} dx={-8} dy={18} s="B(6, 0)" size={13} anchor="start" />
      <P g={g} x={3} y={-4} c={MUTED} />
      <Lb g={g} x={3} y={-4} dx={12} dy={14} s="(3, −4)" c={MUTED} size={13} anchor="start" />
      <Dot p={p} c={HOT} />
      <Lb g={g} x={3} y={4} dx={12} dy={-5} s="P(3, 4)" c={HOT} size={14} bold anchor="start" />
      <Lb g={g} x={3} y={5.4} dx={8} dy={4} s="x ＝ 3" size={13} anchor="start" />
      <Lb g={g} x={-3.6} y={3.6} dx={-6} dy={-6} s="AP ＝ 5" size={13} anchor="end" />
    </Fig>
  );
}
function H8() {
  const g = G8;
  return (
    <Fig h={234} label="A(0, 4) と x 軸から等しい距離の点は放物線になる。頂点は A と原点のまん中 (0, 2)" caption="頂点は、A と x 軸のちょうどまん中">
      <Axes g={g} />
      <Curve g={g} f={(x) => (x * x) / 8 + 2} from={-6.4} to={6.4} col={INK} />
      <Equal8 />
      <Sg g={g} a={[0, 0]} b={[0, 1.9]} c={HOT} w={3} />
      <Sg g={g} a={[0, 2.1]} b={[0, 4]} c={HOT} w={3} />
      <P g={g} x={0} y={4} />
      <P g={g} x={0} y={2} c={HOT} />
      <Lb g={g} x={0} y={1} dx={10} dy={5} s="2" c={HOT} size={15} bold />
      <Lb g={g} x={0} y={3} dx={10} dy={5} s="2" c={HOT} size={15} bold />
      <Lb g={g} x={0} y={2} dx={-10} dy={18} s="頂点 (0, 2)" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [172, 196], s: 15, x: [-10.8, 11.8], y: [-0.9, 11.6] };
  const p = at(g, 10, 10), a = at(g, 0, 10), h = at(g, 10, 0);
  return (
    <Fig h={240} label="A(0, 10) と x 軸から等しい距離の点は放物線になる。頂点は A と原点のまん中 (0, 5)" caption="焦点が 10 に上がると、頂点は半分の 5">
      <Axes g={g} />
      <Curve g={g} f={(x) => (x * x) / 20 + 5} from={-10.6} to={10.6} col={INK} />
      <L a={p} b={a} c={ACC} w={1.8} />
      <L a={p} b={h} c={ACC} w={1.8} />
      <Tick a={p} b={a} c={ACC} />
      <Tick a={p} b={h} c={ACC} />
      <Sq v={h} p={p} q={g.o} c={ACC} />
      <Sg g={g} a={[0, 0]} b={[0, 4.85]} c={HOT} w={3} />
      <Sg g={g} a={[0, 5.15]} b={[0, 10]} c={HOT} w={3} />
      <Dot p={p} />
      <Dot p={a} />
      <Lb g={g} x={10} y={10} dx={12} dy={8} s="P" />
      <Lb g={g} x={0} y={10} dx={-8} dy={5} s="A(0, 10)" size={13} anchor="end" />
      <P g={g} x={0} y={5} c={HOT} />
      <Lb g={g} x={0} y={2.5} dx={10} dy={5} s="5" c={HOT} size={15} bold />
      <Lb g={g} x={0} y={7.5} dx={10} dy={5} s="5" c={HOT} size={15} bold />
      <Lb g={g} x={0} y={5} dx={-10} dy={20} s="頂点 (0, 5)" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}
function H10() {
  const g = G10;
  return (
    <Fig h={166} label="半径 2 の円の上の点 Q と A(14, 0) の中点 M は、O と A の中点 (7, 0) を中心とする半径 1 の円の上を動く" caption="中心は O と A のまん中、半径は 2 の半分">
      <Base10 />
      <Sg g={g} a={[0, 0]} b={Q10} c={ACC} w={2} />
      <Lb g={g} x={0.5} y={0.87} dx={9} dy={9} s="2" c={ACC} size={13} />
      <CircleEq g={g} p={7} q={0} r={1} col={HOT} w={2.4} />
      <Sg g={g} a={[7, 0]} b={M10} c={HOT} w={2.4} />
      <Lb g={g} x={6} y={0} dx={-6} dy={-4} s="半径 1" c={HOT} size={13} anchor="end" />
      <P g={g} x={M10[0]} y={M10[1]} />
      <P g={g} x={7} y={0} c={HOT} />
      <Lb g={g} x={7} y={-1} dy={18} s="中心 (7, 0)" c={HOT} size={14} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_adv_locus_01_1>>": H1,
  "<<HGH_adv_locus_01_2>>": H2,
  "<<HGH_adv_locus_01_3>>": H3,
  "<<HGH_adv_locus_01_4>>": H4,
  "<<HGH_adv_locus_01_5>>": H5,
  "<<HGH_adv_locus_01_6>>": H6,
  "<<HGH_adv_locus_01_7>>": H7,
  "<<HGH_adv_locus_01_8>>": H8,
  "<<HGH_adv_locus_01_9>>": H9,
  "<<HGH_adv_locus_01_10>>": H10,
  "<<HGS_adv_locus_01_5>>": S5,
  "<<HGS_adv_locus_01_8>>": S8,
  "<<HGS_adv_locus_01_10>>": S10,
};
