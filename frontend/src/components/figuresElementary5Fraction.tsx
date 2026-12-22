/**
 * 小学校算数 5年「偶数と奇数／倍数と約数／分数と小数・整数の関係／分数のたし算とひき算」の図
 * （背骨 docs/elementary_e5_number_design.md 系列8〜11）。
 *
 * step1・質的変化 step にだけ図を置く（1系列3枚・計12枚）。図に答え（あまり・最小公倍数・分子や分母の□）は書かない。
 * 数えられるもの（あめ・束・テープ・目もり）の個数と長さの比は問題文と一致させる。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 5年までの漢字で、問いの形で終える。SVG の中ではふりがなが描けないので、6年以上の字は使わない。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E5F_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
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

function T({ x, y, text, anchor = "middle", color = INK, size = 13 }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor}>
      {text}
    </text>
  );
}

/** 横向きの寸法線（両はしに短い縦線）＋ラベル。 */
function Dim({ x1, x2, y, text }: { x1: number; x2: number; y: number; text: string }) {
  return (
    <g stroke={MUTED} strokeWidth="1.2">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <text x={(x1 + x2) / 2} y={y - 7} fontSize="13" fill={INK} stroke="none" textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

/** からのおさら（n人分）。 */
function Trays({ n, w, y }: { n: number; w: number; y: number }) {
  const step = w / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const cx = step * (i + 0.5);
        return (
          <g key={i}>
            <ellipse cx={cx} cy={y} rx={Math.min(46, step / 2 - 8)} ry={15} fill={WHITE} stroke={INK} strokeWidth="1.4" />
            <T x={cx} y={y + 32} text={`${i + 1}人目`} color={MUTED} size={12} />
          </g>
        );
      })}
    </g>
  );
}

/** 等分した帯。colored こ分だけ左から色をつける。 */
function Band({ x, y, w, h, n, colored = 0, fill = BLUE_FILL }: { x: number; y: number; w: number; h: number; n: number; colored?: number; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={WHITE} />
      {colored > 0 && <rect x={x} y={y} width={(w * colored) / n} height={h} fill={fill} />}
      {Array.from({ length: n - 1 }, (_, k) => (
        <line key={k} x1={x + ((k + 1) * w) / n} y1={y} x2={x + ((k + 1) * w) / n} y2={y + h} stroke={INK} strokeWidth="1" />
      ))}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth="1.5" />
    </g>
  );
}

/* ===================== e5_even_odd_01 ===================== */

/** eo step1：あめ17こ。組が見えないように、ばらばらにならべる。 */
export function E5FEoCandies() {
  const pos: [number, number][] = [
    [38, 34], [86, 62], [132, 26], [176, 70], [228, 34], [272, 78], [318, 30], [362, 66], [404, 28],
    [30, 88], [74, 112], [128, 96], [186, 118], [232, 92], [312, 108], [356, 116], [408, 94],
  ];
  return (
    <Frame w={440} h={136} label="あめが17こ、ばらばらにならんでいる" caption="2人で同じ数ずつ分けると、あまりは出る？">
      {pos.map(([x, y], k) => (
        <g key={k} stroke={INK} strokeWidth="1.1">
          <path d={`M ${x - 9} ${y} L ${x - 17} ${y - 6} V ${y + 6} Z`} fill={WARM} />
          <path d={`M ${x + 9} ${y} L ${x + 17} ${y - 6} V ${y + 6} Z`} fill={WARM} />
          <circle cx={x} cy={y} r={10} fill={WHITE} />
          <circle cx={x} cy={y} r={10} fill={WARM} />
        </g>
      ))}
    </Frame>
  );
}

/** eo step4・derivation：百の束2つ・十の束（数はかくれている）・ばら6こ。 */
export function E5FEoBundles() {
  const S = 60;
  return (
    <Frame w={440} h={104} label="100の束が2つある。10の束は、何こあるかがかくれていて、はてな、と書いてある。ばらは6こある" caption="2こずつの組に分けると、はみ出すのはどこ？">
      {[0, 1].map((k) => {
        const x0 = 16 + k * 70;
        return (
          <g key={k}>
            <rect x={x0} y={12} width={S} height={S} fill={SHADE} stroke={INK} strokeWidth="1.2" />
            {Array.from({ length: 9 }, (_, i) => (
              <g key={i} stroke={INK} strokeWidth="0.4">
                <line x1={x0 + ((i + 1) * S) / 10} y1={12} x2={x0 + ((i + 1) * S) / 10} y2={12 + S} />
                <line x1={x0} y1={12 + ((i + 1) * S) / 10} x2={x0 + S} y2={12 + ((i + 1) * S) / 10} />
              </g>
            ))}
          </g>
        );
      })}
      <rect x={174} y={6} width={126} height={72} rx={6} fill="none" stroke={MUTED} strokeWidth="1.3" strokeDasharray="5 4" />
      <rect x={190} y={12} width={8} height={S} fill={BLUE_FILL} stroke={INK} strokeWidth="1.2" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={190} y1={12 + ((i + 1) * S) / 10} x2={198} y2={12 + ((i + 1) * S) / 10} stroke={INK} strokeWidth="0.5" />
      ))}
      <T x={222} y={48} text="…" size={18} />
      <T x={264} y={50} text="？こ" size={18} />
      {Array.from({ length: 6 }, (_, k) => (
        <rect key={k} x={336 + (k % 3) * 26 + (k > 2 ? 8 : 0)} y={22 + Math.floor(k / 3) * 26} width={11} height={11} fill={WARM} stroke={INK} strokeWidth="1.1" />
      ))}
      <T x={81} y={96} text="100の束" color={MUTED} size={12} />
      <T x={237} y={96} text="10の束" color={MUTED} size={12} />
      <T x={372} y={96} text="ばら" color={MUTED} size={12} />
    </Frame>
  );
}

/** eo step7：2まいずつならべて1まいはみ出したカードが2人分。とちゅうは「…」で省く。 */
export function E5FEoPairs() {
  const card = (x: number, y: number, fill: string, key: string) => (
    <rect key={key} x={x} y={y} width={20} height={28} rx={2.5} fill={fill} stroke={INK} strokeWidth="1.2" />
  );
  const person = (x0: number, name: string, fill: string, color: string) => (
    <g>
      <T x={x0 + 87} y={18} text={name} color={color} />
      {[0, 1, 2].map((c) => [0, 1].map((r) => card(x0 + c * 26, 28 + r * 34, fill, `${c}-${r}`)))}
      <T x={x0 + 90} y={64} text="…" size={18} />
      {[0, 1].map((r) => card(x0 + 106, 28 + r * 34, fill, `e-${r}`))}
      {card(x0 + 132, 28, fill, "last")}
    </g>
  );
  return (
    <Frame w={440} h={102} label="2人のカードが、それぞれ2まいずつ組にしてならべてある。とちゅうは点で省かれていて、どちらの人のカードも、さいごに1まいだけはみ出している" caption="2人のカードを合わせると、はみ出しはどうなる？">
      {person(34, "1人目のカード", RED_FILL, RED)}
      {person(254, "2人目のカード", BLUE_FILL, BLUE)}
    </Frame>
  );
}

/* ===================== e5_lcm_01 ===================== */

/** lcm step1：2こ入りのパン1ふくろと3こ入りのゼリー1ふくろ。1こ分のはばは同じ。つづきは描かない。 */
export function E5FLcmRows() {
  const u = 36;
  const x0 = 76;
  return (
    <Frame w={440} h={122} label="上の列に、パンが2こ入ったふくろが1つ。下の列に、ゼリーが3こ入ったふくろが1つ。左はしがそろっていて、どちらの列も、右へつづく矢じるしがある" caption="ふくろをふやしていくと、2つの列はどこでそろう？">
      <T x={12} y={38} text="パン" anchor="start" />
      <T x={12} y={92} text="ゼリー" anchor="start" />
      <rect x={x0} y={12} width={2 * u} height={40} rx={8} fill="none" stroke={INK} strokeWidth="1.4" />
      {[0, 1].map((k) => (
        <ellipse key={k} cx={x0 + (k + 0.5) * u} cy={32} rx={13} ry={10} fill={WARM} stroke={INK} strokeWidth="1.1" />
      ))}
      <rect x={x0} y={66} width={3 * u} height={40} rx={8} fill="none" stroke={INK} strokeWidth="1.4" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M ${x0 + k * u + 8} ${77} H ${x0 + k * u + 28} L ${x0 + k * u + 25} ${96} H ${x0 + k * u + 11} Z`} fill={BLUE_FILL} stroke={INK} strokeWidth="1.1" />
      ))}
      {[
        [x0 + 2 * u + 10, 32],
        [x0 + 3 * u + 10, 86],
      ].map(([x, y], k) => (
        <g key={k} stroke={MUTED} strokeWidth="1.5" fill="none">
          <line x1={x} y1={y} x2={420} y2={y} strokeDasharray="5 5" />
          <path d={`M 412 ${y - 5} L 421 ${y} L 412 ${y + 5}`} />
        </g>
      ))}
      <line x1={x0} y1={6} x2={x0} y2={112} stroke={MUTED} strokeDasharray="3 3" />
    </Frame>
  );
}

/** lcm step3・derivation：4cmのテープと6cmのテープを、左はしをそろえて1本ずつ（長さの比は正しい）。 */
export function E5FLcmTapes() {
  const u = 20; // 1cm
  const x0 = 20;
  const row = (y: number, n: number, text: string, fill: string) => (
    <g>
      <rect x={x0} y={y} width={n * u} height={28} fill={fill} stroke={INK} strokeWidth="1.4" />
      {Array.from({ length: n - 1 }, (_, k) => (
        <line key={k} x1={x0 + (k + 1) * u} y1={y} x2={x0 + (k + 1) * u} y2={y + 6} stroke={INK} strokeWidth="0.9" />
      ))}
      <T x={x0 + (n * u) / 2} y={y + 21} text={text} />
      <g stroke={MUTED} strokeWidth="1.5" fill="none">
        <line x1={x0 + n * u + 8} y1={y + 14} x2={418} y2={y + 14} strokeDasharray="5 5" />
        <path d={`M 411 ${y + 9} L 420 ${y + 14} L 411 ${y + 19}`} />
      </g>
    </g>
  );
  return (
    <Frame w={440} h={98} label="4センチのテープと6センチのテープが、左はしをそろえて上下に1本ずつおいてある。どちらも、右へつづく矢じるしがある" caption="同じテープをつないでいくと、はじめてそろうのはどこ？">
      {row(12, 4, "4cm", RED_FILL)}
      {row(56, 6, "6cm", BLUE_FILL)}
      <line x1={x0} y1={4} x2={x0} y2={92} stroke={MUTED} strokeDasharray="3 3" />
    </Frame>
  );
}

/** lcm step7：たて12cm・横18cmの長方形（1cmの方眼）。正方形の切り方は描かない。 */
export function E5FGcdPaper() {
  const u = 12;
  const x0 = 92;
  const y0 = 28;
  return (
    <Frame w={400} h={182} label="1センチの方眼がかかれた、たて12センチ、横18センチの長方形の紙" caption="たてにも横にもあまりが出ない正方形は、どんな大きさ？">
      <rect x={x0} y={y0} width={18 * u} height={12 * u} fill={SHADE} />
      {Array.from({ length: 17 }, (_, k) => (
        <line key={`v${k}`} x1={x0 + (k + 1) * u} y1={y0} x2={x0 + (k + 1) * u} y2={y0 + 12 * u} stroke={INK} strokeWidth="0.5" />
      ))}
      {Array.from({ length: 11 }, (_, k) => (
        <line key={`h${k}`} x1={x0} y1={y0 + (k + 1) * u} x2={x0 + 18 * u} y2={y0 + (k + 1) * u} stroke={INK} strokeWidth="0.5" />
      ))}
      <rect x={x0} y={y0} width={18 * u} height={12 * u} fill="none" stroke={INK} strokeWidth="1.6" />
      <T x={x0 + 9 * u} y={18} text="18cm" />
      <T x={x0 - 10} y={y0 + 6 * u + 5} text="12cm" anchor="end" />
    </Frame>
  );
}

/* ===================== e5_fraction_decimal_01 ===================== */

/** fd step1：1mのテープ1本（切れ目なし）と、5人分のからのおさら。 */
export function E5FFdOne() {
  return (
    <Frame w={440} h={122} label="1メートルのテープが1本ある。切れ目はない。その下に、からのおさらが5まいある" caption="5人で同じ長さずつ分けると、1人分はどれだけ？">
      <Dim x1={30} x2={410} y={22} text="1m" />
      <rect x={30} y={34} width={380} height={24} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      <Trays n={5} w={440} y={82} />
    </Frame>
  );
}

/** fd step3・derivation：1mのテープ3本（切れ目なし）と、4人分のからのおさら。 */
export function E5FFdThree() {
  const m = 128;
  return (
    <Frame w={440} h={114} label="1メートルのテープが3本ならんでいる。切れ目はない。その下に、からのおさらが4まいある" caption="4人で同じ長さずつ分けると、1人分はどれだけ？">
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={20 + k * (m + 8)} y={14} width={m} height={26} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
          <T x={20 + k * (m + 8) + m / 2} y={32} text="1m" />
        </g>
      ))}
      <Trays n={4} w={440} y={70} />
    </Frame>
  );
}

/** fd step6：0から1の数直線。上に0.1ごとの目もり、下に8等分の目もり。3/8 の場所に印はつけない。 */
export function E5FFdLine() {
  const x0 = 24;
  const len = 392;
  const y = 58;
  return (
    <Frame w={440} h={112} label="0から1までの数直線。線の上がわには、1を10等分した目もりがあり、0.1から0.9までの数が書いてある。線の下がわには、1を8等分した目もりがあり、数は書かれていない" caption="下の目もり3つ分を、上の目もりで読むと？">
      <T x={x0} y={18} text="小数の目もり" anchor="start" color={RED} size={12} />
      <line x1={x0} y1={y} x2={x0 + len} y2={y} stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 11 }, (_, k) => (
        <g key={k}>
          <line x1={x0 + (k * len) / 10} y1={y} x2={x0 + (k * len) / 10} y2={y - 12} stroke={RED} strokeWidth="1.5" />
          <T x={x0 + (k * len) / 10} y={y - 17} text={k === 0 ? "0" : k === 10 ? "1" : `0.${k}`} size={12} />
        </g>
      ))}
      {Array.from({ length: 9 }, (_, k) => (
        <line key={k} x1={x0 + (k * len) / 8} y1={y} x2={x0 + (k * len) / 8} y2={y + 14} stroke={BLUE} strokeWidth="1.8" />
      ))}
      <T x={x0} y={y + 34} text="1を8等分した目もり" anchor="start" color={BLUE} size={12} />
    </Frame>
  );
}

/* ===================== e5_fraction_add_01 ===================== */

/** add step1：1Lのます2つ。左は2等分の1つ分、右は4等分の1つ分まで入っている。 */
export function E5FAddCups() {
  const H = 112;
  const W = 84;
  const y0 = 16;
  const cup = (x: number, n: number, fill: string) => (
    <g>
      <rect x={x} y={y0} width={W} height={H} fill={WHITE} />
      <rect x={x} y={y0 + H - H / n} width={W} height={H / n} fill={fill} />
      {Array.from({ length: n - 1 }, (_, k) => (
        <line key={k} x1={x} y1={y0 + ((k + 1) * H) / n} x2={x + W} y2={y0 + ((k + 1) * H) / n} stroke={INK} strokeWidth="1" />
      ))}
      <path d={`M ${x} ${y0} V ${y0 + H} H ${x + W} V ${y0}`} fill="none" stroke={INK} strokeWidth="1.8" />
      <line x1={x - 6} y1={y0} x2={x + W} y2={y0} stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      <T x={x - 10} y={y0 + 5} text="1L" anchor="end" />
      <T x={x + W / 2} y={y0 + H + 18} text={`${n}等分の目もり`} color={MUTED} size={12} />
    </g>
  );
  return (
    <Frame w={400} h={152} label="同じ大きさの1リットルのますが2つある。左のますは2等分した目もりで1つ分、右のますは4等分した目もりで1つ分まで、ジュースが入っている" caption="1つ分の大きさは同じ？ 合わせると何L？">
      {cup(74, 2, WARM)}
      {cup(252, 4, BLUE_FILL)}
    </Frame>
  );
}

/** add step3・derivation：同じ長さの帯2本。上は2等分の1つ分、下は3等分の1つ分に色。 */
export function E5FAddBands() {
  return (
    <Frame w={440} h={96} label="同じ長さの帯が上下に2本ある。上の帯は2等分した1つ分、下の帯は3等分した1つ分に、色がついている" caption="色のついたところをたすには、どんな目もりがあればいい？">
      <Band x={28} y={10} w={384} h={30} n={2} colored={1} fill={RED_FILL} />
      <Band x={28} y={54} w={384} h={30} n={3} colored={1} fill={BLUE_FILL} />
    </Frame>
  );
}

/** add step5：6等分の帯と18等分の帯（色なし）。 */
export function E5FAddSame() {
  return (
    <Frame w={440} h={96} label="同じ長さの帯が上下に2本ある。上の帯は6等分、下の帯は18等分されている。色はついていない" caption="上の3つ分と、下の9つ分。どこまでになる？">
      <T x={56} y={30} text="6等分" anchor="end" size={12} color={MUTED} />
      <T x={56} y={74} text="18等分" anchor="end" size={12} color={MUTED} />
      <Band x={64} y={10} w={360} h={30} n={6} />
      <Band x={64} y={54} w={360} h={30} n={18} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E5F_FIGURES: Record<string, () => ReactElement> = {
  "<<E5F_EO_CANDIES>>": E5FEoCandies,
  "<<E5F_EO_BUNDLES>>": E5FEoBundles,
  "<<E5F_EO_PAIRS>>": E5FEoPairs,
  "<<E5F_LCM_ROWS>>": E5FLcmRows,
  "<<E5F_LCM_TAPES>>": E5FLcmTapes,
  "<<E5F_GCD_PAPER>>": E5FGcdPaper,
  "<<E5F_FD_ONE>>": E5FFdOne,
  "<<E5F_FD_THREE>>": E5FFdThree,
  "<<E5F_FD_LINE>>": E5FFdLine,
  "<<E5F_ADD_CUPS>>": E5FAddCups,
  "<<E5F_ADD_BANDS>>": E5FAddBands,
  "<<E5F_ADD_SAME>>": E5FAddSame,
};
