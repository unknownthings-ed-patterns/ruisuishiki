/** 高校・三角比 系列6「三角比の相互関係」：ヒント3の図（HGH）と、step4・9 の問題の図（HGS。step4 は sinθ＝3/5 の鈍角の点を正しい位置に、step9 は高さ 2/3 の線だけをかいたもの）。step8 は式の変形だけなので図なし。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const O: Pt = [180, 172];
const R = 134;
const deg = (y: number, x: number) => (Math.atan2(y, x) * 180) / Math.PI;

function Semi() {
  return (
    <g>
      <L a={[14, O[1]]} b={[346, O[1]]} c={MUTED} w={1} />
      <Head from={[14, O[1]]} to={[346, O[1]]} c={MUTED} s={6} />
      <L a={[O[0], O[1] + 6]} b={[O[0], 16]} c={MUTED} w={1} />
      <Head from={[O[0], O[1]]} to={[O[0], 16]} c={MUTED} s={6} />
      <T p={[350, O[1] - 7]} s="x" c={MUTED} size={12} it />
      <T p={[O[0] - 12, 23]} s="y" c={MUTED} size={12} it />
      <Arc o={O} r={R} a1={0} a2={180} w={1.6} />
      <T p={[O[0], O[1] + 19]} s="O" size={13} />
    </g>
  );
}

/** 単位円の中の直角三角形。x・y は P の座標。found は求めた量（太字）。slope は直線 OP の傾き。 */
function Tri({ x, y, sx, sy, found, slope, one }: { x: number; y: number; sx: string; sy: string; found: "x" | "y" | "slope"; slope?: string; one: Pt }) {
  const p: Pt = [O[0] + x * R, O[1] - y * R];
  const f: Pt = [p[0], O[1]];
  const th = deg(y, x);
  const left = x < 0;
  const side = slope ? ACC : HOT;
  /** 高さの数は三角形の内側に置く（せまいときだけ外側）。 */
  const inside = Math.abs(x) > 0.5;
  return (
    <g>
      <polygon points={poly(O, f, p)} fill={FILL} />
      {slope && <L a={pol(O, -30, th)} b={pol(O, R + 34, th)} c={HOT} w={2.6} />}
      {!slope && <L a={O} b={p} w={1.8} />}
      <L a={O} b={f} c={side} w={found === "x" ? 3.4 : 2.4} />
      <L a={f} b={p} c={side} w={found === "y" ? 3.4 : 2.4} />
      <Sq v={f} p={O} q={p} />
      <Arc o={O} r={left ? 22 : 30} a1={0} a2={th} c={HOT} w={1.8} />
      <T p={left ? [O[0] + 18, O[1] - 26] : [pol(O, 43, th / 2)[0], pol(O, 43, th / 2)[1] + 5]} s="θ" c={HOT} it />
      <T p={one} s="1" />
      <Dot p={p} />
      <T p={slope ? [p[0] + (left ? 2 : -2), p[1] - 11] : [p[0] + (left ? -12 : 12), p[1] - 5]} s="P" />
      <T p={[(O[0] + f[0]) / 2 + (left ? -4 : 4), O[1] + 19]} s={sx} c={side} size={found === "x" ? 16 : 14} bold={found === "x"} />
      <T p={[f[0] + (inside === left ? 7 : -7), O[1] - (y < 0.5 ? 13 : 24)]} s={sy} c={side} size={found === "y" ? 16 : 14} bold={found === "y"} anchor={inside === left ? "start" : "end"} />
    </g>
  );
}

/** step4 の問題の図：高さ 3/5 の鈍角の点 P。問われているのは x 座標なので、「?」は x 軸の目盛りに付ける。 */
function Q2() {
  const p: Pt = [O[0] - 0.8 * R, O[1] - 0.6 * R];
  const f: Pt = [p[0], O[1]];
  return (
    <Fig h={222} label="単位円の左半分にある、高さ 5 分の 3 の点 P。角シータは鈍角。P の真下の x 軸の目盛り、つまり x 座標はたずねている値" caption="鈍角 θ の点 P。高さは 3/5、x 座標は？">
      <Semi />
      <polygon points={poly(O, f, p)} fill={FILL} />
      <L a={O} b={p} w={1.8} />
      <L a={f} b={p} w={1.6} />
      <L a={[f[0], f[1] - 5]} b={[f[0], f[1] + 6]} c={ACC} w={2.6} />
      <Sq v={f} p={O} q={p} />
      <Arc o={O} r={22} a1={0} a2={deg(0.6, -0.8)} />
      <T p={[O[0] + 18, O[1] - 26]} s="θ" it />
      <T p={[138, 122]} s="1" />
      <T p={[f[0] + 7, O[1] - 24]} s="3/5" anchor="start" />
      <Q p={[f[0], O[1] + 23]} />
      <Dot p={p} c={ACC} />
      <T p={[p[0] - 12, p[1] - 5]} s="P" />
    </Fig>
  );
}

/** step9 の問題の図：高さ 2/3 の線だけ。点が左右どちらにあるかは、考えることなのでかかない。 */
function S9() {
  const y = O[1] - (2 / 3) * R;
  return (
    <Fig h={222} label="単位円の上半分と、高さ 3 分の 2 のところに引いた横の点線。点 P はかかれていない" caption="高さ 2/3 の線。鈍角 θ の点 P は、どこにある？">
      <Semi />
      <L a={[24, y]} b={[336, y]} c={ACC} w={1.5} dash="5 4" />
      <T p={[O[0] + 7, y - 7]} s="2/3" c={ACC} anchor="start" />
      <T p={[O[0] + R, O[1] + 19]} s="1" size={13} />
      <T p={[O[0] - R, O[1] + 19]} s="−1" size={13} />
    </Fig>
  );
}

function H1() {
  return (
    <Fig h={222} label="単位円の右側の点 P から x 軸に垂線を下ろした直角三角形。斜辺 1、高さ 5 分の 3、横の位置 5 分の 4" caption="斜辺 1 の直角三角形に、三平方の定理">
      <Semi />
      <Tri x={4 / 5} y={3 / 5} sx="4/5" sy="3/5" found="x" one={[222, 122]} />
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={222} label="単位円の右側の点 P から x 軸に垂線を下ろした直角三角形。斜辺 1、横の位置 13 分の 5、高さ 13 分の 12" caption="今度は横が分かっていて、高さを出す">
      <Semi />
      <Tri x={5 / 13} y={12 / 13} sx="5/13" sy="12/13" found="y" one={[198, 102]} />
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={222} label="単位円の右側の点 P。横の位置 5 分の 4、高さ 5 分の 3。直線 OP の傾きは 4 分の 3" caption="tan θ は直線 OP の傾き（高さ ÷ 横）">
      <Semi />
      <Tri x={4 / 5} y={3 / 5} sx="4/5" sy="3/5" found="slope" slope="3/4" one={[222, 122]} />
      <T p={[346, 48]} s="傾き 3/4" c={HOT} size={16} bold anchor="end" />
    </Fig>
  );
}
/** 同じ高さ y の 2 点。鈍角の点 P が答え、右の点は鋭角の値。sx・sy は x・y の大きさの書き方。 */
function Two({ note, x, y, sx, sy }: { note: string; x: number; y: number; sx: string; sy: string }) {
  const m: Pt = [O[0] + x * R, O[1] - y * R];
  const f: Pt = [m[0], O[1]];
  return (
    <g>
      <Semi />
      <L a={[O[0] - x * R, m[1]]} b={m} c={MUTED} w={1.1} dash="4 3" />
      <L a={O} b={m} c={MUTED} w={1.2} dash="4 3" />
      <L a={f} b={m} c={MUTED} w={1.2} dash="4 3" />
      <L a={O} b={f} c={MUTED} w={2} />
      <Dot p={m} c={MUTED} />
      <T p={[m[0] + 8, m[1] - 6]} s={note} c={MUTED} size={12} anchor="start" />
      <T p={[f[0] - 7, O[1] - 24]} s={sy} c={MUTED} size={13} anchor="end" />
      <T p={[(O[0] + f[0]) / 2 + 4, O[1] + 19]} s={sx} c={MUTED} size={13} />
      <Tri x={-x} y={y} sx={`−${sx}`} sy={sy} found="x" one={[O[0] - x * 52, O[1] - y * 83]} />
    </g>
  );
}
function H4() {
  return (
    <Fig h={222} label="単位円で高さが 5 分の 3 の点は左右に 1 つずつある。鈍角の点 P は左側で、横の位置はマイナス 5 分の 4" caption="高さ 3/5 の点は 2 つ。鈍角は左の点">
      <Two note="鋭角の点" x={4 / 5} y={3 / 5} sx="4/5" sy="3/5" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={236} label="単位円の左側の点 P。高さ 13 分の 5、横の位置はマイナス 13 分の 12。直線 OP は右下がりで、傾きはマイナス 12 分の 5" caption="左側の点だから、直線 OP は右下がり">
      <Semi />
      <Tri x={-12 / 13} y={5 / 13} sx="−12/13" sy="5/13" found="slope" slope="−5/12" one={[122, 138]} />
      <T p={[8, 44]} s="傾き −5/12" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}
/** 横を 1 にそろえた大きい直角三角形（斜辺 1/cosθ）と、単位円の中の小さい直角三角形。 */
const O6: Pt = [92, 206];
const R6 = 88;
function H6() {
  const th = deg(2, 1);
  const f: Pt = [O6[0] + R6, O6[1]];
  const t: Pt = [f[0], O6[1] - 2 * R6];
  const p = pol(O6, R6, th);
  return (
    <Fig h={256} label="単位円の点 P を通る直線をのばし、横の長さを 1 にそろえた直角三角形。高さは tan θ で 2、斜辺は cos θ 分の 1 で √5" caption="横を 1 にそろえると、斜辺が 1/cos θ">
      <L a={[14, O6[1]]} b={[262, O6[1]]} c={MUTED} w={1} />
      <Head from={[14, O6[1]]} to={[262, O6[1]]} c={MUTED} s={6} />
      <L a={[O6[0], O6[1] + 6]} b={[O6[0], 18]} c={MUTED} w={1} />
      <Head from={O6} to={[O6[0], 18]} c={MUTED} s={6} />
      <Arc o={O6} r={R6} a1={0} a2={118} w={1.6} />
      <polygon points={poly(O6, f, t)} fill={FILL} />
      <L a={[p[0], O6[1]]} b={p} c={MUTED} w={1.2} dash="4 3" />
      <L a={O6} b={f} c={HOT} w={2.6} />
      <L a={f} b={t} c={HOT} w={2.6} />
      <L a={O6} b={t} c={HOT} w={2.6} />
      <Sq v={f} p={O6} q={t} />
      <Arc o={O6} r={22} a1={0} a2={th} c={HOT} w={1.8} />
      <T p={[O6[0] + 29, O6[1] - 17]} s="θ" c={HOT} it />
      <Dot p={p} />
      <T p={[p[0] - 13, p[1] - 6]} s="P" />
      <T p={[O6[0], O6[1] + 19]} s="O" size={13} />
      <T p={[O6[0] + R6 / 2 + 4, O6[1] + 19]} s="1" c={HOT} />
      <T p={[f[0] + 9, O6[1] - R6 + 5]} s="tan θ ＝ 2" c={HOT} anchor="start" />
      <T p={[f[0] + 9, 42]} s="斜辺 1/cos θ ＝ √5" c={HOT} anchor="start" />
      <T p={[f[0] + 9, 66]} s="cos θ ＝ 1/√5" size={15} bold anchor="start" />
    </Fig>
  );
}
function H7() {
  const o: Pt = [56, 190];
  const r = 196;
  const th = deg(3, 4);
  const f: Pt = [o[0] + r, o[1]];
  const t: Pt = [f[0], o[1] - 0.75 * r];
  const p = pol(o, r, th);
  const g: Pt = [p[0], o[1]];
  return (
    <Fig h={240} label="横の長さが 1、高さが 4 分の 3、斜辺が 4 分の 5 の大きい直角三角形と、その中にある斜辺 1 の直角三角形。小さい方は横が 5 分の 4、高さが 5 分の 3" caption="斜辺を 1 に戻すと、高さが sin θ">
      <L a={[14, o[1]]} b={[346, o[1]]} c={MUTED} w={1} />
      <Arc o={o} r={r} a1={0} a2={58} w={1.6} />
      <polygon points={poly(o, g, p)} fill={FILL} />
      <L a={f} b={t} c={ACC} w={2} />
      <L a={o} b={t} w={1.8} />
      <L a={o} b={g} c={HOT} w={2.6} />
      <L a={g} b={p} c={HOT} w={3.4} />
      <L a={g} b={f} c={ACC} w={2} />
      <Sq v={g} p={o} q={p} />
      <Sq v={f} p={o} q={t} />
      <Arc o={o} r={34} a1={0} a2={th} c={HOT} w={1.8} />
      <T p={[o[0] + 46, o[1] - 10]} s="θ" c={HOT} it />
      <Dot p={p} />
      <T p={[p[0] - 14, p[1] - 3]} s="P" />
      <T p={[o[0] - 4, o[1] + 18]} s="O" size={13} />
      <T p={[o[0] + r * 0.4, o[1] + 18]} s="4/5" c={HOT} />
      <T p={[g[0] - 7, o[1] - 50]} s="3/5" c={HOT} size={16} bold anchor="end" />
      <T p={[o[0] + r * 0.42, o[1] - 82]} s="1" />
      <T p={[f[0] + 8, o[1] - 70]} s="tan θ ＝ 3/4" c={ACC} anchor="start" size={13} />
      <T p={[f[0], o[1] + 18]} s="1" c={ACC} />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={222} label="単位円で高さが 3 分の 2 の 2 点。右の点は鋭角のときの答え 3 分の √5、左の点 P が今回の答えマイナス 3 分の √5" caption="右の点を答えると、別の角の答えになる">
      <Two note="鋭角の答え" x={Math.sqrt(5) / 3} y={2 / 3} sx="√5/3" sy="2/3" />
    </Fig>
  );
}
function H10() {
  const u = 42;
  const k = 2 * Math.SQRT2;
  const a: Pt = [14, 158];
  const f: Pt = [a[0] + k * u, a[1]];
  const b: Pt = [f[0], a[1] - u];
  const o: Pt = [204, 158];
  const r = 118;
  const th = deg(1, k);
  const p = pol(o, r, th);
  const g: Pt = [p[0], o[1]];
  return (
    <Fig h={210} label="左は斜辺 3、向かい 1、となり 2√2 の直角三角形。右は単位円の中の、斜辺 1、高さ 3 分の 1、横 3 分の 2√2 の直角三角形。左の辺を 3 で割ると右になる" caption="左の 3 辺を 3 で割ると、右の三角形">
      <polygon points={poly(a, f, b)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={a} b={f} c={HOT} w={2.6} />
      <L a={a} b={b} c={HOT} w={2.6} />
      <Sq v={f} p={a} q={b} />
      <Arc o={a} r={24} a1={0} a2={th} c={HOT} w={1.6} />
      <T p={[a[0] + 37, a[1] - 3]} s="θ" c={HOT} it size={11} />
      <T p={[a[0] + (k * u) / 2, a[1] + 18]} s="2√2" c={HOT} bold />
      <T p={[a[0] + (k * u) / 2 - 4, a[1] - u / 2 - 9]} s="3" c={HOT} />
      <T p={[f[0] + 7, a[1] - u / 2 + 5]} s="1" anchor="start" />
      <T p={[a[0] + (k * u) / 2, 30]} s="図で三平方" size={13} c={MUTED} />
      <L a={[150, 92]} b={[192, 92]} c={ACC} w={1.6} />
      <Head from={[150, 92]} to={[194, 92]} c={ACC} />
      <T p={[171, 84]} s="÷3" c={ACC} />
      <polygon points={poly(o, g, p)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <Arc o={o} r={r} a1={0} a2={72} w={1.4} />
      <L a={o} b={[334, o[1]]} c={MUTED} w={1} />
      <L a={o} b={g} c={HOT} w={2.6} />
      <L a={o} b={p} c={HOT} w={2.6} />
      <Sq v={g} p={o} q={p} />
      <Arc o={o} r={24} a1={0} a2={th} c={HOT} w={1.6} />
      <T p={[o[0] + 37, o[1] - 3]} s="θ" c={HOT} it size={11} />
      <T p={[o[0] + 0.47 * r, o[1] + 18]} s="2√2/3" c={HOT} size={15} bold />
      <T p={[o[0] + 0.45 * r, o[1] - 0.24 * r]} s="1" c={HOT} />
      <T p={[g[0] - 5, o[1] - 0.13 * r]} s="1/3" size={12} anchor="end" />
      <Dot p={p} />
      <T p={[p[0] + 12, p[1] - 4]} s="P" />
      <T p={[290, 30]} s="単位円の座標" size={13} c={MUTED} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_algebra1_trig_identity_01_4>>": Q2,
  "<<HGS_algebra1_trig_identity_01_9>>": S9,
  "<<HGH_algebra1_trig_identity_01_1>>": H1,
  "<<HGH_algebra1_trig_identity_01_2>>": H2,
  "<<HGH_algebra1_trig_identity_01_3>>": H3,
  "<<HGH_algebra1_trig_identity_01_4>>": H4,
  "<<HGH_algebra1_trig_identity_01_5>>": H5,
  "<<HGH_algebra1_trig_identity_01_6>>": H6,
  "<<HGH_algebra1_trig_identity_01_7>>": H7,
  "<<HGH_algebra1_trig_identity_01_9>>": H9,
  "<<HGH_algebra1_trig_identity_01_10>>": H10,
};
