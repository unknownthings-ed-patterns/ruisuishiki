/** 高校・ベクトル 系列10「空間ベクトル」：問題の図（HGS）とヒント3の図（HGH）。
 *  前半の共通部品（空間の点を画面に落とす式・四面体・座標軸・直角の印）は、系列11〜13 の図でも使う。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, poly, rad, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/* ---------- 空間の共通部品 ---------- */

export type V3 = [number, number, number];
export const HID = "4 3";
export const HOTFILL = "color-mix(in oklch, #d9534f 16%, transparent)";

/** 重みつきの和（重みの合計は 1）。空間の内分点・重心・平面の上の点は、画面に落としたあとも同じ重みで決まる。 */
export const comb = (...ws: [number, Pt][]): Pt => [ws.reduce((s, [w, p]) => s + w * p[0], 0), ws.reduce((s, [w, p]) => s + w * p[1], 0)];
export const mid = (a: Pt, b: Pt, t = 0.5): Pt => comb([1 - t, a], [t, b]);
export const off = (p: Pt, dx: number, dy: number): Pt => [p[0] + dx, p[1] + dy];
export const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
export const sub3 = (a: V3, b: V3): V3 => add3(a, b, -1);
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mul3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const uni3 = (a: V3): V3 => mul3(a, 1 / Math.sqrt(dot3(a, a)));
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** *太字* を混ぜて書ける文字。ベクトルの名前は *a* のように太字にする。 */
export function X({ p, s, c = INK, size = 14, anchor = "middle", bold = false }: { p: Pt; s: string; c?: string; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  return (
    <text x={p[0]} y={p[1]} fontSize={size} fill={c} textAnchor={anchor} fontWeight={bold ? 700 : 400}>
      {s.split("*").map((t, i) => (i % 2 ? <tspan key={i} fontWeight={800}>{t}</tspan> : t))}
    </text>
  );
}
/** 矢印 a→b。線は矢じりの根もとで止める。 */
export function Ar({ a, b, c = INK, w = 1.8, dash, s = 9 }: { a: Pt; b: Pt; c?: string; w?: number; dash?: string; s?: number }) {
  const u = unit(a, b);
  return (
    <g>
      <L a={a} b={[b[0] - u[0] * (s - 1), b[1] - u[1] * (s - 1)]} c={c} w={w} dash={dash} />
      <Head from={a} to={b} c={c} s={s} />
    </g>
  );
}

/** 四面体の 4 頂点（頂上・左・手前・右）。長さの条件がない問題は、どれもこの形を使う。 */
export type Tet = { o: Pt; a: Pt; b: Pt; c: Pt };
export const tet = (k = 1, dx = 0, dy = 0): Tet => {
  const f = (x: number, y: number): Pt => [x * k + dx, y * k + dy];
  return { o: f(175, 28), a: f(40, 148), b: f(120, 212), c: f(325, 150) };
};
/** 頂上から 3 本の矢印が出る四面体。hid は見えない辺（既定は左と右を結ぶ辺）。 */
export function TetBase({ t, names, vec, hid = ["ac"], at = 0.82, children }: { t: Tet; names: string; vec?: string; hid?: string[]; at?: number; children?: ReactNode }) {
  const d = (e: string) => (hid.includes(e) ? HID : undefined);
  return (
    <g>
      <L a={t.a} b={t.b} dash={d("ab")} w={1.4} />
      <L a={t.b} b={t.c} dash={d("bc")} w={1.4} />
      <L a={t.a} b={t.c} dash={d("ac")} w={1.1} c={MUTED} />
      <Ar a={t.o} b={t.a} dash={d("oa")} />
      <Ar a={t.o} b={t.b} dash={d("ob")} />
      <Ar a={t.o} b={t.c} dash={d("oc")} />
      <T p={off(t.o, 0, -8)} s={names[0]} />
      <T p={off(t.a, -11, 5)} s={names[1]} />
      <T p={off(t.b, 0, 17)} s={names[2]} />
      <T p={off(t.c, 12, 5)} s={names[3]} />
      {vec && <X p={off(mid(t.o, t.a, at), -11, -3)} s={`*${vec[0]}*`} c={ACC} size={15} />}
      {vec && <X p={off(mid(t.o, t.b, at), -10, 4)} s={`*${vec[1]}*`} c={ACC} size={15} />}
      {vec && <X p={off(mid(t.o, t.c, at), 9, -5)} s={`*${vec[2]}*`} c={ACC} size={15} />}
      {children}
    </g>
  );
}

/** 内積の表（aa, bb, cc, ab, bc, ca）から、四面体 OABC の実際の座標を出す。 */
export function gram(aa: number, bb: number, cc: number, ab: number, bc: number, ca: number) {
  const ax = Math.sqrt(aa);
  const bx = ab / ax;
  const by = Math.sqrt(bb - bx * bx);
  const cx = ca / ax;
  const cy = (bc - bx * cx) / by;
  const a: V3 = [ax, 0, 0], b: V3 = [bx, by, 0], c: V3 = [cx, cy, Math.sqrt(cc - cx * cx - cy * cy)];
  return { a, b, c };
}
/** 平面 ABC を水平な床、O を上に置いて、方位 th・仰角 ph から見た図に落とす。o は O の画面の位置、s は長さ 1 の画面での大きさ。 */
export function floorView({ a, b, c }: { a: V3; b: V3; c: V3 }, th: number, ph: number, hand: 1 | -1, o: Pt, s: number) {
  const e1 = uni3(sub3(c, b));
  const n0 = uni3(cross(sub3(a, b), sub3(c, b)));
  const n = dot3(a, n0) > 0 ? mul3(n0, -1) : n0;
  const e2 = mul3(cross(n, e1), hand);
  return (p: V3): Pt => {
    const x = dot3(p, e1), y = dot3(p, e2), z = dot3(p, n);
    const d = x * Math.sin(rad(th)) + y * Math.cos(rad(th));
    return [o[0] + s * (x * Math.cos(rad(th)) - y * Math.sin(rad(th))), o[1] - s * (d * Math.sin(rad(ph)) + z * Math.cos(rad(ph)))];
  };
}

/** xyz 座標の見取図：x は手前左、y は右、z は上。az・el は見る向き（方位・仰角）、o は原点の位置、s は 1 目盛り。 */
export const view = (o: Pt, s: number, az = 15, el = 30) => {
  const ca = Math.cos(rad(az)), sa = Math.sin(rad(az)), ce = Math.cos(rad(el)), se = Math.sin(rad(el));
  return (x: number, y: number, z: number): Pt => [o[0] + s * (-sa * x + ca * y), o[1] + s * (se * (ca * x + sa * y) - ce * z)];
};
export type Pr = (x: number, y: number, z: number) => Pt;
/** 座標軸。範囲は各軸の [最小, 最大]。 */
export function Ax3({ pr, x, y, z, o = [-9, 14], xl = [-9, 5] }: { pr: Pr; x: Pt; y: Pt; z: Pt; o?: Pt; xl?: Pt }) {
  const ends: [Pt, Pt, string, Pt][] = [
    [pr(x[0], 0, 0), pr(x[1], 0, 0), "x", xl],
    [pr(0, y[0], 0), pr(0, y[1], 0), "y", [10, 5]],
    [pr(0, 0, z[0]), pr(0, 0, z[1]), "z", [-10, 6]],
  ];
  return (
    <g>
      {ends.map(([a, b, s, d]) => (
        <g key={s}>
          <L a={a} b={b} c={MUTED} w={1.1} />
          <Head from={a} to={b} c={MUTED} />
          <T p={off(b, d[0], d[1])} s={s} c={MUTED} size={13} it />
        </g>
      ))}
      <T p={off(pr(0, 0, 0), o[0], o[1])} s="O" size={13} />
    </g>
  );
}
/** 空間の直角の印。v から p・q の向きへ、実際の長さ k だけ進んだところを結ぶ。 */
export function Sq3({ pr, v, p, q, k, c = INK, w = 1.2 }: { pr: (v: V3) => Pt; v: V3; p: V3; q: V3; k: number; c?: string; w?: number }) {
  const a = mul3(uni3(sub3(p, v)), k), b = mul3(uni3(sub3(q, v)), k);
  return <polyline points={poly(pr(add3(v, a)), pr(add3(add3(v, a), b)), pr(add3(v, b)))} fill="none" stroke={c} strokeWidth={w} />;
}

/* ---------- 前半：四面体 ABCD（step1〜4） ---------- */

const F = tet();
const [A, B, C, D] = [F.o, F.a, F.b, F.c];
const G = comb([1 / 3, B], [1 / 3, C], [1 / 3, D]);

/** 右下に置く、ベクトルの名前の約束。 */
const Names = () => <X p={[352, 226]} s="AB ＝ *b*、AC ＝ *c*、AD ＝ *d*" size={12} c={MUTED} anchor="end" />;

/** 辺の上の点に点と名前、両側に比。d は名前の、r は比の置き場所。 */
function On({ a, b, t, n, d, m1, m2, r, c = INK }: { a: Pt; b: Pt; t: number; n: string; d: Pt; m1?: string; m2?: string; r?: Pt; c?: string }) {
  const p = mid(a, b, t);
  return (
    <g>
      <Dot p={p} c={c} />
      <T p={off(p, d[0], d[1])} s={n} />
      {m1 && r && <T p={off(mid(a, p), r[0], r[1])} s={m1} c={ACC} size={13} />}
      {m2 && r && <T p={off(mid(p, b), r[0], r[1])} s={m2} c={ACC} size={13} />}
    </g>
  );
}

function S1() {
  const M = mid(C, D, 0.3);
  return (
    <Fig h={262} label="四面体 ABCD。A から B、C、D へベクトル b、c、d が出ている。辺 CD の上に CM 対 MD が 3 対 7 の点 M があり、A から M へ矢印が引かれている" caption="AM を b、c、d で表すと？">
      <TetBase t={F} names="ABCD" vec="bcd" />
      <Ar a={A} b={M} c={ACC} w={2} />
      <On a={C} b={D} t={0.3} n="M" d={[4, 18]} m1="3" m2="7" r={[5, 17]} />
    </Fig>
  );
}
function H1() {
  const M = mid(C, D, 0.3);
  return (
    <Fig h={262} label="四面体 ABCD で、A から C へ、C から M へとつなぐ赤い道。CM は CD の 10 分の 3 なので、AM は 10 分の 7 c と 10 分の 3 d の和" caption="A → C → M と寄り道。b は通らない">
      <TetBase t={F} names="ABCD" vec="bcd" />
      <Ar a={A} b={M} c={INK} w={2} />
      <Ar a={A} b={C} c={HOT} w={2.8} />
      <Ar a={C} b={M} c={HOT} w={2.8} />
      <On a={C} b={D} t={0.3} n="M" d={[6, 18]} m1="3" m2="7" r={[-2, -5]} />
      <X p={[204, 226]} s="CM ＝ 3/10（*d* − *c*）" c={HOT} anchor="start" />
      <X p={[352, 20]} s="AM ＝" size={13} anchor="end" />
      <X p={[352, 40]} s="7/10 *c* ＋ 3/10 *d*" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}

/** step2〜4：K（AB の k）・L（BC の l）・M（CD の m）と三角形 KLM の重心 G′。 */
const KLM = (k: number, l: number, m: number) => {
  const K = mid(A, B, k), Lp = mid(B, C, l), M = mid(C, D, m);
  return { K, Lp, M, Gp: comb([1 / 3, K], [1 / 3, Lp], [1 / 3, M]) };
};
function Tri({ v, dash }: { v: ReturnType<typeof KLM>; dash?: string }) {
  return <polygon points={poly(v.K, v.Lp, v.M)} fill={FILL} stroke={ACC} strokeWidth="1.4" strokeDasharray={dash} />;
}
function S2() {
  const v = KLM(5 / 8, 3 / 4, 3 / 10);
  return (
    <Fig h={262} label="四面体 ABCD の辺 AB を 5 対 3 に分ける点 K、辺 BC を 3 対 1 に分ける点 L、辺 CD を 3 対 7 に分ける点 M を結んだ三角形 KLM と、その重心 G′" caption="重心 G′ を A から見ると？">
      <TetBase t={F} names="ABCD" />
      <Tri v={v} />
      <On a={A} b={B} t={5 / 8} n="K" d={[-12, -4]} m1="5" m2="3" r={[-10, -5]} />
      <On a={B} b={C} t={3 / 4} n="L" d={[-12, 9]} m1="3" m2="1" r={[-5, 14]} />
      <On a={C} b={D} t={3 / 10} n="M" d={[4, 18]} m1="3" m2="7" r={[5, 17]} />
      <Ar a={A} b={v.Gp} c={ACC} w={2} />
      <Dot p={v.Gp} c={ACC} />
      <T p={off(v.Gp, -15, 5)} s="G′" />
    </Fig>
  );
}
function H2() {
  const v = KLM(5 / 8, 3 / 4, 3 / 10);
  return (
    <Fig h={262} label="三角形 KLM の 3 つの頂点に、c の係数を書いた図。K は 0、L は 4 分の 3、M は 10 分の 7。重心 G′ の c の係数は、その平均の 60 分の 29" caption="c の係数は、K・L・M の 3 つの平均">
      <TetBase t={F} names="ABCD" />
      <Names />
      <Tri v={v} />
      <On a={A} b={B} t={5 / 8} n="K" d={[-12, -4]} m1="5" m2="3" r={[-10, -5]} />
      <On a={B} b={C} t={3 / 4} n="L" d={[-12, 9]} m1="3" m2="1" r={[-5, 14]} />
      <On a={C} b={D} t={3 / 10} n="M" d={[4, 18]} m1="3" m2="7" r={[5, 17]} />
      <Ar a={A} b={v.Gp} c={HOT} w={2.4} />
      <Dot p={v.Gp} c={HOT} />
      <T p={off(v.Gp, -15, 5)} s="G′" />
      <X p={[14, 24]} s="*c* の係数" c={HOT} anchor="start" />
      <X p={[14, 41]} s="K … 0" c={HOT} anchor="start" />
      <X p={[14, 57]} s="L … 3/4" c={HOT} anchor="start" />
      <X p={[14, 73]} s="M … 7/10" c={HOT} anchor="start" />
      <X p={[226, 44]} s="平均して" c={HOT} anchor="start" size={13} />
      <X p={[226, 64]} s="G′ … 29/60" c={HOT} anchor="start" size={15} bold />
    </Fig>
  );
}
/** step3・4 の共通部分：重心 G′ と G、A からの直線。 */
function Line3({ v, hot, d = [16, 2] }: { v: ReturnType<typeof KLM>; hot: boolean; d?: Pt }) {
  return (
    <g>
      <Ar a={A} b={G} c={INK} w={1.6} />
      <Ar a={A} b={v.Gp} c={hot ? HOT : ACC} w={hot ? 3 : 2.2} />
      <Dot p={v.Gp} c={hot ? HOT : ACC} />
      <Dot p={G} />
      <T p={off(v.Gp, d[0], d[1])} s="G′" />
      <T p={off(G, 13, hot || d[0] > 0 ? 1 : 5)} s="G" />
    </g>
  );
}
function S3() {
  const v = KLM(1 / 7, 3 / 7, 5 / 7);
  return (
    <Fig h={262} label="四面体 ABCD の辺 AB を 1 対 6、辺 BC を 3 対 4、辺 CD を 5 対 2 に分ける点 K、L、M と、三角形 KLM の重心 G′、三角形 BCD の重心 G。A、G′、G は同じ直線の上にある" caption="AG′ は AG の何倍？">
      <TetBase t={F} names="ABCD" />
      <Tri v={v} />
      <On a={A} b={B} t={1 / 7} n="K" d={[-11, -2]} m1="1" m2="6" r={[-9, -5]} />
      <On a={B} b={C} t={3 / 7} n="L" d={[-7, 15]} m1="3" m2="4" r={[-7, 14]} />
      <On a={C} b={D} t={5 / 7} n="M" d={[4, 18]} m1="5" m2="2" r={[5, 17]} />
      <Line3 v={v} hot={false} />
    </Fig>
  );
}
function H3() {
  const v = KLM(1 / 7, 3 / 7, 5 / 7);
  return (
    <Fig h={262} label="A から G′ への赤い矢印は、A から G への矢印の 7 分の 5。b、c、d の係数がどれも 21 分の 5 でそろったので、A、G′、G が一直線に並ぶ" caption="3 つの係数がそろう ＝ 一直線に並ぶ">
      <TetBase t={F} names="ABCD" />
      <Names />
      <Tri v={v} />
      <On a={A} b={B} t={1 / 7} n="K" d={[-11, -2]} m1="1" m2="6" r={[-9, -5]} />
      <On a={B} b={C} t={3 / 7} n="L" d={[-7, 15]} m1="3" m2="4" r={[-7, 14]} />
      <On a={C} b={D} t={5 / 7} n="M" d={[4, 18]} m1="5" m2="2" r={[5, 17]} />
      <Line3 v={v} hot />
      <X p={[354, 20]} s="AG′ ＝ 5/21（*b*＋*c*＋*d*）" c={HOT} anchor="end" size={12} />
      <X p={[354, 41]} s="＝ 5/7 AG" c={HOT} anchor="end" size={15} bold />
    </Fig>
  );
}
function S4() {
  const v = KLM(7 / 10, 4 / 5, 9 / 10);
  return (
    <Fig h={262} label="四面体 ABCD の辺 AB の上の点 K、辺 BC を 4 対 1 に分ける点 L、辺 CD の上の点 M。三角形 KLM の重心 G′ は、A と三角形 BCD の重心 G を結ぶ線の上で、AG′ は AG の 10 分の 9。AK と KB の比はたずねている値" caption="AK : KB は？">
      <TetBase t={F} names="ABCD" />
      <Tri v={v} />
      <On a={A} b={B} t={7 / 10} n="K" d={[-12, -3]} m1="?" m2="?" r={[-10, -5]} />
      <On a={B} b={C} t={4 / 5} n="L" d={[-12, 9]} m1="4" m2="1" r={[-5, 14]} />
      <On a={C} b={D} t={9 / 10} n="M" d={[4, 18]} />
      <Line3 v={v} hot={false} d={[-16, 7]} />
      <X p={[232, 44]} s="AG′ ＝ 9/10 AG" anchor="start" size={13} />
    </Fig>
  );
}
function H4() {
  const v = KLM(7 / 10, 4 / 5, 9 / 10);
  return (
    <Fig h={262} label="b の係数だけを見た図。K は β、L は 5 分の 1、M は 0 で、その平均が G′ の 10 分の 3 になる。β は 10 分の 7 なので、AK 対 KB は 7 対 3" caption="b の係数だけ見れば、K の位置が決まる">
      <TetBase t={F} names="ABCD" />
      <Names />
      <Tri v={v} />
      <Line3 v={v} hot={false} d={[-16, 7]} />
      <Ar a={A} b={v.K} c={HOT} w={3} />
      <On a={A} b={B} t={7 / 10} n="K" d={[-12, -3]} c={HOT} />
      <T p={off(mid(A, v.K), -11, -5)} s="7" c={HOT} size={15} bold />
      <T p={off(mid(v.K, B), -10, -5)} s="3" c={HOT} size={15} bold />
      <On a={B} b={C} t={4 / 5} n="L" d={[-12, 9]} m1="4" m2="1" r={[-5, 14]} />
      <On a={C} b={D} t={9 / 10} n="M" d={[4, 18]} />
      <X p={[14, 30]} s="*b* の係数" c={HOT} anchor="start" size={13} />
      <X p={[14, 48]} s="K … β" c={HOT} anchor="start" size={13} />
      <X p={[14, 66]} s="L … 1/5" c={HOT} anchor="start" size={13} />
      <X p={[14, 84]} s="M … 0" c={HOT} anchor="start" size={13} />
      <X p={[228, 30]} s="AG′ ＝ 9/10 AG" anchor="start" size={13} />
      <X p={[228, 50]} s="平均が 3/10 だから" c={HOT} anchor="start" size={13} />
      <X p={[228, 70]} s="β ＝ 7/10" c={HOT} anchor="start" size={15} bold />
    </Fig>
  );
}

/* ---------- 後半：四面体 OABC（step5〜10）。OA=3, OB=2, OC=6, a·b=−3, b·c=−6, c·a=9 ---------- */

const R = gram(9, 4, 36, -3, -6, 9);
const V = (x: number, y: number, z: number): V3 => add3(add3(mul3(R.a, x), R.b, y), R.c, z);
/** 平面 ABC を床に見た四面体。B は奥にあるので、B に集まる 3 本は点線。 */
const tetR = (o: Pt, s: number) => {
  const f = floorView(R, 295, 15, 1, o, s);
  const at = (x: number, y: number, z: number) => f(V(x, y, z));
  return { f, at, t: { o: at(0, 0, 0), a: at(1, 0, 0), b: at(0, 1, 0), c: at(0, 0, 1) } as Tet };
};
const BIG = tetR([110, 30], 62);
const SMALL = tetR([78, 28], 40);

function BaseR({ g, vec = true, small = false, bd, bv = -10 }: { g: ReturnType<typeof tetR>; vec?: boolean; small?: boolean; bd?: Pt; bv?: number }) {
  const { o, a, b, c } = g.t;
  return (
    <g>
      <L a={a} b={c} w={1.4} />
      <L a={a} b={b} dash={HID} c={MUTED} w={1.2} />
      <L a={b} b={c} dash={HID} c={MUTED} w={1.2} />
      <Ar a={o} b={a} />
      <Ar a={o} b={b} dash={HID} />
      <Ar a={o} b={c} />
      <T p={off(o, 0, -8)} s="O" size={small ? 13 : 14} />
      <T p={off(a, -11, 6)} s="A" size={small ? 13 : 14} />
      <T p={off(b, bd ? bd[0] : small ? 10 : 13, bd ? bd[1] : small ? 2 : -3)} s="B" size={small ? 13 : 14} />
      <T p={off(c, 12, 5)} s="C" size={small ? 13 : 14} />
      {vec && <X p={off(mid(o, a, 0.24), -10, -2)} s="*a*" c={ACC} />}
      {vec && <X p={off(mid(o, b, 0.62), bv, bv > 0 ? 2 : 6)} s="*b*" c={ACC} />}
      {vec && <X p={off(mid(o, c, 0.36), 9, -5)} s="*c*" c={ACC} />}
    </g>
  );
}

/** 右上に 2 列で並べる条件。 */
function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <g>
      {rows.map(([p, q], i) => (
        <g key={p}>
          <X p={[206, 22 + 17 * i]} s={p} size={12} anchor="start" />
          <X p={[266, 22 + 17 * i]} s={q} size={12} anchor="start" />
        </g>
      ))}
    </g>
  );
}
function S5() {
  return (
    <Fig h={222} label="四面体 OABC。OA は 3、OB は 2、OC は 6。角 AOB は 120 度、角 BOC は 120 度、角 COA は 60 度" caption="b と c の内積は？">
      <BaseR g={BIG} />
      <Rows rows={[["OA ＝ 3", "∠AOB ＝ 120°"], ["OB ＝ 2", "∠BOC ＝ 120°"], ["OC ＝ 6", "∠COA ＝ 60°"]]} />
    </Fig>
  );
}
/** 面 OBC を正面から見た図。O を原点、OC を右向きにとる。 */
function H5() {
  const u = 38;
  const o: Pt = [96, 218];
  const c: Pt = [o[0] + 6 * u, o[1]];
  const b: Pt = [o[0] - u, o[1] - Math.sqrt(3) * u];
  const f: Pt = [o[0] - u, o[1]];
  return (
    <Fig h={266} label="四面体 OABC の面 OBC を正面から見た図。OB は 2、OC は 6、角 BOC は 120 度。B から直線 OC に下ろした影は O の反対側に 1 だけ出るので、内積は 6 かける マイナス 1" caption="b を c の向きに測ると、影は −1">
      <polygon points={poly(SMALL.t.o, SMALL.t.b, SMALL.t.c)} fill={HOTFILL} />
      <BaseR g={SMALL} small />
      <T p={[214, 40]} s="色の面 OBC を" size={13} c={MUTED} anchor="start" />
      <T p={[214, 58]} s="正面から見ると ↓" size={13} c={MUTED} anchor="start" />
      <X p={[214, 92]} s="*b*・*c* ＝ 6 ×（−1）" c={HOT} size={14} anchor="start" />
      <X p={[243, 113]} s="＝ −6" c={HOT} size={15} bold anchor="start" />
      <polygon points={poly(o, b, c)} fill={HOTFILL} />
      <Ar a={o} b={c} />
      <Ar a={o} b={b} />
      <L a={b} b={f} dash={HID} c={HOT} w={1.4} />
      <Ar a={o} b={f} c={HOT} w={3} />
      <Sq v={f} p={o} q={b} c={HOT} />
      <Arc o={o} r={16} a1={0} a2={120} />
      <T p={[o[0] + 30, o[1] - 14]} s="120°" size={13} />
      <X p={[o[0] - 5, o[1] - 42]} s="*b* 2" c={ACC} size={13} />
      <X p={[o[0] + 3.4 * u, o[1] - 7]} s="*c* 6" c={ACC} size={13} />
      <T p={off(o, 4, 17)} s="O" />
      <T p={off(b, -10, 0)} s="B" />
      <T p={off(c, 11, 5)} s="C" />
      <T p={[o[0] - u / 2 - 4, o[1] + 17]} s="−1" c={HOT} bold />
    </Fig>
  );
}

/** P（OA の p 倍）・Q（BC を 3 : 7）と PQ。 */
function PQ({ g, x, col = ACC, w = 2.2, small = false }: { g: ReturnType<typeof tetR>; x: number; col?: string; w?: number; small?: boolean }) {
  const p = g.at(x, 0, 0), q = g.at(0, 0.7, 0.3);
  return (
    <g>
      <Ar a={p} b={q} c={col} w={w} />
      <Dot p={p} />
      <Dot p={q} />
      <T p={off(p, -11, 2)} s="P" size={small ? 13 : 14} />
      <T p={off(q, -2, small ? 15 : 17)} s="Q" size={small ? 13 : 14} />
    </g>
  );
}
function Ratio({ g, d = [6, -5] }: { g: ReturnType<typeof tetR>; d?: Pt }) {
  const { b: eb, c } = g.t;
  const q = g.at(0, 0.7, 0.3);
  return (
    <g>
      <T p={off(mid(eb, q), d[0], d[1])} s="3" c={ACC} size={13} />
      <T p={off(mid(q, c), -6, 14)} s="7" c={ACC} size={13} />
    </g>
  );
}
const SIX = ["|a| ＝ 3　|b| ＝ 2　|c| ＝ 6", "a・b ＝ −3", "b・c ＝ −6", "c・a ＝ 9"];
/** 6 つの値の一覧。 */
const SIXROWS: [string, string][] = [["|*a*| ＝ 3", "*a*・*b* ＝ −3"], ["|*b*| ＝ 2", "*b*・*c* ＝ −6"], ["|*c*| ＝ 6", "*c*・*a* ＝ 9"]];
const Six = () => <Rows rows={SIXROWS} />;
const SIXLABEL = `四面体 OABC。${SIX.join("、")}`;

function S6() {
  return (
    <Fig h={222} label={`${SIXLABEL}。辺 OA を 7 対 3 に分ける点 P と、辺 BC を 3 対 7 に分ける点 Q を結んだ矢印 PQ`} caption="PQ の長さの 2 乗は？">
      <BaseR g={BIG} />
      <PQ g={BIG} x={0.7} />
      <Ratio g={BIG} />
      <Six />
      <X p={[238, 76]} s="OP : PA ＝ 7 : 3" size={12} anchor="start" />
    </Fig>
  );
}
function H6() {
  const g = BIG;
  const p = g.at(0.7, 0, 0), m = g.at(0, 0.7, 0), q = g.at(0, 0.7, 0.3);
  return (
    <Fig h={222} label="P から Q へ、P から O、O から b の向きに 10 分の 7、そこから c の向きに 10 分の 3 とつなぐ赤い道。PQ は 10 分の 1 かける、マイナス 7a たす 7b たす 3c。長さは 2 分の 5" caption="P から a、b、c の向きに進んで Q へ">
      <BaseR g={g} vec={false} />
      <PQ g={g} x={0.7} col={INK} />
      <Ar a={p} b={g.t.o} c={HOT} w={2.8} />
      <Ar a={g.t.o} b={m} c={HOT} w={2.8} />
      <Ar a={m} b={q} c={HOT} w={2.8} />
      <X p={off(mid(p, g.t.o), -32, -2)} s="−7/10 *a*" c={HOT} size={13} />
      <X p={[130, 34]} s="7/10 *b*" c={HOT} size={13} anchor="start" />
      <X p={[184, 76]} s="3/10 *c*" c={HOT} size={13} anchor="start" />
      <Six />
      <X p={[250, 100]} s="|PQ| ＝ 5/2" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/** P = x a のとき、平面 PBC の中で B を原点・BC を右向きにとった P の位置。 */
const BC = Math.sqrt(52);
const slice = (x: number): Pt => {
  const h = (12 * x + 10) / BC;
  return [h, Math.sqrt(9 * x * x + 6 * x + 4 - h * h)];
};
function Slice({ x, hot }: { x: number; hot: ReactNode }) {
  const u = 40;
  const o: Pt = [30, 246];
  const at = (a: number, b: number): Pt => [o[0] + a * u, o[1] - b * u];
  const s = slice(x);
  const p = at(s[0], s[1]), c = at(BC, 0), q = at(0.3 * BC, 0);
  return (
    <g>
      <polygon points={poly(o, p, c)} fill={HOTFILL} stroke={MUTED} strokeWidth="1" />
      <Ar a={o} b={c} w={2} />
      <Ar a={p} b={q} c={HOT} w={2.8} />
      <Dot p={p} />
      <Dot p={q} />
      <T p={off(o, -11, 5)} s="B" />
      <T p={off(c, 12, 5)} s="C" />
      <T p={off(p, 0, -8)} s="P" />
      <T p={off(q, 0, 18)} s="Q" />
      {hot}
    </g>
  );
}
function Seven({ x }: { x: number }) {
  const g = SMALL;
  return (
    <g>
      <polygon points={poly(g.at(x, 0, 0), g.t.b, g.t.c)} fill={HOTFILL} />
      <BaseR g={g} vec={false} small />
      <PQ g={g} x={x} col={HOT} small />
    </g>
  );
}
function S7() {
  return (
    <Fig h={222} label={`${SIXLABEL}。辺 OA を 7 対 3 に分ける点 P、辺 BC を 3 対 7 に分ける点 Q。矢印 PQ と矢印 BC の内積をたずねている`} caption="PQ と BC の内積は？">
      <BaseR g={BIG} />
      <PQ g={BIG} x={0.7} />
      <Ratio g={BIG} />
      <Six />
      <X p={[238, 76]} s="OP : PA ＝ 7 : 3" size={12} anchor="start" />
    </Fig>
  );
}
function H7() {
  const q: Pt = [30 + 0.3 * BC * 40, 246];
  const s = slice(0.7);
  const up = (Math.atan2(s[1], s[0] - 0.3 * BC) * 180) / Math.PI;
  return (
    <Fig h={292} label="P と辺 BC を通る面を正面から見た図。Q で PQ と BC がつくる角は、直角からすこしずれていて、向きをそろえて測ると鈍角。内積は マイナス 5 分の 14" caption="直角からすこしずれる。内積は 0 でない">
      <Seven x={0.7} />
      <T p={[214, 40]} s="色の面 PBC を" size={13} c={MUTED} anchor="start" />
      <T p={[214, 58]} s="正面から見ると ↓" size={13} c={MUTED} anchor="start" />
      <X p={[214, 92]} s="PQ・BC ＝ −14/5" c={HOT} size={15} bold anchor="start" />
      <Slice
        x={0.7}
        hot={
          <g>
            <Arc o={q} r={20} a1={up} a2={180} c={HOT} w={1.8} />
            <T p={off(q, -34, -14)} s="鈍角" c={HOT} size={13} />
            <L a={q} b={[q[0], q[1] - 98]} c={MUTED} dash={HID} w={1.1} />
          </g>
        }
      />
    </Fig>
  );
}
function S8() {
  return (
    <Fig h={222} label={`${SIXLABEL}。辺 BC を 3 対 7 に分ける点 Q と、辺 OA の上の点 P。PQ と BC が垂直になる P の位置をたずねている`} caption="PQ ⊥ BC となる P は、OA のどこ？">
      <BaseR g={BIG} />
      <PQ g={BIG} x={7 / 15} />
      <Ratio g={BIG} />
      <Six />
      <X p={[238, 76]} s="PQ ⊥ BC" size={12} anchor="start" />
    </Fig>
  );
}
function H8() {
  const q: Pt = [30 + 0.3 * BC * 40, 246];
  const p = SMALL.at(7 / 15, 0, 0);
  return (
    <Fig h={292} label="P が辺 OA を 7 対 8 に分けるとき、P と辺 BC を通る面を正面から見ると、PQ は BC とちょうど直角になる" caption="P が動いて、ちょうど直角になる所">
      <Seven x={7 / 15} />
      <T p={off(mid(SMALL.t.o, p), -10, -3)} s="7" c={HOT} size={14} bold />
      <T p={off(mid(p, SMALL.t.a), -10, 2)} s="8" c={HOT} size={14} bold />
      <T p={[214, 40]} s="色の面 PBC を" size={13} c={MUTED} anchor="start" />
      <T p={[214, 58]} s="正面から見ると ↓" size={13} c={MUTED} anchor="start" />
      <X p={[214, 92]} s="OP : PA ＝ 7 : 8" c={HOT} size={15} bold anchor="start" />
      <Slice
        x={7 / 15}
        hot={
          <g>
            <Sq v={q} p={off(q, 40, 0)} q={off(q, 0, -40)} c={HOT} />
            <T p={off(mid([30, 246], q), 0, 18)} s="3" c={ACC} size={13} />
            <T p={off(mid(q, [30 + BC * 40, 246]), 0, 18)} s="7" c={ACC} size={13} />
          </g>
        }
      />
    </Fig>
  );
}
function S9() {
  const g = BIG;
  const p = g.at(0.7, 0, 0), q = g.at(0, 0.7, 0.3);
  return (
    <Fig h={222} label={`${SIXLABEL}。辺 OA を 7 対 3 に分ける点 P、辺 BC を 3 対 7 に分ける点 Q。三角形 OPQ の頂点 P の角をたずねている`} caption="∠OPQ の cos は？">
      <polygon points={poly(g.t.o, p, q)} fill={FILL} />
      <BaseR g={g} bd={[2, 17]} />
      <L a={g.t.o} b={q} c={ACC} w={1.4} />
      <PQ g={g} x={0.7} />
      <Ratio g={g} d={[-7, 15]} />
      <Six />
      <X p={[238, 76]} s="OP : PA ＝ 7 : 3" size={12} anchor="start" />
      <T p={off(p, 26, -8)} s="?" c={ACC} size={15} bold />
    </Fig>
  );
}
/** 三角形 OPQ を正面から：PO = 2.1、PQ = 2.5、PQ の影は 2.5 × 19/25 = 1.9。 */
function H9() {
  const g = SMALL;
  const u = 62;
  const p: Pt = [200, 212];
  const deg = (Math.acos(19 / 25) * 180) / Math.PI;
  const o: Pt = [p[0] + 2.1 * u, p[1]];
  const q: Pt = [p[0] + 1.9 * u, p[1] - 2.5 * Math.sin(rad(deg)) * u];
  const f: Pt = [p[0] + 1.9 * u, p[1]];
  return (
    <Fig h={262} label="三角形 OPQ を正面から見た図。PO は 10 分の 21、PQ は 2 分の 5。PQ を PO の向きに測った影は 10 分の 19 なので、cos は 25 分の 19" caption="cos は、影 19/10 ÷ もとの長さ 5/2">
      <polygon points={poly(g.t.o, g.at(0.7, 0, 0), g.at(0, 0.7, 0.3))} fill={HOTFILL} />
      <BaseR g={g} vec={false} small bd={[0, 15]} />
      <L a={g.t.o} b={g.at(0, 0.7, 0.3)} c={MUTED} w={1.2} />
      <PQ g={g} x={0.7} col={INK} small />
      <T p={[16, 158]} s="色の面 OPQ を" size={13} c={MUTED} anchor="start" />
      <T p={[16, 176]} s="正面から見ると →" size={13} c={MUTED} anchor="start" />
      <X p={[16, 214]} s="cos ＝ 19/25" c={HOT} size={16} bold anchor="start" />
      <polygon points={poly(p, o, q)} fill={HOTFILL} stroke={INK} strokeWidth="1.4" />
      <Ar a={p} b={o} />
      <Ar a={p} b={q} />
      <L a={q} b={f} c={HOT} dash={HID} w={1.4} />
      <Ar a={p} b={f} c={HOT} w={3} />
      <Sq v={f} p={p} q={q} c={HOT} />
      <Arc o={p} r={24} a1={0} a2={deg} />
      <T p={off(p, -9, 5)} s="P" />
      <T p={off(o, 11, 5)} s="O" />
      <T p={off(q, 2, -8)} s="Q" />
      <T p={off(mid(p, q), -18, -4)} s="5/2" />
      <T p={off(mid(p, f), 0, 20)} s="影 19/10" c={HOT} bold size={13} />
    </Fig>
  );
}
const HV = V(2 / 7, 9 / 14, 1 / 14);
function S10() {
  const g = BIG;
  const h = g.f(HV);
  return (
    <Fig h={222} label={`${SIXLABEL}。平面 ABC の上の点 H と O を結ぶ矢印 OH は、BC とも AC とも垂直`} caption="OH ⊥ BC、OH ⊥ AC となる H は？">
      <polygon points={poly(g.t.a, g.t.b, g.t.c)} fill={FILL} />
      <BaseR g={g} bv={11} bd={[14, 4]} />
      <Ar a={g.t.o} b={h} c={ACC} w={2.2} />
      <Dot p={h} c={ACC} />
      <T p={off(h, 12, 8)} s="H" />
      <Six />
      <X p={[238, 76]} s="OH ⊥ BC、AC" size={12} anchor="start" />
    </Fig>
  );
}
function H10() {
  const g = BIG;
  const h = g.f(HV);
  const k = g.at(5 / 14, 9 / 14, 0);
  return (
    <Fig h={222} label="平面 ABC を床に見た四面体 OABC。O からまっすぐ下ろした足が H で、OH は床の中の BC の向きとも AC の向きとも直角。H は A から AB の向きに 14 分の 9、AC の向きに 14 分の 1 進んだ点" caption="床の中の 2 つの向きと直角なら、床と垂直">
      <polygon points={poly(g.t.a, g.t.b, g.t.c)} fill={FILL} />
      <BaseR g={g} vec={false} />
      <Ar a={g.t.a} b={k} c={HOT} w={2.2} />
      <X p={[66, 124]} s="*s* ＝ 9/14" c={HOT} size={15} anchor="start" bold />
      <Ar a={g.t.o} b={h} c={HOT} w={2.8} />
      <Sq3 pr={g.f} v={HV} p={[0, 0, 0]} q={add3(HV, sub3(R.c, R.b))} k={0.26} c={HOT} />
      <Sq3 pr={g.f} v={HV} p={[0, 0, 0]} q={add3(HV, sub3(R.a, R.c))} k={0.26} c={HOT} />
      <Dot p={h} c={HOT} />
      <T p={off(h, 14, 11)} s="H" />
      <Six />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_space_01_1>>": S1,
  "<<HGS_math3_vec_space_01_2>>": S2,
  "<<HGS_math3_vec_space_01_3>>": S3,
  "<<HGS_math3_vec_space_01_4>>": S4,
  "<<HGS_math3_vec_space_01_5>>": S5,
  "<<HGS_math3_vec_space_01_6>>": S6,
  "<<HGS_math3_vec_space_01_7>>": S7,
  "<<HGS_math3_vec_space_01_8>>": S8,
  "<<HGS_math3_vec_space_01_9>>": S9,
  "<<HGS_math3_vec_space_01_10>>": S10,
  "<<HGH_math3_vec_space_01_1>>": H1,
  "<<HGH_math3_vec_space_01_2>>": H2,
  "<<HGH_math3_vec_space_01_3>>": H3,
  "<<HGH_math3_vec_space_01_4>>": H4,
  "<<HGH_math3_vec_space_01_5>>": H5,
  "<<HGH_math3_vec_space_01_6>>": H6,
  "<<HGH_math3_vec_space_01_7>>": H7,
  "<<HGH_math3_vec_space_01_8>>": H8,
  "<<HGH_math3_vec_space_01_9>>": H9,
  "<<HGH_math3_vec_space_01_10>>": H10,
};
