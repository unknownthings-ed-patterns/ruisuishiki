/**
 * 高校数学（三角関数・図形と方程式・複素数と方程式）の図のうち、2026-12-27 に描き直したもの。
 *
 * - 末尾が _ASK のもの … step の問い専用（同じ場面の解説・辞書用の図とは分けてある）。
 * - 名前に _HINT が入るもの … ヒント3 の図。答えの手順まで描いてよい。
 * - それ以外 … もとからあるマーカーの図（step だけ、または解説・辞書と共用）。
 *
 * step の図には、答え・途中の値・発見を描かず、キャプションは問いで終える。aria-label も同じ。
 * 点と曲線の位置は、式と角から計算する。
 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arrow, BG, Curve, Fig, INK, L, MUTED, PALE, SOFT, T, curve } from "./figuresHighSchool";

const rad = (a: number) => (a * Math.PI) / 180;
/** 中心 c から角 a（度・反時計回り）へ r 進んだ点。 */
const pol = (c: [number, number], r: number, a: number): [number, number] => [c[0] + r * Math.cos(rad(a)), c[1] - r * Math.sin(rad(a))];
/** 角 a1→a2（反時計回り）の弧。 */
const arc = (c: [number, number], r: number, a1: number, a2: number) => {
  const p = pol(c, r, a1);
  const q = pol(c, r, a2);
  return `M ${p[0].toFixed(1)} ${p[1].toFixed(1)} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
};
const Dot = ({ p, r = 4, c = ACC }: { p: [number, number]; r?: number; c?: string }) => <circle cx={p[0]} cy={p[1]} r={r} fill={c} />;
/** 下の問い（1行か2行）。 */
const Ask = ({ x, y, lines, c = ACC }: { x: number; y: number; lines: string[]; c?: string }) => (
  <>
    {lines.map((s, i) => (
      <T key={s} x={x} y={y + 17 * i} c={c}>
        {s}
      </T>
    ))}
  </>
);
const Axes = ({ c, x0, x1, y0, y1, o = true }: { c: [number, number]; x0: number; x1: number; y0: number; y1: number; o?: boolean }) => (
  <>
    <L x1={x0} y1={c[1]} x2={x1} y2={c[1]} w={1} />
    <L x1={c[0]} y1={y0} x2={c[0]} y2={y1} w={1} />
    <T x={x1 + 7} y={c[1] + 4} s={11} c={MUTED} italic>x</T>
    <T x={c[0]} y={y0 - 5} s={11} c={MUTED} italic>y</T>
    {o && <T x={c[0] - 8} y={c[1] + 14} s={11} c={MUTED}>O</T>}
  </>
);

// ------------------------------------------------------------ 三角関数

const UC: [number, number] = [150, 132];
const UR = 96;
/** 単位円の図の枠（軸・円・O・下の問い）。 */
function Unit({ label, ask, children, o = true }: { label: string; ask: string[]; children?: ReactNode; o?: boolean }) {
  return (
    <Fig w={300} h={262 + 17 * (ask.length - 1)} label={label}>
      <circle cx={UC[0]} cy={UC[1]} r={UR} fill={PALE} />
      <Axes c={UC} x0={24} x1={276} y0={22} y1={240} o={o} />
      <circle cx={UC[0]} cy={UC[1]} r={UR} fill="none" stroke={INK} strokeWidth="1.5" />
      {children}
      <Ask x={150} y={254} lines={ask} />
    </Fig>
  );
}
/** 円周上の点 P と半径。 */
function UnitP({ deg, dx, dy }: { deg: number; dx: number; dy: number }) {
  const p = pol(UC, UR, deg);
  return (
    <>
      <L x1={UC[0]} y1={UC[1]} x2={p[0]} y2={p[1]} c={INK} w={1.6} />
      <Dot p={UC} r={3} c={INK} />
      <Dot p={p} r={4.5} />
      <T x={p[0] + dx} y={p[1] + dy} s={14} c={ACC} italic bold>P</T>
    </>
  );
}
/** 一般角 step4：135°の点。 */
function UnitP135Ask() {
  return (
    <Unit label="単位円。x軸の正の向きから135°回した点Pが、左上の円周の上にある。座標の符号と値は書かない" ask={["P の高さと横の位置は、右上のときと同じ？"]}>
      <UnitP deg={135} dx={-10} dy={-6} />
      <path d={arc(UC, 26, 0, 135)} fill="none" stroke={MUTED} strokeWidth="1.3" />
      <T x={UC[0] + 26} y={UC[1] - 28} s={12} c={MUTED}>135°</T>
    </Unit>
  );
}
/** 相互関係 step4：第2象限で、高さが 12/13 の点。 */
function UnitQuad2Ask() {
  const d = 180 - (Math.asin(12 / 13) * 180) / Math.PI;
  const p = pol(UC, UR, d);
  return (
    <Unit label="単位円。角θの点Pが第2象限の円周の上にあり、高さは13分の12。横の位置はたずねている" ask={["高さは分かっている。横の位置は？"]}>
      <L x1={p[0]} y1={p[1]} x2={UC[0]} y2={p[1]} dash="4 3" />
      <T x={UC[0] + 7} y={p[1] + 18} s={12} a="start">12/13</T>
      <UnitP deg={d} dx={-10} dy={-5} />
    </Unit>
  );
}
/** 弧度法 step7：4分の1周の目盛りだけ。 */
function RadianQuartersAsk() {
  return (
    <Unit label="単位円。円周に4分の1周ごとの目盛りがある。点の位置は描かず、3分の2πだけ進んだ点がどこかをたずねる" ask={["ここから 2π/3 進んだ点は、どこ？"]}>
      {[0, 90, 180, 270].map((d) => {
        const p = pol(UC, UR - 7, d);
        const q = pol(UC, UR + 7, d);
        return <L key={d} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} c={INK} w={2} />;
      })}
      <Dot p={pol(UC, UR, 0)} r={4.5} />
      <T x={UC[0] + UR - 10} y={UC[1] + 18} s={12} c={ACC} a="end">出発</T>
    </Unit>
  );
}
/** 弧度法 step1・解説：半周の弧。 */
function RadianHalfArcAsk() {
  return (
    <Unit label="半径1の円。x軸の正の向きから反時計回りに半周した弧を太く描いてある。弧の長さはたずねている" ask={["半径 1 の円の半周。この弧の長さは？"]}>
      <path d={arc(UC, UR, 0, 180)} fill="none" stroke={ACC} strokeWidth="4" />
      <L x1={UC[0]} y1={UC[1]} x2={UC[0] + UR} y2={UC[1]} c={INK} w={1.8} />
      <T x={UC[0] + UR / 2} y={UC[1] + 17} s={13}>1</T>
      <Arrow x1={UC[0] - UR + 1} y1={UC[1] - 12} x2={UC[0] - UR} y2={UC[1] + 1} c={ACC} w={2} />
      <Dot p={pol(UC, UR, 0)} r={4.5} />
      <Dot p={UC} r={3} c={INK} />
    </Unit>
  );
}
/** 三角方程式 step4：傾き√3 の直線。交点には印を付けない。 */
function UnitTanLine() {
  const p = pol(UC, UR + 24, 60);
  const q = pol(UC, UR + 14, 240);
  return (
    <Unit label="単位円と、原点を通る傾き√3の直線。円と交わる場所には印を付けず、どこで交わるかをたずねる" ask={["この傾きの直線は、円とどこで交わる？"]} o={false}>
      <T x={UC[0] + 10} y={UC[1] + 15} s={11} c={MUTED}>O</T>
      <L x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} c={ACC} w={1.9} />
      <T x={p[0] + 8} y={p[1] + 10} s={12} c={ACC} a="start">傾き √3</T>
      <Dot p={UC} r={3} c={INK} />
    </Unit>
  );
}
const HY = UC[1] - UR * Math.sin(rad(60));
/** 三角方程式 step8：高さ √3/2 の横線だけ。 */
function UnitArc() {
  return (
    <Unit label="単位円と、高さが2分の√3の横の線。円のどの部分が線の高さ以上にあるかをたずねる" ask={["この高さ以上にいるのは、円のどの部分？"]}>
      <L x1={34} y1={HY} x2={266} y2={HY} c={ACC} w={1.8} dash="6 4" />
      <T x={266} y={HY - 6} s={12} c={ACC} a="end">高さ √3/2</T>
      <Dot p={UC} r={3} c={INK} />
    </Unit>
  );
}
/** 三角方程式の解説：上側の弧をぬった図。 */
function UnitArcBand() {
  const a = pol(UC, UR, 60);
  const b = pol(UC, UR, 120);
  return (
    <Unit label="単位円。高さが2分の√3の横の線と交わる2点が境目で、その間の上側の弧が、線の高さ以上にいる部分" ask={["境目の 2 点と、その間の弧がまるごと答えになる"]}>
      <path d={`${arc(UC, UR, 60, 120)} Z`} fill={SOFT} />
      <L x1={34} y1={HY} x2={266} y2={HY} c={MUTED} w={1.4} dash="6 4" />
      <path d={arc(UC, UR, 60, 120)} fill="none" stroke={ACC} strokeWidth="4" />
      <Dot p={a} r={4.5} />
      <Dot p={b} r={4.5} />
      <T x={a[0] + 7} y={HY - 7} s={12} c={ACC} a="start">π/3</T>
      <T x={b[0] - 10} y={HY - 7} s={12} c={ACC} a="end">2π/3</T>
      <T x={296} y={HY - 7} s={11} c={MUTED} a="end">高さ √3/2</T>
      <Dot p={UC} r={3} c={INK} />
    </Unit>
  );
}
const TWO = Math.PI * 2;
/** グラフ step5：もとの波だけ。 */
function WavePhase() {
  const X = (t: number) => 40 + 40 * t;
  const Y = (v: number) => 74 - 42 * v;
  return (
    <Fig w={360} h={168} label="もとの波 y = sin θ。中のθから先に引き算をすると、波が左右のどちらへ動くかをたずねる。動いたあとの波は描かない">
      <L x1={22} y1={Y(0)} x2={330} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={20} x2={X(0)} y2={126} w={1} />
      <T x={339} y={Y(0) + 4} s={12} c={MUTED} italic>θ</T>
      <T x={X(0) - 9} y={Y(0) + 14} s={11} c={MUTED}>O</T>
      <Curve d={curve(Math.sin, 0, TWO * 1.1, X, Y)} c={INK} />
      <T x={X(2.5)} y={Y(1) + 8} s={12} a="start">y = sin θ</T>
      <T x={180} y={148}>sin に入れる前に、θ から少し引くと——</T>
      <T x={180} y={165} c={ACC}>波は左右のどちらへ動く？</T>
    </Fig>
  );
}
/** グラフ step7：波と目盛り（1回くり返す長さは書かない）。 */
function WaveReading() {
  const X = (t: number) => 46 + 46 * t;
  const Y = (v: number) => 66 - 40 * v;
  const ticks: [number, string][] = [[0.5, "π/2"], [1, "π"], [1.5, "3π/2"], [2, "2π"]];
  return (
    <Fig w={360} h={170} label="高さが1と−1の間をくり返す波。横の軸には2分のπごとの目盛りがある。1回くり返す長さは書かず、読み取ってもらう">
      <L x1={30} y1={Y(0)} x2={344} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={14} x2={X(0)} y2={116} w={1} />
      <T x={352} y={Y(0) + 4} s={12} c={MUTED} italic>θ</T>
      {[1, -1].map((v) => (
        <g key={v}>
          <L x1={X(0) - 4} y1={Y(v)} x2={X(0) + 4} y2={Y(v)} c={INK} />
          <T x={X(0) - 8} y={Y(v) + 4} s={11} c={MUTED} a="end">{v === 1 ? "1" : "−1"}</T>
        </g>
      ))}
      {ticks.map(([t, s]) => (
        <g key={s}>
          <L x1={X(t * Math.PI)} y1={Y(0) - 4} x2={X(t * Math.PI)} y2={112} w={0.8} dash="2 4" />
          <L x1={X(t * Math.PI)} y1={Y(0) - 5} x2={X(t * Math.PI)} y2={Y(0) + 5} c={INK} />
          <T x={X(t * Math.PI)} y={126} s={12} c={MUTED}>{s}</T>
        </g>
      ))}
      <T x={X(0)} y={129} s={12} c={MUTED}>0</T>
      <Curve d={curve((x) => Math.sin(2 * x), 0, TWO, X, Y)} />
      <T x={180} y={156} c={ACC}>目盛りから、波が 1 回くり返す長さを読み取ろう</T>
    </Fig>
  );
}
/** グラフ step8：tan の枝。 */
function TanGraph() {
  const X = (t: number) => 116 + 36 * t;
  const Y = (v: number) => 72 - 17 * v;
  const e = Math.atan(3.3);
  const P = Math.PI;
  return (
    <Fig w={360} h={184} label="y = tan θ のグラフ。同じ形の枝が、縦の点線（漸近線）ごとに並んでいる">
      <L x1={14} y1={Y(0)} x2={338} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={12} x2={X(0)} y2={132} w={0.8} />
      <T x={347} y={Y(0) + 4} s={12} c={MUTED} italic>θ</T>
      {([[-0.5, "−π/2"], [0.5, "π/2"], [1.5, "3π/2"]] as [number, string][]).map(([t, s]) => (
        <g key={s}>
          <L x1={X(t * P)} y1={12} x2={X(t * P)} y2={132} dash="5 4" />
          <T x={X(t * P)} y={147} s={12} c={MUTED}>{s}</T>
        </g>
      ))}
      <T x={X(0) - 8} y={Y(0) + 15} s={11} c={MUTED}>O</T>
      <L x1={X(P)} y1={Y(0) - 4} x2={X(P)} y2={Y(0) + 4} c={INK} />
      <T x={X(P) + 9} y={Y(0) + 16} s={12} c={MUTED}>π</T>
      {[0, 1].map((k) => (
        <Curve key={k} d={curve(Math.tan, k * P - e, k * P + e, X, Y)} />
      ))}
      <T x={180} y={172} c={ACC}>同じ形の枝は、どれだけ進むとまた現れる？</T>
    </Fig>
  );
}
/** 性質 step1：45°の点から、さらに1周。 */
function UnitTurn45Ask() {
  const n = 80;
  const spiral = Array.from({ length: n + 1 }, (_, i) => {
    const d = (405 * i) / n;
    const p = pol(UC, 26 + (20 * i) / n, d);
    return `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  }).join(" ");
  const e = pol(UC, 46, 405);
  const f = pol(UC, 45.4, 393);
  return (
    <Unit label="単位円。x軸の正の向きから1周と少し回って、点Pに着く矢印。角の大きさと座標は書かない" ask={["1 周よけいに回った点 P は、円のどこにいる？"]}>
      <path d={spiral} fill="none" stroke={ACC} strokeWidth="1.6" />
      <Arrow x1={f[0]} y1={f[1]} x2={e[0]} y2={e[1]} c={ACC} />
      <UnitP deg={45} dx={11} dy={-5} />
    </Unit>
  );
}
/** 性質 step4：θ と π−θ の点。 */
function SymmetryYAsk() {
  const p = pol(UC, UR, 34);
  const q = pol(UC, UR, 146);
  return (
    <Unit label="単位円の上に、角θの点と、角π−θの点。2点は横の点線で結ばれている。座標のどこが同じでどこが変わるかをたずねる" ask={["2 点の座標で、同じものと変わるものは？"]}>
      <L x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} c={ACC} dash="5 4" />
      <L x1={UC[0]} y1={UC[1]} x2={p[0]} y2={p[1]} c={INK} w={1.6} />
      <L x1={UC[0]} y1={UC[1]} x2={q[0]} y2={q[1]} c={INK} w={1.6} />
      <Dot p={UC} r={3} c={INK} />
      <Dot p={p} />
      <Dot p={q} />
      <T x={p[0] + 8} y={p[1] - 4} s={12} c={ACC} a="start">θ の点</T>
      <T x={q[0] - 2} y={q[1] - 9} s={12} c={ACC} a="end">π−θ の点</T>
    </Unit>
  );
}
/** 性質 step7：直線 y = x で向かい合う2点。 */
function SymmetryDiagonal() {
  const p = pol(UC, UR, 27);
  const q = pol(UC, UR, 63);
  const m = pol(UC, UR + 34, 45);
  const n = pol(UC, UR + 30, 225);
  return (
    <Unit o={false} label="単位円の上の2点PとQ。斜めの直線 y = x で折り返すと重なる。座標は書かず、2点の座標をくらべてもらう" ask={["P と Q の座標をくらべると？"]}>
      <L x1={m[0]} y1={m[1]} x2={n[0]} y2={n[1]} dash="6 4" />
      <T x={m[0] - 6} y={m[1] - 2} s={12} c={MUTED} a="end" italic>y = x</T>
      <L x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} c={ACC} dash="5 4" />
      <L x1={UC[0]} y1={UC[1]} x2={p[0]} y2={p[1]} c={INK} w={1.6} />
      <L x1={UC[0]} y1={UC[1]} x2={q[0]} y2={q[1]} c={INK} w={1.6} />
      <Dot p={UC} r={3} c={INK} />
      <Dot p={p} />
      <Dot p={q} />
      <T x={p[0] + 11} y={p[1] + 1} s={14} c={ACC} italic bold>P</T>
      <T x={q[0] + 1} y={q[1] - 9} s={14} c={ACC} italic bold>Q</T>
      <T x={UC[0] + 9} y={UC[1] + 15} s={11} c={MUTED}>O</T>
    </Unit>
  );
}
/** 加法定理の解説：証明の図。角 α の方向へ下ろした垂線で、直角三角形が3つできる。 */
function AdditionProof() {
  const R = 220;
  const A = 32;
  const B = 34;
  const O: [number, number] = [44, 256];
  const p = pol(O, R, A + B);
  const h = pol(O, R * Math.cos(rad(B)), A);
  const n: [number, number] = [h[0], p[1]];
  const k: [number, number] = [h[0], O[1]];
  const f = pol(O, R * Math.cos(rad(B)) + 46, A);
  const sq = (c: [number, number], dx: number, dy: number) => <path d={`M ${c[0] + dx} ${c[1]} V ${c[1] + dy} H ${c[0]}`} fill="none" stroke={MUTED} strokeWidth="1" />;
  const u = pol(h, 9, A + 180);
  const v = pol(h, 9, A + 90);
  return (
    <Fig w={360} h={292} label="角αの方向の線に、角α+βの点Pから垂線を下ろした図。OPは1、垂線の足までがcosβ、垂線がsinβ。足からx軸へ下ろした直角三角形の辺がcosα cosβとsinα cosβ、上の小さな直角三角形の辺がsinα sinβとcosα sinβ">
      <polygon points={`${O} ${k} ${h}`} fill={PALE} />
      <polygon points={`${p} ${n} ${h}`} fill={SOFT} />
      <L x1={24} y1={O[1]} x2={328} y2={O[1]} w={1} />
      <L x1={O[0]} y1={24} x2={O[0]} y2={272} w={1} />
      <T x={336} y={O[1] + 4} s={11} c={MUTED} italic>x</T>
      <T x={O[0]} y={18} s={11} c={MUTED} italic>y</T>
      <L x1={O[0]} y1={O[1]} x2={f[0]} y2={f[1]} dash="5 4" />
      <L x1={p[0]} y1={p[1]} x2={p[0]} y2={O[1]} dash="3 4" />
      <L x1={O[0]} y1={O[1]} x2={p[0]} y2={p[1]} c={INK} w={1.9} />
      <L x1={O[0]} y1={O[1]} x2={h[0]} y2={h[1]} c={INK} w={1.7} />
      <L x1={p[0]} y1={p[1]} x2={h[0]} y2={h[1]} c={INK} w={1.7} />
      <L x1={p[0]} y1={p[1]} x2={n[0]} y2={n[1]} c={ACC} w={1.7} />
      <L x1={n[0]} y1={n[1]} x2={k[0]} y2={k[1]} c={ACC} w={1.7} />
      <L x1={O[0]} y1={O[1]} x2={k[0]} y2={k[1]} c={ACC} w={1.7} />
      {sq(k, -8, -8)}
      {sq(n, -8, 8)}
      <path d={`M ${u[0]} ${u[1]} L ${u[0] + v[0] - h[0]} ${u[1] + v[1] - h[1]} L ${v[0]} ${v[1]}`} fill="none" stroke={MUTED} strokeWidth="1" />
      <path d={arc(O, 34, 0, A)} fill="none" stroke={MUTED} strokeWidth="1.3" />
      <path d={arc(O, 42, A, A + B)} fill="none" stroke={ACC} strokeWidth="1.3" />
      <T x={pol(O, 46, 15)[0]} y={pol(O, 46, 15)[1] + 4} c={MUTED} italic>α</T>
      <T x={pol(O, 54, 49)[0]} y={pol(O, 54, 49)[1] + 4} c={ACC} italic>β</T>
      <path d={arc([h[0], h[1]], 24, 90, 90 + A)} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <T x={h[0] - 11} y={h[1] - 30} s={11} c={MUTED} italic>α</T>
      <Dot p={p} r={4.5} />
      <T x={p[0] - 6} y={p[1] - 26} s={13} c={ACC} bold a="start">P（α+β の点）</T>
      <T x={pol(O, R / 2, A + B)[0] - 11} y={pol(O, R / 2, A + B)[1] - 2} s={13}>1</T>
      <T x={h[0] - 26} y={h[1] + 42} s={12}>cos β</T>
      <T x={h[0] - 40} y={h[1] - 16} s={12}>sin β</T>
      <T x={(O[0] + k[0]) / 2} y={O[1] + 17} s={12} c={ACC}>cos α cos β</T>
      <T x={h[0] + 7} y={(h[1] + k[1]) / 2 + 4} s={12} c={ACC} a="start">sin α cos β</T>
      <T x={h[0] + 7} y={(n[1] + h[1]) / 2 + 4} s={12} c={ACC} a="start">cos α sin β</T>
      <T x={(p[0] + n[0]) / 2 + 14} y={p[1] - 8} s={12} c={ACC}>sin α sin β</T>
      <T x={O[0] - 9} y={O[1] + 14} s={11} c={MUTED}>O</T>
    </Fig>
  );
}
/** 加法定理 step9：傾き 2 と −3 の2直線。 */
function LinesAngle() {
  const c: [number, number] = [150, 118];
  const s = 92 / 3;
  return (
    <Fig w={300} h={254} label="原点で交わる2本の直線、y = 2x と y = −3x。交わる所にできる角の大きさは書かない">
      <Axes c={c} x0={36} x1={264} y0={18} y1={216} o={false} />
      <T x={c[0] - 20} y={c[1] + 15} s={11} c={MUTED}>O</T>
      <L x1={c[0] - 1.5 * s} y1={c[1] + 3 * s} x2={c[0] + 1.5 * s} y2={c[1] - 3 * s} c={INK} w={1.8} />
      <L x1={c[0] - s} y1={c[1] - 3 * s} x2={c[0] + s} y2={c[1] + 3 * s} c={ACC} w={1.8} />
      <T x={c[0] + 1.5 * s + 7} y={c[1] - 3 * s + 12} a="start" italic>y = 2x</T>
      <T x={c[0] - s - 7} y={c[1] - 3 * s + 12} c={ACC} a="end" italic>y = −3x</T>
      <Dot p={c} r={3} c={INK} />
      <Ask x={150} y={246} lines={["2 本の傾きから、間の角は出せる？"]} />
    </Fig>
  );
}
function Compo({ label, ask, x, children }: { label: string; ask: string; x: 1 | -1; children?: ReactNode }) {
  const c: [number, number] = x > 0 ? [90, 160] : [178, 160];
  const p: [number, number] = [c[0] + x * 92, c[1] - 92];
  return (
    <Fig w={300} h={220} label={label}>
      <Axes c={c} x0={34} x1={272} y0={24} y1={188} />
      <L x1={p[0]} y1={p[1]} x2={p[0]} y2={c[1]} dash="4 3" />
      <L x1={p[0]} y1={p[1]} x2={c[0]} y2={p[1]} dash="4 3" />
      <T x={p[0]} y={c[1] + 16} s={12} c={MUTED}>{x > 0 ? "1" : "−1"}</T>
      <T x={x > 0 ? c[0] - 8 : c[0] + 8} y={p[1] + 4} s={12} c={MUTED} a={x > 0 ? "end" : "start"}>1</T>
      {children}
      <Dot p={c} r={3} c={INK} />
      <Dot p={p} r={4.5} />
      <T x={p[0] + x * 8} y={p[1] - 7} s={13} c={ACC} bold a={x > 0 ? "start" : "end"}>{x > 0 ? "P(1, 1)" : "P(−1, 1)"}</T>
      <Ask x={150} y={212} lines={[ask]} />
    </Fig>
  );
}
/** 合成 step1：軸と点だけ。 */
const CompositionAxesAsk = () => <Compo x={1} label="座標平面の上の点P(1, 1)。sinの係数が横、cosの係数が縦。原点からの長さと角は描かない" ask="sin θ の係数を横、cos θ の係数を縦にとると？" />;
/** 合成 step6：左上の点。角は描かない。 */
const CompositionQ2 = () => (
  <Compo x={-1} label="座標平面の左上の点P(−1, 1)と、原点から点Pへの線。向きの角は描かない" ask="P の向きを、傾きだけで決めてよい？">
    <L x1={178} y1={160} x2={86} y2={68} c={INK} w={1.7} />
  </Compo>
);

// ------------------------------------------------------------ 図形と方程式

function MidpointStep7() {
  const X = (x: number) => 44 + 27 * x;
  const Y = (y: number) => 158 - 25 * y;
  return (
    <Fig w={300} h={226} label="座標平面の上の2点 (1, 5) と (7, −1) を結ぶ線分と、その中点M。Mの座標はたずねている">
      <Axes c={[X(0), Y(0)]} x0={22} x1={272} y0={20} y1={196} />
      <L x1={X(1)} y1={Y(5)} x2={X(7)} y2={Y(-1)} c={INK} w={1.7} />
      <Dot p={[X(1), Y(5)]} c={INK} />
      <Dot p={[X(7), Y(-1)]} c={INK} />
      <Dot p={[X(4), Y(2)]} r={4.5} />
      <T x={X(1) + 9} y={Y(5) + 1} a="start">(1, 5)</T>
      <T x={X(7) + 8} y={Y(-1) + 8} a="start">(7, −1)</T>
      <T x={X(4) + 8} y={Y(2) - 5} s={13} c={ACC} bold a="start">M = ?</T>
      <Ask x={150} y={218} lines={["中点 M の x 座標は？"]} />
    </Fig>
  );
}
function RegionStep4() {
  const X = (x: number) => 64 + 32 * x;
  const Y = (y: number) => 166 - 18 * y;
  const pts: [number, number, string, number, number][] = [[2, 7, "① (2, 7)", -8, 5], [4, -1, "② (4, −1)", 8, 12], [3, 5, "③ (3, 5)", 9, 5], [5, 0, "④ (5, 0)", 4, -8]];
  return (
    <Fig w={320} h={236} label="縦の直線 x = 3 と、4つの点 ①(2, 7) ②(4, −1) ③(3, 5) ④(5, 0)。どの点が領域に入るかは書かない">
      <Axes c={[X(0), Y(0)]} x0={24} x1={292} y0={20} y1={204} />
      <L x1={X(3)} y1={20} x2={X(3)} y2={204} c={INK} w={1.7} dash="6 4" />
      <T x={X(3) + 7} y={30} s={12} c={MUTED} a="start" italic>x = 3</T>
      {pts.map(([x, y, s, dx, dy]) => (
        <g key={s}>
          <Dot p={[X(x), Y(y)]} />
          <T x={X(x) + dx} y={Y(y) + dy} a={dx < 0 ? "end" : "start"}>{s}</T>
        </g>
      ))}
      <Ask x={160} y={227} lines={["x ＞ 3 に入るかどうかは、点のどこを見れば分かる？"]} />
    </Fig>
  );
}
/** 媒介変数 step6：t = −3、0、1 の放物線と頂点。頂点は (t+3, −t²−4t−9)。通り道の線は描かない。 */
function ParametricStep6() {
  const X = (x: number) => 104 + 22 * x;
  const Y = (y: number) => 38 - 9 * y;
  const ts = [-3, 0, 1];
  return (
    <Fig w={320} h={228} label="tが−3、0、1のときの3つの放物線と、それぞれの頂点。頂点の通り道は描かず、どんな線になるかをたずねる">
      <Axes c={[X(0), Y(0)]} x0={24} x1={296} y0={18} y1={190} o={false} />
      <T x={X(0) - 9} y={Y(0) - 5} s={11} c={MUTED}>O</T>
      {ts.map((t) => {
        const p = t + 3;
        const q = -t * t - 4 * t - 9;
        const r = Math.sqrt(1 - q);
        return (
          <g key={t}>
            <Curve d={curve((x) => (x - p) ** 2 + q, p - r, p + r, X, Y)} c={MUTED} w={1.3} />
            <Dot p={[X(p), Y(q)]} />
            <T x={X(p) - (p === 0 ? 7 : 0)} y={Y(q) + 17} s={12} c={ACC} a={p === 0 ? "end" : "middle"}>{`t = ${t}`.replace("-", "−")}</T>
          </g>
        );
      })}
      <Ask x={160} y={220} lines={["t を動かして頂点だけを追うと、どんな線になる？"]} />
    </Fig>
  );
}

// ------------------------------------------------------------ 複素数と方程式

function ComplexPlane({ label, title, pts, x }: { label: string; title: string; pts: [number, string][]; x: 0 | 1 }) {
  const c: [number, number] = [160, 142];
  return (
    <Fig w={320} h={262} label={label}>
      <T x={160} y={18} c={MUTED}>{title}</T>
      <Arrow x1={24} y1={c[1]} x2={296} y2={c[1]} w={1} />
      <Arrow x1={c[0]} y1={248} x2={c[0]} y2={36} w={1} />
      <T x={296} y={c[1] + 18} s={11} c={MUTED} a="end">実軸</T>
      <T x={c[0] + 9} y={46} s={11} c={MUTED} a="start">虚軸</T>
      {[-1, 1].map((v) => (
        <g key={v}>
          <circle cx={c[0] + 54 * v} cy={c[1]} r="2.5" fill={INK} />
          <T x={c[0] + 54 * v + (x && v > 0 ? 10 : 0)} y={c[1] + 17} s={12}>{v < 0 ? "−1" : "1"}</T>
        </g>
      ))}
      <T x={c[0] - 9} y={c[1] + 16} s={12} c={MUTED}>0</T>
      {x === 1 && <L x1={c[0] + 54} y1={c[1] - 54} x2={c[0] + 54} y2={c[1] + 54} c={ACC} dash="3 4" />}
      {pts.map(([y, s]) => (
        <g key={s}>
          <Dot p={[c[0] + 54 * x, c[1] - 54 * y]} r={5} />
          <T x={c[0] + 54 * x + 12} y={c[1] - 54 * y + 5} s={15} c={ACC} a="start" italic bold>{s}</T>
        </g>
      ))}
    </Fig>
  );
}
const ComplexStep1 = () => <ComplexPlane x={0} title="i と −i の位置" pts={[[1, "i"], [-1, "−i"]]} label="複素数平面。横が実軸、縦が虚軸。iは原点から上へ1、−iは原点から下へ1の所にある" />;
const ComplexStep4 = () => <ComplexPlane x={1} title="1 + i と 1 − i の位置" pts={[[1, "1 + i"], [-1, "1 − i"]]} label="複素数平面。1+iは右へ1上へ1、1−iは右へ1下へ1の所にある。かけた結果は書かない" />;

/** 分数（上・横線・下）。 */
function Frac({ x, y, w, n, d, c = INK, s = 16 }: { x: number; y: number; w: number; n: string; d: string; c?: string; s?: number }) {
  return (
    <>
      <T x={x} y={y - 8} s={s} c={c} italic>{n}</T>
      <L x1={x - w / 2} y1={y} x2={x + w / 2} y2={y} c={c} w={1.5} />
      <T x={x} y={y + s + 5} s={s} c={c} italic>{d}</T>
    </>
  );
}
/** 式だけの図の1行。 */
const Eq = ({ x = 160, y, s = 15, c = INK, bold = false, a = "middle", children }: { x?: number; y: number; s?: number; c?: string; bold?: boolean; a?: "start" | "middle" | "end"; children: ReactNode }) => (
  <T x={x} y={y} s={s} c={c} italic bold={bold} a={a}>{children}</T>
);

const ComplexStep6 = () => (
  <Fig w={320} h={122} label="分数 (a+bi)/(c+di)。分母にiがある。どうすれば分母のiが消えるかをたずねる">
    <Frac x={160} y={48} w={100} n="a + bi" d="c + di" s={18} />
    <T x={96} y={74} s={12} c={MUTED} a="end">分母に i</T>
    <Ask x={160} y={110} lines={["分母の i を消すには？"]} />
  </Fig>
);
const ComplexHint6 = () => (
  <Fig w={340} h={176} label="分数 (1+i)/(1−i) の分母と分子の両方に、分母の共役 1+i を掛けると、分母が 1の2乗＋1の2乗 で実数の2になり、2分の2iでi">
    <Frac x={56} y={52} w={64} n="1 + i" d="1 − i" />
    <T x={106} y={57} s={16}>=</T>
    <Frac x={204} y={52} w={150} n="(1 + i)(1 + i)" d="(1 − i)(1 + i)" />
    <T x={204} y={98} s={12} c={ACC}>分母の共役 1 + i を、上にも下にも掛ける</T>
    <T x={106} y={136} s={16}>=</T>
    <Frac x={144} y={131} w={44} n="2i" d="2" c={ACC} />
    <T x={192} y={136} s={16}>=</T>
    <T x={214} y={137} s={17} c={ACC} italic bold>i</T>
    <T x={236} y={136} s={12} c={MUTED} a="start">分母が実数</T>
  </Fig>
);
const ComplexStep8 = () => (
  <Fig w={320} h={128} label="aとbが0以上のとき、√a·√b＝√(ab) が成り立つ。負どうしの積 √(−a)·√(−b) では？">
    <Eq x={26} y={34} a="start">√a · √b = √(ab)</Eq>
    <T x={296} y={34} s={12} c={MUTED} a="end">a, b ≧ 0 のとき</T>
    <L x1={24} y1={56} x2={296} y2={56} dash="2 4" />
    <Eq x={26} y={88} a="start" c={ACC}>√(−a) · √(−b) = ？</Eq>
    <T x={296} y={88} s={12} c={MUTED} a="end">a, b ＞ 0 のとき</T>
    <Ask x={160} y={118} lines={["負どうしの積では？"]} />
  </Fig>
);
const ComplexHint8 = () => (
  <Fig w={340} h={184} label="√(−3)·√(−12) は、先にiを取り出すと √3 i · 2√3 i。iの2乗が−1なので −6。√36＝6 とは符号がちがう">
    <Eq x={170} y={24}>√(−3) · √(−12)</Eq>
    <Arrow x1={170} y1={34} x2={170} y2={58} />
    <T x={182} y={50} s={12} c={MUTED} a="start">先に i を取り出す</T>
    <Eq x={170} y={80}>= √3 i · 2√3 i</Eq>
    <Eq x={170} y={106}>= 6 · i²</Eq>
    <Eq x={170} y={134} s={17} c={ACC} bold>= −6</Eq>
    <L x1={40} y1={150} x2={300} y2={150} dash="2 4" />
    <T x={170} y={172} s={12} c={MUTED}>√((−3)(−12)) = √36 = 6 とは、符号がちがう</T>
  </Fig>
);
function QuadraticStep4() {
  const X = (x: number) => 26 + 24 * x;
  const Y = (y: number) => 156 - 12 * y;
  return (
    <Fig w={320} h={204} label="放物線 y = x² − 12x + 36 が、x軸に1点でふれている。ふれる場所の値は書かない">
      <L x1={14} y1={Y(0)} x2={300} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={40} x2={X(0)} y2={172} w={1} />
      <T x={307} y={Y(0) + 4} s={11} c={MUTED} italic>x</T>
      <T x={X(0)} y={34} s={11} c={MUTED} italic>y</T>
      <T x={X(0) - 9} y={Y(0) + 14} s={11} c={MUTED}>O</T>
      <T x={X(6)} y={20} s={14} italic>y = x² − 12x + 36</T>
      <Curve d={curve((x) => (x - 6) ** 2, 2.9, 9.1, X, Y)} c={INK} />
      <Dot p={[X(6), Y(0)]} r={4.5} />
      <Ask x={160} y={192} lines={["x 軸とふれるのは 1 か所。x の値は？"]} />
    </Fig>
  );
}
const FactorStep4 = () => (
  <Fig w={320} h={160} label="x²の係数が1のときは x²+bx+c = (x−α)(x−β)。係数がaのときは ax²+bx+c = a(x−α)(x−β)。先頭にaが付くと定数項はどうなるかをたずねる">
    <T x={20} y={22} s={12} c={MUTED} a="start">x² の係数が 1 のとき</T>
    <Eq x={160} y={46}>x² + bx + c = (x − α)(x − β)</Eq>
    <L x1={20} y1={64} x2={300} y2={64} dash="2 4" />
    <T x={20} y={86} s={12} c={MUTED} a="start">x² の係数が a のとき</T>
    <Eq x={160} y={112}>
      ax² + bx + c = <tspan fill={ACC} fontWeight="700">a</tspan> (x − α)(x − β)
    </Eq>
    <Ask x={160} y={146} lines={["先頭に a が付くと、展開したときの定数項は？"]} />
  </Fig>
);
const VietaStep1 = () => (
  <Fig w={320} h={186} label="x²−7x+12 は (x−α)(x−β) と書ける。展開すると x²−(α+β)x+αβ。係数を比較するとどうなるかをたずねる">
    <Eq y={28}>x² − 7x + 12</Eq>
    <T x={160} y={50} s={14} c={MUTED}>‖</T>
    <Eq y={74}>(x − α)(x − β)</Eq>
    <Arrow x1={160} y1={84} x2={160} y2={108} />
    <T x={172} y={100} s={12} c={MUTED} a="start">展開</T>
    <Eq y={132} c={ACC}>x² − (α + β)x + αβ</Eq>
    <Ask x={160} y={170} lines={["いちばん上の式と、係数を比較すると？"]} />
  </Fig>
);
const VietaStep4 = () => (
  <Fig w={320} h={112} label="ax²+bx+c = a(x−α)(x−β)。右辺を展開するとxの係数がどうなるかをたずねる">
    <Eq y={36} s={16}>
      ax² + bx + c = <tspan fill={ACC} fontWeight="700">a</tspan> (x − α)(x − β)
    </Eq>
    <T x={160} y={64} s={12} c={MUTED}>a は 1 とはかぎらない</T>
    <Ask x={160} y={96} lines={["右辺を展開すると、x の係数はどうなる？"]} />
  </Fig>
);
const VietaHint4 = () => (
  <Fig w={340} h={188} label="a(x−α)(x−β) を展開すると ax²−a(α+β)x+aαβ。係数を比べて b = −a(α+β)、c = aαβ。aで割ると α+β = −b/a、αβ = c/a">
    <Eq x={170} y={24}>a(x − α)(x − β)</Eq>
    <Arrow x1={170} y1={33} x2={170} y2={54} />
    <T x={182} y={48} s={12} c={MUTED} a="start">展開</T>
    <Eq x={170} y={76}>ax² − a(α + β)x + aαβ</Eq>
    <T x={170} y={102} s={12} c={MUTED}>ax² + bx + c と係数を比べると</T>
    <Eq x={170} y={126}>b = −a(α + β)　　c = aαβ</Eq>
    <L x1={40} y1={142} x2={300} y2={142} dash="2 4" />
    <Eq x={170} y={170} s={16} c={ACC} bold>α + β = −b/a　　αβ = c/a</Eq>
  </Fig>
);
function VietaStep5() {
  const x = 96;
  const y = 40;
  const a = 86;
  const b = 54;
  return (
    <Fig w={320} h={246} label="1辺の長さがα+βの正方形を、αとβの所で縦横に分けた図。4つの部分は α²、αβ、αβ、β²。αとβが正の数のときの図">
      <rect x={x} y={y} width={a} height={a} fill={PALE} />
      <rect x={x + a} y={y} width={b} height={a} fill={SOFT} />
      <rect x={x} y={y + a} width={a} height={b} fill={SOFT} />
      <rect x={x + a} y={y + a} width={b} height={b} fill={PALE} />
      <rect x={x} y={y} width={a + b} height={a + b} fill="none" stroke={INK} strokeWidth="1.6" />
      <L x1={x + a} y1={y} x2={x + a} y2={y + a + b} c={INK} />
      <L x1={x} y1={y + a} x2={x + a + b} y2={y + a} c={INK} />
      <Eq x={x + a / 2} y={y - 9}>α</Eq>
      <Eq x={x + a + b / 2} y={y - 9}>β</Eq>
      <Eq x={x - 12} y={y + a / 2 + 5}>α</Eq>
      <Eq x={x - 12} y={y + a + b / 2 + 5}>β</Eq>
      <Eq x={x + a / 2} y={y + a / 2 + 6} s={17}>α²</Eq>
      <Eq x={x + a + b / 2} y={y + a / 2 + 6} s={17}>αβ</Eq>
      <Eq x={x + a / 2} y={y + a + b / 2 + 6} s={17}>αβ</Eq>
      <Eq x={x + a + b / 2} y={y + a + b / 2 + 6} s={17}>β²</Eq>
      <T x={160} y={206}>辺の長さが α + β の正方形</T>
      <T x={160} y={222} s={11} c={MUTED}>（α, β が正の数のときの図）</T>
      <T x={160} y={240} c={ACC}>α² + β² は、どの部分？</T>
    </Fig>
  );
}
/** 数直線の 3 と 5。 */
function Roots35() {
  const X = (v: number) => 50 + 34 * v;
  return (
    <>
      <Arrow x1={30} y1={52} x2={296} y2={52} c={INK} w={1.3} />
      {[0, 1, 2, 3, 4, 5, 6].map((v) => (
        <L key={v} x1={X(v)} y1={48} x2={X(v)} y2={56} />
      ))}
      <T x={X(0)} y={73} s={12} c={MUTED}>0</T>
      {([[3, "α"], [5, "β"]] as [number, string][]).map(([v, s]) => (
        <g key={s}>
          <Dot p={[X(v), 52]} r={5} />
          <T x={X(v)} y={74} s={14}>{v}</T>
          <Eq x={X(v)} y={38} c={ACC} bold>{s}</Eq>
        </g>
      ))}
    </>
  );
}
const VietaStep8 = () => (
  <Fig w={320} h={112} label="数直線の上の3と5に、2つの解の印。この2つを解にもつ方程式の係数をたずねる">
    <Roots35 />
    <Ask x={160} y={102} lines={["この 2 つを解にもつ方程式は？"]} />
  </Fig>
);
const VietaHint8 = () => (
  <Fig w={320} h={198} label="解が3と5なので、和は8、積は15。和の符号を変えてxの係数、積がそのまま定数項になり、x²−8x+15＝0">
    <Roots35 />
    <Eq x={92} y={108} s={14}>和 3 + 5 = 8</Eq>
    <Eq x={228} y={108} s={14}>積 3 × 5 = 15</Eq>
    <Arrow x1={92} y1={116} x2={138} y2={146} />
    <Arrow x1={228} y1={116} x2={196} y2={146} c={ACC} />
    <T x={104} y={140} s={11} c={MUTED} a="end">符号を変える</T>
    <T x={222} y={140} s={11} c={MUTED} a="start">そのまま</T>
    <Eq x={160} y={168} s={17}>
      x² − 8x + <tspan fill={ACC} fontWeight="700">15</tspan> = 0
    </Eq>
    <T x={160} y={190} s={12} c={MUTED}>(x − 3)(x − 5) を展開しても同じ</T>
  </Fig>
);
const RemainderStep1 = () => (
  <Fig w={320} h={82} label="P(x) = (x − 1) Q(x) + R。Rだけを残すにはどうするかをたずねる">
    <Eq y={36} s={17}>P(x) = (x − 1) Q(x) + R</Eq>
    <Ask x={160} y={70} lines={["R だけを残すには？"]} />
  </Fig>
);
const RemainderHint1 = () => (
  <Fig w={320} h={186} label="P(x) = (x−1)Q(x)+R に x = 1 を代入すると、Q の部分が0になって消え、P(1) = R。P(1)は4なので余りは4">
    <Eq y={24}>P(x) = (x − 1) Q(x) + R</Eq>
    <Arrow x1={160} y1={34} x2={160} y2={60} />
    <T x={172} y={52} s={12} c={MUTED} a="start">x = 1 を代入</T>
    <Eq y={82}>
      P(1) = <tspan fill={MUTED}>(1 − 1) Q(1)</tspan> + R
    </Eq>
    <T x={160} y={104} s={12} c={MUTED}>ここが 0 になって消える</T>
    <Arrow x1={160} y1={112} x2={160} y2={136} />
    <Eq y={160} s={17} c={ACC} bold>R = P(1) = 4</Eq>
    <T x={160} y={180} s={12} c={MUTED}>1 − 2 + 5 = 4</T>
  </Fig>
);
/** 剰余の定理 step4 のヒント3：3つの言い方。 */
const RemainderHint4 = () => (
  <Fig w={340} h={196} label="P(a)=0、x−aが因数、x=aが解、の3つは同じ事柄の言い方。どの2つも両向きの矢印で結ばれる">
    {([[170, 34, "P(a) = 0", "1 点での値"], [72, 142, "x − a が因数", "割り切れる"], [268, 142, "x = a が解", "P(x) = 0 の解"]] as [number, number, string, string][]).map(([x, y, s, n]) => (
      <g key={s}>
        <rect x={x - 58} y={y - 22} width={116} height={44} rx="7" fill={PALE} stroke={INK} strokeWidth="1.2" />
        <Eq x={x} y={y - 2} s={14}>{s}</Eq>
        <T x={x} y={y + 15} s={11} c={MUTED}>{n}</T>
      </g>
    ))}
    <L x1={134} y1={66} x2={98} y2={108} c={ACC} w={1.6} />
    <Arrow x1={134} y1={66} x2={92} y2={115} c={ACC} />
    <Arrow x1={98} y1={108} x2={140} y2={59} c={ACC} />
    <Arrow x1={206} y1={66} x2={248} y2={115} c={ACC} />
    <Arrow x1={242} y1={108} x2={200} y2={59} c={ACC} />
    <Arrow x1={150} y1={142} x2={206} y2={142} c={ACC} />
    <Arrow x1={190} y1={142} x2={134} y2={142} c={ACC} />
    <T x={170} y={100} s={12} c={MUTED}>同じ事柄の</T>
    <T x={170} y={116} s={12} c={MUTED}>3 通りの言い方</T>
    <T x={170} y={188} s={12} c={ACC}>P(2) = 0 だから、x − 2 は因数で、x = 2 は解</T>
  </Fig>
);
/** 直線 y = ax + b（a = 0.6、b = −0.9）。x 軸との交点は x = 1.5。 */
function LineAxB({ hit }: { hit: boolean }) {
  const X = (x: number) => 140 + 40 * x;
  const Y = (y: number) => 118 - 40 * y;
  const f = (x: number) => 0.6 * x - 0.9;
  return (
    <>
      <Axes c={[X(0), Y(0)]} x0={30} x1={290} y0={64} y1={190} o={false} />
      <T x={X(0) - 9} y={Y(0) - 6} s={11} c={MUTED}>O</T>
      <L x1={X(-1.4)} y1={Y(f(-1.4))} x2={X(3.6)} y2={Y(f(3.6))} c={INK} w={1.7} />
      <T x={X(2.5)} y={Y(f(3.3))} a="end" italic>y = ax + b</T>
      {hit && (
        <>
          <Dot p={[X(1.5), Y(0)]} r={5} />
          <T x={X(1.5) + 6} y={Y(0) + 19} s={13} c={ACC} bold a="start">x = −b/a</T>
        </>
      )}
    </>
  );
}
const RemainderStep6 = () => (
  <Fig w={320} h={226} label="P(x) = (ax+b)Q(x)+R と、直線 y = ax+b。Qの部分が消えるのは直線のどこかをたずねる">
    <Eq y={30} s={16}>P(x) = (ax + b) Q(x) + R</Eq>
    <LineAxB hit={false} />
    <Ask x={160} y={216} lines={["(ax + b) Q(x) が消えるのは、どんな x のとき？"]} />
  </Fig>
);
const RemainderHint6 = () => (
  <Fig w={320} h={246} label="直線 y = ax+b がx軸と交わる x = −b/a を代入すると、(ax+b)Q(x) が0になり、R = P(−b/a)">
    <Eq y={30} s={16}>P(x) = (ax + b) Q(x) + R</Eq>
    <LineAxB hit />
    <T x={160} y={212} s={12} c={MUTED}>この x を代入すると、(ax + b) Q(x) = 0</T>
    <Eq y={237} s={16} c={ACC} bold>R = P(−b/a)</Eq>
  </Fig>
);
const RemainderStep9 = () => (
  <Fig w={340} h={92} label="P(x) = (x−a)(x−b)Q(x)＋余り。割る式が2次のとき、余りがどんな形になるかをたずねる">
    <Eq x={280} y={36} s={16} a="end">P(x) = (x − a)(x − b) Q(x) +</Eq>
    <rect x={288} y={19} width={42} height={25} rx="5" fill={BG} stroke={ACC} strokeWidth="1.2" strokeDasharray="4 3" />
    <T x={309} y={36} c={ACC}>余り</T>
    <Ask x={170} y={78} lines={["割る式が 2 次のとき、余りはどんな形？"]} />
  </Fig>
);
const RemainderHint9 = () => (
  <Fig w={340} h={196} label="P(x) = (x−1)(x+2)Q(x)+px+q に、x = 1 と x = −2 を代入すると、どちらもQの部分が消えて、p+q=10 と −2p+q=−2 の2つの式ができる">
    <Eq x={170} y={26} s={14}>P(x) = (x − 1)(x + 2) Q(x) + px + q</Eq>
    <L x1={40} y1={76} x2={300} y2={76} />
    {([[100, "x = −2", "−2p + q = −2"], [240, "x = 1", "p + q = 10"]] as [number, string, string][]).map(([x, s, e]) => (
      <g key={s}>
        <Dot p={[x, 76]} r={5} />
        <T x={x} y={64} s={13} c={ACC} bold>{s}</T>
        <Arrow x1={x} y1={86} x2={x} y2={112} />
        <Eq x={x} y={132}>{e}</Eq>
      </g>
    ))}
    <T x={170} y={160} s={12} c={MUTED}>どちらを代入しても、Q(x) の部分は 0 になって消える</T>
    <Eq x={170} y={186} s={15} c={ACC} bold>p = 4、q = 6</Eq>
  </Fig>
);

export const HS_FIGURES_2: Record<string, () => ReactElement> = {
  "<<UNIT_CIRCLE_P135_ASK>>": UnitP135Ask,
  "<<UNIT_CIRCLE_QUAD2_ASK>>": UnitQuad2Ask,
  "<<RADIAN_QUARTERS_ASK>>": RadianQuartersAsk,
  "<<RADIAN_HALF_ARC_ASK>>": RadianHalfArcAsk,
  "<<UNIT_CIRCLE_TAN_LINE>>": UnitTanLine,
  "<<UNIT_CIRCLE_ARC>>": UnitArc,
  "<<UNIT_CIRCLE_ARC_BAND>>": UnitArcBand,
  "<<TRIG_WAVE_PHASE>>": WavePhase,
  "<<TRIG_WAVE_READING>>": WaveReading,
  "<<TRIG_TAN_GRAPH>>": TanGraph,
  "<<UNIT_CIRCLE_TURN45_ASK>>": UnitTurn45Ask,
  "<<TRIG_SYMMETRY_Y_AXIS_ASK>>": SymmetryYAsk,
  "<<TRIG_SYMMETRY_DIAGONAL>>": SymmetryDiagonal,
  "<<TRIG_ADDITION_PROOF>>": AdditionProof,
  "<<TRIG_LINES_ANGLE>>": LinesAngle,
  "<<TRIG_COMPOSITION_AXES_ASK>>": CompositionAxesAsk,
  "<<TRIG_COMPOSITION_POINT_Q2>>": CompositionQ2,
  "<<MIDPOINT_STEP7>>": MidpointStep7,
  "<<REGION_STEP4>>": RegionStep4,
  "<<PARAMETRIC_STEP6>>": ParametricStep6,
  "<<COMPLEX_STEP1>>": ComplexStep1,
  "<<COMPLEX_STEP4>>": ComplexStep4,
  "<<COMPLEX_STEP6>>": ComplexStep6,
  "<<COMPLEX_HINT6>>": ComplexHint6,
  "<<COMPLEX_STEP8>>": ComplexStep8,
  "<<COMPLEX_HINT8>>": ComplexHint8,
  "<<QUADRATIC_STEP4>>": QuadraticStep4,
  "<<FACTOR_STEP4>>": FactorStep4,
  "<<VIETA_STEP1>>": VietaStep1,
  "<<VIETA_STEP4>>": VietaStep4,
  "<<VIETA_HINT4>>": VietaHint4,
  "<<VIETA_STEP5>>": VietaStep5,
  "<<VIETA_STEP8>>": VietaStep8,
  "<<VIETA_HINT8>>": VietaHint8,
  "<<REMAINDER_STEP1>>": RemainderStep1,
  "<<REMAINDER_HINT1>>": RemainderHint1,
  "<<REMAINDER_HINT4>>": RemainderHint4,
  "<<REMAINDER_STEP6>>": RemainderStep6,
  "<<REMAINDER_HINT6>>": RemainderHint6,
  "<<REMAINDER_STEP9>>": RemainderStep9,
  "<<REMAINDER_HINT9>>": RemainderHint9,
};
