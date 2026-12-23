/**
 * 6年「角柱と円柱の体積」のヒント3の図 <<EGH_e6_prism_volume_01_n>>。
 * 問題の図（figuresElementary6Geo.tsx）と同じかき方・向きを土台に、底面と平行に切った「高さ1cm分の段」を赤でかき足す。
 * 見取図の辺の長さは、問題の値から計算する（おくゆきだけは、ななめに縮めてかく）。
 */

import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 28%, transparent)";
const WATER = "color-mix(in oklch, var(--accent) 24%, transparent)";
const DASH = "4 3";
/** おくゆき 1cm 分のずれ（1cm＝1 としたとき）。 */
const DX = 0.625 * Math.cos(rad(38)), DY = 0.625 * Math.sin(rad(38));
/** 円柱の底面の、つぶれぐあい。 */
const FLAT = 0.26;

const Face = ({ ps, fill = "none", c = INK, w = 1.6 }: { ps: Pt[]; fill?: string; c?: string; w?: number }) => (
  <polygon points={poly(...ps)} fill={fill} stroke={c} strokeWidth={w} strokeLinejoin="round" />
);
const Path = ({ d, c = INK, w = 1.2, dash }: { d: Pt[]; c?: string; w?: number; dash?: string }) => (
  <polyline points={poly(...d)} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" />
);
const Ans = ({ y, s }: { y: number; s: string }) => <T p={[180, y]} s={s} c={HOT} bold size={16} />;
/** 高さの寸法線と、その左の文字。 */
function High({ x, y1, y2, s, c = INK, bold = false }: { x: number; y1: number; y2: number; s: string; c?: string; bold?: boolean }) {
  return (
    <g>
      <Dim a={[x, y2]} b={[x, y1]} />
      <T p={[x - 7, (y1 + y2) / 2 + 5]} s={s} anchor="end" c={c} bold={bold} />
    </g>
  );
}

/** 横 w・おくゆき d・高さ n 段の四角柱。いちばん下の段が赤い。grid があれば 1cm³ ごとに区切る。 */
function Box({ x, y, u, w, d, n, grid = false }: { x: number; y: number; u: number; w: number; d: number; n: number; grid?: boolean }) {
  const q = (a: number, b: number, z: number): Pt => [x + (a + b * DX) * u, y - (z + b * DY) * u];
  const seq = (k: number) => Array.from({ length: k - 1 }, (_, i) => i + 1);
  return (
    <g>
      <polygon points={poly(q(0, 0, 0), q(w, 0, 0), q(w, d, 0), q(w, d, 1), q(w, 0, 1), q(0, 0, 1))} fill={HOTFILL} />
      <Face ps={[q(0, 0, n), q(w, 0, n), q(w, d, n), q(0, d, n)]} fill={FILL} />
      {grid && seq(w).map((k) => <Path key={`f${k}`} d={[q(k, 0, 0), q(k, 0, 1)]} c={HOT} />)}
      {grid && seq(d).map((k) => <Path key={`s${k}`} d={[q(w, k, 0), q(w, k, 1)]} c={HOT} />)}
      {seq(n).map((k) => <Path key={k} d={[q(0, 0, k), q(w, 0, k), q(w, d, k)]} c={HOT} w={k === 1 ? 2.2 : 1.2} />)}
      <Path d={[q(0, 0, 0), q(w, 0, 0), q(w, d, 0), q(w, d, n)]} w={1.6} />
      <Path d={[q(0, 0, 0), q(0, 0, n)]} w={1.6} />
      <Path d={[q(w, 0, 0), q(w, 0, n)]} w={1.6} />
    </g>
  );
}

/** 円柱（底面の中心 (cx, y)・半径 R・高さ H）を n 段に分ける。いちばん下の段が赤い。 */
function Cyl({ cx, y, R, H, n, hot = true, top = FILL }: { cx: number; y: number; R: number; H: number; n: number; hot?: boolean; top?: string }) {
  const e = R * FLAT;
  const t = y - H;
  const front = (z: number) => `M ${cx - R} ${z} A ${R} ${e} 0 0 0 ${cx + R} ${z}`;
  const ks = Array.from({ length: n - 1 }, (_, k) => k + 1);
  return (
    <g>
      {hot && <path d={`M ${cx - R} ${y - H / n} V ${y} A ${R} ${e} 0 0 0 ${cx + R} ${y} V ${y - H / n} A ${R} ${e} 0 0 1 ${cx - R} ${y - H / n} Z`} fill={HOTFILL} />}
      {ks.map((k) => <path key={k} d={front(y - (k * H) / n)} fill="none" stroke={HOT} strokeWidth={k === 1 && hot ? 2.2 : 1.2} />)}
      <ellipse cx={cx} cy={t} rx={R} ry={e} fill={top} stroke={INK} strokeWidth="1.6" />
      <path d={`M ${cx - R} ${t} V ${y} A ${R} ${e} 0 0 0 ${cx + R} ${y} V ${t}`} fill="none" stroke={INK} strokeWidth="1.6" />
    </g>
  );
}

/* step1：たて3cm・横5cm・高さ4cm の直方体。15こならぶ段が 4段。 */
function H1() {
  const u = 26, x = 84, y = 152;
  return (
    <Fig h={234} capSize={14} label="たて3センチ、横5センチ、高さ4センチの直方体を、高さ1センチ分の段に分けた図。いちばん下の赤い段には、1立方センチメートルの立方体が15こならぶ。それが4段ある" caption="1段の数は、底の面積 3 × 5 と同じ 15">
      <Box x={x} y={y} u={u} w={5} d={3} n={4} grid />
      <High x={x - 12} y1={y - 4 * u} y2={y} s="4段" c={HOT} bold />
      <T p={[x + 2.5 * u, y + 20]} s="5cm" />
      <T p={[x + (5 + 1.5 * DX) * u + 9, y - 1.5 * DY * u + 13]} s="3cm" anchor="start" />
      <T p={[x + (5 + 3 * DX) * u + 9, y - (3 * DY + 0.5) * u + 3]} s="1段 15こ" anchor="start" c={HOT} />
      <T p={[x - 12, y + 20]} s="高さ 4cm" anchor="end" size={13} />
      <Ans y={204} s="15 × 4 = 60cm³" />
    </Fig>
  );
}

/* step2：底面積 24cm²・高さ 7cm の四角柱。 */
function H2() {
  const u = 17, x = 112, y = 152;
  return (
    <Fig h={218} capSize={14} label="底面積が24平方センチメートル、高さが7センチの四角柱を、7段に分けた図。いちばん下の赤い段は、高さ1センチ分で24立方センチメートル" caption="底面積がわかれば、1段分がわかる">
      <Box x={x} y={y} u={u} w={6} d={4} n={7} />
      <T p={[x + (3 + 2 * DX) * u, y - (7 + 2 * DY) * u + 5]} s="24cm²" />
      <High x={x - 12} y1={y - 7 * u} y2={y} s="7段" c={HOT} bold />
      <T p={[x + (6 + 4 * DX) * u + 9, y - (4 * DY + 0.5) * u + 5]} s="1段 24cm³" anchor="start" c={HOT} />
      <T p={[x + (6 + 4 * DX) * u + 9, y - (4 * DY + 7) * u + 14]} s="底面積" anchor="start" />
      <T p={[x - 12, y + 17]} s="高さ 7cm" anchor="end" size={13} />
      <Ans y={188} s="24 × 7 = 168cm³" />
    </Fig>
  );
}

/* step3：底面が、底辺5cm・高さ8cm の三角形。柱の高さは 9cm。 */
function H3() {
  const u = 15, x = 66, y = 186, f = 2;
  const q = (a: number, b: number, z: number): Pt => [x + (a + b * DX) * u, y - (z + b * DY) * u];
  const A = (z: number) => q(0, 0, z), B = (z: number) => q(5, 0, z), C = (z: number) => q(f, 8, z);
  const v = 12, bx = 252, by = 146;
  const P: Pt = [bx, by], Q: Pt = [bx + 5 * v, by], R: Pt = [bx + f * v, by - 8 * v], F: Pt = [bx + f * v, by];
  return (
    <Fig h={254} capSize={14} label="三角柱を高さ1センチ分の段9つに分けた図と、底面の三角形をま上から見た図。底面は底辺5センチ、高さ8センチの三角形で、20平方センチメートル。柱の高さは9センチ" caption="8cm は底面の高さ、9cm は柱の高さ">
      <polygon points={poly(A(0), B(0), C(0), C(1), B(1), A(1))} fill={HOTFILL} />
      <Face ps={[A(9), B(9), C(9)]} fill={HOTFILL} />
      {[1, 2, 3, 4, 5, 6, 7, 8].map((k) => <Path key={k} d={[A(k), B(k), C(k)]} c={HOT} w={k === 1 ? 2.2 : 1.2} />)}
      <Path d={[A(9), A(0), B(0), C(0), C(9)]} w={1.6} />
      <Path d={[B(0), B(9)]} w={1.6} />
      <High x={x - 12} y1={A(9)[1]} y2={y} s="9段" c={HOT} bold />
      <T p={[x + 2.5 * u, y + 19]} s="5cm" />
      <T p={[C(0)[0] + 8, C(0)[1] - 1]} s="1段 20cm³" anchor="start" c={HOT} />
      <Face ps={[P, Q, R]} fill={HOTFILL} />
      <L a={R} b={F} dash={DASH} w={1.2} />
      <Sq v={F} p={Q} q={R} />
      <T p={[bx + 2.5 * v, by + 19]} s="5cm" />
      <T p={[bx + 5 * v + 1, by - 4 * v]} s="8cm" anchor="start" />
      <T p={[bx + 2.5 * v, by - 8 * v - 28]} s="底面積" />
      <T p={[bx + 2.5 * v, by - 8 * v - 10]} s="20cm²" c={HOT} />
      <Ans y={225} s="20 × 9 = 180cm³" />
    </Fig>
  );
}

/* step4：ねかせた四角柱。手前の台形と平行に切ると、12切れ。 */
function H4() {
  const u = 17, x = 40, y = 152;
  const step: Pt = [0.8 * Math.cos(rad(22)) * u, -0.8 * Math.sin(rad(22)) * u];
  const sh = (p: Pt, k: number): Pt => [p[0] + step[0] * k, p[1] + step[1] * k];
  const P: Pt[] = [[x, y], [x + 7 * u, y], [x + 5 * u, y - 4 * u], [x + 2 * u, y - 4 * u]];
  return (
    <Fig h={228} capSize={14} label="横にねかせた四角柱を、手前の台形と平行に、1センチずつ12こに切った図。どこで切っても同じ台形が出てくるので、手前の赤い台形が底面。上底3センチ、下底7センチ、高さ4センチで、20平方センチメートル" caption="どこで切っても、同じ台形が出てくる">
      <polygon points={poly(P[1], sh(P[1], 12), sh(P[2], 12), P[2])} fill={FILL} />
      <polygon points={poly(P[2], sh(P[2], 12), sh(P[3], 12), P[3])} fill={FILL} />
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => <Path key={k} d={[sh(P[1], k), sh(P[2], k), sh(P[3], k)]} c={HOT} />)}
      <Path d={[sh(P[1], 12), sh(P[2], 12), sh(P[3], 12)]} w={1.6} />
      {[1, 2, 3].map((k) => <Path key={k} d={[P[k], sh(P[k], 12)]} w={1.6} />)}
      <Face ps={P} fill={HOTFILL} c={HOT} w={2.4} />
      <L a={P[3]} b={[P[3][0], y]} c={INK} w={1.2} dash={DASH} />
      <Sq v={[P[3][0], y]} p={P[1]} q={P[3]} />
      <T p={[P[3][0] + 5, y - 13]} s="4cm" anchor="start" size={13} />
      <T p={[x + 3.6 * u, y - 2.2 * u + 4]} s="20cm²" c={HOT} bold size={13} />
      <T p={[x + 3.5 * u, y - 4 * u + 15]} s="3cm" size={13} />
      <T p={[x + 3.5 * u, y + 19]} s="7cm" />
      <T p={[P[1][0] + step[0] * 6 + 8, y + step[1] * 6 + 18]} s="柱の高さ 12cm" anchor="start" />
      <T p={[P[2][0] - 26, 34]} s="1cm ずつ切ると 12こ" c={HOT} />
      <Ans y={198} s="20 × 12 = 240cm³" />
    </Fig>
  );
}

/* step5：半径3cm・高さ10cm の円柱。 */
function H5() {
  const u = 14, cx = 180, y = 166;
  const t = y - 10 * u;
  return (
    <Fig h={234} capSize={14} label="底面の半径3センチ、高さ10センチの円柱を、高さ1センチ分の段10こに分けた図。いちばん下の赤い段は、28.26立方センチメートル" caption="円柱も、同じ円の段が重なっている">
      <Cyl cx={cx} y={y} R={3 * u} H={10 * u} n={10} />
      <L a={[cx, t]} b={[cx + 3 * u, t]} c={HOT} w={2} />
      <Dot p={[cx, t]} c={HOT} />
      <T p={[cx + 3 * u + 9, t + 5]} s="半径 3cm" anchor="start" />
      <High x={cx - 3 * u - 12} y1={t} y2={y} s="10cm → 10段" />
      <T p={[cx + 3 * u + 9, y - 2]} s="1段 28.26cm³" anchor="start" c={HOT} />
      <Ans y={203} s="28.26 × 10 = 282.6cm³" />
    </Fig>
  );
}

/* step6：314cm³ は、78.5cm³ の段の 4段分。 */
function H6() {
  const u = 18, cx = 150, y = 132;
  const R = 5 * u, t = y - 4 * u;
  return (
    <Fig h={232} capSize={14} label="底面の半径5センチ、体積314立方センチメートルの円柱を、高さ1センチ分の段に分けた図。1段は78.5立方センチメートルで、4段分なので、高さは4センチ" caption="高さは、段の数">
      <Cyl cx={cx} y={y} R={R} H={4 * u} n={4} />
      <L a={[cx, t]} b={[cx + R, t]} c={HOT} w={2} />
      <Dot p={[cx, t]} c={HOT} />
      <T p={[cx + R / 2 - 4, t - 6]} s="5cm" size={13} />
      <High x={cx - R - 10} y1={t} y2={y} s="4cm" c={HOT} bold />
      <T p={[cx + R + 9, y - 5]} s="1段 78.5cm³" anchor="start" c={HOT} />
      <T p={[cx + R + 9, y - 2 * u - 5]} s="全部で" anchor="start" />
      <T p={[cx + R + 9, y - 2 * u + 13]} s="314cm³" anchor="start" />
      <T p={[180, 179]} s="314 は、78.5 の何段分？" />
      <Ans y={202} s="314 ÷ 78.5 = 4（段）→ 4cm" />
    </Fig>
  );
}

/* step7：底面の直径8cm・高さ5cm の円柱。 */
function H7() {
  const u = 18, cx = 158, y = 136;
  const R = 4 * u, t = y - 5 * u;
  return (
    <Fig h={234} capSize={14} label="底面の直径8センチ、高さ5センチの円柱を、高さ1センチ分の段5つに分けた図。半径は4センチ。いちばん下の赤い段は、50.24立方センチメートル" caption="まず半径 4cm から、底面積を出す">
      <Cyl cx={cx} y={y} R={R} H={5 * u} n={5} />
      <L a={[cx - R, t]} b={[cx + R, t]} w={1.4} />
      <L a={[cx, t]} b={[cx + R, t]} c={HOT} w={2.4} />
      <Dot p={[cx, t]} c={HOT} />
      <T p={[cx + R / 2 - 4, t - 5]} s="4cm" size={13} c={HOT} />
      <T p={[cx + R + 9, t + 5]} s="直径 8cm" anchor="start" />
      <High x={cx - R - 12} y1={t} y2={y} s="5段" c={HOT} bold />
      <T p={[cx - R - 12, y + 18]} s="高さ 5cm" anchor="end" size={13} />
      <T p={[cx + R + 9, y - 3]} s="1段 50.24cm³" anchor="start" c={HOT} />
      <T p={[180, 182]} s="4 × 4 × 3.14 = 50.24" />
      <Ans y={204} s="50.24 × 5 = 251.2cm³" />
    </Fig>
  );
}

/* step8：半径5cm・高さ8cm の円柱と、半径10cm・高さ4cm の円柱。高さは半分、底面積は 4倍。 */
function H8() {
  const u = 8, y = 116;
  const cyl = (cx: number, r: number, h: number, n: number, top: string, s: string) => (
    <g>
      <Cyl cx={cx} y={y} R={r * u} H={h * u} n={n} top={top} hot={n > 1} />
      <L a={[cx, y - h * u]} b={[cx + r * u, y - h * u]} c={HOT} w={2} />
      <Dot p={[cx, y - h * u]} c={HOT} />
      <T p={[cx + (r * u) / 2, y - h * u - r * u * FLAT - 6]} s={`${r}cm`} c={HOT} />
      <High x={cx - r * u - 10} y1={y - h * u} y2={y} s={s} />
    </g>
  );
  return (
    <Fig h={234} capSize={14} label="半径5センチ、高さ8センチの円柱と、半径10センチ、高さ4センチの円柱。左の円柱は、高さ4センチのところで2つに分けてある。右は、半径が2倍なので底面積は4倍、高さは2分の1" caption="半径は2回かけるので、2 × 2 = 4倍">
      {cyl(90, 5, 8, 2, HOTFILL, "8cm")}
      {cyl(262, 10, 4, 1, HOTFILL, "4cm")}
      <T p={[90, 146]} s="もと" />
      <T p={[262, 158]} s="新しい円柱" />
      <T p={[180, 182]} s="底面積は 4倍、高さは 2分の1" />
      <Ans y={204} s="4つ分の半分で、2倍" />
    </Fig>
  );
}

/* step9：半径4cm の円柱から、半径2cm の円柱をくりぬいた立体。 */
function H9() {
  const u = 13, cx = 164, y = 156;
  const R = 4 * u, r = 2 * u, t = y - 10 * u;
  const ring = (k: number) => `M ${cx - k} ${t} a ${k} ${k * FLAT} 0 1 0 ${2 * k} 0 a ${k} ${k * FLAT} 0 1 0 ${-2 * k} 0 Z`;
  return (
    <Fig h={234} capSize={14} label="底面の半径4センチ、高さ10センチの円柱から、半径2センチの円柱を上から下までくりぬいた立体。上の面は赤い輪の形。高さ1センチ分の段10こに分かれていて、1段は37.68立方センチメートル" caption="どこで切っても、同じ輪の形">
      <Cyl cx={cx} y={y} R={R} H={10 * u} n={10} top="none" />
      <path d={`${ring(R)} ${ring(r)}`} fill={HOTFILL} fillRule="evenodd" stroke={HOT} strokeWidth="2" />
      <Path d={[[cx - r, t], [cx - r, y]]} c={MUTED} dash={DASH} />
      <Path d={[[cx + r, t], [cx + r, y]]} c={MUTED} dash={DASH} />
      <ellipse cx={cx} cy={y} rx={r} ry={r * FLAT} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray={DASH} />
      <T p={[cx + R + 9, t - 1]} s="底面は輪の形" anchor="start" c={HOT} />
      <T p={[cx + R + 9, t + 24]} s="半径 4cm と 2cm" anchor="start" size={13} />
      <High x={cx - R - 12} y1={t} y2={y} s="10段" c={HOT} bold />
      <T p={[cx - R - 12, y + 18]} s="高さ 10cm" anchor="end" size={13} />
      <T p={[cx + R + 9, y - 2]} s="1段 37.68cm³" anchor="start" c={HOT} />
      <Ans y={204} s="37.68 × 10 = 376.8cm³" />
    </Fig>
  );
}

/* step10：直方体の入れ物の水（深さ6cm）を、円柱の入れ物にうつす。 */
function H10() {
  const u = 6.8, x = 46, y = 156, d = 10, w = 15.7;
  const q = (a: number, b: number, z: number): Pt => [x + (a + b * DX) * u, y - (z + b * DY) * u];
  const cx = 300, R = 5 * u, e = R * FLAT, top = y - 14 * u, sur = y - 12 * u;
  return (
    <Fig h={246} capSize={14} label="たて10センチ、横15.7センチの直方体の入れ物に、深さ6センチの水が入っている。同じ942立方センチメートルの水を、底面の半径5センチの円柱の入れ物にうつすと、深さは12センチ。底面積は半分、深さは2倍" caption="水の体積は同じ。底面積が半分で、深さは 2倍">
      <polygon points={poly(q(0, 0, 0), q(w, 0, 0), q(w, d, 0), q(w, d, 6), q(0, d, 6), q(0, 0, 6))} fill={WATER} />
      <Face ps={[q(0, 0, 6), q(w, 0, 6), q(w, d, 6), q(0, d, 6)]} c={ACC} w={1.6} />
      <Path d={[q(0, 0, 9), q(0, 0, 0), q(w, 0, 0), q(w, d, 0), q(w, d, 9), q(0, d, 9), q(0, 0, 9), q(w, 0, 9), q(w, d, 9)]} w={1.6} />
      <Path d={[q(w, 0, 0), q(w, 0, 9)]} w={1.6} />
      <Path d={[q(0, d, 9), q(0, d, 6)]} c={MUTED} dash={DASH} />
      <T p={[x + 0.5 * w * u, y - 3 * u + 5]} s="942cm³" />
      <T p={[x + 0.5 * w * u, y + 19]} s="15.7cm" />
      <T p={[q(w, 5, 0)[0] + 6, q(w, 5, 0)[1] + 14]} s="10cm" anchor="start" />
      <High x={x - 5} y1={y - 6 * u} y2={y} s="6cm" />
      <path d={`M ${cx - R} ${sur} V ${y} A ${R} ${e} 0 0 0 ${cx + R} ${y} V ${sur} A ${R} ${e} 0 0 0 ${cx - R} ${sur} Z`} fill={WATER} />
      <ellipse cx={cx} cy={sur} rx={R} ry={e} fill="none" stroke={HOT} strokeWidth="2" />
      <ellipse cx={cx} cy={top} rx={R} ry={e} fill="none" stroke={INK} strokeWidth="1.6" />
      <path d={`M ${cx - R} ${top} V ${y} A ${R} ${e} 0 0 0 ${cx + R} ${y} V ${top}`} fill="none" stroke={INK} strokeWidth="1.6" />
      <T p={[cx, y - 5 * u + 5]} s="942cm³" />
      <T p={[cx, top - e - 7]} s="半径 5cm" />
      <Dim a={[cx - R - 8, y]} b={[cx - R - 8, sur]} />
      <T p={[cx - R - 13, sur + 14]} s="12cm" anchor="end" c={HOT} bold size={15} />
      <T p={[x + 0.5 * w * u + 10, y + 37]} s="底面積 157cm²" size={13} />
      <T p={[cx, y + 37]} s="底面積 78.5cm²" size={13} />
      <Ans y={218} s="942 ÷ 78.5 = 12cm" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e6_prism_volume_01_1>>": H1,
  "<<EGH_e6_prism_volume_01_2>>": H2,
  "<<EGH_e6_prism_volume_01_3>>": H3,
  "<<EGH_e6_prism_volume_01_4>>": H4,
  "<<EGH_e6_prism_volume_01_5>>": H5,
  "<<EGH_e6_prism_volume_01_6>>": H6,
  "<<EGH_e6_prism_volume_01_7>>": H7,
  "<<EGH_e6_prism_volume_01_8>>": H8,
  "<<EGH_e6_prism_volume_01_9>>": H9,
  "<<EGH_e6_prism_volume_01_10>>": H10,
};
