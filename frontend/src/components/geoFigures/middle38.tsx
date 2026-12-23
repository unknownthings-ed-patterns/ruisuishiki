/**
 * 中学幾何 系列38「平行線と面積（等積変形）」の、問題の図（<<MGS_38_n>>）とヒント3の図（<<MGH_38_n>>）。2026-12-23。
 * ヒント3の図は、頂点が平行線の上をすべる向きを赤い矢印で、すべった先の三角形を赤い塗りで示す。
 * 面積・長さは問題の値どおりの座標で置く（面積だけ与えられた問題は、その面積になる辺の長さを選ぶ）。
 */

import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, foot, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { HOTFILL, Names, Par, Ticks, by, on } from "./middle37";

/** すべらせる向きの矢印。 */
export const Go = ({ a, b, c = HOT, w = 2 }: { a: Pt; b: Pt; c?: string; w?: number }) => (
  <g>
    <L a={a} b={b} c={c} w={w} />
    <Head from={a} to={b} c={c} s={9} />
  </g>
);
/** 塗りだけの多角形。 */
const Fill = ({ p, c = FILL }: { p: Pt[]; c?: string }) => <polygon points={poly(...p)} fill={c} />;
/** 頂点 p から直線 ab までの高さ（点線と直角の印）。 */
const Height = ({ p, a, b, c = HOT, w = 2 }: { p: Pt; a: Pt; b: Pt; c?: string; w?: number }) => {
  const f = foot(p, a, b);
  return (
    <g>
      <L a={p} b={f} c={c} w={w} dash="5 3" />
      <Sq v={f} p={p} q={by(f, 20, 0)} c={c} />
    </g>
  );
};
/** 平行な 2 直線 ℓ（上）と m（下）。 */
const Rails = ({ top, bot }: { top: number; bot: number }) => (
  <g>
    <L a={[14, top]} b={[338, top]} />
    <L a={[14, bot]} b={[338, bot]} />
    <Par a={[310, top]} b={[338, top]} c={MUTED} />
    <Par a={[310, bot]} b={[338, bot]} c={MUTED} />
    <T p={[349, top + 5]} s="ℓ" it />
    <T p={[349, bot + 5]} s="m" it />
  </g>
);

function H1() {
  const A: Pt = [70, 168], B: Pt = [200, 168], P: Pt = [100, 58], Qq: Pt = [280, 58];
  return (
    <Fig h={222} label="平行な直線 l と m。三角形 PAB と三角形 QAB は底辺 AB が共通で、P から m までの高さと Q から m までの高さも同じ。どちらも 18 平方センチメートル" caption="P を Q まですべらせても、底辺も高さも変わらない">
      <Fill p={[P, A, B]} />
      <Fill p={[Qq, A, B]} c={HOTFILL} />
      <Rails top={58} bot={168} />
      <polygon points={poly(P, A, B)} fill="none" stroke={ACC} strokeWidth="1.8" />
      <polygon points={poly(Qq, A, B)} fill="none" stroke={HOT} strokeWidth="1.8" />
      <Height p={P} a={A} b={B} />
      <Height p={Qq} a={A} b={B} />
      <L a={A} b={B} w={3.2} />
      <Go a={[112, 44]} b={[268, 44]} />
      <Dot p={P} c={ACC} /><Dot p={Qq} c={HOT} />
      <T p={[124, 118]} s="18 cm²" size={12} />
      <T p={[199, 132]} s="18 cm²" size={13} c={HOT} bold />
      <T p={[287, 118]} s="同じ高さ" size={12} c={HOT} anchor="start" />
      <Names v={[[P, "P", -3, -10], [Qq, "Q", 3, -10], [A, "A", 0, 19], [B, "B", 0, 19]]} />
    </Fig>
  );
}

/** 底辺 AB と距離 h の平行線。1 cm＝u。 */
const rail = (w: number, h: number, u: number, top: number, x: number) => {
  const A: Pt = [x, top + h * u];
  return { A, B: by(A, w * u, 0), top, bot: top + h * u };
};
const S2 = rail(6, 5, 22, 50, 92);
function M2() {
  const { A, B, top, bot } = S2;
  const P: Pt = [138, top];
  return (
    <Fig h={218} label="平行な直線 l と m。あいだは 5 センチメートル。m の上の線分 AB は 6 センチメートル。点 P は l の上のどこにとってもよい。三角形 PAB の面積は はてな" caption="P は ℓ の上のどこでもよい。△PAB の面積は？">
      <Rails top={top} bot={bot} />
      <polygon points={poly(P, A, B)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <Dim a={[44, top]} b={[44, bot]} />
      <T p={[51, 110]} s="5 cm" size={13} anchor="start" />
      <Go a={[124, 36]} b={[94, 36]} c={ACC} w={1.4} />
      <Go a={[152, 36]} b={[182, 36]} c={ACC} w={1.4} />
      <Dot p={P} />
      <Q p={[148, 136]} />
      <T p={by(on(A, B), 0, 21)} s="6 cm" size={13} />
      <Names v={[[P, "P", 0, -9], [A, "A", 0, 19], [B, "B", 0, 19]]} />
    </Fig>
  );
}
function H2() {
  const { A, B, top, bot } = S2;
  const P: Pt = [138, top];
  return (
    <Fig h={218} label="平行な直線 l と m。P を l の上のどこへ動かしても、三角形の底辺 AB は 6 センチメートル、高さは 5 センチメートルのまま。面積は 15 平方センチメートル" caption="P がどこにあっても、底辺 6 cm・高さ 5 cm">
      <Rails top={top} bot={bot} />
      {[68, 282].map((x) => (
        <g key={x}>
          <polyline points={poly(A, [x, top], B)} fill="none" stroke={MUTED} strokeWidth="1.1" strokeDasharray="4 3" />
          <Dot p={[x, top]} c={MUTED} />
        </g>
      ))}
      <polygon points={poly(P, A, B)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <Height p={P} a={A} b={B} />
      <L a={A} b={B} c={HOT} w={3.2} />
      <Go a={[126, 36]} b={[70, 36]} />
      <Go a={[150, 36]} b={[280, 36]} />
      <Dot p={P} />
      <Dim a={[34, top]} b={[34, bot]} />
      <T p={[41, 124]} s="5 cm" size={13} c={HOT} bold anchor="start" />
      <T p={by(on(A, B), 0, 21)} s="6 cm" size={13} c={HOT} bold />
      <Names v={[[P, "P", 0, -9], [A, "A", 0, 19], [B, "B", 0, 19]]} />
    </Fig>
  );
}

const S3 = rail(7, 6, 19, 42, 112);
function M3() {
  const { A, B, top, bot } = S3;
  const P: Pt = [166, top];
  return (
    <Fig h={214} label="平行な直線 l と m。m の上の線分 AB は 7 センチメートル、l の上に点 P。三角形 PAB は 21 平方センチメートル。l と m の距離は はてな" caption="△PAB＝21 cm²。ℓ と m の距離は？">
      <Rails top={top} bot={bot} />
      <polygon points={poly(P, A, B)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <Dim a={[46, top]} b={[46, bot]} />
      <Q p={[74, 105]} s="? cm" />
      <Dot p={P} />
      <T p={[174, 128]} s="21 cm²" size={13} />
      <T p={by(on(A, B), 0, 21)} s="7 cm" size={13} />
      <Names v={[[P, "P", 0, -9], [A, "A", 0, 19], [B, "B", 0, 19]]} />
    </Fig>
  );
}
function H3() {
  const { A, B, top, bot } = S3;
  const P: Pt = [166, top];
  return (
    <Fig h={214} label="三角形 PAB は 21 平方センチメートル。AB を 1 辺とし l まで届く長方形は、その 2 倍の 42 平方センチメートル。横が 7 センチメートルなので、たては 6 センチメートル" caption="点線の長方形は三角形の 2 つ分。7×h＝42">
      <Rails top={top} bot={bot} />
      <Fill p={[A, B, [B[0], top], [A[0], top]]} c={HOTFILL} />
      <polygon points={poly(P, A, B)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <polygon points={poly(A, B, [B[0], top], [A[0], top])} fill="none" stroke={HOT} strokeWidth="2" strokeDasharray="6 4" />
      <Dot p={P} />
      <T p={[174, 128]} s="21 cm²" size={13} />
      <T p={by(on(A, B), 0, 21)} s="7 cm" size={13} />
      <T p={[B[0] + 9, 92]} s="h＝6 cm" size={14} c={HOT} bold anchor="start" />
      <T p={[B[0] + 9, 118]} s="長方形は 42 cm²" size={12} c={HOT} anchor="start" />
      <Names v={[[P, "P", 0, -9], [A, "A", 0, 19], [B, "B", 0, 19]]} />
    </Fig>
  );
}

function H4() {
  const p = (x: number, y: number): Pt => [44 + 18 * x, 200 - 28 * y];
  const A = p(2, 4), B = p(0, 0), C = p(15, 0), D = p(12, 4), O = p(7.2, 2.4);
  return (
    <Fig h={250} label="AD と BC が平行な台形 ABCD。頂点 A を D まですべらせると三角形 ABC は三角形 DBC になり、面積は 30 平方センチメートルのまま。三角形 OBC の 18 をひいて、三角形 DOC は 12 平方センチメートル" caption="A を D へすべらせる。△DOC＝30−18">
      <Fill p={[O, B, C]} />
      <Fill p={[D, O, C]} c={HOTFILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={A} b={C} />
      <polygon points={poly(D, B, C)} fill="none" stroke={HOT} strokeWidth="2.4" />
      <Par a={A} b={D} f={0.6} />
      <Par a={B} b={C} f={0.62} />
      <Go a={by(A, 12, -13)} b={by(D, -12, -13)} />
      <T p={[180, 26]} s="△ABC＝△DBC＝30 cm²" size={13} c={HOT} bold />
      <T p={[178, 182]} s="18 cm²" size={13} />
      <T p={[249, 150]} s="12 cm²" size={13} c={HOT} bold />
      <Names v={[[A, "A", -8, -6], [B, "B", -8, 16], [C, "C", 8, 16], [D, "D", 9, -6], [O, "O", 0, -9]]} />
    </Fig>
  );
}

/** 面積 40 cm² の平行四辺形（底辺 8・高さ 5 にとった）。 */
const S5 = (() => {
  const p = (x: number, y: number): Pt => [40 + 28 * x, 170 - 28 * y];
  return { p, A: p(2, 5), B: p(0, 0), C: p(8, 0), D: p(10, 5), E: p(7, 5), F: p(8.9, 2.25) };
})();
const names5: [Pt, string, number, number][] = [[S5.A, "A", -8, -8], [S5.B, "B", -11, 12], [S5.C, "C", 9, 14], [S5.D, "D", 10, -6]];
const Pr5 = () => <polygon points={poly(S5.A, S5.B, S5.C, S5.D)} fill="none" stroke={INK} strokeWidth="1.8" />;
const Area5 = () => <T p={[180, 202]} s="平行四辺形 ABCD ＝ 40 cm²" size={13} />;

function M5() {
  const { A, B, C, D, E, p } = S5;
  return (
    <Fig h={234} label="面積 40 平方センチメートルの平行四辺形 ABCD。辺 AD の上に点 E があり、三角形 EBC に色がついている。三角形 EBC の面積は はてな" caption="E は辺 AD の上の点。△EBC の面積は？">
      <polygon points={poly(E, B, C)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <Pr5 />
      <Par a={A} b={D} f={0.3} /><Par a={B} b={C} />
      <Dot p={E} />
      <Q p={p(5.2, 1.7)} />
      <Area5 />
      <Names v={[...names5, [E, "E", 0, -9]]} />
    </Fig>
  );
}
function H5() {
  const { A, B, C, D, E, p } = S5;
  return (
    <Fig h={234} label="平行四辺形 ABCD。E を辺 AD の上で A まですべらせると、三角形 EBC は同じ面積の三角形 ABC になる。対角線 AC で切った半分なので 20 平方センチメートル" caption="E を A まですべらせると、平行四辺形の半分">
      <Fill p={[A, B, C]} c={HOTFILL} />
      <Pr5 />
      <Par a={A} b={D} f={0.8} /><Par a={B} b={C} />
      <polyline points={poly(B, E, C)} fill="none" stroke={ACC} strokeWidth="1.8" strokeDasharray="6 4" />
      <polygon points={poly(A, B, C)} fill="none" stroke={HOT} strokeWidth="2.4" />
      <Go a={by(E, -12, -13)} b={by(A, 12, -13)} />
      <Dot p={E} />
      <T p={p(4.3, 0.75)} s="20 cm²" c={HOT} bold />
      <T p={p(8.4, 3.2)} s="20 cm²" size={13} />
      <Area5 />
      <Names v={[...names5, [E, "E", 0, -9]]} />
    </Fig>
  );
}
function M6() {
  const { A, B, C, D, F, p } = S5;
  return (
    <Fig h={234} label="面積 40 平方センチメートルの平行四辺形 ABCD。辺 CD の上に点 F があり、三角形 ABF に色がついている。三角形 ABF の面積は はてな" caption="F は辺 CD の上の点。△ABF の面積は？">
      <polygon points={poly(A, B, F)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <Pr5 />
      <Par a={B} b={A} n={2} /><Par a={C} b={D} n={2} f={0.75} />
      <Dot p={F} />
      <Q p={p(3.6, 2.2)} />
      <Area5 />
      <Names v={[...names5, [F, "F", 14, 6]]} />
    </Fig>
  );
}
function H6() {
  const { A, B, C, D, F, p } = S5;
  return (
    <Fig h={234} label="平行四辺形 ABCD。F を辺 CD の上で C まですべらせると、三角形 ABF は同じ面積の三角形 ABC になる。平行四辺形の半分なので 20 平方センチメートル" caption="今度は DC にそって、F を C まですべらせる">
      <Fill p={[A, B, C]} c={HOTFILL} />
      <Pr5 />
      <Par a={B} b={A} n={2} /><Par a={C} b={D} n={2} f={0.75} />
      <polyline points={poly(A, F, B)} fill="none" stroke={ACC} strokeWidth="1.8" strokeDasharray="6 4" />
      <polygon points={poly(A, B, C)} fill="none" stroke={HOT} strokeWidth="2.4" />
      <Go a={by(F, 10, 8)} b={by(C, 14, -4)} />
      <Dot p={F} />
      <T p={p(3.3, 2.05)} s="20 cm²" c={HOT} bold />
      <T p={p(7.6, 3.85)} s="20 cm²" size={13} />
      <Area5 />
      <Names v={[...names5, [F, "F", 14, 0]]} />
    </Fig>
  );
}

function H7() {
  const p = (x: number, y: number): Pt => [34 + 24 * x, 182 - 24 * y];
  const A = p(2, 6), B = p(0, 0), C = p(8, 0), D = p(7, 5), E = p(12, 0);
  return (
    <Fig h={266} label="四角形 ABCD の頂点 D を、対角線 AC に平行な直線の上で E まですべらせる。三角形 ACD は同じ面積の三角形 ACE になり、四角形は三角形 ABE に変わる。底辺 BE は 12 センチメートル、高さは 6 センチメートル" caption="D を E まですべらせると、四角形が △ABE になる">
      <Fill p={[A, B, C, D]} />
      <Fill p={[A, C, E]} c={HOTFILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={A} b={C} c={ACC} w={1.8} />
      <Par a={A} b={C} c={ACC} />
      <polygon points={poly(A, B, E)} fill="none" stroke={HOT} strokeWidth="2.4" />
      <Go a={D} b={by(E, -3, -3)} />
      <Par a={D} b={E} c={HOT} f={0.45} />
      <Height p={A} a={B} b={C} c={INK} w={1.2} />
      <T p={[A[0] + 6, 134]} s="6 cm" size={13} anchor="start" />
      <T p={[226, 40]} s="△ACD＝△ACE" size={13} c={HOT} bold anchor="start" />
      <Dot p={D} /><Dot p={E} c={HOT} />
      <T p={by(on(B, C), 0, 20)} s="8 cm" size={13} />
      <T p={by(on(C, E), 0, 20)} s="4 cm" size={13} />
      <Dim a={by(B, 0, 32)} b={by(E, 0, 32)} />
      <T p={by(on(B, E), 0, 50)} s="12 cm" c={HOT} bold />
      <Names v={[[A, "A", -4, -8], [B, "B", -10, 14], [C, "C", 0, 19], [D, "D", 8, -7], [E, "E", 10, 14]]} />
    </Fig>
  );
}

const S8 = (() => {
  const p = (x: number, y: number): Pt => [44 + 22.5 * x, 176 - 22.5 * y];
  return { p, A: p(4, 6), B: p(0, 0), C: p(12, 0), D: p(6, 0) };
})();
function M8() {
  const { A, B, C, D, p } = S8;
  return (
    <Fig h={256} label="三角形 ABC。辺 BC は 12 センチメートル。頂点 A を通る直線が面積を 2 等分し、辺 BC と点 D で交わる。BD の長さは はてな" caption="AD で面積を 2 等分した。BD の長さは？">
      <Fill p={[A, B, D]} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.8" />
      <L a={A} b={D} c={ACC} w={1.8} />
      <Dot p={D} />
      <T p={p(3.3, 1.7)} s="半分" size={13} />
      <T p={p(7.5, 1.7)} s="半分" size={13} />
      <Q p={by(on(B, D), 0, 22)} s="? cm" />
      <Dim a={by(B, 0, 30)} b={by(C, 0, 30)} />
      <T p={by(on(B, C), 42, 46)} s="12 cm" size={13} />
      <Names v={[[A, "A", 0, -8], [B, "B", -11, 8], [C, "C", 12, 8], [D, "D", 0, 20]]} />
    </Fig>
  );
}
function H8() {
  const { A, B, C, D, p } = S8;
  return (
    <Fig h={256} label="三角形 ABD と三角形 ADC は、頂点 A からの高さが共通。面積を等しくするには底辺を等しくすればよく、BD も DC も 6 センチメートル" caption="高さは共通。底辺を同じにすれば面積も同じ">
      <Fill p={[A, B, D]} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.8" />
      <L a={A} b={D} c={ACC} w={1.8} />
      <Height p={A} a={B} b={C} c={INK} w={1.4} />
      <L a={B} b={D} c={HOT} w={3} />
      <L a={D} b={C} c={HOT} w={3} />
      <Ticks a={B} b={D} c={HOT} /><Ticks a={D} b={C} c={HOT} />
      <Dot p={D} />
      <T p={p(2.6, 1)} s="半分" size={13} />
      <T p={p(7.6, 1)} s="半分" size={13} />
      <T p={by(on(B, D), 0, 20)} s="6 cm" c={HOT} bold />
      <T p={by(on(D, C), 0, 20)} s="6 cm" size={13} c={HOT} />
      <Dim a={by(B, 0, 30)} b={by(C, 0, 30)} />
      <T p={by(on(B, C), 0, 46)} s="12 cm" size={13} />
      <Names v={[[A, "A", 0, -8], [B, "B", -11, 8], [C, "C", 12, 8], [D, "D", 0, 20]]} />
    </Fig>
  );
}

function H9() {
  const p = (x: number, y: number): Pt => [36 + 19 * x, 186 - 19 * y];
  const A = p(2, 8), B = p(0, 0), C = p(10, 0), D = p(9, 6), E = p(15, 0);
  return (
    <Fig h={270} label="四角形 ABCD の頂点 D を、AC に平行な直線の上で E まですべらせる。三角形 ACE は三角形 ACD と同じ 20 平方センチメートル。高さが 8 センチメートルなので CE は 5 センチメートル、BE は 15 センチメートル" caption="△ACE も 20 cm²。CE×8÷2＝20 から CE＝5">
      <Fill p={[A, B, C, D]} />
      <Fill p={[A, C, E]} c={HOTFILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={A} b={C} c={ACC} w={1.8} />
      <Par a={A} b={C} c={ACC} />
      <polygon points={poly(A, C, E)} fill="none" stroke={HOT} strokeWidth="2" />
      <L a={C} b={E} c={HOT} w={3.2} />
      <Go a={D} b={by(E, -3, -3)} />
      <Par a={D} b={E} c={HOT} f={0.45} />
      <Height p={A} a={B} b={C} c={INK} w={1.2} />
      <T p={[A[0] + 5, 134]} s="8 cm" size={13} anchor="start" />
      <T p={[226, 38]} s="△ACD＝20 cm²" size={13} anchor="start" />
      <T p={[226, 58]} s="△ACE＝20 cm²" size={13} c={HOT} bold anchor="start" />
      <Dot p={D} /><Dot p={E} c={HOT} />
      <T p={by(on(B, C), 0, 20)} s="10 cm" size={13} />
      <T p={by(on(C, E), 0, 20)} s="5 cm" c={HOT} bold />
      <Dim a={by(B, 0, 32)} b={by(E, 0, 32)} />
      <T p={by(on(B, E), 0, 50)} s="15 cm" bold />
      <Names v={[[A, "A", -4, -8], [B, "B", -10, 14], [C, "C", 0, 19], [D, "D", 8, -7], [E, "E", 10, 14]]} />
    </Fig>
  );
}

function H10() {
  const p = (x: number, y: number): Pt => [50 + 23 * x, 190 - 23 * y];
  const A = p(3, 7), B = p(0, 0), C = p(8, 0), D = p(11, 7), P = p(5.2, 1.8);
  const f = foot(P, A, B), g = foot(P, C, D);
  return (
    <Fig h={252} label="面積 56 平方センチメートルの平行四辺形 ABCD の内部の点 P。P から AB までの高さ h1 と、P から DC までの高さ h2 は一直線にならび、足すと AB と DC の距離 h になる" caption="赤い 2 本をつなぐと、AB と DC の距離 h">
      <Fill p={[P, A, B]} /><Fill p={[P, C, D]} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      {[A, B, C, D].map((v) => <L key={v.join()} a={P} b={v} c={ACC} w={1.2} />)}
      <Par a={B} b={A} n={2} f={0.72} /><Par a={C} b={D} n={2} f={0.6} />
      <L a={P} b={f} c={HOT} w={3} /><L a={P} b={g} c={HOT} w={3} />
      <Sq v={f} p={P} q={A} c={HOT} /><Sq v={g} p={P} q={D} c={HOT} />
      <Dot p={P} />
      <T p={by(on(P, f), 2, -8)} s="h₁" c={HOT} bold />
      <T p={by(g, 9, 8)} s="h₂" c={HOT} bold anchor="start" />
      <T p={by(on(A, D), 0, 34)} s="h₁＋h₂＝h" c={HOT} bold />
      <T p={[180, 222]} s="平行四辺形 ABCD ＝ 56 cm²" size={13} />
      <Names v={[[A, "A", -8, -6], [B, "B", -11, 12], [C, "C", 10, 14], [D, "D", 10, -4], [P, "P", 4, 18]]} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_38_2>>": M2,
  "<<MGS_38_3>>": M3,
  "<<MGS_38_5>>": M5,
  "<<MGS_38_6>>": M6,
  "<<MGS_38_8>>": M8,
  "<<MGH_38_1>>": H1,
  "<<MGH_38_2>>": H2,
  "<<MGH_38_3>>": H3,
  "<<MGH_38_4>>": H4,
  "<<MGH_38_5>>": H5,
  "<<MGH_38_6>>": H6,
  "<<MGH_38_7>>": H7,
  "<<MGH_38_8>>": H8,
  "<<MGH_38_9>>": H9,
  "<<MGH_38_10>>": H10,
};
