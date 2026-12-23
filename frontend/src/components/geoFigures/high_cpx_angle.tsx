/** 高校・複素数平面「なす角・平行・垂直」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。
 *  複素数平面の軸・矢印・回転の弧の部品は、high_cpx_shape.tsx と high_cpx_locus.tsx でも使う。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, Head, INK, L, MUTED, Sq, T, pol } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { CircleEq, LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

/* ---------- 共用の部品 ---------- */

/** 実軸・虚軸と O。od は O の文字のずらし方。 */
export function CAxes({ g, od = [-9, 15], re = true, im = true }: { g: Plane; od?: Pt; re?: boolean; im?: boolean }) {
  const xe = at(g, g.x[1], 0);
  const ye = at(g, 0, g.y[1]);
  return (
    <g>
      <L a={at(g, g.x[0], 0)} b={xe} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={ye} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      {re && <T p={[xe[0] + 2, xe[1] - 8]} s="実軸" c={MUTED} size={12} anchor="end" />}
      {im && <T p={[ye[0] + 7, ye[1] + 9]} s="虚軸" c={MUTED} size={12} anchor="start" />}
      <T p={[g.o[0] + od[0], g.o[1] + od[1]]} s="O" size={13} />
    </g>
  );
}
type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; z: Pt; dx?: number; dy?: number };
/** 点 z から画面で (dx, dy) ずらした所に置く文字。 */
export const Lb = ({ g, z, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, ...z)[0] + dx, at(g, ...z)[1] + dy]} {...r} />;
/** 座標で両端を決める線分。 */
export const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
export const P = ({ g, z, c }: { g: Plane; z: Pt; c?: string }) => <Dot p={at(g, ...z)} c={c} />;
/** 画面の点 a から b への矢印。 */
export function Arrow({ a, b, c = INK, w = 1.8, dash }: { a: Pt; b: Pt; c?: string; w?: number; dash?: string }) {
  return (
    <g>
      <L a={a} b={b} c={c} w={w} dash={dash} />
      <Head from={a} to={b} c={c} s={9} />
    </g>
  );
}
/** 座標で両端を決める矢印。 */
export const Ar = ({ g, a = [0, 0], b, ...r }: Omit<ComponentProps<typeof Arrow>, "a" | "b"> & { g: Plane; a?: Pt; b: Pt }) => <Arrow a={at(g, ...a)} b={at(g, ...b)} {...r} />;
/** 回る向きの矢じりがついた弧。a2 が a1 より小さければ時計回り。 */
export function Turn({ o, r, a1, a2, c = HOT, w = 2.4, dash }: { o: Pt; r: number; a1: number; a2: number; c?: string; w?: number; dash?: string }) {
  const n = 60;
  const back = ((a2 > a1 ? 1 : -1) * 7 * 180) / (Math.PI * r);
  const ps = Array.from({ length: n + 1 }, (_, i) => pol(o, r, a1 + ((a2 - back * 0.7 - a1) * i) / n));
  return (
    <g>
      <polyline points={ps.map((p) => p.map((v) => v.toFixed(2)).join(",")).join(" ")} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} />
      <Head from={pol(o, r, a2 - back)} to={pol(o, r, a2)} c={c} s={9} />
    </g>
  );
}
/** 点 z の偏角（度）。 */
export const arg = (z: Pt) => (Math.atan2(z[1], z[0]) * 180) / Math.PI;

const R3 = Math.sqrt(3);

/* ---------- 問題の図とヒント3の図で共用する土台 ---------- */

const G3: Plane = { o: [170, 156], s: 26, x: [-5.6, 6.6], y: [-0.9, 5.4] };
const A3: Pt = [3 * R3, 3];
const B3: Pt = [-4, 4];
function Base3() {
  const g = G3;
  return (
    <g>
      <CAxes g={g} />
      <Ar g={g} b={A3} />
      <Ar g={g} b={B3} />
      <Lb g={g} z={A3} dx={2} dy={-9} s="α ＝ 3√3 ＋ 3i" size={13} />
      <Lb g={g} z={B3} dx={6} dy={-9} s="β ＝ −4 ＋ 4i" size={13} />
    </g>
  );
}
function S3() {
  return (
    <Fig h={212} label="複素数平面。原点から出る 2 本の矢印 α ＝ 3√3 ＋ 3i と β ＝ −4 ＋ 4i。α から β まで回る角に疑問符" caption="α の向きから β の向きまで、何度回る？">
      <Base3 />
      <Turn o={G3.o} r={40} a1={30} a2={135} c={ACC} w={1.6} />
      <T p={pol(G3.o, 58, 72)} s="?" c={ACC} size={17} bold />
    </Fig>
  );
}

const G5: Plane = { o: [58, 46], s: 24, x: [-1.4, 11.8], y: [-6.6, 1.2] };
const A5: Pt = [4, -5];
const B5: Pt = [10, -5];
const C5: Pt = [2, -5 + 2 * R3];
function Base5() {
  const g = G5;
  return (
    <g>
      <CAxes g={g} od={[-9, -6]} />
      <Sg g={g} a={B5} b={C5} />
      <Lb g={g} z={A5} dx={-4} dy={19} s="A(4 − 5i)" size={13} />
      <Lb g={g} z={B5} dx={-6} dy={19} s="B(10 − 5i)" size={13} />
      <Lb g={g} z={C5} dx={8} dy={-6} s="C(2 ＋ (−5 ＋ 2√3)i)" size={13} anchor="start" />
    </g>
  );
}
function S5() {
  const g = G5, a = at(g, ...A5);
  return (
    <Fig h={234} label="複素数平面の三角形 ABC。A は 4 − 5i、B は 10 − 5i、C は 2 ＋ (−5 ＋ 2√3)i。頂点 A の角に疑問符" caption="頂点 A の角は？">
      <Base5 />
      <Sg g={g} a={A5} b={B5} />
      <Sg g={g} a={A5} b={C5} />
      <Arc o={a} r={18} a1={0} a2={120} c={ACC} />
      <T p={[a[0] + 18, a[1] - 20]} s="?" c={ACC} size={17} bold />
      {[A5, B5, C5].map((z) => <P key={z.join()} g={g} z={z} />)}
    </Fig>
  );
}

const G6: Plane = { o: [140, 98], s: 16, x: [-7.6, 13.4], y: [-5.4, 4.8] };
const D6: Pt = [2 + 6 * R3, 2];
const E6: Pt = [2, -4];
const F6: Pt = [-2, -4 + 4 * R3];
function Base6() {
  const g = G6;
  return (
    <g>
      <CAxes g={g} od={[-9, 15]} />
      <Sg g={g} a={D6} b={F6} />
      <Lb g={g} z={D6} dx={12} dy={-8} s="D((2 ＋ 6√3) ＋ 2i)" size={12} anchor="end" />
      <Lb g={g} z={E6} dx={0} dy={18} s="E(2 − 4i)" size={12} />
      <Lb g={g} z={F6} dx={24} dy={-9} s="F(−2 ＋ (−4 ＋ 4√3)i)" size={12} anchor="end" />
    </g>
  );
}
function S6() {
  const g = G6, e = at(g, ...E6);
  return (
    <Fig h={226} label="複素数平面の三角形 DEF。D は (2 ＋ 6√3) ＋ 2i、E は 2 − 4i、F は −2 ＋ (−4 ＋ 4√3)i。頂点 E の角に疑問符" caption="頂点 E の角は？">
      <Base6 />
      <Sg g={g} a={E6} b={D6} />
      <Sg g={g} a={E6} b={F6} />
      <Arc o={e} r={18} a1={30} a2={120} c={ACC} />
      <T p={[e[0] + 9, e[1] - 25]} s="?" c={ACC} size={17} bold />
      {[D6, E6, F6].map((z) => <P key={z.join()} g={g} z={z} />)}
    </Fig>
  );
}

const G10: Plane = { o: [168, 280], s: 26, x: [-5.6, 7.2], y: [-2, 10.4] };
const A10: Pt = [5, 2];
const B10: Pt = [1, 8];
function Base10() {
  const g = G10;
  return (
    <g>
      <CAxes g={g} od={[-10, 15]} />
      <Sg g={g} a={A10} b={B10} w={2} />
      <P g={g} z={A10} />
      <P g={g} z={B10} />
      <Lb g={g} z={A10} dx={12} dy={21} s="A(5 ＋ 2i)" size={13} />
    </g>
  );
}
function S10() {
  const g = G10, c = at(g, 0, 4.6);
  return (
    <Fig h={360} label="複素数平面。点 A(5 ＋ 2i) と B(1 ＋ 8i) を結ぶ線分と、虚軸の上を動く点 C(ti)" caption="C が虚軸の上を動く。直角三角形になるのはどこ？">
      <Base10 />
      <Lb g={g} z={B10} dx={8} dy={-4} s="B(1 ＋ 8i)" size={13} anchor="start" />
      <Sg g={g} a={A10} b={[0, 4.6]} dash="5 4" />
      <Sg g={g} a={B10} b={[0, 4.6]} dash="5 4" />
      <Dot p={c} c={ACC} />
      <Arrow a={[c[0] - 12, c[1] - 4]} b={[c[0] - 12, c[1] - 34]} c={ACC} />
      <Arrow a={[c[0] - 12, c[1] + 4]} b={[c[0] - 12, c[1] + 34]} c={ACC} />
      <T p={[c[0] - 22, c[1] + 5]} s="C(ti)" c={ACC} anchor="end" />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  const g: Plane = { o: [112, 182], s: 21, x: [-4.4, 10.6], y: [-2.9, 7.9] };
  const a: Pt = [1, -2], b: Pt = [6, 7], w: Pt = [-1.6, 3.8];
  return (
    <Fig h={272} label="複素数平面。1 を β/α に移す回転と拡大は、α ＝ 1 − 2i を β ＝ 6 ＋ 7i に移す回転と拡大と同じ。β/α の実部は −8/5、虚部は 19/5" caption="1 → β/α と、α → β は、同じ拡大＋回転">
      <CAxes g={g} od={[-9, 15]} />
      <Ar g={g} b={a} />
      <Ar g={g} b={b} />
      <Turn o={g.o} r={34} a1={arg(a)} a2={arg(b)} c={ACC} w={1.8} />
      <Lb g={g} z={a} dx={8} dy={8} s="α ＝ 1 − 2i" size={13} anchor="start" />
      <Lb g={g} z={b} dx={8} dy={4} s="β ＝ 6 ＋ 7i" size={13} anchor="start" />
      <Ar g={g} b={w} c={HOT} w={2.4} />
      <Turn o={g.o} r={21} a1={0} a2={arg(w)} c={HOT} w={2} />
      <P g={g} z={[1, 0]} />
      <Lb g={g} z={[1, 0]} dx={6} dy={14} s="1" size={13} />
      <Sg g={g} a={w} b={[-1.6, 0]} c={HOT} w={1.2} dash="4 3" />
      <P g={g} z={[-1.6, 0]} c={HOT} />
      <Lb g={g} z={[-1.6, 0]} dx={-10} dy={19} s="−8/5" c={HOT} size={15} bold />
      <Lb g={g} z={[-1.6, 1.9]} dx={-6} dy={5} s="19/5" c={HOT} size={13} anchor="end" />
      <Lb g={g} z={w} dx={-4} dy={-8} s="β/α" c={HOT} size={15} bold />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [120, 122], s: 23, x: [-3.4, 9], y: [-5.6, 4.8] };
  const a: Pt = [4, 4], b: Pt = [6, -5], w: Pt = [1 / 8, -11 / 8];
  return (
    <Fig h={282} label="複素数平面。α ＝ 4 ＋ 4i から β ＝ 6 − 5i へは時計回り。β/α ＝ (1 − 11i)/8 は実軸より下にあり、虚部は −11/8" caption="時計回りだから、β/α は実軸より下">
      <CAxes g={g} od={[-10, -6]} />
      <Ar g={g} b={a} />
      <Ar g={g} b={b} />
      <Lb g={g} z={a} dx={8} dy={4} s="α ＝ 4 ＋ 4i" size={13} anchor="start" />
      <Lb g={g} z={b} dx={8} dy={4} s="β ＝ 6 − 5i" size={13} anchor="start" />
      <Turn o={g.o} r={62} a1={arg(a)} a2={arg(b)} />
      <T p={[g.o[0] + 72, g.o[1] + 18]} s="時計回り" c={HOT} size={13} anchor="start" />
      <Ar g={g} b={w} c={HOT} w={2.4} />
      <P g={g} z={[0, -11 / 8]} c={HOT} />
      <Lb g={g} z={[0, -11 / 8]} dx={-9} dy={5} s="−11/8" c={HOT} size={15} bold anchor="end" />
      <Lb g={g} z={w} dx={4} dy={18} s="β/α" c={HOT} size={14} bold anchor="start" />
    </Fig>
  );
}
function H3() {
  const o = G3.o;
  return (
    <Fig h={212} label="α の偏角は 30°、β の偏角は 135°。その差 105° が、α から β まで回る角" caption="135° から 30° を引いた残りが、なす角">
      <Base3 />
      <Arc o={o} r={34} a1={0} a2={30} c={ACC} w={1.8} />
      <T p={[o[0] + 40, o[1] - 6]} s="30°" c={ACC} size={13} anchor="start" />
      <Turn o={o} r={22} a1={0} a2={135} c={ACC} w={1.6} />
      <T p={[o[0] - 28, o[1] - 6]} s="135°" c={ACC} size={13} anchor="end" />
      <Turn o={o} r={52} a1={30} a2={135} />
      <T p={[o[0] + 36, o[1] - 57]} s="105°" c={HOT} size={17} bold />
    </Fig>
  );
}
function H4() {
  const g: Plane = { o: [190, 150], s: 17, x: [-10.6, 9.6], y: [-7.8, 8.4] };
  const o = g.o;
  return (
    <Fig h={312} label="α ＝ 7 ＋ 7i の偏角は 45°、β ＝ −4 − 4√3 i は第 3 象限で偏角 240°。その差 195° が、α から β まで回る角" caption="240° から 45° を引いた残りが 195°">
      <CAxes g={g} od={[12, 15]} />
      <Ar g={g} b={[7, 7]} />
      <Ar g={g} b={[-4, -4 * R3]} />
      <Lb g={g} z={[7, 7]} dx={-10} dy={0} s="α ＝ 7 ＋ 7i" size={13} anchor="end" />
      <Lb g={g} z={[-4, -4 * R3]} dx={-7} dy={0} s="β ＝ −4 − 4√3 i" size={13} anchor="end" />
      <Arc o={o} r={44} a1={0} a2={45} c={ACC} w={1.8} />
      <T p={[o[0] + 47, o[1] - 12]} s="45°" c={ACC} size={13} anchor="start" />
      <Turn o={o} r={26} a1={0} a2={240} c={ACC} w={1.6} />
      <T p={[o[0] - 28, o[1] + 21]} s="240°" c={ACC} size={13} anchor="end" />
      <Turn o={o} r={66} a1={45} a2={240} />
      <T p={[o[0] - 54, o[1] - 58]} s="195°" c={HOT} size={17} bold anchor="end" />
    </Fig>
  );
}
function H5() {
  const g = G5, a = at(g, ...A5);
  return (
    <Fig h={234} label="A から B への矢印は 6、A から C への矢印は −2 ＋ 2√3 i で長さ 4。A で始点がそろい、間の角は 120°、長さの比は AC 対 AB が 2 対 3" caption="A を引くと、2 本とも A が始点になる">
      <Base5 />
      <Arrow a={a} b={at(g, ...B5)} c={HOT} w={2.4} />
      <Arrow a={a} b={at(g, ...C5)} c={HOT} w={2.4} />
      <Turn o={a} r={17} a1={0} a2={120} w={1.8} />
      <T p={[a[0] + 20, a[1] - 10]} s="120°" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} z={[7, -5]} dx={-2} dy={19} s="長さ 6" c={HOT} size={13} />
      <Lb g={g} z={[3, -5 + R3]} dx={-9} dy={6} s="長さ 4" c={HOT} size={13} anchor="end" />
      <Dot p={a} />
    </Fig>
  );
}
function H6() {
  const g = G6, e = at(g, ...E6), d = at(g, ...D6), f = at(g, ...F6);
  return (
    <Fig h={226} label="E から D への矢印の偏角は 30°、E から F への矢印の偏角は 120°。その差は 90° で、2 本は垂直" caption="120° − 30° ＝ 90°。E で直角">
      <Base6 />
      <L a={[e[0] - 26, e[1]]} b={[e[0] + 110, e[1]]} c={MUTED} w={1} dash="4 3" />
      <Arrow a={e} b={d} c={HOT} w={2.4} />
      <Arrow a={e} b={f} c={HOT} w={2.4} />
      <Arc o={e} r={56} a1={0} a2={30} c={ACC} w={1.8} />
      <T p={[e[0] + 61, e[1] - 10]} s="30°" c={ACC} size={13} anchor="start" />
      <Turn o={e} r={28} a1={0} a2={120} c={ACC} w={1.6} />
      <T p={[e[0] - 36, e[1] - 14]} s="120°" c={ACC} size={13} anchor="end" />
      <Sq v={e} p={d} q={f} c={HOT} />
      <T p={[e[0] + 20, e[1] - 35]} s="90°" c={HOT} size={17} bold />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [262, 98], s: 8.3, x: [-30.4, 11], y: [-1.6, 11] };
  const k: Plane = { o: [160, 226], s: 32, x: [-3.4, 3], y: [-0.5, 2.6] };
  const b: Pt = [-28, 4];
  return (
    <Fig h={272} label="上の図：α ＝ 8 ＋ 6i から 135° 回った向きに β がある。β は虚部 4 の横線の上にあり、−28 ＋ 4i。下の図：β/α ＝ −2 ＋ 2i は横が −2、縦が 2 で大きさが等しい" caption="偏角 135° なら、横と縦の大きさが等しい">
      <CAxes g={g} re={false} />
      <Sg g={g} a={[-30.6, 4]} b={[11, 4]} c={ACC} w={1.2} dash="5 4" />
      <Lb g={g} z={[-8.4, 4]} dy={-7} s="β は虚部 4 の線の上" c={ACC} size={12} />
      <Ar g={g} b={[8, 6]} />
      <Ar g={g} b={b} />
      <Lb g={g} z={[8, 6]} dx={-6} dy={-9} s="α ＝ 8 ＋ 6i" size={12} />
      <Turn o={g.o} r={22} a1={arg([8, 6])} a2={arg(b)} c={ACC} w={1.8} />
      <T p={[g.o[0] - 20, g.o[1] - 18]} s="135°" c={ACC} size={13} anchor="end" />
      <P g={g} z={b} c={HOT} />
      <Lb g={g} z={b} dx={-14} dy={-11} s="β ＝ −28 ＋ 4i" c={HOT} size={14} bold anchor="start" />
      <CAxes g={k} />
      <Ar g={k} b={[-2, 2]} w={2} />
      <Sg g={k} a={[0, 0]} b={[-2, 0]} c={HOT} w={3} />
      <Sg g={k} a={[-2, 0]} b={[-2, 2]} c={HOT} w={3} />
      <Sq v={at(k, -2, 0)} p={k.o} q={at(k, -2, 2)} />
      <Lb g={k} z={[-1, 0]} dy={16} s="2" c={HOT} size={15} bold />
      <Lb g={k} z={[-2, 1]} dx={-10} dy={5} s="2" c={HOT} size={15} bold />
      <Lb g={k} z={[-2, 2]} dx={-4} dy={-7} s="β/α ＝ −2 ＋ 2i" size={13} />
      <Arc o={k.o} r={16} a1={0} a2={135} c={ACC} w={1.8} />
      <T p={[k.o[0] + 16, k.o[1] - 14]} s="135°" c={ACC} size={13} anchor="start" />
    </Fig>
  );
}
function H8() {
  const g: Plane = { o: [142, 224], s: 8.6, x: [-14.6, 24], y: [-1.2, 23] };
  const a: Pt = [-5, 5 * R3], a2: Pt = [-12, 12 * R3], b: Pt = [12 * R3, 12];
  return (
    <Fig h={262} label="原点から α ＝ −5 ＋ 5√3 i までの長さは 10、β ＝ 12√3 ＋ 12i までの長さは 24。α を 12/5 倍に伸ばしてから回すと β に重なる" caption="長さ 10 を 24 に伸ばす倍率が 12/5">
      <CAxes g={g} />
      <Ar g={g} b={a2} c={HOT} w={2} dash="5 4" />
      <Turn o={g.o} r={24 * 8.6} a1={120} a2={30} c={MUTED} w={1.2} dash="4 4" />
      <Ar g={g} b={a} w={2.4} />
      <Ar g={g} b={b} w={2.4} />
      <Lb g={g} z={a} dx={-9} dy={2} s="α" size={15} anchor="end" />
      <Lb g={g} z={b} dx={10} dy={6} s="β" size={15} anchor="start" />
      <Lb g={g} z={[-2.5, 2.5 * R3]} dx={-7} dy={4} s="10" c={ACC} size={15} bold anchor="end" />
      <Lb g={g} z={[6 * R3, 6]} dx={4} dy={18} s="24" c={ACC} size={15} bold />
      <Lb g={g} z={[-9.2, 9.2 * R3]} dx={9} dy={4} s="× 12/5" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} z={a2} dx={-8} dy={12} s="24" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [52, 206], s: 25, x: [-1.4, 11.4], y: [-0.9, 7.8] };
  const b: Pt = [22 / 3, 11 / 2];
  return (
    <Fig h={250} label="β は t が動くと (5, 2) を通る直線の上を動く。t ＝ 7/6 のとき、β は原点と α ＝ 4 ＋ 3i を通る直線に乗り、向きが平行になる" caption="β が α と同じ直線に乗った瞬間が、平行">
      <CAxes g={g} od={[11, 15]} />
      <LineEq g={g} a={3} b={-2} c={-11} col={ACC} dash="5 4" />
      <LineEq g={g} a={3} b={-4} c={0} col={HOT} w={1.2} dash="3 3" />
      <Ar g={g} b={b} c={HOT} w={2.4} />
      <Ar g={g} b={[4, 3]} w={2.4} />
      <Lb g={g} z={[4, 3]} dx={-4} dy={-10} s="α ＝ 4 ＋ 3i" size={13} anchor="end" />
      <P g={g} z={[5, 2]} c={ACC} />
      <Lb g={g} z={[5, 2]} dx={10} dy={6} s="t ＝ 0 のときの β" c={ACC} size={13} anchor="start" />
      <P g={g} z={b} c={HOT} />
      <Lb g={g} z={b} dx={12} dy={10} s="t ＝ 7/6" c={HOT} size={16} bold anchor="start" />
      <Lb g={g} z={b} dx={-8} dy={-6} s="β" c={HOT} size={16} bold anchor="end" />
    </Fig>
  );
}
function H10() {
  const g = G10, a = at(g, ...A10), b = at(g, ...B10), t1 = at(g, 0, -4 / 3), t2 = at(g, 0, 22 / 3), t3 = at(g, 0, 7), t4 = at(g, 0, 3);
  return (
    <Fig h={360} label="A を通り AB に垂直な直線は虚軸と −4/3 で、B を通り AB に垂直な直線は 22/3 で交わる。AB を直径とする円は虚軸と 3 と 7 で交わる。いちばん上は 22/3" caption="A・B の垂線で 1 つずつ、円で 2 つ。計 4 つ">
      <CircleEq g={g} p={3} q={5} r={Math.sqrt(13)} col={ACC} />
      <L a={a} b={t1} c={INK} w={1.6} />
      <L a={b} b={t2} c={INK} w={1.6} />
      <Base10 />
      <Lb g={g} z={B10} dx={6} dy={-24} s="B(1 ＋ 8i)" size={13} anchor="start" />
      <Sq v={a} p={b} q={t1} />
      <Sq v={b} p={a} q={t2} />
      <Lb g={g} z={[3, 5]} dx={7} dy={-6} s="直径" c={ACC} size={12} anchor="start" />
      <Dot p={t1} />
      <Dot p={t3} c={ACC} />
      <Dot p={t4} c={ACC} />
      <Dot p={t2} c={HOT} />
      <T p={[t1[0] - 9, t1[1] + 6]} s="−4/3（∠A ＝ 90°）" size={13} anchor="end" />
      <T p={[t4[0] - 9, t4[1] + 5]} s="3（∠C ＝ 90°）" c={ACC} size={13} anchor="end" />
      <T p={[t3[0] - 19, t3[1] + 13]} s="7（∠C ＝ 90°）" c={ACC} size={13} anchor="end" />
      <T p={[t2[0] - 9, t2[1] - 7]} s="22/3（∠B ＝ 90°）" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_math3_cpx_angle_01_1>>": H1,
  "<<HGH_math3_cpx_angle_01_2>>": H2,
  "<<HGH_math3_cpx_angle_01_3>>": H3,
  "<<HGH_math3_cpx_angle_01_4>>": H4,
  "<<HGH_math3_cpx_angle_01_5>>": H5,
  "<<HGH_math3_cpx_angle_01_6>>": H6,
  "<<HGH_math3_cpx_angle_01_7>>": H7,
  "<<HGH_math3_cpx_angle_01_8>>": H8,
  "<<HGH_math3_cpx_angle_01_9>>": H9,
  "<<HGH_math3_cpx_angle_01_10>>": H10,
  "<<HGS_math3_cpx_angle_01_3>>": S3,
  "<<HGS_math3_cpx_angle_01_5>>": S5,
  "<<HGS_math3_cpx_angle_01_6>>": S6,
  "<<HGS_math3_cpx_angle_01_10>>": S10,
};
