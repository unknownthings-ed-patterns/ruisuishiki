/** 複素数平面 系列3「共役複素数」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の値から計算する。
 *  z の上の線は図では引かず、「z の共役」と書く。 */

import type { ReactElement } from "react";
import { ACC, Dot, HOT, L, MUTED, Sq, Tick, poly } from "../figuresMiddleGeoKit";
import { CircleEq, LineEq, at } from "./highCoordKit";
import { Arw, CF, Hol, Lb, mk } from "./high_cpx_plane";

type Fg = () => ReactElement;

/* ---- step1：z1 = −7 + 15i ---- */
const g1 = mk(7.6, [-20, 20], [-17, 18.4]);
const Z1 = at(g1, -7, 15);
const S1: Fg = () => (
  <CF g={g1} label="複素数平面の上の点 z1 ＝ −7 ＋ 15i" caption="虚部の符号を変えると、点はどこへ？">
    <L a={at(g1, 0, 0)} b={Z1} c={MUTED} w={1.2} dash="4 4" />
    <Dot p={Z1} c={ACC} />
    <Lb g={g1} p={[-7, 15]} d={[-8, -6]} s="z₁ ＝ −7 ＋ 15i" a="end" />
  </CF>
);
const H1: Fg = () => {
  const c = at(g1, -7, -15);
  const m = at(g1, -7, 0);
  return (
    <CF g={g1} label="z1 ＝ −7 ＋ 15i を実軸で折り返すと、z1 の共役 −7 − 15i。横の位置は −7 のまま、縦だけ 15 から −15 へ移る" caption="実軸を鏡にして折り返す">
      <L a={at(g1, -19, 0)} b={at(g1, 15, 0)} c={HOT} w={2} />
      <L a={Z1} b={m} />
      <Arw a={m} b={c} c={HOT} w={2.2} />
      <Tick a={Z1} b={m} />
      <Tick a={m} b={c} />
      <Sq v={m} p={at(g1, 0, 0)} q={Z1} />
      <Dot p={Z1} />
      <Dot p={c} c={HOT} />
      <Lb g={g1} p={[-7, 15]} d={[-8, -6]} s="z₁ ＝ −7 ＋ 15i" a="end" />
      <Lb g={g1} p={[-7, -15]} d={[-8, 10]} s="z₁ の共役" c={HOT} a="end" />
      <Lb g={g1} p={[-7, 0]} d={[-4, 16]} s="−7" a="end" />
      <Lb g={g1} p={[-7, 7.5]} d={[-9, 5]} s="15" a="end" />
      <Lb g={g1} p={[-7, -9.5]} d={[-9, 5]} s="−15" c={HOT} size={17} bold a="end" />
    </CF>
  );
};

/* ---- step2：19 + 4i とその共役の和 ---- */
const g2 = mk(7.6, [-3, 42], [-8, 9]);
const H2: Fg = () => {
  const O = at(g2, 0, 0);
  const z = at(g2, 19, 4);
  const c = at(g2, 19, -4);
  const e = at(g2, 38, 0);
  return (
    <CF g={g2} label="z2 ＝ 19 ＋ 4i の先から z2 の共役 19 − 4i の矢印を継ぐと、上がった 4 だけ下がり、実軸の上の 38 に着く" caption="4 上がって 4 下がる。着くのは実軸の上">
      <L a={c} b={e} c={MUTED} w={1.2} dash="4 4" />
      <L a={z} b={c} c={MUTED} w={1.2} dash="4 4" />
      <Arw a={O} b={c} c={MUTED} />
      <Arw a={O} b={z} w={2.2} />
      <Arw a={z} b={e} c={HOT} w={2.6} />
      <Dot p={e} c={HOT} />
      <Lb g={g2} p={[19, 4]} d={[0, -9]} s="z₂ ＝ 19 ＋ 4i" />
      <Lb g={g2} p={[19, -4]} d={[0, 19]} s="z₂ の共役 ＝ 19 − 4i" />
      <Lb g={g2} p={[28.5, 2]} d={[8, -8]} s="共役を継ぐ" c={HOT} a="start" />
      <Lb g={g2} p={[38, 0]} d={[0, 21]} s="38" c={HOT} size={17} bold />
      <Lb g={g2} p={[19, 2]} d={[6, 8]} s="4" a="start" />
      <Lb g={g2} p={[19, -2]} d={[6, 3]} s="4" a="start" />
    </CF>
  );
};

/* ---- step3：|z3|² ＝ 5² ＋ 8² を、正方形の面積で ---- */
const g3 = mk(12, [-13, 15.5], [-13.8, 6.6]);
const H3: Fg = () => {
  const O = at(g3, 0, 0);
  const z = at(g3, 5, -8);
  const k = at(g3, 5, 0);
  return (
    <CF g={g3} o={[-10, -5]} label="原点と z3 ＝ 5 − 8i を結ぶ線分を 1 辺とする正方形の面積は、横 5 の正方形 25 と縦 8 の正方形 64 を合わせた 89" caption="25 と 64 を合わせた 89 が、長さの 2 乗">
      <polygon points={poly(O, k, at(g3, 5, 5), at(g3, 0, 5))} fill="none" stroke={MUTED} strokeWidth={1.4} />
      <polygon points={poly(k, z, at(g3, 13, -8), at(g3, 13, 0))} fill="none" stroke={MUTED} strokeWidth={1.4} />
      <polygon points={poly(O, z, at(g3, -3, -13), at(g3, -8, -5))} fill={HOT} fillOpacity={0.12} stroke={HOT} strokeWidth={1.8} />
      <L a={O} b={z} c={HOT} w={2.8} />
      <Dot p={z} />
      <Lb g={g3} p={[5, -8]} d={[8, 17]} s="z₃ ＝ 5 − 8i" a="start" />
      <Lb g={g3} p={[2.5, 2.5]} d={[0, 5]} s="25" size={14} />
      <Lb g={g3} p={[9, -4]} d={[0, 5]} s="64" size={14} />
      <Lb g={g3} p={[-1.5, -6.5]} d={[-6, 6]} s="89" c={HOT} size={18} bold />
      <Lb g={g3} p={[2.5, 0]} d={[4, 15]} s="5" />
      <Lb g={g3} p={[5, -4]} d={[-5, 0]} s="8" a="end" />
    </CF>
  );
};

/* ---- step4：実部 21、w × w の共役 ＝ 610 ---- */
const g4 = mk(4.6, [-34, 40], [-27.4, 29.4]);
const H4: Fg = () => {
  const O = at(g4, 0, 0);
  const w = at(g4, 21, 13);
  const c = at(g4, 21, -13);
  const k = at(g4, 21, 0);
  return (
    <CF g={g4} label="原点からの距離の 2 乗が 610 の円と、実部が 21 の縦の直線。交わる点は上下に 1 つずつあり、虚部は 13 と −13" caption="実部 21 の線と円は、上下 2 か所で会う">
      <CircleEq g={g4} p={0} q={0} r={Math.sqrt(610)} />
      <L a={at(g4, 21, 24)} b={at(g4, 21, -24)} c={MUTED} dash="5 4" />
      <L a={O} b={k} w={2} />
      <L a={O} b={w} w={2} />
      <L a={k} b={w} c={HOT} w={2.4} />
      <Sq v={k} p={O} q={w} />
      <Dot p={w} c={HOT} />
      <Dot p={c} c={HOT} />
      <Lb g={g4} p={[21, 13]} d={[9, 0]} s="w" c={HOT} size={15} a="start" />
      <Lb g={g4} p={[21, -13]} d={[9, 8]} s="w の共役" a="start" />
      <Lb g={g4} p={[10.5, 0]} d={[0, 17]} s="21" />
      <Lb g={g4} p={[21, 6]} d={[-6, 8]} s="13" c={HOT} size={17} bold a="end" />
      <Lb g={g4} p={[10.5, 6.5]} d={[-2, -9]} s="√610" a="end" />
    </CF>
  );
};

/* ---- step5：z4 z5 ＝ −69 + 34i の折り返し ---- */
const g5 = mk(3.1, [-88, 26], [-39, 42]);
const H5: Fg = () => {
  const O = at(g5, 0, 0);
  const p = at(g5, -69, 34);
  const c = at(g5, -69, -34);
  return (
    <CF g={g5} o={[8, 27]} label="上側に z4、z5 とその積 −69 ＋ 34i。実軸で折り返すと、下側に z4 の共役、z5 の共役とその積 −69 − 34i が、そっくりそのまま並ぶ" caption="上の 3 つを折り返すと、下の 3 つになる">
      <L a={p} b={c} c={MUTED} dash="4 4" w={1.2} />
      <Arw a={O} b={p} w={2} />
      <Arw a={O} b={at(g5, 6, 5)} w={2} />
      <Arw a={O} b={at(g5, -4, 9)} w={2} />
      <Arw a={O} b={c} c={HOT} w={2.4} />
      <Arw a={O} b={at(g5, 6, -5)} c={HOT} w={2} />
      <Arw a={O} b={at(g5, -4, -9)} c={HOT} w={2} />
      <Lb g={g5} p={[-69, 34]} d={[2, -9]} s="z₄z₅ ＝ −69 ＋ 34i" />
      <Lb g={g5} p={[6, 5]} d={[5, 1]} s="z₄" a="start" />
      <Lb g={g5} p={[-4, 9]} d={[-1, -7]} s="z₅" />
      <Lb g={g5} p={[6, -5]} d={[5, 10]} s="z₄ の共役" c={HOT} a="start" />
      <Lb g={g5} p={[-4, -9]} d={[4, 17]} s="z₅ の共役" c={HOT} a="end" />
      <Lb g={g5} p={[-69, -34]} d={[8, 8]} s="−69 − 34i（共役どうしの積）" c={HOT} a="start" />
      <Lb g={g5} p={[-69, -17]} d={[-5, 5]} s="−34" c={HOT} size={17} bold a="end" />
    </CF>
  );
};

/* ---- step6：z = (t + 5) + (2t − 9)i は直線 2x − y = 19 の上を動く ---- */
const g6 = mk(17, [-3, 16], [-10.4, 3.6]);
const H6: Fg = () => (
  <CF g={g6} o={[-9, -5]} label="t が動くと z は 1 本の直線の上を動く。t ＝ 0 では 5 − 9i、t ＝ 2 分の 9 で実軸を横切り、z ＝ 2 分の 19 の実数になる" caption="実軸を横切る、その 1 点だけで実数">
    <LineEq g={g6} a={2} b={-1} c={-19} />
    <L a={at(g6, 9.5, 0)} b={at(g6, -2.6, 0)} c={HOT} w={2} />
    <L a={at(g6, 9.5, 0)} b={at(g6, 14.6, 0)} c={HOT} w={2} />
    <Dot p={at(g6, 5, -9)} />
    <Dot p={at(g6, 9.5, 0)} c={HOT} />
    <Lb g={g6} p={[5, -9]} d={[9, 6]} s="t ＝ 0（5 − 9i）" a="start" />
    <Lb g={g6} p={[7.6, -3.8]} d={[8, 9]} s="z の動く直線" a="start" />
    <Lb g={g6} p={[9.5, 0]} d={[-9, -9]} s="t ＝ 9/2" c={HOT} size={17} bold a="end" />
    <Lb g={g6} p={[9.5, 0]} d={[7, 17]} s="z ＝ 19/2" a="start" />
  </CF>
);

/* ---- step7：z = (3t − 8) + (t + 1)i は直線 x − 3y = −11 の上を動く ---- */
const g7 = mk(19, [-11, 6.6], [-1.4, 7.4]);
const H7: Fg = () => (
  <CF g={g7} im={[-6, 9]} label="t が動くと z は 1 本の直線の上を動く。t ＝ 0 では −8 ＋ i、t ＝ 3 分の 8 で虚軸を横切り、z ＝ 3 分の 11 i の純虚数になる" caption="今度は、虚軸を横切るところ">
    <LineEq g={g7} a={1} b={-3} c={11} />
    <L a={at(g7, 0, -1.2)} b={at(g7, 0, 6.9)} c={HOT} w={2} />
    <Dot p={at(g7, -8, 1)} />
    <Dot p={at(g7, 0, 11 / 3)} c={HOT} />
    <Lb g={g7} p={[-8, 1]} d={[-10, -21]} s="t ＝ 0（−8 ＋ i）" />
    <Lb g={g7} p={[-4, 7 / 3]} d={[6, 28]} s="z の動く直線" />
    <Lb g={g7} p={[0, 11 / 3]} d={[-9, -10]} s="t ＝ 8/3" c={HOT} size={17} bold a="end" />
    <Lb g={g7} p={[0, 11 / 3]} d={[9, 14]} s="z ＝ 11/3 i" a="start" />
  </CF>
);

/* ---- step8：z = (2t − 7) + (t + 5)i は直線 x − 2y = −17 の上を動く ---- */
const g8 = mk(14, [-18.6, 5.6], [-2, 12]);
const H8: Fg = () => (
  <CF g={g8} label="t が動くと z は 1 本の直線の上を動く。t ＝ −5 で実軸に乗って z ＝ −17、t ＝ 2 分の 7 で虚軸に乗って z ＝ 2 分の 17 i。どちらも 2 乗すると実数" caption="軸に乗る 2 か所で、2 乗が実数になる">
    <LineEq g={g8} a={1} b={-2} c={17} />
    <Dot p={at(g8, -17, 0)} c={HOT} />
    <Dot p={at(g8, 0, 8.5)} c={HOT} />
    <Lb g={g8} p={[-17, 0]} d={[-18, -23]} s="t ＝ −5" c={HOT} size={14} a="start" />
    <Lb g={g8} p={[-17, 0]} d={[16, 19]} s="z ＝ −17" />
    <Lb g={g8} p={[0, 8.5]} d={[-9, -11]} s="t ＝ 7/2" c={HOT} size={17} bold a="end" />
    <Lb g={g8} p={[0, 8.5]} d={[8, 13]} s="z ＝ 17/2 i" a="start" />
    <Lb g={g8} p={[-8, 4.5]} d={[4, 20]} s="z の動く直線" a="start" />
  </CF>
);

/* ---- step10：|z| = 3、z + z の共役 = 4。z = 2 ± √5 i、1/z は z の共役の 1/9 ---- */
const g10 = mk(38, [-3.6, 4.7], [-3.3, 3.5]);
const Y = Math.sqrt(5);
const H10: Fg = () => {
  const O = at(g10, 0, 0);
  const z = at(g10, 2, Y);
  const c = at(g10, 2, -Y);
  const e = at(g10, 20 / 9, (8 * Y) / 9);
  const f = at(g10, 20 / 9, (-8 * Y) / 9);
  return (
    <CF g={g10} label="半径 3 の円と、実部が 2 の縦の直線。z はその交わる 2 点のどちらか。どちらの z でも、z の先に 1/z を継いだ点までの長さは同じで、その 2 乗は 9 分の 80" caption="z は 2 点のどちらか。赤い長さは同じ">
      <CircleEq g={g10} p={0} q={0} r={3} />
      <L a={at(g10, 2, 3)} b={at(g10, 2, -3)} c={MUTED} dash="5 4" />
      <L a={O} b={z} />
      <L a={O} b={c} />
      <L a={O} b={e} c={HOT} w={2.4} />
      <L a={O} b={f} c={HOT} w={2.4} />
      <L a={z} b={e} w={2} />
      <L a={c} b={f} w={2} />
      <Dot p={z} />
      <Dot p={c} />
      <Hol p={e} c={HOT} />
      <Hol p={f} c={HOT} />
      <Lb g={g10} p={[2, Y]} d={[8, -6]} s="z" size={15} a="start" />
      <Lb g={g10} p={[2, -Y]} d={[8, 14]} s="z の共役" a="start" />
      <Lb g={g10} p={[20 / 9, (8 * Y) / 9]} d={[9, 7]} s="z ＋ 1/z" c={HOT} a="start" />
      <Lb g={g10} p={[1, Y / 2]} d={[-8, -6]} s="3" size={14} a="end" />
      <Lb g={g10} p={[2, 0]} d={[5, 16]} s="2" size={14} a="start" />
      <Lb g={g10} p={[-1.35, -0.9]} s="（長さ）²" c={HOT} size={14} />
      <Lb g={g10} p={[-1.35, -1.5]} s="＝ 80/9" c={HOT} size={17} bold />
    </CF>
  );
};

export const FIGURES: Record<string, Fg> = {
  "<<HGS_math3_cpx_conj_01_1>>": S1,
  "<<HGH_math3_cpx_conj_01_1>>": H1,
  "<<HGH_math3_cpx_conj_01_2>>": H2,
  "<<HGH_math3_cpx_conj_01_3>>": H3,
  "<<HGH_math3_cpx_conj_01_4>>": H4,
  "<<HGH_math3_cpx_conj_01_5>>": H5,
  "<<HGH_math3_cpx_conj_01_6>>": H6,
  "<<HGH_math3_cpx_conj_01_7>>": H7,
  "<<HGH_math3_cpx_conj_01_8>>": H8,
  "<<HGH_math3_cpx_conj_01_10>>": H10,
};
