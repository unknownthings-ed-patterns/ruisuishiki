/**
 * 系列40「平行線と線分の比・中点連結定理」の、問題の図（MGS）とヒント3の図（MGH）。
 * 座標は問題の値から計算する。比は、もとになる長さ 1 つ分のくぎり（Cuts）を線の上に見せる。
 * step1・4・6・9・10 のヒント3の図は、問題の図 figuresMiddleGeo40.tsx と同じ形・同じ向き。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, T, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
/** 直線 p1p2 と p3p4 の交点。 */
function inter(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const den = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const t = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / den;
  return lerp(p1, p2, t);
}
/** o から p への向き（度・反時計回り）。 */
const dir = (o: Pt, p: Pt) => (Math.atan2(o[1] - p[1], p[0] - o[0]) * 180) / Math.PI;
/** 線分 ab を n 等分するくぎり。 */
function Cuts({ a, b, n, c = HOT, s = 5 }: { a: Pt; b: Pt; n: number; c?: string; s?: number }) {
  const u = unit(a, b);
  return (
    <g>
      {Array.from({ length: n - 1 }, (_, i) => {
        const m = lerp(a, b, (i + 1) / n);
        return <L key={i} a={[m[0] - u[1] * s, m[1] + u[0] * s]} b={[m[0] + u[1] * s, m[1] - u[0] * s]} c={c} w={1.6} />;
      })}
    </g>
  );
}
/** 等しい長さの印を k 本。 */
function Ticks({ a, b, k = 1, c = INK }: { a: Pt; b: Pt; k?: number; c?: string }) {
  const u = unit(a, b);
  const m = lerp(a, b, 0.5);
  return (
    <g>
      {Array.from({ length: k }, (_, i) => {
        const o = (i - (k - 1) / 2) * 4.5;
        const p: Pt = [m[0] + u[0] * o, m[1] + u[1] * o];
        return <L key={i} a={[p[0] - u[1] * 5, p[1] + u[0] * 5]} b={[p[0] + u[1] * 5, p[1] - u[0] * 5]} c={c} w={1.5} />;
      })}
    </g>
  );
}
/** 平行の印（線分 ab の t のところの矢じり）。 */
function Par({ a, b, c = INK, t = 0.5 }: { a: Pt; b: Pt; c?: string; t?: number }) {
  const u = unit(a, b);
  const m = lerp(a, b, t);
  return (
    <polyline
      points={poly([m[0] - u[0] * 6 - u[1] * 4, m[1] - u[1] * 6 + u[0] * 4], m, [m[0] - u[0] * 6 + u[1] * 4, m[1] - u[1] * 6 - u[0] * 4])}
      fill="none"
      stroke={c}
      strokeWidth="1.3"
    />
  );
}
/** 線分 ab から off だけ離した点（a→b に進むときの右手側が正）。 */
const off = (a: Pt, b: Pt, d: number, t = 0.5): Pt => {
  const u = unit(a, b);
  const m = lerp(a, b, t);
  return [m[0] - u[1] * d, m[1] + u[0] * d];
};
const low = (p: Pt): Pt => [p[0], p[1] + 4.5];
/** 線分のわきの長さ。 */
function Len({ a, b, d, s, c = INK, size = 13, bold = false, t = 0.5 }: { a: Pt; b: Pt; d: number; s: string; c?: string; size?: number; bold?: boolean; t?: number }) {
  return <T p={low(off(a, b, d, t))} s={s} c={c} size={size} bold={bold} />;
}
/** 線分 ab に平行な寸法線。 */
const SDim = ({ a, b, d }: { a: Pt; b: Pt; d: number }) => <Dim a={off(a, b, d, 0)} b={off(a, b, d, 1)} />;

/** AB・BC・CA の長さ（cm）と 1 cm の画素から、B を左下に置いた三角形。 */
function tri(ab: number, bc: number, ac: number, u: number, B: Pt): [Pt, Pt, Pt] {
  const x = (ab * ab + bc * bc - ac * ac) / (2 * bc);
  return [[B[0] + x * u, B[1] - Math.sqrt(ab * ab - x * x) * u], B, [B[0] + bc * u, B[1]]];
}
function Names({ A, B, C }: { A: Pt; B: Pt; C: Pt }) {
  return (
    <g>
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 11, B[1] + 6]} s="B" />
      <T p={[C[0] + 11, C[1] + 6]} s="C" />
    </g>
  );
}

/* ---------- step1・2：AB 10・BC 15・AC 15、DE は A から 4/10 ---------- */

const T1 = tri(10, 15, 15, 18, [48, 204]);
const D1 = lerp(T1[0], T1[1], 0.4);
const E1 = lerp(T1[0], T1[2], 0.4);

function H1() {
  const [A, B, C] = T1;
  return (
    <Fig h={254} label="三角形 ABC と、BC に平行な DE。AB は 2 センチメートルずつ 5 つに、BC は 3 センチメートルずつ 5 つに分かれる。AD は 2 つ分、DE も 2 つ分で 6 センチメートル" caption="AD は AB の 5 つ分のうち 2 つ分。DE も BC の 2 つ分">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(A, D1, E1)} fill={FILL} stroke="none" />
      <L a={A} b={D1} c={HOT} w={2.4} />
      <L a={D1} b={E1} c={HOT} w={2.4} />
      <Cuts a={A} b={B} n={5} />
      <Cuts a={D1} b={E1} n={2} />
      <Cuts a={B} b={C} n={5} />
      <Len a={A} b={D1} d={24} s="4 cm" />
      <Len a={D1} b={B} d={26} s="6 cm" />
      <T p={[(D1[0] + E1[0]) / 2, D1[1] + 20]} s="6 cm" c={HOT} size={15} bold />
      <T p={[(B[0] + C[0]) / 2, B[1] + 20]} s="15 cm" size={13} />
      <Names A={A} B={B} C={C} />
      <T p={[D1[0] - 11, D1[1] + 7]} s="D" />
      <T p={[E1[0] + 11, E1[1]]} s="E" />
    </Fig>
  );
}

function S2() {
  const [A, B, C] = T1;
  return (
    <Fig h={244} label="三角形 ABC。辺 AB 上に点 D、辺 AC 上に点 E があり、DE と BC は平行。AD は 4 センチメートル、DB は 6 センチメートル、AE は 6 センチメートル。EC は はてな" caption="DE と BC は平行。EC は何 cm？">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={D1} b={E1} c={ACC} w={2} />
      <Par a={D1} b={E1} c={ACC} />
      <Par a={B} b={C} c={ACC} />
      <Len a={A} b={D1} d={24} s="4 cm" />
      <Len a={D1} b={B} d={26} s="6 cm" />
      <Len a={A} b={E1} d={-20} s="6 cm" />
      <Q p={low(off(E1, C, -22))} s="? cm" />
      <Names A={A} B={B} C={C} />
      <T p={[D1[0] - 11, D1[1] + 7]} s="D" />
      <T p={[E1[0] + 11, E1[1]]} s="E" />
    </Fig>
  );
}

function H2() {
  const [A, B, C] = T1;
  return (
    <Fig h={244} label="三角形 ABC に、BC に平行な線を等しいはばで引いた図。AB は 2 センチメートルずつ、AC は 3 センチメートルずつに分かれ、どちらも D・E の上が 2 つ分、下が 3 つ分。EC は 9 センチメートル" caption="AB も AC も、上が 2 つ分、下が 3 つ分">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      {[1, 3, 4].map((k) => (
        <L key={k} a={lerp(A, B, k / 5)} b={lerp(A, C, k / 5)} c={MUTED} w={1} dash="4 4" />
      ))}
      <L a={D1} b={E1} c={ACC} w={2} />
      <Par a={D1} b={E1} c={ACC} />
      <Par a={B} b={C} c={ACC} />
      <L a={E1} b={C} c={HOT} w={2.6} />
      <Cuts a={A} b={B} n={5} />
      <Cuts a={A} b={C} n={5} />
      <Len a={A} b={D1} d={26} s="4 cm" />
      <Len a={D1} b={B} d={26} s="6 cm" />
      <Len a={A} b={E1} d={-21} s="6 cm" />
      <Len a={E1} b={C} d={-22} s="9 cm" c={HOT} size={15} bold />
      <Names A={A} B={B} C={C} />
      <T p={[D1[0] - 12, D1[1] + 7]} s="D" />
      <T p={[E1[0] + 12, E1[1] - 1]} s="E" />
    </Fig>
  );
}

/* ---------- step3：AB 12・AC 15・BC 14、DE は A から 1/3 ---------- */

const T3 = tri(12, 14, 15, 14, [86, 192]);
const D3 = lerp(T3[0], T3[1], 1 / 3);
const E3 = lerp(T3[0], T3[2], 1 / 3);

function Base3({ hint }: { hint: boolean }) {
  const [A, B, C] = T3;
  return (
    <g>
      <polygon points={poly(A, B, C)} fill={hint ? "none" : FILL} stroke={INK} strokeWidth="1.6" />
      {hint && <L a={lerp(A, B, 2 / 3)} b={lerp(A, C, 2 / 3)} c={MUTED} w={1} dash="4 4" />}
      <L a={D3} b={E3} c={ACC} w={2} />
      <Par a={D3} b={E3} c={ACC} />
      <Par a={B} b={C} c={ACC} />
      <SDim a={A} b={B} d={50} />
      <T p={[off(A, B, 56)[0], off(A, B, 56)[1] + 2]} s="12 cm" size={13} anchor="end" />
      <Len a={A} b={E3} d={-20} s="5 cm" />
      <Len a={E3} b={C} d={-24} s="10 cm" />
      <Names A={A} B={B} C={C} />
      <T p={[D3[0] - 12, D3[1] + 6]} s="D" />
      <T p={[E3[0] + 12, E3[1]]} s="E" />
    </g>
  );
}
const S3 = () => (
  <Fig h={232} label="三角形 ABC。辺 AB 上に点 D、辺 AC 上に点 E があり、DE と BC は平行。AE は 5 センチメートル、EC は 10 センチメートル、AB は 12 センチメートル。AD は はてな" caption="AB の全体が 12 cm。AD は何 cm？">
    <Base3 hint={false} />
    <Q p={[off(T3[0], D3, 14)[0] + 2, off(T3[0], D3, 14)[1] + 3]} />
  </Fig>
);
const H3 = () => (
  <Fig h={232} label="三角形 ABC。AC は 5 センチメートルずつ 3 つに分かれ、BC に平行な線で AB も 3 つに分かれる。1 つ分は 4 センチメートルで、AD は 4 センチメートル" caption="AC が 3 つ分なら、AB も 3 つ分。12 ÷ 3 ＝ 4">
    <Base3 hint />
    <L a={T3[0]} b={D3} c={HOT} w={2.8} />
    <Cuts a={T3[0]} b={T3[1]} n={3} />
    <Cuts a={T3[0]} b={T3[2]} n={3} />
    <Len a={T3[0]} b={D3} d={25} s="4 cm" c={HOT} size={14} bold />
  </Fig>
);

/* ---------- step4：p は sin 0.9、q は sin 0.45（問題の図と同じ傾き） ---------- */

function H4() {
  const u = 17;
  const cp = Math.sqrt(1 - 0.81), cq = Math.sqrt(1 - 0.45 * 0.45);
  const ys = [36, 36 + 2.7 * u, 36 + 7.2 * u];
  const at = (x: number, c: number, k: number, len: number): Pt => [x + len * u * c, ys[k]];
  const P = [at(268, cp, 0, 0), at(268, cp, 1, 3), at(268, cp, 2, 8)];
  const R = [at(56, cp, 0, 0), at(56, cp, 1, 3), at(56, cp, 2, 8)];
  const S = [at(56, cq, 0, 0), at(56, cq, 1, 6), at(56, cq, 2, 16)];
  return (
    <Fig h={210} label="平行な 3 直線 l・m・n と、交わる 2 直線 p・q。q と l の交点を通り p に平行な赤い直線を引くと、赤い直線の上でも 3 センチメートルと 5 センチメートル。q の上は 6 センチメートルと 10 センチメートル" caption="p を左へずらすと、Step 2 の三角形が現れる">
      <polygon points={poly(R[0], R[2], S[2])} fill={FILL} stroke="none" />
      {ys.map((y, i) => (
        <g key={i}>
          <L a={[16, y]} b={[338, y]} w={1.3} />
          <T p={[348, y + 5]} s={["ℓ", "m", "n"][i]} it />
        </g>
      ))}
      <L a={lerp(P[0], P[2], -0.12)} b={lerp(P[0], P[2], 1.06)} c={ACC} w={1.7} />
      <L a={lerp(S[0], S[2], -0.06)} b={lerp(S[0], S[2], 1.03)} c={ACC} w={1.7} />
      <L a={lerp(R[0], R[2], -0.12)} b={lerp(R[0], R[2], 1.06)} c={HOT} w={2.2} />
      <T p={[P[0][0] - 13, 28]} s="p" c={ACC} it />
      <T p={[S[0][0] - 24, 28]} s="q" c={ACC} it />
      <Len a={P[0]} b={P[1]} d={-20} s="3 cm" />
      <Len a={P[1]} b={P[2]} d={-20} s="5 cm" />
      <Len a={R[0]} b={R[1]} d={20} s="3 cm" c={HOT} />
      <Len a={R[1]} b={R[2]} d={20} s="5 cm" c={HOT} />
      <Len a={S[0]} b={S[1]} d={-17} s="6 cm" t={0.56} />
      <Len a={S[1]} b={S[2]} d={-18} s="10 cm" c={HOT} size={15} bold />
      {[...P, ...R, ...S].map((p, i) => (
        <Dot key={i} p={p} />
      ))}
    </Fig>
  );
}

/* ---------- step5：AD 6・BC 14、E は AB を 1:3 に分ける点 ---------- */

const u5 = 18;
const B5: Pt = [48, 200], C5: Pt = [48 + 14 * u5, 200], A5: Pt = [104, 48], D5: Pt = [104 + 6 * u5, 48];
const E5 = lerp(A5, B5, 0.25), F5 = lerp(D5, C5, 0.25);

function Base5() {
  return (
    <g>
      <polygon points={poly(A5, B5, C5, D5)} fill="none" stroke={INK} strokeWidth="1.6" />
      <Par a={A5} b={D5} />
      <Par a={B5} b={C5} />
      <Len a={A5} b={D5} d={-14} s="6 cm" />
      <Len a={B5} b={C5} d={16} s="14 cm" />
      <T p={[A5[0] - 9, A5[1] - 5]} s="A" />
      <T p={[B5[0] - 11, B5[1] + 6]} s="B" />
      <T p={[C5[0] + 11, C5[1] + 6]} s="C" />
      <T p={[D5[0] + 9, D5[1] - 5]} s="D" />
      <T p={[E5[0] - 13, E5[1] + 4]} s="E" />
      <T p={[F5[0] + 13, F5[1] + 4]} s="F" />
    </g>
  );
}
const S5 = () => (
  <Fig h={246} label="台形 ABCD。上の辺 AD は 6 センチメートル、下の辺 BC は 14 センチメートルで平行。辺 AB 上の点 E は AE と EB が 1 対 3 になる点。E を通り BC に平行な直線が辺 DC と F で交わる。EF は はてな" caption="AE：EB ＝ 1：3。EF は BC と平行。EF は何 cm？">
    <polygon points={poly(A5, B5, C5, D5)} fill={FILL} stroke="none" />
    <Base5 />
    <Par a={E5} b={F5} c={ACC} />
    <L a={E5} b={F5} c={ACC} w={2} />
    <Q p={[(E5[0] + F5[0]) / 2, E5[1] + 21]} s="? cm" />
    <Len a={A5} b={E5} d={15} s="1" />
    <Len a={E5} b={B5} d={15} s="3" />
  </Fig>
);
function H5() {
  const G = inter(A5, C5, E5, F5);
  return (
    <Fig h={246} label="台形 ABCD に対角線 AC を引き、EF との交点を G とする。AB も DC も 4 つに等分され、E と F は上から 1 つ目。EG は 3.5 センチメートル、GF は 4.5 センチメートル、EF は 8 センチメートル" caption="EG は BC の 1/4、GF は AD の 3/4">
      <polygon points={poly(A5, B5, C5)} fill={FILL} stroke="none" />
      <Base5 />
      <L a={A5} b={C5} c={HOT} w={1.6} dash="6 4" />
      <L a={E5} b={G} c={HOT} w={2.8} />
      <L a={G} b={F5} c={HOT} w={2.8} />
      <Cuts a={A5} b={B5} n={4} />
      <Cuts a={D5} b={C5} n={4} />
      <Dot p={G} />
      <T p={[G[0] + 3, G[1] - 8]} s="G" />
      <T p={[(E5[0] + G[0]) / 2, E5[1] + 17]} s="3.5" c={HOT} size={13} />
      <T p={[(G[0] + F5[0]) / 2 + 6, E5[1] - 9]} s="4.5" c={HOT} size={13} />
      <Dim a={[E5[0], E5[1] + 36]} b={[F5[0], E5[1] + 36]} />
      <T p={[(E5[0] + F5[0]) / 2 - 24, E5[1] + 55]} s="8 cm" size={15} c={HOT} bold />
    </Fig>
  );
}

/* ---------- step6：M・N は中点、BC 18（問題の図と同じ三角形） ---------- */

function H6() {
  const A: Pt = [150, 30], B: Pt = [40, 200], C: Pt = [320, 200];
  const M = lerp(A, B, 0.5), N = lerp(A, C, 0.5);
  const a = dir(B, A);
  return (
    <Fig h={250} label="三角形 ABC。AB の中点 M と AC の中点 N を結ぶ。角 AMN と角 ABC が等しいので MN と BC は平行。BC は 9 センチメートルずつ 2 つに分かれ、MN は 1 つ分で 9 センチメートル" caption="赤い角が等しいので平行。MN は BC の半分">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(A, M, N)} fill={FILL} stroke="none" />
      <L a={M} b={N} c={HOT} w={2.6} />
      <Par a={M} b={N} c={HOT} t={0.55} />
      <Par a={B} b={C} c={HOT} t={0.55} />
      <Arc o={M} r={18} a1={0} a2={a} c={HOT} w={1.9} />
      <Arc o={B} r={18} a1={0} a2={a} c={HOT} w={1.9} />
      <Ticks a={A} b={M} />
      <Ticks a={M} b={B} />
      <Ticks a={A} b={N} k={2} />
      <Ticks a={N} b={C} k={2} />
      <Cuts a={B} b={C} n={2} s={7} />
      <T p={[(M[0] + N[0]) / 2, M[1] - 10]} s="9 cm" c={HOT} size={15} bold />
      <T p={[180, B[1] + 21]} s="18 cm" size={13} />
      <Names A={A} B={B} C={C} />
      <T p={[M[0] - 13, M[1] + 4]} s="M" />
      <T p={[N[0] + 13, N[1] + 2]} s="N" />
    </Fig>
  );
}

/* ---------- step7：3 辺の中点を結ぶ ---------- */

const T7: [Pt, Pt, Pt] = [[134, 30], [44, 196], [296, 196]];
const M7 = [lerp(T7[0], T7[1], 0.5), lerp(T7[1], T7[2], 0.5), lerp(T7[2], T7[0], 0.5)];

const S7 = () => (
  <Fig h={234} label="三角形 ABC の 3 つの辺の中点を結んでできた小さい三角形。小さい三角形の周の長さは 13 センチメートル。三角形 ABC の周の長さは はてな" caption="△ABC の周の長さは何 cm？">
    <polygon points={poly(...T7)} fill="none" stroke={INK} strokeWidth="1.6" />
    <polygon points={poly(...M7)} fill={FILL} stroke={ACC} strokeWidth="2" />
    <Names A={T7[0]} B={T7[1]} C={T7[2]} />
    {M7.map((p, i) => <Dot key={i} p={p} />)}
    <T p={[(M7[0][0] + M7[1][0] + M7[2][0]) / 3, 134]} s="周 13 cm" size={13} />
    <T p={[290, 74]} s="各辺の中点を結ぶ" size={12} c={MUTED} />
  </Fig>
);
function H7() {
  const [A, B, C] = T7;
  const [P, R, S] = M7;
  return (
    <Fig h={234} label="三角形 ABC の 3 つの辺の中点を結んだ小さい三角形。小さい三角形の 1 辺と同じ長さが、向かい合うもとの辺の上に 2 つずつ並ぶ。小さい三角形の周は 13 センチメートル、もとの三角形の周は 26 センチメートル" caption="もとの辺は、どれも赤い辺の 2 つ分">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(P, R, S)} fill={FILL} stroke={HOT} strokeWidth="2.6" />
      <Ticks a={P} b={S} c={HOT} />
      <Ticks a={B} b={R} />
      <Ticks a={R} b={C} />
      <Ticks a={P} b={R} k={2} c={HOT} />
      <Ticks a={A} b={S} k={2} />
      <Ticks a={S} b={C} k={2} />
      <Ticks a={R} b={S} k={3} c={HOT} />
      <Ticks a={A} b={P} k={3} />
      <Ticks a={P} b={B} k={3} />
      <Names A={A} B={B} C={C} />
      {M7.map((p, i) => <Dot key={i} p={p} />)}
      <T p={[(P[0] + R[0] + S[0]) / 3, 134]} s="周 13 cm" size={13} />
      <T p={[292, 66]} s="△ABC の周" size={13} />
      <T p={[292, 86]} s="26 cm" size={15} c={HOT} bold />
    </Fig>
  );
}

/* ---------- step8：対角線 AC 10・BD 14（18 px/cm） ---------- */

const A8: Pt = [115, 38], B8: Pt = [45, 184];
const C8: Pt = [115 + 180 * Math.cos(Math.PI / 4), 38 + 180 * Math.sin(Math.PI / 4)];
const D8: Pt = [45 + 252 * Math.cos((26 * Math.PI) / 180), 184 - 252 * Math.sin((26 * Math.PI) / 180)];
const [E8, F8, G8, H8] = [lerp(A8, B8, 0.5), lerp(B8, C8, 0.5), lerp(C8, D8, 0.5), lerp(D8, A8, 0.5)];

function Base8() {
  return (
    <g>
      <polygon points={poly(A8, B8, C8, D8)} fill="none" stroke={INK} strokeWidth="1.6" />
      <T p={[A8[0] - 7, A8[1] - 7]} s="A" />
      <T p={[B8[0] - 11, B8[1] + 6]} s="B" />
      <T p={[C8[0] + 8, C8[1] + 15]} s="C" />
      <T p={[D8[0] + 11, D8[1]]} s="D" />
      <T p={[E8[0] - 13, E8[1] + 1]} s="E" />
      <T p={[F8[0] - 2, F8[1] + 19]} s="F" />
      <T p={[G8[0] + 14, G8[1] + 8]} s="G" />
      <T p={[H8[0] + 4, H8[1] - 9]} s="H" />
    </g>
  );
}
const S8 = () => (
  <Fig h={226} label="四角形 ABCD と対角線 AC・BD。AC は 10 センチメートル、BD は 14 センチメートル。4 つの辺の中点 E・F・G・H を結んだ四角形 EFGH。その周の長さは はてな" caption="E・F・G・H は各辺の中点。四角形 EFGH の周は何 cm？">
    <polygon points={poly(E8, F8, G8, H8)} fill={FILL} stroke={ACC} strokeWidth="2" />
    <L a={A8} b={C8} c={MUTED} w={1.2} />
    <L a={B8} b={D8} c={MUTED} w={1.2} />
    <Base8 />
    {[E8, F8, G8, H8].map((p, i) => <Dot key={i} p={p} />)}
    <T p={[308, 154]} s="AC＝10 cm" size={13} />
    <T p={[308, 174]} s="BD＝14 cm" size={13} />
  </Fig>
);
const H8f = () => (
  <Fig h={226} label="四角形 ABCD の対角線 AC で切ると、EF と HG は AC の半分で 5 センチメートル。対角線 BD で切ると、EH と FG は BD の半分で 7 センチメートル" caption="赤は AC の半分、青は BD の半分">
    <polygon points={poly(E8, F8, G8, H8)} fill={FILL} stroke="none" />
    <L a={A8} b={C8} c={HOT} w={1.3} dash="5 4" />
    <L a={B8} b={D8} c={ACC} w={1.3} dash="5 4" />
    <L a={E8} b={F8} c={HOT} w={2.8} />
    <L a={H8} b={G8} c={HOT} w={2.8} />
    <L a={E8} b={H8} c={ACC} w={2.8} />
    <L a={F8} b={G8} c={ACC} w={2.8} />
    <Base8 />
    <Len a={E8} b={F8} d={-15} s="5" c={HOT} size={15} bold t={0.3} />
    <Len a={H8} b={G8} d={-13} s="5" c={HOT} size={15} bold />
    <Len a={E8} b={H8} d={-12} s="7" c={ACC} size={15} bold t={0.45} />
    <Len a={F8} b={G8} d={13} s="7" c={ACC} size={15} bold />
    <T p={[308, 154]} s="AC＝10 cm" size={13} c={HOT} />
    <T p={[308, 174]} s="BD＝14 cm" size={13} c={ACC} />
  </Fig>
);

/* ---------- step9：平行四辺形（問題の図と同じ形） ---------- */

function H9() {
  const B: Pt = [32, 184], C: Pt = [254, 184], A: Pt = [100, 48], D: Pt = [322, 48];
  const O = lerp(B, D, 0.5), M = lerp(B, C, 0.5), P = inter(A, M, B, D);
  return (
    <Fig h={234} label="平行四辺形 ABCD。AD と BM が平行なので、三角形 PBM と三角形 PDA は相似で 1 対 2。BD は 6 センチメートルずつ 3 つに分かれ、BP は 6 センチメートル、BO は 9 センチメートル、PO は 3 センチメートル" caption="BP は BD の 3 つ分のうち 1 つ分。BO は BD の半分">
      <polygon points={poly(P, B, M)} fill={FILL} stroke="none" />
      <polygon points={poly(P, D, A)} fill={FILL} stroke="none" />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={A} b={C} c={MUTED} w={1.1} />
      <L a={B} b={D} />
      <L a={A} b={M} c={ACC} w={1.8} />
      <L a={P} b={O} c={HOT} w={3.4} />
      <Cuts a={B} b={D} n={3} s={6} />
      <Ticks a={B} b={M} />
      <Ticks a={M} b={C} />
      <Ticks a={A} b={lerp(A, D, 0.5)} />
      <Ticks a={lerp(A, D, 0.5)} b={D} />
      <Dot p={P} />
      <Dot p={O} />
      <Dot p={M} />
      <Len a={B} b={P} d={16} s="6 cm" t={0.62} />
      <T p={[O[0] - 3, O[1] + 31]} s="3 cm" c={HOT} size={15} bold />
      <SDim a={B} b={O} d={-20} />
      <T p={[96, 122]} s="9 cm" size={13} />
      <T p={[A[0] - 7, A[1] - 7]} s="A" />
      <T p={[B[0] - 10, B[1] + 6]} s="B" />
      <T p={[C[0] + 9, C[1] + 12]} s="C" />
      <T p={[D[0] + 10, D[1] - 3]} s="D" />
      <T p={[M[0], M[1] + 18]} s="M" />
      <T p={[O[0] + 3, O[1] - 10]} s="O" />
      <T p={[P[0] + 11, P[1] + 17]} s="P" />
      <T p={[D[0] - 2, D[1] - 22]} s="BD＝18 cm" size={13} anchor="end" />
    </Fig>
  );
}

/* ---------- step10：台形 AD 6・BC 12（問題の図と同じ形） ---------- */

function H10() {
  const u = 22;
  const B: Pt = [46, 208], C: Pt = [46 + 12 * u, 208], A: Pt = [110, 58], D: Pt = [110 + 6 * u, 58];
  const O = inter(A, C, B, D);
  const E = lerp(A, B, 1 / 3), F = lerp(D, C, 1 / 3);
  const M = lerp(A, B, 0.5), N = lerp(D, C, 0.5);
  return (
    <Fig h={258} label="台形 ABCD の対角線の交点 O。対角線は O で 1 対 2 に分かれる。BC を 4 センチメートルずつ 3 つに分けると、EO も OF も 1 つ分で 4 センチメートル、EF は 8 センチメートル。9 センチメートルになるのは、その下にある、中点を結ぶ線" caption="EO も OF も、BC の 3 つ分のうち 1 つ分">
      <polygon points={poly(O, A, D)} fill={FILL} stroke="none" />
      <polygon points={poly(O, B, C)} fill={FILL} stroke="none" />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={A} b={C} c={INK} w={1.1} />
      <L a={B} b={D} c={INK} w={1.1} />
      <L a={M} b={N} c={MUTED} w={1.1} dash="4 4" />
      <L a={E} b={F} c={HOT} w={2.8} />
      <Par a={A} b={D} />
      <Par a={B} b={C} />
      <Cuts a={A} b={C} n={3} />
      <Cuts a={D} b={B} n={3} />
      <Cuts a={B} b={C} n={3} />
      <Dot p={O} />
      <T p={[(E[0] + O[0]) / 2, E[1] - 8]} s="4 cm" c={HOT} size={14} bold />
      <T p={[(F[0] + O[0]) / 2, E[1] - 8]} s="4 cm" c={HOT} size={14} bold />
      <T p={[N[0] + 8, N[1] + 5]} s="9 cm" c={MUTED} size={12} anchor="start" />
      <Len a={A} b={D} d={-13} s="6 cm" />
      <Len a={B} b={C} d={17} s="12 cm" />
      <T p={[A[0] - 7, A[1] - 7]} s="A" />
      <T p={[B[0] - 11, B[1] + 6]} s="B" />
      <T p={[C[0] + 11, C[1] + 6]} s="C" />
      <T p={[D[0] + 7, D[1] - 7]} s="D" />
      <T p={[E[0] - 12, E[1] + 4]} s="E" />
      <T p={[F[0] + 12, F[1] + 4]} s="F" />
      <T p={[O[0], O[1] + 20]} s="O" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_40_2>>": S2,
  "<<MGS_40_3>>": S3,
  "<<MGS_40_5>>": S5,
  "<<MGS_40_7>>": S7,
  "<<MGS_40_8>>": S8,
  "<<MGH_40_1>>": H1,
  "<<MGH_40_2>>": H2,
  "<<MGH_40_3>>": H3,
  "<<MGH_40_4>>": H4,
  "<<MGH_40_5>>": H5,
  "<<MGH_40_6>>": H6,
  "<<MGH_40_7>>": H7,
  "<<MGH_40_8>>": H8f,
  "<<MGH_40_9>>": H9,
  "<<MGH_40_10>>": H10,
};
