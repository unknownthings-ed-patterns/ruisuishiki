/**
 * 高校 三角比 系列2「サイン・コサインと辺の読み」の図（2026-12-23）。
 * HGS＝問題の図（条件だけ・求める値は「?」）／HGH＝ヒント3の図（角 θ と、いま使う 2 辺を赤で）。
 */

import type { ReactElement } from "react";
import { Fig, HOT, INK, MUTED, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ratio, Tri, ans, ask, hot, tri } from "./high_trig_tan";

const r3 = Math.sqrt(3);

/* 斜辺 8・30°（step1・2） */
const V1: Pt = [40, 150];
const ADJ1 = 4 * r3 * 28;
const H1 = () => (
  <Fig h={196} label="直角三角形。角 シータ は 30 度、斜辺が 8、向かいの辺が 4" caption="斜辺 8 の半分が、30° の向かい">
    <Tri V={V1} dir={0} adj={ADJ1} th={30} angle={hot("θ＝30°")} ad={58} opp={ans("向かい 4")} hyp={hot("斜辺 8")} />
  </Fig>
);
const S2 = () => (
  <Fig h={200} label="直角三角形。角 シータ は 30 度、斜辺が 8、となりの辺は はてな" caption="θ のとなりの辺は？">
    <Tri V={V1} dir={0} adj={ADJ1} th={30} angle={{ t: "θ＝30°" }} ad={58} near={ask()} hyp={{ t: "8" }} />
  </Fig>
);
const H2 = () => (
  <Fig h={204} label="直角三角形。角 シータ は 30 度、斜辺が 8、となりの辺が 4 ルート 3、向かいの辺が 4" caption="同じ斜辺 8 から、横は cos で切り出す">
    <Tri V={V1} dir={0} adj={ADJ1} th={30} angle={hot("θ＝30°")} ad={58} opp={{ t: "4" }} near={ans("となり 4√3")} hyp={hot("斜辺 8")} />
  </Fig>
);

/** 正三角形（1 辺 2）の左半分。60° は左下。 */
const V3: Pt = [66, 178];
function Half60() {
  const { R, P } = tri(V3, 0, 78, 60);
  return <polyline points={poly(P, [R[0] + 78, R[1]], R)} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />;
}
const H3 = () => (
  <Fig h={222} label="正三角形を半分にした直角三角形。60 度の向かいの辺が ルート 3、斜辺が 2、となりの辺が 1。サイン 60 度は 2 分の ルート 3" caption="正三角形の半分。60° の向かいは √3">
    <Half60 />
    <Tri V={V3} dir={0} adj={78} th={60} angle={hot("60°")} opp={hot("√3")} near={{ t: "1" }} hyp={hot("斜辺 2")} />
    <Ratio p={[232, 86]} lhs="sin 60°" n="√3" d="2" />
  </Fig>
);

function H4() {
  const V: Pt = [50, 166];
  const { P } = tri(V, 0, 130, 45);
  return (
    <Fig h={210} label="正方形を対角線で半分にした直角三角形。45 度のとなりの辺が 1、向かいの辺が 1、斜辺が ルート 2。コサイン 45 度は ルート 2 分の 1" caption="正方形の半分。斜辺は対角線の √2">
      <polyline points={poly(V, [V[0], P[1]], P)} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />
      <Tri V={V} dir={0} adj={130} th={45} angle={hot("45°")} opp={{ t: "1" }} near={hot("となり 1")} hyp={hot("√2")} />
      <Ratio p={[228, 86]} lhs="cos 45°" n="1" d="√2" />
    </Fig>
  );
}

/* 斜辺が未知（step5・9）。既存の問題の図と同じ向き＝直角が左下、θ が右下 */
const H5 = () => (
  <Fig h={230} label="直角が左下の直角三角形。右下の角 シータ は 60 度、となりの辺が 3、斜辺が 6" caption="斜辺はとなりの 2 倍。いちばん長い辺">
    <Tri V={[206, 184]} dir={180} adj={90} th={60} s={-1} angle={hot("60°")} near={hot("となり 3")} hyp={ans("斜辺 6")}>
      <T p={[220, 188]} s="θ" c={HOT} size={15} />
    </Tri>
  </Fig>
);
const S6 = () => (
  <Fig h={176} label="直角三角形。角 シータ は 30 度、向かいの辺が 5、斜辺は はてな" caption="斜辺の長さは？">
    <Tri V={[60, 140]} dir={0} adj={5 * r3 * 21} th={30} angle={{ t: "θ＝30°" }} ad={58} opp={{ t: "5" }} hyp={ask()} />
  </Fig>
);
const H6 = () => (
  <Fig h={176} label="直角三角形。角 シータ は 30 度、向かいの辺が 5、斜辺が 10" caption="向かい 5 が斜辺の半分。だから斜辺は 10">
    <Tri V={[60, 140]} dir={0} adj={5 * r3 * 21} th={30} angle={hot("θ＝30°")} ad={58} opp={hot("向かい 5")} hyp={ans("斜辺 10")} />
  </Fig>
);
const H7 = () => (
  <Fig h={222} label="となりの辺が 1、斜辺が 2 の直角三角形。点線まで入れると 1 辺が 2 の正三角形。角 シータ は 60 度" caption="となりが斜辺の半分 → 正三角形の半分">
    <Half60 />
    <Tri V={V3} dir={0} adj={78} th={60} angle={ans("60°")} opp={{ t: "√3" }} near={hot("となり 1")} hyp={hot("斜辺 2")}>
      <T p={[52, 182]} s="θ" c={HOT} size={15} />
    </Tri>
    <Ratio p={[238, 86]} lhs="cos θ" n="1" d="2" />
  </Fig>
);

/* 回転して置かれた 45°（step8） */
const V8: Pt = [104, 40];
const S8 = () => (
  <Fig h={210} label="かたむいて置かれた直角三角形。角 シータ は 45 度、斜辺が 4、向かいの辺は はてな" caption="θ の向かいの辺は？">
    <Tri V={V8} dir={-70} adj={(4 * 44) / Math.SQRT2} th={45} angle={{ t: "45°" }} ad={42} opp={ask()} hyp={{ t: "4" }}>
      <T p={[90, 38]} s="θ" size={15} />
    </Tri>
  </Fig>
);
const H8 = () => (
  <Fig h={210} label="かたむいた直角三角形。角 シータ は 45 度、斜辺が 4、向かいの辺が 2 ルート 2" caption="θ と向き合う辺が「向かい」。下の辺になる">
    <Tri V={V8} dir={-70} adj={(4 * 44) / Math.SQRT2} th={45} angle={hot("45°")} ad={42} opp={ans("向かい 2√2")} hyp={hot("斜辺 4")}>
      <T p={[90, 38]} s="θ" c={HOT} size={15} />
    </Tri>
  </Fig>
);

const H9 = () => (
  <Fig h={192} label="直角が左下の直角三角形。右下の角 シータ は 30 度、となりの辺が 6、斜辺が 4 ルート 3" caption="となりと斜辺を結ぶ比は cos だけ">
    <Tri V={[282, 146]} dir={180} adj={198} th={30} s={-1} angle={hot("θ＝30°")} ad={64} near={hot("となり 6")} hyp={ans("斜辺 4√3")} />
  </Fig>
);
const H10 = () => (
  <Fig h={228} label="60 度の直角三角形。向かいの辺が ルート 3、となりの辺が 1、斜辺が 2。サイン わる コサイン は ルート 3" caption="斜辺の 2 が消えて、向かい ÷ となりが残る">
    <Tri V={[60, 178]} dir={0} adj={78} th={60} angle={hot("60°")} opp={hot("向かい √3")} near={hot("となり 1")} hyp={{ t: "斜辺 2", c: MUTED, line: INK }}>
      <T p={[46, 182]} s="θ" c={HOT} size={15} />
    </Tri>
    <Ratio p={[232, 40]} lhs="sin 60°" n="√3" d="2" c={INK} />
    <Ratio p={[232, 98]} lhs="cos 60°" n="1" d="2" c={INK} />
    <Ratio p={[232, 160]} lhs="sin÷cos" n="√3" d="1" />
  </Fig>
);

/* 既存の図が問題の値と合わない step1・5・9 の、値どおりの問題の図 */
const S1 = () => (
  <Fig h={196} label="直角三角形。角 シータ は 30 度、斜辺が 8、向かいの辺は はてな" caption="θ の向かいの辺は？">
    <Tri V={V1} dir={0} adj={ADJ1} th={30} angle={{ t: "θ＝30°" }} ad={58} opp={ask()} hyp={{ t: "8" }} />
  </Fig>
);
const S5 = () => (
  <Fig h={230} label="直角が左下の直角三角形。右下の角 シータ は 60 度、となりの辺が 3、斜辺は はてな" caption="斜辺の長さは？">
    <Tri V={[206, 184]} dir={180} adj={90} th={60} s={-1} angle={{ t: "60°" }} near={{ t: "3" }} hyp={ask()}>
      <T p={[220, 188]} s="θ" size={15} />
    </Tri>
  </Fig>
);
const S9 = () => (
  <Fig h={192} label="直角が左下の直角三角形。右下の角 シータ は 30 度、となりの辺が 6、斜辺は はてな" caption="斜辺の長さは？">
    <Tri V={[282, 146]} dir={180} adj={198} th={30} s={-1} angle={{ t: "θ＝30°" }} ad={64} near={{ t: "6" }} hyp={ask()} />
  </Fig>
);

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_algebra1_trig_sincos_01_1>>": S1,
  "<<HGS_algebra1_trig_sincos_01_5>>": S5,
  "<<HGS_algebra1_trig_sincos_01_9>>": S9,
  "<<HGS_algebra1_trig_sincos_01_2>>": S2,
  "<<HGS_algebra1_trig_sincos_01_6>>": S6,
  "<<HGS_algebra1_trig_sincos_01_8>>": S8,
  "<<HGH_algebra1_trig_sincos_01_1>>": H1,
  "<<HGH_algebra1_trig_sincos_01_2>>": H2,
  "<<HGH_algebra1_trig_sincos_01_3>>": H3,
  "<<HGH_algebra1_trig_sincos_01_4>>": H4,
  "<<HGH_algebra1_trig_sincos_01_5>>": H5,
  "<<HGH_algebra1_trig_sincos_01_6>>": H6,
  "<<HGH_algebra1_trig_sincos_01_7>>": H7,
  "<<HGH_algebra1_trig_sincos_01_8>>": H8,
  "<<HGH_algebra1_trig_sincos_01_9>>": H9,
  "<<HGH_algebra1_trig_sincos_01_10>>": H10,
};
