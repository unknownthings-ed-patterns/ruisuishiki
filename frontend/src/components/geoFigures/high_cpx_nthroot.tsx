/** 複素数平面 系列7「1 の n 乗根と方程式の解」：問題の図（HGS）とヒント3の図（HGH）。解はすべて方程式の長さと角から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { CircleEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";
import { Arw, CAxes, Lab, Turn, onCircle } from "./high_cpx_polar";

/* ---- step1：|z| ＝ 4 の円 ---- */
const g1: Plane = { o: [150, 116], s: 20, x: [-5.8, 6.4], y: [-5, 5.4] };
function H1() {
  const p = onCircle(g1, 4, 35);
  return (
    <Fig h={246} label="原点を中心とする半径 4 の円。6 個の解はどれも、この円の上のどこかにある" caption="6 個の解は、どれも赤い円の上">
      <CAxes g={g1} />
      <CircleEq g={g1} p={0} q={0} r={4} col={HOT} w={2.8} />
      <L a={g1.o} b={p} c={HOT} w={2} />
      <T p={[(g1.o[0] + p[0]) / 2 - 6, (g1.o[1] + p[1]) / 2 - 8]} s="4" c={HOT} bold size={18} />
      <T p={[296, 58]} s="|z|⁶ ＝ 4096" />
      <T p={[296, 80]} s="＝ 4⁶" />
      <T p={[300, 176]} s="円のどこかは、" size={12} c={MUTED} />
      <T p={[300, 192]} s="まだ分からない" size={12} c={MUTED} />
    </Fig>
  );
}

/* ---- step2：右辺の向きは長さに関わらない ---- */
const gR: Plane = { o: [88, 112], s: 1, x: [-72, 80], y: [-74, 86] };
const gZ: Plane = { o: [272, 112], s: 1, x: [-72, 80], y: [-74, 86] };
function H2() {
  const w = pol(gR.o, 56, 90);
  const p = pol(gZ.o, 56, 40);
  return (
    <Fig h={234} label="左は右辺 4913i。原点から 4913 の円の上にある。右は解。原点から 17 の円の上にある。右辺の向きを変えても、右の円は変わらない" caption="右辺の長さ 4913 だけで、半径 17 が決まる">
      <CAxes g={gR} />
      <CAxes g={gZ} />
      <CircleEq g={gR} p={0} q={0} r={56} col={MUTED} w={1.4} dash="5 4" />
      <CircleEq g={gZ} p={0} q={0} r={56} col={HOT} w={2.8} />
      <L a={gR.o} b={w} w={3} />
      <Dot p={w} />
      <L a={gZ.o} b={p} c={HOT} w={2} />
      <T p={[w[0] - 8, w[1] - 7]} s="4913i" anchor="end" />
      <T p={[gR.o[0] + 6, gR.o[1] - 24]} s="4913" anchor="start" />
      <T p={[pol(gZ.o, 28, 40)[0] - 9, pol(gZ.o, 28, 40)[1] - 7]} s="17" c={HOT} bold size={17} />
      <T p={[gR.o[0], 206]} s="右辺" size={13} />
      <T p={[gZ.o[0], 206]} s="解 z（縮尺は左と別）" size={13} />
    </Fig>
  );
}

/* ---- step3：z¹² ＝ −1 ---- */
const gU: Plane = { o: [150, 122], s: 88, x: [-1.4, 1.55], y: [-1.2, 1.27] };
/** 円（半径の長さは 88 px）と軸。 */
const Unit = ({ o }: { o?: Pt }) => (
  <g>
    <CAxes g={gU} o={o} />
    <CircleEq g={gU} p={0} q={0} r={1} col={MUTED} w={1.3} />
  </g>
);
function S3() {
  const o = gU.o;
  return (
    <Fig h={254} label="単位円の上の マイナス 1。実軸の正の向きから 180° 回ったところにある。もう 1 周しても届くかどうかはたずねている" caption="12 倍して −1 の向きになる角は、いくつある？">
      <Unit />
      <Turn o={o} r={40} a1={0} a2={180} c={ACC} w={1.8} />
      <L a={o} b={pol(o, 88, 180)} w={2.2} />
      <Dot p={pol(o, 88, 180)} />
      <Lab o={o} r={56} a={52} s="180°" c={ACC} />
      <T p={[o[0] - 95, o[1] - 9]} s="−1" anchor="end" />
      <Q p={[292, 214]} s="12θ ＝ ?" />
    </Fig>
  );
}
function H3() {
  const o = gU.o;
  return (
    <Fig h={254} label="単位円の上に、15° から 30° おきに 12 個の解が並ぶ。1 番目は 15°、2 番目は 45°" caption="15° から始まって、30° おきに 12 個">
      <Unit o={[-22, 18]} />
      {Array.from({ length: 12 }, (_, k) => (
        <g key={k}>
          <L a={o} b={pol(o, 88, 15 + 30 * k)} c={k === 1 ? HOT : MUTED} w={k === 1 ? 2.4 : 1} />
          <Dot p={pol(o, 88, 15 + 30 * k)} c={k === 1 ? HOT : INK} />
        </g>
      ))}
      <Turn o={o} r={50} a1={0} a2={15} w={1.6} />
      <Turn o={o} r={50} a1={15} a2={45} c={HOT} w={2.8} />
      <Lab o={o} r={107} a={13} s="15°" />
      <Lab o={o} r={111} a={43} s="45°" c={HOT} bold size={17} />
      <Lab o={o} r={70} a={29} s="30°" c={HOT} size={12} bold />
      <T p={[o[0] - 95, o[1] - 9]} s="−1" anchor="end" size={13} />
      <Dot p={pol(o, 88, 180)} c={MUTED} />
    </Fig>
  );
}

/* ---- step4：z⁵ ＝ −1 ---- */
function H4() {
  const o = gU.o;
  const v = [36, 108, 180, 252, 324];
  return (
    <Fig h={254} label="単位円の上に、36° から 72° おきに 5 個の解が並ぶ。4 番目は 252°。180° の解だけが実軸の上にある" caption="36° から 72° おき。4 番目が 252°">
      <Unit />
      <polygon points={poly(...v.map((a) => pol(o, 88, a)))} fill={FILL} stroke={INK} strokeWidth={1.2} />
      {v.map((a, i) => (
        <g key={a}>
          <L a={o} b={pol(o, 88, a)} c={i === 3 ? HOT : MUTED} w={i === 3 ? 2.4 : 1} />
          <Dot p={pol(o, 88, a)} c={i === 3 ? HOT : INK} />
        </g>
      ))}
      <Turn o={o} r={34} a1={0} a2={36} w={1.5} />
      {[0, 1, 2].map((i) => (
        <Turn key={i} o={o} r={34} a1={36 + 72 * i} a2={108 + 72 * i} c={HOT} w={2.4} />
      ))}
      <Lab o={o} r={56} a={64} s="72°" c={HOT} size={13} bold />
      <Lab o={o} r={52} a={144} s="72°" c={HOT} size={13} bold />
      <Lab o={o} r={52} a={216} s="72°" c={HOT} size={13} bold />
      <Lab o={o} r={107} a={36} s="36°" />
      <Lab o={o} r={106} a={110} s="108°" />
      <T p={[o[0] - 95, o[1] - 9]} s="180°" anchor="end" />
      <Lab o={o} r={112} a={244} s="252°" c={HOT} bold size={17} />
      <Lab o={o} r={110} a={324} s="324°" />
    </Fig>
  );
}

/* ---- step5：z³ ＝ −27 ---- */
const g5: Plane = { o: [150, 122], s: 29, x: [-4.2, 4.8], y: [-3.7, 3.8] };
function H5() {
  const z = onCircle(g5, 3, 300);
  const k = at(g5, 1.5, 0);
  return (
    <Fig h={256} label="半径 3 の円の上に、60°、180°、300° の 3 個の解。実軸より下にあるのは 300° の解だけで、その実部は 2 分の 3" caption="実軸より下にあるのは 300° の解だけ">
      <CAxes g={g5} />
      <CircleEq g={g5} p={0} q={0} r={3} col={MUTED} w={1.3} />
      <L a={g5.o} b={onCircle(g5, 3, 60)} c={MUTED} w={1.2} />
      <L a={onCircle(g5, 3, 60)} b={z} c={MUTED} w={1.2} dash="4 4" />
      <Sq v={k} p={z} q={g5.o} />
      <L a={g5.o} b={z} c={HOT} w={2.2} />
      <L a={g5.o} b={k} c={HOT} w={4} />
      <Dot p={onCircle(g5, 3, 60)} />
      <Dot p={onCircle(g5, 3, 180)} />
      <Dot p={z} c={HOT} />
      <T p={[onCircle(g5, 3, 60)[0] + 9, onCircle(g5, 3, 60)[1] - 4]} s="60°" anchor="start" />
      <T p={[onCircle(g5, 3, 180)[0] - 7, g5.o[1] - 9]} s="−3" anchor="end" />
      <T p={[z[0] + 9, z[1] + 12]} s="300°" c={HOT} bold anchor="start" />
      <T p={[(g5.o[0] + z[0]) / 2 - 11, (g5.o[1] + z[1]) / 2 + 10]} s="3" />
      <T p={[k[0] + 21, k[1] - 9]} s="3/2" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step6：z の偏角 150° を 4 倍 ---- */
function H6() {
  const o = gU.o;
  const w = pol(o, 100, 240);
  const k: Pt = [w[0], o[1]];
  return (
    <Fig h={264} label="向きだけの図。150° を 4 回重ねると 600° で、240° の向き。長さは 6 の 4 乗で 1296。実部はその マイナス 2 分の 1 倍で マイナス 648" caption="150° を 4 回重ねる（向きだけの図）">
      <CAxes g={gU} o={[14, -6]} />
      {[1, 2, 3].map((n) => (
        <L key={n} a={o} b={pol(o, 100, 150 * n)} c={n === 1 ? INK : MUTED} w={n === 1 ? 2 : 1.2} />
      ))}
      <L a={w} b={k} dash="5 4" w={1.4} />
      <Sq v={k} p={w} q={o} />
      {[0, 1, 2, 3].map((n) => (
        <Turn key={n} o={o} r={30 + 10 * n} r2={40 + 10 * n} a1={150 * n} a2={150 * (n + 1)} c={n === 3 ? HOT : INK} w={n === 3 ? 2.8 : 1.5} />
      ))}
      <Arw a={o} b={w} c={HOT} w={2.8} />
      <L a={o} b={k} c={HOT} w={4} />
      <Lab o={o} r={110} a={150} s="z" />
      <Lab o={o} r={112} a={300} s="z²" />
      <T p={[pol(o, 100, 90)[0] - 12, pol(o, 100, 90)[1] + 6]} s="z³" />
      <T p={[w[0] - 6, w[1] + 10]} s="w ＝ z⁴" c={HOT} bold anchor="end" />
      <T p={[k[0] - 24, k[1] + 20]} s="−648" c={HOT} bold size={16} anchor="end" />
      <T p={[290, 34]} s="角 150° × 4 ＝ 600°" size={13} />
      <T p={[302, 53]} s="＝ 1 周 ＋ 240°" size={13} />
      <T p={[296, 216]} s="長さ 6⁴ ＝ 1296" size={13} />
      <T p={[290, 236]} s="1296 × （−1/2）" c={HOT} size={14} />
    </Fig>
  );
}

/* ---- step7：n ＝ 3, 4, 5 の解の並び ---- */
function H7() {
  return (
    <Fig h={176} label="z の n 乗が マイナス 243 の解の並び。n が 3 と 5 のときは実軸の負の側に解が 1 つのり、n が 4 のときは 1 つものらない" caption="n が奇数のときだけ、180° に解がくる">
      {[3, 4, 5].map((n, i) => {
        const o: Pt = [62 + 118 * i, 78];
        const g: Plane = { o, s: 42, x: [-1.3, 1.3], y: [-1.3, 1.3] };
        return (
          <g key={n}>
            <L a={at(g, -1.3, 0)} b={at(g, 1.3, 0)} c={MUTED} w={1.6} />
            <L a={at(g, 0, -1.3)} b={at(g, 0, 1.3)} c={MUTED} w={1} />
            <CircleEq g={g} p={0} q={0} r={1} col={MUTED} w={1.2} />
            <polygon points={poly(...Array.from({ length: n }, (_, k) => pol(o, 42, (180 + 360 * k) / n)))} fill={FILL} stroke={INK} strokeWidth={1.2} />
            {Array.from({ length: n }, (_, k) => (
              <Dot key={k} p={pol(o, 42, (180 + 360 * k) / n)} />
            ))}
            {n % 2 === 1 && <circle cx={o[0] - 42} cy={o[1]} r={5.5} fill={HOT} />}
            <T p={[o[0], 150]} s={n % 2 === 1 ? `n ＝ ${n}：1 個` : `n ＝ ${n}：0 個`} c={n % 2 === 1 ? HOT : INK} bold={n % 2 === 1} />
          </g>
        );
      })}
      <T p={[180, 16]} s="実軸の上の解（円の大きさは、そろえてかいた）" size={12} c={MUTED} />
    </Fig>
  );
}

/* ---- step8：z⁴⁰ ＝ 1 ---- */
function H8() {
  const o = gU.o;
  return (
    <Fig h={254} label="単位円の上に 9° おきに 40 個の解。実軸より上にあるのは、9° から 171° までの 19 個。0° と 180° の解は実軸の上" caption="上半分に 19 個。実軸の 2 個は入らない">
      <Unit />
      {Array.from({ length: 40 }, (_, k) => {
        const p = pol(o, 88, 9 * k);
        const up = k > 0 && k < 20;
        return <circle key={k} cx={p[0]} cy={p[1]} r={up ? 3.8 : 2.8} fill={up ? HOT : INK} />;
      })}
      <L a={o} b={pol(o, 88, 9)} w={1.2} />
      <T p={[o[0] - 40, o[1] - 32]} s="19 個" c={HOT} bold size={18} />
      <T p={[o[0] + 95, o[1] + 17]} s="0°" anchor="start" />
      <T p={[o[0] - 95, o[1] + 17]} s="180°" anchor="end" />
      <Lab o={o} r={106} a={10} s="9°" c={HOT} size={13} />
      <Lab o={o} r={109} a={168} s="171°" c={HOT} size={13} />
    </Fig>
  );
}

/* ---- step9：z⁴ ＝ −2401 ---- */
const g9: Plane = { o: [150, 122], s: 12.4, x: [-9.8, 11], y: [-8.6, 9] };
function H9() {
  const p = [45, 135, 225, 315].map((a) => onCircle(g9, 7, a));
  return (
    <Fig h={254} label="半径 7 の円の上に 45° から 90° おきに 4 個の解。となり合う 2 つの解と原点は、2 辺が 7 の直角二等辺三角形で、斜辺が 7√2" caption="7 と 7 が直角にはさむ三角形の、斜辺">
      <CAxes g={g9} />
      <CircleEq g={g9} p={0} q={0} r={7} col={MUTED} w={1.3} />
      <polygon points={poly(g9.o, p[0], p[1])} fill={FILL} stroke="none" />
      <polygon points={poly(...p)} fill="none" stroke={INK} strokeWidth={1.4} />
      <L a={g9.o} b={p[0]} w={1.8} />
      <L a={g9.o} b={p[1]} w={1.8} />
      <Sq v={g9.o} p={p[0]} q={p[1]} />
      <L a={p[0]} b={p[1]} c={HOT} w={3.2} />
      {p.map((q) => (
        <Dot key={q.join()} p={q} />
      ))}
      <T p={[p[0][0] + 7, p[0][1] - 7]} s="45°" anchor="start" size={13} />
      <T p={[p[1][0] - 7, p[1][1] - 7]} s="135°" anchor="end" size={13} />
      <T p={[p[2][0] - 7, p[2][1] + 15]} s="225°" anchor="end" size={13} />
      <T p={[p[3][0] + 7, p[3][1] + 15]} s="315°" anchor="start" size={13} />
      <T p={[(g9.o[0] + p[0][0]) / 2 + 9, (g9.o[1] + p[0][1]) / 2 + 13]} s="7" />
      <T p={[(g9.o[0] + p[1][0]) / 2 - 9, (g9.o[1] + p[1][1]) / 2 + 13]} s="7" />
      <T p={[g9.o[0] + 22, p[0][1] + 19]} s="7√2" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step10：z¹³⁹ の解 139 個 ---- */
const g10: Plane = { o: [150, 134], s: 100, x: [-1.3, 1.4], y: [-1.2, 1.25] };
function H10() {
  const o = g10.o;
  return (
    <Fig h={276} label="単位円の上に等間隔に並ぶ 139 個の解。虚軸より右にあるのは、上の 35 個と下の 35 個" caption="虚軸より右に、上 35 個・下 35 個">
      <CAxes g={g10} />
      <L a={at(g10, 0, -1.12)} b={at(g10, 0, 1.12)} w={1.6} />
      {Array.from({ length: 139 }, (_, k) => {
        const right = k <= 34 || k >= 104;
        const p = pol(o, 100, (150 + 360 * k) / 139);
        return <circle key={k} cx={p[0].toFixed(3)} cy={p[1].toFixed(3)} r={right ? 2.1 : 1.5} fill={right ? HOT : INK} />;
      })}
      <T p={[o[0] + 38, o[1] - 34]} s="35 個" c={HOT} bold size={17} />
      <T p={[o[0] + 38, o[1] + 44]} s="35 個" c={HOT} bold size={17} />
      <T p={[o[0] + 78, o[1] - 84]} s="k ＝ 0 から 34" c={HOT} anchor="start" size={13} />
      <T p={[o[0] + 78, o[1] + 92]} s="k ＝ 104 から 138" c={HOT} anchor="start" size={13} />
      <T p={[o[0] - 8, o[1] - 107]} s="90°" anchor="end" size={13} />
      <T p={[o[0] - 8, o[1] + 116]} s="270°" anchor="end" size={13} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cpx_nthroot_01_3>>": S3,
  "<<HGH_math3_cpx_nthroot_01_1>>": H1,
  "<<HGH_math3_cpx_nthroot_01_2>>": H2,
  "<<HGH_math3_cpx_nthroot_01_3>>": H3,
  "<<HGH_math3_cpx_nthroot_01_4>>": H4,
  "<<HGH_math3_cpx_nthroot_01_5>>": H5,
  "<<HGH_math3_cpx_nthroot_01_6>>": H6,
  "<<HGH_math3_cpx_nthroot_01_7>>": H7,
  "<<HGH_math3_cpx_nthroot_01_8>>": H8,
  "<<HGH_math3_cpx_nthroot_01_9>>": H9,
  "<<HGH_math3_cpx_nthroot_01_10>>": H10,
};
