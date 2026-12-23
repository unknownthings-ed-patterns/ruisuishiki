/**
 * 中学幾何 系列43「円周角の定理」：問題の図 <<MGS_43_n>> とヒント3の図 <<MGH_43_n>>。
 * 土台の座標は figuresMiddleGeo43.tsx と同じ（円周上の点は中心からの偏角で置く）。
 * ヒント3の図では、同じ弧を見込む円周角・中心角と、その弧を同じ色にする。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, Tick, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 5];
};
const deg = (v: Pt, p: Pt) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;

/** 角 p-v-q（180° 未満）の弧と、二等分線の上の文字。 */
function Ang({ v, p, q, r = 24, d, s, c = INK, bold = false, size = 13, w = 1.4 }: { v: Pt; p: Pt; q: Pt; r?: number; d?: number; s?: string; c?: string; bold?: boolean; size?: number; w?: number }) {
  const a = deg(v, p);
  const turn = (((deg(v, q) - a) % 360) + 360) % 360;
  const [a1, a2] = turn <= 180 ? [a, a + turn] : [a + turn - 360, a];
  return (
    <g>
      <Arc o={v} r={r} a1={a1} a2={a2} c={c} w={w} />
      {s && <T p={at(v, d ?? r + 16, (a1 + a2) / 2)} s={s} c={c} size={size} bold={bold} />}
    </g>
  );
}
const Circle = ({ o, r, c = INK, dash }: { o: Pt; r: number; c?: string; dash?: string }) => (
  <circle cx={o[0]} cy={o[1]} r={r} fill="none" stroke={c} strokeWidth="1.5" strokeDasharray={dash} />
);
/** 等しい長さの印を、a から t の割合のところに。 */
const TickAt = ({ a, b, t }: { a: Pt; b: Pt; t: number }) => {
  const m: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const u = unit(a, b);
  return <Tick a={[m[0] - u[0], m[1] - u[1]]} b={[m[0] + u[0], m[1] + u[1]]} c={ACC} />;
};
/** 円周上の点の名前（中心 o から外向き）。 */
const Name = ({ o, p, s }: { o: Pt; p: Pt; s: string }) => {
  const u = unit(o, p);
  return <T p={[p[0] + u[0] * 14, p[1] + u[1] * 14 + 5]} s={s} />;
};

/* ---------- step1〜3：直径 PA と円周上の点 B。b＝∠BOA ---------- */

function Diameter({ b, inv = false, hint = false }: { b: number; inv?: boolean; hint?: boolean }) {
  const O: Pt = [180, 118];
  const r = 92;
  const P = pol(O, r, 180), A = pol(O, r, 0), B = pol(O, r, b);
  const half = `${b / 2}°`, whole = `${b}°`;
  return (
    <Fig
      h={240}
      label={
        hint
          ? `円 O と直径 PA、円周上の点 B。OP と OB は半径で等しい。角 OPB と角 OBP はどちらも ${b / 2} 度、角 BOA は ${b} 度。弧 AB と、それを見込む 2 つの角が赤い`
          : `円 O と直径 PA、円周上の点 B。${inv ? `角 BOA は ${b} 度。角 OPB は はてな` : `角 OPB は ${b / 2} 度。角 BOA は はてな`}`
      }
      caption={hint ? (inv ? `${whole} は、等しい底角 2 つ分` : `∠BOA は外角。${half} ＋ ${half}`) : inv ? `直径 PA と円周上の点 B。∠BOA = ${whole}、∠OPB は？` : `直径 PA と円周上の点 B。∠OPB = ${half}、∠BOA は？`}
    >
      <Circle o={O} r={r} />
      <L a={O} b={A} />
      <L a={P} b={B} />
      <L a={P} b={O} c={hint ? ACC : INK} w={hint ? 2.4 : 1.5} />
      <L a={O} b={B} c={hint ? ACC : INK} w={hint ? 2.4 : 1.5} />
      {hint ? (
        <g>
          <TickAt a={O} b={P} t={0.3} />
          <TickAt a={O} b={B} t={b < 50 ? 0.57 : 0.3} />
          <Arc o={O} r={r} a1={0} a2={b} c={HOT} w={4} />
          <Ang v={P} p={A} q={B} r={30} d={inv ? 54 : 52} s={half} c={HOT} bold={inv} size={inv ? 15 : 13} w={1.8} />
          <Ang v={B} p={O} q={P} r={30} d={b < 50 ? 63 : 55} s={half} c={ACC} size={12} bold w={1.8} />
          <Ang v={O} p={A} q={B} r={22} d={inv ? 42 : 47} s={whole} c={HOT} bold={!inv} size={inv ? 13 : 15} w={1.8} />
        </g>
      ) : (
        <g>
          <Ang v={P} p={A} q={B} r={30} c={inv ? ACC : INK} s={inv ? undefined : half} d={47} />
          <Ang v={O} p={A} q={B} r={22} c={inv ? INK : ACC} s={inv ? whole : undefined} d={40} />
          <Q p={inv ? at(P, 44, b / 4) : at(O, 36, b / 2)} />
        </g>
      )}
      <Dot p={O} />
      <T p={[O[0], O[1] + 19]} s="O" />
      <Name o={O} p={P} s="P" />
      <Name o={O} p={A} s="A" />
      <Name o={O} p={B} s="B" />
    </Fig>
  );
}
const H1 = () => <Diameter b={42} hint />;
const S2 = () => <Diameter b={56} />;
const H2 = () => <Diameter b={56} hint />;
const S3 = () => <Diameter b={76} inv />;
const H3 = () => <Diameter b={76} inv hint />;

/* ---------- step4：中心が円周角の内側 ---------- */

function H4() {
  const O: Pt = [180, 122];
  const r = 95;
  const P = pol(O, r, -90), A = pol(O, r, 138), B = pol(O, r, 28), Qq = pol(O, r, 90);
  return (
    <Fig h={266} label="円 O の周上の点 A、B、P に、直径 PQ をかき足した図。角 OAP と角 OPA は 24 度、角 AOQ は 48 度。角 OBP と角 OPB は 31 度、角 BOQ は 62 度" caption="直径 PQ で Step 1 の形が 2 つ。48° ＋ 62° = 110°">
      <Circle o={O} r={r} />
      <L a={P} b={A} />
      <L a={P} b={B} />
      <L a={O} b={A} c={MUTED} w={1.3} />
      <L a={O} b={B} c={MUTED} w={1.3} />
      <L a={P} b={Qq} c={HOT} w={2.2} dash="7 4" />
      <Arc o={O} r={r} a1={90} a2={138} c={HOT} w={4} />
      <Arc o={O} r={r} a1={28} a2={90} c={ACC} w={4} />
      <Ang v={A} p={O} q={P} r={26} d={50} s="24°" />
      <Ang v={B} p={O} q={P} r={26} d={44} s="31°" />
      <Ang v={P} p={A} q={O} r={34} d={64} s="24°" c={HOT} size={12} w={1.8} />
      <Ang v={P} p={B} q={O} r={34} d={60} s="31°" c={ACC} size={12} w={1.8} />
      <Ang v={O} p={A} q={Qq} r={22} d={42} s="48°" c={HOT} bold size={14} w={1.8} />
      <Ang v={O} p={B} q={Qq} r={22} d={40} s="62°" c={ACC} bold size={14} w={1.8} />
      <Dot p={O} />
      <T p={[O[0] + 13, O[1] + 17]} s="O" />
      <Name o={O} p={P} s="P" />
      <Name o={O} p={A} s="A" />
      <Name o={O} p={B} s="B" />
      <Name o={O} p={Qq} s="Q" />
    </Fig>
  );
}

/* ---------- step5：直径 AB と円周上の点 C ---------- */

function Half({ hint = false }: { hint?: boolean }) {
  const O: Pt = [180, 118];
  const r = 92;
  const A = pol(O, r, 180), B = pol(O, r, 0), C = pol(O, r, 74);
  return (
    <Fig
      h={244}
      label={hint ? "直径 AB と円周上の点 C。C と反対側の半円の弧と、その中心角 180 度、円周角 ACB の 90 度が赤い。角 CAB は 37 度、角 ABC は 53 度" : "円 O の直径 AB と円周上の点 C を結んだ三角形 ABC。角 CAB は 37 度。角 ABC は はてな"}
      caption={hint ? "半円の中心角は 180°。円周角はその半分" : "AB は直径。∠CAB = 37°、∠ABC は？"}
    >
      <polygon points={poly(A, B, C)} fill={hint ? FILL : "none"} stroke="none" />
      <Circle o={O} r={r} />
      <L a={A} b={B} />
      <L a={A} b={C} />
      <L a={B} b={C} />
      <Ang v={A} p={B} q={C} r={28} d={45} s="37°" />
      {hint ? (
        <g>
          <Arc o={O} r={r} a1={180} a2={360} c={HOT} w={4} />
          <Arc o={O} r={26} a1={180} a2={360} c={HOT} w={1.8} />
          <T p={at(O, 42, 270)} s="180°" c={HOT} />
          <Sq v={C} p={A} q={B} c={HOT} />
          <T p={at(C, 32, 262)} s="90°" c={HOT} bold />
          <Ang v={B} p={A} q={C} r={24} d={42} s="53°" c={HOT} bold size={15} w={1.8} />
        </g>
      ) : (
        <g>
          <Ang v={B} p={A} q={C} r={24} c={ACC} />
          <Q p={at(B, 38, 153.5)} />
        </g>
      )}
      <Dot p={O} />
      <T p={[O[0], O[1] + 18]} s="O" />
      <Name o={O} p={A} s="A" />
      <Name o={O} p={B} s="B" />
      <Name o={O} p={C} s="C" />
    </Fig>
  );
}
const S5 = () => <Half />;
const H5 = () => <Half hint />;

/* ---------- step6：同じ弧 AB（82°）を C・D から見込む ---------- */

function Same({ hint = false }: { hint?: boolean }) {
  const O: Pt = [180, 116];
  const r = 94;
  const A = pol(O, r, 229), B = pol(O, r, 311), C = pol(O, r, 162), D = pol(O, r, 26);
  return (
    <Fig
      h={250}
      label={hint ? "円周上の 4 点 A、B、C、D。弧 AB と、それを見込む角 ACB と角 ADB が赤く、どちらも 41 度。中心角 AOB は 82 度" : "円周上の 4 点 A、B、C、D。C と D は直線 AB の同じ側にある。角 ACB は 41 度。角 ADB は はてな"}
      caption={hint ? "どちらも、同じ弧 AB の中心角 82° の半分" : "4 点は円周上。∠ACB = 41°、∠ADB は？"}
    >
      <Circle o={O} r={r} />
      <L a={A} b={B} c={hint ? MUTED : INK} w={hint ? 1.2 : 1.5} />
      <L a={C} b={A} />
      <L a={C} b={B} />
      <L a={D} b={A} />
      <L a={D} b={B} />
      {hint ? (
        <g>
          <L a={O} b={A} c={HOT} w={1.4} dash="5 4" />
          <L a={O} b={B} c={HOT} w={1.4} dash="5 4" />
          <Arc o={O} r={r} a1={229} a2={311} c={HOT} w={4} />
          <Ang v={C} p={A} q={B} r={24} d={49} s="41°" c={HOT} w={1.8} />
          <Ang v={D} p={A} q={B} r={24} d={52} s="41°" c={HOT} bold size={14} w={1.8} />
          <Arc o={O} r={48} a1={229} a2={311} c={HOT} w={1.8} />
          <T p={at(O, 60, 270)} s="82°" c={HOT} />
          <Dot p={O} />
          <T p={[O[0], O[1] - 9]} s="O" />
        </g>
      ) : (
        <g>
          <Ang v={C} p={A} q={B} r={24} d={42} s="41°" />
          <Ang v={D} p={A} q={B} r={24} c={ACC} />
          <Q p={at(D, 39, (deg(D, A) + deg(D, B)) / 2)} />
        </g>
      )}
      <Name o={O} p={A} s="A" />
      <Name o={O} p={B} s="B" />
      <Name o={O} p={C} s="C" />
      <Name o={O} p={D} s="D" />
    </Fig>
  );
}
const S6 = () => <Same />;
const H6 = () => <Same hint />;

/* ---------- step7：10 等分の点と 4 区切り分の弧 ---------- */

function Ten({ hint = false }: { hint?: boolean }) {
  const O: Pt = [180, 114];
  const r = 92;
  const V = pol(O, r, 104), A = pol(O, r, 198), B = pol(O, r, 342);
  const ks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <Fig
      h={262}
      label={hint ? "円周を 10 等分する点。4 区切り分の弧が赤い。1 区切りの中心角は 36 度で、4 つ分で 144 度。同じ弧を見込む円周角は 72 度" : "円周を 10 等分する点。4 区切り分の弧が太い。弧の外の円周上の点から、その弧の両はしへ線がひいてある。その角は はてな"}
      caption={hint ? "中心角 144° の半分が、円周角" : "10 等分した円周の 4 区切り分。見込む角は？"}
    >
      <Circle o={O} r={r} />
      <Arc o={O} r={r} a1={198} a2={342} c={hint ? HOT : ACC} w={4} />
      <L a={V} b={A} />
      <L a={V} b={B} />
      {hint ? (
        <g>
          {[198, 234, 270, 306, 342].map((a) => (
            <L key={a} a={O} b={pol(O, r, a)} c={a === 198 || a === 342 ? HOT : MUTED} w={a === 198 || a === 342 ? 1.8 : 1} />
          ))}
          <Arc o={O} r={30} a1={198} a2={342} c={HOT} w={1.8} />
          {[216, 252, 288, 324].map((a) => (
            <T key={a} p={at(O, 58, a)} s="36°" size={12} />
          ))}
          <T p={[180, 229]} s="36° × 4 = 144°" c={HOT} />
          <Ang v={V} p={A} q={B} r={22} d={39} s="72°" c={HOT} bold size={15} w={1.8} />
          <Dot p={O} />
          <T p={[O[0] + 11, O[1] - 5]} s="O" />
        </g>
      ) : (
        <g>
          <Ang v={V} p={A} q={B} r={22} c={ACC} />
          <Q p={at(V, 37, 277)} />
        </g>
      )}
      {ks.map((k) => (
        <Dot key={k} p={pol(O, r, 18 + 36 * k)} />
      ))}
    </Fig>
  );
}
const S7 = () => <Ten />;
const H7 = () => <Ten hint />;

/* ---------- step8：小さいほうの弧の上の点 P から大きいほうの弧を見込む ---------- */

function Big({ hint = false }: { hint?: boolean }) {
  const O: Pt = [180, 116];
  const r = 92;
  const A = pol(O, r, 143), B = pol(O, r, 37), P = pol(O, r, 78);
  return (
    <Fig
      h={244}
      label={hint ? "円 O の小さいほうの弧 AB の上に点 P。大きいほうの弧 AB と、それを見込む角 APB の 127 度、中心角 254 度が赤い。小さいほうの弧の中心角は 106 度" : "円 O の周上の点 A、B と、小さいほうの弧 AB の上の点 P。角 APB は 127 度。大きいほうの弧 AB が太く、その中心角は はてな"}
      caption={hint ? "P が見込むのは大きいほうの弧。127° × 2" : "∠APB = 127°。太い弧 AB に対する中心角は？"}
    >
      <Circle o={O} r={r} />
      <Arc o={O} r={r} a1={143} a2={397} c={hint ? HOT : ACC} w={4} />
      <L a={P} b={A} />
      <L a={P} b={B} />
      {hint ? (
        <g>
          <L a={O} b={A} c={HOT} w={1.8} />
          <L a={O} b={B} c={HOT} w={1.8} />
          <Arc o={O} r={30} a1={143} a2={397} c={HOT} w={1.8} />
          <T p={at(O, 47, 270)} s="254°" c={HOT} bold size={15} />
          <Arc o={O} r={16} a1={37} a2={143} />
          <T p={at(O, 28, 90)} s="106°" size={12} />
          <Ang v={P} p={A} q={B} r={18} d={31} s="127°" c={HOT} w={1.8} />
        </g>
      ) : (
        <g>
          <Ang v={P} p={A} q={B} r={18} d={32} s="127°" />
          <Q p={[180, 172]} s="中心角は ?" />
        </g>
      )}
      <Dot p={O} />
      <T p={[O[0], O[1] + 19]} s="O" />
      <Name o={O} p={A} s="A" />
      <Name o={O} p={B} s="B" />
      <Name o={O} p={P} s="P" />
    </Fig>
  );
}
const S8 = () => <Big />;
const H8 = () => <Big hint />;

/* ---------- step9：円周角の定理の逆 ---------- */

function H9() {
  const c: Pt = [180, 122];
  const r = 100;
  const A = pol(c, r, 124), B = pol(c, r, 224), C = pol(c, r, 328), D = pol(c, r, 56);
  return (
    <Fig h={256} label="四角形 ABCD と対角線に、4 点を通る円をかき足した図。弧 AD を見込む角 ABD と角 ACD は 34 度で青い。弧 BC を見込む角 BAC と角 BDC は 52 度で赤い" caption="青の 34° が等しいので円がかける。すると赤も等しい">
      <Circle o={c} r={r} c={HOT} dash="6 4" />
      <Arc o={c} r={r} a1={56} a2={124} c={ACC} w={4} />
      <Arc o={c} r={r} a1={224} a2={328} c={HOT} w={4} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={A} b={C} w={1.3} />
      <L a={B} b={D} w={1.3} />
      <Ang v={B} p={A} q={D} r={30} d={48} s="34°" c={ACC} w={1.8} />
      <Ang v={C} p={A} q={D} r={30} d={48} s="34°" c={ACC} w={1.8} />
      <Ang v={A} p={B} q={C} r={26} d={44} s="52°" c={HOT} w={1.8} />
      <Ang v={D} p={B} q={C} r={26} d={44} s="52°" c={HOT} bold size={15} w={1.8} />
      <Name o={c} p={A} s="A" />
      <Name o={c} p={B} s="B" />
      <Name o={c} p={C} s="C" />
      <Name o={c} p={D} s="D" />
    </Fig>
  );
}

/* ---------- step10：内接三角形と OC ---------- */

function H10() {
  const O: Pt = [180, 118];
  const r = 95;
  const A = pol(O, r, 98), B = pol(O, r, 206), C = pol(O, r, 334);
  return (
    <Fig h={250} label="円 O に内接する三角形 ABC に、半径 OC をかき足した図。弧 BC と、それを見込む角 BAC の 64 度、中心角 BOC の 128 度が赤い。OB と OC は等しく、角 OBC と角 OCB は 26 度" caption="中心角は 64° × 2。△OBC は二等辺三角形">
      <Circle o={O} r={r} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.5" />
      <Arc o={O} r={r} a1={206} a2={334} c={HOT} w={4} />
      <L a={O} b={B} c={ACC} w={2.4} />
      <L a={O} b={C} c={ACC} w={2.4} />
      <TickAt a={O} b={B} t={0.3} />
      <TickAt a={O} b={C} t={0.3} />
      <Ang v={A} p={B} q={C} r={26} d={42} s="64°" c={HOT} w={1.8} />
      <Ang v={O} p={B} q={C} r={14} d={27} s="128°" c={HOT} size={12} w={1.8} />
      <Ang v={B} p={O} q={C} r={30} d={52} s="26°" c={HOT} bold size={14} w={1.8} />
      <Ang v={C} p={O} q={B} r={30} d={52} s="26°" c={ACC} w={1.8} />
      <Dot p={O} />
      <T p={[O[0], O[1] - 9]} s="O" />
      <Name o={O} p={A} s="A" />
      <Name o={O} p={B} s="B" />
      <Name o={O} p={C} s="C" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGH_43_1>>": H1,
  "<<MGS_43_2>>": S2,
  "<<MGH_43_2>>": H2,
  "<<MGS_43_3>>": S3,
  "<<MGH_43_3>>": H3,
  "<<MGH_43_4>>": H4,
  "<<MGS_43_5>>": S5,
  "<<MGH_43_5>>": H5,
  "<<MGS_43_6>>": S6,
  "<<MGH_43_6>>": H6,
  "<<MGS_43_7>>": S7,
  "<<MGH_43_7>>": H7,
  "<<MGS_43_8>>": S8,
  "<<MGH_43_8>>": H8,
  "<<MGH_43_9>>": H9,
  "<<MGH_43_10>>": H10,
};
