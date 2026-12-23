/** 高校・図形と方程式「点と直線の距離」：問題の図（HGS）とヒント3の図（HGH）。垂線の足は式から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/** 原点の文字を、直線と重ならない所に置く軸（o は原点からのずれ。null なら書かない）。 */
function Ax({ g, o }: { g: Plane; o: Pt | null }) {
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
      {o && <T p={[g.o[0] + o[0], g.o[1] + o[1]]} s="O" size={13} />}
    </g>
  );
}
/** 直線 ax + by + c = 0 に点 p から下ろした垂線の足（座標）。 */
const footEq = (p: Pt, a: number, b: number, c: number): Pt => {
  const t = (a * p[0] + b * p[1] + c) / (a * a + b * b);
  return [p[0] - t * a, p[1] - t * b];
};
type Eq = [number, number, number];
/** 直線 e に点 p から下ろした垂線と、直角の印。flip で印を直線の反対側の向きにつける。 */
function Perp({ g, p, e, c = HOT, w = 3, flip = false, dash }: { g: Plane; p: Pt; e: Eq; c?: string; w?: number; flip?: boolean; dash?: string }) {
  const f = footEq(p, ...e);
  const k = flip ? -1 : 1;
  const v = at(g, f[0], f[1]);
  const s = at(g, p[0], p[1]);
  return (
    <g>
      <L a={s} b={v} c={c} w={w} dash={dash} />
      <Sq v={v} p={s} q={at(g, f[0] + k * e[1], f[1] - k * e[0])} />
    </g>
  );
}
/** 1 点と 1 直線の図の土台：直線・点・垂線。文字は children で足す。 */
function One({ g, p, e, h, label, caption, flip, o = [-9, 15], children }: { g: Plane; o?: Pt; p: Pt; e: Eq; h: number; label: string; caption: string; flip?: boolean; children: ReactNode }) {
  return (
    <Fig h={h} label={label} caption={caption}>
      <Ax g={g} o={o} />
      <LineEq g={g} a={e[0]} b={e[1]} c={e[2]} w={1.8} />
      <Perp g={g} p={p} e={e} flip={flip} />
      <Dot p={at(g, p[0], p[1])} />
      {children}
    </Fig>
  );
}

const G1: Plane = { o: [76, 176], s: 22, x: [-2, 11.5], y: [-3.2, 7.4] };
function H1() {
  return (
    <One g={G1} p={[1, 6]} e={[3, -4, -9]} h={278} label="直線 3x − 4y − 9 ＝ 0 と点 (1, 6)。点から直線へ下ろした垂線の長さは 6" caption="距離 d は、この垂線の長さ">
      <T p={[89, 38]} s="(1, 6)" anchor="start" size={13} />
      <T p={[150, 96]} s="d ＝ 6" c={HOT} size={16} bold anchor="start" />
      <T p={[228, 150]} s="3x − 4y − 9 ＝ 0" size={13} anchor="start" />
    </One>
  );
}
const G2: Plane = { o: [92, 214], s: 27, x: [-1.6, 9.2], y: [-0.9, 7.2] };
function H2() {
  const f = at(G2, 3, 4), k = at(G2, 3, 0);
  return (
    <One g={G2} p={[0, 0]} e={[3, 4, -25]} h={268} label="直線 3x ＋ 4y − 25 ＝ 0 と原点。原点から下ろした垂線の足は (3, 4) で、垂線の長さは 5" caption="垂線の足は (3, 4)。3・4・5 の直角三角形">
      <L a={G2.o} b={k} c={ACC} w={2} />
      <L a={k} b={f} c={ACC} w={2} dash="5 3" />
      <T p={[132, 230]} s="3" c={ACC} />
      <T p={[180, 166]} s="4" c={ACC} anchor="start" />
      <T p={[97, 132]} s="d ＝ 5" c={HOT} size={16} bold anchor="start" />
      <T p={[f[0] + 8, f[1] - 8]} s="(3, 4)" size={13} anchor="start" />
      <T p={[222, 122]} s="3x ＋ 4y − 25 ＝ 0" size={13} anchor="start" />
    </One>
  );
}
const G3: Plane = { o: [140, 182], s: 40, x: [-2.8, 4.6], y: [-0.7, 4.1] };
function H3() {
  return (
    <One g={G3} p={[2, 1]} e={[4, -3, 5]} h={242} label="直線 4x − 3y ＋ 5 ＝ 0 と点 (2, 1)。点から直線へ下ろした垂線の長さは 2" caption="距離 d は、この垂線の長さ">
      <T p={[230, 147]} s="(2, 1)" anchor="start" size={13} />
      <T p={[192, 108]} s="d ＝ 2" c={HOT} size={16} bold anchor="start" />
      <T p={[210, 46]} s="4x − 3y ＋ 5 ＝ 0" size={13} anchor="start" />
    </One>
  );
}
const G4: Plane = { o: [58, 142], s: 42, x: [-0.8, 6.8], y: [-0.6, 3] };
function H4() {
  return (
    <One g={G4} p={[1, 1]} e={[5, 12, -30]} h={204} label="直線 5x ＋ 12y − 30 ＝ 0 と点 (1, 1)。点から直線へ下ろした垂線の長さは 1" caption="距離 d は、この垂線の長さ">
      <T p={[100, 119]} s="(1, 1)" size={13} />
      <T p={[122, 108]} s="d ＝ 1" c={HOT} size={16} bold anchor="start" />
      <T p={[196, 68]} s="5x ＋ 12y − 30 ＝ 0" size={13} anchor="start" />
    </One>
  );
}
const G5: Plane = { o: [178, 196], s: 36, x: [-4.4, 4.4], y: [-0.7, 4.9] };
function H5() {
  return (
    <One g={G5} p={[0, 0]} e={[5, -12, 39]} h={252} label="直線 5x − 12y ＋ 39 ＝ 0 と原点。原点から直線へ下ろした垂線の長さは 3" caption="原点から下ろした垂線の長さ">
      <T p={[146, 160]} s="d ＝ 3" c={HOT} size={16} bold anchor="end" />
      <T p={[206, 86]} s="5x − 12y ＋ 39 ＝ 0" size={13} anchor="start" />
    </One>
  );
}
const G6: Plane = { o: [214, 48], s: 34, x: [-5.6, 3.4], y: [-5.6, 1.1] };
function H6() {
  return (
    <One g={G6} o={[10, 15]} p={[0, 0]} e={[4, 3, 15]} h={272} label="直線 4x ＋ 3y ＋ 15 ＝ 0 と原点。原点から直線へ下ろした垂線の長さは 3" caption="原点から下ろした垂線の長さ">
      <T p={[156, 112]} s="d ＝ 3" c={HOT} size={15} bold anchor="start" />
      <T p={[132, 176]} s="4x ＋ 3y ＋ 15 ＝ 0" size={13} anchor="end" />
    </One>
  );
}

const G7: Plane = { o: [180, 134], s: 28, x: [-5, 5], y: [-4.3, 4.3] };
function S7() {
  return (
    <Fig h={288} label="座標平面。直線 4x ＋ 3y ＋ c ＝ 0 と原点の距離が 2" caption="原点との距離が 2 になる c は？">
      <Ax g={G7} o={[10, 15]} />
      <LineEq g={G7} a={4} b={3} c={10} w={1.8} />
      <Perp g={G7} p={[0, 0]} e={[4, 3, 10]} c={ACC} w={2} />
      <Dot p={G7.o} />
      <T p={[164, 163]} s="2" c={ACC} anchor="start" />
      <T p={[130, 200]} s="4x ＋ 3y ＋ c ＝ 0" size={13} anchor="end" />
      <Q p={[100, 226]} s="c ＝ ?" />
    </Fig>
  );
}
function H7() {
  return (
    <Fig h={288} label="原点からの距離が 2 で、傾きの同じ直線が、原点をはさんで両側に 1 本ずつある。左下が c ＝ 10、右上が c ＝ −10" caption="距離 2 の直線は、原点の両側に 1 本ずつ">
      <Ax g={G7} o={[10, 15]} />
      <LineEq g={G7} a={4} b={3} c={10} col={HOT} w={2.2} />
      <LineEq g={G7} a={4} b={3} c={-10} col={MUTED} w={1.6} dash="6 4" />
      <Perp g={G7} p={[0, 0]} e={[4, 3, 10]} w={2.4} />
      <Perp g={G7} p={[0, 0]} e={[4, 3, -10]} c={MUTED} w={2} dash="5 3" />
      <Dot p={G7.o} />
      <T p={[164, 163]} s="2" c={HOT} />
      <T p={[196, 110]} s="2" c={MUTED} />
      <T p={[130, 204]} s="c ＝ 10" c={HOT} size={16} bold anchor="end" />
      <T p={[130, 224]} s="4x ＋ 3y ＋ 10 ＝ 0" size={12} anchor="end" />
      <T p={[214, 40]} s="c ＝ −10" c={MUTED} anchor="start" />
      <T p={[214, 58]} s="c ＞ 0 に合わない" c={MUTED} size={12} anchor="start" />
    </Fig>
  );
}

const G8: Plane = { o: [92, 246], s: 8.2, x: [-10, 31], y: [-8, 28.5] };
const E8: Eq = [3, -4, 10];
function S8() {
  const p = at(G8, 25, 25);
  return (
    <Fig h={342} label="座標平面。直線 y ＝ x の上で第 1 象限にある点 P と、直線 3x − 4y ＋ 10 ＝ 0 の距離が 3" caption="直線 y ＝ x の上の点 P の x 座標は？">
      <Ax g={G8} o={[10, 15]} />
      <LineEq g={G8} a={1} b={-1} c={0} />
      <LineEq g={G8} a={3} b={-4} c={10} />
      <Perp g={G8} p={[25, 25]} e={E8} c={ACC} w={2.2} />
      <Dot p={p} c={ACC} />
      <T p={[p[0] - 8, p[1] - 6]} s="P" c={ACC} size={16} bold anchor="end" />
      <T p={[p[0] + 15, p[1] + 8]} s="3" c={ACC} anchor="start" />
      <T p={[128, 230]} s="y ＝ x" size={13} anchor="start" />
      <T p={[234, 142]} s="3x − 4y ＋ 10 ＝ 0" size={13} anchor="start" />
    </Fig>
  );
}
function H8() {
  const p = at(G8, 25, 25), q = at(G8, -5, -5);
  return (
    <Fig h={342} label="直線 y ＝ x の上で、直線 3x − 4y ＋ 10 ＝ 0 との距離が 3 の点は (25, 25) と (−5, −5) の 2 つ。第 1 象限にあるのは (25, 25)" caption="距離 3 の点は 2 つ。第 1 象限は t ＝ 25">
      <Ax g={G8} o={[10, 15]} />
      <LineEq g={G8} a={1} b={-1} c={0} />
      <LineEq g={G8} a={3} b={-4} c={10} />
      <Perp g={G8} p={[25, 25]} e={E8} w={2.6} />
      <Perp g={G8} p={[-5, -5]} e={E8} w={2.6} flip />
      <Dot p={p} c={HOT} />
      <Dot p={q} c={MUTED} />
      <T p={[p[0] - 9, p[1] - 4]} s="P (25, 25)" c={HOT} size={15} bold anchor="end" />
      <T p={[p[0] + 15, p[1] + 8]} s="3" c={HOT} anchor="start" />
      <T p={[q[0] - 14, q[1] + 2]} s="3" c={HOT} anchor="end" />
      <T p={[102, 302]} s="(−5, −5) は第 3 象限" c={MUTED} size={13} anchor="start" />
      <T p={[128, 230]} s="y ＝ x　P (t, t)" size={13} anchor="start" />
      <T p={[234, 142]} s="3x − 4y ＋ 10 ＝ 0" size={13} anchor="start" />
    </Fig>
  );
}
const G9: Plane = { o: [120, 206], s: 23, x: [-3, 7], y: [-0.9, 8.2] };
function H9() {
  return (
    <One g={G9} p={[2, 7]} e={[0, 1, -3]} h={256} label="水平な直線 y ＝ 3 と点 (2, 7)。垂線は縦にまっすぐで、長さは 7 − 3 ＝ 4" caption="垂線は真下に向くので、y 座標の差">
      <L a={at(G9, 0, 7)} b={at(G9, 2, 7)} c={MUTED} w={1.1} dash="4 3" />
      <T p={[112, 50]} s="7" size={13} anchor="end" />
      <T p={[112, 132]} s="3" size={13} anchor="end" />
      <T p={[175, 48]} s="(2, 7)" size={13} anchor="start" />
      <T p={[176, 98]} s="7 − 3 ＝ 4" c={HOT} size={16} bold anchor="start" />
      <T p={[250, 156]} s="y ＝ 3" size={13} anchor="start" />
    </One>
  );
}
const G10: Plane = { o: [92, 194], s: 48, x: [-0.6, 5], y: [-0.5, 3.6] };
const TRI: Pt[] = [at(G10, 0, 0), at(G10, 4, 0), at(G10, 0, 3)];
function Tri() {
  return (
    <g>
      <Ax g={G10} o={null} />
      <polygon points={poly(...TRI)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <T p={[80, 187]} s="A" />
      <T p={[TRI[1][0] + 4, 212]} s="B (4, 0)" size={13} />
      <T p={[TRI[2][0] + 10, 46]} s="C (0, 3)" size={13} anchor="start" />
    </g>
  );
}
function S10() {
  return (
    <Fig h={246} label="座標平面。3 点 A(0, 0)、B(4, 0)、C(0, 3) を頂点とする三角形" caption="三角形 ABC の面積は？">
      <Tri />
      <Q p={[142, 160]} s="面積 ?" />
    </Fig>
  );
}
function H10() {
  return (
    <Fig h={246} label="三角形 ABC の底辺を BC ＝ 5 と見ると、高さは A から直線 BC への距離 12/5。面積は 6" caption="BC を底辺に見ると、高さは A からの距離">
      <Tri />
      <L a={TRI[1]} b={TRI[2]} c={HOT} w={3} />
      <Perp g={G10} p={[0, 0]} e={[3, 4, -12]} w={2.4} />
      <T p={[212, 106]} s="底辺 5" c={HOT} anchor="start" />
      <T p={[134, 158]} s="高さ 12/5" c={HOT} anchor="start" size={13} />
      <T p={[232, 62]} s="面積 6" c={HOT} size={16} bold anchor="start" />
      <T p={[232, 84]} s="1/2 × 5 × 12/5" size={13} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_adv_point_line_distance_01_7>>": S7,
  "<<HGS_adv_point_line_distance_01_8>>": S8,
  "<<HGS_adv_point_line_distance_01_10>>": S10,
  "<<HGH_adv_point_line_distance_01_1>>": H1,
  "<<HGH_adv_point_line_distance_01_2>>": H2,
  "<<HGH_adv_point_line_distance_01_3>>": H3,
  "<<HGH_adv_point_line_distance_01_4>>": H4,
  "<<HGH_adv_point_line_distance_01_5>>": H5,
  "<<HGH_adv_point_line_distance_01_6>>": H6,
  "<<HGH_adv_point_line_distance_01_7>>": H7,
  "<<HGH_adv_point_line_distance_01_8>>": H8,
  "<<HGH_adv_point_line_distance_01_9>>": H9,
  "<<HGH_adv_point_line_distance_01_10>>": H10,
};
