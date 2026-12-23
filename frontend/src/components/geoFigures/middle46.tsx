/** 中学幾何 系列46「三平方の定理と平面図形」の図。MGS_＝問題の図（条件だけ・求める値は「?」）、MGH_＝ヒント3の図。座標は問題の値から計算する。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, Tick, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { HF, Lab } from "./middle45";

const R3 = Math.sqrt(3);

/** 底辺 BC が横の三角形。b＝B から H まで、a＝BC、h＝高さ（cm）。 */
const tri = (ox: number, oy: number, u: number, b: number, a: number, h: number) => {
  const P = (x: number, y: number): Pt => [ox + u * x, oy - u * y];
  return { A: P(b, h), B: P(0, 0), C: P(a, 0), H: P(b, 0) };
};
type Tri = ReturnType<typeof tri>;
/** 頂点の名前。 */
function Names({ t, h = true }: { t: Tri; h?: boolean }) {
  return (
    <g>
      <T p={[t.A[0], t.A[1] - 8]} s="A" />
      <T p={[t.B[0] - 11, t.B[1] + 6]} s="B" />
      <T p={[t.C[0] + 11, t.C[1] + 6]} s="C" />
      {h && <T p={[t.H[0], t.H[1] + 18]} s="H" />}
    </g>
  );
}

/* ---------- 正三角形・二等辺三角形（step1・2・7・8） ---------- */

const EQ = () => tri(90, 196, 30, 3, 6, 3 * R3);

function H1() {
  const t = EQ();
  return (
    <Fig h={248} label="1 辺 6 センチメートルの正三角形 ABC を垂線 AH で分けた図。直角三角形 ABH は、斜辺 AB が 6、BH が 3、AH が 3 ルート 3 センチメートル" caption="取り出すのは △ABH。BH は BC の半分">
      <polygon points={poly(t.A, t.B, t.H)} fill={HF} />
      <L a={t.A} b={t.C} /><L a={t.H} b={t.C} />
      <L a={t.A} b={t.B} c={HOT} w={2.4} /><L a={t.B} b={t.H} c={HOT} w={2.4} /><L a={t.A} b={t.H} c={HOT} w={2.4} />
      <Tick a={t.B} b={t.H} c={HOT} /><Tick a={t.H} b={t.C} />
      <Sq v={t.H} p={t.C} q={t.A} />
      <Names t={t} />
      <Lab a={t.B} b={t.A} s="6 cm" d={22} />
      <Lab a={t.A} b={t.C} s="6 cm" d={22} />
      <Lab a={t.B} b={t.H} s="3 cm" d={-16} c={HOT} bold />
      <Lab a={t.H} b={t.C} s="3 cm" d={-16} />
      <T p={[t.A[0] + 5, 179]} s="3√3 cm" c={HOT} bold size={14} anchor="start" />
    </Fig>
  );
}
function S2() {
  const t = EQ();
  return (
    <Fig h={268} label="1 辺 6 センチメートルの正三角形 ABC。頂点 A から辺 BC に垂線 AH がひいてある。面積は はてな" caption="1 辺 6 cm の正三角形。面積は？">
      <polygon points={poly(t.A, t.B, t.C)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={t.A} b={t.H} c={ACC} dash="6 4" />
      <Sq v={t.H} p={t.C} q={t.A} />
      <Names t={t} />
      <Lab a={t.B} b={t.A} s="6 cm" d={22} />
      <Lab a={t.A} b={t.C} s="6 cm" d={22} />
      <Dim a={[t.B[0], t.B[1] + 26]} b={[t.C[0], t.B[1] + 26]} />
      <T p={[180, t.B[1] + 42]} s="6 cm" size={13} />
      <T p={[t.H[0] + 32, t.H[1] - 32]} s="面積 ?" c={ACC} size={15} bold />
    </Fig>
  );
}
function H2() {
  const t = EQ();
  const y = t.B[1] + 26;
  return (
    <Fig h={272} label="正三角形 ABC。底辺 BC が 6 センチメートル、高さ AH が 3 ルート 3 センチメートル。面積は 9 ルート 3 平方センチメートル" caption="底辺 6、高さ 3√3 の三角形">
      <polygon points={poly(t.A, t.B, t.C)} fill={HF} stroke={INK} strokeWidth="1.6" />
      <L a={t.B} b={t.C} c={HOT} w={2.8} />
      <L a={t.A} b={t.H} c={HOT} w={2.8} />
      <Sq v={t.H} p={t.C} q={t.A} />
      <Names t={t} />
      <Lab a={t.B} b={t.A} s="6 cm" d={22} />
      <Dim a={[t.B[0], y]} b={[t.C[0], y]} />
      <T p={[180, y + 18]} s="底辺 6 cm" c={HOT} bold size={14} />
      <T p={[t.H[0] - 6, 148]} s="高さ" c={HOT} size={13} anchor="end" />
      <T p={[t.H[0] - 6, 168]} s="3√3 cm" c={HOT} bold size={14} anchor="end" />
      <T p={[290, 104]} s="面積" size={13} />
      <T p={[290, 124]} s="9√3 cm²" bold size={15} />
    </Fig>
  );
}

function Tri306090({ hint }: { hint: boolean }) {
  const t = tri(95, 186, 17, 5, 10, 5 * R3);
  return (
    <Fig
      h={hint ? 238 : 226}
      label={hint ? "30 度、60 度、90 度の直角三角形を 2 つ合わせて、1 辺 10 センチメートルの正三角形にした図。30 度の向かいの辺は 5 センチメートル、60 度の向かいの辺は 5 ルート 3 センチメートル" : "30 度、60 度、90 度の直角三角形。斜辺は 10 センチメートル。60 度の角に向かい合う辺の長さは はてな"}
      caption={hint ? "2 つ合わせると正三角形。5 cm は 1 辺 10 cm の半分" : "斜辺は 10 cm。60° の角に向かい合う辺は？"}
    >
      <polygon points={poly(t.A, t.B, t.H)} fill={hint ? HF : FILL} stroke={INK} strokeWidth="1.6" />
      <Sq v={t.H} p={t.B} q={t.A} />
      <Arc o={t.B} r={20} a1={0} a2={60} />
      <Arc o={t.A} r={30} a1={240} a2={270} />
      <T p={[t.B[0] + 34, t.B[1] - 14]} s="60°" size={12} />
      <T p={[t.A[0] - 15, t.A[1] + 60]} s="30°" size={12} />
      <Lab a={t.B} b={t.A} s="10 cm" d={24} />
      {hint ? (
        <g>
          <L a={t.A} b={t.C} c={MUTED} w={1.4} dash="5 4" />
          <L a={t.H} b={t.C} c={MUTED} w={1.4} dash="5 4" />
          <Arc o={t.C} r={20} a1={120} a2={180} c={MUTED} />
          <T p={[t.C[0] - 34, t.C[1] - 14]} s="60°" size={12} c={MUTED} />
          <Lab a={t.A} b={t.C} s="10 cm" d={24} />
          <L a={t.B} b={t.H} c={HOT} w={2.6} />
          <L a={t.A} b={t.H} c={HOT} w={2.6} />
          <Tick a={t.B} b={t.H} c={HOT} /><Tick a={t.H} b={t.C} c={MUTED} />
          <Lab a={t.B} b={t.H} s="5 cm" d={-17} c={HOT} bold />
          <Lab a={t.H} b={t.C} s="5 cm" d={-17} />
          <L a={[t.H[0] + 5, 128]} b={[262, 144]} c={MUTED} w={0.9} />
          <T p={[266, 150]} s="5√3 cm" c={HOT} bold size={15} anchor="start" />
        </g>
      ) : (
        <g>
          <L a={t.A} b={t.H} c={ACC} w={2.4} />
          <Q p={[t.H[0] + 26, 118]} s="? cm" />
        </g>
      )}
    </Fig>
  );
}

function Isos({ hint }: { hint: boolean }) {
  const t = tri(120, 196, 20, 3, 6, Math.sqrt(72));
  return (
    <Fig
      h={hint ? 248 : 246}
      label={hint ? "二等辺三角形 ABC を垂線 AH で分けた図。直角三角形 ABH は、斜辺 AB が 9、BH が 3、AH が 6 ルート 2 センチメートル" : "二等辺三角形 ABC。AB と AC は 9 センチメートル、BC は 6 センチメートル。面積は はてな"}
      caption={hint ? "取り出すのは △ABH。H は BC の真ん中" : "AB ＝ AC ＝ 9 cm、BC ＝ 6 cm。面積は？"}
    >
      <polygon points={poly(t.A, t.B, t.C)} fill={hint ? "none" : FILL} stroke={INK} strokeWidth="1.6" />
      <Names t={t} h={hint} />
      <Lab a={t.B} b={t.A} s="9 cm" d={22} />
      <Lab a={t.A} b={t.C} s="9 cm" d={22} />
      {hint ? (
        <g>
          <polygon points={poly(t.A, t.B, t.H)} fill={HF} stroke={HOT} strokeWidth="2.4" />
          <Tick a={t.B} b={t.H} c={HOT} /><Tick a={t.H} b={t.C} />
          <Sq v={t.H} p={t.C} q={t.A} />
          <Lab a={t.B} b={t.H} s="3 cm" d={-16} c={HOT} bold />
          <Lab a={t.H} b={t.C} s="3 cm" d={-16} />
          <L a={[184, 150]} b={[238, 172]} c={MUTED} w={0.9} />
          <T p={[242, 178]} s="AH ＝ 6√2 cm" c={HOT} bold size={14} anchor="start" />
        </g>
      ) : (
        <g>
          <Lab a={t.B} b={t.C} s="6 cm" d={-16} />
          <T p={[180, 160]} s="面積 ?" c={ACC} size={15} bold />
        </g>
      )}
    </Fig>
  );
}

/* ---------- 座標平面（step3） ---------- */

function Coord({ hint }: { hint: boolean }) {
  const u = 18;
  const P = (x: number, y: number): Pt => [162 + u * x, 192 - u * y];
  const A = P(-2, 1), B = P(4, 9), C = P(4, 1);
  return (
    <Fig
      h={246}
      label={hint ? "点 A(−2, 1) と点 B(4, 9)。A から横、B から縦にひいた線の交点が C(4, 1)。直角三角形 ACB の横は 6、縦は 8、斜辺 AB は 10" : "座標平面上の点 A(−2, 1) と点 B(4, 9)。線分 AB の長さは はてな"}
      caption={hint ? "横の差 6 と縦の差 8 が、直角をはさむ 2 辺" : "1 めもり 1 cm。線分 AB の長さは？"}
    >
      {[-3, -2, -1, 1, 2, 3, 4, 5].map((x) => <L key={x} a={P(x, -1)} b={P(x, 10)} c={MUTED} w={0.35} />)}
      {[-1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((y) => <L key={y} a={P(-3, y)} b={P(5, y)} c={MUTED} w={0.35} />)}
      <L a={P(-3.4, 0)} b={P(5.6, 0)} w={1.1} />
      <L a={P(0, -1.2)} b={P(0, 10.4)} w={1.1} />
      <T p={[P(5.6, 0)[0] + 9, P(0, 0)[1] + 4]} s="x" it />
      <T p={[P(0, 0)[0] - 10, P(0, 10)[1] + 2]} s="y" it />
      <T p={[P(0, 0)[0] - 9, P(0, 0)[1] + 15]} s="O" size={12} />
      {hint && (
        <g>
          <polygon points={poly(A, C, B)} fill={HF} />
          <L a={A} b={C} c={HOT} w={2.6} /><L a={C} b={B} c={HOT} w={2.6} />
          <Sq v={C} p={A} q={B} c={HOT} />
          <Dot p={C} c={HOT} />
          <T p={[C[0] + 10, C[1] + 5]} s="C(4, 1)" size={13} anchor="start" c={HOT} />
          <T p={[P(2, 1)[0], A[1] - 6]} s="6 cm" c={HOT} bold size={13} />
          <T p={[C[0] + 10, P(0, 5)[1] + 5]} s="8 cm" c={HOT} bold size={13} anchor="start" />
        </g>
      )}
      <L a={A} b={B} c={hint ? INK : ACC} w={2.2} />
      <Dot p={A} /><Dot p={B} />
      <T p={[A[0] - 9, A[1] + 5]} s="A(−2, 1)" size={13} anchor="end" />
      <T p={[B[0] + 10, B[1] + 5]} s="B(4, 9)" size={13} anchor="start" />
      {hint ? <Lab a={A} b={B} s="10 cm" d={24} f={0.8} size={14} bold /> : <Lab a={A} b={B} s="? cm" d={24} f={0.8} c={ACC} size={16} bold />}
    </Fig>
  );
}

/* ---------- 円（step4・5・6・9） ---------- */

/** 半径 r・弦の半分 a・中心からの距離 d の円と弦。 */
function Chord({ r, a, d, u, find, caption }: { r: number; a: number; d: number; u: number; find: "chord" | "dist"; caption: string }) {
  const O: Pt = [180, r * u + 12];
  const H: Pt = [180, O[1] + d * u];
  const A: Pt = [180 - a * u, H[1]], B: Pt = [180 + a * u, H[1]];
  const y = O[1] + r * u + 14;
  const ch = find === "chord";
  return (
    <Fig h={y + 46} label={`中心 O の円と弦 AB。直角三角形 OAH は、斜辺 OA が半径 ${r} センチメートル、AH が弦の半分で ${a} センチメートル、OH が ${d} センチメートル。弦 AB は ${2 * a} センチメートル`} caption={caption}>
      <circle cx={O[0]} cy={O[1]} r={r * u} fill="none" stroke={INK} strokeWidth="1.4" />
      <polygon points={poly(O, A, H)} fill={HF} stroke={HOT} strokeWidth="2.4" />
      <L a={H} b={B} w={1.8} />
      {ch && <L a={O} b={B} c={MUTED} w={1.2} dash="5 4" />}
      <Tick a={A} b={H} c={HOT} /><Tick a={H} b={B} />
      <Sq v={H} p={B} q={O} />
      <Dot p={O} />
      <T p={[O[0], O[1] - 9]} s="O" />
      <T p={[A[0] - 11, A[1] + 9]} s="A" />
      <T p={[B[0] + 11, B[1] + 9]} s="B" />
      <T p={[H[0] + 2, H[1] + 17]} s="H" />
      <Lab a={A} b={O} s={`${r} cm`} d={ch ? 15 : 24} c={HOT} bold />
      <T p={[H[0] + (ch ? -5 : 6), ch ? H[1] - 6 : (O[1] + H[1]) / 2 + 12]} s={`${d} cm`} size={ch ? 13 : 15} c={ch ? INK : HOT} bold={!ch} anchor={ch ? "end" : "start"} />
      <T p={[180 - (a * u) / 2 + (ch ? 0 : 6), H[1] + (ch ? 18 : -9)]} s={`${a} cm`} c={HOT} bold size={ch ? 13 : 12} />
      <L a={[A[0], A[1] + 14]} b={[A[0], y + 4]} c={MUTED} w={0.8} dash="2 3" />
      <L a={[B[0], B[1] + 14]} b={[B[0], y + 4]} c={MUTED} w={0.8} dash="2 3" />
      <Dim a={[A[0], y]} b={[B[0], y]} />
      <T p={[180, y + 17]} s={`${2 * a} cm`} size={ch ? 16 : 13} bold={ch} />
    </Fig>
  );
}
function S5() {
  const u = 4.9;
  const O: Pt = [180, 110], y = O[1] + 16 * u;
  const A: Pt = [180 - 12 * u, y], B: Pt = [180 + 12 * u, y];
  const E = pol(O, 20 * u, 145);
  return (
    <Fig h={244} label="中心 O、半径 20 センチメートルの円に、長さ 24 センチメートルの弦 AB がある。中心 O から弦 AB までの距離は はてな" caption="半径 20 cm、弦 AB は 24 cm。O から AB までの距離は？">
      <circle cx={O[0]} cy={O[1]} r={20 * u} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={O} b={E} w={1.2} dash="4 3" />
      <L a={A} b={B} w={2} />
      <L a={O} b={[180, y]} c={ACC} w={1.8} dash="5 3" />
      <Dot p={O} />
      <Lab a={E} b={O} s="20 cm" d={19} />
      <T p={[O[0] + 11, O[1] - 4]} s="O" />
      <T p={[A[0] - 11, y + 9]} s="A" />
      <T p={[B[0] + 11, y + 9]} s="B" />
      <T p={[150, y - 7]} s="24 cm" size={13} />
      <Q p={[204, O[1] + 44]} s="? cm" />
    </Fig>
  );
}

function Tangent({ hint }: { hint: boolean }) {
  const u = 13;
  const O: Pt = [118, 116], P: Pt = [118 + 17 * u, 116];
  const T0 = pol(O, 8 * u, (Math.acos(8 / 17) * 180) / Math.PI);
  const ex: Pt = [T0[0] - (P[0] - T0[0]) * 0.22, T0[1] - (P[1] - T0[1]) * 0.22];
  const E = pol(O, 8 * u, 205);
  return (
    <Fig
      h={254}
      label={hint ? "中心 O の円に点 P から接線 PT をひき、半径 OT を結んだ図。角 OTP が直角の直角三角形で、斜辺 OP は 17、OT は 8、PT は 15 センチメートル" : "中心 O、半径 8 センチメートルの円と、O から 17 センチメートルはなれた点 P。P からひいた接線の接点が T。PT の長さは はてな"}
      caption={hint ? "接点の T が直角。斜辺は OP" : "半径 8 cm、OP は 17 cm。接線の長さ PT は？"}
    >
      {hint && <polygon points={poly(O, T0, P)} fill={HF} />}
      <circle cx={O[0]} cy={O[1]} r={8 * u} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={ex} b={P} c={hint ? INK : ACC} w={1.8} />
      <L a={O} b={P} w={hint ? 2.2 : 1.2} dash={hint ? undefined : "5 4"} c={hint ? HOT : INK} />
      {hint ? (
        <g>
          <L a={O} b={T0} c={HOT} w={2.6} />
          <L a={T0} b={P} c={HOT} w={2.6} />
          <Sq v={T0} p={O} q={P} c={HOT} />
          <Lab a={O} b={T0} s="8 cm" d={23} c={HOT} bold />
          <Lab a={T0} b={P} s="15 cm" d={20} c={HOT} bold size={15} />
        </g>
      ) : (
        <g>
          <L a={O} b={E} w={1.2} dash="4 3" />
          <Lab a={E} b={O} s="8 cm" d={16} />
          <Lab a={T0} b={P} s="? cm" d={20} c={ACC} bold size={16} />
        </g>
      )}
      <Dot p={O} /><Dot p={P} /><Dot p={T0} />
      <T p={[O[0], O[1] + 19]} s="O" />
      <T p={[P[0] + 2, P[1] + 19]} s="P" />
      <T p={[T0[0] + 5, T0[1] - 9]} s="T" />
      <T p={[268, 133]} s="17 cm" size={13} />
    </Fig>
  );
}

function TwoCircles({ hint }: { hint: boolean }) {
  const u = 13;
  const O: Pt = [112, 118], O2: Pt = [112 + 13 * u, 118];
  const th = (Math.acos(5 / 13) * 180) / Math.PI;
  const A = pol(O, 7 * u, th), B = pol(O2, 2 * u, th), H = pol(O, 5 * u, th);
  const e = pol(A, 34, th + 90), f = pol(B, 34, th - 90);
  const r1 = pol(O, 7 * u, 205), r2 = pol(O2, 2 * u, 300);
  return (
    <Fig
      h={252}
      label={hint ? "2 つの円と共通の接線。O ダッシュから半径 OA に垂線 O ダッシュ H をひくと、長方形 HABO ダッシュと直角三角形 OHO ダッシュに分かれる。OH は 5、OO ダッシュは 13、O ダッシュ H は 12 センチメートル" : "中心 O、半径 7 センチメートルの円と、中心 O ダッシュ、半径 2 センチメートルの円。中心間は 13 センチメートル。同じ側から接する共通の接線の接点が A と B。AB の長さは はてな"}
      caption={hint ? "O′H をひくと、長方形と直角三角形に分かれる" : "半径 7 cm と 2 cm、中心間 13 cm。AB の長さは？"}
    >
      <circle cx={O[0]} cy={O[1]} r={7 * u} fill="none" stroke={INK} strokeWidth="1.4" />
      <circle cx={O2[0]} cy={O2[1]} r={2 * u} fill="none" stroke={INK} strokeWidth="1.4" />
      <L a={e} b={f} w={1.5} />
      {hint ? (
        <g>
          <polygon points={poly(H, A, B, O2)} fill={FILL} />
          <polygon points={poly(O, H, O2)} fill={HF} />
          <L a={O2} b={B} w={1.6} /><L a={H} b={A} w={1.6} />
          <L a={A} b={B} w={2.4} />
          <L a={O} b={O2} c={HOT} w={2} />
          <L a={O} b={H} c={HOT} w={2} />
          <L a={H} b={O2} c={HOT} w={2.8} />
          <Sq v={A} p={O} q={B} /><Sq v={B} p={O2} q={A} /><Sq v={H} p={O} q={O2} c={HOT} />
          <T p={[H[0] - 11, H[1] + 3]} s="H" />
          <Lab a={O} b={H} s="5" d={11} c={HOT} bold size={14} />
          <Lab a={H} b={A} s="2" d={10} size={14} />
          <T p={[O2[0] - 7, O2[1] - 4]} s="2" size={13} />
          <Lab a={H} b={O2} s="12" f={0.62} d={-12} c={HOT} bold size={15} />
          <Lab a={A} b={B} s="12 cm" d={15} bold size={15} />
          <T p={[222, 134]} s="13" size={14} />
        </g>
      ) : (
        <g>
          <L a={O} b={O2} w={1.2} dash="5 4" />
          <L a={O} b={r1} w={1.2} dash="4 3" />
          <Lab a={r1} b={O} s="7 cm" d={16} />
          <L a={O2} b={r2} w={1.2} dash="4 3" />
          <T p={[r2[0] + 8, r2[1] + 15]} s="2 cm" size={13} anchor="start" />
          <L a={A} b={B} c={ACC} w={2.4} />
          <Lab a={A} b={B} s="? cm" d={18} c={ACC} bold size={16} />
          <T p={[226, 134]} s="13 cm" size={13} />
        </g>
      )}
      <Dot p={O} /><Dot p={O2} /><Dot p={A} /><Dot p={B} />
      <T p={[O[0], O[1] + 19]} s="O" />
      <T p={hint ? [O2[0] + 3, O2[1] + 18] : [O2[0] + 13, O2[1] + 5]} s="O′" />
      <T p={[A[0] + 4, A[1] - 9]} s="A" />
      <T p={[B[0] + 5, B[1] - 9]} s="B" />
    </Fig>
  );
}

/* ---------- 一般の三角形（step10） ---------- */

function H10() {
  const t = tri(50, 146, 12, 6, 21, 8);
  const y = t.B[1] + 44;
  return (
    <Fig h={y + 46} label="3 辺が 10、17、21 センチメートルの三角形 ABC を、垂線 AH で 2 つの直角三角形に分けた図。BH は x で 6、HC は 21 ひく x で 15、共通の辺 AH は 8 センチメートル" caption="AH は、2 つの直角三角形に共通の辺">
      <polygon points={poly(t.A, t.B, t.H)} fill={HF} />
      <polygon points={poly(t.A, t.H, t.C)} fill={FILL} />
      <polygon points={poly(t.A, t.B, t.C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={t.A} b={t.H} c={HOT} w={2.8} />
      <Sq v={t.H} p={t.C} q={t.A} />
      <T p={[t.A[0], t.A[1] - 8]} s="A" />
      <T p={[t.B[0] - 11, t.B[1] + 6]} s="B" />
      <T p={[t.C[0] + 11, t.C[1] + 6]} s="C" />
      <T p={[t.H[0], t.H[1] + 18]} s="H" />
      <Lab a={t.B} b={t.A} s="10 cm" d={24} />
      <Lab a={t.A} b={t.C} s="17 cm" d={20} />
      <T p={[t.A[0] + 7, 106]} s="8 cm" c={HOT} bold size={15} anchor="start" />
      <T p={[(t.B[0] + t.H[0]) / 2 - 2, t.B[1] + 19]} s="x" it bold c={HOT} size={15} />
      <T p={[(t.C[0] + t.H[0]) / 2, t.B[1] + 19]} s="21 − x" bold />
      <T p={[(t.B[0] + t.H[0]) / 2 - 2, t.B[1] + 35]} s="（6）" size={12} />
      <T p={[(t.C[0] + t.H[0]) / 2, t.B[1] + 35]} s="（15）" size={12} />
      <Dim a={[t.B[0], y]} b={[t.C[0], y]} />
      <T p={[176, y + 17]} s="21 cm" size={13} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_46_2>>": S2,
  "<<MGS_46_3>>": () => <Coord hint={false} />,
  "<<MGS_46_5>>": S5,
  "<<MGS_46_6>>": () => <Tangent hint={false} />,
  "<<MGS_46_7>>": () => <Tri306090 hint={false} />,
  "<<MGS_46_8>>": () => <Isos hint={false} />,
  "<<MGS_46_9>>": () => <TwoCircles hint={false} />,
  "<<MGH_46_1>>": H1,
  "<<MGH_46_2>>": H2,
  "<<MGH_46_3>>": () => <Coord hint />,
  "<<MGH_46_4>>": () => <Chord r={13} a={12} d={5} u={7} find="chord" caption="取り出すのは △OAH。斜辺は半径、AH は弦の半分" />,
  "<<MGH_46_5>>": () => <Chord r={20} a={12} d={16} u={4.9} find="dist" caption="取り出すのは △OAH。使うのは弦の半分の 12 cm" />,
  "<<MGH_46_6>>": () => <Tangent hint />,
  "<<MGH_46_7>>": () => <Tri306090 hint />,
  "<<MGH_46_8>>": () => <Isos hint />,
  "<<MGH_46_9>>": () => <TwoCircles hint />,
  "<<MGH_46_10>>": H10,
};
