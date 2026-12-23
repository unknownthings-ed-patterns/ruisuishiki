/** ベクトル 系列8「成分表示」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の座標・成分から計算する。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/** a→b の矢印。 */
function Arw({ a, b, c = INK, w = 1.8, dash }: { a: Pt; b: Pt; c?: string; w?: number; dash?: string }) {
  const u = unit(a, b);
  const s = 6 + w;
  return (
    <g>
      <L a={a} b={[b[0] - u[0] * s * 0.7, b[1] - u[1] * s * 0.7]} c={c} w={w} dash={dash} />
      <Head from={a} to={b} c={c} s={s} />
    </g>
  );
}
/** 係数 k・ベクトルの名前 v（太字）・うしろに続く字 t。 */
function V({ p, k = "", v, t = "", c = INK, size = 14, anchor = "middle" }: { p: Pt; k?: string; v: string; t?: string; c?: string; size?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={p[0]} y={p[1]} fontSize={size} fill={c} textAnchor={anchor}>
      {k}
      <tspan fontWeight={700}>{v}</tspan>
      {t}
    </text>
  );
}
/** a から r 進んだ所を、進む向きの左へ off だけずらした、文字の置き場所。 */
const lab = (a: Pt, b: Pt, r: number, off: number): Pt => {
  const u = unit(a, b);
  return [a[0] + (b[0] - a[0]) * r + u[1] * off, a[1] + (b[1] - a[1]) * r - u[0] * off + 5];
};

/* ---- step1：A(−4, 2)、B(3, 6) ---- */
const g1: Plane = { o: [178, 188], s: 27, x: [-5.6, 5.6], y: [-0.5, 6.7] };
const A1 = at(g1, -4, 2);
const B1 = at(g1, 3, 6);
const K1 = at(g1, 3, 2);
function S1() {
  return (
    <Fig h={234} label="座標平面の点 A（マイナス 4、2）から点 B（3、6）への矢印。横にどれだけ進むかはたずねている値" caption="A から B へ、横にどれだけ進む？">
      <Axes g={g1} tx={[-4, 3]} />
      <L a={A1} b={K1} c={MUTED} w={1.3} dash="5 4" />
      <Arw a={A1} b={B1} c={ACC} w={2.4} />
      <Dot p={A1} />
      <Dot p={B1} />
      <T p={[A1[0] + 8, A1[1] - 14]} s="A（−4, 2）" anchor="end" size={13} />
      <T p={[B1[0] + 8, B1[1] + 4]} s="B（3, 6）" anchor="start" />
      <Q p={[A1[0] + 72, A1[1] + 19]} />
    </Fig>
  );
}
function H1() {
  return (
    <Fig h={234} label="A から横に 7、縦に 4 進むと B に着く。横の進みは 3 引く マイナス 4 で 7" caption="横の進みが x 成分、縦の進みが y 成分">
      <Axes g={g1} tx={[-4, 3]} />
      <L a={A1} b={at(g1, -4, 0)} c={MUTED} w={1} dash="3 4" />
      <L a={K1} b={at(g1, 3, 0)} c={MUTED} w={1} dash="3 4" />
      <Arw a={A1} b={B1} w={2.2} />
      <Arw a={A1} b={K1} c={HOT} w={3} />
      <Arw a={K1} b={B1} c={ACC} w={2} />
      <Sq v={K1} p={A1} q={B1} />
      <Dot p={A1} />
      <Dot p={B1} />
      <T p={[A1[0] + 8, A1[1] - 14]} s="A（−4, 2）" anchor="end" size={13} />
      <T p={[B1[0] + 8, B1[1] + 4]} s="B（3, 6）" anchor="start" />
      <T p={[A1[0] + 54, A1[1] + 20]} s="3 −（−4）" c={HOT} />
      <T p={[A1[0] + 132, A1[1] + 20]} s="＝ 7" c={HOT} bold size={16} />
      <T p={[K1[0] + 13, (K1[1] + B1[1]) / 2 + 5]} s="4" c={ACC} />
    </Fig>
  );
}

/* ---- step2：P(−5, 2)、Q(7, 37) ---- */
const g2: Plane = { o: [168, 212], s: 5, x: [-22, 26], y: [-2, 40] };
const P2 = at(g2, -5, 2);
const Q2 = at(g2, 7, 37);
const K2 = at(g2, 7, 2);
function S2() {
  return (
    <Fig h={254} label="座標平面の点 P（マイナス 5、2）から点 Q（7、37）への矢印。長さはたずねている値" caption="矢印 PQ の長さは？">
      <Axes g={g2} />
      <Arw a={P2} b={Q2} c={ACC} w={2.4} />
      <Dot p={P2} />
      <Dot p={Q2} />
      <T p={[P2[0] - 8, P2[1] - 4]} s="P（−5, 2）" anchor="end" />
      <T p={[Q2[0] + 9, Q2[1] + 6]} s="Q（7, 37）" anchor="start" />
      <Q p={lab(P2, Q2, 0.36, 14)} />
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={254} label="横に 12、縦に 35 進む直角三角形の斜辺が矢印 PQ。長さは 37" caption="横 12・縦 35 の直角三角形の斜辺">
      <Axes g={g2} />
      <polygon points={poly(P2, K2, Q2)} fill={FILL} />
      <L a={P2} b={K2} w={1.8} />
      <L a={K2} b={Q2} w={1.8} />
      <Sq v={K2} p={P2} q={Q2} />
      <Arw a={P2} b={Q2} c={HOT} w={2.8} />
      <Dot p={P2} />
      <Dot p={Q2} />
      <T p={[P2[0] - 8, P2[1] - 4]} s="P（−5, 2）" anchor="end" />
      <T p={[Q2[0] + 9, Q2[1] + 6]} s="Q（7, 37）" anchor="start" />
      <T p={[P2[0] + 37, P2[1] - 6]} s="12" />
      <T p={[K2[0] + 15, (K2[1] + Q2[1]) / 2 + 5]} s="35" />
      <T p={lab(P2, Q2, 0.36, 17)} s="37" c={HOT} bold size={17} />
      <T p={[292, 88]} s="12² ＋ 35² ＝ 37²" c={HOT} />
    </Fig>
  );
}

/* ---- step3：大きさ 41、x 成分 9 ---- */
function S3() {
  const g: Plane = { o: [150, 202], s: 4.3, x: [-14, 34], y: [-3, 43] };
  const a = at(g, 9, 40);
  const f = at(g, 9, 0);
  return (
    <Fig h={244} label="原点を始点とする矢印 a。大きさは 41、x 成分は 9。y 成分はたずねている値" caption="a の y 成分は？">
      <Axes g={g} tx={[9]} />
      <L a={f} b={a} c={MUTED} w={1.4} dash="5 4" />
      <Arw a={g.o} b={a} c={ACC} w={2.4} />
      <V p={[a[0] + 12, a[1] + 4]} v="a" />
      <T p={[g.o[0] - 14, (g.o[1] + a[1]) / 2]} s="41" />
      <Q p={[f[0] + 14, (f[1] + a[1]) / 2 + 5]} />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [130, 136], s: 2.7, x: [-20, 60], y: [-44, 45] };
  const a = at(g, 9, 40);
  const d = at(g, 9, -40);
  const f = at(g, 9, 0);
  return (
    <Fig h={286} label="斜辺 41、横 9 の直角三角形。縦は 40。x 軸で折り返した下向きの矢印も大きさは 41 だが、y 成分は負" caption="横 9・斜辺 41 なら、縦は 40">
      <Axes g={g} />
      <polygon points={poly(g.o, f, a)} fill={FILL} />
      <Arw a={g.o} b={d} c={MUTED} w={1.6} dash="5 4" />
      <L a={f} b={d} c={MUTED} w={1.2} dash="3 4" />
      <Arw a={g.o} b={a} w={2.2} />
      <L a={f} b={a} c={HOT} w={3} />
      <Sq v={f} p={g.o} q={a} />
      <V p={[a[0] + 12, a[1] + 4]} v="a" />
      <T p={[g.o[0] - 12, g.o[1] - 48]} s="41" />
      <T p={[f[0] + 10, f[1] + 15]} s="9" />
      <T p={[f[0] + 17, (f[1] + a[1]) / 2 + 5]} s="40" c={HOT} bold size={16} />
      <T p={[260, 66]} s="9² ＋ y² ＝ 41²" c={HOT} />
      <T p={[d[0] + 12, d[1] - 22]} s="下向きなら y ＝ −40" c={MUTED} size={12} anchor="start" />
      <T p={[d[0] + 12, d[1] - 6]} s="（y ＞ 0 に合わない）" c={MUTED} size={12} anchor="start" />
    </Fig>
  );
}

/* ---- step4：a = (5, 2)、b = (3, 7) ---- */
function H4() {
  const g: Plane = { o: [44, 206], s: 24, x: [-0.6, 6.2], y: [-0.6, 7.9] };
  const a = at(g, 5, 2);
  const b = at(g, 3, 7);
  const ax = at(g, 5, 0);
  const by = at(g, 0, 7);
  return (
    <Fig h={252} label="a は横に 5、縦に 2。b は縦に 7、横に 3。横どうしの積 15 と縦どうしの積 14 を足して 29。横と縦は直角なので 0" caption="横どうし・縦どうしだけが残る">
      <Axes g={g} />
      <Arw a={g.o} b={ax} c={HOT} w={3} />
      <Arw a={by} b={b} c={HOT} w={3} />
      <Arw a={g.o} b={by} c={ACC} w={2.6} />
      <Arw a={ax} b={a} c={ACC} w={2.6} />
      <Arw a={g.o} b={a} w={2} />
      <Arw a={g.o} b={b} w={2} />
      <V p={lab(g.o, a, 0.62, 13)} v="a" />
      <V p={lab(g.o, b, 0.62, 13)} v="b" />
      <T p={[(g.o[0] + ax[0]) / 2, g.o[1] + 18]} s="5" c={HOT} />
      <T p={[(by[0] + b[0]) / 2 + 6, by[1] - 8]} s="3" c={HOT} />
      <T p={[by[0] - 12, (by[1] + g.o[1]) / 2]} s="7" c={ACC} />
      <T p={[ax[0] + 12, (ax[1] + a[1]) / 2 + 5]} s="2" c={ACC} />
      <T p={[232, 62]} s="横どうし 5×3 ＝ 15" c={HOT} anchor="start" size={13} />
      <T p={[232, 86]} s="縦どうし 2×7 ＝ 14" c={ACC} anchor="start" size={13} />
      <T p={[232, 110]} s="横と縦は直角 → 0" c={MUTED} anchor="start" size={13} />
      <T p={[290, 140]} s="a・b ＝ 29" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step5：A(−1, 2)、B(3, 3)、C(−6, 5) ---- */
const g5: Plane = { o: [212, 178], s: 27, x: [-7.2, 4.6], y: [-0.6, 5.9] };
const A5 = at(g5, -1, 2);
const B5 = at(g5, 3, 3);
const C5 = at(g5, -6, 5);
const D5 = at(g5, -5, 1);
const dAB = (Math.atan2(1, 4) * 180) / Math.PI;
function S5() {
  return (
    <Fig h={224} label="座標平面の 3 点 A（マイナス 1、2）、B（3、3）、C（マイナス 6、5）。A から B と C への 2 本の矢印のなす角はたずねている値" caption="2 本の矢印のなす角は？">
      <Axes g={g5} />
      <Arw a={A5} b={B5} w={2} />
      <Arw a={A5} b={C5} w={2} />
      <Arc o={A5} r={20} a1={dAB} a2={dAB + 135} c={ACC} w={1.8} />
      <Q p={[A5[0] + 6, A5[1] - 26]} />
      <Dot p={A5} />
      <T p={[A5[0] - 20, A5[1] + 20]} s="A（−1, 2）" />
      <T p={[B5[0] - 6, B5[1] - 11]} s="B（3, 3）" />
      <T p={[C5[0] + 12, C5[1] - 11]} s="C（−6, 5）" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={224} label="C から直線 AB に下ろした垂線の足は、A から B と反対の側にルート 17。垂線の長さもルート 17 なので、外側の角は 45 度、なす角は 135 度" caption="影は B と反対側。だから角は 90° より大きい">
      <Axes g={g5} />
      <L a={C5} b={D5} c={MUTED} w={1.5} dash="5 4" />
      <L a={A5} b={D5} c={HOT} w={4} />
      <Sq v={D5} p={A5} q={C5} />
      <Arw a={A5} b={B5} w={2} />
      <Arw a={A5} b={C5} w={2} />
      <Arc o={A5} r={20} a1={dAB} a2={dAB + 135} c={HOT} w={2} />
      <T p={[A5[0] - 3, A5[1] - 32]} s="135°" c={HOT} bold size={16} />
      <Arc o={A5} r={28} a1={dAB + 135} a2={dAB + 180} c={MUTED} />
      <T p={[A5[0] - 44, A5[1] - 3]} s="45°" c={MUTED} size={12} />
      <Dot p={A5} />
      <T p={[A5[0] + 6, A5[1] + 19]} s="A" />
      <T p={[B5[0] + 4, B5[1] - 9]} s="B" />
      <T p={[C5[0] - 4, C5[1] - 9]} s="C" />
      <T p={lab(D5, A5, 0.56, -20)} s="影 −√17" c={HOT} bold />
      <T p={[lab(D5, C5, 0.5, 18)[0], lab(D5, C5, 0.5, 18)[1]]} s="√17" c={MUTED} size={13} />
      <T p={lab(A5, C5, 0.6, -18)} s="√34" size={13} />
      <T p={lab(A5, B5, 0.66, -14)} s="√17" size={13} />
    </Fig>
  );
}

/* ---- step6：A(−6, 2)、B(3, 4)、C(6, 7)、平行四辺形の D(−3, 5) ---- */
const g6: Plane = { o: [164, 186], s: 21, x: [-7.4, 8.4], y: [-0.7, 8] };
const A6 = at(g6, -6, 2);
const B6 = at(g6, 3, 4);
const C6 = at(g6, 6, 7);
const D6 = at(g6, -3, 5);
function S6() {
  return (
    <Fig h={232} label="座標平面の 3 点 A（マイナス 6、2）、B（3、4）、C（6、7）。辺 AB と辺 BC だけがかかれている。4 つ目の頂点 D はまだない" caption="4 つ目の頂点 D は、どこ？">
      <Axes g={g6} />
      <L a={A6} b={B6} w={1.8} />
      <L a={B6} b={C6} w={1.8} />
      <Dot p={A6} />
      <Dot p={B6} />
      <Dot p={C6} />
      <T p={[A6[0] + 12, A6[1] + 19]} s="A（−6, 2）" />
      <T p={[B6[0] + 34, B6[1] + 16]} s="B（3, 4）" />
      <T p={[C6[0] + 4, C6[1] - 10]} s="C（6, 7）" />
      <Q p={[70, 44]} s="D は ?" />
    </Fig>
  );
}
function H6() {
  return (
    <Fig h={232} label="平行四辺形 ABCD。A から B への矢印と D から C への矢印は、どちらも横に 9、縦に 2。D の x 座標は 6 引く 9 でマイナス 3" caption="赤い 2 本は同じ矢印。AB ＝ DC">
      <Axes g={g6} />
      <polygon points={poly(A6, B6, C6, D6)} fill={FILL} />
      <L a={B6} b={C6} w={1.8} />
      <L a={A6} b={D6} w={1.8} />
      <Arw a={A6} b={B6} c={HOT} w={2.8} />
      <Arw a={D6} b={C6} c={HOT} w={2.8} />
      <L a={D6} b={at(g6, -3, 0)} c={MUTED} w={1.2} dash="4 4" />
      <Dot p={A6} />
      <Dot p={D6} c={HOT} />
      <T p={[A6[0] - 12, A6[1] + 14]} s="A" />
      <T p={[B6[0] + 12, B6[1] + 14]} s="B" />
      <T p={[C6[0] + 34, C6[1] + 3]} s="C（6, 7）" />
      <T p={[D6[0] - 11, D6[1] - 7]} s="D" />
      <T p={lab(A6, B6, 0.5, -16)} s="（9, 2）" c={HOT} />
      <T p={lab(D6, C6, 0.64, 15)} s="（9, 2）" c={HOT} />
      <T p={[at(g6, -3, 0)[0], g6.o[1] + 18]} s="−3" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step7：A(−4, 1)、B(1, 2)、C(−2, 7) ---- */
const g7: Plane = { o: [172, 218], s: 24, x: [-6, 5.6], y: [-0.6, 8.6] };
const A7 = at(g7, -4, 1);
const B7 = at(g7, 1, 2);
const C7 = at(g7, -2, 7);
const E7 = at(g7, 3, 8);
function S7() {
  return (
    <Fig h={256} label="座標平面の 3 点 A（マイナス 4、1）、B（1、2）、C（マイナス 2、7）を頂点とする三角形。面積はたずねている値" caption="三角形 ABC の面積は？">
      <Axes g={g7} />
      <polygon points={poly(A7, B7, C7)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <T p={[A7[0] - 14, A7[1] + 17]} s="A（−4, 1）" size={13} />
      <T p={[B7[0] + 6, B7[1] + 17]} s="B（1, 2）" anchor="start" />
      <T p={[C7[0], C7[1] - 9]} s="C（−2, 7）" />
      <Q p={[(A7[0] + B7[0] + C7[0]) / 3, (A7[1] + B7[1] + C7[1]) / 3 + 8]} />
    </Fig>
  );
}
function H7() {
  return (
    <Fig h={256} label="A から B への矢印（5、1）と A から C への矢印（2、6）を 2 辺とする平行四辺形の面積が 28。三角形 ABC はその半分で 14" caption="赤い平行四辺形 28 の半分が、三角形">
      <Axes g={g7} />
      <polygon points={poly(A7, B7, C7)} fill={FILL} />
      <L a={B7} b={C7} w={1.6} />
      <L a={B7} b={E7} c={HOT} w={2} dash="6 4" />
      <L a={C7} b={E7} c={HOT} w={2} dash="6 4" />
      <Arw a={A7} b={B7} c={HOT} w={2.6} />
      <Arw a={A7} b={C7} c={HOT} w={2.6} />
      <T p={[A7[0] - 11, A7[1] - 2]} s="A" />
      <T p={[B7[0] + 13, B7[1] + 8]} s="B" />
      <T p={[C7[0] - 6, C7[1] - 8]} s="C" />
      <T p={lab(A7, B7, 0.34, -15)} s="（5, 1）" c={HOT} />
      <T p={[lab(A7, C7, 0.55, 28)[0], lab(A7, C7, 0.55, 28)[1]]} s="（2, 6）" c={HOT} />
      <T p={[(A7[0] + B7[0] + C7[0]) / 3 + 1, (A7[1] + B7[1] + C7[1]) / 3 + 10]} s="14" c={HOT} bold size={18} />
      <T p={[286, 116]} s="5×6 − 1×2 ＝ 28" c={HOT} />
    </Fig>
  );
}

/* ---- step8：a = (7, 2)、b = (x, 7) ---- */
function H8() {
  const g: Plane = { o: [112, 190], s: 23, x: [-3.6, 9.6], y: [-0.6, 7.9] };
  const a = at(g, 7, 2);
  const b = at(g, -2, 7);
  return (
    <Fig h={234} label="y 成分が 7 の矢印のうち、a（7、2）と直角になるのは b（マイナス 2、7）。横 7・縦 2 の直角三角形が、縦 7・横 2 に回っている" caption="a を直角に曲げると（−2, 7）">
      <Axes g={g} tx={[7]} />
      <L a={at(g, -3.6, 7)} b={at(g, 6, 7)} c={MUTED} w={1.3} dash="5 4" />
      <T p={[at(g, 6, 7)[0] + 6, at(g, 6, 7)[1] + 5]} s="y 成分が 7" c={MUTED} size={12} anchor="start" />
      <polygon points={poly(g.o, at(g, 7, 0), a)} fill={FILL} />
      <polygon points={poly(g.o, at(g, 0, 7), b)} fill={FILL} />
      <L a={at(g, 7, 0)} b={a} c={ACC} w={1.6} />
      <L a={at(g, 0, 7)} b={b} c={HOT} w={3} />
      <Arw a={g.o} b={a} w={2.2} />
      <Arw a={g.o} b={b} c={HOT} w={2.6} />
      <Sq v={g.o} p={a} q={b} c={HOT} />
      <V p={lab(g.o, a, 0.62, 13)} v="a" />
      <T p={[a[0] + 13, a[1] + 28]} s="2" c={ACC} />
      <V p={lab(g.o, b, 0.55, 13)} v="b" c={HOT} />
      <T p={[(b[0] + g.o[0]) / 2, b[1] - 9]} s="−2" c={HOT} bold size={16} />
      <T p={[g.o[0] + 12, g.o[1] - 86]} s="7" c={ACC} />
      <T p={[260, 90]} s="a・b ＝ 0" c={HOT} size={15} />
    </Fig>
  );
}
/* ---- step9：a = (7, 2)、c = (x, 6) ---- */
function H9() {
  const g: Plane = { o: [26, 126], s: 13.6, x: [-0.8, 23.6], y: [-1, 7.8] };
  const c = at(g, 21, 6);
  const n = (k: number) => at(g, 7 * k, 2 * k);
  return (
    <Fig h={172} label="a（7、2）を同じ向きに 3 つつなぐと、縦は 6、横は 21。y 成分が 6 で a と平行な矢印は c（21、6）" caption="縦が 3 倍だから、横も 3 倍">
      <Axes g={g} tx={[7]} ty={[2, 6]} />
      <L a={at(g, 0, 6)} b={c} c={MUTED} w={1.3} dash="5 4" />
      <L a={n(1)} b={at(g, 7, 0)} c={MUTED} w={1} dash="3 4" />
      <L a={c} b={at(g, 21, 0)} c={MUTED} w={1.3} dash="5 4" />
      <Arw a={n(1)} b={n(2)} c={HOT} w={2.6} />
      <Arw a={n(2)} b={c} c={HOT} w={2.6} />
      <Arw a={g.o} b={n(1)} w={2.6} />
      <V p={lab(g.o, n(1), 0.6, 12)} v="a" />
      <V p={lab(n(1), n(2), 0.5, -14)} v="a" c={HOT} />
      <V p={lab(n(2), c, 0.5, -14)} v="a" c={HOT} />
      <text x={c[0] - 4} y={c[1] - 9} fontSize={15} fill={HOT} textAnchor="middle" fontWeight={700}>c ＝ 3a</text>
      <T p={[c[0], g.o[1] + 18]} s="21" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step10：AP = (5, 6) を a = (3, 2)、b = (1, 3) で ---- */
const g10: Plane = { o: [186, 218], s: 25, x: [-6, 5], y: [-0.6, 8.2] };
const A10 = at(g10, -4, 1);
const P10 = at(g10, 1, 7);
const M10 = at(g10, -4 + 27 / 7, 1 + 18 / 7);
const N10 = at(g10, -4 + 8 / 7, 1 + 24 / 7);
function S10() {
  return (
    <Fig h={256} label="座標平面の点 A（マイナス 4、1）から点 P（1、7）への矢印と、A から出る 2 本の矢印 a（3、2）と b（1、3）" caption="AP は、a を何枚と b を何枚？">
      <Axes g={g10} />
      <Arw a={A10} b={P10} c={ACC} w={2.2} />
      <Arw a={A10} b={at(g10, -1, 3)} w={2.4} />
      <Arw a={A10} b={at(g10, -3, 4)} w={2.4} />
      <Dot p={A10} />
      <Dot p={P10} />
      <T p={[A10[0] - 4, A10[1] + 19]} s="A（−4, 1）" />
      <T p={[P10[0] + 8, P10[1] + 4]} s="P（1, 7）" anchor="start" />
      <V p={[at(g10, -1, 3)[0] - 46, at(g10, -1, 3)[1] + 48]} v="a" t="（3, 2）" anchor="start" />
      <V p={[at(g10, -3, 4)[0] - 10, at(g10, -3, 4)[1] + 2]} v="b" t="（1, 3）" anchor="end" />
    </Fig>
  );
}
function H10() {
  return (
    <Fig h={256} label="A から a の 7 分の 9 だけ進み、そこから b の 7 分の 8 だけ進むと P に着く" caption="斜めの基準で、a を 9/7 枚・b を 8/7 枚">
      <Axes g={g10} />
      <polygon points={poly(A10, M10, P10, N10)} fill={FILL} />
      <L a={A10} b={N10} c={MUTED} w={1.3} dash="5 4" />
      <L a={N10} b={P10} c={MUTED} w={1.3} dash="5 4" />
      <Arw a={A10} b={P10} w={2} />
      <Arw a={A10} b={M10} c={HOT} w={2.8} />
      <Arw a={M10} b={P10} c={HOT} w={2.8} />
      <Arw a={A10} b={at(g10, -1, 3)} w={2.4} />
      <Arw a={A10} b={at(g10, -3, 4)} w={2.4} />
      <Dot p={A10} />
      <Dot p={P10} />
      <T p={[A10[0] - 10, A10[1] + 14]} s="A" />
      <T p={[P10[0] + 13, P10[1] + 2]} s="P" />
      <V p={lab(A10, at(g10, -1, 3), 0.62, -13)} v="a" />
      <V p={[at(g10, -3, 4)[0] - 16, at(g10, -3, 4)[1] + 16]} v="b" />
      <text x={M10[0] + 12} y={M10[1] + 24} fontSize={16} fill={HOT} textAnchor="start" fontWeight={700}>9/7 a</text>
      <V p={[lab(M10, P10, 0.5, -26)[0], lab(M10, P10, 0.5, -26)[1]]} k="8/7 " v="b" c={HOT} />
      <T p={[298, 106]} s="s ＝ 9/7" c={HOT} bold size={16} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_component_01_1>>": S1,
  "<<HGS_math3_vec_component_01_2>>": S2,
  "<<HGS_math3_vec_component_01_3>>": S3,
  "<<HGS_math3_vec_component_01_5>>": S5,
  "<<HGS_math3_vec_component_01_6>>": S6,
  "<<HGS_math3_vec_component_01_7>>": S7,
  "<<HGS_math3_vec_component_01_10>>": S10,
  "<<HGH_math3_vec_component_01_1>>": H1,
  "<<HGH_math3_vec_component_01_2>>": H2,
  "<<HGH_math3_vec_component_01_3>>": H3,
  "<<HGH_math3_vec_component_01_4>>": H4,
  "<<HGH_math3_vec_component_01_5>>": H5,
  "<<HGH_math3_vec_component_01_6>>": H6,
  "<<HGH_math3_vec_component_01_7>>": H7,
  "<<HGH_math3_vec_component_01_8>>": H8,
  "<<HGH_math3_vec_component_01_9>>": H9,
  "<<HGH_math3_vec_component_01_10>>": H10,
};
