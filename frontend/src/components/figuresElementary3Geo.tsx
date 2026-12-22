/**
 * 小学校算数 3年「円と球／三角形と角」・4年「角の大きさ」の図（背骨 docs/elementary_geometry_design.md 系列4〜6）。
 *
 * step1・質的変化 step にだけ図を置く（計8枚）。図に答えや、答えと同じ数は書かない。
 * 座標はすべて計算で出す：長さの比は問題文の cm と、角の大きさは三角関数で度数と一致する。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * SVG の中の字は 3年（角の大きさの図は 4年）までの漢字。ふりがなが描けないので「辺」「半径」「直径」は 3年の図に書かない。
 * aria-label は読み上げ用のプレーンな日本語（答えは言わない）。
 *
 * Math.tsx の MathBody は E3G_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 22%, transparent)";
const WARM = "color-mix(in oklch, var(--accent-warm) 40%, transparent)";

type P = { x: number; y: number };

function Frame({ children, w, h, label, caption }: { children: ReactNode; w: number; h: number; label: string; caption: string }) {
  const H = h + 28;
  return (
    <svg viewBox={`0 0 ${w} ${H}`} className="w-full h-auto" style={{ maxWidth: w }} role="img" aria-label={label}>
      {children}
      <text x={w / 2} y={H - 8} fontSize="14" fill={INK} textAnchor="middle">
        {caption}
      </text>
    </svg>
  );
}

function T({ x, y, text, anchor = "middle", color = INK, size = 14, bold = false }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number; bold?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

/** o から、角度 deg（右が 0、反時計回り）の向きに r だけ進んだ点。小数第2位で丸める。 */
function polar(o: P, r: number, deg: number): P {
  const t = (deg * Math.PI) / 180;
  return { x: Math.round((o.x + r * Math.cos(t)) * 100) / 100, y: Math.round((o.y - r * Math.sin(t)) * 100) / 100 };
}

/** o を中心に、from から to（反時計回り・度）までの弧。 */
function arcPath(o: P, r: number, from: number, to: number): string {
  const a = polar(o, r, from);
  const b = polar(o, r, to);
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${b.x} ${b.y}`;
}

function Line({ a, b, color = INK, width = 1.8, dash }: { a: P; b: P; color?: string; width?: number; dash?: string }) {
  return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />;
}

function Dot({ p, color = INK }: { p: P; color?: string }) {
  return <circle cx={p.x} cy={p.y} r={3.4} fill={color} />;
}

/* ===================== e3_circle_01 ===================== */

/** circle step1・derivation：6cm の円。中心を通る直線と、別の向きの「6cm」（同じ直線の上には重ねない）。 */
export function E3GCircleRadius() {
  const c = { x: 210, y: 92 };
  const r = 6 * 13;
  const q = polar(c, r, 55);
  return (
    <Frame w={420} h={178} label="円。中心から円のまわりまでの長さが6センチ。それとはべつに、中心を通って、円の左のはしから右のはしまで、まっすぐな線が引いてある。その長さは四角" caption="中心から左のはしまでと、右のはしまでは、何cm？">
      <circle cx={c.x} cy={c.y} r={r} fill={BLUE_FILL} stroke={INK} strokeWidth="1.8" />
      <Line a={{ x: c.x - r, y: c.y }} b={{ x: c.x + r, y: c.y }} color={RED} width={2.4} />
      <Line a={c} b={q} color={BLUE} width={2.2} />
      <Dot p={c} />
      <T x={c.x} y={c.y + 19} text="中心" size={13} />
      <T x={c.x + 10} y={c.y - 40} text="6cm" color={BLUE} anchor="end" bold />
      <T x={c.x + r + 10} y={c.y + 5} text="□cm" color={RED} anchor="start" bold />
    </Frame>
  );
}

/** circle step4：7cm の円と、まわりの1つの点からひいた長さのちがう直線（5・8・10.5・12cm の比）。中心は通らない。 */
export function E3GCircleChords() {
  const u = 12;
  const c = { x: 210, y: 94 };
  const r = 7 * u;
  const p = { x: c.x - r, y: c.y };
  const chord = (cm: number, side: 1 | -1) => polar(p, cm * u, (side * Math.acos(cm / 14) * 180) / Math.PI);
  return (
    <Frame w={420} h={188} label="円と、その中心の点。円のまわりの1つの点から、円のまわりのべつのところまで、長さのちがうまっすぐな線が何本か引いてある。どの線も中心は通っていない" caption="もっと長い直線は、どこにひける？">
      <circle cx={c.x} cy={c.y} r={r} fill={BLUE_FILL} stroke={INK} strokeWidth="1.8" />
      {[chord(5, 1), chord(12, 1), chord(10.5, -1), chord(8, -1)].map((q, k) => (
        <g key={k}>
          <Line a={p} b={q} color={RED} width={2} />
          <Dot p={q} color={RED} />
        </g>
      ))}
      <Dot p={p} color={RED} />
      <Dot p={c} />
      <T x={c.x + 8} y={c.y + 5} text="中心" size={13} anchor="start" />
    </Frame>
  );
}

/** circle step9：5cm の円を、中心を通るように重ねたところ（2つ目まで）。 */
export function E3GCircleOverlap() {
  const r = 62; // 5cm
  const a = { x: 130, y: 76 };
  const b = { x: a.x + r, y: a.y };
  const yb = a.y + r + 20;
  return (
    <Frame w={420} h={172} label="同じ大きさの円が2つ、横に重なっている。右の円は左の円の中心を通り、左の円は右の円の中心を通っている。左の円の中心から左のはしまでが5センチ。右がわには、まだつづく、と書いてある" caption="2つ目の円を重ねると、横はどれだけのびた？">
      <circle cx={a.x} cy={a.y} r={r} fill={BLUE_FILL} stroke={INK} strokeWidth="1.8" />
      <circle cx={b.x} cy={b.y} r={r} fill={WARM} stroke={INK} strokeWidth="1.8" />
      <Line a={{ x: a.x - r, y: a.y }} b={a} color={BLUE} width={2.4} />
      <T x={a.x - r / 2} y={a.y - 8} text="5cm" color={BLUE} bold />
      <Dot p={a} />
      <Dot p={b} />
      {[a.x - r, a.x + r, b.x + r].map((x) => (
        <Line key={x} a={{ x, y: a.y }} b={{ x, y: yb + 6 }} color={MUTED} width={1.1} dash="4 3" />
      ))}
      <Line a={{ x: a.x - r, y: yb }} b={{ x: b.x + r, y: yb }} color={MUTED} width={1.2} />
      <T x={b.x + r + 24} y={a.y + 5} text="… まだつづく" anchor="start" size={13} />
    </Frame>
  );
}

/* ===================== e3_triangles_01 ===================== */

/** triangles step1：9cm・9cm・4cm の三角形（長さの比どおり）。 */
export function E3GTriIso() {
  const u = 15;
  const h = Math.sqrt(9 * 9 - 2 * 2) * u;
  const top = { x: 210, y: 16 };
  const l = { x: 210 - 2 * u, y: 16 + h };
  const r = { x: 210 + 2 * u, y: 16 + h };
  return (
    <Frame w={420} h={176} label="三角形。左の線と右の線が9センチずつ、下の線が4センチ" caption="まわりをぐるっと回ると、何cm？">
      <polygon points={`${top.x},${top.y} ${l.x},${l.y} ${r.x},${r.y}`} fill={BLUE_FILL} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <T x={(top.x + l.x) / 2 - 12} y={16 + h / 2 + 5} text="9cm" anchor="end" />
      <T x={(top.x + r.x) / 2 + 12} y={16 + h / 2 + 5} text="9cm" anchor="start" />
      <T x={210} y={16 + h + 20} text="4cm" />
    </Frame>
  );
}

/** triangles step4 の5つの角。from＝1本目の向き、deg＝開きぐあい、a・b＝2本の線の長さ。 */
export const E3G_FIVE_ANGLES: { name: string; o: P; from: number; deg: number; a: number; b: number; label: P }[] = [
  { name: "ア", o: { x: 34, y: 122 }, from: 8, deg: 50, a: 122, b: 122, label: { x: 24, y: 142 } },
  { name: "イ", o: { x: 234, y: 112 }, from: 20, deg: 120, a: 42, b: 42, label: { x: 234, y: 134 } },
  { name: "ウ", o: { x: 366, y: 122 }, from: 28, deg: 90, a: 74, b: 74, label: { x: 366, y: 144 } },
  { name: "エ", o: { x: 120, y: 184 }, from: 218, deg: 108, a: 66, b: 74, label: { x: 120, y: 174 } },
  { name: "オ", o: { x: 268, y: 238 }, from: -4, deg: 72, a: 112, b: 90, label: { x: 252, y: 246 } },
];

/** triangles step4：5つの角。線の長さと開きぐあいの大小が合わないようにしてある。 */
export function E3GTriAngles() {
  return (
    <Frame w={450} h={256} label="アからオまでの5つの角。2本の線の長さも、開きぐあいも、向きも、それぞれちがう。アは線が長く、イは線が短い" caption="三角じょうぎの直角を当てると、どうなる？">
      {E3G_FIVE_ANGLES.map((g) => {
        const p = polar(g.o, g.a, g.from);
        const q = polar(g.o, g.b, g.from + g.deg);
        return (
          <g key={g.name}>
            <path d={`${arcPath(g.o, 17, g.from, g.from + g.deg)} L ${g.o.x} ${g.o.y} Z`} fill={WARM} stroke={MUTED} strokeWidth="1" />
            <path d={`M ${p.x} ${p.y} L ${g.o.x} ${g.o.y} L ${q.x} ${q.y}`} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <T x={g.label.x} y={g.label.y} text={g.name} color={BLUE} bold />
          </g>
        );
      })}
    </Frame>
  );
}

/** triangles step7・derivation：二つにおった紙。左がおり目。切る線は、下のはしでおり目から 3cm。 */
export function E3GTriFold() {
  const u = 24;
  const x0 = 150;
  const y0 = 14;
  const W = 5 * u;
  const H = 5.6 * u;
  const top = { x: x0, y: y0 + 0.9 * u };
  const foot = { x: x0 + 3 * u, y: y0 + H };
  return (
    <Frame w={420} h={176} label="二つにおった紙。左のはしがおり目。おり目の上のほうから、下のはしの、おり目から3センチのところまで、ななめの切る線がある" caption="切って開くと、どんな形になる？">
      <rect x={x0 + 4} y={y0 - 4} width={W} height={H} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <rect x={x0} y={y0} width={W} height={H} fill="var(--background)" stroke={INK} strokeWidth="1.6" />
      <polygon points={`${top.x},${top.y} ${x0},${foot.y} ${foot.x},${foot.y}`} fill={BLUE_FILL} />
      <Line a={{ x: x0, y: y0 }} b={{ x: x0, y: y0 + H }} color={BLUE} width={3.4} />
      <Line a={top} b={foot} color={RED} width={2.2} dash="6 5" />
      <T x={x0 - 12} y={y0 + H / 2 + 5} text="おり目" anchor="end" color={BLUE} />
      <T x={x0 + 2.35 * u} y={y0 + 2.5 * u} text="切る線" anchor="start" color={RED} size={13} />
      <g stroke={MUTED} strokeWidth="1.2">
        <line x1={x0} y1={foot.y + 9} x2={foot.x} y2={foot.y + 9} />
        <line x1={x0} y1={foot.y + 5} x2={x0} y2={foot.y + 13} />
        <line x1={foot.x} y1={foot.y + 5} x2={foot.x} y2={foot.y + 13} />
      </g>
      <T x={x0 + 1.5 * u} y={foot.y + 25} text="3cm" />
    </Frame>
  );
}

/* ===================== e4_angle_01 ===================== */

/** 弧の終わりにつける矢じるし（反時計回りに進む向き）。 */
function ArcHead({ o, r, at, color }: { o: P; r: number; at: number; color: string }) {
  const tip = polar(o, r, at);
  const a = polar(o, r + 6, at - (9 / r) * 57.3);
  const b = polar(o, r - 6, at - (9 / r) * 57.3);
  return <path d={`M ${a.x} ${a.y} L ${tip.x} ${tip.y} L ${b.x} ${b.y}`} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />;
}

/** angle step1・derivation：1本の辺が、右向きから左向きまで半回転する。 */
export function E3GAngleHalf() {
  const o = { x: 210, y: 122 };
  return (
    <Frame w={420} h={146} label="1つの点から右へのびる辺が、点を中心に回って、反対の左向きになるところまで動く。動いた道すじに矢じるしがついている" caption="この半回転は、直角のいくつ分？">
      <path d={`${arcPath(o, 62, 0, 180)} Z`} fill={WARM} />
      <path d={arcPath(o, 62, 0, 180)} fill="none" stroke={RED} strokeWidth="2" />
      <ArcHead o={o} r={62} at={180} color={RED} />
      <Line a={o} b={polar(o, 120, 0)} width={2.2} />
      <Line a={o} b={polar(o, 120, 180)} width={2.2} dash="7 5" />
      <Dot p={o} />
      <T x={o.x + 122} y={o.y - 10} text="はじめ" anchor="end" size={13} />
      <T x={o.x - 122} y={o.y - 10} text="おわり" anchor="start" size={13} />
    </Frame>
  );
}

/** angle step5：せまいほうが 130° の2本の辺。大きいほうに印（矢じるしつき）。 */
export function E3GAngleReflex() {
  const o = { x: 200, y: 84 };
  const s = 130; // 上の辺の向き。ここから反時計回りに、右向き（360°）まで回ると大きいほう
  return (
    <Frame w={420} h={150} label="1つの点から2本の辺が出ている。せまいほうの角は130度。大きく開いたほうに、矢じるしのついた印がついている" caption="印の角は、半回転より大きい？ 小さい？">
      <path d={`${arcPath(o, 40, s, 360)} L ${o.x} ${o.y} Z`} fill={WARM} />
      <path d={arcPath(o, 40, s, 360)} fill="none" stroke={RED} strokeWidth="2.2" />
      <ArcHead o={o} r={40} at={360} color={RED} />
      <path d={arcPath(o, 18, 0, s)} fill="none" stroke={MUTED} strokeWidth="1.4" />
      <Line a={o} b={polar(o, 128, 0)} width={2.2} />
      <Line a={o} b={polar(o, 96, s)} width={2.2} />
      <Dot p={o} />
      <T x={o.x + 20} y={o.y - 22} text="130°" anchor="start" />
      <T x={o.x - 52} y={o.y + 40} text="印" anchor="end" color={RED} bold />
    </Frame>
  );
}

export const E3G_FIGURES: Record<string, () => ReactElement> = {
  "<<E3G_CIRCLE_RADIUS>>": E3GCircleRadius,
  "<<E3G_CIRCLE_CHORDS>>": E3GCircleChords,
  "<<E3G_CIRCLE_OVERLAP>>": E3GCircleOverlap,
  "<<E3G_TRI_ISO>>": E3GTriIso,
  "<<E3G_TRI_ANGLES>>": E3GTriAngles,
  "<<E3G_TRI_FOLD>>": E3GTriFold,
  "<<E3G_ANGLE_HALF>>": E3GAngleHalf,
  "<<E3G_ANGLE_REFLEX>>": E3GAngleReflex,
};
