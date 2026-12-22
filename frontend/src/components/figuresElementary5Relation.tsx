/**
 * 小学校算数 5年「比例の入り口／変わり方（2）」の図
 * （背骨 docs/elementary_relation_design.md 系列3・4）。
 *
 * step1・質的変化 step にだけ図を置く（1系列3枚・計6枚）。図に答えや、答えと同じ数字は書かない。
 * 数えられるもの（方眼・えんぴつ・ストロー）の個数と、長さの比は問題文と一致させる。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 5年までの漢字で、問いの形で終える（SVG の中ではふりがなが描けない）。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E5C_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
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

function Frame({ children, w, h, label, caption }: { children: ReactNode; w: number; h: number; label: string; caption: string }) {
  const H = h + 26;
  return (
    <svg viewBox={`0 0 ${w} ${H}`} className="w-full h-auto" style={{ maxWidth: w }} role="img" aria-label={label}>
      {children}
      <text x={w / 2} y={H - 8} fontSize="14" fill={INK} textAnchor="middle">
        {caption}
      </text>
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

/* ===================== e5_proportion_01 ===================== */

/** prop step1：長さと代金の2行の表。3m の代金だけ □。 */
export function E5CPropTable() {
  const x0 = 30;
  const head = 128;
  const cw = 84;
  const rh = 38;
  const y0 = 12;
  const right = x0 + head + 3 * cw;
  const cx = (k: number) => x0 + head + (k + 0.5) * cw;
  return (
    <Frame w={440} h={102} label="長さと代金の表。1メートルで80円、2メートルで160円、3メートルの代金はまだわからない" caption="長さが変わると、代金はどう変わる？">
      <rect x={x0} y={y0} width={head} height={rh * 2} fill={SHADE} />
      <g stroke={INK} strokeWidth="1.2">
        <rect x={x0} y={y0} width={right - x0} height={rh * 2} fill="none" />
        <line x1={x0} y1={y0 + rh} x2={right} y2={y0 + rh} />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={x0 + head + k * cw} y1={y0} x2={x0 + head + k * cw} y2={y0 + rh * 2} />
        ))}
      </g>
      <T x={x0 + head / 2} y={y0 + 25} text="長さ（m）" size={15} />
      <T x={x0 + head / 2} y={y0 + rh + 25} text="代金（円）" size={15} />
      {["1", "2", "3"].map((t, k) => (
        <T key={t} x={cx(k)} y={y0 + 25} text={t} size={16} />
      ))}
      {["80", "160"].map((t, k) => (
        <T key={t} x={cx(k)} y={y0 + rh + 25} text={t} size={16} />
      ))}
      <rect x={cx(2) - 9} y={y0 + rh + 10} width={18} height={18} fill="none" stroke={RED} strokeWidth="2" />
    </Frame>
  );
}

/** prop step4・derivation：1辺2cm と 1辺4cm の正方形（1cm の方眼）。長さの数は書かない（答えと同じ数字が出るため）。 */
export function E5CPropSquares() {
  const u = 26;
  const base = 124;
  const square = (x0: number, n: number) => (
    <g>
      <rect x={x0} y={base - n * u} width={n * u} height={n * u} fill={BLUE_FILL} />
      {Array.from({ length: n - 1 }, (_, k) => (
        <g key={k} stroke={INK} strokeWidth="0.7">
          <line x1={x0 + (k + 1) * u} y1={base - n * u} x2={x0 + (k + 1) * u} y2={base} />
          <line x1={x0} y1={base - (k + 1) * u} x2={x0 + n * u} y2={base - (k + 1) * u} />
        </g>
      ))}
      <rect x={x0} y={base - n * u} width={n * u} height={n * u} fill="none" stroke={INK} strokeWidth="1.8" />
    </g>
  );
  return (
    <Frame w={440} h={138} label="1センチの方眼にかいた、大きさのちがう正方形がならんでいる。左は1辺が2センチ、右は1辺が4センチ" caption="1辺の長さと面積は、同じようにふえている？">
      {square(84, 2)}
      {square(212, 4)}
      <g stroke={MUTED} strokeWidth="1.2">
        <line x1={350} y1={base} x2={350 + u} y2={base} />
        <line x1={350} y1={base - 5} x2={350} y2={base + 5} />
        <line x1={350 + u} y1={base - 5} x2={350 + u} y2={base + 5} />
      </g>
      <T x={350 + u / 2} y={base - 10} text="1cm" color={MUTED} />
    </Frame>
  );
}

/** prop step9：箱1つと、えんぴつ3本。代金の合計も1本のねだんも書かない。 */
export function E5CPropBox() {
  const pencil = (y: number) => (
    <g key={y} stroke={INK} strokeWidth="1.2">
      <rect x={252} y={y} width={112} height={12} fill={BLUE_FILL} />
      <rect x={244} y={y} width={8} height={12} fill={WARM} />
      <path d={`M 364 ${y} L 384 ${y + 6} L 364 ${y + 12} Z`} fill={WHITE} />
      <path d={`M 378 ${y + 4.2} L 384 ${y + 6} L 378 ${y + 7.8} Z`} fill={INK} />
    </g>
  );
  return (
    <Frame w={440} h={118} label="左に、からの箱が1つ。右に、えんぴつが3本" caption="6本入りにすると、この図はどう変わる？">
      <path d="M 52 40 L 68 22 H 196 L 180 40 Z" fill={WHITE} stroke={INK} strokeWidth="1.4" />
      <path d="M 180 40 L 196 22 V 62 L 180 80 Z" fill={WARM} stroke={INK} strokeWidth="1.4" />
      <rect x={52} y={40} width={128} height={40} fill={WARM} stroke={INK} strokeWidth="1.4" />
      <T x={120} y={106} text="箱" />
      {[24, 46, 68].map(pencil)}
      <T x={314} y={106} text="えんぴつ" />
      <T x={220} y={58} text="と" color={MUTED} size={15} />
    </Frame>
  );
}

/* ===================== e5_change2_01 ===================== */

/** ストロー1本。両はしを少しあけて、1本ずつに見えるようにする。 */
function Straw({ x1, y1, x2, y2, color = BLUE }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const L = Math.hypot(x2 - x1, y2 - y1);
  const gx = ((x2 - x1) / L) * 5;
  const gy = ((y2 - y1) / L) * 5;
  return <line x1={x1 + gx} y1={y1 + gy} x2={x2 - gx} y2={y2 - gy} stroke={color} strokeWidth="5" strokeLinecap="round" />;
}

/** chg step1：正方形が3こつながった形（ストロー10本）。 */
export function E5CChgSquares() {
  const a = 72;
  const x0 = 112;
  const y0 = 16;
  return (
    <Frame w={440} h={104} label="ストローで作った正方形が、横に3こつながっている。となりあう正方形は、間の1本をいっしょに使っている" caption="正方形をもう1つつなげると、ストローは何本ふえる？">
      {[0, 1, 2, 3].map((k) => (
        <Straw key={`v${k}`} x1={x0 + k * a} y1={y0} x2={x0 + k * a} y2={y0 + a} />
      ))}
      {[0, 1, 2].map((k) => (
        <g key={`h${k}`}>
          <Straw x1={x0 + k * a} y1={y0} x2={x0 + (k + 1) * a} y2={y0} />
          <Straw x1={x0 + k * a} y1={y0 + a} x2={x0 + (k + 1) * a} y2={y0 + a} />
        </g>
      ))}
    </Frame>
  );
}

/** chg step3・derivation：はじめの1本と、コの字の3本組を少しはなしてかく。組の数や本数は書かない。 */
export function E5CChgGroups() {
  const a = 62;
  const gap = 24;
  const y0 = 16;
  const x0 = 36;
  const gx = (k: number) => x0 + gap + k * (a + gap);
  return (
    <Frame w={440} h={96} label="左はしに、ストローが1本立っている。その右に、上と右と下の3本でできたコの字の組が、少しずつはなれてならび、右へ続いている" caption="正方形がふえるとき、ふえるのはどこ？ 変わらないのはどこ？">
      <Straw x1={x0} y1={y0} x2={x0} y2={y0 + a} color={RED} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <Straw x1={gx(k)} y1={y0} x2={gx(k) + a} y2={y0} />
          <Straw x1={gx(k) + a} y1={y0} x2={gx(k) + a} y2={y0 + a} />
          <Straw x1={gx(k)} y1={y0 + a} x2={gx(k) + a} y2={y0 + a} />
        </g>
      ))}
      <T x={gx(4) + 8} y={y0 + a / 2 + 6} text="…" size={20} />
    </Frame>
  );
}

/** chg step7：道の上の兄と弟。600m＝300、矢じるしは1分に進む道のり（180m＝90・60m＝30）で、長さの比は正しい。 */
export function E5CChgChase() {
  const road = 92;
  const ani = 44;
  const oto = ani + 300;
  const person = (x: number, s: number, color: string) => (
    <g stroke={INK} strokeWidth="1.2" fill={color}>
      <path d={`M ${x - 8 * s} ${road} L ${x - 5 * s} ${road - 22 * s} H ${x + 5 * s} L ${x + 8 * s} ${road} Z`} />
      <circle cx={x} cy={road - 28 * s} r={7 * s} />
    </g>
  );
  const arrow = (x: number, len: number, color: string) => (
    <g stroke={color} strokeWidth="2.4" fill="none">
      <line x1={x} y1={road + 14} x2={x + len} y2={road + 14} />
      <path d={`M ${x + len - 7} ${road + 9} L ${x + len} ${road + 14} L ${x + len - 7} ${road + 19}`} />
    </g>
  );
  return (
    <Frame w={440} h={136} label="まっすぐな道。左に兄、600メートル先の右に弟がいる。2人とも右へ進む。1分に、兄は180メートル、弟は60メートル進む" caption="1分たつと、2人の間の道のりはどうなる？">
      <g stroke={MUTED} strokeWidth="1.2">
        <line x1={ani} y1={30} x2={oto} y2={30} />
        <line x1={ani} y1={25} x2={ani} y2={35} />
        <line x1={oto} y1={25} x2={oto} y2={35} />
      </g>
      <T x={(ani + oto) / 2} y={22} text="600m" />
      <line x1={14} y1={road} x2={426} y2={road} stroke={INK} strokeWidth="1.8" />
      {person(ani, 1.1, BLUE_FILL)}
      {person(oto, 0.9, WARM)}
      <T x={ani + 24} y={road - 18} text="兄" size={15} />
      <T x={oto + 22} y={road - 14} text="弟" size={15} />
      {arrow(ani, 90, BLUE)}
      {arrow(oto, 30, RED)}
      <T x={ani + 45} y={road + 34} text="1分に180m" />
      <T x={oto + 15} y={road + 34} text="1分に60m" />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E5C_FIGURES: Record<string, () => ReactElement> = {
  "<<E5C_PROP_TABLE>>": E5CPropTable,
  "<<E5C_PROP_SQUARES>>": E5CPropSquares,
  "<<E5C_PROP_BOX>>": E5CPropBox,
  "<<E5C_CHG_SQUARES>>": E5CChgSquares,
  "<<E5C_CHG_GROUPS>>": E5CChgGroups,
  "<<E5C_CHG_CHASE>>": E5CChgChase,
};
