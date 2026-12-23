/** 中学幾何 系列45「三平方の定理」の図。MGS_＝問題の図（条件だけ・求める値は「?」）、MGH_＝ヒント3の図。座標は問題の値から計算する。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, Tick, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** ヒント3の図で「取り出した直角三角形」をぬる薄い赤。系列46・47 でも使う。 */
export const HF = "color-mix(in oklch, #d9534f 20%, transparent)";
export const mid = (a: Pt, b: Pt, f = 0.5): Pt => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
/** 辺 ab の長さのラベル。a→b の進む向きの左側に d だけ離す（右側なら d を負に）。f は辺の上の位置。 */
export function Lab({ a, b, s, d = 15, f = 0.5, c = INK, size = 13, bold = false }: { a: Pt; b: Pt; s: string; d?: number; f?: number; c?: string; size?: number; bold?: boolean }) {
  const u = unit(a, b);
  const m = mid(a, b, f);
  return <T p={[m[0] + u[1] * d, m[1] - u[0] * d + size * 0.35]} s={s} c={c} size={size} bold={bold} />;
}
/** 直角三角形。直角の頂点 v が右下（left なら左下）、横 w・たて h（px）。3 辺のラベルは［横, たて, 斜辺］、hot は赤くする辺の番号。 */
export function Rt({ v, w, h, s, hot = [], fill = "none", left = false, ask, size = 13 }: { v: Pt; w: number; h: number; s: [string, string, string]; hot?: number[]; fill?: string; left?: boolean; ask?: number; size?: number }) {
  const g = left ? 1 : -1;
  const p: Pt = [v[0] + g * w, v[1]];
  const q: Pt = [v[0], v[1] - h];
  const sides: [Pt, Pt][] = [[v, p], [v, q], [p, q]];
  const col = (i: number) => (hot.includes(i) ? HOT : i === ask ? ACC : INK);
  const n = unit(p, q);
  const m = mid(p, q);
  const at: Pt[] = [
    [(v[0] + p[0]) / 2, v[1] + size + 5],
    [v[0] - g * 8, v[1] - h / 2 + 5],
    [m[0] + g * Math.abs(n[1]) * 9, m[1] - Math.abs(n[0]) * 9],
  ];
  const anchors = ["middle", left ? "end" : "start", left ? "start" : "end"] as const;
  return (
    <g>
      <polygon points={poly(v, p, q)} fill={fill} />
      {sides.map(([a, b], i) => (
        <L key={i} a={a} b={b} c={col(i)} w={col(i) === INK ? 1.6 : 2.4} />
      ))}
      <Sq v={v} p={p} q={q} />
      {s.map((t, i) => (
        <T key={i} p={at[i]} s={t} c={col(i)} size={i === ask ? 16 : size} bold={col(i) !== INK} anchor={anchors[i]} />
      ))}
    </g>
  );
}

/* ---------- 問題の図 ---------- */

const S2 = () => (
  <Fig h={196} label="直角三角形。直角をはさむ 2 辺は 6 センチメートルと 8 センチメートル。斜辺の長さは はてな" caption="直角をはさむ 2 辺は 6 cm と 8 cm。斜辺は？">
    <Rt v={[260, 144]} w={160} h={120} s={["8 cm", "6 cm", "? cm"]} fill={FILL} ask={2} />
  </Fig>
);
const S3 = () => (
  <Fig h={138} label="横に長い直角三角形。直角をはさむ 2 辺は 9 センチメートルと 40 センチメートル。斜辺の長さは はてな" caption="直角をはさむ 2 辺は 9 cm と 40 cm。斜辺は？">
    <Rt v={[304, 88]} w={280} h={63} s={["40 cm", "9 cm", "? cm"]} fill={FILL} ask={2} />
  </Fig>
);
const S4 = () => (
  <Fig h={162} label="直角三角形。斜辺は 37 センチメートル、直角をはさむ 1 辺は 12 センチメートル。もう 1 辺の長さは はてな" caption="斜辺は 37 cm、直角をはさむ 1 辺は 12 cm。もう 1 辺は？">
    <Rt v={[298, 106]} w={262.5} h={90} s={["? cm", "12 cm", "37 cm"]} fill={FILL} ask={0} />
  </Fig>
);

/** 3 辺 33・56・65 の三角形。65 を底辺に置く。 */
const tri6 = (x: number, y: number, u: number): [Pt, Pt, Pt] => {
  const d = (33 * 33) / 65;
  return [[x, y], [x + 65 * u, y], [x + d * u, y - Math.sqrt(33 * 33 - d * d) * u]];
};
function S6() {
  const [A, B, C] = tri6(38, 158, 4.4);
  const deg = (p: Pt) => (Math.atan2(C[1] - p[1], p[0] - C[0]) * 180) / Math.PI + 360;
  return (
    <Fig h={212} label="3 辺が 33 センチメートル、56 センチメートル、65 センチメートルの三角形。65 センチメートルの辺の向かいの角が はてな" caption="3 辺の長さだけがわかっている。いちばん大きい角は？">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <Arc o={C} r={20} a1={deg(A)} a2={deg(B)} c={ACC} w={1.8} />
      <Q p={[C[0] + 5, C[1] + 40]} />
      <Lab a={A} b={C} s="33 cm" d={24} />
      <Lab a={C} b={B} s="56 cm" d={18} />
      <Lab a={A} b={B} s="65 cm" d={-16} />
    </Fig>
  );
}
function S7() {
  const u = 24;
  const x = 90;
  const bar = (y: number, n: number, s: string) => (
    <g>
      <L a={[x, y]} b={[x + n * u, y]} w={3} />
      <T p={[x - 12, y + 5]} s={s} anchor="end" />
    </g>
  );
  return (
    <Fig h={162} label="長さ 6 センチメートル、7 センチメートル、x センチメートルの 3 本の線分。x の長さは はてな" caption="この 3 本を 3 辺にして直角三角形をつくる。x は？">
      {bar(28, 6, "6 cm")}
      {bar(66, 7, "7 cm")}
      <L a={[x, 104]} b={[x + 9 * u, 104]} c={ACC} w={3} dash="6 5" />
      <T p={[x - 12, 109]} s="x cm" c={ACC} bold anchor="end" />
      <Q p={[x + 9 * u + 14, 110]} />
    </Fig>
  );
}
const S8 = () => (
  <Fig h={216} label="直角二等辺三角形。直角をはさむ 2 辺はどちらも 5 センチメートル。斜辺の長さは はてな" caption="直角をはさむ 2 辺はどちらも 5 cm。斜辺は？">
    <Rt v={[255, 166]} w={150} h={150} s={["5 cm", "5 cm", "? cm"]} fill={FILL} ask={2} />
  </Fig>
);
const S9 = () => (
  <Fig h={184} label="直角三角形。3 辺の長さは連続する 3 つの整数。斜辺の長さは はてな" caption="3 辺の長さは、連続する 3 つの整数。斜辺は？">
    <Rt v={[260, 146]} w={160} h={120} s={["", "", "? cm"]} fill={FILL} ask={2} />
  </Fig>
);

/* ---------- ヒント3の図 ---------- */

function H1() {
  const u = 40;
  const P = (x: number, y: number): Pt => [78 + u * x, 220 - u * y];
  const c: [Pt, Pt, Pt, Pt] = [P(1, 0), P(5, 1), P(4, 5), P(0, 4)];
  const out: [Pt, Pt, Pt, Pt] = [P(5, 0), P(5, 5), P(0, 5), P(0, 0)];
  const n: Pt[] = [P(3.9, 0.36), P(4.68, 3.7), P(1.1, 4.63), P(0.34, 1.2)];
  return (
    <Fig h={272} label="傾いた正方形を、1 辺 5 センチメートルの大きな正方形で囲んだ図。すきまに、面積 2 の直角三角形が 4 つある。傾いた正方形の面積は 17" caption="25 から、2 cm² の直角三角形 4 つを引く">
      {[1, 2, 3, 4].map((k) => (
        <g key={k}>
          <L a={P(k, 0)} b={P(k, 5)} c={MUTED} w={0.6} />
          <L a={P(0, k)} b={P(5, k)} c={MUTED} w={0.6} />
        </g>
      ))}
      {out.map((v, i) => (
        <polygon key={i} points={poly(c[i], v, c[(i + 1) % 4])} fill={HF} />
      ))}
      <polygon points={poly(...out)} fill="none" stroke={HOT} strokeWidth="2.4" />
      <polygon points={poly(...c)} fill={FILL} stroke={ACC} strokeWidth="2" />
      <Sq v={out[0]} p={c[0]} q={c[1]} />
      {n.map((p, i) => (
        <T key={i} p={[p[0], p[1] + 5]} s="2" c={HOT} bold />
      ))}
      <T p={P(2.5, 2.66)} s="25 − 4×2" size={14} />
      <T p={P(2.5, 2.16)} s="＝ 17 cm²" size={16} bold />
      <T p={P(3, -0.42)} s="4 cm" size={13} />
      <T p={P(0.5, -0.42)} s="1 cm" size={13} />
      <T p={[P(5, 0.5)[0] + 8, P(5, 0.5)[1] + 5]} s="1 cm" size={13} anchor="start" />
      <T p={[P(5, 3)[0] + 8, P(5, 3)[1] + 5]} s="4 cm" size={13} anchor="start" />
    </Fig>
  );
}

/** 直角三角形の 3 辺の上に正方形をかいた図。a＝横、b＝たて。hot＝求めた辺（0 横・2 斜辺）。 */
function Squares({ a, b, c, u, hot, caption }: { a: number; b: number; c: number; u: number; hot: 0 | 2; caption: string }) {
  const cx = 180 + ((a + b - b) / 2) * u;
  const cy = 12 + (a + b) * u;
  const P = (x: number, y: number): Pt => [cx + u * x, cy - u * y];
  const A = P(0, b), B = P(-a, 0), C = P(0, 0);
  const sq: [Pt, Pt, Pt, Pt][] = [
    [B, C, P(0, -a), P(-a, -a)],
    [C, A, P(b, b), P(b, 0)],
    [B, A, P(-b, a + b), P(-a - b, a)],
  ];
  const len = [a, b, c];
  const col = (i: number) => (i === hot ? HOT : INK);
  const small = b * u < 50;
  return (
    <Fig h={cy + a * u + 32} label={`直角をはさむ辺が ${a} センチメートルと ${b} センチメートル、斜辺が ${c} センチメートルの直角三角形と、3 辺の上の正方形。面積は ${a * a}、${b * b}、${c * c}`} caption={caption}>
      {sq.map((s, i) => (
        <g key={i}>
          <polygon points={poly(...s)} fill={i === hot ? HF : "none"} stroke={i === hot ? HOT : MUTED} strokeWidth={i === hot ? 1.8 : 1.2} />
          <T p={[(s[0][0] + s[2][0]) / 2 - (i === 2 ? 8 : 0), (s[0][1] + s[2][1]) / 2 + (i === 1 ? (small ? 5 : 20) : i === 2 ? -4 : 14)]} s={i === 1 && small ? `${b * b}` : `${len[i] * len[i]} cm²`} c={col(i)} size={i === 1 ? 12 : 15} bold={i === hot} />
        </g>
      ))}
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="2" />
      {hot === 2 ? <L a={B} b={A} c={HOT} w={3} /> : <L a={B} b={C} c={HOT} w={3} />}
      <Sq v={C} p={B} q={A} />
      <T p={[(B[0] + C[0]) / 2, C[1] + 18]} s={`${a} cm`} c={col(0)} size={hot === 0 ? 15 : 13} bold={hot === 0} />
      <T p={[small ? P(b, 0)[0] + 7 : C[0] + 7, (A[1] + C[1]) / 2 + (small ? 5 : 0)]} s={`${b} cm`} size={13} anchor="start" />
      <Lab a={B} b={A} s={`${c} cm`} d={hot === 2 ? 22 : 24} c={col(2)} size={hot === 2 ? 14 : 13} bold={hot === 2} />
    </Fig>
  );
}
const H2 = () => <Squares a={8} b={6} c={10} u={11} hot={2} caption="36 ＋ 64 ＝ 100。1 辺に戻すと 10" />;
const H4 = () => <Squares a={35} b={12} c={37} u={3.2} hot={0} caption="1369 − 144 ＝ 1225。1 辺に戻すと 35" />;

function H3() {
  const u = 7;
  const B: Pt = [22, 96];
  const C: Pt = [B[0] + 40 * u, B[1]];
  const A: Pt = [C[0], B[1] - 9 * u];
  const E: Pt = [B[0] + 41 * u, B[1]];
  const y = B[1] + 14;
  return (
    <Fig h={160} label="直角をはさむ辺が 40 センチメートルと 9 センチメートルの直角三角形。斜辺 41 センチメートルを横に倒すと、40 センチメートルの辺より 1 センチメートルだけ長い" caption="斜辺を横に倒すと、40 cm より 1 cm だけ長い">
      <polygon points={poly(A, B, C)} fill={HF} stroke={INK} strokeWidth="1.6" />
      <L a={B} b={A} c={HOT} w={2.6} />
      <Arc o={B} r={41 * u} a1={0} a2={(Math.atan2(9, 40) * 180) / Math.PI} c={HOT} w={1.2} />
      <Sq v={C} p={B} q={A} />
      <Lab a={B} b={A} s="41 cm" d={16} c={HOT} size={15} bold />
      <T p={[E[0] + 6, (A[1] + C[1]) / 2 + 5]} s="9 cm" size={13} anchor="start" />
      <L a={[B[0], y]} b={[C[0], y]} w={3} />
      <L a={[C[0], y]} b={[E[0], y]} c={HOT} w={5} />
      <T p={[(B[0] + C[0]) / 2, y + 18]} s="40 cm" size={13} />
      <T p={[E[0] - 3, y + 20]} s="1 cm" size={13} c={HOT} bold />
    </Fig>
  );
}
function H5() {
  const u = 48;
  const B: Pt = [26, 118];
  const X = (n: number): Pt => [B[0] + n * u, B[1]];
  const C = X(5);
  const A: Pt = [C[0], C[1] - 2 * u];
  const E = X(Math.sqrt(29));
  return (
    <Fig h={176} label="直角をはさむ辺が 5 センチメートルと 2 センチメートルの直角三角形。斜辺を横に倒すと、めもりの 5 と 6 のあいだに落ちる。斜辺はルート 29 センチメートル" caption="斜辺を横に倒すと、5 cm と 6 cm のあいだに落ちる">
      <polygon points={poly(A, B, C)} fill={HF} stroke={INK} strokeWidth="1.6" />
      <L a={C} b={X(6.3)} c={MUTED} w={1.2} />
      <L a={B} b={A} c={HOT} w={2.6} />
      <Arc o={B} r={Math.sqrt(29) * u} a1={0} a2={(Math.atan2(2, 5) * 180) / Math.PI} c={HOT} w={1.3} />
      <Dot p={E} c={HOT} />
      <Sq v={C} p={B} q={A} />
      <Lab a={B} b={A} s="√29 cm" d={21} c={HOT} size={16} bold />
      <T p={[C[0] - 8, C[1] - u - 4]} s="2 cm" size={13} anchor="end" />
      <T p={[X(2.5)[0], B[1] - 8]} s="5 cm" size={13} />
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <g key={n}>
          <L a={X(n)} b={[X(n)[0], B[1] + 6]} w={1.2} />
          <T p={[X(n)[0], B[1] + 21]} s={`${n}`} size={12} bold={n > 4} />
        </g>
      ))}
    </Fig>
  );
}
function H6() {
  const u = 2.2;
  const one = (x: number, own: boolean) => {
    const [A, B, C] = tri6(x, 104, u);
    return (
      <g>
        <polygon points={poly(A, B, C)} fill={own ? HF : FILL} stroke={INK} strokeWidth="1.6" />
        {!own && <L a={A} b={B} c={ACC} w={2.4} />}
        <Sq v={C} p={A} q={B} c={own ? HOT : INK} />
        <Lab a={A} b={C} s="33" d={12} size={13} />
        <Lab a={C} b={B} s="56" d={12} size={13} />
        <Lab a={A} b={B} s={own ? "65" : "√4225 ＝ 65"} d={-14} size={13} c={own ? INK : ACC} bold={!own} />
        {own && <T p={[C[0] + 10, C[1] + 34]} s="90°" c={HOT} bold size={15} />}
        <T p={[(A[0] + B[0]) / 2, 20]} s={own ? "もとの三角形" : "かいた直角三角形"} size={12} c={MUTED} />
      </g>
    );
  };
  return (
    <Fig h={164} label="左はもとの三角形で、3 辺は 33、56、65。右は 33 と 56 で直角をはさんでかいた直角三角形で、斜辺は 65。3 辺がそれぞれ等しいので合同で、もとの三角形の角も 90 度" caption="3 辺がどれも等しいので合同。だから角も重なる（cm）">
      {one(20, true)}
      <T p={[180, 88]} s="≡" size={18} />
      {one(197, false)}
    </Fig>
  );
}
const H7 = () => (
  <Fig h={222} label="2 つの直角三角形。左は直角をはさむ辺が 6 と 7 で、x が斜辺。x はルート 85。右は斜辺が 7 で、直角をはさむ辺が 6 と x。x はルート 13" caption="斜辺が x のときと、7 のとき。小さいほうは √13（cm）">
    <Rt v={[146, 170]} w={108} h={126} s={["6", "7", "x＝√85"]} hot={[2]} fill={HF} />
    <Rt v={[292, 170]} w={108} h={18 * Math.sqrt(13)} s={["6", "x＝√13", "7"]} hot={[1]} fill={HF} />
    <T p={[88, 20]} s="［1］x が斜辺" />
    <T p={[250, 20]} s="［2］7 が斜辺" />
  </Fig>
);
function H8() {
  const v: Pt = [255, 170];
  const B: Pt = [105, 170], A: Pt = [255, 20], D: Pt = [105, 20];
  return (
    <Fig h={220} label="直角をはさむ 2 辺が 5 センチメートルの直角二等辺三角形。合同な三角形をもう 1 つ合わせると正方形になり、斜辺はその対角線。長さは 5 ルート 2 センチメートル" caption="斜辺は正方形の対角線。1 辺の √2 倍になる">
      <polygon points={poly(v, B, A)} fill={HF} />
      <L a={B} b={D} c={MUTED} w={1.3} dash="5 4" />
      <L a={D} b={A} c={MUTED} w={1.3} dash="5 4" />
      <L a={B} b={v} w={1.8} />
      <L a={v} b={A} w={1.8} />
      <L a={B} b={A} c={HOT} w={2.8} />
      <Tick a={B} b={v} />
      <Tick a={v} b={A} />
      <Sq v={v} p={B} q={A} />
      <T p={[180, 190]} s="5 cm" size={13} />
      <T p={[266, 100]} s="5 cm" size={13} anchor="start" />
      <T p={[162, 66]} s="√50 ＝" size={13} />
      <T p={[150, 86]} s="5√2 cm" size={16} c={HOT} bold />
    </Fig>
  );
}
const H9 = () => (
  <Fig h={204} label="直角三角形の 3 辺を x、x たす 1、x たす 2 とおいた図。斜辺がいちばん長い x たす 2。x は 3 なので、3 辺は 3、4、5" caption="いちばん長い x＋2 が斜辺。3 辺は 3、4、5">
    <Rt v={[258, 154]} w={176} h={132} s={["x＋1 ＝ 4 cm", "x ＝ 3 cm", "x＋2 ＝ 5 cm"]} hot={[2]} fill={HF} size={14} />
  </Fig>
);
function H10() {
  const u = 30;
  const p = (x: number, y: number): Pt => [75 + u * x, 32 + u * y];
  const o: [Pt, Pt, Pt, Pt] = [p(0, 0), p(7, 0), p(7, 7), p(0, 7)];
  const m: [Pt, Pt, Pt, Pt] = [p(3, 0), p(7, 3), p(4, 7), p(0, 4)];
  const six: Pt[] = [p(0.95, 1.4), p(5.65, 1.1), p(6.05, 5.85), p(1.3, 6.15)];
  const nm = ["A", "B", "C", "D"], mm = ["P", "Q", "R", "S"];
  const d: Pt[] = [[-10, -4], [10, -4], [10, 14], [-10, 14]];
  const e: Pt[] = [[0, -7], [13, 5], [0, 18], [-13, 5]];
  const edge: [Pt, Pt][] = [[[0, -7], [0, -7]], [[12, 5], [12, 5]], [[0, 17], [0, 17]], [[-12, 5], [-12, 5]]];
  return (
    <Fig h={294} label="1 辺 7 センチメートルの正方形 ABCD。四すみに、直角をはさむ辺が 3 と 4 で面積 6 の合同な直角三角形が 4 つ。まん中の正方形 PQRS の面積は 25" caption="49 から、面積 6 の合同な直角三角形 4 つを引く（cm）">
      {o.map((v, i) => (
        <g key={i}>
          <polygon points={poly(v, m[i], m[(i + 3) % 4])} fill={HF} />
          <Sq v={v} p={m[i]} q={m[(i + 3) % 4]} c={HOT} />
          <T p={[six[i][0], six[i][1] + 5]} s="6" c={HOT} bold size={15} />
        </g>
      ))}
      <polygon points={poly(...o)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(...m)} fill={FILL} stroke={HOT} strokeWidth="2.4" />
      {o.map((v, i) => (
        <g key={i}>
          <T p={[v[0] + d[i][0], v[1] + d[i][1]]} s={nm[i]} />
          <T p={[m[i][0] + e[i][0], m[i][1] + e[i][1]]} s={mm[i]} bold />
          <T p={[mid(v, m[i])[0] + edge[i][0][0], mid(v, m[i])[1] + edge[i][0][1]]} s="3" size={13} />
          <T p={[mid(m[i], o[(i + 1) % 4])[0] + edge[i][1][0], mid(m[i], o[(i + 1) % 4])[1] + edge[i][1][1]]} s="4" size={13} />
        </g>
      ))}
      <T p={p(3.5, 3.4)} s="49 − 4×6" />
      <T p={p(3.5, 4.1)} s="＝ 25 cm²" size={16} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_45_2>>": S2,
  "<<MGS_45_3>>": S3,
  "<<MGS_45_4>>": S4,
  "<<MGS_45_6>>": S6,
  "<<MGS_45_7>>": S7,
  "<<MGS_45_8>>": S8,
  "<<MGS_45_9>>": S9,
  "<<MGH_45_1>>": H1,
  "<<MGH_45_2>>": H2,
  "<<MGH_45_3>>": H3,
  "<<MGH_45_4>>": H4,
  "<<MGH_45_5>>": H5,
  "<<MGH_45_6>>": H6,
  "<<MGH_45_7>>": H7,
  "<<MGH_45_8>>": H8,
  "<<MGH_45_9>>": H9,
  "<<MGH_45_10>>": H10,
};
