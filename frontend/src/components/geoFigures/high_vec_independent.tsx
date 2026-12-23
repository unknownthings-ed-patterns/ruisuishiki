/** 高校・ベクトル 系列4「1 次独立と 2 通りの表し方」：問題の図（HGS）とヒント3の図（HGH）。
 *  点はすべて基準の 2 本 a・b の係数から計算して置く。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dim, Dot, Fig, HOT, Head, INK, L, MUTED, Q, T, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** 始点 o と、基準の 2 本（画面上の向き）。 */
type Base = { o: Pt; a: Pt; b: Pt };
/** s a ＋ t b の点。 */
const at = (g: Base, s: number, t: number): Pt => [g.o[0] + s * g.a[0] + t * g.b[0], g.o[1] + s * g.a[1] + t * g.b[1]];
const mix = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const mv = (p: Pt, x: number, y: number): Pt => [p[0] + x, p[1] + y];

/** 始点 a → 終点 b の矢印。 */
function V({ a, b, c = INK, w = 2.2, s = 9, dash }: { a: Pt; b: Pt; c?: string; w?: number; s?: number; dash?: string }) {
  const u = unit(a, b);
  return (
    <g>
      <L a={a} b={[b[0] - u[0] * s * 0.8, b[1] - u[1] * s * 0.8]} c={c} w={w} dash={dash} />
      <Head from={a} to={b} c={c} s={s} />
    </g>
  );
}
/** `*a*` のように囲んだ所だけ太字にする文字。 */
function R({ p, s, c = INK, size = 13, anchor = "middle" }: { p: Pt; s: string; c?: string; size?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={p[0]} y={p[1]} fontSize={size} fill={c} textAnchor={anchor}>
      {s.split("*").map((x, i) => (
        <tspan key={i} fontWeight={i % 2 ? 700 : 400}>{x}</tspan>
      ))}
    </text>
  );
}
/** 三角形 OAB（基準の a・b つき）。 */
function Tri({ g, ab = true, children }: { g: Base; ab?: boolean; children?: ReactNode }) {
  const A = at(g, 1, 0), B = at(g, 0, 1);
  return (
    <g>
      <L a={A} b={B} />
      <L a={g.o} b={A} />
      <L a={g.o} b={B} />
      {ab && <V a={g.o} b={A} c={ACC} w={1.8} />}
      {ab && <V a={g.o} b={B} c={ACC} w={1.8} />}
      <T p={mv(g.o, -11, 7)} s="O" />
      <T p={mv(A, 12, 6)} s="A" />
      <T p={mv(B, 0, -8)} s="B" />
      {children}
    </g>
  );
}

/* ---------- step1：タイルの格子点の上の 5 組 ---------- */

const E: Pt = [13, 0], F: Pt = [3, -9];
type Pair = { o: Pt; n: string; u: Pt; v: Pt; k: number; box: [number, number, number, number]; lu: Pt; lv: Pt; hit: boolean };
const PAIRS: Pair[] = [
  { o: [26, 88], n: "①", u: [2, 3], v: [4, 6], k: 2, box: [0, 5, 0, 7], lu: [14, 2], lv: [12, 4], hit: true },
  { o: [207, 72], n: "②", u: [3, -1], v: [-6, 3], k: -2, box: [-7, 3, -1, 4], lu: [4, -7], lv: [5, -8], hit: false },
  { o: [278, 92], n: "③", u: [5, 2], v: [0, 0], k: 0, box: [0, 5, 0, 3], lu: [2, -8], lv: [2, 19], hit: true },
  { o: [66, 180], n: "④", u: [-1, 4], v: [2, -8], k: -2, box: [-2, 3, -8, 5], lu: [-11, 2], lv: [13, 2], hit: true },
  { o: [190, 252], n: "⑤", u: [1, 5], v: [2, 9], k: 2, box: [0, 3, 0, 10], lu: [-12, 4], lv: [16, 8], hit: false },
];
function H1() {
  return (
    <Fig h={296} label="5 組の矢印 u と v を、タイルの角の点の上にかいた図。1 と 4 は u を何倍かすると v に重なり、3 は v が長さ 0。2 と 5 は u を何倍しても、f が 1 枚ぶんずれて v に届かない" caption="u の何倍かで v に届く①④、v が 0 の③が答え">
      {PAIRS.map(({ o, n, u, v, k, box, lu, lv, hit }) => {
        const g: Base = { o, a: E, b: F };
        const U = at(g, u[0], u[1]), W = at(g, v[0], v[1]), K = at(g, u[0] * k, u[1] * k);
        const dots: Pt[] = [];
        for (let i = box[0]; i <= box[1]; i++) for (let j = box[2]; j <= box[3]; j++) dots.push(at(g, i, j));
        const zero = v[0] === 0 && v[1] === 0;
        return (
          <g key={n}>
            {dots.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r="0.9" fill={MUTED} opacity="0.55" />)}
            {!zero && <V a={o} b={W} c={hit ? HOT : INK} w={2} />}
            <V a={o} b={U} c={ACC} w={3} />
            {!hit && <L a={o} b={K} c={MUTED} w={1.2} dash="4 3" />}
            {!hit && <circle cx={K[0]} cy={K[1]} r="3.4" fill="none" stroke={MUTED} strokeWidth="1.4" />}
            {zero ? <Dot p={o} c={HOT} /> : <circle cx={o[0]} cy={o[1]} r="2.2" fill={INK} />}
            <T p={mv(U, lu[0], lu[1])} s="u" c={ACC} size={13} bold />
            <T p={mv(W, lv[0], lv[1])} s={zero ? "v＝0" : "v"} c={hit ? HOT : INK} size={13} bold />
          </g>
        );
      })}
      <T p={[20, 22]} s="①" c={HOT} size={15} bold />
      <T p={[118, 24]} s="②" size={15} />
      <T p={[284, 56]} s="③" c={HOT} size={15} bold />
      <T p={[28, 138]} s="④" c={HOT} size={15} bold />
      <T p={[182, 160]} s="⑤" size={15} />
      <T p={[86, 154]} s="v＝−2u" c={HOT} size={13} bold anchor="start" />
      <T p={[36, 107]} s="v＝2u" c={HOT} size={13} bold anchor="start" />
      <T p={[132, 78]} s="−2u" c={MUTED} size={12} />
      <T p={[264, 160]} s="2u" c={MUTED} size={12} />
      <R p={[262, 210]} s="②⑤は、" size={13} anchor="start" />
      <R p={[262, 228]} s="*f* 1 枚ぶん" size={13} anchor="start" />
      <R p={[262, 246]} s="ずれて届かない" size={13} anchor="start" />
    </Fig>
  );
}

/* ---------- step2・3 ---------- */

const G2: Base = { o: [40, 206], a: [282, 0], b: [72, -182] };
const M = at(G2, 7 / 11, 4 / 11);

function Two({ children }: { children?: ReactNode }) {
  const A = at(G2, 1, 0), B = at(G2, 0, 1);
  return (
    <Tri g={G2}>
      <Dot p={M} />
      <T p={mv(M, 13, -5)} s="M" />
      <T p={mv(mix(A, M, 0.5), 12, -4)} s="4" />
      <T p={mv(mix(M, B, 0.5), 11, -5)} s="7" />
      {children}
    </Tri>
  );
}
function S2() {
  return (
    <Fig h={246} label="三角形 OAB。O から A への矢印が a、O から B への矢印が b。辺 AB を 4 対 7 に内分する点 M と、O から M への矢印" caption="O から M への矢印は、a と b の何倍ずつ？">
      <Two>
        <V a={G2.o} b={M} />
        <T p={[180, 224]} s="a" c={ACC} bold size={15} />
        <T p={[62, 112]} s="b" c={ACC} bold size={15} />
      </Two>
    </Fig>
  );
}
function H2() {
  const X = at(G2, 7 / 11, 0), Y = at(G2, 0, 4 / 11);
  return (
    <Fig h={250} label="三角形 OAB と、AM 対 MB が 4 対 7 の点 M。O から a の 11 分の 7 倍だけ進み、そこから b の 11 分の 4 倍だけ進むと M に着く" caption="a を 7/11、b を 4/11 進むと M に着く">
      <Two>
        <V a={G2.o} b={M} c={INK} w={1.6} />
        <L a={Y} b={M} c={MUTED} w={1.2} dash="4 3" />
        <V a={G2.o} b={X} c={HOT} w={3} />
        <V a={X} b={M} c={HOT} w={3} />
        <L a={mv(Y, -4, 0)} b={mv(Y, 4, 0)} c={MUTED} w={1.4} />
        <R p={[130, 226]} s="*7/11 a*" c={HOT} size={15} />
        <R p={[223, 190]} s="*4/11 b*" c={HOT} size={14} anchor="end" />
        <T p={[300, 224]} s="a" c={ACC} bold size={15} />
        <T p={[74, 74]} s="b" c={ACC} bold size={15} />
      </Two>
    </Fig>
  );
}

const D3 = at(G2, 0, 1 / 6), E3 = at(G2, 2 / 5, 1 / 10);
function Three({ children }: { children?: ReactNode }) {
  return (
    <Tri g={G2}>
      <L a={at(G2, 1, 0)} b={D3} />
      <Dot p={D3} />
      <T p={mv(D3, -13, 0)} s="D" />
      <T p={mv(mix(G2.o, D3, 0.5), -12, 3)} s="1" />
      <T p={mv(mix(D3, at(G2, 0, 1), 0.5), -12, 0)} s="5" />
      {children}
    </Tri>
  );
}
function S3() {
  return (
    <Fig h={246} label="三角形 OAB。辺 OB を 1 対 5 に内分する点 D と、線分 AD。A から D への矢印の 5 分の 3 倍が、A から E への矢印" caption="O から E への矢印は、a と b の何倍ずつ？">
      <Three>
        <V a={at(G2, 1, 0)} b={E3} />
        <Dot p={E3} />
        <T p={mv(E3, 0, -9)} s="E" />
        <T p={[236, 181]} s="AD の 3/5" size={13} />
        <T p={[180, 224]} s="a" c={ACC} bold size={15} />
        <T p={[112, 74]} s="b" c={ACC} bold size={15} />
      </Three>
    </Fig>
  );
}
function H3() {
  const X = at(G2, 2 / 5, 0);
  return (
    <Fig h={250} label="三角形 OAB。O から A へ行き、A から D に向かって 5 分の 3 だけもどると E。E は、a を 5 分の 2 倍、b を 10 分の 1 倍だけ進んだ位置にある" caption="A から 3/5 もどるから、a は 2/5 残る">
      <Three>
        <V a={at(G2, 1, 0)} b={E3} c={INK} w={2.4} />
        <V a={G2.o} b={X} c={HOT} w={3} />
        <V a={X} b={E3} c={HOT} w={3} s={8} />
        <T p={mv(E3, 0, -9)} s="E" />
        <T p={[236, 181]} s="AD の 3/5" size={13} />
        <R p={[96, 226]} s="*2/5 a*" c={HOT} size={15} />
        <R p={[164, 224]} s="*1/10 b*" c={HOT} size={15} anchor="start" />
        <T p={[290, 224]} s="a" c={ACC} bold size={15} />
        <T p={[112, 74]} s="b" c={ACC} bold size={15} />
      </Three>
    </Fig>
  );
}

/* ---------- step4・5・10：2 直線の交点 ---------- */

const G4: Base = { o: [40, 246], a: [282, 0], b: [54, -222] };
/** C ＝ c a、D ＝ d b、AP ＝ k AD。 */
type Cross = { c: number; d: number; k: number; oc: [string, string]; od: [string, string] };
const X4: Cross = { c: 3 / 4, d: 1 / 6, k: 2 / 7, oc: ["3", "1"], od: ["1", "5"] };
const X5: Cross = { c: 7 / 10, d: 5 / 14, k: 2 / 5, oc: ["7", "3"], od: ["5", "9"] };
const X10: Cross = { c: 7 / 12, d: 1 / 7, k: 5 / 11, oc: ["", ""], od: ["1", "6"] };

function Crossing({ x, line = INK, bc = INK, children }: { x: Cross; line?: string; bc?: string; children?: ReactNode }) {
  const A = at(G4, 1, 0), B = at(G4, 0, 1), C = at(G4, x.c, 0), D = at(G4, 0, x.d);
  return (
    <Tri g={G4} ab={false}>
      <L a={A} b={D} c={line} w={1.4} />
      <L a={B} b={C} c={bc} w={1.4} />
      <Dot p={C} />
      <Dot p={D} />
      <T p={mv(C, 0, 18)} s="C" />
      <T p={mv(D, -13, 2)} s="D" />
      <T p={mv(mix(G4.o, D, 0.5), -12, 4)} s={x.od[0]} />
      <T p={mv(mix(D, B, 0.5), -12, 2)} s={x.od[1]} />
      {x.oc[0] && <T p={mv(mix(G4.o, C, 0.5), 0, 18)} s={x.oc[0]} />}
      {x.oc[1] && <T p={mv(mix(C, A, 0.5), 0, 18)} s={x.oc[1]} />}
      {children}
    </Tri>
  );
}
const cp = (x: Cross): Pt => at(G4, 1 - x.k, x.k * x.d);

function SCross({ x, label, lp }: { x: Cross; label: string; lp: Pt }) {
  const P = cp(x);
  return (
    <Fig h={288} label={label} caption="A から P への矢印は、A から D への矢印の何倍？">
      <Crossing x={x} line={MUTED} bc={MUTED}>
        <V a={at(G4, 1, 0)} b={P} c={ACC} />
        <V a={at(G4, 0, 1)} b={P} c={ACC} />
        <Dot p={P} />
        <T p={mv(P, lp[0], lp[1])} s="P" />
      </Crossing>
    </Fig>
  );
}
const S4 = () => <SCross x={X4} lp={[12, -8]} label="三角形 OAB。OC 対 CA が 3 対 1 の点 C と、OD 対 DB が 1 対 5 の点 D。線分 AD と線分 BC の交点 P へ、A からの矢印と B からの矢印が向かっている" />;
const S5 = () => <SCross x={X5} lp={[13, -5]} label="三角形 OAB。OC 対 CA が 7 対 3 の点 C と、OD 対 DB が 5 対 9 の点 D。線分 AD と線分 BC の交点 P へ、A からの矢印と B からの矢印が向かっている" />;

function HCross({ x, label, one, two, k, pk, p1, p2, lp }: { x: Cross; label: string; one: string; two: string; k: string; pk: Pt; p1: Pt; p2: Pt; lp: Pt }) {
  const P = cp(x);
  return (
    <Fig h={288} label={label} caption="2 本の道の行き先は同じ P。だから係数も同じ">
      <Crossing x={x} line={MUTED} bc={MUTED}>
        <V a={at(G4, 1, 0)} b={P} c={HOT} w={3} />
        <V a={at(G4, 0, 1)} b={P} c={ACC} w={3} />
        <Dot p={P} />
        <T p={mv(P, lp[0], lp[1])} s="P" />
        <T p={p1} s="①" c={HOT} size={15} bold />
        <T p={p2} s="②" c={ACC} size={15} bold />
        <T p={[176, 30]} s="OP の 2 通りの書き方" size={12} c={MUTED} anchor="start" />
        <R p={[176, 52]} s={one} c={HOT} size={14} anchor="start" />
        <R p={[176, 74]} s={two} c={ACC} size={14} anchor="start" />
        <R p={[186, 96]} s="*a*：O→A　*b*：O→B" c={MUTED} size={12} anchor="start" />
        <T p={pk} s={k} c={HOT} size={16} bold anchor="start" />
      </Crossing>
    </Fig>
  );
}
const H4 = () => (
  <HCross
    x={X4}
    one="① (1−k)*a*＋(k/6)*b*"
    two="② (3ℓ/4)*a*＋(1−ℓ)*b*"
    k="k＝2/7"
    pk={[262, 160]}
    p1={[284, 232]}
    p2={[142, 128]}
    lp={[12, -8]}
    label="三角形 OAB と交点 P。A から AD の k 倍進む道と、B から BC の l 倍進む道が、同じ点 P に着く。a の係数どうし、b の係数どうしが等しいので k は 7 分の 2"
  />
);
const H5 = () => (
  <HCross
    x={X5}
    one="① (1−k)*a*＋(5k/14)*b*"
    two="② (7ℓ/10)*a*＋(1−ℓ)*b*"
    k="k＝2/5"
    pk={[270, 160]}
    p1={[256, 214]}
    p2={[142, 128]}
    lp={[13, -5]}
    label="三角形 OAB と交点 P。A から AD の k 倍進む道と、B から BC の l 倍進む道が、同じ点 P に着く。a の係数どうし、b の係数どうしが等しいので k は 5 分の 2"
  />
);

function Ten({ hint }: { hint?: boolean }) {
  const P = cp(X10), A = at(G4, 1, 0), D = at(G4, 0, X10.d), C = at(G4, X10.c, 0);
  return (
    <Crossing x={X10} bc={hint ? HOT : INK}>
      <Dot p={P} />
      <T p={mv(P, 11, -9)} s="P" />
      <T p={mv(mix(A, P, 0.5), 4, -8)} s="5" />
      <T p={mv(mix(P, D, 0.5), 0, -8)} s="6" />
      {hint && <L a={G4.o} b={C} c={HOT} w={3} />}
      {hint && <L a={C} b={A} c={HOT} w={3} />}
      {hint && <Dot p={C} c={HOT} />}
    </Crossing>
  );
}
function S10() {
  return (
    <Fig h={288} label="三角形 OAB。OD 対 DB が 1 対 6 の点 D と、辺 OA 上の点 C。線分 AD と線分 BC の交点 P は、AP 対 PD が 5 対 6。OC 対 CA はたずねている比" caption="AP : PD＝5 : 6 になるとき、OC : CA は？">
      <Ten />
      <Q p={[118, 265]} />
      <Q p={[268, 265]} />
    </Fig>
  );
}
function H10() {
  return (
    <Fig h={288} label="三角形 OAB。P は AD を 5 対 6 に分ける点なので、a の 11 分の 6 倍と b の 77 分の 5 倍を足した位置に決まる。B と P を通る直線が OA と交わる点が C で、OC 対 CA は 7 対 5" caption="先に決まった P と B を結ぶと、C が決まる">
      <Ten hint />
      <T p={[118, 266]} s="7" c={HOT} size={17} bold />
      <T p={[268, 266]} s="5" c={HOT} size={17} bold />
      <T p={[176, 40]} s="先に決まる P の位置" size={12} c={MUTED} anchor="start" />
      <R p={[176, 62]} s="(6/11)*a*＋(5/77)*b*" size={14} anchor="start" />
      <R p={[176, 84]} s="*a*：O→A　*b*：O→B" c={MUTED} size={12} anchor="start" />
    </Fig>
  );
}

/* ---------- step6：外分 ---------- */

const G6: Base = { o: [122, 236], a: [190, 0], b: [8, -67] };
function Six({ hint }: { hint?: boolean }) {
  const A = at(G6, 1, 0), B = at(G6, 0, 1), C = at(G6, 1 / 6, 0), D = at(G6, 0, 9 / 4), P = at(G6, -1 / 3, 3);
  return (
    <g>
      <L a={G6.o} b={A} />
      <L a={A} b={B} />
      <L a={G6.o} b={B} />
      <L a={B} b={D} dash="5 4" />
      <L a={A} b={mix(A, P, 1.06)} c={hint ? MUTED : INK} w={1.4} />
      <L a={C} b={mix(C, P, 1.06)} w={1.4} />
      {hint && <V a={A} b={P} c={HOT} w={3} />}
      <Dot p={C} />
      <Dot p={D} />
      <Dot p={P} />
      <T p={mv(G6.o, -11, 9)} s="O" />
      <T p={mv(A, 12, 6)} s="A" />
      <T p={mv(B, 15, -2)} s="B" />
      <T p={mv(C, 6, 19)} s="C" />
      <T p={mv(D, 14, -4)} s="D" />
      <T p={mv(P, -14, 6)} s="P" />
      <T p={[137, 255]} s="1" size={13} />
      <T p={[236, 255]} s="5" size={13} />
      <Dim a={[80, 236]} b={[97, 236 - 150.75]} />
    </g>
  );
}
function S6() {
  return (
    <Fig h={284} label="三角形 OAB。OC 対 CA が 1 対 5 の点 C と、OB を 9 対 5 に外分する、B の向こう側の点 D。直線 AD と直線 BC の交点が P" caption="A から P への矢印は、A から D への矢印の何倍？">
      <Six />
      <T p={[74, 164]} s="9" />
      <T p={[145, 126]} s="5" />
    </Fig>
  );
}
function H6() {
  const A = at(G6, 1, 0), D = at(G6, 0, 9 / 4), P = at(G6, -1 / 3, 3);
  return (
    <Fig h={284} label="三角形 OAB と、OB を 9 対 5 に外分する点 D。A から D へ進み、さらに先へ進むと P。AD 対 DP は 3 対 1 なので、AP は AD の 3 分の 4 倍" caption="A から D を通りこした先に P がある">
      <Six hint />
      <R p={[78, 158]} s="OD＝" size={13} anchor="end" />
      <R p={[78, 175]} s="9/4 *b*" size={13} anchor="end" />
      <T p={mv(mix(A, D, 0.5), 12, -5)} s="3" c={HOT} size={16} bold />
      <T p={mv(mix(D, P, 0.5), 10, -6)} s="1" c={HOT} size={16} bold />
      <T p={[232, 96]} s="AD の 4/3" c={HOT} size={15} bold anchor="start" />
      <T p={[145, 126]} s="5" size={13} />
      <T p={[113, 210]} s="b" bold />
    </Fig>
  );
}

/* ---------- step7：直線 AB に乗せる ---------- */

const R7 = at(G2, 7 / 8, 1 / 4), Q7 = at(G2, 7 / 9, 2 / 9);
function S7() {
  const X = at(G2, 7 / 8, 0);
  return (
    <Fig h={250} label="三角形 OAB。O から a を 8 分の 7 倍、b を 4 分の 1 倍だけ進んだ点が R。直線 OR と直線 AB の交点が Q" caption="Q が直線 AB の上なら、OQ は OR の何倍？">
      <Tri g={G2}>
        <V a={G2.o} b={X} w={2.4} />
        <V a={X} b={R7} w={2.4} s={8} />
        <L a={G2.o} b={mix(G2.o, R7, 1.12)} c={MUTED} w={1.4} />
        <Dot p={R7} />
        <Dot p={Q7} c={ACC} />
        <T p={mv(R7, 5, -9)} s="R" />
        <T p={mv(Q7, -1, -11)} s="Q" c={ACC} />
        <R p={[150, 226]} s="7/8 *a*" size={14} />
        <R p={[316, 186]} s="1/4 *b*" size={13} anchor="start" />
        <T p={[62, 112]} s="b" c={ACC} bold size={15} />
      </Tri>
    </Fig>
  );
}
function H7() {
  const X = at(G2, 7 / 9, 0);
  return (
    <Fig h={250} label="三角形 OAB。R は係数の和が 8 分の 9 で、直線 AB の外。R への矢印を 9 分の 8 倍に縮めた Q は、a の 9 分の 7 倍と b の 9 分の 2 倍で、係数の和が 1 になり、直線 AB に乗る" caption="8/9 倍に縮めると、和が 1 になって AB に乗る">
      <Tri g={G2}>
        <L a={Q7} b={R7} c={MUTED} w={1.6} dash="4 3" />
        <V a={G2.o} b={Q7} w={1.8} />
        <V a={G2.o} b={X} c={HOT} w={3} />
        <V a={X} b={Q7} c={HOT} w={3} s={8} />
        <Dot p={R7} />
        <T p={mv(R7, 5, -9)} s="R" />
        <T p={mv(Q7, -1, -11)} s="Q" />
        <R p={[140, 226]} s="*7/9 a*" c={HOT} size={15} />
        <R p={[258, 226]} s="*2/9 b*" c={HOT} size={15} anchor="start" />
        <T p={[62, 112]} s="b" c={ACC} bold size={15} />
        <T p={[192, 34]} s="係数の和" size={12} c={MUTED} anchor="start" />
        <T p={[192, 54]} s="R：7/8＋1/4＝9/8" size={13} anchor="start" />
        <T p={[192, 75]} s="Q：7/9＋2/9＝1" size={14} c={HOT} bold anchor="start" />
      </Tri>
    </Fig>
  );
}

/* ---------- step8・9：平行四辺形 ---------- */

const G8: Base = { o: [34, 204], a: [236, 0], b: [54, -164] };
const PM = at(G8, 1, 1 / 7), PN = at(G8, 2 / 9, 1), PP = at(G8, 2 / 3, 3 / 7), PQ = at(G8, 14 / 23, 9 / 23);
function Para({ line = INK, children }: { line?: string; children?: ReactNode }) {
  const A = at(G8, 1, 0), B = at(G8, 0, 1), C = at(G8, 1, 1);
  return (
    <g>
      <L a={G8.o} b={A} />
      <L a={A} b={C} />
      <L a={C} b={B} />
      <L a={B} b={G8.o} />
      <L a={B} b={PM} c={line} w={1.4} />
      <L a={A} b={PN} c={line} w={1.4} />
      <Dot p={PM} />
      <Dot p={PN} />
      <T p={mv(G8.o, -11, 7)} s="O" />
      <T p={mv(A, 6, 17)} s="A" />
      <T p={mv(B, -11, -3)} s="B" />
      <T p={mv(C, 11, -3)} s="C" />
      <T p={mv(PM, 15, -1)} s="M" />
      <T p={mv(PN, 0, -9)} s="N" />
      {children}
    </g>
  );
}
function Ratios({ m = true }: { m?: boolean }) {
  return (
    <g>
      {m && <T p={mv(mix(at(G8, 1, 0), PM, 0.5), 11, 9)} s="1" size={13} />}
      <T p={mv(mix(PM, at(G8, 1, 1), 0.5), 13, 4)} s="6" size={13} />
      {m && <T p={mv(mix(at(G8, 0, 1), PN, 0.5), 0, -8)} s="2" size={13} />}
      <T p={mv(mix(PN, at(G8, 1, 1), 0.5), 0, -8)} s="7" size={13} />
    </g>
  );
}
function S8() {
  return (
    <Fig h={248} label="平行四辺形 OACB。辺 AC 上に AM 対 MC が 1 対 6 の点 M、辺 BC 上に BN 対 NC が 2 対 7 の点 N。直線 BM と直線 AN の交点が P" caption="B から P への矢印は、B から M への矢印の何倍？">
      <Para>
        <Ratios />
        <V a={G8.o} b={at(G8, 1, 0)} c={ACC} />
        <V a={G8.o} b={at(G8, 0, 1)} c={ACC} />
        <T p={[152, 222]} s="a" c={ACC} bold size={15} />
        <T p={[48, 122]} s="b" c={ACC} bold size={15} />
        <Dot p={PP} />
        <T p={mv(PP, 4, -10)} s="P" />
      </Para>
    </Fig>
  );
}
function H8() {
  const A = at(G8, 1, 0), B = at(G8, 0, 1);
  return (
    <Fig h={248} label="平行四辺形 OACB。A から M への矢印は b の 7 分の 1 倍、B から N への矢印は a の 9 分の 2 倍。BP は BM の 3 分の 2 倍" caption="M は A から 1/7 b、N は B から 2/9 a の寄り道">
      <Para line={MUTED}>
        <Ratios m={false} />
        <V a={G8.o} b={A} c={ACC} />
        <V a={G8.o} b={B} c={ACC} />
        <V a={A} b={PM} c={HOT} w={3} s={8} />
        <V a={B} b={PN} c={HOT} w={3} />
        <V a={B} b={PP} w={2.4} />
        <T p={[152, 222]} s="a" c={ACC} bold size={15} />
        <T p={[48, 122]} s="b" c={ACC} bold size={15} />
        <R p={[290, 201]} s="*1/7 b*" c={HOT} size={14} anchor="start" />
        <R p={[104, 24]} s="*2/9 a*" c={HOT} size={14} />
        <Dot p={PP} />
        <T p={mv(PP, 4, -10)} s="P" />
        <T p={[126, 116]} s="BM の 2/3" c={HOT} size={15} bold />
      </Para>
    </Fig>
  );
}
function Nine({ hint }: { hint?: boolean }) {
  return (
    <Para line={MUTED}>
      <Ratios />
      <L a={at(G8, 1, 0)} b={at(G8, 0, 1)} w={1.6} />
      {hint ? <L a={G8.o} b={PQ} c={HOT} w={3} /> : <L a={G8.o} b={PP} w={2} />}
      {hint && <L a={PQ} b={PP} c={ACC} w={3.4} />}
      <Dot p={PP} />
      <Dot p={PQ} c={hint ? HOT : INK} />
      <T p={mv(PP, 13, -3)} s="P" />
      <T p={mv(PQ, -10, 21)} s="Q" />
    </Para>
  );
}
function S9() {
  return (
    <Fig h={248} label="平行四辺形 OACB。AM 対 MC が 1 対 6、BN 対 NC が 2 対 7。直線 BM と直線 AN の交点が P、直線 OP と直線 AB の交点が Q" caption="OP の長さは、PQ の長さの何倍？">
      <Nine />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={270} label="平行四辺形 OACB と点 P、Q。P は係数の和が 21 分の 23、Q は直線 AB の上なので係数の和が 1。OQ 対 QP は 21 対 2" caption="和が 23/21 と 1。OP : OQ＝23 : 21">
      <Nine hint />
      <T p={[104, 168]} s="21" c={HOT} size={16} bold />
      <L a={mv(mix(PQ, PP, 0.5), 0, 3)} b={[214, 174]} c={MUTED} w={1} />
      <T p={[216, 189]} s="2" c={ACC} size={16} bold />
      <T p={[34, 240]} s="係数の和　P：2/3＋3/7＝23/21" size={13} anchor="start" />
      <T p={[250, 240]} s="Q：1" size={14} c={HOT} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_independent_01_2>>": S2,
  "<<HGS_math3_vec_independent_01_3>>": S3,
  "<<HGS_math3_vec_independent_01_4>>": S4,
  "<<HGS_math3_vec_independent_01_5>>": S5,
  "<<HGS_math3_vec_independent_01_6>>": S6,
  "<<HGS_math3_vec_independent_01_7>>": S7,
  "<<HGS_math3_vec_independent_01_8>>": S8,
  "<<HGS_math3_vec_independent_01_9>>": S9,
  "<<HGS_math3_vec_independent_01_10>>": S10,
  "<<HGH_math3_vec_independent_01_1>>": H1,
  "<<HGH_math3_vec_independent_01_2>>": H2,
  "<<HGH_math3_vec_independent_01_3>>": H3,
  "<<HGH_math3_vec_independent_01_4>>": H4,
  "<<HGH_math3_vec_independent_01_5>>": H5,
  "<<HGH_math3_vec_independent_01_6>>": H6,
  "<<HGH_math3_vec_independent_01_7>>": H7,
  "<<HGH_math3_vec_independent_01_8>>": H8,
  "<<HGH_math3_vec_independent_01_9>>": H9,
  "<<HGH_math3_vec_independent_01_10>>": H10,
};
