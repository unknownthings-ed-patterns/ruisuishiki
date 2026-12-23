/** 高校・ベクトル 系列1「向きと大きさ（タイルの床）」：問題の図（HGS）とヒント3の図（HGH）。
 *  点は全部、基準の 2 本の矢印の枚数から計算する。下の共通部品は high_vec_transform・high_vec_division でも使う。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, T, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/* ---------- ベクトルの図の共通部品 ---------- */

/** 点 o から p を s 倍、q を t 倍だけ進んだ点。 */
export const go = (o: Pt, p: Pt, s: number, q: Pt = [0, 0], t = 0): Pt => [o[0] + p[0] * s + q[0] * t, o[1] + p[1] * s + q[1] * t];
/** 線分 ab を a から割合 k だけ進んだ点（k > 1 なら b の先）。 */
export const on = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
/** 点 p から (x, y) だけずらした位置（文字の置き場所に使う）。 */
export const sh = (p: Pt, x: number, y: number): Pt => [p[0] + x, p[1] + y];

/** 矢印 a→b。back は終点の手前で止める長さ（点の丸と重ねない）。 */
export function Ar({ a, b, c = INK, w = 1.8, back = 0, dash }: { a: Pt; b: Pt; c?: string; w?: number; back?: number; dash?: string }) {
  const u = unit(a, b);
  const s = 6 + w * 1.4;
  const e: Pt = [b[0] - u[0] * back, b[1] - u[1] * back];
  return (
    <g>
      <L a={a} b={[e[0] - u[0] * (s - 1), e[1] - u[1] * (s - 1)]} c={c} w={w} dash={dash} />
      <Head from={a} to={e} c={c} s={s} />
    </g>
  );
}
/** 文字。*b* のように囲んだ所（ベクトルの名前）は太字。 */
export function RT({ p, s, c = INK, size = 13, anchor = "middle", bold = false }: { p: Pt; s: string; c?: string; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  return (
    <text x={p[0]} y={p[1]} fontSize={size} fill={c} textAnchor={anchor} fontWeight={bold ? 700 : 400}>
      {s.split("*").map((x, i) => (
        <tspan key={i} fontWeight={bold || i % 2 === 1 ? 700 : 400}>{x}</tspan>
      ))}
    </text>
  );
}
/** 点の丸と名前。 */
export function Nm({ p, s, x, y, c = INK }: { p: Pt; s: string; x: number; y: number; c?: string }) {
  return (
    <g>
      <Dot p={p} c={c} />
      <T p={sh(p, x, y)} s={s} c={c} />
    </g>
  );
}

/* ---------- 系列1 ---------- */

type Net = { o: Pt; a: Pt; b: Pt; cols: number; rows: number };
const g = (n: Net, i: number, j: number): Pt => go(n.o, n.a, i, n.b, j);

/** タイルの床と、タイル 1 枚ぶんの矢印 a・b。 */
function Floor({ n, ab = true }: { n: Net; ab?: boolean }) {
  return (
    <g>
      {Array.from({ length: n.rows + 1 }, (_, j) => <L key={`r${j}`} a={g(n, 0, j)} b={g(n, n.cols, j)} c={MUTED} w={0.7} />)}
      {Array.from({ length: n.cols + 1 }, (_, i) => <L key={`c${i}`} a={g(n, i, 0)} b={g(n, i, n.rows)} c={MUTED} w={0.7} />)}
      {ab && <Ar a={g(n, 0, 0)} b={g(n, 1, 0)} c={ACC} w={2.2} />}
      {ab && <Ar a={g(n, 0, 0)} b={g(n, 0, 1)} c={ACC} w={2.2} />}
      {ab && <RT p={sh(g(n, 0.5, 0), 0, 15)} s="*a*" c={ACC} />}
      {ab && <RT p={sh(g(n, 0, 0.5), -9, 3)} s="*b*" c={ACC} />}
    </g>
  );
}

/** もとの図 M3V_TILE と同じ床。 */
const T1: Net = { o: [34, 154], a: [40, 0], b: [16, -26], cols: 6, rows: 5 };
/** step2・3：P(1, 3)・Q(4, 5)・R(3, 0)。 */
const T2: Net = { o: [20, 164], a: [40, 0], b: [16, -26], cols: 6, rows: 5 };
const P2 = g(T2, 1, 3);
const Q2 = g(T2, 4, 5);
const R2 = g(T2, 3, 0);

function H1() {
  const p = g(T1, 1, 1), q = g(T1, 4, 3), k = g(T1, 4, 1), k2 = g(T1, 1, 3);
  return (
    <Fig h={200} label="タイルの床の上で、P から a の向きに 3 枚、続けて b の向きに 2 枚進むと Q に着く赤い道。先に b の向きに 2 枚進む道も点線でかいてあり、同じ Q に着く" caption="どの道順でも、a は 3 枚、b は 2 枚">
      <Floor n={T1} />
      <Ar a={p} b={k2} c={ACC} w={1.8} dash="5 3" />
      <Ar a={k2} b={q} c={ACC} w={1.8} dash="5 3" back={4} />
      <Ar a={p} b={k} c={HOT} w={3} />
      <Ar a={k} b={q} c={HOT} w={3} back={4} />
      <Nm p={p} s="P" x={-13} y={-6} />
      <Nm p={q} s="Q" x={15} y={-7} />
      <RT p={sh(g(T1, 2.5, 0.5), 0, 5)} s="3*a*" c={HOT} size={15} bold />
      <RT p={sh(g(T1, 4.5, 1.5), 0, 5)} s="2*b*" c={HOT} size={15} />
    </Fig>
  );
}

function S2() {
  return (
    <Fig h={208} label="タイルの床の上に点 P と、P から a の向きに 3 枚、b の向きに 2 枚進んだ点 Q。点 R はかいていない" caption="Q から戻った点 R は、床のどこ？">
      <Floor n={T2} />
      <Ar a={P2} b={Q2} w={2} back={4} />
      <Nm p={P2} s="P" x={-13} y={-6} />
      <Nm p={Q2} s="Q" x={14} y={-7} />
    </Fig>
  );
}
function H2() {
  const k = g(T2, 3, 5);
  return (
    <Fig h={208} label="P から Q へ進み、Q から a の向きに 1 枚戻り、b の向きに 5 枚戻って R に着く赤い道。P から R への矢印は 2a 引く 3b" caption="つないで P → Q → R。戻りは負の枚数">
      <Floor n={T2} />
      <Ar a={P2} b={Q2} w={1.8} back={4} />
      <Ar a={P2} b={R2} w={2.6} back={4} />
      <Ar a={Q2} b={k} c={HOT} w={3} />
      <Ar a={k} b={R2} c={HOT} w={3} back={4} />
      <Nm p={P2} s="P" x={-13} y={-6} />
      <Nm p={Q2} s="Q" x={14} y={-7} />
      <Nm p={R2} s="R" x={4} y={18} />
      <RT p={sh(g(T2, 3.5, 5), 0, -8)} s="−*a*" c={HOT} size={14} />
      <RT p={sh(g(T2, 3.5, 2.5), 0, 5)} s="−5*b*" c={HOT} size={14} />
      <RT p={[4, 52]} s="PQ＝3*a*＋2*b*" size={12} anchor="start" />
      <RT p={[286, 144]} s="PR＝" size={13} anchor="start" />
      <RT p={[280, 163]} s="2*a*−3*b*" c={HOT} size={15} anchor="start" bold />
    </Fig>
  );
}

function S3() {
  return (
    <Fig h={208} label="タイルの床の上に点 P と、P から a の向きに 2 枚進み b の向きに 3 枚戻った点 R。R から P へ向かう矢印がかいてある" caption="R から P への矢印は、a を何枚ぶん？">
      <Floor n={T2} />
      <Ar a={R2} b={P2} w={2.2} back={4} />
      <Nm p={P2} s="P" x={-13} y={-6} />
      <Nm p={R2} s="R" x={4} y={18} />
    </Fig>
  );
}
function H3() {
  const k = g(T2, 1, 0);
  return (
    <Fig h={208} label="R から a の向きに 2 枚戻り、b の向きに 3 枚進むと P に着く赤い道。R から P への矢印は、マイナス 2a 足す 3b" caption="逆にたどると、枚数の符号が反対になる">
      <Floor n={T2} />
      <Ar a={R2} b={P2} w={2.2} back={4} />
      <Ar a={R2} b={k} c={HOT} w={3} />
      <Ar a={k} b={P2} c={HOT} w={3} back={4} />
      <Nm p={P2} s="P" x={-13} y={-6} />
      <Nm p={R2} s="R" x={6} y={18} />
      <RT p={sh(g(T2, 2, 0), 0, 18)} s="−2*a*" c={HOT} size={15} bold />
      <RT p={sh(g(T2, 0.5, 1.5), 0, 5)} s="3*b*" c={HOT} size={14} />
      <RT p={[4, 52]} s="PR＝2*a*−3*b*" size={12} anchor="start" />
      <RT p={[286, 144]} s="RP＝" size={13} anchor="start" />
      <RT p={[270, 163]} s="−2*a*＋3*b*" c={HOT} size={14} anchor="start" bold />
    </Fig>
  );
}

/** もとの図 M3V_EQUAL_ARROWS と同じ床・同じ矢印。 */
const T6: Net = { o: [16, 156], a: [30, 0], b: [10, -20], cols: 9, rows: 7 };
function H6() {
  const same: [string, number, number, number, number][] = [["", 0, 0, 2.5, 0.5], ["③", 5, 0, 7.5, 0.5], ["⑤", 0, 5, 2.5, 5.5]];
  const diff: [string, number, number, number, number, number, number][] = [["①", 8, 6, 5, 4, 6.5, 4.5], ["②", 1, 3, 7, 7, 4.5, 4.5], ["④", 7, 3, 9, 6, 8.5, 3.5]];
  return (
    <Fig h={232} label="床の上の矢印 PQ と①から⑤。PQ と③と⑤は、どれも a の向きに 3 枚、b の向きに 2 枚の赤い階段でかける。①は逆向き、②は 2 倍の長さ、④は枚数が違う" caption="赤い階段が同じなら、場所が違っても同じ矢印">
      <Floor n={T6} ab={false} />
      {diff.map(([s, i, j, i2, j2, x, y]) => (
        <g key={s}>
          <Ar a={g(T6, i, j)} b={g(T6, i2, j2)} c={ACC} w={1.8} />
          <T p={sh(g(T6, x, y), 0, 5)} s={s} c={ACC} size={13} />
        </g>
      ))}
      {same.map(([s, i, j, x, y]) => (
        <g key={s || "PQ"}>
          <L a={g(T6, i, j)} b={g(T6, i + 3, j)} c={HOT} w={2.2} />
          <L a={g(T6, i + 3, j)} b={g(T6, i + 3, j + 2)} c={HOT} w={2.2} />
          <Ar a={g(T6, i, j)} b={g(T6, i + 3, j + 2)} c={s ? HOT : INK} w={2.8} />
          {s && <T p={sh(g(T6, x, y), 0, 5)} s={s} c={HOT} size={14} bold />}
        </g>
      ))}
      <T p={sh(g(T6, 0, 0), -8, 4)} s="P" size={13} />
      <T p={sh(g(T6, 3.5, 2.5), -6, 5)} s="Q" size={13} />
      <RT p={[16, 180]} s="PQ・③・⑤ は 3*a*＋2*b*" c={HOT} size={13} anchor="start" bold />
      <RT p={[16, 200]} s="① −3*a*−2*b*　② 6*a*＋4*b*　④ 2*a*＋3*b*" c={ACC} size={13} anchor="start" />
    </Fig>
  );
}

/** step7：u = 6a − 9b と、v = −4a + 6b。 */
function H7() {
  const a: Pt = [26, 0], b: Pt = [5, -17], o: Pt = [96, 34];
  const k = go(o, a, 6), u = go(o, a, 6, b, -9), v = go(u, a, -4, b, 6);
  const d = unit(o, u);
  const f = (p: Pt): Pt => [p[0] - d[1] * 9, p[1] + d[0] * 9];
  return (
    <Fig h={226} label="点 O から 6a、マイナス 9b と進んだ矢印 u。その終点から赤い矢印 v を 1 本と、もう半分つなぐと、ちょうど O に戻る" caption="v を 3/2 本つなぐと、出発点に戻る">
      <Ar a={o} b={k} c={ACC} w={1.6} dash="5 3" />
      <Ar a={k} b={u} c={ACC} w={1.6} dash="5 3" />
      <RT p={sh(on(o, k, 0.5), 0, -8)} s="6*a*" c={ACC} />
      <RT p={sh(on(k, u, 0.5), 10, 6)} s="−9*b*" c={ACC} anchor="start" />
      <Ar a={o} b={u} w={2.4} />
      <RT p={sh(on(o, u, 0.42), 16, 0)} s="*u*" size={15} />
      <Ar a={f(u)} b={f(v)} c={HOT} w={2.8} />
      <Ar a={f(v)} b={f(o)} c={HOT} w={2.8} />
      <RT p={sh(f(on(u, v, 0.5)), -14, 8)} s="*v*" c={HOT} size={15} />
      <RT p={sh(f(on(v, o, 0.5)), -10, 8)} s="1/2 *v*" c={HOT} anchor="end" size={14} />
      <Dot p={o} />
      <T p={sh(o, -14, 2)} s="O" />
      <RT p={[14, 172]} s="*u*＋3/2 *v*＝*0*" c={HOT} size={15} anchor="start" bold />
    </Fig>
  );
}
/** step8：u = 6a − 9b と、w = 4a + b。 */
function H8() {
  const a: Pt = [26, 0], b: Pt = [4, -15], o: Pt = [120, 24];
  const u = go(o, a, 6, b, -9), w = go(u, a, 4, b, 1), e = go(o, b, -10.5);
  return (
    <Fig h={226} label="点 O からの矢印 u の終点に、w の逆向きを 2 分の 3 倍した赤い矢印をつなぐと、O を通る b の向きの直線の上に着く" caption="b の線の上に着けば、a は消えている">
      <L a={go(o, b, 1)} b={go(o, b, -11.4)} c={MUTED} w={1.2} dash="4 3" />
      <Ar a={o} b={u} w={2.2} />
      <RT p={sh(on(o, u, 0.5), 14, -4)} s="*u*" size={15} />
      <Ar a={u} b={w} c={ACC} w={2} />
      <RT p={sh(on(u, w, 0.5), 0, -9)} s="*w*＝4*a*＋*b*" c={ACC} />
      <Ar a={o} b={e} w={2.6} />
      <RT p={sh(on(o, e, 0.5), -9, 5)} s="−21/2 *b*" anchor="end" />
      <Ar a={u} b={e} c={HOT} w={3} />
      <RT p={sh(on(u, e, 0.5), 8, 21)} s="−3/2 *w*" c={HOT} size={15} bold />
      <Dot p={o} />
      <T p={sh(o, -13, 4)} s="O" />
      <RT p={[190, 40]} s="*u*＝6*a*−9*b*" anchor="start" />
    </Fig>
  );
}

const a9: Pt = [200, 0], b9: Pt = [60, -126];
const A9: Pt = [46, 164];
const B9 = go(A9, a9, 1), D9 = go(A9, b9, 1), C9 = go(A9, a9, 1, b9, 1);
const M9 = go(A9, a9, 0.5, b9, 0.5), E9 = on(C9, D9, 1 / 3);
function Base9() {
  return (
    <g>
      <polygon points={poly(A9, B9, C9, D9)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={A9} b={C9} c={MUTED} w={1.2} />
      <L a={B9} b={D9} c={MUTED} w={1.2} />
      <Ar a={A9} b={B9} c={ACC} w={2.4} />
      <Ar a={A9} b={D9} c={ACC} w={2.4} />
      <RT p={sh(on(A9, B9, 0.5), 0, 18)} s="*a*" c={ACC} size={15} />
      <RT p={sh(on(A9, D9, 0.5), -13, 2)} s="*b*" c={ACC} size={15} />
      <T p={sh(A9, -9, 15)} s="A" />
      <T p={sh(B9, 10, 14)} s="B" />
      <T p={sh(C9, 13, -3)} s="C" />
      <T p={sh(D9, -9, -6)} s="D" />
    </g>
  );
}
function S9() {
  return (
    <Fig h={208} label="平行四辺形 ABCD。対角線の交点が M、辺 CD 上に CE 対 ED が 1 対 2 の点 E。M から E へ矢印がかいてある" caption="M から E への矢印は、a を何本ぶん？">
      <Base9 />
      <Ar a={M9} b={E9} w={2.2} back={4} />
      <Nm p={M9} s="M" x={0} y={20} />
      <Nm p={E9} s="E" x={0} y={-8} />
      <T p={sh(on(C9, E9, 0.5), 0, -8)} s="1" size={13} />
      <T p={sh(on(E9, D9, 0.5), 0, -8)} s="2" size={13} />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={208} label="平行四辺形 ABCD。M から C へ、C から E へと寄り道する赤い 2 本の矢印。M から C は対角線の半分、C から E はマイナス 3 分の 1 a" caption="C に寄り道すれば、どちらの矢印も分かる">
      <Base9 />
      <Ar a={M9} b={E9} w={2.2} back={4} />
      <Ar a={M9} b={C9} c={HOT} w={3} />
      <Ar a={C9} b={E9} c={HOT} w={3} back={4} />
      <Nm p={M9} s="M" x={0} y={20} />
      <Nm p={E9} s="E" x={-8} y={-8} />
      <T p={sh(on(E9, D9, 0.5), 0, -8)} s="2/3" size={13} />
      <RT p={sh(on(C9, E9, 0.5), 2, -8)} s="−1/3 *a*" c={HOT} size={14} />
      <RT p={[236, 113]} s="1/2(*a*＋*b*)" c={HOT} size={13} />
      <RT p={[272, 134]} s="ME＝" anchor="start" />
      <RT p={[262, 152]} s="1/6 *a*＋1/2 *b*" c={HOT} size={12} anchor="start" bold />
    </Fig>
  );
}

const T10: Net = { o: [66, 170], a: [92, 0], b: [24, -64], cols: 2, rows: 2 };
const N10 = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];
function Names10() {
  return (
    <g>
      {N10.map((s, i) => <Nm key={s} p={g(T10, i % 3, Math.floor(i / 3))} s={s} x={18} y={-6} />)}
    </g>
  );
}
function S10() {
  return (
    <Fig h={214} label="平行四辺形のタイルを縦横 2 枚ずつ敷いた 9 つの格子点。下の段が左から A、B、C、真ん中の段が D、E、F、上の段が G、H、I。A から B が a、A から D が b" caption="a − b は、どこからどこへ向かう矢印？">
      <Floor n={T10} />
      <Names10 />
    </Fig>
  );
}
function H10() {
  const ar: [string, number, number][] = [["①", 0, 1], ["③", 1, 1], ["④", 1, 2], ["⑤", 0, 2]];
  const u = unit(g(T10, 0, 1), g(T10, 1, 0));
  const f = (p: Pt): Pt => [p[0] - u[1] * 9, p[1] + u[0] * 9];
  return (
    <Fig h={214} label="9 つの格子点の図に、D から B、E から C、H から F、G から E への赤い矢印。どれも a の向きに 1 枚、b の向きにマイナス 1 枚。②の B から D だけは逆向き" caption="赤い 4 本は、どれも同じ a − b">
      <Floor n={T10} />
      {ar.map(([s, i, j]) => (
        <g key={s}>
          <Ar a={g(T10, i, j)} b={g(T10, i + 1, j - 1)} c={HOT} w={2.8} back={4} />
          <T p={sh(g(T10, i + 0.5, j - 0.5), 14, -3)} s={s} c={HOT} size={15} bold />
        </g>
      ))}
      <Ar a={f(on(g(T10, 1, 0), g(T10, 0, 1), 0.14))} b={f(on(g(T10, 1, 0), g(T10, 0, 1), 0.86))} c={INK} w={1.8} dash="5 3" />
      <T p={sh(f(g(T10, 0.5, 0.5)), -12, 10)} s="②" size={14} />
      <Names10 />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_quantity_01_2>>": S2,
  "<<HGS_math3_vec_quantity_01_3>>": S3,
  "<<HGS_math3_vec_quantity_01_9>>": S9,
  "<<HGS_math3_vec_quantity_01_10>>": S10,
  "<<HGH_math3_vec_quantity_01_1>>": H1,
  "<<HGH_math3_vec_quantity_01_2>>": H2,
  "<<HGH_math3_vec_quantity_01_3>>": H3,
  "<<HGH_math3_vec_quantity_01_6>>": H6,
  "<<HGH_math3_vec_quantity_01_7>>": H7,
  "<<HGH_math3_vec_quantity_01_8>>": H8,
  "<<HGH_math3_vec_quantity_01_9>>": H9,
  "<<HGH_math3_vec_quantity_01_10>>": H10,
};
