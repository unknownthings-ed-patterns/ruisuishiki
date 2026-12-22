/**
 * 小学校算数 6年「比／比例と反比例」の図（背骨 docs/elementary_relation_design.md 系列8・9）。
 *
 * step1・質的変化 step にだけ図を置く（計5枚）。図に答えや、答えと同じ数字は書かない。
 * スプーンの数・帯の区切り・長方形の辺の比は問題文と一致させる。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 6年までの漢字で、問いの形で終える（SVG の中ではふりがなが描けない）。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E6C_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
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
/** 絵の具の色。暗い画面でも「青」「白」に見えるよう、画面の色によらず固定する。 */
const PAINT_BLUE = "#5b93dc";
const PAINT_WHITE = "#ffffff";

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
function V({ x, y, v, after = "", size = 15 }: { x: number; y: number; v: string; after?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={INK} textAnchor="middle">
      <tspan fontStyle="italic" fontFamily="KaTeX_Math, 'Times New Roman', serif" fontSize={size + 3}>
        {v}
      </tspan>
      {after}
    </text>
  );
}

/** 絵の具をのせたスプーン。(x, y) はさじの中心。 */
function Spoon({ x, y, paint }: { x: number; y: number; paint: string }) {
  return (
    <g stroke={INK} strokeWidth="1.3">
      <line x1={x} y1={y + 13} x2={x} y2={y + 42} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={x} cy={y} rx={12} ry={15} fill={WHITE} />
      <ellipse cx={x} cy={y} rx={8.5} ry={11.5} fill={paint} strokeWidth="0.9" />
    </g>
  );
}

/* ===================== e6_ratio_01 ===================== */

/** ratio step1：青3ばい・白4はい。 */
export function E6CRatioSpoons() {
  return (
    <Frame w={440} h={98} label="青い絵の具をのせたスプーンが3本、白い絵の具をのせたスプーンが4本ならんでいる" caption="白を1とみると、青はいくつにあたる？">
      <T x={30} y={48} text="青" color={BLUE} size={15} bold />
      {[0, 1, 2].map((k) => (
        <Spoon key={k} x={66 + k * 36} y={34} paint={PAINT_BLUE} />
      ))}
      <line x1={196} y1={14} x2={196} y2={86} stroke={MUTED} strokeDasharray="4 4" />
      <T x={236} y={48} text="白" size={15} bold />
      {[0, 1, 2, 3].map((k) => (
        <Spoon key={k} x={272 + k * 36} y={34} paint={PAINT_WHITE} />
      ))}
    </Frame>
  );
}

/** ratio step3・derivation：青3・白4の1まとまりと、空のまとまり2つ。 */
export function E6CRatioSets() {
  const W = 132;
  return (
    <Frame w={448} h={124} label="青3つと白4つを、1つのまとまりとしてかこんだ図。その右に、まだ何も入っていない、同じ大きさのわくが2つある" caption="同じ色のまま量をふやすには、わくに何を入れる？">
      {[0, 1, 2].map((k) => {
        const x = 12 + k * (W + 14);
        return (
          <g key={k}>
            <rect x={x} y={10} width={W} height={104} rx={12} fill={k === 0 ? WARM : "none"} stroke={k === 0 ? INK : MUTED} strokeWidth="1.5" strokeDasharray={k === 0 ? undefined : "6 5"} />
            {k === 0 && (
              <g>
                <T x={x + 17} y={45} text="青" size={13} />
                <T x={x + 17} y={90} text="白" size={13} />
                {[0, 1, 2].map((i) => (
                  <circle key={i} cx={x + 40 + i * 25} cy={40} r={10} fill={PAINT_BLUE} stroke={INK} strokeWidth="1.2" />
                ))}
                {[0, 1, 2, 3].map((i) => (
                  <circle key={i} cx={x + 40 + i * 25} cy={85} r={10} fill={PAINT_WHITE} stroke={INK} strokeWidth="1.2" />
                ))}
              </g>
            )}
          </g>
        );
      })}
    </Frame>
  );
}

/** ratio step8：8つに分けた帯（姉5・妹3）。全体が40まい。 */
export function E6CRatioBand() {
  const x0 = 28;
  const u = 48;
  const y = 48;
  const h = 36;
  const end = x0 + 8 * u;
  return (
    <Frame w={440} h={118} label="同じ大きさに区切った横長の帯。左の5つ分が姉、右の3つ分が妹で、色がちがう。帯の全体が40まい" caption="妹の分は、何を1とみたときの、どれだけ？">
      <g stroke={MUTED} strokeWidth="1.2">
        <line x1={x0} y1={32} x2={end} y2={32} />
        <line x1={x0} y1={26} x2={x0} y2={38} />
        <line x1={end} y1={26} x2={end} y2={38} />
      </g>
      <T x={(x0 + end) / 2} y={22} text="40まい" size={14} />
      <rect x={x0} y={y} width={5 * u} height={h} fill={BLUE_FILL} />
      <rect x={x0 + 5 * u} y={y} width={3 * u} height={h} fill={WARM} />
      {[1, 2, 3, 4, 5, 6, 7].map((k) => (
        <line key={k} x1={x0 + k * u} y1={y} x2={x0 + k * u} y2={y + h} stroke={INK} strokeWidth={k === 5 ? 2.4 : 0.9} />
      ))}
      <rect x={x0} y={y} width={8 * u} height={h} fill="none" stroke={INK} strokeWidth="1.5" />
      <T x={x0 + 2.5 * u} y={y + h + 20} text="姉" size={15} />
      <T x={x0 + 6.5 * u} y={y + h + 20} text="妹" size={15} />
    </Frame>
  );
}

/* ===================== e6_proportion_inverse_01 ===================== */

/** pi step1：x は1〜4、y は3の列だけ 45。ほかは空。 */
export function E6CPiTable() {
  const x = 40;
  const y = 10;
  const head = 104;
  const cell = 64;
  const rh = 38;
  return (
    <Frame w={440} h={96} label="はり金の長さエックスメートルと、重さワイグラムの表。エックスは1、2、3、4。ワイは、エックスが3のところだけ45と書いてあり、ほかは空いている" caption="たてに見ると、上の数と下の数はどうつながる？">
      <rect x={x} y={y} width={head} height={rh * 2} fill={SHADE} />
      <rect x={x + head + 2 * cell} y={y} width={cell} height={rh * 2} fill={WARM} />
      <g stroke={INK} fill="none">
        <rect x={x} y={y} width={head + 4 * cell} height={rh * 2} strokeWidth="1.5" />
        <line x1={x} y1={y + rh} x2={x + head + 4 * cell} y2={y + rh} strokeWidth="1.1" />
        {[0, 1, 2, 3].map((k) => (
          <line key={k} x1={x + head + k * cell} y1={y} x2={x + head + k * cell} y2={y + rh * 2} strokeWidth={k === 0 ? 1.4 : 0.9} />
        ))}
      </g>
      <V x={x + head / 2} y={y + 25} v="x" after=" (m)" />
      <V x={x + head / 2} y={y + rh + 25} v="y" after=" (g)" />
      {[1, 2, 3, 4].map((n) => (
        <T key={n} x={x + head + (n - 0.5) * cell} y={y + 25} text={String(n)} size={16} />
      ))}
      <T x={x + head + 2.5 * cell} y={y + rh + 25} text="45" size={16} />
    </Frame>
  );
}

/** pi step4・derivation：3×8の長方形（1cm＝18）と、たて6で右がまだ決まらない長方形（点線・右は開けておき、横の長さを読めないようにする）。 */
export function E6CPiRect() {
  const u = 18;
  const base = 134;
  const x1 = 52;
  const x2 = 286;
  const top1 = base - 3 * u;
  const top2 = base - 6 * u;
  return (
    <Frame w={440} h={164} label="左に、たて3センチ、横8センチの長方形。右に、たて6センチの長方形を点線でかいてある。横の長さは、はてな。どちらも面積は24平方センチメートル" caption="面積を変えずにたてを長くすると、横はどうなる？">
      <rect x={x1} y={top1} width={8 * u} height={3 * u} fill={BLUE_FILL} stroke={INK} strokeWidth="1.6" />
      <T x={x1 - 9} y={(top1 + base) / 2 + 5} text="3cm" anchor="end" />
      <T x={x1 + 4 * u} y={base + 19} text="8cm" />
      <T x={x1 + 4 * u} y={(top1 + base) / 2 + 5} text="24cm²" size={14} />
      <path d={`M ${x2 + 118} ${top2} H ${x2} V ${base} H ${x2 + 118}`} fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="6 5" />
      <T x={x2 - 9} y={(top2 + base) / 2 + 5} text="6cm" anchor="end" />
      <T x={x2 + 59} y={base + 20} text="?" size={17} color={RED} bold />
      <T x={x2 + 59} y={(top2 + base) / 2 + 5} text="24cm²" size={14} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E6C_FIGURES: Record<string, () => ReactElement> = {
  "<<E6C_RATIO_SPOONS>>": E6CRatioSpoons,
  "<<E6C_RATIO_SETS>>": E6CRatioSets,
  "<<E6C_RATIO_BAND>>": E6CRatioBand,
  "<<E6C_PI_TABLE>>": E6CPiTable,
  "<<E6C_PI_RECT>>": E6CPiRect,
};
