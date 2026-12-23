/** 高校・図形と方程式「円と直線の位置関係」：ヒント3の図（HGH）。円・直線・垂線の足・共有点は、問題の式から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, Head, HOT, INK, L, MUTED, Sq, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at, Axes, CircleEq, LineEq } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/** 図の中の文字：座標 (x, y) に置く。 */
type Lab = { x: number; y: number; s: string; c?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end" };
function Labs({ g, v }: { g: Plane; v: Lab[] }) {
  return (
    <g>
      {v.map((t) => (
        <T key={t.s} p={at(g, t.x, t.y)} s={t.s} c={t.c} size={t.size ?? 13} bold={t.bold} anchor={t.anchor} />
      ))}
    </g>
  );
}

/** 軸（目盛りなし）。O の字を右下に、y の字を左に置けるもの（線と重なる図で使う）。 */
function Axes2({ g, oRight = false, yLeft = false }: { g: Plane; oRight?: boolean; yLeft?: boolean }) {
  const xe = at(g, g.x[1], 0);
  const ye = at(g, 0, g.y[1]);
  return (
    <g>
      <L a={at(g, g.x[0], 0)} b={xe} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={ye} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      <T p={[xe[0] + 2, xe[1] - 8]} s="x" c={MUTED} size={13} it />
      <T p={[ye[0] + (yLeft ? -11 : 11), ye[1] + 8]} s="y" c={MUTED} size={13} it />
      <T p={[g.o[0] + (oRight ? 9 : -9), g.o[1] + 15]} s="O" size={13} />
    </g>
  );
}

/** 点 (p, q) から直線 ax + by + c = 0 に下ろした垂線の足。 */
function footOf(p: number, q: number, a: number, b: number, c: number): Pt {
  const t = (a * p + b * q + c) / (a * a + b * b);
  return [p - a * t, q - b * t];
}
/** 円と直線の共有点（離れているときは空）。 */
function meets(p: number, q: number, r: number, a: number, b: number, c: number): Pt[] {
  const f = footOf(p, q, a, b, c);
  const n = Math.hypot(a, b);
  const h2 = r * r - (f[0] - p) ** 2 - (f[1] - q) ** 2;
  if (h2 < -1e-9) return [];
  if (h2 < 1e-9) return [f];
  const h = Math.sqrt(h2);
  return [-1, 1].map((k): Pt => [f[0] - (k * h * b) / n, f[1] + (k * h * a) / n]);
}

/** 円 (中心 (p, q)・半径 r) と直線。中心からの垂線 d を赤、半径 r を青で比べる。ra は半径をかく向き（度）。 */
function Compare({ g, p = 0, q = 0, r, a, b, c, ra, tx = [], ty = [], labs, children }: { g: Plane; p?: number; q?: number; r: number; a: number; b: number; c: number; ra?: number; tx?: number[]; ty?: number[]; labs: Lab[]; children?: ReactNode }) {
  const f = footOf(p, q, a, b, c);
  const m = at(g, p, q);
  const fp = at(g, f[0], f[1]);
  const k = ((ra ?? 0) * Math.PI) / 180;
  return (
    <g>
      <Axes g={g} tx={tx} ty={ty} />
      <CircleEq g={g} p={p} q={q} r={r} fill={FILL} />
      <LineEq g={g} a={a} b={b} c={c} w={1.8} />
      {ra !== undefined && <L a={m} b={at(g, p + r * Math.cos(k), q + r * Math.sin(k))} c={ACC} w={2.2} />}
      <L a={m} b={fp} c={HOT} w={3} />
      <Sq v={fp} p={m} q={at(g, f[0] + b, f[1] - a)} />
      <Dot p={m} />
      {meets(p, q, r, a, b, c).map((z) => (
        <Dot key={z[0]} p={at(g, z[0], z[1])} />
      ))}
      <Labs g={g} v={labs} />
      {children}
    </g>
  );
}

function H1() {
  const g: Plane = { o: [150, 158], s: 26, x: [-4.6, 7], y: [-3.8, 5.6] };
  return (
    <Fig h={282} label="原点中心、半径 3 の円と直線 4x＋3y−20＝0。原点から直線に下ろした垂線の長さ d は 4 で、半径 3 より長い。直線は円に届かない" caption="d ＝ 4 が r ＝ 3 より長く、円に届かない">
      <Compare g={g} r={3} a={4} b={3} c={-20} ra={150} labs={[
        { x: 1.15, y: 0.35, s: "d＝4", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: -1.1, y: 1.05, s: "r＝3", c: ACC, size: 14 },
        { x: 2.6, y: 4.2, s: "4x＋3y−20＝0", anchor: "start" },
        { x: -4.6, y: 3.1, s: "x²＋y²＝9", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [180, 142], s: 24, x: [-6.6, 6.6], y: [-4.8, 5.2] };
  return (
    <Fig h={286} label="原点中心、半径 4 の円と直線 3x−4y＋10＝0。垂線の長さ d は 2 で、半径 4 より短い。直線は円と 2 点で交わる" caption="d ＝ 2 が r ＝ 4 より短く、円を突き抜ける">
      <Compare g={g} r={4} a={3} b={-4} c={10} ra={-30} labs={[
        { x: 0.2, y: 1.0, s: "d＝2", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 1.5, y: -1.7, s: "r＝4", c: ACC, size: 14 },
        { x: 3.0, y: 3.6, s: "3x−4y＋10＝0", anchor: "start" },
        { x: -6.8, y: -3.5, s: "x²＋y²＝16", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [150, 150], s: 40, x: [-3.4, 4.9], y: [-2.7, 3.3] };
  return (
    <Fig h={286} label="原点中心、半径 √5 の円と直線 x＋2y−5＝0。原点から直線に下ろした垂線の足は円の上の点 (1, 2) で、垂線の長さ d は半径 √5 と同じ" caption="d ＝ r。垂線の足が、ちょうど円の上">
      <Compare g={g} r={Math.sqrt(5)} a={1} b={2} c={-5} labs={[
        { x: 0.75, y: 0.8, s: "d＝r", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 1.05, y: 0.32, s: "＝√5", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 1.1, y: 2.2, s: "(1, 2)", anchor: "start" },
        { x: 2.6, y: 1.5, s: "x＋2y−5＝0", anchor: "start" },
        { x: -3.4, y: -2.2, s: "x²＋y²＝5", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H4() {
  const g: Plane = { o: [140, 164], s: 18, x: [-6.6, 11], y: [-5.6, 8.2] };
  return (
    <Fig h={292} label="原点中心、半径 5 の円と直線 3x＋4y−30＝0。垂線の長さ d は 6 で、半径 5 より長い。直線は円に届かない" caption="d ＝ 6 が r ＝ 5 より長く、円に届かない">
      <Compare g={g} r={5} a={3} b={4} c={-30} ra={150} labs={[
        { x: 2.3, y: 1.6, s: "d＝6", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: -1.7, y: 1.7, s: "r＝5", c: ACC, size: 14 },
        { x: 4.4, y: 5.1, s: "3x＋4y−30＝0", anchor: "start" },
        { x: -7.4, y: 5.0, s: "x²＋y²＝25", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H5() {
  const g: Plane = { o: [180, 142], s: 27, x: [-5.8, 5.8], y: [-4.4, 4.8] };
  const f = at(g, -2.4, -1.8);
  const m = at(g, 2.4, 1.8);
  return (
    <Fig h={286} label="原点中心、半径 3 の円と、円をはさんで平行な 2 本の接線。原点からの距離はどちらも 3。左下が k＝15、右上が k＝−15" caption="距離が 3 になる直線は、円の両側に 1 本ずつ">
      <Axes2 g={g} oRight yLeft />
      <CircleEq g={g} p={0} q={0} r={3} fill={FILL} />
      <LineEq g={g} a={4} b={3} c={-15} col={HOT} w={1.6} />
      <LineEq g={g} a={4} b={3} c={15} col={HOT} w={3} />
      <L a={g.o} b={f} c={ACC} w={2.2} />
      <L a={g.o} b={m} c={ACC} w={2.2} />
      <Sq v={f} p={g.o} q={at(g, -5.4, 2.2)} />
      <Sq v={m} p={g.o} q={at(g, 5.4, -2.2)} />
      <Dot p={g.o} />
      <Dot p={f} />
      <Dot p={m} />
      <Labs g={g} v={[
        { x: -1.5, y: -0.6, s: "3", c: ACC, size: 14 },
        { x: 0.95, y: 1.15, s: "3 ", c: ACC, size: 14 },
        { x: -2.1, y: -3.7, s: "k＝15", c: HOT, size: 15, bold: true, anchor: "end" },
        { x: 2.0, y: 3.4, s: "k＝−15", c: HOT, size: 13, anchor: "start" },
        { x: 2.6, y: -2.6, s: "x²＋y²＝9", anchor: "start" },
        { x: 2.6, y: -3.35, s: "4x＋3y＋k＝0", anchor: "start" },
      ]} />
    </Fig>
  );
}

/** 範囲の枠を、2 直線 ax + by = lo・hi（lo < hi）の間だけに切り取った多角形。 */
function band(g: Plane, a: number, b: number, lo: number, hi: number): string {
  const cut = (ps: Pt[], f: (p: Pt) => number): Pt[] =>
    ps.flatMap((p, i) => {
      const q = ps[(i + 1) % ps.length];
      const u = f(p);
      const v = f(q);
      const here: Pt[] = u >= 0 ? [p] : [];
      const t = u / (u - v);
      return u * v < 0 ? [...here, [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])] as Pt] : here;
    });
  const box: Pt[] = [[g.x[0], g.y[0]], [g.x[1], g.y[0]], [g.x[1], g.y[1]], [g.x[0], g.y[1]]];
  const r = cut(cut(box, (p) => a * p[0] + b * p[1] - lo), (p) => hi - a * p[0] - b * p[1]);
  return r.map((p) => at(g, p[0], p[1]).join(",")).join(" ");
}
const PINK = "color-mix(in oklch, #d9534f 14%, transparent)";

function H6() {
  const g: Plane = { o: [168, 142], s: 24, x: [-6.4, 6.8], y: [-4.8, 5.2] };
  return (
    <Fig h={286} label="原点中心、半径 3 の円を、k＝15 の接線と k＝−15 の接線がはさむ。2 本の間の帯に入る直線は円と共有点をもつ。k＝−20 の直線は帯の外" caption="2 本の接線の間（接線もふくむ）が、共有点をもつ幅">
      <polygon points={band(g, 4, 3, -15, 15)} fill={PINK} />
      <Axes2 g={g} yLeft />
      <CircleEq g={g} p={0} q={0} r={3} />
      <LineEq g={g} a={4} b={3} c={0} col={HOT} w={1.2} />
      <LineEq g={g} a={4} b={3} c={-15} col={HOT} w={2.8} />
      <LineEq g={g} a={4} b={3} c={15} col={HOT} w={2.8} />
      <LineEq g={g} a={4} b={3} c={-20} col={MUTED} w={1.5} dash="5 4" />
      <Dot p={at(g, -2.4, -1.8)} />
      <Dot p={at(g, 2.4, 1.8)} />
      <Labs g={g} v={[
        { x: -6.8, y: -1.7, s: "4x＋3y＋k＝0", anchor: "start" },
        { x: -6.8, y: -2.5, s: "x²＋y²＝9", anchor: "start" },
        { x: -1.9, y: -4.2, s: "k＝15", c: HOT, size: 14, bold: true, anchor: "end" },
        { x: -3.75, y: 4.35, s: "k＝0", c: HOT, size: 13, anchor: "end" },
        { x: 6.1, y: -4.4, s: "k＝−15", c: HOT, size: 14, bold: true, anchor: "end" },
        { x: 2.55, y: 3.9, s: "k＝−20（Step 1）", c: MUTED, size: 13, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [130, 136], s: 42, x: [-2.6, 5], y: [-2.6, 2.9] };
  return (
    <Fig h={280} label="中心 (1, 0)、半径 2 の円と直線 3x＋4y−10＝0。中心から直線への垂線の長さ d は 1.4 で、半径 2 より短い。直線は円と 2 点で交わる" caption="垂線は原点からではなく、中心 (1, 0) から">
      <Compare g={g} p={1} r={2} a={3} b={4} c={-10} ra={-125} labs={[
        { x: 1.35, y: 0.7, s: "d＝1.4", c: HOT, size: 15, bold: true, anchor: "end" },
        { x: 0.6, y: -1.05, s: "r＝2", c: ACC, size: 14, anchor: "start" },
        { x: 1.12, y: -0.36, s: "(1, 0)", anchor: "start" },
        { x: 2.3, y: 1.6, s: "3x＋4y−10＝0", anchor: "start" },
        { x: 2.6, y: -1.8, s: "(x−1)²＋y²＝4", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H8() {
  const g: Plane = { o: [112, 158], s: 27, x: [-3.2, 8.2], y: [-3.2, 5] };
  return (
    <Fig h={276} label="中心 (2, 1)、半径 3 の円と直線 4x−3y−20＝0。中心から直線に下ろした垂線の長さ d は半径 3 と同じで、垂線の足が円の上にある" caption="中心 (2, 1) から測った d が、ちょうど r">
      <Compare g={g} p={2} q={1} r={3} a={4} b={-3} c={-20} labs={[
        { x: 3.5, y: -0.85, s: "d＝r＝3", c: HOT, size: 15, bold: true, anchor: "end" },
        { x: 1.9, y: 1.3, s: "(2, 1)" },
        { x: 5.2, y: -1.6, s: "4x−3y−20＝0", anchor: "start" },
        { x: 3.6, y: 4.2, s: "(x−2)²＋(y−1)²＝9", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [150, 118], s: 38, x: [-3.4, 4.9], y: [-3.4, 2.9] };
  return (
    <Fig h={276} label="原点中心、半径 √5 の円と直線 y＝2x−5。共有点は (2, −1) の 1 個で、その x 座標 2 が 2 次方程式の重解" caption="共有点の x 座標が、方程式の解（重解 x ＝ 2）">
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={Math.sqrt(5)} fill={FILL} />
      <LineEq g={g} a={2} b={-1} c={-5} w={1.8} />
      <L a={at(g, 2, 0)} b={at(g, 2, -1)} c={HOT} w={2.4} dash="4 3" />
      <Dot p={at(g, 2, 0)} c={HOT} />
      <Dot p={at(g, 2, -1)} c={HOT} />
      <Labs g={g} v={[
        { x: 1.9, y: 0.2, s: "x＝2", c: HOT, size: 15, bold: true, anchor: "end" },
        { x: 2.2, y: -1.2, s: "(2, −1)", c: HOT, anchor: "start" },
        { x: 3.75, y: 1.6, s: "y＝2x−5", anchor: "start" },
        { x: -3.4, y: 2.2, s: "x²＋y²＝5", anchor: "start" },
      ]} />
    </Fig>
  );
}
function H10() {
  const g: Plane = { o: [180, 136], s: 20, x: [-5.6, 5.6], y: [-6.2, 6.2] };
  return (
    <Fig h={296} label="原点中心、半径 √5 の円と、傾き 2 の直線。接する k＝5 と k＝−5 の直線は点線で、その間に y 切片 k が −4 から 4 までの整数の直線が 9 本ある" caption="y 切片 k が、接する ±5 の間にある 9 本">
      <polygon points={band(g, -2, 1, -5, 5)} fill={PINK} />
      <Axes2 g={g} yLeft />
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <LineEq g={g} a={2} b={-1} c={k} col={HOT} w={0.8} />
          <Dot p={at(g, 0, k)} c={HOT} />
        </g>
      ))}
      <CircleEq g={g} p={0} q={0} r={Math.sqrt(5)} w={2} />
      {[-5, 5].map((k) => (
        <g key={k}>
          <LineEq g={g} a={2} b={-1} c={k} col={INK} w={1.6} dash="5 4" />
          <circle cx={at(g, 0, k)[0]} cy={at(g, 0, k)[1]} r="3.6" fill="var(--background)" stroke={INK} strokeWidth="1.4" />
        </g>
      ))}
      <Labs g={g} v={[
        { x: -0.6, y: 5.1, s: "k＝5（接する）", anchor: "end" },
        { x: 0.6, y: -5.5, s: "k＝−5（接する）", anchor: "start" },
        { x: 4.1, y: 1.5, s: "y＝2x＋k", c: HOT, bold: true, anchor: "start" },
        { x: -4.1, y: 1.4, s: "x²＋y²＝5", anchor: "end" },
      ]} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_adv_circle_line_01_1>>": H1,
  "<<HGH_adv_circle_line_01_2>>": H2,
  "<<HGH_adv_circle_line_01_3>>": H3,
  "<<HGH_adv_circle_line_01_4>>": H4,
  "<<HGH_adv_circle_line_01_5>>": H5,
  "<<HGH_adv_circle_line_01_6>>": H6,
  "<<HGH_adv_circle_line_01_7>>": H7,
  "<<HGH_adv_circle_line_01_8>>": H8,
  "<<HGH_adv_circle_line_01_9>>": H9,
  "<<HGH_adv_circle_line_01_10>>": H10,
};
