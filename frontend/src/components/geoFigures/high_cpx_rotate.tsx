/** 複素数平面 系列8「回転移動（拡大＋回転）」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の複素数から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, Tick, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";
import { Arw, CAxes, Lab, Turn, onCircle } from "./high_cpx_polar";

/** 画面の点 p の、中心 o から見た角（度）。 */
const ang = (o: Pt, p: Pt) => (Math.atan2(o[1] - p[1], p[0] - o[0]) * 180) / Math.PI;
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** 行き先が問われている点。 */
const Hole = ({ p }: { p: Pt }) => <circle cx={p[0]} cy={p[1]} r={4} fill="none" stroke={ACC} strokeWidth={1.6} />;

/* ---- step1：11 + 7i を原点のまわりに 90° ---- */
const g1: Plane = { o: [174, 164], s: 12, x: [-9.6, 14], y: [-1.4, 12.6] };
const A1 = at(g1, 11, 7);
const B1 = at(g1, -7, 11);
const t1 = ang(g1.o, A1);
function S1() {
  return (
    <Fig h={216} label="点 11 足す 7i を、原点のまわりに 90° 回転した先。行き先の実部はたずねている" caption="90° 回った先の、実部は？">
      <CAxes g={g1} />
      <Arw a={g1.o} b={A1} w={2.2} />
      <L a={g1.o} b={B1} c={ACC} w={1.6} dash="5 4" />
      <Turn o={g1.o} r={52} a1={t1} a2={t1 + 90} c={ACC} w={1.8} />
      <Hole p={B1} />
      <T p={[A1[0] + 4, A1[1] - 9]} s="11 ＋ 7i" />
      <Lab o={g1.o} r={70} a={66} s="90°" c={ACC} />
      <Q p={[B1[0] - 13, B1[1] + 2]} />
    </Fig>
  );
}
function H1() {
  const ka = at(g1, 11, 0);
  const kb = at(g1, 0, 11);
  return (
    <Fig h={216} label="横 11、縦 7 の直角三角形が 90° 回って、縦 11、横はマイナス 7 になる。行き先は マイナス 7 足す 11i" caption="三角形ごと 90° 回る。縦の 7 が横の −7 に">
      <polygon points={poly(g1.o, ka, A1)} fill={FILL} stroke="none" />
      <polygon points={poly(g1.o, kb, B1)} fill={FILL} stroke="none" />
      <CAxes g={g1} />
      <L a={g1.o} b={ka} w={1.6} />
      <L a={ka} b={A1} w={1.6} />
      <L a={g1.o} b={kb} w={1.6} />
      <Arw a={g1.o} b={A1} w={2.2} />
      <Arw a={g1.o} b={B1} w={2.2} />
      <L a={kb} b={B1} c={HOT} w={4} />
      <Turn o={g1.o} r={40} a1={t1} a2={t1 + 90} c={HOT} w={2.4} />
      <T p={[A1[0] + 4, A1[1] - 9]} s="11 ＋ 7i" />
      <T p={[B1[0] - 8, B1[1] + 4]} s="−7 ＋ 11i" anchor="end" />
      <T p={[mid(g1.o, ka)[0], g1.o[1] + 17]} s="11" />
      <T p={[ka[0] + 8, mid(ka, A1)[1] + 6]} s="7" anchor="start" />
      <T p={[g1.o[0] + 8, at(g1, 0, 7)[1]]} s="11" anchor="start" />
      <T p={[mid(kb, B1)[0], kb[1] - 8]} s="−7" c={HOT} bold size={16} />
      <Lab o={g1.o} r={58} a={62} s="90°" c={HOT} bold />
    </Fig>
  );
}

/* ---- step2：8(cos210° + i sin210°) を 120° 回す ---- */
const g2: Plane = { o: [170, 92], s: 15, x: [-9.6, 10.6], y: [-6.2, 5] };
function H2() {
  const a = onCircle(g2, 8, 210);
  const b = onCircle(g2, 8, 330);
  const k: Pt = [b[0], g2.o[1]];
  return (
    <Fig h={216} label="長さ 8、角 210° の点から、もう 120° 回ると角 330°。実軸から 4 だけ下にある" caption="210° から 120° 回して 330°">
      <CAxes g={g2} o={[-9, -7]} />
      <Turn o={g2.o} r={36} a1={0} a2={210} w={1.5} />
      <Turn o={g2.o} r={60} a1={210} a2={330} c={HOT} w={2.8} />
      <Arw a={g2.o} b={a} w={2.2} />
      <Arw a={g2.o} b={b} w={2.4} />
      <L a={k} b={b} c={HOT} w={4} />
      <Sq v={k} p={b} q={g2.o} />
      <T p={[a[0] + 6, a[1] + 19]} s="−4√3 − 4i" />
      <Lab o={g2.o} r={55} a={42} s="210°" />
      <Lab o={g2.o} r={76} a={246} s="120°" c={HOT} bold />
      <T p={[mid(g2.o, a)[0] - 14, mid(g2.o, a)[1] - 3]} s="8" />
      <T p={[mid(g2.o, b)[0] + 16, mid(g2.o, b)[1] - 1]} s="8" />
      <T p={[k[0] + 9, mid(k, b)[1] + 6]} s="−4" c={HOT} bold size={17} anchor="start" />
      <T p={[b[0], b[1] + 19]} s="330°" />
    </Fig>
  );
}

/* ---- step3：−9 + 20i を −90° ---- */
const g3: Plane = { o: [146, 188], s: 8, x: [-12.4, 26], y: [-1.8, 22.4] };
function H3() {
  const w = at(g3, -9, 20);
  const z = at(g3, 20, 9);
  const k = at(g3, 20, 0);
  const t = ang(g3.o, w);
  return (
    <Fig h={236} label="マイナス 9 足す 20i を、右回りに 90° もどすと 20 足す 9i。縦の 20 が、横の 20 になる" caption="右回りに 90° もどす。縦の 20 が横の 20 に">
      <CAxes g={g3} />
      <L a={w} b={at(g3, 0, 20)} dash="5 4" w={1.4} />
      <L a={z} b={k} dash="5 4" w={1.4} />
      <L a={g3.o} b={at(g3, 0, 20)} w={2} />
      <Arw a={g3.o} b={w} w={2.2} />
      <Arw a={g3.o} b={z} w={2.4} />
      <Turn o={g3.o} r={70} a1={t} a2={t - 90} c={HOT} w={2.8} />
      <L a={g3.o} b={k} c={HOT} w={4} />
      <T p={[w[0] - 6, w[1] - 7]} s="iz ＝ −9 ＋ 20i" />
      <T p={[z[0] + 8, z[1] - 6]} s="z ＝ 20 ＋ 9i" />
      <T p={[g3.o[0] + 8, at(g3, 0, 14)[1]]} s="20" anchor="start" />
      <T p={[mid(g3.o, k)[0], k[1] + 20]} s="20" c={HOT} bold size={17} />
      <T p={[k[0] + 8, mid(k, z)[1] + 5]} s="9" anchor="start" />
      <Lab o={g3.o} r={92} a={58} s="−90°" c={HOT} bold />
    </Fig>
  );
}

/* ---- step4：5√3 + 7i を 2 倍して 60° ---- */
const g4: Plane = { o: [150, 214], s: 8.4, x: [-11, 17], y: [-1.6, 24] };
function H4() {
  const z = at(g4, 5 * Math.sqrt(3), 7);
  const w = at(g4, -2 * Math.sqrt(3), 22);
  const h = at(g4, -Math.sqrt(3), 11);
  const k: Pt = [w[0], g4.o[1]];
  const t = ang(g4.o, z);
  return (
    <Fig h={258} label="5√3 足す 7i の矢印を 60° 回し、長さを 2 倍にのばす。行き先は実軸から 22 の高さ" caption="60° 回して、同じ長さをもう 1 本ぶん">
      <CAxes g={g4} />
      <Arw a={g4.o} b={z} w={2.4} />
      <L a={w} b={k} c={HOT} w={1.6} dash="5 4" />
      <Turn o={g4.o} r={50} a1={t} a2={t + 60} c={HOT} w={2.6} />
      <Arw a={g4.o} b={w} c={HOT} w={2.8} />
      <Tick a={g4.o} b={z} />
      <Tick a={g4.o} b={h} />
      <Tick a={h} b={w} />
      <Dot p={h} c={HOT} />
      <T p={[z[0] + 6, z[1] - 9]} s="5√3 ＋ 7i" />
      <Lab o={g4.o} r={69} a={66} s="60°" c={HOT} bold />
      <T p={[g4.o[0] + 14, at(g4, 0, 17)[1] + 5]} s="2 倍" c={HOT} bold anchor="start" />
      <T p={[k[0] - 8, at(g4, 0, 11)[1] + 5]} s="22" c={HOT} bold size={17} anchor="end" />
      <T p={[w[0] - 9, w[1] + 5]} s="−2√3 ＋ 22i" anchor="end" />
    </Fig>
  );
}

/* ---- step5：4 + 8i を、−7 + 3i を中心に 90° ---- */
const g5: Plane = { o: [198, 200], s: 12.4, x: [-14.6, 12.4], y: [-1.2, 15] };
const C5 = at(g5, -7, 3);
const Z5 = at(g5, 4, 8);
const W5 = at(g5, -12, 14);
const t5 = ang(C5, Z5);
function S5() {
  return (
    <Fig h={250} label="点 4 足す 8i を、点 マイナス 7 足す 3i を中心に 90° 回転した先。行き先の実部はたずねている" caption="中心は原点ではない。行き先の実部は？">
      <CAxes g={g5} />
      <Arw a={C5} b={Z5} w={2.2} />
      <L a={C5} b={W5} c={ACC} w={1.6} dash="5 4" />
      <Turn o={C5} r={46} a1={t5} a2={t5 + 90} c={ACC} w={1.8} />
      <Dot p={C5} />
      <Hole p={W5} />
      <T p={[C5[0], C5[1] + 19]} s="中心 −7 ＋ 3i" />
      <T p={[Z5[0] + 8, Z5[1] - 8]} s="4 ＋ 8i" />
      <Lab o={C5} r={64} a={66} s="90°" c={ACC} />
      <Q p={[W5[0] + 14, W5[1] + 2]} />
    </Fig>
  );
}
function H5() {
  const p = at(g5, 11, 5);
  const q = at(g5, -5, 11);
  const k: Pt = [W5[0], g5.o[1]];
  return (
    <Fig h={250} label="中心から点への矢印 11 足す 5i を原点へずらし、90° 回して マイナス 5 足す 11i にする。それを中心へもどすと、行き先は マイナス 12 足す 14i" caption="原点へずらして回し、中心へもどす">
      <CAxes g={g5} />
      <Arw a={C5} b={Z5} w={2.2} />
      <Arw a={g5.o} b={p} c={ACC} w={2} dash="6 4" />
      <Arw a={g5.o} b={q} c={ACC} w={2} dash="6 4" />
      <Turn o={g5.o} r={40} a1={t5} a2={t5 + 90} c={ACC} w={1.8} />
      <L a={W5} b={k} c={MUTED} w={1.2} dash="4 4" />
      <Arw a={C5} b={W5} c={HOT} w={3} />
      <Dot p={C5} />
      <T p={[C5[0] + 4, C5[1] + 19]} s="中心 −7 ＋ 3i" size={13} />
      <T p={[Z5[0] + 8, Z5[1] - 8]} s="4 ＋ 8i" />
      <T p={[p[0] - 4, p[1] - 9]} s="11 ＋ 5i" c={ACC} size={13} />
      <T p={[q[0] + 4, q[1] - 7]} s="−5 ＋ 11i" c={ACC} size={13} />
      <Lab o={g5.o} r={56} a={62} s="90°" c={ACC} size={13} />
      <T p={[W5[0] + 9, W5[1] + 5]} s="−12 ＋ 14i" c={HOT} anchor="start" />
      <T p={[k[0] + 2, k[1] + 20]} s="−12" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step6：14 + 3i を、−5 + 6i を中心に 270° ---- */
const g6: Plane = { o: [148, 112], s: 8.4, x: [-14, 24.6], y: [-15.4, 11.4] };
const C6 = at(g6, -5, 6);
const Z6 = at(g6, 14, 3);
const W6 = at(g6, -8, -13);
const t6 = ang(C6, Z6);
function S6() {
  return (
    <Fig h={272} label="点 14 足す 3i を、点 マイナス 5 足す 6i を中心に 270° 回転した先。行き先の虚部はたずねている" caption="270° 回った先の、虚部は？">
      <CAxes g={g6} />
      <Arw a={C6} b={Z6} w={2.2} />
      <L a={C6} b={W6} c={ACC} w={1.6} dash="5 4" />
      <Turn o={C6} r={30} a1={t6} a2={t6 + 270} c={ACC} w={1.8} />
      <Dot p={C6} />
      <Hole p={W6} />
      <T p={[C6[0] - 36, C6[1] - 36]} s="中心 −5 ＋ 6i" size={13} />
      <T p={[Z6[0] + 8, Z6[1] + 2]} s="14 ＋ 3i" anchor="start" />
      <T p={[C6[0] - 34, C6[1] + 14]} s="270°" c={ACC} anchor="end" />
      <Q p={[W6[0] - 14, W6[1] + 5]} />
    </Fig>
  );
}
function H6() {
  const kz = at(g6, 14, 6);
  const kw = at(g6, -5, -13);
  return (
    <Fig h={272} label="中心から点への矢印は、横 19、縦 マイナス 3。270° 回すと、横 マイナス 3、縦 マイナス 19 の矢印になる。中心の虚部 6 から 19 下がって マイナス 13" caption="横 19 の矢印が、下向き 19 の矢印に">
      <CAxes g={g6} />
      <L a={C6} b={kz} dash="4 4" w={1.4} />
      <L a={kz} b={Z6} dash="4 4" w={1.4} />
      <Arw a={C6} b={Z6} w={2.2} />
      <L a={C6} b={kw} c={HOT} dash="5 4" w={1.6} />
      <L a={kw} b={W6} c={HOT} dash="5 4" w={1.6} />
      <Turn o={C6} r={30} a1={t6} a2={t6 + 270} c={HOT} w={2.2} />
      <Arw a={C6} b={W6} c={HOT} w={2.8} />
      <Dot p={C6} />
      <T p={[C6[0] - 36, C6[1] - 36]} s="中心 −5 ＋ 6i" size={13} />
      <T p={[Z6[0] + 8, Z6[1] + 8]} s="14 ＋ 3i" anchor="start" />
      <T p={[C6[0] - 34, C6[1] + 14]} s="270°" c={HOT} anchor="end" />
      <T p={[at(g6, 7, 6)[0], kz[1] - 6]} s="19" />
      <T p={[kz[0] + 8, mid(kz, Z6)[1] + 1]} s="−3" anchor="start" size={13} />
      <T p={[kw[0] + 7, at(g6, 0, -6.4)[1]]} s="−19" c={HOT} anchor="start" />
      <T p={[mid(kw, W6)[0] + 2, kw[1] + 16]} s="−3" c={HOT} size={13} />
      <L a={kw} b={at(g6, 0, -13)} c={MUTED} w={1.2} dash="4 4" />
      <T p={[g6.o[0] + 8, kw[1] + 5]} s="6 − 19 ＝ −13" c={HOT} bold size={16} anchor="start" />
    </Fig>
  );
}

/* ---- step7：回転角を求める ---- */
const g7: Plane = { o: [54, 204], s: 23, x: [-1.2, 12.6], y: [-0.8, 8.4] };
const C7 = at(g7, 6, 5);
const Z7 = at(g7, 10, 5);
const W7 = at(g7, 4, 5 - 2 * Math.sqrt(3));
function S7() {
  return (
    <Fig h={250} label="点 6 足す 5i を中心に、点 10 足す 5i を左回りに回転したところ、4 足す 5 マイナス 2√3 i に移った。回転角はたずねている" caption="何度回った？">
      <CAxes g={g7} />
      <Arw a={C7} b={Z7} w={2.2} />
      <Arw a={C7} b={W7} w={2.2} />
      <Turn o={C7} r={32} a1={0} a2={240} c={ACC} w={2} />
      <Dot p={C7} />
      <T p={[C7[0] + 6, C7[1] + 21]} s="中心 6 ＋ 5i" anchor="start" size={13} />
      <T p={[Z7[0] + 4, Z7[1] - 10]} s="10 ＋ 5i" />
      <T p={[W7[0] + 9, W7[1] + 6]} s="4 ＋（5 − 2√3）i" anchor="start" />
      <Q p={[C7[0] - 22, C7[1] - 36]} s="θ ?" />
    </Fig>
  );
}
function H7() {
  const k = at(g7, 4, 5);
  return (
    <Fig h={250} label="中心から出る 2 本の矢印。もとは右へ 4。行き先は左へ 2、下へ 2√3 で、長さはやはり 4。180° とあと 60° で 240°" caption="長さは 4 のまま、180° と 60° 回った">
      <CAxes g={g7} />
      <L a={C7} b={k} dash="5 4" w={1.4} />
      <L a={k} b={W7} dash="5 4" w={1.4} />
      <Sq v={k} p={C7} q={W7} />
      <Arw a={C7} b={Z7} w={2.2} />
      <Arw a={C7} b={W7} w={2.2} />
      <Turn o={C7} r={32} a1={0} a2={240} c={HOT} w={2.8} />
      <Dot p={C7} />
      <T p={[mid(C7, Z7)[0] + 14, C7[1] - 7]} s="4" />
      <T p={[mid(C7, W7)[0] + 12, mid(C7, W7)[1] + 12]} s="4" />
      <T p={[k[0] - 7, mid(k, W7)[1] + 5]} s="−2√3" anchor="end" />
      <T p={[k[0] - 3, k[1] - 7]} s="−2" anchor="end" />
      <T p={[C7[0] + 6, C7[1] + 21]} s="中心 6 ＋ 5i" anchor="start" size={13} />
      <Lab o={C7} r={54} a={74} s="240°" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step8：正三角形の第 3 頂点 ---- */
const g8: Plane = { o: [76, 182], s: 13.6, x: [-1.6, 16.5], y: [-3, 13.4] };
function H8() {
  const a = at(g8, 3, 5);
  const b = at(g8, 11, 5);
  const c = at(g8, 7, 5 + 4 * Math.sqrt(3));
  const d = at(g8, 7, 5 - 4 * Math.sqrt(3));
  const m = at(g8, 7, 5);
  return (
    <Fig h={254} label="A を中心に B を 60° 回すと C。AB は 8 で、C は AB より 4√3 だけ上。マイナス 60° 回すと、反対側の C′" caption="A を中心に、B を 60° 回す">
      <CAxes g={g8} />
      <L a={a} b={d} c={MUTED} w={1.4} dash="5 4" />
      <L a={b} b={d} c={MUTED} w={1.4} dash="5 4" />
      <L a={b} b={c} w={1.8} />
      <Arw a={a} b={b} w={2.2} />
      <Arw a={a} b={c} c={HOT} w={2.8} />
      <L a={c} b={m} c={HOT} w={1.6} dash="5 4" />
      <Sq v={m} p={c} q={b} />
      <Turn o={a} r={26} a1={0} a2={60} c={HOT} w={2.2} />
      <T p={[a[0] - 7, a[1] + 5]} s="A" anchor="end" />
      <T p={[b[0] + 8, b[1] + 5]} s="B" anchor="start" />
      <T p={[c[0], c[1] - 8]} s="C" c={HOT} bold />
      <T p={[d[0] + 10, d[1] + 9]} s="C′" anchor="start" />
      <T p={[mid(a, m)[0] + 10, a[1] + 17]} s="8" />
      <T p={[mid(a, c)[0] - 9, mid(a, c)[1] - 5]} s="8" c={HOT} />
      <Lab o={a} r={40} a={26} s="60°" c={HOT} size={12} />
      <T p={[m[0] + 5, mid(c, m)[1] + 18]} s="4√3" c={HOT} size={13} anchor="start" />
      <T p={[c[0] + 26, c[1] + 6]} s="虚部 5 ＋ 4√3" c={HOT} bold size={16} anchor="start" />
      <T p={[b[0] + 24, b[1] + 5]} s="（虚部 5）" anchor="start" size={13} />
    </Fig>
  );
}

/* ---- step9：正方形の残りの頂点 ---- */
const g9: Plane = { o: [56, 230], s: 9.6, x: [-2.4, 27], y: [-1.2, 23.4] };
const A9 = at(g9, 2, 7);
const C9 = at(g9, 20, 17);
const B9 = at(g9, 6, 21);
const D9 = at(g9, 16, 3);
function S9() {
  return (
    <Fig h={272} label="2 足す 7i と 20 足す 17i を対角線の両端とする正方形。残りの頂点のうち上にある方の虚部はたずねている" caption="上の頂点の虚部は？">
      <CAxes g={g9} />
      <polygon points={poly(A9, D9, C9, B9)} fill="none" stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 4" />
      <L a={A9} b={C9} w={2.2} />
      <Dot p={A9} />
      <Dot p={C9} />
      <Hole p={B9} />
      <T p={[A9[0] + 14, A9[1] + 22]} s="2 ＋ 7i" />
      <T p={[C9[0] + 9, C9[1] + 5]} s="20 ＋ 17i" anchor="start" />
      <Q p={[B9[0] + 4, B9[1] - 10]} />
    </Fig>
  );
}
function H9() {
  const k = at(g9, 6, 7);
  const t = ang(A9, C9);
  return (
    <Fig h={272} label="A を中心に、対角線 AC を 45° 回して √2 分の 1 に縮めると辺 AB。A から横に 4、縦に 14 進んだ B は 6 足す 21i" caption="対角線を 45° 回して、1/√2 倍に縮める">
      <CAxes g={g9} />
      <polygon points={poly(A9, D9, C9, B9)} fill={FILL} stroke={INK} strokeWidth={1.4} />
      <Arw a={A9} b={C9} w={2.2} />
      <L a={A9} b={k} c={HOT} w={1.6} dash="5 4" />
      <L a={k} b={B9} c={HOT} w={1.6} dash="5 4" />
      <Arw a={A9} b={B9} c={HOT} w={3} />
      <Turn o={A9} r={46} a1={t} a2={t + 45} c={HOT} w={2.2} />
      <T p={[A9[0] - 12, A9[1] + 34]} s="A（2 ＋ 7i）" anchor="start" size={13} />
      <T p={[C9[0] + 9, C9[1] + 5]} s="C（20 ＋ 17i）" anchor="start" size={13} />
      <T p={[B9[0] + 2, B9[1] - 10]} s="B（6 ＋ 21i）" c={HOT} bold size={15} anchor="start" />
      <T p={[D9[0] + 9, D9[1] + 9]} s="D（16 ＋ 3i）" anchor="start" size={13} />
      <Lab o={A9} r={75} a={42} s="45°" c={HOT} size={13} bold />
      <T p={[k[0] + 6, at(g9, 0, 15.5)[1]]} s="14" c={HOT} anchor="start" />
      <T p={[k[0] + 5, k[1] + 5]} s="4" c={HOT} anchor="start" />
    </Fig>
  );
}

/* ---- step10：1 → 5 + 4i のとき、3 − 6i は？ ---- */
const s10: Plane = { o: [104, 116], s: 17, x: [-2.6, 11], y: [-7, 5.8] };
function S10() {
  const one = at(s10, 1, 0);
  const c = at(s10, 5, 4);
  const z = at(s10, 3, -6);
  return (
    <Fig h={262} label="原点を中心とする拡大と回転で、点 1 が 5 足す 4i に移る。同じ変換で、3 マイナス 6i の行き先はたずねている" caption="同じ動きで、3 − 6i はどこへ？">
      <CAxes g={s10} />
      <L a={s10.o} b={c} c={ACC} w={1.4} dash="5 4" />
      <L a={s10.o} b={z} w={1.6} />
      <L a={s10.o} b={one} w={2.6} />
      <Dot p={one} />
      <Dot p={c} c={ACC} />
      <Dot p={z} />
      <T p={[one[0] + 1, one[1] + 17]} s="1" />
      <T p={[c[0] + 8, c[1] - 2]} s="5 ＋ 4i（1 の行き先）" c={ACC} anchor="start" />
      <T p={[z[0] + 9, z[1] + 5]} s="3 − 6i　→　" anchor="start" />
      <Q p={[z[0] + 106, z[1] + 6]} />
    </Fig>
  );
}
const g10: Plane = { o: [40, 66], s: 7.2, x: [-3, 42.6], y: [-20.6, 7.6] };
function H10() {
  const o = g10.o;
  const one = at(g10, 1, 0);
  const c = at(g10, 5, 4);
  const z = at(g10, 3, -6);
  const w = at(g10, 39, -18);
  const k: Pt = [w[0], o[1]];
  return (
    <Fig h={246} label="O、1、z の小さい三角形を、拡大して回すと、O、c、cz の大きい三角形に重なる。z の行き先 cz は 39 マイナス 18i" caption="小さい三角形を、形を保って拡大し、回す">
      <polygon points={poly(o, c, w)} fill={FILL} stroke="none" />
      <CAxes g={g10} />
      <polygon points={poly(o, one, z)} fill={INK} fillOpacity={0.25} stroke={INK} strokeWidth={1.6} />
      <polygon points={poly(o, c, w)} fill="none" stroke={HOT} strokeWidth={2.2} />
      <L a={w} b={k} c={MUTED} w={1.2} dash="4 4" />
      <Dot p={one} />
      <Dot p={z} />
      <Dot p={c} c={HOT} />
      <Dot p={w} c={HOT} />
      <T p={[one[0] + 10, one[1] - 5]} s="1" anchor="start" size={13} />
      <T p={[c[0] + 7, c[1] - 6]} s="c ＝ 5 ＋ 4i" c={HOT} anchor="start" />
      <T p={[z[0] - 6, z[1] + 18]} s="z ＝ 3 − 6i" anchor="start" />
      <T p={[w[0] - 2, w[1] + 20]} s="cz ＝ 39 − 18i" c={HOT} anchor="end" />
      <T p={[k[0] - 16, k[1] - 9]} s="39" c={HOT} bold size={17} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cpx_rotate_01_1>>": S1,
  "<<HGS_math3_cpx_rotate_01_5>>": S5,
  "<<HGS_math3_cpx_rotate_01_6>>": S6,
  "<<HGS_math3_cpx_rotate_01_7>>": S7,
  "<<HGS_math3_cpx_rotate_01_9>>": S9,
  "<<HGS_math3_cpx_rotate_01_10>>": S10,
  "<<HGH_math3_cpx_rotate_01_1>>": H1,
  "<<HGH_math3_cpx_rotate_01_2>>": H2,
  "<<HGH_math3_cpx_rotate_01_3>>": H3,
  "<<HGH_math3_cpx_rotate_01_4>>": H4,
  "<<HGH_math3_cpx_rotate_01_5>>": H5,
  "<<HGH_math3_cpx_rotate_01_6>>": H6,
  "<<HGH_math3_cpx_rotate_01_7>>": H7,
  "<<HGH_math3_cpx_rotate_01_8>>": H8,
  "<<HGH_math3_cpx_rotate_01_9>>": H9,
  "<<HGH_math3_cpx_rotate_01_10>>": H10,
};
