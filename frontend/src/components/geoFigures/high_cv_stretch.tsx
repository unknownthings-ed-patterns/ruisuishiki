/** 高校・いろいろな曲線「円を伸ばす」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, rad } from "../figuresMiddleGeoKit";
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
type Look = { c?: string; w?: number; dash?: string; fill?: string };
/** 中心 (p, q)、横の半径 a・縦の半径 b の楕円（円も）。t1〜t2 度の部分だけもかける。 */
const Ell = ({ g, p = 0, q = 0, a, b, t1 = 0, t2 = 360, ...r }: Look & { g: Plane; p?: number; q?: number; a: number; b: number; t1?: number; t2?: number }) => (
  <Path g={g} pts={Array.from({ length: 121 }, (_, i): Pt => { const t = rad(t1 + ((t2 - t1) * i) / 120); return [p + a * Math.cos(t), q + b * Math.sin(t)]; })} {...r} />
);
/** 矢印。 */
const Ar = ({ g, a, b, c = HOT, w = 2.4 }: { g: Plane; a: Pt; b: Pt; c?: string; w?: number }) => (
  <g>
    <L a={at(g, ...a)} b={at(g, ...b)} c={c} w={w} />
    <Head from={at(g, ...a)} to={at(g, ...b)} c={c} s={9} />
  </g>
);

const R3 = Math.sqrt(3);

/* ---------- 円と、伸ばした楕円 ---------- */

const G1: Plane = { o: [180, 130], s: 22, x: [-5.6, 5.6], y: [-5.4, 5.7] };
const U1: Pt = [2 * Math.cos(rad(50)), 2 * Math.sin(rad(50))];
function S1() {
  const g = G1;
  return (
    <Fig h={272} label="半径 2 の円と、それを y の向きにだけ 5/2 倍した曲線。円の上の点が、x 座標を変えずに真上へ移っている" caption="y だけ伸ばすと、式のどこが変わる？">
      <Axes g={g} />
      <Ell g={g} a={2} b={2} c={MUTED} dash="5 4" />
      <Ell g={g} a={2} b={5} />
      <Ar g={g} a={U1} b={[U1[0], 2.5 * U1[1]]} c={ACC} w={2} />
      <P g={g} x={U1[0]} y={U1[1]} />
      <Lb g={g} x={2} y={3.4} dx={4} s="y だけ 5/2 倍" size={13} c={ACC} anchor="start" />
      <Lb g={g} x={2} y={1} dx={8} s="x² ＋ y² ＝ 4" size={13} anchor="start" />
    </Fig>
  );
}
function H1() {
  const g = G1;
  return (
    <Fig h={272} label="半径 2 の円を y の向きに 5/2 倍すると、上の端が 2 から 5 へ移る。y² の分母は 5² で 25" caption="上の端が 2 → 5 へ。その 2 乗が分母">
      <Axes g={g} />
      <Ell g={g} a={2} b={2} c={MUTED} dash="5 4" />
      <Ell g={g} a={2} b={5} />
      <Ar g={g} a={U1} b={[U1[0], 2.5 * U1[1]]} c={ACC} w={1.8} />
      <P g={g} x={U1[0]} y={U1[1]} />
      <Ar g={g} a={[0, 2]} b={[0, 5]} w={3} />
      <P g={g} x={0} y={2} />
      <P g={g} x={0} y={5} c={HOT} />
      <P g={g} x={2} y={0} />
      <Lb g={g} x={2} y={0} dx={5} dy={17} s="2" anchor="start" />
      <Lb g={g} x={0} y={2} dx={-7} dy={14} s="2" anchor="end" />
      <Hb g={g} x={0} y={5} dx={-10} dy={-6} s="5" anchor="end" />
      <Lb g={g} x={2} y={3.4} dx={4} s="y だけ 5/2 倍" size={13} c={ACC} anchor="start" />
      <Hb g={g} x={2} y={-3.6} dx={4} s="△ ＝ 5² ＝ 25" anchor="start" />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [180, 94], s: 20, x: [-8.2, 8.2], y: [-3.6, 4] };
  const u: Pt = [3 * Math.cos(rad(50)), 3 * Math.sin(rad(50))];
  return (
    <Fig h={204} label="半径 3 の円を x の向きに 7/3 倍すると、右の端が 3 から 7 へ移る。x² の分母は 7² で 49。y の向きの端は 3 のまま" caption="右の端が 3 → 7 へ。y の向きの端は 3 のまま">
      <Axes g={g} />
      <Ell g={g} a={3} b={3} c={MUTED} dash="5 4" />
      <Ell g={g} a={7} b={3} />
      <Ar g={g} a={u} b={[(7 / 3) * u[0], u[1]]} c={ACC} w={1.8} />
      <P g={g} x={u[0]} y={u[1]} />
      <Ar g={g} a={[3, 0]} b={[7, 0]} w={3} />
      <P g={g} x={3} y={0} />
      <P g={g} x={7} y={0} c={HOT} />
      <P g={g} x={0} y={3} />
      <Lb g={g} x={3} y={0} dx={-5} dy={17} s="3" anchor="end" />
      <Hb g={g} x={7} y={0} dx={5} dy={18} s="7" anchor="start" />
      <Lb g={g} x={0} y={3} dx={-7} dy={-5} s="3" anchor="end" />
      <Lb g={g} x={5} y={3} dy={-4} dx={2} s="x だけ 7/3 倍" size={13} c={ACC} />
      <Hb g={g} x={5.6} y={-3} dy={13} s="□ ＝ 7² ＝ 49" />
    </Fig>
  );
}
function H3() {
  const a = Math.sqrt(18), b = Math.sqrt(50);
  const g: Plane = { o: [104, 122], s: 14.6, x: [-6.6, 11], y: [-7.5, 7.9] };
  return (
    <Fig h={262} label="半径 √18 の円と、楕円 x²/18 ＋ y²/50 ＝ 1。上の端が 3√2 から 5√2 へ移るので、倍率は 5/3" caption="上の端の移り方 3√2 → 5√2 が、倍率 k">
      <Axes g={g} />
      <Ell g={g} a={a} b={a} c={MUTED} dash="5 4" />
      <Ell g={g} a={a} b={b} />
      <Ar g={g} a={[0, a]} b={[0, b]} w={3} />
      <P g={g} x={0} y={a} />
      <P g={g} x={0} y={b} c={HOT} />
      <Lb g={g} x={0} y={a} dx={-7} dy={-5} s="3√2" size={13} anchor="end" />
      <Hb g={g} x={0} y={b} dx={-10} dy={-4} s="5√2" size={14} anchor="end" />
      <Hb g={g} x={4.4} y={5.4} s="k ＝ 5√2 / 3√2 ＝ 5/3" size={14} anchor="start" />
      <Lb g={g} x={4.6} y={-3.4} s="円 x² ＋ y² ＝ 18" size={13} c={MUTED} anchor="start" />
      <Lb g={g} x={4.6} y={-5.2} s="x²/18 ＋ y²/50 ＝ 1" size={13} anchor="start" />
    </Fig>
  );
}
function H4() {
  const r = Math.sqrt(6), g: Plane = { o: [180, 126], s: 15, x: [-8, 8], y: [-7.7, 8] };
  const x1 = 0.75, x2 = 1.25, m = Math.sqrt(6 - 1);
  const strip = (k: number): Pt[] => [[x1, -k * m], [x2, -k * m], [x2, k * m], [x1, k * m], [x1, -k * m]];
  return (
    <Fig h={272} label="半径 √6 の円と、それを y の向きに 3 倍した楕円。同じ幅の縦の帯を比べると、高さが 3 倍になっている。だから面積も 3 倍で 18π" caption="どの帯も、幅はそのままで高さが 3 倍">
      <Ell g={g} a={r} b={3 * r} w={0} fill={FILL} />
      <Axes g={g} />
      <Ell g={g} a={r} b={r} c={MUTED} dash="5 4" />
      <Ell g={g} a={r} b={3 * r} />
      <Path g={g} pts={strip(3)} c={HOT} w={1.6} />
      <Path g={g} pts={strip(1)} c={HOT} w={1.6} fill={HOT} />
      <Lb g={g} x={-2.7} y={1.4} s="円 6π" anchor="end" />
      <Lb g={g} x={2.9} y={1.4} s="円の中の帯" size={13} anchor="start" />
      <Hb g={g} x={2.5} y={4.6} s="高さが 3 倍の帯" size={14} anchor="start" />
      <Hb g={g} x={2.5} y={-5} s="6π × 3 ＝ 18π" anchor="start" />
      <Lb g={g} x={-2.5} y={-5} s="x²/6 ＋ y²/54 ＝ 1" size={13} anchor="end" />
    </Fig>
  );
}

/* ---------- 円の上の角 θ ---------- */

function H5() {
  const g: Plane = { o: [150, 126], s: 15.4, x: [-8.4, 9.4], y: [-7.3, 8] };
  const q: Pt = [3.5, (7 * R3) / 2], p: Pt = [3.5, 2 * R3];
  return (
    <Fig h={268} label="半径 7 の円の上の、角 π/3 の点 (7/2, 7√3/2)。y だけ 4/7 倍すると真下に下がり、楕円の上の高さ 2√3 の点に移る" caption="円の上の角 π/3 の点を、真下へ 4/7 倍">
      <Axes g={g} />
      <Ell g={g} a={7} b={7} c={MUTED} dash="5 4" />
      <Ell g={g} a={7} b={4} />
      <Sg g={g} a={[0, 0]} b={q} />
      <Arc o={g.o} r={24} a1={0} a2={60} />
      <Lb g={g} x={0} y={0} dx={30} dy={-14} s="π/3" size={13} anchor="start" />
      <Sg g={g} a={[0, q[1]]} b={q} c={MUTED} w={1} dash="3 3" />
      <Sg g={g} a={[0, p[1]]} b={p} c={HOT} w={1.2} dash="3 3" />
      <Ar g={g} a={q} b={p} w={3} />
      <P g={g} x={q[0]} y={q[1]} />
      <P g={g} x={p[0]} y={p[1]} c={HOT} />
      <Lb g={g} x={0} y={q[1]} dx={-6} dy={5} s="7√3/2" size={13} anchor="end" />
      <Hb g={g} x={0} y={p[1]} dx={-6} dy={14} s="2√3" anchor="end" />
      <Hb g={g} x={5.6} y={4.7} dx={4} s="y だけ 4/7 倍" size={14} anchor="start" />
      <Lb g={g} x={q[0]} y={q[1]} dx={8} dy={-8} s="(7/2, 7√3/2)" size={13} anchor="start" />
    </Fig>
  );
}
function H6() {
  const g: Plane = { o: [172, 170], s: 24, x: [-6.8, 7.2], y: [-2.4, 6.6] };
  const q: Pt = [3 * R3, 3], p: Pt = [3 * R3, 1], phi = (Math.atan2(p[1], p[0]) * 180) / Math.PI;
  return (
    <Fig h={272} label="半径 6 の円の上で角 π/6 の点を、y だけ 1/3 倍して楕円の上の P(3√3, 1) に移す。原点から見た P の角 φ は π/6 より小さい" caption="θ は円の上の角。φ は P を見る角で、もっと浅い">
      <Axes g={g} />
      <Ell g={g} a={6} b={6} t2={180} c={MUTED} dash="5 4" />
      <Ell g={g} a={6} b={2} />
      <Sg g={g} a={[0, 0]} b={q} c={MUTED} dash="4 3" />
      <Sg g={g} a={[0, 0]} b={[p[0], 0]} c={ACC} w={2} />
      <Sg g={g} a={p} b={[p[0], 0]} c={ACC} w={2} />
      <Sq v={at(g, p[0], 0)} p={g.o} q={at(g, ...p)} c={ACC} />
      <Sg g={g} a={[0, 0]} b={p} c={HOT} w={3} />
      <Ar g={g} a={q} b={[p[0], p[1] + 0.15]} c={INK} w={1.4} />
      <Arc o={g.o} r={38} a1={0} a2={30} />
      <Arc o={g.o} r={76} a1={0} a2={phi} c={HOT} w={2.4} />
      <P g={g} x={q[0]} y={q[1]} />
      <P g={g} x={p[0]} y={p[1]} c={HOT} />
      <L a={[g.o[0] + 36, g.o[1] - 13]} b={[g.o[0] + 46, g.o[1] - 58]} w={0.8} />
      <Lb g={g} x={0} y={0} dx={52} dy={-63} s="θ ＝ π/6" size={13} />
      <Hb g={g} x={3.6} y={0} dx={-3} dy={-24} s="φ" />
      <Lb g={g} x={2.7} y={0} dy={17} s="3√3" size={13} c={ACC} />
      <T p={[10, 22]} s="P(3√3, 1)" size={13} anchor="start" />
      <Lb g={g} x={5.75} y={2} dx={5} s="1/3 倍" size={12} anchor="start" />
      <Lb g={g} x={p[0]} y={p[1]} dx={-5} dy={-8} s="P" anchor="end" />
      <Hb g={g} x={0} y={-2.4} dy={18} dx={8} s="tan φ ＝ 1/(3√3) ＝ √3/9" size={14} />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [176, 164], s: 17.6, x: [-9.2, 9.4], y: [-3.4, 8.8] };
  const q: Pt = [-4, 4 * R3], p: Pt = [-4, (3 * R3) / 2];
  return (
    <Fig h={250} label="楕円の上の点 (−4, 3√3/2) を真上に伸ばすと、半径 8 の円の上の点に来る。その点の角が θ で、2π/3" caption="円の上にもどした点の角が θ">
      <Axes g={g} />
      <Ell g={g} a={8} b={8} t2={180} c={MUTED} dash="5 4" />
      <Ell g={g} a={8} b={3} />
      <Sg g={g} a={[-4, 0]} b={p} c={MUTED} w={1} dash="3 3" />
      <Ar g={g} a={p} b={q} w={2.4} />
      <Sg g={g} a={[0, 0]} b={q} c={HOT} w={3} />
      <Arc o={g.o} r={30} a1={0} a2={120} c={HOT} w={2.4} />
      <P g={g} x={p[0]} y={p[1]} />
      <P g={g} x={q[0]} y={q[1]} c={HOT} />
      <Lb g={g} x={-4} y={0} dy={17} s="−4" size={13} />
      <Lb g={g} x={p[0]} y={p[1]} dx={-8} dy={-8} s="P" anchor="end" />
      <T p={[352, 22]} s="P(−4, 3√3/2)" size={13} anchor="end" />
      <Lb g={g} x={q[0]} y={q[1]} dx={-6} dy={-10} s="(−4, 4√3)" size={13} anchor="end" />
      <Hb g={g} x={0} y={0} dx={34} dy={-13} s="θ ＝ 2π/3" anchor="start" />
      <Lb g={g} x={-2} y={3.5} dx={8} dy={-2} s="8" anchor="start" />
      <Lb g={g} x={8} y={0} dx={2} dy={17} s="8" size={13} anchor="start" />
      <Lb g={g} x={0} y={3} dx={-6} dy={14} s="3" size={13} anchor="end" />
    </Fig>
  );
}

/* ---------- 楕円の上を動く点 ---------- */

const rect = (x: number, y: number): Pt[] => [[-x, -y], [x, -y], [x, y], [-x, y], [-x, -y]];
function S8() {
  const g: Plane = { o: [180, 86], s: 19.5, x: [-8.3, 8.3], y: [-3.4, 3.9] };
  const a = Math.sqrt(50), b = Math.sqrt(8);
  return (
    <Fig h={184} label="楕円 x²/50 ＋ y²/8 ＝ 1 と、4 つの頂点が楕円の上にあり、辺が座標軸に平行な長方形" caption="長方形の形を変えると、面積はどこまで大きくなる？">
      <Path g={g} pts={rect(a * Math.cos(rad(62)), b * Math.sin(rad(62)))} c={ACC} w={2} fill={FILL} />
      <Axes g={g} />
      <Ell g={g} a={a} b={b} />
      <Lb g={g} x={5.4} y={3} dy={-4} s="x²/50 ＋ y²/8 ＝ 1" size={13} />
    </Fig>
  );
}
function H8() {
  const g: Plane = { o: [180, 124], s: 14.8, x: [-9, 9], y: [-7.5, 8] };
  const a = Math.sqrt(50), b = Math.sqrt(8);
  return (
    <Fig h={264} label="半径 5√2 の円に内接する 1 辺 10 の正方形と、それを y の向きに 2/5 倍した、楕円に内接する横 10・縦 4 の長方形。頂点の角は π/4" caption="面積が最大の正方形を、縦だけ 2/5 倍に縮める">
      <Path g={g} pts={rect(5, 2)} c={HOT} w={3} fill={FILL} />
      <Axes g={g} />
      <Ell g={g} a={a} b={a} c={MUTED} dash="5 4" />
      <Path g={g} pts={rect(5, 5)} c={MUTED} w={1.4} />
      <Ell g={g} a={a} b={b} />
      <Sg g={g} a={[0, 0]} b={[5, 5]} />
      <Arc o={g.o} r={22} a1={0} a2={45} />
      <Lb g={g} x={0} y={0} dx={26} dy={-7} s="π/4" size={12} anchor="start" />
      <P g={g} x={5} y={5} />
      <P g={g} x={5} y={2} c={HOT} />
      <Lb g={g} x={-2.5} y={3.6} s="正方形" size={13} c={MUTED} />
      <Hb g={g} x={-3.2} y={-1.4} s="10 × 4" size={13} />
      <Hb g={g} x={5.4} y={-6} dx={4} s="最大 40" anchor="start" />
      <Lb g={g} x={5.2} y={6} dx={6} s="θ ＝ π/4" size={13} anchor="start" />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [160, 122], s: 32, x: [-4.6, 5.6], y: [-2.8, 3.5] };
  return (
    <Fig h={248} label="楕円 x²/10 ＋ y²/6 ＝ 1 と、直線 x ＋ 3y ＝ k。k を 0、4 と大きくしていくと直線が上へ動き、k ＝ 8 のとき点 (5/4, 9/4) で楕円に触れる" caption="x ＋ 3y ＝ k は、楕円に触れる所で k が最大">
      <Axes g={g} />
      <Ell g={g} a={Math.sqrt(10)} b={Math.sqrt(6)} />
      <LineEq g={g} a={1} b={3} c={0} col={MUTED} w={1.2} dash="4 3" />
      <LineEq g={g} a={1} b={3} c={-4} col={MUTED} w={1.2} dash="4 3" />
      <LineEq g={g} a={1} b={3} c={-8} col={HOT} w={3} />
      <P g={g} x={1.25} y={2.25} c={HOT} />
      <Lb g={g} x={-4.6} y={4.6 / 3} dx={-6} dy={-7} s="k ＝ 0" size={13} c={MUTED} anchor="start" />
      <Lb g={g} x={-4.6} y={8.6 / 3} dx={-6} dy={-7} s="k ＝ 4" size={13} c={MUTED} anchor="start" />
      <T p={[356, at(g, 0, 1.98)[1]]} s="x ＋ 3y ＝ 8" c={HOT} size={15} bold anchor="end" />
      <Lb g={g} x={1.25} y={2.25} dx={4} dy={-11} s="(5/4, 9/4)" anchor="start" size={13} />
      <Lb g={g} x={2.3} y={-2.5} s="x²/10 ＋ y²/6 ＝ 1" size={13} anchor="start" />
    </Fig>
  );
}
const G10: Plane = { o: [124, 126], s: 20.5, x: [-5.6, 8.8], y: [-5.5, 5.9] };
/** 横 a・縦 b の楕円の、x ≧ a/2 の部分（角 −60°〜60°）。 */
const cap = (a: number, b: number): Pt[] => {
  const p = Array.from({ length: 61 }, (_, i): Pt => [a * Math.cos(rad(2 * i - 60)), b * Math.sin(rad(2 * i - 60))]);
  return [...p, p[0]];
};
function S10() {
  const g = G10;
  return (
    <Fig h={266} label="楕円 x²/16 ＋ y²/25 ＝ 1 と直線 x ＝ 2。楕円の内側で、直線より右の部分がぬってある" caption="ぬった部分の面積は？">
      <Path g={g} pts={cap(4, 5)} c={ACC} w={0} fill={FILL} />
      <Axes g={g} />
      <Ell g={g} a={4} b={5} />
      <LineEq g={g} a={1} b={0} c={-2} />
      <Lb g={g} x={2} y={5.2} dx={6} s="x ＝ 2" size={13} anchor="start" />
      <Lb g={g} x={3.2} y={-4.6} s="x²/16 ＋ y²/25 ＝ 1" size={13} anchor="start" />
      <Lb g={g} x={2.9} y={0.6} s="?" c={ACC} size={16} bold />
    </Fig>
  );
}
function H10() {
  const g = G10;
  return (
    <Fig h={266} label="楕円を y の向きに 4/5 倍した半径 4 の円。直線 x ＝ 2 より右の部分は、中心角 2π/3 の扇形から三角形を引いたもの。もとの楕円の部分は、その 5/4 倍" caption="円で「扇形 − 三角形」を出し、5/4 倍でもどす">
      <Path g={g} pts={cap(4, 5)} c={ACC} w={0} fill={FILL} />
      <Axes g={g} />
      <Ell g={g} a={4} b={5} />
      <LineEq g={g} a={1} b={0} c={-2} />
      <Ell g={g} a={4} b={4} c={MUTED} dash="5 4" />
      <Path g={g} pts={cap(4, 4)} c={HOT} w={3} />
      <Sg g={g} a={[0, 0]} b={[2, 2 * R3]} c={HOT} w={1.8} />
      <Sg g={g} a={[0, 0]} b={[2, -2 * R3]} c={HOT} w={1.8} />
      <Arc o={g.o} r={18} a1={-60} a2={60} c={HOT} w={1.8} />
      <Hb g={g} x={0} y={0} dx={-22} dy={-26} s="2π/3" size={14} />
      <Sg g={g} a={[-0.7, 1.05]} b={[0.72, 0.45]} c={HOT} w={0.9} />
      <Lb g={g} x={1} y={R3} dx={-8} dy={-6} s="4" anchor="end" />
      <Lb g={g} x={2} y={5.2} dx={6} s="x ＝ 2" size={13} anchor="start" />
      <Hb g={g} x={4.1} y={2.7} s="円：16π/3 − 4√3" size={14} anchor="start" />
      <Hb g={g} x={3.6} y={-3.6} s="× 5/4 で" size={14} anchor="start" />
      <Hb g={g} x={3.6} y={-4.6} s="20π/3 − 5√3" size={14} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_stretch_01_1>>": S1,
  "<<HGS_math3_cv_stretch_01_8>>": S8,
  "<<HGS_math3_cv_stretch_01_10>>": S10,
  "<<HGH_math3_cv_stretch_01_1>>": H1,
  "<<HGH_math3_cv_stretch_01_2>>": H2,
  "<<HGH_math3_cv_stretch_01_3>>": H3,
  "<<HGH_math3_cv_stretch_01_4>>": H4,
  "<<HGH_math3_cv_stretch_01_5>>": H5,
  "<<HGH_math3_cv_stretch_01_6>>": H6,
  "<<HGH_math3_cv_stretch_01_7>>": H7,
  "<<HGH_math3_cv_stretch_01_8>>": H8,
  "<<HGH_math3_cv_stretch_01_9>>": H9,
  "<<HGH_math3_cv_stretch_01_10>>": H10,
};
