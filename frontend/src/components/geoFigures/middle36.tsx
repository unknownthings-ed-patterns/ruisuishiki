/**
 * 中学幾何 系列36「二等辺三角形と直角三角形」の追加の図（2026-12-23・岩井の歩行から）。
 * <<MGS_36_n>>＝問題の図（仮定だけ）。<<MGH_36_n>>＝ヒント3の図（見つけたことを赤でかき足す・答えを書いてよい）。
 * 形・向き・文字は figuresMiddleGeo36.tsx の図にそろえる。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, foot, pol, poly, rad, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 13%, transparent)";

/** 中心 c から角 a の向きに r、文字の高さぶん下げた位置。 */
const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 4.5];
};
const mid = (a: Pt, b: Pt, t = 0.5): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** v から p への向き（度・反時計回り）。 */
const dir = (v: Pt, p: Pt) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;
/** 頂点 v の、p と q にはさまれた角の [始まり, 終わり]（180° より小さい側）。 */
function span(v: Pt, p: Pt, q: Pt): [number, number] {
  const a = dir(v, p);
  const d = (((dir(v, q) - a) % 360) + 360) % 360;
  return d <= 180 ? [a, a + d] : [a + d, a + 360];
}
/** 角 ∠pvq の弧。n 本。 */
function Ang({ v, p, q, r = 22, n = 1, c = INK, w = 1.4 }: { v: Pt; p: Pt; q: Pt; r?: number; n?: number; c?: string; w?: number }) {
  const [a1, a2] = span(v, p, q);
  return <g>{Array.from({ length: n }, (_, i) => <Arc key={i} o={v} r={r + i * 4} a1={a1} a2={a2} c={c} w={w} />)}</g>;
}
/** ∠pvq の真ん中の向きに r 進んだところ（文字用）。 */
const inAng = (v: Pt, p: Pt, q: Pt, r: number): Pt => {
  const [a1, a2] = span(v, p, q);
  return at(v, r, (a1 + a2) / 2);
};
/** 線分 ab の中ほど（t の位置）に、等しい長さの印を n 本。 */
function Ticks({ a, b, n = 1, c = INK, t = 0.5 }: { a: Pt; b: Pt; n?: number; c?: string; t?: number }) {
  const u = unit(a, b);
  const m = mid(a, b, t);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const s = (i - (n - 1) / 2) * 4.5;
        const x = m[0] + u[0] * s, y = m[1] + u[1] * s;
        return <L key={i} a={[x - u[1] * 6, y + u[0] * 6]} b={[x + u[1] * 6, y - u[0] * 6]} c={c} w={1.6} />;
      })}
    </g>
  );
}
/* ---------- step1・2・3・5：AB＝AC の二等辺三角形（頂角 a・等辺 160） ---------- */

function iso(a: number): [Pt, Pt, Pt] {
  const A: Pt = [180, 28];
  return [A, pol(A, 160, 270 - a / 2), pol(A, 160, 270 + a / 2)];
}
function Iso({ t, c = INK }: { t: [Pt, Pt, Pt]; c?: string }) {
  const [A, B, C] = t;
  return (
    <g>
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <Ticks a={A} b={B} n={2} c={c} />
      <Ticks a={A} b={C} n={2} c={c} />
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 12, B[1] + 6]} s="B" />
      <T p={[C[0] + 12, C[1] + 6]} s="C" />
    </g>
  );
}

function S2() {
  const t = iso(76);
  const [A, B, C] = t;
  return (
    <Fig h={196} label="AB と AC が等しい二等辺三角形 ABC。角 B は 52 度。角 A は はてな" caption="AB ＝ AC、∠B ＝ 52°。頂角 ∠A は？">
      <Iso t={t} />
      <Ang v={B} p={C} q={A} r={24} />
      <T p={inAng(B, C, A, 42)} s="52°" />
      <Ang v={A} p={B} q={C} r={24} c={ACC} w={1.8} />
      <Q p={inAng(A, B, C, 40)} />
    </Fig>
  );
}

function S3() {
  const t = iso(44);
  const [A, B, C] = t;
  const H = foot(B, A, C);
  return (
    <Fig h={222} label="AB と AC が等しい二等辺三角形 ABC。角 A は 44 度。B から辺 AC に垂線 BH が引いてある。角 HBC は はてな" caption="BH は AC に垂直。∠HBC は？">
      <Iso t={t} />
      <L a={B} b={H} c={ACC} w={1.9} />
      <Sq v={H} p={C} q={B} />
      <Ang v={A} p={B} q={C} r={26} />
      <T p={inAng(A, B, C, 43)} s="44°" />
      <Ang v={B} p={C} q={H} r={42} c={ACC} w={1.8} />
      <Q p={inAng(B, C, H, 58)} />
      <T p={[H[0] + 13, H[1] + 2]} s="H" />
    </Fig>
  );
}

function S5() {
  const t = iso(50);
  const [A, B, C] = t;
  const D: Pt = [180, B[1]];
  return (
    <Fig h={234} label="AB と AC が等しい二等辺三角形 ABC。角 A の二等分線が底辺 BC と点 D で交わる。BC は 14 センチメートル。BD は はてな" caption="AD は ∠A を 2 等分する線。BD は何 cm？">
      <Iso t={t} />
      <L a={A} b={D} c={ACC} w={1.9} />
      <Ang v={A} p={B} q={D} r={32} />
      <Ang v={A} p={D} q={C} r={36} />
      <Dot p={D} />
      <T p={[D[0] + 10, D[1] - 7]} s="D" />
      <Q p={[(B[0] + D[0]) / 2, D[1] - 8]} s="? cm" />
      <Dim a={[B[0], B[1] + 14]} b={[C[0], C[1] + 14]} />
      <T p={[180, B[1] + 30]} s="14 cm" size={13} />
    </Fig>
  );
}

function H1() {
  const t = iso(46);
  const [A, B, C] = t;
  return (
    <Fig h={222} label="AB と AC が等しい二等辺三角形 ABC。角 A は 46 度。角 B と角 C は等しく、どちらも 67 度" caption="180° − 46° の 134° を、等しい 2 つで分ける">
      <Iso t={t} />
      <L a={[180, 86]} b={[180, B[1]]} c={MUTED} w={1.1} dash="4 4" />
      <Ang v={A} p={B} q={C} r={26} />
      <T p={inAng(A, B, C, 43)} s="46°" />
      <Ang v={B} p={C} q={A} r={24} c={HOT} w={2.2} />
      <Ang v={C} p={A} q={B} r={24} c={HOT} w={2.2} />
      <T p={inAng(B, C, A, 42)} s="67°" size={16} c={HOT} bold />
      <T p={inAng(C, A, B, 42)} s="67°" c={HOT} />
    </Fig>
  );
}

function H2() {
  const t = iso(76);
  const [A, B, C] = t;
  return (
    <Fig h={196} label="AB と AC が等しい二等辺三角形 ABC。角 B も角 C も 52 度。角 A は 76 度" caption="∠C も 52°。180° から 2 つ分をひく">
      <Iso t={t} />
      <Ang v={B} p={C} q={A} r={24} />
      <T p={inAng(B, C, A, 42)} s="52°" />
      <Ang v={C} p={A} q={B} r={24} c={HOT} w={2.2} />
      <T p={inAng(C, A, B, 42)} s="52°" c={HOT} />
      <Ang v={A} p={B} q={C} r={24} c={HOT} w={2.2} />
      <T p={inAng(A, B, C, 42)} s="76°" size={16} c={HOT} bold />
    </Fig>
  );
}

function H3() {
  const t = iso(44);
  const [A, B, C] = t;
  const H = foot(B, A, C);
  return (
    <Fig h={222} label="AB と AC が等しい二等辺三角形 ABC。角 A は 44 度。直角三角形 HBC で、角 C は 68 度、角 HBC は 22 度" caption="赤い直角三角形で、90° と 68° の残り">
      <Iso t={t} />
      <polygon points={poly(H, B, C)} fill="none" stroke={HOT} strokeWidth="2.4" />
      <Sq v={H} p={C} q={B} c={HOT} />
      <Ang v={A} p={B} q={C} r={26} />
      <T p={inAng(A, B, C, 43)} s="44°" />
      <Ang v={C} p={A} q={B} r={17} c={HOT} w={1.8} />
      <T p={inAng(C, A, B, 31)} s="68°" size={12} c={HOT} />
      <Ang v={B} p={C} q={H} r={30} c={HOT} w={2.2} />
      <T p={inAng(B, C, H, 54)} s="22°" size={15} c={HOT} bold />
      <T p={[H[0] + 13, H[1] + 2]} s="H" />
    </Fig>
  );
}

function H5() {
  const t = iso(50);
  const [A, B, C] = t;
  const D: Pt = [180, B[1]];
  return (
    <Fig h={234} label="角 A の二等分線 AD で分けた三角形 ABD と三角形 ACD。AB と AC、間の角、共通な AD がそろって合同。BD と CD は 7 センチメートルで、AD は BC に垂直" caption="左右の三角形が合同。底辺も半分ずつ">
      <Iso t={t} c={HOT} />
      <L a={A} b={D} c={HOT} w={2.8} />
      <Ang v={A} p={B} q={D} r={32} c={HOT} w={1.8} />
      <Ang v={A} p={D} q={C} r={36} c={HOT} w={1.8} />
      <Sq v={D} p={B} q={A} c={HOT} />
      <T p={[A[0] + 5, 122]} s="共通" size={12} c={HOT} anchor="start" />
      <T p={[D[0] + 10, D[1] - 7]} s="D" />
      <T p={[(B[0] + D[0]) / 2, D[1] - 8]} s="7 cm" size={14} c={HOT} bold />
      <T p={[(C[0] + D[0]) / 2 + 8, D[1] - 8]} s="7 cm" size={13} c={HOT} />
      <Dim a={[B[0], B[1] + 14]} b={[C[0], C[1] + 14]} />
      <T p={[180, B[1] + 30]} s="14 cm" size={13} />
    </Fig>
  );
}

/* ---------- step4：∠A＝70°・∠B＝55°・AB＝9 ---------- */

function H4() {
  const k = 16;
  const B: Pt = [80, 190];
  const A = pol(B, 9 * k, 55);
  const C: Pt = [B[0] + (9 * k * Math.sin(rad(70))) / Math.sin(rad(55)), 190];
  const m1 = mid(A, B), m2 = mid(A, C);
  return (
    <Fig h={232} label="三角形 ABC。角 A は 70 度、角 B と角 C はどちらも 55 度。角 B に向かい合う辺 AC と、角 C に向かい合う辺 AB が等しく、どちらも 9 センチメートル" caption="等しい角に向かい合う辺が等しい">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={A} b={B} c={HOT} w={2.8} />
      <L a={A} b={C} c={HOT} w={2.8} />
      <L a={pol(B, 62, dir(B, m2))} b={mid(B, m2, 0.93)} c={MUTED} w={1.2} dash="4 3" />
      <Head from={B} to={mid(B, m2, 0.95)} c={MUTED} />
      <L a={pol(C, 62, dir(C, m1))} b={mid(C, m1, 0.93)} c={MUTED} w={1.2} dash="4 3" />
      <Head from={C} to={mid(C, m1, 0.95)} c={MUTED} />
      <Ang v={A} p={B} q={C} r={22} />
      <T p={inAng(A, B, C, 37)} s="70°" size={13} />
      <Ang v={B} p={C} q={A} r={26} c={HOT} w={2} />
      <Ang v={C} p={A} q={B} r={26} c={HOT} w={2} />
      <T p={inAng(B, C, A, 45)} s="55°" c={HOT} />
      <T p={inAng(C, A, B, 45)} s="55°" c={HOT} />
      <T p={[m1[0] - 12, m1[1]]} s="9 cm" size={13} anchor="end" />
      <T p={[m2[0] + 12, m2[1]]} s="9 cm" size={16} c={HOT} bold anchor="start" />
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 12, B[1] + 6]} s="B" />
      <T p={[C[0] + 12, C[1] + 6]} s="C" />
    </Fig>
  );
}

/* ---------- step6：正三角形 ABC と CD＝CA ---------- */

function six() {
  const u = 126;
  const B: Pt = [50, 162];
  return { A: pol(B, u, 60), B, C: [50 + u, 162] as Pt, D: [50 + 2 * u, 162] as Pt };
}
function Six({ k }: { k: ReturnType<typeof six> }) {
  const { A, B, C, D } = k;
  return (
    <g>
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={C} b={D} w={1.6} />
      <L a={A} b={D} w={1.6} />
      {[[A, B], [B, C], [A, C], [C, D]].map(([p, q], i) => <Ticks key={i} a={p} b={q} />)}
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 10, B[1] + 10]} s="B" />
      <T p={[C[0], C[1] + 19]} s="C" />
      <T p={[D[0] + 10, D[1] + 10]} s="D" />
    </g>
  );
}

function S6() {
  const k = six();
  const { A, B, D } = k;
  return (
    <Fig h={216} label="正三角形 ABC の辺 BC を C の方へ延ばし、CD が CA と等しくなる点 D をとった図。角 BAD は はてな" caption="同じ印の長さは、みな等しい。∠BAD は？">
      <Six k={k} />
      <Ang v={A} p={B} q={D} r={24} c={ACC} w={1.8} />
      <Q p={inAng(A, B, D, 40)} />
    </Fig>
  );
}

function H6() {
  const k = six();
  const { A, B, C, D } = k;
  return (
    <Fig h={216} label="正三角形 ABC の角は 60 度。二等辺三角形 ACD は頂角 C が 120 度、底角が 30 度。角 BAD は 60 度と 30 度を合わせて 90 度" caption="∠BAD ＝ 60° ＋ 30° ＝ 90°">
      <polygon points={poly(A, C, D)} fill={HOTFILL} />
      <Six k={k} />
      <Ang v={C} p={A} q={D} r={18} c={HOT} w={2} />
      <T p={at(C, 37, 48)} s="120°" size={13} c={HOT} />
      <Ang v={C} p={A} q={B} r={18} />
      <T p={at(C, 34, 150)} s="60°" size={13} />
      <Ang v={A} p={B} q={C} r={26} />
      <T p={inAng(A, B, C, 42)} s="60°" size={13} />
      <Ang v={A} p={C} q={D} r={32} c={HOT} w={2} />
      <T p={[inAng(A, C, D, 66)[0] + 7, inAng(A, C, D, 66)[1] - 2]} s="30°" size={13} c={HOT} bold />
      <Ang v={D} p={A} q={C} r={32} c={HOT} w={2} />
      <T p={inAng(D, A, C, 50)} s="30°" size={13} c={HOT} />
      <T p={[A[0] + 88, A[1] + 6]} s="∠BAD ＝ 90°" size={16} c={HOT} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step7・8：M を通る直線 ℓ と垂線 AP・BQ ---------- */

function seven(m = 3) {
  const k = 15;
  const M: Pt = [180, 122];
  return {
    M,
    A: [M[0] - m * k, M[1] - 6 * k] as Pt,
    B: [M[0] + m * k, M[1] + 6 * k] as Pt,
    P: [M[0] - m * k, M[1]] as Pt,
    Q2: [M[0] + m * k, M[1]] as Pt,
  };
}
function Seven({ k }: { k: ReturnType<typeof seven> }) {
  const { A, B, M, P, Q2 } = k;
  return (
    <g>
      <L a={[30, M[1]]} b={[326, M[1]]} />
      <T p={[338, M[1] + 5]} s="ℓ" it />
      <L a={A} b={B} w={1.7} />
      <L a={A} b={P} c={ACC} w={1.7} />
      <L a={B} b={Q2} c={ACC} w={1.7} />
      <Sq v={P} p={M} q={A} />
      <Sq v={Q2} p={M} q={B} />
      <Ticks a={A} b={M} n={2} />
      <Ticks a={M} b={B} n={2} />
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] + 12, B[1] + 6]} s="B" />
      <T p={[P[0] - 11, P[1] + 17]} s="P" />
      <T p={[Q2[0] + 11, Q2[1] - 7]} s="Q" />
    </g>
  );
}

function H7() {
  const k = seven();
  const { A, B, M, P, Q2 } = k;
  return (
    <Fig h={244} label="直角三角形 AMP と BMQ。斜辺 AM と BM が等しく、M の対頂角が等しいので合同。BQ は AP と同じ 6 センチメートル" caption="斜辺と 1 つの鋭角が等しい → 合同">
      <polygon points={poly(A, M, P)} fill={FILL} />
      <polygon points={poly(B, M, Q2)} fill={HOTFILL} />
      <Seven k={k} />
      <L a={A} b={M} c={HOT} w={2.6} />
      <L a={M} b={B} c={HOT} w={2.6} />
      <Ticks a={A} b={M} n={2} c={HOT} />
      <Ticks a={M} b={B} n={2} c={HOT} />
      <L a={B} b={Q2} c={HOT} w={2.4} />
      <Ang v={M} p={A} q={P} r={15} c={HOT} w={2} />
      <Ang v={M} p={B} q={Q2} r={15} c={HOT} w={2} />
      <T p={[M[0] - 8, M[1] + 18]} s="M" />
      <T p={[164, 60]} s="斜辺" size={13} c={HOT} anchor="start" />
      <T p={[196, 190]} s="斜辺" size={13} c={HOT} anchor="end" />
      <T p={[A[0] - 9, (A[1] + P[1]) / 2 + 5]} s="6 cm" size={13} anchor="end" />
      <T p={[B[0] + 9, (B[1] + Q2[1]) / 2 + 5]} s="6 cm" size={16} c={HOT} bold anchor="start" />
    </Fig>
  );
}

function S8() {
  const k = seven(4);
  const { A, M, P, Q2 } = k;
  return (
    <Fig h={244} label="線分 AB の中点 M を通る直線 エル に、A から垂線 AP、B から垂線 BQ が引いてある。AP は 6 センチメートル、MP は 4 センチメートル。PQ は はてな" caption="M は AB の中点。P から Q までは何 cm？">
      <Seven k={k} />
      <T p={[A[0] - 9, (A[1] + P[1]) / 2 + 5]} s="6 cm" size={13} anchor="end" />
      <T p={[(P[0] + M[0]) / 2, M[1] + 17]} s="4 cm" size={12} />
      <T p={[M[0] + 9, M[1] - 6]} s="M" />
      <L a={[P[0], M[1] + 24]} b={[P[0], M[1] + 58]} c={MUTED} w={1} dash="2 3" />
      <Dim a={[P[0], M[1] + 52]} b={[Q2[0], M[1] + 52]} />
      <Q p={[158, M[1] + 74]} s="? cm" />
    </Fig>
  );
}

function H8() {
  const k = seven(4);
  const { A, B, M, P, Q2 } = k;
  return (
    <Fig h={244} label="合同な三角形 AMP と BMQ で、MP に対応する辺は MQ。どちらも 4 センチメートルなので、PQ は 8 センチメートル" caption="MP に対応する辺は MQ。4 ＋ 4 ＝ 8">
      <polygon points={poly(A, M, P)} fill={FILL} />
      <polygon points={poly(B, M, Q2)} fill={HOTFILL} />
      <Seven k={k} />
      <L a={P} b={Q2} c={HOT} w={3} />
      <Ticks a={P} b={M} c={HOT} />
      <Ticks a={M} b={Q2} c={HOT} />
      <T p={[A[0] - 9, (A[1] + P[1]) / 2 + 5]} s="6 cm" size={13} anchor="end" />
      <T p={[(P[0] + M[0]) / 2, M[1] + 19]} s="4 cm" size={13} />
      <T p={[(Q2[0] + M[0]) / 2 + 9, M[1] - 21]} s="4 cm" size={13} c={HOT} bold />
      <T p={[M[0] + 8, M[1] - 6]} s="M" />
      <L a={[P[0], M[1] + 24]} b={[P[0], M[1] + 58]} c={MUTED} w={1} dash="2 3" />
      <Dim a={[P[0], M[1] + 52]} b={[Q2[0], M[1] + 52]} />
      <T p={[154, M[1] + 74]} s="PQ ＝ 8 cm" size={16} c={HOT} bold />
    </Fig>
  );
}

/* ---------- step9：4 cm・7 cm・x cm ---------- */

function S9() {
  const u = 26;
  const O: Pt = [130, 142];
  const N: Pt = [O[0] + 7 * u, 142];
  const K = pol(O, 4 * u, 105);
  return (
    <Fig h={190} label="三角形の 3 辺に、4 センチメートル、7 センチメートル、x センチメートルと書いてある" caption="三角形ができる整数 x は、いくつある？">
      <polygon points={poly(O, N, K)} fill={FILL} />
      <L a={O} b={N} w={1.8} />
      <L a={O} b={K} w={1.8} />
      <L a={K} b={N} c={ACC} w={2} dash="6 4" />
      <T p={[mid(O, N)[0], 162]} s="7 cm" />
      <T p={[mid(O, K)[0] - 10, mid(O, K)[1] + 4]} s="4 cm" anchor="end" />
      <Q p={[mid(K, N)[0] + 16, mid(K, N)[1] - 12]} s="x cm" />
    </Fig>
  );
}

function H9() {
  const u = 26;
  const O: Pt = [134, 144];
  const N: Pt = [O[0] + 7 * u, 144];
  const K = pol(O, 4 * u, 105);
  const y0 = 232;
  const nx = (v: number) => 180 + (v - 7) * 34;
  return (
    <Fig h={282} label="長さ 4 センチメートルの辺を、7 センチメートルの辺のはしのまわりに回す図。右にたおすと x は 3、左にたおすと x は 11 で、どちらもつぶれる。下の数直線で、3 と 11 は白丸、4 から 10 までの 7 個の整数は赤い丸" caption="つぶれる 3 と 11 の間の整数は、4〜10 の 7 個">
      <Arc o={O} r={4 * u} a1={0} a2={180} c={MUTED} w={1.2} />
      <polygon points={poly(O, N, K)} fill={FILL} />
      <L a={[O[0] - 4 * u, 144]} b={O} c={MUTED} w={1.4} dash="4 3" />
      <L a={O} b={N} w={1.8} />
      <L a={O} b={K} w={1.8} />
      <L a={K} b={N} c={HOT} w={2} />
      <Dot p={O} /><Dot p={N} />
      <Dot p={[O[0] - 4 * u, 144]} c={HOT} />
      <Dot p={[O[0] + 4 * u, 144]} c={HOT} />
      <T p={[O[0] + 46, 138]} s="7 cm" size={13} />
      <T p={[mid(O, K)[0] - 8, mid(O, K)[1] + 4]} s="4 cm" size={13} anchor="end" />
      <T p={[mid(K, N, 0.7)[0] + 16, mid(K, N, 0.7)[1] - 10]} s="x cm" c={HOT} bold />
      <Dim a={[O[0] + 4 * u, 158]} b={[N[0], 158]} />
      <T p={[O[0] + 5.5 * u, 175]} s="7 − 4 ＝ 3" size={13} c={HOT} />
      <Dim a={[O[0] - 4 * u, 184]} b={[N[0], 184]} />
      <T p={[O[0] - 20, 201]} s="4 ＋ 7 ＝ 11" size={13} c={HOT} />
      <L a={[24, y0]} b={[336, y0]} w={1.3} />
      {[3, 4, 5, 6, 7, 8, 9, 10, 11].map((v) => {
        const end = v === 3 || v === 11;
        return (
          <g key={v}>
            <circle cx={nx(v)} cy={y0} r="5" fill={end ? "var(--background)" : HOT} stroke={end ? INK : HOT} strokeWidth="1.4" />
            <T p={[nx(v), y0 + 20]} s={String(v)} size={13} c={end ? MUTED : HOT} bold={!end} />
          </g>
        );
      })}
    </Fig>
  );
}

/* ---------- step10：AD＝DB＝BC ---------- */

function H10() {
  const r = 190;
  const A: Pt = [180, 24];
  const B = pol(A, r, 288), C = pol(A, r, 252);
  const D = mid(A, C, (2 * Math.sin(rad(18))));
  return (
    <Fig h={250} label="AB と AC が等しい三角形 ABC で、AD、DB、BC が等しい。角 A と角 ABD は x、角 BDC と角 C は 2x、角 ABC も 2x。x は 36 度" caption="△ABC の角の和は x ＋ 2x ＋ 2x ＝ 180°">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={D} b={B} w={1.6} />
      <Ticks a={A} b={B} n={2} c={MUTED} />
      <Ticks a={A} b={D} c={ACC} />
      <Ticks a={D} b={B} c={ACC} />
      <Ticks a={B} b={C} c={ACC} />
      <Ang v={A} p={B} q={C} r={28} c={HOT} w={2} />
      <T p={inAng(A, B, C, 40)} s="x" c={HOT} bold it />
      <Ang v={B} p={A} q={D} r={30} c={HOT} w={2} />
      <T p={inAng(B, A, D, 43)} s="x" c={HOT} bold it />
      <Ang v={D} p={B} q={C} r={18} c={HOT} w={2} />
      <T p={inAng(D, B, C, 31)} s="2x" c={HOT} bold it />
      <Ang v={C} p={A} q={B} r={18} c={HOT} w={2} />
      <T p={inAng(C, A, B, 31)} s="2x" c={HOT} bold it />
      <Arc o={B} r={68} a1={108} a2={180} c={MUTED} w={1.2} />
      <T p={[B[0] + 8, B[1] - 44]} s="∠ABC ＝ 2x" size={13} anchor="start" c={HOT} />
      <T p={[A[0], A[1] - 7]} s="A" />
      <T p={[B[0] + 12, B[1] + 6]} s="B" />
      <T p={[C[0] - 12, C[1] + 6]} s="C" />
      <T p={[D[0] - 12, D[1] + 4]} s="D" />
      <T p={[232, 60]} s="AB ＝ AC" size={12} c={MUTED} anchor="start" />
      <T p={[232, 78]} s="AD ＝ DB ＝ BC" size={12} c={ACC} anchor="start" />
      <T p={[24, 80]} s="5x ＝ 180°" anchor="start" />
      <T p={[24, 104]} s="x ＝ 36°" size={16} c={HOT} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_36_2>>": S2,
  "<<MGS_36_3>>": S3,
  "<<MGS_36_5>>": S5,
  "<<MGS_36_6>>": S6,
  "<<MGS_36_8>>": S8,
  "<<MGS_36_9>>": S9,
  "<<MGH_36_1>>": H1,
  "<<MGH_36_2>>": H2,
  "<<MGH_36_3>>": H3,
  "<<MGH_36_4>>": H4,
  "<<MGH_36_5>>": H5,
  "<<MGH_36_6>>": H6,
  "<<MGH_36_7>>": H7,
  "<<MGH_36_8>>": H8,
  "<<MGH_36_9>>": H9,
  "<<MGH_36_10>>": H10,
};
