/**
 * 小5「多角形の角の大きさの和」：ヒント3の図 <<EGH_e5_polygon_angle_01_n>>。
 * 問題に図がある step1・3・4・7 は figuresElementary5Solid.tsx と同じ形。ほかは問題の値から計算してかく。
 * 赤い線が「三角形への分け方」。角の大きさはどれも値のとおり。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, INK, L, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 24%, transparent)";
const SIDE = "color-mix(in oklch, var(--accent) 30%, transparent)";
const TINTS = [FILL, SIDE];

const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 5];
};
const deg = (v: Pt, p: Pt) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;
const mean = (...ps: Pt[]): Pt => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
const low = (p: Pt): Pt => [p[0], p[1] + 5];
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const ring = (c: Pt, r: number, n: number, start: number): Pt[] => Array.from({ length: n }, (_, k) => pol(c, r, start + (360 * k) / n));

/** 角 p-v-q（180° 未満）の印と、二等分した向きの文字。 */
function Ang({ v, p, q, r = 24, d, s, c = INK, bold = false, size = 14, w = 1.8 }: { v: Pt; p: Pt; q: Pt; r?: number; d?: number; s?: string; c?: string; bold?: boolean; size?: number; w?: number }) {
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
const Shape = ({ ps, fill = "none", c = INK, w = 1.6 }: { ps: Pt[]; fill?: string; c?: string; w?: number }) => (
  <polygon points={poly(...ps)} fill={fill} stroke={c} strokeWidth={w} strokeLinejoin="round" />
);
/** ちょう点 0 から対角線を引いて、三角形に分ける。 */
function Fan({ ps, name, near = 2 / 3, size = 14 }: { ps: Pt[]; name: (k: number) => string; near?: number; size?: number }) {
  const n = ps.length;
  const ks = Array.from({ length: n - 2 }, (_, k) => k + 1);
  return (
    <g>
      {ks.map((k) => (
        <polygon key={k} points={poly(ps[0], ps[k], ps[k + 1])} fill={TINTS[k % 2]} />
      ))}
      <Shape ps={ps} />
      {ks.slice(1).map((k) => (
        <L key={k} a={ps[0]} b={ps[k]} c={HOT} w={2} />
      ))}
      {ks.map((k) => (
        <T key={k} p={low(mix(ps[0], mean(ps[k], ps[k + 1]), near))} s={name(k)} size={size} />
      ))}
      <Dot p={ps[0]} c={HOT} />
    </g>
  );
}

/* step1：対角線で切った長方形と、直角三角形2つに分けた三角形 */
function H1() {
  const [A, B, C, D]: Pt[] = [[14, 118], [156, 118], [156, 34], [14, 34]];
  const [P, Qq, R]: Pt[] = [[178, 118], [348, 118], [246, 20]];
  const M: Pt = [246, 118];
  return (
    <Fig h={196} capSize={14} label="左は、対角線で切った長方形。4つの角の合計360度が、同じ直角三角形2つに分かれ、1つ分は180度。右は、ほかの三角形を、まっすぐ下ろした線で直角三角形2つに分けた図。2つ分の360度から、新しくできた直角2つ分の180度をひくと180度" caption="どの三角形も、直角三角形に分けられる">
      <Shape ps={[A, B, C]} fill={FILL} />
      <Shape ps={[A, C, D]} fill={SIDE} />
      <L a={A} b={C} c={HOT} w={2.4} />
      <Sq v={A} p={B} q={D} />
      <Sq v={B} p={A} q={C} />
      <Sq v={C} p={B} q={D} />
      <Sq v={D} p={A} q={C} />
      <T p={low(mix(B, mean(A, C), 0.62))} s="180°" bold c={HOT} />
      <T p={low(mix(D, mean(A, C), 0.62))} s="180°" bold c={HOT} />
      <Shape ps={[P, M, R]} fill={FILL} />
      <Shape ps={[M, Qq, R]} fill={SIDE} />
      <L a={R} b={M} c={HOT} w={2.4} />
      <Sq v={M} p={P} q={R} c={HOT} />
      <Sq v={M} p={Qq} q={R} c={HOT} />
      <T p={[220, 100]} s="180°" />
      <T p={[279, 100]} s="180°" />
      <T p={[85, 143]} s="360÷2＝180" bold size={15} />
      <T p={[262, 143]} s="360−90×2＝180" bold size={15} />
      <T p={[180, 166]} s="三角形の3つの角の和は 180°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step2：48°・75°・57° */
function H2() {
  const A: Pt = [18, 158];
  const B: Pt = [158, 158];
  const C = pol(A, (140 * Math.sin((75 * Math.PI) / 180)) / Math.sin((57 * Math.PI) / 180), 48);
  const O: Pt = [270, 158];
  const r = 78;
  const sector = (a1: number, a2: number) => {
    const [s, e] = [pol(O, r, a1), pol(O, r, a2)];
    return `M ${O[0]} ${O[1]} L ${s[0]} ${s[1]} A ${r} ${r} 0 0 0 ${e[0]} ${e[1]} Z`;
  };
  return (
    <Fig h={218} capSize={14} label="左は、角が48度、75度、57度の三角形。右は、その3つの角を1つの点に集めた図。合わせると一直線の180度になる。のこりの57度が赤い" caption="3つの角を集めると、いつも180°">
      <Shape ps={[A, B, C]} fill={FILL} />
      <Ang v={A} p={B} q={C} s="48°" d={46} />
      <Ang v={B} p={A} q={C} s="75°" d={42} />
      <Ang v={C} p={A} q={B} s="57°" d={43} c={HOT} bold size={15} w={2.2} />
      <path d={sector(132, 180)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <path d={sector(0, 75)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <path d={sector(75, 132)} fill={RED_FILL} stroke={HOT} strokeWidth="2.2" />
      <T p={at(O, 52, 156)} s="48°" />
      <T p={at(O, 50, 37.5)} s="75°" />
      <T p={at(O, 53, 103.5)} s="57°" c={HOT} bold size={15} />
      <T p={[180, 188]} s="180−(48＋75)＝57" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step3：外側の角 */
function H3() {
  const A: Pt = [36, 152];
  const base = 170;
  const B: Pt = [A[0] + base, A[1]];
  const C = pol(A, (base * Math.sin((75 * Math.PI) / 180)) / Math.sin((65 * Math.PI) / 180), 40);
  const E: Pt = [330, 152];
  return (
    <Fig h={210} capSize={14} label="左下の角が40度、上の角が65度の三角形。右下の角は75度。下の辺をのばしてできた外側の角は105度で赤い。75度と105度を合わせると一直線の180度" caption="一直線は180°。75°のとなりが外側の角">
      <Shape ps={[A, B, C]} fill={FILL} />
      <L a={B} b={E} />
      <Ang v={A} p={B} q={C} r={28} s="40°" d={48} />
      <Ang v={C} p={A} q={B} s="65°" d={44} />
      <Ang v={B} p={A} q={C} c={ACC} w={2.4} />
      <T p={at(B, 44, 142.5)} s="75°" bold />
      <Ang v={B} p={E} q={C} r={28} s="105°" d={52} c={HOT} bold size={16} w={2.4} />
      <T p={[180, 180]} s="180−75＝105（40＋65 と同じ）" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step4：四角形と対角線1本 */
function H4() {
  const q: Pt[] = [[76, 146], [284, 132], [248, 30], [130, 18]];
  return (
    <Fig h={204} capSize={14} label="四角形に、赤い対角線を1本引いた図。三角形が2つできて、角の大きさの和は、それぞれ180度" caption="4つの角は、三角形2つの角になっている">
      <Shape ps={[q[0], q[1], q[2]]} fill={FILL} />
      <Shape ps={[q[0], q[2], q[3]]} fill={SIDE} />
      <L a={q[0]} b={q[2]} c={HOT} w={2.4} />
      <Ang v={q[0]} p={q[1]} q={q[2]} r={26} />
      <Ang v={q[0]} p={q[2]} q={q[3]} r={20} c={ACC} />
      <Ang v={q[1]} p={q[0]} q={q[2]} r={20} />
      <Ang v={q[2]} p={q[0]} q={q[1]} r={20} />
      <Ang v={q[2]} p={q[0]} q={q[3]} r={26} c={ACC} />
      <Ang v={q[3]} p={q[0]} q={q[2]} r={18} c={ACC} />
      <T p={low(mean(q[0], q[1], q[2]))} s="180°" bold />
      <T p={low(mean(q[0], q[2], q[3]))} s="180°" bold />
      <T p={[180, 174]} s="180×2＝360°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step5：五角形の2つの分け方 */
const PENTA: Pt[] = [[84, 12], [4, 60], [20, 126], [118, 130], [150, 68]];
function H5() {
  const a = PENTA.map((p): Pt => [p[0] + 14, p[1]]);
  const b = PENTA.map((p): Pt => [p[0] + 194, p[1]]);
  return (
    <Fig h={194} capSize={14} label="同じ五角形の、2つの分け方。左は、1つのちょう点から対角線を2本引いて、三角形3つに分ける。右は、対角線を1本引いて、三角形と四角形に分ける。どちらも合わせて540度" caption="どう分けても、5つの角の和は同じ">
      <Fan ps={a} name={() => "180°"} />
      <Shape ps={b} />
      <polygon points={poly(b[0], b[1], b[4])} fill={SIDE} />
      <polygon points={poly(b[1], b[2], b[3], b[4])} fill={FILL} />
      <L a={b[1]} b={b[4]} c={HOT} w={2} />
      <T p={low(mean(b[0], b[1], b[4]))} s="180°" />
      <T p={low(mean(b[1], b[2], b[3], b[4]))} s="360°" />
      <T p={[92, 160]} s="180×3＝540°" c={HOT} bold size={15} />
      <T p={[272, 160]} s="360＋180＝540°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step6：80°・95°・110°・のこり75° */
function H6() {
  const A: Pt = [88, 180];
  const B: Pt = [258, 180];
  const C = pol(B, 90, 85);
  // C から 155° の向きの線と、A から 80° の向きの線の交わる点
  const [u, v] = [pol([0, 0], 1, 80), pol([0, 0], 1, 155)];
  const [dx, dy] = [C[0] - A[0], C[1] - A[1]];
  const D = pol(A, (dx * v[1] - dy * v[0]) / (u[0] * v[1] - u[1] * v[0]), 80);
  return (
    <Fig h={240} capSize={14} label="4つの角が80度、95度、110度、75度の四角形。のこりの75度の角が赤い" caption="四角形の角の和360°から、3つをひく">
      <Shape ps={[A, B, C, D]} fill={FILL} />
      <Ang v={A} p={B} q={D} s="80°" />
      <Ang v={B} p={A} q={C} s="95°" />
      <Ang v={C} p={B} q={D} s="110°" d={44} />
      <Ang v={D} p={A} q={C} s="75°" d={46} c={HOT} bold size={16} w={2.4} />
      <T p={[154, 110]} s="合わせて360°" />
      <T p={[180, 210]} s="360−(80＋95＋110)＝75" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step7：六角形の2つの分け方 */
function H7() {
  const k = 0.68;
  const move = (x: number) => ([px, py]: Pt): Pt => [(px - 96) * k + x, (py - 18) * k + 16];
  const hex: Pt[] = [[166, 18], [96, 96], [150, 166], [274, 172], [342, 108], [296, 26]];
  const a = hex.map(move(8));
  const b = hex.map(move(185));
  const m = move(8)([212, 100]);
  return (
    <Fig h={186} capSize={14} label="同じ六角形の、2つの分け方。左は、中の点から6つの三角形に分ける。中の点のまわりの360度が赤く、これは六角形の角ではない。右は、1つのちょう点から対角線を引いて、三角形4つに分ける。どちらも720度" caption="中の点のまわりの360°は、いらない角">
      <Shape ps={a} fill={FILL} />
      {a.map((p, i) => (
        <L key={i} a={m} b={p} c={ACC} w={1.6} />
      ))}
      <circle cx={m[0]} cy={m[1]} r={12} fill={RED_FILL} stroke={HOT} strokeWidth="2.4" />
      <Dot p={m} c={HOT} />
      <T p={[m[0], m[1] + 34]} s="360°" c={HOT} bold />
      <Fan ps={b} name={(n) => (n === 1 ? "" : "180°")} near={0.66} size={13} />
      <T p={low(move(185)([127, 97]))} s="180°" size={13} />
      <T p={[92, 150]} s="180×6−360＝720" c={HOT} bold size={15} />
      <T p={[270, 150]} s="180×4＝720" c={HOT} bold size={15} />
    </Fig>
  );
}
/** 1つのちょう点から分けた正 n 角形。底の辺にならない2本が赤い。 */
function Sides({ ps, near }: { ps: Pt[]; near: number }) {
  return (
    <g>
      <Fan ps={ps} name={(k) => `${k}`} near={near} />
      <L a={ps[0]} b={ps[1]} c={HOT} w={4.5} />
      <L a={ps[0]} b={ps[ps.length - 1]} c={HOT} w={4.5} />
    </g>
  );
}
/* step8：八角形 */
function H8() {
  return (
    <Fig h={248} capSize={14} label="八角形を、1つのちょう点から引いた対角線で、6つの三角形に分けた図。そのちょう点につながる2本の辺は太い赤で、三角形の底の辺にならない" caption="太い2本は、底の辺にならない">
      <Sides ps={ring([180, 104], 92, 8, 90)} near={0.8} />
      <T p={[180, 220]} s="180×(8−2)＝1080°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step9：十角形 */
function H9() {
  return (
    <Fig h={262} capSize={14} label="十角形を、1つのちょう点から引いた対角線で、8つの三角形に分けた図。そのちょう点につながる2本の辺は太い赤。三角形8つに2をたして、辺は10本" caption="三角形の数に、太い2本の分をたす">
      <Sides ps={ring([180, 112], 100, 10, 90)} near={0.84} />
      <T p={[180, 234]} s="1440÷180＝8、8＋2＝10本" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step10：正五角形の紙3まいと、すきま */
function H10() {
  const O: Pt = [180, 108];
  const s = 60;
  const paper = (a0: number): Pt[] => {
    const ps: Pt[] = [O];
    for (let k = 0; k < 4; k++) ps.push(pol(ps[k], s, a0 + 72 * k));
    return ps;
  };
  const from = [288, 36, 144];
  return (
    <Fig h={256} capSize={14} label="1つの角が108度の五角形の紙3まいを、1つの点のまわりにならべた図。3まいで324度。のこったすきまの36度が赤い" caption="点のまわりは360°。3まいで324°">
      <polygon points={poly(O, pol(O, s, 252), pol(O, s, 288))} fill={RED_FILL} />
      {from.map((a, i) => (
        <Shape key={a} ps={paper(a)} fill={TINTS[i % 2]} />
      ))}
      {from.map((a) => (
        <g key={a}>
          <Arc o={O} r={17} a1={a} a2={a + 108} />
          <T p={at(O, 36, a + 54)} s="108°" />
        </g>
      ))}
      <L a={O} b={pol(O, s, 252)} c={HOT} w={2.4} />
      <L a={O} b={pol(O, s, 288)} c={HOT} w={2.4} />
      <Arc o={O} r={38} a1={252} a2={288} c={HOT} w={2.4} />
      <T p={[180, 186]} s="36°" c={HOT} bold size={16} />
      <Dot p={O} />
      <T p={[180, 224]} s="540÷5＝108、360−108×3＝36" c={HOT} bold size={15} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_polygon_angle_01_1>>": H1,
  "<<EGH_e5_polygon_angle_01_2>>": H2,
  "<<EGH_e5_polygon_angle_01_3>>": H3,
  "<<EGH_e5_polygon_angle_01_4>>": H4,
  "<<EGH_e5_polygon_angle_01_5>>": H5,
  "<<EGH_e5_polygon_angle_01_6>>": H6,
  "<<EGH_e5_polygon_angle_01_7>>": H7,
  "<<EGH_e5_polygon_angle_01_8>>": H8,
  "<<EGH_e5_polygon_angle_01_9>>": H9,
  "<<EGH_e5_polygon_angle_01_10>>": H10,
};
