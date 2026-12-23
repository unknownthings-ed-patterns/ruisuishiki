/**
 * 高校「三角比」系列7（面積と余弦の図形応用 algebra1_trig_cosine_app_01）の図。HGS＝問題の図、HGH＝ヒント3の図。
 * 鈍角の問題は既存の <<TRIG_OBTUSE_TRIANGLE>>（θ が左下、b が左上へたおれる）、
 * 3 辺の問題は <<TRIG_SSS_TRIANGLE>>（θ が上、対辺が底辺）と同じ向き。
 */
import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, foot, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ang, Clasp, Given, Height, Lab, sas } from "./high_trig_area_cosine";

const deg = (x: number) => (x * 180) / Math.PI;

/** 3 辺の三角形。base が底辺、上の頂点 P が θ（left と right がはさむ）。N は左下から右の辺への垂線の足。 */
function sss(O: Pt, u: number, base: number, left: number, right: number) {
  const x = (base * base + left * left - right * right) / (2 * base);
  const y = Math.sqrt(left * left - x * x);
  const E: Pt = [O[0] + base * u, O[1]];
  const P: Pt = [O[0] + x * u, O[1] - y * u];
  const a1 = 180 + deg(Math.atan2(y, x));
  const a2 = 360 - deg(Math.atan2(y, base - x));
  return { O, E, P, N: foot(O, P, E), a1, a2 };
}

function Sss({ O, u, base, left, right, h, label, caption }: { O: Pt; u: number; base: number; left: number; right: number; h: number; label: string; caption: string }) {
  const { E, P } = sss(O, u, base, left, right);
  return (
    <Fig h={h} label={label} caption={caption}>
      <polygon points={poly(O, E, P)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <Lab a={O} b={E} away={P} s={`${base}`} />
      <Lab a={O} b={P} away={E} s={`${left}`} />
      <Lab a={E} b={P} away={O} s={`${right}`} />
    </Fig>
  );
}

/** ヒント3：cos → sin → 面積。左下から右の辺へ下ろした垂線が left × sinθ。 */
function Road({ O, u, base, left, right, h, cos, sin, S, label, caption }: { O: Pt; u: number; base: number; left: number; right: number; h: number; cos: string; sin: string; S: string; label: string; caption: string }) {
  const { E, P, N, a1, a2 } = sss(O, u, base, left, right);
  const y = h - 32;
  return (
    <Fig h={h} label={label} caption={caption}>
      <polygon points={poly(O, N, P)} fill={FILL} />
      <polygon points={poly(O, E, P)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={O} b={P} c={HOT} w={2.4} />
      <L a={O} b={N} c={HOT} w={2.4} />
      <Sq v={N} p={P} q={O} c={HOT} />
      <Ang o={P} a1={a1} a2={a2} s="θ" r={20} r2={33} c={HOT} w={1.8} bold size={14} />
      <Lab a={O} b={E} away={P} s={`${base}`} />
      <Lab a={O} b={P} away={E} s={`${left}`} c={HOT} />
      <Lab a={E} b={P} away={O} s={`${right}`} />
      <Lab a={O} b={N} away={P} s={`${left} sinθ`} c={HOT} size={13} d={23} t={0.55} bold />
      <T p={[62, y]} s={cos} size={13} />
      <T p={[174, y]} s={sin} size={13} />
      <T p={[303, y]} s={S} c={HOT} bold />
      {[114, 234].map((x) => (
        <g key={x}>
          <L a={[x - 7, y - 5]} b={[x + 6, y - 5]} c={MUTED} />
          <Head from={[x - 7, y - 5]} to={[x + 9, y - 5]} c={MUTED} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- 問題の図 ---------- */

const S1 = () => <Given V={[112, 146]} u={27} a={8} b={4} deg={120} h={190} la="8" lb="4" ang="120°" r2={36} label="2 辺が 8 と 4、はさむ角が 120 度の三角形" caption="はさむ角が鈍角。面積は？" />;
const S5 = () => <Sss O={[58, 182]} u={27} base={9} left={8} right={7} h={226} label="3 辺が 7、8、9 の三角形。角の度数は書かれていない" caption="3 辺だけ。角の度数なしで、面積は？" />;
const S9 = () => <Sss O={[68, 178]} u={28} base={8} left={7} right={6} h={222} label="3 辺が 6、7、8 の三角形。角の度数は書かれていない" caption="3 辺だけ。面積は？" />;
const S2 = () => <Given V={[96, 170]} u={27} a={6} b={6} deg={60} h={214} la="6" lb="6" ang="60°" label="2 辺が 6 と 6、はさむ角が 60 度の三角形" caption="2 辺と、はさむ角。面積は？" />;
const S3 = () => <Given V={[126, 130]} u={34} a={5} b={3} deg={120} h={174} la="5" lb="3" lc="?" ang="120°" r2={36} label="2 辺が 3 と 5、はさむ角が 120 度の三角形。対辺の長さは？" caption="120° の向かいの辺は？" />;
const S4 = () => <Given V={[126, 130]} u={34} a={5} b={3} deg={120} h={174} la="5" lb="3" lc="7" ang="θ" r2={34} label="3 辺が 3、5、7 の三角形。辺 3 と 5 のはさむ角 θ のコサインは？" caption="3 と 5 がはさむ角 θ の cos は？" />;
const S6 = () => <Sss O={[90, 154]} u={30} base={6} left={5} right={5} h={198} label="3 辺が 5、5、6 の三角形" caption="3 辺だけ。面積は？" />;

/** 四角形：対角線 12 の両はしに 90° が 1 つずつ（上のはしに 5、下のはしに 9）。 */
const U8 = 14;
const D8: Pt = [148, 30];
const B8: Pt = [148, 30 + 12 * U8];
const A8: Pt = [148 - 5 * U8, 30];
const C8: Pt = [148 + 9 * U8, 30 + 12 * U8];

const S8 = () => (
  <Fig h={246} label="四角形を長さ 12 の対角線で 2 つの三角形に分けた図。一方は 2 辺 5 と 12、もう一方は 2 辺 9 と 12 で、はさむ角はどちらも 90 度" caption="直角三角形が 2 つ。四角形の面積は？">
    <polygon points={poly(A8, D8, C8, B8)} fill={FILL} stroke={INK} strokeWidth="1.6" />
    <L a={D8} b={B8} dash="5 4" />
    <Sq v={D8} p={A8} q={B8} c={ACC} />
    <Sq v={B8} p={C8} q={D8} c={ACC} />
    <Lab a={A8} b={D8} away={B8} s="5" d={11} />
    <Lab a={B8} b={C8} away={D8} s="9" />
    <Lab a={D8} b={B8} away={A8} s="12" d={15} />
  </Fig>
);

/** 測量の見取図。地面の座標（A が原点、AB が x 軸、奥が y）と高さ z を、35° 見下ろした向きでうつす。 */
const E10 = (35 * Math.PI) / 180;
const p3 = (x: number, y: number, z: number): Pt => [40 + 44 * x, 196 - 44 * (y * Math.sin(E10) + z * Math.cos(E10))];
type V3 = [number, number, number];
const GA: V3 = [0, 0, 0];
const GB: V3 = [6, 0, 0];
const GH: V3 = [6 - 3 * Math.cos(Math.PI / 3), 3 * Math.sin(Math.PI / 3), 0];
const GT: V3 = [GH[0], GH[1], 3];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const nor = (a: V3): V3 => {
  const l = Math.hypot(...a);
  return [a[0] / l, a[1] / l, a[2] / l];
};
const go = (o: V3, d: V3, k: number): V3 => [o[0] + d[0] * k, o[1] + d[1] * k, o[2] + d[2] * k];
/** 空間の角 P-o-Q の弧と、文字の位置。 */
function arc3(o: V3, P: V3, R: V3, r: number, r2: number) {
  const e = nor(sub(P, o));
  const g = nor(sub(R, o));
  const k = e[0] * g[0] + e[1] * g[1] + e[2] * g[2];
  const f = nor(sub(g, go([0, 0, 0], e, k)));
  const t = Math.acos(k);
  const at = (s: number, q: number) => p3(...go(go(o, e, q * Math.cos(s)), f, q * Math.sin(s)));
  return { pts: Array.from({ length: 13 }, (_, i) => at((t * i) / 12, r)), m: at(t / 2, r2) };
}
const sq3 = (o: V3, P: V3, R: V3, s = 0.22): Pt[] => {
  const a = go(o, nor(sub(P, o)), s);
  return [a, go(a, nor(sub(R, o)), s), go(o, nor(sub(R, o)), s)].map((q) => p3(...(q as V3)));
};

function Tower({ hot }: { hot: boolean }) {
  const [A, B, H, X] = [GA, GB, GH, GT].map((q) => p3(...q));
  const aA = arc3(GA, GH, GT, 1.1, 1.5);
  const aB = arc3(GB, GH, GT, 1.2, 0.9);
  const aG = arc3(GB, GA, GH, 0.6, 1.0);
  const c = hot ? HOT : ACC;
  return (
    <Fig
      h={250}
      label={`地面の三角形 ABH と、H に立つ高さ h の塔の見取図。AB は 6、角 ABH は 60 度、AH は h ルート 3、BH は h。仰角は A から 30 度、B から 45 度${hot ? "。地面の三角形に余弦定理を使うと h は 3" : ""}`}
      caption={hot ? "地面の三角形 ABH で、60° の対辺は AH" : "色のついた三角形 ABH が地面。塔は H にまっすぐ立つ"}
    >
      <polygon points={poly(A, B, H)} fill={FILL} stroke="none" />
      <L a={A} b={X} c={MUTED} w={1.3} dash="5 4" />
      <L a={B} b={X} c={MUTED} w={1.3} dash="5 4" />
      <L a={H} b={X} w={4} />
      <polyline points={poly(...sq3(GH, GA, GT))} fill="none" stroke={INK} strokeWidth="1.1" />
      <polyline points={poly(...sq3(GH, GB, GT))} fill="none" stroke={INK} strokeWidth="1.1" />
      <polyline points={poly(...aA.pts)} fill="none" stroke={INK} strokeWidth="1.3" />
      <polyline points={poly(...aB.pts)} fill="none" stroke={INK} strokeWidth="1.3" />
      <L a={A} b={B} c={hot ? HOT : INK} w={hot ? 2.4 : 1.7} />
      <L a={B} b={H} c={hot ? HOT : INK} w={hot ? 2.4 : 1.7} />
      <L a={A} b={H} c={hot ? HOT : INK} w={hot ? 3.4 : 1.7} />
      <polyline points={poly(...aG.pts)} fill="none" stroke={c} strokeWidth="1.8" />
      <T p={[aG.m[0] - 5, aG.m[1] + 5]} s="60°" c={c} size={13} bold={hot} />
      <T p={[aA.m[0] + 8, aA.m[1] + 2]} s="30°" size={12} />
      <T p={[B[0] + 6, B[1] - 48]} s="45°" size={12} />
      <T p={[(A[0] + H[0]) / 2 + 14, (A[1] + H[1]) / 2 + 20]} s="h√3" c={hot ? HOT : INK} bold={hot} />
      <T p={[H[0] + 12, H[1] + 29]} s="h" c={hot ? HOT : INK} />
      <T p={[(A[0] + B[0]) / 2, A[1] + 18]} s="6" c={hot ? HOT : INK} />
      <T p={[X[0] - 12, (X[1] + H[1]) / 2 + 5]} s={hot ? "h＝3" : "h"} c={hot ? HOT : INK} bold={hot} anchor="end" />
      <Dot p={A} />
      <Dot p={B} />
      <T p={[A[0] - 12, A[1] + 6]} s="A" />
      <T p={[B[0] + 13, B[1] + 6]} s="B" />
      <T p={[H[0] - 21, H[1] - 5]} s="H" />
    </Fig>
  );
}
const S10 = () => <Tower hot={false} />;
const H10 = () => <Tower hot />;

/* ---------- ヒント3の図 ---------- */

function H1() {
  const { V, E, P, F } = sas([112, 146], 27, 8, 4, 120);
  return (
    <Fig h={190} label="2 辺が 8 と 4、はさむ角 120 度の三角形。垂線の足は底辺の延長の上、三角形の外に出る。外側の 60 度から、高さは 4 sin 60 度で 2 ルート 3。面積は 8 ルート 3" caption="足は外に出ても、高さは 4 sin60°＝2√3">
      <polygon points={poly(V, F, P)} fill={FILL} />
      <polygon points={poly(V, E, P)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={F} b={V} c={MUTED} dash="4 3" />
      <L a={V} b={P} c={HOT} w={2.4} />
      <L a={P} b={F} c={HOT} w={2.4} />
      <Sq v={F} p={V} q={P} c={HOT} />
      <Ang o={V} a1={0} a2={120} s="120°" r={18} r2={34} />
      <Arc o={V} r={16} a1={120} a2={180} c={HOT} w={1.8} />
      <T p={[V[0] - 14, V[1] + 17]} s="60°" c={HOT} size={13} bold />
      <Lab a={V} b={E} away={P} s="8" />
      <Lab a={V} b={P} away={F} s="4" c={HOT} t={0.62} />
      <Lab a={F} b={P} away={V} s="2√3" c={HOT} d={19} bold />
      <T p={[256, 48]} s="S＝8×2√3÷2＝8√3" c={HOT} bold size={13} />
    </Fig>
  );
}
const H2 = () => <Height V={[96, 170]} u={27} a={6} b={6} deg={60} h={214} la="6" lb="6" lh="3√3" dh={22} th={0.4} note="S＝9√3" noteAt={[286, 60]} label="2 辺が 6 と 6、はさむ角 60 度の三角形。垂線の足は底辺の中にあり、高さは 6 sin 60 度で 3 ルート 3。面積は 9 ルート 3" caption="鋭角なら足は中。高さは 6 sin60°＝3√3" />;

function H3() {
  const { V, P, F } = sas([126, 130], 34, 5, 3, 120);
  return (
    <Clasp V={[126, 130]} u={34} a={5} b={3} deg={120} h={186} la="5" lb="3" lc="7" dc={14} ang="120°" r2={45} dir={27} notes={[["c²＝34＋15＝49", false]]} notesAt={[272, 34]} label="2 辺が 3 と 5、はさむ角 120 度の三角形。垂線の足は底辺の左の外に 1.5 出る。その分だけ対辺は長く、7" caption="足が外へ 1.5 出て、対辺が長くのびる">
      <g>
        <L a={F} b={V} c={HOT} w={2} dash="4 3" />
        <L a={P} b={F} c={MUTED} dash="4 3" />
        <Sq v={F} p={V} q={P} c={MUTED} />
        <T p={[(F[0] + V[0]) / 2, V[1] + 18]} s="1.5" c={HOT} size={13} />
      </g>
    </Clasp>
  );
}
function H4() {
  const V: Pt = [126, 130];
  return (
    <Clasp V={V} u={34} a={5} b={3} deg={120} h={174} la="5" lb="3" lc="7" dc={14} boldC={false} back ang="θ" r2={34} dir={30} notes={[["cosθ＝−1/2", true]]} notesAt={[272, 34]} label="3 辺が 3、5、7 の三角形。cos θ はマイナス 2 分の 1。辺 3 は 90 度の点線より左にたおれ、θ は鈍角" caption="cos が負。辺 3 は 90° の線より向こう側">
      <g>
        <L a={V} b={pol(V, 98, 90)} c={MUTED} dash="4 3" />
        <T p={[V[0] + 4, V[1] - 104]} s="90°" c={MUTED} size={12} />
      </g>
    </Clasp>
  );
}

const H5 = () => <Road O={[58, 182]} u={27} base={9} left={8} right={7} h={248} cos="cosθ＝2/7" sin="sinθ＝3√5/7" S="S＝12√5" label="3 辺が 7、8、9 の三角形。7 と 8 のはさむ角が θ。7 を底辺と見ると高さは 8 sin θ。cos θ は 7 分の 2、sin θ は 7 分の 3 ルート 5、面積は 12 ルート 5" caption="7 を底辺と見れば、高さは 8 sinθ。度数は不要" />;
const H6 = () => <Road O={[90, 154]} u={30} base={6} left={5} right={5} h={220} cos="cosθ＝7/25" sin="sinθ＝24/25" S="S＝12" label="3 辺が 5、5、6 の三角形。5 と 5 のはさむ角が θ。右の 5 を底辺と見ると高さは 5 sin θ。cos θ は 25 分の 7、sin θ は 25 分の 24、面積は 12" caption="右の 5 を底辺と見れば、高さは 5 sinθ" />;
const H9 = () => <Road O={[68, 178]} u={28} base={8} left={7} right={6} h={244} cos="cosθ＝1/4" sin="sinθ＝√15/4" S="S＝21√15/4" label="3 辺が 6、7、8 の三角形。6 と 7 のはさむ角が θ。6 を底辺と見ると高さは 7 sin θ。cos θ は 4 分の 1、sin θ は 4 分のルート 15、面積は 4 分の 21 ルート 15" caption="高さに要るのは sinθ だけ。度数は求めない" />;

function H7() {
  const { V, E, P } = sas([130, 164], 38, 4, 3, 90);
  const lean = [50, 130].map((a) => ({ a, q: pol(V, 3 * 38, a) }));
  return (
    <Fig h={208} label="2 辺が 4 と 3、面積が 6 の三角形。底辺 4 に対して必要な高さは 3。長さ 3 の辺がその高さに届くのは、まっすぐ立つ 90 度のときだけ" caption="長さ 3 の辺が高さ 3 に届くのは、90° のときだけ">
      <polygon points={poly(V, E, P)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={[20, P[1]]} b={[330, P[1]]} c={MUTED} dash="5 4" />
      <T p={[330, P[1] - 7]} s="高さ 3（面積が 6 になる）" c={MUTED} size={12} anchor="end" />
      <Arc o={V} r={3 * 38} a1={35} a2={145} c={MUTED} w={1.1} />
      {lean.map(({ a, q }) => (
        <L key={a} a={V} b={q} c={MUTED} w={1.2} dash="3 3" />
      ))}
      <L a={V} b={P} c={HOT} w={3} />
      <Sq v={V} p={E} q={P} c={HOT} />
      <Lab a={V} b={P} away={E} s="3" c={HOT} t={0.62} />
      <Lab a={V} b={E} away={P} s="4" />
      <T p={[272, 92]} s="sinθ＝1" c={HOT} bold />
    </Fig>
  );
}

const H8 = () => (
  <Fig h={246} label="四角形を長さ 12 の対角線で分けた 2 つの直角三角形。面積は 30 と 54 で、合わせて 84" caption="12 をどちらも「高さ」に使って、30＋54">
    <polygon points={poly(A8, D8, C8, B8)} fill={FILL} stroke={INK} strokeWidth="1.6" />
    <L a={D8} b={B8} c={HOT} w={2.8} />
    <Sq v={D8} p={A8} q={B8} c={HOT} />
    <Sq v={B8} p={C8} q={D8} c={HOT} />
    <Lab a={A8} b={D8} away={B8} s="5" d={11} />
    <Lab a={B8} b={C8} away={D8} s="9" />
    <Lab a={D8} b={B8} away={A8} s="12" d={15} t={0.36} c={HOT} />
    <T p={[125, 82]} s="30" c={HOT} bold />
    <T p={[186, 160]} s="54" c={HOT} bold />
    <T p={[274, 70]} s="S＝30＋54＝84" c={HOT} bold />
  </Fig>
);

const K = "algebra1_trig_cosine_app_01";
export const FIGURES: Record<string, () => ReactElement> = {
  [`<<HGS_${K}_1>>`]: S1,
  [`<<HGS_${K}_2>>`]: S2,
  [`<<HGS_${K}_3>>`]: S3,
  [`<<HGS_${K}_4>>`]: S4,
  [`<<HGS_${K}_5>>`]: S5,
  [`<<HGS_${K}_6>>`]: S6,
  [`<<HGS_${K}_8>>`]: S8,
  [`<<HGS_${K}_9>>`]: S9,
  [`<<HGS_${K}_10>>`]: S10,
  [`<<HGH_${K}_1>>`]: H1,
  [`<<HGH_${K}_2>>`]: H2,
  [`<<HGH_${K}_3>>`]: H3,
  [`<<HGH_${K}_4>>`]: H4,
  [`<<HGH_${K}_5>>`]: H5,
  [`<<HGH_${K}_6>>`]: H6,
  [`<<HGH_${K}_7>>`]: H7,
  [`<<HGH_${K}_8>>`]: H8,
  [`<<HGH_${K}_9>>`]: H9,
  [`<<HGH_${K}_10>>`]: H10,
};
