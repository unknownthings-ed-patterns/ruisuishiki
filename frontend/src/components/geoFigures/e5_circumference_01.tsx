/**
 * 小5「円周の長さ」：ヒント3の図 <<EGH_e5_circumference_01_n>>。
 * 円周をまっすぐのばした線（長さは直径×π で計算）に、直径を何こ分かあてる。円周は赤、直径は青（問題の図と同じ）。
 * step1・5・6 は figuresElementary5Solid.tsx と同じ形。
 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 24%, transparent)";

const Circle = ({ c, r, fill = "none", stroke = INK, w = 2, dash }: { c: Pt; r: number; fill?: string; stroke?: string; w?: number; dash?: string }) => (
  <circle cx={c[0]} cy={c[1]} r={r} fill={fill} stroke={stroke} strokeWidth={w} strokeDasharray={dash} />
);
/** 横の線と、両はしの短い線。 */
function Bar({ x, y, len, c, w = 3 }: { x: number; y: number; len: number; c: string; w?: number }) {
  return (
    <g>
      <L a={[x, y]} b={[x + len, y]} c={c} w={w} />
      <L a={[x, y - 6]} b={[x, y + 6]} c={c} />
      <L a={[x + len, y - 6]} b={[x + len, y + 6]} c={c} />
    </g>
  );
}
/** 円周をのばした線（上）と、その下にあてた直径3つ分。 */
function Unroll({ x, y, d, s, whole, c = HOT, cd = ACC }: { x: number; y: number; d: number; s: string; whole: string; c?: string; cd?: string }) {
  return (
    <g>
      <Bar x={x} y={y} len={Math.PI * d} c={c} />
      {whole && <T p={[x + (Math.PI * d) / 2, y - 11]} s={whole} c={c} bold size={16} />}
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Bar x={x + k * d} y={y + 20} len={d} c={cd} w={2.4} />
          <T p={[x + (k + 0.5) * d, y + 41]} s={s} c={cd} />
        </g>
      ))}
      <L a={[x + Math.PI * d, y + 8]} b={[x + Math.PI * d, y + 26]} c={c} w={1.2} dash="3 3" />
    </g>
  );
}
const Across = ({ c, r, col = ACC }: { c: Pt; r: number; col?: string }) => <L a={[c[0] - r, c[1]]} b={[c[0] + r, c[1]]} c={col} w={2.4} />;

/* step1：直径10cm */
function H1() {
  const d = 70;
  const c: Pt = [50, 62];
  return (
    <Fig h={164} capSize={14} label="直径10センチの円と、円周をまっすぐのばした赤い線。赤い線は、直径の3つ分と、あと少しの長さで、31.4センチ" caption="円周は、直径3つ分と、あと少し">
      <Circle c={c} r={d / 2} fill={FILL} stroke={HOT} w={3} />
      <Across c={c} r={d / 2} />
      <Dot p={c} />
      <T p={[c[0], c[1] - 9]} s="10cm" />
      <Unroll x={106} y={50} d={d} s="10cm" whole="円周 31.4cm" />
      <T p={[180, 130]} s="10×3.14＝31.4" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step2：直径5cm（前の問題の10cm と同じ縮尺でならべる） */
function H2() {
  const d = 70;
  const [a, b]: Pt[] = [[50, 48], [50, 146]];
  return (
    <Fig h={232} capSize={14} label="上は前の問題の、直径10センチの円と、円周31.4センチの線。下は、直径5センチの円と、円周15.7センチの赤い線。どちらも円周は、直径の3つ分と、あと少し。直径が半分なので、円周も半分" caption="直径が半分なら、円周も半分">
      <Circle c={a} r={d / 2} stroke={MUTED} />
      <Across c={a} r={d / 2} col={MUTED} />
      <T p={[a[0], a[1] - 8]} s="10cm" />
      <Unroll x={106} y={36} d={d} s="10cm" whole="31.4cm" c={MUTED} cd={MUTED} />
      <Circle c={b} r={d / 4} fill={FILL} stroke={HOT} w={3} />
      <Across c={b} r={d / 4} />
      <T p={[b[0], b[1] + 36]} s="5cm" c={ACC} />
      <Unroll x={106} y={134} d={d / 2} s="5cm" whole="15.7cm" />
      <T p={[290, 152]} s="約3.14倍は" />
      <T p={[290, 172]} s="同じ" />
      <T p={[180, 202]} s="5×3.14＝15.7" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step3：半径4cm */
function H3() {
  const d = 72;
  const c: Pt = [50, 60];
  return (
    <Fig h={172} capSize={14} label="半径4センチの円。直径は半径2つ分で8センチ。円周をまっすぐのばした赤い線は、直径8センチの3つ分と、あと少しで、25.12センチ" caption="半径2つ分の8cmを、1とみる">
      <Circle c={c} r={d / 2} fill={FILL} stroke={HOT} w={3} />
      <Across c={c} r={d / 2} />
      <Dot p={c} />
      <T p={[c[0] - 18, c[1] - 7]} s="4cm" size={13} />
      <T p={[c[0] + 18, c[1] - 7]} s="4cm" size={13} />
      <T p={[c[0], c[1] + 56]} s="直径 8cm" c={ACC} bold />
      <Unroll x={108} y={48} d={d} s="8cm" whole="円周 25.12cm" />
      <T p={[212, 138]} s="4×2＝8、8×3.14＝25.12" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step4：円周62.8cm → 直径 */
function H4() {
  const d = 70;
  const c: Pt = [50, 60];
  return (
    <Fig h={164} capSize={14} label="円周が62.8センチの円と、円周をまっすぐのばした線。その線は、直径の3.14倍。直径は20センチで赤い" caption="62.8cmは、直径の3.14倍">
      <Circle c={c} r={d / 2} fill={FILL} w={3} />
      <Across c={c} r={d / 2} col={HOT} />
      <T p={[c[0], c[1] - 9]} s="20cm" c={HOT} bold size={15} />
      <Unroll x={106} y={48} d={d} s="20cm" whole="円周 62.8cm" c={INK} cd={HOT} />
      <T p={[180, 130]} s="62.8÷3.14＝20" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step5：内側の正六角形と外側の正方形 */
function H5() {
  const r = 84;
  const c: Pt = [140, 98];
  const hex = [0, 1, 2, 3, 4, 5].map((k) => pol(c, r, 60 * k));
  return (
    <Fig h={250} capSize={14} label="円の中に正六角形、外側に正方形がぴったりついた図。正六角形の6つの辺が赤く、どれも半径と同じ長さ。直径は半径2つ分。正方形の1つの辺は、直径と同じ長さ" caption="円周は、直径の3倍と4倍の間">
      <rect x={c[0] - r} y={c[1] - r} width={2 * r} height={2 * r} fill="none" stroke={INK} strokeWidth="1.8" />
      <Circle c={c} r={r} />
      <polygon points={poly(...hex)} fill={FILL} />
      <polygon points={poly(c, hex[1], hex[2])} fill={RED_FILL} />
      {[1, 2, 4, 5].map((k) => (
        <L key={k} a={c} b={hex[k]} c={MUTED} w={1.2} dash="4 4" />
      ))}
      <polygon points={poly(...hex)} fill="none" stroke={HOT} strokeWidth="3.2" strokeLinejoin="round" />
      <Across c={c} r={r} />
      <Dot p={c} />
      <T p={[c[0] - 42, c[1] + 18]} s="半径" />
      <T p={[c[0] + 42, c[1] + 18]} s="半径" />
      <T p={[c[0], c[1] - 56]} s="半径" c={HOT} bold />
      <T p={[236, 40]} s="外の正方形" anchor="start" />
      <T p={[236, 60]} s="直径4つ分" anchor="start" bold />
      <T p={[236, 118]} s="赤い正六角形" anchor="start" c={HOT} />
      <T p={[236, 138]} s="直径3つ分" anchor="start" c={HOT} bold size={15} />
      <T p={[180, 218]} s="半径6つ分÷半径2つ分＝3倍" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step6：直径10m と12m */
function H6() {
  const u = 10.5;
  const c: Pt = [80, 74];
  const k = 8;
  const x = 24;
  return (
    <Fig h={286} capSize={14} label="中心が同じ、直径10メートルの円と、直径を2メートルのばした円。のばした部分は、両はしに1メートルずつで赤い。円周をまっすぐのばすと、31.4メートルと37.68メートルで、長くなった分の6.28メートルが赤い" caption="のばした2mの3.14倍だけ、長くなる">
      <circle cx={c[0]} cy={c[1]} r={5.5 * u} fill="none" stroke={RED_FILL} strokeWidth={u} />
      <Circle c={c} r={6 * u} stroke={HOT} />
      <Circle c={c} r={5 * u} />
      <Across c={c} r={5 * u} />
      <T p={[c[0], c[1] - 9]} s="10m" c={ACC} />
      <L a={[c[0] - 6 * u, c[1]]} b={[c[0] - 5 * u, c[1]]} c={HOT} w={4} />
      <L a={[c[0] + 5 * u, c[1]]} b={[c[0] + 6 * u, c[1]]} c={HOT} w={4} />
      <T p={[162, 46]} s="両はしが1mずつのびて、" anchor="start" size={14} />
      <T p={[162, 66]} s="直径は2mのびる" anchor="start" c={HOT} bold size={14} />
      <T p={[162, 98]} s="直径100mの円でも、" anchor="start" size={14} />
      <T p={[162, 118]} s="のばすのが2mなら同じ" anchor="start" size={14} />
      <T p={[x, 164]} s="もとの円周 31.4m" anchor="start" />
      <Bar x={x} y={176} len={10 * Math.PI * k} c={INK} />
      <T p={[x, 204]} s="のばした円周 37.68m" anchor="start" />
      <Bar x={x} y={216} len={12 * Math.PI * k} c={INK} />
      <L a={[x + 10 * Math.PI * k, 216]} b={[x + 12 * Math.PI * k, 216]} c={HOT} w={5} />
      <L a={[x + 10 * Math.PI * k, 182]} b={[x + 10 * Math.PI * k, 190]} c={HOT} w={1.2} dash="3 3" />
      <T p={[x + 11 * Math.PI * k, 206]} s="6.28m" c={HOT} bold size={14} />
      <T p={[180, 250]} s="37.68−31.4＝2×3.14＝6.28" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step7：直径12cm の半円 */
function H7() {
  const r = 84;
  const c: Pt = [180, 112];
  const [a, b] = [pol(c, r, 180), pol(c, r, 0)];
  return (
    <Fig h={196} capSize={14} label="直径12センチの半円。まわりは、曲がった線の18.84センチと、まっすぐな線の12センチ。両方が太い線でかいてある" caption="まわりは、曲がった線と直径">
      <path d={`M ${a[0]} ${a[1]} A ${r} ${r} 0 0 1 ${b[0]} ${b[1]} Z`} fill={FILL} />
      <path d={`M ${a[0]} ${a[1]} A ${r} ${r} 0 0 1 ${b[0]} ${b[1]}`} fill="none" stroke={HOT} strokeWidth="4" />
      <L a={a} b={b} c={ACC} w={4} />
      <T p={[180, 60]} s="円周の半分" c={HOT} />
      <T p={[180, 80]} s="18.84cm" c={HOT} bold size={15} />
      <T p={[180, 133]} s="直径 12cm" c={ACC} bold size={15} />
      <T p={[180, 164]} s="18.84＋12＝30.84cm" c={HOT} bold size={15} />
    </Fig>
  );
}
/** 1回転する車輪。d は図の直径、地面についた点に印。 */
function Wheel({ x, y, d, s, run }: { x: number; y: number; d: number; s: string; run: string }) {
  const r = d / 2;
  const go = Math.PI * d;
  return (
    <g>
      <L a={[x - r - 8, y]} b={[x + go + r + 8, y]} c={MUTED} w={1.4} />
      <Circle c={[x + go, y - r]} r={r} stroke={MUTED} dash="5 4" />
      <Circle c={[x, y - r]} r={r} fill={FILL} />
      <Across c={[x, y - r]} r={r} />
      <T p={[x, y - r - 7]} s={s} size={13} />
      <L a={[x + r + 14, y - r]} b={[x + go - r - 18, y - r]} w={1.8} />
      <Head from={[x, y - r]} to={[x + go - r - 10, y - r]} c={INK} />
      <T p={[x + go / 2, y - r - 9]} s="1回転" />
      <L a={[x, y]} b={[x + go, y]} c={HOT} w={5} />
      <Dot p={[x, y]} c={HOT} />
      <Dot p={[x + go, y]} c={HOT} />
      <T p={[x + go / 2, y + 21]} s={run} c={HOT} bold size={15} />
    </g>
  );
}
/** 全体の道のりを n 回転分に区切る。はじめの1回転分が赤い。 */
function Turns({ y, n }: { y: number; n: number }) {
  const w = 320 / n;
  return (
    <g>
      <rect x={20} y={y} width={320} height={14} fill={FILL} stroke={INK} strokeWidth="1.5" />
      <rect x={20} y={y} width={w} height={14} fill={HOT} />
      {Array.from({ length: n - 1 }, (_, k) => (
        <L key={k} a={[20 + (k + 1) * w, y]} b={[20 + (k + 1) * w, y + 14]} w={n > 20 ? 0.7 : 1.2} />
      ))}
    </g>
  );
}
/* step8：直径50cm、10回転 */
function H8() {
  return (
    <Fig h={238} capSize={14} label="直径50センチの車輪が1回転すると、円周と同じ157センチだけ進む。その長さが赤い。10回転分は、それが10こ分で1570センチ" caption="1回転で、円周の長さだけ進む">
      <Wheel x={80} y={72} d={58} s="50cm" run="50×3.14＝157cm" />
      <T p={[180, 128]} s="10回転分" />
      <Turns y={138} n={10} />
      <T p={[180, 176]} s="赤い1つが157cm。それが10こ" />
      <T p={[180, 204]} s="157×10＝1570cm" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step9：直径40cm、62.8m */
function H9() {
  return (
    <Fig h={238} capSize={14} label="直径40センチの車輪が1回転すると、125.6センチ進む。その長さが赤い。進んだ道のり62.8メートルは6280センチで、赤い長さの50こ分" caption="62.8mの中に、1回転分が50こ">
      <Wheel x={84} y={66} d={52} s="40cm" run="40×3.14＝125.6cm" />
      <T p={[180, 122]} s="進んだ道のり 62.8m＝6280cm" />
      <Turns y={132} n={50} />
      <T p={[180, 170]} s="赤い1つが125.6cm。全部で50こ" />
      <T p={[180, 202]} s="6280÷125.6＝50回転" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step10：走路（直線50m 2本と、直径20m の半円2つ） */
function H10() {
  const u = 4;
  const [l, r, top, bottom] = [80, 80 + 50 * u, 34, 34 + 20 * u];
  const R = 10 * u;
  return (
    <Fig h={222} capSize={14} label="50メートルのまっすぐな部分2本と、直径20メートルの半円2つをつないだ走路。半円は赤く、2つ合わせると、直径20メートルの円1つ分で62.8メートル。まっすぐな部分は青く、2本で100メートル" caption="半円2つで、直径20mの円1つ分">
      <L a={[l, top]} b={[l, bottom]} c={MUTED} dash="4 4" />
      <L a={[r, top]} b={[r, bottom]} c={MUTED} dash="4 4" />
      <path d={`M ${l} ${top} A ${R} ${R} 0 0 0 ${l} ${bottom}`} fill={RED_FILL} stroke={HOT} strokeWidth="4" />
      <path d={`M ${r} ${top} A ${R} ${R} 0 0 1 ${r} ${bottom}`} fill={RED_FILL} stroke={HOT} strokeWidth="4" />
      <L a={[l, top]} b={[r, top]} c={ACC} w={4} />
      <L a={[l, bottom]} b={[r, bottom]} c={ACC} w={4} />
      <T p={[180, top - 10]} s="50m" c={ACC} bold />
      <T p={[180, bottom + 20]} s="50m" c={ACC} bold />
      <T p={[l + 6, 79]} s="20m" anchor="start" />
      <T p={[r - 6, 79]} s="20m" anchor="end" />
      <Circle c={[180, 74]} r={R} fill={RED_FILL} stroke={HOT} dash="5 4" />
      <T p={[180, 71]} s="円1つ" c={HOT} bold size={13} />
      <T p={[180, 88]} s="62.8m" c={HOT} bold size={13} />
      <T p={[180, 168]} s="62.8＋50×2＝162.8m" c={HOT} bold size={15} />
      <T p={[180, 189]} s="（20mの点線は、走らない）" size={13} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_circumference_01_1>>": H1,
  "<<EGH_e5_circumference_01_2>>": H2,
  "<<EGH_e5_circumference_01_3>>": H3,
  "<<EGH_e5_circumference_01_4>>": H4,
  "<<EGH_e5_circumference_01_5>>": H5,
  "<<EGH_e5_circumference_01_6>>": H6,
  "<<EGH_e5_circumference_01_7>>": H7,
  "<<EGH_e5_circumference_01_8>>": H8,
  "<<EGH_e5_circumference_01_9>>": H9,
  "<<EGH_e5_circumference_01_10>>": H10,
};
