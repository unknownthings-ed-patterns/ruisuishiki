/**
 * 小学校算数 6年「文字と式／分数と整数のかけ算・わり算／分数の倍」の図
 * （背骨 docs/elementary_e6_number_design.md 系列1・2・5）。
 *
 * step1・質的変化 step にだけ図を置く（計8枚）。図に答えや、答えと同じ数字は書かない。
 * 等分の数と長さの比は問題文と一致させる。誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 6年までの漢字で、問いの形で終える（SVG の中ではふりがなが描けない）。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E6N_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
const SHADE = "color-mix(in oklch, var(--accent) 40%, transparent)";
const WARM = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 30%, transparent)";
const RED_FILL = "color-mix(in oklch, #d9534f 35%, transparent)";

function Frame({ children, w, h, label, caption }: { children: ReactNode; w: number; h: number; label: string; caption?: string }) {
  const H = caption ? h + 26 : h;
  return (
    <svg viewBox={`0 0 ${w} ${H}`} className="w-full h-auto" style={{ maxWidth: w }} role="img" aria-label={label}>
      {children}
      {caption && (
        <text x={w / 2} y={H - 8} fontSize="14" fill={INK} textAnchor="middle">
          {caption}
        </text>
      )}
    </svg>
  );
}

function T({ x, y, text, anchor = "middle", color = INK, size = 13, bold = false }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number; bold?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

/** 文字 x・y（斜体）と、うしろにつく単位。 */
function V({ x, y, v, after = "", color = INK, size = 15 }: { x: number; y: number; v: string; after?: string; color?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor="middle">
      <tspan fontStyle="italic" fontFamily="KaTeX_Math, 'Times New Roman', serif" fontSize={size + 3}>
        {v}
      </tspan>
      {after}
    </text>
  );
}

/** たてに書く分数。y は分数の線の高さ。 */
function Frac({ x, y, n, d, color = INK }: { x: number; y: number; n: string; d: string; color?: string }) {
  return (
    <g>
      <T x={x} y={y - 4} text={n} color={color} size={14} bold />
      <line x1={x - 8} y1={y} x2={x + 8} y2={y} stroke={color} strokeWidth="1.4" />
      <T x={x} y={y + 14} text={d} color={color} size={14} bold />
    </g>
  );
}

/** 横向きの寸法線（両はしに短い縦線）。ラベルは別に置く。 */
function Span({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke={MUTED} strokeWidth="1.2">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
    </g>
  );
}

/* ===================== e6_letters_01 ===================== */

/** letters step1：はば6cmのテープ。長さ xcm のところに切り取り線。右はまだ続く。 */
export function E6NLetTape() {
  const x0 = 76;
  const y0 = 40;
  const h = 96; // 6cm（1cm＝16）
  const cut = x0 + 7.5 * 16;
  return (
    <Frame w={440} h={150} label="はば6センチのテープ。左はしからエックスセンチのところに、点線の切り取り線がある。テープはその右にも続いている" caption="長さが決まっていなくても、面積の式は書ける？">
      <rect x={x0} y={y0} width={cut - x0} height={h} fill={BLUE_FILL} />
      <path d={`M 400 ${y0} H ${x0} V ${y0 + h} H 400`} fill="none" stroke={INK} strokeWidth="1.5" />
      <path d={`M 400 ${y0} l 7 16 l -12 16 l 12 16 l -12 16 l 12 16 l -7 16`} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <line x1={cut} y1={y0 - 8} x2={cut} y2={y0 + h + 8} stroke={RED} strokeWidth="1.8" strokeDasharray="6 4" />
      <T x={cut + 10} y={y0 + h / 2 + 5} text="切り取り線" anchor="start" color={RED} size={12} />
      <Span x1={x0} x2={cut} y={28} />
      <V x={(x0 + cut) / 2} y={18} v="x" after=" cm" />
      <T x={x0 - 10} y={y0 + h / 2 + 5} text="6cm" anchor="end" />
    </Frame>
  );
}

/** letters step4：たて8cm・横 x cm の長方形。右の辺が右へ動く（2.5→4.5 の比で描く。数は書かない）。 */
export function E6NLetRect() {
  const u = 17;
  const x0 = 150;
  const y0 = 34;
  const h = 8 * u;
  const a = x0 + 2.5 * u;
  const b = x0 + 4.5 * u;
  return (
    <Frame w={400} h={184} label="たて8センチ、横エックスセンチの長方形。面積はワイ平方センチメートル。右の辺が、点線のところまで右へ動く" caption="右の辺が動くと、面積はどうふえる？">
      <rect x={x0} y={y0} width={a - x0} height={h} fill={BLUE_FILL} stroke={INK} strokeWidth="1.6" />
      <path d={`M ${a} ${y0} H ${b} V ${y0 + h} H ${a}`} fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="5 4" />
      <line x1={a} y1={y0} x2={a} y2={y0 + h} stroke={RED} strokeWidth="2.4" />
      <g stroke={RED} strokeWidth="1.8" fill="none">
        <line x1={a + 4} y1={y0 + h / 2} x2={b - 4} y2={y0 + h / 2} />
        <path d={`M ${b - 11} ${y0 + h / 2 - 5} L ${b - 4} ${y0 + h / 2} L ${b - 11} ${y0 + h / 2 + 5}`} />
      </g>
      <V x={(x0 + a) / 2} y={22} v="x" after=" cm" />
      <T x={x0 - 10} y={y0 + h / 2 + 5} text="8cm" anchor="end" />
      <V x={(x0 + a) / 2} y={y0 + h / 2 + 5} v="y" />
      <g>
        <V x={290} y={y0 + h / 2 + 5} v="y" after=" は面積(cm²)" size={13} />
      </g>
    </Frame>
  );
}

/** letters step8・derivation：30 の帯が x こ分（とちゅうは「…」）と、50 の帯。全体が y。見える 30 の帯は、答えの 3 と重ならないように 4 本。 */
export function E6NLetBands() {
  const u = 1.55; // 1 あたりの長さ
  const w30 = 30 * u;
  const w50 = 50 * u;
  const x0 = 24;
  const gap = 84;
  const y0 = 48;
  const h = 34;
  const x2 = x0 + 2 * w30;
  const x3 = x2 + gap;
  const x4 = x3 + 2 * w30;
  const x5 = x4 + w50;
  const seg = (x: number, w: number, text: string, fill: string) => (
    <g>
      <rect x={x} y={y0} width={w} height={h} fill={fill} stroke={INK} strokeWidth="1.4" />
      <T x={x + w / 2} y={y0 + 22} text={text} size={14} />
    </g>
  );
  return (
    <Frame w={x5 + 24} h={118} label="30の帯が横につながっている。とちゅうは点で省かれていて、全部でエックスこ分ある。その右に50の帯が1つつながる。全体の長さがワイ" caption="この図に合うのは、どんな場面？">
      {seg(x0, w30, "30", BLUE_FILL)}
      {seg(x0 + w30, w30, "30", BLUE_FILL)}
      <g stroke={INK} strokeWidth="1.2" strokeDasharray="4 4">
        <line x1={x2} y1={y0} x2={x3} y2={y0} />
        <line x1={x2} y1={y0 + h} x2={x3} y2={y0 + h} />
      </g>
      <T x={(x2 + x3) / 2} y={y0 + 22} text="…" size={20} />
      {seg(x3, w30, "30", BLUE_FILL)}
      {seg(x3 + w30, w30, "30", BLUE_FILL)}
      {seg(x4, w50, "50", WARM)}
      <Span x1={x0} x2={x5} y={32} />
      <V x={(x0 + x5) / 2} y={22} v="y" />
      <Span x1={x0} x2={x4} y={y0 + h + 12} />
      <V x={(x0 + x4) / 2} y={y0 + h + 30} v="x" after=" こ分" size={13} />
    </Frame>
  );
}

/* ===================== e6_fraction_int_01 ===================== */

/** int step1：9等分の目もりがついた1Lますに、1本分（目もり2つ分）だけ入っている。 */
export function E6NIntLitre() {
  const W = 92;
  const H = 144;
  const x = 120;
  const y0 = 14;
  return (
    <Frame w={380} h={166} label="1リットルのますに、9等分した目もりがついている。下から目もり2つ分まで、ジュースが入っている。これが1本分" caption="4本分を集めると、目もりはいくつ分？">
      <rect x={x} y={y0} width={W} height={H} fill={WHITE} />
      <rect x={x} y={y0 + (H * 7) / 9} width={W} height={(H * 2) / 9} fill={WARM} />
      {Array.from({ length: 8 }, (_, k) => (
        <line key={k} x1={x} y1={y0 + ((k + 1) * H) / 9} x2={x + W} y2={y0 + ((k + 1) * H) / 9} stroke={INK} strokeWidth="0.9" />
      ))}
      <path d={`M ${x} ${y0} V ${y0 + H} H ${x + W} V ${y0}`} fill="none" stroke={INK} strokeWidth="1.8" />
      <line x1={x - 6} y1={y0} x2={x + W} y2={y0} stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      <T x={x - 10} y={y0 + 5} text="1L" anchor="end" />
      <T x={x + W + 14} y={y0 + (H * 8) / 9 + 5} text="1本分" anchor="start" />
    </Frame>
  );
}

/** int step5・derivation：1mを5等分したテープ。4つ分に色（3等分の線は描かない）。 */
export function E6NIntTape() {
  const x0 = 30;
  const w = 380;
  const y0 = 38;
  const h = 34;
  return (
    <Frame w={440} h={92} label="1メートルの長さを5等分した帯。左から4つ分に色がついている" caption="色のところを3人で分けるには、どこで切ればいい？">
      <Span x1={x0} x2={x0 + w} y={26} />
      <T x={x0 + w / 2} y={18} text="1m" />
      <rect x={x0} y={y0} width={(w * 4) / 5} height={h} fill={BLUE_FILL} />
      <rect x={x0 + (w * 4) / 5} y={y0} width={w / 5} height={h} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 4" />
      {[1, 2, 3].map((k) => (
        <line key={k} x1={x0 + (k * w) / 5} y1={y0} x2={x0 + (k * w) / 5} y2={y0 + h} stroke={INK} strokeWidth="1.1" />
      ))}
      <rect x={x0} y={y0} width={(w * 4) / 5} height={h} fill="none" stroke={INK} strokeWidth="1.6" />
    </Frame>
  );
}

/* ===================== e6_fraction_times_01 ===================== */

/** times step1：赤と青の2本のテープ（長さの比は 9：4）。答えの数字と重なるので、長さは書かない。 */
export function E6NTimesTapes() {
  const u = 38;
  const x0 = 62;
  return (
    <Frame w={440} h={98} label="赤いテープと、それより短い青いテープが、左はしをそろえて上下にならんでいる" caption="どちらのテープを1とみる？">
      <T x={x0 - 12} y={33} text="赤" anchor="end" color={RED} />
      <T x={x0 - 12} y={77} text="青" anchor="end" color={BLUE} />
      <rect x={x0} y={14} width={9 * u} height={28} fill={RED_FILL} stroke={INK} strokeWidth="1.4" />
      <rect x={x0} y={58} width={4 * u} height={28} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      <line x1={x0} y1={6} x2={x0} y2={94} stroke={MUTED} strokeDasharray="3 3" />
    </Frame>
  );
}

/** times step4・derivation：上にねだん、下に倍。5/6 の真上が 1500円、1 の真上が □円。 */
export function E6NTimesLines() {
  const x0 = 84;
  const len = 300;
  const y1 = 36;
  const y2 = 84;
  const a = x0 + (len * 5) / 6;
  const b = x0 + len;
  return (
    <Frame w={440} h={124} label="上にねだん、下に倍をそろえた2本の数直線。6分の5の真上が1500円。1の真上が、求めるねだんで四角" caption="□円は、1500円の右にある？ 左にある？">
      <T x={x0 - 22} y={y1 + 5} text="ねだん(円)" anchor="end" size={12} color={MUTED} />
      <T x={x0 - 22} y={y2 + 5} text="倍" anchor="end" size={12} color={MUTED} />
      <line x1={a} y1={y1 + 8} x2={a} y2={y2 - 8} stroke={RED} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={b} y1={y1 + 8} x2={b} y2={y2 - 8} stroke={BLUE} strokeWidth="1.2" strokeDasharray="4 3" />
      {[y1, y2].map((y) => (
        <g key={y} stroke={INK}>
          <line x1={x0} y1={y} x2={b + 26} y2={y} strokeWidth="1.6" />
          {[x0, a, b].map((x) => (
            <line key={x} x1={x} y1={y - 7} x2={x} y2={y + 7} strokeWidth="1.4" />
          ))}
        </g>
      ))}
      <T x={x0} y={y1 - 13} text="0" size={14} />
      <T x={a} y={y1 - 13} text="1500" size={14} color={RED} bold />
      <T x={b} y={y1 - 13} text="□" size={14} color={BLUE} bold />
      <T x={x0} y={y2 + 24} text="0" size={14} />
      <Frac x={a} y={y2 + 23} n="5" d="6" color={RED} />
      <T x={b} y={y2 + 24} text="1" size={14} color={BLUE} bold />
    </Frame>
  );
}

/** times step7：数を書かない2本の数直線。「1」がどの目もりにくるかは、お話ごとに考える。 */
export function E6NTimesWhere() {
  const x0 = 50;
  const y1 = 26;
  const y2 = 70;
  const a = x0 + 210;
  const b = x0 + 280;
  return (
    <Frame w={440} h={122} label="上下にそろえた2本の数直線。左はしは0で、右に目もりが2つある。目もりには数が書かれていない。下に、1はどこ、と書いてあり、2つの目もりのどちらにも矢じるしがのびている" caption="お話ごとに、1にあたるのは何？">
      {[a, b].map((x) => (
        <line key={x} x1={x} y1={y1 + 8} x2={x} y2={y2 - 8} stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 3" />
      ))}
      {[y1, y2].map((y) => (
        <g key={y} stroke={INK}>
          <line x1={x0} y1={y} x2={390} y2={y} strokeWidth="1.6" />
          {[x0, a, b].map((x) => (
            <line key={x} x1={x} y1={y - 7} x2={x} y2={y + 7} strokeWidth="1.4" />
          ))}
        </g>
      ))}
      <T x={x0} y={y1 - 11} text="0" size={14} />
      <T x={x0} y={y2 + 23} text="0" size={14} />
      <T x={(a + b) / 2} y={y2 + 44} text="1はどこ？" size={14} color={BLUE} bold />
      {[a, b].map((x) => {
        const sx = (a + b) / 2 + (x === a ? -14 : 14);
        return (
          <g key={x} stroke={BLUE} strokeWidth="1.5" fill="none">
            <line x1={sx} y1={y2 + 30} x2={x} y2={y2 + 12} />
            <path d={x === a ? `M ${x + 1} ${y2 + 19} L ${x} ${y2 + 12} L ${x + 8} ${y2 + 11}` : `M ${x - 1} ${y2 + 19} L ${x} ${y2 + 12} L ${x - 8} ${y2 + 11}`} />
          </g>
        );
      })}
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E6N_FIGURES: Record<string, () => ReactElement> = {
  "<<E6N_LET_TAPE>>": E6NLetTape,
  "<<E6N_LET_RECT>>": E6NLetRect,
  "<<E6N_LET_BANDS>>": E6NLetBands,
  "<<E6N_INT_LITRE>>": E6NIntLitre,
  "<<E6N_INT_TAPE>>": E6NIntTape,
  "<<E6N_TIMES_TAPES>>": E6NTimesTapes,
  "<<E6N_TIMES_LINES>>": E6NTimesLines,
  "<<E6N_TIMES_WHERE>>": E6NTimesWhere,
};
