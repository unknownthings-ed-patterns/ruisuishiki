/** 高校・ベクトル 系列6「内積——影で測る」：問題の図（HGS）とヒント3の図（HGH）。
 *  長さと角度は問題の値どおり（図ごとに 1 目盛り u px）。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const mix = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const mv = (p: Pt, x: number, y: number): Pt => [p[0] + x, p[1] + y];

/** 始点 a → 終点 b の矢印。 */
function V({ a, b, c = INK, w = 2.4, s = 10, dash }: { a: Pt; b: Pt; c?: string; w?: number; s?: number; dash?: string }) {
  const u = unit(a, b);
  return (
    <g>
      <L a={a} b={[b[0] - u[0] * s * 0.8, b[1] - u[1] * s * 0.8]} c={c} w={w} dash={dash} />
      <Head from={a} to={b} c={c} s={s} />
    </g>
  );
}
/** 地面（a に沿う直線）と、真上からの光。 */
function Ground({ y, light, children }: { y: number; light: number[]; children?: ReactNode }) {
  return (
    <g>
      <L a={[14, y]} b={[346, y]} c={MUTED} w={1.1} />
      {light.map((x) => <V key={x} a={[x, 8]} b={[x, 30]} c={MUTED} w={1.2} s={7} />)}
      {children}
    </g>
  );
}
/** 地面の下にずらしてかいた影（符号の向きに矢印）。 */
function Shade({ y, from, to, c = HOT, w = 4 }: { y: number; from: number; to: number; c?: string; w?: number }) {
  return (
    <g>
      <L a={[from, y - 5]} b={[from, y + 5]} c={c} w={1.4} />
      <V a={[from, y]} b={[to, y]} c={c} w={w} s={11} />
    </g>
  );
}

/* ---------- step1〜3：a を地面に置いて、b の影を見る ---------- */

type Two = { o: Pt; u: number; a: number; b: number; th: number };
const W1: Two = { o: [70, 196], u: 34, a: 6, b: 5, th: 60 };
const W2: Two = { o: [150, 212], u: 27, a: 6, b: 7, th: 120 };
const W3: Two = { o: [54, 172], u: 46, a: 4, b: 6, th: 30 };
const tipA = (g: Two): Pt => [g.o[0] + g.a * g.u, g.o[1]];
const tipB = (g: Two): Pt => pol(g.o, g.b * g.u, g.th);
/** b の影の先（符号つき）。 */
const sh = (g: Two): Pt => [tipB(g)[0], g.o[1]];

function Pair({ g, ang, la, lb, angC = INK, r = 26 }: { g: Two; ang: string; la: Pt; lb: Pt; angC?: string; r?: number }) {
  const n = pol(g.o, r + (g.th > 90 ? 14 : 18), g.th / 2);
  return (
    <g>
      <Arc o={g.o} r={r} a1={0} a2={g.th} c={angC} w={1.6} />
      <T p={mv(n, 3, 5)} s={ang} c={angC} size={14} bold={angC !== INK} />
      <V a={g.o} b={tipA(g)} c={ACC} w={3} />
      <V a={g.o} b={tipB(g)} w={2.6} />
      <circle cx={g.o[0]} cy={g.o[1]} r="3" fill={INK} />
      <text x={la[0]} y={la[1]} fontSize={14} fill={ACC} textAnchor="middle"><tspan fontWeight={700}>a</tspan>（長さ {g.a}）</text>
      <text x={lb[0]} y={lb[1]} fontSize={14} fill={INK} textAnchor="middle"><tspan fontWeight={700}>b</tspan>（長さ {g.b}）</text>
    </g>
  );
}

function S1() {
  return (
    <Fig h={262} label="真上から光が当たっている地面。地面に沿う長さ 6 の矢印 a と、同じ点から 60 度に開いた長さ 5 の矢印 b。b の影の長さはたずねている" caption="（b の影の長さ）×（a の長さ）は？">
      <Ground y={W1.o[1]} light={[90, 122, 154]}>
        <T p={[222, 24]} s="真上からの光" c={MUTED} size={12} />
        <L a={tipB(W1)} b={sh(W1)} c={MUTED} w={1.4} dash="5 4" />
        <Pair g={W1} ang="60°" la={[232, 188]} lb={[66, 118]} />
        <Shade y={218} from={W1.o[0]} to={sh(W1)[0]} c={INK} w={3} />
        <T p={[186, 223]} s="b の影" size={13} />
        <Q p={[222, 224]} />
      </Ground>
    </Fig>
  );
}
function H1() {
  return (
    <Fig h={266} label="地面に沿う長さ 6 の矢印 a と、60 度に開いた長さ 5 の矢印 b。b の影の長さは 5 かける 2 分の 1 で 2 分の 5。内積は 6 かける 2 分の 5 で 15" caption="a の長さ 6 × 影 5/2 ＝ 15">
      <Ground y={W1.o[1]} light={[90, 122, 154]}>
        <L a={tipB(W1)} b={sh(W1)} c={HOT} w={1.6} dash="5 4" />
        <Sq v={sh(W1)} p={W1.o} q={tipB(W1)} c={HOT} />
        <Pair g={W1} ang="60°" la={[232, 188]} lb={[66, 118]} />
        <Shade y={218} from={W1.o[0]} to={sh(W1)[0]} />
        <T p={[166, 224]} s="影 5×1/2＝5/2" c={HOT} size={16} bold anchor="start" />
      </Ground>
    </Fig>
  );
}
function S2() {
  return (
    <Fig h={250} label="長さ 6 の矢印 a と、同じ点から 120 度に開いた長さ 7 の矢印 b" caption="b の影は、どちら側に落ちる？">
      <Ground y={W2.o[1]} light={[]}>
        <Pair g={W2} ang="120°" la={[246, 204]} lb={[154, 86]} />
      </Ground>
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={274} label="長さ 6 の矢印 a と、120 度に開いた長さ 7 の矢印 b。b の影は a と反対側に長さ 2 分の 7 だけ伸びるので、符号をつけてマイナス 2 分の 7。内積はマイナス 21" caption="影は反対側だから負。6×(−7/2)＝−21">
      <Ground y={W2.o[1]} light={[]}>
        <L a={tipB(W2)} b={sh(W2)} c={HOT} w={1.6} dash="5 4" />
        <Sq v={sh(W2)} p={W2.o} q={tipB(W2)} c={HOT} />
        <Pair g={W2} ang="120°" la={[246, 204]} lb={[154, 86]} />
        <Shade y={234} from={W2.o[0]} to={sh(W2)[0]} />
        <T p={[162, 240]} s="影 −7/2（反対向き）" c={HOT} size={15} bold anchor="start" />
      </Ground>
    </Fig>
  );
}
function S3() {
  return (
    <Fig h={226} label="長さ 4 の矢印 a と、長さ 6 の矢印 b。内積は 12√3。なす角はたずねている" caption="a と b の内積が 12√3 のとき、θ は何度？">
      <Ground y={W3.o[1]} light={[]}>
        <Pair g={W3} ang="θ ?" la={[170, 192]} lb={[134, 92]} r={40} />
      </Ground>
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={250} label="長さ 4 の矢印 a と、長さ 6 の矢印 b。内積 12√3 を a の長さ 4 で割ると、b の影は 3√3。斜辺 6、底辺 3√3 の直角三角形なので、なす角は 30 度" caption="斜辺 6、影 3√3 の直角三角形だから 30°">
      <polygon points={poly(W3.o, sh(W3), tipB(W3))} fill={FILL} />
      <Ground y={W3.o[1]} light={[]}>
        <L a={tipB(W3)} b={sh(W3)} c={HOT} w={1.6} dash="5 4" />
        <Sq v={sh(W3)} p={W3.o} q={tipB(W3)} c={HOT} />
        <Pair g={W3} ang="30°" angC={HOT} la={[170, 164]} lb={[134, 92]} r={40} />
        <Shade y={192} from={W3.o[0]} to={sh(W3)[0]} />
        <T p={[174, 216]} s="影 12√3÷4＝3√3" c={HOT} size={16} bold />
      </Ground>
    </Fig>
  );
}

/* ---------- step4：ひし形 ---------- */

const U4 = 24, A4: Pt = [34, 172], B4: Pt = [A4[0] + 6 * U4, A4[1]];
const D4 = pol(A4, 6 * U4, 60), C4 = pol(B4, 6 * U4, 60);
function Rhombus({ children }: { children?: ReactNode }) {
  return (
    <g>
      <polygon points={poly(A4, B4, C4, D4)} fill="none" stroke={INK} strokeWidth="1.5" />
      <Arc o={A4} r={20} a1={0} a2={60} />
      <T p={mv(pol(A4, 35, 30), 1, 5)} s="60°" size={13} />
      <V a={A4} b={B4} c={ACC} w={3} />
      <V a={B4} b={D4} w={2.8} />
      <T p={mv(A4, -11, 7)} s="A" />
      <T p={mv(B4, 2, 19)} s="B" />
      <T p={mv(C4, 11, -3)} s="C" />
      <T p={mv(D4, -10, -4)} s="D" />
      <T p={[106, 191]} s="6" />
      <T p={mv(mix(A4, D4, 0.5), -11, -2)} s="6" />
      {children}
    </g>
  );
}
function S4() {
  return (
    <Fig h={218} label="1 辺が 6 のひし形 ABCD。角 DAB は 60 度。A から B への矢印と、B から D への矢印" caption="矢印 AB と矢印 BD の内積は？">
      <Rhombus />
    </Fig>
  );
}
function H4() {
  const B2: Pt = [B4[0] + 6 * U4, B4[1]];
  return (
    <Fig h={222} label="1 辺が 6 のひし形 ABCD。A から B への矢印を、始点が B に重なるまで平行移動すると、B から D への矢印との開きは 120 度。BD の長さは 6" caption="AB の始点を B に移すと、開きは 120°">
      <Rhombus>
        <Arc o={B4} r={22} a1={120} a2={180} c={MUTED} />
        <T p={mv(pol(B4, 36, 150), -1, 5)} s="60°" c={MUTED} size={13} />
        <V a={B4} b={B2} c={HOT} w={3} />
        <Arc o={B4} r={28} a1={0} a2={120} c={HOT} w={2} />
        <T p={[230, 158]} s="120°" c={HOT} size={17} bold />
        <T p={mv(mix(B4, D4, 0.6), 12, -1)} s="6" bold />
        <T p={[258, 191]} s="移した AB（6）" c={HOT} size={13} bold />
      </Rhombus>
    </Fig>
  );
}

/* ---------- step5：一直線 ---------- */

const O5: Pt = [36, 62], A5: Pt = [36 + 4 * 41, 62], B5: Pt = [36 + 7 * 41, 62];
function Line5() {
  return (
    <g>
      <V a={O5} b={B5} w={2} />
      <V a={O5} b={A5} c={ACC} w={3.4} />
      <circle cx={O5[0]} cy={O5[1]} r="3" fill={INK} />
      <T p={mv(O5, -3, 20)} s="O" />
      <T p={mv(A5, 0, 20)} s="A" />
      <T p={mv(B5, 0, 20)} s="B" />
      <path d={`M ${O5[0]} 52 Q ${(O5[0] + A5[0]) / 2} 34 ${A5[0]} 52`} fill="none" stroke={ACC} strokeWidth="1.1" />
      <T p={[(O5[0] + A5[0]) / 2, 38]} s="4" c={ACC} />
    </g>
  );
}
function S5() {
  return (
    <Fig h={130} label="一直線上に O、A、B がこの順に並ぶ。OA は 4、OB は 7" caption="矢印 OA と矢印 OB の内積は？">
      <Line5 />
      <path d={`M ${O5[0]} 50 Q ${(O5[0] + B5[0]) / 2} -10 ${B5[0]} 50`} fill="none" stroke={INK} strokeWidth="1.1" />
      <T p={[(O5[0] + B5[0]) / 2 + 20, 15]} s="7" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={150} label="一直線上に O、A、B がこの順に並ぶ。OA は 4。OB は地面に寝ているので、影の長さは OB の長さそのものの 7。内積は 28" caption="開き 0° なら影は縮まない。4×7＝28">
      <Line5 />
      <T p={[272, 48]} s="OB＝7" />
      <Shade y={98} from={O5[0]} to={B5[0]} />
      <T p={[180, 121]} s="OB の影も 7" c={HOT} size={16} bold />
    </Fig>
  );
}

/* ---------- step6：影の足し算 ---------- */

const U6 = 31, O6: Pt = [66, 226];
/** b の影は 22÷4＝5.5。b の高さは問題から決まらないので仮に 2.6 とする。 */
const P6: Pt = [O6[0] + 5.5 * U6, O6[1] - 2.6 * U6];
const Q6 = pol(P6, 5 * U6, 120);
function Six() {
  return (
    <g>
      <L a={P6} b={mv(P6, 62, 0)} c={MUTED} w={1.2} dash="4 3" />
      <Arc o={P6} r={20} a1={0} a2={120} />
      <T p={mv(pol(P6, 34, 50), 6, 4)} s="120°" size={13} />
      <V a={O6} b={Q6} c={MUTED} w={2} dash="6 4" />
      <V a={O6} b={[O6[0] + 4 * U6, O6[1]]} c={ACC} w={3.2} />
      <V a={O6} b={P6} />
      <V a={P6} b={Q6} />
      <circle cx={O6[0]} cy={O6[1]} r="3" fill={INK} />
      <text x={110} y={O6[1] + 17} fontSize={14} fill={ACC} textAnchor="middle"><tspan fontWeight={700}>a</tspan>（長さ 4）</text>
      <text x={234} y={197} fontSize={12.5} fill={INK} textAnchor="end"><tspan fontWeight={700}>b</tspan>（長さ ?）</text>
      <text x={206} y={70} fontSize={14} fill={INK} textAnchor="start"><tspan fontWeight={700}>c</tspan>（長さ 5）</text>
      <text x={92} y={112} fontSize={14} fill={INK} textAnchor="middle"><tspan fontWeight={700}>b＋c</tspan></text>
    </g>
  );
}
function S6() {
  return (
    <Fig h={272} label="地面に沿う長さ 4 の矢印 a。同じ点から出た、長さの分からない矢印 b。b の先につないだ長さ 5 の矢印 c は、a の向きから 120 度開いている。始点から c の先への矢印が b たす c" caption="b、c、b＋c の影は、どうつながる？">
      <Ground y={O6[1]} light={[]}>
        <Six />
      </Ground>
    </Fig>
  );
}
function H6() {
  const x = O6[0], xb = P6[0], xc = Q6[0];
  return (
    <Fig h={362} label="地面に落ちた 3 つの影。b の影は 22 割る 4 で 5.5。そこから c の影が反対向きに 2.5 もどり、b たす c の影は 3。4 かける 3 で内積は 12" caption="b の影と c の影をつなぐと、b＋c の影になる">
      <Ground y={O6[1]} light={[]}>
        <L a={P6} b={[xb, 286]} c={MUTED} w={1.1} dash="3 3" />
        <L a={Q6} b={[xc, 312]} c={MUTED} w={1.1} dash="3 3" />
        <Six />
        <Shade y={262} from={x} to={xb} c={INK} w={3} />
        <Shade y={286} from={xb} to={xc} c={INK} w={3} />
        <Shade y={312} from={x} to={xc} />
        <T p={[xb + 10, 267]} s="B'＝22/4＝5.5" size={13} anchor="start" />
        <T p={[xb + 10, 291]} s="C'＝−2.5" size={13} anchor="start" />
        <T p={[xc + 10, 318]} s="X'＝5.5−2.5＝3" c={HOT} size={16} bold anchor="start" />
        <T p={[xc + 10, 336]} s="4×3＝12" c={HOT} size={14} bold anchor="start" />
      </Ground>
    </Fig>
  );
}

/* ---------- step8・9：a に b の何倍かをつなぐ ---------- */

function H8() {
  const u = 21, O: Pt = [54, 208], A: Pt = [O[0] + 6 * u, O[1]], M = pol(A, 5 * u, 60), P = pol(A, 10 * u, 60);
  return (
    <Fig h={258} label="長さ 6 の矢印 a の先に、60 度の向きの長さ 5 の矢印 b を 2 本つなぐ。始点から終点までの矢印 a たす 2b の長さは 14 で、寄り道の長さ 16 より短い" caption="寄り道は 6＋5＋5＝16、まっすぐなら 14">
      <L a={A} b={mv(A, 70, 0)} c={MUTED} w={1.2} dash="4 3" />
      <Arc o={A} r={22} a1={0} a2={60} />
      <T p={mv(pol(A, 38, 30), 2, 5)} s="60°" size={13} />
      <V a={O} b={A} c={ACC} w={2.8} />
      <V a={A} b={M} />
      <V a={M} b={P} />
      <V a={O} b={P} c={HOT} w={3.2} />
      <text x={(O[0] + A[0]) / 2} y={O[1] + 19} fontSize={14} fill={ACC} textAnchor="middle"><tspan fontWeight={700}>a</tspan>（長さ 6）</text>
      <text x={mix(A, M, 0.5)[0] + 13} y={mix(A, M, 0.5)[1]} fontSize={14} fill={INK} textAnchor="start"><tspan fontWeight={700}>b</tspan>（5）</text>
      <text x={mix(M, P, 0.5)[0] + 13} y={mix(M, P, 0.5)[1] + 5} fontSize={14} fill={INK} textAnchor="start"><tspan fontWeight={700}>b</tspan>（5）</text>
      <T p={[142, 92]} s="a＋2b" c={HOT} size={16} bold anchor="end" />
      <T p={[142, 112]} s="長さ √196＝14" c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}
function H9() {
  const u = 18, O: Pt = [96, 118], A: Pt = [O[0] + 6 * u, O[1]], r = Math.sqrt(76) * u;
  const P = pol(A, 4 * u, 60), N = pol(A, -10 * u, 60), B = pol(A, 5 * u, 60);
  return (
    <Fig h={326} label="長さ 6 の矢印 a の先から、b の向きに直線をのばす。始点を中心とする半径 √76 の円と、b の 5 分の 4 倍の所と、反対向きに 2 倍の所の 2 か所で交わる" caption="円と直線の交点は 2 つ。k が正なのは 4/5">
      <Arc o={O} r={r} a1={-97} a2={48} c={MUTED} w={1.4} />
      <L a={mix(A, N, 1.06)} b={pol(A, 6 * u, 60)} c={MUTED} w={1.2} dash="4 3" />
      <L a={A} b={mv(A, 62, 0)} c={MUTED} w={1.2} dash="4 3" />
      <Arc o={A} r={18} a1={0} a2={60} />
      <T p={mv(pol(A, 33, 30), 2, 5)} s="60°" size={13} />
      <V a={O} b={A} c={ACC} w={2.8} />
      <V a={O} b={N} c={MUTED} w={1.8} />
      <V a={O} b={P} w={2.2} />
      <V a={A} b={P} c={HOT} w={3.4} />
      <Dot p={N} c={MUTED} />
      <circle cx={B[0]} cy={B[1]} r="2.6" fill={INK} />
      <text x={150} y={O[1] + 18} fontSize={14} fill={ACC} textAnchor="middle"><tspan fontWeight={700}>a</tspan>（長さ 6）</text>
      <T p={mv(B, 10, 0)} s="b の先（長さ 5）" size={12} anchor="start" />
      <T p={mv(P, 12, 14)} s="k＝4/5" c={HOT} size={17} bold anchor="start" />
      <T p={mv(N, 12, 22)} s="k＝−2" c={MUTED} size={14} anchor="start" />
      <T p={mv(mix(O, P, 0.5), -8, -8)} s="√76" size={14} />
      <T p={mv(mix(O, N, 0.5), -8, 6)} s="√76" c={MUTED} size={14} anchor="end" />
    </Fig>
  );
}

/* ---------- step10：三角形 OAB ---------- */

const U10 = 29, O10: Pt = [112, 134], A10: Pt = [O10[0] + 7 * U10, O10[1]], B10 = pol(O10, 3 * U10, 120);
function Ten({ hint }: { hint?: boolean }) {
  return (
    <g>
      <L a={A10} b={B10} />
      <V a={O10} b={A10} c={ACC} w={2.8} />
      <V a={O10} b={B10} w={2.6} />
      <Arc o={O10} r={20} a1={0} a2={120} />
      <T p={mv(pol(O10, 36, 48), 4, 3)} s="120°" size={13} />
      <T p={mv(O10, 0, hint ? 18 : 19)} s="O" />
      <T p={mv(A10, 13, 6)} s="A" />
      <T p={mv(B10, -5, -8)} s="B" />
      <text x={226} y={O10[1] + 19} fontSize={14} fill={ACC} textAnchor="middle"><tspan fontWeight={700}>a</tspan>（長さ 7）</text>
    </g>
  );
}
function S10() {
  return (
    <Fig h={184} label="三角形 OAB。OA は 7、OB は 3、角 AOB は 120 度。AB はたずねている長さ" caption="AB の 2 乗は？">
      <Ten />
      <text x={84} y={102} fontSize={14} fill={INK} textAnchor="end"><tspan fontWeight={700}>b</tspan>（長さ 3）</text>
      <Q p={mv(mix(A10, B10, 0.5), 8, -8)} />
    </Fig>
  );
}
function H10() {
  const F: Pt = [B10[0], O10[1]];
  return (
    <Fig h={206} label="三角形 OAB。A から B への矢印が b ひく a。b の影は a と反対側に 2 分の 3 だけ伸びるので、a と b の内積は 7 かけるマイナス 2 分の 3。AB の 2 乗は 79" caption="AB は b−a。AB² ＝ 9＋21＋49 ＝ 79">
      <L a={mv(F, -12, 0)} b={O10} c={MUTED} w={1.1} />
      <L a={B10} b={F} c={MUTED} w={1.4} dash="4 3" />
      <Sq v={F} p={O10} q={B10} c={MUTED} />
      <Ten hint />
      <V a={A10} b={B10} c={HOT} w={3.2} />
      <text x={62} y={100} fontSize={14} fill={INK} textAnchor="end"><tspan fontWeight={700}>b</tspan>（3）</text>
      <T p={mv(mix(A10, B10, 0.5), 8, -10)} s="b−a" c={HOT} size={17} bold anchor="start" />
      <Shade y={164} from={O10[0]} to={F[0]} c={INK} w={3} />
      <T p={[120, 169]} s="b の影 −3/2 → 内積 7×(−3/2)＝−21/2" size={12} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_dot_01_1>>": S1,
  "<<HGS_math3_vec_dot_01_2>>": S2,
  "<<HGS_math3_vec_dot_01_3>>": S3,
  "<<HGS_math3_vec_dot_01_4>>": S4,
  "<<HGS_math3_vec_dot_01_5>>": S5,
  "<<HGS_math3_vec_dot_01_6>>": S6,
  "<<HGS_math3_vec_dot_01_10>>": S10,
  "<<HGH_math3_vec_dot_01_1>>": H1,
  "<<HGH_math3_vec_dot_01_2>>": H2,
  "<<HGH_math3_vec_dot_01_3>>": H3,
  "<<HGH_math3_vec_dot_01_4>>": H4,
  "<<HGH_math3_vec_dot_01_5>>": H5,
  "<<HGH_math3_vec_dot_01_6>>": H6,
  "<<HGH_math3_vec_dot_01_8>>": H8,
  "<<HGH_math3_vec_dot_01_9>>": H9,
  "<<HGH_math3_vec_dot_01_10>>": H10,
};
