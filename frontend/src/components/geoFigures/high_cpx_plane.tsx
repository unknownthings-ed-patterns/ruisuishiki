/** 複素数平面 系列1「直線から平面へ」：問題の図（HGS）とヒント3の図（HGH）。点はすべて問題の値から計算する。
 *  実軸・虚軸の枠（CF）・矢印・回転の弧は、系列2〜4 の図（high_cpx_abs・conj・mult）でも使う。 */

import type { ReactElement, ReactNode } from "react";
import { Dot, Fig, HOT, Head, INK, L, MUTED, ACC, Q, Sq, T, pol, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Fg = () => ReactElement;

/** 1 目盛り s px で、実部の範囲 x・虚部の範囲 y を、横は中央・上は 12px あけて置く。 */
export const mk = (s: number, x: Pt, y: Pt): Plane => ({ o: [180 - (s * (x[0] + x[1])) / 2, 12 + y[1] * s], s, x, y });

/** 実軸・虚軸つきの図の枠。re・im・o は軸の名前と O の文字のずらし方。 */
export function CF({ g, label, caption, re = [0, -8], im = [6, 9], o = [-9, 15], children }: { g: Plane; label: string; caption: string; re?: Pt; im?: Pt; o?: Pt; children: ReactNode }) {
  const xe = at(g, g.x[1], 0);
  const ye = at(g, 0, g.y[1]);
  return (
    <Fig h={g.o[1] - g.y[0] * g.s + 28} label={label} caption={caption}>
      <L a={at(g, g.x[0], 0)} b={xe} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={ye} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      <T p={[xe[0] + re[0], xe[1] + re[1]]} s="実軸" c={MUTED} size={12} anchor="end" />
      <T p={[ye[0] + im[0], ye[1] + im[1]]} s="虚軸" c={MUTED} size={12} anchor={im[0] < 0 ? "end" : "start"} />
      <T p={[g.o[0] + o[0], g.o[1] + o[1]]} s="O" size={13} />
      {children}
    </Fig>
  );
}
/** a→b の矢印（画面の点）。 */
export function Arw({ a, b, c = INK, w = 1.8, dash }: { a: Pt; b: Pt; c?: string; w?: number; dash?: string }) {
  const u = unit(a, b);
  const s = 6 + w;
  return (
    <g>
      <L a={a} b={[b[0] - u[0] * s * 0.7, b[1] - u[1] * s * 0.7]} c={c} w={w} dash={dash} />
      <Head from={a} to={b} c={c} s={s} />
    </g>
  );
}
/** 複素数 (x, y) の点から (dx, dy) px ずらして文字を置く。 */
export function Lb({ g, p, d = [0, 0], s, c = INK, size = 13, bold = false, a = "middle" }: { g: Plane; p: Pt; d?: Pt; s: string; c?: string; size?: number; bold?: boolean; a?: "start" | "middle" | "end" }) {
  const q = at(g, p[0], p[1]);
  return <T p={[q[0] + d[0], q[1] + d[1]]} s={s} c={c} size={size} bold={bold} anchor={a} />;
}
/** 点 o のまわりに角 a1 から a2 まで回る弧の矢印（a2 < a1 なら時計回り）。 */
export function Turn({ o, r, a1, a2, c = HOT, w = 2, dash }: { o: Pt; r: number; a1: number; a2: number; c?: string; w?: number; dash?: string }) {
  const s = pol(o, r, a1);
  const e = pol(o, r, a2);
  const sg = a2 > a1 ? 1 : -1;
  const back = pol(o, r, a2 - (sg * 5 * 180) / (Math.PI * r));
  return (
    <g>
      <path d={`M ${s[0]} ${s[1]} A ${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${sg > 0 ? 0 : 1} ${e[0]} ${e[1]}`} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} />
      <Head from={back} to={e} c={c} s={8} />
    </g>
  );
}
/** まだ値を言っていない点（白丸）。 */
export const Hol = ({ p, c = INK }: { p: Pt; c?: string }) => <circle cx={p[0]} cy={p[1]} r="4" fill="var(--background)" stroke={c} strokeWidth="1.6" />;
/** 複素数 (x, y) の偏角（度）。 */
export const deg = (x: number, y: number) => (Math.atan2(y, x) * 180) / Math.PI;

/* ---- step1：z1 = 5 − 4i の先から z2 = −8 + 11i を継ぐ ---- */
const g1 = mk(16, [-10, 10], [-5, 8.6]);
const O1 = at(g1, 0, 0);
const P1 = at(g1, 5, -4);
const R1 = at(g1, -3, 7);
const S1: Fg = () => (
  <CF g={g1} label="原点から z1 ＝ 5 − 4i の矢印を引き、その先から z2 ＝ −8 ＋ 11i の矢印を継いだ図。継いだ先の虚部はたずねている値" caption="継いだ先は、縦にどれだけ進んだ？">
    <L a={R1} b={at(g1, 0, 7)} c={MUTED} dash="4 4" w={1.2} />
    <Arw a={O1} b={P1} c={ACC} w={2.2} />
    <Arw a={P1} b={R1} c={ACC} w={2.2} />
    <Lb g={g1} p={[2.5, -2]} d={[-8, 17]} s="z₁" c={ACC} size={15} />
    <Lb g={g1} p={[2, 1.5]} d={[14, -6]} s="z₂" c={ACC} size={15} />
    <Hol p={R1} />
    <Q p={[at(g1, 0, 7)[0] + 12, at(g1, 0, 7)[1] + 6]} />
  </CF>
);
const H1: Fg = () => (
  <CF g={g1} label="z1 で縦に マイナス 4、z2 で縦に 11 進み、継いだ先は −3 ＋ 7i。縦に進んだ量は合わせて 7" caption="縦は −4 と 11。合わせて 7">
    <L a={R1} b={at(g1, 7, 7)} c={MUTED} dash="4 4" w={1.2} />
    <L a={P1} b={at(g1, 7, -4)} c={MUTED} dash="4 4" w={1.2} />
    <Arw a={O1} b={P1} w={2} />
    <Arw a={P1} b={R1} w={2} />
    <Arw a={at(g1, 5, 0)} b={P1} c={MUTED} />
    <Arw a={at(g1, 7, -4)} b={at(g1, 7, 7)} c={MUTED} />
    <Lb g={g1} p={[5, -2]} d={[6, 5]} s="−4" a="start" />
    <Lb g={g1} p={[7, 3]} d={[7, 5]} s="11" a="start" />
    <Lb g={g1} p={[2.5, -2]} d={[-8, 17]} s="z₁" size={15} />
    <Lb g={g1} p={[2, 1.5]} d={[14, -6]} s="z₂" size={15} />
    <Arw a={O1} b={R1} c={HOT} w={2.6} />
    <Arw a={O1} b={at(g1, 0, 7)} c={HOT} w={2.6} />
    <Lb g={g1} p={[0, 4.4]} d={[11, 0]} s="7" c={HOT} size={17} bold />
    <Dot p={R1} c={HOT} />
    <Lb g={g1} p={[-3, 7]} d={[-8, 5]} s="−3 ＋ 7i" c={HOT} a="end" />
  </CF>
);

/* ---- step2：z3 − z4 ---- */
const g2 = mk(17, [-9.5, 9.5], [-1.4, 9]);
const H2: Fg = () => {
  const z3 = at(g2, 6, 7);
  const z4 = at(g2, -6, 3);
  const k = at(g2, 6, 3);
  return (
    <CF g={g2} label="z4 ＝ −6 ＋ 3i の先から z3 ＝ 6 ＋ 7i の先へ向かう矢印が z3 − z4。横に 12、縦に 4 進む" caption="z₄ の先から z₃ の先へ。横に 12">
      <Arw a={at(g2, 0, 0)} b={z3} c={INK} />
      <Arw a={at(g2, 0, 0)} b={z4} c={INK} />
      <L a={k} b={z3} c={MUTED} dash="4 4" />
      <Arw a={z4} b={k} c={HOT} w={2} />
      <Arw a={z4} b={z3} c={HOT} w={3} />
      <Lb g={g2} p={[-2.4, 3]} d={[0, 18]} s="横 12" c={HOT} size={16} bold />
      <Lb g={g2} p={[6, 5]} d={[7, 5]} s="縦 4" a="start" />
      <Lb g={g2} p={[-2.6, 4.2]} d={[-8, -10]} s="z₃ − z₄" c={HOT} size={14} />
      <Lb g={g2} p={[6, 7]} d={[0, -8]} s="z₃ ＝ 6 ＋ 7i" />
      <Lb g={g2} p={[-6, 3]} d={[12, -10]} s="z₄ ＝ −6 ＋ 3i" a="end" />
    </CF>
  );
};

/* ---- step3：w + z5 = 2 + 10i ---- */
const g3 = mk(16, [-5, 15], [-2.6, 12.7]);
const H3: Fg = () => {
  const w = at(g3, 9, 4);
  const e = at(g3, 2, 10);
  return (
    <CF g={g3} label="w の先から z5 ＝ −7 ＋ 6i を継ぐと 2 ＋ 10i に着く。横は 2 から 7 戻した 9 が w の実部" caption="着いた先の横 2 から、7 だけ右へ戻す">
      <L a={w} b={at(g3, 9, 10)} c={MUTED} dash="4 4" w={1.2} />
      <L a={at(g3, 9, 0)} b={w} c={MUTED} dash="4 4" w={1.2} />
      <Arw a={at(g3, 0, 10)} b={e} c={MUTED} />
      <Arw a={e} b={at(g3, 9, 10)} c={HOT} w={2.2} />
      <Arw a={at(g3, 0, 0)} b={w} w={2} />
      <Arw a={w} b={e} w={2} />
      <Arw a={at(g3, 0, 0)} b={at(g3, 9, 0)} c={HOT} w={2.6} />
      <Lb g={g3} p={[1, 10]} d={[-1, 17]} s="2" />
      <Lb g={g3} p={[5.5, 10]} d={[0, -7]} s="7" c={HOT} size={15} />
      <Lb g={g3} p={[4.5, 0]} d={[0, 19]} s="9" c={HOT} size={17} bold />
      <Lb g={g3} p={[9, 4]} d={[8, 4]} s="w" size={15} a="start" />
      <Lb g={g3} p={[5.5, 7]} d={[12, -2]} s="z₅" size={15} />
      <Dot p={e} />
      <Lb g={g3} p={[2, 10]} d={[6, -9]} s="2 ＋ 10i" />
    </CF>
  );
};

/* ---- step4：(3/4)z6 + z7 ---- */
const g4 = mk(20, [-6, 10], [-1.2, 11.2]);
const H4: Fg = () => {
  const O = at(g4, 0, 0);
  const a = at(g4, 4.5, 7.5);
  const e = at(g4, 3.5, 9.5);
  return (
    <CF g={g4} im={[-6, 9]} label="z6 ＝ 6 ＋ 10i を同じ向きのまま 4 分の 3 に縮め、その先から z7 ＝ −1 ＋ 2i を継ぐ。縦は 2 分の 15 と 2 で 2 分の 19" caption="向きはそのまま 3/4 に縮め、z₇ を継ぐ">
      <L a={a} b={at(g4, 6, 10)} c={MUTED} dash="4 4" />
      <Dot p={at(g4, 6, 10)} c={MUTED} />
      <L a={a} b={at(g4, 4.5, 0)} c={MUTED} dash="4 4" w={1.2} />
      <L a={e} b={at(g4, 0, 9.5)} c={HOT} dash="4 4" w={1.4} />
      <Arw a={O} b={a} c={HOT} w={3} />
      <Arw a={a} b={e} w={2.2} />
      <Arw a={O} b={at(g4, 0, 9.5)} c={HOT} w={2.4} />
      <Lb g={g4} p={[6, 10]} d={[8, 5]} s="z₆ ＝ 6 ＋ 10i" a="start" />
      <Lb g={g4} p={[1.5, 2.5]} d={[10, 9]} s="3/4 z₆" c={HOT} size={14} a="start" />
      <Lb g={g4} p={[4.5, 3.5]} d={[7, 5]} s="縦 15/2" a="start" />
      <Lb g={g4} p={[4, 8.5]} d={[-9, 12]} s="z₇（縦 2）" a="end" />
      <Lb g={g4} p={[0, 5]} d={[-8, 5]} s="19/2" c={HOT} size={17} bold a="end" />
    </CF>
  );
};

/* ---- step5：z8 = 8 + 5i を i 倍 ---- */
const g5 = mk(17, [-9, 11], [-1.4, 10]);
const H5: Fg = () => {
  const O = at(g5, 0, 0);
  const z = at(g5, 8, 5);
  const w = at(g5, -5, 8);
  return (
    <CF g={g5} label="8 ＋ 5i の矢印と直角三角形を原点のまわりに 90 度回すと −5 ＋ 8i。横の 8 が縦へ、縦の 5 が左向きの横へ移る" caption="三角形ごと 90° 倒れて、8 と 5 が入れかわる">
      <L a={O} b={at(g5, 8, 0)} w={2} />
      <L a={at(g5, 8, 0)} b={z} w={2} />
      <Arw a={O} b={z} w={2.2} />
      <L a={O} b={at(g5, 0, 8)} c={HOT} w={2} />
      <Arw a={at(g5, 0, 8)} b={w} c={HOT} w={2} />
      <Arw a={O} b={w} c={HOT} w={2.6} />
      <Sq v={O} p={z} q={w} c={HOT} />
      <Turn o={O} r={62} a1={deg(8, 5)} a2={deg(-5, 8)} />
      <Lb g={g5} p={[2.1, 3.2]} d={[14, -4]} s="90°" c={HOT} size={15} />
      <Lb g={g5} p={[4, 0]} d={[0, 17]} s="8" />
      <Lb g={g5} p={[8, 2.5]} d={[8, 5]} s="5" a="start" />
      <Lb g={g5} p={[0, 6]} d={[8, 5]} s="8" c={HOT} size={14} a="start" />
      <Lb g={g5} p={[-2.5, 8]} d={[0, -8]} s="−5" c={HOT} size={17} bold />
      <Lb g={g5} p={[8, 5]} d={[0, -9]} s="z₈ ＝ 8 ＋ 5i" />
      <Lb g={g5} p={[-5, 8]} d={[-7, 14]} s="−5 ＋ 8i" c={HOT} a="end" />
    </CF>
  );
};

/* ---- step6：z9 = 3 − 7i を 3 回まわす ---- */
const g6 = mk(13.5, [-12.5, 12.5], [-9, 9.4]);
const H6: Fg = () => {
  const O = at(g6, 0, 0);
  const a = deg(3, -7);
  const r = Math.hypot(3, 7) * g6.s;
  return (
    <CF g={g6} o={[11, -9]} label="3 − 7i から 90 度ずつ 3 回まわり、7 ＋ 3i、−3 ＋ 7i を通って −7 − 3i に着く。4 回目でもとに戻る" caption="90° を 3 回で −7 − 3i。4 回でもとの点">
      <Turn o={O} r={r} a1={a} a2={a + 87} />
      <Turn o={O} r={r} a1={a + 90} a2={a + 177} />
      <Turn o={O} r={r} a1={a + 180} a2={a + 267} />
      <Turn o={O} r={r} a1={a + 270} a2={a + 357} c={MUTED} w={1.4} dash="4 4" />
      <L a={O} b={at(g6, 3, -7)} />
      <L a={O} b={at(g6, 7, 3)} c={MUTED} w={1.2} />
      <L a={O} b={at(g6, -3, 7)} c={MUTED} w={1.2} />
      <L a={O} b={at(g6, -7, -3)} c={HOT} w={2.4} />
      <L a={at(g6, -7, -3)} b={at(g6, 0, -3)} c={HOT} dash="4 4" />
      <Dot p={at(g6, 3, -7)} />
      <Dot p={at(g6, 7, 3)} />
      <Dot p={at(g6, -3, 7)} />
      <Dot p={at(g6, -7, -3)} c={HOT} />
      <Lb g={g6} p={[3, -7]} d={[8, 14]} s="z₉ ＝ 3 − 7i" a="start" />
      <Lb g={g6} p={[7, 3]} d={[9, 2]} s="7 ＋ 3i" a="start" />
      <Lb g={g6} p={[-3, 7]} d={[-9, -5]} s="−3 ＋ 7i" a="end" />
      <Lb g={g6} p={[-7, -3]} d={[-9, 10]} s="−7 − 3i" c={HOT} a="end" />
      <T p={pol(O, r + 20, a + 45)} s="1 回" c={HOT} />
      <T p={pol(O, r + 18, a + 126)} s="2 回" c={HOT} />
      <T p={pol(O, r + 22, a + 215)} s="3 回" c={HOT} />
      <Lb g={g6} p={[0, -3]} d={[-5, -5]} s="−3" c={HOT} size={16} bold a="end" />
    </CF>
  );
};

/* ---- step7：iz = −6 + 13i から戻す ---- */
const g7 = mk(13, [-10, 15.4], [-1.6, 15.6]);
const H7: Fg = () => {
  const O = at(g7, 0, 0);
  const z = at(g7, 13, 6);
  const w = at(g7, -6, 13);
  return (
    <CF g={g7} re={[0, 16]} label="−6 ＋ 13i の矢印を、原点のまわりに 90 度逆向きに回すと 13 ＋ 6i。虚部は 6" caption="逆向きに 90° 戻すと、もとの z">
      <L a={at(g7, 13, 0)} b={z} c={HOT} dash="4 4" />
      <Arw a={O} b={w} w={2.2} />
      <Arw a={O} b={z} c={HOT} w={2.6} />
      <Sq v={O} p={z} q={w} />
      <Turn o={O} r={80} a1={deg(-6, 13)} a2={deg(13, 6)} />
      <T p={pol(O, 90, 76)} s="−i をかける" c={HOT} size={14} anchor="start" />
      <T p={pol(O, 52, 68)} s="−90°" c={HOT} size={14} />
      <Lb g={g7} p={[-6, 13]} d={[4, -8]} s="iz ＝ −6 ＋ 13i" />
      <Lb g={g7} p={[13, 6]} d={[2, -11]} s="z ＝ 13 ＋ 6i" c={HOT} />
      <Lb g={g7} p={[13, 3]} d={[8, 6]} s="6" c={HOT} size={17} bold a="start" />
    </CF>
  );
};

/* ---- step8：5 つの点を 90° まわす ---- */
const g8 = mk(12, [-14, 14], [-12.6, 9.6]);
const H8: Fg = () => {
  const O = at(g8, 0, 0);
  const r = Math.hypot(8, 3) * g8.s;
  return (
    <CF g={g8} o={[-8, -5]} label="5 つの点を 90 度回した図。虚軸にいた 1、3、5 番の点は実軸の 4、−7、11 へ来る。4 番の −2 は虚軸へ出て、2 番の 8 ＋ 3i は −3 ＋ 8i へ移る" caption="実軸に来るのは、虚軸にいた ①③⑤">
      <Turn o={O} r={r} a1={deg(8, 3)} a2={deg(-3, 8) - 2} c={MUTED} w={1.4} />
      <Turn o={O} r={2 * g8.s} a1={180} a2={267} c={MUTED} w={1.4} />
      <Turn o={O} r={4 * g8.s} a1={270} a2={357} />
      <Turn o={O} r={7 * g8.s} a1={90} a2={178} />
      <Turn o={O} r={11 * g8.s} a1={270} a2={359} />
      <Dot p={at(g8, 0, -4)} />
      <Dot p={at(g8, 8, 3)} />
      <Dot p={at(g8, 0, 7)} />
      <Dot p={at(g8, -2, 0)} />
      <Dot p={at(g8, 0, -11)} />
      <Hol p={at(g8, -3, 8)} c={MUTED} />
      <Hol p={at(g8, 0, -2)} c={MUTED} />
      <Dot p={at(g8, 4, 0)} c={HOT} />
      <Dot p={at(g8, -7, 0)} c={HOT} />
      <Dot p={at(g8, 11, 0)} c={HOT} />
      <Lb g={g8} p={[0, -4]} d={[-7, 7]} s="① −4i" a="end" />
      <Lb g={g8} p={[8, 3]} d={[8, 5]} s="② 8 ＋ 3i" a="start" />
      <Lb g={g8} p={[0, 7]} d={[7, 14]} s="③ 7i" a="start" />
      <Lb g={g8} p={[-2, 0]} d={[-5, 17]} s="④ −2" a="end" />
      <Lb g={g8} p={[0, -11]} d={[-7, 5]} s="⑤ −11i" a="end" />
      <Lb g={g8} p={[4, 0]} d={[0, -8]} s="4" c={HOT} size={15} bold />
      <Lb g={g8} p={[-7, 0]} d={[-7, -8]} s="−7" c={HOT} size={15} bold a="end" />
      <Lb g={g8} p={[11, 0]} d={[-2, -8]} s="11" c={HOT} size={15} bold a="end" />
    </CF>
  );
};

/* ---- step9：(3/2)z10 + iu ---- */
const g9 = mk(16, [-7.5, 13.5], [-4, 10.6]);
const H9: Fg = () => {
  const O = at(g9, 0, 0);
  const a = at(g9, 10.5, 9);
  const e = at(g9, 5.5, 6);
  return (
    <CF g={g9} o={[10, 15]} label="z10 を同じ向きに 2 分の 3 倍して 2 分の 21 ＋ 9i。u を 90 度回した iu ＝ −5 − 3i をその先に継ぐと、実部は 2 分の 11" caption="z₁₀ は伸ばす、u は回す。最後に継ぐ">
      <L a={e} b={at(g9, 5.5, 0)} c={HOT} dash="4 4" />
      <Arw a={O} b={a} w={2} />
      <Dot p={at(g9, 7, 6)} />
      <Arw a={O} b={at(g9, -3, 5)} w={1.8} />
      <Arw a={O} b={at(g9, -5, -3)} c={HOT} w={2.4} />
      <Turn o={O} r={42} a1={deg(-3, 5)} a2={deg(-5, -3) + 360} />
      <T p={pol(O, 60, 166)} s="90°" c={HOT} size={14} />
      <Arw a={a} b={e} c={HOT} w={2.4} />
      <Dot p={e} c={HOT} />
      <Lb g={g9} p={[7, 6]} d={[9, 13]} s="z₁₀ ＝ 7 ＋ 6i" a="start" />
      <Lb g={g9} p={[10.5, 9]} d={[8, -8]} s="3/2 z₁₀" />
      <Lb g={g9} p={[8, 7.5]} d={[-10, -8]} s="iu" c={HOT} size={15} />
      <Lb g={g9} p={[-3, 5]} d={[-2, -8]} s="u ＝ −3 ＋ 5i" />
      <Lb g={g9} p={[-5, -3]} d={[4, 17]} s="iu ＝ −5 − 3i" c={HOT} />
      <Lb g={g9} p={[5.5, 0]} d={[0, 19]} s="11/2" c={HOT} size={17} bold />
    </CF>
  );
};

/* ---- step10：四角を一周する歩み ---- */
const g10 = mk(12, [-4, 24], [-7, 15.8]);
const O10 = at(g10, 0, 0);
const A10 = at(g10, 14, -5);
const B10 = at(g10, 19, 9);
const C10 = at(g10, 5, 14);
const S10: Fg = () => (
  <CF g={g10} label="原点から 14 − 5i の矢印が 1 歩目。その先で 90 度向きを変え、同じ長さだけ進むのが 2 歩目。同じように続く" caption="同じように 823 歩。P はどこにいる？">
    <Arw a={O10} b={A10} c={ACC} w={2.4} />
    <Arw a={A10} b={B10} c={ACC} w={2.4} />
    <Sq v={A10} p={O10} q={B10} />
    <Lb g={g10} p={[7, -2.5]} d={[-8, 20]} s="1 歩目" />
    <Lb g={g10} p={[16.5, 2]} d={[-9, 5]} s="2 歩目" a="end" />
    <Lb g={g10} p={[14, -5]} d={[4, 17]} s="14 − 5i" />
    <Lb g={g10} p={[19, 9]} d={[-2, -10]} s="…" size={16} />
  </CF>
);
const H10: Fg = () => (
  <CF g={g10} label="1 歩目、2 歩目、3 歩目、4 歩目で正方形を一周して原点に戻る。823 歩は 3 歩ぶんと同じ場所で、P は 5 ＋ 14i" caption="4 歩で一周。残るのは、はじめの 3 歩">
    <Arw a={C10} b={O10} c={MUTED} w={1.6} dash="5 4" />
    <L a={C10} b={at(g10, 0, 14)} c={HOT} dash="4 4" />
    <Arw a={O10} b={A10} c={HOT} w={2.6} />
    <Arw a={A10} b={B10} c={HOT} w={2.6} />
    <Arw a={B10} b={C10} c={HOT} w={2.6} />
    <Sq v={A10} p={O10} q={B10} />
    <Sq v={B10} p={A10} q={C10} />
    <Sq v={C10} p={B10} q={O10} />
    <Lb g={g10} p={[7, -2.5]} d={[-8, 20]} s="1 歩目" />
    <Lb g={g10} p={[16.5, 2]} d={[-9, 5]} s="2 歩目" a="end" />
    <Lb g={g10} p={[12, 11.5]} d={[-6, 19]} s="3 歩目" />
    <Lb g={g10} p={[2.5, 7]} d={[12, 5]} s="4 歩目" a="start" />
    <Dot p={C10} c={HOT} />
    <Lb g={g10} p={[5, 14]} d={[8, -7]} s="P（5 ＋ 14i）" c={HOT} a="start" />
    <Lb g={g10} p={[14, -5]} d={[4, 17]} s="14 − 5i" />
    <Lb g={g10} p={[0, 14]} d={[-7, 6]} s="14" c={HOT} size={17} bold a="end" />
  </CF>
);

export const FIGURES: Record<string, Fg> = {
  "<<HGS_math3_cpx_plane_01_1>>": S1,
  "<<HGS_math3_cpx_plane_01_10>>": S10,
  "<<HGH_math3_cpx_plane_01_1>>": H1,
  "<<HGH_math3_cpx_plane_01_2>>": H2,
  "<<HGH_math3_cpx_plane_01_3>>": H3,
  "<<HGH_math3_cpx_plane_01_4>>": H4,
  "<<HGH_math3_cpx_plane_01_5>>": H5,
  "<<HGH_math3_cpx_plane_01_6>>": H6,
  "<<HGH_math3_cpx_plane_01_7>>": H7,
  "<<HGH_math3_cpx_plane_01_8>>": H8,
  "<<HGH_math3_cpx_plane_01_9>>": H9,
  "<<HGH_math3_cpx_plane_01_10>>": H10,
};
