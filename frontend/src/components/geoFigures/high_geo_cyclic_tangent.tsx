/**
 * 高校「内接四角形と接弦定理」（geo_cyclic_tangent_01）の問題の図（HGS）とヒント3の図（HGH）。
 * 円周上の点は、弧の大きさ（中心角）から角度で置く。接線は接点 A を円の真下に置き、水平に引く（半径と垂直）。
 * 接弦定理で等しい角は、同じ赤の印にする。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, INK, L, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ang, CP, Circ } from "./high_geo_inscribed";

const O: Pt = [180, 122];
const R = 96;

/** 内接四角形。given の角が青い弧、向かいの角が赤い弧を見る（ヒント）。角は度、A→B→C→D の順に時計回り。 */
function Quad({ at4, given, find, hint = false, label, caption }: { at4: [number, number, number, number]; given: 0 | 1; find: string; hint?: boolean; label: string; caption: string }) {
  const p = at4.map((x) => pol(O, R, x));
  const i = given, j = i + 2;
  const [n1, n2] = [at4[(i + 1) % 4], at4[(i + 3) % 4]];
  const g = (n1 - n2 + 720) % 360;
  const other = 360 - g;
  return (
    <Fig h={262} label={label} caption={caption}>
      <Circ o={O} r={R} />
      {hint && (
        <g>
          <Arc o={O} r={R} a1={n2} a2={n2 + g} c={ACC} w={4.5} />
          <Arc o={O} r={R} a1={n1} a2={n1 + other} c={HOT} w={4.5} />
        </g>
      )}
      <polygon points={poly(...p)} fill="none" stroke={INK} strokeWidth="1.7" />
      <Ang v={p[i]} p={p[(i + 1) % 4]} q={p[(i + 3) % 4]} r={20} d={36} s={`${g / 2}°`} c={hint ? ACC : INK} bold={hint} />
      <Ang v={p[j]} p={p[(j + 1) % 4]} q={p[j - 1]} r={20} d={36} s={hint ? find : "?"} c={hint ? HOT : INK} bold size={15} />
      {["A", "B", "C", "D"].map((s, k) => (
        <CP key={s} o={O} r={R} a={at4[k]} s={s} d={14} />
      ))}
    </Fig>
  );
}

/** step3：∠A＝83°（弧 BCD＝166°）。BC を水平に置き、C の先に E。 */
function Outside({ hint = false }: { hint?: boolean }) {
  const o: Pt = [138, 122];
  const a = 112, b = 215, c = 325, d = 21;
  const A = pol(o, R, a), B = pol(o, R, b), C = pol(o, R, c), D = pol(o, R, d);
  const E: Pt = [320, C[1]];
  return (
    <Fig
      h={262}
      label={hint ? "円に内接する四角形 ABCD。角 A は 83 度、内角 BCD は 97 度、外角 DCE は 83 度で、角 A と等しい" : "円に内接する四角形 ABCD。角 A は 83 度。辺 BC を C の側へ延ばした先に E。外角 DCE は はてな"}
      caption={hint ? "外角 ∠DCE は、向かいの ∠A と同じ" : "BC を延ばしてできる外角 ∠DCE は何度？"}
    >
      <Circ o={o} r={R} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.7" />
      <L a={C} b={E} c={ACC} w={1.7} />
      <Ang v={A} p={B} q={D} r={22} d={38} s="83°" c={hint ? HOT : INK} />
      {hint && <Ang v={C} p={B} q={D} r={14} d={31} s="97°" />}
      <Ang v={C} p={D} q={E} r={22} d={hint ? 45 : 40} s={hint ? "83°" : "?"} c={hint ? HOT : ACC} bold size={15} />
      <CP o={o} r={R} a={a} s="A" />
      <CP o={o} r={R} a={b} s="B" />
      <Dot p={C} />
      <T p={[C[0], C[1] + 19]} s="C" />
      <CP o={o} r={R} a={d} s="D" />
      <Dot p={E} />
      <T p={[E[0] + 12, E[1] + 5]} s="E" />
    </Fig>
  );
}

/** step4：∠A＝97°。問題の図には円をかかない。 */
function Need({ hint = false }: { hint?: boolean }) {
  const a = 106, b = 183, d = 17, c = 286;
  const A = pol(O, R, a), B = pol(O, R, b), C = pol(O, R, c), D = pol(O, R, d);
  return (
    <Fig
      h={262}
      label={hint ? "角 A が 97 度、角 C が 83 度のとき、和が 180 度になり、4 点 A、B、C、D は同じ円の上に乗る" : "四角形 ABCD。角 A は 97 度。角 C は はてな"}
      caption={hint ? "97°＋83°＝180° のとき、4 点が円に乗る" : "∠C が何度なら、4 点は 1 つの円に乗る？"}
    >
      {hint && <Circ o={O} r={R} c={HOT} dash="6 4" w={1.8} />}
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.7" />
      <Ang v={A} p={B} q={D} r={20} d={35} s="97°" />
      <Ang v={C} p={B} q={D} r={20} d={36} s={hint ? "83°" : "?"} c={hint ? HOT : ACC} bold size={15} />
      <CP o={O} r={R} a={a} s="A" />
      <CP o={O} r={R} a={b} s="B" />
      <CP o={O} r={R} a={c} s="C" />
      <CP o={O} r={R} a={d} s="D" />
    </Fig>
  );
}

/** 円の真下の点 A での接線（水平）。右端に T（name があるとき）。 */
function Tan({ o, r, name, x1 = 40, x2 = 318 }: { o: Pt; r: number; name?: string; x1?: number; x2?: number }) {
  const y = o[1] + r;
  return (
    <g>
      <L a={[x1, y]} b={[x2, y]} c={ACC} w={1.8} />
      {name && <T p={[x2 + 11, y + 5]} s={name} />}
      <Dot p={[o[0], y]} />
      <T p={[o[0], y + 19]} s="A" />
    </g>
  );
}

/** 接弦定理：なす角 t（弧 AB＝2t）。side=1 は右、-1 は左。p は反対側の弧の上の点。 */
function TanChord({ t, side, p, names, hint = false, label, caption }: { t: number; side: 1 | -1; p: number; names: boolean; hint?: boolean; label: string; caption: string }) {
  const b = 270 + side * 2 * t;
  const A = pol(O, R, 270), B = pol(O, R, b), P = pol(O, R, p);
  const E: Pt = [O[0] + side * 130, A[1]];
  return (
    <Fig h={270} label={label} caption={caption}>
      <Circ o={O} r={R} />
      {hint && <Arc o={O} r={R} a1={Math.min(270, b)} a2={Math.max(270, b)} c={HOT} w={4.5} />}
      <Tan o={O} r={R} name={names ? "T" : undefined} />
      <L a={A} b={B} w={1.9} />
      <polyline points={poly(A, P, B)} fill="none" stroke={INK} strokeWidth="1.4" />
      <Ang v={A} p={E} q={B} r={26} d={t < 50 ? 52 : 43} turn={t < 50 ? side * 6 : 0} s={`${t}°`} c={hint ? HOT : INK} w={hint ? 2 : 1.5} />
      <Ang v={P} p={A} q={B} r={24} d={hint ? 47 : 40} s={hint ? `${t}°` : "?"} c={hint ? HOT : INK} w={hint ? 2 : 1.5} bold size={15} />
      <CP o={O} r={R} a={b} s="B" />
      {names ? <CP o={O} r={R} a={p} s="P" /> : <Dot p={P} />}
    </Fig>
  );
}

/** step7：∠TAB＝55°（弧 AB＝110°）、AC は直径。 */
function DiaTan({ hint = false }: { hint?: boolean }) {
  const A = pol(O, R, 270), B = pol(O, R, 20), C = pol(O, R, 90);
  return (
    <Fig
      h={270}
      label={hint ? "角 TAB と角 ACB はどちらも 55 度。AC は直径なので角 ABC は 90 度。角 BAC は 35 度" : "点 A での接線 AT と弦 AB のなす角は 55 度。AC は円の直径。角 BAC は はてな"}
      caption={hint ? "C に 55°、B に 90°。△ABC の残りは 35°" : "AC は直径。∠BAC は何度？"}
    >
      <Circ o={O} r={R} />
      {hint && <Arc o={O} r={R} a1={270} a2={380} c={HOT} w={4.5} />}
      <Tan o={O} r={R} name="T" />
      <L a={A} b={C} c={ACC} w={1.8} />
      <L a={A} b={B} w={1.8} />
      <L a={B} b={C} w={1.5} />
      <Dot p={O} c={ACC} />
      <Ang v={A} p={[320, A[1]]} q={B} r={26} d={43} s="55°" c={hint ? HOT : INK} w={hint ? 2 : 1.5} />
      <Ang v={A} p={B} q={C} r={36} d={hint ? 68 : 54} s={hint ? "35°" : "?"} tc={HOT} bold size={15} />
      {hint && <Ang v={C} p={A} q={B} r={24} d={41} s="55°" c={HOT} w={2} />}
      {hint && <Sq v={B} p={A} q={C} />}
      {hint && <T p={[B[0] - 24, B[1] + 1]} s="90°" size={12} />}
      <CP o={O} r={R} a={20} s="B" />
      <CP o={O} r={R} a={90} s="C" d={13} />
    </Fig>
  );
}

/** step8：∠A＝38°・∠B＝97°（だから弧 AB＝90°・弧 BC＝76°）。 */
function TriTan({ hint = false }: { hint?: boolean }) {
  const A = pol(O, R, 270), B = pol(O, R, 0), C = pol(O, R, 76);
  return (
    <Fig
      h={270}
      label={hint ? "三角形 ABC の角 ACB は 45 度。接線と弦 AB のなす角も 45 度" : "円に内接する三角形 ABC。角 BAC は 38 度、角 ABC は 97 度。点 A での接線と弦 AB のなす角は はてな"}
      caption={hint ? "先に ∠C を出し、それを接線の角へ運ぶ" : "点 A での接線と、弦 AB のなす角は？"}
    >
      <Circ o={O} r={R} />
      {hint && <Arc o={O} r={R} a1={270} a2={360} c={HOT} w={4.5} />}
      <Tan o={O} r={R} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.7" />
      <Ang v={A} p={[320, A[1]]} q={B} r={28} d={hint ? 58 : 48} turn={hint ? 5 : 4} s={hint ? "45°" : "?"} c={hint ? HOT : ACC} w={hint ? 2 : 1.5} bold size={15} />
      <Ang v={A} p={B} q={C} r={38} d={55} s="38°" />
      <Ang v={B} p={A} q={C} r={16} d={32} s="97°" />
      {hint && <Ang v={C} p={A} q={B} r={26} d={43} s="45°" c={HOT} w={2} />}
      <CP o={O} r={R} a={0} s="B" />
      <CP o={O} r={R} a={76} s="C" />
    </Fig>
  );
}

/** step9：弧 AB＝110°・弧 BC＝76°・弧 CDA＝174°。 */
function Chain({ hint = false }: { hint?: boolean }) {
  const o: Pt = [172, 136], r = 112;
  const d = 186;
  const A = pol(o, r, 270), B = pol(o, r, 20), C = pol(o, r, 96), D = pol(o, r, d);
  return (
    <Fig
      h={300}
      label={hint ? "対角線 AC を引く。角 TAB と角 ACB は 55 度、角 BDC と角 BAC は 38 度。角 ABC は 87 度、向かいの角 ADC は 93 度" : "円に内接する四角形 ABCD と、点 A での接線 AT。角 TAB は 55 度、角 BDC は 38 度。角 ADC は はてな"}
      caption={hint ? "AC を引くと、55° と 38° が △ABC に集まる" : "AT は A での接線。∠ADC 全体は何度？"}
    >
      <Circ o={o} r={r} />
      <Tan o={o} r={r} name="T" />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.7" />
      <L a={B} b={D} w={1.3} />
      {hint && <L a={A} b={C} c={HOT} w={2} />}
      <Ang v={A} p={[320, A[1]]} q={B} r={28} d={45} s="55°" c={hint ? HOT : INK} w={hint ? 2 : 1.5} />
      <Ang v={D} p={B} q={C} r={42} d={59} s="38°" c={hint ? ACC : INK} w={hint ? 2 : 1.5} />
      {hint && (
        <g>
          <Ang v={C} p={A} q={B} r={24} d={41} s="55°" c={HOT} w={2} />
          <Ang v={A} p={B} q={C} r={40} d={58} s="38°" c={ACC} w={2} />
          <Ang v={B} p={A} q={C} r={16} d={32} turn={-22} s="87°" />
        </g>
      )}
      <Ang v={D} p={A} q={C} r={20} c={hint ? HOT : ACC} w={2} />
      <T p={[4, 229]} s={hint ? "∠ADC＝93°" : "∠ADC＝?"} c={hint ? HOT : ACC} size={14} bold anchor="start" />
      <CP o={o} r={r} a={20} s="B" />
      <CP o={o} r={r} a={96} s="C" />
      <CP o={o} r={r} a={d} s="D" />
    </Fig>
  );
}

/** step10：円1 が上・円2 が下。t と TA のなす角 55°、∠DTC＝64°。 */
function Kiss({ hint = false }: { hint?: boolean }) {
  const P: Pt = [180, 146];
  const r1 = 64, r2 = 76;
  const o1: Pt = [P[0], P[1] - r1], o2: Pt = [P[0], P[1] + r2];
  const A = pol(o1, r1, 160), B = pol(o1, r1, 62);
  const C = pol(o2, r2, -20), D = pol(o2, r2, -148);
  const far = (x: number): Pt => [x, P[1]];
  return (
    <Fig
      h={342}
      label={hint ? "点 T で接する 2 つの円と共通接線 t。角 ABT、t と TA のなす角、t と TC のなす角、角 TDC は、どれも 55 度。角 DTC は 64 度、角 TCD は 61 度" : "点 T で接する 2 つの円と共通接線 t。A、T、C は一直線に並ぶ。角 ABT は 55 度、角 DTC は 64 度。角 TCD は はてな"}
      caption={hint ? "4 つの赤い角は、どれも 55°" : "A、T、C は一直線。∠TCD は何度？"}
    >
      <Circ o={o1} r={r1} />
      <Circ o={o2} r={r2} />
      <L a={far(36)} b={far(324)} c={ACC} w={1.8} />
      <T p={[334, P[1] + 5]} s="t" it />
      <L a={A} b={C} w={1.8} />
      <polyline points={poly(A, B, P)} fill="none" stroke={INK} strokeWidth="1.4" />
      <polyline points={poly(C, D, P)} fill="none" stroke={INK} strokeWidth="1.4" />
      <Ang v={B} p={A} q={P} r={20} d={35} s="55°" c={hint ? HOT : INK} w={hint ? 2 : 1.5} />
      {hint && <Ang v={P} p={far(36)} q={A} r={22} d={44} s="55°" c={HOT} w={2} />}
      {hint && <Ang v={P} p={far(324)} q={C} r={22} d={44} turn={-2} s="55°" c={HOT} w={2} />}
      {hint && <Ang v={D} p={P} q={C} r={20} d={36} s="55°" c={HOT} w={2} />}
      <Ang v={P} p={D} q={C} r={28} d={43} s="64°" />
      <Ang v={C} p={P} q={D} r={18} d={35} s={hint ? "61°" : "?"} tc={HOT} bold size={15} />
      <Dot p={P} />
      <T p={[P[0] + 11, P[1] - 7]} s="T" />
      <CP o={o1} r={r1} a={160} s="A" />
      <CP o={o1} r={r1} a={62} s="B" />
      <CP o={o2} r={r2} a={-20} s="C" />
      <CP o={o2} r={r2} a={-148} s="D" />
      <T p={[84, 40]} s="円 1" size={12} />
      <T p={[290, 292]} s="円 2" size={12} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_geo_cyclic_tangent_01_1>>": () => <Quad at4={[160, 20, -60, -146]} given={0} find="97°" label="円に内接する四角形 ABCD。角 A は 83 度。角 C は はてな" caption="∠A ＝ 83°。向かい合う ∠C は何度？" />,
  "<<HGS_geo_cyclic_tangent_01_5>>": () => <TanChord t={64} side={1} p={164} names label="円周上の点 A での接線 AT と弦 AB のなす角は 64 度。反対側の弧の上に点 P。角 APB は はてな" caption="∠TAB ＝ 64°。P から AB を見る角は？" />,
  "<<HGS_geo_cyclic_tangent_01_10>>": () => <Kiss />,
  "<<HGS_geo_cyclic_tangent_01_2>>": () => <Quad at4={[165, 97, 29, -104]} given={1} find="68°" label="円に内接する四角形 ABCD。角 B は 112 度。角 D は はてな" caption="∠B ＝ 112°。向かい合う ∠D は何度？" />,
  "<<HGS_geo_cyclic_tangent_01_3>>": () => <Outside />,
  "<<HGS_geo_cyclic_tangent_01_4>>": () => <Need />,
  "<<HGS_geo_cyclic_tangent_01_6>>": () => <TanChord t={46} side={-1} p={48} names={false} label="点 A での接線と弦 AB のなす角は 46 度。反対側の弧の上の点から弦 AB を見る角は はてな" caption="反対側の弧の点から AB を見る角は？" />,
  "<<HGS_geo_cyclic_tangent_01_7>>": () => <DiaTan />,
  "<<HGS_geo_cyclic_tangent_01_8>>": () => <TriTan />,
  "<<HGS_geo_cyclic_tangent_01_9>>": () => <Chain />,
  "<<HGH_geo_cyclic_tangent_01_1>>": () => <Quad at4={[160, 20, -60, -146]} given={0} find="97°" hint label="四角形 ABCD は円に内接。角 A は 83 度で青い弧を、角 C は 97 度で赤い弧を見ている。2 つの弧で円を一周する" caption="青い弧と赤い弧で、ちょうど一周" />,
  "<<HGH_geo_cyclic_tangent_01_2>>": () => <Quad at4={[165, 97, 29, -104]} given={1} find="68°" hint label="四角形 ABCD は円に内接。角 B は 112 度で青い弧を、角 D は 68 度で赤い弧を見ている。2 つの弧で円を一周する" caption="B は長い弧を、D は短い弧を見ている" />,
  "<<HGH_geo_cyclic_tangent_01_3>>": () => <Outside hint />,
  "<<HGH_geo_cyclic_tangent_01_4>>": () => <Need hint />,
  "<<HGH_geo_cyclic_tangent_01_5>>": () => <TanChord t={64} side={1} p={164} names hint label="点 A での接線 AT と弦 AB のなす角は 64 度。その角の中にある弧 AB を、反対側の P から見る角 APB も 64 度" caption="赤い 2 つの角は、同じ赤い弧に対する角" />,
  "<<HGH_geo_cyclic_tangent_01_6>>": () => <TanChord t={46} side={-1} p={48} names={false} hint label="点 A での接線と弦 AB のなす角は 46 度。反対側の弧の上の点から弦 AB を見る角も 46 度" caption="角の中の赤い弧を、向こう側から見る" />,
  "<<HGH_geo_cyclic_tangent_01_7>>": () => <DiaTan hint />,
  "<<HGH_geo_cyclic_tangent_01_8>>": () => <TriTan hint />,
  "<<HGH_geo_cyclic_tangent_01_9>>": () => <Chain hint />,
  "<<HGH_geo_cyclic_tangent_01_10>>": () => <Kiss hint />,
};
