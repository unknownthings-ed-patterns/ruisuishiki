/**
 * 小学校算数 5年「1より小さい数でわる／あまりの小数点／商をがい数で表す」の図
 * （背骨 docs/elementary_e5_number_design.md 系列5〜7）。
 *
 * step1・質的変化 step にだけ図を置く（系列5＝3枚・系列6＝2枚・系列7＝2枚）。図に答え（本数・倍・残り・商）は書かない。
 * 長さの比は正しくかく。切る場所や、商の位置はかかない。
 * キャプションは 5年までの漢字で、問いの形で終える。SVG の中ではふりがなが描けないので、6年以上の字は使わない。
 * aria-label は読み上げ用のプレーンな日本語（答えは言わない）。
 *
 * Math.tsx の MathBody は E5R_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const WHITE = "var(--background)";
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

function T({ x, y, text, anchor = "middle", color = INK, size = 13 }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor}>
      {text}
    </text>
  );
}

/** 横向きの寸法線（両はしに短い縦線）＋ラベル（below で線の下に書く）。 */
function Dim({ x1, x2, y, text, below = false }: { x1: number; x2: number; y: number; text: string; below?: boolean }) {
  return (
    <g stroke={MUTED} strokeWidth="1.2">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <text x={(x1 + x2) / 2} y={below ? y + 17 : y - 7} fontSize="13" fill={INK} stroke="none" textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

/* ===================== e5_decimal_div_pure_decimal_01 ===================== */

/** pure step1・derivation：3mのひも（1mごとの目もり）と、0.5mのひも1本。いくつ入るかはかかない。 */
export function E5RPureRope() {
  const m = 128;
  const x0 = 28;
  return (
    <Frame w={440} h={124} label="3メートルのひもに、1メートルごとの目もりがついている。その下に、左はしをそろえて、0.5メートルのひもが1本おいてある" caption="3mの中に、0.5mはいくつ入る？">
      <Dim x1={x0} x2={x0 + 3 * m} y={22} text="3m" />
      <rect x={x0} y={34} width={3 * m} height={16} rx={3} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <line x1={x0 + k * m} y1={34} x2={x0 + k * m} y2={58} stroke={INK} strokeWidth="1.4" />
          <T x={x0 + k * m} y={72} text={k === 0 ? "0" : `${k}m`} size={12} />
        </g>
      ))}
      <rect x={x0} y={84} width={0.5 * m} height={14} rx={3} fill={WARM} stroke={INK} strokeWidth="1.3" />
      <T x={x0 + 0.5 * m + 10} y={96} text="0.5m" anchor="start" />
    </Frame>
  );
}

/** pure step7：0.4mの赤い帯と2mの青い帯（長さの比は正しい。何倍かはかかない）。 */
export function E5RPureBands() {
  const m = 190;
  const x0 = 36;
  return (
    <Frame w={440} h={124} label="左はしをそろえて、0.4メートルの赤いリボンと、2メートルの青いリボンがならんでいる。赤いリボンに、これを1とみる、と書いてある" caption="赤を1とみると、青はいくつにあたる？">
      <T x={x0 - 8} y={31} text="赤" anchor="end" />
      <rect x={x0} y={14} width={0.4 * m} height={24} fill={RED_FILL} stroke={INK} strokeWidth="1.4" />
      <T x={x0 + 0.2 * m} y={31} text="0.4m" />
      <T x={x0 + 0.4 * m + 10} y={31} text="← これを1とみる" anchor="start" color={RED} size={12} />
      <T x={x0 - 8} y={73} text="青" anchor="end" />
      <rect x={x0} y={56} width={2 * m} height={24} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      <Dim x1={x0} x2={x0 + 2 * m} y={94} text="2m" below />
      <line x1={x0} y1={38} x2={x0} y2={56} stroke={MUTED} strokeDasharray="3 3" />
      <line x1={x0 + 0.4 * m} y1={38} x2={x0 + 0.4 * m} y2={56} stroke={MUTED} strokeDasharray="3 3" />
    </Frame>
  );
}

/** pure step8：わる数をおく数直線（0〜2・0.1ごとの目もり）。1にだけ印。式のわる数の位置はかかない。 */
export function E5RPureLine() {
  const x0 = 30;
  const len = 380;
  return (
    <Frame w={440} h={86} label="0から2までの数直線。0.1ごとに目もりがあり、1のところに赤い印がついている" caption="それぞれのわる数は、1の左？ それとも右？">
      <T x={x0} y={18} text="わる数" anchor="start" color={MUTED} size={12} />
      <line x1={x0} y1={46} x2={x0 + len} y2={46} stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 21 }, (_, k) => {
        const h = k % 10 === 0 ? 9 : k % 5 === 0 ? 7 : 4;
        return <line key={k} x1={x0 + (k * len) / 20} y1={46 - h} x2={x0 + (k * len) / 20} y2={46 + h} stroke={INK} strokeWidth={k % 10 === 0 ? 1.5 : 0.9} />;
      })}
      <path d={`M ${x0 + len / 2} 34 l -7 -13 h 14 Z`} fill={RED} />
      <T x={x0} y={74} text="0" />
      <T x={x0 + len / 2} y={74} text="1" color={RED} size={15} />
      <T x={x0 + len} y={74} text="2" />
    </Frame>
  );
}

/* ===================== e5_decimal_div_remainder_01 ===================== */

/** rem step1：5.7mのリボン（1mごとの目もり）と、2mの長さ。切る場所・残りはかかない。 */
export function E5RRemRibbon() {
  const m = 66;
  const x0 = 30;
  return (
    <Frame w={440} h={126} label="5.7メートルのリボンに、左はしから1メートルごとの目もりがついている。その下に、左はしをそろえて、2メートルのリボンが1本おいてある" caption="2mを2本切り取ると、残りはどこ？">
      <Dim x1={x0} x2={x0 + 5.7 * m} y={22} text="5.7m" />
      <rect x={x0} y={34} width={5.7 * m} height={22} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <g key={k}>
          <line x1={x0 + k * m} y1={48} x2={x0 + k * m} y2={62} stroke={INK} strokeWidth="1.3" />
          <T x={x0 + k * m} y={76} text={k === 0 ? "0" : `${k}m`} size={12} />
        </g>
      ))}
      <rect x={x0} y={88} width={2 * m} height={16} fill={WARM} stroke={INK} strokeWidth="1.3" />
      <T x={x0 + 2 * m + 10} y={101} text="2m" anchor="start" />
    </Frame>
  );
}

/** rem step7・derivation：2.6mのひも（0.1mごとの目もり）と、0.7mのひも1本。切る場所・残りはかかない。 */
export function E5RRemTenths() {
  const d = 14.6; // 0.1m
  const x0 = 28;
  return (
    <Frame w={440} h={128} label="2.6メートルのひもに、0.1メートルごとの目もりがついている。その下に、左はしをそろえて、0.7メートルのひもが1本おいてある" caption="0.7mずつ取れるだけ取ると、最後にどれだけ残る？">
      <Dim x1={x0} x2={x0 + 26 * d} y={22} text="2.6m" />
      <rect x={x0} y={34} width={26 * d} height={22} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      {Array.from({ length: 25 }, (_, k) => (
        <line key={k} x1={x0 + (k + 1) * d} y1={(k + 1) % 10 === 0 ? 34 : 45} x2={x0 + (k + 1) * d} y2={(k + 1) % 10 === 0 ? 61 : 56} stroke={INK} strokeWidth={(k + 1) % 10 === 0 ? 1.4 : 0.8} />
      ))}
      <T x={x0} y={75} text="0" size={12} />
      <T x={x0 + 10 * d} y={75} text="1m" size={12} />
      <T x={x0 + 20 * d} y={75} text="2m" size={12} />
      <rect x={x0} y={86} width={7 * d} height={16} fill={WARM} stroke={INK} strokeWidth="1.3" />
      {[1, 2, 3, 4, 5, 6].map((k) => (
        <line key={k} x1={x0 + k * d} y1={94} x2={x0 + k * d} y2={102} stroke={INK} strokeWidth="0.8" />
      ))}
      <T x={x0 + 7 * d + 10} y={99} text="0.7m" anchor="start" />
      <T x={x0 + 26 * d} y={99} text="1目もり＝0.1m" anchor="end" color={MUTED} size={12} />
    </Frame>
  );
}

/* ===================== e5_decimal_div_rounding_01 ===================== */

/** round step1・derivation：1.6〜1.7の数直線（0.01ごとの目もり）。商の位置はかかない。 */
export function E5RRoundLine() {
  const x0 = 40;
  const len = 360;
  return (
    <Frame w={440} h={82} label="1.6から1.7までの数直線。0.01ごとに目もりがついている" caption="5÷3の商は、どちらのはしに近い？">
      <line x1={x0 - 22} y1={34} x2={x0 + len + 22} y2={34} stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 11 }, (_, k) => {
        const h = k % 10 === 0 ? 11 : k === 5 ? 8 : 5;
        return <line key={k} x1={x0 + (k * len) / 10} y1={34 - h} x2={x0 + (k * len) / 10} y2={34 + h} stroke={INK} strokeWidth={k % 10 === 0 ? 1.7 : 1.1} />;
      })}
      <T x={x0} y={63} text="1.6" size={15} />
      <T x={x0 + len} y={63} text="1.7" size={15} />
      <T x={x0 + len / 2} y={74} text="1目もり＝0.01" color={MUTED} size={12} />
    </Frame>
  );
}

/** round step6：空の位の表（一の位・小数第一位・第二位・第三位）。数字は書かない。 */
export function E5RRoundPlaces() {
  const x0 = 28;
  const w = 96;
  const names = ["一の位", "小数第一位", "小数第二位", "小数第三位"];
  return (
    <Frame w={440} h={96} label="空の位の表。左から、一の位、小数点、小数第一位、小数第二位、小数第三位とならんでいる" caption="4÷7の商を、この表に書くと？">
      {names.map((name, k) => (
        <g key={name}>
          <rect x={x0 + k * w} y={8} width={w} height={26} fill={BLUE_FILL} stroke={INK} strokeWidth="1.2" />
          <T x={x0 + (k + 0.5) * w} y={26} text={name} />
          <rect x={x0 + k * w} y={34} width={w} height={48} fill={WHITE} stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
      <circle cx={x0 + w} cy={72} r={4.5} fill={INK} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E5R_FIGURES: Record<string, () => ReactElement> = {
  "<<E5R_PURE_ROPE>>": E5RPureRope,
  "<<E5R_PURE_BANDS>>": E5RPureBands,
  "<<E5R_PURE_LINE>>": E5RPureLine,
  "<<E5R_REM_RIBBON>>": E5RRemRibbon,
  "<<E5R_REM_TENTHS>>": E5RRemTenths,
  "<<E5R_ROUND_LINE>>": E5RRoundLine,
  "<<E5R_ROUND_PLACES>>": E5RRoundPlaces,
};
