/** 高校・いろいろな曲線「放物線」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Dot, Fig, HOT, INK, L, MUTED, Sq, T, Tick } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, LineEq, at } from "./highCoordKit";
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
/** 頂点 (p, q)、頂点から焦点まで f の放物線。up なら上下に開く（f が負なら下・左）。t は頂点からのずれの範囲。 */
const Par = ({ g, p = 0, q = 0, f, up = false, t1, t2, ...r }: { g: Plane; p?: number; q?: number; f: number; up?: boolean; t1: number; t2: number; c?: string; w?: number; dash?: string }) => (
  <Path g={g} pts={Array.from({ length: 81 }, (_, i): Pt => { const t = t1 + ((t2 - t1) * i) / 80, m = (t * t) / (4 * f); return up ? [p + t, q + m] : [p + m, q + t]; })} {...r} />
);
/** 点 p から焦点 f までと、準線の足 h まで。等しい 2 本。 */
function Same({ g, p, f, h, c = HOT, w = 3 }: { g: Plane; p: Pt; f: Pt; h: Pt; c?: string; w?: number }) {
  return (
    <g>
      <Sg g={g} a={p} b={f} c={c} w={w} />
      <Sg g={g} a={p} b={h} c={c} w={w} />
      <Tick a={at(g, ...p)} b={at(g, ...f)} c={c} />
      <Tick a={at(g, ...p)} b={at(g, ...h)} c={c} />
      <P g={g} x={p[0]} y={p[1]} />
      <P g={g} x={f[0]} y={f[1]} />
      <P g={g} x={h[0]} y={h[1]} />
    </g>
  );
}

const G1: Plane = { o: [110, 206], s: 8.8, x: [-9.4, 25.6], y: [-2.6, 22.4] };
function Base1() {
  const g = G1;
  return (
    <g>
      <Axes g={g} />
      <LineEq g={g} a={1} b={0} c={5} />
      <Par g={g} f={5} t1={-2.4} t2={20} c={MUTED} dash="5 4" />
      <Lb g={g} x={-5} y={0} dx={-5} dy={17} s="−5" size={12} c={MUTED} anchor="end" />
      <Lb g={g} x={-5} y={10} dx={-7} s="l" anchor="end" it />
      <Lb g={g} x={20} y={20} dx={8} dy={-4} s="P(20, 20)" size={13} anchor="start" />
      <Lb g={g} x={5} y={0} dy={18} s="F(5, 0)" size={13} dx={6} />
    </g>
  );
}
function H1() {
  const g = G1;
  return (
    <Fig h={264} label="P(20, 20) から x 軸へ下ろした垂線で、横 15、縦 20 の直角三角形ができる。斜辺 PF は 25" caption="横 15・縦 20 の直角三角形の斜辺が PF">
      <Base1 />
      <Sg g={g} a={[5, 0]} b={[20, 0]} c={ACC} w={2.2} />
      <Sg g={g} a={[20, 0]} b={[20, 20]} c={ACC} w={2.2} />
      <Sq v={at(g, 20, 0)} p={at(g, 5, 0)} q={at(g, 20, 20)} c={ACC} />
      <Sg g={g} a={[5, 0]} b={[20, 20]} c={HOT} w={3} />
      <P g={g} x={5} y={0} />
      <P g={g} x={20} y={20} />
      <Lb g={g} x={14} y={0} dy={17} s="15" c={ACC} />
      <Lb g={g} x={20} y={10} dx={7} dy={5} s="20" c={ACC} anchor="start" />
      <Hb g={g} x={12.5} y={10} dx={-4} dy={-8} s="25" size={16} anchor="end" />
    </Fig>
  );
}
function H2() {
  const g = G1;
  return (
    <Fig h={264} label="P(20, 20) から直線 x ＝ −5 へ下ろした垂線の足は H(−5, 20)。PH は 25 で、PF と同じ長さ" caption="横にまっすぐ測ると 25。PF と同じ">
      <Base1 />
      <Same g={g} p={[20, 20]} f={[5, 0]} h={[-5, 20]} />
      <Sq v={at(g, -5, 20)} p={at(g, 20, 20)} q={at(g, -5, 10)} />
      <Lb g={g} x={-5} y={20} dx={-6} dy={5} s="H(−5, 20)" size={12} anchor="end" />
      <Hb g={g} x={10} y={20} dy={-10} s="25" size={16} />
      <Hb g={g} x={12.5} y={10} dx={11} dy={12} s="25" size={16} anchor="start" />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [106, 206], s: 14, x: [-6, 16.5], y: [-2.4, 14] };
  return (
    <Fig h={258} label="点 F(4, 0) と直線 x ＝ −4 から同じ距離にある点 P(x, y)。PH は x ＋ 4、PF は √{(x − 4)² ＋ y²}。2 つは等しい" caption="PF ＝ PH を 2 乗すると、y² ＝ 16x">
      <Axes g={g} />
      <LineEq g={g} a={1} b={0} c={4} />
      <Par g={g} f={4} t1={-2} t2={13.6} />
      <Same g={g} p={[9, 12]} f={[4, 0]} h={[-4, 12]} />
      <Sq v={at(g, -4, 12)} p={at(g, 9, 12)} q={at(g, -4, 5)} />
      <Lb g={g} x={-4} y={0} dx={-5} dy={17} s="−4" size={12} c={MUTED} anchor="end" />
      <Lb g={g} x={-4} y={6} dx={-7} s="l" anchor="end" it />
      <Lb g={g} x={-4} y={12} dx={-8} dy={5} s="H" anchor="end" />
      <Lb g={g} x={9} y={12} dx={8} dy={5} s="P(x, y)" size={13} anchor="start" />
      <Lb g={g} x={4} y={0} dy={18} s="F(4, 0)" size={13} />
      <Hb g={g} x={2.8} y={12} dy={-10} s="x ＋ 4" />
      <Hb g={g} x={6.5} y={6} dx={12} dy={8} s="√{(x − 4)² ＋ y²}" size={14} anchor="start" />
    </Fig>
  );
}
function H4() {
  const g: Plane = { o: [106, 200], s: 15.6, x: [-5.4, 14.4], y: [-2, 12] };
  return (
    <Fig h={256} label="放物線 y² ＝ 10x の焦点は (5/2, 0)、準線は x ＝ −5/2。曲線の上の点 (10, 10) から、焦点までも準線までも 25/2" caption="頂点から焦点まで 5/2。準線は反対側に 5/2">
      <Axes g={g} />
      <LineEq g={g} a={1} b={0} c={2.5} />
      <Par g={g} f={2.5} t1={-1.8} t2={11.4} />
      <Same g={g} p={[10, 10]} f={[2.5, 0]} h={[-2.5, 10]} c={ACC} w={2} />
      <Sg g={g} a={[0, 0]} b={[2.5, 0]} c={HOT} w={3.6} />
      <P g={g} x={2.5} y={0} c={HOT} />
      <Lb g={g} x={10} y={10} dx={8} dy={5} s="(10, 10)" size={13} anchor="start" />
      <Hb g={g} x={2.5} y={0} dx={-2} dy={19} s="(5/2, 0)" anchor="start" />
      <Lb g={g} x={-2.5} y={4} dx={-6} s="準線" size={13} anchor="end" />
      <Lb g={g} x={-2.5} y={0} dx={-5} dy={18} s="−5/2" size={13} anchor="end" />
      <Lb g={g} x={4.4} y={10} dy={-9} s="25/2" c={ACC} />
      <Lb g={g} x={6.25} y={5} dx={10} dy={8} s="25/2" c={ACC} anchor="start" />
      <Lb g={g} x={10.4} y={2.4} s="y² ＝ 10x" size={13} />
    </Fig>
  );
}
function H5() {
  const g: Plane = { o: [186, 238], s: 270, x: [-0.6, 0.6], y: [-0.17, 0.84] };
  const t = 1 / 3, f = 1 / 12;
  return (
    <Fig h={312} label="放物線 y ＝ 3x² の焦点は (0, 1/12)、準線は y ＝ −1/12。曲線の上の点 (1/3, 1/3) から、焦点までも準線までも 5/12。高さ 3/4 の点は焦点ではない" caption="焦点は、頂点のすぐ上の高さ 1/12">
      <Axes g={g} />
      <LineEq g={g} a={0} b={1} c={f} />
      <Par g={g} f={f} up t1={-0.52} t2={0.52} />
      <Same g={g} p={[t, t]} f={[0, f]} h={[t, -f]} c={ACC} w={2} />
      <Sq v={at(g, t, -f)} p={at(g, t, t)} q={at(g, 0, -f)} c={ACC} />
      <P g={g} x={0} y={f} c={HOT} />
      <Sg g={g} a={[-0.25, f]} b={[-0.015, f]} c={HOT} w={1.2} dash="3 3" />
      <Hb g={g} x={-0.26} y={f} dy={5} s="焦点 (0, 1/12)" anchor="end" size={14} />
      <circle cx={g.o[0]} cy={at(g, 0, 0.75)[1]} r={3.6} fill="none" stroke={MUTED} strokeWidth={1.4} />
      <Lb g={g} x={0} y={0.75} dx={-9} dy={5} s="3/4 は外れ" size={13} c={MUTED} anchor="end" />
      <Lb g={g} x={t} y={t} dx={9} dy={5} s="(1/3, 1/3)" size={13} anchor="start" />
      <Lb g={g} x={t / 2} y={0.21} dx={-16} dy={-9} s="5/12" c={ACC} size={13} />
      <Lb g={g} x={t} y={0.13} dx={8} dy={10} s="5/12" c={ACC} size={13} anchor="start" />
      <Lb g={g} x={-0.6} y={-f} dy={17} s="準線 y ＝ −1/12" size={13} anchor="start" />
      <Lb g={g} x={0.25} y={0.72} s="y ＝ 3x²" size={13} />
    </Fig>
  );
}
function H6() {
  const g: Plane = { o: [180, 74], s: 24, x: [-6.8, 6.8], y: [-5.8, 2.6] };
  return (
    <Fig h={244} label="下に開く放物線 x² ＝ −6y。焦点は下の (0, −3/2)、準線は反対側の y ＝ 3/2。曲線の上の点 (3, −3/2) から、どちらまでも 3" caption="焦点が下なら、準線は上に同じだけ離れる">
      <Axes g={g} />
      <Par g={g} f={-1.5} up t1={-5.7} t2={5.7} />
      <LineEq g={g} a={0} b={1} c={-1.5} col={HOT} w={3} />
      <Same g={g} p={[3, -1.5]} f={[0, -1.5]} h={[3, 1.5]} c={ACC} w={2} />
      <Sq v={at(g, 3, 1.5)} p={at(g, 3, -1.5)} q={at(g, 0, 1.5)} c={ACC} />
      <Hb g={g} x={-4.4} y={1.5} dy={-8} s="準線 y ＝ 3/2" />
      <Lb g={g} x={0} y={-1.5} dx={-8} dy={5} s="焦点" size={13} anchor="end" />
      <Lb g={g} x={0} y={-1.5} dx={6} dy={20} s="(0, −3/2)" size={13} anchor="start" />
      <Lb g={g} x={1.5} y={-1.5} dy={-6} dx={11} s="3" c={ACC} />
      <Lb g={g} x={3} y={-0.5} dx={8} dy={2} s="3" c={ACC} anchor="start" />
      <Lb g={g} x={3} y={-1.5} dx={9} dy={8} s="(3, −3/2)" size={13} anchor="start" />
      <Lb g={g} x={-5.1} y={-1.2} s="x² ＝ −6y" size={13} />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [152, 148], s: 34, x: [-4.1, 5.4], y: [-2.3, 3.9] };
  return (
    <Fig h={258} label="放物線 (y − 1)² ＝ 6(x ＋ 2)。頂点は (−2, 1) で、焦点はそこから右へ 3/2 の (−1/2, 1)。準線は左へ 3/2" caption="頂点 (−2, 1) から右へ 3/2 が焦点">
      <Axes g={g} />
      <LineEq g={g} a={1} b={0} c={3.5} col={MUTED} w={1.2} dash="4 3" />
      <Par g={g} p={-2} q={1} f={1.5} t1={-3.1} t2={2.8} />
      <Sg g={g} a={[-2, 1]} b={[-0.5, 1]} c={HOT} w={3.4} />
      <Sg g={g} a={[-0.5, 0]} b={[-0.5, 1]} c={HOT} w={1.2} dash="3 3" />
      <P g={g} x={-2} y={1} />
      <P g={g} x={-0.5} y={1} c={HOT} />
      <Lb g={g} x={-2} y={1} dx={-7} dy={-10} s="(−2, 1)" size={13} anchor="end" />
      <Hb g={g} x={-1.25} y={1} dy={18} dx={2} s="3/2" />
      <Hb g={g} x={0} y={1} dx={8} dy={5} s="焦点 (−1/2, 1)" anchor="start" />
      <Lb g={g} x={-3.5} y={-1.6} dx={6} s="準線" size={13} c={MUTED} anchor="start" />
      <Lb g={g} x={1.8} y={2.6} s="(y − 1)² ＝ 6(x ＋ 2)" size={13} anchor="start" />
    </Fig>
  );
}
function H8() {
  const g: Plane = { o: [122, 150], s: 25, x: [-4.2, 8.8], y: [-2.8, 5.2] };
  return (
    <Fig h={250} label="焦点 (2, 3) と準線 y ＝ −2 の真ん中 (2, 1/2) が頂点。頂点から焦点まで 5/2。y 軸と交わる高さが c で 9/10" caption="真ん中が頂点。y 軸と交わる高さが c">
      <Axes g={g} />
      <LineEq g={g} a={0} b={1} c={2} />
      <Par g={g} p={2} q={0.5} f={2.5} up t1={-6} t2={6} />
      <Sg g={g} a={[2, 0.5]} b={[2, 3]} c={ACC} w={2.2} />
      <Sg g={g} a={[2, 0.5]} b={[2, -2]} c={ACC} w={2.2} />
      <P g={g} x={2} y={3} />
      <P g={g} x={2} y={0.5} />
      <P g={g} x={0} y={0.9} c={HOT} />
      <Lb g={g} x={2} y={3} dx={8} dy={-3} s="焦点 (2, 3)" size={13} anchor="start" />
      <Lb g={g} x={2} y={0.5} dx={8} dy={28} s="頂点 (2, 1/2)" size={13} anchor="start" />
      <Lb g={g} x={2} y={1.8} dx={7} dy={2} s="5/2" size={13} c={ACC} anchor="start" />
      <Lb g={g} x={2} y={-1.3} dx={7} dy={4} s="5/2" size={13} c={ACC} anchor="start" />
      <Lb g={g} x={6.6} y={-2} dy={-7} s="準線 y ＝ −2" size={13} />
      <Hb g={g} x={0} y={0.9} dx={-7} dy={18} s="c ＝ 9/10" anchor="end" />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [96, 560], s: 98, x: [-0.5, 2.5], y: [2.7, 5.55] };
  const f: Pt = [1, 25 / 8], d = 23 / 8;
  return (
    <Fig h={322} label="放物線 y ＝ 2(x − 1)² ＋ 3 の頂点 (1, 3) のまわり。焦点は頂点の 1/8 上の (1, 25/8)、準線は 1/8 下の y ＝ 23/8。点 (0, 5) から、どちらまでも 17/8" caption="頂点 (1, 3) の 1/8 上が焦点（x 軸は図の下）">
      <Sg g={g} a={[0, g.y[0]]} b={[0, g.y[1]]} c={MUTED} w={1.2} />
      <Lb g={g} x={0} y={g.y[1]} dx={12} dy={8} s="y" c={MUTED} size={13} it />
      <LineEq g={g} a={0} b={1} c={-d} />
      <Par g={g} p={1} q={3} f={1 / 8} up t1={-1.1} t2={1.1} />
      <Same g={g} p={[0, 5]} f={f} h={[0, d]} c={ACC} w={2} />
      <Sg g={g} a={[1, 3]} b={f} c={HOT} w={3.4} />
      <P g={g} x={1} y={3} />
      <P g={g} x={f[0]} y={f[1]} c={HOT} />
      <Lb g={g} x={0} y={5} dx={-8} dy={5} s="(0, 5)" size={13} anchor="end" />
      <Hb g={g} x={1.62} y={3.4} s="焦点 (1, 25/8)" anchor="start" size={13} />
      <Sg g={g} a={[1.05, 3.14]} b={[1.58, 3.41]} c={HOT} w={1} />
      <Sg g={g} a={[1.06, 3]} b={[1.6, 3]} c={MUTED} w={1} dash="3 3" />
      <Lb g={g} x={1.62} y={3} dy={3} s="頂点 (1, 3)" size={13} anchor="start" />
      <Lb g={g} x={2.05} y={d} dy={17} s="準線 y ＝ 23/8" size={13} />
      <Lb g={g} x={0.5} y={4.06} dx={8} dy={-3} s="17/8" c={ACC} anchor="start" />
      <Lb g={g} x={0} y={3.9} dx={-9} dy={5} s="17/8" c={ACC} anchor="end" />
    </Fig>
  );
}
const G10: Plane = { o: [112, 212], s: 14.4, x: [-6.6, 15], y: [-1.9, 14] };
const P10: Pt = [8.5, Math.sqrt(153)];
function Base10() {
  const g = G10;
  return (
    <g>
      <Axes g={g} />
      <Par g={g} f={4.5} t1={-1.7} t2={13.7} />
      <Lb g={g} x={10.4} y={13.4} dx={10} dy={6} s="y² ＝ 18x" size={13} anchor="start" />
      <Lb g={g} x={4.5} y={0} dy={18} s="焦点" size={13} />
    </g>
  );
}
function S10() {
  const g = G10;
  return (
    <Fig h={264} label="放物線 y² ＝ 18x と焦点。放物線の上の点 P は、焦点からの距離が 13。P の x 座標は疑問符" caption="焦点から 13 の点の x 座標は？">
      <Base10 />
      <Sg g={g} a={P10} b={[4.5, 0]} w={2} />
      <Sg g={g} a={P10} b={[8.5, 0]} c={MUTED} w={1.2} dash="4 3" />
      <P g={g} x={P10[0]} y={P10[1]} />
      <P g={g} x={4.5} y={0} />
      <Lb g={g} x={8.5} y={P10[1]} dx={9} dy={12} s="P" anchor="start" />
      <Lb g={g} x={6.5} y={6.2} dx={-6} dy={-3} s="13" anchor="end" />
      <Lb g={g} x={8.5} y={0} dy={19} s="?" c={ACC} size={16} bold />
    </Fig>
  );
}
function H10() {
  const g = G10, y = P10[1];
  return (
    <Fig h={264} label="準線 x ＝ −9/2 をかくと、P から準線までの距離も 13。それは 9/2 と x を足した長さなので、x ＝ 17/2" caption="13 を準線までの横の長さに置きかえる">
      <Base10 />
      <LineEq g={g} a={1} b={0} c={4.5} />
      <Sg g={g} a={P10} b={[8.5, 0]} c={MUTED} w={1.2} dash="4 3" />
      <Same g={g} p={P10} f={[4.5, 0]} h={[-4.5, y]} />
      <Sq v={at(g, -4.5, y)} p={at(g, ...P10)} q={at(g, -4.5, 4)} />
      <Lb g={g} x={8.5} y={y} dx={9} dy={12} s="P" anchor="start" />
      <Hb g={g} x={6.5} y={6.2} dx={-7} dy={-3} s="13" anchor="end" />
      <Hb g={g} x={4} y={y} dy={-9} s="13" />
      <Lb g={g} x={-2.25} y={y} dy={18} s="9/2" c={ACC} />
      <Lb g={g} x={3.2} y={y} dy={18} s="x" c={ACC} it size={15} />
      <Lb g={g} x={-4.5} y={5} dx={-6} s="準線" size={13} anchor="end" />
      <Lb g={g} x={-4.5} y={0} dx={-5} dy={18} s="−9/2" size={13} anchor="end" />
      <Hb g={g} x={8.5} y={0} dy={19} dx={-6} s="x ＝ 17/2" anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_parabola_01_10>>": S10,
  "<<HGH_math3_cv_parabola_01_1>>": H1,
  "<<HGH_math3_cv_parabola_01_2>>": H2,
  "<<HGH_math3_cv_parabola_01_3>>": H3,
  "<<HGH_math3_cv_parabola_01_4>>": H4,
  "<<HGH_math3_cv_parabola_01_5>>": H5,
  "<<HGH_math3_cv_parabola_01_6>>": H6,
  "<<HGH_math3_cv_parabola_01_7>>": H7,
  "<<HGH_math3_cv_parabola_01_8>>": H8,
  "<<HGH_math3_cv_parabola_01_9>>": H9,
  "<<HGH_math3_cv_parabola_01_10>>": H10,
};
