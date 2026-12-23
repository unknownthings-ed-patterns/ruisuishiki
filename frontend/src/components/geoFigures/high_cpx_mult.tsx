/** 複素数平面 系列4「かけ算＝絶対値と偏角」：問題の図（HGS）とヒント3の図（HGH）。点・長さ・角はすべて問題の値から計算する。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, HOT, L, MUTED, Sq, T, pol } from "../figuresMiddleGeoKit";
import { CircleEq, at } from "./highCoordKit";
import { Arw, CF, Lb, Turn, mk } from "./high_cpx_plane";

type Fg = () => ReactElement;

/* ---- step1〜3：z1 = −7 − 5i、z2 = −3 − i、積 16 + 22i ---- */
const g1 = mk(9, [-17, 21], [-7.6, 25]);
const O1 = at(g1, 0, 0);
const Z1 = at(g1, -7, -5);
const Z2 = at(g1, -3, -1);
const P1 = at(g1, 16, 22);
const gs = mk(18, [-9.4, 9.4], [-6.6, 5]);
const S1: Fg = () => (
  <CF g={gs} o={[10, 15]} label="複素数平面の上の 2 点 z1 ＝ −7 − 5i と z2 ＝ −3 − i" caption="この 2 つをかけると、積の点はどこに来る？">
    <Arw a={at(gs, 0, 0)} b={at(gs, -7, -5)} c={ACC} w={2} />
    <Arw a={at(gs, 0, 0)} b={at(gs, -3, -1)} c={ACC} w={2} />
    <Lb g={gs} p={[-7, -5]} d={[8, 14]} s="z₁ ＝ −7 − 5i" a="start" />
    <Lb g={gs} p={[-3, -1]} d={[-6, 0]} s="z₂ ＝ −3 − i" a="end" />
  </CF>
);
const H1: Fg = () => (
  <CF g={g1} o={[10, 15]} label="z1 ＝ −7 − 5i と z2 ＝ −3 − i は左下にあり、積 16 ＋ 22i は右上の遠くにある。積の実部は 16" caption="積の点は、離れた右上。きまりは見えない">
    <L a={P1} b={at(g1, 16, 0)} c={MUTED} dash="4 4" w={1.2} />
    <Arw a={O1} b={Z1} w={2} />
    <Arw a={O1} b={Z2} w={2} />
    <Arw a={O1} b={P1} c={HOT} w={2.4} />
    <Dot p={at(g1, 16, 0)} c={HOT} />
    <Lb g={g1} p={[-7, -5]} d={[-4, 16]} s="z₁ ＝ −7 − 5i" />
    <Lb g={g1} p={[-3, -1]} d={[-8, -14]} s="z₂ ＝ −3 − i" a="end" />
    <Lb g={g1} p={[16, 22]} d={[-4, -9]} s="z₁z₂ ＝ 16 ＋ 22i" c={HOT} />
    <Lb g={g1} p={[16, 0]} d={[0, 20]} s="16" c={HOT} size={17} bold />
  </CF>
);
const H2: Fg = () => (
  <CF g={g1} o={[-9, -5]} label="原点から積 16 ＋ 22i までの距離は、横 16、縦 22 の直角三角形の斜辺。その 2 乗は 740" caption="積を出してから、原点との距離を測る">
    <L a={O1} b={at(g1, 16, 0)} w={2} />
    <L a={at(g1, 16, 0)} b={P1} w={2} />
    <Sq v={at(g1, 16, 0)} p={O1} q={P1} />
    <Arw a={O1} b={Z1} c={MUTED} />
    <Arw a={O1} b={Z2} c={MUTED} />
    <L a={O1} b={P1} c={HOT} w={2.8} />
    <Dot p={P1} c={HOT} />
    <Lb g={g1} p={[-7, -5]} d={[-6, 8]} s="z₁" a="end" />
    <Lb g={g1} p={[-3, -1]} d={[-5, 6]} s="z₂" a="end" />
    <Lb g={g1} p={[16, 22]} d={[-4, -9]} s="z₁z₂ ＝ 16 ＋ 22i" />
    <Lb g={g1} p={[8, 0]} d={[0, 17]} s="16" />
    <Lb g={g1} p={[16, 11]} d={[7, 5]} s="22" a="start" />
    <Lb g={g1} p={[7, 7]} d={[11, 0]} s="（長さ）²" c={HOT} a="start" />
    <Lb g={g1} p={[7, 7]} d={[4, 21]} s="＝ 740" c={HOT} size={17} bold a="start" />
  </CF>
);
const H3: Fg = () => (
  <CF g={g1} o={[10, 15]} label="z1 の長さの 2 乗は 74、z2 の長さの 2 乗は 10。かけた 740 は、積の長さの 2 乗と同じ" caption="短い 2 本の 2 乗をかけると、長い 1 本の 2 乗">
    <Arw a={O1} b={P1} w={2} />
    <Arw a={O1} b={Z1} c={HOT} w={2.6} />
    <Arw a={O1} b={Z2} c={HOT} w={2.6} />
    <Lb g={g1} p={[-7, -5]} d={[-6, 2]} s="z₁" a="end" />
    <Lb g={g1} p={[-3, -1]} d={[-5, 6]} s="z₂" a="end" />
    <Lb g={g1} p={[16, 22]} d={[-4, -9]} s="z₁z₂ ＝ 16 ＋ 22i" />
    <Lb g={g1} p={[-7, -5]} d={[-66, 17]} s="（z₁ の長さ）² ＝ 74" c={HOT} a="start" />
    <Lb g={g1} p={[-3, 1.4]} d={[14, 0]} s="（z₂ の長さ）² ＝ 10" c={HOT} a="end" />
    <Lb g={g1} p={[9, 9]} d={[8, 6]} s="74 × 10" c={HOT} size={15} a="start" />
    <Lb g={g1} p={[9, 9]} d={[8, 26]} s="＝ 740" c={HOT} size={17} bold a="start" />
  </CF>
);

/* ---- step4・5：z3 = −5 − 5i、z4 = −4 − 2i、積 10 + 30i ---- */
const g4 = mk(4.2, [-40, 40], [-33, 34.6]);
const H4: Fg = () => {
  const O = at(g4, 0, 0);
  const p = at(g4, 10, 30);
  const c = at(g4, 10, -30);
  return (
    <CF g={g4} o={[10, 14]} label="z3、z4 とその積 10 ＋ 30i を実軸で折り返すと、z3 の共役、z4 の共役とその積 10 − 30i になる" caption="折り返すのは、かける前でも後でも同じ">
      <L a={p} b={c} c={MUTED} dash="4 4" w={1.2} />
      <Arw a={O} b={p} w={2} />
      <Arw a={O} b={at(g4, -5, -5)} w={2} />
      <Arw a={O} b={at(g4, -4, -2)} w={2} />
      <Arw a={O} b={c} c={HOT} w={2.4} />
      <Arw a={O} b={at(g4, -5, 5)} c={HOT} w={2} />
      <Arw a={O} b={at(g4, -4, 2)} c={HOT} w={2} />
      <Lb g={g4} p={[10, 30]} d={[8, 2]} s="z₃z₄ ＝ 10 ＋ 30i" a="start" />
      <Lb g={g4} p={[10, -30]} d={[8, 6]} s="10 − 30i" c={HOT} a="start" />
      <Lb g={g4} p={[10, -15]} d={[8, 6]} s="−30" c={HOT} size={17} bold a="start" />
      <Lb g={g4} p={[-5, -5]} d={[-4, 14]} s="z₃" />
      <Lb g={g4} p={[-4, -2]} d={[-6, 5]} s="z₄" a="end" />
      <Lb g={g4} p={[-5, 5]} d={[-2, -7]} s="z₃ の共役" c={HOT} a="end" />
      <Lb g={g4} p={[-4, 2]} d={[-10, 4]} s="z₄ の共役" c={HOT} a="end" />
    </CF>
  );
};
const g5 = mk(7, [-20, 27], [-7.4, 32.6]);
const H5: Fg = () => {
  const O = at(g5, 0, 0);
  return (
    <CF g={g5} o={[10, 15]} label="z3 の長さの 2 乗は 50、z4 の長さの 2 乗は 20。積 10 ＋ 30i の長さの 2 乗は、かけた 1000" caption="長さは、かけ算で積の長さになる">
      <Arw a={O} b={at(g5, 10, 30)} w={2} />
      <Arw a={O} b={at(g5, -5, -5)} c={HOT} w={2.6} />
      <Arw a={O} b={at(g5, -4, -2)} c={HOT} w={2.6} />
      <Lb g={g5} p={[10, 30]} d={[8, 2]} s="z₃z₄ ＝ 10 ＋ 30i" a="start" />
      <Lb g={g5} p={[-5, -5]} d={[-7, 4]} s="z₃" a="end" />
      <Lb g={g5} p={[-4, -2]} d={[-7, 4]} s="z₄" a="end" />
      <Lb g={g5} p={[-5, -5]} d={[-94, 17]} s="（z₃ の長さ）² ＝ 50" c={HOT} a="start" />
      <Lb g={g5} p={[-3, 1.6]} d={[12, 0]} s="（z₄ の長さ）² ＝ 20" c={HOT} a="end" />
      <Lb g={g5} p={[5.5, 15]} d={[8, 0]} s="50 × 20" c={HOT} size={15} a="start" />
      <Lb g={g5} p={[5.5, 15]} d={[8, 21]} s="＝ 1000" c={HOT} size={17} bold a="start" />
    </CF>
  );
};

/* ---- step6：|z5|² = 5、|w|² = 137、w の実部 4 ---- */
const g6 = mk(9, [-18, 18], [-13, 14.6]);
const H6: Fg = () => {
  const O = at(g6, 0, 0);
  const w = at(g6, 4, 11);
  const k = at(g6, 4, 0);
  return (
    <CF g={g6} im={[-6, 9]} label="w は長さの 2 乗が 137 の円の上にあり、実部は 4。縦の直線との交わりは上下に 1 つずつで、正のほうの虚部は 11" caption="長さの 2 乗は 685 ÷ 5 ＝ 137。w は円の上">
      <CircleEq g={g6} p={0} q={0} r={Math.sqrt(137)} />
      <L a={at(g6, 4, 13.4)} b={at(g6, 4, -12.6)} c={MUTED} dash="5 4" />
      <L a={O} b={w} w={2} />
      <L a={k} b={w} c={HOT} w={2.4} />
      <L a={O} b={k} w={2} />
      <Arw a={O} b={at(g6, 1, 2)} w={2.4} />
      <Dot p={w} c={HOT} />
      <Dot p={at(g6, 4, -11)} />
      <Lb g={g6} p={[4, 11]} d={[9, -3]} s="w" c={HOT} size={15} a="start" />
      <Lb g={g6} p={[4, -11]} d={[9, 16]} s="虚部が負のほう" a="start" />
      <Lb g={g6} p={[2, 0]} d={[0, 17]} s="4" />
      <Lb g={g6} p={[4, 5.5]} d={[7, 5]} s="11" c={HOT} size={17} bold a="start" />
      <Lb g={g6} p={[0, 6]} d={[-7, 4]} s="|w|² ＝ 137" a="end" />
      <Lb g={g6} p={[0, 1.6]} d={[-7, 4]} s="z₅ ＝ 1 ＋ 2i" a="end" />
    </CF>
  );
};

/* ---- step7：z6 = −9√3 + 9i ---- */
const X6 = -9 * Math.sqrt(3);
const g7 = mk(14.5, [-17.6, 5.6], [-1.6, 11.6]);
const H7: Fg = () => {
  const O = at(g7, 0, 0);
  const z = at(g7, X6, 9);
  const k = at(g7, X6, 0);
  return (
    <CF g={g7} label="z6 ＝ −9√3 ＋ 9i は長さ 18。横 9√3、縦 9 の直角三角形で、実軸の負の側との角が 30 度。正の向きから測る偏角は 150 度" caption="実軸の正の向きから、ぐるりと 150°">
      <L a={k} b={O} w={1.8} />
      <L a={k} b={z} w={1.8} />
      <Sq v={k} p={O} q={z} />
      <Arc o={O} r={52} a1={150} a2={180} />
      <Arw a={O} b={z} w={2.2} />
      <Turn o={O} r={36} a1={0} a2={150} w={2.4} />
      <T p={pol(O, 60, 62)} s="150°" c={HOT} size={17} bold />
      <T p={[pol(O, 70, 166)[0], pol(O, 70, 166)[1] + 6]} s="30°" />
      <Lb g={g7} p={[X6, 9]} d={[-6, -10]} s="z₆ ＝ −9√3 ＋ 9i" a="start" />
      <Lb g={g7} p={[X6 / 2, 0]} d={[0, 17]} s="9√3" />
      <Lb g={g7} p={[X6, 4.5]} d={[7, 5]} s="9" a="start" />
      <Lb g={g7} p={[X6 / 2, 4.5]} d={[6, -8]} s="18" />
    </CF>
  );
};

/* ---- step8・9：向きだけを、同じ長さの矢印でかく ---- */
const g8 = mk(10, [-15.5, 15.5], [-2.4, 14.6]);
const H8: Fg = () => {
  const O = at(g8, 0, 0);
  return (
    <CF g={g8} label="z7 の向きは 45 度、z8 の向きは 120 度。z8 の向きからさらに 45 度まわした 165 度が、積の向き" caption="120° に 45° を足す（向きだけの図）">
      <Arw a={O} b={pol(O, 118, 45)} w={2} />
      <Arw a={O} b={pol(O, 118, 120)} w={2} />
      <Arw a={O} b={pol(O, 118, 165)} c={HOT} w={2.6} />
      <Turn o={O} r={34} a1={0} a2={45} c={HOT} />
      <Turn o={O} r={56} a1={0} a2={120} c={MUTED} />
      <Turn o={O} r={56} a1={121} a2={165} />
      <T p={[pol(O, 62, 18)[0], pol(O, 62, 18)[1] + 2]} s="45°" c={HOT} anchor="start" size={13} />
      <T p={pol(O, 66, 82)} s="120°" anchor="start" size={13} />
      <T p={pol(O, 74, 143)} s="45°" c={HOT} size={13} />
      <T p={[pol(O, 118, 45)[0] + 6, pol(O, 118, 45)[1] + 2]} s="z₇ ＝ 4 ＋ 4i" anchor="start" size={13} />
      <T p={[pol(O, 118, 120)[0], pol(O, 118, 120)[1] - 8]} s="z₈ ＝ −6 ＋ 6√3 i" size={13} />
      <T p={[pol(O, 118, 165)[0], pol(O, 118, 165)[1] - 12]} s="z₇z₈" c={HOT} size={14} />
      <T p={[pol(O, 118, 165)[0] - 12, pol(O, 118, 165)[1] + 24]} s="165°" c={HOT} size={17} bold />
    </CF>
  );
};
const g9 = mk(10, [-15.5, 15.5], [-11.6, 12.4]);
const H9: Fg = () => {
  const O = at(g9, 0, 0);
  return (
    <CF g={g9} o={[-9, 15]} label="z9 の向きは 135 度、積の向きは 75 度。z9 から積までは、逆まわりに 60 度、正の向きになら 300 度" caption="逆に 60° は、正に 300°（向きだけの図）">
      <L a={O} b={pol(O, 84, 135)} w={2} />
      <Arw a={O} b={pol(O, 110, 135)} w={2} />
      <Arw a={O} b={pol(O, 110, 75)} w={2} />
      <Turn o={O} r={76} a1={135} a2={76} c={MUTED} w={2} dash="5 4" />
      <Turn o={O} r={52} a1={135} a2={434} w={2.4} />
      <T p={pol(O, 88, 112)} s="−60°" size={14} />
      <T p={[pol(O, 78, 318)[0], pol(O, 78, 318)[1]]} s="＋300°" c={HOT} size={17} bold anchor="start" />
      <T p={[pol(O, 110, 135)[0] - 6, pol(O, 110, 135)[1]]} s="z₉（135°）" anchor="end" size={13} />
      <T p={[pol(O, 110, 75)[0] + 8, pol(O, 110, 75)[1] + 6]} s="z₉u（75°）" anchor="start" size={13} />
    </CF>
  );
};

/* ---- step10：4 つの長さ ---- */
const g10 = mk(44, [-4.8, 2.9], [-2.7, 2.8]);
const H10: Fg = () => {
  const O = at(g10, 0, 0);
  return (
    <CF g={g10} o={[10, 15]} label="w1 は長さの 2 乗が 17。w2、w3、w4 は同じ円の上にあり、長さの 2 乗はどれも 5" caption="長さの 2 乗は、17 が 1 つと 5 が 3 つ">
      <CircleEq g={g10} p={0} q={0} r={Math.sqrt(5)} col={MUTED} dash="5 4" />
      <Arw a={O} b={at(g10, -4, -1)} w={2.2} />
      <Arw a={O} b={at(g10, -2, -1)} c={HOT} w={2.4} />
      <Arw a={O} b={at(g10, -2, 1)} c={HOT} w={2.4} />
      <Arw a={O} b={at(g10, -1, -2)} c={HOT} w={2.4} />
      <Lb g={g10} p={[-4, -1]} d={[-40, -11]} s="w₁（−4 − i）" a="start" />
      <Lb g={g10} p={[-2.75, -0.69]} d={[0, -8]} s="17" size={15} bold />
      <Lb g={g10} p={[-2, -1]} d={[-6, 15]} s="w₂（−2 − i）" a="end" />
      <Lb g={g10} p={[-2, 1]} d={[-7, -2]} s="w₃（−2 ＋ i）" a="end" />
      <Lb g={g10} p={[-1, -2]} d={[-8, 15]} s="w₄（−1 − 2i）" a="end" />
      <Lb g={g10} p={[-1, 0.5]} d={[4, -9]} s="5" c={HOT} size={15} bold />
      <Lb g={g10} p={[-1.2, -0.6]} d={[4, 17]} s="5" c={HOT} size={15} bold />
      <Lb g={g10} p={[-0.6, -1.2]} d={[10, 8]} s="5" c={HOT} size={15} bold />
    </CF>
  );
};

export const FIGURES: Record<string, Fg> = {
  "<<HGS_math3_cpx_mult_01_1>>": S1,
  "<<HGH_math3_cpx_mult_01_1>>": H1,
  "<<HGH_math3_cpx_mult_01_2>>": H2,
  "<<HGH_math3_cpx_mult_01_3>>": H3,
  "<<HGH_math3_cpx_mult_01_4>>": H4,
  "<<HGH_math3_cpx_mult_01_5>>": H5,
  "<<HGH_math3_cpx_mult_01_6>>": H6,
  "<<HGH_math3_cpx_mult_01_7>>": H7,
  "<<HGH_math3_cpx_mult_01_8>>": H8,
  "<<HGH_math3_cpx_mult_01_9>>": H9,
  "<<HGH_math3_cpx_mult_01_10>>": H10,
};
