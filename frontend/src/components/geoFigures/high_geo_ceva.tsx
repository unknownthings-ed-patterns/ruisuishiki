/** 高校「チェバの定理」の図。HGS＝問題の図、HGH＝ヒント3の図。D・E・F の位置は問題の比から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, Tick, foot, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** a から b へ t（0〜1）だけ進んだ点。 */
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** a から見て ab の左右どちらかへ d だけずらした点。A→B→C→A と回るとき、d > 0 が三角形の外。 */
function off(a: Pt, b: Pt, t: number, d: number): Pt {
  const u = unit(a, b);
  const m = mix(a, b, t);
  return [m[0] - u[1] * d, m[1] + u[0] * d];
}
const low = (p: Pt): Pt => [p[0], p[1] + 4.5];
const cross = (a: Pt, b: Pt, c: Pt, d: Pt): Pt => {
  const r: Pt = [b[0] - a[0], b[1] - a[1]];
  const s: Pt = [d[0] - c[0], d[1] - c[1]];
  return mix(a, b, ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]));
};

type Ratio = [number, number];
type Shape = { A: Pt; B: Pt; C: Pt };
const BIG: Shape = { A: [165, 34], B: [50, 204], C: [310, 204] };
/** af = AF:FB、bd = BD:DC、ce = CE:EA。 */
function points(s: Shape, af: Ratio, bd: Ratio, ce: Ratio) {
  return {
    F: mix(s.A, s.B, af[0] / (af[0] + af[1])),
    D: mix(s.B, s.C, bd[0] / (bd[0] + bd[1])),
    E: mix(s.C, s.A, ce[0] / (ce[0] + ce[1])),
  };
}

/** 辺 ab を m で分けた 2 本の矢印（一周の向き・三角形の外側）。 */
function Walk({ a, m, b }: { a: Pt; m: Pt; b: Pt }) {
  const one = (p: Pt, q: Pt) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const from = off(p, q, 3 / l, 7);
    const to = off(p, q, 1 - 3 / l, 7);
    return (
      <g>
        <L a={from} b={to} c={HOT} w={1.6} />
        <Head from={from} to={to} c={HOT} s={8} />
      </g>
    );
  };
  return (
    <g>
      {one(a, m)}
      {one(m, b)}
    </g>
  );
}
/** 辺 ab を m で分けた 2 つの部分に書く数。found＝求めた値（赤）。 */
function Nums({ a, m, b, n, d, found }: { a: Pt; m: Pt; b: Pt; n: [string, string]; d: number; found?: boolean }) {
  const st = { c: found ? HOT : INK, bold: found, size: found ? 16 : 14 };
  return (
    <g>
      <T p={low(off(a, m, 0.5, d))} s={n[0]} {...st} />
      <T p={low(off(m, b, 0.5, d))} s={n[1]} {...st} />
    </g>
  );
}

/** 分点の名前を置く所。となりの部分が短いときは、数と重ならないよう長い側へ少しずらす。 */
function name(a: Pt, m: Pt, b: Pt): number {
  const l = Math.hypot(m[0] - a[0], m[1] - a[1]);
  const r = Math.hypot(b[0] - m[0], b[1] - m[1]);
  return (l + (l < 36 ? 7 : 0) - (r < 36 ? 7 : 0)) / (l + r);
}

type Item = string | { n: string | number; d: string | number; hot?: boolean };
/** 分数を上下に組んだ式を (180, y) を中心に並べる。 */
function Eq({ y, items }: { y: number; items: Item[] }) {
  const w = (i: Item) => (typeof i === "string" ? i.length * 13 + 6 : Math.max(String(i.n).length, String(i.d).length) * 9.5 + 10);
  const total = items.reduce((s, i) => s + w(i), 0);
  return (
    <g>
      {items.map((i, k) => {
        const x = 180 - total / 2 + items.slice(0, k).reduce((s, j) => s + w(j), 0) + w(i) / 2;
        if (typeof i === "string") return <T key={k} p={[x, y + 5]} s={i} size={13} />;
        const c = i.hot ? HOT : INK;
        return (
          <g key={k}>
            <T p={[x, y - 5]} s={String(i.n)} c={c} bold={i.hot} />
            <L a={[x - w(i) / 2 + 3, y]} b={[x + w(i) / 2 - 3, y]} c={c} w={1.3} />
            <T p={[x, y + 15]} s={String(i.d)} c={c} bold={i.hot} />
          </g>
        );
      })}
    </g>
  );
}

function Frame({ s, children, under }: { s: Shape; children?: ReactNode; under?: ReactNode }) {
  return (
    <g>
      {under}
      <polygon points={poly(s.A, s.B, s.C)} fill={under ? "none" : FILL} stroke={INK} strokeWidth="1.6" />
      <T p={[s.A[0], s.A[1] - 12]} s="A" />
      <T p={[s.B[0] - 15, s.B[1] + 8]} s="B" />
      <T p={[s.C[0] + 15, s.C[1] + 8]} s="C" />
      {children}
    </g>
  );
}
type Side = "AB" | "BC" | "CA";
type CevaProps = {
  af: Ratio;
  bd: Ratio;
  ce: Ratio;
  /** 求める辺。 */
  ask: Side;
  /** 辺に書く数（書かない辺は省く）。 */
  text: Partial<Record<Side, [string, string]>>;
  hint?: boolean;
  /** 中点の印を付ける辺。 */
  mid?: Side[];
  eq?: Item[];
  under?: ReactNode;
  over?: ReactNode;
  label: string;
  caption: string;
};
/** 3 本の線が 1 点で交わる（問題文で与えられている）図。hint では一周の矢印と式を足す。 */
function Ceva({ af, bd, ce, ask, text, hint, mid = [], eq, under, over, label, caption }: CevaProps) {
  const s = BIG;
  const { A, B, C } = s;
  const { D, E, F } = points(s, af, bd, ce);
  const sides: Record<Side, [Pt, Pt, Pt]> = { AB: [A, F, B], BC: [B, D, C], CA: [C, E, A] };
  const far = hint ? 20 : 15;
  const keys: Side[] = ["AB", "BC", "CA"];
  return (
    <Fig h={hint ? 298 : 252} label={label} caption={caption}>
      <Frame s={s} under={under}>
        <L a={A} b={D} c={ACC} />
        <L a={B} b={E} c={ACC} />
        <L a={C} b={F} c={ACC} />
        <Dot p={cross(A, D, B, E)} c={ACC} />
        {over}
        {keys.map((k) => {
          const [a, m, b] = sides[k];
          const t = text[k];
          return (
            <g key={k}>
              {hint && <Walk a={a} m={m} b={b} />}
              {mid.includes(k) && <Tick a={a} b={m} />}
              {mid.includes(k) && <Tick a={m} b={b} />}
              {t && <Nums a={a} m={m} b={b} n={t} d={k === "BC" ? far + 2 : far} found={hint && k === ask} />}
              {!hint && k === ask && <Q p={low(off(a, m, 0.5, 16))} />}
              {!hint && k === ask && <Q p={low(off(m, b, 0.5, 16))} />}
              <Dot p={m} />
              <T p={low(off(a, b, name(a, m, b), k === "BC" ? far + 2 : far))} s={{ AB: "F", BC: "D", CA: "E" }[k]} c={ACC} />
            </g>
          );
        })}
      </Frame>
      {eq && <Eq y={258} items={eq} />}
    </Fig>
  );
}
const GIVEN = "三角形 ABC の内部の 1 点で AD、BE、CF が交わる。";

/* ---------- 1 面積の比 ---------- */

function S1() {
  const { A, B, C } = BIG;
  const D = mix(B, C, 3 / 8);
  return (
    <Fig h={250} label="三角形 ABC の辺 BC 上に D があり、BD 対 DC は 3 対 5。A と D を結ぶ" caption="色のついた △ABD は、△ADC の何倍？（数は比）">
      <Frame s={BIG} under={<polygon points={poly(A, B, D)} fill={FILL} />}>
        <L a={A} b={D} c={ACC} w={1.8} />
        <Dot p={D} c={ACC} />
        <T p={[D[0], D[1] + 20]} s="D" c={ACC} />
        <T p={[(B[0] + D[0]) / 2, D[1] + 21]} s="3" />
        <T p={[(C[0] + D[0]) / 2, D[1] + 21]} s="5" />
      </Frame>
    </Fig>
  );
}
function H1() {
  const { A, B, C } = BIG;
  const D = mix(B, C, 3 / 8);
  const H = foot(A, B, C);
  return (
    <Fig h={250} label="三角形 ABC の辺 BC 上に D があり、BD 対 DC は 3 対 5。A からの高さは三角形 ABD と ADC に共通で、面積の比も 3 対 5" caption="高さは共通。面積の比は、底辺の比と同じ">
      <Frame s={BIG} under={<polygon points={poly(A, B, D)} fill={FILL} />}>
        <L a={A} b={D} c={ACC} w={1.8} />
        <L a={A} b={H} c={HOT} w={2} dash="5 4" />
        <Sq v={H} p={A} q={C} c={HOT} />
        <T p={[H[0] + 7, 130]} s="共通の高さ" c={HOT} size={12} anchor="start" />
        <Dot p={D} c={ACC} />
        <T p={[D[0], D[1] + 20]} s="D" c={ACC} />
        <T p={[(B[0] + D[0]) / 2, D[1] + 21]} s="3" c={HOT} bold size={17} />
        <T p={[(C[0] + D[0]) / 2, D[1] + 21]} s="5" c={HOT} bold size={17} />
      </Frame>
    </Fig>
  );
}

/* ---------- 2〜4 一周の式 ---------- */

const S2 = () => (
  <Ceva af={[2, 3]} bd={[5, 6]} ce={[9, 5]} ask="CA" text={{ AB: ["2", "3"], BC: ["5", "6"] }} label={`${GIVEN}AF 対 FB は 2 対 3、BD 対 DC は 5 対 6。CE 対 EA は？`} caption="CE : EA は、いくつといくつ？（数は比）" />
);
const H2 = () => (
  <Ceva hint af={[2, 3]} bd={[5, 6]} ce={[9, 5]} ask="CA" text={{ AB: ["2", "3"], BC: ["5", "6"], CA: ["9", "5"] }} eq={[{ n: 2, d: 3 }, "×", { n: 5, d: 6 }, "×", { n: 9, d: 5, hot: true }, "＝ 1"]} label={`${GIVEN}A から F、B、D、C、E を通って A に戻る赤い矢印。AF 対 FB は 2 対 3、BD 対 DC は 5 対 6、CE 対 EA は 9 対 5`} caption="赤い矢印の順に「手前 ÷ 奥」をかけると 1" />
);
const S3 = () => (
  <Ceva af={[3, 5]} bd={[4, 7]} ce={[35, 12]} ask="CA" text={{ AB: ["3", "5"], BC: ["4", "7"] }} label={`${GIVEN}AF 対 FB は 3 対 5、BD 対 DC は 4 対 7。CE 対 EA は？`} caption="CE : EA は、いくつといくつ？（数は比）" />
);
const H3 = () => (
  <Ceva hint af={[3, 5]} bd={[4, 7]} ce={[35, 12]} ask="CA" text={{ AB: ["3", "5"], BC: ["4", "7"], CA: ["35", "12"] }} eq={[{ n: 3, d: 5 }, "×", { n: 4, d: 7 }, "×", { n: 35, d: 12, hot: true }, "＝ 1"]} label={`${GIVEN}A から一周する赤い矢印。AF 対 FB は 3 対 5、BD 対 DC は 4 対 7、CE 対 EA は 35 対 12`} caption="数が変わっても、回り道は同じ" />
);
const S4 = () => (
  <Ceva af={[5, 8]} bd={[12, 5]} ce={[2, 3]} ask="BC" text={{ AB: ["5", "8"], CA: ["2", "3"] }} label={`${GIVEN}AF 対 FB は 5 対 8、CE 対 EA は 2 対 3。BD 対 DC は？`} caption="BD : DC は、いくつといくつ？（数は比）" />
);
const H4 = () => (
  <Ceva hint af={[5, 8]} bd={[12, 5]} ce={[2, 3]} ask="BC" text={{ AB: ["5", "8"], BC: ["12", "5"], CA: ["2", "3"] }} eq={[{ n: 5, d: 8 }, "×", { n: 12, d: 5, hot: true }, "×", { n: 2, d: 3 }, "＝ 1"]} label={`${GIVEN}A から一周する赤い矢印。AF 対 FB は 5 対 8、BD 対 DC は 12 対 5、CE 対 EA は 2 対 3`} caption="空いているのは、一周の 2 番目" />
);

/* ---------- 5 F を置く ---------- */

function S5() {
  const { A, B, C } = BIG;
  const { D, E } = points(BIG, [2, 5], [3, 1], [5, 6]);
  return (
    <Fig h={252} label="三角形 ABC で、BD 対 DC は 3 対 1、CE 対 EA は 5 対 6。線は AD と BE だけがかいてある。辺 AB 上の F はどこに置く？" caption="CF も同じ点を通るには、F をどこに置く？">
      <Frame s={BIG}>
        <L a={A} b={D} c={ACC} />
        <L a={B} b={E} c={ACC} />
        <Nums a={B} m={D} b={C} n={["3", "1"]} d={17} />
        <Nums a={C} m={E} b={A} n={["5", "6"]} d={15} />
        <Dot p={D} />
        <Dot p={E} />
        <T p={[D[0], D[1] + 21]} s="D" c={ACC} />
        <T p={low(off(C, A, 5 / 11, 15))} s="E" c={ACC} />
        <T p={low(off(A, B, 0.5, 14))} s="F は ?" c={ACC} bold anchor="end" />
      </Frame>
    </Fig>
  );
}
function H5() {
  const { F } = points(BIG, [2, 5], [3, 1], [5, 6]);
  return (
    <Ceva hint af={[2, 5]} bd={[3, 1]} ce={[5, 6]} ask="AB" text={{ AB: ["2", "5"], BC: ["3", "1"], CA: ["5", "6"] }} over={<L a={BIG.C} b={F} c={HOT} w={2.4} />} eq={[{ n: 2, d: 5, hot: true }, "×", { n: 3, d: 1 }, "×", { n: 5, d: 6 }, "＝ 1"]} label="三角形 ABC で、BD 対 DC は 3 対 1、CE 対 EA は 5 対 6。AF 対 FB を 2 対 5 にすると、赤い CF が AD と BE の交点を通る" caption="積が 1 になる F なら、CF も同じ点を通る" />
  );
}

/* ---------- 6 中点と長さ ---------- */

const S6 = () => (
  <Ceva af={[1, 1]} bd={[4, 7]} ce={[7, 4]} ask="CA" mid={["AB"]} text={{ BC: ["4", "7"] }} label={`${GIVEN}F は AB の中点、BD は 4、DC は 7。CE 対 EA は？`} caption="F は中点。CE : EA は、いくつといくつ？" />
);
const H6 = () => (
  <Ceva hint af={[1, 1]} bd={[4, 7]} ce={[7, 4]} ask="CA" mid={["AB"]} text={{ AB: ["1", "1"], BC: ["4", "7"], CA: ["7", "4"] }} eq={[{ n: 1, d: 1 }, "×", { n: 4, d: 7 }, "×", { n: 7, d: 4, hot: true }, "＝ 1"]} label={`${GIVEN}F は中点なので AF 対 FB は 1 対 1、BD 対 DC は 4 対 7、CE 対 EA は 7 対 4。A から一周する赤い矢印`} caption="中点は 1 : 1 に直して、一周の式へ" />
);

/* ---------- 7 中線 ---------- */

function S7() {
  const { A, B, C } = BIG;
  const { D, E, F } = points(BIG, [1, 1], [1, 1], [1, 1]);
  const sides: [Pt, Pt, Pt, string, Pt][] = [[A, F, B, "F", C], [B, D, C, "D", A], [C, E, A, "E", B]];
  return (
    <Fig h={252} label="三角形 ABC の辺 BC、CA、AB の中点 D、E、F と、3 本の中線 AD、BE、CF" caption="一周の比の積は、いくつ？">
      <Frame s={BIG}>
        {sides.map(([a, m, b, n, v]) => (
          <g key={n}>
            <L a={v} b={m} c={ACC} />
            <Tick a={a} b={m} />
            <Tick a={m} b={b} />
            <Dot p={m} />
            <T p={low(off(a, b, 0.5, 16))} s={n} c={ACC} />
          </g>
        ))}
      </Frame>
    </Fig>
  );
}
function H7() {
  const { A, B, C } = BIG;
  const G: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  return (
    <Ceva hint af={[1, 1]} bd={[1, 1]} ce={[1, 1]} ask="CA" mid={["AB", "BC", "CA"]} text={{}} over={<g><circle cx={G[0]} cy={G[1]} r="5" fill={HOT} /><T p={[G[0] + 6, G[1] - 25]} s="重心" c={HOT} bold anchor="start" /></g>} eq={[{ n: 1, d: 1 }, "×", { n: 1, d: 1 }, "×", { n: 1, d: 1 }, "＝ 1"]} label="三角形 ABC の 3 辺の中点 D、E、F。一周の比はどれも 1 対 1 で、積は 1。3 本の中線は 1 点、重心で交わる" caption="どの辺も 1 : 1。積は 1 で、1 点に集まる" />
  );
}

/* ---------- 8 面積で与えられた比 ---------- */

const F8 = points(BIG, [2, 7], [5, 6], [21, 5]).F;
const S8 = () => (
  <Ceva af={[2, 7]} bd={[5, 6]} ce={[21, 5]} ask="CA" text={{ BC: ["5", "6"] }} under={<polygon points={poly(BIG.A, F8, BIG.C)} fill={FILL} />} label={`${GIVEN}色のついた三角形 AFC の面積は、三角形 FBC の 7 分の 2 倍。BD 対 DC は 5 対 6。CE 対 EA は？`} caption="色のついた △AFC の面積は、△FBC の 2/7 倍" />
);
function H8() {
  const { A, B, C } = BIG;
  const H = foot(C, A, B);
  return (
    <Ceva hint af={[2, 7]} bd={[5, 6]} ce={[21, 5]} ask="CA" text={{ AB: ["2", "7"], BC: ["5", "6"], CA: ["21", "5"] }} under={<polygon points={poly(A, F8, C)} fill={FILL} />} over={<g><L a={C} b={H} c={HOT} w={1.8} dash="5 4" /><Sq v={H} p={C} q={B} c={HOT} /></g>} eq={[{ n: 2, d: 7 }, "×", { n: 5, d: 6 }, "×", { n: 21, d: 5, hot: true }, "＝ 1"]} label={`${GIVEN}三角形 AFC と FBC は C からの高さが共通なので、面積の比 2 対 7 が AF 対 FB になる。BD 対 DC は 5 対 6、CE 対 EA は 21 対 5`} caption="赤い点線の高さが共通 → AF : FB ＝ 2 : 7" />
  );
}

/* ---------- 9 向きに注意 ---------- */

const S9 = () => (
  <Ceva af={[5, 8]} bd={[2, 8]} ce={[32, 5]} ask="CA" text={{ AB: ["5", "8"], BC: ["2", "8"] }} label={`${GIVEN}AF 対 FB は 5 対 8、BD は 2、DC は 8。EA 対 EC は？`} caption="EA : EC は、いくつといくつ？" />
);
const H9 = () => (
  <Ceva hint af={[5, 8]} bd={[2, 8]} ce={[32, 5]} ask="CA" text={{ AB: ["5", "8"], BC: ["2", "8"], CA: ["32", "5"] }} eq={[{ n: "CE", d: "EA" }, "＝", { n: 32, d: 5 }, "→", { n: "EA", d: "EC", hot: true }, "＝", { n: 5, d: 32, hot: true }]} label={`${GIVEN}AF 対 FB は 5 対 8、BD は 2、DC は 8。一周の矢印の向きでは CE 対 EA が 32 対 5。聞かれた EA 対 EC は 5 対 32`} caption="矢印の向きは CE : EA。聞かれたのは逆向き" />
);

/* ---------- 10 角の二等分線 3 本 ---------- */

/** 3・4・5 の三角形（BC を下に置く）。 */
const R: Shape = { A: [40 + 1.8 * 56, 178 - 2.4 * 56], B: [40, 178], C: [40 + 5 * 56, 178] };
function Ang({ o, p, q, r, c, n }: { o: Pt; p: Pt; q: Pt; r: number; c: string; n: number }) {
  const u = unit(o, p);
  const v = unit(o, q);
  const m = unit([0, 0], [u[0] + v[0], u[1] + v[1]]);
  const sweep = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
  const x: Pt = [-m[1], m[0]];
  return (
    <g>
      <path d={`M ${o[0] + u[0] * r} ${o[1] + u[1] * r} A ${r} ${r} 0 0 ${sweep} ${o[0] + v[0] * r} ${o[1] + v[1] * r}`} fill="none" stroke={c} strokeWidth="1.4" />
      {Array.from({ length: n }, (_, i) => {
        const k = (i - (n - 1) / 2) * 3;
        const z: Pt = [x[0] * k, x[1] * k];
        return <L key={i} a={[o[0] + m[0] * (r - 4) + z[0], o[1] + m[1] * (r - 4) + z[1]]} b={[o[0] + m[0] * (r + 4) + z[0], o[1] + m[1] * (r + 4) + z[1]]} c={c} w={1.3} />;
      })}
    </g>
  );
}
function Three({ hint, label, caption }: { hint: boolean; label: string; caption: string }) {
  const { A, B, C } = R;
  const { D, E, F } = points(R, [4, 5], [3, 4], [5, 3]);
  const hot = hint ? HOT : ACC;
  return (
    <Fig h={hint ? 270 : 226} label={label} caption={caption}>
      <Frame s={R}>
        {hint ? (
          <g>
            <L a={A} b={D} c={MUTED} dash="4 3" />
            <L a={B} b={E} c={MUTED} dash="4 3" />
            <L a={C} b={F} c={HOT} w={2.4} />
            <Dot p={cross(A, D, B, E)} c={HOT} />
          </g>
        ) : (
          <g>
            <L a={A} b={D} c={ACC} />
            <L a={B} b={E} c={ACC} />
            <L a={C} b={F} c={ACC} />
          </g>
        )}
        {!hint && (
          <g>
            <Ang o={A} p={B} q={D} r={17} c={ACC} n={1} />
            <Ang o={A} p={D} q={C} r={17} c={ACC} n={1} />
            <Ang o={B} p={C} q={E} r={26} c={ACC} n={2} />
            <Ang o={B} p={E} q={A} r={26} c={ACC} n={2} />
          </g>
        )}
        <Ang o={C} p={B} q={F} r={46} c={hot} n={3} />
        <Ang o={C} p={F} q={A} r={46} c={hot} n={3} />
        <Dot p={D} />
        <Dot p={E} />
        <Dot p={F} c={hot} />
        <T p={low(off(A, B, 4 / 9, 14))} s="F" c={hot} />
        <T p={[D[0], D[1] + 19]} s="D" c={ACC} />
        <T p={low(off(C, A, 5 / 8, 14))} s="E" c={ACC} />
        {hint ? (
          <g>
            <T p={[14, 70]} s="AB ＝ 3" anchor="start" />
            <T p={low(off(A, F, 0.5, 15))} s="④" c={HOT} bold size={17} />
            <T p={low(off(F, B, 0.5, 15))} s="⑤" c={HOT} bold size={17} />
            <T p={low(off(C, A, 0.36, 15))} s="CA ＝ 4" c={HOT} bold anchor="start" />
            <T p={[C[0] - 66, C[1] + 20]} s="CB ＝ 5" c={HOT} bold />
          </g>
        ) : (
          <g>
            <T p={low(off(A, B, 0.62, 12))} s="AB ＝ 3" anchor="end" />
            <T p={low(off(C, A, 0.46, 12))} s="CA ＝ 4" anchor="start" />
            <T p={[C[0] - 80, C[1] + 20]} s="BC ＝ 5" />
          </g>
        )}
      </Frame>
      {hint && <Eq y={228} items={[{ n: 4, d: 5, hot: true }, "×", { n: 3, d: 4 }, "×", { n: 5, d: 3 }, "＝ 1"]} />}
    </Fig>
  );
}
const S10 = () => <Three hint={false} label="AB が 3、BC が 5、CA が 4 の三角形 ABC。角 A、B、C の二等分線が向かいの辺と D、E、F で交わる。AF 対 FB は？" caption="AF : FB は、いくつといくつ？" />;
const H10 = () => <Three hint label="AB が 3、BC が 5、CA が 4 の三角形 ABC。赤い線は角 C の二等分線 CF で、AF 対 FB は CA 対 CB と同じ 4 対 5。一周の積は 1 で、3 本の二等分線は 1 点で交わる" caption="AB を切るのは C の二等分線。となりは 4 と 5" />;

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_geo_ceva_01_1>>": S1,
  "<<HGS_geo_ceva_01_2>>": S2,
  "<<HGS_geo_ceva_01_3>>": S3,
  "<<HGS_geo_ceva_01_4>>": S4,
  "<<HGS_geo_ceva_01_5>>": S5,
  "<<HGS_geo_ceva_01_6>>": S6,
  "<<HGS_geo_ceva_01_7>>": S7,
  "<<HGS_geo_ceva_01_8>>": S8,
  "<<HGS_geo_ceva_01_9>>": S9,
  "<<HGS_geo_ceva_01_10>>": S10,
  "<<HGH_geo_ceva_01_1>>": H1,
  "<<HGH_geo_ceva_01_2>>": H2,
  "<<HGH_geo_ceva_01_3>>": H3,
  "<<HGH_geo_ceva_01_4>>": H4,
  "<<HGH_geo_ceva_01_5>>": H5,
  "<<HGH_geo_ceva_01_6>>": H6,
  "<<HGH_geo_ceva_01_7>>": H7,
  "<<HGH_geo_ceva_01_8>>": H8,
  "<<HGH_geo_ceva_01_9>>": H9,
  "<<HGH_geo_ceva_01_10>>": H10,
};
