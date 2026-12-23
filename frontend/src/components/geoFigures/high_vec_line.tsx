/** ベクトル 系列9「直線のベクトル方程式と垂線の足」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の座標・成分から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, LineEq, at } from "./highCoordKit";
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
/** 直線 l（A(−1, 4) を通り d = (4, 3) に平行）の上の、t に対応する点。 */
const onL = (g: Plane, t: number): Pt => at(g, -1 + 4 * t, 4 + 3 * t);
/** 直線 l。式は 3x − 4y + 19 = 0。 */
const LineL = ({ g }: { g: Plane }) => <LineEq g={g} a={3} b={-4} c={19} />;

/* ---- step1：t = 3 ---- */
const g1: Plane = { o: [82, 222], s: 13.6, x: [-4.6, 18], y: [-1, 14.6] };
function S1() {
  const a = onL(g1, 0);
  const p = onL(g1, 3);
  return (
    <Fig h={268} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l。t が 3 のときの点 P が l の上にある" caption="t ＝ 3 の点 P の x 座標は？">
      <Axes g={g1} />
      <LineL g={g1} />
      <L a={p} b={at(g1, 11, 0)} c={MUTED} w={1.2} dash="4 4" />
      <Arw a={a} b={onL(g1, 1)} c={ACC} w={3} />
      <Dot p={a} />
      <Dot p={p} />
      <T p={[a[0] + 6, a[1] - 11]} s="A（−1, 4）" anchor="end" size={13} />
      <V p={[onL(g1, 0.5)[0] + 6, onL(g1, 0.5)[1] + 20]} v="d" t="（4, 3）" anchor="start" c={ACC} />
      <T p={[p[0] + 8, p[1] + 14]} s="P（t ＝ 3）" anchor="start" />
      <T p={[onL(g1, 2.4)[0] - 10, onL(g1, 2.4)[1] - 9]} s="l" it />
      <Q p={[at(g1, 11, 0)[0], g1.o[1] + 19]} />
    </Fig>
  );
}
function H1() {
  const a = onL(g1, 0);
  const p = onL(g1, 3);
  const k = at(g1, 11, 4);
  return (
    <Fig h={268} label="A から d を 3 つつなぐと P に着く。横に 12、縦に 9 進むので、P の x 座標は マイナス 1 足す 12 で 11" caption="A から d を 3 つ。横には 12 進む">
      <Axes g={g1} />
      <LineL g={g1} />
      <L a={a} b={at(g1, -1, 0)} c={MUTED} w={1} dash="3 4" />
      <L a={a} b={k} c={MUTED} w={1.4} dash="5 4" />
      <L a={k} b={p} c={MUTED} w={1.4} dash="5 4" />
      <L a={k} b={at(g1, 11, 0)} c={MUTED} w={1} dash="3 4" />
      {[0, 1, 2].map((t) => (
        <g key={t}>
          <Arw a={onL(g1, t)} b={onL(g1, t + 1)} c={HOT} w={3} />
          <V p={[onL(g1, t + 0.5)[0] - 8, onL(g1, t + 0.5)[1] - 7]} v="d" c={HOT} />
        </g>
      ))}
      <Dot p={a} />
      <Dot p={p} />
      <T p={[a[0] + 6, a[1] - 11]} s="A（−1, 4）" anchor="end" size={13} />
      <T p={[p[0] + 8, p[1] + 12]} s="P（t ＝ 3）" anchor="start" />
      <T p={[(a[0] + k[0]) / 2, a[1] + 18]} s="横 12" />
      <T p={[k[0] + 8, (k[1] + p[1]) / 2 + 5]} s="縦 9" anchor="start" />
      <T p={[at(g1, 11, 0)[0], g1.o[1] + 19]} s="11" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step2〜4・6〜8：直線 l のまわり ---- */
const g2: Plane = { o: [200, 202], s: 24, x: [-7.4, 5.8], y: [-0.9, 7.8] };
const A2 = onL(g2, 0);
const P2 = onL(g2, -1 / 2);
const X2 = onL(g2, -4 / 3);
const B2 = at(g2, 3, 2);
const H2p = onL(g2, 2 / 5);

/** 座標軸・直線 l・点 A・方向ベクトル d。 */
function Base({ tx = [], ty = [], d = INK, dl = true, al = true, children }: { tx?: number[]; ty?: number[]; d?: string; dl?: boolean; al?: boolean; children?: ReactNode }) {
  return (
    <g>
      <Axes g={g2} tx={tx} ty={ty} />
      <LineL g={g2} />
      <Arw a={A2} b={onL(g2, 1)} c={d} w={2.8} />
      {dl && <V p={[onL(g2, 1)[0] + 8, onL(g2, 1)[1] + 16]} v="d" t="（4, 3）" anchor="start" c={d} />}
      <T p={[at(g2, 3.9, 7.675)[0] + 10, at(g2, 3.9, 7.675)[1] + 12]} s="l" it />
      {children}
      <Dot p={A2} />
      {al && <T p={[A2[0] - 6, A2[1] - 9]} s="A（−1, 4）" anchor="end" />}
    </g>
  );
}
function S2() {
  return (
    <Fig h={248} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l と、l の上で x 座標がマイナス 3 の点 P" caption="P は、A から d の何倍のところ？">
      <Base tx={[-3]} d={ACC}>
        <L a={P2} b={at(g2, -3, 0)} c={MUTED} w={1.2} dash="4 4" />
        <Dot p={P2} />
        <T p={[P2[0] - 10, P2[1] - 6]} s="P" />
        <Q p={[320, 130]} s="t ?" />
      </Base>
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={248} label="P は A から d と反対の向きに、d の 2 分の 1 だけ進んだところ。横には マイナス 2" caption="反対向きに半分。だから t は負">
      <Base tx={[-3, -1]}>
        <L a={P2} b={at(g2, -3, 0)} c={MUTED} w={1.2} dash="4 4" />
        <L a={A2} b={at(g2, -1, 0)} c={MUTED} w={1.2} dash="4 4" />
        <Arw a={at(g2, -1, 0.6)} b={at(g2, -3, 0.6)} c={HOT} w={2} />
        <T p={[at(g2, -2, 0.6)[0], at(g2, -2, 0.6)[1] - 6]} s="−2" c={HOT} size={13} />
        <Arw a={A2} b={P2} c={HOT} w={3.4} />
        <Dot p={P2} />
        <T p={[P2[0] - 10, P2[1] - 6]} s="P" />
        <text x={294} y={130} fontSize={16} fill={HOT} textAnchor="middle" fontWeight={700}>t ＝ −1/2</text>
        <V p={at(g2, -2, 1.75)} k="−1/2 " v="d" c={HOT} size={13} />
      </Base>
    </Fig>
  );
}
function S3() {
  return (
    <Fig h={248} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l と、l の上で x 座標がマイナス 3 の点 P。P の y 座標はたずねている値" caption="P の y 座標は？">
      <Base tx={[-3]}>
        <L a={P2} b={at(g2, -3, 0)} c={MUTED} w={1.2} dash="4 4" />
        <L a={P2} b={at(g2, 0, 2.5)} c={MUTED} w={1.2} dash="4 4" />
        <Dot p={P2} c={ACC} />
        <T p={[P2[0] - 10, P2[1] - 6]} s="P" />
        <Q p={[at(g2, 0, 2.5)[0] + 13, at(g2, 0, 2.5)[1] + 6]} />
      </Base>
    </Fig>
  );
}
function H3() {
  const k = at(g2, -3, 4);
  return (
    <Fig h={248} label="A から d の マイナス 2 分の 1 だけ進むと、横にマイナス 2、縦にマイナス 2 分の 3。P の y 座標は 4 引く 2 分の 3 で 2 分の 5" caption="x から t、t から y へ渡す">
      <Base tx={[-3]} al={false}>
        <L a={at(g2, -3, 0)} b={P2} c={MUTED} w={1.2} dash="4 4" />
        <L a={A2} b={k} c={MUTED} w={1.4} dash="5 4" />
        <Arw a={k} b={P2} c={HOT} w={3} />
        <L a={P2} b={at(g2, 0, 2.5)} c={HOT} w={1.4} dash="5 4" />
        <L a={A2} b={at(g2, 0, 4)} c={MUTED} w={1.2} dash="4 4" />
        <T p={[at(g2, 0, 4)[0] + 11, at(g2, 0, 4)[1] + 5]} s="4" />
        <Dot p={P2} />
        <T p={[A2[0] - 4, A2[1] - 9]} s="A" />
        <T p={[P2[0] + 12, P2[1] + 18]} s="P" />
        <T p={[(A2[0] + k[0]) / 2 - 10, k[1] - 7]} s="−2" c={MUTED} />
        <T p={[k[0] - 8, (k[1] + P2[1]) / 2 + 3]} s="−3/2" c={HOT} anchor="end" />
        <T p={[at(g2, 0, 2.5)[0] + 20, at(g2, 0, 2.5)[1] + 6]} s="5/2" c={HOT} bold size={16} />
        <T p={[300, 130]} s="t ＝ −1/2" c={HOT} size={15} />
      </Base>
    </Fig>
  );
}
function S4() {
  return (
    <Fig h={248} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l が、x 軸と交わる。交点の x 座標はたずねている値" caption="x 軸と交わる点の x 座標は？">
      <Base>
        <Dot p={X2} c={ACC} />
        <Q p={[X2[0], X2[1] + 21]} />
      </Base>
    </Fig>
  );
}
function H4() {
  const k = at(g2, -19 / 3, 4);
  return (
    <Fig h={248} label="A から d の マイナス 3 分の 4 だけ進むと、縦に 4 下がって x 軸に着く。横には マイナス 3 分の 16。交点の x 座標は マイナス 3 分の 19" caption="縦に 4 下がるには、d の −4/3 倍">
      <Base al={false}>
        <L a={A2} b={k} c={MUTED} w={1.4} dash="5 4" />
        <L a={k} b={X2} c={MUTED} w={1.4} dash="5 4" />
        <Arw a={A2} b={X2} c={HOT} w={3.4} />
        <T p={[A2[0] + 2, A2[1] - 9]} s="A（−1, 4）" anchor="end" />
        <T p={[at(g2, -5.3, 4)[0], k[1] - 7]} s="−16/3" />
        <T p={[k[0] - 15, (k[1] + X2[1]) / 2 + 5]} s="−4" />
        <V p={[onL(g2, -0.62)[0] + 32, onL(g2, -0.62)[1] + 16]} k="−4/3 " v="d" c={HOT} />
        <Dot p={X2} />
        <T p={[X2[0] + 17, X2[1] + 21]} s="−19/3" c={HOT} bold size={16} />
      </Base>
    </Fig>
  );
}

/* ---- step5：A(−1, 4)、E(3, −4)、e = (2, m) ---- */
const g5: Plane = { o: [142, 128], s: 19.5, x: [-5.6, 8], y: [-5.2, 5.9] };
const A5 = at(g5, -1, 4);
const E5 = at(g5, 3, -4);
const M5 = at(g5, 1, 0);
function S5() {
  return (
    <Fig h={256} label="点 A（マイナス 1、4）と点 E（3、マイナス 4）を通る直線。その方向ベクトル e の x 成分は 2、y 成分 m はたずねている値" caption="x 成分が 2 の e。m はいくつ？">
      <Axes g={g5} />
      <LineEq g={g5} a={2} b={1} c={-2} />
      <Arw a={A5} b={M5} c={ACC} w={3} />
      <Dot p={A5} />
      <Dot p={E5} />
      <T p={[A5[0] - 8, A5[1] + 5]} s="A（−1, 4）" anchor="end" />
      <T p={[E5[0] + 9, E5[1] + 5]} s="E（3, −4）" anchor="start" />
      <V p={[M5[0] + 6, M5[1] - 26]} v="e" t="（2, m）" c={ACC} anchor="start" />
      <T p={[at(g5, -1.5, 5)[0] - 12, at(g5, -1.5, 5)[1] + 2]} s="l′" it />
    </Fig>
  );
}
function H5() {
  const k1 = at(g5, 1, 4);
  return (
    <Fig h={256} label="A から E までは横に 4、縦に マイナス 8。e を 2 つつないだものなので、e は横に 2、縦に マイナス 4" caption="AE は e が 2 つぶん。1 つぶんは（2, −4）">
      <Axes g={g5} />
      <LineEq g={g5} a={2} b={1} c={-2} />
      <L a={A5} b={k1} c={MUTED} w={1.4} dash="5 4" />
      <L a={k1} b={M5} c={HOT} w={1.6} dash="5 4" />
      <Arw a={A5} b={M5} c={HOT} w={3.2} />
      <Arw a={M5} b={E5} c={HOT} w={3.2} />
      <Dot p={A5} />
      <Dot p={E5} />
      <T p={[A5[0] - 8, A5[1] + 5]} s="A（−1, 4）" anchor="end" />
      <T p={[E5[0] + 9, E5[1] + 5]} s="E（3, −4）" anchor="start" />
      <T p={[(A5[0] + k1[0]) / 2 + 9, k1[1] - 7]} s="2" />
      <T p={[k1[0] + 8, (k1[1] + M5[1]) / 2 + 3]} s="−4" c={HOT} bold size={16} anchor="start" />
      <V p={lab(A5, M5, 0.38, -13)} v="e" c={HOT} />
      <V p={lab(M5, E5, 0.6, -13)} v="e" c={HOT} />
      <T p={[284, 62]} s="m ＝ −4" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step6〜8：B(3, 2) から下ろした垂線の足 H ---- */
function S6() {
  return (
    <Fig h={248} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l に、点 B（3、2）から下ろした垂線の足が H" caption="H は、A から d の何倍のところ？">
      <Base d={ACC}>
        <L a={B2} b={H2p} w={1.8} />
        <Sq v={H2p} p={A2} q={B2} />
        <Dot p={B2} />
        <Dot p={H2p} />
        <T p={[B2[0] + 8, B2[1] + 19]} s="B（3, 2）" />
        <T p={[H2p[0] - 5, H2p[1] - 9]} s="H" />
        <Q p={[322, 120]} s="t ?" />
      </Base>
    </Fig>
  );
}
function H6() {
  return (
    <Fig h={248} label="B から H への矢印と d が直角。内積 0 から t は 5 分の 2。H は A から d の 5 分の 2 だけ進んだところ" caption="赤い矢印 BH と d の内積が 0">
      <Base>
        <Arw a={B2} b={H2p} c={HOT} w={2.8} />
        <Sq v={H2p} p={A2} q={B2} c={HOT} />
        <L a={A2} b={H2p} c={HOT} w={4} />
        <Dot p={B2} />
        <Dot p={H2p} />
        <T p={[B2[0] + 8, B2[1] + 18]} s="B（3, 2）" />
        <T p={[H2p[0] - 5, H2p[1] - 9]} s="H" />
        <V p={[A2[0] + 1, A2[1] + 27]} k="2/5 " v="d" c={HOT} />
        <text x={306} y={92} fontSize={15} fill={HOT} textAnchor="middle">
          BH・<tspan fontWeight={700}>d</tspan> ＝ 0
        </text>
        <T p={[306, 116]} s="t ＝ 2/5" c={HOT} bold size={16} />
      </Base>
    </Fig>
  );
}
function S7() {
  return (
    <Fig h={248} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l に、点 B（3、2）から下ろした垂線の足が H。H の x 座標はたずねている値" caption="垂線の足 H の x 座標は？">
      <Base>
        <L a={B2} b={H2p} w={1.8} />
        <Sq v={H2p} p={A2} q={B2} />
        <L a={H2p} b={at(g2, 3 / 5, 0)} c={ACC} w={1.4} dash="4 4" />
        <Dot p={B2} />
        <Dot p={H2p} c={ACC} />
        <T p={[B2[0] + 8, B2[1] + 19]} s="B（3, 2）" />
        <T p={[H2p[0] - 5, H2p[1] - 9]} s="H" />
        <Q p={[at(g2, 3 / 5, 0)[0] + 2, g2.o[1] + 20]} />
      </Base>
    </Fig>
  );
}
function H7() {
  const k = at(g2, 3 / 5, 4);
  return (
    <Fig h={248} label="A から d の 5 分の 2 だけ進むと、横に 5 分の 8、縦に 5 分の 6。H の x 座標は マイナス 1 足す 5 分の 8 で 5 分の 3" caption="横に 4 の 2/5 倍、8/5 だけ進む">
      <Base tx={[-1]}>
        <L a={B2} b={H2p} w={1.6} />
        <L a={A2} b={at(g2, -1, 0)} c={MUTED} w={1} dash="3 4" />
        <L a={k} b={at(g2, 3 / 5, 0)} c={MUTED} w={1} dash="3 4" />
        <L a={k} b={H2p} c={MUTED} w={1.4} />
        <L a={A2} b={H2p} c={HOT} w={3.4} />
        <Arw a={A2} b={k} c={HOT} w={2.6} />
        <Dot p={B2} />
        <Dot p={H2p} />
        <T p={[B2[0] + 8, B2[1] + 19]} s="B（3, 2）" />
        <T p={[H2p[0] - 5, H2p[1] - 9]} s="H" />
        <T p={[A2[0] + 12.5, k[1] + 19]} s="8/5" c={HOT} size={12} />
        <T p={[at(g2, 3 / 5, 0)[0] + 8, g2.o[1] + 20]} s="3/5" c={HOT} bold size={16} />
        <T p={[306, 104]} s="t ＝ 2/5" c={HOT} size={15} />
      </Base>
    </Fig>
  );
}
function S8() {
  return (
    <Fig h={248} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l に、点 B（3、2）から下ろした垂線の足が H。BH の長さの 2 乗はたずねている値" caption="B と l の距離の 2 乗は？">
      <Base>
        <L a={B2} b={H2p} c={ACC} w={2.4} />
        <Sq v={H2p} p={A2} q={B2} />
        <Dot p={B2} />
        <Dot p={H2p} />
        <T p={[B2[0] + 8, B2[1] + 19]} s="B（3, 2）" />
        <T p={[H2p[0] - 5, H2p[1] - 9]} s="H" />
        <Q p={[lab(B2, H2p, 0.5, -15)[0], lab(B2, H2p, 0.5, -15)[1]]} />
      </Base>
    </Fig>
  );
}
function H8() {
  const k = at(g2, 3, 26 / 5);
  return (
    <Fig h={248} label="B から H へは、横に 5 分の 12、縦に 5 分の 16。その直角三角形の斜辺が BH で、長さは 4、2 乗は 16" caption="横 12/5・縦 16/5 の直角三角形">
      <Base>
        <L a={H2p} b={k} w={1.6} dash="5 4" />
        <L a={k} b={B2} w={1.6} dash="5 4" />
        <Sq v={k} p={H2p} q={B2} />
        <L a={B2} b={H2p} c={HOT} w={3} />
        <Dot p={B2} />
        <Dot p={H2p} />
        <T p={[B2[0] + 8, B2[1] + 18]} s="B（3, 2）" />
        <T p={[H2p[0] - 5, H2p[1] - 9]} s="H" />
        <T p={[(H2p[0] + k[0]) / 2 + 12, k[1] - 6]} s="12/5" size={13} />
        <T p={[k[0] + 8, (k[1] + B2[1]) / 2 + 5]} s="16/5" size={13} anchor="start" />
        <T p={lab(B2, H2p, 0.5, 13)} s="4" c={HOT} bold size={16} />
        <T p={[318, 88]} s="BH² ＝ 16" c={HOT} bold size={15} />
      </Base>
    </Fig>
  );
}

/* ---- step9：直線 m（C(−4, 5) を通り f = (3, 1) に平行）との交点 ---- */
const g9: Plane = { o: [174, 210], s: 22, x: [-7.2, 7.8], y: [-0.8, 8.7] };
const A9 = onL(g9, 0);
const C9 = at(g9, -4, 5);
const X9 = at(g9, 19 / 5, 38 / 5);
/** 直線 m。式は x − 3y + 19 = 0。 */
const LineM = () => <LineEq g={g9} a={1} b={-3} c={19} />;
function S9() {
  return (
    <Fig h={250} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l と、点 C（マイナス 4、5）を通り f（3、1）に平行な直線 m が、1 点で交わる" caption="交点は、A から d の何倍のところ？">
      <Axes g={g9} />
      <LineL g={g9} />
      <LineM />
      <Arw a={A9} b={onL(g9, 1)} c={ACC} w={2.8} />
      <Arw a={C9} b={at(g9, -1, 6)} w={2.8} />
      <Dot p={A9} />
      <Dot p={C9} />
      <Dot p={X9} c={ACC} />
      <T p={[A9[0] + 7, A9[1] + 18]} s="A" />
      <T p={[292, 158]} s="A（−1, 4）" />
      <T p={[C9[0] - 3, C9[1] - 10]} s="C" />
      <T p={[292, 180]} s="C（−4, 5）" />
      <V p={[onL(g9, 0.5)[0] + 9, onL(g9, 0.5)[1] + 15]} v="d" t="（4, 3）" anchor="start" c={ACC} />
      <V p={[at(g9, -2, 6)[0] + 6, at(g9, -2, 6)[1] - 8]} v="f" t="（3, 1）" />
      <T p={[at(g9, -5.6, 0.55)[0] - 12, at(g9, -5.6, 0.55)[1]]} s="l" it />
      <T p={[at(g9, -6.6, 4.13)[0], at(g9, -6.6, 4.13)[1] + 17]} s="m" it />
      <Q p={[X9[0] + 12, X9[1] + 21]} s="t ?" />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={250} label="交点は、A から d の 5 分の 6 だけ進んだところでもあり、C から f の 5 分の 13 だけ進んだところでもある" caption="同じ点に、2 通りの行き方で着く">
      <Axes g={g9} />
      <LineL g={g9} />
      <LineM />
      <Arw a={A9} b={X9} c={HOT} w={3} />
      <Arw a={C9} b={X9} c={HOT} w={3} />
      <Dot p={A9} />
      <Dot p={C9} />
      <T p={[A9[0] + 7, A9[1] + 18]} s="A" />
      <T p={[292, 158]} s="A（−1, 4）" />
      <T p={[C9[0] - 3, C9[1] - 10]} s="C" />
      <T p={[292, 180]} s="C（−4, 5）" />
      <text x={onL(g9, 0.6)[0] + 10} y={onL(g9, 0.6)[1] + 18} fontSize={16} fill={HOT} textAnchor="start" fontWeight={700}>6/5 d</text>
      <V p={[at(g9, -1.4, 6)[0], at(g9, -1.4, 6)[1] - 10]} k="13/5 " v="f" c={HOT} />
      <T p={[at(g9, -5.6, 0.55)[0] - 12, at(g9, -5.6, 0.55)[1]]} s="l" it />
      <T p={[at(g9, -6.6, 4.13)[0], at(g9, -6.6, 4.13)[1] + 17]} s="m" it />
      <T p={[X9[0] + 34, X9[1] + 30]} s="t ＝ 6/5" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step10：定点 K(0, −4) と l の上を動く P ---- */
const g10: Plane = { o: [196, 142], s: 17.5, x: [-9.6, 7], y: [-5, 7.4] };
const A10 = onL(g10, 0);
const K10 = at(g10, 0, -4);
function S10() {
  const p = onL(g10, 0.6);
  return (
    <Fig h={262} label="点 A（マイナス 1、4）を通り d（4、3）に平行な直線 l の上を点 P が動く。定点 K（0、マイナス 4）から P への矢印" caption="KP がいちばん短くなる P はどこ？">
      <Axes g={g10} />
      <LineL g={g10} />
      <Arw a={K10} b={p} c={ACC} w={2.2} />
      <Dot p={A10} />
      <Dot p={K10} />
      <Dot p={p} c={ACC} />
      <T p={[A10[0] - 6, A10[1] - 9]} s="A（−1, 4）" anchor="end" />
      <T p={[K10[0] + 9, K10[1] + 5]} s="K（0, −4）" anchor="start" />
      <T p={[p[0] + 11, p[1] + 13]} s="P" c={ACC} bold />
      <T p={[onL(g10, -1.75)[0] - 4, onL(g10, -1.75)[1] - 9]} s="l" it />
      <V p={[296, 90]} v="d" t=" ＝（4, 3）" />
    </Fig>
  );
}
function H10() {
  const h = onL(g10, -4 / 5);
  return (
    <Fig h={262} label="K から直線 l の点への線のうち、いちばん短いのは l に垂直な線で、長さは 7。その点は A から d の マイナス 5 分の 4 だけ進んだところ" caption="いちばん短いのは、直角に当たる 1 本">
      <Axes g={g10} />
      <LineL g={g10} />
      {[-1.7, 0.1, 0.9].map((t) => (
        <L key={t} a={K10} b={onL(g10, t)} c={MUTED} w={1.2} dash="4 4" />
      ))}
      <Arw a={K10} b={h} c={HOT} w={3} />
      <Arw a={A10} b={h} c={HOT} w={3} />
      <Sq v={h} p={onL(g10, -2)} q={K10} c={HOT} />
      <Dot p={A10} />
      <Dot p={K10} />
      <T p={[A10[0] - 6, A10[1] - 9]} s="A（−1, 4）" anchor="end" />
      <T p={[K10[0] + 9, K10[1] + 5]} s="K（0, −4）" anchor="start" />
      <T p={[h[0] - 13, h[1] - 6]} s="P" c={HOT} bold />
      <T p={lab(K10, h, 0.36, 13)} s="7" c={HOT} bold size={16} />
      <V p={[onL(g10, -0.4)[0] - 8, onL(g10, -0.4)[1] - 5]} k="−4/5 " v="d" c={HOT} anchor="end" />
      <T p={[onL(g10, -1.75)[0] - 4, onL(g10, -1.75)[1] - 9]} s="l" it />
      <T p={[306, 100]} s="t ＝ −4/5" c={HOT} bold size={16} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_line_01_1>>": S1,
  "<<HGS_math3_vec_line_01_2>>": S2,
  "<<HGS_math3_vec_line_01_3>>": S3,
  "<<HGS_math3_vec_line_01_4>>": S4,
  "<<HGS_math3_vec_line_01_5>>": S5,
  "<<HGS_math3_vec_line_01_6>>": S6,
  "<<HGS_math3_vec_line_01_7>>": S7,
  "<<HGS_math3_vec_line_01_8>>": S8,
  "<<HGS_math3_vec_line_01_9>>": S9,
  "<<HGS_math3_vec_line_01_10>>": S10,
  "<<HGH_math3_vec_line_01_1>>": H1,
  "<<HGH_math3_vec_line_01_2>>": H2,
  "<<HGH_math3_vec_line_01_3>>": H3,
  "<<HGH_math3_vec_line_01_4>>": H4,
  "<<HGH_math3_vec_line_01_5>>": H5,
  "<<HGH_math3_vec_line_01_6>>": H6,
  "<<HGH_math3_vec_line_01_7>>": H7,
  "<<HGH_math3_vec_line_01_8>>": H8,
  "<<HGH_math3_vec_line_01_9>>": H9,
  "<<HGH_math3_vec_line_01_10>>": H10,
};
