/** 高校・三角比 系列8「正弦定理と外接円」：問題の図（HGS）とヒント3の図（HGH）。三角形も外接円も、問題の値から計算してかく。 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const S3 = Math.sqrt(3);
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** 点 v から o と反対の向きに d 離れた、頂点の名前の位置。 */
const off = (v: Pt, o: Pt, d = 13): Pt => {
  const u = unit(o, v);
  return [v[0] + u[0] * d, v[1] + u[1] * d + 5];
};
const deg = (o: Pt, p: Pt) => (Math.atan2(o[1] - p[1], p[0] - o[0]) * 180) / Math.PI;
/** 頂点 v の角 p–v–q（180° より小さい方）の弧と、その大きさ。 */
function Ang({ v, p, q, s, c = INK, r = 20, d = 34, bold = false, w = 1.4, size = 13 }: { v: Pt; p: Pt; q: Pt; s: string; c?: string; r?: number; d?: number; bold?: boolean; w?: number; size?: number }) {
  const a = deg(v, p);
  const span = (((deg(v, q) - a) % 360) + 360) % 360;
  const a1 = span <= 180 ? a : a + span;
  const a2 = span <= 180 ? a + span : a + 360;
  const t = pol(v, d, (a1 + a2) / 2);
  return (
    <g>
      <Arc o={v} r={r} a1={a1} a2={a2} c={c} w={w} />
      <T p={[t[0], t[1] + 5]} s={s} c={c} size={size} bold={bold} />
    </g>
  );
}
const Circle = ({ o, r, c = MUTED, w = 1.3 }: { o: Pt; r: number; c?: string; w?: number }) => <circle cx={o[0]} cy={o[1]} r={r} fill="none" stroke={c} strokeWidth={w} />;
/** 三角形 ABC と頂点の名前。 */
function Tri({ a, b, c, o }: { a: Pt; b: Pt; c: Pt; o: Pt }) {
  return (
    <g>
      <polygon points={poly(a, b, c)} fill={FILL} stroke={INK} strokeWidth="1.7" />
      <T p={off(a, o)} s="A" />
      <T p={off(b, o)} s="B" />
      <T p={off(c, o)} s="C" />
    </g>
  );
}

/* ---------- step1〜3：A＝C＝30°、B＝120°、b＝4（外接円の半径 4/√3） ---------- */

const R1 = 92;
const O1: Pt = [180, 124];
const A1 = pol(O1, R1, 150), B1 = pol(O1, R1, 90), C1 = pol(O1, R1, 30), D1 = pol(O1, R1, -30);

/** 円の外の弧がないときの、大きめの三角形（step2 の問題の図）。 */
function S2() {
  const u = 62;
  const a: Pt = [56, 130], c: Pt = [a[0] + 4 * u, 130], b: Pt = [a[0] + 2 * u, 130 - (2 * u) / S3];
  return (
    <Fig h={186} label="三角形 ABC。角 A は 30 度、角 B は 120 度、角 C は 30 度、辺 b は 4。辺 c はたずねている値" caption="辺 c の長さは？">
      <polygon points={poly(a, b, c)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <Ang v={a} p={c} q={b} s="30°" r={28} d={48} />
      <Ang v={b} p={a} q={c} s="120°" r={14} d={27} />
      <Ang v={c} p={b} q={a} s="30°" r={28} d={48} />
      <T p={[a[0] - 11, a[1] + 8]} s="A" />
      <T p={[b[0], b[1] - 9]} s="B" />
      <T p={[c[0] + 11, c[1] + 8]} s="C" />
      <T p={[(a[0] + c[0]) / 2, a[1] + 20]} s="b ＝ 4" />
      <Q p={[(a[0] + b[0]) / 2 - 24, (a[1] + b[1]) / 2 - 8]} s="c ＝ ?" />
    </Fig>
  );
}
/** step1：step2 と同じ三角形。C は問題文にないので書かない。 */
function S1() {
  const u = 62;
  const a: Pt = [56, 130], c: Pt = [a[0] + 4 * u, 130], b: Pt = [a[0] + 2 * u, 130 - (2 * u) / S3];
  return (
    <Fig h={186} label="三角形 ABC。角 A は 30 度、角 B は 120 度、辺 b は 4。辺 a はたずねている値" caption="辺 a の長さは？">
      <polygon points={poly(a, b, c)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <Ang v={a} p={c} q={b} s="30°" r={28} d={48} />
      <Ang v={b} p={a} q={c} s="120°" r={14} d={27} />
      <T p={[a[0] - 11, a[1] + 8]} s="A" />
      <T p={[b[0], b[1] - 9]} s="B" />
      <T p={[c[0] + 11, c[1] + 8]} s="C" />
      <T p={[(a[0] + c[0]) / 2, a[1] + 20]} s="b ＝ 4" />
      <Q p={[(b[0] + c[0]) / 2 + 26, (b[1] + c[1]) / 2 - 8]} s="a ＝ ?" />
    </Fig>
  );
}
/** step4：A＝90°、B＝60°、b＝2√3（斜辺 4 を 248px）。外接円は見つけることなのでかかない。 */
function S4() {
  const u = 62;
  const b: Pt = [56, 138], c: Pt = [b[0] + 4 * u, 138], a: Pt = [b[0] + u, 138 - S3 * u];
  return (
    <Fig h={192} label="直角三角形 ABC。角 A は 90 度、角 B は 60 度、辺 b は 2√3。斜辺 a はたずねている値" caption="斜辺 a の長さは？">
      <polygon points={poly(a, b, c)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <Sq v={a} p={b} q={c} />
      <Ang v={b} p={c} q={a} s="60°" r={20} d={37} />
      <T p={[a[0], a[1] - 8]} s="A" />
      <T p={[b[0] - 11, b[1] + 8]} s="B" />
      <T p={[c[0] + 11, c[1] + 8]} s="C" />
      <T p={[mid(a, c)[0] + 12, mid(a, c)[1] - 8]} s="b ＝ 2√3" anchor="start" />
      <Q p={[mid(b, c)[0], b[1] + 21]} s="a ＝ ?" />
    </Fig>
  );
}
function S3f() {
  return (
    <Fig h={246} label="円に内接する三角形 ABC。角 A は 30 度、角 B は 120 度、角 C は 30 度、辺 b は 4。外接円の半径 R はたずねている値" caption="外接円の半径 R は？">
      <Circle o={O1} r={R1} c={INK} />
      <Tri a={A1} b={B1} c={C1} o={O1} />
      <Ang v={A1} p={C1} q={B1} s="30°" r={24} d={41} size={12} />
      <Ang v={B1} p={A1} q={C1} s="120°" r={11} d={23} size={12} />
      <Ang v={C1} p={B1} q={A1} s="30°" r={24} d={41} size={12} />
      <T p={[O1[0], A1[1] + 17]} s="b ＝ 4" />
      <Dot p={O1} />
      <T p={[O1[0] - 13, O1[1] + 6]} s="O" />
      <L a={O1} b={D1} c={ACC} w={1.5} dash="5 4" />
      <Q p={[O1[0] + 28, O1[1] + 40]} s="R ?" />
    </Fig>
  );
}
function H1() {
  return (
    <Fig h={250} label="円に内接する三角形 ABC。角 B 120 度の向かいの辺 b は 4、角 A 30 度の向かいの辺 a は 3 分の 4√3。2 組は同じ比になる" caption="向かい合う辺と角の 2 組は、同じ比になる">
      <Circle o={O1} r={R1} />
      <Tri a={A1} b={B1} c={C1} o={O1} />
      <L a={A1} b={C1} c={HOT} w={2.4} />
      <L a={B1} b={C1} c={HOT} w={3.4} />
      <Ang v={A1} p={C1} q={B1} s="30°" r={24} d={41} c={HOT} w={2} />
      <Ang v={B1} p={A1} q={C1} s="120°" r={11} d={23} c={HOT} w={2} size={12} />
      <T p={[O1[0], A1[1] + 18]} s="b ＝ 4" c={HOT} />
      <T p={[mid(B1, C1)[0] + 20, mid(B1, C1)[1] - 24]} s="a ＝ 4√3/3" c={HOT} size={15} bold anchor="start" />
      <T p={[O1[0], O1[1] + 34]} s="a/sin 30° ＝ 4/sin 120°" size={13} />
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={250} label="円に内接する三角形 ABC。角 B 120 度の向かいの辺 b は 4、角 C 30 度の向かいの辺 c は 3 分の 4√3。角 A も 30 度で、辺 a と辺 c は等しい" caption="A と C が等しいから、a と c も等しい">
      <Circle o={O1} r={R1} />
      <Tri a={A1} b={B1} c={C1} o={O1} />
      <L a={A1} b={C1} c={HOT} w={2.4} />
      <L a={A1} b={B1} c={HOT} w={3.4} />
      <Ang v={A1} p={C1} q={B1} s="30°" r={24} d={41} size={12} />
      <Ang v={B1} p={A1} q={C1} s="120°" r={11} d={23} c={HOT} w={2} size={12} />
      <Ang v={C1} p={B1} q={A1} s="30°" r={24} d={41} c={HOT} w={2} />
      <T p={[O1[0], A1[1] + 18]} s="b ＝ 4" c={HOT} />
      <T p={[mid(A1, B1)[0] - 20, mid(A1, B1)[1] - 24]} s="c ＝ 4√3/3" c={HOT} size={15} bold anchor="end" />
      <T p={[mid(B1, C1)[0] + 20, mid(B1, C1)[1] - 24]} s="a ＝ 4√3/3" anchor="start" />
      <T p={[O1[0], O1[1] + 34]} s="c/sin 30° ＝ 4/sin 120°" size={13} />
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={250} label="三角形 ABC の外接円に直径 AD をひく。角 ACD は 90 度、角 D は 60 度。直径 AD は √3 分の 8、半径 R は √3 分の 4" caption="4 ÷ sin 120° は、円の直径 AD">
      <Circle o={O1} r={R1} />
      <Tri a={A1} b={B1} c={C1} o={O1} />
      <L a={A1} b={D1} c={HOT} w={3} />
      <L a={C1} b={D1} c={ACC} w={1.8} />
      <L a={A1} b={C1} c={HOT} w={2.4} />
      <Sq v={C1} p={A1} q={D1} />
      <Ang v={B1} p={A1} q={C1} s="120°" r={11} d={23} c={HOT} w={2} size={12} />
      <Ang v={D1} p={C1} q={A1} s="60°" r={17} d={31} c={ACC} w={1.8} />
      <Dot p={O1} />
      <T p={[O1[0] + 8, O1[1] - 5]} s="O" size={13} />
      <T p={off(D1, O1)} s="D" />
      <T p={[O1[0] + 36, A1[1] + 18]} s="b ＝ 4" c={HOT} />
      <T p={[O1[0] - 4, O1[1] + 48]} s="AD ＝ 2R ＝ 8/√3" c={HOT} size={14} bold />
      <T p={[266, 26]} s="R ＝ 4/√3" size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step4・5：直角三角形。斜辺は直径 ---------- */

const O4: Pt = [180, 118];
const R4 = 94;
const B4 = pol(O4, R4, 180), C4 = pol(O4, R4, 0), A4 = pol(O4, R4, 120);

function H4() {
  return (
    <Fig h={248} label="円に内接する直角三角形 ABC。角 A は 90 度、角 B は 60 度、辺 b は 2√3。斜辺 a は円の中心 O を通り、長さは直径と同じ 4" caption="直角の向かいの辺 a は、円の直径">
      <Circle o={O4} r={R4} />
      <Tri a={A4} b={B4} c={C4} o={O4} />
      <L a={B4} b={C4} c={HOT} w={3.2} />
      <Sq v={A4} p={B4} q={C4} c={HOT} />
      <Ang v={B4} p={C4} q={A4} s="60°" r={20} d={35} />
      <T p={[250, 44]} s="b ＝ 2√3" anchor="start" />
      <Dot p={O4} />
      <T p={[O4[0], O4[1] - 9]} s="O" size={13} />
      <T p={[O4[0], O4[1] + 24]} s="a ＝ 2R ＝ 4" c={HOT} size={16} bold />
      <T p={[A4[0] - 11, A4[1] + 32]} s="90°" c={HOT} size={12} anchor="start" />
    </Fig>
  );
}
const A5 = pol(O4, R4, 105);
function S5() {
  return (
    <Fig h={240} label="円に内接する直角三角形。斜辺は円の直径で、長さは 10。半径 R はたずねている値" caption="斜辺（直径）が 10。半径 R は？">
      <Circle o={O4} r={R4} c={INK} />
      <polygon points={poly(A5, B4, C4)} fill={FILL} stroke={INK} strokeWidth="1.7" />
      <Sq v={A5} p={B4} q={C4} />
      <Dot p={O4} />
      <T p={[O4[0], O4[1] - 9]} s="O" size={13} />
      <Dim a={[B4[0], O4[1] + 28]} b={[C4[0], O4[1] + 28]} />
      <T p={[O4[0], O4[1] + 48]} s="斜辺 10" />
      <Q p={[O4[0] + R4 / 2 + 2, O4[1] + 19]} s="R ?" />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={240} label="円に内接する直角三角形。斜辺 10 が直径で、中心 O が 2 等分するので、半径 R は 5" caption="斜辺の真ん中が中心。半分が R">
      <Circle o={O4} r={R4} />
      <polygon points={poly(A5, B4, C4)} fill={FILL} stroke={INK} strokeWidth="1.7" />
      <Sq v={A5} p={B4} q={C4} />
      <L a={B4} b={O4} c={HOT} w={2} />
      <L a={O4} b={C4} c={HOT} w={3.4} />
      <Dot p={O4} />
      <T p={[O4[0], O4[1] - 9]} s="O" size={13} />
      <T p={[O4[0] - R4 / 2, O4[1] + 19]} s="R" c={HOT} />
      <T p={[O4[0] + R4 / 2, O4[1] + 19]} s="R ＝ 5" c={HOT} size={16} bold />
      <T p={[O4[0], O4[1] + 47]} s="斜辺 10 ＝ 2R" />
    </Fig>
  );
}

/* ---------- step6（∠A＝30°）・step9（∠A＝45°）：三角形に、直径 BD をかき足す ---------- */

const O6: Pt = [148, 122];
const R6 = 96;
/** ∠A＝t の三角形 ABC と、直径のもう一方の端 D。中心角 BOC は 2t。A は、O が辺に重ならない位置に置く。 */
const ring = (t: number) => ({ b: pol(O6, R6, 270 - t), c: pol(O6, R6, 270 + t), d: pol(O6, R6, 90 - t), a: pol(O6, R6, t > 30 ? 104 : 128) });

function Diameter({ a, known, t }: { a: string; known: boolean; t: number }) {
  const { a: A6, b: B6, c: C6, d: D6 } = ring(t);
  return (
    <g>
      <Circle o={O6} r={R6} />
      <Tri a={A6} b={B6} c={C6} o={O6} />
      <L a={C6} b={D6} c={ACC} w={1.8} />
      <L a={B6} b={D6} c={HOT} w={3} />
      <L a={B6} b={C6} c={HOT} w={2.6} />
      <Sq v={C6} p={B6} q={D6} />
      <Ang v={A6} p={B6} q={C6} s={`${t}°`} r={34} d={68 - (t - 30)} c={HOT} w={2} bold={!known} size={known ? 13 : 14} />
      <Ang v={D6} p={B6} q={C6} s={`${t}°`} r={t > 30 ? 24 : 30} d={t > 30 ? 42 : 60} c={ACC} w={1.8} />
      <T p={off(D6, O6)} s="D" />
      <Dot p={O6} />
      <T p={[O6[0] + 13, O6[1] + 8]} s="O" size={13} />
      <T p={[O6[0], B6[1] + (t > 30 ? 20 : 28)]} s={a} c={HOT} />
    </g>
  );
}
function S9() {
  const { a: A6, b: B6, c: C6 } = ring(45);
  return (
    <Fig h={262} label="円に内接する三角形 ABC。角 A は 45 度、辺 a は 6。外接円の半径 R はたずねている値" caption="外接円の半径 R は？">
      <Circle o={O6} r={R6} c={INK} />
      <Tri a={A6} b={B6} c={C6} o={O6} />
      <Ang v={A6} p={B6} q={C6} s="45°" r={30} d={51} />
      <T p={[O6[0], B6[1] + 22]} s="a ＝ 6" />
      <Dot p={O6} />
      <T p={[O6[0] + 2, O6[1] - 9]} s="O" size={13} />
      <L a={O6} b={pol(O6, R6, 15)} c={ACC} w={1.5} dash="5 4" />
      <Q p={[O6[0] + 69, O6[1] + 9]} s="R ?" />
    </Fig>
  );
}
function H6() {
  return (
    <Fig h={262} label="辺 a が 2 の三角形 ABC の外接円に、長さ 4 の直径 BD をひく。角 BCD は 90 度で、角 D は角 A と等しく 30 度" caption="同じ弧 BC を見る角だから、A と D は等しい">
      <Diameter a="a ＝ 2" known={false} t={30} />
      <T p={[256, 112]} s="直径 BD ＝ 4" c={HOT} size={13} anchor="start" />
      <T p={[256, 136]} s="sin D ＝ 2/4" size={13} anchor="start" />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={262} label="辺 a が 6、角 A が 45 度の三角形 ABC の外接円に、直径 BD をひく。直径は 6√2、半径 R は 3√2" caption="6 ÷ sin 45° は、円の直径 BD">
      <Diameter a="a ＝ 6" known t={45} />
      <T p={[256, 112]} s="直径 BD ＝ 6√2" c={HOT} size={13} anchor="start" />
      <T p={[256, 136]} s="R ＝ 3√2" size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step7：B＝90°、辺の比 1：2 ---------- */

function H7() {
  const a = pol(O4, R4, 180), c = pol(O4, R4, 0), b = pol(O4, R4, 60);
  return (
    <Fig h={240} label="円に内接する三角形 ABC。角 B は 90 度。向かい合う辺の比 a 対 b が 1 対 2 なので、角 A は 30 度" caption="辺の比 a：b ＝ 1：2 が、そのまま sin の比になる">
      <Circle o={O4} r={R4} />
      <Tri a={a} b={b} c={c} o={O4} />
      <L a={b} b={c} c={HOT} w={2.8} />
      <L a={a} b={c} c={HOT} w={2.8} />
      <Sq v={b} p={a} q={c} c={HOT} />
      <Ang v={a} p={c} q={b} s="30°" r={34} d={60} c={HOT} w={2} bold size={15} />
      <T p={[mid(b, c)[0] - 14, mid(b, c)[1] + 8]} s="①" c={HOT} size={16} />
      <T p={[O4[0], O4[1] + 21]} s="②" c={HOT} size={16} />
      <T p={[b[0] - 16, b[1] + 31]} s="90°" c={HOT} size={12} />
    </Fig>
  );
}

/* ---------- step8：a＝2、A＝30°、b＝2√3 ---------- */

const S8 = { a: pol(O4, R4, 180), b: pol(O4, R4, 0), c: pol(O4, R4, 60) };
function S8f() {
  const u = 62;
  const a: Pt = [56, 138], b: Pt = [a[0] + 4 * u, 138], c: Pt = [a[0] + 3 * u, 138 - S3 * u];
  return (
    <Fig h={182} label="三角形 ABC。角 A は 30 度、辺 a は 2、辺 b は 2√3。角 B はたずねている値" caption="2 辺 a、b と角 A から、角 B は？">
      <polygon points={poly(a, b, c)} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <Ang v={a} p={b} q={c} s="30°" r={30} d={50} />
      <Arc o={b} r={18} a1={120} a2={180} c={ACC} w={1.6} />
      <Q p={[b[0] - 27, b[1] - 12]} />
      <T p={[a[0] - 11, a[1] + 8]} s="A" />
      <T p={[b[0] + 11, b[1] + 8]} s="B" />
      <T p={[c[0], c[1] - 8]} s="C" />
      <T p={[mid(b, c)[0] + 9, mid(b, c)[1]]} s="a ＝ 2" anchor="start" />
      <T p={[mid(a, c)[0] - 12, mid(a, c)[1] - 8]} s="b ＝ 2√3" anchor="end" />
    </Fig>
  );
}
function H8() {
  const { a, b, c } = S8;
  return (
    <Fig h={240} label="円に内接する三角形 ABC。角 A 30 度の向かいの辺 a は 2、角 B の向かいの辺 b は 2√3。2 組は同じ比なので、角 B は 60 度" caption="a と A、b と B の 2 組は、同じ比になる">
      <Circle o={O4} r={R4} />
      <Tri a={a} b={b} c={c} o={O4} />
      <L a={b} b={c} c={HOT} w={2.6} />
      <L a={a} b={c} c={HOT} w={2.6} />
      <Ang v={a} p={b} q={c} s="30°" r={30} d={49} c={HOT} w={2} />
      <Ang v={b} p={c} q={a} s="60°" r={18} d={43} c={HOT} w={2} bold size={15} />
      <T p={[c[0] + 34, c[1] + 20]} s="a ＝ 2" c={HOT} anchor="start" />
      <T p={[122, 34]} s="b ＝ 2√3" c={HOT} anchor="end" />
      <T p={[O4[0], O4[1] + 40]} s="2√3/sin B ＝ 2/sin 30°" size={13} />
    </Fig>
  );
}

/* ---------- step10：正弦の比 √3：1：1、R＝2 ---------- */

const A10 = pol(O1, R1, 90), B10 = pol(O1, R1, 150), C10 = pol(O1, R1, 30);
function S10() {
  return (
    <Fig h={246} label="半径 2 の円に内接する三角形 ABC。サイン A、サイン B、サイン C の比は √3 対 1 対 1。面積はたずねている値" caption="sin A：sin B：sin C ＝ √3：1：1">
      <Circle o={O1} r={R1} c={INK} />
      <Tri a={A10} b={B10} c={C10} o={O1} />
      <Dot p={O1} />
      <T p={[O1[0] - 13, O1[1] + 6]} s="O" />
      <L a={O1} b={D1} w={1.4} dash="5 4" />
      <T p={[O1[0] + 20, O1[1] + 42]} s="R ＝ 2" />
      <Q p={[O1[0], A10[1] + 34]} s="面積 ?" />
    </Fig>
  );
}
function H10() {
  return (
    <Fig h={250} label="半径 2 の円に内接する三角形 ABC。辺 b と辺 c は 2、辺 a は 2√3、角 A は 120 度。面積は √3" caption="2 と 2 と、挟む角 120° で面積が出る">
      <Circle o={O1} r={R1} />
      <Tri a={A10} b={B10} c={C10} o={O1} />
      <L a={A10} b={B10} c={HOT} w={2.8} />
      <L a={A10} b={C10} c={HOT} w={2.8} />
      <Ang v={A10} p={B10} q={C10} s="120°" r={12} d={26} c={HOT} w={2} />
      <T p={[mid(A10, B10)[0] - 20, mid(A10, B10)[1] - 22]} s="c ＝ 2" c={HOT} anchor="end" />
      <T p={[mid(A10, C10)[0] + 20, mid(A10, C10)[1] - 22]} s="b ＝ 2" c={HOT} anchor="start" />
      <T p={[O1[0], B10[1] + 18]} s="a ＝ 2√3" />
      <Dot p={O1} />
      <T p={[O1[0] - 13, O1[1] + 6]} s="O" />
      <L a={O1} b={D1} c={MUTED} w={1.4} dash="5 4" />
      <T p={[O1[0] + 20, O1[1] + 42]} s="R ＝ 2" />
      <T p={[270, 204]} s="面積 √3" size={16} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_algebra1_trig_sine_law_01_1>>": S1,
  "<<HGS_algebra1_trig_sine_law_01_2>>": S2,
  "<<HGS_algebra1_trig_sine_law_01_3>>": S3f,
  "<<HGS_algebra1_trig_sine_law_01_4>>": S4,
  "<<HGS_algebra1_trig_sine_law_01_5>>": S5,
  "<<HGS_algebra1_trig_sine_law_01_8>>": S8f,
  "<<HGS_algebra1_trig_sine_law_01_9>>": S9,
  "<<HGS_algebra1_trig_sine_law_01_10>>": S10,
  "<<HGH_algebra1_trig_sine_law_01_1>>": H1,
  "<<HGH_algebra1_trig_sine_law_01_2>>": H2,
  "<<HGH_algebra1_trig_sine_law_01_3>>": H3,
  "<<HGH_algebra1_trig_sine_law_01_4>>": H4,
  "<<HGH_algebra1_trig_sine_law_01_5>>": H5,
  "<<HGH_algebra1_trig_sine_law_01_6>>": H6,
  "<<HGH_algebra1_trig_sine_law_01_7>>": H7,
  "<<HGH_algebra1_trig_sine_law_01_8>>": H8,
  "<<HGH_algebra1_trig_sine_law_01_9>>": H9,
  "<<HGH_algebra1_trig_sine_law_01_10>>": H10,
};
