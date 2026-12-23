/** 高校・ベクトル 系列5「位置ベクトル」：問題の図（HGS）とヒント3の図（HGH）。
 *  点はすべて、基準の 2 本の係数 (s, t) から計算して置く。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, foot, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** 基準点 o と、基準の 2 本（画面上の向き）。 */
type Base = { o: Pt; a: Pt; b: Pt };
const at = (g: Base, s: number, t: number): Pt => [g.o[0] + s * g.a[0] + t * g.b[0], g.o[1] + s * g.a[1] + t * g.b[1]];
const mix = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const mv = (p: Pt, x: number, y: number): Pt => [p[0] + x, p[1] + y];

/** 始点 a → 終点 b の矢印。 */
function V({ a, b, c = INK, w = 2.2, s = 9 }: { a: Pt; b: Pt; c?: string; w?: number; s?: number }) {
  const u = unit(a, b);
  return (
    <g>
      <L a={a} b={[b[0] - u[0] * s * 0.8, b[1] - u[1] * s * 0.8]} c={c} w={w} />
      <Head from={a} to={b} c={c} s={s} />
    </g>
  );
}

/* ---------- step1〜5：三角形 ABC、基準点 A ---------- */

const G: Base = { o: [38, 218], a: [284, 0], b: [94, -188] };
const A = at(G, 0, 0), B = at(G, 1, 0), C = at(G, 0, 1);

function Abc({ children }: { children?: ReactNode }) {
  return (
    <g>
      {children}
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.5" />
      <T p={mv(A, -11, 7)} s="A" />
      <T p={mv(B, 12, 6)} s="B" />
      <T p={mv(C, 0, -8)} s="C" />
    </g>
  );
}
/** 基準点 A から AB を s 倍、AC を t 倍進む道（平行四辺形）。 */
function Walk({ s, t, c = HOT }: { s: number; t: number; c?: string }) {
  const X = at(G, s, 0), P = at(G, s, t), Y = at(G, 0, t);
  return (
    <g>
      <L a={Y} b={P} c={MUTED} w={1.2} dash="4 3" />
      <V a={A} b={X} c={c} w={3} />
      <V a={X} b={P} c={c} w={3} />
    </g>
  );
}
/** 係数 (p, q, r) で p AP ＋ q BP ＋ r CP ＝ 0 となる点と、AP が BC と交わる点。 */
const inner = (p: number, q: number, r: number): [Pt, Pt] => [at(G, q / (p + q + r), r / (p + q + r)), at(G, q / (q + r), r / (q + r))];
const [P1, D1] = inner(3, 6, 5);
const [Q3, E3] = inner(4, 8, 7);
const [R5, F5] = inner(2, 3, 5);

function H1() {
  return (
    <Fig h={260} label="三角形 ABC と点 P。A から AB の 7 分の 3 倍だけ進み、そこから AC の 14 分の 5 倍だけ進むと P に着く" caption="A を出発点にすると、P は 2 つの数の組">
      <Abc>
        <V a={A} b={P1} w={1.8} />
      </Abc>
      <Walk s={3 / 7} t={5 / 14} />
      <Dot p={P1} />
      <T p={mv(P1, 11, -7)} s="P" />
      <T p={[100, 238]} s="AB の 3/7" c={HOT} size={15} bold />
      <T p={mv(at(G, 3 / 7, 5 / 28), 10, 8)} s="AC の 5/14" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/** 点 p と、直線 Ap が辺 BC と交わる点 d。 */
function Through({ p, d, n, m, c = INK, w = 1.5 }: { p: Pt; d: Pt; n: string; m: string; c?: string; w?: number }) {
  return (
    <g>
      <L a={A} b={d} c={c} w={w} />
      <Dot p={p} />
      <Dot p={d} />
      <T p={mv(p, 2, 19)} s={n} />
      <T p={mv(d, 13, -4)} s={m} />
    </g>
  );
}
function S2() {
  return (
    <Fig h={252} label="三角形 ABC と、内側の点 P。直線 AP と辺 BC の交点が D。BD 対 DC はたずねている比" caption="D は、辺 BC をどんな比に分ける？">
      <Abc />
      <Through p={P1} d={D1} n="P" m="D" />
      <Q p={mv(mix(B, D1, 0.5), 13, -4)} />
      <Q p={mv(mix(D1, C, 0.5), 13, -4)} />
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={260} label="三角形 ABC と点 P。直線 AP の先の D は、A から AB の 11 分の 6 倍、AC の 11 分の 5 倍だけ進んだ位置。係数の和が 1 なので辺 BC に乗り、BD 対 DC は 5 対 6" caption="6/11＋5/11＝1 だから、D は BC の上">
      <Abc />
      <Walk s={6 / 11} t={5 / 11} c={ACC} />
      <L a={B} b={D1} c={HOT} w={3} />
      <L a={D1} b={C} c={HOT} w={3} />
      <Through p={P1} d={D1} n="P" m="D" />
      <T p={mv(mix(B, D1, 0.5), 13, -5)} s="5" c={HOT} size={17} bold />
      <T p={mv(mix(D1, C, 0.5), 13, -5)} s="6" c={HOT} size={17} bold />
      <T p={[116, 238]} s="AB の 6/11" c={ACC} size={14} bold />
      <T p={[192, 208]} s="AC の 5/11" c={ACC} size={14} bold anchor="end" />
    </Fig>
  );
}
function S3() {
  return (
    <Fig h={252} label="三角形 ABC と、内側の点 Q。直線 AQ と辺 BC の交点が E。AQ 対 QE はたずねている比" caption="Q は、線分 AE をどんな比に分ける？">
      <Abc />
      <Through p={Q3} d={E3} n="Q" m="E" />
      <Q p={mv(mix(A, Q3, 0.5), -6, -9)} />
      <Q p={mv(mix(Q3, E3, 0.5), -6, -9)} />
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={260} label="三角形 ABC。A から E までを 19 等分すると、Q は 15 目盛りのところ。AQ 対 QE は 15 対 4。BE 対 EC は 7 対 8" caption="AE を 19 等分すると、Q は 15 目盛り">
      <Abc />
      <L a={A} b={Q3} c={HOT} w={3} />
      <L a={Q3} b={E3} c={ACC} w={3} />
      {Array.from({ length: 18 }, (_, i) => {
        const p = mix(A, E3, (i + 1) / 19), u = unit(A, E3);
        return <L key={i} a={[p[0] - u[1] * 4, p[1] + u[0] * 4]} b={[p[0] + u[1] * 4, p[1] - u[0] * 4]} c={i < 14 ? HOT : ACC} w={1.2} />;
      })}
      <Dot p={Q3} />
      <Dot p={E3} />
      <T p={mv(Q3, 5, 20)} s="Q" />
      <T p={mv(E3, 13, -4)} s="E" />
      <T p={mv(mix(A, Q3, 0.5), -8, -12)} s="15" c={HOT} size={17} bold />
      <T p={mv(mix(Q3, E3, 0.5), -8, -11)} s="4" c={ACC} size={17} bold />
      <T p={mv(mix(B, E3, 0.5), 12, -5)} s="7" size={13} />
      <T p={mv(mix(E3, C, 0.5), 12, -5)} s="8" size={13} />
    </Fig>
  );
}
function S4() {
  return (
    <Fig h={252} label="三角形 ABC と、内側の点 P。三角形 PBC に色がついている。その面積が三角形 ABC の何倍かをたずねている" caption="色の三角形 PBC は、三角形 ABC の何倍？">
      <Abc>
        <polygon points={poly(P1, B, C)} fill={FILL} />
      </Abc>
      <L a={P1} b={B} />
      <L a={P1} b={C} />
      <Dot p={P1} />
      <T p={mv(P1, -12, 6)} s="P" />
    </Fig>
  );
}
function H4() {
  const h = foot(A, B, C), k = foot(P1, B, C);
  return (
    <Fig h={260} label="三角形 ABC と三角形 PBC。底辺 BC が共通で、高さの比は PD 対 AD と同じ 3 対 14" caption="底辺 BC が共通。高さの比は PD : AD＝3 : 14">
      <Abc>
        <polygon points={poly(P1, B, C)} fill={FILL} />
      </Abc>
      <L a={P1} b={B} c={MUTED} w={1.2} />
      <L a={P1} b={C} c={MUTED} w={1.2} />
      <L a={A} b={h} c={ACC} w={1.6} dash="5 4" />
      <L a={P1} b={k} c={ACC} w={1.6} dash="5 4" />
      <Sq v={h} p={A} q={B} c={ACC} />
      <Sq v={k} p={P1} q={B} c={ACC} />
      <L a={A} b={P1} c={INK} w={2} />
      <L a={P1} b={D1} c={HOT} w={3.4} />
      <Dot p={P1} />
      <Dot p={D1} c={HOT} />
      <T p={mv(P1, 0, 20)} s="P" />
      <T p={mv(D1, 14, 0)} s="D" />
      <T p={mv(mix(A, P1, 0.5), 2, 21)} s="11" size={15} bold />
      <T p={mv(mix(P1, D1, 0.5), 4, 19)} s="3" c={HOT} size={17} bold />
      <T p={mv(mix(A, h, 0.62), -14, -6)} s="高さ" c={ACC} size={12} />
    </Fig>
  );
}
function S5() {
  return (
    <Fig h={252} label="三角形 ABC と、内側の点 R。三角形 RBC に色がついていて、面積は三角形 ABC の 5 分の 1" caption="こうなるとき、係数 c はいくつ？">
      <Abc>
        <polygon points={poly(R5, B, C)} fill={FILL} />
      </Abc>
      <L a={R5} b={B} />
      <L a={R5} b={C} />
      <Dot p={R5} />
      <T p={mv(R5, -12, 6)} s="R" />
      <T p={[232, 62]} s="色の三角形は" size={13} anchor="start" />
      <T p={[232, 80]} s="△ABC の 1/5" size={13} anchor="start" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={260} label="三角形 ABC と点 R、直線 AR と BC の交点 F。AF の長さを 5 たす c とすると、AR は 3 たす c、RF は 2。RF が AF の 5 分の 1 なので 5 たす c は 10、c は 5" caption="RF : AF が、色の三角形と △ABC の面積の比">
      <Abc>
        <polygon points={poly(R5, B, C)} fill={FILL} />
      </Abc>
      <L a={R5} b={B} c={MUTED} w={1.2} />
      <L a={R5} b={C} c={MUTED} w={1.2} />
      <L a={A} b={R5} w={2} />
      <L a={R5} b={F5} c={HOT} w={3.4} />
      <Dot p={R5} />
      <Dot p={F5} c={HOT} />
      <T p={mv(R5, 0, 20)} s="R" />
      <T p={mv(F5, 12, -4)} s="F" />
      <T p={mv(mix(A, R5, 0.5), 18, 14)} s="3＋c" size={15} bold />
      <T p={mv(mix(R5, F5, 0.5), -4, -9)} s="2" c={HOT} size={17} bold />
      <T p={[222, 42]} s="2/(5＋c)＝1/5" size={14} anchor="start" />
      <T p={[222, 64]} s="c＝5" c={HOT} size={17} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step6〜9：三角形 OAB、傾いた座標 (s, t) ---------- */

function Oab({ g, children, o = "O" }: { g: Base; children?: ReactNode; o?: string }) {
  return (
    <g>
      <polygon points={poly(at(g, 0, 0), at(g, 1, 0), at(g, 0, 1))} fill="none" stroke={INK} strokeWidth="1.8" />
      <T p={mv(at(g, 0, 0), -11, 7)} s={o} />
      {children}
    </g>
  );
}
/** 頂点 O・p a・q b の三角形を、n 等分の平行線で小さい三角形に分ける線。 */
function Tiles({ g, p, q, n, c = MUTED }: { g: Base; p: number; q: number; n: number; c?: string }) {
  return (
    <g>
      {Array.from({ length: n - 1 }, (_, i) => {
        const k = (i + 1) / n;
        return (
          <g key={i}>
            <L a={at(g, p * k, 0)} b={at(g, p * k, q * (1 - k))} c={c} w={1} />
            <L a={at(g, 0, q * k)} b={at(g, p * (1 - k), q * k)} c={c} w={1} />
            <L a={at(g, p * k, 0)} b={at(g, 0, q * k)} c={c} w={1} />
          </g>
        );
      })}
    </g>
  );
}

const G6: Base = { o: [76, 226], a: [214, 0], b: [36, -192] };
function H6() {
  const p = (s: number): Pt => at(G6, s, (1 - s) / 4);
  const O = at(G6, 0, 0), P = p(0.45);
  return (
    <Fig h={270} label="三角形 OAB。OB の 4 分の 1 の点が B ダッシュ。s たす 4t が 1 のとき、点 P は A と B ダッシュを通る直線の上を、両側にどこまでも動く" caption="4t をひとかたまりに見ると、P は直線 AB′ の上">
      <Oab g={G6}>
        <L a={p(-0.28)} b={p(1.25)} c={HOT} w={3} />
        <V a={O} b={at(G6, 0, 0.25)} c={HOT} w={3} />
        {[0.5, 0.75].map((t) => {
          const m = at(G6, 0, t);
          return <L key={t} a={mv(m, -5, 0)} b={mv(m, 5, 0)} w={1.4} />;
        })}
        <V a={O} b={P} w={1.6} />
        <Dot p={at(G6, 0, 0.25)} c={HOT} />
        <Dot p={at(G6, 1, 0)} />
        <Dot p={P} />
        <T p={mv(at(G6, 0, 1), 0, -8)} s="B" />
        <T p={mv(at(G6, 1, 0), 2, 20)} s="A (1, 0)" />
        <T p={mv(at(G6, 0, 0.25), 12, -10)} s="B′ (0, 1/4)" c={HOT} bold anchor="start" />
        <T p={mv(P, 6, -9)} s="P" />
        <T p={[90, 92]} s="OB を 4 等分" size={12} c={MUTED} anchor="end" />
        <T p={[322, 213]} s="s＋4t＝1" c={HOT} size={14} bold />
      </Oab>
    </Fig>
  );
}

const G7: Base = { o: [36, 216], a: [146, 0], b: [34, -94] };
function H7() {
  const O = at(G7, 0, 0), a2 = at(G7, 2, 0), b2 = at(G7, 0, 2);
  return (
    <Fig h={260} label="三角形 OAB と、O を中心に 2 倍に拡大した三角形。大きい三角形は、三角形 OAB と同じ形の三角形 4 枚に分かれる" caption="三角形 OAB と合同な三角形が 4 枚">
      <polygon points={poly(O, a2, b2)} fill={FILL} />
      <Tiles g={G7} p={2} q={2} n={2} c={INK} />
      <Oab g={G7}>
        <polygon points={poly(O, a2, b2)} fill="none" stroke={HOT} strokeWidth="3" />
        <T p={mv(at(G7, 1, 0), 0, 19)} s="A (1, 0)" />
        <T p={mv(at(G7, 0, 1), -8, 0)} s="B" anchor="end" />
        <T p={mv(a2, -12, 19)} s="(2, 0)" c={HOT} bold />
        <T p={mv(b2, 10, 0)} s="(0, 2)" c={HOT} bold anchor="start" />
        {([[1 / 3, 1 / 3], [4 / 3, 1 / 3], [1 / 3, 4 / 3], [2 / 3, 2 / 3]] as Pt[]).map(([s, t], i) => (
          <T key={i} p={mv(at(G7, s, t), 0, 5)} s={`${i + 1}`} c={i ? HOT : INK} size={16} bold />
        ))}
        <T p={[230, 92]} s="s＋t＝2 の線" c={HOT} size={13} anchor="start" />
      </Oab>
    </Fig>
  );
}

const G8: Base = { o: [36, 216], a: [216, 0], b: [54, -138] };
function H8() {
  const k = 4 / 3, O = at(G8, 0, 0), a2 = at(G8, k, 0), b2 = at(G8, 0, k);
  return (
    <Fig h={260} label="三角形 OAB と、O を中心に k 倍に拡大した三角形。1 辺を 3 等分した小さい三角形で数えると、三角形 OAB は 9 枚、大きい三角形は 16 枚。k は 3 分の 4" caption="小さい三角形で 9 枚と 16 枚。1 辺は 3 : 4">
      <polygon points={poly(O, at(G8, 1, 0), at(G8, 0, 1))} fill={FILL} />
      <Tiles g={G8} p={k} q={k} n={4} />
      <Oab g={G8}>
        <polygon points={poly(O, a2, b2)} fill="none" stroke={HOT} strokeWidth="3" />
        <T p={mv(at(G8, 1, 0), 0, 19)} s="A" />
        <T p={mv(at(G8, 0, 1), -8, 0)} s="B" anchor="end" />
        <T p={mv(a2, -6, 19)} s="(k, 0)" c={HOT} bold />
        <T p={mv(b2, 10, 0)} s="(0, k)" c={HOT} bold anchor="start" />
        <T p={[232, 72]} s="k＝4/3" c={HOT} size={17} bold anchor="start" />
      </Oab>
    </Fig>
  );
}

const G9: Base = { o: [36, 226], a: [216, 0], b: [38, -99] };
function H9() {
  const O = at(G9, 0, 0), a2 = at(G9, 4 / 3, 0), b2 = at(G9, 0, 2);
  return (
    <Fig h={270} label="三角形 OAB と、P の動く三角形。OA の 3 分の 1 の点 A ダッシュと OB の 2 分の 1 の点 B ダッシュで作る小さい三角形が、P の動く三角形には 16 枚入る。小さい三角形は三角形 OAB の 6 分の 1" caption="小さい三角形 OA′B′ が 16 枚。1 枚は △OAB の 1/6">
      <Tiles g={G9} p={4 / 3} q={2} n={4} />
      <polygon points={poly(O, at(G9, 1 / 3, 0), at(G9, 0, 1 / 2))} fill="color-mix(in oklch, #d9534f 35%, transparent)" />
      <polygon points={poly(O, at(G9, 1, 0), at(G9, 0, 1))} fill={FILL} />
      <Oab g={G9}>
        <polygon points={poly(O, a2, b2)} fill="none" stroke={HOT} strokeWidth="3" />
        <T p={mv(at(G9, 1, 0), 0, 19)} s="A" />
        <T p={mv(at(G9, 0, 1), -8, 0)} s="B" anchor="end" />
        <T p={mv(at(G9, 1 / 3, 0), 0, 19)} s="A′" c={HOT} bold />
        <T p={mv(at(G9, 0, 1 / 2), -7, 2)} s="B′" c={HOT} bold anchor="end" />
        <T p={mv(a2, -8, 19)} s="(4/3, 0)" c={HOT} size={13} bold />
        <T p={mv(b2, 10, 0)} s="(0, 2)" c={HOT} size={13} bold anchor="start" />
        <T p={[206, 82]} s="16×1/6＝8/3" c={HOT} size={16} bold anchor="start" />
      </Oab>
    </Fig>
  );
}

/* ---------- step10：動く c ---------- */

const G10: Base = { o: [36, 232], a: [290, 0], b: [84, -208] };
function H10() {
  const p = (c: number): Pt => at(G10, 5 / 12, (9 - c) / 12);
  return (
    <Fig h={276} label="三角形 ABC の中を、AB の 12 分の 5 の点から AC と平行にのびる線分。c が 9 のとき辺 AB の上、c が 2 のとき辺 BC の上。そのあいだに c が 3 から 8 までの 6 個の点が並ぶ" caption="両端は辺の上。内部にあるのは c＝3〜8 の 6 個">
      <polygon points={poly(at(G10, 0, 0), at(G10, 1, 0), at(G10, 0, 1))} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={p(9)} b={p(2)} c={HOT} w={2.4} />
      {[3, 4, 5, 6, 7, 8].map((c) => (
        <g key={c}>
          <Dot p={p(c)} c={HOT} />
          <T p={mv(p(c), 12, 6)} s={`${c}`} c={HOT} size={14} bold />
        </g>
      ))}
      {[2, 9].map((c) => (
        <circle key={c} cx={p(c)[0]} cy={p(c)[1]} r="4" fill="var(--background)" stroke={INK} strokeWidth="1.6" />
      ))}
      <T p={mv(p(2), 9, -7)} s="c＝2（s＋t＝1）" size={13} anchor="start" />
      <T p={mv(p(9), 6, 19)} s="c＝9（t＝0）" size={13} anchor="start" />
      <T p={[88, 251]} s="AB の 5/12" size={13} />
      <T p={mv(at(G10, 0, 0), -11, 7)} s="A" />
      <T p={mv(at(G10, 1, 0), 12, 6)} s="B" />
      <T p={mv(at(G10, 0, 1), 0, -7)} s="C" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_position_01_2>>": S2,
  "<<HGS_math3_vec_position_01_3>>": S3,
  "<<HGS_math3_vec_position_01_4>>": S4,
  "<<HGS_math3_vec_position_01_5>>": S5,
  "<<HGH_math3_vec_position_01_1>>": H1,
  "<<HGH_math3_vec_position_01_2>>": H2,
  "<<HGH_math3_vec_position_01_3>>": H3,
  "<<HGH_math3_vec_position_01_4>>": H4,
  "<<HGH_math3_vec_position_01_5>>": H5,
  "<<HGH_math3_vec_position_01_6>>": H6,
  "<<HGH_math3_vec_position_01_7>>": H7,
  "<<HGH_math3_vec_position_01_8>>": H8,
  "<<HGH_math3_vec_position_01_9>>": H9,
  "<<HGH_math3_vec_position_01_10>>": H10,
};
