/**
 * 小学校算数 4年「わり算の筆算(1)(2)／計算のきまり／小数のかけ算・わり算」の図
 * （背骨 docs/elementary_e4_mult_design.md）。
 *
 * step1・質的変化 step にだけ図を置く（1系列3枚・計12枚）。図に答え（商・積・代金・残り）は書かない。
 * 数えられるもの（束・ばら・まい数・びん）の個数は問題文と一致させる。
 * 誤った答えを問題文に書く step（わり算の筆算(1) step7）では、図でも誤りの場所を言わない。
 * キャプションは 4年までの漢字で、問いの形で終える。SVG の中ではふりがなが描けないので、5年以上の字は使わない。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E4M_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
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

/** えんぴつ1本（先のとがった細長い形）。 */
function Pencil({ x, y, w = 4, h = 56, fill = WARM }: { x: number; y: number; w?: number; h?: number; fill?: string }) {
  return (
    <path
      d={`M ${x} ${y + 7} L ${x + w / 2} ${y} L ${x + w} ${y + 7} V ${y + h} H ${x} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth="0.7"
    />
  );
}

/** えんぴつ10本の束（帯でまとめる）。はば 40。 */
function PencilBundle({ x, y, h = 56 }: { x: number; y: number; h?: number }) {
  return (
    <g>
      {Array.from({ length: 10 }, (_, k) => (
        <Pencil key={k} x={x + k * 4} y={y} h={h} />
      ))}
      <rect x={x - 1.5} y={y + h * 0.48} width={43} height={10} rx={2} fill={BLUE} />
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

/* ===================== e4_div_column1_01 ===================== */

/** div1 step1：えんぴつ10本の束が8つと、からのおさら4まい。 */
export function E4MDiv1Bundles() {
  return (
    <Frame w={420} h={150} label="えんぴつ10本の束が8つならんでいる。その下に、からのおさらが4まいある" caption="4人で同じ数ずつ分けると、1人分は何本？">
      {Array.from({ length: 8 }, (_, k) => (
        <PencilBundle key={k} x={14 + k * 50} y={8} />
      ))}
      <T x={210} y={82} text="1束＝10本" color={MUTED} size={12} />
      <Trays n={4} w={420} y={108} />
    </Frame>
  );
}

/** div1 step3・derivation：10本の束7つとばら8本。からのおさら3まい（ほどいた後は描かない）。 */
export function E4MDiv1Break() {
  return (
    <Frame w={440} h={152} label="えんぴつ10本の束が7つと、ばらのえんぴつが8本ならんでいる。その下に、からのおさらが3まいある" caption="3人で分けると、束はどうなる？ ばらは？">
      {Array.from({ length: 7 }, (_, k) => (
        <PencilBundle key={k} x={12 + k * 46} y={8} />
      ))}
      {Array.from({ length: 8 }, (_, k) => (
        <Pencil key={k} x={344 + k * 11} y={8} w={5} />
      ))}
      <T x={171} y={82} text="10本の束" color={MUTED} size={12} />
      <T x={385} y={82} text="ばら" color={MUTED} size={12} />
      <Trays n={3} w={440} y={110} />
    </Frame>
  );
}

/** div1 step7：100の束6つ・10の束1つ・ばら8こ。からのおさら3まい（誤りの場所は言わない）。 */
export function E4MDiv1Hundred() {
  const S = 44;
  return (
    <Frame w={440} h={150} label="100の束が6つ、10の束が1つ、ばらが8こならんでいる。その下に、からのおさらが3まいある" caption="3人で同じ数ずつ分けると、1人分は？">
      {Array.from({ length: 6 }, (_, k) => {
        const x0 = 10 + k * 50;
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
      <g>
        <rect x={332} y={12} width={8} height={S} fill={BLUE_FILL} stroke={INK} strokeWidth="1.2" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={332} y1={12 + ((i + 1) * S) / 10} x2={340} y2={12 + ((i + 1) * S) / 10} stroke={INK} strokeWidth="0.5" />
        ))}
      </g>
      {Array.from({ length: 8 }, (_, k) => (
        <rect key={k} x={370 + (k % 4) * 15} y={20 + Math.floor(k / 4) * 17} width={9} height={9} fill={WARM} stroke={INK} strokeWidth="1.1" />
      ))}
      <T x={157} y={74} text="100の束" color={MUTED} size={12} />
      <T x={336} y={74} text="10の束" color={MUTED} size={12} />
      <T x={397} y={74} text="ばら" color={MUTED} size={12} />
      <Trays n={3} w={440} y={102} />
    </Frame>
  );
}

/* ===================== e4_div_column2_01 ===================== */

/** div2 step1：10まいのまとまりが15こ。30まいずつの区切りは描かない。 */
export function E4MDiv2Cards() {
  return (
    <Frame w={440} h={74} label="カード10まいのまとまりが、15こならんでいる" caption="30まいずつ束にすると、何束できる？">
      {Array.from({ length: 15 }, (_, k) => {
        const x = 12 + k * 28;
        return (
          <g key={k}>
            <rect x={x + 4} y={8} width={19} height={32} rx={2} fill={WHITE} stroke={INK} strokeWidth="1" />
            <rect x={x + 2} y={10} width={19} height={32} rx={2} fill={WHITE} stroke={INK} strokeWidth="1" />
            <rect x={x} y={12} width={19} height={32} rx={2} fill={SHADE} stroke={INK} strokeWidth="1.2" />
            <T x={x + 9.5} y={32} text="10" size={11} />
          </g>
        );
      })}
      <T x={220} y={64} text="1つのまとまり＝10まい" color={MUTED} size={12} />
    </Frame>
  );
}

/** div2 step4・derivation：84cm のテープと、21cm のものさし（長さの比は正しい。何本分かは書かない）。 */
export function E4MDiv2Tape() {
  const u = 4.6; // 1cm
  const x0 = 26;
  return (
    <Frame w={440} h={118} label="84センチのテープがある。その下に、左はしをそろえて、21センチのものさしがおいてある" caption="21cmは、84cmの中に何本分ある？">
      <Dim x1={x0} x2={x0 + 84 * u} y={22} text="84cm" />
      <rect x={x0} y={34} width={84 * u} height={24} rx={3} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      <rect x={x0} y={68} width={21 * u} height={20} rx={2} fill={WARM} stroke={INK} strokeWidth="1.3" />
      {Array.from({ length: 20 }, (_, k) => (
        <line key={k} x1={x0 + (k + 1) * u} y1={68} x2={x0 + (k + 1) * u} y2={(k + 1) % 5 === 0 ? 78 : 73} stroke={INK} strokeWidth="0.7" />
      ))}
      <Dim x1={x0} x2={x0 + 21 * u} y={96} text="21cm" below />
    </Frame>
  );
}

/** div2 step8：上下2本の数直線（1こ25円で800円／1こ100円で3200円）。「？こ」の長さが同じ。 */
export function E4MDiv2Lines() {
  const x0 = 60;
  const len = 448; // 32 等分して 1 こ分が 14
  const one = len / 32;
  const row = (y: number, unit: string, all: string, color: string) => (
    <g>
      <line x1={x0} y1={y} x2={x0 + len} y2={y} stroke={INK} strokeWidth="1.6" />
      <line x1={x0} y1={y} x2={x0 + one} y2={y} stroke={color} strokeWidth="6" />
      {[0, one, len].map((d) => (
        <line key={d} x1={x0 + d} y1={y - 7} x2={x0 + d} y2={y + 7} stroke={INK} strokeWidth="1.4" />
      ))}
      <T x={x0 - 12} y={y + 5} text="0" anchor="end" />
      <T x={x0 + one - 6} y={y + 24} text={unit} anchor="start" color={color} />
      <T x={x0 + len} y={y + 24} text={all} />
    </g>
  );
  return (
    <Frame w={550} h={158} label="上下に2本の数直線がある。上は1こ25円で全部で800円、下は1こ100円で全部で3200円。どちらも、0から右はしまでの長さは同じで、はてなこ、と書いてある" caption="お金もねだんも4倍にすると、買える数は変わる？">
      <Dim x1={x0} x2={x0 + len} y={24} text="？こ" />
      {row(46, "1こ25円", "800円", RED)}
      <line x1={x0} y1={74} x2={x0} y2={96} stroke={MUTED} strokeDasharray="3 3" />
      <line x1={x0 + len} y1={76} x2={x0 + len} y2={96} stroke={MUTED} strokeDasharray="3 3" />
      <Dim x1={x0} x2={x0 + len} y={102} text="？こ" />
      {row(124, "1こ100円", "3200円", BLUE)}
    </Frame>
  );
}

/* ===================== e4_order_rules_01 ===================== */

/** rule step1：50m のロープ。12m と 18m を切り取った残り。 */
export function E4MRuleRope() {
  const u = 8;
  const x0 = 20;
  const parts = [
    { from: 0, n: 12, text: "12m", fill: RED_FILL },
    { from: 12, n: 18, text: "18m", fill: RED_FILL },
    { from: 30, n: 20, text: "残りは？", fill: BLUE_FILL },
  ];
  return (
    <Frame w={440} h={92} label="50メートルのロープのテープ図。左から12メートルと18メートルが切り取ったところで、右のところは、残りは、はてな、と書いてある" caption="切り取ったところを、ひとまとまりに見ると？">
      <Dim x1={x0} x2={x0 + 50 * u} y={22} text="50m" />
      {parts.map((p) => (
        <g key={p.from}>
          <rect x={x0 + p.from * u} y={34} width={p.n * u} height={28} fill={p.fill} stroke={INK} strokeWidth="1.4" />
          <T x={x0 + (p.from + p.n / 2) * u} y={53} text={p.text} />
        </g>
      ))}
      <T x={x0 + 15 * u} y={82} text="切り取ったところ" color={RED} size={12} />
    </Frame>
  );
}

/** rule step3・derivation：200円の箱1つと、60円のクッキー3まい（代金は書かない）。 */
export function E4MRuleBox() {
  return (
    <Frame w={420} h={112} label="200円の箱が1つと、1まい60円のクッキーが3まいある" caption="代金は、全部でいくら？">
      <path d="M 30 32 L 46 14 H 138 L 122 32 Z" fill={SHADE} stroke={INK} strokeWidth="1.4" />
      <path d="M 122 32 L 138 14 V 66 L 122 84 Z" fill={SHADE} stroke={INK} strokeWidth="1.4" />
      <rect x={30} y={32} width={92} height={52} fill={WHITE} stroke={INK} strokeWidth="1.4" />
      <T x={76} y={63} text="200円" size={15} />
      <T x={84} y={104} text="箱 1つ" color={MUTED} size={12} />
      {[0, 1, 2].map((k) => {
        const cx = 200 + k * 76;
        return (
          <g key={k}>
            <circle cx={cx} cy={50} r={30} fill={WARM} stroke={INK} strokeWidth="1.4" />
            {[
              [-14, -14],
              [12, -16],
              [-16, 14],
              [14, 15],
              [0, 21],
            ].map(([dx, dy], i) => (
              <circle key={i} cx={cx + dx} cy={50 + dy} r={2.6} fill={INK} />
            ))}
            <T x={cx} y={55} text="60円" size={14} />
          </g>
        );
      })}
      <T x={276} y={104} text="クッキー 3まい" color={MUTED} size={12} />
    </Frame>
  );
}

/** rule step7：100×6 の長方形（6だん）。右はしのはば2だけ色を変える（はばの比は正しい）。 */
export function E4MRuleCut() {
  const u = 3.8; // はば1
  const x0 = 24;
  const y0 = 36;
  const rowH = 16;
  return (
    <Frame w={440} h={168} label="横の長さが100で、6だんある長方形。右はしの、はば2のところだけ色がちがい、点線で切ってある。点線の左がわのはばは98" caption="98×6 は、100×6 とくらべて、どこがちがう？">
      <Dim x1={x0} x2={x0 + 100 * u} y={24} text="100" />
      <rect x={x0} y={y0} width={98 * u} height={6 * rowH} fill={SHADE} />
      <rect x={x0 + 98 * u} y={y0} width={2 * u} height={6 * rowH} fill={RED} />
      {Array.from({ length: 5 }, (_, k) => (
        <line key={k} x1={x0} y1={y0 + (k + 1) * rowH} x2={x0 + 100 * u} y2={y0 + (k + 1) * rowH} stroke={INK} strokeWidth="0.8" />
      ))}
      <rect x={x0} y={y0} width={100 * u} height={6 * rowH} fill="none" stroke={INK} strokeWidth="1.4" />
      <line x1={x0 + 98 * u} y1={y0 - 4} x2={x0 + 98 * u} y2={y0 + 6 * rowH + 8} stroke={INK} strokeDasharray="4 3" strokeWidth="1.3" />
      <Dim x1={x0} x2={x0 + 98 * u} y={146} text="98" below />
      <T x={x0 + 100 * u + 3} y={y0 + 6 * rowH + 18} text="2" anchor="start" color={RED} size={14} />
      <T x={x0 + 100 * u + 8} y={y0 + 3 * rowH} text="6" anchor="start" size={14} />
      <T x={x0 + 100 * u + 8} y={y0 + 3 * rowH + 15} text="だん" anchor="start" size={11} />
    </Frame>
  );
}

/* ===================== e4_decimal_int_01 ===================== */

/** dec step1：10等分の目もりのついた1Lのびん7本。どれも4目もり分（合計は書かない）。 */
export function E4MDecBottles() {
  const H = 80;
  const y0 = 26;
  return (
    <Frame w={440} h={130} label="1リットルのびんが7本ならんでいる。どのびんにも、1リットルを10に等分した目もりがあり、下から4目もりまでジュースが入っている" caption="ジュースは、0.1Lの目もりで何こ分？ 全部で何L？">
      {Array.from({ length: 7 }, (_, b) => {
        const x = 40 + b * 56;
        return (
          <g key={b}>
            <rect x={x + 9} y={y0 - 12} width={18} height={12} fill={WHITE} stroke={INK} strokeWidth="1.2" />
            <rect x={x} y={y0} width={36} height={H} rx={2} fill={WHITE} stroke="none" />
            <rect x={x} y={y0 + H * 0.6} width={36} height={H * 0.4} fill={WARM} />
            {Array.from({ length: 9 }, (_, k) => (
              <line key={k} x1={x} y1={y0 + ((k + 1) * H) / 10} x2={x + (k === 4 ? 18 : 12)} y2={y0 + ((k + 1) * H) / 10} stroke={INK} strokeWidth="0.9" />
            ))}
            <rect x={x} y={y0} width={36} height={H} rx={2} fill="none" stroke={INK} strokeWidth="1.4" />
          </g>
        );
      })}
      <T x={34} y={y0 + 5} text="1L" anchor="end" size={12} />
      <T x={220} y={124} text="1目もり＝0.1L" color={MUTED} size={12} />
    </Frame>
  );
}

/** dec step5・derivation：1mのテープ5本と、0.1mのテープ2つ（長さの比は正しい）。 */
export function E4MDecRibbon() {
  const m = 74;
  return (
    <Frame w={440} h={72} label="1メートルのテープが5本と、0.1メートルの短いテープが2つならんでいる" caption="4人で同じ長さずつ分けると、1人分は何m？">
      {Array.from({ length: 5 }, (_, k) => (
        <g key={k}>
          <rect x={10 + k * (m + 5)} y={14} width={m} height={24} fill={BLUE_FILL} stroke={INK} strokeWidth="1.3" />
          <T x={10 + k * (m + 5) + m / 2} y={31} text="1m" />
        </g>
      ))}
      {[0, 1].map((k) => (
        <rect key={k} x={410 + k * 13} y={14} width={m / 10} height={24} fill={RED_FILL} stroke={INK} strokeWidth="1.2" />
      ))}
      <T x={434} y={56} text="0.1mが2つ" anchor="end" size={12} color={RED} />
    </Frame>
  );
}

/** dec step8：1mのテープ7本と、4人分のからのおさら。 */
export function E4MDecTape() {
  const m = 52;
  return (
    <Frame w={440} h={116} label="1メートルのテープが7本ならんでいる。その下に、からのおさらが4まいある" caption="4人で全部を分けきるには、残りをどうする？">
      {Array.from({ length: 7 }, (_, k) => (
        <g key={k}>
          <rect x={20 + k * (m + 6)} y={12} width={m} height={22} fill={BLUE_FILL} stroke={INK} strokeWidth="1.3" />
          <T x={20 + k * (m + 6) + m / 2} y={28} text="1m" />
        </g>
      ))}
      <Trays n={4} w={440} y={70} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E4M_FIGURES: Record<string, () => ReactElement> = {
  "<<E4M_DIV1_BUNDLES>>": E4MDiv1Bundles,
  "<<E4M_DIV1_BREAK>>": E4MDiv1Break,
  "<<E4M_DIV1_HUNDRED>>": E4MDiv1Hundred,
  "<<E4M_DIV2_CARDS>>": E4MDiv2Cards,
  "<<E4M_DIV2_TAPE>>": E4MDiv2Tape,
  "<<E4M_DIV2_LINES>>": E4MDiv2Lines,
  "<<E4M_RULE_ROPE>>": E4MRuleRope,
  "<<E4M_RULE_BOX>>": E4MRuleBox,
  "<<E4M_RULE_CUT>>": E4MRuleCut,
  "<<E4M_DEC_BOTTLES>>": E4MDecBottles,
  "<<E4M_DEC_RIBBON>>": E4MDecRibbon,
  "<<E4M_DEC_TAPE>>": E4MDecTape,
};
