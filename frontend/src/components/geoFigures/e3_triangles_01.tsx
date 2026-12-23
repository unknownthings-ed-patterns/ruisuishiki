/**
 * 3年「三角形と角」：ヒント3の図 <<EGH_e3_triangles_01_n>>。
 * 形・置き方は問題の図 figuresElementary3Geo.tsx と同じ。辺の比・開きぐあいは値から計算する。
 * 赤＝見つけてほしい辺・角。図の字は3年までの漢字（辺は「へん」）。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, INK, L, MUTED, T, Tick, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { BLUE_FILL, COOL, Num, RED_FILL, WARM } from "./e1_shapes_01";

/** 等しい辺 a が2つ、下の辺 b の三角形。上の頂点が (cx, y)。u は 1cm の長さ。 */
function iso(cx: number, y: number, a: number, b: number, u: number): [Pt, Pt, Pt] {
  const h = Math.sqrt(a * a - (b * b) / 4) * u;
  return [[cx, y], [cx - (b / 2) * u, y + h], [cx + (b / 2) * u, y + h]];
}
/** 赤い辺（等しい印つき）。 */
const Red = ({ a, b, tick = true }: { a: Pt; b: Pt; tick?: boolean }) => (
  <g strokeLinecap="round">
    <L a={a} b={b} c={HOT} w={3.4} />
    {tick && <Tick a={a} b={b} c={HOT} />}
  </g>
);

/* ---------- step1・5：二等辺三角形 ---------- */

function H1() {
  const [A, B, C] = iso(150, 16, 9, 4, 15);
  const m = (A[1] + B[1]) / 2 + 5;
  return (
    <Fig h={208} label="等しいへんが 9cm、のこりのへんが 4cmの三角形。左と右の 9cmのへんが赤い。まわりの長さは 22cm" caption="9cmが 2つと、4cm" capSize={14}>
      <polygon points={poly(A, B, C)} fill={BLUE_FILL} />
      <L a={B} b={C} w={2.4} />
      <Red a={A} b={B} />
      <Red a={A} b={C} />
      <T p={[A[0] - 27, m]} s="9cm" c={HOT} size={16} bold anchor="end" />
      <T p={[A[0] + 27, m]} s="9cm" c={HOT} size={16} bold anchor="start" />
      <T p={[A[0], B[1] + 21]} s="4cm" size={16} />
      <T p={[270, 72]} s="まわりの長さ" />
      <T p={[270, 98]} s="22cm" c={HOT} size={19} bold />
    </Fig>
  );
}

function H5() {
  const [A, B, C] = iso(112, 16, 7, 6, 20);
  const m = (A[1] + B[1]) / 2 + 5;
  return (
    <Fig h={196} label="まわりの長さが 20cmの二等へん三角形。下のへんは 6cm。のこりの 14cmを 2つに分けて、赤いへんは 7cmずつ" caption="のこりの 14cmを、等しい 2つに" capSize={14}>
      <polygon points={poly(A, B, C)} fill={BLUE_FILL} />
      <L a={B} b={C} w={2.6} />
      <Red a={A} b={B} />
      <Red a={A} b={C} />
      <T p={[A[0] - 42, m]} s="7cm" c={HOT} size={16} bold anchor="end" />
      <T p={[A[0] + 42, m]} s="7cm" c={HOT} size={16} bold anchor="start" />
      <T p={[A[0], B[1] + 21]} s="6cm" size={16} />
      <T p={[274, 38]} s="まわり 20cm" size={15} />
      <T p={[274, 82]} s="20 － 6 ＝ 14" size={16} />
      <T p={[274, 110]} s="14 ÷ 2 ＝ 7" c={HOT} size={16} bold />
    </Fig>
  );
}

/* ---------- step2・3：正三角形 ---------- */

function H2() {
  const [A, B, C] = iso(140, 16, 7, 7, 19);
  const m = (A[1] + B[1]) / 2 + 5;
  return (
    <Fig h={190} label="1つのへんが 7cmの正三角形。3つのへんがみな赤く、7cm。まわりの長さは 21cm" caption="3つのへんが、みな 7cm" capSize={14}>
      <polygon points={poly(A, B, C)} fill={COOL} />
      <Red a={A} b={B} />
      <Red a={A} b={C} />
      <Red a={B} b={C} />
      <T p={[A[0] - 46, m]} s="7cm" c={HOT} size={16} bold anchor="end" />
      <T p={[A[0] + 46, m]} s="7cm" c={HOT} size={16} bold anchor="start" />
      <T p={[A[0], B[1] + 23]} s="7cm" c={HOT} size={16} bold />
      <T p={[292, 72]} s="まわりの長さ" />
      <T p={[292, 98]} s="21cm" c={HOT} size={19} bold />
    </Fig>
  );
}

function H3() {
  const u = 7.5, s = 12 * u, x = 180 - 1.5 * s, y = 158;
  const [A, B, C] = iso(180, 14, 12, 12, u);
  const m = (A[1] + B[1]) / 2 + 5;
  return (
    <Fig h={228} label="正三角形と、そのまわりをまっすぐにのばした 36cmの直線。直線は同じ長さの 3つに分かれ、1つが 12cm" caption="36cmを、同じ長さ 3つに分ける" capSize={14}>
      <polygon points={poly(A, B, C)} fill={COOL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Red a={A} b={B} tick={false} />
      <T p={[A[0] - 34, m]} s="12cm" c={HOT} size={17} bold anchor="end" />
      <path d={`M 180 ${B[1] + 8} v 14 m -5 -6 l 5 7 l 5 -7`} fill="none" stroke={MUTED} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <L a={[x, y]} b={[x + 3 * s, y]} w={2.6} />
      <L a={[x, y]} b={[x + s, y]} c={HOT} w={3.6} />
      {[0, 1, 2, 3].map((i) => (
        <L key={i} a={[x + i * s, y - 8]} b={[x + i * s, y + 8]} w={2} />
      ))}
      {[0, 1, 2].map((i) => (
        <T key={i} p={[x + (i + 0.5) * s, y - 10]} s="12cm" c={HOT} size={15} bold={i === 0} />
      ))}
      <path d={`M ${x} ${y + 13} v 6 H ${x + 3 * s} v -6`} fill="none" stroke={MUTED} strokeWidth="1.4" />
      <T p={[180, y + 37]} s="36cm" size={16} />
    </Fig>
  );
}

/* ---------- step4：直角とくらべる ---------- */

/** 問題の図 E3G_FIVE_ANGLES と同じ向き・開きぐあい（線の長さは同じ割合でちぢめる）。 */
const FIVE: { name: string; o: Pt; from: number; deg: number; a: number; b: number; p: Pt }[] = [
  { name: "ア", o: [22, 104], from: 8, deg: 50, a: 98, b: 98, p: [16, 124] },
  { name: "イ", o: [190, 98], from: 20, deg: 120, a: 38, b: 38, p: [190, 120] },
  { name: "ウ", o: [296, 104], from: 28, deg: 90, a: 59, b: 59, p: [296, 126] },
  { name: "エ", o: [92, 162], from: 218, deg: 108, a: 53, b: 59, p: [92, 154] },
  { name: "オ", o: [222, 214], from: -4, deg: 72, a: 90, b: 72, p: [208, 222] },
];

function H4() {
  return (
    <Fig h={254} label="アからオまでの 5つの角に、三角じょうぎの直角のかどを重ねた図。直角からはみ出したところが赤いのは、イとエ。ウはぴったり直角。アとオは直角より小さい" caption="青い直角からはみ出すのは、イとエ" capSize={14}>
      {FIVE.map((g) => {
        const s = 34;
        const p = pol(g.o, g.a, g.from), q = pol(g.o, g.b, g.from + g.deg);
        const r1 = pol(g.o, s, g.from), r2 = pol(g.o, s, g.from + 90);
        const w1 = pol(g.o, 30, g.from + 90), w2 = pol(g.o, 30, g.from + g.deg);
        const over = g.deg > 90;
        const k = 9;
        const m1 = pol(g.o, k, g.from), m2 = pol(g.o, k * Math.SQRT2, g.from + 45), m3 = pol(g.o, k, g.from + 90);
        return (
          <g key={g.name} strokeLinejoin="round" strokeLinecap="round">
            <polygon points={poly(g.o, r1, r2)} fill={COOL} stroke={ACC} strokeWidth="1.6" />
            <polyline points={poly(m1, m2, m3)} fill="none" stroke={ACC} strokeWidth="1.3" />
            {over && <path d={`M ${g.o.join(" ")} L ${w1.join(" ")} A 30 30 0 0 0 ${w2.join(" ")} Z`} fill={HOT} />}
            <polyline points={poly(p, g.o, q)} fill="none" stroke={INK} strokeWidth="2.2" />
            <T p={g.p} s={g.name} size={15} bold />
          </g>
        );
      })}
      <Num p={[158, 116]} n={1} />
      <Num p={[92, 130]} n={2} />
    </Fig>
  );
}

/* ---------- step6：円の中の正三角形 ---------- */

function H6() {
  const r = 90;
  const o: Pt = [180, 100];
  const i = pol(o, r, 240), w = pol(o, r, 300);
  return (
    <Fig h={234} label="中心をア、円のまわりの点をイとウとする三角形。アからイまでと、アからウまでは半けいで 6cm、赤い。イからウまでも 6cm" caption="半けい 2つも、イとウの間も 6cm" capSize={14}>
      <circle cx={o[0]} cy={o[1]} r={r} fill={BLUE_FILL} stroke={INK} strokeWidth="1.8" />
      <polygon points={poly(o, i, w)} fill={WARM} />
      <L a={i} b={w} w={2.6} />
      <Red a={o} b={i} />
      <Red a={o} b={w} />
      <Dot p={o} />
      <Dot p={i} />
      <Dot p={w} />
      <T p={[o[0], o[1] - 11]} s="ア" size={16} />
      <T p={[i[0] - 12, i[1] + 16]} s="イ" size={16} />
      <T p={[w[0] + 12, w[1] + 16]} s="ウ" size={16} />
      <T p={[o[0] - 34, o[1] + 38]} s="6cm" c={HOT} size={16} bold anchor="end" />
      <T p={[o[0] + 34, o[1] + 38]} s="6cm" c={HOT} size={16} bold anchor="start" />
      <T p={[o[0], i[1] - 8]} s="6cm" size={16} />
    </Fig>
  );
}

/* ---------- step7：開いたところ ---------- */

function H7() {
  const u = 24, x = 180, y0 = 14, H = 5.6 * u, W = 5 * u;
  const top: Pt = [x, y0 + 0.9 * u], R: Pt = [x + 3 * u, y0 + H], Lf: Pt = [x - 3 * u, y0 + H];
  const a = (Math.atan2(R[1] - top[1], 3 * u) * 180) / Math.PI;
  return (
    <Fig h={230} label="紙を開いた図。おり目の右に、もとの形。左に、同じ形が赤くうつっている。下のへんは、おり目から左に 3cm、右に 3cm。左の角と右の角も等しい" caption="おり目の左にも、同じ形が開く" capSize={14}>
      <rect x={x - W} y={y0} width={2 * W} height={H} fill="none" stroke={MUTED} strokeWidth="1.4" />
      <polygon points={poly(top, [x, y0 + H], R)} fill={BLUE_FILL} />
      <polygon points={poly(top, [x, y0 + H], Lf)} fill={RED_FILL} />
      <L a={[x, y0]} b={[x, y0 + H]} c={ACC} w={2} dash="6 4" />
      <L a={[x, y0 + H]} b={R} w={3} />
      <L a={[x, y0 + H]} b={Lf} c={HOT} w={3.4} />
      <L a={top} b={R} w={2.4} />
      <L a={top} b={Lf} c={HOT} w={2.8} />
      <Arc o={R} r={20} a1={180 - a} a2={180} w={2} />
      <Arc o={Lf} r={20} a1={0} a2={a} c={HOT} w={2} />
      <T p={[x + 8, y0 + 16]} s="おり目" c={ACC} anchor="start" />
      <T p={[x + 1.5 * u, y0 + H + 19]} s="3cm" size={15} />
      <T p={[x - 1.5 * u, y0 + H + 19]} s="3cm" c={HOT} size={15} bold />
      <path d={`M ${Lf[0]} ${y0 + H + 24} v 6 H ${R[0]} v -6`} fill="none" stroke={HOT} strokeWidth="1.5" />
      <T p={[x, y0 + H + 47]} s="6cm" c={HOT} size={17} bold />
    </Fig>
  );
}

/* ---------- step8：色板のだん ---------- */

function H8() {
  const s = 52, h = (s * Math.sqrt(3)) / 2, cx = 128, y = 12;
  const at = (row: number, k: number): Pt => [cx + (k - row / 2) * s, y + row * h];
  const tiles: { q: Pt[]; down: boolean; n: number }[] = [];
  let n = 0;
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k <= row; k++) {
      n += 1;
      tiles.push({ q: [at(row, k), at(row + 1, k), at(row + 1, k + 1)], down: false, n });
      if (k < row) {
        n += 1;
        tiles.push({ q: [at(row, k), at(row, k + 1), at(row + 1, k + 1)], down: true, n });
      }
    }
  }
  return (
    <Fig h={208} label="1つのへんが 6cmの大きい正三角形に、2cmの色板をしきつめた図。上のだんから 1まい、3まい、5まい。さかさむきの色板 3まいが赤い" caption="さかさむきの赤い色板も数える" capSize={14}>
      {tiles.map((t) => (
        <polygon key={t.n} points={poly(...t.q)} fill={t.down ? RED_FILL : COOL} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      ))}
      {tiles.map((t) => (
        <T key={t.n} p={[(t.q[0][0] + t.q[1][0] + t.q[2][0]) / 3, (t.q[0][1] + t.q[1][1] + t.q[2][1]) / 3 + 5]} s={`${t.n}`} c={t.down ? HOT : INK} bold size={15} />
      ))}
      {[1, 3, 5].map((k, i) => (
        <T key={k} p={[262, y + (i + 0.5) * h + 6]} s={`${k}まい`} size={16} anchor="start" />
      ))}
      {[0, 1, 2].map((k) => (
        <T key={k} p={[cx + (k - 1) * s, y + 3 * h + 20]} s="2cm" />
      ))}
    </Fig>
  );
}

/* ---------- step9：3本の組 ---------- */

function H9() {
  const u = 12, base = 92;
  const y = (a: number, b: number) => base - Math.sqrt(a * a - (b * b) / 4) * u;
  const t1 = iso(62, y(4, 6), 4, 6, u), t2 = iso(176, y(6, 4), 6, 4, u), t3 = iso(296, y(6, 6), 6, 6, u);
  const side = (q: [Pt, Pt, Pt], s: string, c: string, d: number, bold: boolean) => (
    <g>
      <T p={[(q[0][0] + q[1][0]) / 2 - d, (q[0][1] + q[1][1]) / 2]} s={s} c={c} anchor="end" bold={bold} />
      <T p={[(q[0][0] + q[2][0]) / 2 + d, (q[0][1] + q[2][1]) / 2]} s={s} c={c} anchor="start" bold={bold} />
    </g>
  );
  return (
    <Fig h={176} label="3つの三角形。4cm、4cm、6cmの三角形と、4cm、6cm、6cmの三角形は、等しい 2つのへんが赤く、1と 2の数字。6cmが 3つの三角形は正三角形" caption="等しいへんが 2つだけの組をさがす" capSize={14}>
      {[t1, t2].map((q, i) => (
        <g key={i}>
          <polygon points={poly(...q)} fill={BLUE_FILL} />
          <L a={q[1]} b={q[2]} w={2.4} />
          <Red a={q[0]} b={q[1]} tick={false} />
          <Red a={q[0]} b={q[2]} tick={false} />
          <Num p={[q[0][0], 129]} n={i + 1} />
        </g>
      ))}
      <polygon points={poly(...t3)} fill="none" stroke={MUTED} strokeWidth="2.4" strokeLinejoin="round" />
      {side(t1, "4cm", HOT, 6, true)}
      {side(t2, "6cm", HOT, 8, true)}
      {side(t3, "6cm", INK, 7, false)}
      <T p={[62, base + 19]} s="6cm" />
      <T p={[176, base + 19]} s="4cm" />
      <T p={[296, base + 19]} s="6cm" />
      <T p={[296, 134]} s="正三角形" />
    </Fig>
  );
}

/* ---------- step10：外がわの へん ---------- */

function H10() {
  const s = 100, x = 130, y = 14 + (s * Math.sqrt(3)) / 2;
  const top: Pt = [180, 14];
  const A: Pt = [x, y], B: Pt = [x + s, y], C: Pt = [x + s, y + s], D: Pt = [x, y + s];
  const m = (14 + y) / 2;
  return (
    <Fig h={254} label="正方形の上に正三角形をくっつけた、家のような形。外がわの 5つのへんが赤く、1から 5までの数字。どれも 8cm。くっついたへんは点線" caption="外がわのへんは 5つ。8 × 5 ＝ 40cm" capSize={14}>
      <polygon points={poly(A, B, C, D)} fill={WARM} />
      <polygon points={poly(top, A, B)} fill={COOL} />
      <L a={A} b={B} c={MUTED} w={2} dash="5 4" />
      <polygon points={poly(top, B, C, D, A)} fill="none" stroke={HOT} strokeWidth="3.6" strokeLinejoin="round" />
      <Num p={[x - 18, y + s / 2]} n={1} />
      <Num p={[180, y + s + 17]} n={2} />
      <Num p={[x + s + 18, y + s / 2]} n={3} />
      <Num p={[x + s * 0.75 + 17, m - 8]} n={4} />
      <Num p={[x + s * 0.25 - 17, m - 8]} n={5} />
      <T p={[x + 9, y + s / 2 + 5]} s="8cm" anchor="start" />
      <T p={[180, y + s - 9]} s="8cm" />
      <T p={[180, y + 21]} s="内がわ" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e3_triangles_01_1>>": H1,
  "<<EGH_e3_triangles_01_2>>": H2,
  "<<EGH_e3_triangles_01_3>>": H3,
  "<<EGH_e3_triangles_01_4>>": H4,
  "<<EGH_e3_triangles_01_5>>": H5,
  "<<EGH_e3_triangles_01_6>>": H6,
  "<<EGH_e3_triangles_01_7>>": H7,
  "<<EGH_e3_triangles_01_8>>": H8,
  "<<EGH_e3_triangles_01_9>>": H9,
  "<<EGH_e3_triangles_01_10>>": H10,
};
