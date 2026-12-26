/** 高校・図形と方程式「直線の方程式を読む」：問題の図（HGS）とヒント3の図（HGH）。直線・点は式と座標から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, LineEq, at } from "./highCoordKit";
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
/** 階段：p から横に進み、そのあと縦に q まで。 */
function Stairs({ g, p, q, c = HOT, w = 2.6, dash }: { g: Plane; p: Pt; q: Pt; c?: string; w?: number; dash?: string }) {
  const a = at(g, p[0], p[1]);
  const k = at(g, q[0], p[1]);
  const b = at(g, q[0], q[1]);
  return (
    <g>
      <L a={a} b={k} c={c} w={w} dash={dash} />
      <L a={k} b={b} c={c} w={w} dash={dash} />
      <Head from={k} to={b} c={c} s={8} />
    </g>
  );
}
/** 点と、その座標の文字。d は点からのずれ。 */
function P({ g, p, s, d, c = INK, anchor = "start", bold = false }: { g: Plane; p: Pt; s: string; d: Pt; c?: string; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  const a = at(g, p[0], p[1]);
  return (
    <g>
      <Dot p={a} c={c} />
      <T p={[a[0] + d[0], a[1] + d[1]]} s={s} c={c} size={13} anchor={anchor} bold={bold} />
    </g>
  );
}

/* ---------- 問題の図 ---------- */

const G1: Plane = { o: [130, 204], s: 21, x: [-4, 9], y: [-1.6, 9] };
function S1() {
  return (
    <Fig h={262} label="座標平面。2 点 (1, 2) と (3, 8) を通る直線" caption="この直線の傾きは？">
      <Axes g={G1} />
      <LineEq g={G1} a={3} b={-1} c={-1} w={1.8} />
      <P g={G1} p={[1, 2]} s="(1, 2)" d={[8, 10]} />
      <P g={G1} p={[3, 8]} s="(3, 8)" d={[9, 6]} />
      <Q p={[238, 112]} s="傾き ?" />
    </Fig>
  );
}
const G6: Plane = { o: [150, 246], s: 21, x: [-5, 7], y: [-1.2, 11] };
function S6() {
  return (
    <Fig h={296} label="座標平面。直線 y ＝ 2x ＋ 7 と、それに平行で点 (1, 5) を通る直線" caption="平行な直線が y 軸と交わる高さは？">
      <Axes g={G6} />
      <LineEq g={G6} a={2} b={-1} c={7} />
      <LineEq g={G6} a={2} b={-1} c={3} col={ACC} w={1.8} />
      <T p={[136, 40]} s="y ＝ 2x ＋ 7" size={13} anchor="end" />
      <P g={G6} p={[1, 5]} s="(1, 5)" d={[9, 6]} />
      <Dot p={at(G6, 0, 3)} c={ACC} />
      <T p={[161, 190]} s="y 切片 ?" c={ACC} size={15} bold anchor="start" />
    </Fig>
  );
}
const G9: Plane = { o: [180, 144], s: 42, x: [-3.6, 3.6], y: [-1.3, 2.9] };
function S9() {
  return (
    <Fig h={232} label="座標平面。傾き 2 の直線と、それに垂直な直線" caption="垂直な直線の傾きは？">
      <Ax g={G9} o={[8, 23]} />
      <LineEq g={G9} a={2} b={-1} c={0} w={1.8} />
      <LineEq g={G9} a={1} b={2} c={0} col={ACC} w={1.8} />
      <Sq v={G9.o} p={at(G9, 1, 2)} q={at(G9, -2, 1)} />
      <T p={[246, 50]} s="傾き 2" anchor="start" />
      <Q p={[64, 66]} s="傾き ?" />
    </Fig>
  );
}
const G11: Plane = { o: [150, 246], s: 24, x: [-5, 7], y: [-1.1, 9.6] };
function S11() {
  return (
    <Fig h={294} label="座標平面。直線 y ＝ 2x ＋ 7 と、それに垂直で点 (2, 5) を通る直線" caption="垂直な直線が y 軸と交わる高さは？">
      <Axes g={G11} />
      <LineEq g={G11} a={2} b={-1} c={7} />
      <LineEq g={G11} a={1} b={2} c={-12} col={ACC} w={1.8} />
      <Sq v={at(G11, -0.4, 6.2)} p={at(G11, -2, 3)} q={at(G11, -2.4, 7.2)} />
      <T p={[182, 36]} s="y ＝ 2x ＋ 7" size={13} anchor="start" />
      <P g={G11} p={[2, 5]} s="(2, 5)" d={[2, -10]} />
      <Dot p={at(G11, 0, 6)} c={ACC} />
      <T p={[159, 90]} s="y 切片 ?" c={ACC} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  return (
    <Fig h={262} label="2 点 (1, 2) と (3, 8) を通る直線に、横 2、縦 6 の階段をかき足した図。傾きは 6 ÷ 2 ＝ 3" caption="横に 2 進むと、縦に 6 上がる">
      <Axes g={G1} />
      <LineEq g={G1} a={3} b={-1} c={-1} />
      <Stairs g={G1} p={[1, 2]} q={[3, 8]} />
      <T p={[176, 157]} s="横 2" c={HOT} />
      <T p={[201, 108]} s="縦 6" c={HOT} anchor="start" />
      <P g={G1} p={[1, 2]} s="(1, 2)" d={[8, 15]} />
      <P g={G1} p={[3, 8]} s="(3, 8)" d={[9, 6]} />
      <T p={[246, 142]} s="傾き 6/2 ＝ 3" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
const G2: Plane = { o: [110, 232], s: 17.5, x: [-4, 12], y: [-1.4, 12.2] };
function H2() {
  return (
    <Fig h={284} label="2 点 (2, 5) と (5, 11) を通る直線に、横 3、縦 6 の階段をかき足した図。傾きは 6 ÷ 3 ＝ 2" caption="横に 3 進むと、縦に 6 上がる">
      <Ax g={G2} o={[9, 15]} />
      <LineEq g={G2} a={2} b={-1} c={1} />
      <Stairs g={G2} p={[2, 5]} q={[5, 11]} />
      <T p={[179, 139]} s="横 3" c={HOT} />
      <T p={[204, 98]} s="縦 6" c={HOT} anchor="start" />
      <P g={G2} p={[2, 5]} s="(2, 5)" d={[8, 15]} />
      <P g={G2} p={[5, 11]} s="(5, 11)" d={[9, 6]} />
      <T p={[240, 136]} s="傾き 6/3 ＝ 2" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
const G3: Plane = { o: [130, 136], s: 22, x: [-4, 8], y: [-3.6, 5.6] };
function H3() {
  return (
    <Fig h={246} label="2 点 (0, 4) と (3, −2) を通る右下がりの直線に、横 3、下へ 6 の階段をかき足した図。傾きは −6 ÷ 3 ＝ −2" caption="横に 3 進むと、縦に 6 下がる">
      <Axes g={G3} />
      <LineEq g={G3} a={2} b={1} c={-4} />
      <Stairs g={G3} p={[0, 4]} q={[3, -2]} />
      <T p={[164, 41]} s="横 3" c={HOT} />
      <T p={[203, 92]} s="縦 −6" c={HOT} anchor="start" />
      <P g={G3} p={[0, 4]} s="(0, 4)" d={[-9, 14]} anchor="end" />
      <P g={G3} p={[3, -2]} s="(3, −2)" d={[9, 8]} />
      <T p={[214, 62]} s="傾き −6/3 ＝ −2" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H4() {
  return (
    <Fig h={262} label="直線 y ＝ 3x − 1。点 (1, 2) から左へ 1 戻ると下へ 3 さがり、y 軸の −1 に着く" caption="左へ 1 戻ると 3 下がって、−1 に着く">
      <Axes g={G1} />
      <LineEq g={G1} a={3} b={-1} c={-1} />
      <Stairs g={G1} p={[1, 2]} q={[0, -1]} />
      <P g={G1} p={[1, 2]} s="(1, 2)" d={[8, 9]} />
      <P g={G1} p={[3, 8]} s="(3, 8)" d={[9, 6]} />
      <T p={[122, 154]} s="左へ 1" c={HOT} size={13} anchor="end" />
      <T p={[122, 184]} s="下へ 3" c={HOT} size={13} anchor="end" />
      <Dot p={at(G1, 0, -1)} c={HOT} />
      <T p={[140, 232]} s="y 切片 −1" c={HOT} size={15} bold anchor="start" />
      <T p={[222, 108]} s="傾き 3" anchor="start" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={262} label="傾き 3 の直線。点 (2, 5) から左へ 2 戻ると下へ 6 さがり、y 軸の −1 に着く" caption="左へ 2 戻ると 6 下がって、−1 に着く">
      <Axes g={G1} />
      <LineEq g={G1} a={3} b={-1} c={-1} />
      <Stairs g={G1} p={[2, 5]} q={[0, -1]} />
      <P g={G1} p={[2, 5]} s="(2, 5)" d={[8, 9]} />
      <T p={[151, 92]} s="左へ 2" c={HOT} size={13} />
      <T p={[122, 156]} s="下へ 6" c={HOT} size={13} anchor="end" />
      <Dot p={at(G1, 0, -1)} c={HOT} />
      <T p={[140, 232]} s="y 切片 −1" c={HOT} size={15} bold anchor="start" />
      <T p={[222, 78]} s="傾き 3" anchor="start" />
    </Fig>
  );
}
function H6() {
  return (
    <Fig h={296} label="直線 y ＝ 2x ＋ 7 と、点 (1, 5) を通る平行な直線。どちらにも横 1、縦 2 の同じ階段がかけ、平行な直線は y 軸の 3 を通る" caption="同じ階段（横 1・縦 2）なので平行">
      <Axes g={G6} />
      <LineEq g={G6} a={2} b={-1} c={7} />
      <LineEq g={G6} a={2} b={-1} c={3} w={1.8} />
      <Stairs g={G6} p={[0, 7]} q={[1, 9]} />
      <Stairs g={G6} p={[0, 3]} q={[1, 5]} />
      <T p={[136, 40]} s="y ＝ 2x ＋ 7" size={13} anchor="end" />
      <T p={[161, 115]} s="1" c={HOT} />
      <T p={[177, 83]} s="2" c={HOT} anchor="start" />
      <T p={[161, 199]} s="1" c={HOT} />
      <T p={[177, 173]} s="2" c={HOT} anchor="start" />
      <P g={G6} p={[1, 5]} s="(1, 5)" d={[10, 2]} />
      <Dot p={at(G6, 0, 3)} c={HOT} />
      <T p={[190, 212]} s="y 切片 3" c={HOT} size={15} bold anchor="start" />
      <T p={[142, 104]} s="7" c={MUTED} size={13} anchor="end" />
    </Fig>
  );
}
const G7: Plane = { o: [56, 178], s: 27, x: [-1, 9.8], y: [-1.9, 5.9] };
function H7() {
  const a = at(G7, 1, 0), m = at(G7, 4, 0), b = at(G7, 7, 0);
  return (
    <Fig h={264} label="2 点 (1, 5) と (7, −1) と中点 M から x 軸へまっすぐ線を引いた図。(7, −1) は x 軸の下なので、下から上へ。x 軸の上で 1 と 7 の真ん中は 4" caption="x 軸にうつすと、1 と 7 の真ん中">
      <Axes g={G7} tx={[1]} />
      <L a={at(G7, 1, 5)} b={at(G7, 7, -1)} w={1.8} />
      <L a={at(G7, 1, 5)} b={a} c={MUTED} w={1.2} dash="4 3" />
      <L a={at(G7, 7, -1)} b={b} c={MUTED} w={1.2} dash="4 3" />
      <L a={at(G7, 4, 2)} b={m} c={HOT} w={1.8} dash="5 3" />
      <L a={a} b={b} c={HOT} w={3} />
      <T p={[(a[0] + m[0]) / 2, a[1] - 8]} s="3" c={HOT} />
      <T p={[(b[0] + m[0]) / 2 - 14, a[1] - 8]} s="3" c={HOT} />
      <Dot p={m} c={HOT} />
      <T p={[m[0], m[1] + 20]} s="4" c={HOT} size={16} bold />
      <T p={[b[0] + 2, b[1] - 8]} s="7" c={MUTED} size={12} />
      <P g={G7} p={[1, 5]} s="(1, 5)" d={[8, -4]} />
      <P g={G7} p={[7, -1]} s="(7, −1)" d={[9, 8]} />
      <P g={G7} p={[4, 2]} s="M" d={[7, -6]} />
    </Fig>
  );
}
function H8() {
  const a = at(G7, 0, 5), m = at(G7, 0, 2), b = at(G7, 0, -1);
  return (
    <Fig h={264} label="2 点 (1, 5) と (7, −1) と中点 M から y 軸へ水平にうつした図。y 軸の上で 5 と −1 の真ん中は 2" caption="y 軸にうつすと、5 と −1 の真ん中">
      <Ax g={G7} o={[-9, -5]} />
      <T p={[a[0] - 8, a[1] + 5]} s="5" c={MUTED} size={12} anchor="end" />
      <T p={[b[0] - 8, b[1] + 5]} s="−1" c={MUTED} size={12} anchor="end" />
      <L a={at(G7, 1, 5)} b={at(G7, 7, -1)} w={1.8} />
      <L a={at(G7, 1, 5)} b={a} c={MUTED} w={1.2} dash="4 3" />
      <L a={at(G7, 7, -1)} b={b} c={MUTED} w={1.2} dash="4 3" />
      <L a={at(G7, 4, 2)} b={m} c={HOT} w={1.8} dash="5 3" />
      <L a={a} b={b} c={HOT} w={3} />
      <T p={[m[0] + 12, (a[1] + m[1]) / 2 + 5]} s="3" c={HOT} />
      <T p={[m[0] + 12, (b[1] + m[1]) / 2 - 2]} s="3" c={HOT} />
      <Dot p={m} c={HOT} />
      <T p={[m[0] - 9, m[1] + 6]} s="2" c={HOT} size={16} bold anchor="end" />
      <P g={G7} p={[1, 5]} s="(1, 5)" d={[8, -4]} />
      <P g={G7} p={[7, -1]} s="(7, −1)" d={[9, 6]} />
      <P g={G7} p={[4, 2]} s="M" d={[7, -6]} />
    </Fig>
  );
}
function H9() {
  const o = G9.o;
  const k: Pt = at(G9, 0, 1);
  return (
    <Fig h={232} label="傾き 2 の直線の、右へ 1、上へ 2 の青い階段を 90 度まわすと、上へ 1、左へ 2 の赤い階段になる。垂直な直線の傾きは −1/2" caption="階段を 90° まわすと、上へ 1・左へ 2">
      <Ax g={G9} o={[8, 23]} />
      <LineEq g={G9} a={2} b={-1} c={0} w={1.6} />
      <LineEq g={G9} a={1} b={2} c={0} col={HOT} w={2} />
      <Stairs g={G9} p={[0, 0]} q={[1, 2]} c={ACC} />
      <L a={o} b={k} c={HOT} w={2.6} />
      <L a={k} b={at(G9, -2, 1)} c={HOT} w={2.6} />
      <Head from={k} to={at(G9, -2, 1)} c={HOT} s={8} />
      <Sq v={o} p={at(G9, 1, 2)} q={at(G9, -2, 1)} />
      <T p={[210, 138]} s="1" c={ACC} />
      <T p={[229, 106]} s="2" c={ACC} anchor="start" />
      <T p={[170, 126]} s="1" c={HOT} />
      <T p={[140, 95]} s="2" c={HOT} />
      <T p={[246, 50]} s="傾き 2" c={ACC} anchor="start" />
      <T p={[72, 64]} s="傾き −1/2" c={HOT} size={15} bold />
    </Fig>
  );
}
const G10: Plane = { o: [112, 92], s: 34, x: [-2.6, 6.4], y: [-4.5, 2] };
function H10() {
  const k: Pt = at(G10, 0, 1);
  return (
    <Fig h={276} label="傾き −4 の直線の、右へ 1、下へ 4 の青い階段を 90 度まわすと、上へ 1、右へ 4 の赤い階段になる。垂直な直線の傾きは 1/4" caption="階段を 90° まわすと、上へ 1・右へ 4">
      <Axes g={G10} />
      <LineEq g={G10} a={4} b={1} c={0} w={1.6} />
      <LineEq g={G10} a={1} b={-4} c={0} col={HOT} w={2} />
      <Stairs g={G10} p={[0, 0]} q={[1, -4]} c={ACC} />
      <L a={G10.o} b={k} c={HOT} w={2.6} />
      <L a={k} b={at(G10, 4, 1)} c={HOT} w={2.6} />
      <Head from={k} to={at(G10, 4, 1)} c={HOT} s={8} />
      <Sq v={G10.o} p={at(G10, 1, -4)} q={at(G10, 4, 1)} />
      <T p={[134, 107]} s="1" c={ACC} />
      <T p={[153, 170]} s="4" c={ACC} anchor="start" />
      <T p={[122, 80]} s="1" c={HOT} />
      <T p={[186, 51]} s="4" c={HOT} />
      <T p={[164, 218]} s="傾き −4" c={ACC} anchor="start" />
      <T p={[262, 76]} s="傾き 1/4" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H11() {
  return (
    <Fig h={294} label="直線 y ＝ 2x ＋ 7 に垂直で点 (2, 5) を通る直線。点 (2, 5) から左へ 2 戻ると 1 上がり、y 軸の 6 に着く" caption="左へ 2 戻ると 1 上がって、6 に着く">
      <Axes g={G11} />
      <LineEq g={G11} a={2} b={-1} c={7} />
      <LineEq g={G11} a={1} b={2} c={-12} w={1.8} />
      <Sq v={at(G11, -0.4, 6.2)} p={at(G11, -2, 3)} q={at(G11, -2.4, 7.2)} />
      <Stairs g={G11} p={[2, 5]} q={[0, 6]} />
      <T p={[182, 36]} s="y ＝ 2x ＋ 7" size={13} anchor="start" />
      <P g={G11} p={[2, 5]} s="(2, 5)" d={[2, -10]} />
      <T p={[176, 143]} s="左へ 2" c={HOT} size={13} />
      <T p={[157, 122]} s="1" c={HOT} size={13} anchor="start" />
      <Dot p={at(G11, 0, 6)} c={HOT} />
      <T p={[159, 90]} s="y 切片 6" c={HOT} size={15} bold anchor="start" />
      <T p={[262, 142]} s="傾き −1/2" size={13} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_adv_line_equation_01_1>>": S1,
  "<<HGS_adv_line_equation_01_6>>": S6,
  "<<HGS_adv_line_equation_01_9>>": S9,
  "<<HGS_adv_line_equation_01_11>>": S11,
  "<<HGH_adv_line_equation_01_1>>": H1,
  "<<HGH_adv_line_equation_01_2>>": H2,
  "<<HGH_adv_line_equation_01_3>>": H3,
  "<<HGH_adv_line_equation_01_4>>": H4,
  "<<HGH_adv_line_equation_01_5>>": H5,
  "<<HGH_adv_line_equation_01_6>>": H6,
  "<<HGH_adv_line_equation_01_7>>": H7,
  "<<HGH_adv_line_equation_01_8>>": H8,
  "<<HGH_adv_line_equation_01_9>>": H9,
  "<<HGH_adv_line_equation_01_10>>": H10,
  "<<HGH_adv_line_equation_01_11>>": H11,
};
