/**
 * 数Ⅰ・A 図形の性質 系列3「メネラウスの定理」（geo_menelaus_01）の図。
 * HGS＝問題の図（与えた条件だけ・求める比は「?」）、HGH＝ヒント3の図（見つけたことを赤でかき足す）。
 * 色の約束（ヒント3）：青＝選んだ三角形、緑＝それを横切る直線、赤い矢印＝頂点→分点→頂点の一周と、その比。
 * 分点は問題の比から計算し、延長上の点が図に収まるように 1 目盛りの長さを選ぶ。全 10 問の問題の図をここに置く。
 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, T, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** 横切る直線の色。 */
const CUT = "#2f9e6e";

/** 線分 ab を m:n に内分する点。 */
const div = (a: Pt, b: Pt, m: number, n: number): Pt => [a[0] + ((b[0] - a[0]) * m) / (m + n), a[1] + ((b[1] - a[1]) * m) / (m + n)];
const add = (p: Pt, dx: number, dy: number): Pt => [p[0] + dx, p[1] + dy];
/** a から b へ進む向きの右がわへ o だけずらす（左回りの一周なら、右がわ＝三角形の外）。 */
const side = (a: Pt, b: Pt, p: Pt, o: number): Pt => {
  const u = unit(a, b);
  return [p[0] - u[1] * o, p[1] + u[0] * o];
};
/** 線分 ab の t（0〜1）のところから右がわへ o ずらした位置の文字。 */
function Num({ a, b, o, s, c = INK, big = false, t = 0.5 }: { a: Pt; b: Pt; o: number; s: string; c?: string; big?: boolean; t?: number }) {
  const m = side(a, b, div(a, b, t, 1 - t), o);
  return <T p={add(m, 0, 5)} s={s} c={c} size={big ? 17 : 14} bold={big || c === HOT} />;
}
/** 一周の矢印 a→b。線から o だけ離し、さらに外へ比の数を書く。 */
function Go({ a, b, o = 8, s, big = false, t = 0.5 }: { a: Pt; b: Pt; o?: number; s: string; big?: boolean; t?: number }) {
  const u = unit(a, b);
  const d = 12 + (s.length - 1) * Math.abs(u[1]) * 6;
  const p = add(side(a, b, a, o), u[0] * 4, u[1] * 4);
  const q = add(side(a, b, b, o), -u[0] * 4, -u[1] * 4);
  return (
    <g>
      <L a={p} b={q} c={HOT} w={1.7} />
      <Head from={p} to={q} c={HOT} s={8} />
      <Num a={a} b={b} o={o + Math.sign(o) * d} s={s} c={HOT} big={big} t={t} />
    </g>
  );
}
const Tri = ({ p, on = false }: { p: [Pt, Pt, Pt]; on?: boolean }) => (
  <polygon points={poly(...p)} fill={on ? FILL : "none"} stroke={on ? ACC : INK} strokeWidth={on ? 2.2 : 1.6} />
);
/** 点の名前（点と、そこからのずれ）。 */
function Names({ list }: { list: [string, Pt, number, number][] }) {
  return (
    <g>
      {list.map(([s, p, dx, dy]) => (
        <T key={s} p={add(p, dx, dy)} s={s} />
      ))}
    </g>
  );
}
const Dots = ({ p, c = INK }: { p: Pt[]; c?: string }) => (
  <g>
    {p.map((q) => (
      <Dot key={q.join()} p={q} c={c} />
    ))}
  </g>
);
/** 上下に組んだ分数。 */
function Fr({ p, n, d, c = INK, bold = false }: { p: Pt; n: string; d: string; c?: string; bold?: boolean }) {
  const w = Math.max(n.length, d.length) * 5.5 + 3;
  return (
    <g>
      <T p={add(p, 0, -5)} s={n} c={c} size={14} bold={bold} />
      <L a={add(p, -w, 0)} b={add(p, w, 0)} c={c} w={1.2} />
      <T p={add(p, 0, 15)} s={d} c={c} size={14} bold={bold} />
    </g>
  );
}

/* ---------- step1〜4：辺 BC の延長を F で切る ---------- */

type Out = { A: Pt; B: Pt; C: Pt; F: Pt; D: Pt; E: Pt };
/** BF:FC = bf:fc、AD:DB、AE:EC から点を置く。u は比の 1 目盛り。 */
function out(ax: number, base: number, bx: number, u: number, bf: number, fc: number, ad: [number, number], ae: [number, number]): Out {
  const A: Pt = [ax, 30], B: Pt = [bx, base], C: Pt = [bx + (bf - fc) * u, base], F: Pt = [bx + bf * u, base];
  return { A, B, C, F, D: div(A, B, ...ad), E: div(A, C, ...ae) };
}
const G1 = out(92, 214, 24, 52, 6, 5, [1, 3], [2, 5]);
const G2 = out(130, 200, 30, 12, 25, 8, [2, 5], [5, 4]);
const G3 = out(96, 214, 24, 62, 5, 4, [2, 5], [1, 2]);
const G4 = out(140, 200, 30, 16.6, 18, 5, [1, 3], [6, 5]);

/** 横切る直線（両はしを少しのばす）。 */
function Cut({ a, b, c = CUT, w = 2.2, ea = 16, eb = 8 }: { a: Pt; b: Pt; c?: string; w?: number; ea?: number; eb?: number }) {
  const u = unit(a, b);
  return <L a={add(a, -u[0] * ea, -u[1] * ea)} b={add(b, u[0] * eb, u[1] * eb)} c={c} w={w} />;
}

/** 問題の図：三角形・横切る直線・与えられた比。 */
function OutS({ g, ad, ae, label, caption, children }: { g: Out; ad: [string, string]; ae: [string, string]; label: string; caption: string; children: ReactNode }) {
  const { A, B, C, D, E, F } = g;
  return (
    <Fig h={B[1] + 66} label={label} caption={caption}>
      <Tri p={[A, B, C]} />
      <L a={C} b={add(F, 14, 0)} c={MUTED} w={1.3} dash="5 4" />
      <Cut a={D} b={F} c={ACC} w={1.9} />
      <Num a={A} b={D} o={13} s={ad[0]} />
      <Num a={D} b={B} o={13} s={ad[1]} />
      <Num a={C} b={E} o={13} s={ae[1]} />
      <Num a={E} b={A} o={13} s={ae[0]} />
      <Dots p={[D, E, F]} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 2, 18], ["D", D, -17, 11], ["E", E, 16, 1], ["F", F, 4, -10]]} />
      {children}
    </Fig>
  );
}
const S1 = () => (
  <OutS g={G1} ad={["1", "3"]} ae={["2", "5"]} label="三角形 ABC を直線が横切り、辺 AB を D、辺 AC を E、辺 BC の延長を F で切る。AD 対 DB は 1 対 3、AE 対 EC は 2 対 5。BF 対 FC は はてな" caption="F は辺 BC の延長上。BF : FC は？">
    <Q p={[190, G1.B[1] + 36]} s="BF : FC ＝ ?" />
  </OutS>
);
const S2 = () => (
  <OutS g={G2} ad={["2", "5"]} ae={["5", "4"]} label="三角形 ABC を直線が横切り、辺 AB を D、辺 AC を E、辺 BC の延長を F で切る。AD 対 DB は 2 対 5、AE 対 EC は 5 対 4。BF 対 FC は はてな" caption="F は辺 BC の延長上。BF : FC は？">
    <Q p={[190, G2.B[1] + 36]} s="BF : FC ＝ ?" />
  </OutS>
);
const S4 = () => (
  <OutS g={G4} ad={["1", "3"]} ae={["6", "5"]} label="三角形 ABC を直線が横切り、辺 AB を D、辺 AC を E、辺 BC の C 側の延長を F で切る。AD 対 DB は 1 対 3、AE 対 EC は 6 対 5。CF は CB の何倍かは はてな" caption="はみ出した CF は、辺 CB の何倍？">
    <Q p={[190, G4.B[1] + 36]} s="CF ÷ CB ＝ ?" />
  </OutS>
);
function S3() {
  const { A, B, C, D, F } = G3;
  const E = div(A, C, 5, 4);
  const u = unit(A, C);
  const m = (t: number): Pt => side(C, A, add(E, u[0] * t, u[1] * t), 11);
  return (
    <Fig h={272} label="三角形 ABC。辺 AB 上の D は AD 対 DB が 2 対 5、辺 BC の延長上の F は BF 対 FC が 5 対 4。E は辺 AC の上を動く点で、位置は はてな" caption="E を AC 上のどこにとれば、D・E・F が一直線？">
      <Tri p={[A, B, C]} />
      <L a={C} b={add(F, 14, 0)} c={MUTED} w={1.3} dash="5 4" />
      <Num a={A} b={D} o={13} s="2" />
      <Num a={D} b={B} o={13} s="5" />
      <L a={m(-30)} b={m(30)} c={ACC} w={1.3} />
      <Head from={m(0)} to={m(-34)} c={ACC} />
      <Head from={m(0)} to={m(34)} c={ACC} />
      <circle cx={E[0]} cy={E[1]} r="4" fill="none" stroke={ACC} strokeWidth="1.8" />
      <Q p={add(E, 40, 5)} s="E ?" />
      <Dim a={[B[0], B[1] + 24]} b={[F[0], B[1] + 24]} />
      <T p={[(B[0] + F[0]) / 2, B[1] + 17]} s="BF : FC ＝ 5 : 4" size={13} />
      <Dots p={[D, F]} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 14, -6], ["D", D, -14, -5], ["F", F, 4, -10]]} />
    </Fig>
  );
}

/** ヒント3の図：A→D→B→F→C→E→A の一周。base は底辺の下の 2 段目に足すもの。 */
function OutH({ g, n, big, label, caption, children }: { g: Out; n: [string, string, string, string, string, string]; big: "F" | "E" | ""; label: string; caption: string; children?: ReactNode }) {
  const { A, B, C, D, E, F } = g;
  return (
    <Fig h={B[1] + 86} label={label} caption={caption}>
      <Tri p={[A, B, C]} on />
      <L a={C} b={add(F, 14, 0)} c={MUTED} w={1.3} dash="5 4" />
      <Cut a={D} b={F} />
      <Go a={A} b={D} s={n[0]} />
      <Go a={D} b={B} s={n[1]} />
      <Go a={B} b={F} o={9} s={n[2]} big={big === "F"} />
      <Go a={F} b={C} o={-38} s={n[3]} big={big === "F"} />
      <Go a={C} b={E} s={n[4]} big={big === "E"} t={0.36} />
      <Go a={E} b={A} s={n[5]} big={big === "E"} />
      <Dots p={[D, E, F]} c={CUT} />
      <Names list={[["A", A, 0, -8], ["B", B, -13, 6], ["C", C, 21, -6], ["D", D, -23, 0], ["E", E, 24, 2], ["F", F, 4, -10]]} />
      {children}
    </Fig>
  );
}
const H1 = () => (
  <OutH g={G1} n={["1", "3", "6", "5", "5", "2"]} big="F" label="三角形 ABC を緑の直線 DEF が横切る。赤い矢印は A から D、B、F、C、E を通って A に戻る一周。比は 1、3、BF が 6、FC が 5、5、2" caption="A→D→B→F→C→E→A と一周。F は延長上">
    <T p={[250, 60]} s="BF : FC ＝ 6 : 5" c={HOT} bold size={16} />
  </OutH>
);
const H2 = () => (
  <OutH g={G2} n={["2", "5", "25", "8", "4", "5"]} big="F" label="三角形 ABC を緑の直線 DEF が横切る。赤い矢印は A から D、B、F、C、E を通って A に戻る一周。比は 2、5、BF が 25、FC が 8、4、5" caption="回る順は同じ。変わったのは比の数だけ">
    <T p={[272, 60]} s="BF : FC ＝ 25 : 8" c={HOT} bold size={16} />
  </OutH>
);
const H3 = () => (
  <OutH g={G3} n={["2", "5", "5", "4", "2", "1"]} big="E" label="D、E、F が緑の直線の上に一直線に並ぶ図。赤い矢印は A から D、B、F、C、E を通って A に戻る一周。比は 2、5、5、4、CE が 2、EA が 1" caption="一周の積が 1 になる E なら、一直線に並ぶ">
    <T p={[250, 60]} s="AE : EC ＝ 1 : 2" c={HOT} bold size={16} />
  </OutH>
);
function H4() {
  const { B, C } = G4;
  const y = B[1] + 38;
  return (
    <OutH g={G4} n={["1", "3", "18", "5", "5", "6"]} big="F" label="三角形 ABC を緑の直線 DEF が横切る。一周の比から BF は 18、FC は 5。残りの CB は 13" caption="BF の 18 から CF の 5 を引くと、CB は 13">
      <L a={[B[0], y]} b={[C[0] - 3, y]} c={HOT} w={3} />
      <T p={[(B[0] + C[0]) / 2, y + 18]} s="CB ＝ 13" c={HOT} bold size={17} />
      <L a={[B[0], y - 5]} b={[B[0], y + 5]} c={HOT} w={1.6} />
      <L a={[C[0] - 3, y - 5]} b={[C[0] - 3, y + 5]} c={HOT} w={1.6} />
    </OutH>
  );
}

/* ---------- step5・6・7・9・10：三角形の中で線が交わる ---------- */

type In = { A: Pt; B: Pt; C: Pt; D: Pt; E: Pt; F: Pt; P: Pt };
/** BD:DC と CE:EA から、D・E・交点 P・F（チェバ）を求める。 */
function inn(A: Pt, B: Pt, C: Pt, bd: [number, number], ce: [number, number]): In {
  // 重み：B に DC/BD、A に CE/EA、C に 1
  const wb = bd[1] / bd[0], wa = ce[0] / ce[1];
  const s = wa + wb + 1;
  const P: Pt = [(wa * A[0] + wb * B[0] + C[0]) / s, (wa * A[1] + wb * B[1] + C[1]) / s];
  return { A, B, C, D: div(B, C, ...bd), E: div(C, A, ...ce), F: div(A, B, wb, wa), P };
}
// step5 は Math.tsx の GEO_MENELAUS_PICK（A(150,40)・B(50,200)・C(260,200)）を 1.25 倍した形
const G5 = inn([165, 32], [40, 232], [302.5, 232], [1, 3], [5, 2]);
const G6 = inn([150, 32], [34, 240], [306, 240], [2, 5], [5, 6]);
const G7 = inn([186, 32], [62, 240], [322, 240], [6, 5], [5, 4]);
const G9 = inn([165, 32], [40, 232], [302.5, 232], [1, 1], [1, 1]);
const G10 = inn([165, 32], [36, 220], [316, 220], [1, 3], [5, 4]);

function S5() {
  const { A, B, C, D, E, P } = G5;
  return (
    <Fig h={292} label="三角形 ABC。BC 上の D は BD 対 DC が 1 対 3、AC 上の E は AE 対 EC が 2 対 5。AD と BE の交点が P。AP 対 PD は はてな" caption="P は線分 AD を、どんな比に分ける？">
      <Tri p={[A, B, C]} />
      <L a={A} b={D} c={ACC} w={1.8} />
      <L a={B} b={E} c={ACC} w={1.8} />
      <Num a={B} b={D} o={13} s="1" />
      <Num a={D} b={C} o={13} s="3" />
      <Num a={C} b={E} o={13} s="5" />
      <Num a={E} b={A} o={13} s="2" />
      <Dots p={[D, E, P]} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 12, 6], ["D", D, 0, 18], ["E", E, 14, 0], ["P", P, 14, 8]]} />
      <Q p={[60, 70]} s="AP : PD" />
      <Q p={[60, 92]} s="＝ ?" />
    </Fig>
  );
}
function S6() {
  const { A, B, C, D, E, P } = G6;
  return (
    <Fig h={300} label="三角形 ABC。BC 上の D は BD 対 DC が 2 対 5、AC 上の E は AE 対 EC が 6 対 5。AD と BE の交点が P。BP 対 PE は はてな" caption="P は線分 BE を、どんな比に分ける？">
      <Tri p={[A, B, C]} />
      <L a={A} b={D} c={ACC} w={1.8} />
      <L a={B} b={E} c={ACC} w={1.8} />
      <Num a={B} b={D} o={13} s="2" />
      <Num a={D} b={C} o={13} s="5" />
      <Num a={C} b={E} o={13} s="5" />
      <Num a={E} b={A} o={13} s="6" />
      <Dots p={[D, E, P]} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 12, 6], ["D", D, 0, 18], ["E", E, 14, 0], ["P", P, 14, 8]]} />
      <Q p={[60, 70]} s="BP : PE" />
      <Q p={[60, 92]} s="＝ ?" />
    </Fig>
  );
}
function S7() {
  const { A, B, C, D, E, F, P } = G7;
  return (
    <Fig h={300} label="三角形 ABC で、AD、BE、CF が 1 点 P で交わる。BD 対 DC は 6 対 5、CE 対 EA は 5 対 4。CP 対 PF は はてな" caption="3 本は 1 点 P で交わる。CP : PF は？">
      <Tri p={[A, B, C]} />
      <L a={A} b={D} c={ACC} w={1.6} />
      <L a={B} b={E} c={ACC} w={1.6} />
      <L a={C} b={F} c={ACC} w={2.4} />
      <Num a={B} b={D} o={13} s="6" />
      <Num a={D} b={C} o={13} s="5" />
      <Num a={C} b={E} o={13} s="5" />
      <Num a={E} b={A} o={13} s="4" />
      <Dots p={[D, E, F, P]} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 12, 6], ["D", D, 0, 18], ["E", E, 13, 0], ["F", F, -13, 0], ["P", P, 10, -14]]} />
      <Q p={[64, 60]} s="CP : PF" />
      <Q p={[64, 82]} s="＝ ?" />
    </Fig>
  );
}
function S9() {
  const { A, B, C, D: M, E: N, P } = G9;
  return (
    <Fig h={292} label="三角形 ABC。M は BC の中点、N は AC の中点。中線 AM と中線 BN の交点が G。AG 対 GM は はてな" caption="G は中線 AM を、どんな比に分ける？">
      <Tri p={[A, B, C]} />
      <L a={A} b={M} c={ACC} w={2.2} />
      <L a={B} b={N} c={ACC} w={1.6} />
      <Num a={B} b={M} o={13} s="1" />
      <Num a={M} b={C} o={13} s="1" />
      <Num a={C} b={N} o={13} s="1" />
      <Num a={N} b={A} o={13} s="1" />
      <Dots p={[M, N, P]} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 12, 6], ["M", M, 0, 18], ["N", N, 14, 0], ["G", P, 13, 14]]} />
      <Q p={[52, 70]} s="AG : GM" />
      <Q p={[52, 92]} s="＝ ?" />
    </Fig>
  );
}
function S10() {
  const { A, B, C, D, E, F, P } = G10;
  return (
    <Fig h={280} label="三角形 ABC で、AD、BE、CF が 1 点 P で交わる。BD 対 DC は 1 対 3、CE 対 EA は 5 対 4。色をつけた三角形 APC の面積が、三角形 ABC の何倍かは はてな" caption="色の △APC は、△ABC の何倍？">
      <polygon points={poly(A, P, C)} fill={FILL} />
      <Tri p={[A, B, C]} />
      <L a={A} b={D} c={ACC} w={1.7} />
      <L a={B} b={E} c={ACC} w={1.7} />
      <L a={C} b={F} c={ACC} w={1.7} />
      <Num a={B} b={D} o={13} s="1" />
      <Num a={D} b={C} o={13} s="3" />
      <Num a={C} b={E} o={13} s="5" />
      <Num a={E} b={A} o={13} s="4" />
      <Dots p={[D, E, F, P]} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 12, 6], ["D", D, 0, 18], ["E", E, 13, 0], ["F", F, -13, 0], ["P", P, 3, 21]]} />
      <Q p={[178, 128]} />
    </Fig>
  );
}

/** △ADC を直線 B–P–E が横切る一周 A→P→D→B→C→E→A。step5・9・10 で使う。 */
function LoopADC({ g, n, names, big = true }: { g: In; n: [string, string, string, string, string, string]; names: [string, string, string]; big?: boolean }) {
  const { A, B, C, D, E, P } = g;
  return (
    <g>
      <L a={A} b={B} c={MUTED} w={1.3} />
      <L a={B} b={D} c={MUTED} w={1.3} dash="5 4" />
      <Tri p={[A, D, C]} on />
      <Cut a={B} b={E} ea={0} eb={16} />
      <Go a={A} b={P} o={-8} s={n[0]} big={big} />
      <Go a={P} b={D} o={-8} s={n[1]} big={big} />
      <Go a={D} b={B} o={-9} s={n[2]} />
      <Go a={B} b={C} o={36} s={n[3]} />
      <Go a={C} b={E} s={n[4]} />
      <Go a={E} b={A} s={n[5]} />
      <Dots p={[B, P, E]} c={CUT} />
      <Names list={[["A", A, 0, -8], ["B", B, -12, 6], ["C", C, 13, 4], [names[0], D, 14, 18], [names[1], E, 25, 2], [names[2], P, -13, -5]]} />
    </g>
  );
}
const H5 = () => (
  <Fig h={312} label="青い三角形 ADC を、緑の直線 BPE が横切る。赤い矢印は A から P、D、B、C、E を通って A に戻る一周。比は AP が 8、PD が 5、DB が 1、BC が 4、CE が 5、EA が 2" caption="青い △ADC を、緑の直線 BPE が横切る">
    <LoopADC g={G5} n={["8", "5", "1", "4", "5", "2"]} names={["D", "E", "P"]} />
    <T p={[60, 62]} s="AP : PD" c={HOT} bold size={15} />
    <T p={[60, 82]} s="＝ 8 : 5" c={HOT} bold size={15} />
  </Fig>
);
const H9 = () => (
  <Fig h={312} label="青い三角形 AMC を、緑の直線 BGN が横切る。赤い矢印は A から G、M、B、C、N を通って A に戻る一周。比は AG が 2、GM が 1、MB が 1、BC が 2、CN が 1、NA が 1" caption="青い △AMC を、緑の直線 BGN が横切る">
    <LoopADC g={G9} n={["2", "1", "1", "2", "1", "1"]} names={["M", "N", "G"]} />
    <T p={[58, 62]} s="AG : GM" c={HOT} bold size={15} />
    <T p={[58, 82]} s="＝ 2 : 1" c={HOT} bold size={15} />
  </Fig>
);
function H6() {
  const { A, B, C, D, E, P } = G6;
  return (
    <Fig h={300} label="青い三角形 BEC を、緑の直線 APD が横切る。赤い矢印は B から P、E、A、C、D を通って B に戻る一周。比は BP が 11、PE が 15、EA が 6、AC が 11、CD が 5、DB が 2" caption="青い △BEC を、緑の直線 APD が横切る">
      <L a={A} b={B} c={MUTED} w={1.3} />
      <L a={A} b={E} c={MUTED} w={1.3} dash="5 4" />
      <Tri p={[B, C, E]} on />
      <Cut a={A} b={D} ea={0} eb={14} />
      <Go a={B} b={P} o={-8} s="11" big t={0.66} />
      <Go a={P} b={E} o={-8} s="15" big />
      <Go a={E} b={A} s="6" />
      <Go a={A} b={C} o={-32} s="11" />
      <Go a={C} b={D} o={-9} s="5" />
      <Go a={D} b={B} o={-9} s="2" />
      <Dots p={[A, P, D]} c={CUT} />
      <Names list={[["A", A, 0, -9], ["B", B, -12, 6], ["C", C, 14, 8], ["D", D, 14, -7], ["E", E, 13, 8], ["P", P, 15, 10]]} />
      <T p={[56, 62]} s="BP : PE" c={HOT} bold size={15} />
      <T p={[56, 82]} s="＝ 11 : 15" c={HOT} bold size={15} />
    </Fig>
  );
}
function H7() {
  const { A, B, C, D, E, F, P } = G7;
  return (
    <Fig h={300} label="チェバで AF 対 FB が 2 対 3 と決まる。次に青い三角形 BCF を、緑の直線 APD が横切る。赤い矢印は C から P、F、A、B、D を通って C に戻る一周。比は CP が 25、PF が 12、FA が 2、AB が 5、BD が 6、DC が 5" caption="①で F が決まる。②は青い △BCF で一周">
      <L a={A} b={C} c={MUTED} w={1.3} />
      <L a={A} b={F} c={MUTED} w={1.3} dash="5 4" />
      <L a={B} b={E} c={MUTED} w={1.3} />
      <Tri p={[B, C, F]} on />
      <Cut a={A} b={D} ea={0} eb={14} />
      <Num a={C} b={E} o={13} s="5" />
      <Num a={E} b={A} o={13} s="4" />
      <Go a={C} b={P} o={8} s="25" big t={0.68} />
      <Go a={P} b={F} o={8} s="12" big />
      <Go a={F} b={A} o={-8} s="2" />
      <Go a={A} b={B} o={32} s="5" />
      <Go a={B} b={D} o={9} s="6" />
      <Go a={D} b={C} o={9} s="5" />
      <Dots p={[A, P, D]} c={CUT} />
      <Dots p={[E]} c={MUTED} />
      <Names list={[["A", A, 0, -9], ["B", B, -13, 8], ["C", C, 13, 6], ["D", D, 13, -7], ["E", E, 13, 0], ["F", F, 6, 23], ["P", P, -11, 26]]} />
      <T p={[8, 26]} s="① チェバで" size={13} anchor="start" />
      <T p={[8, 45]} s="AF : FB ＝ 2 : 3" size={13} anchor="start" />
      <T p={[352, 26]} s="② メネラウスで" c={HOT} size={13} anchor="end" />
      <T p={[352, 45]} s="CP : PF ＝ 25 : 12" c={HOT} bold size={14} anchor="end" />
    </Fig>
  );
}
function H10() {
  const { A, C, D, P } = G10;
  const dn = (p: Pt): Pt => [p[0], p[1] + 282];
  const A2 = dn(A), B2 = dn(G10.B), C2 = dn(C), D2 = dn(D), P2 = dn(P);
  return (
    <Fig h={570} label="上の図：青い三角形 ADC を緑の直線 BPE が横切り、一周の比から AP 対 PD は 16 対 5。下の図：三角形 ABC のうち三角形 ADC は 4 分の 3、そのうち赤い三角形 APC は 21 分の 16" caption="△ABC →（3/4）→ △ADC →（16/21）→ △APC">
      <T p={[8, 24]} s="① 一周" anchor="start" size={14} bold />
      <LoopADC g={G10} n={["16", "5", "1", "4", "5", "4"]} names={["D", "E", "P"]} />
      <T p={[8, 300]} s="② 面積に乗りかえる" anchor="start" size={14} bold />
      <L a={A2} b={B2} />
      <L a={B2} b={D2} />
      <polygon points={poly(A2, D2, C2)} fill={FILL} stroke={ACC} strokeWidth="2.2" />
      <polygon points={poly(A2, P2, C2)} fill={HOT} fillOpacity="0.28" stroke={HOT} strokeWidth="2.2" />
      <Num a={A2} b={P2} o={15} s="16" c={HOT} t={0.7} />
      <Num a={P2} b={D2} o={12} s="5" c={HOT} />
      <Num a={B2} b={D2} o={13} s="1" />
      <Num a={D2} b={C2} o={13} s="3" />
      <Dots p={[P2, D2]} />
      <Names list={[["A", A2, 0, -8], ["B", B2, -12, 6], ["C", C2, 13, 6], ["D", D2, 0, 18], ["P", P2, -13, -2]]} />
      <T p={[190, 416]} s="△APC" c={HOT} bold size={14} />
      <Fr p={[318, 376]} n="4" d="7" c={HOT} bold />
      <T p={[294, 381]} s="△ABC の" c={HOT} size={13} anchor="end" />
      <T p={[330, 381]} s="倍" c={HOT} size={13} anchor="start" />
    </Fig>
  );
}

/* ---------- step8：同じ三角形を 2 本の直線が横切る ---------- */

/** k 倍・(dx, dy) ずらした step8 の点。D と H、E と K は比が近いので、辺を長くとる。 */
function two(k: number, dx: number, dy: number) {
  const f = (x: number, y: number): Pt => [dx + x * k, dy + y * k];
  const A = f(240, 170), B = f(0, 352), C = f(320, 352);
  const G: Pt = [A[0] + ((A[0] - C[0]) * 12) / 13, A[1] + ((A[1] - C[1]) * 12) / 13];
  return { A, B, C, G, D: div(A, B, 2, 5), E: div(B, C, 6, 5), H: div(A, B, 1, 3), K: div(B, C, 36, 25) };
}
function S8() {
  const { A, B, C, G, D, E, H, K } = two(1, 20, 24);
  return (
    <Fig h={432} label="三角形 ABC。AB 上の D は AD 対 DB が 2 対 5、BC 上の E は BE 対 EC が 6 対 5。直線 DE と辺 CA の延長の交点が G。AB 上の H は AH 対 HB が 1 対 3。直線 GH と辺 BC の交点が K。BK 対 KC は はてな" caption="直線 DE で G を、直線 GH で K を決めた">
      <Tri p={[A, B, C]} />
      <L a={A} b={G} c={MUTED} w={1.3} dash="5 4" />
      <L a={G} b={E} c={ACC} w={1.8} />
      <L a={G} b={K} c={CUT} w={1.8} />
      <Dots p={[D, E, G]} c={ACC} />
      <Dots p={[H, K]} c={CUT} />
      <Names list={[["A", A, 12, -2], ["B", B, -12, 6], ["C", C, 12, 6], ["G", G, 0, -9], ["D", D, -7, -11], ["H", H, 17, 12], ["E", E, -4, 19], ["K", K, 8, 19]]} />
      <T p={[10, 96]} s="AD : DB ＝ 2 : 5" c={ACC} size={14} anchor="start" />
      <T p={[10, 118]} s="BE : EC ＝ 6 : 5" c={ACC} size={14} anchor="start" />
      <T p={[10, 146]} s="AH : HB ＝ 1 : 3" c={CUT} size={14} anchor="start" />
      <Q p={[298, 96]} s="BK : KC" />
      <Q p={[298, 118]} s="＝ ?" />
    </Fig>
  );
}
function H8() {
  const g = two(0.66, 34, 14);
  const h = two(0.66, 34, 306);
  return (
    <Fig h={604} label="上の図：三角形 ABC を緑の直線 DEG が横切る一周。比は 2、5、6、5、CG が 25、GA が 12。下の図：同じ三角形を緑の直線 GHK が横切る一周。比は 1、3、BK が 36、KC が 25、CG が 25、GA が 12" caption="①で出した G を、②の一周で使う">
      <Tri p={[g.A, g.B, g.C]} on />
      <L a={g.A} b={g.G} c={MUTED} w={1.3} dash="5 4" />
      <Cut a={g.G} b={g.E} ea={6} eb={12} />
      <Go a={g.A} b={g.D} s="2" />
      <Go a={g.D} b={g.B} s="5" />
      <Go a={g.B} b={g.E} o={9} s="6" />
      <Go a={g.E} b={g.C} o={9} s="5" />
      <Go a={g.C} b={g.G} s="25" o={44} big />
      <Go a={g.G} b={g.A} s="12" o={-8} big />
      <Dots p={[g.D, g.E, g.G]} c={CUT} />
      <Names list={[["A", g.A, -5, 21], ["B", g.B, -12, 6], ["C", g.C, 13, 6], ["G", g.G, -14, 4], ["D", g.D, 12, 16], ["E", g.E, 12, -7]]} />
      <T p={[8, 28]} s="① 直線 DEG" anchor="start" size={14} bold />
      <T p={[352, 44]} s="CG : GA" c={HOT} bold size={15} anchor="end" />
      <T p={[352, 64]} s="＝ 25 : 12" c={HOT} bold size={15} anchor="end" />

      <Tri p={[h.A, h.B, h.C]} on />
      <L a={h.A} b={h.G} c={MUTED} w={1.3} dash="5 4" />
      <Cut a={h.G} b={h.K} ea={6} eb={12} />
      <Go a={h.A} b={h.H} s="1" />
      <Go a={h.H} b={h.B} s="3" />
      <Go a={h.B} b={h.K} o={9} s="36" big />
      <Go a={h.K} b={h.C} o={9} s="25" big />
      <Go a={h.C} b={h.G} s="25" o={44} />
      <Go a={h.G} b={h.A} s="12" o={-8} />
      <Dots p={[h.H, h.K, h.G]} c={CUT} />
      <Names list={[["A", h.A, -5, 21], ["B", h.B, -12, 6], ["C", h.C, 13, 6], ["G", h.G, -14, 4], ["H", h.H, 14, 17], ["K", h.K, 12, -7]]} />
      <T p={[8, 320]} s="② 直線 GHK" anchor="start" size={14} bold />
      <T p={[352, 336]} s="BK : KC" c={HOT} bold size={15} anchor="end" />
      <T p={[352, 356]} s="＝ 36 : 25" c={HOT} bold size={15} anchor="end" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_geo_menelaus_01_1>>": S1,
  "<<HGS_geo_menelaus_01_2>>": S2,
  "<<HGS_geo_menelaus_01_3>>": S3,
  "<<HGS_geo_menelaus_01_4>>": S4,
  "<<HGS_geo_menelaus_01_5>>": S5,
  "<<HGS_geo_menelaus_01_6>>": S6,
  "<<HGS_geo_menelaus_01_7>>": S7,
  "<<HGS_geo_menelaus_01_8>>": S8,
  "<<HGS_geo_menelaus_01_9>>": S9,
  "<<HGS_geo_menelaus_01_10>>": S10,
  "<<HGH_geo_menelaus_01_1>>": H1,
  "<<HGH_geo_menelaus_01_2>>": H2,
  "<<HGH_geo_menelaus_01_3>>": H3,
  "<<HGH_geo_menelaus_01_4>>": H4,
  "<<HGH_geo_menelaus_01_5>>": H5,
  "<<HGH_geo_menelaus_01_6>>": H6,
  "<<HGH_geo_menelaus_01_7>>": H7,
  "<<HGH_geo_menelaus_01_8>>": H8,
  "<<HGH_geo_menelaus_01_9>>": H9,
  "<<HGH_geo_menelaus_01_10>>": H10,
};
