/**
 * 高校「方べきの定理」（geo_power_01）の問題の図（HGS）とヒント3の図（HGH）。
 * P からの距離を値どおりの比で置き、その点を通る円を計算で決める（4 点目も接点も、必ず同じ円に乗る）。
 * 色：1 本目の直線（PA・PB）が青、2 本目の直線（PC・PD、または接線）が赤。かけ合わせる 2 つの長さが同じ色になる。
 */

import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, T, Tick, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ang, Circ, at, dirTo } from "./high_geo_inscribed";

/** 3 点を通る円。 */
function circle3(a: Pt, b: Pt, c: Pt): { o: Pt; r: number } {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const [p, q, s] = [a, b, c].map((v) => v[0] * v[0] + v[1] * v[1]);
  const o: Pt = [
    (p * (b[1] - c[1]) + q * (c[1] - a[1]) + s * (a[1] - b[1])) / d,
    (p * (c[0] - b[0]) + q * (a[0] - c[0]) + s * (b[0] - a[0])) / d,
  ];
  return { o, r: Math.hypot(a[0] - o[0], a[1] - o[1]) };
}
/** 線分 ab の途中（割合 k）から、進む向きの左へ d だけ離した文字の位置。 */
const side = (a: Pt, b: Pt, d: number, k = 0.5): Pt => {
  const u = unit(a, b);
  return [a[0] + (b[0] - a[0]) * k + u[1] * d, a[1] + (b[1] - a[1]) * k - u[0] * d + 4.8];
};
/** 線分 ab を左へ d だけ平行にずらした寸法線と文字。 */
function Off({ a, b, d, s, c = INK, bold = false, size = 13, gap = 12, k = 0.5, anchor = "middle" }: { a: Pt; b: Pt; d: number; s: string; c?: string; bold?: boolean; size?: number; gap?: number; k?: number; anchor?: "middle" | "end" }) {
  const u = unit(a, b);
  const mv = (p: Pt): Pt => [p[0] + u[1] * d, p[1] - u[0] * d];
  return (
    <g>
      <Dim a={mv(a)} b={mv(b)} />
      <T p={side(a, b, d + Math.sign(d) * gap, k)} s={s} c={c} bold={bold} size={size} anchor={anchor} />
    </g>
  );
}
const HFILL = "color-mix(in oklch, #d9534f 16%, transparent)";
/** 円の中心から見て外がわに置く点の名前。 */
const Name = ({ o, p, s, d = 13, turn = 0 }: { o: Pt; p: Pt; s: string; d?: number; turn?: number }) => (
  <g>
    <Dot p={p} />
    <T p={at(p, d, dirTo(o, p) + turn)} s={s} />
  </g>
);

/* ---------- 円の内部で交わる 2 弦 ---------- */

type Inner = { u: number; pt: Pt; len: [number, number, number, number]; dirA: number; dirC: number; h: number };
/** PA・PB・PC・PD の順の長さと、PA・PC の向き。 */
const inner = ({ u, pt, len, dirA, dirC }: Inner) => {
  const A = pol(pt, len[0] * u, dirA), B = pol(pt, len[1] * u, dirA + 180);
  const C = pol(pt, len[2] * u, dirC), D = pol(pt, len[3] * u, dirC + 180);
  return { A, B, C, D, ...circle3(A, B, C) };
};

function Cross({ g, s, find, prod, off = [12, -12, 14, -14], hint = false, label, caption }: { off?: [number, number, number, number]; g: Inner; s: [string, string, string, string]; find: 2 | 3; prod?: [string, string]; hint?: boolean; label: string; caption: string }) {
  const { A, B, C, D, o, r } = inner(g);
  const P = g.pt;
  const col = (i: number) => (hint ? (i < 2 ? ACC : HOT) : s[i].startsWith("?") ? ACC : INK);
  const ends = [A, B, C, D];
  return (
    <Fig h={g.h} label={label} caption={caption}>
      <Circ o={o} r={r} />
      {hint && (
        <g>
          <polygon points={poly(P, A, C)} fill={FILL} stroke={INK} strokeWidth="1.2" />
          <polygon points={poly(P, D, B)} fill={FILL} stroke={INK} strokeWidth="1.2" />
          <Ang v={A} p={P} q={C} r={15} w={2} />
          <Ang v={D} p={P} q={B} r={15} w={2} />
        </g>
      )}
      <L a={A} b={B} c={hint ? ACC : INK} w={hint ? 2.8 : 1.7} />
      <L a={C} b={D} c={hint ? HOT : INK} w={hint ? 2.8 : 1.7} />
      {ends.map((e, i) => (
        <T key={i} p={side(P, e, off[i])} s={s[i]} c={col(i)} size={(hint && i === find) || s[i].startsWith("?") ? 16 : 14} bold={hint || s[i].startsWith("?")} />
      ))}
      {ends.map((e, i) => (
        <Name key={i} o={o} p={e} s={"ABCD"[i]} />
      ))}
      <Dot p={P} />
      <T p={at(P, 14, (g.dirA + g.dirC) / 2 + 90)} s="P" />
      {prod && (
        <g>
          <T p={[16, g.h - 32]} s={prod[0]} c={ACC} bold anchor="start" />
          <T p={[344, g.h - 32]} s={prod[1]} c={HOT} bold anchor="end" />
        </g>
      )}
    </Fig>
  );
}
const IN1: Inner = { u: 20, pt: [166, 112], len: [4, 6, 5, 24 / 5], dirA: 145, dirC: 45, h: 278 };
const IN2: Inner = { u: 22, pt: [146, 112], len: [3, 6, 4, 9 / 2], dirA: 160, dirC: 62, h: 270 };
const IN3: Inner = { u: 15, pt: [146, 92], len: [4, 9, 3, 12], dirA: 172, dirC: 98, h: 330 };

/** step9：PA＝4・PB＝9・PC＝8・PD＝9/2。AC＝6 になるように、∠APC を余弦定理で決める。 */
const G9 = (Math.acos((4 * 4 + 8 * 8 - 6 * 6) / (2 * 4 * 8)) * 180) / Math.PI;
const IN9: Inner = { u: 16, pt: [114, 148], len: [4, 9, 8, 9 / 2], dirA: 62 + G9, dirC: 62, h: 336 };
function Pair({ hint = false }: { hint?: boolean }) {
  const { A, B, C, D, o, r } = inner(IN9);
  const P = IN9.pt;
  return (
    <Fig
      h={IN9.h}
      label={hint ? "三角形 PAC と三角形 PDB は相似。PC は 8、PB は 9 が対応し、AC は 6、DB は 4 分の 27" : "円の内部の点 P で弦 AB と CD が交わる。PA は 4、PB は 9、PC は 8、AC は 6。DB は はてな"}
      caption={hint ? "△PAC と △PDB は 8：9 の相似" : "AC ＝ 6 のとき、DB の長さは？"}
    >
      <Circ o={o} r={r} />
      {hint && <polygon points={poly(P, A, C)} fill={FILL} stroke="none" />}
      {hint && <polygon points={poly(P, D, B)} fill={HFILL} stroke="none" />}
      <L a={A} b={B} w={1.7} />
      <L a={C} b={D} w={1.7} />
      <L a={A} b={C} c={hint ? HOT : ACC} w={hint ? 2.8 : 1.8} />
      <L a={D} b={B} c={hint ? HOT : ACC} w={hint ? 2.8 : 1.8} />
      {hint && <Ang v={A} p={P} q={C} r={15} w={2} />}
      {hint && <Ang v={D} p={P} q={B} r={15} w={2} />}
      <T p={side(P, A, 10)} s="4" />
      <T p={side(P, B, 12)} s="9" c={hint ? ACC : INK} bold={hint} />
      <T p={side(P, C, -12)} s="8" c={hint ? ACC : INK} bold={hint} />
      {hint && <T p={side(P, D, -14)} s="9/2" />}
      <T p={side(A, C, 20)} s="6" c={hint ? HOT : INK} bold={hint} />
      <T p={side(D, B, hint ? -36 : -24)} s={hint ? "27/4" : "?"} c={hint ? HOT : ACC} size={16} bold />
      <Name o={o} p={A} s="A" />
      <Name o={o} p={B} s="B" />
      <Name o={o} p={C} s="C" />
      <Name o={o} p={D} s="D" />
      <Dot p={P} />
      <T p={[P[0] - 13, P[1] + 5]} s="P" />
    </Fig>
  );
}

/* ---------- 円の外部から 2 本の割線 ---------- */

/** PA＝a・AB＝ab・PC＝c。PD は方べきから決まる長さ d。 */
function Secants({ u, pt, a, ab, c, d, up, down, dText, kD = 0.3, prod, h, hint = false, label, caption }: { u: number; pt: Pt; a: number; ab: number; c: number; d: number; up: number; down: number; dText: string; kD?: number; prod: [string, string]; h: number; hint?: boolean; label: string; caption: string }) {
  const A = pol(pt, a * u, up), B = pol(pt, (a + ab) * u, up);
  const C = pol(pt, c * u, down), D = pol(pt, d * u, down);
  const { o, r } = circle3(A, B, C);
  return (
    <Fig h={h} label={label} caption={caption}>
      <Circ o={o} r={r} />
      {hint && (
        <g>
          <polygon points={poly(pt, D, B)} fill={FILL} stroke={INK} strokeWidth="1.2" />
          <polygon points={poly(pt, A, C)} fill={FILL} stroke={INK} strokeWidth="1.2" />
          <Ang v={A} p={pt} q={C} r={13} w={2} />
          <Ang v={D} p={pt} q={B} r={15} w={2} />
        </g>
      )}
      <L a={pt} b={B} c={hint ? ACC : INK} w={hint ? 2.8 : 1.7} />
      <L a={pt} b={D} c={hint ? HOT : INK} w={hint ? 2.8 : 1.7} />
      <T p={side(pt, A, 12)} s={`${a}`} c={hint ? ACC : INK} bold={hint} />
      <T p={side(A, B, -13)} s={`${ab}`} />
      <T p={side(pt, C, -13)} s={`${c}`} c={hint ? HOT : INK} bold={hint} />
      {hint && <Off a={pt} b={B} d={30} s={`PB＝${a}＋${ab}＝${a + ab}`} c={ACC} bold gap={9} anchor="end" />}
      <Off a={pt} b={D} d={-30} s={hint ? `PD＝${dText}` : "PD＝?"} c={hint ? HOT : ACC} bold size={15} gap={14} k={kD} />
      <Dot p={pt} />
      <T p={[pt[0] - 12, pt[1] + 5]} s="P" />
      <Dot p={A} />
      <T p={side(pt, A, 13, 1)} s="A" />
      <Name o={o} p={B} s="B" />
      <Dot p={C} />
      <T p={side(pt, C, -14, 0.9)} s="C" />
      <Name o={o} p={D} s="D" />
      {hint && (
        <g>
          <T p={[16, h - 32]} s={prod[0]} c={ACC} bold anchor="start" />
          <T p={[344, h - 32]} s={prod[1]} c={HOT} bold anchor="end" />
        </g>
      )}
    </Fig>
  );
}

const S4 = { u: 26, pt: [34, 158] as Pt, a: 5, ab: 3, c: 4, d: 10, up: 26, down: -4, dText: "10", prod: ["5×8＝40", "4×10＝40"] as [string, string], h: 296 };
const S5 = { u: 20.5, pt: [34, 150] as Pt, a: 6, ab: 3, c: 4, d: 27 / 2, up: 27, down: -4, dText: "27/2", kD: 0.17, prod: ["6×9＝54", "4×27/2＝54"] as [string, string], h: 296 };

/* ---------- 接線と割線 ---------- */

/** 接線 PT＝t の向きを up、割線 PA＝a・PB＝b の向きを down にとる。円は T・A・B を通る（t×t＝a×b なので T で接する）。 */
function Tangent({ u, pt, t, a, b, up, down, h, tText, ask, prod, hint = false, label, caption }: { u: number; pt: Pt; t: number; a: number; b: number; up: number; down: number; h: number; tText: string; ask: "T" | "AB"; prod?: [string, string]; hint?: boolean; label: string; caption: string }) {
  const Tt = pol(pt, t * u, up), A = pol(pt, a * u, down), B = pol(pt, b * u, down);
  const { o, r } = circle3(Tt, A, B);
  const end = pol(pt, (t + 2) * u, up);
  const askT = ask === "T";
  return (
    <Fig h={h} label={label} caption={caption}>
      <Circ o={o} r={r} />
      {hint && (
        <g>
          <polygon points={poly(pt, Tt, B)} fill={FILL} stroke={INK} strokeWidth="1.2" />
          <polygon points={poly(pt, Tt, A)} fill={FILL} stroke={INK} strokeWidth="1.2" />
          <Ang v={Tt} p={pt} q={A} r={18} w={2} />
          <Ang v={B} p={pt} q={Tt} r={18} w={2} />
        </g>
      )}
      <L a={pt} b={end} c={hint ? HOT : INK} w={1.5} />
      <L a={pt} b={Tt} c={hint ? HOT : INK} w={hint ? 2.8 : 1.7} />
      <L a={pt} b={B} c={hint ? ACC : INK} w={hint ? 2.8 : 1.7} />
      <T p={side(pt, Tt, askT ? 18 : 13)} s={askT && !hint ? "?" : tText} c={hint ? HOT : askT ? ACC : INK} size={askT ? 16 : 14} bold={hint || askT} />
      <T p={side(pt, A, -13)} s={`${a}`} c={hint ? ACC : INK} bold={hint} />
      {askT ? null : <T p={side(A, B, -14)} s={hint ? "5" : "?"} c={hint ? HOT : ACC} size={16} bold />}
      {(askT || hint) && <Off a={pt} b={B} d={-30} s={askT ? "PB＝8" : "PB＝9"} c={hint ? ACC : INK} bold={hint} gap={14} k={0.3} />}
      <Dot p={pt} />
      <T p={[pt[0] - 12, pt[1] + 5]} s="P" />
      <Name o={o} p={Tt} s="T" />
      <Dot p={A} />
      <T p={side(pt, A, -14, 0.92)} s="A" />
      <Name o={o} p={B} s="B" />
      {hint && prod && (
        <g>
          <T p={[16, h - 32]} s={prod[0]} c={HOT} bold anchor="start" />
          <T p={[344, h - 32]} s={prod[1]} c={ACC} bold anchor="end" />
        </g>
      )}
    </Fig>
  );
}

const T6 = { u: 30, pt: [34, 170] as Pt, t: Math.sqrt(24), a: 3, b: 8, up: 34, down: 2, h: 290, tText: "2√6", ask: "T" as const, prod: ["2√6×2√6＝24", "3×8＝24"] as [string, string] };
const T8 = { u: 28, pt: [34, 170] as Pt, t: 6, a: 4, b: 9, up: 33, down: 2, h: 290, tText: "6", ask: "AB" as const, prod: ["6×6＝36", "4×9＝36"] as [string, string] };

/** step7：PA＝3・PB＝12。円は弦 AB の垂直二等分線の上に中心を置く（どちらの円も A・B を通る）。 */
function TwoCircles({ hint = false }: { hint?: boolean }) {
  const u = 20;
  const P: Pt = [28, 158];
  const A: Pt = [P[0] + 3 * u, P[1]], B: Pt = [P[0] + 12 * u, P[1]];
  const make = (k: number) => {
    const o: Pt = [P[0] + 7.5 * u, P[1] - k * u];
    const r = u * Math.hypot(4.5, k);
    const l = Math.hypot(o[0] - P[0], o[1] - P[1]);
    const open = (Math.asin(r / l) * 180) / Math.PI;
    const dir = dirTo(P, o) + Math.sign(k) * open;
    return { o, r, t: pol(P, Math.sqrt(l * l - r * r), dir), end: pol(P, Math.sqrt(l * l - r * r) + 40, dir) };
  };
  const one = make(1.8), two = make(-2.6);
  return (
    <Fig
      h={360}
      label={hint ? "2 つの円は A と B で交わる。直線 PAB はどちらの円にも共通で、PA は 3、PB は 12。接線 PT も PS も 6" : "A と B で交わる 2 つの円。直線 AB 上の点 P から、PA は 3、PB は 12。片方の円への接線 PT は はてな、もう片方の円への接線は PS"}
      caption={hint ? "青い直線 PAB は、2 つの円に共通" : "P から 2 つの円へ引いた接線。PT は？"}
    >
      <Circ o={one.o} r={one.r} />
      <Circ o={two.o} r={two.r} />
      <L a={P} b={one.end} c={hint ? HOT : INK} w={1.4} />
      <L a={P} b={two.end} c={hint ? HOT : INK} w={1.4} />
      <L a={P} b={one.t} c={hint ? HOT : INK} w={hint ? 2.8 : 1.6} />
      <L a={P} b={two.t} c={hint ? HOT : INK} w={hint ? 2.8 : 1.6} />
      <L a={P} b={B} c={ACC} w={hint ? 2.8 : 1.6} />
      <L a={B} b={[336, P[1]]} c={ACC} w={1.4} />
      {hint && <Tick a={P} b={one.t} c={HOT} />}
      {hint && <Tick a={P} b={two.t} c={HOT} />}
      <T p={side(P, one.t, 14)} s={hint ? "6" : "?"} c={hint ? HOT : ACC} size={16} bold />
      {hint && <T p={side(P, two.t, -14)} s="6" c={HOT} size={16} bold />}
      <T p={[P[0] + 1.7 * u, P[1] - 6]} s="3" c={hint ? ACC : INK} bold={hint} />
      <Off a={P} b={B} d={-24} s="PB＝12" c={hint ? ACC : INK} bold={hint} />
      <Dot p={P} />
      <T p={[P[0] - 12, P[1] + 5]} s="P" />
      <Dot p={A} />
      <T p={[A[0] + 19, A[1] - 6]} s="A" />
      <Dot p={B} />
      <T p={[B[0] + 13, B[1] - 7]} s="B" />
      <Name o={one.o} p={one.t} s="T" />
      <Name o={two.o} p={two.t} s="S" d={14} />
    </Fig>
  );
}

/** step10：AB＝6・AC＝10・AE＝4。AC を水平に置く。F は A から 60 の所なので、図では矢印で先を示す。 */
function Final({ hint = false }: { hint?: boolean }) {
  const u = 22;
  const A: Pt = [24, 146];
  const dir = 50;
  const E = pol(A, 4 * u, dir), B = pol(A, 6 * u, dir), C: Pt = [A[0] + 10 * u, A[1]];
  const D: Pt = [B[0] + ((C[0] - B[0]) * 3) / 8, B[1] + ((C[1] - B[1]) * 3) / 8];
  const { o, r } = circle3(E, B, C);
  const l = Math.hypot(o[0] - A[0], o[1] - A[1]);
  const Tt = pol(A, Math.sqrt(24) * u, dirTo(A, o) - (Math.asin(r / l) * 180) / Math.PI);
  const F: Pt = [A[0] + 60 * u, A[1]];
  const x1 = 326;
  const cut: Pt = [x1, E[1] + ((F[1] - E[1]) * (x1 - E[0])) / (F[0] - E[0])];
  const bar = 270;
  const y = 256;
  return (
    <Fig
      h={hint ? 318 : 246}
      label={hint ? "三角形 ABC。AE は 4、EB は 2、BD 対 DC は 3 対 5。直線 ED と直線 AC は右の遠くの F で交わる。直線 AC の上で、CF 対 FA は 5 対 6" : "三角形 ABC。AB は 6、AC は 10。角 A の二等分線と BC の交点が D。B、C を通る円が AB と E で交わり、A からの接線の長さは 2 ルート 6。直線 ED と AC の延長は、右の先の F で交わる"}
      caption={hint ? "4/2 × 3/5 × CF/FA ＝ 1" : "F はこの図の右の先にある。CF：FA は？"}
    >
      <Circ o={o} r={r} />
      {hint && <polygon points={poly(A, B, C)} fill={FILL} stroke="none" />}
      <L a={A} b={Tt} c={MUTED} w={1.6} />
      <L a={A} b={D} c={MUTED} w={1.3} dash="5 4" />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.8" />
      <L a={C} b={[x1, A[1]]} w={1.5} />
      <L a={E} b={cut} c={hint ? HOT : ACC} w={hint ? 2.6 : 1.8} />
      <T p={[x1 + 17, cut[1] + 5]} s="→F" size={13} c={hint ? HOT : ACC} />
      <T p={[x1 + 17, A[1] + 5]} s="→F" size={13} />
      <Ang v={A} p={C} q={D} r={26} />
      <Ang v={A} p={D} q={B} r={31} />
      <T p={side(A, Tt, -14)} s="2√6" />
      {hint ? (
        <g>
          <T p={side(A, E, 11)} s="4" c={HOT} bold />
          <T p={side(E, B, 11)} s="2" c={HOT} bold />
          <T p={side(B, D, 13)} s="3" c={HOT} bold />
          <T p={side(D, C, 12, 0.62)} s="5" c={HOT} bold />
        </g>
      ) : (
        <Off a={A} b={B} d={20} s="6" />
      )}
      <T p={[A[0] + 5.2 * u, A[1] + 17]} s="10" />
      <Dot p={A} />
      <T p={[A[0] - 11, A[1] + 5]} s="A" />
      <Name o={o} p={B} s="B" turn={-45} />
      <Dot p={C} />
      <T p={[C[0] + 11, C[1] + 17]} s="C" />
      <Dot p={D} />
      <T p={[D[0] + 9, D[1] - 9]} s="D" />
      <Dot p={E} />
      <T p={[E[0] - (hint ? 12 : -4), E[1] + (hint ? -4 : 19)]} s="E" />
      <Dot p={Tt} c={MUTED} />
      {hint && (
        <g>
          <L a={[45, y]} b={[45 + bar, y]} w={1.8} />
          <L a={[45 + bar / 6, y]} b={[45 + bar, y]} c={HOT} w={3.4} />
          <Dot p={[45, y]} />
          <Dot p={[45 + bar / 6, y]} />
          <Dot p={[45 + bar, y]} />
          <T p={[45, y - 9]} s="A" />
          <T p={[45 + bar / 6, y - 9]} s="C" />
          <T p={[45 + bar, y - 9]} s="F" />
          <T p={[45 + bar * 0.58, y - 9]} s="CF＝5" c={HOT} bold size={15} />
          <Dim a={[45, y + 12]} b={[45 + bar, y + 12]} />
          <T p={[45 + bar / 2, y + 28]} s="FA＝6（比）" bold />
        </g>
      )}
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_geo_power_01_1>>": () => <Cross g={IN1} s={["4", "6", "5", "?"]} find={3} label="円の内部の点 P で弦 AB と CD が交わる。PA は 4、PB は 6、PC は 5。PD は はてな" caption="PA＝4、PB＝6、PC＝5。PD は？" />,
  "<<HGS_geo_power_01_4>>": () => <Secants {...S4} label="円の外部の点 P から 2 本の直線。1 本目は PA が 5、弦 AB が 3。2 本目は PC が 4。PD は はてな" caption="PA＝5、弦 AB＝3、PC＝4。PD は？" />,
  "<<HGS_geo_power_01_6>>": () => <Tangent {...T6} label="円の外部の点 P からの接線 PT と、円を A、B でつらぬく直線。PA は 3、PB は 8。PT は はてな" caption="PA＝3、PB＝8。接線の長さ PT は？" />,
  "<<HGS_geo_power_01_2>>": () => <Cross g={IN2} s={["3", "6", "4", "?"]} find={3} label="円の内部の点 P で弦 AB と CD が交わる。PA は 3、PB は 6、PC は 4。PD は はてな" caption="PA＝3、PB＝6、PC＝4。PD は？" />,
  "<<HGS_geo_power_01_3>>": () => <Cross g={IN3} off={[12, -12, 14, -34]} s={["4", "9", "?", "PC＋9"]} find={2} label="円の内部の点 P で弦 AB と CD が交わる。PA は 4、PB は 9、PD は PC より 9 長い。PC は はてな" caption="PD は PC より 9 長い。PC は？" />,
  "<<HGS_geo_power_01_5>>": () => <Secants {...S5} label="円の外部の点 P から 2 本の直線。1 本目は PA が 6、弦 AB が 3。2 本目は PC が 4。PD は はてな" caption="PA＝6、弦 AB＝3、PC＝4。PD は？" />,
  "<<HGS_geo_power_01_7>>": () => <TwoCircles />,
  "<<HGS_geo_power_01_8>>": () => <Tangent {...T8} label="円の外部の点 P からの接線 PT は 6。同じ P からの直線が円と A、B で交わり、PA は 4。弦 AB は はてな" caption="PT＝6、PA＝4。弦 AB は？" />,
  "<<HGS_geo_power_01_9>>": () => <Pair />,
  "<<HGS_geo_power_01_10>>": () => <Final />,
  "<<HGH_geo_power_01_1>>": () => <Cross g={IN1} off={[12, -12, 14, -26]} s={["4", "6", "5", "24/5"]} find={3} prod={["4×6＝24", "5×24/5＝24"]} hint label="三角形 PAC と三角形 PDB は相似。PA 4 と PB 6 の積も、PC 5 と PD 5 分の 24 の積も 24" caption="青どうしの積と、赤どうしの積が同じ" />,
  "<<HGH_geo_power_01_2>>": () => <Cross g={IN2} off={[12, -12, 14, -23]} s={["3", "6", "4", "9/2"]} find={3} prod={["3×6＝18", "4×9/2＝18"]} hint label="三角形 PAC と三角形 PDB は相似。PA 3 と PB 6 の積も、PC 4 と PD 2 分の 9 の積も 18" caption="青どうしの積も、赤どうしの積も 18" />,
  "<<HGH_geo_power_01_3>>": () => <Cross g={IN3} off={[12, -12, -26, -46]} s={["4", "9", "x＝3", "x＋9＝12"]} find={2} prod={["4×9＝36", "3×12＝36"]} hint label="PC を x とすると PD は x たす 9。PA 4 と PB 9 の積も、PC 3 と PD 12 の積も 36" caption="赤どうしの積 x(x＋9) も 36" />,
  "<<HGH_geo_power_01_4>>": () => <Secants {...S4} hint label="円の外部の点 P から 2 本の直線。PA 5 と PB 8 の積も、PC 4 と PD 10 の積も 40。三角形 PAC と三角形 PDB は相似" caption="かけるのは、どれも P からの距離" />,
  "<<HGH_geo_power_01_5>>": () => <Secants {...S5} hint label="円の外部の点 P から 2 本の直線。PA 6 と PB 9 の積も、PC 4 と PD 2 分の 27 の積も 54。三角形 PAC と三角形 PDB は相似" caption="PB は P から奥まで。6＋3＝9" />,
  "<<HGH_geo_power_01_6>>": () => <Tangent {...T6} hint label="接線 PT と割線 PAB。三角形 PTA と三角形 PBT は相似。PT の 2 乗は、PA 3 と PB 8 の積 24 に等しい。PT は 2 ルート 6" caption="接線は T で 2 点が重なり、PT を 2 回かける" />,
  "<<HGH_geo_power_01_7>>": () => <TwoCircles hint />,
  "<<HGH_geo_power_01_8>>": () => <Tangent {...T8} hint label="接線 PT は 6、PA は 4、PB は 9。弦 AB は 9 ひく 4 で 5" caption="先に PB＝9。そこから PA をひくと弦 AB" />,
  "<<HGH_geo_power_01_9>>": () => <Pair hint />,
  "<<HGH_geo_power_01_10>>": () => <Final hint />,
};
