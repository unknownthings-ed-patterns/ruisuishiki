/**
 * 中学幾何 系列34「平行線と角・多角形の角」の追加の図（2026-12-23・岩井の歩行から）。
 * <<MGS_34_n>>＝問題の図（問題文で与えた条件だけ）。<<MGH_34_n>>＝ヒント3の図（見つけたことを赤でかき足す・答えを書いてよい）。
 * 問題の図のある step は、figuresMiddleGeo34.tsx の図と同じ形・同じ向き・同じ文字を土台にする。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, T, pol, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** 中心 c から角 a の向きに r、文字の高さぶん下げた位置。 */
const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 4.5];
};
/** 平行の印（矢じり）。a は線の向き（度）。 */
function Par({ p, a = 0, c = INK }: { p: Pt; a?: number; c?: string }) {
  return <polyline points={poly(pol(p, 6, a + 140), p, pol(p, 6, a - 140))} fill="none" stroke={c} strokeWidth="1.4" />;
}

/* ---------- 折れ線（step3・4）の土台 ---------- */

const YL = 40;
const YM = 190;
/** A で a、B で b の角をつくる折れ線の折れ目 C。 */
function bendC(a: number, b: number): Pt {
  const w = (YM - YL) / (Math.tan(rad(a)) + Math.tan(rad(b)));
  return [80 + w, YL + w * Math.tan(rad(a))];
}
function Zigzag({ a, b, children }: { a: number; b: number; children: ReactElement }) {
  const A: Pt = [80, YL], B: Pt = [80, YM], C = bendC(a, b);
  return (
    <g>
      <L a={[30, YL]} b={[330, YL]} w={1.6} />
      <L a={[30, YM]} b={[330, YM]} w={1.6} />
      <Par p={[310, YL]} />
      <Par p={[310, YM]} />
      <T p={[20, YL + 5]} s="ℓ" it />
      <T p={[20, YM + 5]} s="m" it />
      <polyline points={poly(A, C, B)} fill="none" stroke={ACC} strokeWidth="2" />
      <T p={[A[0] - 4, A[1] - 8]} s="A" />
      <T p={[B[0] - 4, B[1] + 18]} s="B" />
      <Arc o={A} r={30} a1={-a} a2={0} />
      <Arc o={B} r={30} a1={0} a2={b} />
      {children}
    </g>
  );
}

/* ---------- 問題の図 ---------- */

function S4() {
  const C = bendC(38, 62);
  return (
    <Fig h={232} label="平行な 2 直線 エル と エム。エル 上の点 A と エム 上の点 B を、あいだの点 C で折れる線で結んである。A で エル とつくる角が 38 度、折れ目 C の角が 100 度。B で エム とつくる角は、はてな" caption="わかっているのは A の角と折れ目の角。B の角は？">
      <Zigzag a={38} b={62}>
        <g>
          <Arc o={C} r={18} a1={142} a2={242} />
          <T p={at(C, 37, 186)} s="100°" size={13} />
          <T p={at([80, YL], 50, -19)} s="38°" size={13} />
          <Arc o={[80, YM]} r={30} a1={0} a2={62} c={ACC} w={1.8} />
          <Q p={at([80, YM], 44, 31)} />
          <T p={[C[0] + 11, C[1] + 5]} s="C" />
        </g>
      </Zigzag>
    </Fig>
  );
}

const ngon = (c: Pt, r: number, n: number): Pt[] => Array.from({ length: n }, (_, k) => pol(c, r, 90 + (360 * k) / n));

function S6() {
  const c: Pt = [180, 118];
  const n = 11;
  return (
    <Fig h={250} label="十一角形。11 個の頂点の内側の角すべてに印がついている" caption="印をつけた 11 個の角を、全部たすと？">
      <polygon points={poly(...ngon(c, 104, n))} fill={FILL} stroke={INK} strokeWidth="1.6" />
      {ngon(c, 104, n).map((p, k) => {
        const d = 270 + (360 * k) / n, half = 90 - 180 / n;
        return <Arc key={k} o={p} r={13} a1={d - half} a2={d + half} c={ACC} w={1.6} />;
      })}
      <Q p={[c[0], c[1] + 6]} s="和は ?" />
    </Fig>
  );
}

function S7() {
  const c: Pt = [180, 122];
  const n = 13;
  const ps = ngon(c, 104, n);
  const shown = [10, 11, 12, 0, 1, 2, 3];
  return (
    <Fig h={250} label="多角形の辺の一部だけがかいてあり、残りは点線でぼかしてある。内側の角の和は 1980 度。何角形かは はてな" caption="点線のところは、辺が何本あるかわからない">
      <polyline points={poly(...shown.map((k) => ps[k]))} fill="none" stroke={INK} strokeWidth="1.8" />
      <path d={`M ${ps[3].join(" ")} A 104 104 0 1 0 ${ps[10].join(" ")}`} fill="none" stroke={MUTED} strokeWidth="1.8" strokeDasharray="2 6" />
      {shown.slice(1, -1).map((k) => {
        const d = 270 + (360 * k) / n, half = 90 - 180 / n;
        return <Arc key={k} o={ps[k]} r={13} a1={d - half} a2={d + half} c={ACC} w={1.6} />;
      })}
      <T p={[c[0], c[1] - 6]} s="内角の和 1980°" size={14} />
      <Q p={[c[0], c[1] + 24]} s="? 角形" />
    </Fig>
  );
}

function S10() {
  const V: Pt = [214, 126];
  return (
    <Fig h={176} label="正多角形の頂点の 1 つを大きくかいた図。内側の角が内角、辺を延ばした点線と次の辺のあいだが外角。内角は外角より 140 度大きい" caption="頂点の 1 つを大きくかいた。正何角形？">
      <path d={`M 40 ${V[1]} L ${V[0]} ${V[1]} L ${pol(V, 126, 20).join(" ")}`} fill="none" stroke={INK} strokeWidth="2" />
      <L a={V} b={[340, V[1]]} c={MUTED} w={1.3} dash="5 4" />
      <Arc o={V} r={34} a1={20} a2={180} />
      <Arc o={V} r={62} a1={0} a2={20} c={ACC} w={1.8} />
      <Dot p={V} />
      <T p={at(V, 52, 112)} s="内角" />
      <T p={at(V, 86, 9)} s="外角" c={ACC} />
      <T p={[180, 34]} s="内角 − 外角 ＝ 140°" size={15} bold />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  const O: Pt = [180, 108];
  const t1 = 15, t2 = 78;
  return (
    <Fig h={230} label="点 O で交わる 2 直線。63 度の角と向かい合う角のあいだに 117 度の角があり、どちらの角も 117 度と合わせて一直線になる。向かい合う角も 63 度" caption="どちらも、180° から同じ 117° をひいた残り">
      <L a={pol(O, 150, t1)} b={pol(O, 150, t1 + 180)} w={1.6} />
      <L a={pol(O, 100, t2)} b={pol(O, 84, t2 + 180)} w={1.6} />
      <Arc o={O} r={26} a1={t1} a2={t2} />
      <Arc o={O} r={34} a1={t2} a2={t1 + 180} c={HOT} w={2.2} />
      <Arc o={O} r={26} a1={t1 + 180} a2={t2 + 180} c={HOT} w={1.8} />
      <Dot p={O} />
      <T p={at(O, 46, 46)} s="63°" />
      <T p={at(O, 58, 138)} s="117°" c={HOT} />
      <T p={at(O, 74, 226)} s="? ＝ 63°" c={HOT} size={16} bold />
      <T p={[O[0] + 13, O[1] + 18]} s="O" />
    </Fig>
  );
}

function H2() {
  const P: Pt = [200, 62], Qp: Pt = [200 - 100 / Math.tan(rad(72)), 162];
  return (
    <Fig h={230} label="平行な 2 直線 エル と エム に直線 エヌ が交わる。P の右上の角 72 度と同じ位置の、Q の右上の角も 72 度。Q の左上の角 x は 108 度" caption="72° が同じ位置へ写る。x は一直線の残り">
      <L a={[30, 62]} b={[330, 62]} w={1.6} />
      <L a={[30, 162]} b={[330, 162]} w={1.6} />
      <Par p={[310, 62]} />
      <Par p={[310, 162]} />
      <T p={[20, 67]} s="ℓ" it />
      <T p={[20, 167]} s="m" it />
      <L a={pol(P, 50, 72)} b={pol(Qp, 30, 252)} w={1.6} />
      <T p={[pol(P, 50, 72)[0] + 12, 19]} s="n" it />
      <Arc o={P} r={22} a1={0} a2={72} />
      <T p={at(P, 42, 34)} s="72°" />
      <Arc o={Qp} r={22} a1={0} a2={72} c={HOT} w={2.2} />
      <T p={at(Qp, 42, 34)} s="72°" c={HOT} />
      <Arc o={Qp} r={30} a1={72} a2={180} c={HOT} w={1.6} />
      <T p={at(Qp, 60, 140)} s="x ＝ 108°" c={HOT} size={16} bold />
      <T p={[P[0] + 8, P[1] + 18]} s="P" />
      <T p={[Qp[0] + 9, Qp[1] + 18]} s="Q" />
    </Fig>
  );
}

function H3() {
  const C = bendC(34, 41);
  return (
    <Fig h={232} label="点 C を通り エル と エム に平行な線をかき足した図。折れ目の角が、上の 34 度と下の 41 度に分かれ、合わせて 75 度" caption="赤い平行線が、34° と 41° を C へ運ぶ">
      <Zigzag a={34} b={41}>
        <g>
          <L a={[50, C[1]]} b={[330, C[1]]} c={HOT} w={2} dash="6 4" />
          <Par p={[310, C[1]]} c={HOT} />
          <T p={at([80, YL], 50, -16)} s="34°" size={13} />
          <T p={at([80, YM], 50, 20)} s="41°" size={13} />
          <Arc o={C} r={34} a1={146} a2={180} c={HOT} w={1.8} />
          <Arc o={C} r={29} a1={180} a2={221} c={HOT} w={1.8} />
          <T p={at(C, 54, 164)} s="34°" size={13} c={HOT} bold />
          <T p={at(C, 50, 200)} s="41°" size={13} c={HOT} bold />
          <T p={[C[0] + 8, C[1] - 8]} s="C" />
          <T p={[C[0] + 48, C[1] + 22]} s="x ＝ 75°" size={16} c={HOT} bold />
        </g>
      </Zigzag>
    </Fig>
  );
}

function H4() {
  const C = bendC(38, 62);
  return (
    <Fig h={232} label="点 C を通り エル と エム に平行な線をかき足した図。折れ目の 100 度が、上の 38 度と下の 62 度に分かれる。B の角も 62 度" caption="100° から上の 38° をひいた残りが、B の角と同じ">
      <Zigzag a={38} b={62}>
        <g>
          <L a={[40, C[1]]} b={[330, C[1]]} c={HOT} w={2} dash="6 4" />
          <Par p={[310, C[1]]} c={HOT} />
          <T p={at([80, YL], 50, -19)} s="38°" size={13} />
          <Arc o={C} r={26} a1={142} a2={180} c={HOT} w={1.8} />
          <Arc o={C} r={21} a1={180} a2={242} c={HOT} w={1.8} />
          <T p={at(C, 44, 162)} s="38°" size={13} c={HOT} />
          <T p={at(C, 38, 207)} s="62°" size={13} c={HOT} bold />
          <Arc o={[80, YM]} r={30} a1={0} a2={62} c={HOT} w={1.8} />
          <T p={at([80, YM], 50, 29)} s="62°" size={16} c={HOT} bold />
          <T p={[C[0] + 8, C[1] - 8]} s="C" />
          <T p={[C[0] + 52, C[1] + 22]} s="全体で 100°" size={13} />
        </g>
      </Zigzag>
    </Fig>
  );
}

function H5() {
  const B: Pt = [60, 186], C: Pt = [190, 186], D: Pt = [320, 186];
  const ab = (130 * Math.sin(rad(65))) / Math.sin(rad(47));
  const A = pol(B, ab, 68), E = pol(C, ab * 0.9, 68);
  return (
    <Fig h={232} label="三角形 ABC。C から辺 BA に平行な半直線 CE をかき足した図。角 ACE は角 A と等しい 47 度、角 ECD は角 B と等しい 68 度で、角 ACD は 115 度" caption="A の 47° と B の 68° が、C に集まる">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={C} b={D} w={1.6} dash="5 4" />
      <L a={C} b={E} c={HOT} w={2.2} />
      <Par p={pol(B, ab * 0.55, 68)} a={68} />
      <Par p={pol(C, ab * 0.62, 68)} a={68} c={HOT} />
      <Arc o={A} r={22} a1={248} a2={295} />
      <T p={at(A, 38, 271)} s="47°" size={13} />
      <Arc o={B} r={22} a1={0} a2={68} />
      <T p={at(B, 40, 32)} s="68°" size={13} />
      <T p={at(C, 34, 153)} s="65°" size={12} />
      <Arc o={C} r={34} a1={68} a2={115} c={HOT} w={1.8} />
      <Arc o={C} r={28} a1={0} a2={68} c={HOT} w={1.8} />
      <T p={at(C, 52, 92)} s="47°" c={HOT} bold />
      <T p={at(C, 48, 32)} s="68°" c={HOT} bold />
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 12, B[1] + 5]} s="B" />
      <T p={[C[0], C[1] + 18]} s="C" />
      <T p={[D[0], D[1] + 18]} s="D" />
      <T p={[E[0] + 12, E[1] + 4]} s="E" c={HOT} />
      <T p={[294, 116]} s="∠ACD ＝ 115°" size={14} c={HOT} bold />
    </Fig>
  );
}

/** 1 つの頂点（いちばん上）から対角線を全部引き、三角形に番号をつける。outer なら頂点にも番号。 */
function Fan({ n, c, r, outer = false }: { n: number; c: Pt; r: number; outer?: boolean }) {
  const ps = ngon(c, r, n);
  return (
    <g>
      <polygon points={poly(...ps)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      {ps.slice(2, -1).map((p, i) => <L key={i} a={ps[0]} b={p} c={HOT} w={1.3} />)}
      {ps.slice(1, -1).map((p, i) => {
        const q = ps[i + 2];
        const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        const f = i === 0 || i === n - 3 ? (outer ? 0.33 : 0.36) : 0.2;
        return <T key={i} p={[m[0] + (ps[0][0] - m[0]) * f, m[1] + (ps[0][1] - m[1]) * f + 4.5]} s={String(i + 1)} size={outer ? 10 : 12} c={HOT} bold />;
      })}
      {outer && ps.map((_, k) => <T key={k} p={at(c, r + 12, 90 + (360 * k) / n)} s={String(k + 1)} size={12} />)}
      <Dot p={ps[0]} c={HOT} />
    </g>
  );
}

function H6() {
  return (
    <Fig h={266} label="十一角形の 1 つの頂点から対角線を 8 本引き、9 個の三角形に分けた図。三角形に 1 から 9 の番号がついている" caption="対角線 8 本で、三角形 9 個。180° × 9 ＝ 1620°">
      <Fan n={11} c={[180, 126]} r={114} />
    </Fig>
  );
}

function H7() {
  return (
    <Fig h={284} label="十三角形の 1 つの頂点から対角線を引いた図。中の三角形は 1 から 11、外の頂点は 1 から 13 まで番号がついている" caption="中の三角形は 11 個、外の頂点は 13 個">
      <Fan n={13} c={[180, 134]} r={112} outer />
    </Fig>
  );
}

function H8() {
  const n = 15, side = 40;
  const ps: Pt[] = [[160, 216]];
  for (let k = 0; k < n - 1; k++) ps.push(pol(ps[k], side, 24 * k));
  const c: Pt = [180, 216 - side / 2 / Math.tan(rad(12))];
  return (
    <Fig h={262} label="正十五角形のまわりを 1 周する図。15 個の頂点のどこでも、辺を延ばした点線から 24 度ずつ曲がり、合計で 360 度" caption="24° ずつ 15 回曲がると、もとの向きにもどる">
      <polygon points={poly(...ps)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      {ps.map((p, k) => {
        const d = 24 * (k - 1);
        return (
          <g key={k}>
            <L a={p} b={pol(p, 27, d)} c={MUTED} w={1.1} dash="3 2" />
            <Arc o={p} r={20} a1={d} a2={d + 24} c={HOT} w={2.2} />
          </g>
        );
      })}
      {[2, 3, 4].map((k) => <T key={k} p={at(ps[k], 39, 24 * (k - 1) + 6)} s="24°" size={13} c={HOT} />)}
      <T p={[c[0], c[1] - 4]} s="曲がった角の合計 360°" size={13} />
      <T p={[c[0], c[1] + 20]} s="360°÷24°＝15" size={15} c={HOT} bold />
    </Fig>
  );
}

function H9() {
  const a = 64;
  const A: Pt = [150, 120], B: Pt = [214, 120];
  const hex: Pt[] = [A, B];
  for (let k = 1; k < 5; k++) hex.push(pol(hex[k], a, 60 * k));
  return (
    <Fig h={230} label="辺 AB を共有する正六角形と正方形。点 A のまわりは、正六角形の角 120 度、正方形の角 90 度、すき間の 150 度で 1 周になる" caption="A のまわりは 1 周 360°。残りは 150°">
      <polygon points={poly(...hex)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(A, B, [B[0], B[1] + a], [A[0], A[1] + a])} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <Arc o={A} r={20} a1={0} a2={120} c={HOT} w={1.8} />
      <Arc o={A} r={20} a1={270} a2={360} c={HOT} w={1.8} />
      <Arc o={A} r={34} a1={120} a2={270} c={HOT} w={2.4} />
      <T p={at(A, 38, 55)} s="120°" size={13} c={HOT} />
      <T p={at(A, 38, 315)} s="90°" size={13} c={HOT} />
      <T p={[A[0] - 40, A[1] + 18]} s="? ＝ 150°" size={16} c={HOT} bold anchor="end" />
      <Dot p={A} />
      <T p={[A[0] - 11, A[1] + 5]} s="A" />
      <T p={[B[0] + 11, B[1] + 15]} s="B" />
      <T p={[182, 60]} s="正六角形" size={12} c={MUTED} />
      <T p={[182, 176]} s="正方形" size={12} c={MUTED} />
    </Fig>
  );
}

function H10() {
  const V: Pt = [180, 148];
  return (
    <Fig h={226} label="正多角形の頂点の 1 つ。一直線の 180 度が、外角、140 度、外角と同じ大きさの角の 3 つに分かれ、外角は 20 度" caption="一直線から 140° をのけると、外角 2 つ分">
      <path d={`M 34 ${V[1]} L ${V[0]} ${V[1]} L ${pol(V, 146, 20).join(" ")}`} fill="none" stroke={INK} strokeWidth="2" />
      <L a={V} b={[330, V[1]]} c={MUTED} w={1.3} dash="5 4" />
      <L a={V} b={pol(V, 130, 160)} c={HOT} w={1.6} dash="5 4" />
      <Arc o={V} r={34} a1={20} a2={160} />
      <T p={at(V, 50, 90)} s="140°" />
      <Arc o={V} r={66} a1={0} a2={20} c={HOT} w={2.2} />
      <Arc o={V} r={66} a1={160} a2={180} c={HOT} w={2.2} />
      <T p={at(V, 86, 9)} s="20°" c={HOT} bold />
      <T p={at(V, 86, 171)} s="20°" c={HOT} />
      <Dot p={V} />
      <T p={[280, 168]} s="外角" size={13} />
      <Arc o={V} r={112} a1={20} a2={180} c={MUTED} w={1.1} />
      <T p={at(V, 124, 90)} s="内角 160°" size={13} />
      <T p={[180, 194]} s="360°÷20°＝18" size={15} c={HOT} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_34_4>>": S4,
  "<<MGS_34_6>>": S6,
  "<<MGS_34_7>>": S7,
  "<<MGS_34_10>>": S10,
  "<<MGH_34_1>>": H1,
  "<<MGH_34_2>>": H2,
  "<<MGH_34_3>>": H3,
  "<<MGH_34_4>>": H4,
  "<<MGH_34_5>>": H5,
  "<<MGH_34_6>>": H6,
  "<<MGH_34_7>>": H7,
  "<<MGH_34_8>>": H8,
  "<<MGH_34_9>>": H9,
  "<<MGH_34_10>>": H10,
};
