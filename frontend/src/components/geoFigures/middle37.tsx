/**
 * 中学幾何 系列37「平行四辺形と特別な四角形」の、問題の図（<<MGS_37_n>>）とヒント3の図（<<MGH_37_n>>）。2026-12-23。
 * 問題の図には与えられた条件だけを書き、求める値は「?」。ヒント3の図は同じ形に「見つけたこと」を赤（HOT）でかき足す。
 * 座標は問題の値から計算する。下の小さな部品は系列38・39 の図でも使う。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, foot, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** ヒント3で「見つけた図形」の塗り。 */
export const HOTFILL = "color-mix(in oklch, #d9534f 16%, transparent)";
/** 線分 ab を f : 1−f に分ける点。 */
export const on = (a: Pt, b: Pt, f = 0.5): Pt => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
/** 点 p から (dx, dy) ずらした位置。 */
export const by = (p: Pt, dx: number, dy: number): Pt => [p[0] + dx, p[1] + dy];
/** 角の中に置く文字の位置（中心 c から向き a に r）。 */
export const at = (c: Pt, r: number, a: number): Pt => by(pol(c, r, a), 0, 4.5);

/** 等しい長さの印を n 本（位置 f）。 */
export function Ticks({ a, b, n = 1, c = INK, f = 0.5 }: { a: Pt; b: Pt; n?: number; c?: string; f?: number }) {
  const u = unit(a, b);
  const m = on(a, b, f);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const q = by(m, u[0] * (i - (n - 1) / 2) * 4.5, u[1] * (i - (n - 1) / 2) * 4.5);
        return <L key={i} a={by(q, -u[1] * 5, u[0] * 5)} b={by(q, u[1] * 5, -u[0] * 5)} c={c} w={1.6} />;
      })}
    </g>
  );
}
/** 平行の印（a→b の向きの矢じり）を n 個（位置 f）。 */
export function Par({ a, b, n = 1, c = INK, f = 0.5 }: { a: Pt; b: Pt; n?: number; c?: string; f?: number }) {
  const u = unit(a, b);
  const m = on(a, b, f);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const q = by(m, u[0] * (i - (n - 1) / 2) * 6, u[1] * (i - (n - 1) / 2) * 6);
        const p1: Pt = [q[0] - u[0] * 3 - u[1] * 5, q[1] - u[1] * 3 + u[0] * 5];
        const p2: Pt = [q[0] - u[0] * 3 + u[1] * 5, q[1] - u[1] * 3 - u[0] * 5];
        return <polyline key={i} points={poly(p1, by(q, u[0] * 4, u[1] * 4), p2)} fill="none" stroke={c} strokeWidth="1.5" />;
      })}
    </g>
  );
}
/** 頂点の名前。[点, 文字, dx, dy] の並び。 */
export function Names({ v, size = 14 }: { v: [Pt, string, number, number][]; size?: number }) {
  return (
    <g>
      {v.map(([p, s, dx, dy]) => (
        <T key={s} p={by(p, dx, dy)} s={s} size={size} />
      ))}
    </g>
  );
}

/** 左下 B・横の長さ w・斜めの辺 s・∠B＝g° の平行四辺形 ABCD。 */
const para = (B: Pt, w: number, s: number, g: number) => {
  const A = pol(B, s, g);
  return { A, B, C: by(B, w, 0), D: by(A, w, 0) };
};
const corner = (A: Pt, B: Pt, C: Pt, D: Pt) => (
  <Names v={[[A, "A", -8, -8], [B, "B", -11, 13], [C, "C", 11, 13], [D, "D", 10, -6]]} />
);

function H1() {
  const { A, B, C, D } = para([70, 180], 220, 115, 62);
  const E = pol(A, 48, 62);
  return (
    <Fig h={230} label="平行四辺形 ABCD。辺 BA を A の先の E までのばした。角 EAD と角 B は同位角でどちらも 62 度。角 A は 118 度" caption="赤い 2 つの角は同位角。118° と合わせて一直線">
      <polygon points={poly(A, B, C, D)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <Par a={A} b={D} />
      <Par a={B} b={C} />
      <L a={A} b={E} c={HOT} w={1.8} dash="5 4" />
      <Arc o={A} r={20} a1={242} a2={360} />
      <T p={at(A, 40, 302)} s="118°" size={13} />
      <Arc o={A} r={24} a1={0} a2={62} c={HOT} w={2} />
      <Arc o={B} r={24} a1={0} a2={62} c={HOT} w={2} />
      <T p={at(A, 43, 30)} s="62°" c={HOT} size={13} />
      <T p={at(B, 44, 30)} s="62°" c={HOT} bold />
      <Names v={[[A, "A", -12, 2], [B, "B", -11, 13], [C, "C", 11, 13], [D, "D", 10, -6], [E, "E", 11, 2]]} />
    </Fig>
  );
}

const S2 = para([62, 176], 200, 140, 65);
function M2() {
  const { A, B, C, D } = S2;
  return (
    <Fig h={228} label="平行四辺形 ABCD。辺 AB は 7 センチメートル、辺 BC は 10 センチメートル。周の長さは はてな" caption="AD∥BC、AB∥DC。ひとまわりの長さは？">
      <polygon points={poly(A, B, C, D)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <Par a={A} b={D} />
      <Par a={B} b={C} />
      <Par a={B} b={A} n={2} />
      <Par a={C} b={D} n={2} />
      <T p={by(on(A, B), -10, 2)} s="7 cm" size={13} anchor="end" />
      <T p={by(on(B, C), 0, 20)} s="10 cm" size={13} />
      {corner(A, B, C, D)}
    </Fig>
  );
}
function H2() {
  const { A, B, C, D } = S2;
  const e = (Math.atan2(C[1] - A[1], C[0] - A[0]) * 180) / Math.PI;
  return (
    <Fig h={228} label="平行四辺形 ABCD を対角線 AC で切った図。三角形 ABC と三角形 CDA が合同なので、CD は AB と同じ 7 センチメートル、DA は BC と同じ 10 センチメートル" caption="△ABC と △CDA が合同。だから向かい合う辺は等しい">
      <polygon points={poly(A, B, C)} fill={FILL} />
      <L a={A} b={B} w={2} />
      <L a={B} b={C} w={2} />
      <L a={A} b={C} c={ACC} w={1.8} />
      <L a={C} b={D} c={HOT} w={2.8} />
      <L a={D} b={A} c={HOT} w={2.8} />
      <Arc o={A} r={26} a1={245} a2={360 - e} c={ACC} w={1.8} />
      <Arc o={C} r={26} a1={65} a2={180 - e} c={ACC} w={1.8} />
      <Arc o={A} r={34} a1={360 - e} a2={360} c={ACC} />
      <Arc o={A} r={38} a1={360 - e} a2={360} c={ACC} />
      <Arc o={C} r={34} a1={180 - e} a2={180} c={ACC} />
      <Arc o={C} r={38} a1={180 - e} a2={180} c={ACC} />
      <T p={by(on(A, B), -10, 2)} s="7 cm" size={13} anchor="end" />
      <T p={by(on(B, C), 0, 20)} s="10 cm" size={13} />
      <T p={by(on(C, D), 11, 8)} s="7 cm" c={HOT} anchor="start" bold />
      <T p={by(on(A, D), 0, -9)} s="10 cm" c={HOT} bold />
      {corner(A, B, C, D)}
    </Fig>
  );
}

/** step3：OA＝7・OB＝5・AB＝8 から cos∠AOB＝1/7、BC²＝84、cos B＝(64＋84−196)/(2・8・√84)。 */
const S3 = (() => {
  const u = 20;
  const bc = Math.sqrt(84);
  const g = (Math.acos((64 + 84 - 196) / (16 * bc)) * 180) / Math.PI;
  const p = para([96, 188], bc * u, 8 * u, g);
  return { ...p, O: on(p.A, p.C) };
})();
function M3() {
  const { A, B, C, D, O } = S3;
  return (
    <Fig h={234} label="平行四辺形 ABCD。対角線 AC は 14 センチメートル、BD は 10 センチメートル、交点が O。辺 AB は 8 センチメートル。三角形 OAB のまわりの長さは はてな" caption="色のついた △OAB の、まわりの長さは？">
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={A} b={C} />
      <L a={B} b={D} />
      <polygon points={poly(O, A, B)} fill={FILL} stroke={ACC} strokeWidth="2.4" />
      <Dot p={O} />
      <T p={by(on(A, B), -9, 6)} s="8 cm" size={13} anchor="end" />
      <T p={[262, 58]} s="AC＝14 cm" size={13} anchor="start" />
      <T p={[262, 80]} s="BD＝10 cm" size={13} anchor="start" />
      <T p={by(O, 16, 5)} s="O" />
      {corner(A, B, C, D)}
    </Fig>
  );
}
function H3() {
  const { A, B, C, D, O } = S3;
  return (
    <Fig h={234} label="平行四辺形 ABCD の対角線が O で交わる。OA と OC は 7 センチメートルずつ、OB と OD は 5 センチメートルずつ。AB は 8 センチメートル" caption="対角線は、それぞれのまん中で交わる。7＋5＋8">
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.5" />
      <polygon points={poly(O, A, B)} fill={FILL} />
      <polygon points={poly(O, C, D)} fill={FILL} />
      <L a={A} b={B} w={2.4} />
      <L a={O} b={A} c={HOT} w={2.8} />
      <L a={O} b={B} c={HOT} w={2.8} />
      <L a={O} b={C} c={HOT} w={1.6} />
      <L a={O} b={D} c={HOT} w={1.6} />
      <Ticks a={A} b={O} c={HOT} />
      <Ticks a={O} b={C} c={HOT} />
      <Ticks a={B} b={O} n={2} c={HOT} />
      <Ticks a={O} b={D} n={2} c={HOT} />
      <Dot p={O} />
      <T p={by(on(A, O), 9, -7)} s="7 cm" c={HOT} size={13} anchor="start" bold />
      <T p={by(on(B, O), 11, 10)} s="5 cm" c={HOT} size={13} anchor="start" bold />
      <T p={by(on(A, B), -9, 6)} s="8 cm" size={13} anchor="end" />
      <T p={[262, 58]} s="AC＝14 cm" size={13} anchor="start" />
      <T p={[262, 80]} s="BD＝10 cm" size={13} anchor="start" />
      <T p={by(O, 16, 5)} s="O" />
      {corner(A, B, C, D)}
    </Fig>
  );
}

function H4() {
  const u = 22;
  const { A, B, C, D } = para([95, 178], 9 * u, 6 * u, 110);
  const e = (Math.atan2(C[1] - A[1], C[0] - A[0]) * 180) / Math.PI;
  return (
    <Fig h={232} label="四角形 ABCD を対角線 AC で切った図。AB と CD が 6 センチメートル、AD と BC が 9 センチメートルで 2 つの三角形は合同。錯角が等しいので 2 組の対辺は平行。角 A は 70 度、角 B は 110 度" caption="合同 → 錯角が等しい → 2 組とも平行（赤い矢印）">
      <polygon points={poly(A, B, C)} fill={FILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      <L a={A} b={C} c={ACC} w={1.8} />
      <Ticks a={A} b={B} />
      <Ticks a={C} b={D} />
      <Ticks a={A} b={D} n={2} />
      <Ticks a={B} b={C} n={2} />
      <Par a={B} b={A} n={2} c={HOT} f={0.74} />
      <Par a={C} b={D} n={2} c={HOT} f={0.74} />
      <Par a={A} b={D} c={HOT} f={0.72} />
      <Par a={B} b={C} c={HOT} f={0.72} />
      <Arc o={A} r={26} a1={290} a2={360 - e} c={ACC} w={1.8} />
      <Arc o={C} r={26} a1={110} a2={180 - e} c={ACC} w={1.8} />
      <Arc o={A} r={34} a1={360 - e} a2={360} c={ACC} />
      <Arc o={A} r={38} a1={360 - e} a2={360} c={ACC} />
      <Arc o={C} r={34} a1={180 - e} a2={180} c={ACC} />
      <Arc o={C} r={38} a1={180 - e} a2={180} c={ACC} />
      <Arc o={B} r={20} a1={0} a2={110} c={HOT} w={2} />
      <T p={at(B, 38, 48)} s="110°" c={HOT} bold />
      <T p={by(A, 22, -11)} s="∠A＝70°" size={13} anchor="start" />
      <T p={by(on(A, B), -11, 8)} s="6 cm" size={13} anchor="end" />
      <T p={by(on(C, D), 11, 4)} s="6 cm" size={13} anchor="start" />
      <T p={by(on(B, C), 0, 20)} s="9 cm" size={13} />
      <T p={by(on(A, D), 4, -10)} s="9 cm" size={13} />
      {corner(A, B, C, D)}
    </Fig>
  );
}

function H5() {
  const u = 26;
  const B: Pt = [37, 184], C = by(B, 11 * u, 0);
  const A = pol(B, 5 * u, 73), D = pol(C, 5 * u, 107);
  const E = by(D, B[0] - A[0], B[1] - A[1]);
  return (
    <Fig h={240} label="等脚台形 ABCD。D を通り AB に平行な直線と BC の交点が E。四角形 ABED は平行四辺形で、DE も DC も AB と等しい。角 B、角 DEC、角 C はどれも 73 度" caption="DE∥AB。△DEC は二等辺三角形なので ∠C＝∠DEC">
      <polygon points={poly(A, B, E, D)} fill={FILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      <Par a={A} b={D} />
      <Par a={B} b={C} f={0.42} />
      <L a={D} b={E} c={HOT} w={2.4} />
      <Ticks a={A} b={B} />
      <Ticks a={D} b={C} />
      <Ticks a={D} b={E} c={HOT} />
      <Arc o={B} r={20} a1={0} a2={73} />
      <T p={at(B, 38, 32)} s="73°" size={13} />
      <Arc o={E} r={13} a1={0} a2={73} c={HOT} w={1.8} />
      <Arc o={C} r={13} a1={107} a2={180} c={HOT} w={1.8} />
      <T p={at(E, 28, 42)} s="73°" size={12} c={HOT} />
      <T p={at(C, 28, 138)} s="73°" size={13} c={HOT} bold />
      <Names v={[[A, "A", -8, -8], [B, "B", -10, 14], [C, "C", 6, 18], [D, "D", 8, -8], [E, "E", 0, 18]]} />
    </Fig>
  );
}

const S6 = (() => {
  const u = 17;
  const p = para([50, 172], 13 * u, 8 * u, 64);
  return { ...p, E: by(p.B, 8 * u, 0) };
})();
function M6() {
  const { A, B, C, D, E } = S6;
  return (
    <Fig h={240} label="平行四辺形 ABCD。AB は 8 センチメートル、AD は 13 センチメートル。角 A の二等分線が辺 BC と点 E で交わる。EC の長さは はてな" caption="AE は ∠A の二等分線。EC の長さは？">
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      <L a={A} b={E} c={ACC} w={1.8} />
      <Arc o={A} r={22} a1={244} a2={302} c={ACC} />
      <Arc o={A} r={26} a1={302} a2={360} c={ACC} />
      <Dot p={E} />
      <T p={by(on(A, B), -10, 2)} s="8 cm" size={13} anchor="end" />
      <T p={by(on(A, D), 0, -9)} s="13 cm" size={13} />
      <Q p={by(on(E, C), 0, 22)} s="? cm" />
      <T p={by(E, 0, 20)} s="E" />
      {corner(A, B, C, D)}
    </Fig>
  );
}
function H6() {
  const { A, B, C, D, E } = S6;
  return (
    <Fig h={256} label="平行四辺形 ABCD と角 A の二等分線 AE。錯角で角 AEB も同じ大きさになり、三角形 ABE は BE と AB が 8 センチメートルの二等辺三角形。BC は 13 センチメートル、EC は 5 センチメートル" caption="●が 3 つとも等しい。だから BE＝AB＝8 cm">
      <polygon points={poly(A, B, E)} fill={FILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      <Par a={A} b={D} f={0.6} />
      <Par a={B} b={C} f={0.8} />
      <L a={A} b={E} c={ACC} w={1.8} />
      <L a={A} b={B} w={2.6} />
      <L a={B} b={E} c={HOT} w={3} />
      <Ticks a={A} b={B} />
      <Ticks a={B} b={E} c={HOT} />
      <Arc o={A} r={26} a1={244} a2={360} c={ACC} />
      <circle cx={pol(A, 17, 273)[0]} cy={pol(A, 17, 273)[1]} r="3" fill={ACC} />
      <circle cx={pol(A, 17, 331)[0]} cy={pol(A, 17, 331)[1]} r="3" fill={ACC} />
      <Arc o={E} r={26} a1={122} a2={180} c={HOT} w={1.8} />
      <circle cx={pol(E, 17, 151)[0]} cy={pol(E, 17, 151)[1]} r="3" fill={HOT} />
      <T p={by(on(A, B), -11, 2)} s="8 cm" size={13} anchor="end" />
      <T p={by(on(A, D), 0, -9)} s="13 cm" size={13} />
      <T p={by(on(B, E), 0, 20)} s="8 cm" c={HOT} bold />
      <T p={by(on(E, C), 0, 20)} s="5 cm" c={HOT} size={15} bold />
      <Dim a={by(B, 0, 32)} b={by(C, 0, 32)} />
      <T p={by(on(B, C), 0, 48)} s="13 cm" size={13} />
      <T p={by(E, 0, 20)} s="E" />
      {corner(A, B, C, D)}
    </Fig>
  );
}

const O7: Pt = [172, 112];
const S7 = { A: [172, 112 - 6 * 14] as Pt, B: [172 - 8 * 14, 112] as Pt, C: [172, 112 + 6 * 14] as Pt, D: [172 + 8 * 14, 112] as Pt };
function M7() {
  const { A, B, C, D } = S7;
  return (
    <Fig h={256} label="ひし形。4 つの辺が等しく、2 本の対角線は垂直に交わる。横の対角線は 16 センチメートル、たての対角線は 12 センチメートル。面積は はてな" caption="4 つの辺が等しく、対角線は垂直。面積は？">
      <polygon points={poly(A, B, C, D)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <L a={A} b={C} />
      <L a={B} b={D} />
      <Ticks a={A} b={B} /><Ticks a={B} b={C} /><Ticks a={C} b={D} /><Ticks a={D} b={A} />
      <Sq v={O7} p={D} q={A} />
      <Dim a={[B[0], 208]} b={[D[0], 208]} />
      <T p={[O7[0], 225]} s="16 cm" size={13} />
      <Dim a={[300, A[1]]} b={[300, C[1]]} />
      <T p={[307, O7[1] + 5]} s="12 cm" size={13} anchor="start" />
    </Fig>
  );
}
function H7() {
  const { A, B, C, D } = S7;
  const O = O7;
  return (
    <Fig h={264} label="ひし形 ABCD の対角線が O で垂直に交わる。半分ずつの長さは 8 センチメートルと 6 センチメートル。同じ直角三角形 4 つに分かれ、まわりの点線の長方形のちょうど半分" caption="直角三角形 4 つ分 ＝ 点線の長方形（12×16）の半分">
      <rect x={B[0]} y={A[1]} width={D[0] - B[0]} height={C[1] - A[1]} fill="none" stroke={MUTED} strokeDasharray="4 4" />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      <polygon points={poly(A, O, D)} fill={FILL} />
      <L a={O} b={B} /><L a={O} b={C} />
      <L a={O} b={A} c={HOT} w={2.8} />
      <L a={O} b={D} c={HOT} w={2.8} />
      <Ticks a={O} b={A} c={HOT} /><Ticks a={O} b={C} />
      <Ticks a={O} b={D} n={2} c={HOT} /><Ticks a={O} b={B} n={2} />
      <Sq v={O} p={D} q={A} />
      <T p={by(on(O, A), -9, 5)} s="6 cm" c={HOT} anchor="end" bold />
      <T p={by(on(O, D), -2, 20)} s="8 cm" c={HOT} bold />
      <Dim a={[B[0], 218]} b={[D[0], 218]} />
      <T p={[O[0], 235]} s="16 cm" size={13} />
      <Dim a={[306, A[1]]} b={[306, C[1]]} />
      <T p={[312, O[1] + 5]} s="12 cm" size={13} anchor="start" />
      <Names v={[[A, "A", 0, -7], [B, "B", -12, 5], [C, "C", 0, 16], [D, "D", 9, -7], [O, "O", -10, 17]]} />
    </Fig>
  );
}

const S8 = (() => {
  const O: Pt = [180, 104];
  const r = 138;
  return { O, A: pol(O, r, 148), B: pol(O, r, 212), C: pol(O, r, 328), D: pol(O, r, 32) };
})();
function M8() {
  const { O, A, B, C, D } = S8;
  return (
    <Fig h={222} label="長方形 ABCD。対角線の交点が O。角 AOB は 64 度。角 OAB は はてな" caption="長方形 ABCD と 2 本の対角線。∠OAB は？">
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      <L a={A} b={C} />
      <L a={B} b={D} />
      <Sq v={B} p={A} q={C} /><Sq v={C} p={B} q={D} /><Sq v={D} p={C} q={A} />
      <Arc o={O} r={22} a1={148} a2={212} />
      <T p={at(O, 41, 180)} s="64°" size={13} />
      <Arc o={A} r={26} a1={270} a2={328} c={ACC} />
      <Q p={at(A, 41, 300)} />
      <Dot p={O} />
      <T p={by(O, 0, 20)} s="O" />
      {corner(A, B, C, D)}
    </Fig>
  );
}
function H8() {
  const { O, A, B, C, D } = S8;
  return (
    <Fig h={222} label="長方形 ABCD の対角線は長さが等しく、まん中で交わるので OA と OB は等しい。角 AOB は 64 度、角 OAB と角 OBA は 58 度ずつ" caption="対角線の長さが等しい → 半分の OA と OB も等しい">
      <polygon points={poly(O, A, B)} fill={FILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.8" />
      <L a={O} b={C} /><L a={O} b={D} />
      <L a={O} b={A} c={HOT} w={2.8} />
      <L a={O} b={B} c={HOT} w={2.8} />
      <Ticks a={O} b={A} c={HOT} f={0.45} /><Ticks a={O} b={B} c={HOT} f={0.45} />
      <Ticks a={O} b={C} f={0.45} /><Ticks a={O} b={D} f={0.45} />
      <Sq v={C} p={B} q={D} /><Sq v={D} p={C} q={A} />
      <Arc o={O} r={22} a1={148} a2={212} />
      <T p={at(O, 41, 180)} s="64°" size={13} />
      <Arc o={A} r={24} a1={270} a2={328} c={HOT} w={1.8} />
      <Arc o={B} r={24} a1={32} a2={90} c={HOT} w={1.8} />
      <T p={at(A, 45, 301)} s="58°" c={HOT} bold />
      <T p={at(B, 44, 60)} s="58°" c={HOT} size={13} />
      <Dot p={O} />
      <T p={by(O, 0, 20)} s="O" />
      {corner(A, B, C, D)}
    </Fig>
  );
}

const O9: Pt = [170, 112];
const S9 = { A: [170, 24] as Pt, B: [82, 112] as Pt, C: [170, 200] as Pt, D: [258, 112] as Pt };
function M9() {
  const { A, B, C, D } = S9;
  return (
    <Fig h={256} label="長さ 10 センチメートルの 2 本の線分が、たがいのまん中で垂直に交わっている。この 2 本を対角線とする四角形の面積は はてな" caption="この 2 本を対角線にもつ四角形の面積は？">
      <L a={A} b={C} w={2} />
      <L a={B} b={D} w={2} />
      <Ticks a={O9} b={A} /><Ticks a={O9} b={B} /><Ticks a={O9} b={C} /><Ticks a={O9} b={D} />
      <Sq v={O9} p={D} q={A} />
      <Dot p={A} /><Dot p={B} /><Dot p={C} /><Dot p={D} />
      <Dim a={[B[0], 212]} b={[D[0], 212]} />
      <T p={[O9[0], 229]} s="10 cm" size={13} />
      <Dim a={[284, A[1]]} b={[284, C[1]]} />
      <T p={[291, O9[1] + 5]} s="10 cm" size={13} anchor="start" />
    </Fig>
  );
}
function H9() {
  const { A, B, C, D } = S9;
  const O = O9;
  return (
    <Fig h={266} label="長さ 10 センチメートルの 2 本の対角線がたがいのまん中 O で垂直に交わる四角形 ABCD。4 つの直角二等辺三角形はどれも合同で、4 つの辺は等しく、角は 45 度が 2 つで 90 度。正方形になる" caption="4 辺が等しく、角は 45°＋45°＝90°。正方形">
      <polygon points={poly(A, B, C, D)} fill={FILL} stroke={HOT} strokeWidth="2.6" />
      <L a={A} b={C} /><L a={B} b={D} />
      <Ticks a={A} b={B} n={2} c={HOT} /><Ticks a={B} b={C} n={2} c={HOT} /><Ticks a={C} b={D} n={2} c={HOT} /><Ticks a={D} b={A} n={2} c={HOT} />
      <Ticks a={O} b={A} /><Ticks a={O} b={B} /><Ticks a={O} b={C} /><Ticks a={O} b={D} />
      <Sq v={O} p={D} q={A} />
      <Arc o={B} r={20} a1={0} a2={45} c={HOT} w={1.8} />
      <Arc o={B} r={20} a1={-45} a2={0} c={HOT} w={1.8} />
      <T p={at(B, 37, 20)} s="45°" c={HOT} size={12} bold />
      <T p={at(B, 37, -22)} s="45°" c={HOT} size={12} bold />
      <Dim a={[B[0], 222]} b={[D[0], 222]} />
      <T p={[O[0], 239]} s="10 cm" size={13} />
      <Dim a={[284, A[1]]} b={[284, C[1]]} />
      <T p={[291, O[1] + 5]} s="10 cm" size={13} anchor="start" />
      <Names v={[[A, "A", 0, -7], [B, "B", -12, 5], [C, "C", 0, 17], [D, "D", 12, 5], [O, "O", 12, 17]]} />
    </Fig>
  );
}

function H10() {
  const u = 24;
  const { A, B, C, D } = para([32, 176], 10 * u, 6 * u, 60);
  const E = by(A, 6 * u, 0), G = by(B, 4 * u, 0);
  // P・R は BE・DG の中点。Q・S は、∠C・∠A の二等分線に B・D から下ろした垂線の足（となり合う二等分線は垂直）
  const P = on(B, E), R = on(D, G);
  const dC = pol(C, 10, 120), dA = pol(A, 10, 300);
  const Q1 = foot(B, C, dC), S1 = foot(D, A, dA);
  return (
    <Fig h={246} label="平行四辺形 ABCD と 4 つの角の二等分線。B からの二等分線は AD と E で、D からの二等分線は BC と G で交わる。ED も BG も 4 センチメートルで、BGDE は平行四辺形。BE の中点 P と DG の中点 R を結ぶ PR も 4 センチメートル" caption="PR は、平行四辺形 BGDE のまん中を通るので BG と同じ">
      <polygon points={poly(B, G, D, E)} fill={FILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={A} b={S1} c={MUTED} w={1.1} /><L a={C} b={Q1} c={MUTED} w={1.1} />
      <L a={B} b={E} c={ACC} w={1.8} /><L a={D} b={G} c={ACC} w={1.8} />
      <L a={P} b={S1} c={ACC} w={1.8} /><L a={R} b={Q1} c={ACC} w={1.8} />
      <L a={E} b={D} c={HOT} w={2.8} /><L a={B} b={G} c={HOT} w={2.8} /><L a={P} b={R} c={HOT} w={2.8} />
      <Sq v={P} p={A} q={E} /><Sq v={R} p={C} q={G} />
      <Dot p={P} c={HOT} /><Dot p={R} c={HOT} />
      <T p={by(on(A, B), -9, 0)} s="6 cm" size={13} anchor="end" />
      <T p={by(on(A, E), 0, -9)} s="6 cm" size={13} />
      <T p={by(on(E, D), 0, -9)} s="4 cm" size={13} c={HOT} bold />
      <T p={by(on(B, G), 0, 19)} s="4 cm" size={13} c={HOT} bold />
      <T p={by(on(G, C), 0, 19)} s="6 cm" size={13} />
      <T p={by(on(P, R), 0, -6)} s="4 cm" size={14} c={HOT} bold />
      <Dim a={by(B, 0, 30)} b={by(C, 0, 30)} />
      <T p={by(on(B, C), 0, 45)} s="10 cm" size={13} />
      <Names v={[[A, "A", -8, -8], [B, "B", -11, 13], [C, "C", 11, 13], [D, "D", 10, -6], [E, "E", 0, -9], [G, "G", 0, 19]]} />
      <Names size={13} v={[[P, "P", -12, 2], [Q1, "Q", 0, 17], [R, "R", 13, 8], [S1, "S", 0, -7]]} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_37_2>>": M2,
  "<<MGS_37_3>>": M3,
  "<<MGS_37_6>>": M6,
  "<<MGS_37_7>>": M7,
  "<<MGS_37_8>>": M8,
  "<<MGS_37_9>>": M9,
  "<<MGH_37_1>>": H1,
  "<<MGH_37_2>>": H2,
  "<<MGH_37_3>>": H3,
  "<<MGH_37_4>>": H4,
  "<<MGH_37_5>>": H5,
  "<<MGH_37_6>>": H6,
  "<<MGH_37_7>>": H7,
  "<<MGH_37_8>>": H8,
  "<<MGH_37_9>>": H9,
  "<<MGH_37_10>>": H10,
};
