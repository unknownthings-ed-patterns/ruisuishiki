/** 高校「角の二等分線と比」の図。HGS＝問題の図、HGH＝ヒント3の図。辺の長さは問題の値から三辺で決め、書かれていない BC は形が見やすい長さに置く。 */

import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, Tick, foot, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** a から b へ t（0〜1）だけ進んだ点。 */
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** 線分 ab の t の所から、ref と反対の側へ d だけ離れた文字の位置。 */
function out(a: Pt, b: Pt, ref: Pt, d: number, t = 0.5): Pt {
  const u = unit(a, b);
  const m = mix(a, b, t);
  const s = -u[1] * (ref[0] - m[0]) + u[0] * (ref[1] - m[1]) > 0 ? -1 : 1;
  return [m[0] - u[1] * d * s, m[1] + u[0] * d * s + 4.5];
}
/** 三辺から三角形をかく。B が左下、C が右下、A が上。 */
function tri(ab: number, ac: number, bc: number, s: number, x: number, y: number) {
  const ax = (ab * ab + bc * bc - ac * ac) / (2 * bc);
  const A: Pt = [x + ax * s, y - Math.sqrt(ab * ab - ax * ax) * s];
  const B: Pt = [x, y];
  const C: Pt = [x + bc * s, y];
  return { A, B, C };
}
/** 角 poq の弧。まん中に点を打つ（同じ印＝等しい角）。 */
function Ang({ o, p, q, r = 24, c = ACC }: { o: Pt; p: Pt; q: Pt; r?: number; c?: string }) {
  const u = unit(o, p);
  const v = unit(o, q);
  const m = unit([0, 0], [u[0] + v[0], u[1] + v[1]]);
  const sweep = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
  return (
    <g>
      <path d={`M ${o[0] + u[0] * r} ${o[1] + u[1] * r} A ${r} ${r} 0 0 ${sweep} ${o[0] + v[0] * r} ${o[1] + v[1] * r}`} fill="none" stroke={c} strokeWidth="1.5" />
      <circle cx={o[0] + m[0] * r} cy={o[1] + m[1] * r} r="2.6" fill={c} />
    </g>
  );
}
/** 平行の印（線分のまん中あたりの矢羽）。 */
function Par({ a, b, c, t = 0.5 }: { a: Pt; b: Pt; c: string; t?: number }) {
  const u = unit(a, b);
  const m = mix(a, b, t);
  const w = (k: number): Pt => [m[0] - u[0] * 7 - u[1] * k, m[1] - u[1] * 7 + u[0] * k];
  return <polyline points={poly(w(4.5), m, w(-4.5))} fill="none" stroke={c} strokeWidth="1.5" />;
}
function Arrow({ a, b }: { a: Pt; b: Pt }) {
  return (
    <g>
      <L a={a} b={b} c={HOT} w={1.6} />
      <Head from={a} to={b} c={HOT} s={9} />
    </g>
  );
}
type Tri = { A: Pt; B: Pt; C: Pt };
function Base({ t }: { t: Tri }) {
  return (
    <g>
      <polygon points={poly(t.A, t.B, t.C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <T p={[t.B[0] - 11, t.B[1] + 5]} s="B" />
    </g>
  );
}
const NameA = ({ t, dx = 0 }: { t: Tri; dx?: number }) => <T p={[t.A[0] + dx, t.A[1] - 9]} s="A" />;
const NameC = ({ t }: { t: Tri }) => <T p={[t.C[0] + 12, t.C[1] + 5]} s="C" />;
/** 内角の二等分線 AP（与えられた条件）。 */
function Bis({ t, P, r = 24 }: { t: Tri; P: Pt; r?: number }) {
  return (
    <g>
      <L a={t.A} b={P} c={ACC} w={1.8} />
      <Ang o={t.A} p={t.B} q={P} r={r} />
      <Ang o={t.A} p={P} q={t.C} r={r} />
      <Dot p={P} c={ACC} />
    </g>
  );
}

/* ---------- 1・2 平行線と比 ---------- */

function Parallel({ t, k, n, hot, dir, label, caption }: { t: Tri; k: number; n: [string, string, string, string]; hot?: number; dir?: "lr" | "rl"; label: string; caption: string }) {
  const { A, B, C } = t;
  const D = mix(A, B, k);
  const E = mix(A, C, k);
  const seg: [Pt, Pt, Pt][] = [[A, D, C], [D, B, C], [A, E, B], [E, C, B]];
  const row = (f: number) => {
    const l = mix(A, B, f);
    const r = mix(A, C, f);
    const g = 7;
    return dir === "lr" ? <Arrow a={[l[0] + g, l[1]]} b={[r[0] - g, r[1]]} /> : <Arrow a={[r[0] - g, r[1]]} b={[l[0] + g, l[1]]} />;
  };
  return (
    <Fig h={B[1] + 38} label={label} caption={caption}>
      <Base t={t} />
      <NameA t={t} />
      <NameC t={t} />
      <L a={D} b={E} c={ACC} w={1.9} />
      <Par a={D} b={E} c={ACC} />
      <Par a={B} b={C} c={ACC} />
      {dir && row(k / 2)}
      {dir && row((1 + k) / 2)}
      <Dot p={D} c={ACC} />
      <Dot p={E} c={ACC} />
      <T p={out(A, B, C, 14, k)} s="D" c={ACC} />
      <T p={out(A, C, B, 14, k)} s="E" c={ACC} />
      {seg.map(([a, b, ref], i) =>
        n[i] === "?" ? <Q key={i} p={out(a, b, ref, 16)} /> : <T key={i} p={out(a, b, ref, 16)} s={n[i]} c={hot === i ? HOT : INK} bold={hot === i} size={hot === i ? 17 : 14} />,
      )}
    </Fig>
  );
}
const t1 = tri(10, 15, 14, 18.5, 50, 206);
const S1 = () => (
  <Parallel t={t1} k={0.4} n={["4", "6", "6", "?"]} label="三角形 ABC と、BC に平行な DE。AD は 4、DB は 6、AE は 6。EC は？" caption="DE ∥ BC のとき、EC はいくつ？" />
);
const H1 = () => (
  <Parallel t={t1} k={0.4} n={["4", "6", "6", "9"]} hot={3} dir="lr" label="三角形 ABC と、BC に平行な DE。AD は 4、DB は 6、AE は 6。左の辺の比 4 対 6 が右の辺へ移り、EC は 9" caption="平行線が、4 : 6 を右の辺へ運ぶ" />
);
const t2 = tri(21, 14, 19, 13.5, 50, 212);
const S2 = () => (
  <Parallel t={t2} k={5 / 7} n={["15", "?", "10", "4"]} label="三角形 ABC と、BC に平行な DE。AD は 15、AE は 10、EC は 4。DB は？" caption="DE ∥ BC のとき、DB はいくつ？" />
);
const H2 = () => (
  <Parallel t={t2} k={5 / 7} n={["15", "6", "10", "4"]} hot={1} dir="rl" label="三角形 ABC と、BC に平行な DE。AD は 15、AE は 10、EC は 4。右の辺の比 10 対 4 が左の辺へ移り、DB は 6" caption="今度は 10 : 4 を、右から左へ運ぶ" />
);

/* ---------- 3 平行線をかき足す ---------- */

function S3() {
  const t = tri(8, 6, 9, 23, 62, 156);
  const P = mix(t.B, t.C, 8 / 14);
  return (
    <Fig h={202} label="AB が 8、AC が 6 の三角形 ABC。角 A の二等分線が BC と P で交わる" caption="∠A を半分に切ると、BP : PC はいくつといくつ？">
      <Base t={t} />
      <NameA t={t} />
      <NameC t={t} />
      <Bis t={t} P={P} r={26} />
      <T p={out(t.A, t.B, t.C, 14)} s="8" />
      <T p={out(t.A, t.C, t.B, 13)} s="6" />
      <T p={[P[0], P[1] + 18]} s="P" c={ACC} />
    </Fig>
  );
}
function H3() {
  const t = tri(8, 6, 9, 23, 46, 232);
  const { A, B, C } = t;
  const P = mix(B, C, 8 / 14);
  const D = mix(B, A, 14 / 8);
  return (
    <Fig h={284} label="AB が 8、AC が 6 の三角形 ABC と、角 A の二等分線 AP。C を通り AP に平行な直線が、BA の延長と D で交わる。三角形 ACD は二等辺三角形で AD は AC と同じ 6。BP 対 PC は 8 対 6" caption="赤い平行線で AD ＝ AC。8 : 6 が BC に移る">
      <Base t={t} />
      <NameC t={t} />
      <T p={[A[0] - 9, A[1] - 7]} s="A" />
      <Bis t={t} P={P} r={26} />
      <L a={A} b={D} c={HOT} w={2} />
      <L a={A} b={C} c={HOT} w={2} />
      <L a={D} b={C} c={HOT} w={2} />
      <Par a={A} b={P} c={ACC} t={0.62} />
      <Par a={D} b={C} c={HOT} t={0.5} />
      <Tick a={A} b={D} c={HOT} />
      <Tick a={A} b={C} c={HOT} />
      <Ang o={D} p={A} q={C} c={HOT} />
      <Ang o={C} p={A} q={D} c={HOT} />
      <Dot p={D} c={HOT} />
      <T p={[D[0] + 12, D[1] + 2]} s="D" c={HOT} />
      <T p={out(A, B, C, 14)} s="8" />
      <T p={out(A, D, C, 14)} s="6" c={HOT} bold size={16} />
      <T p={out(A, C, B, 13, 0.52)} s="6" />
      <T p={[P[0], P[1] + 18]} s="P" c={ACC} />
      <T p={[(B[0] + P[0]) / 2, P[1] + 18]} s="④" c={HOT} size={17} bold />
      <T p={[(C[0] + P[0]) / 2, P[1] + 18]} s="③" c={HOT} size={17} bold />
    </Fig>
  );
}

/* ---------- 4〜6 内角の二等分線を使う ---------- */

const t4 = tri(9, 12, 14, 19, 46, 180);
const P4 = mix(t4.B, t4.C, 3 / 7);
const S4 = () => (
  <Fig h={226} label="AB が 9、AC が 12 の三角形 ABC。角 A の二等分線が BC と P で交わる" caption="BP : PC は、いくつといくつ？">
    <Base t={t4} />
    <NameA t={t4} />
    <NameC t={t4} />
    <Bis t={t4} P={P4} />
    <T p={out(t4.A, t4.B, t4.C, 13)} s="9" />
    <T p={out(t4.A, t4.C, t4.B, 14)} s="12" />
    <T p={[P4[0], P4[1] + 18]} s="P" c={ACC} />
  </Fig>
);
function H4() {
  const { A, B, C } = t4;
  const M = mix(B, C, 0.5);
  return (
    <Fig h={250} label="AB が 9、AC が 12 の三角形 ABC と角 A の二等分線 AP。AB と BP が赤で 3 の組、AC と PC が青で 4 の組。P は BC の真ん中より B に近い" caption="P は真ん中より、短い辺 AB の側に寄る">
      <Base t={t4} />
      <NameA t={t4} />
      <NameC t={t4} />
      <L a={A} b={P4} c={INK} w={1.5} />
      <Ang o={A} p={B} q={P4} c={INK} />
      <Ang o={A} p={P4} q={C} c={INK} />
      <L a={A} b={B} c={HOT} w={3} />
      <L a={B} b={P4} c={HOT} w={3} />
      <L a={A} b={C} c={ACC} w={3} />
      <L a={P4} b={C} c={ACC} w={3} />
      <Dot p={P4} />
      <L a={[M[0], M[1] - 26]} b={[M[0], M[1] + 24]} c={MUTED} w={1.2} dash="3 3" />
      <T p={[M[0], M[1] + 37]} s="BC の真ん中" c={MUTED} size={12} />
      <T p={out(A, B, C, 14)} s="9" c={HOT} bold />
      <T p={out(A, C, B, 15)} s="12" c={ACC} bold />
      <T p={[P4[0], P4[1] + 18]} s="P" />
      <T p={[(B[0] + P4[0]) / 2, P4[1] + 19]} s="③" c={HOT} size={17} bold />
      <T p={[(C[0] + P4[0]) / 2 + 6, P4[1] + 19]} s="④" c={ACC} size={17} bold />
    </Fig>
  );
}

const t5 = tri(15, 6, 14, 19, 42, 152);
const P5 = mix(t5.B, t5.C, 5 / 7);
const S5 = () => (
  <Fig h={198} label="三角形 ABC。角 A の二等分線が BC と P で交わり、BP 対 PC は 5 対 2。AC は 6。AB は？" caption="BP : PC ＝ 5 : 2（丸の数は比）">
    <Base t={t5} />
    <NameA t={t5} />
    <NameC t={t5} />
    <Bis t={t5} P={P5} />
    <Q p={out(t5.A, t5.B, t5.C, 15)} />
    <T p={out(t5.A, t5.C, t5.B, 14)} s="6" />
    <T p={[P5[0], P5[1] + 18]} s="P" c={ACC} />
    <T p={[(t5.B[0] + P5[0]) / 2, P5[1] + 19]} s="⑤" size={16} />
    <T p={[(t5.C[0] + P5[0]) / 2, P5[1] + 19]} s="②" size={16} />
  </Fig>
);
function H5() {
  const { A, B, C } = t5;
  const bp = mix(B, P5, 0.5);
  return (
    <Fig h={198} label="三角形 ABC と角 A の二等分線 AP。BP 対 PC は 5 対 2、AC は 6。BC の上の比を 2 辺へ写し、AB は 15" caption="② が 6 だから、⑤ は 15">
      <Base t={t5} />
      <NameA t={t5} />
      <NameC t={t5} />
      <Bis t={t5} P={P5} />
      <L a={A} b={B} c={HOT} w={2.6} />
      <L a={B} b={P5} c={HOT} w={2.6} />
      <Arrow a={[bp[0], bp[1] - 5]} b={[bp[0], bp[1] - 40]} />
      <T p={out(A, B, C, 16)} s="⑤ ＝ 15" c={HOT} bold size={16} anchor="end" />
      <T p={out(A, C, B, 14)} s="6" />
      <T p={[P5[0], P5[1] + 18]} s="P" c={ACC} />
      <T p={[bp[0], P5[1] + 19]} s="⑤" size={16} c={HOT} bold />
      <T p={[(C[0] + P5[0]) / 2, P5[1] + 19]} s="②" size={16} />
    </Fig>
  );
}

const t6 = tri(12, 8, 15, 18, 44, 152);
const P6 = mix(t6.B, t6.C, 3 / 5);
const S6 = () => (
  <Fig h={226} label="AB が 12、AC が 8、BC が 15 の三角形 ABC。角 A の二等分線が BC と P で交わる。BP は？" caption="BC ＝ 15 のうち、BP はいくつ？">
    <Base t={t6} />
    <NameA t={t6} />
    <NameC t={t6} />
    <Bis t={t6} P={P6} />
    <T p={out(t6.A, t6.B, t6.C, 15)} s="12" />
    <T p={out(t6.A, t6.C, t6.B, 13)} s="8" />
    <T p={[P6[0], P6[1] + 18]} s="P" c={ACC} />
    <Q p={[(t6.B[0] + P6[0]) / 2, P6[1] + 19]} />
    <Dim a={[t6.B[0], 180]} b={[t6.C[0], 180]} />
    <T p={[(t6.B[0] + t6.C[0]) / 2, 196]} s="15" />
  </Fig>
);
function H6() {
  const { A, B, C } = t6;
  return (
    <Fig h={250} label="AB が 12、AC が 8、BC が 15 の三角形 ABC と角 A の二等分線 AP。BC を 5 等分すると 1 つが 3。BP は 3 つぶんで 9" caption="15 を 5 等分すると 3。BP は 3 つぶん">
      <Base t={t6} />
      <NameA t={t6} />
      <NameC t={t6} />
      <Bis t={t6} P={P6} />
      <L a={B} b={P6} c={HOT} w={3} />
      {[1, 2, 4].map((i) => {
        const m = mix(B, C, i / 5);
        return <L key={i} a={[m[0], m[1] - 6]} b={[m[0], m[1] + 6]} c={HOT} w={1.8} />;
      })}
      {[0, 1, 2, 3, 4].map((i) => (
        <T key={i} p={[mix(B, C, (i + 0.5) / 5)[0], C[1] + 18]} s="3" size={13} c={i < 3 ? HOT : INK} />
      ))}
      <T p={out(A, B, C, 15)} s="12" />
      <T p={out(A, C, B, 13)} s="8" />
      <T p={[P6[0], P6[1] + 18]} s="P" c={ACC} />
      <Dim a={[B[0], 180]} b={[P6[0], 180]} />
      <T p={[(B[0] + P6[0]) / 2, 197]} s="9" c={HOT} bold size={17} />
      <Dim a={[B[0], 206]} b={[C[0], 206]} />
      <T p={[(B[0] + C[0]) / 2 + 30, 222]} s="15" />
    </Fig>
  );
}

/* ---------- 7・8 外角の二等分線 ---------- */

/** Q は BC を ab : ac に外分する点。D は C を通る AQ の平行線と AB の交点。 */
function Ext({ t, ab, ac, hint, label, caption, r }: { t: Tri; ab: number; ac: number; hint?: [string, string]; label: string; caption: string; r: number }) {
  const { A, B, C } = t;
  const Qp = mix(B, C, ab / (ab - ac));
  const X = mix(B, A, 1.42);
  const D = mix(A, B, ac / ab);
  const y = B[1] + 30;
  const side = (f: number): Pt => {
    const p = out(A, B, C, 27, f);
    return [p[0], p[1] - 4.5];
  };
  return (
    <Fig h={B[1] + (hint ? 80 : 42)} label={label} caption={caption}>
      <Base t={t} />
      <L a={A} b={X} c={MUTED} w={1.3} dash="4 3" />
      <L a={C} b={Qp} c={MUTED} w={1.3} dash="4 3" />
      <L a={A} b={Qp} c={ACC} w={1.8} />
      <Ang o={A} p={X} q={Qp} r={r} />
      <Ang o={A} p={Qp} q={C} r={r} />
      <Dot p={Qp} c={ACC} />
      <T p={[A[0] - 8, A[1] - 8]} s="A" />
      <T p={[C[0], C[1] + 18]} s="C" />
      <T p={[Qp[0] + 3, Qp[1] + 18]} s="Q" c={ACC} />
      <T p={out(A, B, C, hint ? 39 : 15)} s={String(ab)} />
      <T p={out(A, C, B, 11, 0.55)} s={String(ac)} />
      {hint && (
        <g>
          <Dim a={side(0)} b={side(1)} />
          <T p={out(A, B, C, 12, ac / ab / 2)} s={String(ac)} c={HOT} bold />
          <L a={A} b={D} c={HOT} w={2.4} />
          <L a={A} b={C} c={HOT} w={2.4} />
          <L a={D} b={C} c={HOT} w={2} />
          <Par a={D} b={C} c={HOT} t={0.55} />
          <Par a={A} b={Qp} c={ACC} t={0.55} />
          <Tick a={A} b={D} c={HOT} />
          <Tick a={A} b={C} c={HOT} />
          <Dot p={D} c={HOT} />
          <T p={out(A, B, C, 13, ac / ab)} s="D" c={HOT} />
          <Dim a={[B[0], y + 18]} b={[Qp[0], y + 18]} />
          <Dim a={[C[0], y - 4]} b={[Qp[0], y - 4]} />
          <T p={[(C[0] + Qp[0]) / 2, y - 9]} s={hint[1]} c={HOT} bold size={17} />
          <T p={[(B[0] + C[0]) / 2, y + 13]} s={hint[0]} c={HOT} bold size={17} />
        </g>
      )}
    </Fig>
  );
}
const S7 = () => (
  <Ext t={tri(9, 6, 7, 14.6, 28, 134)} ab={9} ac={6} r={22} label="AB が 9、AC が 6 の三角形 ABC。角 A の外角の二等分線が BC の延長と Q で交わる" caption="外側の角を半分に切ると、BQ : QC は？" />
);
const H7 = () => (
  <Ext t={tri(9, 6, 7, 14.6, 28, 150)} ab={9} ac={6} r={22} hint={["③", "②"]} label="AB が 9、AC が 6 の三角形 ABC。角 A の外角の二等分線が BC の延長と Q で交わる。C を通り AQ に平行な直線が AB と D で交わり、AD は AC と等しい。BQ 対 QC は 3 対 2" caption="外角でも、赤い平行線で AD ＝ AC ＝ 6" />
);
const t8 = tri(10, 4, 9.5, 19, 30, 134);
const S8 = () => (
  <Ext t={t8} ab={10} ac={4} r={22} label="AB が 10、AC が 4 の三角形 ABC。角 A の外角の二等分線が BC の延長と Q で交わる" caption="BQ : QC は、いくつといくつ？" />
);
const H8 = () => (
  <Ext t={t8} ab={10} ac={4} r={22} hint={["⑤", "②"]} label="AB が 10、AC が 4 の三角形 ABC。角 A の外角の二等分線が BC の延長と Q で交わる。C を通り AQ に平行な直線が AB と D で交わり、AD は AC と等しい 4。BQ 対 QC は 5 対 2" caption="AD ＝ AC ＝ 4。10 : 4 が BQ : QC に移る" />
);

/* ---------- 9 内分点と外分点 ---------- */

function PQ({ hint, label, caption }: { hint: boolean; label: string; caption: string }) {
  const t = tri(6, 3, 6, 25, 28, 116);
  const { A, B, C } = t;
  const P = mix(B, C, 2 / 3);
  const Qp = mix(B, C, 2);
  const X = mix(B, A, 1.45);
  return (
    <Fig h={hint ? 214 : 204} label={label} caption={caption}>
      <Base t={t} />
      <L a={A} b={X} c={MUTED} w={1.3} dash="4 3" />
      <L a={C} b={Qp} c={MUTED} w={1.3} dash="4 3" />
      <Bis t={t} P={P} r={18} />
      <L a={A} b={Qp} c={ACC} w={1.8} />
      <Ang o={A} p={X} q={Qp} r={27} c={INK} />
      <Ang o={A} p={Qp} q={C} r={27} c={INK} />
      <Dot p={Qp} c={ACC} />
      <T p={[A[0] - 8, A[1] - 8]} s="A" />
      <T p={out(A, B, C, 13)} s="6" />
      <T p={out(A, C, B, 11, 0.72)} s="3" />
      <T p={[P[0], P[1] + 18]} s="P" c={ACC} />
      <T p={[C[0], C[1] + 18]} s="C" />
      <T p={[Qp[0], Qp[1] + 18]} s="Q" c={ACC} />
      <Dim a={[B[0], 146]} b={[C[0], 146]} />
      <T p={[(B[0] + P[0]) / 2, 141]} s="6" />
      {hint && (
        <g>
          <L a={P} b={C} c={HOT} w={3.2} />
          <L a={C} b={Qp} c={HOT} w={3.2} />
          <Dot p={C} c={HOT} />
          <T p={[(P[0] + C[0]) / 2, 134]} s="2" c={HOT} bold size={16} />
          <T p={[(C[0] + Qp[0]) / 2, 135]} s="6" c={HOT} bold size={16} />
        </g>
      )}
      <Dim a={[P[0], 168]} b={[Qp[0], 168]} />
      {hint ? <T p={[(P[0] + Qp[0]) / 2, 186]} s="2 ＋ 6 ＝ 8" c={HOT} bold size={16} /> : <Q p={[(P[0] + Qp[0]) / 2, 163]} />}
    </Fig>
  );
}
const S9 = () => <PQ hint={false} label="AB が 6、AC が 3、BC が 6 の三角形 ABC。角 A の二等分線が BC と P で、外角の二等分線が BC の延長と Q で交わる。PQ は？" caption="P は BC の上、Q は BC の延長の上。PQ は？" />;
const H9 = () => <PQ hint label="AB が 6、AC が 3、BC が 6 の三角形 ABC。角 A の二等分線と BC の交点 P、外角の二等分線と BC の延長の交点 Q。PC は 2、CQ は 6、PQ は 8" caption="内分で PC、外分で CQ。C でつなぐ" />;

/* ---------- 10 面積の比 ---------- */

const t10 = tri(7, 5, 8, 32, 50, 178);
const P10 = mix(t10.B, t10.C, 7 / 12);
function Area({ hint, label, caption }: { hint: boolean; label: string; caption: string }) {
  const { A, B, C } = t10;
  const H = foot(A, B, C);
  return (
    <Fig h={224} label={label} caption={caption}>
      <polygon points={poly(A, B, P10)} fill={FILL} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <T p={[B[0] - 11, B[1] + 5]} s="B" />
      <NameA t={t10} />
      <NameC t={t10} />
      <Bis t={t10} P={P10} r={26} />
      <T p={out(A, B, C, 14)} s="7" />
      <T p={out(A, C, B, 14)} s="5" />
      <T p={[P10[0], P10[1] + 18]} s="P" c={ACC} />
      {hint && (
        <g>
          <L a={A} b={H} c={HOT} w={2} dash="5 4" />
          <Sq v={H} p={A} q={C} c={HOT} />
          <T p={[H[0] + 13, H[1] - 40]} s="高さ" c={HOT} size={12} anchor="start" />
          <T p={[(B[0] + P10[0]) / 2, P10[1] + 19]} s="⑦" c={HOT} bold size={17} />
          <T p={[(C[0] + P10[0]) / 2, P10[1] + 19]} s="⑤" c={HOT} bold size={17} />
        </g>
      )}
    </Fig>
  );
}
const S10 = () => <Area hint={false} label="AB が 7、AC が 5 の三角形 ABC。角 A の二等分線が BC と P で交わり、三角形を ABP と APC に分ける" caption="色のついた △ABP は、△APC の何倍？" />;
const H10 = () => <Area hint label="AB が 7、AC が 5 の三角形 ABC と角 A の二等分線 AP。A から BC に下ろした高さは三角形 ABP と APC に共通で、底辺の比 BP 対 PC は 7 対 5" caption="高さは共通。面積の比は、底辺の比 7 : 5" />;

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_algebra1_geo_bisector_01_1>>": S1,
  "<<HGS_algebra1_geo_bisector_01_2>>": S2,
  "<<HGS_algebra1_geo_bisector_01_3>>": S3,
  "<<HGS_algebra1_geo_bisector_01_4>>": S4,
  "<<HGS_algebra1_geo_bisector_01_5>>": S5,
  "<<HGS_algebra1_geo_bisector_01_6>>": S6,
  "<<HGS_algebra1_geo_bisector_01_7>>": S7,
  "<<HGS_algebra1_geo_bisector_01_8>>": S8,
  "<<HGS_algebra1_geo_bisector_01_9>>": S9,
  "<<HGS_algebra1_geo_bisector_01_10>>": S10,
  "<<HGH_algebra1_geo_bisector_01_1>>": H1,
  "<<HGH_algebra1_geo_bisector_01_2>>": H2,
  "<<HGH_algebra1_geo_bisector_01_3>>": H3,
  "<<HGH_algebra1_geo_bisector_01_4>>": H4,
  "<<HGH_algebra1_geo_bisector_01_5>>": H5,
  "<<HGH_algebra1_geo_bisector_01_6>>": H6,
  "<<HGH_algebra1_geo_bisector_01_7>>": H7,
  "<<HGH_algebra1_geo_bisector_01_8>>": H8,
  "<<HGH_algebra1_geo_bisector_01_9>>": H9,
  "<<HGH_algebra1_geo_bisector_01_10>>": H10,
};
