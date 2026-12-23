/** 複素数平面 系列2「絶対値と 2 点間の距離」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の値から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, HOT, INK, L, MUTED, Q, Sq, Tick, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { CircleEq, LineEq, at } from "./highCoordKit";
import { Arw, CF, Lb, mk } from "./high_cpx_plane";

type Fg = () => ReactElement;

/* ---- step1：z1 = −10 + 24i ---- */
const g1 = mk(8.5, [-20, 18], [-2.6, 27]);
const Z1 = at(g1, -10, 24);
const S1: Fg = () => (
  <CF g={g1} label="原点と点 z1 ＝ −10 ＋ 24i を結ぶ線分。その長さはたずねている値" caption="原点から点 z₁ まで、まっすぐ測ると？">
    <L a={at(g1, 0, 0)} b={Z1} c={ACC} w={2.2} />
    <Dot p={Z1} />
    <Lb g={g1} p={[-10, 24]} d={[-2, -9]} s="z₁ ＝ −10 ＋ 24i" />
    <Q p={[at(g1, -5, 12)[0] + 13, at(g1, -5, 12)[1] + 2]} />
  </CF>
);
const H1: Fg = () => (
  <CF g={g1} label="横に 10、縦に 24 の 2 辺をもつ直角三角形の斜辺が、原点から z1 までの距離で 26" caption="横と縦で直角三角形。距離は斜辺">
    <L a={at(g1, 0, 0)} b={at(g1, -10, 0)} c={HOT} w={2} />
    <L a={at(g1, -10, 0)} b={Z1} c={HOT} w={2} />
    <Sq v={at(g1, -10, 0)} p={at(g1, 0, 0)} q={Z1} c={HOT} />
    <L a={at(g1, 0, 0)} b={Z1} w={2.4} />
    <Dot p={Z1} />
    <Lb g={g1} p={[-10, 24]} d={[-2, -9]} s="z₁ ＝ −10 ＋ 24i" />
    <Lb g={g1} p={[-5.6, 0]} d={[0, 17]} s="10" c={HOT} size={14} />
    <Lb g={g1} p={[-10, 12]} d={[-7, 5]} s="24" c={HOT} size={14} a="end" />
    <Lb g={g1} p={[-5, 12]} d={[8, 2]} s="26" c={HOT} size={17} bold a="start" />
  </CF>
);

/* ---- step2：z2 = 12 − 35i ---- */
const g2 = mk(6.4, [-20, 30], [-38, 4]);
const H2: Fg = () => {
  const z = at(g2, 12, -35);
  return (
    <CF g={g2} im={[-6, 9]} label="横に 12、縦に下へ 35 の 2 辺をもつ直角三角形の斜辺が、原点から z2 までの距離で 37" caption="下にいても、斜辺で測るのは同じ">
      <L a={at(g2, 0, 0)} b={at(g2, 12, 0)} c={HOT} w={2} />
      <L a={at(g2, 12, 0)} b={z} c={HOT} w={2} />
      <Sq v={at(g2, 12, 0)} p={at(g2, 0, 0)} q={z} c={HOT} />
      <L a={at(g2, 0, 0)} b={z} w={2.4} />
      <Dot p={z} />
      <Lb g={g2} p={[12, -35]} d={[9, 5]} s="z₂ ＝ 12 − 35i" a="start" />
      <Lb g={g2} p={[6, 0]} d={[2, -7]} s="12" c={HOT} size={14} />
      <Lb g={g2} p={[12, -17]} d={[8, 5]} s="35" c={HOT} size={14} a="start" />
      <Lb g={g2} p={[6, -17.5]} d={[-9, 14]} s="37" c={HOT} size={17} bold a="end" />
    </CF>
  );
};

/* ---- step3：α = 9 − 8i、β = −6 + 12i ---- */
const g3s = mk(10, [-15, 17], [-10, 14.6]);
const S3: Fg = () => {
  const a = at(g3s, 9, -8);
  const b = at(g3s, -6, 12);
  return (
    <CF g={g3s} label="複素数平面の上の点 A（9 − 8i）と点 B（−6 ＋ 12i）を結ぶ線分。その長さはたずねている値" caption="どちらも原点ではない。AB の長さは？">
      <L a={a} b={b} c={ACC} w={2.2} />
      <Dot p={a} />
      <Dot p={b} />
      <Lb g={g3s} p={[9, -8]} d={[8, 10]} s="A（9 − 8i）" a="start" />
      <Lb g={g3s} p={[-6, 12]} d={[-6, -7]} s="B（−6 ＋ 12i）" />
      <Q p={[at(g3s, 4.5, -2)[0] + 14, at(g3s, 4.5, -2)[1]]} />
    </CF>
  );
};
const g3 = mk(8.2, [-20, 19], [-9.6, 22.4]);
const H3: Fg = () => {
  const O = at(g3, 0, 0);
  const a = at(g3, 9, -8);
  const b = at(g3, -6, 12);
  const d = at(g3, -15, 20);
  const k = at(g3, -15, 0);
  return (
    <CF g={g3} o={[-6, 16]} label="A から B へ向かう矢印を、原点から出るように平行に動かすと β − α ＝ −15 ＋ 20i。横 15、縦 20 の直角三角形の斜辺で 25" caption="A→B の矢印を、原点から出し直す">
      <L a={a} b={O} c={MUTED} dash="3 4" w={1.2} />
      <L a={b} b={d} c={MUTED} dash="3 4" w={1.2} />
      <L a={O} b={k} c={MUTED} w={1.6} />
      <L a={k} b={d} c={MUTED} w={1.6} />
      <Sq v={k} p={O} q={d} />
      <Arw a={a} b={b} w={2.2} />
      <Arw a={O} b={d} c={HOT} w={2.8} />
      <Dot p={a} />
      <Dot p={b} />
      <Lb g={g3} p={[9, -8]} d={[8, 8]} s="A（9 − 8i）" a="start" />
      <Lb g={g3} p={[-6, 12]} d={[12, -3]} s="B" a="start" />
      <Lb g={g3} p={[0, 12]} d={[2, -3]} s="（−6 ＋ 12i）" a="start" />
      <Lb g={g3} p={[-15, 20]} d={[-14, -9]} s="β − α ＝ −15 ＋ 20i" c={HOT} a="start" />
      <Lb g={g3} p={[-8, 0]} d={[0, 17]} s="15" />
      <Lb g={g3} p={[-15, 10]} d={[-6, 5]} s="20" a="end" />
      <Lb g={g3} p={[-9.5, 9.5]} d={[4, 12]} s="25" c={HOT} size={17} bold a="end" />
    </CF>
  );
};

/* ---- step4：γ = −4 + 16i、δ = 17 − 12i ---- */
const g4 = mk(8, [-19, 22], [-14, 19.4]);
const H4: Fg = () => {
  const c = at(g4, -4, 16);
  const d = at(g4, 17, -12);
  const k = at(g4, 17, 16);
  return (
    <CF g={g4} label="C（−4 ＋ 16i）から D（17 − 12i）へは横に 21、縦に下へ 28。斜辺 CD は 35 で、向きを逆にしても同じ" caption="横 21・縦 28。どちら向きでも 35">
      <L a={c} b={k} c={HOT} w={2} />
      <L a={k} b={d} c={HOT} w={2} />
      <Sq v={k} p={c} q={d} c={HOT} />
      <L a={c} b={d} w={2.4} />
      <Dot p={c} />
      <Dot p={d} />
      <Lb g={g4} p={[-4, 16]} d={[-8, -6]} s="C（−4 ＋ 16i）" a="end" />
      <Lb g={g4} p={[17, -12]} d={[-8, 12]} s="D（17 − 12i）" a="end" />
      <Lb g={g4} p={[8, 16]} d={[0, -7]} s="21" c={HOT} size={14} />
      <Lb g={g4} p={[17, 5]} d={[8, 5]} s="28" c={HOT} size={14} a="start" />
      <Lb g={g4} p={[10.5, -10 / 3]} d={[-8, 12]} s="35" c={HOT} size={17} bold a="end" />
    </CF>
  );
};

/* ---- step5：虚部 −18、原点からの距離 30 ---- */
const g5 = mk(3.9, [-43, 43], [-33, 34]);
const H5: Fg = () => {
  const O = at(g5, 0, 0);
  const w = at(g5, 24, -18);
  const v = at(g5, -24, -18);
  return (
    <CF g={g5} o={[-9, -5]} label="原点から 30 の点は半径 30 の円の上にある。虚部が −18 の点は、その円の上に左右 1 つずつあり、実部は 24 と −24" caption="距離 30 は円。高さ −18 では左右に 1 つずつ">
      <CircleEq g={g5} p={0} q={0} r={30} />
      <L a={at(g5, -38, -18)} b={at(g5, 38, -18)} c={MUTED} dash="5 4" />
      <L a={O} b={w} w={2} />
      <L a={O} b={at(g5, 24, 0)} c={HOT} w={2.4} />
      <L a={at(g5, 24, 0)} b={w} />
      <Sq v={at(g5, 24, 0)} p={O} q={w} />
      <Dot p={w} c={HOT} />
      <Dot p={v} c={HOT} />
      <Lb g={g5} p={[12, 0]} d={[0, -7]} s="24" c={HOT} size={17} bold />
      <Lb g={g5} p={[24, -9]} d={[-5, 1]} s="18" a="end" />
      <Lb g={g5} p={[12, -9]} d={[-7, 14]} s="30" a="end" />
      <Lb g={g5} p={[24, -18]} d={[6, 16]} s="w" c={HOT} size={15} a="start" />
      <Lb g={g5} p={[-24, -18]} d={[-4, 17]} s="−24 のほう" a="end" />
    </CF>
  );
};

/* ---- step6：7 + 2i と −14 + 9i の中点 ---- */
const g6 = mk(12, [-17, 11], [-2.6, 12]);
const H6: Fg = () => {
  const a = at(g6, 7, 2);
  const b = at(g6, -14, 9);
  const m = at(g6, -3.5, 5.5);
  return (
    <CF g={g6} o={[8, 15]} label="線分 AB の真ん中が M。実軸へまっすぐ下ろすと、M は 7 と −14 の真ん中の −2 分の 7 に来る" caption="真下へ下ろしても、真ん中は真ん中">
      {([[7, 2], [-14, 9]] as Pt[]).map((p) => (
        <L key={p[0]} a={at(g6, p[0], p[1])} b={at(g6, p[0], 0)} c={MUTED} dash="4 4" w={1.2} />
      ))}
      <L a={a} b={b} w={2} />
      <Tick a={a} b={m} />
      <Tick a={m} b={b} />
      <L a={m} b={at(g6, -3.5, 0)} c={HOT} w={2} dash="5 4" />
      <Dot p={a} />
      <Dot p={b} />
      <Dot p={m} c={HOT} />
      <Dot p={at(g6, -3.5, 0)} c={HOT} />
      <Lb g={g6} p={[7, 2]} d={[-4, -23]} s="A（7 ＋ 2i）" />
      <Lb g={g6} p={[-14, 9]} d={[-18, -9]} s="B（−14 ＋ 9i）" a="start" />
      <Lb g={g6} p={[-3.5, 5.5]} d={[2, -9]} s="M" c={HOT} size={15} />
      <Lb g={g6} p={[7, 0]} d={[0, 17]} s="7" />
      <Lb g={g6} p={[-14, 0]} d={[0, 17]} s="−14" />
      <Lb g={g6} p={[-3.5, 0]} d={[0, 20]} s="−7/2" c={HOT} size={17} bold />
    </CF>
  );
};

/* ---- step7：中点 −4 + 5i、P = 3 − 8i ---- */
const g7 = mk(8.4, [-23, 15], [-10, 21]);
const H7: Fg = () => {
  const p = at(g7, 3, -8);
  const m = at(g7, -4, 5);
  const q = at(g7, -11, 18);
  return (
    <CF g={g7} o={[11, -5]} label="P（3 − 8i）から中点 M（−4 ＋ 5i）へ縦に 13 進む。同じ矢印をもう 1 つ継いだ先が Q で、虚部は 18" caption="P→M と同じ矢印を、もう 1 つ継ぐ">
      <L a={q} b={at(g7, 0, 18)} c={HOT} dash="4 4" />
      <L a={m} b={at(g7, -11, 5)} c={MUTED} dash="4 4" w={1.2} />
      <L a={at(g7, -11, 5)} b={q} c={MUTED} dash="4 4" w={1.2} />
      <L a={p} b={at(g7, -4, -8)} c={MUTED} dash="4 4" w={1.2} />
      <L a={at(g7, -4, -8)} b={m} c={MUTED} dash="4 4" w={1.2} />
      <Arw a={p} b={m} w={2.2} />
      <Arw a={m} b={q} c={HOT} w={2.8} />
      <Dot p={p} />
      <Dot p={m} />
      <Dot p={q} c={HOT} />
      <Lb g={g7} p={[3, -8]} d={[9, 7]} s="P（3 − 8i）" a="start" />
      <Lb g={g7} p={[-4, 5]} d={[-22, 18]} s="M（−4 ＋ 5i）" a="end" />
      <Lb g={g7} p={[-11, 18]} d={[-8, 2]} s="Q" c={HOT} size={15} a="end" />
      <Lb g={g7} p={[-11, 11]} d={[-6, 5]} s="13" a="end" />
      <Lb g={g7} p={[-4, -3]} d={[-6, 5]} s="13" a="end" />
      <Lb g={g7} p={[0, 18]} d={[7, 14]} s="18" c={HOT} size={17} bold a="start" />
    </CF>
  );
};

/* ---- step8：重心 ---- */
const g8 = mk(18, [-9.4, 9.4], [-5, 8.4]);
const H8: Fg = () => {
  const a = at(g8, 5, 1);
  const b = at(g8, -6, 7);
  const c = at(g8, 6, -4);
  const m = at(g8, 0, 1.5);
  const G = at(g8, 5 / 3, 4 / 3);
  return (
    <CF g={g8} o={[-9, 15]} label="三角形 ABC の頂点 A と、辺 BC の真ん中を結ぶ線の上に重心 G がある。G の実部は 3 分の 5" caption="3 つの点の平均の場所が、重心 G">
      <polygon points={poly(a, b, c)} fill="none" stroke={INK} strokeWidth={1.8} />
      <L a={a} b={m} c={HOT} />
      <L a={b} b={at(g8, 5.5, -1.5)} c={HOT} />
      <L a={c} b={at(g8, -0.5, 4)} c={HOT} />
      <L a={G} b={at(g8, 5 / 3, 0)} c={HOT} dash="3 3" />
      <Dot p={a} />
      <Dot p={b} />
      <Dot p={c} />
      <Dot p={G} c={HOT} />
      <Lb g={g8} p={[5, 1]} d={[9, -6]} s="A（5 ＋ i）" a="start" />
      <Lb g={g8} p={[-6, 7]} d={[0, -9]} s="B（−6 ＋ 7i）" />
      <Lb g={g8} p={[6, -4]} d={[-10, 10]} s="C（6 − 4i）" a="end" />
      <Lb g={g8} p={[5 / 3, 4 / 3]} d={[10, -8]} s="G" c={HOT} size={15} />
      <Lb g={g8} p={[5 / 3, 0]} d={[-13, 20]} s="5/3" c={HOT} size={16} bold />
    </CF>
  );
};

/* ---- step9：平行四辺形 ABCD ---- */
const g9 = mk(14.5, [-8.5, 14.8], [-1.6, 11.6]);
const A9 = at(g9, -6, 1);
const B9 = at(g9, 8, 2);
const C9 = at(g9, 13, 9);
const D9 = at(g9, -1, 8);
const S9: Fg = () => (
  <CF g={g9} re={[0, 16]} label="点 A（−6 ＋ i）、B（8 ＋ 2i）、C（13 ＋ 9i）と、辺 AB、辺 BC。点 D の場所はたずねている" caption="A→B→C→D の順で平行四辺形。D はどこ？">
    <L a={A9} b={B9} w={2} />
    <L a={B9} b={C9} w={2} />
    <Dot p={A9} />
    <Dot p={B9} />
    <Dot p={C9} />
    <Lb g={g9} p={[-6, 1]} d={[-10, -10]} s="A（−6 ＋ i）" a="start" />
    <Lb g={g9} p={[8, 2]} d={[8, 8]} s="B（8 ＋ 2i）" a="start" />
    <Lb g={g9} p={[13, 9]} d={[8, -9]} s="C（13 ＋ 9i）" a="end" />
  </CF>
);
const H9: Fg = () => (
  <CF g={g9} re={[0, 16]} im={[6, 9]} label="A から B への矢印と D から C への矢印が同じ 14 ＋ i。D は −1 ＋ 8i" caption="赤い 2 本の矢印が同じ">
    <L a={B9} b={C9} w={1.8} />
    <L a={A9} b={D9} w={1.8} />
    <Arw a={A9} b={B9} c={HOT} w={2.8} />
    <Arw a={D9} b={C9} c={HOT} w={2.8} />
    <Dot p={A9} />
    <Dot p={B9} />
    <Dot p={C9} />
    <Dot p={D9} c={HOT} />
    <Lb g={g9} p={[-6, 1]} d={[-5, -7]} s="A" size={15} />
    <Lb g={g9} p={[8, 2]} d={[8, 8]} s="B（8 ＋ 2i）" a="start" />
    <Lb g={g9} p={[13, 9]} d={[8, -9]} s="C（13 ＋ 9i）" a="end" />
    <Lb g={g9} p={[2.5, 1.6]} d={[0, -8]} s="14 ＋ i" c={HOT} size={14} />
    <Lb g={g9} p={[6, 8.5]} d={[0, 18]} s="14 ＋ i" c={HOT} size={14} />
    <Lb g={g9} p={[-1, 8]} d={[-8, 0]} s="D（−1 ＋ 8i）" c={HOT} bold a="end" />
  </CF>
);

/* ---- step10：z(t) = (2t + 1) + (t − 6)i は直線 x − 2y = 13 の上を動く ---- */
const g10 = mk(17, [-3.6, 15], [-8.6, 3]);
const H10: Fg = () => {
  const O = at(g10, 0, 0);
  const n = at(g10, 2.6, -5.2);
  return (
    <CF g={g10} o={[-9, -5]} re={[0, 17]} label="z（t）は 1 本の直線の上を動く。原点からの距離が最小なのは、原点から下ろした垂線の足で、t は 5 分の 4。虚軸の上の t ＝ −1/2 や実軸の上の t ＝ 6 より近い" caption="いちばん近いのは、垂線の足のところ">
      <LineEq g={g10} a={1} b={-2} c={-13} w={2} />
      <L a={O} b={n} c={HOT} w={2.6} />
      <Sq v={n} p={O} q={at(g10, 13, 0)} c={HOT} />
      <Dot p={at(g10, 0, -6.5)} />
      <Dot p={at(g10, 13, 0)} />
      <Dot p={n} c={HOT} />
      <Lb g={g10} p={[0, -6.5]} d={[-7, -6]} s="t ＝ −1/2" a="end" />
      <Lb g={g10} p={[13, 0]} d={[-10, -10]} s="t ＝ 6" />
      <Lb g={g10} p={[2.6, -5.2]} d={[12, 18]} s="t ＝ 4/5" c={HOT} size={16} bold a="start" />
      <Lb g={g10} p={[8.6, -2.2]} d={[8, 18]} s="z(t) の動く直線" a="start" />
      <Lb g={g10} p={[1.3, -2.6]} d={[8, 4]} s="距離が最小" c={HOT} a="start" />
    </CF>
  );
};

export const FIGURES: Record<string, Fg> = {
  "<<HGS_math3_cpx_abs_01_1>>": S1,
  "<<HGS_math3_cpx_abs_01_3>>": S3,
  "<<HGS_math3_cpx_abs_01_9>>": S9,
  "<<HGH_math3_cpx_abs_01_1>>": H1,
  "<<HGH_math3_cpx_abs_01_2>>": H2,
  "<<HGH_math3_cpx_abs_01_3>>": H3,
  "<<HGH_math3_cpx_abs_01_4>>": H4,
  "<<HGH_math3_cpx_abs_01_5>>": H5,
  "<<HGH_math3_cpx_abs_01_6>>": H6,
  "<<HGH_math3_cpx_abs_01_7>>": H7,
  "<<HGH_math3_cpx_abs_01_8>>": H8,
  "<<HGH_math3_cpx_abs_01_9>>": H9,
  "<<HGH_math3_cpx_abs_01_10>>": H10,
};
