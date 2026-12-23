/** 高校・図形と方程式「領域と最大・最小（線形計画法）」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, Curve, LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; x: number; y: number; dx?: number; dy?: number };
/** 座標 (x, y) の点から画面で (dx, dy) ずらした所に置く文字。 */
const Lb = ({ g, x, y, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, x, y)[0] + dx, at(g, x, y)[1] + dy]} {...r} />;
/** 座標で両端を決める線分。 */
const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
const P = ({ g, x, y, c }: { g: Plane; x: number; y: number; c?: string }) => <Dot p={at(g, x, y)} c={c} />;

/** 領域 D：x ≧ 0、y ≧ 0、x + y ≦ 6。 */
const G: Plane = { o: [90, 186], s: 24, x: [-1.1, 10.2], y: [-1.3, 6.9] };
/** 等高線の名前を右端に置く図。 */
const GR: Plane = { ...G, x: [-1.7, 8.3] };
const D: Pt[] = [[0, 0], [6, 0], [0, 6]];
const Shape = ({ g = G, ps = D }: { g?: Plane; ps?: Pt[] }) => <polygon points={poly(...ps.map((p) => at(g, ...p)))} fill={FILL} stroke={INK} strokeWidth="1.6" />;

/** 問題の図：領域 D だけ。 */
function DFig({ caption }: { caption: string }) {
  return (
    <Fig h={242} label="座標平面の三角形の領域 D。頂点は原点と、x 軸の上の 6、y 軸の上の 6" caption={caption}>
      <Axes g={G} tx={[6]} ty={[6]} />
      <Shape />
      <Lb g={G} x={1.7} y={1.7} s="D" c={ACC} size={17} bold />
      <Lb g={G} x={3.2} y={3.2} dx={6} dy={-2} s="x ＋ y ＝ 6" size={13} anchor="start" />
    </Fig>
  );
}
/** 直線 y = 2tx − t² の図（step9）。y だけ縮める。 */
const G9: Plane = { o: [124, 170], s: 40, sy: 14, x: [-2.6, 5.2], y: [-3.6, 10.6] };
const Tan = ({ t, c = INK, w = 1.4 }: { t: number; c?: string; w?: number }) => <LineEq g={G9} a={2 * t} b={-1} c={-t * t} col={c} w={w} />;
/** 工場の領域（step10）。 */
const G10: Plane = { o: [96, 200], s: 21, x: [-1.8, 11], y: [-1.3, 8.6] };
const D10: Pt[] = [[0, 0], [5, 0], [4, 5], [0, 7]];
function Base10() {
  const g = G10;
  return (
    <g>
      <Axes g={g} />
      <Shape g={g} ps={D10} />
      <LineEq g={g} a={1} b={2} c={-14} w={1.2} />
      <LineEq g={g} a={5} b={1} c={-25} w={1.2} />
      <Lb g={g} x={7.4} y={4} s="x ＋ 2y ＝ 14" size={13} anchor="start" />
      <Lb g={g} x={3.35} y={8.2} dx={8} dy={4} s="5x ＋ y ＝ 25" size={13} anchor="start" />
    </g>
  );
}

/* ---------- 問題の図 ---------- */

function S3() {
  return <DFig caption="この D の上で、x ＋ 3y の最大値は？" />;
}
function S4() {
  return <DFig caption="この D の上で、−x ＋ 2y の最小値は？" />;
}
function S6() {
  return <DFig caption="この D の上で、x² ＋ y² の最大値は？" />;
}
function S7() {
  return <DFig caption="この D の上で、x² ＋ y² の最小値は？" />;
}
function S8() {
  return <DFig caption="この D の上で、x ＋ ay の最大値が 12" />;
}
function S9() {
  const g = G9;
  return (
    <Fig h={242} label="直線 y ＝ 2tx − t² を、t ＝ 0、1、2、4 でかいた図。x ＝ 3 の縦線は点線" caption="t を動かすと、x ＝ 3 のどの高さまで届く？">
      <Axes g={g} />
      {[0, 1, 2, 4].map((t) => <Tan key={t} t={t} />)}
      <Sg g={g} a={[3, -3.4]} b={[3, 10.6]} c={ACC} w={1.4} dash="5 4" />
      <Lb g={g} x={3} y={1.2} dx={7} s="x ＝ 3" c={ACC} size={13} anchor="start" />
      <Lb g={g} x={-1.9} y={0} dy={-7} s="t ＝ 0" size={12} />
      {[1, 2, 4].map((t) => <Lb key={t} g={g} x={(t * t - 3.2) / (2 * t)} y={-3.2} dx={t === 1 ? -8 : 7} dy={2} s={`t ＝ ${t}`} size={12} anchor={t === 1 ? "end" : "start"} />)}
    </Fig>
  );
}
function S10() {
  return (
    <Fig h={252} label="直線 x ＋ 2y ＝ 14 と 5x ＋ y ＝ 25、x 軸、y 軸で囲まれた四角形の領域" caption="4 つの条件を満たすのは、ぬった四角形">
      <Base10 />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

/** 等高線 ax + by = k。ks は途中の線、last は最後にふれる線（赤）。線の名前は at の位置に置く。 */
function Iso({ g = G, a, b, ks, last, name, anchor = "start" }: { g?: Plane; a: number; b: number; ks: number[]; last: number; name: (k: number) => Pt; anchor?: "start" | "end" }) {
  return (
    <g>
      {ks.map((k) => (
        <g key={k}>
          <LineEq g={g} a={a} b={b} c={-k} col={ACC} w={1.3} dash="5 4" />
          <Lb g={g} x={name(k)[0]} y={name(k)[1]} s={`z ＝ ${k}`.replace("-", "−")} c={ACC} size={12} anchor={anchor} />
        </g>
      ))}
      <LineEq g={g} a={a} b={b} c={-last} col={HOT} w={3} />
      <Lb g={g} x={name(last)[0]} y={name(last)[1]} s={`z ＝ ${last}`.replace("-", "−")} c={HOT} size={15} bold anchor={anchor} />
    </g>
  );
}
/** 等高線を動かす向きの矢印。 */
const Go = ({ g = G, a, b }: { g?: Plane; a: Pt; b: Pt }) => (
  <g>
    <Sg g={g} a={a} b={b} c={HOT} w={2} />
    <Head from={at(g, ...a)} to={at(g, ...b)} c={HOT} s={9} />
  </g>
);
function H1() {
  return (
    <Fig h={242} label="領域 D と、直線 x ＋ y ＝ 2、4、6。右上へ動かすと、z ＝ 6 で D の境界にぴったり重なる" caption="z ＝ 6 で、D のふちにぴったり重なる">
      <Axes g={G} ty={[6]} />
      <Shape />
      <Iso a={1} b={1} ks={[2, 4]} last={6} name={(k) => [-1.25, Math.min(k + 1, 6.7)]} anchor="end" />
      <Go a={[1.2, 1.2]} b={[2.7, 2.7]} />
      <Lb g={G} x={0.7} y={0.45} s="D" c={ACC} size={16} bold />
    </Fig>
  );
}
function H2() {
  const g: Plane = { ...G, y: [-1.3, 6.4] };
  return (
    <Fig h={242} label="領域 D と、直線 2x ＋ y ＝ 4、8、12。右へ動かすと、最後に (6, 0) でふれて z ＝ 12" caption="最後にふれる角は (6, 0)">
      <Axes g={g} ty={[6]} />
      <Shape g={g} />
      <Iso g={g} a={2} b={1} ks={[4, 8]} last={12} name={(k) => (k === 12 ? [4.3, 4] : [k / 2 + 0.72, -1.15])} />
      <Go g={g} a={[2.1, 1.4]} b={[3.5, 2.1]} />
      <Lb g={g} x={0.8} y={0.6} s="D" c={ACC} size={16} bold />
      <P g={g} x={6} y={0} c={HOT} />
      <Lb g={g} x={6} y={0} dx={10} dy={-8} s="(6, 0)" c={HOT} size={14} bold anchor="start" />
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={242} label="領域 D と、直線 x ＋ 3y ＝ 6、12、18。上へ動かすと、最後に (0, 6) でふれて z ＝ 18" caption="ねかせた線は、最後に上の角 (0, 6) でふれる">
      <Axes g={GR} tx={[6]} />
      <Shape g={GR} />
      <Iso g={GR} a={1} b={3} ks={[6, 12]} last={18} name={(k) => [8.5, (k - 8.3) / 3 - 0.15]} />
      <Go g={GR} a={[0.9, 2.3]} b={[1.4, 3.8]} />
      <Lb g={GR} x={1} y={0.6} s="D" c={ACC} size={16} bold />
      <P g={GR} x={0} y={6} c={HOT} />
      <Lb g={GR} x={0} y={6} dx={-8} dy={18} s="(0, 6)" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}
function H4() {
  return (
    <Fig h={242} label="領域 D と、直線 −x ＋ 2y ＝ 0、−3、−6。右下へ動かすと、最後に (6, 0) でふれて z ＝ −6" caption="z を小さくすると右下へ。最後は (6, 0)">
      <Axes g={GR} ty={[6]} />
      <Shape g={GR} />
      <Iso g={GR} a={-1} b={2} ks={[0, -3]} last={-6} name={(k) => [8.5, (k + 8.3) / 2 - 0.15]} />
      <Go g={GR} a={[2.6, 1.05]} b={[3.1, 0.25]} />
      <Lb g={GR} x={1} y={2.6} s="D" c={ACC} size={16} bold />
      <P g={GR} x={6} y={0} c={HOT} />
      <Lb g={GR} x={6} y={0} dx={4} dy={19} s="(6, 0)" c={HOT} size={14} bold anchor="start" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={242} label="x ≦ 4 を足した四角形の領域 E と、直線 −x ＋ 2y ＝ 2、−2、−4。右下へ動かすと、最後に (4, 0) でふれて z ＝ −4。前題の (6, 0) は領域の外" caption="(6, 0) はもう外。最後の角は (4, 0) に変わる">
      <Axes g={GR} ty={[6]} />
      <Sg g={GR} a={[4, 2]} b={[6, 0]} c={MUTED} w={1.4} dash="4 3" />
      <Shape g={GR} ps={[[0, 0], [4, 0], [4, 2], [0, 6]]} />
      <Iso g={GR} a={-1} b={2} ks={[2, -2]} last={-4} name={(k) => [8.5, (k + 8.3) / 2 - 0.15]} />
      <Go g={GR} a={[1.9, 0.8]} b={[2.4, 0]} />
      <Lb g={GR} x={1} y={2.6} s="E" c={ACC} size={16} bold />
      <P g={GR} x={4} y={2} />
      <Lb g={GR} x={4} y={2} dx={3} dy={-7} s="(4, 2)" size={13} anchor="start" />
      <P g={GR} x={6} y={0} c={MUTED} />
      <Lb g={GR} x={6} y={0} dx={6} dy={18} s="(6, 0)" c={MUTED} size={12} anchor="start" />
      <P g={GR} x={4} y={0} c={HOT} />
      <Lb g={GR} x={4} y={0} dx={2} dy={19} s="(4, 0)" c={HOT} size={14} bold anchor="start" />
    </Fig>
  );
}
/** 原点中心、半径 r の円の、第 1 象限の部分。 */
const Ring = ({ r, c = ACC, w = 1.4 }: { r: number; c?: string; w?: number }) => <Arc o={G.o} r={r * G.s} a1={0} a2={90} c={c} w={w} />;
function H6() {
  return (
    <Fig h={242} label="領域 D と、原点を中心とする半径 2、4、6 の円。広げていくと、最後に半径 6 で (6, 0) と (0, 6) にふれて z ＝ 36" caption="半径 6 で、最後に 2 つの角にふれる">
      <Axes g={G} />
      <Shape />
      <Ring r={2} />
      <Ring r={4} />
      <Ring r={6} c={HOT} w={3} />
      <Lb g={G} x={4.7} y={0.35} s="D" c={ACC} size={15} bold />
      <Go a={[0.75, 0.75]} b={[2.4, 2.4]} />
      <Lb g={G} x={2} y={0} dy={17} s="z ＝ 4" c={ACC} size={12} />
      <Lb g={G} x={4} y={0} dy={17} s="z ＝ 16" c={ACC} size={12} />
      <Lb g={G} x={6} y={0} dx={6} dy={19} s="z ＝ 36" c={HOT} size={15} bold />
      <P g={G} x={6} y={0} c={HOT} />
      <P g={G} x={0} y={6} c={HOT} />
      <Lb g={G} x={6} y={0} dx={9} dy={-8} s="(6, 0)" c={HOT} size={14} bold anchor="start" />
      <Lb g={G} x={0} y={6} dx={-8} dy={5} s="(0, 6)" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}
function H7() {
  return (
    <Fig h={242} label="領域 D と、原点を中心とする半径 4 と 2 の円。縮めていくと原点だけになり z ＝ 0" caption="円を縮めきると、原点だけになる">
      <Axes g={G} tx={[6]} ty={[6]} />
      <Shape />
      <Ring r={4} />
      <Ring r={2} />
      <Lb g={G} x={4.7} y={0.35} s="D" c={ACC} size={15} bold />
      <Go a={[2.4, 2.4]} b={[0.25, 0.25]} />
      <Lb g={G} x={2} y={0} dy={17} s="z ＝ 4" c={ACC} size={12} />
      <Lb g={G} x={4} y={0} dy={17} s="z ＝ 16" c={ACC} size={12} />
      <P g={G} x={0} y={0} c={HOT} />
      <Lb g={G} x={0} y={0} dx={-10} dy={-7} s="z ＝ 0" c={HOT} size={16} bold anchor="end" />
    </Fig>
  );
}
function H8() {
  const g: Plane = { ...G, x: [-1.7, 10.8] };
  return (
    <Fig h={242} label="領域 D の角 (6, 0) では z ＝ 6、角 (0, 6) では z ＝ 6a。赤い線 x ＋ ay ＝ 12 が (0, 6) で最後にふれるので a ＝ 2" caption="最後にふれる角は (0, 6)。そこで 6a ＝ 12">
      <Axes g={g} />
      <Shape g={g} />
      <LineEq g={g} a={1} b={2} c={-6} col={ACC} w={1.3} dash="5 4" />
      <Sg g={g} a={[-1.7, 6.85]} b={[9.8, 1.1]} c={HOT} w={3} />
      <Go g={g} a={[1.3, 2.7]} b={[1.95, 4]} />
      <Lb g={g} x={1.2} y={0.7} s="D" c={ACC} size={16} bold />
      <P g={g} x={6} y={0} c={ACC} />
      <Lb g={g} x={6} y={0} dx={8} dy={-8} s="(6, 0) で z ＝ 6" c={ACC} size={13} anchor="start" />
      <P g={g} x={0} y={6} c={HOT} />
      <Lb g={g} x={0} y={6} dx={24} dy={-6} s="(0, 6) で z ＝ 6a ＝ 12" c={HOT} size={14} bold anchor="start" />
      <Lb g={g} x={6.4} y={3.4} s="a ＝ 2" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
function H9() {
  const g = G9;
  const top = Math.sqrt(10.6), xs = Array.from({ length: 41 }, (_, i) => -2.6 + ((2.6 + top) * i) / 40);
  const area: Pt[] = [[-2.6, -3.6], ...xs.map((x): Pt => [x, x * x]), [5.2, top * top], [5.2, -3.6]];
  return (
    <Fig h={242} label="直線 y ＝ 2tx − t² はどれも放物線 y ＝ x² にふれて、その下側だけを通る。x ＝ 3 での境界の高さは 9" caption="どの直線も y ＝ x² にふれて、上には出ない">
      <polygon points={poly(...area.map((p) => at(g, ...p)))} fill={FILL} />
      <Axes g={g} tx={[3]} ty={[9]} />
      {[-2, 0, 1, 2, 3, 4].map((t) => <Tan key={t} t={t} c={MUTED} w={1.2} />)}
      <Curve g={g} f={(x) => x * x} from={-2.6} to={top} col={HOT} w={3} />
      <Sg g={g} a={[3, 0]} b={[3, 9]} c={INK} w={1.2} dash="4 3" />
      <Sg g={g} a={[0, 9]} b={[3, 9]} c={INK} w={1.2} dash="4 3" />
      <P g={g} x={3} y={9} c={HOT} />
      <Lb g={g} x={3} y={9} dx={13} dy={5} s="(3, 9)" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} x={-2.3} y={6.6} s="y ＝ x²" c={HOT} size={14} bold anchor="start" />
    </Fig>
  );
}
function H10() {
  const g = G10;
  return (
    <Fig h={252} label="四角形の領域と、利益の直線 3x ＋ 2y ＝ 15、22。右上へ動かすと、最後に角 (4, 5) でふれて利益は 22" caption="最後にふれる角は、2 直線の交点 (4, 5)">
      <Base10 />
      <LineEq g={g} a={3} b={2} c={-15} col={ACC} w={1.3} dash="5 4" />
      <LineEq g={g} a={3} b={2} c={-22} col={HOT} w={3} />
      <Go g={g} a={[1.6, 2.1]} b={[2.8, 2.9]} />
      <Lb g={g} x={5.5} y={-1} dx={6} dy={4} s="15 万円" c={ACC} size={12} anchor="start" />
      <Lb g={g} x={7.9} y={-0.9} dx={8} dy={4} s="22 万円" c={HOT} size={15} bold anchor="start" />
      <P g={g} x={4} y={5} c={HOT} />
      <Lb g={g} x={4} y={5} dx={12} dy={-2} s="(4, 5)" c={HOT} size={15} bold anchor="start" />
      <P g={g} x={0} y={7} />
      <Lb g={g} x={0} y={7} dx={-8} dy={16} s="(0, 7)" size={12} anchor="end" />
      <P g={g} x={5} y={0} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_adv_linear_programming_01_1>>": H1,
  "<<HGH_adv_linear_programming_01_2>>": H2,
  "<<HGH_adv_linear_programming_01_3>>": H3,
  "<<HGH_adv_linear_programming_01_4>>": H4,
  "<<HGH_adv_linear_programming_01_5>>": H5,
  "<<HGH_adv_linear_programming_01_6>>": H6,
  "<<HGH_adv_linear_programming_01_7>>": H7,
  "<<HGH_adv_linear_programming_01_8>>": H8,
  "<<HGH_adv_linear_programming_01_9>>": H9,
  "<<HGH_adv_linear_programming_01_10>>": H10,
  "<<HGS_adv_linear_programming_01_3>>": S3,
  "<<HGS_adv_linear_programming_01_4>>": S4,
  "<<HGS_adv_linear_programming_01_6>>": S6,
  "<<HGS_adv_linear_programming_01_7>>": S7,
  "<<HGS_adv_linear_programming_01_8>>": S8,
  "<<HGS_adv_linear_programming_01_9>>": S9,
  "<<HGS_adv_linear_programming_01_10>>": S10,
};
