/** ベクトル 系列7「3 つの値で長さ・角・面積」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の値から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, foot, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at } from "./highCoordKit";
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
/** 係数つきのベクトルの名前（ベクトルの文字だけ太字）。 */
function V({ p, k = "", v, c = INK, size = 14 }: { p: Pt; k?: string; v: string; c?: string; size?: number }) {
  return (
    <text x={p[0]} y={p[1]} fontSize={size} fill={c} textAnchor="middle">
      {k}
      <tspan fontWeight={700}>{v}</tspan>
    </text>
  );
}
/** 線分 ab を r : 1−r に分ける点。 */
const div = (a: Pt, b: Pt, r: number): Pt => [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r];
/** a から r 進んだ所を、進む向きの左へ off だけずらした、文字の置き場所。 */
const lab = (a: Pt, b: Pt, r: number, off: number): Pt => {
  const u = unit(a, b);
  const m = div(a, b, r);
  return [m[0] + u[1] * off, m[1] - u[0] * off + 5];
};

/* ---- 三角形 OAB：OA = 4、OB = 6、∠AOB = 60° ---- */
const g1: Plane = { o: [44, 176], s: 44, x: [0, 6], y: [0, 4] };
const O = g1.o;
const A = at(g1, 2, 2 * Math.sqrt(3));
const B = at(g1, 6, 0);
const P1 = div(A, B, 5 / 6);
const R2 = div(A, B, 2 / 11);

/** 三角形 OAB と与えられた長さ・角。up＝60° の字を上へ寄せる。dim＝OB の長さを下の寸法線に出す（OB の上に点があるとき）。 */
function Tri({ dim = false, up = false, ka = 0.84, children }: { dim?: boolean; up?: boolean; ka?: number; children?: ReactNode }) {
  const y = O[1] + 32;
  return (
    <g>
      <polygon points={poly(O, A, B)} fill={FILL} />
      <L a={A} b={B} w={1.6} />
      <Arw a={O} b={A} />
      <Arw a={O} b={B} />
      <T p={[O[0] - 12, O[1] + 6]} s="O" />
      <T p={[A[0], A[1] - 7]} s="A" />
      <T p={[B[0] + 13, B[1] + 6]} s="B" />
      <T p={lab(O, A, 0.6, 13)} s="4" />
      <V p={lab(O, A, ka, 13)} v="a" />
      <Arc o={O} r={20} a1={0} a2={60} />
      <T p={up ? [O[0] + 33, O[1] - 24] : [O[0] + 34, O[1] - 9]} s="60°" size={12} />
      {dim ? (
        <g>
          <Dim a={[O[0], y]} b={[B[0], y]} />
          <T p={[(O[0] + B[0]) / 2, y + 16]} s="6" />
          <V p={[B[0] - 12, O[1] + 18]} v="b" />
        </g>
      ) : (
        <g>
          <T p={[(O[0] + B[0]) / 2, O[1] + 19]} s="6" />
          <V p={[B[0] - 30, O[1] + 19]} v="b" />
        </g>
      )}
      {children}
    </g>
  );
}
/** 辺 AB の上の比（丸数字）。 */
function RatioAB({ m, n, r, c = INK, bold = false }: { m: string; n: string; r: number; c?: string; bold?: boolean }) {
  return (
    <g>
      <T p={lab(A, B, r / 2, 14)} s={m} c={c} bold={bold} size={15} />
      <T p={lab(A, B, (1 + r) / 2, 14)} s={n} c={c} bold={bold} size={15} />
    </g>
  );
}

function S1() {
  return (
    <Fig h={218} label="OA が 4、OB が 6、角 AOB が 60 度の三角形 OAB。辺 AB を 5 対 1 に内分する点 P と、O から P への矢印" caption="矢印 OP の長さの 2 乗は？">
      <Tri up>
        <Arw a={O} b={P1} c={ACC} w={2.2} />
        <RatioAB m="⑤" n="①" r={5 / 6} />
        <Dot p={P1} />
        <T p={[P1[0] - 6, P1[1] - 9]} s="P" />
      </Tri>
    </Fig>
  );
}
function H1() {
  const q = div(O, A, 1 / 6);
  return (
    <Fig h={218} label="O から a の 6 分の 1 だけ進み、そこから b の 6 分の 5 だけ進むと P に着く。OP の 2 乗は 9 分の 259" caption="a を 1/6、b を 5/6 つないだ矢印が OP">
      <Tri>
        <Arw a={O} b={P1} w={2} />
        <Arw a={O} b={q} c={HOT} w={2.6} />
        <Arw a={q} b={P1} c={HOT} w={2.6} />
        <V p={[q[0] - 31, q[1] + 10]} k="1/6 " v="a" c={HOT} />
        <V p={[(q[0] + P1[0]) / 2 + 12, q[1] - 8]} k="5/6 " v="b" c={HOT} />
        <RatioAB m="⑤" n="①" r={5 / 6} />
        <Dot p={P1} />
        <T p={[P1[0] - 1, P1[1] - 9]} s="P" />
        <T p={[286, 46]} s="OP² ＝ 259/9" c={HOT} bold size={15} />
      </Tri>
    </Fig>
  );
}
function S2() {
  return (
    <Fig h={218} label="OA が 4、OB が 6、角 AOB が 60 度の三角形 OAB。辺 AB を 2 対 9 に内分する点 R と、O から R への矢印" caption="矢印 OR の長さの 2 乗は？">
      <Tri>
        <Arw a={O} b={R2} c={ACC} w={2.2} />
        <RatioAB m="②" n="⑨" r={2 / 11} />
        <Dot p={R2} />
        <T p={[R2[0] + 2, R2[1] + 20]} s="R" />
      </Tri>
    </Fig>
  );
}
function H2() {
  const q = div(O, A, 9 / 11);
  return (
    <Fig h={218} label="O から a の 11 分の 9 だけ進み、そこから b の 11 分の 2 だけ進むと R に着く。OR の 2 乗は 121 分の 1872" caption="変わったのは、a と b をつなぐ量だけ">
      <Tri ka={0.95}>
        <Arw a={O} b={R2} w={2} />
        <Arw a={O} b={q} c={HOT} w={2.6} />
        <Arw a={q} b={R2} c={HOT} w={2.6} />
        <V p={lab(O, A, 0.38, 28)} k="9/11 " v="a" c={HOT} />
        <V p={[q[0] - 35, q[1] + 8]} k="2/11 " v="b" c={HOT} />
        <RatioAB m="②" n="⑨" r={2 / 11} />
        <Dot p={R2} />
        <T p={[R2[0] + 4, R2[1] + 20]} s="R" />
        <T p={[280, 46]} s="OR² ＝ 1872/121" c={HOT} bold size={15} />
      </Tri>
    </Fig>
  );
}
function S3() {
  const s = div(A, B, 11 / 14);
  return (
    <Fig h={218} label="OA が 4、OB が 6、角 AOB が 60 度の三角形 OAB。辺 AB の上の点 S は、OS の 2 乗が 27。AS と SB の比はたずねている値" caption="長さが先に決まった。S はどこ？">
      <Tri up>
        <Arw a={O} b={s} c={ACC} w={2.2} />
        <T p={[O[0] + 122, O[1] - 32]} s="OS² ＝ 27" c={ACC} />
        <Dot p={s} />
        <T p={[s[0] + 10, s[1] - 7]} s="S" />
        <Q p={[276, 62]} s="AS：SB ＝ ?" />
      </Tri>
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [76, 206], s: 32, x: [0, 6], y: [0, 6] };
  const o = g.o;
  const a = at(g, 2, 2 * Math.sqrt(3));
  const b = at(g, 6, 0);
  const s = div(a, b, 11 / 14);
  const z = div(a, b, -1 / 2);
  return (
    <Fig h={248} label="O を中心に半径 ルート 27 の円をかくと、直線 AB と 2 点で交わる。辺 AB の上にあるのは AS 対 SB が 11 対 3 の点 S だけ。もう 1 点は A の外側" caption="OS² ＝ 27 の点は 2 つ。辺の上は 1 つだけ">
      <polygon points={poly(o, a, b)} fill={FILL} />
      <L a={z} b={a} c={MUTED} w={1.3} dash="4 4" />
      <L a={a} b={b} w={1.6} />
      <Arw a={o} b={a} />
      <Arw a={o} b={b} />
      <Arc o={o} r={Math.sqrt(27) * 32} a1={-3} a2={96} c={HOT} w={2} />
      <L a={o} b={z} c={MUTED} w={1.3} dash="4 4" />
      <Arw a={o} b={s} c={HOT} w={2.4} />
      <circle cx={z[0]} cy={z[1]} r="3.6" fill="var(--background)" stroke={MUTED} strokeWidth="1.5" />
      <T p={[z[0] + 10, z[1] - 12]} s="t ＝ −1/2（辺の外）" c={MUTED} size={12} anchor="start" />
      <Dot p={s} c={HOT} />
      <T p={[s[0] + 9, s[1] - 9]} s="S" />
      <T p={[o[0] - 12, o[1] + 6]} s="O" />
      <T p={[a[0] + 5, a[1] - 8]} s="A" />
      <T p={[b[0] + 13, b[1] + 6]} s="B" />
      <T p={lab(o, a, 0.55, 13)} s="4" />
      <V p={lab(o, a, 0.82, 13)} v="a" />
      <T p={[o[0] + 96, o[1] + 18]} s="6" />
      <V p={[b[0] - 40, o[1] + 18]} v="b" />
      <Arc o={o} r={18} a1={0} a2={60} />
      <T p={[o[0] + 28, o[1] - 17]} s="60°" size={12} />
      <T p={[o[0] + 88, o[1] - 20]} s="√27" c={HOT} />
      <T p={lab(a, b, 0.4, -13)} s="⑪" c={HOT} bold size={15} />
      <T p={lab(a, b, 0.92, 15)} s="③" c={HOT} bold size={15} />
      <T p={[292, 128]} s="AS：SB" c={HOT} bold size={15} />
      <T p={[292, 147]} s="＝ 11：3" c={HOT} bold size={15} />
    </Fig>
  );
}

/* ---- 三角形 ABC：AB = 9、AC = 10、BC = 17（C は A から左へ 6・上へ 8） ---- */
const g2: Plane = { o: [146, 190], s: 19, x: [-6, 9], y: [0, 8] };
const A2 = g2.o;
const B2 = at(g2, 9, 0);
const C2 = at(g2, -6, 8);
const F2 = at(g2, -6, 0);

function Tri2({ bc = INK, children }: { bc?: string; children?: ReactNode }) {
  return (
    <g>
      <polygon points={poly(A2, B2, C2)} fill={FILL} />
      <L a={B2} b={C2} c={bc} w={1.6} />
      <Arw a={A2} b={B2} />
      <Arw a={A2} b={C2} />
      <T p={[A2[0], A2[1] + 18]} s="A" />
      <T p={[B2[0] + 12, B2[1] + 6]} s="B" />
      <T p={[C2[0] - 4, C2[1] - 8]} s="C" />
      <T p={[(A2[0] + B2[0]) / 2, A2[1] + 18]} s="9" />
      <V p={[B2[0] - 26, A2[1] + 18]} v="b" />
      <T p={lab(A2, C2, 0.5, -14)} s="10" />
      <V p={lab(A2, C2, 0.74, -13)} v="c" />
      <T p={lab(C2, B2, 0.5, 14)} s="17" c={bc} />
      {children}
    </g>
  );
}
function S4() {
  return (
    <Fig h={238} label="AB が 9、AC が 10、BC が 17 の三角形 ABC。A から B への矢印が b、A から C への矢印が c" caption="3 辺だけ。b と c の内積は？">
      <Tri2 />
    </Fig>
  );
}
function H4() {
  return (
    <Fig h={238} label="B から C への矢印は c 引く b で、長さは 17。2 乗して開くと b と c の内積はマイナス 54" caption="17 は、矢印 c − b の長さ">
      <Tri2 bc={HOT}>
        <Arw a={B2} b={C2} c={HOT} w={2.6} />
        <text x={lab(C2, B2, 0.3, 16)[0] + 4} y={lab(C2, B2, 0.3, 16)[1]} fontSize={15} fill={HOT} textAnchor="middle" fontWeight={700}>c − b</text>
        <T p={[270, 52]} s="b・c ＝ −54" c={HOT} bold size={16} />
      </Tri2>
    </Fig>
  );
}
function S5() {
  return (
    <Fig h={238} label="AB が 9、AC が 10、BC が 17 の三角形 ABC。角 BAC を シータ とする" caption="角 θ のコサインは？">
      <Tri2>
        <Arc o={A2} r={18} a1={0} a2={126.87} c={ACC} w={1.8} />
        <T p={[A2[0] + 20, A2[1] - 20]} s="θ" c={ACC} size={16} bold />
      </Tri2>
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={238} label="C から直線 AB に垂線を下ろすと、c の影は A から B と反対の側へ 6。コサイン シータ は 10 分のマイナス 6 で、マイナス 5 分の 3" caption="c の影は b と反対側に 6。だから負">
      <Tri2>
        <L a={C2} b={F2} c={MUTED} w={1.4} dash="4 4" />
        <L a={A2} b={F2} c={HOT} w={4} />
        <Sq v={F2} p={A2} q={C2} />
        <T p={[(A2[0] + F2[0]) / 2, A2[1] + 19]} s="影 −6" c={HOT} bold />
        <Arc o={A2} r={18} a1={0} a2={126.87} c={HOT} w={1.8} />
        <T p={[A2[0] + 20, A2[1] - 20]} s="θ" c={HOT} size={15} bold />
        <T p={[262, 40]} s="cos θ ＝ −6/10" c={HOT} size={15} />
        <T p={[262, 62]} s="＝ −3/5" c={HOT} bold size={16} />
      </Tri2>
    </Fig>
  );
}
function S6() {
  return (
    <Fig h={238} label="AB が 9、AC が 10、BC が 17 の三角形 ABC。面積はたずねている値" caption="3 辺だけで、面積は？">
      <Tri2>
        <Q p={[262, 52]} s="面積 ?" />
      </Tri2>
    </Fig>
  );
}
function H6() {
  return (
    <Fig h={238} label="AB を底辺とみると、高さは 10 掛ける 5 分の 4 で 8。面積は 2 分の 1 掛ける 9 掛ける 8 で 36" caption="底辺 9、高さは 10 × sin θ ＝ 8">
      <Tri2>
        <L a={A2} b={F2} c={MUTED} w={1.4} dash="4 4" />
        <L a={C2} b={F2} c={HOT} w={3} />
        <Sq v={F2} p={A2} q={C2} />
        <T p={[F2[0] - 12, (C2[1] + F2[1]) / 2 + 5]} s="8" c={HOT} bold size={16} />
        <Arc o={A2} r={18} a1={0} a2={126.87} />
        <T p={[A2[0] + 20, A2[1] - 20]} s="θ" size={15} />
        <T p={[262, 52]} s="面積 36" c={HOT} bold size={16} />
      </Tri2>
    </Fig>
  );
}

/* ---- step7〜9：OP と AC が垂直 ---- */
const C7 = div(O, B, 5 / 9);
const P7 = div(A, B, 7 / 13);
const X7 = foot(O, A, C7);
const C9 = div(O, B, 13 / 21);
const P9 = div(A, B, 5 / 11);
const X9 = foot(O, A, C9);

function RatioOB({ m, n, r, c = INK, bold = false }: { m: string; n: string; r: number; c?: string; bold?: boolean }) {
  return (
    <g>
      <T p={[O[0] + ((B[0] - O[0]) * r) / 2, O[1] + 19]} s={m} c={c} bold={bold} size={15} />
      <T p={[O[0] + ((B[0] - O[0]) * (1 + r)) / 2 - 4, O[1] + 19]} s={n} c={c} bold={bold} size={15} />
    </g>
  );
}
function S7() {
  return (
    <Fig h={250} label="OA が 4、OB が 6、角 AOB が 60 度の三角形 OAB。辺 OB を 5 対 4 に内分する点 C と、辺 AB の上の点 P。OP と AC は垂直。AP 対 PB は t 対 1 引く t" caption="OP と AC が垂直になる P は、どこ？">
      <Tri dim up>
        <Arw a={A} b={C7} />
        <Arw a={O} b={P7} c={ACC} w={2.2} />
        <Sq v={X7} p={P7} q={A} />
        <RatioOB m="⑤" n="④" r={5 / 9} />
        <T p={lab(A, B, 0.27, 13)} s="t" it size={15} />
        <T p={lab(A, B, 0.77, 21)} s="1 − t" size={14} />
        <Dot p={P7} />
        <Dot p={C7} />
        <T p={[P7[0] + 11, P7[1] - 6]} s="P" />
        <T p={[C7[0], C7[1] + 19]} s="C" />
      </Tri>
    </Fig>
  );
}
function H7() {
  return (
    <Fig h={250} label="O から P への矢印と A から C への矢印が直角に交わる。内積が 0 になるのは t が 13 分の 7 のときで、AP 対 PB は 7 対 6" caption="赤い 2 本の直角を、内積 0 と読む">
      <Tri dim up>
        <Arw a={A} b={C7} c={HOT} w={2.6} />
        <Arw a={O} b={P7} c={HOT} w={2.6} />
        <Sq v={X7} p={P7} q={A} c={HOT} />
        <RatioOB m="⑤" n="④" r={5 / 9} />
        <RatioAB m="⑦" n="⑥" r={7 / 13} c={HOT} bold />
        <Dot p={P7} />
        <Dot p={C7} />
        <T p={[P7[0] + 11, P7[1] - 6]} s="P" />
        <T p={[C7[0], C7[1] + 19]} s="C" />
        <T p={[282, 34]} s="OP・AC ＝ 0" c={HOT} size={15} />
        <T p={[282, 56]} s="t ＝ 7/13" c={HOT} bold size={16} />
      </Tri>
    </Fig>
  );
}
const Q8 = div(O, B, 1 / 3);
function S8() {
  return (
    <Fig h={250} label="OA が 4、OB が 6、角 AOB が 60 度の三角形 OAB。A から辺 OB に下ろした垂線の足が Q。OQ は b の u 倍" caption="Q は b の何倍のところ？">
      <Tri dim>
        <L a={A} b={Q8} w={1.8} />
        <Sq v={Q8} p={B} q={A} />
        <L a={O} b={Q8} c={ACC} w={3} />
        <Dot p={Q8} />
        <T p={[Q8[0] + 8, Q8[1] + 19]} s="Q" />
        <V p={[(O[0] + Q8[0]) / 2, O[1] + 19]} k="u " v="b" c={ACC} />
      </Tri>
    </Fig>
  );
}
function H8() {
  return (
    <Fig h={250} label="Q は a が b の上に落とす影の先。影の長さは 4 掛ける コサイン 60 度で 2。OB の 6 に対して 3 分の 1" caption="赤い影は 2。OB の 6 に対して 1/3">
      <Tri dim>
        <L a={A} b={Q8} c={HOT} w={1.8} dash="5 4" />
        <Sq v={Q8} p={B} q={A} c={HOT} />
        <L a={O} b={Q8} c={HOT} w={4.5} />
        <Dot p={Q8} />
        <T p={[Q8[0] + 8, Q8[1] + 19]} s="Q" />
        <T p={[(O[0] + Q8[0]) / 2, O[1] + 19]} s="影 2" c={HOT} bold />
        <T p={[276, 46]} s="u ＝ 2/6 ＝ 1/3" c={HOT} bold size={16} />
      </Tri>
    </Fig>
  );
}
function S9() {
  return (
    <Fig h={250} label="OA が 4、OB が 6、角 AOB が 60 度の三角形 OAB。辺 AB を 5 対 6 に内分する点 P と、辺 OB の上の点 C。OP と AC は垂直。OC と CB の比はたずねている値" caption="P が先に決まった。C はどこ？">
      <Tri dim up>
        <Arw a={A} b={C9} c={ACC} w={2.2} />
        <Arw a={O} b={P9} />
        <Sq v={X9} p={P9} q={A} />
        <RatioAB m="⑤" n="⑥" r={5 / 11} />
        <Dot p={P9} />
        <Dot p={C9} />
        <T p={[P9[0] + 11, P9[1] - 6]} s="P" />
        <T p={[C9[0], C9[1] + 19]} s="C" />
        <Q p={[280, 46]} s="OC：CB ＝ ?" />
      </Tri>
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={250} label="P は決まっているので OP の向きは決まる。A から OP に直角に進んで辺 OB に着いた点が C。OC 対 CB は 13 対 8" caption="同じ直角の式を、C の側から解く">
      <Tri dim up>
        <Arw a={O} b={P9} w={2} />
        <Arw a={A} b={C9} c={HOT} w={2.8} />
        <Sq v={X9} p={P9} q={A} c={HOT} />
        <RatioAB m="⑤" n="⑥" r={5 / 11} />
        <RatioOB m="⑬" n="⑧" r={13 / 21} c={HOT} bold />
        <Dot p={P9} />
        <Dot p={C9} c={HOT} />
        <T p={[P9[0] + 11, P9[1] - 6]} s="P" />
        <T p={[C9[0], C9[1] + 19]} s="C" />
        <T p={[280, 34]} s="OP・AC ＝ 0" c={HOT} size={15} />
        <T p={[280, 56]} s="OC：CB ＝ 13：8" c={HOT} bold size={15} />
      </Tri>
    </Fig>
  );
}

/* ---- step10：三角形 ABC、AB = 7、AC = 8、BC = 9 の垂心 ---- */
const g3: Plane = { o: [42, 204], s: 30, x: [0, 9], y: [0, 6] };
const B3 = g3.o;
const C3 = at(g3, 9, 0);
const A3 = at(g3, 11 / 3, Math.sqrt(49 - 121 / 9));
const Fa = foot(A3, B3, C3);
const Fb = foot(B3, A3, C3);
const Fc = foot(C3, A3, B3);
const M3 = div(A3, B3, 4 / 15);
const H3p: Pt = [M3[0] + ((C3[0] - A3[0]) * 11) / 60, M3[1] + ((C3[1] - A3[1]) * 11) / 60];

function Tri3() {
  return (
    <g>
      <polygon points={poly(A3, B3, C3)} fill={FILL} />
      <L a={B3} b={C3} w={1.6} />
      <Arw a={A3} b={B3} />
      <Arw a={A3} b={C3} />
      <T p={[A3[0], A3[1] - 7]} s="A" />
      <T p={[B3[0] - 12, B3[1] + 6]} s="B" />
      <T p={[C3[0] + 13, C3[1] + 6]} s="C" />
      <T p={lab(B3, A3, 0.36, 13)} s="7" />
      <V p={lab(B3, A3, 0.16, 13)} v="b" />
      <T p={lab(A3, C3, 0.66, 14)} s="8" />
      <V p={lab(A3, C3, 0.86, 14)} v="c" />
      <T p={[(B3[0] + C3[0]) / 2 + 20, B3[1] + 19]} s="9" />
    </g>
  );
}
function S10() {
  return (
    <Fig h={246} label="AB が 7、AC が 8、BC が 9 の三角形 ABC。3 つの頂点から向かい合う辺に下ろした 3 本の垂線が 1 点 H で交わる" caption="AH ＝ s b ＋ t c の s は？">
      <Tri3 />
      <L a={A3} b={Fa} c={MUTED} w={1.4} dash="5 4" />
      <L a={B3} b={Fb} c={MUTED} w={1.4} dash="5 4" />
      <L a={C3} b={Fc} c={MUTED} w={1.4} dash="5 4" />
      <Sq v={Fa} p={C3} q={A3} />
      <Sq v={Fb} p={C3} q={B3} />
      <Sq v={Fc} p={B3} q={C3} />
      <Arw a={A3} b={H3p} c={ACC} w={2.4} />
      <Dot p={H3p} />
      <T p={[H3p[0] + 24, H3p[1] + 6]} s="H" />
    </Fig>
  );
}
function H10() {
  return (
    <Fig h={246} label="A と B から下ろした 2 本の垂線の交点が H。A から b の 15 分の 4 だけ進み、c の 60 分の 11 だけ進むと H に着く" caption="直角 2 つで s と t が決まる">
      <Tri3 />
      <L a={A3} b={Fa} c={HOT} w={1.6} dash="5 4" />
      <L a={B3} b={Fb} c={HOT} w={1.6} dash="5 4" />
      <Sq v={Fa} p={C3} q={A3} c={HOT} />
      <Sq v={Fb} p={C3} q={B3} c={HOT} />
      <Arw a={A3} b={M3} c={HOT} w={3} />
      <Arw a={M3} b={H3p} c={HOT} w={3} />
      <Dot p={H3p} />
      <T p={[H3p[0] + 14, H3p[1] + 1]} s="H" />
      <text x={A3[0] - 48} y={A3[1] + 22} fontSize={15} fill={HOT} textAnchor="middle" fontWeight={700}>4/15 b</text>
      <V p={[M3[0] - 40, M3[1] + 17]} k="11/60 " v="c" c={HOT} />
      <T p={[290, 44]} s="s ＝ 4/15" c={HOT} bold size={16} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_measure_01_1>>": S1,
  "<<HGS_math3_vec_measure_01_2>>": S2,
  "<<HGS_math3_vec_measure_01_3>>": S3,
  "<<HGS_math3_vec_measure_01_4>>": S4,
  "<<HGS_math3_vec_measure_01_5>>": S5,
  "<<HGS_math3_vec_measure_01_6>>": S6,
  "<<HGS_math3_vec_measure_01_7>>": S7,
  "<<HGS_math3_vec_measure_01_8>>": S8,
  "<<HGS_math3_vec_measure_01_9>>": S9,
  "<<HGS_math3_vec_measure_01_10>>": S10,
  "<<HGH_math3_vec_measure_01_1>>": H1,
  "<<HGH_math3_vec_measure_01_2>>": H2,
  "<<HGH_math3_vec_measure_01_3>>": H3,
  "<<HGH_math3_vec_measure_01_4>>": H4,
  "<<HGH_math3_vec_measure_01_5>>": H5,
  "<<HGH_math3_vec_measure_01_6>>": H6,
  "<<HGH_math3_vec_measure_01_7>>": H7,
  "<<HGH_math3_vec_measure_01_8>>": H8,
  "<<HGH_math3_vec_measure_01_9>>": H9,
  "<<HGH_math3_vec_measure_01_10>>": H10,
};
