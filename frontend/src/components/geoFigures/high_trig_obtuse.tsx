/** 高校・三角比 系列5「鈍角への拡張（単位円）」：問題の図（HGS）とヒント3の図（HGH）。角と座標は問題の値から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, pol, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const O: Pt = [180, 172];
const R = 128;
/** 単位円の座標 (x, y) を画面の位置に直す。 */
const at = (x: number, y: number, r = R): Pt => [O[0] + x * r, O[1] - y * r];
const P = (deg: number, r = R): Pt => pol(O, r, deg);
const footOf = (deg: number, r = R): Pt => at(Math.cos(rad(deg)), 0, r);

/** 単位円の上半分と x 軸・y 軸。 */
function Semi({ r = R, ends = true, children }: { r?: number; ends?: boolean; children?: ReactNode }) {
  return (
    <g>
      <L a={[14, O[1]]} b={[346, O[1]]} c={MUTED} w={1} />
      <Head from={[14, O[1]]} to={[346, O[1]]} c={MUTED} s={6} />
      <L a={[O[0], O[1] + 6]} b={[O[0], 20]} c={MUTED} w={1} />
      <Head from={[O[0], O[1]]} to={[O[0], 20]} c={MUTED} s={6} />
      <T p={[350, O[1] - 7]} s="x" c={MUTED} size={12} it />
      <T p={[O[0] + 12, 27]} s="y" c={MUTED} size={12} it />
      <Arc o={O} r={r} a1={0} a2={180} w={1.6} />
      {ends && <T p={[O[0] + r, O[1] + 17]} s="1" c={MUTED} size={12} />}
      {ends && <T p={[O[0] - r - 2, O[1] + 17]} s="−1" c={MUTED} size={12} />}
      <T p={[O[0], O[1] + 19]} s="O" size={13} />
      {children}
    </g>
  );
}

/* ---------- 問題の図 ---------- */

function S1() {
  return (
    <Fig h={222} label="原点 O を中心とする半径 1 の円の上半分。x 軸の正の向きから 60 度回った点 P" caption="点 P の y 座標は？">
      <Semi />
      <L a={O} b={P(60)} w={1.8} />
      <Arc o={O} r={28} a1={0} a2={60} />
      <T p={[O[0] + 46, O[1] - 16]} s="60°" size={13} />
      <T p={[O[0] + 22, O[1] - 66]} s="1" size={14} />
      <Dot p={P(60)} c={ACC} />
      <T p={[P(60)[0] + 13, P(60)[1] - 5]} s="P" />
    </Fig>
  );
}
function S9() {
  return (
    <Fig h={222} label="原点 O を中心とする半径 1 の円の上半分。x 軸の正の向きから 150 度回った点 P" caption="150° の点 P の、横の位置は？">
      <Semi />
      <L a={O} b={P(150)} w={1.8} />
      <Arc o={O} r={28} a1={0} a2={150} />
      <T p={[O[0] + 40, O[1] - 25]} s="150°" size={13} />
      <T p={[O[0] - 52, O[1] - 42]} s="1" size={14} />
      <Dot p={P(150)} c={ACC} />
      <T p={[P(150)[0] - 13, P(150)[1] - 5]} s="P" />
    </Fig>
  );
}

function S2() {
  return (
    <Fig h={222} label="原点 O を中心とする半径 1 の円の上半分。x 軸の正の向きから 60 度回った点 P" caption="点 P の x 座標は？">
      <Semi />
      <L a={O} b={P(60)} w={1.8} />
      <Arc o={O} r={28} a1={0} a2={60} />
      <T p={[O[0] + 46, O[1] - 16]} s="60°" size={13} />
      <T p={[O[0] + 22, O[1] - 66]} s="1" size={14} />
      <Dot p={P(60)} c={ACC} />
      <T p={[P(60)[0] + 13, P(60)[1] - 5]} s="P" />
    </Fig>
  );
}
function S5() {
  return (
    <Fig h={222} label="原点 O を中心とする半径 1 の円の上半分。x 軸の正の向きから 120 度回った点 P" caption="点 P の x 座標は？">
      <Semi />
      <L a={O} b={P(120)} w={1.8} />
      <Arc o={O} r={28} a1={0} a2={120} />
      <T p={[O[0] + 40, O[1] - 25]} s="120°" size={13} />
      <T p={[O[0] - 42, O[1] - 52]} s="1" size={14} />
      <Dot p={P(120)} c={ACC} />
      <T p={[P(120)[0] - 13, P(120)[1] - 5]} s="P" />
    </Fig>
  );
}

/** step10 の三角形：底辺 6、左の頂点で 120° に開いた辺 4（1 = 30px）。 */
const U = 30;
const V0: Pt = [120, 150];
const V1: Pt = [V0[0] + 6 * U, V0[1]];
const V2 = pol(V0, 4 * U, 120);

function S10() {
  return (
    <Fig h={196} label="2 辺が 4 と 6、挟む角が 120 度の三角形。面積はたずねている値" caption="2 辺 4、6 と、挟む角 120° の三角形">
      <polygon points={poly(V0, V1, V2)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <Arc o={V0} r={18} a1={0} a2={120} />
      <T p={[V0[0] + 35, V0[1] - 15]} s="120°" size={13} />
      <T p={[(V0[0] + V2[0]) / 2 - 13, (V0[1] + V2[1]) / 2 + 6]} s="4" />
      <T p={[(V0[0] + V1[0]) / 2, V0[1] + 18]} s="6" />
      <Q p={[258, 80]} s="面積 ?" />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  const p = P(60), f = footOf(60);
  return (
    <Fig h={222} label="単位円の 60 度の点 P から x 軸に垂線を下ろした、斜辺 1 の直角三角形。垂線の長さ、つまり P の高さは 2 分の √3" caption="斜辺が 1 だから、高さがそのまま sin 60°">
      <Semi />
      <polygon points={poly(O, f, p)} fill={FILL} />
      <L a={O} b={p} w={1.8} />
      <T p={[O[0] + 22, O[1] - 66]} s="1" size={14} />
      <L a={f} b={p} c={HOT} w={3} />
      <Sq v={f} p={O} q={p} />
      <Arc o={O} r={24} a1={0} a2={60} c={HOT} w={1.8} />
      <T p={[O[0] + 40, O[1] - 13]} s="60°" size={13} c={HOT} />
      <Dot p={p} />
      <T p={[p[0] + 13, p[1] - 5]} s="P" />
      <T p={[f[0] + 6, O[1] - 46]} s="√3/2" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H2() {
  const p = P(60), f = footOf(60);
  return (
    <Fig h={222} label="単位円の 60 度の点 P。横の位置は 2 分の 1、高さは 2 分の √3 なので、P の座標は cos 60 度と sin 60 度の組" caption="横の位置が cos 60°、高さが sin 60°">
      <Semi />
      <polygon points={poly(O, f, p)} fill={FILL} />
      <L a={O} b={p} w={1.8} />
      <T p={[O[0] + 22, O[1] - 66]} s="1" size={14} />
      <L a={f} b={p} c={ACC} w={1.8} />
      <L a={O} b={f} c={HOT} w={3.4} />
      <Sq v={f} p={O} q={p} />
      <Arc o={O} r={24} a1={0} a2={60} c={HOT} w={1.8} />
      <T p={[O[0] + 40, O[1] - 13]} s="60°" size={13} c={HOT} />
      <Dot p={p} />
      <T p={[p[0] + 10, p[1] - 6]} s="P（1/2, √3/2）" anchor="start" size={13} />
      <T p={[O[0] + 34, O[1] + 19]} s="1/2" c={HOT} size={15} bold />
      <T p={[f[0] + 6, O[1] - 46]} s="√3/2" c={ACC} size={13} anchor="start" />
    </Fig>
  );
}
function H3() {
  const p = P(0);
  return (
    <Fig h={222} label="単位円の上を、点が 60 度、40 度、20 度と下がり、高さが縮んでいく。0 度の点 P は x 座標 1、高さ 0" caption="高さは縮んで 0。P は円の上に残る">
      <Semi ends={false} />
      {[60, 40, 20].map((a) => (
        <g key={a}>
          <L a={O} b={P(a)} c={MUTED} w={1.1} />
          <L a={footOf(a)} b={P(a)} c={HOT} w={2} dash="4 3" />
          <Dot p={P(a)} c={MUTED} />
        </g>
      ))}
      <T p={[P(60)[0] + 19, P(60)[1] - 3]} s="60°" size={12} c={MUTED} />
      <T p={[P(40)[0] + 19, P(40)[1] - 2]} s="40°" size={12} c={MUTED} />
      <T p={[P(20)[0] + 19, P(20)[1] + 2]} s="20°" size={12} c={MUTED} />
      <L a={O} b={p} w={2.4} />
      <circle cx={p[0]} cy={p[1]} r="5" fill={HOT} />
      <T p={[p[0], p[1] + 21]} s="P（1, 0）" c={HOT} bold />
    </Fig>
  );
}
/** 角 deg（鈍角）の点 P と、y 軸で鏡写しにした点。 */
function Mirror({ deg, read, big, small, name }: { deg: number; read: "sin" | "cos"; big: string; small: string; name: string }) {
  const p = P(deg), m = P(180 - deg), f = footOf(deg), g = footOf(180 - deg);
  const high = read === "sin";
  const steep = deg < 135;
  /** 高さの数：60° の組は縦線の外側、30° の組は三角形の内側に置く。 */
  const lab = steep ? O[1] - 28 : O[1] - 15;
  const out = steep ? 6 : -7;
  return (
    <Semi>
      <polygon points={poly(O, f, p)} fill={FILL} />
      <L a={p} b={m} c={MUTED} w={1.1} dash="4 3" />
      <L a={O} b={m} c={MUTED} w={1.2} dash="4 3" />
      <L a={O} b={p} w={1.8} />
      <L a={f} b={p} c={high ? HOT : INK} w={high ? 3 : 1.2} />
      <L a={g} b={m} c={high ? HOT : MUTED} w={high ? 1.8 : 1.1} />
      {!high && <L a={O} b={f} c={HOT} w={3.4} />}
      {!high && <L a={O} b={g} c={HOT} w={1.8} />}
      <Sq v={f} p={O} q={p} />
      <Sq v={g} p={O} q={m} c={MUTED} />
      <Arc o={O} r={steep ? 24 : 34} a1={0} a2={deg} c={HOT} w={1.8} />
      <T p={steep ? [O[0] + 43, O[1] - 11] : [O[0] + 19, O[1] - 41]} s={`${deg}°`} size={13} c={HOT} />
      <Dot p={p} />
      <Dot p={m} c={MUTED} />
      <T p={[p[0] - 13, p[1] - 5]} s="P" />
      <T p={[m[0] + 8, m[1] - 6]} s={name} c={MUTED} size={12} anchor="start" />
      {high ? (
        <g>
          <T p={[f[0] - out, lab]} s={big} c={HOT} size={15} bold anchor={steep ? "end" : "start"} />
          <T p={[g[0] + out, lab]} s={small} c={HOT} size={13} anchor={steep ? "start" : "end"} />
        </g>
      ) : (
        <g>
          <T p={[(O[0] + f[0]) / 2 - 6, O[1] + 19]} s={big} c={HOT} size={15} bold />
          <T p={[(O[0] + g[0]) / 2 + 6, O[1] + 19]} s={small} c={HOT} size={13} />
        </g>
      )}
    </Semi>
  );
}
function H4() {
  return (
    <Fig h={222} label="単位円の 120 度の点 P と、y 軸で鏡写しにした 60 度の点。2 つの点の高さはどちらも 2 分の √3" caption="y 軸で鏡写しの 2 点は、高さが同じ">
      <Mirror deg={120} read="sin" big="√3/2" small="√3/2" name="60° の点" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={222} label="単位円の 120 度の点 P と、鏡写しの 60 度の点。横の位置は、60 度の点が 2 分の 1、P はマイナス 2 分の 1" caption="左半分にいるので、横の位置は負">
      <Mirror deg={120} read="cos" big="−1/2" small="1/2" name="60° の点" />
    </Fig>
  );
}
function H6() {
  const p = P(135), f = footOf(135);
  return (
    <Fig h={236} label="単位円の 135 度の点 P と原点を通る直線 OP。P の横の位置はマイナス √2 分の 1、高さは √2 分の 1。直線は右下がりで、傾きはマイナス 1" caption="直線 OP は右下がり。傾きは −1">
      <Semi ends={false} />
      <polygon points={poly(O, f, p)} fill={FILL} />
      <L a={P(135, 168)} b={P(-45, 44)} c={HOT} w={2.6} />
      <L a={O} b={f} c={ACC} w={2.6} />
      <L a={f} b={p} c={ACC} w={2.6} />
      <Sq v={f} p={O} q={p} />
      <Arc o={O} r={26} a1={0} a2={135} c={HOT} w={1.8} />
      <T p={[O[0] + 32, O[1] - 26]} s="135°" size={13} c={HOT} />
      <Dot p={p} />
      <T p={[p[0] - 1, p[1] - 10]} s="P" />
      <T p={[f[0] + 6, O[1] - 20]} s="1/√2" c={ACC} anchor="start" />
      <T p={[f[0] + 38, O[1] + 19]} s="−1/√2" c={ACC} />
      <T p={[P(135, 168)[0] + 10, 42]} s="傾き −1" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H7() {
  const r = 80;
  const a = at(-1, Math.sqrt(3), r), b = at(1, Math.sqrt(3), r), fa = at(-1, 0, r), fb = at(1, 0, r);
  return (
    <Fig h={222} label="原点を通る 2 本の直線。横に 1、高さ √3 の右の直線は 60 度で傾き √3。y 軸で鏡写しにした左の直線 OP は 120 度で傾きマイナス √3" caption="大きさ √3 で 60°、負だから左側の 120°">
      <Semi r={r} ends={false} />
      <polygon points={poly(O, fa, a)} fill={FILL} />
      <L a={O} b={b} c={MUTED} w={1.3} dash="4 3" />
      <L a={fb} b={b} c={MUTED} w={1.1} dash="4 3" />
      <L a={fa} b={a} c={ACC} w={2.4} />
      <L a={O} b={fa} c={ACC} w={2.4} />
      <L a={O} b={a} c={HOT} w={2.6} />
      <Sq v={fa} p={O} q={a} />
      <Arc o={O} r={26} a1={0} a2={120} c={HOT} w={2} />
      <T p={[O[0] + 48, O[1] - 11]} s="120°" size={15} c={HOT} bold />
      <Dot p={P(120, r)} />
      <T p={[P(120, r)[0] + 13, P(120, r)[1] - 13]} s="P" />
      <T p={[fa[0] - 7, O[1] - 66]} s="√3" c={ACC} anchor="end" />
      <T p={[(O[0] + fa[0]) / 2, O[1] + 19]} s="−1" c={ACC} />
      <T p={[fb[0] + 7, O[1] - 66]} s="√3" c={MUTED} size={13} anchor="start" />
      <T p={[(O[0] + fb[0]) / 2, O[1] + 19]} s="1" c={MUTED} size={13} />
      <T p={[a[0] - 7, a[1] + 10]} s="傾き −√3" c={HOT} size={13} anchor="end" />
      <T p={[b[0] + 7, b[1] + 10]} s="60° の線" c={MUTED} size={13} anchor="start" />
      <T p={[b[0] + 7, b[1] + 28]} s="傾き √3" c={MUTED} size={13} anchor="start" />
    </Fig>
  );
}
function H8() {
  return (
    <Fig h={222} label="単位円の 150 度の点 P と、y 軸で鏡写しにした 30 度の点。2 つの点の高さはどちらも 2 分の 1" caption="鏡写しで高さは変わらない">
      <Mirror deg={150} read="sin" big="1/2" small="1/2" name="30° の点" />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={222} label="単位円の 150 度の点 P と、鏡写しの 30 度の点。横の位置は、30 度の点が 2 分の √3、P はマイナス 2 分の √3" caption="大きさは同じ。左半分だから符号は負">
      <Mirror deg={150} read="cos" big="−√3/2" small="√3/2" name="30° の点" />
    </Fig>
  );
}
function H10() {
  const f: Pt = [V2[0], V0[1]];
  return (
    <Fig h={196} label="2 辺が 4 と 6、挟む角が 120 度の三角形。底辺を 6 とみると、高さは 4 かける sin 120 度で 2√3" caption="底辺 6、高さは 4×sin 120° ＝ 2√3">
      <polygon points={poly(V0, V1, V2)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <L a={f} b={V0} c={MUTED} w={1.2} dash="4 3" />
      <L a={V0} b={V2} c={HOT} w={2.4} />
      <L a={f} b={V2} c={HOT} w={2.6} dash="6 3" />
      <Sq v={f} p={V0} q={V2} />
      <Arc o={V0} r={18} a1={0} a2={120} c={HOT} w={1.8} />
      <T p={[V0[0] + 35, V0[1] - 15]} s="120°" size={13} c={HOT} />
      <T p={[(V0[0] + V2[0]) / 2 + 12, (V0[1] + V2[1]) / 2 - 2]} s="4" c={HOT} />
      <T p={[(V0[0] + V1[0]) / 2, V0[1] + 18]} s="6" />
      <T p={[f[0] - 7, 104]} s="2√3" c={HOT} size={15} bold anchor="end" />
      <T p={[232, 84]} s="面積 6√3" size={15} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_algebra1_trig_obtuse_01_1>>": S1,
  "<<HGS_algebra1_trig_obtuse_01_2>>": S2,
  "<<HGS_algebra1_trig_obtuse_01_5>>": S5,
  "<<HGS_algebra1_trig_obtuse_01_9>>": S9,
  "<<HGS_algebra1_trig_obtuse_01_10>>": S10,
  "<<HGH_algebra1_trig_obtuse_01_1>>": H1,
  "<<HGH_algebra1_trig_obtuse_01_2>>": H2,
  "<<HGH_algebra1_trig_obtuse_01_3>>": H3,
  "<<HGH_algebra1_trig_obtuse_01_4>>": H4,
  "<<HGH_algebra1_trig_obtuse_01_5>>": H5,
  "<<HGH_algebra1_trig_obtuse_01_6>>": H6,
  "<<HGH_algebra1_trig_obtuse_01_7>>": H7,
  "<<HGH_algebra1_trig_obtuse_01_8>>": H8,
  "<<HGH_algebra1_trig_obtuse_01_9>>": H9,
  "<<HGH_algebra1_trig_obtuse_01_10>>": H10,
};
