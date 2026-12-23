/** 高校・いろいろな曲線「双曲線」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Dot, Dim, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, Curve, LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; x: number; y: number; dx?: number; dy?: number };
/** 座標 (x, y) の点から画面で (dx, dy) ずらした所に置く文字。 */
const Lb = ({ g, x, y, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, x, y)[0] + dx, at(g, x, y)[1] + dy]} {...r} />;
/** 赤い太字（見つけたこと）。 */
const Hb = ({ size = 15, ...r }: Lab) => <Lb c={HOT} bold size={size} {...r} />;
/** 座標で両端を決める線分。 */
const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
const P = ({ g, x, y, c }: { g: Plane; x: number; y: number; c?: string }) => <Dot p={at(g, x, y)} c={c} />;
/** 点の列をつないだ曲線。 */
const Path = ({ g, pts, c = INK, w = 1.7, dash, fill = "none" }: { g: Plane; pts: Pt[]; c?: string; w?: number; dash?: string; fill?: string }) => (
  <polyline points={pts.map((p) => at(g, ...p).map((v) => v.toFixed(2)).join(",")).join(" ")} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} />
);
/** 双曲線の 1 本。中心 (p, q)、頂点まで a、もう 1 つの半径 b。side：右 1・左 −1。up なら上下に開く。u1〜u2 は媒介変数の範囲。 */
const Hyp = ({ g, p = 0, q = 0, a, b, side, up = false, u1, u2, ...r }: { g: Plane; p?: number; q?: number; a: number; b: number; side: 1 | -1; up?: boolean; u1: number; u2: number; c?: string; w?: number; dash?: string }) => (
  <Path g={g} pts={Array.from({ length: 81 }, (_, i): Pt => { const u = u1 + ((u2 - u1) * i) / 80, m = side * a * Math.cosh(u), n = b * Math.sinh(u); return up ? [p + n, q + m] : [p + m, q + n]; })} {...r} />
);
/** 左右の 2 本。 */
const Pair = ({ g, a, b, u, p, q }: { g: Plane; a: number; b: number; u: number; p?: number; q?: number }) => (
  <g>
    <Hyp g={g} a={a} b={b} p={p} q={q} side={1} u1={-u} u2={u} />
    <Hyp g={g} a={a} b={b} p={p} q={q} side={-1} u1={-u} u2={u} />
  </g>
);
/** 軸。O は、斜めの線にかからない所（原点から画面で d ずらした所）に置く。 */
function AxesO({ g, d, yl = 11 }: { g: Plane; d: Pt; yl?: number }) {
  const xe = at(g, g.x[1], 0), ye = at(g, 0, g.y[1]);
  return (
    <g>
      <Sg g={g} a={[g.x[0], 0]} b={[g.x[1], 0]} c={MUTED} w={1.2} />
      <Sg g={g} a={[0, g.y[0]]} b={[0, g.y[1]]} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      <T p={[xe[0] + 2, xe[1] - 8]} s="x" c={MUTED} size={13} it />
      <T p={[ye[0] + yl, ye[1] + 8]} s="y" c={MUTED} size={13} it />
      <T p={[g.o[0] + d[0], g.o[1] + d[1]]} s="O" size={13} />
    </g>
  );
}
/** 横 a・縦 b の直角三角形と、斜辺をそのまま x 軸へ倒した弧（弧の先が焦点）。 */
function Tri({ g, a, b, lay = true }: { g: Plane; a: number; b: number; lay?: boolean }) {
  const c = Math.hypot(a, b), v = at(g, a, 0), k = at(g, a, b), f = at(g, c, 0), r = c * g.s;
  return (
    <g>
      <L a={g.o} b={v} c={ACC} w={2.2} />
      <L a={v} b={k} c={ACC} w={2.2} />
      <Sq v={v} p={g.o} q={k} c={ACC} />
      <L a={g.o} b={k} c={HOT} w={3} />
      {lay && <path d={`M ${k[0]} ${k[1]} A ${r} ${r} 0 0 1 ${f[0]} ${f[1]}`} fill="none" stroke={HOT} strokeWidth={1.4} strokeDasharray="4 3" />}
      {lay && <Dot p={f} c={HOT} />}
      <Dot p={v} />
    </g>
  );
}

/* ---------- 前半：F(10, 0)・F′(−10, 0)、差 12 ---------- */

const G1: Plane = { o: [176, 150], s: 13.4, x: [-12.4, 12.8], y: [-3.6, 10.4] };
const P1: Pt = [9, 4 * Math.sqrt(5)];
function Base1() {
  const g = G1;
  return (
    <g>
      <Axes g={g} />
      <Hyp g={g} a={6} b={8} side={1} u1={-0.4} u2={1.04} c={MUTED} dash="5 4" />
      <Lb g={g} x={10} y={0} dy={18} s="F(10, 0)" size={13} />
      <Lb g={g} x={-10} y={0} dy={18} s="F′(−10, 0)" size={13} dx={6} />
      <Lb g={g} x={P1[0]} y={P1[1]} dx={-10} dy={-6} s="P(9, 4√5)" size={13} anchor="end" />
    </g>
  );
}
function S1() {
  const g = G1;
  return (
    <Fig h={222} label="座標平面。2 点 F(10, 0)、F′(−10, 0) と、曲線の上の点 P(9, 4√5)。P から F、P から F′ への 2 本の線分の長さは疑問符" caption="長いほうから短いほうを引くと？">
      <Base1 />
      <Sg g={g} a={P1} b={[10, 0]} c={ACC} w={2} />
      <Sg g={g} a={P1} b={[-10, 0]} c={ACC} w={2} />
      <P g={g} x={10} y={0} />
      <P g={g} x={-10} y={0} />
      <P g={g} x={P1[0]} y={P1[1]} />
      <Q p={[at(g, 9.5, 4.5)[0] + 12, at(g, 9.5, 4.5)[1] + 5]} />
      <Q p={[at(g, -0.5, 4.5)[0] - 8, at(g, -0.5, 4.5)[1] - 8]} />
    </Fig>
  );
}
function H1() {
  const g = G1, t = 9 / 21, k: Pt = [P1[0] + (-10 - P1[0]) * t, P1[1] * (1 - t)];
  const f = at(g, 10, 0), m = at(g, ...k), r = 9 * g.s;
  return (
    <Fig h={222} label="PF は 9、PF′ は 21。PF′ の上に P から 9 の点をとると、残りが 12。これが差 PF′ − PF" caption="PF′ から PF と同じ 9 を取ると、残りが差の 12">
      <Base1 />
      <path d={`M ${f[0]} ${f[1]} A ${r} ${r} 0 0 1 ${m[0]} ${m[1]}`} fill="none" stroke={MUTED} strokeWidth={1.2} strokeDasharray="3 3" />
      <Sg g={g} a={P1} b={[10, 0]} c={ACC} w={2.2} />
      <Sg g={g} a={P1} b={k} c={ACC} w={2.2} />
      <Sg g={g} a={k} b={[-10, 0]} c={HOT} w={3.4} />
      <P g={g} x={10} y={0} />
      <P g={g} x={-10} y={0} />
      <P g={g} x={P1[0]} y={P1[1]} />
      <P g={g} x={k[0]} y={k[1]} c={HOT} />
      <Lb g={g} x={9.5} y={4.5} dx={8} dy={5} s="9" c={ACC} size={15} anchor="start" />
      <Lb g={g} x={(P1[0] + k[0]) / 2} y={(P1[1] + k[1]) / 2} dx={5} dy={18} s="9" c={ACC} size={15} />
      <Hb g={g} x={(k[0] - 10) / 2} y={k[1] / 2} dx={-8} dy={-9} s="12" />
      <T p={[14, 22]} s="PF′ ＝ 21" size={14} anchor="start" />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [180, 96], s: 14, x: [-12.2, 12.2], y: [-5.4, 6] };
  return (
    <Fig h={244} label="x 軸の上に左から F′(−10, 0)、(−6, 0)、V(6, 0)、F(10, 0)。両側の 4 が同じなので、差 16 − 4 は 2 つの頂点のあいだの 12" caption="両側の 4 が同じだから、差は頂点のあいだの 12">
      <Axes g={g} />
      <Pair g={g} a={6} b={8} u={0.6} />
      <Sg g={g} a={[-10, 0]} b={[-6, 0]} c={ACC} w={3.2} />
      <Sg g={g} a={[6, 0]} b={[10, 0]} c={ACC} w={3.2} />
      <Sg g={g} a={[-6, 0]} b={[6, 0]} c={HOT} w={4} />
      {([[-10, "F′"], [-6, ""], [6, "V"], [10, "F"]] as const).map(([x, s]) => (
        <g key={x}>
          <P g={g} x={x} y={0} />
          <Lb g={g} x={x} y={0} dy={-10} dx={x === 6 ? -9 : 0} s={s} />
          <Lb g={g} x={x} y={0} dy={18} dx={Math.abs(x) === 6 ? -x * 1.6 : 0} s={`${x}`.replace("-", "−")} c={MUTED} size={12} />
        </g>
      ))}
      <Lb g={g} x={8} y={0} dx={3} dy={-9} s="4" c={ACC} size={15} bold />
      <Lb g={g} x={-8} y={0} dx={-3} dy={-9} s="4" c={ACC} size={15} bold />
      <Hb g={g} x={2} y={0} dy={-10} s="12" />
      <Dim a={[at(g, -10, 0)[0], 186]} b={[at(g, 6, 0)[0], 186]} />
      <Dim a={[at(g, 6, 0)[0], 186]} b={[at(g, 10, 0)[0], 186]} />
      <T p={[at(g, -2, 0)[0], 204]} s="VF′ ＝ 16" size={13} />
      <T p={[at(g, 8, 0)[0], 204]} s="VF ＝ 4" size={13} />
    </Fig>
  );
}

/* ---------- 焦点と漸近線 ---------- */

const G3: Plane = { o: [180, 112], s: 17, x: [-9.8, 9.8], y: [-5.8, 6.2] };
function S3() {
  const g = G3;
  return (
    <Fig h={234} label="双曲線 x²/25 − y²/16 ＝ 1 の左右 2 本の曲線と、x 軸と交わる 2 つの点。焦点はかかれていない" caption="2 つの焦点は、頂点の内側？ 外側？">
      <Axes g={g} />
      <Lb g={g} x={5} y={0} dx={-6} dy={17} s="5" size={13} anchor="end" />
      <Lb g={g} x={-5} y={0} dx={6} dy={17} s="−5" size={13} anchor="start" />
      <Pair g={g} a={5} b={4} u={1.14} />
      <P g={g} x={5} y={0} />
      <P g={g} x={-5} y={0} />
      <Lb g={g} x={0} y={5} dx={14} s="x²/25 − y²/16 ＝ 1" size={13} anchor="start" />
    </Fig>
  );
}
function H3() {
  const g = G3, c = Math.sqrt(41);
  return (
    <Fig h={234} label="双曲線 x²/25 − y²/16 ＝ 1。横 5、縦 4 の直角三角形の斜辺が √41。その長さを x 軸へ倒した先が焦点で、頂点 5 より外にある" caption="c は直角三角形の斜辺。焦点は頂点の外">
      <Axes g={g} />
      <Pair g={g} a={5} b={4} u={1.14} />
      <Tri g={g} a={5} b={4} />
      <P g={g} x={-5} y={0} />
      <P g={g} x={-c} y={0} c={HOT} />
      <Lb g={g} x={2.7} y={0} dy={17} s="5" c={ACC} size={15} bold />
      <Lb g={g} x={5} y={1.7} dx={-6} s="4" c={ACC} size={15} bold anchor="end" />
      <Hb g={g} x={2.5} y={2} dx={-6} dy={-8} s="√41" anchor="end" />
      <Hb g={g} x={c} y={0} dx={-2} dy={19} s="c ＝ √41" anchor="start" size={14} />
      <Hb g={g} x={-c} y={0} dx={2} dy={19} s="−√41" anchor="end" size={14} />
      <Lb g={g} x={0} y={5} dx={14} s="x²/25 − y²/16 ＝ 1" size={13} anchor="start" />
    </Fig>
  );
}
function H4() {
  const a = Math.sqrt(7), g: Plane = { o: [180, 116], s: 25, x: [-6.6, 6.6], y: [-4, 4.4] };
  return (
    <Fig h={246} label="双曲線 x²/7 − y²/9 ＝ 1。横 √7、縦 3 の直角三角形の斜辺が 4。その長さを x 軸へ倒した先が焦点 (4, 0)" caption="7 ＋ 9 ＝ 16 の平方根が、焦点までの 4">
      <Axes g={g} />
      <Pair g={g} a={a} b={3} u={1.08} />
      <Tri g={g} a={a} b={3} />
      <P g={g} x={-a} y={0} />
      <P g={g} x={-4} y={0} c={HOT} />
      <Lb g={g} x={1.4} y={0} dy={17} s="√7" c={ACC} bold />
      <Lb g={g} x={a} y={1.2} dx={-6} s="3" c={ACC} size={15} bold anchor="end" />
      <Hb g={g} x={1.3} y={1.5} dx={-7} dy={-7} s="4" anchor="end" />
      <Hb g={g} x={4} y={0} dy={19} s="c ＝ 4" anchor="start" dx={-2} />
      <Hb g={g} x={-4} y={0} dy={19} dx={2} s="−4" anchor="end" />
      <Lb g={g} x={0} y={-3.9} dx={8} dy={4} s="x²/7 − y²/9 ＝ 1" size={12} anchor="start" />
    </Fig>
  );
}
function H5() {
  const a = Math.sqrt(20), b = Math.sqrt(45), g: Plane = { o: [122, 124], s: 10, x: [-11.4, 20], y: [-10.6, 11.6] };
  return (
    <Fig h={262} label="双曲線 x²/20 − y²/45 ＝ 1 と、近づいていく 2 本の直線。傾きが正の直線は、横 √20 で縦 √45 上がるので、傾き 3/2" caption="横 √20 で縦 √45 上がる直線に近づく">
      <AxesO g={g} d={[-19, 14]} />
      <Pair g={g} a={a} b={b} u={1.05} />
      <LineEq g={g} a={1.5} b={1} c={0} col={MUTED} w={1.3} dash="4 3" />
      <LineEq g={g} a={1.5} b={-1} c={0} col={HOT} w={3} />
      <Sg g={g} a={[0, 0]} b={[a, 0]} c={ACC} w={2.2} />
      <Sg g={g} a={[a, 0]} b={[a, b]} c={ACC} w={2.2} />
      <Sq v={at(g, a, 0)} p={g.o} q={at(g, a, b)} c={ACC} />
      <P g={g} x={a} y={0} />
      <P g={g} x={-a} y={0} />
      <Lb g={g} x={2.3} y={0} dy={17} dx={2} s="√20" c={ACC} size={13} />
      <Sg g={g} a={[a + 0.3, 3.6]} b={[9.2, 3.6]} c={ACC} w={0.9} dash="2 2" />
      <Lb g={g} x={9.4} y={3.6} dy={5} s="√45" c={ACC} size={13} anchor="start" />
      <Hb g={g} x={7.6} y={10.6} dx={4} dy={4} s="傾き √45/√20 ＝ 3/2" size={13} anchor="start" />
    </Fig>
  );
}
function H6() {
  const a = Math.sqrt(32), b = Math.sqrt(18), f = Math.sqrt(50), g: Plane = { o: [124, 124], s: 12, x: [-9.6, 16], y: [-9.6, 10] };
  return (
    <Fig h={262} label="右辺が −1 の双曲線は上下に開く。y 軸と 4√2 と −4√2 で交わり、x 軸とは交わらない。焦点は y 軸の上。漸近線は右辺が 1 のときと同じ" caption="上下に開くから、頂点は y 軸の上">
      <AxesO g={g} d={[-21, 14]} />
      <LineEq g={g} a={4} b={-3} c={0} col={MUTED} w={1.3} dash="4 3" />
      <LineEq g={g} a={4} b={3} c={0} col={MUTED} w={1.3} dash="4 3" />
      <Hyp g={g} a={b} b={a} side={1} u1={-1} u2={1} c={MUTED} w={1} dash="2 4" />
      <Hyp g={g} a={b} b={a} side={-1} u1={-1} u2={1} c={MUTED} w={1} dash="2 4" />
      <Hyp g={g} a={a} b={b} up side={1} u1={-1.03} u2={1.03} />
      <Hyp g={g} a={a} b={b} up side={-1} u1={-1.03} u2={1.03} />
      <Sg g={g} a={[0, 0]} b={[0, a]} c={HOT} w={3.2} />
      <P g={g} x={0} y={a} c={HOT} />
      <P g={g} x={0} y={-a} />
      <P g={g} x={0} y={f} c={ACC} />
      <P g={g} x={0} y={-f} c={ACC} />
      <Hb g={g} x={0} y={a} dx={-7} dy={12} s="4√2" anchor="end" size={14} />
      <Lb g={g} x={7} y={7.6} dx={8} s="漸近線 y ＝ (4/3)x" size={13} c={MUTED} anchor="start" />
      <Lb g={g} x={7} y={-8.4} dx={8} s="x²/18 − y²/32 ＝ −1" size={13} anchor="start" />
      <Lb g={g} x={7.6} y={-4} dx={8} s="右辺が 1 のとき" size={12} c={MUTED} anchor="start" />
      <Lb g={g} x={0} y={f} dx={7} dy={-2} s="焦点" size={12} c={ACC} anchor="start" />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [180, 122], s: 18.5, x: [-8.6, 8.6], y: [-5.8, 6.2] };
  return (
    <Fig h={256} label="頂点 (2, 0) から上へ、漸近線 y ＝ (5/2)x にぶつかるまで 5。横 2、縦 5 の直角三角形の斜辺 √29 が、焦点までの距離" caption="頂点の真上で漸近線まで 5。斜辺が c">
      <AxesO g={g} d={[-17, 15]} />
      <LineEq g={g} a={5} b={-2} c={0} col={INK} w={1.2} dash="4 3" />
      <LineEq g={g} a={5} b={2} c={0} col={INK} w={1.2} dash="4 3" />
      <Pair g={g} a={2} b={5} u={0.98} />
      <Tri g={g} a={2} b={5} />
      <P g={g} x={-2} y={0} />
      <P g={g} x={-Math.sqrt(29)} y={0} c={HOT} />
      <Lb g={g} x={1.1} y={0} dy={17} s="2" c={ACC} size={15} bold />
      <Lb g={g} x={2} y={1.2} dx={-6} s="5" c={ACC} size={15} bold anchor="end" />
      <Hb g={g} x={0} y={4.3} dx={2} s="√29" anchor="start" size={12} />
      <Hb g={g} x={Math.sqrt(29)} y={0} dy={19} dx={-4} s="c ＝ √29" size={14} anchor="start" />
      <Hb g={g} x={-Math.sqrt(29)} y={0} dy={19} s="−√29" size={14} />
      <Lb g={g} x={-3.4} y={5.4} dx={-4} s="y ＝ ±(5/2)x" size={13} anchor="end" />
    </Fig>
  );
}

/* ---------- y ＝ 6/x ---------- */

const G8: Plane = { o: [180, 134], s: 22.5, x: [-5.7, 5.9], y: [-5.4, 5.6] };
const F8: Pt = [2 * Math.sqrt(3), 2 * Math.sqrt(3)];
const N8: Pt = [-F8[0], -F8[1]];
/** 軸と y ＝ 6/x のグラフ、F・F′ の名前。 */
function Base8() {
  const g = G8;
  return (
    <g>
      <AxesO g={g} d={[-10, -6]} yl={-11} />
      <Curve g={g} f={(x) => 6 / x} from={1.12} to={5.5} col={INK} />
      <Curve g={g} f={(x) => 6 / x} from={-5.5} to={-1.15} col={INK} />
      <Lb g={g} x={3.3} y={0.45} s="y ＝ 6/x" size={13} anchor="start" />
      <Lb g={g} x={F8[0]} y={F8[1]} dx={8} dy={-2} s="F(2√3, 2√3)" size={13} anchor="start" />
      <Lb g={g} x={N8[0]} y={N8[1]} dx={-7} dy={5} s="F′(−2√3, −2√3)" size={12} anchor="end" />
    </g>
  );
}
function S8() {
  const g = G8;
  return (
    <Fig h={280} label="y ＝ 6/x のグラフと、2 点 F(2√3, 2√3)、F′(−2√3, −2√3)、グラフの上の点 P(2, 3)。PF と PF′ の長さは疑問符" caption="差 PF′ − PF は？">
      <Base8 />
      <Sg g={g} a={[2, 3]} b={F8} c={ACC} w={2} />
      <Sg g={g} a={[2, 3]} b={N8} c={ACC} w={2} />
      <P g={g} x={2} y={3} />
      <P g={g} x={F8[0]} y={F8[1]} />
      <P g={g} x={N8[0]} y={N8[1]} />
      <Lb g={g} x={2} y={3} dx={3} dy={-32} s="P(2, 3)" size={13} anchor="start" />
      <Q p={[at(g, 2.7, 3.2)[0], at(g, 2.7, 3.2)[1] - 7]} />
      <Q p={[at(g, -0.9, -0.4)[0] - 12, at(g, -0.9, -0.4)[1] + 4]} />
    </Fig>
  );
}
function H8() {
  const g = G8, v = Math.sqrt(6);
  return (
    <Fig h={280} label="y ＝ 6/x のグラフと直線 y ＝ x の交点が 2 つの頂点。2 つの頂点のあいだの長さ 4√3 が、P で測った差 PF′ − PF と等しい" caption="差は、2 つの頂点のあいだの 4√3">
      <Base8 />
      <Sg g={g} a={N8} b={F8} c={MUTED} w={1.2} dash="4 3" />
      <Sg g={g} a={[2, 3]} b={F8} c={ACC} w={2} />
      <Sg g={g} a={[2, 3]} b={N8} c={ACC} w={2} />
      <Sg g={g} a={[-v, -v]} b={[v, v]} c={HOT} w={3.4} />
      <P g={g} x={2} y={3} />
      <P g={g} x={F8[0]} y={F8[1]} />
      <P g={g} x={N8[0]} y={N8[1]} />
      <P g={g} x={v} y={v} c={HOT} />
      <P g={g} x={-v} y={-v} c={HOT} />
      <Lb g={g} x={2} y={3} dx={3} dy={-26} s="P(2, 3)" size={13} anchor="start" />
      <Hb g={g} x={0.7} y={0.7} dx={10} dy={9} s="4√3" anchor="start" />
      <Lb g={g} x={v} y={v} dx={14} dy={12} s="頂点 (√6, √6)" size={13} c={HOT} anchor="start" />
    </Fig>
  );
}
function H9() {
  const b = Math.sqrt(7), g: Plane = { o: [144, 62], s: 24.5, x: [-5.6, 8.2], y: [-5.8, 2] };
  return (
    <Fig h={240} label="双曲線 (x − 1)²/9 − (y ＋ 2)²/7 ＝ 1。中心 (1, −2) から左右に 4 の所に焦点 (−3, −2) と (5, −2) がある" caption="焦点は、中心 (1, −2) から左右に 4">
      <Axes g={g} />
      <Pair g={g} a={3} b={b} u={1.12} p={1} q={-2} />
      <Sg g={g} a={[-3, -2]} b={[1, -2]} c={ACC} w={2.2} />
      <Sg g={g} a={[1, -2]} b={[5, -2]} c={HOT} w={3.2} />
      <Sg g={g} a={[5, -2]} b={[5, 0]} c={HOT} w={1.2} dash="3 3" />
      <Sg g={g} a={[1, -2]} b={[1, 0]} c={MUTED} w={1} dash="3 3" />
      <P g={g} x={1} y={-2} />
      <P g={g} x={-3} y={-2} />
      <P g={g} x={5} y={-2} c={HOT} />
      <Lb g={g} x={1} y={-2} dy={20} dx={-17} s="中心 (1, −2)" size={13} anchor="start" />
      <Lb g={g} x={1} y={0} dy={-7} s="1" size={13} />
      <Lb g={g} x={-1} y={-2} dy={-8} s="4" c={ACC} size={15} />
      <Hb g={g} x={3} y={-2} dy={-8} s="4" />
      <Hb g={g} x={5} y={0} dx={6} dy={17} s="5" anchor="start" />
      <Lb g={g} x={5} y={-2} dx={8} dy={5} s="焦点" size={13} anchor="start" />
      <Lb g={g} x={-3} y={-2} dx={-8} dy={5} s="焦点" size={13} anchor="end" />
    </Fig>
  );
}
function H10() {
  const g: Plane = { o: [116, 118], s: 23, x: [-4.6, 9.8], y: [-4.4, 4.8] };
  return (
    <Fig h={246} label="漸近線 y ＝ ±(2/3)x が同じ双曲線を 3 つ。点 (6, 2√3) を通るのは、頂点が 3 の 1 つだけ" caption="漸近線は同じでも、点を通るのは 1 つだけ">
      <AxesO g={g} d={[-8, 23]} />
      <LineEq g={g} a={2} b={-3} c={0} w={1.2} dash="4 3" />
      <LineEq g={g} a={2} b={3} c={0} w={1.2} dash="4 3" />
      <Hyp g={g} a={1.5} b={1} side={1} u1={-2.02} u2={2.02} c={MUTED} w={1.2} />
      <Hyp g={g} a={4.8} b={3.2} side={1} u1={-0.98} u2={0.98} c={MUTED} w={1.2} />
      <Hyp g={g} a={3} b={2} side={1} u1={-1.4} u2={1.4} c={HOT} w={3} />
      <Hyp g={g} a={3} b={2} side={-1} u1={-0.8} u2={0.8} c={HOT} w={3} />
      <P g={g} x={6} y={2 * Math.sqrt(3)} />
      <P g={g} x={3} y={0} c={HOT} />
      <Sg g={g} a={[6, 2 * Math.sqrt(3)]} b={[7, 1.9]} c={MUTED} w={0.9} />
      <Lb g={g} x={7} y={1.4} dx={-6} dy={2} s="(6, 2√3)" size={13} anchor="start" />
      <Hb g={g} x={3} y={0} dx={-6} dy={18} s="3" anchor="end" />
      <Lb g={g} x={6} y={4.6} dx={-14} dy={2} s="y ＝ (2/3)x" size={13} anchor="end" />
      <Hb g={g} x={-3.9} y={-3.4} dy={18} s="a² ＝ 9" anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_hyperbola_01_1>>": S1,
  "<<HGS_math3_cv_hyperbola_01_3>>": S3,
  "<<HGS_math3_cv_hyperbola_01_8>>": S8,
  "<<HGH_math3_cv_hyperbola_01_1>>": H1,
  "<<HGH_math3_cv_hyperbola_01_2>>": H2,
  "<<HGH_math3_cv_hyperbola_01_3>>": H3,
  "<<HGH_math3_cv_hyperbola_01_4>>": H4,
  "<<HGH_math3_cv_hyperbola_01_5>>": H5,
  "<<HGH_math3_cv_hyperbola_01_6>>": H6,
  "<<HGH_math3_cv_hyperbola_01_7>>": H7,
  "<<HGH_math3_cv_hyperbola_01_8>>": H8,
  "<<HGH_math3_cv_hyperbola_01_9>>": H9,
  "<<HGH_math3_cv_hyperbola_01_10>>": H10,
};
