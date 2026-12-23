/**
 * 中学幾何 系列32「空間の位置関係と立体の見方」：問題の図（MGS_32_*）とヒント3の図（MGH_32_*）。
 * 立体は 3 次元座標から斜投影で計算して置く。見えない辺は点線（赤い辺も、見えないものは点線のまま）。
 * 問題の図には与えた条件だけ、ヒント3の図は「見つけたこと」を赤でかき足す。
 */
import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, Tick, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

type P3 = [number, number, number];
type Proj = (p: P3) => Pt;
const HOTFILL = "color-mix(in oklch, #d9534f 18%, transparent)";
/** 斜投影：x 右・y 奥（右上 30° に 0.5 倍）・z 上。既存の図 MS32_* と同じ向き。 */
const oblique = (ox: number, oy: number, u: number): Proj => ([x, y, z]) => [ox + u * (x + 0.433 * y), oy - u * (z + 0.25 * y)];
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ---------- 直方体 ABCDEFGH（step1・2。MS32_CUBOID と同じ形・向き） ---------- */

const cp = oblique(60, 175, 34);
const CU: Record<string, Pt> = {
  A: cp([0, 0, 3]), B: cp([6, 0, 3]), C: cp([6, 4, 3]), D: cp([0, 4, 3]),
  E: cp([0, 0, 0]), F: cp([6, 0, 0]), G: cp([6, 4, 0]), H: cp([0, 4, 0]),
};
/** 辺（"AB" など）。H に集まる 3 本は見えないので点線。 */
function CuEdge({ e, c = INK, w = 1.4 }: { e: string; c?: string; w?: number }) {
  return <L a={CU[e[0]]} b={CU[e[1]]} c={c} w={w} dash={e.includes("H") ? "5 4" : undefined} />;
}
const CuNames = () => (
  <g>
    {([["A", -10, -4], ["B", 5, -8], ["C", 9, -4], ["D", -8, -6], ["E", -10, 12], ["F", 2, 17], ["G", 11, 9], ["H", -11, 4]] as [string, number, number][]).map(([n, dx, dy]) => (
      <T key={n} p={[CU[n][0] + dx, CU[n][1] + dy]} s={n} />
    ))}
  </g>
);

function H1() {
  return (
    <Fig h={224} label="直方体 ABCDEFGH。辺 AB と同じ向きの辺 DC、EF、HG の 3 本に色がついている。AB と HG は、ななめの長方形 ABGH の向かい合う辺" caption="赤い 3 本。HG も、長方形 ABGH で AB の向かい">
      <polygon points={poly(CU.A, CU.B, CU.G, CU.H)} fill={FILL} />
      <L a={CU.A} b={CU.H} c={ACC} w={1} dash="3 3" />
      <L a={CU.B} b={CU.G} c={ACC} w={1} dash="3 3" />
      {["AD", "BC", "AE", "BF", "CG", "FG"].map((e) => <CuEdge key={e} e={e} />)}
      {["EH", "DH"].map((e) => <CuEdge key={e} e={e} c={MUTED} w={1} />)}
      <CuEdge e="AB" c={ACC} w={3.4} />
      {["DC", "EF", "HG"].map((e) => <CuEdge key={e} e={e} c={HOT} w={3.2} />)}
      <CuNames />
    </Fig>
  );
}

function H2() {
  const k = 0.18;
  const d = CU.B[0] - CU.A[0];
  return (
    <Fig h={224} label="同じ直方体。直線 AB と平行でも交わりもしない辺 CG、DH、EH、FG の 4 本が赤。AB と交わる AD、AE、BC、BF が青。平行な DC、EF、HG は黒" caption="赤い 4 本は、平行でも交わりもしない">
      <L a={[CU.A[0] - d * k, CU.A[1]]} b={[CU.B[0] + d * k, CU.B[1]]} c={ACC} w={1.4} dash="2 3" />
      {["DC", "EF", "HG"].map((e) => <CuEdge key={e} e={e} w={1.8} />)}
      {["AD", "AE", "BC", "BF"].map((e) => <CuEdge key={e} e={e} c={ACC} w={1.8} />)}
      <CuEdge e="AB" c={ACC} w={3.6} />
      {["CG", "DH", "EH", "FG"].map((e) => <CuEdge key={e} e={e} c={HOT} w={3.2} />)}
      <CuNames />
    </Fig>
  );
}

/* ---------- 正六角柱（step3。MS32_HEX_PRISM と同じ形・向き） ---------- */

const hexAt = (x: number, y: number, z: number): Pt => [180 + 30 * (x + 0.28 * z), 190 - 30 * (y + 0.36 * z)];
const hexRing = (y: number) => [240, 300, 0, 60, 120, 180].map((a) => hexAt(2.2 * Math.cos((a * Math.PI) / 180), y, 2.2 * Math.sin((a * Math.PI) / 180)));

function H3() {
  const b = hexRing(0);
  const t = hexRing(4);
  // 直線 AB と直線 CD の交点（底面の上。正六角形の辺を延ばすと、BC の外に正三角形ができる）
  const X = hexAt(2.2 * 1.5, 0, -2.2 * Math.sin(Math.PI / 3));
  const next = (i: number) => (i + 1) % 6;
  const ext = (p: Pt, q: Pt, k: number): Pt => [q[0] + (q[0] - p[0]) * k, q[1] + (q[1] - p[1]) * k];
  const hidB = [false, false, true, true, true, false];
  const hidV = [false, false, false, true, true, false];
  const skT = [false, true, true, false, true, true]; // HI・IJ・KL・LG
  const skV = [false, false, true, true, true, true]; // CI・DJ・EK・FL
  const bo: Pt[] = [[-6, 18], [0, 18], [13, 0], [11, -3], [-8, -2], [-13, 5]];
  const to: Pt[] = [[11, -7], [-8, -7], [13, 4], [8, -6], [-8, -6], [-12, 3]];
  return (
    <Fig h={262} label="正六角柱。直線 AB とねじれの位置にある辺は、上の底面の HI、IJ、KL、LG と、側面の CI、DJ、EK、FL の 8 本で、赤い。下の底面では、CD を延長すると AB の延長と交わる" caption="赤い 8 本。CD は、延長すると AB と交わる">
      <polygon points={poly(...b)} fill={FILL} />
      {b.map((p, i) => <L key={`b${i}`} a={p} b={b[next(i)]} c={hidB[i] ? MUTED : INK} w={hidB[i] ? 1 : 1.4} dash={hidB[i] ? "4 3" : undefined} />)}
      <L a={b[3]} b={b[2]} c={ACC} w={2} dash="5 4" />
      <L a={b[2]} b={ext(b[3], X, 0.12)} c={ACC} w={1.4} dash="2 3" />
      <L a={b[1]} b={ext(b[1], X, 0.35)} c={ACC} w={1.4} dash="2 3" />
      <L a={b[0]} b={b[1]} c={ACC} w={3.4} />
      <Dot p={X} c={ACC} />
      <T p={[X[0] + 8, X[1] - 8]} s="交わる" size={12} c={ACC} anchor="start" />
      {t.map((p, i) => <L key={`t${i}`} a={p} b={t[next(i)]} c={skT[i] ? HOT : INK} w={skT[i] ? 3 : 1.6} />)}
      {b.map((p, i) => <L key={`v${i}`} a={p} b={t[i]} c={skV[i] ? HOT : INK} w={skV[i] ? 3 : 1.6} dash={hidV[i] ? "5 4" : undefined} />)}
      {b.map((p, i) => <T key={`nb${i}`} p={[p[0] + bo[i][0], p[1] + bo[i][1]]} s={"ABCDEF"[i]} size={13} />)}
      {t.map((p, i) => <T key={`nt${i}`} p={[p[0] + to[i][0], p[1] + to[i][1]]} s={"GHIJKL"[i]} size={13} />)}
    </Fig>
  );
}

/* ---------- 立方体（step4・5・7・9） ---------- */

/** 1 辺 a の立方体の辺。左奥の下に集まる 3 本は点線。 */
function CubeEdges({ p, a, w = 1.5 }: { p: Proj; a: number; w?: number }) {
  const hid: [P3, P3][] = [[[0, a, 0], [0, 0, 0]], [[0, a, 0], [a, a, 0]], [[0, a, 0], [0, a, a]]];
  const vis: [P3, P3][] = [
    [[0, 0, 0], [a, 0, 0]], [[a, 0, 0], [a, a, 0]], [[0, 0, 0], [0, 0, a]], [[a, 0, 0], [a, 0, a]], [[a, a, 0], [a, a, a]],
    [[0, 0, a], [a, 0, a]], [[a, 0, a], [a, a, a]], [[a, a, a], [0, a, a]], [[0, a, a], [0, 0, a]],
  ];
  return (
    <g>
      {hid.map(([s, e], i) => <L key={`h${i}`} a={p(s)} b={p(e)} c={MUTED} w={1} dash="4 3" />)}
      {vis.map(([s, e], i) => <L key={`v${i}`} a={p(s)} b={p(e)} w={w} />)}
    </g>
  );
}
type Face = "front" | "back" | "left" | "right" | "top" | "bottom";
const facePts = (f: Face, a: number): P3[] => {
  const k = { front: [1, 0], back: [1, a], left: [0, 0], right: [0, a], bottom: [2, 0], top: [2, a] }[f];
  const [ax, v] = k;
  return ([[0, 0], [a, 0], [a, a], [0, a]] as [number, number][]).map(([s, t]) => (ax === 0 ? [v, s, t] : ax === 1 ? [s, v, t] : [s, t, v]));
};
const FaceFill = ({ p, f, a, fill }: { p: Proj; f: Face; a: number; fill: string }) => <polygon points={poly(...facePts(f, a).map(p))} fill={fill} />;
/** 面の中央（文字の高さの分だけ下げる）。 */
const faceMid = (p: Proj, f: Face, a: number): Pt => {
  const m = p(facePts(f, a).reduce<P3>((s, q) => [s[0] + q[0] / 4, s[1] + q[1] / 4, s[2] + q[2] / 4], [0, 0, 0]));
  return [m[0], m[1] + 5];
};

const p4 = oblique(104, 170, 1);
function S4() {
  const a = 112;
  return (
    <Fig h={208} label="立方体の見取図。上の面に色がついている。見えない辺は点線" caption="色のついた面に垂直な面は、いくつ？">
      <FaceFill p={p4} f="top" a={a} fill={FILL} />
      <CubeEdges p={p4} a={a} />
      <T p={faceMid(p4, "top", a)} s="この面" c={ACC} size={13} bold />
    </Fig>
  );
}
/** 見取図の上の直角の印（v から 3 次元の向き d1・d2 へ）。 */
const Sq3 = ({ p, v, d1, d2 }: { p: Proj; v: P3; d1: P3; d2: P3 }) => {
  const k = 13;
  const add = (...d: P3[]): P3 => d.reduce<P3>((s, e) => [s[0] + e[0] * k, s[1] + e[1] * k, s[2] + e[2] * k], v);
  return <polyline points={poly(p(add(d1)), p(add(d1, d2)), p(add(d2)))} fill="none" stroke={HOT} strokeWidth="1.6" />;
};
function H4() {
  const a = 112, m = a / 2;
  const down: P3 = [0, 0, -1];
  return (
    <Fig h={216} label="立方体の見取図。上の面に垂直な、前、後、左、右の 4 つの面に赤で名前がついている。後と左の面は見えない側。下の面は上の面と平行" caption="前・後・左・右の 4 つは垂直。下だけは平行">
      <FaceFill p={p4} f="top" a={a} fill={FILL} />
      <FaceFill p={p4} f="front" a={a} fill={HOTFILL} />
      <FaceFill p={p4} f="right" a={a} fill={HOTFILL} />
      <CubeEdges p={p4} a={a} />
      <L a={p4([0, a, 0])} b={p4([0, 0, 0])} c={HOT} w={2} dash="5 4" />
      <L a={p4([0, a, 0])} b={p4([a, a, 0])} c={HOT} w={2} dash="5 4" />
      <L a={p4([0, a, 0])} b={p4([0, a, a])} c={HOT} w={2} dash="5 4" />
      <Sq3 p={p4} v={[a, 0, a]} d1={[0, 1, 0]} d2={down} />
      <Sq3 p={p4} v={[a, 0, a]} d1={[-1, 0, 0]} d2={down} />
      <T p={[p4([a * 0.25, 0, m])[0], p4([a * 0.25, 0, m])[1] + 5]} s="前" c={HOT} size={16} bold />
      <T p={faceMid(p4, "right", a)} s="右" c={HOT} size={16} bold />
      <T p={[p4([0, 0, m])[0] - 8, p4([0, 0, m])[1] + 2]} s="左（うら側）" c={HOT} size={13} bold anchor="end" />
      <T p={[p4([m, a, a])[0], p4([m, a, a])[1] - 8]} s="後（うら側）" c={HOT} size={13} bold />
      <T p={[p4([a * 0.62, m, a])[0], p4([a * 0.62, m, a])[1] + 5]} s="この面" c={ACC} size={13} bold />
      <T p={[p4([m, 0, 0])[0], p4([m, 0, 0])[1] + 17]} s="下（平行）" size={12} />
    </Fig>
  );
}

function H5() {
  const s = 38, ox = 12, oy = 42;
  const cells: [number, number, number][] = [[0, 0, 4], [0, 1, 1], [1, 1, 2], [1, 2, 6], [2, 2, 5], [2, 3, 3]];
  const a = 104;
  const p = oblique(204, 168, 1);
  const hot = (n: number) => n === 1 || n === 5;
  const seat: [Face, number][] = [["back", 1], ["left", 4], ["right", 6], ["top", 3], ["bottom", 2], ["front", 5]];
  return (
    <Fig h={206} label="左に立方体の展開図、右に組み立てた立方体。面 2 が床、面 1 が奥、面 5 が手前、面 4 が左、面 6 が右、面 3 が天井。面 1 と面 5 が向かい合う" caption="2 を床にすると、奥が 1、手前が 5">
      {cells.map(([r, c, n]) => (
        <g key={n}>
          <rect x={ox + c * s} y={oy + r * s} width={s} height={s} fill={hot(n) ? HOTFILL : n === 2 ? FILL : "none"} stroke={INK} strokeWidth="1.4" />
          <T p={[ox + c * s + s / 2, oy + r * s + s / 2 + 6]} s={String(n)} size={17} bold c={hot(n) ? HOT : n === 2 ? ACC : INK} />
        </g>
      ))}
      <L a={[172, 100]} b={[192, 100]} c={MUTED} />
      <Head from={[172, 100]} to={[195, 100]} c={MUTED} />
      <FaceFill p={p} f="bottom" a={a} fill={FILL} />
      <FaceFill p={p} f="back" a={a} fill={HOTFILL} />
      <FaceFill p={p} f="front" a={a} fill={HOTFILL} />
      <CubeEdges p={p} a={a} />
      {seat.map(([f, n]) => <T key={n} p={[faceMid(p, f, a)[0] - (n === 1 ? 13 : 0), faceMid(p, f, a)[1] + 1]} s={String(n)} size={17} bold c={hot(n) ? HOT : n === 2 ? ACC : INK} />)}
    </Fig>
  );
}

function H6() {
  const u = 17, cx = 180, cy = 118;
  const rx = 8 * u, ry = rx * 0.3;
  const top: Pt = [cx, cy - 5 * u], l: Pt = [cx - rx, cy], r: Pt = [cx + rx, cy], o: Pt = [cx, cy];
  return (
    <Fig h={226} label="円錐を、回転の軸をふくむ平面で切った図。軸の右に、2 辺が 8 センチメートルと 5 センチメートルの直角三角形、左にその鏡うつし。底辺は 8 たす 8 で 16 センチメートル" caption="軸の両側に同じ直角三角形。底辺は 8＋8">
      <path d={`M ${l[0]} ${cy} A ${rx} ${ry} 0 0 1 ${r[0]} ${cy}`} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      <path d={`M ${l[0]} ${cy} A ${rx} ${ry} 0 0 0 ${r[0]} ${cy}`} fill="none" stroke={INK} strokeWidth="1.4" />
      <polygon points={poly(top, l, o)} fill={HOTFILL} />
      <polygon points={poly(top, r, o)} fill={FILL} />
      <L a={top} b={l} w={1.6} />
      <L a={top} b={r} w={1.6} />
      <L a={[cx, top[1] - 12]} b={[cx, cy + 8]} dash="6 3" w={1.2} />
      <Sq v={o} p={r} q={top} />
      <Sq v={o} p={l} q={top} />
      <L a={l} b={o} c={HOT} w={3.4} />
      <L a={o} b={r} c={HOT} w={3.4} />
      <Tick a={l} b={o} c={HOT} />
      <Tick a={o} b={r} c={HOT} />
      <T p={[cx + 7, cy - 46]} s="5 cm" size={13} anchor="start" />
      <T p={[cx - rx / 2, cy + 21]} s="8 cm" c={HOT} bold />
      <T p={[cx + rx / 2, cy + 21]} s="8 cm" c={HOT} bold />
      <Dim a={[l[0], cy + ry + 14]} b={[r[0], cy + ry + 14]} />
      <T p={[cx, cy + ry + 33]} s="16 cm" size={16} c={HOT} bold />
    </Fig>
  );
}

const p7 = oblique(94, 180, 1);
function S7() {
  const a = 120;
  const cut: P3[] = [[a * 0.35, 0, a], [a, 0, a * 0.4], [a, a * 0.75, a]];
  return (
    <Fig h={216} label="立方体の見取図。1 つの平面で角を切ると、切り口が三角形になっている例" caption="切り方の一例。辺の数は、最も多くていくつ？">
      <CubeEdges p={p7} a={a} />
      <polygon points={poly(...cut.map(p7))} fill={FILL} stroke={ACC} strokeWidth="2" strokeLinejoin="round" />
      <T p={[p7([a * 0.71, a * 0.22, a * 0.78])[0], p7([a * 0.71, a * 0.22, a * 0.78])[1] + 2]} s="切り口" c={ACC} size={12} bold />
    </Fig>
  );
}
function H7() {
  const a = 120, m = a / 2;
  const v: P3[] = [[m, 0, 0], [0, 0, m], [0, m, a], [m, a, a], [a, a, m], [a, m, 0]];
  const q = v.map(p7);
  const c = p7([m, m, m]);
  const hid = [false, true, false, true, false, true];
  const names = ["前", "左", "上", "後", "右", "下"];
  return (
    <Fig h={216} label="立方体の 6 つの辺の中点を通る平面で切った正六角形の切り口。6 本の辺が、前、左、上、後、右、下の面に 1 本ずつのっている" caption="切り口の辺は、1 つの面に 1 本ずつ。面は 6 つ">
      <polygon points={poly(...q)} fill={HOTFILL} />
      <CubeEdges p={p7} a={a} />
      {q.map((s, i) => <L key={i} a={s} b={q[(i + 1) % 6]} c={HOT} w={3} dash={hid[i] ? "5 4" : undefined} />)}
      {q.map((s, i) => <Dot key={i} p={s} c={HOT} />)}
      {q.map((s, i) => {
        const e = mid(s, q[(i + 1) % 6]);
        const d = Math.hypot(e[0] - c[0], e[1] - c[1]);
        const k = (d - (i === 3 ? 10 : 17)) / d;
        return <T key={i} p={[c[0] + (e[0] - c[0]) * k, c[1] + (e[1] - c[1]) * k + 5]} s={names[i]} c={HOT} bold />;
      })}
    </Fig>
  );
}

/* ---------- 正二十面体（step8）：ばらの正三角形と、1 つの頂点のまわり ---------- */

/** 1 辺 1 の正三角形 5 枚が集まった頂点と、そのまわりの正五角形。ななめ上（55°）から見る。 */
function cap(o: Pt, u: number) {
  const R = 1 / (2 * Math.sin(Math.PI / 5));
  const h = Math.sqrt(1 - R * R);
  const e = (55 * Math.PI) / 180;
  const pr = (x: number, y: number, z: number): Pt => [o[0] + u * x, o[1] - u * (z * Math.cos(e) + y * Math.sin(e))];
  return { top: pr(0, 0, h), ring: range(5).map((k) => pr(R * Math.cos(((90 + 72 * k) * Math.PI) / 180), R * Math.sin(((90 + 72 * k) * Math.PI) / 180), 0)) };
}
/** 三角形の角 v（となりが p・q）に色をつける。 */
const Corner = ({ v, p, q, k = 0.24 }: { v: Pt; p: Pt; q: Pt; k?: number }) => (
  <polygon points={poly(v, [v[0] + (p[0] - v[0]) * k, v[1] + (p[1] - v[1]) * k], [v[0] + (q[0] - v[0]) * k, v[1] + (q[1] - v[1]) * k])} fill={HOT} />
);
const TRI: Pt[] = [[24, 118], [104, 118], [64, 118 - 80 * Math.sin(Math.PI / 3)]];
const CAP = cap([258, 90], 80);
const IcoParts = () => (
  <g>
    <polygon points={poly(...TRI)} fill={FILL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <T p={[112, 92]} s="× 20 枚" size={15} anchor="start" />
    {CAP.ring.map((p, i) => <polygon key={i} points={poly(CAP.top, p, CAP.ring[(i + 1) % 5])} fill={FILL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />)}
  </g>
);
function S8() {
  return (
    <Fig h={196} label="左に正三角形が 1 枚あり、20 枚と書いてある。右に、1 つの頂点に正三角形が 5 枚集まった様子。頂点の数は はてな" caption="どの頂点にも 5 枚ずつ。頂点は全部で何個？">
      <IcoParts />
      <T p={[64, 140]} s="正三角形" size={13} />
      <Dot p={CAP.top} c={ACC} />
      <T p={[258, 160]} s="1 つの頂点に 5 枚" size={13} />
    </Fig>
  );
}
function H8() {
  return (
    <Fig h={222} label="正三角形 20 枚に、角は 20 かける 3 で 60 個。1 つの頂点に角が 5 個ずつ集まるので、頂点は 60 わる 5 で 12 個" caption="頂点をつくるのは、面の角。5 個で 1 つの頂点">
      <IcoParts />
      {TRI.map((v, i) => <Corner key={i} v={v} p={TRI[(i + 1) % 3]} q={TRI[(i + 2) % 3]} />)}
      {CAP.ring.map((p, i) => <Corner key={i} v={CAP.top} p={p} q={CAP.ring[(i + 1) % 5]} k={0.3} />)}
      {CAP.ring.map((p, i) => <L key={i} a={CAP.top} b={p} w={1.6} />)}
      <T p={[24, 142]} s="角は 20×3＝60 個" size={13} anchor="start" />
      <T p={[258, 160]} s="1 つの頂点に角 5 個" size={13} />
      <T p={[180, 188]} s="60÷5＝12 個" size={16} c={HOT} bold />
    </Fig>
  );
}

/* ---------- 辺 12 本・頂点 8 個（step9） ---------- */

const BARS: [Pt, Pt][] = range(12).map((i) => {
  const x = 22 + (i % 3) * 34, y = 34 + Math.floor(i / 3) * 24;
  return [[x, y], [x + 22, y]];
});
const PTS: Pt[] = range(8).map((i) => [158 + (i % 2) * 28, 34 + Math.floor(i / 2) * 24]);
function S9() {
  return (
    <Fig h={176} label="正多面体の辺 12 本をばらばらに、頂点 8 個を点でならべた図。面の数は はてな" caption="どんな面が何枚？ 辺 12 本、頂点 8 個の正多面体">
      {BARS.map(([a, b], i) => <L key={i} a={a} b={b} w={2.4} />)}
      {PTS.map((p, i) => <Dot key={i} p={p} />)}
      <T p={[67, 134]} s="辺 12 本" />
      <T p={[172, 134]} s="頂点 8 個" />
      <T p={[284, 134]} s="面" />
      <Q p={[284, 78]} s="? つ" />
    </Fig>
  );
}
function H9() {
  const a = 78;
  const p = oblique(222, 122, 1);
  const v: P3 = [a, 0, a];
  return (
    <Fig h={210} label="辺 12 本のはしは 24 個。頂点 8 個に 3 個ずつ集まる。右の立方体では、1 つの頂点に辺が 3 本、面が 3 枚集まり、面は 6 つ" caption="はし 24 個を 8 つの頂点に配ると、3 本ずつ">
      {BARS.map(([s, e], i) => (
        <g key={i}>
          <L a={s} b={e} w={2.4} />
          <Dot p={s} c={HOT} />
          <Dot p={e} c={HOT} />
        </g>
      ))}
      {PTS.map((q, i) => (
        <g key={i}>
          {[90, 210, 330].map((d) => <L key={d} a={q} b={[q[0] + 10 * Math.cos((d * Math.PI) / 180), q[1] - 10 * Math.sin((d * Math.PI) / 180)]} c={HOT} w={1.8} />)}
          <Dot p={q} />
        </g>
      ))}
      <T p={[67, 134]} s="辺 12 本" />
      <T p={[67, 154]} s="はし 24 個" c={HOT} size={13} bold />
      <T p={[172, 134]} s="頂点 8 個" />
      <T p={[172, 154]} s="24÷8＝3 本" c={HOT} size={13} bold />
      <CubeEdges p={p} a={a} />
      {([[0, 0, a], [a, a, a], [a, 0, 0]] as P3[]).map((q, i) => <L key={i} a={p(v)} b={p(q)} c={HOT} w={3} />)}
      <Dot p={p(v)} />
      <T p={[284, 154]} s="面の角 24÷4＝6" size={13} />
      <T p={[284, 177]} s="面は 6 つ" size={16} c={HOT} bold />
    </Fig>
  );
}

/* ---------- 正六角形 8 つと正方形 6 つの立体（step10。MS32_TRUNC_OCT と同じ見える面） ---------- */

const shift = (list: [number, number][]): Pt[] => list.map(([x, y]) => [x - 68, y - 42]);
const TO_HEX: Pt[][] = ([
  [[206.8, 75.6], [149.8, 80.5], [129.5, 131.4], [166.3, 177.5], [223.4, 172.7], [243.6, 121.7]],
  [[166.3, 177.5], [129.5, 211.7], [149.8, 241.1], [206.8, 236.2], [243.6, 202.0], [223.4, 172.7]],
  [[133.2, 63.8], [96.4, 98.0], [76.2, 148.9], [92.7, 165.6], [129.5, 131.4], [149.8, 80.5]],
  [[92.7, 165.6], [76.2, 148.9], [96.4, 178.3], [133.2, 224.4], [149.8, 241.1], [129.5, 211.7]],
] as [number, number][][]).map(shift);
const TO_SQ: Pt[][] = ([
  [[223.4, 172.7], [243.6, 202.0], [263.8, 151.1], [243.6, 121.7]],
  [[190.2, 58.9], [133.2, 63.8], [149.8, 80.5], [206.8, 75.6]],
  [[129.5, 131.4], [92.7, 165.6], [129.5, 211.7], [166.3, 177.5]],
] as [number, number][][]).map(shift);

function H10() {
  const s = 30; // ばらの面の 1 辺
  const hc: Pt = [240, 62];
  const w = s * Math.sin(Math.PI / 3);
  const hex: Pt[] = [30, 90, 150, 210, 270, 330].map((d) => [hc[0] + s * Math.cos((d * Math.PI) / 180), hc[1] - s * Math.sin((d * Math.PI) / 180)]);
  const sx = hc[0] + w + 30;
  return (
    <Fig h={244} label="正六角形と正方形が 1 本の辺ではり合わさった立体と、その 2 つの面をはなした図。ばらの辺は 48 本と 24 本で 72 本。2 本ずつはり合わさって 36 本" caption="1 本の辺は、2 つの面の辺がはり合わさったもの">
      {TO_HEX.map((f, i) => <polygon key={`h${i}`} points={poly(...f)} fill={FILL} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />)}
      {TO_SQ.map((f, i) => <polygon key={`s${i}`} points={poly(...f)} fill="color-mix(in oklch, var(--muted) 18%, transparent)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />)}
      <L a={TO_HEX[0][4]} b={TO_HEX[0][5]} c={HOT} w={4} />
      <polygon points={poly(...hex)} fill={FILL} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <rect x={sx} y={hc[1] - s / 2} width={s} height={s} fill="color-mix(in oklch, var(--muted) 18%, transparent)" stroke={INK} strokeWidth="1.4" />
      <L a={hex[0]} b={hex[5]} c={HOT} w={4} />
      <L a={[sx, hc[1] - s / 2]} b={[sx, hc[1] + s / 2]} c={HOT} w={4} />
      <L a={[hc[0] + w + 7, hc[1]]} b={[sx - 7, hc[1]]} c={HOT} w={1.2} />
      <Head from={[sx - 14, hc[1]]} to={[sx - 4, hc[1]]} c={HOT} />
      <Head from={[hc[0] + w + 14, hc[1]]} to={[hc[0] + w + 4, hc[1]]} c={HOT} />
      <T p={[214, 122]} s="正六角形 6×8＝48 本" size={13} anchor="start" />
      <T p={[214, 143]} s="正方形　 4×6＝24 本" size={13} anchor="start" />
      <T p={[214, 170]} s="合わせて 72 本" size={13} anchor="start" />
      <T p={[214, 196]} s="72÷2＝36 本" size={16} c={HOT} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_32_4>>": S4,
  "<<MGS_32_7>>": S7,
  "<<MGS_32_8>>": S8,
  "<<MGS_32_9>>": S9,
  "<<MGH_32_1>>": H1,
  "<<MGH_32_2>>": H2,
  "<<MGH_32_3>>": H3,
  "<<MGH_32_4>>": H4,
  "<<MGH_32_5>>": H5,
  "<<MGH_32_6>>": H6,
  "<<MGH_32_7>>": H7,
  "<<MGH_32_8>>": H8,
  "<<MGH_32_9>>": H9,
  "<<MGH_32_10>>": H10,
};
