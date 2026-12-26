/** 高校・図形と方程式「媒介変数表示と軌跡」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement, ReactNode } from "react";
import { ACC, Arc, Dot, Fig, HOT, Head, INK, L, MUTED, Sq, T, Tick, pol, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, CircleEq, Curve, LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; x: number; y: number; dx?: number; dy?: number };
/** 座標 (x, y) の点から画面で (dx, dy) ずらした所に置く文字。 */
const Lb = ({ g, x, y, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, x, y)[0] + dx, at(g, x, y)[1] + dy]} {...r} />;
/** 座標で両端を決める線分。 */
const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
const P = ({ g, x, y, c }: { g: Plane; x: number; y: number; c?: string }) => <Dot p={at(g, x, y)} c={c} />;

/** 頂点が (t + 3, −t² − 4t − 9) の放物線（step6・7）。y だけ縮める。 */
const G6: Plane = { o: [92, 34], s: 21, sy: 6.4, x: [-3.6, 11.8], y: [-31, 2.2] };
function Para({ t, c = MUTED, w = 1.2 }: { t: number; c?: string; w?: number }) {
  const p = t + 3, q = vy6(t), r = Math.sqrt(0.6 - q);
  return <Curve g={G6} f={(x) => (x - p) ** 2 + q} from={p - r} to={p + r} col={c} w={w} />;
}
/** 頂点の高さと、頂点の通り道 y ＝ −(x − 1)² − 5。 */
const vy6 = (t: number) => -t * t - 4 * t - 9;
const locus6 = (x: number) => -((x - 1) ** 2) - 5;

/** 直線 y = 5x − 2 の上の Q と原点 A の中点 M（step8）。y だけ縮める。 */
const G8: Plane = { o: [130, 158], s: 104, sy: 22, x: [-1, 2], y: [-2.9, 6] };
function Base8({ children }: { children?: ReactNode }) {
  const g = G8, q = at(g, 1.4, 5), m = at(g, 0.7, 2.5);
  return (
    <g>
      <Axes g={g} />
      <LineEq g={g} a={5} b={-1} c={-2} />
      {children}
      <L a={g.o} b={q} w={1.3} />
      <Tick a={g.o} b={m} />
      <Tick a={m} b={q} />
      <Dot p={g.o} />
      <Dot p={q} />
      <Lb g={g} x={0} y={0} dx={-8} dy={-7} s="A" anchor="end" />
      <Lb g={g} x={1.4} y={5} dx={10} dy={6} s="Q" anchor="start" />
      <Lb g={g} x={0.66} y={1.3} dx={14} dy={6} s="y ＝ 5x − 2" size={13} anchor="start" />
    </g>
  );
}

/** 円 x² + y² = 9 の上の Q と A(12, 0) の中点 M（step9）。 */
const G9: Plane = { o: [74, 92], s: 21, x: [-3.4, 13.2], y: [-3.4, 3.7] };
const Q9: Pt = [3 * Math.cos(rad(60)), 3 * Math.sin(rad(60))];
const M9: Pt = [(12 + Q9[0]) / 2, Q9[1] / 2];
function Base9() {
  const g = G9, q = at(g, ...Q9), a = at(g, 12, 0), m = at(g, ...M9);
  return (
    <g>
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={3} />
      <L a={q} b={a} />
      <Tick a={q} b={m} />
      <Tick a={m} b={a} />
      <Dot p={q} />
      <Dot p={a} />
      <Lb g={g} x={Q9[0]} y={Q9[1]} dx={8} dy={-6} s="Q" anchor="start" />
      <Lb g={g} x={12} y={0} dy={18} s="A(12, 0)" size={13} />
      <Lb g={g} x={M9[0]} y={M9[1]} dx={6} dy={-8} s="M" anchor="start" />
    </g>
  );
}

/* ---------- 問題の図 ---------- */

function S7() {
  return (
    <Fig h={256} label="t ＝ 1、2、3 のときの 3 つの放物線と、それぞれの頂点" caption="t ≧ 1 で動かすと、頂点はどこを動く？">
      <Axes g={G6} />
      {[1, 2, 3].map((t) => (
        <g key={t}>
          <Para t={t} c={INK} />
          <P g={G6} x={t + 3} y={vy6(t)} c={ACC} />
          <Lb g={G6} x={t + 3} y={vy6(t)} dy={-9} s={`t ＝ ${t}`} size={12} />
        </g>
      ))}
    </Fig>
  );
}
function S8() {
  return (
    <Fig h={250} label="直線 y ＝ 5x − 2 の上の点 Q と、原点にある点 A を結ぶ線分。その中点 M" caption="Q が直線の上を動くと、中点 M はどう動く？">
      <Base8 />
      <P g={G8} x={0.7} y={2.5} c={ACC} />
      <Lb g={G8} x={0.7} y={2.5} dx={-6} dy={-9} s="M" anchor="end" />
    </Fig>
  );
}
function S9() {
  return (
    <Fig h={194} label="原点を中心とする半径 3 の円の上の点 Q と、点 A(12, 0) を結ぶ線分。その中点 M" caption="Q が円の上を回ると、中点 M はどう動く？">
      <Base9 />
      <Sg g={G9} a={[0, 0]} b={Q9} dash="4 3" />
      <Lb g={G9} x={0.75} y={1.3} dx={-9} s="3" size={13} />
      <P g={G9} x={M9[0]} y={M9[1]} c={ACC} />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

/** t が 1 ふえるときの動き：a から右へ w（ふつうは 1）、縦に k の階段（赤）。 */
function Step1({ g, a, w = 1, k, s }: { g: Plane; a: Pt; w?: number; k: number; s: string }) {
  const c: Pt = [a[0] + w, a[1]], b: Pt = [a[0] + w, a[1] + k];
  return (
    <g>
      <Sg g={g} a={a} b={c} c={HOT} w={2.6} />
      <Sg g={g} a={c} b={b} c={HOT} w={2.6} />
      <Head from={at(g, ...c)} to={at(g, ...b)} c={HOT} s={9} />
      <Lb g={g} x={a[0] + w / 2} y={a[1]} dy={k > 0 ? 16 : -7} s={`${w}`} c={HOT} size={15} bold />
      <Lb g={g} x={c[0]} y={a[1] + k / 2} dx={8} dy={5} s={s} c={HOT} size={15} bold anchor="start" />
      <P g={g} x={a[0]} y={a[1]} />
      <P g={g} x={b[0]} y={b[1]} />
    </g>
  );
}
function H1() {
  const g: Plane = { o: [120, 192], s: 78, sy: 16, x: [-1.3, 2.7], y: [-1.6, 10.6] };
  return (
    <Fig h={244} label="t が 0 から 1 にふえると、点は (0, 2) から (1, 9) へ、右に 1、上に 7 動く。傾きは 7" caption="t が 1 ふえると、右へ 1、上へ 7">
      <Axes g={g} tx={[1]} />
      <LineEq g={g} a={7} b={-1} c={2} />
      <Step1 g={g} a={[0, 2]} k={7} s="7" />
      <Lb g={g} x={0} y={2} dx={-10} dy={-3} s="t ＝ 0 で (0, 2)" size={12} anchor="end" />
      <Lb g={g} x={1} y={9} dx={12} dy={4} s="t ＝ 1 で (1, 9)" size={12} anchor="start" />
      <Lb g={g} x={1.5} y={3.8} s="y ＝ 7x ＋ 2" size={14} anchor="start" />
    </Fig>
  );
}
function H2() {
  const g: Plane = { o: [206, 210], s: 26, sy: 15, x: [-5.6, 5], y: [-2, 12.4] };
  return (
    <Fig h={266} label="t が −1 から 0 にふえると、点は (−3, −1) から (−1, 5) へ、右に 2、上に 6 動く。t が 1 のときは (1, 11)。傾きは 2 分の 6 で 3" caption="t が 1 ふえると、右へ 2、上へ 6">
      <Axes g={g} />
      <LineEq g={g} a={3} b={-1} c={8} />
      <Step1 g={g} a={[-3, -1]} w={2} k={6} s="6" />
      <P g={g} x={1} y={11} />
      <Lb g={g} x={-3} y={-1} dx={-9} dy={5} s="t ＝ −1 で (−3, −1)" size={12} anchor="end" />
      <Lb g={g} x={-1} y={5} dx={-9} dy={-1} s="t ＝ 0 で (−1, 5)" size={12} anchor="end" />
      <Lb g={g} x={1} y={11} dx={9} dy={8} s="t ＝ 1 で (1, 11)" size={12} anchor="start" />
      <Lb g={g} x={1} y={5} s="y ＝ 3x ＋ 8" size={14} anchor="start" />
    </Fig>
  );
}
function H3() {
  const g: Plane = { o: [84, 206], s: 30, x: [-1.8, 8.4], y: [-0.9, 6.3] };
  return (
    <Fig h={258} label="t が −2 から −1 にふえると、点は (2, 3) から (3, 2) へ、右に 1、下に 1 動く。傾きは −1。t が 0 の点は (4, 1)。y 軸の上の赤い点は、t が −4 のときの (0, 5)" caption="t が 1 ふえると、右へ 1、下へ 1">
      <Axes g={g} />
      <LineEq g={g} a={1} b={1} c={-5} />
      <Step1 g={g} a={[2, 3]} k={-1} s="−1" />
      <P g={g} x={4} y={1} />
      <Lb g={g} x={2} y={3} dx={-6} dy={14} s="t ＝ −2" size={12} anchor="end" />
      <Lb g={g} x={3} y={2} dx={-6} dy={14} s="t ＝ −1" size={12} anchor="end" />
      <Lb g={g} x={4} y={1} dx={9} dy={-3} s="t ＝ 0 で (4, 1)" size={12} anchor="start" />
      <Lb g={g} x={4.3} y={3.4} s="y ＝ −x ＋ 5" size={14} anchor="start" />
      <P g={g} x={0} y={5} c={HOT} />
      <Lb g={g} x={0} y={5} dx={12} dy={2} s="t ＝ −4 で (0, 5)" c={HOT} size={13} bold anchor="start" />
    </Fig>
  );
}
/** 円の中心から P への半径（赤）と、横 r cos θ・縦 r sin θ。 */
function Polar({ g, p, q, r, t }: { g: Plane; p: number; q: number; r: number; t: number }) {
  const c = at(g, p, q), e = pol(c, r * g.s, t), f: Pt = [e[0], c[1]];
  return (
    <g>
      <CircleEq g={g} p={p} q={q} r={r} />
      <L a={c} b={f} c={ACC} w={2} />
      <L a={f} b={e} c={ACC} w={2} />
      <Sq v={f} p={c} q={e} c={ACC} />
      <L a={c} b={e} c={HOT} w={3} />
      <Arc o={c} r={18} a1={0} a2={t} />
      <T p={[c[0] + 27, c[1] - 3]} s="θ" size={13} />
      <T p={[(c[0] + e[0]) / 2 - 9, (c[1] + e[1]) / 2 - 6]} s={`${r}`} c={HOT} size={17} bold />
      <T p={[(c[0] + f[0]) / 2, c[1] + 16]} s={`${r} cos θ`} c={ACC} size={12} />
      <Dot p={c} />
      <Dot p={e} />
      <T p={[e[0] + 8, e[1] - 6]} s="P" anchor="start" />
    </g>
  );
}
function H4() {
  const g: Plane = { o: [106, 156], s: 28, x: [-2.8, 8.4], y: [-2.5, 4.8] };
  return (
    <Fig h={252} label="中心 (2, 1) の円の上の点 P。横 3 cos θ、縦 3 sin θ、斜辺 3 の直角三角形。2 乗して足すと 9" caption="横² ＋ 縦² ＝ 斜辺² ＝ 9。θ が消える">
      <Axes g={g} />
      <Polar g={g} p={2} q={1} r={3} t={52} />
      <Lb g={g} x={5} y={2.5} dx={4} dy={-2} s="3 sin θ" c={ACC} size={12} anchor="start" />
      <Lb g={g} x={2} y={1} dx={-7} dy={-4} s="(2, 1)" size={12} anchor="end" />
      <Lb g={g} x={4.8} y={-1.9} s="r² ＝ 9" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
function H5() {
  const g: Plane = { o: [92, 108], s: 14, x: [-5, 18], y: [-8.6, 6.8] };
  return (
    <Fig h={258} label="中心 (5, −1)、半径 7 の円の上の点 P。横 7 cos θ、縦 7 sin θ なので、a は半径の 7" caption="a は、中心から P までの半径">
      <Axes g={g} />
      <Polar g={g} p={5} q={-1} r={7} t={52} />
      <Lb g={g} x={12} y={2.6} dx={2} dy={0} s="7 sin θ" c={ACC} size={12} anchor="start" />
      <Lb g={g} x={5} y={-1} dx={-7} dy={16} s="(5, −1)" size={12} anchor="end" />
      <Lb g={g} x={12} y={-6} dx={2} s="a ＝ 7" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
function H6() {
  const g = G6, ts = [0, 1, 2];
  return (
    <Fig h={256} label="t ＝ 0、1、2 のときの放物線と、その頂点が動く赤い放物線。赤い放物線の頂点は (1, −5)" caption="頂点の通り道（赤）も放物線。てっぺんは x ＝ 1">
      <Axes g={g} />
      {ts.map((t) => <Para key={t} t={t} />)}
      <Curve g={g} f={locus6} from={-3.6} to={6} col={HOT} w={2.8} />
      {ts.map((t) => <P key={t} g={g} x={t + 3} y={vy6(t)} />)}
      <P g={g} x={1} y={-5} c={HOT} />
      {ts.map((t) => <Lb key={t} g={g} x={t + 3 + Math.sqrt(0.6 - vy6(t))} y={0.6} dy={-5} s={`t＝${t}`} size={11} />)}
      <Lb g={g} x={0} y={-5} dx={-6} dy={2} s="(1, −5)" c={HOT} size={15} bold anchor="end" />
    </Fig>
  );
}
function H7() {
  const g = G6;
  return (
    <Fig h={256} label="t が 1 以上のとき、頂点は (4, −14) から右の部分だけを動く。x は 4 以上" caption="t ＝ 1 の頂点が出発点。そこから右だけ">
      <Axes g={g} />
      <Para t={1} />
      <Curve g={g} f={locus6} from={-3.6} to={4} col={MUTED} w={1.6} dash="5 4" />
      <Sg g={g} a={[4, 0]} b={[4, -14]} c={HOT} w={1.4} dash="4 3" />
      <Curve g={g} f={locus6} from={4} to={5.95} col={HOT} w={3} />
      <Head from={at(g, 5.9, locus6(5.9))} to={at(g, 6.08, locus6(6.08))} c={HOT} s={10} />
      <P g={g} x={5} y={-21} />
      <P g={g} x={4} y={-14} c={HOT} />
      <Lb g={g} x={4} y={0} dy={-7} s="4" c={HOT} size={16} bold />
      <Lb g={g} x={4} y={-14} dx={14} dy={14} s="t ＝ 1 で (4, −14)" c={HOT} size={13} anchor="start" />
      <Lb g={g} x={5} y={-21} dx={-9} dy={10} s="t ＝ 2" size={12} anchor="end" />
      <Lb g={g} x={7} y={-24} s="x ≧ 4" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
function H8() {
  const g = G8;
  return (
    <Fig h={250} label="直線 y ＝ 5x − 2 の上の Q と原点の中点 M は、直線 y ＝ 5x − 1 の上を動く。2 本は平行で、傾きは 5 のまま" caption="切片は半分の −1。傾きは 5 のまま">
      <Base8>
        <LineEq g={g} a={5} b={-1} c={-1} col={HOT} w={2.8} />
      </Base8>
      <P g={g} x={0.7} y={2.5} />
      <Lb g={g} x={0.7} y={2.5} dx={-14} dy={-6} s="M" anchor="end" />
      <P g={g} x={0} y={-2} />
      <P g={g} x={0} y={-1} c={HOT} />
      <Lb g={g} x={0} y={-2} dx={9} dy={9} s="−2" size={13} anchor="start" />
      <Lb g={g} x={0} y={-1} dx={-28} dy={10} s="−1" c={HOT} size={14} bold anchor="end" />
      <Lb g={g} x={1.3} y={5.5} dx={-14} dy={2} s="y ＝ 5x − 1" c={HOT} size={15} bold anchor="end" />
    </Fig>
  );
}
function H9() {
  const g = G9;
  return (
    <Fig h={194} label="半径 3 の円の上の Q と A(12, 0) の中点 M は、O と A の中点 (6, 0) を中心とする半径 2 分の 3 の円の上を動く" caption="中心は O と A のまん中、半径は 3 の半分">
      <Base9 />
      <Sg g={g} a={[0, 0]} b={Q9} c={ACC} w={2} />
      <Lb g={g} x={0.75} y={1.3} dx={-9} s="3" c={ACC} size={13} />
      <CircleEq g={g} p={6} q={0} r={1.5} col={HOT} w={2.4} />
      <Sg g={g} a={[6, 0]} b={M9} c={HOT} w={2.4} />
      <Lb g={g} x={7.5} y={1} dx={8} dy={-22} s="半径 3/2" c={HOT} size={13} anchor="start" />
      <P g={g} x={M9[0]} y={M9[1]} />
      <P g={g} x={6} y={0} c={HOT} />
      <Lb g={g} x={6} y={-1.5} dy={19} s="中心 (6, 0)" c={HOT} size={14} bold />
    </Fig>
  );
}
function H10() {
  const g: Plane = { o: [180, 206], s: 62, sy: 36, x: [-2.6, 2.6], y: [-0.4, 5.1] };
  const a = at(g, 0, 2), p = at(g, 2, 4), m = at(g, 1, 3);
  return (
    <Fig h={246} label="放物線 y ＝ x² の上の P と A(0, 2) の中点 M は、赤い放物線の上を動く。P が原点に来たときの中点 (0, 1) が頂点" caption="P が O に来たときの中点 (0, 1) が頂点">
      <Axes g={g} />
      <Curve g={g} f={(x) => x * x} from={-2.2} to={2.2} col={INK} />
      <Curve g={g} f={(x) => 2 * x * x + 1} from={-1.4} to={1.4} col={HOT} w={2.8} />
      <L a={a} b={p} />
      <Tick a={a} b={m} />
      <Tick a={m} b={p} />
      <Dot p={a} />
      <Dot p={p} />
      <Dot p={m} />
      <Lb g={g} x={0} y={2} dx={-8} dy={-3} s="A" anchor="end" />
      <Lb g={g} x={0} y={2} dx={-6} dy={-20} s="(0, 2)" size={12} anchor="end" />
      <Lb g={g} x={2} y={4} dx={10} dy={7} s="P" anchor="start" />
      <Lb g={g} x={1} y={3} dx={7} dy={15} s="M" anchor="start" />
      <P g={g} x={0} y={0} />
      <P g={g} x={0} y={1} c={HOT} />
      <Lb g={g} x={0} y={1} dx={9} dy={14} s="(0, 1)" c={HOT} size={14} bold anchor="start" />
      <Lb g={g} x={-1.4} y={4.9} dx={-24} dy={2} s="y ＝ x²" size={13} anchor="end" />
      <Lb g={g} x={1.25} y={1} dx={0} dy={2} s="y ＝ 2x² ＋ 1" c={HOT} size={14} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_adv_parametric_01_1>>": H1,
  "<<HGH_adv_parametric_01_2>>": H2,
  "<<HGH_adv_parametric_01_3>>": H3,
  "<<HGH_adv_parametric_01_4>>": H4,
  "<<HGH_adv_parametric_01_5>>": H5,
  "<<HGH_adv_parametric_01_6>>": H6,
  "<<HGH_adv_parametric_01_7>>": H7,
  "<<HGH_adv_parametric_01_8>>": H8,
  "<<HGH_adv_parametric_01_9>>": H9,
  "<<HGH_adv_parametric_01_10>>": H10,
  "<<HGS_adv_parametric_01_7>>": S7,
  "<<HGS_adv_parametric_01_8>>": S8,
  "<<HGS_adv_parametric_01_9>>": S9,
};
