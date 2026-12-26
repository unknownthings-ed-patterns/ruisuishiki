/**
 * 高校 三角比 系列3「1つから残りと有名角」の図（2026-12-23）。
 * HGS＝問題の図（条件だけ・求める値は「?」）／HGH＝ヒント3の図（角 θ と、いま使う 2 辺を赤で）。
 * 有名角は、正方形の半分・正三角形の半分から生える形でかく（切り落とした半分は点線）。
 */

import type { ReactElement } from "react";
import { ACC, Arc, FILL, Fig, HOT, INK, L, MUTED, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ratio, Tri, ans, hot, tri } from "./high_trig_tan";
import type { Lab } from "./high_trig_tan";

const deg = (o: number, n: number) => (Math.atan2(o, n) * 180) / Math.PI;

/** 1 つの比からかいた直角三角形。既存の問題の図と同じ向き＝直角が左下、θ が右下。 */
function Three({ o, n, u, opp, near, hyp, x = 70, y, children }: { o: number; n: number; u: number; opp: Lab; near: Lab; hyp: Lab; x?: number; y: number; children?: ReactElement }) {
  return (
    <Tri V={[x + n * u, y]} dir={180} adj={n * u} th={deg(o, n)} s={-1} angle={hot("θ")} ar={26} ad={38} opp={opp} near={near} hyp={hyp}>
      {children}
    </Tri>
  );
}
const H1 = () => (
  <Fig h={204} label="直角三角形。角 シータ の向かいの辺が 3、斜辺が 5、となりの辺が 4。コサイン シータ は 5 分の 4" caption="三平方で、となりが 4 と決まる">
    <Three o={3} n={4} u={40} y={156} opp={{ t: "3" }} near={hot("となり 4")} hyp={hot("斜辺 5")} />
    <Ratio p={[256, 70]} lhs="cos θ" n="4" d="5" />
  </Fig>
);
const H2 = () => (
  <Fig h={204} label="直角三角形。角 シータ の向かいの辺が 3、となりの辺が 4、斜辺が 5。タンジェント シータ は 4 分の 3" caption="形はもう決まっている。読む辺を変えるだけ">
    <Three o={3} n={4} u={40} y={156} opp={hot("向かい 3")} near={hot("となり 4")} hyp={{ t: "5" }} x={84} />
    <Ratio p={[260, 70]} lhs="tan θ" n="3" d="4" />
  </Fig>
);
const H3 = () => (
  <Fig h={220} label="直角三角形。角 シータ の向かいの辺が 2、となりの辺が 1、斜辺が ルート 5。サイン シータ は ルート 5 分の 2" caption="三平方で、斜辺が √5 と決まる">
    <Three o={2} n={1} u={76} y={176} opp={hot("向かい 2")} near={{ t: "となり 1" }} hyp={hot("斜辺 √5")} x={92} />
    <Ratio p={[244, 96]} lhs="sin θ" n="2" d="√5" />
  </Fig>
);

function H4() {
  const V: Pt = [50, 166];
  const { P } = tri(V, 0, 130, 45);
  return (
    <Fig h={210} label="1 辺が 1 の正方形を対角線で半分にした直角三角形。45 度の向かいの辺が 1、斜辺が ルート 2。サイン 45 度は ルート 2 分の 1" caption="1 辺 1 の正方形を、対角線で半分に切る">
      <polyline points={poly(V, [V[0], P[1]], P)} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />
      <Tri V={V} dir={0} adj={130} th={45} angle={hot("45°")} opp={hot("向かい 1")} near={{ t: "1" }} hyp={hot("√2")} />
      <Ratio p={[232, 34]} lhs="sin 45°" n="1" d="√2" />
    </Fig>
  );
}

/** 1 辺 2 の正三角形を頂点から真下に切った右半分。既存の問題の図と同じ向き（30° が上、60° が右下）。 */
const U5 = 84;
const TOP: Pt = [120, 28];
const FOOT: Pt = [TOP[0], TOP[1] + U5 * Math.sqrt(3)];
const RIGHT: Pt = [TOP[0] + U5, FOOT[1]];
const LeftHalf = () => <polyline points={poly(TOP, [TOP[0] - U5, FOOT[1]], FOOT)} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />;
const Sixty = () => (
  <g>
    <Arc o={RIGHT} r={18} a1={120} a2={180} />
    <T p={[pol(RIGHT, 33, 150)[0], pol(RIGHT, 33, 150)[1] + 5]} s="60°" size={12} />
  </g>
);
const H5 = () => (
  <Fig h={218} label="1 辺が 2 の正三角形を半分にした直角三角形。30 度の向かいの辺が 1、斜辺が 2、残りの辺が ルート 3。サイン 30 度は 2 分の 1" caption="底辺 2 の半分が、30° の向かい">
    <LeftHalf />
    <Tri V={TOP} dir={-90} adj={U5 * Math.sqrt(3)} th={30} angle={hot("30°")} ar={30} ad={50} opp={hot("向かい 1")} near={{ t: "√3" }} hyp={hot("斜辺 2")}>
      <Sixty />
    </Tri>
    <Ratio p={[240, 110]} lhs="sin 30°" n="1" d="2" />
  </Fig>
);
const H6 = () => (
  <Fig h={218} label="正三角形を半分にした直角三角形。30 度のとなりの辺が ルート 3、斜辺が 2、向かいの辺が 1。コサイン 30 度は 2 分の ルート 3" caption="30° のとなりは、縦の長い辺 √3">
    <LeftHalf />
    <Tri V={TOP} dir={-90} adj={U5 * Math.sqrt(3)} th={30} angle={hot("30°")} ar={30} ad={50} opp={{ t: "1" }} near={hot("√3")} hyp={hot("斜辺 2")}>
      <Sixty />
    </Tri>
    <Ratio p={[240, 110]} lhs="cos 30°" n="√3" d="2" />
  </Fig>
);
const H7 = () => (
  <Fig h={218} label="正三角形を半分にした直角三角形。向かいの辺が ルート 3、となりの辺が 1 になるのは、60 度の角から見たとき" caption="向かい √3・となり 1 に見えるのは 60° の角">
    <LeftHalf />
    <Tri V={RIGHT} dir={180} adj={U5} th={60} s={-1} angle={ans("60°")} ar={20} ad={38} opp={hot("√3")} near={hot("となり 1")} hyp={{ t: "2" }}>
      <T p={[RIGHT[0] + 14, RIGHT[1] + 5]} s="θ" c={HOT} size={15} />
      <Arc o={TOP} r={30} a1={-90} a2={-60} />
      <T p={[pol(TOP, 50, -75)[0], pol(TOP, 50, -75)[1] + 5]} s="30°" size={12} />
    </Tri>
    <Ratio p={[240, 110]} lhs="tan θ" n="√3" d="1" />
  </Fig>
);

/** 三角形 ABC（AB＝6、∠A＝60°）と、B から AC への垂線 BH。C の位置は決まっていないので、鋭角三角形になるところに置く。 */
function Foot({ hint }: { hint: boolean }) {
  const u = 26;
  const A: Pt = [62, 176];
  const B = pol(A, 6 * u, 60);
  const H: Pt = [B[0], A[1]];
  const C: Pt = [A[0] + 8.6 * u, A[1]];
  const c = hint ? HOT : INK;
  return (
    <Fig
      h={224}
      label={hint ? "三角形 ABC。AB が 6、角 A が 60 度。直角三角形 ABH で、AH は角 A のとなりで 3" : "三角形 ABC。AB が 6、角 A が 60 度。B から辺 AC に下ろした垂線の足が H。AH は はてな"}
      caption={hint ? "垂線が、直角三角形 ABH を切り出す" : "AH の長さは？"}
    >
      {hint && <polygon points={poly(A, H, B)} fill={FILL} />}
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <L a={B} b={H} w={1.4} dash="5 4" />
      <Sq v={H} p={C} q={B} />
      {hint && <L a={A} b={B} c={HOT} w={3} />}
      {hint && <L a={A} b={H} c={HOT} w={3} />}
      <Arc o={A} r={24} a1={0} a2={60} c={c} w={hint ? 2.2 : 1.4} />
      <T p={[A[0] + 38, A[1] - 16]} s="60°" size={13} c={c} />
      <T p={[(A[0] + B[0]) / 2 - (hint ? 34 : 14), (A[1] + B[1]) / 2]} s={hint ? "斜辺 6" : "6"} c={c} />
      <T p={[(A[0] + H[0]) / 2 + (hint ? 0 : 2), A[1] + 21]} s={hint ? "となり 3" : "?"} c={hint ? HOT : ACC} size={16} bold />
      <T p={[A[0] - 13, A[1] + 6]} s="A" />
      <T p={[B[0], B[1] - 8]} s="B" />
      <T p={[C[0] + 12, C[1] + 6]} s="C" />
      <T p={[H[0] + 8, H[1] + 18]} s="H" />
    </Fig>
  );
}
const S8 = () => <Foot hint={false} />;
const H8 = () => <Foot hint />;

const H9 = () => (
  <Fig h={196} label="直角三角形。角 シータ の向かいの辺が 5、斜辺が 13、となりの辺が 12。コサイン シータ は 13 分の 12" caption="13² − 5² ＝ 144。となりは 12">
    <Three o={5} n={12} u={19} y={146} x={36} opp={{ t: "5" }} near={hot("となり 12")} hyp={hot("斜辺 13")} />
    <Ratio p={[246, 46]} lhs="cos θ" n="12" d="13" />
  </Fig>
);
const S10 = () => (
  <Fig h={190} label="3 辺が 8、15、17 の直角三角形。向かいの辺が 8 の角に印がある。その角の サイン は はてな" caption="印の角の sin は？">
    <Tri V={[284, 142]} dir={180} adj={210} th={deg(8, 15)} s={-1} angle={{ t: "?", c: ACC, b: true }} ar={34} ad={50} opp={{ t: "8" }} near={{ t: "15" }} hyp={{ t: "17" }} />
  </Fig>
);
const H10 = () => (
  <Fig h={196} label="3 辺が 8、15、17 の直角三角形。角 シータ の向かいの辺が 8、斜辺が 17。サイン シータ は 17 分の 8" caption="8²＋15²＝17² の三角形に、角 θ を入れて読む">
    <Three o={8} n={15} u={13.5} y={150} x={78} opp={hot("向かい 8")} near={{ t: "15" }} hyp={hot("斜辺 17")} />
    <Ratio p={[254, 46]} lhs="sin θ" n="8" d="17" />
  </Fig>
);

/* 既存の図が問題の値と合わない step1・5 の、値どおりの問題の図。解き方（辺に長さを書きこむ・角を読む）は見せない */
const S1 = () => (
  <Fig h={204} label="サイン シータ が 5 分の 3 の直角三角形。右下の角が シータ。辺の長さは書かれていない" caption="sin θ＝3/5 の直角三角形。cos θ は？">
    <Tri V={[260, 156]} dir={180} adj={160} th={deg(3, 4)} s={-1} angle={{ t: "θ" }} ar={26} ad={38} />
  </Fig>
);
const S5 = () => (
  <Fig h={218} label="正三角形を頂点から真下に切って半分にした図。右半分が直角三角形" caption="正三角形を半分に切った。30° の角はどこ？">
    <g transform="translate(60 0)">
      <LeftHalf />
      <polygon points={poly(TOP, FOOT, RIGHT)} fill={FILL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Sq v={FOOT} p={RIGHT} q={TOP} />
    </g>
  </Fig>
);

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_algebra1_trig_special_01_1>>": S1,
  "<<HGS_algebra1_trig_special_01_5>>": S5,
  "<<HGS_algebra1_trig_special_01_8>>": S8,
  "<<HGS_algebra1_trig_special_01_10>>": S10,
  "<<HGH_algebra1_trig_special_01_1>>": H1,
  "<<HGH_algebra1_trig_special_01_2>>": H2,
  "<<HGH_algebra1_trig_special_01_3>>": H3,
  "<<HGH_algebra1_trig_special_01_4>>": H4,
  "<<HGH_algebra1_trig_special_01_5>>": H5,
  "<<HGH_algebra1_trig_special_01_6>>": H6,
  "<<HGH_algebra1_trig_special_01_7>>": H7,
  "<<HGH_algebra1_trig_special_01_8>>": H8,
  "<<HGH_algebra1_trig_special_01_9>>": H9,
  "<<HGH_algebra1_trig_special_01_10>>": H10,
};
