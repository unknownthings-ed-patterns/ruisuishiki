/** 複素数平面 系列6「ド・モアブルの定理」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の長さと角から計算する。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { CircleEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";
import { Arw, CAxes, Lab, Turn, onCircle } from "./high_cpx_polar";

/* ---- step1：z ＝ −6 + 2i と z² ＝ 32 − 24i ---- */
const g1: Plane = { o: [74, 44], s: 6.6, x: [-9, 40], y: [-26, 5.4] };
function H1() {
  const z = at(g1, -6, 2);
  const w = at(g1, 32, -24);
  const k = at(g1, 32, 0);
  return (
    <Fig h={246} label="z の 2 乗は 32 マイナス 24i。横 32、縦 24 の直角三角形の斜辺が 40" caption="z² の矢印は、横 32・縦 24 の斜辺">
      <CAxes g={g1} />
      <L a={k} b={w} dash="5 4" w={1.4} />
      <Sq v={k} p={w} q={g1.o} />
      <Arw a={g1.o} b={z} w={2.2} />
      <Arw a={g1.o} b={w} c={HOT} w={3} />
      <Dot p={w} />
      <T p={[z[0] - 6, z[1] - 8]} s="z" />
      <T p={[w[0] - 10, w[1] + 5]} s="z² ＝ 32 − 24i" anchor="end" />
      <T p={[(g1.o[0] + k[0]) / 2 + 20, k[1] - 8]} s="32" />
      <T p={[k[0] + 9, (k[1] + w[1]) / 2 + 5]} s="24" anchor="start" />
      <T p={[(g1.o[0] + w[0]) / 2 - 10, (g1.o[1] + w[1]) / 2 + 18]} s="40" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step2：|z|² を正方形の面積で見る ---- */
const g2: Plane = { o: [206, 142], s: 14, x: [-9.6, 7.6], y: [-6.8, 8.9] };
function H2() {
  const p = (x: number, y: number): Pt => at(g2, x, y);
  return (
    <Fig h={266} label="横 6、縦 2 の直角三角形の斜辺が z の絶対値。斜辺を 1 辺とする正方形の面積は、36 足す 4 で 40" caption="斜辺の上の正方形が |z|² ＝ 36 ＋ 4">
      <polygon points={poly(p(0, 0), p(-6, 0), p(-6, -6), p(0, -6))} fill={FILL} stroke={INK} strokeWidth={1.2} />
      <polygon points={poly(p(-6, 0), p(-6, 2), p(-8, 2), p(-8, 0))} fill={FILL} stroke={INK} strokeWidth={1.2} />
      <CAxes g={g2} o={[11, 16]} />
      <polygon points={poly(p(0, 0), p(-6, 2), p(-4, 8), p(2, 6))} fill="none" stroke={HOT} strokeWidth={2.4} />
      <Arw a={p(0, 0)} b={p(-6, 2)} w={2.4} />
      <Dot p={p(-6, 2)} />
      <T p={[p(-6, 2)[0] - 5, p(-6, 2)[1] - 10]} s="z ＝ −6 ＋ 2i" anchor="end" size={13} />
      <T p={[p(-3, -3)[0], p(-3, -3)[1] + 5]} s="36" />
      <T p={[p(-7, 1)[0], p(-7, 1)[1] + 5]} s="4" />
      <T p={[p(-2.3, 4)[0], p(-2.3, 4)[1] + 6]} s="40" c={HOT} bold size={18} />
      <T p={[p(-3, 0)[0], p(-3, 0)[1] + 16]} s="6" size={13} />
      <T p={[p(-6, 0)[0] + 9, p(-6, 0)[1] - 5]} s="2" size={13} />
    </Fig>
  );
}

/* ---- step3：w² ＝ w × w ---- */
const g3: Plane = { o: [156, 82], s: 14, x: [-6.6, 11.6], y: [-10, 5] };
function H3() {
  const w = onCircle(g3, 3, 140);
  const w2 = onCircle(g3, 9, 280);
  return (
    <Fig h={252} label="w は長さ 3 で角 140°。そこからもう 140° 回った 280° の向きに、長さ 9 の w の 2 乗がある" caption="140° 回して、もう 140° 回す">
      <CAxes g={g3} o={[11, 16]} />
      <L a={w} b={pol(g3.o, 72, 140)} c={MUTED} w={1.2} dash="4 4" />
      <Turn o={g3.o} r={56} a1={0} a2={140} w={1.6} />
      <Turn o={g3.o} r={56} a1={140} a2={280} c={HOT} w={2.8} />
      <Arw a={g3.o} b={w} w={2.2} />
      <Arw a={g3.o} b={w2} c={HOT} w={2.6} />
      <T p={[w[0] + 6, w[1] - 8]} s="w" />
      <Lab o={g3.o} r={77} a={48} s="140°" />
      <Lab o={g3.o} r={80} a={204} s="140°" c={HOT} bold />
      <T p={[w2[0] + 9, w2[1] + 2]} s="w²（長さ 3 × 3 ＝ 9）" c={HOT} anchor="start" size={13} />
      <T p={[270, 146]} s="140° ＋ 140°" c={HOT} size={15} />
      <T p={[270, 168]} s="＝ 280°" c={HOT} bold size={17} />
    </Fig>
  );
}

/* ---- step4：w³ の向き（長さはそろえて、向きだけ） ---- */
const g4: Plane = { o: [150, 122], s: 92, x: [-1.35, 1.55], y: [-1.15, 1.24] };
function H4() {
  const o = g4.o;
  return (
    <Fig h={258} label="向きだけの図。w の 140°、w の 2 乗の 280°、もう 140° 回ると 420° で、1 周をこえて 60° の向きに着く" caption="420° は、1 周して 60° の向き（向きだけの図）">
      <CAxes g={g4} o={[11, 16]} />
      {[140, 280].map((a) => (
        <Arw key={a} a={o} b={pol(o, 92, a)} w={2} />
      ))}
      <Arw a={o} b={pol(o, 100, 60)} c={HOT} w={2.8} />
      <Turn o={o} r={54} r2={60} a1={0} a2={140} w={1.5} />
      <Turn o={o} r={60} r2={68} a1={140} a2={280} w={1.5} />
      <Turn o={o} r={68} r2={78} a1={280} a2={420} c={HOT} w={2.8} />
      <Turn o={o} r={24} a1={0} a2={60} c={HOT} w={1.8} />
      <Lab o={o} r={104} a={140} s="w" />
      <Lab o={o} r={106} a={280} s="w²" />
      <Lab o={o} r={113} a={60} s="w³" c={HOT} bold />
      <Lab o={o} r={70} a={116} s="140°" size={12} />
      <Lab o={o} r={82} a={205} s="140°" size={12} />
      <Lab o={o} r={94} a={325} s="140°" c={HOT} bold />
      <Lab o={o} r={43} a={14} s="60°" c={HOT} size={12} bold />
      <T p={[292, 34]} s="280° ＋ 140°" c={HOT} size={14} />
      <T p={[292, 54]} s="＝ 360° ＋ 60°" c={HOT} bold size={15} />
    </Fig>
  );
}

/* ---- step5：u, u², u³, u⁴ ---- */
const g5: Plane = { o: [184, 172], s: 31, x: [-4, 4], y: [-0.7, 5.2] };
function H5() {
  const u = (n: number) => onCircle(g5, 1.5 ** n, 30 * n);
  const z = u(4);
  const k: Pt = [z[0], g5.o[1]];
  return (
    <Fig h={226} label="u、u の 2 乗、3 乗、4 乗は、30° ずつ回りながら 2 分の 3 倍ずつ長くなる。u の 4 乗は角 120°、長さ 16 分の 81 で、実部はマイナス 32 分の 81" caption="30° ずつ回り、3/2 倍ずつのびる">
      <CAxes g={g5} o={[11, 16]} />
      {[1, 2, 3].map((n) => (
        <Arw key={n} a={g5.o} b={u(n)} w={1.8} />
      ))}
      <L a={z} b={k} dash="5 4" w={1.4} />
      <Sq v={k} p={z} q={g5.o} />
      <Arw a={g5.o} b={z} w={2.6} />
      <L a={g5.o} b={k} c={HOT} w={4} />
      <Turn o={g5.o} r={24} a1={0} a2={120} w={1.4} />
      <T p={[u(1)[0] + 6, u(1)[1] + 3]} s="u（30°）" anchor="start" />
      <T p={[u(2)[0] + 6, u(2)[1] + 2]} s="u²（60°）" anchor="start" />
      <T p={[u(3)[0] + 8, u(3)[1] + 10]} s="u³（90°）" anchor="start" />
      <T p={[z[0] - 8, z[1] + 6]} s="u⁴（120°）" anchor="end" />
      <T p={[(z[0] + g5.o[0]) / 2 - 8, (z[1] + g5.o[1]) / 2 - 38]} s="81/16" anchor="start" />
      <T p={[k[0] + 26, k[1] + 20]} s="−81/32" c={HOT} bold size={16} />
    </Fig>
  );
}

/* ---- step7・8・10：単位円の上を回る ---- */
const gU: Plane = { o: [146, 124], s: 88, x: [-1.4, 1.6], y: [-1.2, 1.28] };
/** 単位円と軸。 */
const Unit = () => (
  <g>
    <CAxes g={gU} />
    <CircleEq g={gU} p={0} q={0} r={1} col={MUTED} w={1.3} />
  </g>
);
function S7() {
  const o = gU.o;
  return (
    <Fig h={264} label="単位円の上の点 s、s の 2 乗、s の 3 乗。35° ずつ進む。その先はかいていない" caption="35° ずつ進む。実軸にのるのは何番目？">
      <Unit />
      {[1, 2, 3].map((n) => (
        <g key={n}>
          <L a={o} b={pol(o, 88, 35 * n)} w={1.4} />
          <Turn o={o} r={42} a1={35 * (n - 1)} a2={35 * n} c={ACC} w={1.5} />
          {n < 3 && <Lab o={o} r={56} a={35 * n - 17.5} s="35°" c={ACC} size={12} />}
          <Dot p={pol(o, 88, 35 * n)} />
          <Lab o={o} r={102} a={35 * n + (n === 3 ? 3 : 0)} s={["s", "s²", "s³"][n - 1]} />
        </g>
      ))}
      <Turn o={o} r={100} a1={118} a2={160} c={MUTED} w={1.4} dash="4 4" />
      <Q p={[o[0] - 106, o[1] + 20]} />
      <Q p={[o[0] + 104, o[1] + 20]} />
    </Fig>
  );
}
/** 単位円の上に、step° ずつ n 番目までの点。最後の点だけ赤。 */
const Steps = ({ step, n, names }: { step: number; n: number; names: string[] }) => (
  <g>
    {Array.from({ length: n }, (_, i) => i + 1).map((k) => (
      <circle key={k} cx={pol(gU.o, 88, step * k)[0]} cy={pol(gU.o, 88, step * k)[1]} r={k === n ? 5.5 : 2.6} fill={k === n ? HOT : INK} />
    ))}
    {names.map((s, i) => (
      <Lab key={s} o={gU.o} r={103} a={step * (i + 1) + (step * (i + 1) > 85 && step * (i + 1) < 95 ? 8 : 0)} s={s} size={13} />
    ))}
  </g>
);
function H7() {
  const o = gU.o;
  return (
    <Fig h={264} label="単位円の上を 35° ずつ 36 歩進んだ点。35 番目までは実軸にのらず、36 番目が 3 周と 180° で、実軸の マイナス 1 にのる" caption="36 歩目で、やっと実軸にのる">
      <Unit />
      <L a={at(gU, -1, 0)} b={at(gU, 1, 0)} c={HOT} w={2} />
      <Steps step={35} n={36} names={["s", "s²", "s³"]} />
      <Turn o={o} r={34} a1={0} a2={35} w={1.4} />
      <Lab o={o} r={52} a={17} s="35°" size={12} />
      <T p={[o[0] - 97, o[1] - 9]} s="s³⁶" c={HOT} bold size={15} anchor="end" />
      <T p={[298, 196]} s="35° × 36" size={14} />
      <T p={[298, 215]} s="＝ 1260°" size={14} />
      <T p={[284, 235]} s="＝ 3 周 ＋ 180°" c={HOT} bold size={15} />
    </Fig>
  );
}
function H8() {
  const o = gU.o;
  return (
    <Fig h={264} label="単位円の上を 21° ずつ 30 歩進んだ点。29 番目までは虚軸にのらず、30 番目が 1 周と 270° で、虚軸の マイナス i にのる" caption="30 歩目で、やっと虚軸にのる">
      <Unit />
      <L a={at(gU, 0, -1)} b={at(gU, 0, 1)} c={HOT} w={2} />
      <Steps step={21} n={30} names={["t", "t²", "t³"]} />
      <Turn o={o} r={40} a1={0} a2={21} w={1.4} />
      <Lab o={o} r={58} a={11} s="21°" size={12} />
      <T p={[o[0] - 9, o[1] + 104]} s="t³⁰" c={HOT} bold size={15} anchor="end" />
      <T p={[298, 196]} s="21° × 30" size={14} />
      <T p={[298, 215]} s="＝ 630°" size={14} />
      <T p={[284, 235]} s="＝ 1 周 ＋ 270°" c={HOT} bold size={15} />
    </Fig>
  );
}

/* ---- step9：p⁻³ の向き ---- */
function H9() {
  const o = gU.o;
  return (
    <Fig h={264} label="向きだけの図。p の 50° を 3 回ぶん逆向きに回ると マイナス 150°。左回りに測れば 210° で、p の 3 乗の向き 150° と、実軸をはさんで反対側" caption="逆向きに 3 回ほどく（向きだけの図）">
      <CAxes g={gU} o={[13, 16]} />
      <L a={pol(o, 90, 150)} b={pol(o, 90, 210)} c={MUTED} w={1.2} dash="4 4" />
      <Arw a={o} b={pol(o, 90, 50)} w={2} />
      <Arw a={o} b={pol(o, 90, 150)} w={2} />
      <Turn o={o} r={24} a1={0} a2={50} w={1.4} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Turn o={o} r={66} a1={-50 * i} a2={-50 * (i + 1)} c={HOT} w={2.8} />
          <Lab o={o} r={86} a={-50 * i - 25} s="−50°" c={HOT} size={13} />
        </g>
      ))}
      <Arw a={o} b={pol(o, 90, 210)} c={HOT} w={3} />
      <Turn o={o} r={56} a1={0} a2={210} c={ACC} w={1.5} dash="4 3" />
      <Lab o={o} r={101} a={50} s="p" />
      <Lab o={o} r={104} a={150} s="p³" />
      <Lab o={o} r={106} a={212} s="p⁻³" c={HOT} bold />
      <Lab o={o} r={39} a={20} s="50°" size={12} />
      <Lab o={o} r={70} a={110} s="210°" c={ACC} bold size={15} />
      <T p={[290, 216]} s="−150° ＋ 360°" c={HOT} size={14} />
      <T p={[290, 236]} s="＝ 210°" c={HOT} bold size={15} />
    </Fig>
  );
}

/* ---- step10：z²⁴⁰ ---- */
function H10() {
  const o = gU.o;
  const p = pol(o, 88, 120);
  const k = at(gU, -0.5, 0);
  return (
    <Fig h={264} label="長さ 1、角 17° の z を 240 乗すると、単位円を 11 周してから 120° の向きに着く。実部はマイナス 2 分の 1" caption="11 周して、120° のところで止まる">
      <Unit />
      <L a={o} b={pol(o, 88, 17)} w={1.6} />
      <Turn o={o} r={48} a1={0} a2={17} w={1.4} head={false} />
      <L a={p} b={k} dash="5 4" w={1.4} />
      <Sq v={k} p={p} q={o} />
      <L a={o} b={p} c={HOT} w={2} />
      <Turn o={o} r={30} a1={0} a2={120} c={HOT} w={2.4} />
      <L a={o} b={k} c={HOT} w={4} />
      <Dot p={pol(o, 88, 17)} />
      <circle cx={p[0]} cy={p[1]} r={5} fill={HOT} />
      <Lab o={o} r={101} a={17} s="z" />
      <Lab o={o} r={63} a={9} s="17°" size={12} />
      <T p={[p[0] - 7, p[1] - 6]} s="z²⁴⁰" c={HOT} bold size={15} anchor="end" />
      <Lab o={o} r={54} a={48} s="120°" c={HOT} bold />
      <T p={[k[0] + 4, k[1] + 22]} s="−1/2" c={HOT} bold size={16} />
      <T p={[298, 196]} s="17° × 240" size={14} />
      <T p={[298, 215]} s="＝ 4080°" size={14} />
      <T p={[280, 235]} s="＝ 11 周 ＋ 120°" c={HOT} bold size={15} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cpx_demoivre_01_7>>": S7,
  "<<HGH_math3_cpx_demoivre_01_1>>": H1,
  "<<HGH_math3_cpx_demoivre_01_2>>": H2,
  "<<HGH_math3_cpx_demoivre_01_3>>": H3,
  "<<HGH_math3_cpx_demoivre_01_4>>": H4,
  "<<HGH_math3_cpx_demoivre_01_5>>": H5,
  "<<HGH_math3_cpx_demoivre_01_7>>": H7,
  "<<HGH_math3_cpx_demoivre_01_8>>": H8,
  "<<HGH_math3_cpx_demoivre_01_9>>": H9,
  "<<HGH_math3_cpx_demoivre_01_10>>": H10,
};
