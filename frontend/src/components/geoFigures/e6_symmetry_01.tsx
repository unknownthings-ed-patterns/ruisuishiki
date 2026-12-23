/**
 * 6年「対称な図形」のヒント3の図 <<EGH_e6_symmetry_01_n>>。
 * 問題の図（figuresElementary6Geo.tsx）と同じ形・向き・色の役わりを土台に、折り目（じく）・中心・重なる相手を赤でかき足す。
 * 「称」「軸」は配当外なので、図の中では「じく」とひらがなで書く。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, Tick, pol, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 26%, transparent)";
const DASH = "6 4";
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** 中心 c のまわりに 180° 回した点。 */
const turn = (c: Pt, p: Pt): Pt => [2 * c[0] - p[0], 2 * c[1] - p[1]];
/** たての直線 x = cx で折り返した点。 */
const flip = (cx: number, p: Pt): Pt => [2 * cx - p[0], p[1]];
/** 正 n 角形。はじめの頂点の角度は start（右が 0°、反時計回り）。 */
const regular = (c: Pt, r: number, n: number, start = 90): Pt[] => Array.from({ length: n }, (_, k) => pol(c, r, start - (360 * k) / n));
/** 平行四辺形（中心 c・底辺 b・高さ h・上の辺のずれ s）。左下から反時計回り。 */
const para = (c: Pt, b: number, h: number, s: number): Pt[] => [
  [c[0] - (b + s) / 2, c[1] + h / 2],
  [c[0] + (b - s) / 2, c[1] + h / 2],
  [c[0] + (b + s) / 2, c[1] - h / 2],
  [c[0] - (b - s) / 2, c[1] - h / 2],
];
const Shape = ({ ps, fill = FILL, c = INK, dash, w = 1.5 }: { ps: Pt[]; fill?: string; c?: string; dash?: string; w?: number }) => (
  <polygon points={poly(...ps)} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" />
);
/** 時計回りの矢印（角 a1 から a2 へ。a1 > a2）。 */
function TurnArrow({ o, r, a1, a2 }: { o: Pt; r: number; a1: number; a2: number }) {
  const e = pol(o, r, a2);
  return (
    <g>
      <Arc o={o} r={r} a1={a2} a2={a1} c={HOT} w={2} />
      <Head from={[e[0] - Math.sin(rad(a2)), e[1] - Math.cos(rad(a2))]} to={[e[0] + 3 * Math.sin(rad(a2)), e[1] + 3 * Math.cos(rad(a2))]} c={HOT} s={10} />
    </g>
  );
}

/* step1：6つの図形に折り目をかく。折れない2つは、折ったときのはみ出しを点線で。 */
function H1() {
  const xs = [62, 180, 298];
  const y1 = 56, y2 = 182;
  const heart = (x: number, y: number) =>
    `M ${x} ${y + 38} C ${x - 14} ${y + 22} ${x - 42} ${y + 6} ${x - 42} ${y - 14} C ${x - 42} ${y - 38} ${x - 10} ${y - 42} ${x} ${y - 18} C ${x + 10} ${y - 42} ${x + 42} ${y - 38} ${x + 42} ${y - 14} C ${x + 42} ${y + 6} ${x + 14} ${y + 22} ${x} ${y + 38} Z`;
  const wing = (d: number): Pt[] => [[xs[2], y2], pol([xs[2], y2], 42, d), pol([xs[2], y2], 42 / Math.SQRT2, d - 45)];
  const wings = [90, 0, 270, 180].map(wing);
  const pg = para([xs[1], y1], 72, 52, 28);
  const axis = (c: Pt, r: number, a: number) => <L key={a} a={pol(c, r, a)} b={pol(c, r, a + 180)} c={HOT} w={1.8} dash={DASH} />;
  const names: [number, number, string, boolean][] = [
    [xs[0], y1 + 62, "ア 重なる", true], [xs[1], y1 + 62, "イ はみ出す", false], [xs[2], y1 + 62, "ウ 重なる", true],
    [xs[0], y2 + 64, "エ 重なる", true], [xs[1], y2 + 64, "オ 重なる", true], [xs[2], y2 + 64, "カ はみ出す", false],
  ];
  return (
    <Fig h={282} capSize={14} label="ア〜カの6つの図形。ア、ウ、エ、オには、折ってぴったり重なる折り目が赤い点線でかいてある。イとカには、まん中で折ったときの形が点線でかいてあり、はみ出している" caption="赤い折り目がかけるのは 4つ">
      <Shape ps={[[xs[0], y1 - 40], [xs[0] + 30, y1 + 38], [xs[0] - 30, y1 + 38]]} />
      <L a={[xs[0], y1 - 48]} b={[xs[0], y1 + 45]} c={HOT} w={1.8} dash={DASH} />
      <Shape ps={pg} />
      <Shape ps={pg.map((p) => flip(xs[1], p))} fill="none" c={MUTED} dash="4 3" w={1.3} />
      <Shape ps={regular([xs[2], y1], 46, 4, 45)} />
      {[0, 90].map((a) => axis([xs[2], y1], 42, a))}
      {[45, 135].map((a) => axis([xs[2], y1], 53, a))}
      <path d={heart(xs[0], y2)} fill={FILL} stroke={INK} strokeWidth="1.5" />
      <L a={[xs[0], y2 - 34]} b={[xs[0], y2 + 46]} c={HOT} w={1.8} dash={DASH} />
      <circle cx={xs[1]} cy={y2} r={38} fill={FILL} stroke={INK} strokeWidth="1.5" />
      {[90, 30, 150].map((a) => axis([xs[1], y2], 46, a))}
      {wings.map((w, k) => <Shape key={k} ps={w} />)}
      {wings.map((w, k) => <Shape key={k} ps={w.map((p) => flip(xs[2], p))} fill="none" c={MUTED} dash="4 3" w={1.3} />)}
      {names.map(([x, y, s, ok]) => <T key={s} p={[x, y]} s={s} c={ok ? HOT : INK} bold={ok} />)}
    </Fig>
  );
}

/* step2：長方形の折り目2本と、対角線で折ったとき。 */
function H2() {
  const w = 126, h = 78, y = 40;
  const l = 20, r = 212;
  const A: Pt = [r, y], B: Pt = [r, y + h], C: Pt = [r + w, y + h], D: Pt = [r + w, y];
  // B を対角線 AC で折り返した点
  const t = ((B[0] - A[0]) * w + (B[1] - A[1]) * h) / (w * w + h * h);
  const f: Pt = [A[0] + t * w, A[1] + t * h];
  const B2 = turn(f, B);
  return (
    <Fig h={182} capSize={14} label="左の長方形には、たてのまん中と横のまん中を通る折り目が2本、赤い点線でかいてある。右の長方形は対角線で折ったところで、折った三角形が長方形からはみ出している" caption="じくは 2本。対角線は、じくではない">
      <Shape ps={[[l, y], [l, y + h], [l + w, y + h], [l + w, y]]} />
      <L a={[l + w / 2, y - 12]} b={[l + w / 2, y + h + 12]} c={HOT} w={2.2} dash={DASH} />
      <L a={[l - 12, y + h / 2]} b={[l + w + 12, y + h / 2]} c={HOT} w={2.2} dash={DASH} />
      <Shape ps={[A, C, D]} />
      <Shape ps={[A, B, C]} fill="none" c={MUTED} />
      <L a={A} b={C} w={1.8} />
      <Shape ps={[A, B2, C]} fill="none" c={MUTED} dash="4 3" w={1.6} />
      <T p={[l + w / 2, y + h + 31]} s="ぴったり重なる" c={HOT} bold />
      <T p={[r + w / 2, y + h + 31]} s="はみ出す" />
    </Fig>
  );
}

/* step3：じくから両側へ 6.5cm ずつ。 */
function H3() {
  const u = 17, x = 180, y = 78;
  const A: Pt = [x - 6.5 * u, y], B: Pt = [x + 6.5 * u, y], M: Pt = [x, y];
  return (
    <Fig h={214} capSize={14} label="じくで折ると重なる図形。点Aからじくまでと、じくから点Bまでは、どちらも6.5センチ。点Aと点Bを結ぶ直線は、じくと垂直に交わり、長さは13センチ" caption="A と B は、じくから同じ長さ">
      <Shape ps={[[x, 26], B, [x + 48, 142], [x - 48, 142], A]} />
      <L a={[x, 14]} b={[x, 154]} dash={DASH} w={1.8} />
      <T p={[x + 18, 22]} s="じく" anchor="start" size={13} />
      <L a={A} b={B} c={HOT} w={2.4} />
      <Tick a={A} b={M} c={HOT} />
      <Tick a={M} b={B} c={HOT} />
      <Sq v={M} p={B} q={[x, 200]} />
      <T p={[x - 3.1 * u, y + 20]} s="6.5cm" />
      <T p={[x + 3.1 * u, y + 20]} s="6.5cm" c={HOT} />
      <Dot p={A} c={HOT} />
      <Dot p={B} c={HOT} />
      <T p={[A[0] - 13, y + 5]} s="A" />
      <T p={[B[0] + 13, y + 5]} s="B" />
      <Dim a={[A[0], 166]} b={[B[0], 166]} />
      <T p={[x, 185]} s="6.5 × 2 = 13cm" c={HOT} bold size={15} />
    </Fig>
  );
}

/* step4：5つの図形と、180°回した形（赤い点線）。 */
function H4() {
  const items: { s: string; c: Pt; ps: Pt[]; ok: boolean }[] = [
    { s: "ア はみ出す", c: [62, 54], ps: regular([62, 54], 40, 3), ok: false },
    { s: "イ 重なる", c: [180, 54], ps: regular([180, 54], 42, 4, 45), ok: true },
    { s: "ウ 重なる", c: [298, 54], ps: para([298, 54], 66, 50, 28), ok: true },
    { s: "エ はみ出す", c: [118, 172], ps: regular([118, 172], 40, 5), ok: false },
    { s: "オ 重なる", c: [242, 172], ps: regular([242, 172], 40, 6), ok: true },
  ];
  return (
    <Fig h={268} capSize={14} label="ア〜オの5つの図形と、それぞれを180度回した形の赤い点線。イ、ウ、オは、赤い点線がもとの形にぴったり重なる。アとエは、はみ出している" caption="赤い点線は、180°回した形">
      {items.map(({ s, c, ps, ok }) => (
        <g key={s}>
          <Shape ps={ps} w={ok ? 3.6 : 1.5} />
          <Shape ps={ps.map((p) => turn(c, p))} fill="none" c={HOT} dash="5 4" w={1.8} />
          <Dot p={c} c={HOT} />
          <T p={[c[0], c[1] + 62]} s={s} c={ok ? HOT : INK} bold={ok} />
        </g>
      ))}
    </Fig>
  );
}

/* step5：A・中心・B が1本の直線の上にならぶ。 */
function H5() {
  const O: Pt = [180, 88];
  const u = 15;
  const A = pol(O, 9 * u, 162), B = pol(O, 9 * u, -18);
  const P: Pt = [O[0] - 62, O[1] + 42];
  const mA = mid(A, O), mB = mid(O, B);
  return (
    <Fig h={208} capSize={14} label="180度回すと重なる平行四辺形。向かい合う頂点の点Aと点Bを結ぶ18センチの直線が中心を通り、中心からAまでも、中心からBまでも9センチ" caption="中心は、A と B のまん中">
      <Shape ps={[A, P, B, turn(O, P)]} />
      <L a={A} b={B} c={HOT} w={2.4} />
      <Tick a={A} b={O} c={HOT} />
      <Tick a={O} b={B} c={HOT} />
      <TurnArrow o={O} r={26} a1={160} a2={-10} />
      <T p={[O[0] + 34, O[1] - 25]} s="180°" c={HOT} anchor="start" size={13} />
      <T p={[mA[0] + 2, mA[1] + 27]} s="9cm" c={HOT} bold size={15} />
      <T p={[mB[0] + 8, mB[1] - 14]} s="9cm" c={HOT} />
      <Dot p={O} />
      <T p={[O[0] - 6, O[1] + 21]} s="中心" size={13} />
      <Dot p={A} c={HOT} />
      <Dot p={B} c={HOT} />
      <T p={[A[0] - 13, A[1] + 3]} s="A" />
      <T p={[B[0] + 13, B[1] + 9]} s="B" />
      <T p={[180, 177]} s="A から B まで 18cm。18 ÷ 2 = 9" />
    </Fig>
  );
}

/* step6：黒い半分（5・6・4cm）と、じくの反対側の赤い半分。 */
function H6() {
  const u = 17, x = 180, y = 24;
  const half: Pt[] = [[x, y], [x - 4 * u, y + 3 * u], [x - 4 * u, y + 9 * u], [x, y + 9 * u]];
  const other = half.map((p) => flip(x, p));
  const yb = y + 9 * u;
  return (
    <Fig h={232} capSize={14} label="じくで切り分けた2つを合わせた図形。左の半分のまわりは5センチ、6センチ、4センチ。右の半分にも、赤い線で5センチ、6センチ、4センチの辺がある。じくだった切り口は点線で、内側にある" caption="（5 ＋ 6 ＋ 4）× 2 = 30cm">
      <Shape ps={half} c="none" />
      <polyline points={poly(...half)} fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <polyline points={poly(...other)} fill="none" stroke={HOT} strokeWidth="2.8" strokeLinejoin="round" />
      <L a={[x, y - 12]} b={[x, yb + 12]} c={MUTED} dash={DASH} />
      <T p={[x - 2 * u - 8, y + 1.5 * u - 6]} s="5cm" anchor="end" />
      <T p={[x + 2 * u + 8, y + 1.5 * u - 6]} s="5cm" anchor="start" c={HOT} bold />
      <T p={[x - 4 * u - 9, y + 6 * u + 5]} s="6cm" anchor="end" />
      <T p={[x + 4 * u + 9, y + 6 * u + 5]} s="6cm" anchor="start" c={HOT} bold />
      <T p={[x - 2 * u, yb + 18]} s="4cm" />
      <T p={[x + 2 * u, yb + 18]} s="4cm" c={HOT} bold />
      <T p={[x - 8, y + 5.6 * u]} s="切り口は" anchor="end" size={13} c={MUTED} />
      <T p={[x + 10, y + 5.6 * u]} s="内側" anchor="start" size={13} c={MUTED} />
    </Fig>
  );
}

/* step7：9つの文字を、折り目（赤い点線）と中心（青い点）で3つのなかまに分ける。 */
const LETTER: Record<string, string> = {
  A: "M -15 20 L 0 -20 L 15 20 M -9.75 6 H 9.75",
  H: "M -14 -20 V 20 M 14 -20 V 20 M -14 0 H 14",
  I: "M 0 -20 V 20",
  N: "M -14 20 V -20 L 14 20 V -20",
  O: "M 20 0 A 20 20 0 1 0 -20 0 A 20 20 0 1 0 20 0",
  S: "M 10 -12 A 10 10 0 1 0 0 0 A 10 10 0 1 1 -10 12",
  T: "M -15 -20 H 15 M 0 -20 V 20",
  X: "M -14 -20 L 14 20 M 14 -20 L -14 20",
  Z: "M -14 -20 H 14 L -14 20 H 14",
};
function H7() {
  const row = (s: string, x0: number, y: number, step: number, axis: "both" | "v" | "none", dot: boolean) =>
    [...s].map((k, i) => {
      const x = x0 + i * step;
      return (
        <g key={k}>
          <path d={LETTER[k]} transform={`translate(${x} ${y})`} fill="none" stroke={INK} strokeWidth="5" />
          {axis !== "none" && <L a={[x, y - 29]} b={[x, y + 29]} c={HOT} w={1.8} dash="5 3" />}
          {axis === "both" && <L a={[x - 27, y]} b={[x + 27, y]} c={HOT} w={1.8} dash="5 3" />}
          {dot && <circle cx={x} cy={y} r="4.6" fill={ACC} stroke="var(--background)" strokeWidth="1.2" />}
        </g>
      );
    });
  return (
    <Fig h={256} capSize={14} label="9つの文字を3つに分けた図。H、I、O、Xは、折っても180度回しても重なる。AとTは、折ると重なる。NとSとZは、180度回すと重なる。折り目は赤い点線、回す中心は青い点" caption="両方の印がつくのは、上の 4つ">
      <T p={[180, 20]} s="折っても、180°回しても重なる" c={HOT} bold />
      {row("HIOX", 66, 60, 76, "both", true)}
      <L a={[14, 106]} b={[346, 106]} c={MUTED} w={1} />
      <T p={[70, 128]} s="折るだけ" />
      {row("AT", 38, 168, 64, "v", false)}
      <L a={[136, 116]} b={[136, 204]} c={MUTED} w={1} />
      <T p={[244, 128]} s="回すだけ" />
      {row("NSZ", 180, 168, 64, "none", true)}
      <L a={[62, 218]} b={[88, 218]} c={HOT} w={1.8} dash="5 3" />
      <T p={[94, 223]} s="折り目" anchor="start" size={13} />
      <circle cx={196} cy={218} r="4.6" fill={ACC} />
      <T p={[206, 223]} s="回す中心" anchor="start" size={13} />
    </Fig>
  );
}

/* step8：開いた紙（16cm×12cm）。穴は、同じ直角三角形が 4 まい。 */
function H8() {
  const u = 15, x0 = 60, y0 = 12;
  const O: Pt = [x0 + 8 * u, y0 + 6 * u];
  const R: Pt = [O[0] + 2 * u, O[1]], Lf: Pt = [O[0] - 2 * u, O[1]], U: Pt = [O[0], O[1] - 3 * u], D: Pt = [O[0], O[1] + 3 * u];
  return (
    <Fig h={248} capSize={14} label="開いた紙のまん中に、ひし形の穴があいている。穴は、折り目で4つの直角三角形に分かれ、1つは底辺2センチ、高さ3センチで3平方センチメートル。4つ分で12平方センチメートル" caption="穴は、同じ三角形が 4まい分">
      <path d={`M ${x0} ${y0} h ${16 * u} v ${12 * u} h ${-16 * u} Z M ${R.join(" ")} L ${U.join(" ")} L ${Lf.join(" ")} L ${D.join(" ")} Z`} fill={FILL} fillRule="evenodd" stroke={INK} strokeWidth="1.5" />
      <polygon points={poly(O, R, U)} fill={HOTFILL} />
      <L a={[x0, O[1]]} b={[x0 + 16 * u, O[1]]} c={MUTED} dash={DASH} />
      <L a={[O[0], y0]} b={[O[0], y0 + 12 * u]} c={MUTED} dash={DASH} />
      <Shape ps={[O, R, U]} fill="none" c={HOT} w={2.4} />
      <T p={[O[0] - 6, O[1] - 1.5 * u - 24]} s="3cm" anchor="end" c={HOT} />
      <T p={[O[0] + 2 * u - 5, O[1] + 19]} s="2cm" anchor="start" c={HOT} />
      <T p={[O[0] + 26, O[1] - 2 * u]} s="1まい分 3cm²" anchor="start" c={HOT} />
      <T p={[x0 + 8, y0 + 12 * u - 8]} s="点線は折り目" anchor="start" size={13} c={MUTED} />
      <T p={[180, y0 + 12 * u + 23]} s="3 × 4 = 12cm²" c={HOT} bold size={16} />
    </Fig>
  );
}

/* step9：正五角形の中心のまわりを 5 等分。 */
function H9() {
  const O: Pt = [180, 112];
  const r = 88;
  const V = regular(O, r, 5);
  return (
    <Fig h={218} capSize={14} label="正五角形の中心から5つの頂点へ直線をひいた図。中心のまわりの角が72度ずつ5つに分かれる。上の頂点がとなりの頂点の場所へ動く、72度の矢印が赤い" caption="となりの頂点まで、360 ÷ 5 = 72（度）">
      <Shape ps={V} />
      {V.map((p, k) => <L key={k} a={O} b={p} c={k < 2 ? HOT : MUTED} w={k < 2 ? 2.2 : 1.2} />)}
      <Arc o={O} r={26} a1={18} a2={90} c={HOT} w={2} />
      {[-54, -126, -198].map((a) => <T key={a} p={[pol(O, 38, a + 36)[0], pol(O, 38, a + 36)[1] + 5]} s="72°" size={13} />)}
      <T p={[pol(O, 38, 126)[0], pol(O, 38, 126)[1] + 5]} s="72°" size={13} />
      <T p={[pol(O, 45, 54)[0] + 2, pol(O, 45, 54)[1] + 5]} s="72°" c={HOT} bold size={16} />
      <TurnArrow o={O} r={r + 9} a1={86} a2={24} />
      <Dot p={O} />
      <Dot p={V[0]} c={HOT} />
      <Dot p={V[1]} c={HOT} />
    </Fig>
  );
}

/* step10：平行四辺形（底辺12cm・高さ7cm）を、中心を通る直線で切る。 */
function H10() {
  const u = 18;
  const O: Pt = [180, 88];
  const [A, B, C, D] = para(O, 12 * u, 7 * u, 3 * u);
  const P: Pt = [O[0] - 1.6 * u, A[1]];
  const Q2 = turn(O, P);
  const gx = 18;
  return (
    <Fig h={218} capSize={14} label="底辺12センチ、高さ7センチの平行四辺形。2本の対角線が交わる中心を通る赤い直線で、2つに切り分けている。180度回すと2つはぴったり重なり、どちらも42平方センチメートル" caption="中心を通る直線は、いつも半分に分ける">
      <polygon points={poly(A, P, Q2, D)} fill={HOTFILL} />
      <polygon points={poly(P, B, C, Q2)} fill={FILL} />
      <L a={A} b={C} c={MUTED} w={1.2} dash="4 4" />
      <L a={B} b={D} c={MUTED} w={1.2} dash="4 4" />
      <Shape ps={[A, B, C, D]} fill="none" />
      <L a={P} b={Q2} c={HOT} w={2.6} />
      <TurnArrow o={O} r={24} a1={185} a2={12} />
      <T p={[O[0] - 24, O[1] - 30]} s="180°" c={HOT} size={13} />
      <Dot p={O} />
      <T p={[O[0] - 73, O[1] + 6]} s="42cm²" c={HOT} bold size={16} />
      <T p={[O[0] + 74, O[1] + 6]} s="42cm²" size={16} bold />
      <Dim a={[gx + 8, A[1]]} b={[gx + 8, D[1]]} />
      <L a={[gx + 2, A[1]]} b={A} c={MUTED} w={0.9} dash="3 3" />
      <L a={[gx + 2, D[1]]} b={D} c={MUTED} w={0.9} dash="3 3" />
      <T p={[gx + 14, O[1] + 5]} s="7cm" anchor="start" />
      <T p={[mid(A, B)[0], A[1] + 19]} s="12cm" />
      <T p={[180, 190]} s="12 × 7 ÷ 2 = 42" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e6_symmetry_01_1>>": H1,
  "<<EGH_e6_symmetry_01_2>>": H2,
  "<<EGH_e6_symmetry_01_3>>": H3,
  "<<EGH_e6_symmetry_01_4>>": H4,
  "<<EGH_e6_symmetry_01_5>>": H5,
  "<<EGH_e6_symmetry_01_6>>": H6,
  "<<EGH_e6_symmetry_01_7>>": H7,
  "<<EGH_e6_symmetry_01_8>>": H8,
  "<<EGH_e6_symmetry_01_9>>": H9,
  "<<EGH_e6_symmetry_01_10>>": H10,
};
