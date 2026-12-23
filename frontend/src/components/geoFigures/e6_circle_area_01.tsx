/**
 * 6年「円の面積」のヒント3の図 <<EGH_e6_circle_area_01_n>>。
 * 問題の図（figuresElementary6Geo.tsx）と同じ形・置き方を土台に、「半径を1辺とする正方形」と、切ってならべた形を赤でかき足す。
 * 長さは、1つの図の中で同じ縮め方にそろえて計算する。円周率は 3.14。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 26%, transparent)";
const DASH = "5 4";
const Circle = ({ o, r, c = INK, fill = "none", w = 1.6, dash }: { o: Pt; r: number; c?: string; fill?: string; w?: number; dash?: string }) => (
  <circle cx={o[0]} cy={o[1]} r={r} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} />
);
const Rect = ({ p, w, h, c = INK, fill = "none", sw = 1.6, dash }: { p: Pt; w: number; h: number; c?: string; fill?: string; sw?: number; dash?: string }) => (
  <rect x={p[0]} y={p[1]} width={w} height={h} fill={fill} stroke={c} strokeWidth={sw} strokeDasharray={dash} />
);
/** 式の答えの行。 */
const Ans = ({ y, s }: { y: number; s: string }) => <T p={[180, y]} s={s} c={HOT} bold size={16} />;

/* step1：外側の正方形は、1辺が半径 10cm の正方形 4つ分。 */
function H1() {
  const r = 80, O: Pt = [180, 92];
  return (
    <Fig h={248} capSize={14} label="半径10センチの円と、外側にぴったり付く1辺20センチの正方形。円の中心を通るたてと横の赤い直線で、1辺10センチの正方形4つに分かれている" caption="1辺が半径の正方形が、4つ分">
      <Rect p={[O[0], O[1] - r]} w={r} h={r} c="none" fill={HOTFILL} />
      <Circle o={O} r={r} />
      <Rect p={[O[0] - r, O[1] - r]} w={2 * r} h={2 * r} c={ACC} sw={2} />
      <L a={[O[0] - r, O[1]]} b={[O[0] + r, O[1]]} c={HOT} w={2.2} />
      <L a={[O[0], O[1] - r]} b={[O[0], O[1] + r]} c={HOT} w={2.2} />
      <Dot p={O} c={HOT} />
      {([[-1, -1], [1, -1], [-1, 1], [1, 1]] as const).map(([x, y]) => (
        <T key={`${x}${y}`} p={[O[0] + x * 38, O[1] + y * 36 + 5]} s="100cm²" c={x > 0 && y < 0 ? HOT : INK} />
      ))}
      <T p={[O[0] + r + 8, O[1] - r / 2 + 5]} s="10cm" c={HOT} anchor="start" />
      <T p={[O[0] + r + 8, O[1] + r / 2 + 5]} s="10cm" c={HOT} anchor="start" />
      <Dim a={[O[0] - r, O[1] + r + 12]} b={[O[0] + r, O[1] + r + 12]} />
      <T p={[O[0], O[1] + r + 30]} s="20cm" />
      <Ans y={222} s="100 × 4 = 400cm²" />
    </Fig>
  );
}

/* step2：内側の正方形は、直角をはさむ辺が 10cm の三角形 4つ分。 */
function H2() {
  const r = 86, O: Pt = [140, 96];
  const V = [90, 0, 270, 180].map((a) => pol(O, r, a));
  return (
    <Fig h={234} capSize={14} label="半径10センチの円と、内側にぴったり入る正方形。2本の対角線で、直角をはさむ辺がどちらも10センチの直角三角形4つに分かれている。1つは50平方センチメートル" caption="直角三角形が 4つ分。円はこれより大きい">
      <polygon points={poly(O, V[0], V[1])} fill={HOTFILL} />
      <Circle o={O} r={r} />
      <polygon points={poly(...V)} fill="none" stroke={ACC} strokeWidth="2" />
      <L a={V[3]} b={V[1]} c={HOT} w={2.2} />
      <L a={V[0]} b={V[2]} c={HOT} w={2.2} />
      <Sq v={O} p={V[1]} q={V[0]} c={HOT} />
      <Dot p={O} c={HOT} />
      {([[-1, -1], [1, -1], [-1, 1], [1, 1]] as const).map(([x, y]) => (
        <T key={`${x}${y}`} p={[O[0] + x * 28, O[1] + y * 25 + 5]} s="50cm²" size={13} c={x > 0 && y < 0 ? HOT : INK} />
      ))}
      <T p={[O[0] + r + 10, O[1] - 4]} s="対角線は 20cm" anchor="start" />
      <T p={[O[0] + r + 10, O[1] + 18]} s="半分は 10cm" anchor="start" c={HOT} />
      <Ans y={207} s="10 × 10 ÷ 2 × 4 = 200cm²" />
    </Fig>
  );
}

/* step3：16等分した円と、たがいちがいにならべた形。上の辺＝円周の上半分。 */
function H3() {
  const n = 16, r = 52, O: Pt = [62, 92];
  const half = Math.PI / n;
  const c = 2 * r * Math.sin(half), hgt = r * Math.cos(half);
  const x0 = 172, top = O[1] - hgt / 2, bot = O[1] + hgt / 2;
  const ks = Array.from({ length: n / 2 }, (_, k) => k);
  const slice = (p: Pt, q: Pt, s: Pt, sweep: 0 | 1) => `M ${p.join(" ")} L ${q.join(" ")} A ${r} ${r} 0 0 ${sweep} ${s.join(" ")} Z`;
  const edge = (q: Pt, s: Pt, sweep: 0 | 1) => `M ${q.join(" ")} A ${r} ${r} 0 0 ${sweep} ${s.join(" ")}`;
  return (
    <Fig h={214} capSize={14} label="16等分した円の上半分と下半分を、たがいちがいにならべた形。円周の上半分は上の辺に、下半分は下の辺にならぶ。上の辺の長さは円周の半分で31.4センチ、たては半径の10センチ" caption="円周は、上の辺と下の辺に 半分ずつ">
      {Array.from({ length: n }, (_, k) => (
        <path key={k} d={slice(O, pol(O, r, 180 - (360 * k) / n), pol(O, r, 180 - (360 * (k + 1)) / n), 1)} fill={k < n / 2 ? HOTFILL : FILL} stroke={MUTED} strokeWidth="0.9" />
      ))}
      <Arc o={O} r={r} a1={0} a2={180} c={HOT} w={4} />
      <Arc o={O} r={r} a1={180} a2={360} c={ACC} w={4} />
      <T p={[O[0], 28]} s="円周 62.8cm" />
      <L a={[124, O[1]]} b={[144, O[1]]} c={MUTED} w={1.8} />
      <path d={`M 138 ${O[1] - 5} L 145 ${O[1]} L 138 ${O[1] + 5}`} fill="none" stroke={MUTED} strokeWidth="1.8" />
      {ks.map((k) => {
        const x = x0 + k * c;
        const up: [Pt, Pt, Pt] = [[x + c / 2, bot], [x, top], [x + c, top]];
        const dn: [Pt, Pt, Pt] = [[x + c, top], [x + 1.5 * c, bot], [x + c / 2, bot]];
        return (
          <g key={k}>
            <path d={slice(...up, 1)} fill={HOTFILL} stroke={MUTED} strokeWidth="0.9" />
            <path d={slice(...dn, 1)} fill={FILL} stroke={MUTED} strokeWidth="0.9" />
            <path d={edge(up[1], up[2], 1)} fill="none" stroke={HOT} strokeWidth="4" />
            <path d={edge(dn[1], dn[2], 1)} fill="none" stroke={ACC} strokeWidth="4" />
          </g>
        );
      })}
      <T p={[x0 + 4 * c, top - 31]} s="円周の半分" c={HOT} />
      <T p={[x0 + 4 * c, top - 12]} s="31.4cm" c={HOT} bold size={16} />
      <T p={[x0 + 4 * c + 6, bot + 23]} s="もう半分 31.4cm" c={ACC} />
      <T p={[x0 - 2, O[1] + 24]} s="10cm" anchor="end" size={13} />
      <Ans y={184} s="62.8 ÷ 2 = 31.4cm" />
    </Fig>
  );
}

/* step4：ならべかえた長方形（たて 6cm・横 6×3.14cm）を、半径を1辺とする正方形でくぎる。 */
function H4() {
  const u = 9.6, r = 6 * u, O: Pt = [70, 76];
  const x = 156, y = O[1] - r / 2, w = 6 * 3.14 * u;
  return (
    <Fig h={208} capSize={14} label="半径6センチの円と、ならべかえた長方形。長方形のたては半径の6センチ、横は半径かける3.14で18.84センチ。長方形は、1辺6センチの赤い正方形3つ分と、少し" caption="円は、半径の正方形の 3.14こ分">
      <Rect p={[O[0], O[1] - r]} w={r} h={r} c={HOT} fill={HOTFILL} sw={2} />
      <Circle o={O} r={r} />
      <Dot p={O} c={HOT} />
      <T p={[O[0] + r / 2, O[1] + 18]} s="6cm" c={HOT} />
      <Rect p={[x, y]} w={w} h={r} fill={FILL} />
      <Rect p={[x, y]} w={r} h={r} c={HOT} fill={HOTFILL} sw={2} />
      {[2, 3].map((k) => <L key={k} a={[x + k * r, y]} b={[x + k * r, y + r]} c={HOT} w={2} />)}
      {[0, 1, 2].map((k) => <T key={k} p={[x + (k + 0.5) * r, y + r / 2 + 5]} s="36cm²" c={k === 0 ? HOT : INK} />)}
      <T p={[x + w / 2, y - 11]} s="6 × 3.14 = 18.84cm" />
      <T p={[x + w / 2, y + r + 21]} s="たて 6cm の長方形" size={13} />
      <Ans y={172} s="6 × 6 × 3.14 = 113.04cm²" />
    </Fig>
  );
}

/* step5：直径 8cm の円。半径 4cm の正方形と、外側の正方形。 */
function H5() {
  const r = 76, O: Pt = [180, 88];
  return (
    <Fig h={244} capSize={14} label="直径8センチの円と、外側にぴったり付く正方形。半径の4センチを1辺とする赤い正方形は、16平方センチメートル" caption="まず半径。8 ÷ 2 = 4cm">
      <Rect p={[O[0] - r, O[1] - r]} w={2 * r} h={2 * r} c={MUTED} sw={1.2} dash={DASH} />
      <Circle o={O} r={r} fill={FILL} />
      <Rect p={[O[0], O[1] - r]} w={r} h={r} c={HOT} fill={HOTFILL} sw={2.2} />
      <L a={[O[0] - r, O[1]]} b={O} w={1.8} />
      <Dot p={O} c={HOT} />
      <T p={[O[0] + r / 2, O[1] - r / 2 + 5]} s="16cm²" c={HOT} />
      <T p={[O[0] + r / 2, O[1] + 18]} s="4cm" c={HOT} bold />
      <Dim a={[O[0] - r, O[1] + r + 12]} b={[O[0] + r, O[1] + r + 12]} />
      <T p={[O[0], O[1] + r + 30]} s="直径 8cm" />
      <Ans y={218} s="4 × 4 × 3.14 = 50.24cm²" />
    </Fig>
  );
}

/* step6：面積からもどす。半径×半径＝赤い正方形の面積。 */
function H6() {
  const r = 78, O: Pt = [180, 92];
  return (
    <Fig h={240} capSize={14} label="面積が78.5平方センチメートルの円と、半径を1辺とする赤い正方形。正方形の面積は25平方センチメートルで、1辺は5センチ" caption="円の面積は、赤い正方形の 3.14倍">
      <Circle o={O} r={r} fill={FILL} />
      <Rect p={[O[0], O[1] - r]} w={r} h={r} c={HOT} fill={HOTFILL} sw={2.2} />
      <Dot p={O} c={HOT} />
      <T p={[O[0] + r / 2, O[1] - r / 2 + 5]} s="25cm²" c={HOT} />
      <T p={[O[0] + r / 2, O[1] + 20]} s="5cm" c={HOT} bold size={16} />
      <T p={[O[0] + r + 8, O[1] - r / 2 + 5]} s="5cm" c={HOT} anchor="start" />
      <T p={[O[0], O[1] + 50]} s="円は 78.5cm²" />
      <T p={[180, 192]} s="78.5 ÷ 3.14 = 25" />
      <Ans y={213} s="5 × 5 = 25 → 半径 5cm" />
    </Fig>
  );
}

/* step7：外側の正方形どうし。大きい正方形は、小さい正方形 4つ分。 */
function H7() {
  const u = 3.8, base = 166;
  const R = 20 * u, r = 10 * u;
  const A: Pt = [100, base - R], B: Pt = [282, base - r];
  return (
    <Fig h={242} capSize={14} label="直径40センチと20センチのピザと、外側にぴったり付く正方形。大きい正方形は、赤い直線で、小さい正方形と同じ大きさの4つに分かれている" caption="正方形が 4つ分だから、円も 4まい分">
      <Rect p={[A[0], A[1] - R]} w={R} h={R} c="none" fill={HOTFILL} />
      <Rect p={[B[0] - r, B[1] - r]} w={2 * r} h={2 * r} c={HOT} fill={HOTFILL} sw={2} />
      <Circle o={A} r={R} />
      <Circle o={B} r={r} />
      <Rect p={[A[0] - R, A[1] - R]} w={2 * R} h={2 * R} c={HOT} sw={2} />
      <L a={[A[0] - R, A[1]]} b={[A[0] + R, A[1]]} c={HOT} w={2} />
      <L a={[A[0], A[1] - R]} b={[A[0], A[1] + R]} c={HOT} w={2} />
      {[-1, 1].flatMap((x) => [-1, 1].map((y) => (
        <T key={`${x}${y}`} p={[A[0] + (x * R) / 2, A[1] + (y * R) / 2 + 5]} s={`${(y + 1) + (x + 3) / 2}`} c={HOT} bold size={16} />
      )))}
      <T p={[B[0], B[1] + 6]} s="1" c={HOT} bold size={16} />
      <T p={[A[0], base + 20]} s="直径 40cm" />
      <T p={[B[0], base + 20]} s="直径 20cm" />
      <Ans y={213} s="2 × 2 = 4まい分" />
    </Fig>
  );
}

/* step8：半径 7cm の円から、半径 3cm の円をひく。 */
function H8() {
  const u = 11.5, O: Pt = [180, 90];
  const R = 7 * u, r = 3 * u;
  const ring = (k: number) => `M ${O[0] - k} ${O[1]} a ${k} ${k} 0 1 0 ${2 * k} 0 a ${k} ${k} 0 1 0 ${-2 * k} 0 Z`;
  return (
    <Fig h={240} capSize={14} label="半径7センチの円から、同じ中心の半径3センチの円をくりぬいた輪の形。輪の形が赤い" caption="輪は、大きい円から小さい円をひいた形">
      <path d={`${ring(R)} ${ring(r)}`} fill={HOTFILL} fillRule="evenodd" stroke={HOT} strokeWidth="2" />
      <L a={O} b={pol(O, r, 0)} w={1.8} />
      <L a={O} b={pol(O, R, 125)} w={1.8} />
      <Dot p={O} />
      <T p={[O[0] + 10, O[1] + 19]} s="3cm" size={13} />
      <T p={[O[0] - 20, O[1] - 53]} s="7cm" anchor="start" />
      <T p={[O[0] + 6, O[1] + 62]} s="輪の形" c={HOT} />
      <T p={[180, 192]} s="7 × 7 × 3.14 − 3 × 3 × 3.14" />
      <Ans y={213} s="= 40 × 3.14 = 125.6cm²" />
    </Fig>
  );
}

const S = 150;
/** 1辺 10cm の正方形 ABCD の左上の点（step9・10 で同じ置き方）。 */
const P0: Pt = [105, 12];

/* step9：正方形から、円の 1/4 をひいた残り。 */
function H9() {
  const [x, y] = P0;
  return (
    <Fig h={246} capSize={14} label="1辺10センチの正方形から、左下の頂点を中心にした半径10センチの円の4分の1を切り取った図。円の4分の1は78.5平方センチメートル、残った赤いところは21.5平方センチメートル" caption="残り = 正方形 − 円の 4分の1">
      <path d={`M ${x} ${y} A ${S} ${S} 0 0 1 ${x + S} ${y + S} L ${x} ${y + S} Z`} fill={FILL} />
      <path d={`M ${x} ${y} A ${S} ${S} 0 0 1 ${x + S} ${y + S} L ${x + S} ${y} Z`} fill={HOTFILL} stroke={HOT} strokeWidth="2.2" />
      <Rect p={P0} w={S} h={S} />
      <Dot p={[x, y + S]} />
      <T p={[x + S / 2 - 16, y + S / 2 + 14]} s="円の 4分の1" />
      <T p={[x + S / 2 - 16, y + S / 2 + 34]} s="78.5cm²" />
      <T p={[x + S - 36, y + 21]} s="21.5cm²" c={HOT} bold />
      <T p={[x - 9, y + S / 2 + 5]} s="10cm" anchor="end" />
      <T p={[x + S / 2, y + S + 20]} s="10cm" />
      <Ans y={214} s="100 − 78.5 = 21.5cm²" />
    </Fig>
  );
}

/* step10：円の 1/4 が 2つ。重なりが葉の形。 */
function H10() {
  const [x, y] = P0;
  const s = S;
  return (
    <Fig h={262} capSize={14} label="1辺10センチの正方形ABCDと、頂点BとDを中心にした円の4分の1が2つ。重なった葉の形が赤く、57平方センチメートル。葉の形の両側に、21.5平方センチメートルの形が1つずつある" caption="重なりの葉の形だけ、2回数えている">
      <path d={`M ${x} ${y} A ${s} ${s} 0 0 1 ${x + s} ${y + s} A ${s} ${s} 0 0 1 ${x} ${y} Z`} fill={HOTFILL} />
      <path d={`M ${x} ${y} A ${s} ${s} 0 0 1 ${x + s} ${y + s} A ${s} ${s} 0 0 1 ${x} ${y} Z`} fill="none" stroke={HOT} strokeWidth="2.4" />
      <Rect p={P0} w={s} h={s} />
      <Dot p={[x, y + s]} />
      <Dot p={[x + s, y]} />
      <T p={[x + s / 2, y + s / 2 + 6]} s="57cm²" c={HOT} bold size={17} />
      <T p={[x + s - 34, y + 23]} s="21.5cm²" size={13} />
      <T p={[x + 34, y + s - 13]} s="21.5cm²" size={13} />
      <T p={[x - 11, y + 8]} s="A" />
      <T p={[x - 11, y + s + 4]} s="B" />
      <T p={[x + s + 11, y + s + 4]} s="C" />
      <T p={[x + s + 11, y + 8]} s="D" />
      <T p={[x - 9, y + s / 2 + 5]} s="10cm" anchor="end" />
      <T p={[x + s / 2, y + s + 19]} s="10cm" />
      <T p={[180, 210]} s="円の 4分の1 は、1つ 78.5cm²" />
      <Ans y={232} s="78.5 × 2 − 100 = 57cm²" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e6_circle_area_01_1>>": H1,
  "<<EGH_e6_circle_area_01_2>>": H2,
  "<<EGH_e6_circle_area_01_3>>": H3,
  "<<EGH_e6_circle_area_01_4>>": H4,
  "<<EGH_e6_circle_area_01_5>>": H5,
  "<<EGH_e6_circle_area_01_6>>": H6,
  "<<EGH_e6_circle_area_01_7>>": H7,
  "<<EGH_e6_circle_area_01_8>>": H8,
  "<<EGH_e6_circle_area_01_9>>": H9,
  "<<EGH_e6_circle_area_01_10>>": H10,
};
