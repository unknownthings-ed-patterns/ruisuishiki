/** 高校・ベクトル 系列12「空間座標」：問題の図（HGS）とヒント3の図（HGH）。
 *  座標軸は x が手前左、y が右、z が上。どの点も問題の座標を同じ式で落とす（見る向きは、図形がつぶれないように問題ごとに少し変える）。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, pol, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ar, Ax3, HID, HOTFILL, Sq3, X, mid, off, view } from "./high_vec_space";
import type { V3 } from "./high_vec_space";

type View = ReturnType<typeof view>;
const on = (pr: View) => (v: V3) => pr(v[0], v[1], v[2]);

/* ---------- step1・2：P(−2, −3, 4)、Q(2, 1, −3) ---------- */

const V1 = view([196, 142], 23);
const P: Pt = V1(-2, -3, 4), Q: Pt = V1(2, 1, -3);
const E1: Pt = V1(2, -3, 4), E2: Pt = V1(2, 1, 4);
function PQ({ c, w = 2.2 }: { c: string; w?: number }) {
  return (
    <g>
      <Ar a={P} b={Q} c={c} w={w} />
      <Dot p={P} />
      <Dot p={Q} />
      <T p={off(P, -6, -9)} s="P（−2, −3, 4）" size={13} />
      <T p={off(Q, 10, 7)} s="Q（2, 1, −3）" size={13} anchor="start" />
    </g>
  );
}
const Axes1 = () => <Ax3 pr={V1} x={[-2, 4]} y={[-3, 5]} z={[-1, 5]} o={[22, 18]} />;
function S1() {
  return (
    <Fig h={264} label="座標空間の x 軸、y 軸、z 軸と、点 P（−2, −3, 4）から点 Q（2, 1, −3）へ向かう矢印" caption="z の向きに、どれだけ動いた？">
      <Axes1 />
      <PQ c={ACC} />
    </Fig>
  );
}
function H1() {
  return (
    <Fig h={264} label="P から Q への動きを 3 つの向きに分けた図。x の向きに 4、y の向きに 4、z の向きには高さ 4 から マイナス 3 まで 7 下がるので、z 成分は マイナス 7" caption="高さ 4 から −3 へ。7 だけ下がる">
      <Axes1 />
      <PQ c={INK} w={1.8} />
      <Ar a={P} b={E1} c={ACC} w={1.6} s={7} />
      <Ar a={E1} b={E2} c={ACC} w={1.6} s={7} />
      <Ar a={E2} b={Q} c={HOT} w={3} />
      <T p={off(mid(P, E1), -9, 1)} s="4" c={ACC} size={13} />
      <T p={off(mid(E1, E2), -10, 15)} s="4" c={ACC} size={13} />
      <T p={off(mid(E2, Q), 18, 34)} s="−7" c={HOT} size={17} bold />
      <T p={off(E2, 12, 4)} s="高さ 4" c={HOT} size={12} anchor="start" />
      <T p={off(Q, 10, -9)} s="高さ −3" c={HOT} size={12} anchor="start" />
    </Fig>
  );
}
function S2() {
  return (
    <Fig h={264} label="座標空間の点 P（−2, −3, 4）から点 Q（2, 1, −3）へ向かう矢印。長さをたずねている" caption="矢印 PQ の長さは？">
      <Axes1 />
      <PQ c={ACC} />
      <T p={off(mid(P, Q), -12, 8)} s="?" c={ACC} size={16} bold />
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={264} label="P から x の向きに 4、y の向きに 4 進んだ所までの長さは √32。そこから z の向きに 7 下がると Q。直角三角形が 2 つ重なり、PQ の長さは 9" caption="三平方の定理を 2 回。32 ＋ 49 ＝ 81">
      <polygon points={poly(P, E1, E2)} fill={FILL} />
      <polygon points={poly(P, E2, Q)} fill={HOTFILL} />
      <L a={P} b={E1} w={1.6} />
      <L a={E1} b={E2} w={1.6} />
      <L a={E2} b={Q} w={1.6} />
      <L a={P} b={E2} c={HOT} w={2.4} dash="6 3" />
      <PQ c={HOT} w={2.8} />
      <Sq3 pr={on(V1)} v={[2, -3, 4]} p={[-2, -3, 4]} q={[2, 1, 4]} k={0.55} />
      <Sq3 pr={on(V1)} v={[2, 1, 4]} p={[-2, -3, 4]} q={[2, 1, -3]} k={0.5} />
      <T p={off(mid(P, E1), -9, 1)} s="4" size={14} />
      <T p={off(mid(E1, E2), -8, 17)} s="4" size={14} />
      <T p={off(mid(E2, Q), 12, 5)} s="7" size={14} />
      <T p={off(mid(P, E2), 14, -7)} s="√32" c={HOT} size={14} />
      <T p={off(mid(P, Q), -14, 14)} s="9" c={HOT} size={17} bold />
      <T p={[222, 126]} s="1 回目 4² ＋ 4² ＝ 32" size={12} anchor="start" />
      <T p={[222, 146]} s="2 回目 32 ＋ 7² ＝ 81" size={12} anchor="start" />
    </Fig>
  );
}

/* ---------- step3：x 成分 11、z 成分 −2、大きさ 15 ---------- */

function H3() {
  const pr = view([112, 42], 18);
  const o = pr(0, 0, 0), a = pr(11, 0, 0), b = pr(11, 10, 0), c = pr(11, 10, -2);
  return (
    <Fig h={252} label="原点から x の向きに 11、y の向きに 10、z の向きに マイナス 2 進んだ所までの長さが 15。y 成分だけが分かっていなかった" caption="残った 1 本が y。11² ＋ y² ＋ 2² ＝ 15²">
      <Ax3 pr={pr} x={[0, 13]} y={[0, 12]} z={[0, 1.6]} o={[-12, 4]} />
      <L a={pr(0, 10, 0)} b={b} c={MUTED} dash={HID} w={1.1} />
      <L a={o} b={a} w={2} />
      <Ar a={a} b={b} c={HOT} w={3} />
      <L a={b} b={c} w={2} />
      <Ar a={o} b={c} w={2.2} />
      <T p={off(mid(o, a), -14, 2)} s="11" />
      <T p={off(mid(a, b), -14, 20)} s="y ＝ 10" c={HOT} size={16} bold />
      <T p={off(mid(b, c), 15, 5)} s="−2" />
      <T p={off(mid(o, c), 14, -5)} s="15" />
    </Fig>
  );
}

/* ---------- step5：A(−1, 3, 2)、B(0, 2, 4)、C(1, 4, 3) ---------- */

const V5 = view([92, 96], 26, 35, 45);
function Tri5({ pr, c = FILL }: { pr: View; c?: string }) {
  const a = pr(-1, 3, 2), b = pr(0, 2, 4), d = pr(1, 4, 3);
  return (
    <g>
      <polygon points={poly(a, b, d)} fill={c} stroke={INK} strokeWidth="1.4" />
      <Ar a={a} b={b} c={ACC} w={2} />
      <Ar a={a} b={d} c={ACC} w={2} />
      {[a, b, d].map((p, i) => <Dot key={i} p={p} />)}
    </g>
  );
}
function S5() {
  const pr = view([96, 132], 34, 35, 45);
  return (
    <Fig h={232} label="座標空間の 3 点 A（−1, 3, 2）、B（0, 2, 4）、C（1, 4, 3）と、A から B、A から C への矢印" caption="∠BAC は何度？">
      <Ax3 pr={pr} x={[0, 2.6]} y={[0, 5]} z={[0, 4.2]} o={[-13, -1]} />
      <Tri5 pr={pr} />
      <T p={off(pr(-1, 3, 2), 9, -4)} s="A（−1, 3, 2）" size={13} anchor="start" />
      <T p={off(pr(0, 2, 4), 4, -10)} s="B（0, 2, 4）" size={13} />
      <T p={off(pr(1, 4, 3), 10, 7)} s="C（1, 4, 3）" size={13} anchor="start" />
    </Fig>
  );
}
function H5() {
  const s = 110;
  const a: Pt = [212, 188];
  const b = pol(a, s, 60), c = pol(a, s, 0);
  return (
    <Fig h={232} label="三角形 ABC を正面から見た図。AB も AC も BC も √6 の正三角形で、角 BAC は 60 度" caption="3 辺とも √6。正三角形だから 60°">
      <Ax3 pr={V5} x={[0, 2.6]} y={[0, 4.4]} z={[0, 3]} o={[-13, -1]} />
      <Tri5 pr={V5} c={HOTFILL} />
      <T p={off(V5(-1, 3, 2), 10, 0)} s="A" size={13} />
      <T p={off(V5(0, 2, 4), 0, -8)} s="B" size={13} />
      <T p={off(V5(1, 4, 3), 10, 8)} s="C" size={13} />
      <T p={[16, 176]} s="色の三角形を" size={13} c={MUTED} anchor="start" />
      <T p={[16, 194]} s="正面から見ると →" size={13} c={MUTED} anchor="start" />
      <polygon points={poly(a, b, c)} fill={HOTFILL} stroke={INK} strokeWidth="1.6" />
      <Ar a={a} b={b} c={ACC} w={2.2} />
      <Ar a={a} b={c} c={ACC} w={2.2} />
      <Arc o={a} r={22} a1={0} a2={60} c={HOT} w={2} />
      <T p={off(a, 42, -15)} s="60°" c={HOT} size={16} bold />
      <T p={off(a, -9, 10)} s="A" />
      <T p={off(b, 0, -8)} s="B" />
      <T p={off(c, 10, 8)} s="C" />
      <T p={off(mid(a, b), -14, -3)} s="√6" />
      <T p={off(mid(b, c), 16, -3)} s="√6" c={HOT} />
      <T p={off(mid(a, c), 0, 17)} s="√6" />
    </Fig>
  );
}

/* ---------- step6：A(−3, 3, 1)、B(1, 4, 2)、C(3, −2, 3) ---------- */

const V6 = view([150, 114], 27, 15, 45);
const [A6, B6, C6] = [V6(-3, 3, 1), V6(1, 4, 2), V6(3, -2, 3)];
const Tri6 = ({ c = FILL }: { c?: string }) => (
  <g>
    <polygon points={poly(A6, B6, C6)} fill={c} stroke={INK} strokeWidth="1.8" />
    <Dot p={A6} />
    <Dot p={B6} />
    <Dot p={C6} />
    <T p={off(A6, 2, -9)} s="A（−3, 3, 1）" size={13} />
    <T p={off(B6, 9, 5)} s="B（1, 4, 2）" size={13} anchor="start" />
    <T p={off(C6, -4, -10)} s="C（3, −2, 3）" size={13} />
  </g>
);
function S6() {
  return (
    <Fig h={242} label="座標空間の 3 点 A（−3, 3, 1）、B（1, 4, 2）、C（3, −2, 3）を頂点とする三角形。どの座標平面とも平行でない" caption="どの座標平面とも平行でない三角形。面積は？">
      <Ax3 pr={V6} x={[-3, 4]} y={[-2, 5]} z={[0, 3.6]} o={[11, 14]} />
      <Tri6 />
      <T p={off(mid(mid(A6, B6), C6, 1 / 3), 12, 5)} s="?" c={ACC} size={16} bold />
    </Fig>
  );
}
function H6() {
  const [a, b, c] = [V6(-3, 3, 0), V6(1, 4, 0), V6(3, -2, 0)];
  return (
    <Fig h={262} label="三角形 ABC を xy 平面に真下へ落とした影。x 成分と y 成分だけの式が測っているのは影の面積 13 で、三角形 ABC の面積は 2 分の 27" caption="x、y だけの式が測るのは、影のほう">
      <Ax3 pr={V6} x={[-3, 4]} y={[-2, 5]} z={[0, 3.6]} o={[-12, 13]} />
      <polygon points={poly(a, b, c)} fill={HOTFILL} stroke={HOT} strokeWidth="1.8" strokeDasharray="6 3" />
      <L a={A6} b={a} c={HOT} dash={HID} w={1.2} />
      <L a={B6} b={b} c={HOT} dash={HID} w={1.2} />
      <L a={C6} b={c} c={HOT} dash={HID} w={1.2} />
      <Tri6 />
      <T p={[348, 226]} s="影（xy 平面）の面積 13" c={HOT} size={13} anchor="end" />
      <T p={[14, 26]} s="△ABC の面積 27/2" size={15} bold c={HOT} anchor="start" />
    </Fig>
  );
}

/* ---------- step7：a = (3, 2, −4)、b = (5, −4, c) が垂直 ---------- */

function H7() {
  const pr = view([212, 82], 26);
  const o = pr(0, 0, 0), a = pr(3, 2, -4), b = pr(5, -4, 7 / 4);
  return (
    <Fig h={252} label="原点から出る矢印 a と b。b の先は x が 5、y が マイナス 4 の縦の線の上を動き、高さが 4 分の 7 のときだけ a と b が直角になる" caption="c は高さ。ちょうど直角になる高さは 1 つ">
      <Ax3 pr={pr} x={[0, 4]} y={[-1, 3.6]} z={[-1, 2.6]} o={[12, 13]} />
      <L a={pr(5, -4, -1.6)} b={pr(5, -4, 3.4)} c={HOT} w={1.6} dash="6 3" />
      <Ar a={o} b={a} w={2.4} />
      <Ar a={o} b={b} c={HOT} w={2.8} />
      <Sq3 pr={on(pr)} v={[0, 0, 0]} p={[3, 2, -4]} q={[5, -4, 7 / 4]} k={0.75} c={HOT} w={1.6} />
      <L a={off(pr(5, -4, 0), -5, 0)} b={off(pr(5, -4, 0), 5, 0)} c={HOT} w={1.6} />
      <Dot p={b} c={HOT} />
      <T p={off(pr(5, -4, 0), -10, 5)} s="0" c={HOT} size={12} anchor="end" />
      <T p={off(b, -10, 4)} s="7/4" c={HOT} size={16} bold anchor="end" />
      <X p={off(mid(o, b), 6, -12)} s="*b* ＝（5, −4, c）" c={HOT} size={13} />
      <X p={off(a, 11, 0)} anchor="start" s="*a* ＝（3, 2, −4）" size={13} />
    </Fig>
  );
}

/* ---------- step8：a = (3, 2, −4) と平行な c = (x, −5, 10) ---------- */

function H8() {
  const pr = view([176, 180], 12);
  const o = pr(0, 0, 0), a = pr(3, 2, -4), c = pr(-7.5, -5, 10);
  return (
    <Fig h={272} label="原点から出る矢印 a と、反対の向きに 2 分の 5 倍した矢印 c。2 本は同じ直線の上にあり、c は マイナス 2 分の 5 倍の a" caption="反対の向きに 5/2 倍。k ＝ −5/2">
      <Ax3 pr={pr} x={[-7, 7]} y={[-6, 8]} z={[-3, 11]} o={[13, 14]} />
      <Ar a={o} b={c} c={HOT} w={2.8} />
      <Ar a={o} b={a} w={2.6} />
      {[1, 2].map((k) => <Dot key={k} p={pr(-3 * k, -2 * k, 4 * k)} c={HOT} />)}
      <X p={off(a, 11, 2)} s="*a* ＝（3, 2, −4）" size={13} anchor="start" />
      <X p={off(c, -4, -10)} s="*c* ＝（x, −5, 10）" c={HOT} size={13} />
      <X p={[210, 96]} s="*c* ＝ −5/2 *a*" c={HOT} size={15} bold anchor="start" />
      <X p={[210, 118]} s="x ＝ −15/2" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step9：p = (4, −3, 12) と、xy 平面の影 q = (4, −3, 0) ---------- */

const V9 = view([186, 176], 14.5);
const [O9, P9, Q9] = [V9(0, 0, 0), V9(4, -3, 12), V9(4, -3, 0)];
const Axes9 = () => <Ax3 pr={V9} x={[0, 7]} y={[-4, 8]} z={[0, 11]} o={[11, 14]} />;
function S9() {
  return (
    <Fig h={252} label="原点から出る矢印 p（4, −3, 12）と、真上からの光で xy 平面に落ちた影の矢印 q（4, −3, 0）" caption="p と、その影 q のなす角 θ は？">
      <Axes9 />
      <L a={P9} b={Q9} c={MUTED} dash={HID} w={1.3} />
      <Ar a={O9} b={P9} w={2.2} />
      <Ar a={O9} b={Q9} c={ACC} w={2.4} />
      <X p={off(P9, -22, -9)} s="*p* ＝（4, −3, 12）" size={13} />
      <X p={off(Q9, 6, 18)} s="*q* ＝（4, −3, 0）" size={13} c={ACC} anchor="end" />
      <T p={off(O9, -15, -11)} s="θ" size={14} />
    </Fig>
  );
}
/** 3 点 O、q の先、p の先がつくる直角三角形を、正面から見た形。5・12・13。 */
function H9() {
  const u = 14.5;
  const o: Pt = [322, 206], q: Pt = [o[0] - 5 * u, o[1]], p: Pt = [q[0], o[1] - 12 * u];
  const f = view([128, 176], 13);
  const [a, b, c] = [f(0, 0, 0), f(4, -3, 12), f(4, -3, 0)];
  return (
    <Fig h={252} label="p、影 q、真下へのへだたりでできる直角三角形を正面から見た図。q の長さは 5、高さは 12、p の長さは 13 なので、cos θ は 13 分の 5" caption="直角三角形の「底辺 ÷ 斜辺」が cos θ">
      <polygon points={poly(a, b, c)} fill={HOTFILL} />
      <Ax3 pr={f} x={[0, 6]} y={[-2, 5]} z={[0, 11]} o={[11, 14]} />
      <L a={b} b={c} c={MUTED} dash={HID} w={1.3} />
      <Ar a={a} b={b} w={2} />
      <Ar a={a} b={c} c={HOT} w={2.6} />
      <X p={off(b, -10, 2)} s="*p*" />
      <X p={off(c, -2, 17)} s="*q*" c={HOT} />
      <T p={[142, 62]} s="正面から" size={13} c={MUTED} anchor="start" />
      <T p={[142, 80]} s="見ると →" size={13} c={MUTED} anchor="start" />
      <X p={[242, 128]} s="cos θ ＝ 5/13" c={HOT} size={14} bold anchor="end" />
      <polygon points={poly(o, q, p)} fill={HOTFILL} stroke={INK} strokeWidth="1.4" />
      <Ar a={o} b={p} w={2} />
      <Ar a={o} b={q} c={HOT} w={3} />
      <Sq v={q} p={o} q={p} />
      <Arc o={o} r={20} a1={180 - (Math.atan2(12, 5) * 180) / Math.PI} a2={180} c={HOT} w={1.8} />
      <T p={off(o, -26 * Math.cos(rad(34)) - 6, -15)} s="θ" c={HOT} size={14} bold />
      <T p={off(mid(o, p), 14, 0)} s="13" size={15} />
      <T p={off(mid(q, p), -12, 34)} s="12" size={15} />
      <T p={off(mid(o, q), 0, 18)} s="5" c={HOT} size={16} bold />
    </Fig>
  );
}

/* ---------- step10：D(x, −3, −5)、E(−3, 2, 5)、F(3, −2, −3) ---------- */

const V10 = view([186, 112], 15.5);
const [D10, E10, F10] = [V10(4.5, -3, -5), V10(-3, 2, 5), V10(3, -2, -3)];
const Axes10 = () => <Ax3 pr={V10} x={[-3, 3]} y={[-3, 8]} z={[-4, 5.6]} o={[12, 14]} xl={[8, 9]} />;
function Pts10({ x }: { x: string }) {
  return (
    <g>
      <Dot p={D10} c={ACC} />
      <Dot p={E10} />
      <Dot p={F10} />
      <T p={off(E10, 10, 2)} s="E（−3, 2, 5）" size={13} anchor="start" />
      <T p={off(F10, 11, 9)} s="F（3, −2, −3）" size={13} anchor="start" />
      <T p={off(D10, 10, 12)} s={`D（${x}, −3, −5）`} size={13} anchor="start" />
    </g>
  );
}
function S10() {
  return (
    <Fig h={262} label="座標空間の 3 点 D（x, −3, −5）、E（−3, 2, 5）、F（3, −2, −3）が同じ直線の上にある" caption="一直線に並ぶとき、D の x 座標は？">
      <Axes10 />
      <L a={mid(E10, D10, -0.06)} b={mid(E10, D10, 1.08)} w={1.6} />
      <Pts10 x="x" />
    </Fig>
  );
}
function H10() {
  const g = (p: Pt): Pt => off(p, -9, -6);
  return (
    <Fig h={262} label="E から D への矢印は、E から F への矢印の 4 分の 5 倍。D は線分 EF の外、F の向こう側にあり、x 座標は 2 分の 9" caption="ED は EF の 5/4 倍。D は F の向こう側">
      <Axes10 />
      <L a={mid(E10, D10, -0.06)} b={mid(E10, D10, 1.08)} w={1.2} c={MUTED} />
      <Ar a={E10} b={F10} w={2.4} />
      <Ar a={g(E10)} b={g(D10)} c={HOT} w={2.8} />
      <Pts10 x="9/2" />
      <X p={[14, 28]} s="EF ＝（6, −4, −8）" size={13} anchor="start" />
      <X p={[14, 49]} s="ED ＝ 5/4 EF" c={HOT} size={15} bold anchor="start" />
      <X p={[14, 70]} s="x 成分は 15/2" c={HOT} size={13} anchor="start" />
      <X p={[14, 90]} s="x ＝ −3 ＋ 15/2 ＝ 9/2" c={HOT} size={12} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_space_coord_01_1>>": S1,
  "<<HGS_math3_vec_space_coord_01_2>>": S2,
  "<<HGS_math3_vec_space_coord_01_5>>": S5,
  "<<HGS_math3_vec_space_coord_01_6>>": S6,
  "<<HGS_math3_vec_space_coord_01_9>>": S9,
  "<<HGS_math3_vec_space_coord_01_10>>": S10,
  "<<HGH_math3_vec_space_coord_01_1>>": H1,
  "<<HGH_math3_vec_space_coord_01_2>>": H2,
  "<<HGH_math3_vec_space_coord_01_3>>": H3,
  "<<HGH_math3_vec_space_coord_01_5>>": H5,
  "<<HGH_math3_vec_space_coord_01_6>>": H6,
  "<<HGH_math3_vec_space_coord_01_7>>": H7,
  "<<HGH_math3_vec_space_coord_01_8>>": H8,
  "<<HGH_math3_vec_space_coord_01_9>>": H9,
  "<<HGH_math3_vec_space_coord_01_10>>": H10,
};
