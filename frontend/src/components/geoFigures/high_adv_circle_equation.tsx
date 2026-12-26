/** 高校・図形と方程式「円の方程式」：ヒント3の図（HGH）。円・中心・半径は式から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, CircleEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/** 中心 c・半径 r の円の上で、角 deg（度）の点の座標。 */
const on = (c: Pt, r: number, deg: number): Pt => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))];
/** 中心 c から p への直角三角形（横→縦の青い 2 辺と、赤い半径）。 */
function Tri({ g, c, p }: { g: Plane; c: Pt; p: Pt }) {
  const o = at(g, c[0], c[1]);
  const k = at(g, p[0], c[1]);
  const q = at(g, p[0], p[1]);
  return (
    <g>
      <L a={o} b={k} c={ACC} w={2.2} />
      <L a={k} b={q} c={ACC} w={2.2} />
      <Sq v={k} p={o} q={q} />
      <L a={o} b={q} c={HOT} w={3} />
      <Dot p={o} />
      <Dot p={q} />
    </g>
  );
}

const G1: Plane = { o: [130, 128], s: 32, x: [-3.7, 4.3], y: [-3.4, 3.6] };
function H1() {
  const p = on([0, 0], 3, 45);
  const q = at(G1, p[0], p[1]);
  return (
    <Fig h={266} label="原点中心、半径 3 の円。円の上のどの点も原点からの距離が 3。点 P(x, y) では x² ＋ y² ＝ 9" caption="円の上のどの点も、原点からの距離が 3">
      <Axes g={G1} />
      <CircleEq g={G1} p={0} q={0} r={3} fill={FILL} />
      {[125, 205, 300].map((d) => {
        const e = on([0, 0], 3, d);
        const m = on([0, 0], 1.75, d + 11);
        return (
          <g key={d}>
            <L a={G1.o} b={at(G1, e[0], e[1])} c={HOT} w={1.6} dash="5 3" />
            <Dot p={at(G1, e[0], e[1])} c={HOT} />
            <T p={[at(G1, m[0], m[1])[0], at(G1, m[0], m[1])[1] + 5]} s="3" c={HOT} size={13} />
          </g>
        );
      })}
      <Tri g={G1} c={[0, 0]} p={p} />
      <T p={[164, 144]} s="x" c={ACC} it />
      <T p={[204, 98]} s="y" c={ACC} it anchor="start" />
      <T p={[154, 86]} s="3" c={HOT} size={16} bold />
      <T p={[q[0] + 9, q[1] - 4]} s="P(x, y)" size={13} anchor="start" />
      <T p={[240, 184]} s="x² ＋ y² ＝ 3²" anchor="start" />
      <T p={[240, 208]} s="N ＝ 9" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G2: Plane = { o: [130, 128], s: 20, x: [-5.8, 6.6], y: [-5.6, 5.8] };
function H2() {
  return (
    <Fig h={270} label="原点中心、半径 5 の円。円の上の点 (3, 4) では 3² ＋ 4² ＝ 25 ＝ 5²" caption="円の上の点 (3, 4) でも、3²＋4² ＝ 5²">
      <Axes g={G2} />
      <CircleEq g={G2} p={0} q={0} r={5} fill={FILL} />
      <Tri g={G2} c={[0, 0]} p={[3, 4]} />
      <T p={[160, 145]} s="3" c={ACC} />
      <T p={[196, 94]} s="4" c={ACC} anchor="start" />
      <T p={[150, 84]} s="5" c={HOT} size={16} bold />
      <T p={[199, 43]} s="(3, 4)" size={13} anchor="start" />
      <T p={[250, 184]} s="3² ＋ 4² ＝ 5²" anchor="start" />
      <T p={[250, 208]} s="N ＝ 25" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G3: Plane = { o: [80, 128], s: 32, x: [-1.8, 6], y: [-3.4, 3.6] };
function H3() {
  const p = on([2, 0], 3, 50);
  const q = at(G3, p[0], p[1]);
  const y = G3.o[1] + 34;
  return (
    <Fig h={266} label="中心 (2, 0)、半径 3 の円。円の上の点 P(x, y) は、中心から横に x − 2、縦に y ずれていて、距離が 3" caption="横のずれは、中心から測るので x − 2">
      <Axes g={G3} />
      <CircleEq g={G3} p={2} q={0} r={3} fill={FILL} />
      <Tri g={G3} c={[2, 0]} p={p} />
      <T p={[144, 146]} s="2" size={13} />
      <T p={[176, 146]} s="x − 2" c={ACC} />
      <L a={[80, y]} b={[q[0], y]} c={MUTED} w={1} />
      <Head from={[q[0], y]} to={[80, y]} c={MUTED} s={6} />
      <Head from={[80, y]} to={[q[0], y]} c={MUTED} s={6} />
      <T p={[150, y + 16]} s="x" c={MUTED} size={13} it />
      <T p={[q[0] + 7, 98]} s="y" c={ACC} it anchor="start" />
      <T p={[164, 88]} s="3" c={HOT} size={16} bold />
      <T p={[q[0] + 8, q[1] - 4]} s="P(x, y)" size={13} anchor="start" />
      <T p={[234, 206]} s="(x − 2)² ＋ y² ＝ 3²" size={13} anchor="start" />
      <T p={[262, 230]} s="N ＝ 9" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G4: Plane = { o: [116, 84], s: 25, x: [-3.8, 6], y: [-6.5, 2.7] };
function H4() {
  const p = on([1, -2], 4, 50);
  const q = at(G4, p[0], p[1]);
  const c = at(G4, 1, -2);
  return (
    <Fig h={286} label="中心 (1, −2)、半径 4 の円。円の上の点 P(x, y) は、中心から横に x − 1、縦に y − (−2) ＝ y ＋ 2 ずれていて、距離が 4" caption="縦のずれは y − (−2)、つまり y ＋ 2">
      <Axes g={G4} />
      <CircleEq g={G4} p={1} q={-2} r={4} fill={FILL} />
      <Tri g={G4} c={[1, -2]} p={p} />
      <T p={[119, c[1] + 19]} s="(1, −2)" size={13} anchor="start" />
      <T p={[(c[0] + q[0]) / 2 + 16, c[1] + 18]} s="x − 1" c={ACC} />
      <T p={[q[0] - 4, 121]} s="y ＋ 2" c={ACC} anchor="end" size={13} />
      <T p={[160, 100]} s="4" c={HOT} size={16} bold />
      <T p={[q[0] + 8, q[1] - 4]} s="P(x, y)" size={13} anchor="start" />
      <T p={[200, 238]} s="(x − 1)² ＋ (y ＋ 2)² ＝ 4²" size={12} anchor="start" />
      <T p={[262, 260]} s="N ＝ 16" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G5: Plane = { o: [226, 238], s: 25, x: [-7.6, 3.4], y: [-0.8, 9] };
function H5() {
  const c = at(G5, -3, 5);
  return (
    <Fig h={286} label="中心 (−3, 5) の円。中心から右へ 3、上へ 1 の点 (0, 6) は円の上にあり、中心からの距離は √(9 ＋ 1) ＝ √10" caption="右へ 3・上へ 1 の点までが √10">
      <Axes g={G5} />
      <CircleEq g={G5} p={-3} q={5} r={Math.sqrt(10)} fill={FILL} />
      <Tri g={G5} c={[-3, 5]} p={[0, 6]} />
      <T p={[c[0] - 4, c[1] - 9]} s="(−3, 5)" size={13} />
      <T p={[190, c[1] + 18]} s="3" c={ACC} />
      <T p={[238, c[1] - 7]} s="1" c={ACC} size={13} />
      <T p={[182, 86]} s="√10" c={HOT} size={16} bold />
      <T p={[235, 84]} s="(0, 6)" size={13} anchor="start" />
      <T p={[244, 134]} s="3² ＋ 1² ＝ 10" size={13} anchor="start" />
      <T p={[244, 156]} s="半径 √10" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G6: Plane = { o: [80, 238], s: 18, x: [-2, 11], y: [-1, 12] };
function H6() {
  const a = at(G6, 1, 2), b = at(G6, 7, 10), m = at(G6, 4, 6), k = at(G6, 7, 2);
  return (
    <Fig h={284} label="A(1, 2) と B(7, 10) を直径の両端とする円。横 6、縦 8 の直角三角形から AB ＝ 10。中心 M は AB の中点で、半径は 5" caption="AB ＝ 10 が直径。半径はその半分">
      <Axes g={G6} />
      <CircleEq g={G6} p={4} q={6} r={5} fill={FILL} />
      <L a={a} b={k} c={ACC} w={2} dash="5 3" />
      <L a={k} b={b} c={ACC} w={2} dash="5 3" />
      <Sq v={k} p={a} q={b} />
      <L a={a} b={b} c={HOT} w={3} />
      <T p={[152, 219]} s="6" c={ACC} />
      <T p={[199, 138]} s="8" c={ACC} anchor="end" />
      <T p={[112, 158]} s="5" c={HOT} size={16} bold />
      <T p={[164, 88]} s="5" c={HOT} size={16} bold />
      <Dot p={a} />
      <Dot p={b} />
      <Dot p={m} c={HOT} />
      <T p={[m[0] - 8, m[1] - 5]} s="M" c={HOT} anchor="end" />
      <T p={[83, 229]} s="A(1, 2)" size={13} anchor="start" />
      <T p={[b[0] + 6, b[1] - 6]} s="B(7, 10)" size={13} anchor="start" />
      <T p={[262, 106]} s="AB ＝ 10" anchor="start" />
      <T p={[262, 130]} s="半径 5" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G7: Plane = { o: [110, 82], s: 18, x: [-4.6, 9], y: [-8.7, 3.5] };
function H7() {
  const c = at(G7, 2, -3), e = at(G7, 7, -3);
  return (
    <Fig h={272} label="円 (x − 2)² ＋ (y ＋ 3)² ＝ 25。原点から右へ 2、下へ 3 の所が中心で、半径は 5" caption="平方完成で、隠れた中心と半径が見える">
      <Axes g={G7} />
      <CircleEq g={G7} p={2} q={-3} r={5} fill={FILL} />
      <L a={at(G7, 2, 0)} b={c} c={ACC} w={1.8} dash="4 3" />
      <L a={at(G7, 0, -3)} b={c} c={ACC} w={1.8} dash="4 3" />
      <T p={[146, 76]} s="2" c={ACC} size={13} />
      <T p={[104, 141]} s="−3" c={ACC} size={13} anchor="end" />
      <L a={c} b={e} c={HOT} w={3} />
      <Dot p={c} c={HOT} />
      <T p={[152, 156]} s="(2, −3)" c={HOT} size={13} />
      <T p={[192, 128]} s="5" c={HOT} size={16} bold />
      <T p={[202, 216]} s="(x − 2)² ＋ (y ＋ 3)² ＝ 25" size={12} anchor="start" />
      <T p={[262, 239]} s="半径 5" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G8: Plane = { o: [90, 50], s: 21, x: [-2.6, 9.4], y: [-8.8, 1.5] };
function H8() {
  const c = at(G8, 3, -4), e = at(G8, 3, 0);
  return (
    <Fig h={270} label="円 (x − 3)² ＋ (y ＋ 4)² ＝ 16。中心 (3, −4) から真上の x 軸の点 (3, 0) までが半径 4" caption="中心は (3, −4)、半径は 4">
      <Axes g={G8} />
      <CircleEq g={G8} p={3} q={-4} r={4} fill={FILL} />
      <L a={at(G8, 0, -4)} b={c} c={ACC} w={1.8} dash="4 3" />
      <T p={[94, 129]} s="−4" c={ACC} size={13} anchor="start" />
      <L a={c} b={e} c={HOT} w={3} />
      <Dot p={c} c={HOT} />
      <Dot p={e} />
      <T p={[e[0], 42]} s="3" c={ACC} size={13} />
      <T p={[164, 96]} s="4" c={HOT} size={16} bold />
      <T p={[c[0], c[1] + 20]} s="(3, −4)" c={HOT} size={13} />
      <T p={[202, 216]} s="(x − 3)² ＋ (y ＋ 4)² ＝ 16" size={12} anchor="start" />
      <T p={[262, 239]} s="半径 4" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G9: Plane = { o: [92, 160], s: 18, x: [-3.6, 10.4], y: [-4.4, 8] };
function H9() {
  const c = at(G9, 3, 2), e = at(G9, 8, 2);
  return (
    <Fig h={272} label="中心は縦の青い点線 x ＝ 3 の上のどこか。直線 y ＝ 2 の上にもあるので、赤い点 (3, 2) に決まる。円は半径 5、m ＝ −4" caption="y ＝ 2 の上に来るのは (3, 2)">
      <Axes g={G9} />
      <CircleEq g={G9} p={3} q={2} r={5} fill={FILL} />
      <L a={at(G9, 3, 8)} b={at(G9, 3, -4.4)} c={ACC} w={1.6} dash="5 4" />
      <L a={at(G9, -3.6, 2)} b={at(G9, 10.4, 2)} w={1.4} />
      <T p={[at(G9, 10.4, 2)[0] + 6, c[1] + 5]} s="y ＝ 2" size={13} anchor="start" />
      <Dot p={at(G9, 3, 4.5)} c={ACC} />
      <Dot p={at(G9, 3, -1.4)} c={ACC} />
      <T p={[c[0] + 7, at(G9, 3, 4.5)[1] + 5]} s="(3, −m/2)" c={ACC} size={13} anchor="start" />
      <L a={at(G9, 3, 4)} b={at(G9, 3, 2.6)} c={HOT} w={2} />
      <Head from={at(G9, 3, 4)} to={at(G9, 3, 2.4)} c={HOT} s={8} />
      <L a={at(G9, 3, -0.8)} b={at(G9, 3, 1.4)} c={HOT} w={2} />
      <Head from={at(G9, 3, -0.8)} to={at(G9, 3, 1.6)} c={HOT} s={8} />
      <L a={c} b={e} c={HOT} w={3} />
      <Dot p={c} c={HOT} />
      <T p={[c[0] - 6, c[1] - 7]} s="(3, 2)" c={HOT} size={13} anchor="end" />
      <T p={[c[0] + 52, c[1] - 7]} s="5" c={HOT} size={16} bold />
      <T p={[268, 214]} s="m ＝ −4" anchor="start" />
      <T p={[268, 236]} s="半径 5" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
const G10: Plane = { o: [92, 224], s: 22, x: [-3, 9.4], y: [-1.5, 9.4] };
/** k の値と、そのときの半径 √(25 − k)。 */
const RINGS = [0, 9, 16, 21].map((k) => ({ k, r: Math.sqrt(25 - k) }));
function H10() {
  const c = at(G10, 3, 4);
  return (
    <Fig h={286} label="中心 (3, 4) の円の列。k が 0、9、16、21 と大きくなると半径は 5、4、3、2 と縮み、k ＝ 25 で 1 点になる" caption="k をふやすと円は縮み、k ＝ 25 で 1 点">
      <Axes g={G10} />
      {RINGS.map(({ k, r }) => (
        <g key={k}>
          <CircleEq g={G10} p={3} q={4} r={r} col={INK} w={1.5} />
          <T p={[c[0], c[1] - r * G10.s + 15]} s={k ? `${k}` : "k ＝ 0"} c={ACC} size={12} />
        </g>
      ))}
      <Dot p={c} c={HOT} />
      <T p={[c[0], c[1] + 19]} s="k ＝ 25" c={HOT} bold />
      <T p={[282, 82]} s="半径" size={13} anchor="start" />
      <T p={[282, 102]} s="√(25 − k)" size={13} anchor="start" />
      <T p={[282, 134]} s="中心 (3, 4)" size={13} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_adv_circle_equation_01_1>>": H1,
  "<<HGH_adv_circle_equation_01_2>>": H2,
  "<<HGH_adv_circle_equation_01_3>>": H3,
  "<<HGH_adv_circle_equation_01_4>>": H4,
  "<<HGH_adv_circle_equation_01_5>>": H5,
  "<<HGH_adv_circle_equation_01_6>>": H6,
  "<<HGH_adv_circle_equation_01_7>>": H7,
  "<<HGH_adv_circle_equation_01_8>>": H8,
  "<<HGH_adv_circle_equation_01_9>>": H9,
  "<<HGH_adv_circle_equation_01_10>>": H10,
};
