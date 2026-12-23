/**
 * 中学幾何 系列39「相似な図形と相似条件」の、問題の図（<<MGS_39_n>>）とヒント3の図（<<MGH_39_n>>）。2026-12-23。
 * 隠れた相似のヒント3の図は、上に問題の図、下に「重なっている 2 つの三角形を抜き出し、同じ向きにそろえた図」を置く。
 * 対応する辺は同じ色（求める辺をふくむ組が赤）。座標は 3 辺の長さから計算する。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { HOTFILL, Names, at, by, on } from "./middle37";

const deg = (y: number, x: number) => (Math.atan2(y, x) * 180) / Math.PI;
/** 線分 ab を、進む向きの左へ d だけ平行にずらす。 */
const shift = (a: Pt, b: Pt, d: number): [Pt, Pt] => {
  const u = unit(a, b);
  return [by(a, u[1] * d, -u[0] * d), by(b, u[1] * d, -u[0] * d)];
};
/** 線分 ab の外（左へ d）に置く寸法線。 */
const Side = ({ a, b, d }: { a: Pt; b: Pt; d: number }) => {
  const [p, q] = shift(a, b, d);
  return <Dim a={p} b={q} />;
};
/** 線分 ab にそって、f の位置に目もり。 */
const Mark = ({ a, b, f, c = HOT }: { a: Pt; b: Pt; f: number; c?: string }) => {
  const u = unit(a, b);
  const m = on(a, b, f);
  return <L a={by(m, -u[1] * 5, u[0] * 5)} b={by(m, u[1] * 5, -u[0] * 5)} c={c} w={1.8} />;
};

type Edge = { c: string; s?: string; bold?: boolean };
/** 左の頂点 (0,0)・右の頂点 (w,0)・上の頂点 top の三角形。sides＝［左の辺・右の辺・下の辺］。marks＝角の印の数［左・上・右］（9 は直角）。 */
function Tri({ o, u, w, top, names, sides, marks, fill }: { o: Pt; u: number; w: number; top: Pt; names: [string, string, string]; sides: [Edge, Edge, Edge]; marks: [number, number, number]; fill: string }) {
  const l = o, r = by(o, w * u, 0), t = by(o, top[0] * u, -top[1] * u);
  const al = deg(top[1], top[0]), ar = deg(top[1], w - top[0]);
  const ends: [Pt, number, number][] = [[l, 0, al], [t, 180 + al, 360 - ar], [r, 180 - ar, 180]];
  const edges: [Pt, Pt][] = [[l, t], [t, r], [l, r]];
  const right = w - top[0] < 0.01;
  return (
    <g>
      <polygon points={poly(l, t, r)} fill={fill} />
      {edges.map(([a, b], i) => <L key={i} a={a} b={b} c={sides[i].c} w={sides[i].c === INK ? 1.6 : 2.8} />)}
      {ends.map(([v, a1, a2], i) =>
        marks[i] === 9 ? (
          <Sq key={i} v={v} p={i === 0 ? r : l} q={i === 1 ? r : t} />
        ) : (
          Array.from({ length: marks[i] }, (_, k) => <Arc key={`${i}-${k}`} o={v} r={14 + 4 * k} a1={a1} a2={a2} />)
        ),
      )}
      {sides[0].s && <T p={by(on(l, t), -8, 0)} s={sides[0].s} c={sides[0].c} size={13} bold={sides[0].bold} anchor="end" />}
      {sides[1].s && <T p={by(on(t, r), 8, right ? 4 : -2)} s={sides[1].s} c={sides[1].c} size={13} bold={sides[1].bold} anchor="start" />}
      {sides[2].s && <T p={by(on(l, r), 0, 18)} s={sides[2].s} c={sides[2].c} size={13} bold={sides[2].bold} />}
      <Names size={13} v={[[l, names[0], -9, 12], [t, names[1], 0, -7], [r, names[2], 9, 12]]} />
    </g>
  );
}

/* ---------- step1〜3：AB 6・∠B 48°・BC 8（cm）の三角形と、その 5/2 倍 ---------- */

const UP = 10;
const pair = (k: number, x: number) => {
  const B: Pt = [x, 152];
  return { A: pol(B, 6 * k * UP, 48), B, C: by(B, 8 * k * UP, 0) };
};
const SM = pair(1, 24), BG = pair(2.5, 140);
const PairBase = () => (
  <g>
    <polygon points={poly(SM.A, SM.B, SM.C)} fill="none" stroke={INK} strokeWidth="1.6" />
    <polygon points={poly(BG.A, BG.B, BG.C)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
    <Names v={[[SM.A, "A", 0, -8], [SM.B, "B", -8, 15], [SM.C, "C", 8, 15], [BG.A, "D", 0, -8], [BG.B, "E", -8, 15], [BG.C, "F", 8, 15]]} />
  </g>
);
const sLab = by(on(SM.A, SM.B), -9, 0);
const bLab = by(on(BG.A, BG.B), -14, -4);

function H1() {
  return (
    <Fig h={202} label="三角形 ABC と、相似比 2 対 5 の三角形 DEF。AB は 3 センチメートルの目もり 2 つ分で 6 センチメートル、DE は 5 つ分で 15 センチメートル" caption="赤い 1 目もりは 3 cm。AB は 2 つ分、DE は 5 つ分">
      <PairBase />
      <L a={SM.B} b={SM.A} c={HOT} w={3} />
      <L a={BG.B} b={BG.A} c={HOT} w={3} />
      <Mark a={SM.B} b={SM.A} f={0.5} />
      {[0.2, 0.4, 0.6, 0.8].map((f) => <Mark key={f} a={BG.B} b={BG.A} f={f} />)}
      <T p={by(sLab, 3, -6)} s="6 cm" size={13} anchor="end" />
      <T p={bLab} s="15 cm" c={HOT} size={15} bold anchor="end" />
    </Fig>
  );
}
function M2() {
  return (
    <Fig h={202} label="三角形 ABC と、相似な三角形 DEF。相似比は 2 対 5。角 B は 48 度。角 E は はてな" caption="△ABC ∽ △DEF、相似比は 2：5。∠E は？">
      <PairBase />
      <Arc o={SM.B} r={17} a1={0} a2={48} />
      <T p={at(SM.B, 32, 19)} s="48°" size={12} />
      <Arc o={BG.B} r={24} a1={0} a2={48} c={ACC} />
      <Q p={at(BG.B, 38, 24)} />
    </Fig>
  );
}
function H2() {
  const { A, C } = pair(1, 140);
  return (
    <Fig h={202} label="三角形 ABC と、相似比 2 対 5 の三角形 DEF。ABC を角 E のところに重ねると、角 B と角 E はぴったり重なる。どちらも 48 度" caption="△ABC を E の角に重ねても、開きは同じ 48°">
      <PairBase />
      <polygon points={poly(BG.B, A, C)} fill={HOTFILL} stroke={HOT} strokeWidth="2" strokeDasharray="5 3" />
      <Arc o={SM.B} r={14} a1={0} a2={48} c={HOT} w={1.8} />
      <Arc o={BG.B} r={14} a1={0} a2={48} c={HOT} w={1.8} />
      <T p={at(SM.B, 34, 19)} s="48°" c={HOT} size={12} bold />
      <T p={at(BG.B, 35, 20)} s="48°" c={HOT} size={13} bold />
    </Fig>
  );
}
function M3() {
  return (
    <Fig h={202} label="三角形 ABC と、相似な三角形 DEF。AB は 6 センチメートル、DE は 15 センチメートル。DE が AB の何倍かは はてな" caption="△ABC ∽ △DEF。DE は AB の何倍？">
      <PairBase />
      <L a={SM.B} b={SM.A} w={3} />
      <L a={BG.B} b={BG.A} c={ACC} w={3} />
      <T p={by(sLab, 3, -6)} s="6 cm" size={13} anchor="end" />
      <T p={bLab} s="15 cm" size={13} anchor="end" />
    </Fig>
  );
}
function H3() {
  const g = (f: number) => by(on(BG.B, BG.A, f), 9, 9);
  return (
    <Fig h={202} label="三角形 ABC と、相似な三角形 DEF。15 センチメートルの DE の上に 6 センチメートルの AB をならべると、2 つ分と半分になる。5/2 倍" caption="DE は、AB の 2 つ分と半分。だから 5/2 倍">
      <PairBase />
      <L a={SM.B} b={SM.A} c={HOT} w={3} />
      <L a={BG.B} b={BG.A} c={HOT} w={3} />
      <Mark a={BG.B} b={BG.A} f={0.4} /><Mark a={BG.B} b={BG.A} f={0.8} />
      <T p={g(0.2)} s="6" c={HOT} size={13} bold anchor="start" />
      <T p={g(0.6)} s="6" c={HOT} size={13} bold anchor="start" />
      <T p={by(on(BG.B, BG.A, 0.9), 5, 13)} s="3" c={HOT} size={13} bold anchor="start" />
      <T p={by(sLab, 3, -6)} s="6 cm" size={13} anchor="end" />
      <T p={bLab} s="15 cm" size={13} anchor="end" />
    </Fig>
  );
}

/* ---------- step4：∠A＝90°・AB 6・BC 10。H は B から 18/5 ---------- */

function H4() {
  const u = 22;
  const B: Pt = [62, 128], C = by(B, 10 * u, 0), A = by(B, 3.6 * u, -4.8 * u), H = by(B, 3.6 * u, 0);
  return (
    <Fig h={304} label="直角三角形 ABC と垂線 AH。下に、三角形 ABC と三角形 HBA を同じ向きにそろえてならべた。AB と HB が対応して 6 と 5 分の 18、BC と BA が対応して 10 と 6" caption="裏返して向きをそろえた。同じ色の辺が対応する">
      <Fillp p={[A, B, H]} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={A} b={H} c={ACC} w={1.6} />
      <Sq v={A} p={B} q={C} /><Sq v={H} p={C} q={A} />
      <Arc o={B} r={16} a1={0} a2={deg(4.8, 3.6)} />
      <T p={by(on(A, B), -8, 0)} s="6 cm" size={13} anchor="end" />
      <T p={by(on(B, C), 26, 18)} s="10 cm" size={13} />
      <Names v={[[A, "A", 0, -8], [B, "B", -10, 8], [C, "C", 11, 8], [H, "H", 0, 17]]} />
      <Tri o={[48, 250]} u={14.5} w={10} top={[3.6, 4.8]} names={["B", "A", "C"]} marks={[1, 9, 0]} fill="none"
        sides={[{ c: HOT, s: "6 cm" }, { c: INK }, { c: ACC, s: "10 cm" }]} />
      <Tri o={[254, 250]} u={14.5} w={6} top={[2.16, 2.88]} names={["B", "H", "A"]} marks={[1, 9, 0]} fill={FILL}
        sides={[{ c: HOT, s: "18/5 cm", bold: true }, { c: INK }, { c: ACC, s: "6 cm" }]} />
    </Fig>
  );
}
/** 塗りだけの多角形。 */
function Fillp({ p, c = FILL }: { p: Pt[]; c?: string }) {
  return <polygon points={poly(...p)} fill={c} />;
}

/* ---------- step5：AB 10・AC 8・BC 12（cos A＝1/8）。AD 4・AE 5 ---------- */

const T5: Pt = [1, Math.sqrt(63)];
const five = (o: Pt, u: number) => {
  const C = by(o, T5[0] * u, -T5[1] * u);
  return { A: o, B: by(o, 10 * u, 0), C, D: by(o, 4 * u, 0), E: on(o, C, 5 / 8) };
};
function Five({ o, u }: { o: Pt; u: number }) {
  const { A, B, C, D, E } = five(o, u);
  return (
    <g>
      <Fillp p={[A, D, E]} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={D} b={E} c={ACC} w={2} />
      <T p={by(on(A, E), -9, 5)} s="5 cm" size={13} anchor="end" />
      <Side a={A} b={C} d={48} />
      <T p={by(shift(A, C, 54)[0], u * 0.6, -u * 4.4)} s="8 cm" size={13} anchor="end" />
      <T p={by(on(A, D), 0, 18)} s="4 cm" size={13} />
      <Side a={B} b={A} d={28} />
      <T p={by(on(A, B), 0, 44)} s="10 cm" size={13} />
      <T p={by(on(B, C), 9, -2)} s="12 cm" size={13} anchor="start" />
      <Names v={[[A, "A", -9, 13], [B, "B", 11, 8], [C, "C", 0, -8], [D, "D", 0, 18], [E, "E", -8, -6]]} />
    </g>
  );
}
function M5() {
  const u = 19;
  const { D, E } = five([106, 184], u);
  return (
    <Fig h={264} label="三角形 ABC。辺 AB は 10 センチメートルで、その上の点 D は A から 4 センチメートル。辺 AC は 8 センチメートルで、その上の点 E は A から 5 センチメートル。BC は 12 センチメートル。DE の長さは はてな" caption="D は AB 上、E は AC 上の点。DE の長さは？">
      <Five o={[106, 184]} u={u} />
      <Q p={by(on(D, E), 26, 2)} s="? cm" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={356} label="三角形 ABC と、その中の三角形 ADE。下に、三角形 ACB と三角形 ADE を同じ向きにそろえてならべた。AC 8 と AD 4、AB 10 と AE 5、CB 12 と DE 6 が対応し、比はどれも 2 対 1" caption="裏返して向きをそろえると、どの辺もちょうど半分">
      <Five o={[116, 136]} u={14.5} />
      <Tri o={[62, 306]} u={12} w={10} top={T5} names={["A", "C", "B"]} marks={[1, 0, 0]} fill="none"
        sides={[{ c: ACC, s: "8 cm" }, { c: HOT, s: "12 cm" }, { c: INK, s: "10 cm" }]} />
      <Tri o={[256, 306]} u={12} w={5} top={[T5[0] / 2, T5[1] / 2]} names={["A", "D", "E"]} marks={[1, 0, 0]} fill={FILL}
        sides={[{ c: ACC, s: "4 cm" }, { c: HOT, s: "6 cm", bold: true }, { c: INK, s: "5 cm" }]} />
    </Fig>
  );
}

/* ---------- step6：3 辺 4・6・7 と、その 5/2 倍 ---------- */

const T6: Pt = [29 / 14, Math.sqrt(16 - (29 / 14) ** 2)];
const T6b: Pt = [T6[0] * 2.5, T6[1] * 2.5];
const no: [string, string, string] = ["", "", ""];
function M6() {
  return (
    <Fig h={204} label="3 辺が 4 センチメートル、6 センチメートル、7 センチメートルの三角形と、それに相似な大きい三角形。大きい方のいちばん短い辺は 10 センチメートル、いちばん長い辺は はてな" caption="2 つは相似。いちばん長い辺は？">
      <Tri o={[44, 152]} u={11} w={7} top={T6} names={no} marks={[0, 0, 0]} fill="none" sides={[{ c: INK, s: "4 cm" }, { c: INK, s: "6 cm" }, { c: INK, s: "7 cm" }]} />
      <polygon points={poly([160, 152], [160 + 17.5 * 11, 152], [160 + T6b[0] * 11, 152 - T6b[1] * 11])} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <T p={[180, 100]} s="10 cm" size={13} anchor="end" />
      <Q p={[160 + 8.75 * 11, 172]} s="? cm" />
    </Fig>
  );
}
function H6() {
  return (
    <Fig h={204} label="3 辺が 4、6、7 センチメートルの三角形と、相似な三角形。4 と 10、6 と 15、7 と 2 分の 35 が対応し、どれも 5/2 倍" caption="短い順に対応する。どの辺も 5/2 倍">
      <Tri o={[44, 152]} u={11} w={7} top={T6} names={no} marks={[0, 0, 0]} fill="none" sides={[{ c: ACC, s: "4 cm" }, { c: INK, s: "6 cm" }, { c: HOT, s: "7 cm" }]} />
      <Tri o={[160, 152]} u={11} w={17.5} top={T6b} names={no} marks={[0, 0, 0]} fill={FILL} sides={[{ c: ACC, s: "10 cm" }, { c: INK, s: "15 cm" }, { c: HOT, s: "35/2 cm", bold: true }]} />
    </Fig>
  );
}

/* ---------- step7・8：辺 AC 上の D、∠ABD＝∠C ---------- */

/** AB＝b、AC＝c、BC＝a のときの B の位置（A が原点、AC が横）。 */
const apex = (b: number, c: number, a: number): Pt => {
  const x = (b * b + c * c - a * a) / (2 * c);
  return [x, Math.sqrt(b * b - x * x)];
};
/** 書かれていない BC は、step7 は 15 cm、step8 は 16 cm として作図。 */
const T7 = apex(12, 18, 15), T8 = apex(10, 20, 16);
function Inside({ o, u, top, ac, ad, ab }: { o: Pt; u: number; top: Pt; ac: number; ad: number; ab?: string }) {
  const B = by(o, top[0] * u, -top[1] * u), C = by(o, ac * u, 0), D = by(o, ad * u, 0);
  const a = deg(top[1], top[0]), c = deg(top[1], ac - top[0]), d = deg(top[1], ad - top[0]);
  return (
    <g>
      <Fillp p={[o, B, D]} />
      <polygon points={poly(o, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={B} b={D} c={ACC} w={2} />
      {[20, 24].map((r) => <Arc key={r} o={B} r={r} a1={180 + a} a2={360 - d} />)}
      {[24, 28].map((r) => <Arc key={r} o={C} r={r} a1={180 - c} a2={180} />)}
      {ab && <T p={by(on(o, B), -8, 0)} s={ab} size={13} anchor="end" />}
      <Dot p={D} />
      <Names v={[[o, "A", -10, 8], [B, "B", 0, -8], [C, "C", 11, 8], [D, "D", 0, 19]]} />
    </g>
  );
}
function M7() {
  const o: Pt = [54, 186], u = 14.5;
  return (
    <Fig h={262} label="三角形 ABC。辺 AC の上に点 D があり、角 ABD と角 C が等しい。AB は 12 センチメートル、AC は 18 センチメートル。AD の長さは はてな" caption="2 本の弧の角は等しい（∠ABD＝∠C）。AD は？">
      <Inside o={o} u={u} top={T7} ac={18} ad={8} ab="12 cm" />
      <Q p={by(o, 4 * u, 20)} s="? cm" />
      <Dim a={by(o, 0, 30)} b={by(o, 18 * u, 30)} />
      <T p={by(o, 9 * u, 46)} s="18 cm" size={13} />
    </Fig>
  );
}
function H7() {
  const o: Pt = [66, 134], u = 11.5;
  return (
    <Fig h={326} label="三角形 ABC と、辺 AC 上の D でできる三角形 ABD。下に、三角形 ACB と三角形 ABD を同じ向きにそろえてならべた。AB 12 と AD 8、AC 18 と AB 12 が対応する" caption="裏返して向きをそろえた。12：18＝AD：12">
      <Inside o={o} u={u} top={T7} ac={18} ad={8} ab="12 cm" />
      <Dim a={by(o, 0, 28)} b={by(o, 18 * u, 28)} />
      <T p={by(o, 9 * u + 30, 44)} s="18 cm" size={13} />
      <Tri o={[46, 274]} u={8} w={18} top={T7} names={["A", "B", "C"]} marks={[1, 0, 2]} fill="none"
        sides={[{ c: HOT, s: "12 cm" }, { c: INK }, { c: ACC, s: "18 cm" }]} />
      <Tri o={[240, 274]} u={8} w={12} top={[T7[0] * (2 / 3), T7[1] * (2 / 3)]} names={["A", "D", "B"]} marks={[1, 0, 2]} fill={FILL}
        sides={[{ c: HOT, s: "8 cm", bold: true }, { c: INK }, { c: ACC, s: "12 cm" }]} />
    </Fig>
  );
}
function M8() {
  const o: Pt = [54, 146], u = 13.5;
  return (
    <Fig h={208} label="三角形 ABC。辺 AC の上に点 D があり、角 ABD と角 C が等しい。AD は 5 センチメートル、DC は 15 センチメートル。AB の長さは はてな" caption="2 本の弧の角は等しい（∠ABD＝∠C）。AB は？">
      <Inside o={o} u={u} top={T8} ac={20} ad={5} />
      <Q p={by(on(o, by(o, T8[0] * u, -T8[1] * u)), -22, -4)} s="? cm" />
      <T p={by(o, 2.5 * u, 19)} s="5 cm" size={13} />
      <T p={by(o, 12.5 * u, 19)} s="15 cm" size={13} />
    </Fig>
  );
}
function H8() {
  const o: Pt = [58, 122], u = 12;
  return (
    <Fig h={286} label="三角形 ABC と、辺 AC 上の D でできる三角形 ABD。下に、三角形 ACB と三角形 ABD を同じ向きにそろえてならべた。AB と AD の 5、AC の 20 と AB が対応する。AB は 10 センチメートル" caption="AB は両方の三角形にある。AB：20＝5：AB">
      <Inside o={o} u={u} top={T8} ac={20} ad={5} />
      <T p={by(o, 2.5 * u, 19)} s="5 cm" size={13} />
      <T p={by(o, 12.5 * u, 19)} s="15 cm" size={13} />
      <Tri o={[50, 236]} u={8.2} w={20} top={T8} names={["A", "B", "C"]} marks={[1, 0, 2]} fill="none"
        sides={[{ c: HOT, s: "10 cm", bold: true }, { c: INK }, { c: ACC, s: "20 cm" }]} />
      <Tri o={[258, 236]} u={8.2} w={10} top={[T8[0] / 2, T8[1] / 2]} names={["A", "D", "B"]} marks={[1, 0, 2]} fill={FILL}
        sides={[{ c: HOT, s: "5 cm" }, { c: INK }, { c: ACC, s: "10 cm", bold: true }]} />
    </Fig>
  );
}

/* ---------- step9：O を中心に 3 倍。OA 4 cm（1 cm＝20.5） ---------- */

const O9: Pt = [26, 176];
const S9 = ([["A", 4, 33], ["B", 3, 5], ["C", 5, 9]] as [string, number, number][]).map(([s, r, a]) => ({ s, p: pol(O9, r * 20.5, a), q: pol(O9, r * 61.5, a) }));
function Center({ hint }: { hint: boolean }) {
  const [A, B, C] = S9;
  return (
    <g>
      {S9.map(({ s, q }) => <L key={s} a={O9} b={q} c={MUTED} w={1.1} dash="4 3" />)}
      <polygon points={poly(A.p, B.p, C.p)} fill="none" stroke={INK} strokeWidth="1.8" />
      <polygon points={poly(A.q, B.q, C.q)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <L a={O9} b={A.p} w={2.4} />
      <L a={A.p} b={A.q} c={hint ? HOT : ACC} w={hint ? 3 : 2} />
      <Dot p={O9} />
      <Names v={[[O9, "O", -9, 15], [A.p, "A", -5, -10], [B.p, "B", 0, 17], [C.p, "C", 7, -8], [A.q, "A′", 6, -9], [B.q, "B′", 0, 18], [C.q, "C′", 8, 18]]} />
    </g>
  );
}
function M9() {
  const [A] = S9;
  return (
    <Fig h={218} label="点 O を中心に、三角形 ABC を 3 倍に拡大した三角形 A プライム B プライム C プライム。OA は 4 センチメートル。A から A プライムまでの長さは はてな" caption="O を中心に 3 倍に拡大した。AA′ の長さは？">
      <Center hint={false} />
      <T p={by(on(O9, A.p), -6, -6)} s="4 cm" size={13} anchor="end" />
      <Q p={by(on(A.p, A.q), -10, -8)} s="? cm" />
    </Fig>
  );
}
function H9() {
  const [A] = S9;
  const [p, q] = shift(O9, A.q, 34);
  return (
    <Fig h={218} label="点 O を中心に 3 倍に拡大した図。OA は 4 センチメートル、OA プライムは OA の 3 つ分で 12 センチメートル。AA プライムは 2 つ分で 8 センチメートル" caption="OA′ は 4 cm の 3 つ分。AA′ はそのうちの 2 つ分">
      <Center hint />
      <Mark a={O9} b={A.q} f={1 / 3} c={INK} />
      <Mark a={O9} b={A.q} f={2 / 3} />
      <T p={by(on(O9, A.p), -3, -7)} s="4 cm" size={13} anchor="end" />
      <T p={by(on(A.p, A.q), 6, 20)} s="8 cm" c={HOT} size={15} bold anchor="start" />
      <Dim a={p} b={q} />
      <T p={by(on(p, q), -6, -6)} s="12 cm" size={13} anchor="end" />
    </Fig>
  );
}

/* ---------- step10：∠C＝90°・AH 4・HB 9・CH 6 ---------- */

function H10() {
  const u = 22;
  const A: Pt = [36, 158], H = by(A, 4 * u, 0), B = by(A, 13 * u, 0), C = by(H, 0, -6 * u);
  const a = deg(6, 4);
  return (
    <Fig h={352} label="直角三角形 ABC と垂線 CH。下に、三角形 ACH と三角形 CBH を同じ向きにそろえてならべた。AH 4 と CH、CH と BH 9 が対応する。CH は 6 センチメートル" caption="回して向きをそろえた。4：CH＝CH：9">
      <Fillp p={[A, H, C]} /><Fillp p={[H, B, C]} c={HOTFILL} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={C} b={H} c={INK} w={2.2} />
      <Sq v={C} p={A} q={B} /><Sq v={H} p={B} q={C} />
      <Arc o={A} r={16} a1={0} a2={a} />
      <Arc o={C} r={26} a1={270} a2={270 + a} />
      <T p={by(on(A, H), 0, 18)} s="4 cm" size={13} />
      <T p={by(on(H, B), 0, 18)} s="9 cm" size={13} />
      <Names v={[[A, "A", -8, 14], [B, "B", 8, 14], [C, "C", 0, -8], [H, "H", 0, 18]]} />
      <Tri o={[62, 302]} u={11} w={4} top={[4, 6]} names={["A", "C", "H"]} marks={[1, 0, 9]} fill={FILL}
        sides={[{ c: INK }, { c: ACC, s: "6 cm" }, { c: HOT, s: "4 cm" }]} />
      <Tri o={[212, 302]} u={11} w={6} top={[6, 9]} names={["C", "B", "H"]} marks={[1, 0, 9]} fill={HOTFILL}
        sides={[{ c: INK }, { c: ACC, s: "9 cm" }, { c: HOT, s: "6 cm", bold: true }]} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_39_2>>": M2,
  "<<MGS_39_3>>": M3,
  "<<MGS_39_5>>": M5,
  "<<MGS_39_6>>": M6,
  "<<MGS_39_7>>": M7,
  "<<MGS_39_8>>": M8,
  "<<MGS_39_9>>": M9,
  "<<MGH_39_1>>": H1,
  "<<MGH_39_2>>": H2,
  "<<MGH_39_3>>": H3,
  "<<MGH_39_4>>": H4,
  "<<MGH_39_5>>": H5,
  "<<MGH_39_6>>": H6,
  "<<MGH_39_7>>": H7,
  "<<MGH_39_8>>": H8,
  "<<MGH_39_9>>": H9,
  "<<MGH_39_10>>": H10,
};
