/** 高校・図形と方程式「束の考え方」：問題の図（HGS）とヒント3の図（HGH）。直線・円・交点は、問題の式から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, Head, HOT, INK, L, MUTED, T } from "../figuresMiddleGeoKit";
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

/** 図の下の 2 行：もとの式（黒）と、通したい点を入れた値（青）。h は図の高さ。 */
function Rows({ h, eq, val }: { h: number; eq: string; val?: string }) {
  return (
    <g>
      <T p={[180, h - (val ? 48 : 29)]} s={eq} size={13} />
      {val && <T p={[180, h - 29]} s={val} c={ACC} size={13} />}
    </g>
  );
}

/* ---------- 直線の束（step1〜4・10） ---------- */

/** 直線 ax + by + c = 0。 */
type Ln = [number, number, number];
const mix = (m: Ln, n: Ln, k: number): Ln => [m[0] + k * n[0], m[1] + k * n[1], m[2] + k * n[2]];
const cross = (m: Ln, n: Ln): Pt => {
  const d = m[0] * n[1] - n[0] * m[1];
  return [(m[1] * n[2] - n[1] * m[2]) / d, (n[0] * m[2] - m[0] * n[2]) / d];
};

/** L₁・L₂（黒）と、束 L₁ + kL₂ = 0（赤）。more に書いた k の直線は点線。 */
function Pencil({ g, m, n, k, p, more = [], oRight, yLeft, labs }: { g: Plane; m: Ln; n: Ln; k: number; p: Pt; more?: number[]; oRight?: boolean; yLeft?: boolean; labs: Lab[] }) {
  const h = mix(m, n, k);
  const q = cross(m, n);
  return (
    <g>
      <Axes2 g={g} oRight={oRight} yLeft={yLeft} />
      {more.map((j) => {
        const e = mix(m, n, j);
        return <LineEq key={j} g={g} a={e[0]} b={e[1]} c={e[2]} col={MUTED} w={1.3} dash="4 3" />;
      })}
      <LineEq g={g} a={m[0]} b={m[1]} c={m[2]} />
      <LineEq g={g} a={n[0]} b={n[1]} c={n[2]} />
      <LineEq g={g} a={h[0]} b={h[1]} c={h[2]} col={HOT} w={3} />
      <Dot p={at(g, q[0], q[1])} />
      <Dot p={at(g, p[0], p[1])} c={ACC} />
      <Labs g={g} v={labs} />
    </g>
  );
}

function H1() {
  const g: Plane = { o: [160, 180], s: 40, x: [-3.6, 4.3], y: [-1.8, 4] };
  return (
    <Fig h={326} label="2 直線 L₁ と L₂ の交点 Q を通る直線の束。k＝1、k＝−1/2 の直線は点 P(0, 1) を通らず、k＝−2 の直線が P を通る" caption="k で Q のまわりを回り、k ＝ −2 で P に当たる">
      <Pencil g={g} m={[1, 1, -3]} n={[2, -1, 0]} k={-2} p={[0, 1]} more={[1, -0.5]} oRight labs={[
        { x: 1.62, y: 1.64, s: "Q", size: 14, anchor: "start" },
        { x: -0.2, y: 1.2, s: "P(0, 1)", c: ACC, bold: true, anchor: "end" },
        { x: -0.95, y: 3.4, s: "L₁", size: 14 },
        { x: 2.2, y: 3.7, s: "L₂", size: 14, anchor: "start" },
        { x: 3.1, y: 3.7, s: "k＝−2", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 3.0, y: 1.65, s: "k＝−1/2", c: MUTED, anchor: "start" },
        { x: 1.12, y: -1.5, s: "k＝1", c: MUTED, anchor: "start" },
      ]} />
      <Rows h={326} eq="L₁：x＋y−3＝0　L₂：2x−y＝0" val="P(0, 1) を入れると　L₁＝−2　L₂＝−1" />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [150, 180], s: 40, x: [-3.4, 4.6], y: [-1.8, 4] };
  return (
    <Fig h={326} label="2 直線 L₁ と L₂ の交点 Q と、点 P(1, 1) を通る直線。k＝2 の直線で、y 軸に平行" caption="k ＝ 2 の直線が、Q と P をまっすぐ通る">
      <Pencil g={g} m={[1, 2, -5]} n={[3, -1, -1]} k={2} p={[1, 1]} labs={[
        { x: 1.15, y: 2.2, s: "Q", size: 14, anchor: "start" },
        { x: 1.15, y: 0.9, s: "P(1, 1)", c: ACC, bold: true, anchor: "start" },
        { x: 3.7, y: 0.9, s: "L₁", size: 14, anchor: "start" },
        { x: 1.75, y: 3.6, s: "L₂", size: 14, anchor: "start" },
        { x: 1.15, y: -1.5, s: "k＝2（7x−7＝0）", c: HOT, size: 14, bold: true, anchor: "start" },
      ]} />
      <Rows h={326} eq="L₁：x＋2y−5＝0　L₂：3x−y−1＝0" val="P(1, 1) を入れると　L₁＝−2　L₂＝1" />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [160, 170], s: 42, x: [-3.6, 4.3], y: [-1.7, 3.6] };
  return (
    <Fig h={316} label="2 直線 L₁ と L₂ の交点 Q と、原点 O を通る直線。k＝1 の直線で、式は 3x−2y＝0" caption="原点を通るから、定数項が消えて 3x−2y ＝ 0">
      <Pencil g={g} m={[1, 1, -2]} n={[2, -3, 2]} k={1} p={[0, 0]} oRight labs={[
        { x: 1.2, y: 1.08, s: "Q", size: 14, anchor: "start" },
        { x: 2.55, y: -0.4, s: "L₁", size: 14, anchor: "start" },
        { x: 3.4, y: 2.45, s: "L₂", size: 14, anchor: "start" },
        { x: 2.45, y: 3.15, s: "k＝1", c: HOT, size: 15, bold: true, anchor: "start" },
      ]} />
      <Rows h={316} eq="L₁：x＋y−2＝0　L₂：2x−3y＋2＝0" val="O(0, 0) を入れると　L₁＝−2　L₂＝2" />
    </Fig>
  );
}
function H4() {
  const g: Plane = { o: [150, 200], s: 37, x: [-3.6, 5], y: [-1.5, 4.8] };
  return (
    <Fig h={326} label="2 直線 L₁ と L₂ の交点 Q と、点 P(2, 2) を通る直線。k＝−1 の直線で、式は 2x＋3y−10＝0" caption="k ＝ −1 の直線が、Q と P を通る">
      <Pencil g={g} m={[3, 1, -5]} n={[1, -2, 5]} k={-1} p={[2, 2]} yLeft labs={[
        { x: 0.75, y: 3.15, s: "Q", size: 14, anchor: "start" },
        { x: 2.1, y: 2.2, s: "P(2, 2)", c: ACC, bold: true, anchor: "start" },
        { x: 1.75, y: -0.9, s: "L₁", size: 14, anchor: "end" },
        { x: 3.9, y: 4.0, s: "L₂", size: 14, anchor: "start" },
        { x: 3.6, y: 1.15, s: "k＝−1", c: HOT, size: 15, bold: true, anchor: "start" },
      ]} />
      <Rows h={326} eq="L₁：3x＋y−5＝0　L₂：x−2y＋5＝0" val="P(2, 2) を入れると　L₁＝3　L₂＝3" />
    </Fig>
  );
}
function H10() {
  const g: Plane = { o: [150, 180], s: 40, x: [-3.4, 4.6], y: [-1.8, 3.8] };
  const m: Ln = [1, -1, 0];
  const n: Ln = [1, 1, -2];
  return (
    <Fig h={304} label="骨組みの 2 直線 x−y＝0 と x＋y−2＝0 の交点 (1, 1)。a＝−1、1、2 の直線もすべてこの点を通る" caption="a が変わっても、赤い 2 直線の交点を通る">
      <Axes2 g={g} oRight yLeft />
      {[-1, 1, 2].map((a) => {
        const e = mix(m, n, a);
        return <LineEq key={a} g={g} a={e[0]} b={e[1]} c={e[2]} col={MUTED} w={1.4} dash="4 3" />;
      })}
      <LineEq g={g} a={1} b={-1} c={0} col={HOT} w={2.6} />
      <LineEq g={g} a={1} b={1} c={-2} col={HOT} w={2.6} />
      <circle cx={at(g, 1, 1)[0]} cy={at(g, 1, 1)[1]} r="5" fill={HOT} />
      <Labs g={g} v={[
        { x: 1.6, y: 1.12, s: "(1, 1)", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 3.3, y: 2.8, s: "x−y＝0", c: HOT, anchor: "start" },
        { x: -1.6, y: 3.05, s: "x＋y−2＝0", c: HOT, anchor: "end" },
        { x: -3.4, y: 1.15, s: "a＝−1", c: MUTED, anchor: "start" },
        { x: 1.1, y: 3.5, s: "a＝1", c: MUTED, anchor: "start" },
        { x: 1.95, y: -1.5, s: "a＝2", c: MUTED, anchor: "start" },
      ]} />
      <Rows h={304} eq="(a＋1)x＋(a−1)y−2a＝a(x＋y−2)＋(x−y)" />
    </Fig>
  );
}

/* ---------- 円の束（step5〜9） ---------- */

/** 円 x² + y² + lx + my + n = 0 の係数。 */
type Ci = [number, number, number];
/** 中心と半径。 */
function centre([l, m, n]: Ci): { p: number; q: number; r: number } {
  return { p: -l / 2, q: -m / 2, r: Math.sqrt((l * l + m * m) / 4 - n) };
}
/** C₁ + kC₂ = 0（k ≠ −1）を 1 + k で割った円。 */
const blend = (c: Ci, d: Ci, k: number) => centre([(c[0] + k * d[0]) / (1 + k), (c[1] + k * d[1]) / (1 + k), (c[2] + k * d[2]) / (1 + k)]);
/** 2 円の交点（共通弦の両端）。 */
function meets(c: Ci, d: Ci): Pt[] {
  const [a, b, e]: Ln = [c[0] - d[0], c[1] - d[1], c[2] - d[2]];
  const o = centre(c);
  const w = a * a + b * b;
  const t = (a * o.p + b * o.q + e) / w;
  const f: Pt = [o.p - a * t, o.q - b * t];
  const h = Math.sqrt((o.r * o.r - (f[0] - o.p) ** 2 - (f[1] - o.q) ** 2) / w);
  return [[f[0] - b * h, f[1] + a * h], [f[0] + b * h, f[1] - a * h]];
}

/** 2 円と交点。 */
function Pair({ g, c, d }: { g: Plane; c: Ci; d: Ci }) {
  const u = centre(c);
  const v = centre(d);
  return (
    <g>
      <Axes g={g} />
      <CircleEq g={g} p={u.p} q={u.q} r={u.r} fill={FILL} />
      <CircleEq g={g} p={v.p} q={v.q} r={v.r} fill={FILL} />
    </g>
  );
}
function Meets({ g, c, d, col = INK }: { g: Plane; c: Ci; d: Ci; col?: string }) {
  return (
    <g>
      {meets(c, d).map((z) => (
        <Dot key={z[0]} p={at(g, z[0], z[1])} c={col} />
      ))}
    </g>
  );
}

const A5: Ci = [0, 0, -4];
const B5: Ci = [-2, -4, 4];
const A6: Ci = [0, 0, -9];
const B6: Ci = [2, -6, 1];
const A7: Ci = [0, 0, -8];
const B7: Ci = [-4, -2, 4];
const A8: Ci = [0, 0, -25];
const B8: Ci = [-6, -8, 0];
const G6: Plane = { o: [205, 206], s: 17, x: [-8.6, 6.6], y: [-3.8, 12] };
const G7: Plane = { o: [150, 134], s: 36, x: [-3.6, 4.6], y: [-3.2, 3.4] };
const G8: Plane = { o: [150, 176], s: 17, x: [-8, 10.6], y: [-6, 9.8] };

function H5() {
  const g: Plane = { o: [150, 158], s: 44, x: [-3, 4], y: [-2.4, 3.4] };
  const n = blend(A5, B5, 1);
  return (
    <Fig h={332} label="2 円 C₁ と C₂ の 2 交点と、点 P(1, 0) を通る円。k＝1 の円がその 3 点を通る" caption="k ＝ 1 の円が、2 交点と P を通る">
      <Pair g={g} c={A5} d={B5} />
      <CircleEq g={g} p={n.p} q={n.q} r={n.r} col={HOT} w={3} />
      <Meets g={g} c={A5} d={B5} />
      <Dot p={at(g, 1, 0)} c={ACC} />
      <Labs g={g} v={[
        { x: 1.2, y: -0.45, s: "P(1, 0)", c: ACC, bold: true, anchor: "end" },
        { x: -1.9, y: 1.4, s: "C₁", size: 14, anchor: "end" },
        { x: 1.95, y: 2.7, s: "C₂", size: 14, anchor: "start" },
        { x: 0.15, y: 0.5, s: "k＝1", c: HOT, size: 15, bold: true, anchor: "start" },
      ]} />
      <Rows h={332} eq="C₁：x²＋y²−4＝0　C₂：x²＋y²−2x−4y＋4＝0" val="P(1, 0) を入れると　C₁＝−3　C₂＝3" />
    </Fig>
  );
}
function S6() {
  const g = G6;
  return (
    <Fig h={296} label="2 円 C₁：x²＋y²−9＝0 と C₂：x²＋y²＋2x−6y＋1＝0 の 2 交点と、点 P(0, 1)" caption="2 つの交点と P(0, 1) を通る円の k は？">
      <Pair g={g} c={A6} d={B6} />
      <Meets g={g} c={A6} d={B6} />
      <Dot p={at(g, 0, 1)} c={ACC} />
      <Labs g={g} v={[
        { x: -0.35, y: 1.3, s: "P", c: ACC, size: 14, bold: true, anchor: "end" },
        { x: 2.6, y: -2.6, s: "C₁", size: 14, anchor: "start" },
        { x: 1.6, y: 5.2, s: "C₂", size: 14, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H6() {
  const g = G6;
  const n = blend(A6, B6, -2);
  return (
    <Fig h={336} label="2 円 C₁ と C₂ の 2 交点と、点 P(0, 1) を通る円。k＝−2 の円がその 3 点を通る" caption="k ＝ −2 の円が、2 交点と P を通る">
      <Pair g={g} c={A6} d={B6} />
      <CircleEq g={g} p={n.p} q={n.q} r={n.r} col={HOT} w={3} />
      <Meets g={g} c={A6} d={B6} />
      <Dot p={at(g, 0, 1)} c={ACC} />
      <Labs g={g} v={[
        { x: -0.35, y: 1.3, s: "P", c: ACC, size: 14, bold: true, anchor: "end" },
        { x: 2.6, y: -2.6, s: "C₁", size: 14, anchor: "start" },
        { x: -3.1, y: 3.8, s: "C₂", size: 14, anchor: "start" },
        { x: 3.2, y: 8.6, s: "k＝−2", c: HOT, size: 15, bold: true, anchor: "start" },
      ]} />
      <Rows h={336} eq="C₁：x²＋y²−9＝0　C₂：x²＋y²＋2x−6y＋1＝0" val="P(0, 1) を入れると　C₁＝−8　C₂＝−4" />
    </Fig>
  );
}
function S7() {
  const g = G7;
  return (
    <Fig h={276} label="2 円 C₁：x²＋y²−8＝0 と C₂：x²＋y²−4x−2y＋4＝0 の 2 交点と、原点 O" caption="2 つの交点と原点 O を通る円を、束で書く">
      <Pair g={g} c={A7} d={B7} />
      <Meets g={g} c={A7} d={B7} />
      <Dot p={g.o} c={ACC} />
      <Labs g={g} v={[
        { x: -2.2, y: 2.2, s: "C₁", size: 14, anchor: "end" },
        { x: 3.05, y: 1.4, s: "C₂", size: 14, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H7() {
  const g = G7;
  const n = blend(A7, B7, 2);
  return (
    <Fig h={316} label="2 円 C₁ と C₂ の 2 交点と原点 O を通る円。α＝3、β＝6 の円で、k＝2 の円と同じ" caption="比が 3：6 の円。k ＝ 2 の円と同じもの">
      <Pair g={g} c={A7} d={B7} />
      <CircleEq g={g} p={n.p} q={n.q} r={n.r} col={HOT} w={3} />
      <Meets g={g} c={A7} d={B7} />
      <Dot p={g.o} c={ACC} />
      <Labs g={g} v={[
        { x: -2.2, y: 2.2, s: "C₁", size: 14, anchor: "end" },
        { x: 3.05, y: 1.4, s: "C₂", size: 14, anchor: "start" },
        { x: 1.0, y: -1.3, s: "β＝6", c: HOT, size: 15, bold: true, anchor: "start" },
      ]} />
      <Rows h={316} eq="C₁：x²＋y²−8＝0　C₂：x²＋y²−4x−2y＋4＝0" val="O(0, 0) を入れると　C₁＝−8　C₂＝4" />
    </Fig>
  );
}

/** 大きな円の、枠の中に入る部分だけ。 */
function BigArc({ g, k }: { g: Plane; k: number }) {
  const n = blend(A8, B8, k);
  const pts = Array.from({ length: 1441 }, (_, i) => (i * Math.PI) / 720)
    .map((t): Pt => [n.p + n.r * Math.cos(t), n.q + n.r * Math.sin(t)])
    .filter(([x, y]) => x >= g.x[0] && x <= g.x[1] && y >= g.y[0] && y <= g.y[1]);
  /** 角 0 をまたぐ弧は、いちばん離れたすき間から並べ直す。 */
  const gap = pts.findIndex((p, i) => i > 0 && Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1);
  const v = gap > 0 ? [...pts.slice(gap), ...pts.slice(0, gap)] : pts;
  return <polyline points={v.map((p) => at(g, p[0], p[1]).map((z) => z.toFixed(2)).join(",")).join(" ")} fill="none" stroke={MUTED} strokeWidth={1.5} strokeDasharray="5 4" />;
}
function H8() {
  const g = G8;
  return (
    <Fig h={326} label="2 円の交点を通る束。k＝−0.5、k＝−0.75 と −1 に近づくほど円は大きく、弧は平らになり、k＝−1 でまっすぐな根軸になる" caption="k が −1 に近づくほど平らに。−1 で直線">
      <Pair g={g} c={A8} d={B8} />
      <BigArc g={g} k={-0.5} />
      <BigArc g={g} k={-0.75} />
      <LineEq g={g} a={6} b={8} c={-25} col={HOT} w={3} />
      <Meets g={g} c={A8} d={B8} />
      <Labs g={g} v={[
        { x: -4.6, y: -3.4, s: "C₁", size: 14, anchor: "end" },
        { x: 7.2, y: 7.4, s: "C₂", size: 14, anchor: "start" },
        { x: 5.1, y: -5.7, s: "k＝−0.5", c: MUTED, anchor: "end" },
        { x: 8.05, y: -5.75, s: "k＝−0.75", c: MUTED, anchor: "start" },
        { x: 8, y: -1.7, s: "k＝−1", c: HOT, size: 15, bold: true, anchor: "start" },
      ]} />
      <Rows h={326} eq="C₁：x²＋y²−25＝0　C₂：x²＋y²−6x−8y＝0" />
    </Fig>
  );
}
function S9() {
  const g = G8;
  return (
    <Fig h={306} label="2 円 C₁：x²＋y²−25＝0 と C₂：x²＋y²−6x−8y＝0 と、2 つの交点を通る直線（根軸）。右辺 N はたずねている値" caption="2 つの交点を通る直線の、右辺 N は？">
      <Pair g={g} c={A8} d={B8} />
      <LineEq g={g} a={6} b={8} c={-25} col={ACC} w={2.4} />
      <Meets g={g} c={A8} d={B8} />
      <Labs g={g} v={[
        { x: -4.6, y: -3.4, s: "C₁", size: 14, anchor: "end" },
        { x: 7.2, y: 7.4, s: "C₂", size: 14, anchor: "start" },
        { x: 6.4, y: -1.2, s: "6x＋8y＝N", c: ACC, size: 14, bold: true, anchor: "start" },
      ]} />
    </Fig>
  );
}
function H9() {
  const g = G8;
  const u = centre(B8);
  return (
    <Fig h={326} label="2 円の交点を通る根軸 6x＋8y＝25。半径がどちらも 5 なので、2 つの中心 (0, 0) と (3, 4) の真ん中の点 (1.5, 2) も通る" caption="2 円の式の差が、2 交点を通る直線になる">
      <Pair g={g} c={A8} d={B8} />
      <L a={g.o} b={at(g, u.p, u.q)} c={MUTED} w={1.5} dash="4 3" />
      <LineEq g={g} a={6} b={8} c={-25} col={HOT} w={3} />
      <Meets g={g} c={A8} d={B8} />
      <Dot p={g.o} c={MUTED} />
      <Dot p={at(g, u.p, u.q)} c={MUTED} />
      <Dot p={at(g, 1.5, 2)} c={HOT} />
      <Labs g={g} v={[
        { x: -4.6, y: -3.4, s: "C₁", size: 14, anchor: "end" },
        { x: 7.2, y: 7.4, s: "C₂", size: 14, anchor: "start" },
        { x: 6.4, y: -1.2, s: "6x＋8y＝25", c: HOT, size: 15, bold: true, anchor: "start" },
        { x: 3.3, y: 4.2, s: "(3, 4)", c: MUTED, anchor: "start" },
        { x: 2.0, y: 2.0, s: "中点", c: HOT, anchor: "start" },
      ]} />
      <Rows h={326} eq="C₁：x²＋y²−25＝0　C₂：x²＋y²−6x−8y＝0" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_adv_bundle_01_6>>": S6,
  "<<HGS_adv_bundle_01_7>>": S7,
  "<<HGS_adv_bundle_01_9>>": S9,
  "<<HGH_adv_bundle_01_1>>": H1,
  "<<HGH_adv_bundle_01_2>>": H2,
  "<<HGH_adv_bundle_01_3>>": H3,
  "<<HGH_adv_bundle_01_4>>": H4,
  "<<HGH_adv_bundle_01_5>>": H5,
  "<<HGH_adv_bundle_01_6>>": H6,
  "<<HGH_adv_bundle_01_7>>": H7,
  "<<HGH_adv_bundle_01_8>>": H8,
  "<<HGH_adv_bundle_01_9>>": H9,
  "<<HGH_adv_bundle_01_10>>": H10,
};
