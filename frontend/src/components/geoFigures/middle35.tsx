/**
 * 中学幾何 系列35「三角形の合同と証明のしくみ」の追加の図（2026-12-23・岩井の歩行から）。
 * <<MGS_35_n>>＝問題の図（仮定だけ）。<<MGH_35_n>>＝ヒント3の図（対応する辺・角と、見つけたことを赤で示す・答えを書いてよい）。
 * 形・向き・文字は figuresMiddleGeo35.tsx の図にそろえる。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, pol, poly, rad, unit } from "../figuresMiddleGeoKit";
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
/** a から b へ、via に引かれる曲がった矢印。 */
function Bend({ a, b, via, c = HOT }: { a: Pt; b: Pt; via: Pt; c?: string }) {
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} Q ${via[0]} ${via[1]} ${b[0]} ${b[1]}`} fill="none" stroke={c} strokeWidth="1.4" />
      <Head from={via} to={b} c={c} />
    </g>
  );
}

/* ---------- step1・2：△ABC と △DEF（∠B＝37°・∠A＝82°・∠C＝61°） ---------- */

function pair(y: number) {
  const u = 20, bc = 7;
  const ab = (bc * Math.sin(rad(61))) / Math.sin(rad(82));
  const make = (x: number): [Pt, Pt, Pt] => [pol([x, y], ab * u, 37), [x, y], [x + bc * u, y]];
  return { l: make(18), r: make(200) };
}
function Names({ ps, s }: { ps: [Pt, Pt, Pt]; s: string }) {
  return (
    <g>
      <T p={[ps[0][0], ps[0][1] - 8]} s={s[0]} />
      <T p={[ps[1][0] - 5, ps[1][1] + 17]} s={s[1]} />
      <T p={[ps[2][0] + 3, ps[2][1] + 17]} s={s[2]} />
    </g>
  );
}

function S2() {
  const { l, r } = pair(126);
  return (
    <Fig h={176} label="三角形 ABC と三角形 DEF。辺 AB と DE に 1 本の印、辺 BC と EF に 2 本の印、角 B と角 E に弧の印がついていて、それぞれ等しい" caption="同じ印のところが等しい。①〜③のどれ？">
      {[l, r].map(([a, b, c], i) => (
        <g key={i}>
          <polygon points={poly(a, b, c)} fill={i ? FILL : "none"} stroke={i ? ACC : INK} strokeWidth="1.7" />
          <Ticks a={a} b={b} />
          <Ticks a={b} b={c} n={2} />
          <Ang v={b} p={c} q={a} r={24} />
        </g>
      ))}
      <Names ps={l} s="ABC" />
      <Names ps={r} s="DEF" />
    </Fig>
  );
}

/** 等しい 2 辺とその間の角を赤にした 2 つの三角形。 */
function SasPair({ y }: { y: number }) {
  const { l, r } = pair(y);
  return (
    <g>
      {[l, r].map(([a, b, c], i) => (
        <g key={i}>
          <polygon points={poly(a, b, c)} fill={i ? FILL : "none"} stroke={i ? ACC : INK} strokeWidth="1.6" />
          <L a={a} b={b} c={HOT} w={2.8} />
          <L a={b} b={c} c={HOT} w={2.8} />
          <Ticks a={a} b={b} c={HOT} />
          <Ticks a={b} b={c} n={2} c={HOT} />
          <Ang v={b} p={c} q={a} r={24} c={HOT} w={1.8} />
        </g>
      ))}
      <Names ps={l} s="ABC" />
      <Names ps={r} s="DEF" />
    </g>
  );
}

function H1() {
  const { l, r } = pair(166);
  return (
    <Fig h={216} label="三角形 DEF を三角形 ABC に重ねる図。辺 AB と DE、辺 BC と EF、その間の角 37 度が等しく、角 D は角 A と重なって 82 度" caption="赤い 2 辺とその間の角が同じなので、ぴったり重なる">
      <SasPair y={166} />
      <Bend a={[r[0][0] - 14, r[0][1] - 18]} b={[l[0][0] + 14, l[0][1] - 18]} via={[(l[0][0] + r[0][0]) / 2, l[0][1] - 62]} c={MUTED} />
      <T p={[(l[0][0] + r[0][0]) / 2, l[0][1] - 46]} s="重ねる" size={13} />
      {[l, r].map(([a, b, c], i) => (
        <g key={i}>
          <Ang v={a} p={b} q={c} r={16} c={i ? HOT : INK} w={i ? 2 : 1.3} />
          <T p={inAng(a, b, c, i ? 33 : 31)} s="82°" size={i ? 15 : 13} c={i ? HOT : INK} bold={i === 1} />
          <T p={inAng(b, c, a, 40)} s="37°" size={13} />
        </g>
      ))}
    </Fig>
  );
}

function H2() {
  const { l, r } = pair(136);
  return (
    <Fig h={190} label="三角形 ABC と三角形 DEF。等しい角 B と角 E は、等しい 2 辺の間にある。だから条件は 2 番" caption="角が、等しい 2 辺の間にある → ②">
      <SasPair y={136} />
      {[l, r].map(([a, b, c], i) => (
        <g key={i}>
          <T p={[mid(a, b)[0] - 13, mid(a, b)[1] - 5]} s="辺" size={13} c={HOT} />
          <T p={inAng(b, c, a, 37)} s="角" size={13} c={HOT} bold />
          <T p={[mid(b, c)[0], b[1] + 19]} s="辺" size={13} c={HOT} />
        </g>
      ))}
      <T p={[180, 30]} s="②" size={20} c={HOT} bold />
    </Fig>
  );
}

/* ---------- step3：AB＝8・∠B＝34°・AC＝6 ---------- */

function H3() {
  const u = 26;
  const B: Pt = [28, 170];
  const A = pol(B, 8 * u, 34);
  const h = 8 * Math.sin(rad(34)), m = 8 * Math.cos(rad(34));
  const half = Math.sqrt(36 - h * h);
  const C1: Pt = [B[0] + (m - half) * u, 170], C2: Pt = [B[0] + (m + half) * u, 170], F: Pt = [A[0], 170];
  const a1 = dir(A, C1), a2 = dir(A, C2);
  return (
    <Fig h={248} label="A を中心とする半径 6 センチメートルの円が、B からの直線と 2 か所で交わる。右の C と左の C ダッシュのどちらでも、AB 8 センチメートル、角 B 34 度、AC 6 センチメートルの三角形になる" caption="半径 6 cm の円が直線と 2 回交わる → 2 通り">
      <L a={B} b={[348, 170]} c={MUTED} w={1.2} />
      <polygon points={poly(A, B, C2)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <polygon points={poly(A, B, C1)} fill={HOTFILL} stroke="none" />
      <L a={A} b={B} c={INK} w={1.8} />
      <L a={A} b={C1} c={HOT} w={2.4} />
      <L a={A} b={F} c={MUTED} w={1.1} dash="3 3" />
      <Sq v={F} p={C2} q={A} c={MUTED} />
      <Arc o={A} r={6 * u} a1={a1 - 4} a2={a2 + 8} c={HOT} w={1.4} />
      <Arc o={B} r={28} a1={0} a2={34} />
      <T p={at(B, 45, 13)} s="34°" size={13} />
      <T p={[mid(A, B)[0] - 14, mid(A, B)[1] - 6]} s="8 cm" size={13} anchor="end" />
      <T p={[mid(A, C2)[0] + 9, mid(A, C2)[1] - 5]} s="6 cm" size={13} anchor="start" />
      <T p={[mid(A, C1, 0.7)[0] + 7, mid(A, C1, 0.7)[1] + 8]} s="6 cm" size={13} c={HOT} anchor="start" bold />
      <T p={[A[0] + 5, 148]} s="約 4.5 cm" size={12} c={MUTED} anchor="start" />
      <Dot p={C1} c={HOT} /><Dot p={C2} />
      <T p={[A[0], A[1] - 9]} s="A" />
      <T p={[B[0] - 6, 188]} s="B" />
      <T p={[C1[0] - 6, 190]} s="C′" c={HOT} bold />
      <T p={[C2[0] + 9, 188]} s="C" />
    </Fig>
  );
}

/* ---------- step4：辺 BC を共有する △ABC と △DCB ---------- */

function H4() {
  const u = 28;
  const B: Pt = [68, 166], C: Pt = [68 + 8 * u, 166];
  const A = pol(B, 5 * u, 64), D = pol(C, 5 * u, 116);
  return (
    <Fig h={218} label="辺 BC を共有する三角形 ABC と三角形 DCB。AB と DC、AC と DB が等しく、BC は共通。3 組の辺が等しいので合同で、角 DCB は角 ABC と同じ 64 度" caption="共通な BC が 3 つ目の辺。A は D に、B は C に対応">
      <polygon points={poly(D, C, B)} fill={FILL} />
      <L a={A} b={B} w={1.7} />
      <L a={A} b={C} w={1.5} />
      <L a={D} b={C} c={ACC} w={1.9} />
      <L a={D} b={B} c={ACC} w={1.7} />
      <L a={B} b={C} c={HOT} w={3.2} />
      <Ticks a={A} b={B} />
      <Ticks a={D} b={C} c={ACC} />
      <Ticks a={A} b={C} n={2} t={0.25} />
      <Ticks a={D} b={B} n={2} t={0.25} c={ACC} />
      <T p={[180, 186]} s="共通" c={HOT} bold />
      <Ang v={B} p={C} q={A} r={26} />
      <T p={at(B, 48, 18)} s="64°" size={13} />
      <Ang v={C} p={B} q={D} r={26} c={HOT} w={2.2} />
      <T p={at(C, 52, 162)} s="64°" size={15} c={HOT} bold />
      <T p={[A[0] - 2, A[1] - 9]} s="A" />
      <T p={[D[0] + 2, D[1] - 9]} s="D" />
      <T p={[B[0] - 11, B[1] + 10]} s="B" />
      <T p={[C[0] + 11, C[1] + 10]} s="C" />
    </Fig>
  );
}

/* ---------- step5：∠A＝47°・∠C＝76°（∠B＝57°） ---------- */

function pair5(y: number) {
  const w = 134;
  const ac = (w * Math.sin(rad(57))) / Math.sin(rad(76));
  const make = (x: number): [Pt, Pt, Pt] => [[x, y], [x + w, y], pol([x, y], ac, 47)];
  return { l: make(24), r: make(202) };
}
function Names5({ ps, s }: { ps: [Pt, Pt, Pt]; s: string }) {
  return (
    <g>
      <T p={[ps[0][0] - 5, ps[0][1] + 17]} s={s[0]} />
      <T p={[ps[1][0] + 5, ps[1][1] + 17]} s={s[1]} />
      <T p={[ps[2][0], ps[2][1] - 8]} s={s[2]} />
    </g>
  );
}

function S5() {
  const { l, r } = pair5(122);
  return (
    <Fig h={176} label="三角形 ABC と三角形 DEF。辺 AB と DE が等しい。角 A と角 D は 47 度、角 C と角 F は 76 度。角 E は はてな" caption="AB ＝ DE で、角が 2 組ずつ等しい。∠E は？">
      {[l, r].map(([a, b, c], i) => (
        <g key={i}>
          <polygon points={poly(a, b, c)} fill={i ? FILL : "none"} stroke={i ? ACC : INK} strokeWidth="1.7" />
          <Ticks a={a} b={b} />
          <Ang v={a} p={b} q={c} r={20} />
          <T p={inAng(a, b, c, 36)} s="47°" size={13} />
          <Ang v={c} p={a} q={b} r={16} />
          <T p={inAng(c, a, b, 31)} s="76°" size={13} />
        </g>
      ))}
      <Ang v={r[1]} p={r[0]} q={r[2]} r={20} c={ACC} w={1.8} />
      <Q p={inAng(r[1], r[0], r[2], 33)} />
      <Names5 ps={l} s="ABC" />
      <Names5 ps={r} s="DEF" />
    </Fig>
  );
}

function H5() {
  const { l, r } = pair5(122);
  return (
    <Fig h={202} label="三角形 ABC と三角形 DEF。角 B も角 E も 57 度とわかり、等しい辺 AB と DE の両端の角が 2 組ともそろった" caption="赤い辺と、その両端の角がそろった → ③">
      {[l, r].map(([a, b, c], i) => (
        <g key={i}>
          <polygon points={poly(a, b, c)} fill={i ? FILL : "none"} stroke={i ? ACC : INK} strokeWidth="1.6" />
          <L a={a} b={b} c={HOT} w={3} />
          <Ticks a={a} b={b} c={HOT} />
          <Ang v={a} p={b} q={c} r={20} c={HOT} w={1.8} />
          <T p={inAng(a, b, c, 36)} s="47°" size={13} c={HOT} />
          <Ang v={c} p={a} q={b} r={16} />
          <T p={inAng(c, a, b, 31)} s="76°" size={13} />
          <Ang v={b} p={a} q={c} r={20} c={HOT} w={2.2} />
          <T p={inAng(b, a, c, 37)} s="57°" size={i ? 15 : 13} c={HOT} bold={i === 1} />
        </g>
      ))}
      <T p={[180, 168]} s="180° − 47° − 76° ＝ 57°" />
      <Names5 ps={l} s="ABC" />
      <Names5 ps={r} s="DEF" />
    </Fig>
  );
}

/* ---------- step6：AB∥CD、AD と BC が M で交わる ---------- */

function H6() {
  const u = 26;
  const M: Pt = [180, 110];
  const g = (x: number, y: number): Pt => [M[0] + x * u, M[1] - y * u];
  const A = g(-3, 2.4), B = g(2, 2.4), C = g(-2, -2.4), D = g(3, -2.4);
  return (
    <Fig h={226} label="平行な AB と CD。三角形 ABM と三角形 DCM で、AM と DM が等しく、M の対頂角が等しく、A と D の錯角が等しい。CD は 9 センチメートル" caption="辺 AM ＝ DM と、その両端の角がそろう → ③">
      <polygon points={poly(A, B, M)} fill={FILL} />
      <polygon points={poly(D, C, M)} fill={FILL} />
      <L a={g(-5, 2.4)} b={g(5, 2.4)} c={MUTED} w={1.1} />
      <L a={g(-5, -2.4)} b={g(5, -2.4)} c={MUTED} w={1.1} />
      {[A, D].map((p, i) => <polyline key={i} points={`${294},${p[1] - 5} ${300},${p[1]} ${294},${p[1] + 5}`} fill="none" stroke={MUTED} strokeWidth="1.2" />)}
      <L a={A} b={B} w={1.9} />
      <L a={B} b={C} w={1.5} />
      <L a={A} b={D} c={HOT} w={2.6} />
      <L a={C} b={D} c={HOT} w={2.4} />
      <Ticks a={A} b={M} c={HOT} />
      <Ticks a={M} b={D} c={HOT} />
      <Ang v={M} p={A} q={B} r={16} c={HOT} w={1.8} />
      <Ang v={M} p={C} q={D} r={16} c={HOT} w={1.8} />
      <Ang v={A} p={B} q={D} r={21} n={2} c={HOT} w={1.6} />
      <Ang v={D} p={C} q={A} r={21} n={2} c={HOT} w={1.6} />
      <T p={[M[0] + 22, M[1] - 12]} s="対頂角" size={12} c={HOT} anchor="start" />
      <T p={[A[0] - 8, A[1] + 20]} s="錯角" size={12} c={HOT} anchor="end" />
      <T p={[D[0] + 8, D[1] - 12]} s="錯角" size={12} c={HOT} anchor="start" />
      <T p={[mid(A, B)[0], A[1] - 8]} s="9 cm" size={13} />
      <T p={[mid(C, D)[0], C[1] + 20]} s="9 cm" size={16} c={HOT} bold />
      <Dot p={M} />
      <T p={[A[0] - 4, A[1] - 8]} s="A" />
      <T p={[B[0] + 4, B[1] - 8]} s="B" />
      <T p={[C[0] - 4, C[1] + 18]} s="C" />
      <T p={[D[0] + 4, D[1] + 18]} s="D" />
      <T p={[M[0] - 15, M[1] + 5]} s="M" />
    </Fig>
  );
}

/* ---------- step7・10：正三角形 2 つ（BC：CD＝5：3 でかく） ---------- */

function equi(y: number) {
  const u = 32;
  const B: Pt = [50, y], C: Pt = [50 + 5 * u, y], D: Pt = [50 + 8 * u, y];
  const A = pol(B, 5 * u, 60), E = pol(C, 3 * u, 60);
  const d1: Pt = [D[0] - A[0], D[1] - A[1]], d2: Pt = [E[0] - B[0], E[1] - B[1]];
  const t = ((B[0] - A[0]) * d2[1] - (B[1] - A[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0]);
  return { A, B, C, D, E, P: mid(A, D, t) };
}
function Names7({ k }: { k: ReturnType<typeof equi> }) {
  return (
    <g>
      <T p={[k.A[0], k.A[1] - 8]} s="A" />
      <T p={[k.E[0] + 8, k.E[1] - 6]} s="E" />
      <T p={[k.B[0] - 6, k.B[1] + 17]} s="B" />
      <T p={[k.C[0], k.C[1] + 18]} s="C" />
      <T p={[k.D[0] + 6, k.D[1] + 17]} s="D" />
    </g>
  );
}

function H7() {
  const k = equi(178);
  const { A, B, C, D, E } = k;
  return (
    <Fig h={226} label="正三角形 ABC と ECD。三角形 BCE と三角形 ACD で、BC と AC、CE と CD が等しく、間の角はどちらも 60 度に角 ACE をたした角。AD は BE と同じ 11 センチメートル" caption="∠BCE も ∠ACD も、60° ＋ ∠ACE">
      <L a={A} b={B} c={MUTED} w={1.2} />
      <L a={E} b={D} c={MUTED} w={1.2} />
      <polygon points={poly(B, C, E)} fill={FILL} stroke={INK} strokeWidth="1.7" />
      <polygon points={poly(A, C, D)} fill={HOTFILL} stroke={HOT} strokeWidth="2" />
      <Ticks a={B} b={C} t={0.42} />
      <Ticks a={A} b={C} t={0.3} c={HOT} />
      <Ticks a={C} b={E} n={2} t={0.72} />
      <Ticks a={C} b={D} n={2} t={0.62} c={HOT} />
      <Arc o={C} r={25} a1={60} a2={180} w={1.7} />
      <Arc o={C} r={33} a1={0} a2={120} c={HOT} w={2} />
      <T p={at(C, 45, 155)} s="60°" size={13} />
      <T p={at(C, 49, 24)} s="60°" size={13} c={HOT} />
      <T p={[mid(B, E, 0.35)[0], mid(B, E, 0.35)[1] - 13]} s="11 cm" size={13} />
      <T p={[mid(A, D, 0.3)[0] + 10, mid(A, D, 0.3)[1] - 6]} s="11 cm" size={16} c={HOT} bold anchor="start" />
      <Names7 k={k} />
    </Fig>
  );
}

function H10() {
  const k = equi(178);
  const { A, B, C, D, E, P } = k;
  return (
    <Fig h={226} label="三角形 PBD と三角形 ACD。角 PBD は角 CAD と等しく、角 D は共通。角 ACD が 120 度なので、角 BPD も 120 度" caption="∠PBD ＋ ∠PDB ＝ 60°。残りの ∠BPD は 120°">
      <polygon points={poly(P, B, D)} fill={HOTFILL} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.4" />
      <polygon points={poly(E, C, D)} fill="none" stroke={INK} strokeWidth="1.4" />
      <L a={B} b={E} c={ACC} w={1.8} />
      <L a={A} b={D} c={ACC} w={1.8} />
      <Ang v={B} p={D} q={E} r={36} c={HOT} w={2} />
      <Ang v={A} p={C} q={D} r={36} c={HOT} w={2} />
      <Ang v={D} p={B} q={A} r={28} n={2} c={HOT} w={1.7} />
      <Arc o={C} r={15} a1={0} a2={120} />
      <T p={[C[0] + 36, C[1] - 8]} s="120°" size={12} />
      <Ang v={P} p={B} q={D} r={14} c={HOT} w={2.2} />
      <T p={[inAng(P, B, D, 28)[0] - 4, inAng(P, B, D, 28)[1] + 1]} s="120°" size={13} c={HOT} bold />
      <Dot p={P} />
      <T p={[P[0], P[1] - 10]} s="P" />
      <Names7 k={k} />
    </Fig>
  );
}

/* ---------- step8：角の二等分線の作図 ---------- */

function H8() {
  const u = 26;
  const O: Pt = [40, 182];
  const P = pol(O, 4.5 * u, 0), Qp = pol(O, 4.5 * u, 58), R = pol(O, 8.2 * u, 29);
  return (
    <Fig h={232} label="角 AOB は 58 度。三角形 OPR と三角形 OQR は、OP と OQ、PR と QR が等しく、OR が共通なので合同。角 POR も角 QOR も 29 度" caption="共通な OR で 3 辺がそろう。58° が半分ずつに">
      <polygon points={poly(O, P, R)} fill={HOTFILL} />
      <polygon points={poly(O, Qp, R)} fill={FILL} />
      <L a={O} b={pol(O, 11.5 * u, 0)} w={1.6} />
      <L a={O} b={pol(O, 7.3 * u, 58)} w={1.6} />
      <Arc o={O} r={4.5 * u} a1={0} a2={58} c={MUTED} w={1.1} />
      <L a={P} b={R} w={1.5} />
      <L a={Qp} b={R} w={1.5} />
      <L a={O} b={R} c={HOT} w={2.8} />
      <Ticks a={O} b={P} />
      <Ticks a={O} b={Qp} />
      <Ticks a={P} b={R} n={2} />
      <Ticks a={Qp} b={R} n={2} />
      <Arc o={O} r={36} a1={0} a2={29} c={HOT} w={2} />
      <Arc o={O} r={36} a1={29} a2={58} c={HOT} w={2} />
      <T p={at(O, 78, 12)} s="29°" size={16} c={HOT} bold />
      <T p={at(O, 78, 45)} s="29°" c={HOT} />
      <T p={[mid(O, R, 0.66)[0] - 11, mid(O, R, 0.66)[1] - 8]} s="共通" size={13} c={HOT} bold />
      <Dot p={P} /><Dot p={Qp} /><Dot p={R} />
      <T p={[O[0] - 8, O[1] + 16]} s="O" />
      <T p={[P[0], P[1] + 18]} s="P" />
      <T p={[Qp[0] - 13, Qp[1] - 2]} s="Q" />
      <T p={[R[0] + 13, R[1] - 3]} s="R" />
      <T p={[330, O[1] + 18]} s="A" />
      <T p={[pol(O, 7.3 * u, 58)[0] + 13, pol(O, 7.3 * u, 58)[1] + 9]} s="B" />
    </Fig>
  );
}

/* ---------- step9：AB＝14・∠B＝30° ---------- */

function S9() {
  const u = 16;
  const B: Pt = [44, 156];
  const A = pol(B, 14 * u, 30);
  const C: Pt = [176, 156];
  return (
    <Fig h={212} label="B から右へのびる直線と、B から 30 度の向きに 14 センチメートルの辺 BA。C は直線の上のどこかにあり、点線の AC の長さは はてな" caption="C はこの直線の上。AC の長さで、C の場所が変わる">
      <L a={B} b={[346, 156]} w={1.6} />
      <L a={A} b={B} w={1.8} />
      <L a={A} b={C} c={ACC} w={1.6} dash="5 4" />
      <Arc o={B} r={32} a1={0} a2={30} />
      <T p={at(B, 50, 13)} s="30°" size={13} />
      <T p={[mid(A, B)[0] - 10, mid(A, B)[1] - 9]} s="14 cm" size={13} anchor="end" />
      <Q p={[mid(A, C)[0] + 34, mid(A, C)[1] + 12]} s="? cm" />
      <L a={[C[0] - 30, 170]} b={[C[0] + 30, 170]} c={ACC} w={1.2} />
      <Head from={[C[0], 170]} to={[C[0] + 34, 170]} c={ACC} />
      <Head from={[C[0], 170]} to={[C[0] - 34, 170]} c={ACC} />
      <Dot p={C} c={ACC} />
      <T p={[A[0], A[1] - 9]} s="A" />
      <T p={[B[0] - 8, B[1] + 16]} s="B" />
      <T p={[C[0], 188]} s="C" />
    </Fig>
  );
}

function H9() {
  const u = 16;
  const B: Pt = [44, 142];
  const A = pol(B, 14 * u, 30), A2 = pol(B, 14 * u, -30), C: Pt = [A[0], 142];
  return (
    <Fig h={292} label="A から直線への垂線 AC のとき、半径 AC の円は直線に 1 点でふれる。直線で折り返すと 1 辺 14 センチメートルの正三角形になり、AC はその半分の 7 センチメートル" caption="正三角形の半分なので、AC は 14 cm の半分">
      <polygon points={poly(A, B, C)} fill={FILL} />
      <L a={B} b={[346, 142]} w={1.6} />
      <L a={A} b={B} w={1.8} />
      <L a={B} b={A2} c={MUTED} w={1.3} dash="5 4" />
      <L a={C} b={A2} c={MUTED} w={1.3} dash="5 4" />
      <Arc o={A} r={7 * u} a1={232} a2={308} c={HOT} w={1.4} />
      <L a={A} b={C} c={HOT} w={3} />
      <Sq v={C} p={B} q={A} c={HOT} />
      <Arc o={B} r={32} a1={0} a2={30} />
      <Arc o={B} r={32} a1={-30} a2={0} c={MUTED} />
      <T p={at(B, 50, 13)} s="30°" size={13} />
      <T p={at(B, 50, -14)} s="30°" size={13} c={MUTED} />
      <T p={[mid(A, B)[0] - 10, mid(A, B)[1] - 9]} s="14 cm" size={13} anchor="end" />
      <T p={[A[0] + 9, 92]} s="7 cm" size={16} c={HOT} bold anchor="start" />
      <T p={[A[0] + 9, 204]} s="7 cm" size={13} c={MUTED} anchor="start" />
      <Dot p={C} c={HOT} />
      <T p={[A[0], A[1] - 9]} s="A" />
      <T p={[B[0] - 12, B[1] + 5]} s="B" />
      <T p={[C[0] + 11, C[1] + 18]} s="C" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_35_2>>": S2,
  "<<MGS_35_5>>": S5,
  "<<MGS_35_9>>": S9,
  "<<MGH_35_1>>": H1,
  "<<MGH_35_2>>": H2,
  "<<MGH_35_3>>": H3,
  "<<MGH_35_4>>": H4,
  "<<MGH_35_5>>": H5,
  "<<MGH_35_6>>": H6,
  "<<MGH_35_7>>": H7,
  "<<MGH_35_8>>": H8,
  "<<MGH_35_9>>": H9,
  "<<MGH_35_10>>": H10,
};
