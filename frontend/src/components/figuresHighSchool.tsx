/**
 * 高校数学（数と式・集合と論理・関数とグラフ・場合の数）の図のうち、2026-12-27 に描き直したもの。
 *
 * - 名前つきで書き出している部品（ParabolaOpeningBundle など）は、もとからあるマーカーの図。
 *   Math.tsx の MathBody が、これまでどおりマーカーごとに呼び出す。
 * - HS_FIGURES の表にあるマーカー（末尾が _ASK のもの）は、step の問い専用の図。
 *   同じ場面の解説・辞書用の図とは分けてある。step の図には、答え・途中の値・発見・
 *   ヒント3 の手順を描かず、キャプションは問いで終える。
 *
 * 曲線は式から計算した点で結ぶ（ベジエの制御点の高さは頂点の高さではないため）。
 * aria-label も図と同じ内容にし、答えを書かない。
 */

import type { ReactElement, ReactNode } from "react";

export const INK = "var(--foreground)";
export const ACC = "var(--accent)";
export const MUTED = "var(--muted)";
export const BG = "var(--background)";
export const PALE = "color-mix(in oklch, var(--accent) 6%, transparent)";
export const SOFT = "color-mix(in oklch, var(--accent) 12%, transparent)";
export const MID = "color-mix(in oklch, var(--accent) 20%, transparent)";

// ------------------------------------------------------------ 共通の小さな部品

export function Fig({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" style={{ maxWidth: w }} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

export function T({
  x,
  y,
  s = 12,
  c = INK,
  a = "middle",
  italic = false,
  bold = false,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  c?: string;
  a?: "start" | "middle" | "end";
  italic?: boolean;
  bold?: boolean;
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontStyle={italic ? "italic" : undefined} fontWeight={bold ? 700 : undefined}>
      {children}
    </text>
  );
}

export function L({ x1, y1, x2, y2, c = MUTED, w = 1.2, dash }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; dash?: string }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeDasharray={dash} />;
}

/** 向きのある線（先に三角）。 */
export function Arrow({ x1, y1, x2, y2, c = MUTED, w = 1.5, dash }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; dash?: string }) {
  const t = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number, r: number) => `${x2 - d * Math.cos(t) - r * Math.sin(t)},${y2 - d * Math.sin(t) + r * Math.cos(t)}`;
  return (
    <>
      <line x1={x1} y1={y1} x2={x2 - 7 * Math.cos(t)} y2={y2 - 7 * Math.sin(t)} stroke={c} strokeWidth={w} strokeDasharray={dash} />
      <polygon points={`${x2},${y2} ${p(9, 4)} ${p(9, -4)}`} fill={c} />
    </>
  );
}

export function Node({ x, y, r = 8, dashed = false }: { x: number; y: number; r?: number; dashed?: boolean }) {
  return <circle cx={x} cy={y} r={r} fill={dashed ? BG : PALE} stroke={dashed ? MUTED : INK} strokeWidth="1.2" strokeDasharray={dashed ? "3 3" : undefined} />;
}

/** 札。文字の長さに合わせて w を渡す。 */
export function Chip({ x, y, w = 52, h = 24, text, s = 12, ask = false }: { x: number; y: number; w?: number; h?: number; text: string; s?: number; ask?: boolean }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="5" fill={ask ? "none" : PALE} stroke={ask ? MUTED : INK} strokeWidth="1.1" strokeDasharray={ask ? "4 3" : undefined} />
      <T x={x} y={y + s * 0.36} s={s} c={ask ? ACC : INK}>
        {text}
      </T>
    </g>
  );
}

/** たてに並ぶ「…」（続きの省略）。 */
function VDots({ x, y }: { x: number; y: number }) {
  return (
    <>
      {[-6, 0, 6].map((d) => (
        <circle key={d} cx={x} cy={y + d} r="1.5" fill={MUTED} />
      ))}
    </>
  );
}

/** 下向きのかぎかっこ（くくり）。 */
export function Under({ x1, x2, y, c = ACC }: { x1: number; x2: number; y: number; c?: string }) {
  return <path d={`M ${x1} ${y} V ${y + 9} H ${x2} V ${y}`} fill="none" stroke={c} strokeWidth="1.4" />;
}

/** y = f(x) を画面の点に直して結ぶ。X・Y は座標 → 画面。 */
export function curve(f: (x: number) => number, x0: number, x1: number, X: (x: number) => number, Y: (y: number) => number) {
  const n = 60;
  return Array.from({ length: n + 1 }, (_, k) => {
    const x = x0 + ((x1 - x0) * k) / n;
    return `${k ? "L" : "M"} ${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`;
  }).join(" ");
}

export function Curve({ d, c = ACC, w = 1.9, dash }: { d: string; c?: string; w?: number; dash?: string }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" />;
}

// ------------------------------------------------------------ 関数とグラフ

/** 系列2 step1：口が上の放物線と、口が下の放物線。どちらも頂点は軸の交点。凸の名前と符号は書かない。 */
export function ParabolaOpeningBundle() {
  const up = curve((x) => x * x, -1.9, 1.9, (x) => 90 + 26 * x, (y) => 136 - 26 * y);
  const down = curve((x) => -x * x, -1.9, 1.9, (x) => 270 + 26 * x, (y) => 54 - 26 * y);
  return (
    <Fig w={360} h={200} label="2つの放物線。どちらも頂点は、x軸とy軸の交わる所にある。左は口が上に開き、右は口が下に開く。凸の名前と係数の符号は書かない">
      <L x1={24} y1={136} x2={156} y2={136} w={1} />
      <L x1={90} y1={26} x2={90} y2={162} w={1} />
      <Curve d={up} />
      <L x1={204} y1={54} x2={336} y2={54} w={1} />
      <L x1={270} y1={26} x2={270} y2={162} w={1} />
      <Curve d={down} c={INK} />
      <T x={180} y={188} s={11} c={MUTED}>
        口は上？ 下？
      </T>
    </Fig>
  );
}

/** 系列2 step9・解説：y = −(1/2)(x−1)² + 4 の形。頂点に点を置き、座標の値は書かない。 */
export function StandardFormVertex() {
  const X = (x: number) => 122 + 28 * x;
  const Y = (y: number) => 150 - 28 * y;
  return (
    <Fig w={300} h={212} label="上に凸の放物線。山のてっぺんに頂点の点があり、y軸の右、x軸の上にある。座標の値は書かない">
      <L x1={36} y1={Y(0)} x2={264} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={20} x2={X(0)} y2={186} w={1} />
      <Curve d={curve((x) => -0.5 * (x - 1) ** 2 + 4, -2.2, 4.2, X, Y)} />
      <L x1={X(1)} y1={Y(4)} x2={X(1)} y2={Y(0)} c={INK} dash="3 3" />
      <circle cx={X(1)} cy={Y(4)} r="4.5" fill={ACC} />
      <T x={X(1) + 12} y={Y(4) - 4} a="start">
        頂点
      </T>
      <T x={150} y={204} s={11} c={MUTED}>
        y = a(x − p)² + q —— 頂点の高さは、式のどこ？
      </T>
    </Fig>
  );
}

/** 系列3 step9：折り返す前の y=(x−2)²+5 と、折り目の x 軸だけ。折り返したあとは描かない。 */
function QuadFlipXAsk() {
  const X = (x: number) => 104 + 25 * x;
  const Y = (y: number) => 132 - 10 * y;
  return (
    <Fig w={320} h={232} label="下に凸の放物線が、x軸より上、y軸の右にある。折り目としてx軸を強調している。折り返したあとのグラフは描かない">
      <L x1={X(0)} y1={16} x2={X(0)} y2={196} w={1} />
      <L x1={28} y1={Y(0)} x2={292} y2={Y(0)} c={ACC} w={1.8} dash="6 4" />
      <T x={292} y={Y(0) + 16} s={11} c={ACC} a="end">
        折り目（x 軸）
      </T>
      <Curve d={curve((x) => (x - 2) ** 2 + 5, -0.4, 4.4, X, Y)} c={INK} />
      <circle cx={X(2)} cy={Y(5)} r="4" fill={INK} />
      <T x={X(2)} y={Y(5) + 18} s={11}>
        頂点
      </T>
      <T x={160} y={220} s={12} c={MUTED}>
        x 軸で折り返すと、どこへ？
      </T>
    </Fig>
  );
}

/** 系列4 step1・解説・辞書：y=(x−2)²−5 を 0≦x≦4 の窓で見る。最小の場所に印はつけない。 */
export function DomainWindowMin() {
  const X = (x: number) => 74 + 40 * x;
  const Y = (y: number) => 74 - 17 * y;
  const f = (x: number) => (x - 2) ** 2 - 5;
  return (
    <Fig w={300} h={212} label="下に凸の放物線を破線で描き、変域の窓の中だけ実線にした図。窓の左端はy軸に重なる。最小の場所に印はつけず、値も書かない">
      <rect x={X(0)} y={22} width={X(4) - X(0)} height={150} fill={PALE} />
      <L x1={30} y1={Y(0)} x2={276} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={14} x2={X(0)} y2={182} w={1} />
      <L x1={X(4)} y1={22} x2={X(4)} y2={172} w={1.2} dash="3 3" />
      <Curve d={curve(f, -0.85, 4.85, X, Y)} c={INK} w={1.3} dash="4 3" />
      <Curve d={curve(f, 0, 4, X, Y)} w={2.6} />
      {[0, 4].map((x) => (
        <circle key={x} cx={X(x)} cy={Y(f(x))} r="4" fill={ACC} />
      ))}
      <T x={150} y={202} s={11} c={MUTED}>
        窓の中——最小はどこ？
      </T>
    </Fig>
  );
}

/** 系列4 step4・解説：y=−(x−1)²+7 を 0≦x≦3 の窓で見る。最大の場所に印はつけない。 */
export function DomainWindowMax() {
  const X = (x: number) => 96 + 42 * x;
  const Y = (y: number) => 154 - 17 * y;
  const f = (x: number) => -((x - 1) ** 2) + 7;
  return (
    <Fig w={300} h={212} label="上に凸の放物線を破線で描き、変域の窓の中だけ実線にした図。窓の左端はy軸に重なる。最大の場所に印はつけず、値も書かない">
      <rect x={X(0)} y={22} width={X(3) - X(0)} height={150} fill={PALE} />
      <L x1={24} y1={Y(0)} x2={276} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={14} x2={X(0)} y2={182} w={1} />
      <L x1={X(3)} y1={22} x2={X(3)} y2={172} w={1.2} dash="3 3" />
      <Curve d={curve(f, -1.7, 3.7, X, Y)} c={INK} w={1.3} dash="4 3" />
      <Curve d={curve(f, 0, 3, X, Y)} w={2.6} />
      {[0, 3].map((x) => (
        <circle key={x} cx={X(x)} cy={Y(f(x))} r="4" fill={ACC} />
      ))}
      <T x={150} y={202} s={11} c={MUTED}>
        上に凸の窓——最大はどこ？
      </T>
    </Fig>
  );
}

/** 系列8 step5・解説：窓 0≦x≦4 だけ。軸の位置は a で変わるので描かずに問う。 */
function DomainWindowAxisAsk() {
  return (
    <Fig w={340} h={168} label="0以上4以下の窓だけを数直線の上に示した図。放物線の軸は描かず、窓に対してどこに来るかを問う">
      <T x={170} y={20} c={ACC}>
        軸はどこ？
      </T>
      <Arrow x1={170} y1={36} x2={24} y2={36} c={ACC} dash="4 3" />
      <Arrow x1={170} y1={36} x2={316} y2={36} c={ACC} dash="4 3" />
      <rect x={110} y={52} width={120} height={60} fill={SOFT} />
      <L x1={110} y1={52} x2={110} y2={118} dash="3 3" />
      <L x1={230} y1={52} x2={230} y2={118} dash="3 3" />
      <T x={170} y={86} s={12} c={MUTED}>
        窓
      </T>
      <Arrow x1={24} y1={112} x2={318} y2={112} w={1.2} />
      <T x={110} y={132}>0</T>
      <T x={230} y={132}>4</T>
      <T x={326} y={117} italic>
        x
      </T>
      <T x={170} y={158} s={11} c={MUTED}>
        軸が来るのは、窓の中？ 外？
      </T>
    </Fig>
  );
}

/** 系列5 step1・解説・辞書：f( ) の空欄。 */
export function FNotationHole() {
  return (
    <Fig w={300} h={142} label="fのかっこの中が空欄になった図。fがどの式の名前かを問う。出てくる値は書かない">
      <text x="84" y="56" fontSize="30" fill={INK} textAnchor="middle" fontFamily="serif">
        f
      </text>
      <text x="106" y="56" fontSize="30" fill={INK} textAnchor="middle" fontFamily="serif">
        (
      </text>
      <rect x="117" y="31" width="34" height="32" rx="5" fill="none" stroke={ACC} strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="162" y="56" fontSize="30" fill={INK} textAnchor="middle" fontFamily="serif">
        )
      </text>
      <text x="190" y="56" fontSize="28" fill={INK} textAnchor="middle" fontFamily="serif">
        =
      </text>
      <text x="220" y="56" fontSize="28" fill={INK} textAnchor="middle" fontFamily="serif">
        ?
      </text>
      <T x={150} y={98} c={MUTED}>
        かっこ内の数を、式の x の場所へ
      </T>
      <T x={150} y={122} s={11} c={MUTED}>
        f は、どの式の名前？
      </T>
    </Fig>
  );
}

/** 系列5 step9：y=8−x² に内接する長方形。上の角は曲線の上。横の長さは書かない。 */
export function InscribedRect() {
  const X = (x: number) => 150 + 32 * x;
  const Y = (y: number) => 156 - 15 * y;
  const f = (x: number) => 8 - x * x;
  const t = 1.5;
  return (
    <Fig w={300} h={214} label="上に凸の放物線とx軸で囲まれた部分に、長方形が内接している。底辺の両端はマイナスtとt、上の2つの角は放物線の上にある。横の長さは書かない">
      <L x1={36} y1={Y(0)} x2={264} y2={Y(0)} w={1} />
      <L x1={150} y1={16} x2={150} y2={176} w={1} />
      <rect x={X(-t)} y={Y(f(t))} width={X(t) - X(-t)} height={Y(0) - Y(f(t))} fill={SOFT} stroke={ACC} strokeWidth="1.6" />
      <Curve d={curve(f, -2.95, 2.95, X, Y)} c={INK} w={1.6} />
      {[-t, t].map((x) => (
        <g key={x}>
          <circle cx={X(x)} cy={Y(f(x))} r="3.5" fill={ACC} />
          <circle cx={X(x)} cy={Y(0)} r="3.5" fill={ACC} />
        </g>
      ))}
      <T x={X(-t)} y={Y(0) + 18} s={13} c={ACC} italic>
        −t
      </T>
      <T x={X(t)} y={Y(0) + 18} s={13} c={ACC} italic>
        t
      </T>
      <T x={150} y={204} s={11} c={MUTED}>
        横の長さは？ 軸の上の印は、何を指す？
      </T>
    </Fig>
  );
}

/** x 軸と放物線（下に凸）の小さな1枚。dy は頂点が軸より下がる量（0 なら接する、負なら浮く）。 */
function AxisParabola({ cx, dy, y = 104 }: { cx: number; dy: number; y?: number }) {
  return (
    <>
      <L x1={cx - 48} y1={y} x2={cx + 48} y2={y} />
      <Curve d={curve((u) => u * u, -1, 1, (u) => cx + 42 * u, (v) => y + dy - 52 * v)} c={INK} w={1.6} />
    </>
  );
}

/** 判別式の3つの場合：2点で交わる・頂点で接する・交わらない。個数は書かない。 */
export function DiscriminantThreeCases() {
  return (
    <Fig w={360} h={186} label="x軸と下に凸の放物線を3枚並べた図。左は軸を横切り、中央は頂点がちょうど軸の上にあり、右は軸から離れて上にある。交点の個数は書かない">
      <AxisParabola cx={66} dy={26} />
      <AxisParabola cx={180} dy={0} />
      <AxisParabola cx={294} dy={-24} />
      <T x={180} y={154} c={MUTED}>
        交わり方は、何が違う？
      </T>
      <T x={180} y={176} s={11} c={MUTED}>
        交点は、それぞれ何個？
      </T>
    </Fig>
  );
}

/** 系列7 step1・解説・辞書：(x+4)(x−2) のグラフ。杭 N₁・N₂ の間に y 軸。 */
export function QuadIneqSign() {
  const X = (x: number) => 196 + 23 * x;
  const Y = (y: number) => 98 - 5 * y;
  return (
    <Fig w={360} h={196} label="下に凸の放物線がx軸と2点N1、N2で交わっている。y軸は2点の間にある。x軸より上の部分はどこかを問う。答えの範囲は書かない">
      <L x1={34} y1={Y(0)} x2={318} y2={Y(0)} />
      <L x1={X(0)} y1={12} x2={X(0)} y2={164} w={1} />
      <Curve d={curve((x) => (x + 4) * (x - 2), -6.1, 4.1, X, Y)} />
      {[-4, 2].map((x) => (
        <circle key={x} cx={X(x)} cy={Y(0)} r="4" fill={INK} />
      ))}
      <T x={X(-4) - 13} y={Y(0) + 18}>
        N₁
      </T>
      <T x={X(2) + 13} y={Y(0) + 18}>
        N₂
      </T>
      <T x={48} y={76} s={11} c={MUTED}>
        上？
      </T>
      <T x={298} y={76} s={11} c={MUTED}>
        上？
      </T>
      <T x={X(-1)} y={124} s={11} c={MUTED}>
        下？
      </T>
      <T x={180} y={186} s={11} c={MUTED}>
        x 軸より上にあるのは、どの部分？
      </T>
    </Fig>
  );
}

/** 系列7 step7：3つの候補を同じ強さで並べ、この式のグラフを選ぶ。正解の印はつけない。 */
export function AlwaysAbove() {
  return (
    <Fig w={360} h={176} label="下に凸の放物線の候補が3つ。アは軸より上にあり、イは軸に接し、ウは軸と交わって下にも出る。この式のグラフがどれかを問う">
      {["（ア）", "（イ）", "（ウ）"].map((s, i) => (
        <T key={s} x={66 + 114 * i} y={20} c={MUTED}>
          {s}
        </T>
      ))}
      <AxisParabola cx={66} dy={-24} y={112} />
      <AxisParabola cx={180} dy={0} y={112} />
      <AxisParabola cx={294} dy={26} y={112} />
      <T x={180} y={166} c={MUTED}>
        この式のグラフは、どれ？
      </T>
    </Fig>
  );
}

// ------------------------------------------------------------ 数と式

/** 系列1 step6：0.777… と、位を1つずらした 7.777… を位をそろえて並べる。計算は書かない。 */
function RepeatingShiftAsk() {
  const col = [116, 134, 164, 192, 220, 248];
  const row = (y: number, head: string) =>
    [head, ".", "7", "7", "7", "…"].map((ch, i) => (
      <text key={i} x={col[i]} y={y} fontSize="24" fill={INK} textAnchor="middle">
        {ch}
      </text>
    ));
  return (
    <Fig w={320} h={176} label="0.777と続く小数と、位を1つずらした7.777と続く小数を、位をそろえて上下に並べた図。小数点から右をくらべることを問う">
      <T x={88} y={52} s={11} c={MUTED} a="end">
        もとの小数
      </T>
      {row(56, "0")}
      <T x={88} y={104} s={11} c={MUTED} a="end">
        位をずらす
      </T>
      {row(108, "7")}
      <L x1={147} y1={24} x2={147} y2={124} c={ACC} w={1.4} dash="4 4" />
      <T x={160} y={160} c={MUTED}>
        小数点から右を、くらべると？
      </T>
    </Fig>
  );
}

/** 系列2 step1：3回ぶんと6回ぶんの列をつなぐ。6回のほうは途中を省略し、数えて総数が出ないようにする。 */
function ExponentJoinAsk() {
  const chip = (x: number) => (
    <g key={x}>
      <rect x={x - 13} y={34} width="26" height="34" rx="5" fill={PALE} stroke={INK} strokeWidth="1.2" />
      <T x={x} y={56} s={15} italic>
        x
      </T>
    </g>
  );
  return (
    <Fig w={340} h={150} label="xを3回ぶん並べた列と、6回ぶん並べた列。6回のほうは途中を省略している。2つの列をつなぐと長さがどうなるかを問う。総数は書かない">
      {[38, 68, 98].map(chip)}
      <Under x1={25} x2={111} y={76} c={MUTED} />
      <T x={68} y={102} c={MUTED}>
        3 回
      </T>
      <T x={133} y={57} s={18} c={MUTED}>
        ・
      </T>
      {[168, 198, 286].map(chip)}
      <T x={242} y={56} s={16} c={MUTED}>
        …
      </T>
      <Under x1={155} x2={299} y={76} c={MUTED} />
      <T x={227} y={102} c={MUTED}>
        6 回
      </T>
      <T x={170} y={136} c={ACC}>
        つなぐと、列の長さはどうなる？
      </T>
    </Fig>
  );
}

/** 系列3 step8：2つのかっこを上下にそろえて並べるだけ。まとまりとは言わない。 */
function ChunkCompareAsk() {
  const xs = [84, 112, 140, 168, 196, 224, 250];
  const row = (y: number, sign: string) =>
    ["(", "x", "+", "y", sign, "6", ")"].map((ch, i) => (
      <text key={i} x={xs[i]} y={y} fontSize="24" fill={INK} textAnchor="middle" fontStyle={ch === "x" || ch === "y" ? "italic" : undefined}>
        {ch}
      </text>
    ));
  return (
    <Fig w={340} h={156} label="xたすyたす6のかっこと、xたすyひく6のかっこを、上下にそろえて並べた図。同じ所と違う所を問う">
      {row(48, "+")}
      {row(96, "−")}
      <T x={170} y={138} c={ACC}>
        2 つのかっこ、同じ所は？ 違う所は？
      </T>
    </Fig>
  );
}

/** 式の一部を下からくくって「？」と問う図（系列4 step9・系列7 step5 で使う）。 */
function PartsAsk({ parts, groups, caption, label }: { parts: { x: number; text: string }[]; groups: [number, number][]; caption: string; label: string }) {
  return (
    <Fig w={340} h={142} label={label}>
      {parts.map((p) => (
        <text key={p.x} x={p.x} y={46} fontSize="24" fill={INK} textAnchor="middle">
          {p.text}
        </text>
      ))}
      {groups.map(([a, b]) => (
        <g key={a}>
          <Under x1={a} x2={b} y={60} />
          <T x={(a + b) / 2} y={90} s={16} c={ACC} bold>
            ?
          </T>
        </g>
      ))}
      <T x={170} y={126} c={MUTED}>
        {caption}
      </T>
    </Fig>
  );
}

/** 系列4 step9：(3x+2y)² − 49。 */
function ChunkSquareAsk() {
  return (
    <PartsAsk
      parts={[
        { x: 120, text: "(3x + 2y)²" },
        { x: 206, text: "−" },
        { x: 246, text: "49" },
      ]}
      groups={[
        [56, 184],
        [228, 264],
      ]}
      caption="並んでいるのは、何と何？"
      label="3xたす2yのかっこの2乗ひく49の式。引き算の左と右を、それぞれくくって、何と何が並んでいるかを問う"
    />
  );
}

/** 系列7 step5：(x−4)² = 13。 */
function SquareInsideAsk() {
  return (
    <PartsAsk
      parts={[
        { x: 122, text: "(x − 4)²" },
        { x: 200, text: "=" },
        { x: 242, text: "13" },
      ]}
      groups={[[74, 158]]}
      caption="2 乗されているのは、何？"
      label="xひく4のかっこの2乗が13に等しいという式。2乗されている部分をくくって、それが何かを問う。解は書かない"
    />
  );
}

/** 系列4 step5：2つの□と、x の係数・定数項のつながりを問う。候補表は解説だけに置く。 */
function FactoringBlanksAsk() {
  const box = (x: number) => <rect key={x} x={x - 12} y={24} width="24" height="24" rx="4" fill={SOFT} stroke={ACC} strokeWidth="1.5" />;
  return (
    <Fig w={340} h={186} label="xたす空欄のかっこが2つ並び、その下にxの2乗たす11xたす24の式がある。2つの空欄から11と24がどう生まれるかを問う。空欄の数は書かない">
      <text x="88" y="44" fontSize="22" fill={INK} textAnchor="middle">
        (x +
      </text>
      {box(130)}
      <text x="150" y="44" fontSize="22" fill={INK} textAnchor="middle">
        )
      </text>
      <text x="188" y="44" fontSize="22" fill={INK} textAnchor="middle">
        (x +
      </text>
      {box(230)}
      <text x="250" y="44" fontSize="22" fill={INK} textAnchor="middle">
        )
      </text>
      {[130, 230].map((a) => [172, 246].map((b) => <L key={`${a}${b}`} x1={a} y1={52} x2={b} y2={100} dash="4 4" />))}
      <text x="128" y="124" fontSize="22" fill={INK} textAnchor="middle">
        x² +
      </text>
      <text x="172" y="124" fontSize="22" fill={ACC} textAnchor="middle">
        11
      </text>
      <text x="192" y="124" fontSize="22" fill={INK} textAnchor="middle">
        x
      </text>
      <text x="216" y="124" fontSize="22" fill={INK} textAnchor="middle">
        +
      </text>
      <text x="246" y="124" fontSize="22" fill={ACC} textAnchor="middle">
        24
      </text>
      <T x={170} y={168} c={MUTED}>
        11 と 24 は、2 つの □ からどう生まれる？
      </T>
    </Fig>
  );
}

/** 系列5 step1：つり合った天秤（方程式 4x−11=9）。両側に同じ重さを乗せる。 */
function EqBalanceAsk() {
  const side = (x: number, text: string) => (
    <g key={text}>
      <rect x={x - 32} y={14} width="64" height="22" rx="4" fill="none" stroke={ACC} strokeWidth="1.2" strokeDasharray="3 2" />
      <T x={x} y={29} c={ACC}>
        同じ重さ
      </T>
      <Arrow x1={x} y1={40} x2={x} y2={62} c={ACC} w={1.4} />
      <rect x={x - 42} y={66} width="84" height="32" rx="5" fill={PALE} stroke={INK} strokeWidth="1.2" />
      <T x={x} y={88} s={16}>
        {text}
      </T>
    </g>
  );
  return (
    <Fig w={340} h={196} label="水平につり合った天秤。左の皿に4xひく11、右の皿に9がのり、両側に同じ重さを乗せようとしている。つり合いがどうなるかを問う">
      {side(84, "4x − 11")}
      {side(256, "9")}
      <L x1={42} y1={99} x2={298} y2={99} c={INK} w={2} />
      <L x1={170} y1={99} x2={170} y2={136} w={1.4} />
      <circle cx={170} cy={99} r="4" fill={INK} />
      <path d="M 170 132 L 142 158 H 198 Z" fill="none" stroke={MUTED} strokeWidth="1.2" />
      <T x={170} y={184} c={MUTED}>
        同じ重さを両側に乗せると、つり合いはどうなる？
      </T>
    </Fig>
  );
}

/** 系列5 step4：境界の白丸だけを置き、どちら側も塗らない。 */
function IneqSideAsk() {
  return (
    <Fig w={340} h={136} label="数直線の上に、境界の白丸だけを置いた図。左右のどちらも塗らず、答えの範囲がどちら側かを問う。境界の値は書かない">
      <Arrow x1={26} y1={52} x2={318} y2={52} w={1.2} />
      <circle cx={170} cy={52} r="6" fill={BG} stroke={ACC} strokeWidth="1.8" />
      <T x={170} y={78} s={11} c={MUTED}>
        境界
      </T>
      <T x={94} y={36} s={15} c={ACC} bold>
        ?
      </T>
      <T x={246} y={36} s={15} c={ACC} bold>
        ?
      </T>
      <T x={170} y={118} c={MUTED}>
        答えの範囲は、境界のどちら側？
      </T>
    </Fig>
  );
}

/** 数直線の上の半直線。closed なら黒丸、そうでなければ白丸。 */
function Ray({ x, y, to, closed }: { x: number; y: number; to: number; closed: boolean }) {
  return (
    <>
      <rect x={Math.min(x, to)} y={y - 11} width={Math.abs(to - x)} height="22" fill={PALE} />
      <Arrow x1={x} y1={y} x2={to} y2={y} c={INK} w={2.4} />
      <circle cx={x} cy={y} r="5" fill={closed ? INK : BG} stroke={INK} strokeWidth="1.5" />
    </>
  );
}

/** 系列5 step8：A は黒丸から右へずっと、B は白丸から左へずっと。両方を満たす所は塗らない。 */
function IneqTwoAsk() {
  return (
    <Fig w={340} h={226} label="2本の数直線。条件Aは黒丸から右へずっと、条件Bは白丸から左へずっと続く。3本目の数直線は何も塗らず、両方を満たすのがどこかを問う。境界の値は書かない">
      <T x={24} y={26} a="start" c={MUTED}>
        A　x − 2 ≧ −5
      </T>
      <L x1={24} y1={48} x2={316} y2={48} />
      <Ray x={112} y={48} to={316} closed />
      <T x={24} y={92} a="start" c={MUTED}>
        B　3 − 2x ＞ −5
      </T>
      <L x1={24} y1={114} x2={316} y2={114} />
      <Ray x={238} y={114} to={24} closed={false} />
      <T x={24} y={158} a="start" c={ACC}>
        A と B の両方
      </T>
      <L x1={24} y1={178} x2={316} y2={178} />
      <T x={170} y={214} c={ACC}>
        両方を満たすのは、どこ？
      </T>
    </Fig>
  );
}

/** 系列5 解説・辞書：2本の範囲と重なり。左端は黒丸、右端は白丸。境界の値は書かない。 */
export function IneqNumlineAnd() {
  return (
    <Fig w={360} h={240} label="2本の数直線と共通部分の図。条件Aは黒丸から右へ、条件Bは白丸から左へ続き、重なりは左端が黒丸、右端が白丸。境界の値は書かない">
      <T x={30} y={28} a="start" c={MUTED}>
        条件 A
      </T>
      <L x1={30} y1={48} x2={330} y2={48} />
      <Ray x={120} y={48} to={330} closed />
      <T x={30} y={94} a="start" c={MUTED}>
        条件 B
      </T>
      <L x1={30} y1={114} x2={330} y2={114} />
      <Ray x={250} y={114} to={30} closed={false} />
      <T x={30} y={160} a="start" c={ACC}>
        共通部分
      </T>
      <L x1={30} y1={180} x2={330} y2={180} />
      <rect x={120} y={169} width={130} height={22} fill={SOFT} />
      <L x1={120} y1={180} x2={250} y2={180} c={ACC} w={3} />
      <circle cx={120} cy={180} r="5" fill={ACC} stroke={ACC} strokeWidth="1.5" />
      <circle cx={250} cy={180} r="5" fill={BG} stroke={ACC} strokeWidth="1.8" />
      <T x={180} y={226} s={11} c={MUTED}>
        重なっている区間に入る整数は、いくつある？
      </T>
    </Fig>
  );
}

/** 系列6 step1：原点と、一方の点だけ。同じ距離の点がほかにあるかは問う。 */
function QuadPmAsk() {
  return (
    <Fig w={340} h={142} label="数直線の上に、原点と、そこから少し離れた点を1つだけ置いた図。原点から同じ距離にある点がいくつあるかを問う">
      <Arrow x1={24} y1={68} x2={318} y2={68} w={1.2} />
      <circle cx={170} cy={68} r="3.5" fill={INK} />
      <T x={170} y={90}>0</T>
      <circle cx={252} cy={68} r="5.5" fill={ACC} />
      <path d="M 170 58 V 48 H 252 V 58" fill="none" stroke={ACC} strokeWidth="1.3" strokeDasharray="4 3" />
      <T x={211} y={40} s={11} c={ACC}>
        この距離
      </T>
      <T x={170} y={126} c={MUTED}>
        原点から同じ距離にある点は、いくつある？
      </T>
    </Fig>
  );
}

/** 系列6 step4：前題の形と今回の式を並べる。積の形に直したあとの分かれ道は伏せる。 */
function QuadProductAsk() {
  return (
    <Fig w={340} h={172} label="前題の、かっこどうしの積が0という形と、今回のxの2乗たす5xひく14が0という式を上下に並べた図。前題の見方がこのまま使えるかを問う">
      <T x={30} y={38} s={11} a="start" c={MUTED}>
        前題の形
      </T>
      <rect x={104} y={14} width={206} height={40} rx="8" fill={BG} stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="207" y="41" fontSize="18" fill={MUTED} textAnchor="middle">
        ( … )( … ) = 0
      </text>
      <T x={30} y={100} s={11} a="start" c={MUTED}>
        今回の式
      </T>
      <rect x={104} y={76} width={206} height={40} rx="8" fill={PALE} stroke={INK} strokeWidth="1.2" />
      <text x="207" y="103" fontSize="18" fill={INK} textAnchor="middle">
        x² + 5x − 14 = 0
      </text>
      <T x={170} y={152} c={ACC}>
        前題の「かけて 0」は、このまま使える？
      </T>
    </Fig>
  );
}

/** 系列7 step1：x²+6x の帯を分けて正方形に寄せる。寄せたあとの辺は「？」。 */
function CompleteSquareAsk() {
  const x = 84;
  const b = 26;
  return (
    <Fig w={360} h={206} label="左に、一辺がxの正方形と、幅6の帯が並んでいる。右では、その帯を分けて正方形の右と下に寄せ、角が欠けている。寄せた帯の幅は、はてなで、いくつかを問う">
      {/* 左：もとの x² と 6x */}
      <rect x={16} y={44} width={x} height={x} fill={SOFT} stroke={INK} strokeWidth="1.2" />
      <T x={16 + x / 2} y={44 + x / 2 + 6} s={16} italic>
        x²
      </T>
      <rect x={16 + x} y={44} width={2 * b} height={x} fill={PALE} stroke={INK} strokeWidth="1.2" />
      <T x={16 + x + b} y={44 + x / 2 + 5} s={14} italic>
        6x
      </T>
      <T x={16 + x / 2} y={36} italic c={MUTED}>
        x
      </T>
      <T x={16 + x + b} y={36} c={MUTED}>
        6
      </T>
      <Arrow x1={166} y1={44 + x / 2} x2={204} y2={44 + x / 2} c={ACC} />
      {/* 右：帯を分けて寄せた形 */}
      <rect x={222} y={44} width={x} height={x} fill={SOFT} stroke={INK} strokeWidth="1.2" />
      <T x={222 + x / 2} y={44 + x / 2 + 6} s={16} italic>
        x²
      </T>
      <rect x={222 + x} y={44} width={b} height={x} fill={PALE} stroke={INK} strokeWidth="1.2" />
      <rect x={222} y={44 + x} width={x} height={b} fill={PALE} stroke={INK} strokeWidth="1.2" />
      <rect x={222 + x} y={44 + x} width={b} height={b} fill="none" stroke={ACC} strokeWidth="1.4" strokeDasharray="4 3" />
      <T x={222 + x / 2} y={36} italic c={MUTED}>
        x
      </T>
      <T x={222 + x + b / 2} y={36} s={14} c={ACC} bold>
        ?
      </T>
      <T x={212} y={44 + x + b / 2 + 5} s={14} c={ACC} bold>
        ?
      </T>
      <T x={180} y={190} c={MUTED}>
        幅 6 の帯を、どう分けて寄せた？
      </T>
    </Fig>
  );
}

// ------------------------------------------------------------ 集合と論理

/** 集合 系列1 step8：要素の列と空の欄だけ。欄に書くもの・対応の言葉は出さない。 */
function SetSubsetSlotsAsk() {
  return (
    <Fig w={340} h={146} label="要素1、2、3、4、5が横に並び、それぞれの下に空の欄がある図。部分集合を1つ決めるとき、欄に何を書くかを問う">
      <T x={30} y={36} s={11} c={MUTED} a="start">
        要素
      </T>
      <T x={30} y={80} s={11} c={MUTED} a="start">
        欄
      </T>
      {[1, 2, 3, 4, 5].map((n, i) => (
        <g key={n}>
          <T x={94 + 50 * i} y={37} s={15}>
            {n}
          </T>
          <rect x={78 + 50 * i} y={58} width="32" height="32" rx="5" fill="none" stroke={ACC} strokeWidth="1.3" strokeDasharray="4 3" />
        </g>
      ))}
      <T x={170} y={128} c={ACC}>
        部分集合を 1 つ決めるなら、欄に何を書く？
      </T>
    </Fig>
  );
}

/** 重なる2つの輪（問い用）。重なりは濃くせず、どの部分も同じ強さで見せる。 */
function VennAsk({ left, right, caption, label }: { left: string; right: string; caption: string; label: string }) {
  return (
    <Fig w={340} h={200} label={label}>
      <circle cx={130} cy={86} r={68} fill={PALE} stroke={INK} strokeWidth="1.4" />
      <circle cx={210} cy={86} r={68} fill={PALE} stroke={INK} strokeWidth="1.4" />
      <T x={100} y={91} s={15}>
        {left}
      </T>
      <T x={240} y={91} s={15}>
        {right}
      </T>
      <T x={170} y={184} c={ACC}>
        {caption}
      </T>
    </Fig>
  );
}

/** 集合 系列2 step1・解説：個数ではなく、両方に入る場所を問う。 */
function SetVennAsk() {
  return <VennAsk left="A" right="B" caption="両方に入っているものは、絵のどこ？" label="重なり合う2つの輪AとB。両方に入っているものが絵のどこにあるかを問う。要素の値は書かない" />;
}

/** 場合の数 系列3 step8：犬と猫。 */
function CountVennPetsAsk() {
  return <VennAsk left="犬" right="猫" caption="まん中の人は、どちらの人数に入っている？" label="犬を飼っている人の輪と、猫を飼っている人の輪が重なっている。まん中の人がどちらの人数に入っているかを問う。人数は書かない" />;
}

/** 集合 系列3 step1：全体 1〜12 から A（3 の倍数）を取りのけた残りが Ā。要素の値は書かない。 */
function SetComplementAsk() {
  return (
    <Fig w={340} h={206} label="四角が全体U、1から12までの整数。その中に集まりA、3の倍数があり、その外側がAの補集合、3の倍数でないもの。全体からAを取りのけた残りを問う。要素の値は書かない">
      <rect x={20} y={14} width={300} height={150} rx="10" fill={SOFT} stroke={INK} strokeWidth="1.4" />
      <T x={34} y={36} a="start">
        全体 U（1 から 12 までの整数）
      </T>
      <ellipse cx={102} cy={102} rx={62} ry={44} fill={BG} stroke={INK} strokeWidth="1.3" strokeDasharray="5 3" />
      <T x={102} y={98} s={15}>
        A
      </T>
      <T x={102} y={118} s={11.5} c={MUTED}>
        3 の倍数
      </T>
      <T x={242} y={98} s={15} c={ACC}>
        A
      </T>
      <L x1={236} y1={84} x2={248} y2={84} c={ACC} w={1.4} />
      <T x={242} y={118} s={11.5} c={ACC}>
        3 の倍数でない
      </T>
      <T x={170} y={192} c={ACC}>
        全体から A を取りのけると、残りは？
      </T>
    </Fig>
  );
}

/** 集合 系列3 step5・解説・辞書：ド・モルガンの塗り比べ。2つの道が一致するとは書かない。 */
export function SetDeMorgan() {
  const panel = (x: number, title: string, fill: string, l1: string, l2: string) => (
    <g key={title}>
      <T x={x + 80} y={20} s={11} c={MUTED}>
        {title}
      </T>
      <rect x={x} y={30} width={160} height={114} rx="8" fill={BG} stroke={INK} strokeWidth="1.1" strokeDasharray="4 3" />
      <circle cx={x + 62} cy={92} r={35} fill={fill} stroke={INK} strokeWidth="1.3" />
      <circle cx={x + 98} cy={92} r={35} fill={fill} stroke={INK} strokeWidth="1.3" />
      <T x={x + 26} y={60}>
        A
      </T>
      <T x={x + 134} y={60}>
        B
      </T>
      <T x={x + 80} y={162} s={11} c={ACC}>
        {l1}
      </T>
      <T x={x + 80} y={178} s={11} c={ACC}>
        {l2}
      </T>
    </g>
  );
  return (
    <Fig w={360} h={236} label="2枚の塗り比べ図。左はAとBを合わせた領域を塗り、その外はどこかを問う。右は輪だけを置き、それぞれの外の重なりはどこかを問う。2つの道が同じ場所を塗るかどうかは書かない">
      {panel(12, "合わせてから、外を見る道", MID, "塗ったのは「A または B」", "その外は？")}
      {panel(188, "それぞれの外の、重なりの道", "none", "それぞれの外の、", "重なりはどこ？")}
      <T x={180} y={206} c={ACC}>
        2 つの道は、同じ場所を塗っている？
      </T>
      <T x={180} y={226} s={10.5} c={MUTED}>
        自分で塗り重ねて、確かめてみよう。
      </T>
    </Fig>
  );
}

/**
 * 論理 系列1 step5・辞書：内側の輪 p から外側の輪 q への矢印と、その帰りの矢印。
 * 帰りの矢印には進入禁止の印を重ねる（逆が偽であることは問題文にある）。文は輪の外に置く。
 */
export function LogicArrowOneway() {
  return (
    <Fig w={360} h={222} label="内側の輪pが、外側の輪qにすっぽり入っている図。pからqへの矢印と、qからpへ帰る点線の矢印があり、帰りの矢印には進入禁止の印が重なる。反例の数は書かない">
      <circle cx={112} cy={98} r={88} fill={PALE} stroke={INK} strokeWidth="1.3" />
      <circle cx={76} cy={98} r={36} fill={MID} stroke={INK} strokeWidth="1.3" />
      <T x={64} y={103} s={15}>
        p
      </T>
      <T x={184} y={103} s={15}>
        q
      </T>
      <Arrow x1={90} y1={82} x2={168} y2={82} c={ACC} w={2} />
      <Arrow x1={168} y1={116} x2={90} y2={116} c={INK} dash="4 3" />
      <circle cx={138} cy={116} r="9" fill={BG} stroke={INK} strokeWidth="1.6" />
      <L x1={132} y1={116} x2={144} y2={116} c={INK} w={2.2} />
      <Arrow x1={220} y1={82} x2={250} y2={82} c={ACC} w={2} />
      <T x={258} y={86} a="start" c={ACC}>
        p ならば q
      </T>
      <Arrow x1={250} y1={116} x2={220} y2={116} c={INK} dash="4 3" />
      <T x={258} y={120} a="start">
        q ならば p ？
      </T>
      <T x={180} y={212} c={ACC}>
        行きは歩けても、帰り道も同じように歩ける？
      </T>
    </Fig>
  );
}

/** 論理 系列3 step5：p・q それぞれの数直線に、満たす数を自分で打つ。点の数も大小も示さない。 */
export function SetNecSufBreak() {
  const line = (y: number, name: string) => (
    <g key={name}>
      <T x={24} y={y - 18} a="start">
        {name}
      </T>
      <Arrow x1={24} y1={y} x2={318} y2={y} w={1.2} />
      <L x1={170} y1={y - 5} x2={170} y2={y + 5} c={INK} />
      <T x={170} y={y + 20} s={11} c={MUTED}>
        0
      </T>
    </g>
  );
  return (
    <Fig w={340} h={196} label="条件pと条件qのための数直線が1本ずつ。どちらも0の印だけがあり、満たす数は打っていない。それぞれを満たす数に印を打つとどうなるかを問う">
      {line(48, "p：x² = 64")}
      {line(122, "q：x = 8")}
      <T x={170} y={182} c={ACC}>
        満たす数に印を打つと、2 本はどう見くらべられる？
      </T>
    </Fig>
  );
}

// ------------------------------------------------------------ 場合の数

/** 系列1 step5：はじめの字はどれも、あとの字を伏せる。後もどりしない規則は言わない。 */
function CountPairTreeAsk() {
  return (
    <Fig w={340} h={222} label="は、る、な、つの4人を縦に並べ、それぞれから、組になる相手の欄へ点線が伸びる図。相手はすべてはてなで、一覧は書かない">
      <T x={60} y={20} s={11} c={MUTED}>
        ひとり目
      </T>
      <T x={170} y={20} s={11} c={MUTED}>
        ふたり目
      </T>
      {["は", "る", "な", "つ"].map((s, i) => {
        const y = 46 + 40 * i;
        return (
          <g key={s}>
            <L x1={76} y1={y} x2={153} y2={y} dash="4 3" />
            <Chip x={60} y={y} w={28} h={28} s={14} text={s} />
            <Chip x={170} y={y} w={28} h={28} s={14} text="?" ask />
          </g>
        );
      })}
      <T x={268} y={96} c={ACC}>
        「は・る」と
      </T>
      <T x={268} y={114} c={ACC}>
        「る・は」、
      </T>
      <T x={268} y={132} c={ACC}>
        どちらも書く？
      </T>
      <T x={170} y={212} s={11} c={MUTED}>
        同じ組を 2 回書かないためには？
      </T>
    </Fig>
  );
}

/** 系列2 解説・辞書（整数の系列でも使用）：どの枝からも同じ本数。文字と丸の重なりだけを直した。 */
export function CountTreeProduct() {
  return (
    <Fig w={340} h={244} label="省略樹形図。1段目のどの枝からも、同じ本数の2段目の枝が伸びる。総数は書かない">
      <T x={54} y={16} s={11} c={MUTED}>
        1段目
      </T>
      <T x={170} y={16} s={11} c={MUTED}>
        2段目（どこも同じ本数）
      </T>
      {[60, 134, 208].map((fy) => (
        <g key={fy}>
          <L x1={24} y1={134} x2={62} y2={fy} />
          {[-22, 0, 22].map((dy) => (
            <g key={dy}>
              <L x1={62} y1={fy} x2={170} y2={fy + dy} w={1} dash="3 3" />
              <circle cx={170} cy={fy + dy} r="8" fill={BG} />
              <Node x={170} y={fy + dy} />
            </g>
          ))}
          <circle cx={62} cy={fy} r="8" fill={BG} />
          <Node x={62} y={fy} />
        </g>
      ))}
      <circle cx={24} cy={134} r="8" fill={BG} />
      <Node x={24} y={134} />
      <L x1={212} y1={36} x2={212} y2={228} c={ACC} w={1.4} dash="4 4" />
      <T x={226} y={130} a="start" c={ACC}>
        ぜんぶ描かずに
      </T>
      <T x={226} y={148} a="start" c={ACC}>
        数えられる？
      </T>
    </Fig>
  );
}

/** 木の枝。from から、to の並びへ。more は続きがある印。 */
function Fan({ x, y, tx, ys, more, r = 8, dashed = false }: { x: number; y: number; tx: number; ys: number[]; more?: number; r?: number; dashed?: boolean }) {
  return (
    <>
      {ys.map((ty) => (
        <L key={ty} x1={x} y1={y} x2={tx} y2={ty} dash="3 3" w={1} />
      ))}
      {more !== undefined && <VDots x={tx} y={more} />}
      {ys.map((ty) => (
        <g key={ty}>
          <circle cx={tx} cy={ty} r={r} fill={BG} />
          <Node x={tx} y={ty} r={r} dashed={dashed} />
        </g>
      ))}
      <circle cx={x} cy={y} r={r} fill={BG} />
      <Node x={x} y={y} r={r} />
    </>
  );
}

/** 系列2 step1：具は5つ、汁ものの枝は一部だけ描いて「…」で省く。 */
function CountTreeBreakfastAsk() {
  const ys = [50, 92, 134, 176, 218];
  return (
    <Fig w={340} h={270} label="おにぎりの具5種類から、汁ものへ枝が伸びる樹形図の一部。上の具から3本の枝を描き、残りの具の枝は点々で省いている。ぜんぶ描かずに枝の先を数えられるかを問う。総数は書かない">
      <T x={70} y={18} s={11} c={MUTED}>
        おにぎりの具
      </T>
      <T x={206} y={18} s={11} c={MUTED}>
        汁もの
      </T>
      {ys.map((y) => (
        <L key={y} x1={24} y1={134} x2={78} y2={y} />
      ))}
      {ys.slice(1).map((y) => (
        <g key={y}>
          <L x1={78} y1={y} x2={150} y2={y} w={1} dash="3 3" />
          <T x={168} y={y + 4} s={14} c={MUTED}>
            …
          </T>
          <circle cx={78} cy={y} r="8" fill={BG} />
          <Node x={78} y={y} />
        </g>
      ))}
      <Fan x={78} y={50} tx={206} ys={[36, 58, 80]} />
      <circle cx={24} cy={134} r="8" fill={BG} />
      <Node x={24} y={134} />
      <T x={170} y={258} c={ACC}>
        枝の先は、ぜんぶ描かずに数えられる？
      </T>
    </Fig>
  );
}

/** 系列2 step5・解説・辞書：別々の2本の木。枝は途中を省き、本数がちがうことだけ分かるようにする。 */
export function CountTreeSum() {
  return (
    <Fig w={340} h={226} label="運動部を選ぶ木と、文化部を選ぶ木が、別々に並んでいる。どちらも枝の途中を点々で省き、運動部の木のほうが大きい。両方を選ぶことがあるかを問う。総数は書かない">
      <T x={86} y={20} c={MUTED}>
        運動部を選ぶ
      </T>
      <T x={256} y={20} c={MUTED}>
        文化部を選ぶ
      </T>
      <Fan x={30} y={110} tx={128} ys={[44, 70, 96, 176]} more={136} />
      <L x1={170} y1={34} x2={170} y2={190} c={ACC} w={1.4} dash="2 5" />
      <Fan x={200} y={110} tx={298} ys={[70, 96, 150]} more={123} />
      <T x={170} y={216} c={ACC}>
        運動部と文化部、両方を選ぶことはある？
      </T>
    </Fig>
  );
}

/** 系列2 step9：3つの位と5枚のカード。どの位から埋めるかを問う。 */
function CountZeroSlotsAsk() {
  return (
    <Fig w={340} h={196} label="百の位、十の位、一の位の3つの空欄と、0、1、2、3、4の5枚のカード。百の位には0を置けないと書いてある。どの位から埋めると枝の本数がそろうかを問う">
      {["百の位", "十の位", "一の位"].map((s, i) => (
        <g key={s}>
          <T x={100 + 70 * i} y={20} s={11} c={MUTED}>
            {s}
          </T>
          <rect x={78 + 70 * i} y={30} width="44" height="44" rx="6" fill={i ? "none" : SOFT} stroke={i ? INK : ACC} strokeWidth="1.4" />
        </g>
      ))}
      <T x={100} y={92} s={11} c={ACC}>
        0 は置けない
      </T>
      {[0, 1, 2, 3, 4].map((n) => (
        <Chip key={n} x={90 + 40 * n} y={126} w={30} h={34} s={16} text={String(n)} />
      ))}
      <T x={170} y={180} c={ACC}>
        どの位から埋めると、枝の本数がそろう？
      </T>
    </Fig>
  );
}

/** 系列2 解説（step9）：一の位 → 百の位の順に埋めた木の一部。一の位が 0 かどうかで、百の位の枝の数がちがう。 */
export function CountTreeUneven() {
  const branch = (y: number, one: number, hs: number[]) => {
    const ys = hs.map((_, i) => y + (i - (hs.length - 1) / 2) * 26);
    return (
      <g key={one}>
        <L x1={24} y1={116} x2={74} y2={y} />
        {ys.map((ty, i) => (
          <g key={ty}>
            <L x1={88} y1={y} x2={180} y2={ty} w={1} dash="3 3" />
            <circle cx={194} cy={ty} r="11" fill={PALE} stroke={INK} strokeWidth="1.2" />
            <T x={194} y={ty + 4.5}>
              {hs[i]}
            </T>
          </g>
        ))}
        <circle cx={74} cy={y} r="12" fill={BG} />
        <circle cx={74} cy={y} r="12" fill={PALE} stroke={INK} strokeWidth="1.2" />
        <T x={74} y={y + 4.5}>
          {one}
        </T>
      </g>
    );
  };
  return (
    <Fig w={340} h={272} label="一の位から先に埋め、次に百の位を埋める樹形図の一部。一の位が0のとき、百の位は1、2、3、4。一の位が1のとき、百の位は2、3、4。一の位が2、3、4の枝は点々で省いている。総数は書かない">
      <T x={74} y={18} s={11} c={MUTED}>
        一の位
      </T>
      <T x={194} y={18} s={11} c={MUTED}>
        百の位
      </T>
      {branch(76, 0, [1, 2, 3, 4])}
      {branch(182, 1, [2, 3, 4])}
      <circle cx={24} cy={116} r="8" fill={BG} />
      <Node x={24} y={116} />
      <VDots x={74} y={226} />
      <VDots x={194} y={236} />
      <T x={226} y={112} a="start" c={ACC}>
        同じ数の
      </T>
      <T x={226} y={130} a="start" c={ACC}>
        かけ算でよい？
      </T>
      <T x={170} y={264} s={11} c={MUTED}>
        一の位から先に埋めた木の、一部
      </T>
    </Fig>
  );
}

/** 系列3 step4：全体・借りられる・点検中の区分けだけ。引くとも、数えやすいとも言わない。 */
function CountRestAsk() {
  return (
    <Fig w={340} h={196} label="四角が自転車の全体。その中が、点検中の部分と、借りられる部分に分かれている。借りられる台数がどこを見れば分かるかを問う。台数の答えは書かない">
      <T x={24} y={22} a="start" c={MUTED}>
        全体（1 番から 54 番）
      </T>
      <rect x={20} y={32} width={300} height={116} rx="10" fill={PALE} stroke={INK} strokeWidth="1.4" />
      <path d="M 232 32 H 310 A 10 10 0 0 1 320 42 V 138 A 10 10 0 0 1 310 148 H 232 Z" fill={MID} stroke={INK} strokeWidth="1.2" />
      <T x={126} y={95} s={14}>
        借りられる
      </T>
      <T x={276} y={86} s={13}>
        点検中
      </T>
      <T x={276} y={106} s={11} c={MUTED}>
        6 の倍数
      </T>
      <T x={170} y={182} c={ACC}>
        借りられる台数は、どこを見れば分かる？
      </T>
    </Fig>
  );
}

/** 系列4 step1：一人ひとりが数えた握手の札。束ねずに並べ、同じ握手を自分で探す。 */
function CountHandshakeAsk() {
  const rows: [string, string[]][] = [
    ["あ", ["あ→い", "あ→う", "…"]],
    ["い", ["い→あ", "い→う", "…"]],
    ["う", ["う→あ", "う→い", "…"]],
  ];
  return (
    <Fig w={340} h={214} label="あ、い、うの3人が、それぞれ自分の握手を数えた札を並べた図。6人のうちの一部で、続きは点々で省いている。同じ握手がどれとどれかを問う">
      <T x={170} y={20} s={11} c={MUTED}>
        一人ずつが数えた「自分の握手」（6 人のうちの一部）
      </T>
      {rows.map(([who, cards], i) => {
        const y = 52 + 38 * i;
        return (
          <g key={who}>
            <circle cx={54} cy={y} r="14" fill={PALE} stroke={INK} strokeWidth="1.2" />
            <T x={54} y={y + 5} s={13}>
              {who}
            </T>
            {cards.slice(0, 2).map((c, j) => (
              <Chip key={c} x={126 + 78 * j} y={y} w={62} h={26} s={13} text={c} />
            ))}
            <T x={268} y={y + 4} s={15} c={MUTED}>
              …
            </T>
          </g>
        );
      })}
      <VDots x={54} y={164} />
      <T x={170} y={200} c={ACC}>
        同じ 1 回の握手は、どれとどれ？
      </T>
    </Fig>
  );
}

/** 系列4 解説：1回の握手が2人に数えられ、束になる。6人のうちの一部。 */
export function CountPairBundle() {
  const rows = [
    ["あ→い", "い→あ", "あ・い"],
    ["あ→う", "う→あ", "あ・う"],
    ["い→う", "う→い", "い・う"],
  ];
  return (
    <Fig w={340} h={236} label="2つずつ束になる図。あからい、いからあ、の2つの数え方が、あ・いという1つの組に束ねられる。同じことが3組並ぶ。6人のうちの一部で、続きは点々で省いている。組の総数は書かない">
      <T x={96} y={18} s={11} c={MUTED}>
        区別ありの数え（2 つずつ）
      </T>
      <T x={280} y={18} s={11} c={MUTED}>
        同じ組
      </T>
      {rows.map(([p, q, g], i) => {
        const y = 48 + 52 * i;
        return (
          <g key={g}>
            <rect x={18} y={y - 20} width={156} height={40} rx="10" fill={SOFT} stroke={ACC} strokeWidth="1.2" strokeDasharray="4 3" />
            <Chip x={58} y={y} w={62} text={p} />
            <Chip x={134} y={y} w={62} text={q} />
            <L x1={180} y1={y} x2={244} y2={y} />
            <Chip x={280} y={y} w={62} text={g} />
          </g>
        );
      })}
      <VDots x={96} y={190} />
      <VDots x={280} y={190} />
      <T x={170} y={226} c={ACC}>
        どの組も「2 つずつ」——本当の組の数は？
      </T>
    </Fig>
  );
}

/** 並べ替えが1つの組に束ねられる図（解説用）。 */
function OrderBundle({ perms, group, headL, headR, captions, label }: { perms: string[]; group: string; headL: string; headR: string; captions: [string, string]; label: string }) {
  const w = perms[0].length > 3 ? 116 : 60;
  return (
    <Fig w={340} h={252} label={label}>
      <T x={84} y={18} s={11} c={MUTED}>
        {headL}
      </T>
      <T x={266} y={18} s={11} c={MUTED}>
        {headR}
      </T>
      <rect x={14} y={28} width={140} height={178} rx="12" fill={SOFT} stroke={ACC} strokeWidth="1.2" strokeDasharray="4 3" />
      {perms.map((p, i) => (
        <Chip key={p} x={84} y={47 + 28 * i} w={w} h={22} text={p} />
      ))}
      <L x1={160} y1={117} x2={202} y2={117} />
      <Chip x={266} y={117} w={Math.max(w, 76)} h={26} text={group} />
      <T x={170} y={226} c={ACC}>
        {captions[0]}
      </T>
      <T x={170} y={244} c={ACC}>
        {captions[1]}
      </T>
    </Fig>
  );
}

/** 系列4 解説・辞書（確率の系列でも使用）：同じ3人の並べ替えが1組に束ねられる。文字の切れとはみ出しを直した。 */
export function CountTripleBundle() {
  return (
    <OrderBundle
      perms={["あいう", "あうい", "いあう", "いうあ", "うあい", "ういあ"]}
      group="あ・い・う"
      headL="区別して並べる（順番つき）"
      headR="同じ組"
      captions={["1 組が「並べ替えの数」だけダブる", "——割る数は？"]}
      label="3つ組の並べ替えが束になる図。同じ3人あ・い・うの並べ替えが、1つの組に束ねられる。組の総数は書かない"
    />
  );
}

/** 系列7 解説：あき・はる・ふゆ の並べ方が、同じ顔ぶれ1つに束ねられる。 */
export function CountPermBundle() {
  return (
    <OrderBundle
      perms={["あき・はる・ふゆ", "あき・ふゆ・はる", "はる・あき・ふゆ", "はる・ふゆ・あき", "ふゆ・あき・はる", "ふゆ・はる・あき"]}
      group="あき・はる・ふゆ"
      headL="並べ方（順番あり）"
      headR="同じ顔ぶれ（順番なし）"
      captions={["同じ顔ぶれが「並べ替えの数」だけ束になる", "——割る数は？"]}
      label="同じ3人、あき・はる・ふゆの並べ方が、1つの顔ぶれに束ねられる図。選び方の総数は書かない"
    />
  );
}

/** 同じ3人の並べ方を2つだけ見せ、残りは伏せる（step 用）。 */
function OrderAsk({ cards, group, headL, headR, caption, label }: { cards: [string, string]; group: string; headL: string; headR: string; caption: string; label: string }) {
  const w = cards[0].length > 3 ? 116 : 76;
  return (
    <Fig w={340} h={212} label={label}>
      <T x={84} y={18} s={11} c={MUTED}>
        {headL}
      </T>
      <T x={266} y={18} s={11} c={MUTED}>
        {headR}
      </T>
      <rect x={14} y={28} width={140} height={138} rx="12" fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 3" />
      <Chip x={84} y={49} w={w} text={cards[0]} />
      <Chip x={84} y={81} w={w} text={cards[1]} />
      <Chip x={84} y={113} w={w} text="?" ask />
      <VDots x={84} y={145} />
      <L x1={160} y1={97} x2={202} y2={97} />
      <Chip x={266} y={97} w={w} h={26} text={group} />
      <T x={170} y={194} c={ACC}>
        {caption}
      </T>
    </Fig>
  );
}

/** 系列4 step5。 */
function CountTripleAsk() {
  return (
    <OrderAsk
      cards={["あいう", "いあう"]}
      group="あ・い・う"
      headL="順番をつけて並べる"
      headR="代表の 3 人"
      caption="同じ 3 人は、何回ダブって現れる？"
      label="同じ3人あ・い・うを、順番をつけて並べた札が2枚あり、続きは、はてなと点々で伏せている。同じ3人が何回ダブって現れるかを問う"
    />
  );
}

/** 系列7 step1。 */
function CountRelayAsk() {
  return (
    <OrderAsk
      cards={["あき・はる・ふゆ", "はる・あき・ふゆ"]}
      group="あき・はる・ふゆ"
      headL="順番つきで並べる"
      headR="選んだ 3 人"
      caption="同じ顔ぶれの並べ方は、ほかにもある？"
      label="同じ3人、あき・はる・ふゆを、順番つきで並べた札が2枚あり、続きは、はてなと点々で伏せている。同じ顔ぶれの並べ方がほかにもあるかを問う"
    />
  );
}

/** 系列5 step1：7冊から左・中・右へ。 */
function CountShelfTreeAsk() {
  return (
    <Fig w={340} h={222} label="左、中、右の順に本を選ぶ樹形図の一部。どの段も枝の途中を点々で省いている。枝の本数が段ごとにどうなるかを問う。本数の数字は書かない">
      {["左", "中", "右"].map((s, i) => (
        <T key={s} x={96 + 94 * i} y={18} s={12} c={MUTED}>
          {s}
        </T>
      ))}
      <Fan x={96 + 94} y={62} tx={284} ys={[40, 64]} more={86} />
      <Fan x={96} y={86} tx={190} ys={[62, 104]} more={128} />
      <Fan x={24} y={108} tx={96} ys={[46, 86, 176]} more={132} />
      <circle cx={96} cy={86} r="8" fill={PALE} />
      <T x={170} y={212} c={ACC}>
        枝の本数は、段ごとにどうなる？
      </T>
    </Fig>
  );
}

/** 系列6 step1：月は5種類。火・水の枝は伏せる。 */
function CountJuiceTreeAsk() {
  const ys = [44, 80, 116, 152, 188];
  const names = ["りんご", "ぶどう", "みかん", "もも", "パイン"];
  return (
    <Fig w={340} h={240} label="月曜日に選べる5種類のジュースを並べ、りんごを選んだあとの火曜日と水曜日の枝を、はてなと点々で伏せた樹形図の一部。枝の本数が日ごとにどうなるかを問う">
      {["月", "火", "水"].map((s, i) => (
        <T key={s} x={[80, 194, 292][i]} y={18} c={MUTED}>
          {s}
        </T>
      ))}
      {ys.map((y, i) => (
        <g key={y}>
          <L x1={20} y1={116} x2={52} y2={y} />
          <Chip x={80} y={y} w={56} h={26} text={names[i]} />
          {i > 0 && (
            <T x={124} y={y + 4} s={14} c={MUTED}>
              …
            </T>
          )}
        </g>
      ))}
      <circle cx={20} cy={116} r="8" fill={BG} />
      <Node x={20} y={116} />
      {[44, 80].map((y) => (
        <g key={y}>
          <L x1={108} y1={44} x2={180} y2={y} w={1} dash="3 3" />
          <Chip x={194} y={y} w={28} h={26} text="?" ask />
        </g>
      ))}
      <VDots x={194} y={110} />
      {[44, 80].map((y) => (
        <g key={y}>
          <L x1={208} y1={44} x2={278} y2={y} w={1} dash="3 3" />
          <Chip x={292} y={y} w={28} h={26} text="?" ask />
        </g>
      ))}
      <VDots x={292} y={110} />
      <T x={170} y={230} c={ACC}>
        枝の本数は、日ごとにどうなる？
      </T>
    </Fig>
  );
}

/** 系列6 解説・辞書：どの段でも同じ本数（ここでは3本）の枝が伸びる。描き切れない所は「…」。 */
export function CountTreeConst() {
  return (
    <Fig w={340} h={262} label="どの段でも同じ本数の枝が伸びる樹形図。1回めから3本、そのどれからも3本、さらに3本。描き切れない枝は点々で省いている。総数は書かない">
      {["1回め", "2回め", "3回め"].map((s, i) => (
        <T key={s} x={[72, 172, 272][i]} y={16} s={11} c={MUTED}>
          {s}
        </T>
      ))}
      {[58, 130, 202].map((y) => (
        <L key={y} x1={20} y1={130} x2={72} y2={y} />
      ))}
      <circle cx={20} cy={130} r="7" fill={BG} />
      <Node x={20} y={130} r={7} />
      {[58, 130, 202].map((y, i) => (
        <g key={y}>
          {i === 1 && <Fan x={172} y={130} tx={272} ys={[108, 130, 152]} r={7} />}
          {[-22, 0, 22]
            .filter((d) => !(i === 1 && d === 0))
            .map((d) => (
              <g key={d}>
                <L x1={172} y1={y + d} x2={212} y2={y + d} w={1} dash="3 3" />
                <T x={226} y={y + d + 4} s={13} c={MUTED}>
                  …
                </T>
              </g>
            ))}
          <Fan x={72} y={y} tx={172} ys={[y - 22, y, y + 22]} r={7} />
        </g>
      ))}
      <T x={170} y={252} s={11} c={ACC}>
        同じ本数のまま伸びる——なぜ？
      </T>
    </Fig>
  );
}

/** 系列5 step5・解説：しばりのある先頭と、残りの3つの位。どちらから埋めるかを問う。 */
export function CountSlotBound() {
  return (
    <Fig w={340} h={176} label="4つの枠。いちばん左の先頭の枠だけ、置ける数が限られている。残り3つは残りのカードを並べる。先頭から埋めるか、右はしの位から埋めるかを問う。総数は書かない">
      <T x={50} y={24} s={11} c={ACC}>
        しばりあり
      </T>
      <T x={212} y={24} s={11} c={MUTED}>
        しばりなし
      </T>
      <rect x={18} y={36} width={64} height={64} rx="8" fill={MID} stroke={ACC} strokeWidth="1.5" strokeDasharray="5 3" />
      <T x={50} y={64} c={ACC}>
        限られた
      </T>
      <T x={50} y={82} c={ACC}>
        種類
      </T>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={100 + 80 * i} y={36} width={64} height={64} rx="8" fill={PALE} stroke={INK} strokeWidth="1.2" />
          <T x={132 + 80 * i} y={74} s={16} c={MUTED}>
            ?
          </T>
        </g>
      ))}
      <T x={50} y={118} s={11} c={MUTED}>
        先頭
      </T>
      <T x={292} y={118} s={11} c={MUTED}>
        右はし
      </T>
      <T x={170} y={158} c={ACC}>
        先頭から埋める？ 右はしの位から埋める？
      </T>
    </Fig>
  );
}

/** 系列6 step5・解説：7人のそれぞれから2つの部屋へ。何通りかは書かない。 */
export function CountRoomChoice() {
  return (
    <Fig w={340} h={260} label="7人の子どもが縦に並び、一人ひとりから東の部屋と西の部屋へ点線が伸びている図。分け方の総数は書かない">
      <T x={56} y={18} s={11} c={MUTED}>
        一人ずつが
      </T>
      <T x={270} y={18} s={11} c={MUTED}>
        部屋を選ぶ
      </T>
      {Array.from({ length: 7 }, (_, i) => {
        const y = 40 + 29 * i;
        return (
          <g key={i}>
            <L x1={68} y1={y} x2={226} y2={84} w={1} dash="3 3" />
            <L x1={68} y1={y} x2={226} y2={170} w={1} dash="3 3" />
            <circle cx={56} cy={y} r="12" fill={BG} />
            <circle cx={56} cy={y} r="12" fill={PALE} stroke={INK} strokeWidth="1.2" />
            <T x={56} y={y + 4.5}>
              {i + 1}
            </T>
          </g>
        );
      })}
      {(
        [
          ["東の部屋", 84],
          ["西の部屋", 170],
        ] as [string, number][]
      ).map(([s, y]) => (
        <g key={s}>
          <rect x={228} y={y - 25} width={86} height={50} rx="8" fill={SOFT} stroke={ACC} strokeWidth="1.3" />
          <T x={271} y={y + 5} s={13} c={ACC}>
            {s}
          </T>
        </g>
      ))}
      <T x={170} y={250} c={ACC}>
        「分ける」を「各人が選ぶ」と見ると？
      </T>
    </Fig>
  );
}

/** 減らない枝の木と、減る枝の木。left・right は見出し。 */
function TwoTrees({ left, right, notes, caption, label, c }: { left: string; right: string; notes?: [string, string]; caption: string; label: string; c: string }) {
  const branches = (x: number, gone: boolean) =>
    [56, 114, 172].map((y, i) => (
      <g key={y}>
        <L x1={x} y1={114} x2={x + 30} y2={y} />
        {[-17, 0, 17].map((d, j) => {
          const off = gone && i === j;
          return (
            <g key={d}>
              {!off && <L x1={x + 30} y1={y} x2={x + 110} y2={y + d} w={1} dash="3 3" />}
              <circle cx={x + 110} cy={y + d} r="7" fill={BG} />
              <Node x={x + 110} y={y + d} r={7} dashed={off} />
            </g>
          );
        })}
        <circle cx={x + 30} cy={y} r="7" fill={BG} />
        <Node x={x + 30} y={y} r={7} />
      </g>
    ));
  const tree = (x: number, gone: boolean) => (
    <>
      {branches(x, gone)}
      <circle cx={x} cy={114} r="7" fill={BG} />
      <Node x={x} y={114} r={7} />
    </>
  );
  return (
    <Fig w={340} h={250} label={label}>
      <T x={84} y={20} s={11.5} c={c}>
        {left}
      </T>
      <T x={256} y={20} s={11.5} c={MUTED}>
        {right}
      </T>
      {tree(22, false)}
      <L x1={170} y1={34} x2={170} y2={206} c={ACC} w={1.4} dash="2 5" />
      {tree(200, true)}
      {notes && (
        <>
          <T x={84} y={214} c={MUTED}>
            {notes[0]}
          </T>
          <T x={256} y={214} c={MUTED}>
            {notes[1]}
          </T>
        </>
      )}
      <T x={170} y={240} c={ACC}>
        {caption}
      </T>
    </Fig>
  );
}

/** 系列6 解説：分かれ目まで書いた図。 */
export function CountTwoTrees() {
  return (
    <TwoTrees
      left="減らない枝（また使える）"
      right="減る枝（使ったら消える）"
      notes={["3 → 3", "3 → 2"]}
      caption="分かれ目は「使ったら減るか、減らないか」だけ"
      label="2つの樹形図。左は、また使えるので、次の段でも枝が同じ本数伸びる。右は、使ったら消えるので、次の段で枝が1本ずつ欠ける。総数は書かない"
      c={ACC}
    />
  );
}

/** 系列6 step10：名前と結論を伏せ、どちらの木かを問う。 */
function CountWhichTreeAsk() {
  return (
    <TwoTrees
      left="（ア）"
      right="（イ）"
      caption="この問題は、どちらの木？"
      label="2つの樹形図の候補。アは、どの枝からも同じ本数の枝が伸びる。イは、どの枝からも1本ずつ、点線の丸のところが欠けている。この問題がどちらの木かを問う"
      c={MUTED}
    />
  );
}

/** 系列7 step9・解説：正十三角形の3つの頂点と三角形。対応しているかは問う。 */
export function CountPolygonPick() {
  const pts = Array.from({ length: 13 }, (_, k) => {
    const t = -Math.PI / 2 + (2 * Math.PI * k) / 13;
    return { x: 170 + 84 * Math.cos(t), y: 102 + 84 * Math.sin(t) };
  });
  const chosen = [0, 3, 7];
  const path = (ps: { x: number; y: number }[]) => ps.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  return (
    <Fig w={340} h={232} label="正十三角形の13個の頂点のうち3つに印をつけ、結んで三角形を1つ描いた図。頂点を選ぶことと三角形を作ることが同じかを問う。三角形の総数は書かない">
      <polygon points={path(pts)} fill="none" stroke={MUTED} strokeWidth="1.1" />
      <polygon points={path(chosen.map((k) => pts[k]))} fill={PALE} stroke={ACC} strokeWidth="1.6" />
      {pts.map((p, k) => {
        const on = chosen.includes(k);
        return <circle key={k} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={on ? 6 : 4} fill={on ? ACC : BG} stroke={on ? ACC : INK} strokeWidth="1.2" />;
      })}
      <T x={170} y={220} c={ACC}>
        「選ぶ」と「三角形を作る」は同じ？
      </T>
    </Fig>
  );
}

/** 系列8 step2・解説・辞書：同じ座り方を1席ずつ回す。一人だけ色をつけ、位置が動くのを見せる。 */
export function CountRotateBundle() {
  return (
    <Fig w={340} h={194} label="8人が座る円卓を、テーブルごと1席ずつ回した図が3つ並び、続きは点々で省いている。色をつけた一人の位置が、1席ずつ動いていく。束の中身がいくつかを問う">
      <T x={170} y={20} c={MUTED}>
        1 つの座り方を、テーブルごと回すと…
      </T>
      <rect x={10} y={32} width={320} height={112} rx="12" fill={PALE} stroke={ACC} strokeWidth="1.2" strokeDasharray="5 3" />
      {[0, 1, 2].map((k) => {
        const cx = 60 + 98 * k;
        return (
          <g key={k}>
            <circle cx={cx} cy={88} r={20} fill="none" stroke={MUTED} strokeWidth="1.2" />
            {Array.from({ length: 8 }, (_, j) => {
              const t = -Math.PI / 2 + (Math.PI * j) / 4;
              const on = j === k;
              return <circle key={j} cx={(cx + 34 * Math.cos(t)).toFixed(1)} cy={(88 + 34 * Math.sin(t)).toFixed(1)} r={on ? 7 : 4.5} fill={on ? ACC : BG} stroke={on ? ACC : INK} strokeWidth="1.2" />;
            })}
          </g>
        );
      })}
      <T x={314} y={93} s={15} c={MUTED}>
        …
      </T>
      <T x={170} y={166} s={11.5} c={ACC}>
        番号を消したら、この束はぜんぶ「同じ」
      </T>
      <T x={170} y={184} s={11.5} c={ACC}>
        ——束の中身は何個？
      </T>
    </Fig>
  );
}

/** 系列8 step9・解説：7つのビーズの輪と、裏返した輪。割る数は言わない。 */
export function CountFlipPair() {
  const beads = ["あ", "い", "う", "え", "お", "か", "き"];
  const ring = (cx: number, dir: 1 | -1) => (
    <g key={cx}>
      <circle cx={cx} cy={84} r={46} fill="none" stroke={MUTED} strokeWidth="1.2" />
      {beads.map((s, j) => {
        const t = -Math.PI / 2 + (dir * 2 * Math.PI * j) / 7;
        const x = cx + 46 * Math.cos(t);
        const y = 84 + 46 * Math.sin(t);
        return (
          <g key={s}>
            <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="12" fill={BG} stroke={INK} strokeWidth="1.2" />
            <T x={x} y={y + 4.5}>
              {s}
            </T>
          </g>
        );
      })}
    </g>
  );
  return (
    <Fig w={340} h={188} label="ビーズ7つの輪が2つ。左の輪を裏返すと、並びの向きが逆になった右の輪になる。回すだけで重なるかを問う。何で割るかは書かない">
      {ring(76, 1)}
      {ring(264, -1)}
      <T x={170} y={74} s={11} c={ACC}>
        裏返すと
      </T>
      <Arrow x1={146} y1={86} x2={194} y2={86} c={ACC} dash="4 3" />
      <T x={170} y={174} c={ACC}>
        この 2 つは、回すだけで重なる？
      </T>
    </Fig>
  );
}

/** 系列9 step5・解説：「り」3枚をくくった列。1文字あつかいとは言わない。 */
export function CountBlock() {
  return (
    <Fig w={340} h={160} label="り、り、り、す、と、す、との7枚が横1列に並び、り3枚を枠でくくっている。枠の中の入れかえを数えるかどうかを問う。総数は書かない">
      <T x={82} y={34} c={ACC}>
        ひとかたまり
      </T>
      <rect x={18} y={44} width={128} height={56} rx="8" fill={PALE} stroke={ACC} strokeWidth="1.6" strokeDasharray="5 3" />
      {["り", "り", "り", "す", "と", "す", "と"].map((s, i) => (
        <Chip key={i} x={[42, 82, 122, 172, 214, 256, 298][i]} y={72} w={32} h={32} s={15} text={s} />
      ))}
      <T x={170} y={140} c={ACC}>
        かたまりの中は同じ「り」——中の入れかえは、数える？
      </T>
    </Fig>
  );
}

/** 系列10 step9・解説・辞書：○ と | の列。マスの数は決めず、途中を「…」にする。 */
export function CountStarsBars() {
  return (
    <Fig w={340} h={146} label="まるとたて棒を並べる列。マスはすべてはてなで、列の途中を点々で省き、長さは決めていない。この列がどの詰め合わせを表すかを問う">
      {[52, 92, 132, 212, 252, 292].map((x) => (
        <Chip key={x} x={x} y={40} w={32} h={34} s={15} text="?" ask />
      ))}
      <T x={172} y={45} s={18} c={MUTED}>
        …
      </T>
      <T x={170} y={88} c={MUTED}>
        ○ と | を並べる列
      </T>
      <T x={170} y={124} c={ACC}>
        この列は、どの詰め合わせ？
      </T>
    </Fig>
  );
}

/** マーカー → 図（step の問い専用）。Math.tsx の MathBody がこの表を引く。 */
export const HS_FIGURES: Record<string, () => ReactElement> = {
  "<<QUAD_FLIP_X_ASK>>": QuadFlipXAsk,
  "<<DOMAIN_WINDOW_AXIS_ASK>>": DomainWindowAxisAsk,
  "<<REPEATING_SHIFT_ASK>>": RepeatingShiftAsk,
  "<<EXPONENT_JOIN_ASK>>": ExponentJoinAsk,
  "<<CHUNK_COMPARE_ASK>>": ChunkCompareAsk,
  "<<CHUNK_SQUARE_ASK>>": ChunkSquareAsk,
  "<<FACTORING_BLANKS_ASK>>": FactoringBlanksAsk,
  "<<EQ_BALANCE_ASK>>": EqBalanceAsk,
  "<<INEQ_SIDE_ASK>>": IneqSideAsk,
  "<<INEQ_TWO_ASK>>": IneqTwoAsk,
  "<<QUAD_PM_ASK>>": QuadPmAsk,
  "<<QUAD_PRODUCT_ASK>>": QuadProductAsk,
  "<<COMPLETE_SQUARE_ASK>>": CompleteSquareAsk,
  "<<SQUARE_INSIDE_ASK>>": SquareInsideAsk,
  "<<SET_SUBSET_SLOTS_ASK>>": SetSubsetSlotsAsk,
  "<<SET_VENN_ASK>>": SetVennAsk,
  "<<SET_COMPLEMENT_ASK>>": SetComplementAsk,
  "<<COUNT_PAIR_TREE_ASK>>": CountPairTreeAsk,
  "<<COUNT_TREE_BREAKFAST_ASK>>": CountTreeBreakfastAsk,
  "<<COUNT_ZERO_SLOTS_ASK>>": CountZeroSlotsAsk,
  "<<COUNT_REST_ASK>>": CountRestAsk,
  "<<COUNT_VENN_PETS_ASK>>": CountVennPetsAsk,
  "<<COUNT_HANDSHAKE_ASK>>": CountHandshakeAsk,
  "<<COUNT_TRIPLE_ASK>>": CountTripleAsk,
  "<<COUNT_SHELF_TREE_ASK>>": CountShelfTreeAsk,
  "<<COUNT_JUICE_TREE_ASK>>": CountJuiceTreeAsk,
  "<<COUNT_WHICH_TREE_ASK>>": CountWhichTreeAsk,
  "<<COUNT_RELAY_ASK>>": CountRelayAsk,
};
