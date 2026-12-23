/**
 * 小5「合同な図形」：ヒント3の図 <<EGH_e5_congruent_figures_01_n>>。
 * 対応する辺・角は、同じ色と同じ数の印にそろえる。三角形の形は辺の長さ・角の大きさから計算する。
 * step1 は Math.tsx の CongruenceStep1、step3・7 は figuresElementary5Solid.tsx と同じ形・同じならび。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 24%, transparent)";

const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 5];
};
const deg = (v: Pt, p: Pt) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;
const mean = (...ps: Pt[]): Pt => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
const low = (p: Pt): Pt => [p[0], p[1] + 5];
const acos = (v: number) => (Math.acos(v) * 180) / Math.PI;
/** 3つの辺から、辺 a と辺 b の間の角（c は向かいの辺）。 */
const between = (a: number, b: number, c: number) => acos((a * a + b * b - c * c) / (2 * a * b));

/** 角 p-v-q（180° 未満）の印と、二等分した向きの文字。 */
function Ang({ v, p, q, r = 22, d, s, c = INK, bold = false, size = 14, w = 1.8 }: { v: Pt; p: Pt; q: Pt; r?: number; d?: number; s?: string; c?: string; bold?: boolean; size?: number; w?: number }) {
  const a = deg(v, p);
  const turn = (((deg(v, q) - a) % 360) + 360) % 360;
  const [a1, a2] = turn <= 180 ? [a, a + turn] : [a + turn - 360, a];
  return (
    <g>
      <Arc o={v} r={r} a1={a1} a2={a2} c={c} w={w} />
      {s && <T p={at(v, d ?? r + 18, (a1 + a2) / 2)} s={s} c={c} size={size} bold={bold} />}
    </g>
  );
}
/** 辺。n は等しい長さの印の本数、t は印の場所（0〜1）。 */
function Side({ a, b, c = INK, n = 0, w = 2.4, t = 0.5 }: { a: Pt; b: Pt; c?: string; n?: number; w?: number; t?: number }) {
  const u = unit(a, b);
  const m: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return (
    <g>
      <L a={a} b={b} c={c} w={w} />
      {Array.from({ length: n }, (_, k) => {
        const e = (k - (n - 1) / 2) * 5;
        const o: Pt = [m[0] + u[0] * e, m[1] + u[1] * e];
        return <L key={k} a={[o[0] - u[1] * 5, o[1] + u[0] * 5]} b={[o[0] + u[1] * 5, o[1] - u[0] * 5]} c={c} w={1.8} />;
      })}
    </g>
  );
}
/** 辺 ab のまん中から、点 far と反対の側へ d はなれた文字。 */
function Len({ a, b, far, s, d = 14, c = INK, bold = false, size = 14 }: { a: Pt; b: Pt; far: Pt; s: string; d?: number; c?: string; bold?: boolean; size?: number }) {
  const u = unit(a, b);
  const m = mean(a, b);
  const side = (far[0] - m[0]) * -u[1] + (far[1] - m[1]) * u[0] > 0 ? -1 : 1;
  return <T p={low([m[0] - u[1] * d * side, m[1] + u[0] * d * side])} s={s} c={c} bold={bold} size={size} />;
}
/** 重心と反対の向きに、ちょう点の名前。 */
function Names({ ps, s, d = 13 }: { ps: Pt[]; s: string; d?: number }) {
  const g = mean(...ps);
  return (
    <g>
      {ps.map((p, i) => {
        const u = unit(g, p);
        return <T key={i} p={low([p[0] + u[0] * d, p[1] + u[1] * d])} s={s[i]} />;
      })}
    </g>
  );
}
/** 左下の点 p と、底・左・右の辺の長さから三角形（左下・右下・上）。 */
const tri = (p: Pt, a: number, b: number, c: number): Pt[] => [p, [p[0] + a, p[1]], pol(p, b, between(a, b, c))];
/** 重心を g に置き、うら返してから deg だけ左へ回した三角形（figuresElementary5Solid.tsx の triangle と同じ）。 */
function put(a: number, b: number, c: number, g: Pt, turn: number, flip = false): Pt[] {
  const raw = tri([0, 0], a, b, c);
  const m = mean(...raw);
  return raw.map((p) => {
    const q: Pt = [(p[0] - m[0]) * (flip ? -1 : 1), p[1] - m[1]];
    return pol(g, Math.hypot(...q), deg([0, 0], q) + turn);
  });
}
const Face = ({ ps, fill = FILL, c = "none", w = 1.6 }: { ps: Pt[]; fill?: string; c?: string; w?: number }) => (
  <polygon points={poly(...ps)} fill={fill} stroke={c} strokeWidth={w} strokeLinejoin="round" />
);

/* step1：三角形ABC と 三角形DEF（同じ向き） */
function H1() {
  // もとの図の座標（底 95・高さ 115・上の点は左から 42）を同じ比で
  const make = (x: number): Pt[] => [[x, 146], [x + 95, 146], [x + 42, 31]];
  const a = make(44);
  const d = make(222);
  return (
    <Fig h={232} capSize={14} label="合同な三角形ABCと三角形DEF。重なる辺ABと辺DEが赤く、どちらも6センチ。AはDに、BはEに重なる" caption="AはDに、BはEに重なる">
      {[a, d].map((ps, i) => (
        <g key={i}>
          <Face ps={ps} />
          <Side a={ps[1]} b={ps[2]} c={ACC} n={2} w={2} />
          <Side a={ps[2]} b={ps[0]} n={3} w={2} />
          <Side a={ps[0]} b={ps[1]} c={HOT} n={1} w={3.4} />
          <T p={low([ps[0][0] - 12, ps[0][1] + 4])} s={"AD"[i]} />
          <T p={low([ps[1][0] + 12, ps[1][1] + 4])} s={"BE"[i]} />
          <T p={[ps[2][0], ps[2][1] - 8]} s={"CF"[i]} />
        </g>
      ))}
      <T p={[91.5, 166]} s="6cm" c={HOT} />
      <T p={[269.5, 166]} s="6cm" c={HOT} bold size={16} />
      <path d="M 122 162 Q 180 190 236 163" fill="none" stroke={HOT} strokeWidth="1.8" strokeDasharray="5 4" />
      <Head from={[218, 173]} to={[240, 161]} c={HOT} />
      <T p={[180, 196]} s="ぴったり重なる" c={HOT} />
    </Fig>
  );
}
/* step2：うら返して重なる三角形（B＝65°、C＝40°） */
function H2() {
  const a = 134;
  const sin = (x: number) => Math.sin((x * Math.PI) / 180);
  const [b, c] = [(a * sin(65)) / sin(75), (a * sin(40)) / sin(75)];
  const [B, C, A] = tri([24, 142], a, c, b);
  const flip = ([x, y]: Pt): Pt => [360 - x, y];
  const [E, F, D] = [B, C, A].map(flip);
  return (
    <Fig h={208} capSize={14} label="三角形ABCと、それをうら返した三角形DEF。角Bと角Eが赤く、どちらも65度。角Cと角Fは40度" caption="うら返すと、角Bは角Eに重なる">
      <L a={[180, 14]} b={[180, 156]} c={MUTED} w={1.2} dash="5 4" />
      <T p={[180, 174]} s="うら返す" />
      {[
        [A, B, C],
        [D, E, F],
      ].map(([p, q, r], i) => (
        <g key={i}>
          <Face ps={[p, q, r]} />
          <Side a={p} b={q} w={2} n={1} />
          <Side a={q} b={r} w={2} n={2} />
          <Side a={r} b={p} w={2} n={3} />
          <Ang v={q} p={p} q={r} s="65°" c={HOT} d={i ? 42 : 40} bold={i === 1} size={i ? 16 : 14} w={2.4} />
          <Ang v={r} p={p} q={q} r={26} c={ACC} />
          <T p={at(r, 45, i ? 20 : 160)} s="40°" />
          <Names ps={[p, q, r]} s={i ? "DEF" : "ABC"} />
        </g>
      ))}
    </Fig>
  );
}
/* step3：「あ」と「い」〜「き」 */
const WIDE = (() => {
  const t = between(80, 50, 72) + 17;
  return Math.sqrt(80 * 80 + 50 * 50 - 2 * 80 * 50 * Math.cos((t * Math.PI) / 180));
})();
const PICK: { n: string; g: Pt; turn: number; k?: number; flip?: boolean; c?: number; why: string; ok?: boolean }[] = [
  { n: "あ", g: [44, 46], turn: 0, why: "もとの形", ok: true },
  { n: "い", g: [137, 46], turn: 130, why: "回す", ok: true },
  { n: "う", g: [226, 48], turn: 0, k: 0.75, why: "小さい" },
  { n: "え", g: [315, 46], turn: 20, flip: true, why: "うら返す", ok: true },
  { n: "お", g: [60, 142], turn: 190, k: 1.25, why: "大きい" },
  { n: "か", g: [178, 142], turn: 0, why: "ずらす", ok: true },
  { n: "き", g: [292, 144], turn: 0, c: WIDE, why: "角がちがう" },
];
function H3() {
  const m = 0.8;
  return (
    <Fig h={234} capSize={14} label="もとの三角形、あ、と、い、う、え、お、か、き。あ、に重なる、い、え、か、が赤い。い、は回すと、え、はうら返すと、か、はずらすと重なる。う、は小さい。お、は大きい。き、は左下の角がちがう" caption="重なるのは、赤い い・え・か の3こ">
      {PICK.map(({ n, g, turn, k = 1, flip, c = 72, why, ok }) => {
        const ps = put(80 * k * m, 50 * k * m, c * k * m, g, turn, flip);
        const col = n === "あ" ? INK : ok ? HOT : MUTED;
        return (
          <g key={n}>
            <Face ps={ps} fill={ok ? (n === "あ" ? FILL : RED_FILL) : "none"} />
            <Side a={ps[0]} b={ps[1]} c={col} n={ok ? 1 : 0} w={ok ? 2 : 1.6} />
            <Side a={ps[1]} b={ps[2]} c={col} n={ok ? 2 : 0} w={ok ? 2 : 1.6} />
            <Side a={ps[2]} b={ps[0]} c={col} n={ok ? 3 : 0} w={ok ? 2 : 1.6} />
            {(n === "あ" || n === "き") && <Arc o={ps[0]} r={12} a1={0} a2={deg(ps[0], ps[2])} c={ACC} w={2.4} />}
            <T p={low(g)} s={n} bold size={15} c={ok ? INK : MUTED} />
            <T p={[g[0], g[1] < 100 ? 88 : 200]} s={why} c={ok && n !== "あ" ? HOT : INK} bold={ok && n !== "あ"} />
          </g>
        );
      })}
    </Fig>
  );
}
/* step4：3つの辺 5・6・7。DEF のちょう点の場所は決まっていないので、名前は書かない */
function H4() {
  const u = 17;
  const a = put(7 * u, 5 * u, 6 * u, [82, 62], 0);
  const d = put(7 * u, 5 * u, 6 * u, [268, 62], 155);
  const cols = [HOT, INK, ACC];
  const lens = ["7cm", "6cm", "5cm"];
  const bar = 13;
  const xs = [63, 63 + 5 * bar, 63 + 11 * bar, 63 + 18 * bar];
  return (
    <Fig h={248} capSize={14} label="三角形ABCと、それを回した三角形DEF。どちらも、3つの辺は5センチ、6センチ、7センチ。3つの辺を一直線にならべると18センチ" caption="どの辺がどこにあっても、合計は同じ">
      {[a, d].map((ps, i) => (
        <g key={i}>
          <Face ps={ps} />
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <Side a={ps[k]} b={ps[(k + 1) % 3]} c={cols[k]} n={k + 1} w={3} />
              <Len a={ps[k]} b={ps[(k + 1) % 3]} far={ps[(k + 2) % 3]} s={lens[k]} d={k === 0 ? 15 : 22} />
            </g>
          ))}
        </g>
      ))}
      <T p={[82, 142]} s="三角形ABC" />
      <T p={[268, 142]} s="三角形DEF" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Side a={[xs[k], 176]} b={[xs[k + 1], 176]} c={cols[2 - k]} n={3 - k} w={4} />
          <T p={[(xs[k] + xs[k + 1]) / 2, 165]} s={lens[2 - k]} />
          <L a={[xs[k], 170]} b={[xs[k], 182]} />
        </g>
      ))}
      <L a={[xs[3], 170]} b={[xs[3], 182]} />
      <T p={[180, 206]} s="まわりは 5＋6＋7＝18cm" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step5：AB＝DE＝9、BC＝EF＝8、CA＝7 */
function H5() {
  const u = 13.5;
  const [B, C, A] = tri([32, 134], 8 * u, 9 * u, 7 * u);
  const [E, F, D] = tri([214, 134], 8 * u, 9 * u, 7 * u);
  return (
    <Fig h={218} capSize={14} label="合同な三角形ABCと三角形DEF。辺ABは辺DEと同じ9センチ、辺BCは辺EFと同じ8センチ。三角形ABCのまわりは24センチで、のこりの辺CAは7センチで赤い" caption="対応する辺の長さを、ABCに集める">
      {[
        [A, B, C],
        [D, E, F],
      ].map(([p, q, r], i) => (
        <g key={i}>
          <Face ps={[p, q, r]} />
          <Side a={p} b={q} c={ACC} n={1} w={3} />
          <Side a={q} b={r} n={2} w={3} />
          <Side a={r} b={p} c={i ? MUTED : HOT} n={3} w={i ? 2 : 3.4} />
          <Len a={p} b={q} far={r} s="9cm" d={22} />
          <Len a={q} b={r} far={p} s="8cm" d={16} />
          {i === 0 && <Len a={r} b={p} far={q} s="7cm" d={24} c={HOT} bold size={16} />}
          <Names ps={[p, q, r]} s={i ? "DEF" : "ABC"} />
        </g>
      ))}
      <T p={[180, 188]} s="24−(9＋8)＝7cm" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step6：平行四辺形と2本の対角線 */
function H6() {
  const [A, B, C, D]: Pt[] = [[104, 30], [44, 150], [256, 150], [316, 30]];
  const O = mean(A, C);
  return (
    <Fig h={214} capSize={14} label="平行四辺形ABCDと、2本の対角線。交わる点はO。向かい合う三角形OABと三角形OCDが赤く、三角形OBCと三角形ODAが青い。半回転すると、向かい合う三角形が重なる" caption="同じ色どうしが合同。2組">
      <Face ps={[O, A, B]} fill={RED_FILL} />
      <Face ps={[O, C, D]} fill={RED_FILL} />
      <Face ps={[O, B, C]} />
      <Face ps={[O, D, A]} />
      <Side a={O} b={A} n={1} w={1.8} t={0.62} />
      <Side a={O} b={C} n={1} w={1.8} t={0.62} />
      <Side a={O} b={B} n={2} w={1.8} t={0.62} />
      <Side a={O} b={D} n={2} w={1.8} t={0.62} />
      <Side a={A} b={B} c={HOT} n={3} w={3} />
      <Side a={C} b={D} c={HOT} n={3} w={3} />
      <Side a={B} b={C} c={ACC} n={4} w={3} />
      <Side a={D} b={A} c={ACC} n={4} w={3} />
      <Arc o={O} r={26} a1={10} a2={165} c={HOT} w={2} />
      <Head from={pol(O, 26, 28)} to={pol(O, 26, 5)} c={HOT} />
      <T p={[O[0], O[1] - 32]} s="半回転" c={HOT} />
      <Dot p={O} />
      <T p={[O[0], O[1] + 21]} s="O" />
      <Names ps={[A, B, C, D]} s="ABCD" />
      <T p={[180, 184]} s="OABとOCD、OBCとODA" bold size={15} />
    </Fig>
  );
}
/* step7：ア〜オ。底6・左5・右4.4 の三角形（問題の図と同じ形） */
function Case({ x, y, n, ok, text, children }: { x: number; y: number; n: string; ok: boolean; text: string; children: ReactElement }) {
  return (
    <g>
      <T p={[x + 2, y - 70]} s={n} bold size={15} anchor="start" />
      <T p={[x + 28, y - 70]} s={ok ? "○" : "×"} bold size={17} c={ok ? HOT : INK} />
      {children}
      <T p={[x + 54, y + 21]} s={text} size={13} />
    </g>
  );
}
function H7() {
  const u = 13;
  const [a, b, c] = [6 * u, 5 * u, 4.4 * u];
  const l = between(a, b, c);
  const r = 180 - between(a, c, b);
  const [y1, y2] = [90, 206];
  const base = (x: number, y: number) => tri([x + 14, y], a, b, c);
  const [p1, p2, p3, p4, p5] = [base(8, y1), base(126, y1), base(244, y1), base(64, y2), base(196, y2)];
  const small = tri([p2[0][0], y1], a * 0.55, b * 0.55, c * 0.55);
  const open = pol(p5[0], b, l + 38);
  return (
    <Fig h={262} capSize={14} label="アからオのかき方。アは、3つの辺で、赤い点が1つに決まる。イは、3つの角が同じでも、大きい三角形と小さい三角形がかける。ウは、2つの辺と間の角で、のこりの赤い辺が決まる。エは、1つの辺と両はしの角で、赤い点が1つに決まる。オは、2つの辺だけでは、間の角が開いて、ちがう三角形がかける" caption="1つに決まるのは、ア・ウ・エの3つ">
      <Case x={8} y={y1} n="ア" ok text="3つの辺">
        <g>
          <L a={p1[0]} b={p1[2]} />
          <L a={p1[1]} b={p1[2]} />
          <L a={p1[0]} b={p1[1]} w={2.4} />
          <Arc o={p1[0]} r={b} a1={l - 13} a2={l + 13} c={HOT} w={1.6} />
          <Arc o={p1[1]} r={c} a1={r - 14} a2={r + 14} c={HOT} w={1.6} />
          <Dot p={p1[2]} c={HOT} />
        </g>
      </Case>
      <Case x={126} y={y1} n="イ" ok={false} text="3つの角">
        <g>
          <Face ps={p2} c={INK} />
          <Face ps={small} c={INK} fill={RED_FILL} />
          <Arc o={p2[0]} r={11} a1={0} a2={l} c={ACC} w={2} />
          <Arc o={p2[1]} r={11} a1={r} a2={180} c={ACC} w={2} />
          <Arc o={small[1]} r={11} a1={r} a2={180} c={ACC} w={2} />
        </g>
      </Case>
      <Case x={244} y={y1} n="ウ" ok text="2つの辺と間の角">
        <g>
          <L a={p3[0]} b={p3[1]} w={2.4} />
          <L a={p3[0]} b={p3[2]} w={2.4} />
          <Arc o={p3[0]} r={15} a1={0} a2={l} c={ACC} w={2} />
          <L a={p3[1]} b={p3[2]} c={HOT} w={2.4} dash="5 4" />
        </g>
      </Case>
      <Case x={64} y={y2} n="エ" ok text="1つの辺と両はしの角">
        <g>
          <L a={p4[0]} b={p4[1]} w={2.4} />
          <L a={p4[0]} b={pol(p4[0], b * 0.62, l)} />
          <L a={p4[1]} b={pol(p4[1], c * 0.62, r)} />
          <L a={pol(p4[0], b * 0.62, l)} b={p4[2]} c={HOT} w={2} dash="4 3" />
          <L a={pol(p4[1], c * 0.62, r)} b={p4[2]} c={HOT} w={2} dash="4 3" />
          <Arc o={p4[0]} r={15} a1={0} a2={l} c={ACC} w={2} />
          <Arc o={p4[1]} r={15} a1={r} a2={180} c={ACC} w={2} />
          <Dot p={p4[2]} c={HOT} />
        </g>
      </Case>
      <Case x={196} y={y2} n="オ" ok={false} text="2つの辺だけ">
        <g>
          <Face ps={p5} />
          <L a={p5[0]} b={p5[1]} w={2.4} />
          <L a={p5[0]} b={p5[2]} w={2.4} />
          <L a={p5[1]} b={p5[2]} w={1.2} />
          <L a={p5[0]} b={open} c={MUTED} w={2.4} />
          <L a={p5[1]} b={open} c={MUTED} w={1.2} />
          <Arc o={p5[0]} r={b} a1={l + 4} a2={l + 32} c={MUTED} w={1.2} />
        </g>
      </Case>
    </Fig>
  );
}
/** 4つの辺（AB 5.2・BC 6・CD 4・DA 4.6）の四角形。対角線 AC の長さで形が決まる。 */
function quad(B: Pt, u: number, ac: number): Pt[] {
  const [, C, A] = tri(B, 6 * u, 5.2 * u, ac * u);
  const D = pol(A, 4.6 * u, deg(A, C) + between(ac, 4.6, 4));
  return [A, B, C, D];
}
/* step8：四角形のわくと、対角線 */
function H8() {
  const u = 19;
  const p = quad([22, 146], u, 6.4);
  const q = quad([22, 146], u, 7.8);
  const g = quad([214, 146], u, 6.4);
  return (
    <Fig h={214} capSize={14} label="左は、4つの辺の長さだけを決めた四角形。横からおすと、点線の形にかたむいて変わる。右は、赤い対角線ACの長さも決めた四角形。3つの辺がわかる三角形2つに分かれて、形が1つに決まる" caption="対角線1本で、三角形2つに分かれる">
      <polygon points={poly(...q)} fill="none" stroke={MUTED} strokeWidth="1.8" strokeDasharray="5 4" />
      <Face ps={g} />
      {[p, g].map((ps, i) => (
        <g key={i}>
          {ps.map((s, k) => (
            <Side key={k} a={s} b={ps[(k + 1) % 4]} n={k + 1} w={2.2} t={k === 3 ? 0.62 : 0.5} />
          ))}
          {ps.map((s, k) => (
            <Dot key={k} p={s} />
          ))}
        </g>
      ))}
      <L a={g[0]} b={g[2]} c={HOT} w={3} />
      <Names ps={p} s="ABCD" d={15} />
      <Names ps={g} s="ABCD" d={15} />
      <T p={[84, 184]} s="かたむく" />
      <T p={[272, 184]} s="1つに決まる" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step9：AB＝6、AC＝5、角A＝50°（角B は約54°） */
function H9() {
  const u = 21;
  const make = (A: Pt): Pt[] => [A, [A[0] + 6 * u, A[1]], pol(A, 5 * u, 50)];
  const a = make([26, 128]);
  const d = make([206, 128]);
  return (
    <Fig h={196} capSize={14} label="三角形ABCは、辺ABが6センチ、辺ACが5センチ、角Aが50度、角Bが約54度。三角形DEFは、辺DEが6センチ、辺DFが5センチ。その間の角Dを50度にすると、赤い点線の辺EFも決まる" caption="2つの辺の間の角を、同じ50°に">
      {[a, d].map((ps, i) => (
        <g key={i}>
          <Face ps={ps} />
          <L a={ps[1]} b={ps[2]} c={i ? HOT : INK} w={i ? 2 : 1.6} dash={i ? "5 4" : undefined} />
          <Side a={ps[0]} b={ps[1]} c={ACC} n={1} w={3} />
          <Side a={ps[0]} b={ps[2]} c={ACC} n={2} w={3} />
          <Len a={ps[0]} b={ps[1]} far={ps[2]} s="6cm" d={16} />
          <Len a={ps[0]} b={ps[2]} far={ps[1]} s="5cm" d={22} />
          <Ang v={ps[0]} p={ps[1]} q={ps[2]} s="50°" c={i ? HOT : INK} bold={i === 1} size={i ? 16 : 14} d={i ? 47 : 43} w={i ? 2.6 : 1.8} />
          <Names ps={ps} s={i ? "DEF" : "ABC"} />
        </g>
      ))}
      <Ang v={a[1]} p={a[0]} q={a[2]} s="約54°" c={MUTED} d={44} size={13} />
    </Fig>
  );
}
/* step10：たて8・横6 の長方形 → 二等辺三角形 */
function H10() {
  const u = 14;
  const y = 146;
  const [P, Qq, R, S]: Pt[] = [[38, y], [38 + 6 * u, y], [38 + 6 * u, y - 8 * u], [38, y - 8 * u]];
  const M: Pt = [250, y];
  const top: Pt = [250, y - 8 * u];
  const [l, r]: Pt[] = [[250 - 6 * u, y], [250 + 6 * u, y]];
  return (
    <Fig h={226} capSize={14} label="左は、たて8センチ、横6センチの長方形を、10センチの対角線で切った図。右は、できた2つの三角形を、8センチの辺でつないだ二等辺三角形。まわりの、10センチの辺2つと、6センチの辺2つが赤い。8センチの辺は中にかくれている" caption="8cmの辺は、中にかくれる">
      <Face ps={[P, Qq, S]} c={INK} />
      <Face ps={[Qq, R, S]} fill={RED_FILL} c={INK} />
      <T p={[P[0] - 5, y - 4 * u + 5]} s="8cm" anchor="end" size={13} />
      <T p={[P[0] + 3 * u, y + 18]} s="6cm" />
      <T p={[P[0] + 44, y - 5.6 * u]} s="10cm" size={13} anchor="start" />
      <Sq v={P} p={Qq} q={S} />
      <Sq v={R} p={Qq} q={S} />
      <L a={[136, y - 56]} b={[156, y - 56]} c={INK} w={1.8} />
      <Head from={[136, y - 56]} to={[162, y - 56]} c={INK} />
      <Face ps={[l, M, top]} fill={RED_FILL} />
      <Face ps={[M, r, top]} />
      <L a={M} b={top} w={1.6} dash="5 4" />
      <Sq v={M} p={l} q={top} />
      <Sq v={M} p={r} q={top} />
      <polygon points={poly(l, r, top)} fill="none" stroke={HOT} strokeWidth="3.2" strokeLinejoin="round" />
      <T p={[253, y - 38]} s="8cm" anchor="start" size={13} />
      <Len a={l} b={top} far={M} s="10cm" d={24} c={HOT} bold />
      <Len a={r} b={top} far={M} s="10cm" d={24} c={HOT} bold />
      <T p={[250 - 3 * u, y + 18]} s="6cm" c={HOT} bold />
      <T p={[250 + 3 * u, y + 18]} s="6cm" c={HOT} bold />
      <T p={[180, 194]} s="10＋10＋(6＋6)＝32cm" c={HOT} bold size={15} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_congruent_figures_01_1>>": H1,
  "<<EGH_e5_congruent_figures_01_2>>": H2,
  "<<EGH_e5_congruent_figures_01_3>>": H3,
  "<<EGH_e5_congruent_figures_01_4>>": H4,
  "<<EGH_e5_congruent_figures_01_5>>": H5,
  "<<EGH_e5_congruent_figures_01_6>>": H6,
  "<<EGH_e5_congruent_figures_01_7>>": H7,
  "<<EGH_e5_congruent_figures_01_8>>": H8,
  "<<EGH_e5_congruent_figures_01_9>>": H9,
  "<<EGH_e5_congruent_figures_01_10>>": H10,
};
