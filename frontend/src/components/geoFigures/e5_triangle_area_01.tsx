/**
 * 小学5年「三角形の面積」：ヒント3の図 <<EGH_e5_triangle_area_01_n>>。
 * 問題の図（figuresElementary5Area.tsx）と同じ形・同じ向き。座標は問題の値（cm）から計算する。
 * 青いうすい形がもとの三角形、赤が「かこんだ残り・合わせたもう1まい」と見つけた長さ。
 */

import type { ReactElement } from "react";
import { ACC, Fig, FILL, HOT, L, MUTED, Sq, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Go, Grid, HOTF, Shape, Span, at } from "./e5_parallelogram_01";

type Q = (cx: number, cy: number) => Pt;

/** 底辺 b・高さ h、左から t の所にちょう点がある三角形を、長方形でかこむ。 */
function Half({ q, b, h, t }: { q: Q; b: number; h: number; t: number }) {
  return (
    <g>
      <Shape p={[q(0, h), q(0, 0), q(t, 0)]} fill={HOTF} c={HOT} />
      <Shape p={[q(b, h), q(b, 0), q(t, 0)]} fill={HOTF} c={HOT} />
      <Shape p={[q(0, h), q(b, h), q(t, 0)]} fill={FILL} />
      <L a={q(t, 0)} b={q(t, h)} c={HOT} w={2} dash="6 4" />
      <Sq v={q(t, h)} p={q(b, h)} q={q(t, 0)} c={HOT} />
    </g>
  );
}

function H1() {
  const u = 25, x = 76, y = 14;
  const g = at(x, y, u);
  return (
    <Fig h={218} capSize={14} label="方眼にかいた、底辺4センチメートル、高さ6センチメートルの三角形を、横4センチメートル、たて6センチメートルの長方形でかこんだ図。高さの線で左と右に分けると、どちらも三角形の内側は長方形の半分。三角形の面積は12平方センチメートル" caption="左も右も、長方形のちょうど半分">
      <Grid x={x} y={y} u={u} cols={8} rows={6} />
      <Half q={at(g(2, 0)[0], y, u)} b={4} h={6} t={1} />
      <Span a={[x - 10, y]} b={[x - 10, y + 6 * u]} />
      <T p={[x - 17, y + 3 * u - 4]} s="高さ" anchor="end" />
      <T p={[x - 17, y + 3 * u + 13]} s="6cm" anchor="end" />
      <T p={[g(4, 0)[0], y + 6 * u + 19]} s="底辺4cm" />
      <T p={[318, g(0, 2.5)[1]]} s="4×6の" size={15} c={HOT} bold />
      <T p={[318, g(0, 3.4)[1]]} s="半分" size={15} c={HOT} bold />
      <T p={[318, g(0, 4.5)[1]]} s="12cm²" size={16} c={HOT} bold />
    </Fig>
  );
}

function H2() {
  const u = 18, y = 12;
  const q = at(44, y, u);
  const r = at(210, y, u);
  return (
    <Fig h={208} capSize={14} label="左は、底辺5センチメートル、高さ8センチメートルの三角形を長方形でかこんだ図。右は、同じ三角形をさかさにして合わせ、底辺5センチメートル、高さ8センチメートルの平行四辺形にした図。どちらも三角形は半分で、20平方センチメートル" caption="どちらでも、5×8の半分で20cm²">
      <Half q={q} b={5} h={8} t={2} />
      <T p={[q(0, 0)[0] - 7, q(0, 4)[1] + 5]} s="8cm" anchor="end" />
      <T p={[q(2.5, 0)[0], y + 8 * u + 18]} s="5cm" />
      <T p={[172, q(0, 4)[1] + 5]} s="または" size={13} />
      <Shape p={[r(5, 8), r(7, 0), r(2, 0)]} fill={HOTF} c={HOT} />
      <Shape p={[r(0, 8), r(5, 8), r(2, 0)]} fill={FILL} />
      <L a={r(2, 0)} b={r(2, 8)} c={HOT} w={2} dash="6 4" />
      <Sq v={r(2, 8)} p={r(5, 8)} q={r(2, 0)} c={HOT} />
      <T p={[r(4.9, 0)[0], r(0, 2.4)[1]]} s="さかさ" c={HOT} size={13} />
      <T p={[r(2.5, 0)[0], y + 8 * u + 18]} s="5cm" />
    </Fig>
  );
}

function H3() {
  const u = 16, x = 62, y = 32;
  const q = at(x, y, u);
  return (
    <Fig h={214} capSize={14} label="面積48平方センチメートル、底辺12センチメートルの三角形を長方形でかこんだ図。長方形の面積は2倍の96平方センチメートル。長方形のたてが三角形の高さで、8センチメートル" caption="長方形にもどすと、96÷12=8">
      <Half q={q} b={12} h={8} t={5} />
      <T p={[q(6, 0)[0], y - 11]} s="長方形は 48×2=96cm²" c={HOT} />
      <T p={[q(7.2, 0)[0], q(0, 6)[1]]} s="48cm²" size={16} bold />
      <T p={[q(12, 0)[0] + 8, q(0, 4)[1] - 4]} s="高さ" c={HOT} anchor="start" />
      <T p={[q(12, 0)[0] + 8, q(0, 4)[1] + 15]} s="8cm" c={HOT} size={17} bold anchor="start" />
      <T p={[q(6, 0)[0], y + 8 * u + 18]} s="12cm" />
    </Fig>
  );
}

function H4() {
  const u = 20, x = 22, y = 14;
  const q = at(x, y, u);
  const d = Math.sqrt(7 * 7 - 6 * 6);
  return (
    <Fig h={188} capSize={14} label="底辺10センチメートル、右のななめの辺7センチメートル、高さ6センチメートルの三角形に、同じ三角形をもう1まい合わせた図。底辺10センチメートル、高さ6センチメートルの平行四辺形になる。もとの三角形はその半分で30平方センチメートル" caption="10×6の平行四辺形の、ちょうど半分">
      <Shape p={[q(0, 6), q(10 + d, 0), q(d, 0)]} fill={HOTF} c={HOT} />
      <Shape p={[q(0, 6), q(10, 6), q(10 + d, 0)]} fill={FILL} />
      <L a={q(10, 6)} b={q(10 + d + 1, 6)} c={MUTED} dash="5 4" />
      <L a={q(10 + d, 0)} b={q(10 + d, 6)} c={HOT} w={2} dash="6 4" />
      <Sq v={q(10 + d, 6)} p={q(10, 6)} q={q(10 + d, 0)} c={HOT} />
      <T p={q(5.6, 1.9)} s="もう1まい" c={HOT} />
      <T p={q(8, 4.9)} s="30cm²" c={HOT} size={17} bold />
      <T p={[q(10 + d / 2, 0)[0] - 13, q(0, 3)[1] + 2]} s="7cm" anchor="end" size={13} />
      <T p={[q(10 + d, 0)[0] + 7, q(0, 3)[1] + 5]} s="6cm" c={HOT} anchor="start" />
      <T p={[q(5, 0)[0], y + 6 * u + 18]} s="10cm" />
    </Fig>
  );
}

function H5() {
  const u = 26, x = 50, y = 14;
  const q = at(x, y, u);
  return (
    <Fig h={188} capSize={14} label="直角をはさむ辺が6センチメートルと8センチメートル、いちばん長い辺が10センチメートルの直角三角形。青い6センチメートルと8センチメートルの組でも、赤い底辺10センチメートルと高さ4.8センチメートルの組でも、面積は24平方センチメートル" caption="青の組でも赤の組でも、24cm²">
      <Shape p={[q(0, 4.8), q(10, 4.8), q(3.6, 0)]} fill={FILL} />
      <L a={q(0, 4.8)} b={q(3.6, 0)} c={ACC} w={4} />
      <L a={q(3.6, 0)} b={q(10, 4.8)} c={ACC} w={4} />
      <L a={q(0, 4.8)} b={q(10, 4.8)} c={HOT} w={4} />
      <Sq v={q(3.6, 0)} p={q(0, 4.8)} q={q(10, 4.8)} c={ACC} />
      <L a={q(3.6, 0)} b={q(3.6, 4.8)} c={HOT} w={2} dash="6 4" />
      <Sq v={q(3.6, 4.8)} p={q(10, 4.8)} q={q(3.6, 0)} c={HOT} />
      <T p={[q(1.8, 0)[0] - 9, q(0, 2.4)[1] - 3]} s="6cm" c={ACC} anchor="end" />
      <T p={[q(6.8, 0)[0] + 9, q(0, 2.4)[1] - 5]} s="8cm" c={ACC} anchor="start" />
      <T p={[q(3.6, 0)[0] + 8, q(0, 3.3)[1]]} s="4.8cm" c={HOT} size={17} bold anchor="start" />
      <T p={[q(5, 0)[0], y + 4.8 * u + 20]} s="10cm" c={HOT} />
    </Fig>
  );
}

function H6() {
  const u = 11, x = 48, y = 16;
  const q = at(x, y, u);
  const tops = [-1, 18, 20];
  return (
    <Fig h={164} capSize={14} label="はば8センチメートルの平行な2本の直線の間に、底辺9センチメートルの三角形が3つならんでいる図。上の角の場所はちがうが、高さはどれも8センチメートル。1つの面積はどれも36平方センチメートル" caption="底辺も高さも同じだから、面積も同じ">
      {tops.map((t, i) => (
        <g key={t}>
          <Shape p={[q(9 * i, 8), q(9 * i + 9, 8), q(t, 0)]} fill={FILL} />
          <L a={q(t, 0)} b={q(t, 8)} c={HOT} w={2} dash="6 4" />
          <Sq v={q(t, 8)} p={q(i === 1 ? 0 : 40, 8)} q={q(t, 0)} c={HOT} />
          <T p={[q(9 * i + 4.5, 0)[0], y + 8 * u + 18]} s="9cm" />
        </g>
      ))}
      <L a={[8, y]} b={[352, y]} />
      <L a={[8, y + 8 * u]} b={[352, y + 8 * u]} />
      <T p={[q(3.8, 0)[0], q(0, 6.7)[1]]} s="36cm²" c={HOT} bold />
      <T p={[q(14.6, 0)[0], q(0, 6.7)[1]]} s="36cm²" c={HOT} bold />
      <T p={[q(22.7, 0)[0], q(0, 7)[1]]} s="36cm²" size={13} c={HOT} bold />
      <T p={[q(-1, 0)[0] - 5, q(0, 4)[1] + 5]} s="8cm" c={HOT} anchor="end" />
      <T p={[q(14.8, 0)[0], q(0, 1.8)[1]]} s="8cm" c={HOT} anchor="end" />
      <T p={[q(21.5, 0)[0] + 3, q(0, 1.8)[1]]} s="8cm" c={HOT} anchor="start" />
    </Fig>
  );
}

function H7() {
  const u = 4.8, y = 14;
  const q = at(44, y, u);
  const r = at(302, y, u);
  const t = 10;
  return (
    <Fig h={164} capSize={14} label="左は、横30センチメートル、たて20センチメートルの長方形のぬのの中に、底辺30センチメートル、高さ20センチメートルの三角形の旗がぴったり入った図。右は、切り落とした残り2つを合わせた図。旗と同じ広さの三角形になる" caption="残りを合わせると、旗と同じ広さ">
      <Half q={q} b={30} h={20} t={t} />
      <T p={[q(0, 0)[0] - 5, q(0, 10)[1] + 5]} s="20cm" size={13} anchor="end" />
      <T p={[q(15, 0)[0], y + 20 * u + 18]} s="30cm" />
      <T p={[q(16.8, 0)[0], q(0, 15.5)[1]]} s="300cm²" size={15} c={HOT} bold />
      <Go x={192} y={q(0, 14)[1]} s={22} />
      <Shape p={[r(0, 0), r(t, 0), r(0, 20)]} fill={HOTF} c={HOT} />
      <Shape p={[r(t - 30, 0), r(0, 0), r(0, 20)]} fill={HOTF} c={HOT} />
      <T p={[r(-5, 0)[0], y + 20 * u + 18]} s="残り2つ" c={HOT} />
    </Fig>
  );
}

function H8() {
  const u = 14, base = 156;
  const s = at(10, base - 5 * u, u);
  const g = at(132, base - 10 * u, u);
  return (
    <Fig h={204} capSize={14} label="左は、底辺6センチメートル、高さ5センチメートル、面積15平方センチメートルの三角形。右は、底辺12センチメートル、高さ10センチメートルの三角形。辺のまん中の点をむすぶと、もとと同じ三角形が4つできる。面積は60平方センチメートル" caption="もとと同じ三角形が4つで、60cm²">
      <Shape p={[s(0, 5), s(6, 5), s(2, 0)]} fill={FILL} />
      <L a={s(2, 0)} b={s(2, 5)} c={MUTED} dash="5 4" />
      <T p={[s(2, 0)[0] + 6, s(0, 0)[1] - 4]} s="高さ5cm" size={13} />
      <T p={[s(3, 0)[0], base + 18]} s="6cm" />
      <T p={[s(2, 0)[0] + 5, s(0, 4.1)[1]]} s="15" bold anchor="start" />
      <Shape p={[g(2, 5), g(8, 5), g(4, 0)]} fill={FILL} />
      <Shape p={[g(0, 10), g(6, 10), g(2, 5)]} fill={FILL} />
      <Shape p={[g(6, 10), g(12, 10), g(8, 5)]} fill={FILL} />
      <Shape p={[g(2, 5), g(8, 5), g(6, 10)]} fill={HOTF} c={HOT} w={2.4} />
      {[[4.7, 3.9], [2.7, 8.9], [5.3, 7.1], [8.7, 8.9]].map(([a, b]) => (
        <T key={`${a}-${b}`} p={g(a, b)} s="15" c={HOT} size={15} bold />
      ))}
      <Span a={[g(12.6, 0)[0], base - 10 * u]} b={[g(12.6, 0)[0], base]} />
      <T p={[g(12.6, 0)[0] + 5, base - 5 * u + 5]} s="10cm" size={13} anchor="start" />
      <T p={[g(6, 0)[0], base + 18]} s="12cm" />
    </Fig>
  );
}

function H9() {
  const u = 20, x = 96, y = 12;
  const q = at(x, y, u);
  return (
    <Fig h={204} capSize={14} label="四角形を長さ8センチメートルの対角線で2つの三角形に分けた図。対角線は両方の三角形の底辺。上の三角形の高さは3センチメートルで面積12平方センチメートル、下の三角形の高さは5センチメートルで面積20平方センチメートル。合わせて32平方センチメートル" caption="対角線が両方の底辺。12+20=32">
      <Shape p={[q(0, 3), q(8, 3), q(3, 0)]} fill={HOTF} />
      <Shape p={[q(0, 3), q(8, 3), q(5, 8)]} fill={FILL} />
      <L a={q(0, 3)} b={q(8, 3)} c={HOT} w={3.4} />
      <L a={q(3, 0)} b={q(3, 3)} c={MUTED} w={1.8} dash="5 4" />
      <Sq v={q(3, 3)} p={q(0, 3)} q={q(3, 0)} />
      <L a={q(5, 3)} b={q(5, 8)} c={MUTED} w={1.8} dash="5 4" />
      <Sq v={q(5, 3)} p={q(8, 3)} q={q(5, 8)} />
      <T p={[q(8, 3)[0] + 7, q(0, 3)[1] + 5]} s="8cm" c={HOT} anchor="start" />
      <T p={[q(3, 0)[0] - 4, q(0, 2)[1] + 2]} s="3cm" size={13} anchor="end" />
      <T p={[q(3, 0)[0] + 7, q(0, 2.4)[1]]} s="12cm²" bold anchor="start" />
      <T p={[q(5, 0)[0] + 4, q(0, 5.2)[1]]} s="5cm" size={13} anchor="start" />
      <T p={[q(5, 0)[0] - 5, q(0, 4.5)[1]]} s="20cm²" bold anchor="end" />
      <T p={[q(0, 0)[0] - 10, q(0, 6.5)[1]]} s="合わせて" />
      <T p={[q(0, 0)[0] - 10, q(0, 7.6)[1]]} s="32cm²" c={HOT} size={17} bold />
    </Fig>
  );
}

function H10() {
  const u = 17, x = 95, y = 22;
  const q = at(x, y, u);
  const A = q(0, 0), B = q(0, 10), C = q(10, 10), D = q(10, 0), E = q(5, 10), F = q(10, 6);
  return (
    <Fig h={244} capSize={14} label="1辺10センチメートルの正方形ABCDの中の三角形AEF。まわりの3つの直角三角形が赤い。三角形ABEは25平方センチメートル、三角形ECFは10平方センチメートル、三角形AFDは30平方センチメートル。残りの三角形AEFは35平方センチメートル" caption="100から、まわりの3つをひくと35">
      <Shape p={[A, B, E]} fill={HOTF} />
      <Shape p={[E, C, F]} fill={HOTF} />
      <Shape p={[A, F, D]} fill={HOTF} />
      <Shape p={[A, E, F]} fill={FILL} />
      <Sq v={B} p={E} q={A} />
      <Sq v={C} p={E} q={F} />
      <Sq v={D} p={A} q={F} />
      <T p={[q(1.7, 0)[0], q(0, 7.6)[1]]} s="25" c={HOT} size={16} bold />
      <T p={[q(8.3, 0)[0] + 3, q(0, 9.1)[1]]} s="10" c={HOT} size={16} bold />
      <T p={[q(6.8, 0)[0], q(0, 2.4)[1]]} s="30" c={HOT} size={16} bold />
      <T p={[q(5.2, 0)[0], q(0, 6.1)[1]]} s="35cm²" size={16} bold />
      <T p={[A[0] - 12, A[1] - 2]} s="A" />
      <T p={[B[0] - 12, B[1] + 14]} s="B" />
      <T p={[C[0] + 12, C[1] + 14]} s="C" />
      <T p={[D[0] + 12, D[1] - 2]} s="D" />
      <T p={[E[0], E[1] + 18]} s="E" />
      <T p={[F[0] + 12, F[1] + 5]} s="F" />
      <T p={[q(5, 0)[0], y - 7]} s="10cm" />
      <T p={[x - 8, q(0, 5)[1] + 5]} s="10cm" anchor="end" />
      <T p={[q(2.5, 0)[0], y + 10 * u + 18]} s="5cm" />
      <T p={[q(7.5, 0)[0], y + 10 * u + 18]} s="5cm" c={HOT} />
      <T p={[q(10, 0)[0] + 8, q(0, 8)[1] + 5]} s="4cm" anchor="start" />
      <T p={[q(10, 0)[0] + 8, q(0, 3)[1] + 5]} s="6cm" c={HOT} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_triangle_area_01_1>>": H1,
  "<<EGH_e5_triangle_area_01_2>>": H2,
  "<<EGH_e5_triangle_area_01_3>>": H3,
  "<<EGH_e5_triangle_area_01_4>>": H4,
  "<<EGH_e5_triangle_area_01_5>>": H5,
  "<<EGH_e5_triangle_area_01_6>>": H6,
  "<<EGH_e5_triangle_area_01_7>>": H7,
  "<<EGH_e5_triangle_area_01_8>>": H8,
  "<<EGH_e5_triangle_area_01_9>>": H9,
  "<<EGH_e5_triangle_area_01_10>>": H10,
};
