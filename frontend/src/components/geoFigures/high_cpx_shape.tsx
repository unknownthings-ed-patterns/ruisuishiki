/** 高校・複素数平面「条件式から図形を読む」：問題の図（HGS）とヒント3の図（HGH）。
 *  1〜7 問目は位置も大きさも決まらないので、α（AB）を長さ 1 とみなした図に、比 w ＝ β/α（u）の値を正確にかく。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, INK, L, MUTED, Sq, T, Tick, pol, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";
import { Ar, Arrow, CAxes, Lb, P, Sg, Turn, arg } from "./high_cpx_angle";

const R3 = Math.sqrt(3);

/** 基準の矢印を 1 とみなす枠：頂点 o、長さ 1 が u px、基準の矢印の向き t 度。 */
type Unit = { o: Pt; u: number; t: number };
/** 比 z の行き先（画面の点）。z ＝ 1 が基準の矢印の先。 */
const to = (k: Unit, z: Pt): Pt => {
  const c = Math.cos(rad(k.t)), s = Math.sin(rad(k.t));
  return [k.o[0] + k.u * (z[0] * c - z[1] * s), k.o[1] - k.u * (z[0] * s + z[1] * c)];
};
/** to の点から (dx, dy) ずらした文字の位置。 */
const off = (k: Unit, z: Pt, dx: number, dy: number): Pt => [to(k, z)[0] + dx, to(k, z)[1] + dy];

/** 三角形の土台：頂点 o から 1 の矢印と w の矢印、残りの辺。names は [頂点, 1 の先, w の先]。 */
function Base({ k, w, names, col = INK }: { k: Unit; w: Pt; names: [string, string, string]; col?: string }) {
  const a = to(k, [1, 0]), b = to(k, w);
  return (
    <g>
      <L a={a} b={b} w={1.3} />
      <Arrow a={k.o} b={a} w={2} />
      <Arrow a={k.o} b={b} w={2} c={col} />
      <Dot p={k.o} />
      <T p={[k.o[0] + 2, k.o[1] + 19]} s={names[0]} />
      <T p={[a[0] + 6, a[1] + 5]} s={names[1]} anchor="start" />
      <T p={[b[0] - 6, b[1] - 7]} s={names[2]} />
    </g>
  );
}
/** w から基準の直線に下ろした垂線と、その足まで（＝実部）の線。 */
function Foot({ k, w, vc = MUTED, hc = HOT }: { k: Unit; w: Pt; vc?: string; hc?: string }) {
  const f = to(k, [w[0], 0]);
  return (
    <g>
      <L a={k.o} b={to(k, [w[0] - 0.12, 0])} c={MUTED} w={1.2} dash="4 3" />
      <L a={to(k, w)} b={f} c={vc} w={vc === MUTED ? 1.3 : 3} dash={vc === MUTED ? "4 3" : undefined} />
      <L a={k.o} b={f} c={hc} w={3} />
      <Sq v={f} p={k.o} q={to(k, w)} />
    </g>
  );
}

const OAB: [string, string, string] = ["O", "A(α)", "B(β)"];
const ABC: [string, string, string] = ["A(α)", "B(β)", "C(γ)"];

const K1: Unit = { o: [160, 150], u: 140, t: 9 };
const W1: Pt = [-3 / 4, Math.sqrt(7) / 4];
function S1() {
  const k = K1;
  return (
    <Fig h={202} label="原点 O から出る矢印 α と β。A(α) と B(β) を結んだ三角形 OAB。α を β に変える数に疑問符。位置と大きさは一例" caption="α に何をかけると β？（位置と大きさは一例）">
      <Base k={k} w={W1} names={OAB} />
      <Turn o={k.o} r={24} a1={k.t} a2={k.t + arg(W1)} c={ACC} w={1.6} />
      <T p={pol(k.o, 33, 66)} s="× ?" c={ACC} size={15} bold />
    </Fig>
  );
}
const K6: Unit = { o: [152, 166], u: 146, t: 9 };
const W6: Pt = [-5 / 8, Math.sqrt(39) / 8];
function S6() {
  const k = K6;
  return (
    <Fig h={218} label="点 A から出る 2 本の矢印 β − α（A から B）と γ − α（A から C）。三角形 ABC。一方を他方に変える数に疑問符。位置と大きさは一例" caption="A→B を A→C に変える数は？（位置と大きさは一例）">
      <Base k={k} w={W6} names={ABC} />
      <T p={off(k, [0.62, 0], 4, 19)} s="β − α" size={13} />
      <T p={off(k, [W6[0] / 2, W6[1] / 2], -10, 8)} s="γ − α" size={13} anchor="end" />
      <Turn o={k.o} r={28} a1={k.t} a2={k.t + arg(W6)} c={ACC} w={1.6} />
      <T p={pol(k.o, 40, 66)} s="× ?" c={ACC} size={16} bold />
    </Fig>
  );
}

const G8: Plane = { o: [114, 268], s: 20, x: [-3.6, 11.6], y: [-1, 12.7] };
const A8: Pt = [1, 5];
const B8: Pt = [9, 11];
const C8: Pt = [3, 11];
const P8: Pt = [8, 4];
const Q8: Pt = [-1, 9];
const M8: Pt = [6, 11];
function Base8() {
  const g = G8;
  return (
    <g>
      <CAxes g={g} />
      <Sg g={g} a={A8} b={B8} />
      <Sg g={g} a={B8} b={C8} />
      <Sg g={g} a={C8} b={A8} />
      {[A8, B8, C8].map((z) => <P key={z.join()} g={g} z={z} />)}
      <Lb g={g} z={A8} dx={0} dy={24} s="A(1 ＋ 5i)" size={13} anchor="start" />
      <Lb g={g} z={B8} dx={4} dy={-9} s="B(9 ＋ 11i)" size={13} />
      <Lb g={g} z={C8} dx={0} dy={-9} s="C(3 ＋ 11i)" size={13} />
    </g>
  );
}
/** 斜辺 ab の外側の直角二等辺三角形（直角の頂点 v）。 */
function Iso({ a, b, v, name, dx, dy, dash }: { a: Pt; b: Pt; v: Pt; name: string; dx: number; dy: number; dash?: string }) {
  const g = G8, p = at(g, ...a), q = at(g, ...b), r = at(g, ...v);
  return (
    <g>
      <L a={p} b={r} c={ACC} dash={dash} />
      <L a={q} b={r} c={ACC} dash={dash} />
      <Tick a={p} b={r} c={ACC} />
      <Tick a={q} b={r} c={ACC} />
      <Sq v={r} p={p} q={q} c={ACC} />
      <Dot p={r} c={ACC} />
      <T p={[r[0] + dx, r[1] + dy]} s={name} c={ACC} />
    </g>
  );
}
function S8() {
  return (
    <Fig h={312} label="複素数平面の三角形 ABC。A は 1 ＋ 5i、B は 9 ＋ 11i、C は 3 ＋ 11i。辺 AB の外側に、AB を斜辺とする直角二等辺三角形 ABP" caption="AB の外側に直角二等辺三角形。P はどこ？">
      <Base8 />
      <Iso a={A8} b={B8} v={P8} name="P" dx={10} dy={14} />
    </Fig>
  );
}
function S9() {
  return (
    <Fig h={312} label="複素数平面の三角形 ABC。A は 1 ＋ 5i、B は 9 ＋ 11i、C は 3 ＋ 11i。辺 AC の外側に、AC を斜辺とする直角二等辺三角形 ACQ" caption="AC の外側に直角二等辺三角形。Q はどこ？">
      <Base8 />
      <Iso a={A8} b={C8} v={Q8} name="Q" dx={-10} dy={-6} />
    </Fig>
  );
}
function S10() {
  const g = G8;
  return (
    <Fig h={312} label="三角形 ABC の辺 AB の外側に直角二等辺三角形 ABP、辺 AC の外側に直角二等辺三角形 ACQ。M は辺 BC の中点。M と P を結ぶ線分に疑問符" caption="BC の中点 M から P までの距離は？">
      <Base8 />
      <Iso a={A8} b={B8} v={P8} name="P" dx={10} dy={14} />
      <Iso a={A8} b={C8} v={Q8} name="Q" dx={-10} dy={-6} />
      <Sg g={g} a={M8} b={P8} dash="5 4" />
      <P g={g} z={M8} />
      <Lb g={g} z={M8} dy={-9} s="M" />
      <Lb g={g} z={[7, 7.5]} dx={-9} dy={14} s="?" c={ACC} size={17} bold />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

/** 角の弧と文字。 */
function Ang({ k, w, r = 24, s, lr, la, c = HOT, size = 16 }: { k: Unit; w: Pt; r?: number; s: string; lr: number; la: number; c?: string; size?: number }) {
  const p = pol(k.o, lr, la);
  return (
    <g>
      <Arc o={k.o} r={r} a1={k.t} a2={k.t + arg(w)} c={c} w={2} />
      <T p={[p[0], p[1] + 5]} s={s} c={c} size={size} bold />
    </g>
  );
}
function H1() {
  const k = K1, w = W1;
  return (
    <Fig h={202} label="OA の長さを 1 とみなすと、B から直線 OA に下ろした垂線の足は、O から A と反対側へ 3/4 の所。これが β/α の実部 −3/4" caption="α を 1 とみなすと、B の横の位置が −3/4">
      <Foot k={k} w={w} />
      <Base k={k} w={w} names={OAB} />
      <T p={off(k, [w[0] / 2, 0], 3, 21)} s="−3/4" c={HOT} size={17} bold />
      <T p={off(k, [0.5, 0], 2, 19)} s="1" c={ACC} size={15} bold />
      <T p={off(k, [w[0], w[1] / 2], -8, 8)} s="√7/4" c={MUTED} size={13} anchor="end" />
    </Fig>
  );
}
function H2() {
  const k: Unit = { o: [184, 124], u: 124, t: 9 };
  const w: Pt = [-2 / 3, Math.sqrt(5) / 3], v: Pt = [w[0], -w[1]];
  const a = to(k, [1, 0]), b2 = to(k, v);
  return (
    <Fig h={272} label="2 つの解に対応する B は、直線 OA をはさんで鏡うつしの位置にある。直線 OA からの高さはどちらも √5/3" caption="2 つの解は、OA を鏡にした 2 つの三角形">
      <L a={to(k, w)} b={b2} c={HOT} w={3} />
      <L a={k.o} b={to(k, [w[0] - 0.12, 0])} c={MUTED} w={1.2} dash="4 3" />
      <Sq v={to(k, [w[0], 0])} p={k.o} q={to(k, w)} />
      <L a={a} b={b2} c={MUTED} w={1.3} dash="5 4" />
      <Arrow a={k.o} b={b2} c={MUTED} dash="5 4" />
      <Base k={k} w={w} names={["", "A(α)", "B(β)"]} />
      <T p={[k.o[0] + 10, k.o[1] + 17]} s="O" />
      <T p={[b2[0] - 8, b2[1] + 8]} s="もう 1 つの B" c={MUTED} size={13} anchor="end" />
      <T p={off(k, [w[0], w[1] / 2], -9, 6)} s="√5/3" c={HOT} size={17} bold anchor="end" />
      <T p={off(k, [w[0], -w[1] / 2], -9, 6)} s="−√5/3" c={HOT} size={14} bold anchor="end" />
      <T p={off(k, [0.5, 0], 2, -8)} s="1" c={ACC} size={15} bold />
    </Fig>
  );
}
function H3() {
  const k: Unit = { o: [112, 118], u: 205, t: 9 };
  const w: Pt = [-3 / 25, (2 * Math.sqrt(91)) / 50];
  return (
    <Fig h={234} label="OA の長さを 5 とすると OB の長さは 2。真ん中の係数を変えても、B は O を中心とする半径 2 の円の上を動くだけ" caption="真ん中の係数を変えても、B は点線の円の上">
      <circle cx={k.o[0]} cy={k.o[1]} r={k.u * 0.4} fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 4" />
      <Base k={k} w={w} names={OAB} />
      <Arrow a={k.o} b={to(k, w)} c={HOT} w={3} />
      <T p={off(k, [w[0] / 2, w[1] / 2], -8, 5)} s="2" c={HOT} size={17} bold anchor="end" />
      <T p={off(k, [0.62, 0], 2, 19)} s="5" c={HOT} size={17} bold />
    </Fig>
  );
}
function H4() {
  const k: Unit = { o: [150, 122], u: 160, t: 9 };
  const w: Pt = [-1 / 2, R3 / 6];
  return (
    <Fig h={176} label="OA の長さを 1 とみなすと、OB は 1/√3、横は −1/2。cosθ ＝ −√3/2 なので、角 AOB は 150°" caption="斜めが 1/√3、横が −1/2 → 角は 150°">
      <Foot k={k} w={w} hc={ACC} />
      <Base k={k} w={w} names={["", "A(α)", "B(β)"]} />
      <T p={[k.o[0] + 8, k.o[1] + 18]} s="O" />
      <Ang k={k} w={w} s="150°" lr={46} la={82} size={18} />
      <T p={off(k, [w[0] / 2, 0], 2, 20)} s="−1/2" c={ACC} bold />
      <T p={[274, 38]} s="OB ＝ 1/√3" c={ACC} bold />
      <T p={off(k, [0.55, 0], 2, 19)} s="1" c={ACC} size={15} bold />
    </Fig>
  );
}
function H5() {
  const k: Unit = { o: [84, 132], u: 224, t: 9 };
  const w: Pt = [-1 / 7, R3 / 7];
  return (
    <Fig h={188} label="角 AOB が 120° のとき、OB の横は長さの半分。t ＝ 49/2 では OA が 7、OB が 2、横が 1" caption="120° なら、横はいつも長さの半分">
      <Foot k={k} w={w} />
      <Base k={k} w={w} names={["", "A(α)", "B(β)"]} />
      <Arrow a={k.o} b={to(k, w)} c={HOT} w={3} />
      <T p={[k.o[0] + 8, k.o[1] + 18]} s="O" />
      <Ang k={k} w={w} s="120°" lr={38} la={32} c={ACC} r={14} size={14} />
      <T p={off(k, [w[0] / 2, w[1] / 2], 8, 0)} s="2" c={HOT} size={16} bold anchor="start" />
      <T p={off(k, [w[0] / 2, 0], 1, 19)} s="1" c={HOT} size={16} bold />
      <T p={off(k, [0.5, 0], 2, 19)} s="7" c={ACC} size={15} bold />
      <T p={[232, 34]} s="t ＝ 49/2 のとき" size={13} />
      <T p={[232, 53]} s="OA：OB ＝ 7：2" size={13} />
    </Fig>
  );
}
function H6() {
  const k = K6, w = W6;
  return (
    <Fig h={218} label="AB の長さを 1 とみなすと、C から直線 AB に下ろした垂線の足は、A から B と反対側へ 5/8 の所。これが実部 −5/8" caption="A を基準に AB を 1 とみなす。C の横が −5/8">
      <Foot k={k} w={w} />
      <Base k={k} w={w} names={ABC} />
      <T p={off(k, [w[0] / 2, 0], 0, 21)} s="−5/8" c={HOT} size={17} bold />
      <T p={off(k, [0.5, 0], 2, 19)} s="1" c={ACC} size={15} bold />
      <T p={off(k, [0.5, 0], -4, -10)} s="β − α" size={13} />
      <T p={off(k, [w[0] / 2, w[1] / 2], 8, 0)} s="γ − α" size={13} anchor="start" />
    </Fig>
  );
}
function H7() {
  const k: Unit = { o: [144, 142], u: 164, t: 9 };
  const w: Pt = [-1 / 2, 1 / 2];
  return (
    <Fig h={196} label="AB の長さを 1 とみなすと、C の横は −1/2、縦は 1/2 で大きさが等しい。角 BAC は 135°、AC は 1/√2" caption="横と縦が同じ 1/2 → 角は 135°">
      <Foot k={k} w={w} hc={ACC} />
      <Base k={k} w={w} names={ABC} />
      <Ang k={k} w={w} s="135°" lr={44} la={34} r={17} size={16} />
      <T p={off(k, [w[0] / 2, 0], -2, 20)} s="−1/2" c={ACC} bold />
      <T p={off(k, [w[0], w[1] / 2], -8, 6)} s="1/2" c={ACC} bold anchor="end" />
      <T p={off(k, [w[0] / 2, w[1] / 2], 5, -6)} s="1/√2" c={ACC} bold anchor="start" />
      <T p={off(k, [0.55, 0], 2, 19)} s="1" c={ACC} size={15} bold />
    </Fig>
  );
}
function H8() {
  const g = G8, n = at(g, 5, 8), a = at(g, ...A8), b = at(g, ...B8);
  return (
    <Fig h={312} label="AB の中点 5 ＋ 8i から、AB に垂直な向きへ AB の半分の 5 だけ進むと P。ずれは 3 − 4i で、P は 8 ＋ 4i" caption="中点から、垂直に、AB の半分だけ進む">
      <Base8 />
      <Iso a={A8} b={B8} v={P8} name="" dx={0} dy={0} dash="5 4" />
      <Sq v={n} p={b} q={at(g, ...P8)} c={HOT} />
      <Tick a={a} b={n} />
      <Tick a={n} b={b} />
      <Ar g={g} a={[5, 8]} b={P8} c={HOT} w={2.6} />
      <Dot p={n} c={HOT} />
      <Lb g={g} z={[5, 8]} dx={-8} dy={-5} s="中点" size={13} anchor="end" />
      <Lb g={g} z={[3, 6.5]} dx={-7} dy={-5} s="5" c={ACC} size={15} bold />
      <Lb g={g} z={[7, 9.5]} dx={-5} dy={-8} s="5" c={ACC} size={15} bold />
      <Lb g={g} z={[6.5, 6]} dx={-8} dy={10} s="3 − 4i" c={HOT} size={14} bold anchor="end" />
      <Lb g={g} z={P8} dx={8} dy={20} s="P(8 ＋ 4i)" c={HOT} size={15} bold />
    </Fig>
  );
}
function H9() {
  const g = G8, n = at(g, 2, 8), a = at(g, ...A8), c = at(g, ...C8);
  return (
    <Fig h={312} label="AC の中点 2 ＋ 8i から、B と反対側へ AC に垂直に、AC の半分だけ進むと Q。ずれは −3 ＋ i で、Q は −1 ＋ 9i" caption="今度は左へ 90°。だから ＋i のほう">
      <Base8 />
      <Iso a={A8} b={C8} v={Q8} name="" dx={0} dy={0} dash="5 4" />
      <Sq v={n} p={c} q={at(g, ...Q8)} c={HOT} />
      <Tick a={a} b={n} />
      <Tick a={n} b={c} />
      <Ar g={g} a={[2, 8]} b={Q8} c={HOT} w={2.6} />
      <Dot p={n} c={HOT} />
      <Lb g={g} z={[2, 8]} dx={8} dy={6} s="中点" size={13} anchor="start" />
      <Lb g={g} z={[1.02, 8.97]} s="−3 ＋ i" c={HOT} size={12} bold />
      <Lb g={g} z={Q8} dx={5} dy={24} s="Q(−1 ＋ 9i)" c={HOT} size={15} bold anchor="end" />
    </Fig>
  );
}
function H10() {
  const g = G8, m = at(g, ...M8), p = at(g, ...P8), q = at(g, ...Q8);
  return (
    <Fig h={312} label="BC の中点 M から P への矢印 2 − 7i と、M から Q への矢印 −7 − 2i は、長さがどちらも √53 で垂直" caption="MP と MQ は、長さが等しくて垂直">
      <Base8 />
      <Iso a={A8} b={B8} v={P8} name="P" dx={10} dy={14} />
      <Iso a={A8} b={C8} v={Q8} name="Q" dx={-10} dy={-6} />
      <Arrow a={m} b={p} c={HOT} w={2.8} />
      <Arrow a={m} b={q} c={HOT} w={2.8} />
      <Sq v={m} p={p} q={q} c={HOT} />
      <Dot p={m} />
      <T p={[m[0], m[1] - 9]} s="M" />
      <Lb g={g} z={[7.4, 6.1]} dx={-6} dy={8} s="√53" c={HOT} size={15} bold anchor="end" />
      <Lb g={g} z={[3.7, 10.35]} dx={4} dy={22} s="√53" c={HOT} size={15} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_math3_cpx_shape_01_1>>": H1,
  "<<HGH_math3_cpx_shape_01_2>>": H2,
  "<<HGH_math3_cpx_shape_01_3>>": H3,
  "<<HGH_math3_cpx_shape_01_4>>": H4,
  "<<HGH_math3_cpx_shape_01_5>>": H5,
  "<<HGH_math3_cpx_shape_01_6>>": H6,
  "<<HGH_math3_cpx_shape_01_7>>": H7,
  "<<HGH_math3_cpx_shape_01_8>>": H8,
  "<<HGH_math3_cpx_shape_01_9>>": H9,
  "<<HGH_math3_cpx_shape_01_10>>": H10,
  "<<HGS_math3_cpx_shape_01_1>>": S1,
  "<<HGS_math3_cpx_shape_01_6>>": S6,
  "<<HGS_math3_cpx_shape_01_8>>": S8,
  "<<HGS_math3_cpx_shape_01_9>>": S9,
  "<<HGS_math3_cpx_shape_01_10>>": S10,
};
