/**
 * 小学校算数 4年「数と計算」A(1)(2)(4)(5) 4 系列の図（背骨 docs/elementary_e4_number_design.md）。
 *
 * step1・質的変化だけに図を置く（1系列3枚・計12枚）。図に答えは書かない。
 * 素材は一般的な「位の表」「数字カード」「数直線」「ねふだ」「テープ」「円の切れ」「帯」。
 *
 * 図の中の文字（キャプション）は 4年までの漢字で、問いの形で終える（Q5）。
 * SVG の中ではふりがなを描けないので、5年以上の字は使わない。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かない・答えを言わない）。
 *
 * Math.tsx の MathBody は E4_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 * 4年わり算・計算のきまり・小数×÷整数（別担当）は <<E4M_…>> で別の表。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const ACCENT = "var(--accent)";
const HEAD = "color-mix(in oklch, var(--accent) 12%, transparent)";
const BLOCK = "color-mix(in oklch, var(--accent) 22%, transparent)";
const BLOCK2 = "color-mix(in oklch, var(--accent-warm) 30%, transparent)";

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

function Text({ x, y, text, size = 13, anchor = "middle", color = INK, bold = false }: { x: number; y: number; text: string; size?: number; anchor?: "start" | "middle" | "end"; color?: string; bold?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

/** 位の表の見出しと枠。 */
function PlaceHead({ x, y, cols, w, h }: { x: number; y: number; cols: string[]; w: number; h: number }) {
  return (
    <g>
      {cols.map((c, i) => (
        <g key={i}>
          <rect x={x + i * w} y={y} width={w} height={22} fill={HEAD} stroke={INK} strokeWidth="1.2" />
          <Text x={x + i * w + w / 2} y={y + 16} text={c} size={12} />
          <rect x={x + i * w} y={y + 22} width={w} height={h} fill="none" stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
    </g>
  );
}

/** 数字を入れる空のます（点線）。 */
function Empty({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />;
}

/** たての分数。 */
function Frac({ x, y, n, d, size = 12 }: { x: number; y: number; n: string; d: string; size?: number }) {
  const half = size * 0.55;
  return (
    <g>
      <Text x={x} y={y - 4} text={n} size={size} />
      <line x1={x - half} y1={y} x2={x + half} y2={y} stroke={INK} strokeWidth="1.1" />
      <Text x={x} y={y + size} text={d} size={size} />
    </g>
  );
}

/* ===================== e4_oku_cho_01 ===================== */

/** oku step1・辞書「億」：一億〜一の位の表に 2億5000万。 */
export function E4OkuTable() {
  const cols = ["一億", "千万", "百万", "十万", "一万", "千", "百", "十", "一"];
  const digits = ["2", "5", "0", "0", "0", "0", "0", "0", "0"];
  const W = 46;
  const L = 12;
  return (
    <Frame w={L * 2 + W * 9} h={72} label="一億の位から一の位までの表。一億の位に2、千万の位に5、ほかの位は0" caption="1000万のまとまりは、何こある？">
      <PlaceHead x={L} y={6} cols={cols} w={W} h={40} />
      {digits.map((d, i) => (
        <Text key={i} x={L + i * W + W / 2} y={56} text={d} size={22} bold={d !== "0"} color={d === "0" ? MUTED : INK} />
      ))}
    </Frame>
  );
}

/** oku step3・derivation・辞書「兆」：4けたごとの空の位の表（億・万・名前なし）。 */
export function E4FourDigits() {
  const sub = ["千", "百", "十", "一"];
  const groups = ["億", "万", ""];
  const W = 34;
  const L = 12;
  return (
    <Frame w={L * 2 + W * 12} h={98} label="4けたごとに太い線で区切った空の表。左から億のところ、万のところ、名前のないところ。どの区切りの中も、千、百、十、一とならぶ" caption="右はしから数字を入れていくと、どこまで入る？">
      {groups.map((g, i) => (
        <g key={i}>
          <rect x={L + i * W * 4} y={6} width={W * 4} height={24} fill={i % 2 === 0 ? BLOCK : BLOCK2} stroke={INK} strokeWidth="1.2" />
          {g && <Text x={L + i * W * 4 + W * 2} y={24} text={g} size={15} bold />}
        </g>
      ))}
      <PlaceHead x={L} y={30} cols={[...sub, ...sub, ...sub]} w={W} h={40} />
      {Array.from({ length: 4 }, (_, i) => (
        <line key={i} x1={L + i * W * 4} y1={6} x2={L + i * W * 4} y2={92} stroke={INK} strokeWidth="2.6" />
      ))}
    </Frame>
  );
}

/** oku step9：空の10ますと、0〜9 の数字カード10まい。 */
export function E4TenCards() {
  const W = 40;
  const L = 12;
  return (
    <Frame w={L * 2 + W * 10} h={124} label="数字を入れる空のますが10こ、横にならんでいる。その下に、0から9までの数字カードが1まいずつ、合わせて10まい" caption="いちばん左のますには、どのカードを入れる？">
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={L + i * W + 3} y={8} width={W - 6} height={42} fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="4 3" />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <g key={`c${i}`}>
          <rect x={L + i * W + 4} y={74} width={W - 8} height={42} rx={4} fill={BLOCK} stroke={INK} strokeWidth="1.2" />
          <Text x={L + i * W + W / 2} y={102} text={String(i)} size={20} bold />
        </g>
      ))}
    </Frame>
  );
}

/* ===================== e4_rounding_01 ===================== */

/** round step1・辞書「がい数」：30000〜40000 の数直線（1目もり1000）に 38200 の矢じるし。 */
export function E4RoundLine() {
  const x0 = 40;
  const X = (v: number) => x0 + ((v - 30000) / 10000) * 360;
  return (
    <Frame w={440} h={100} label="30000から40000までの数直線。1目もりは1000。38200のところに矢じるしがある" caption="3万と4万の、どちらに近い？">
      <line x1={X(30000)} y1={58} x2={X(40000)} y2={58} stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 11 }, (_, i) => {
        const v = 30000 + i * 1000;
        const big = i % 10 === 0;
        const mid = i === 5;
        return <line key={i} x1={X(v)} y1={big ? 44 : mid ? 47 : 52} x2={X(v)} y2={big ? 72 : mid ? 69 : 64} stroke={INK} strokeWidth={big ? 1.6 : 1} />;
      })}
      <Text x={X(30000)} y={90} text="30000" size={13} />
      <Text x={X(40000)} y={90} text="40000" size={13} />
      <path d={`M ${X(38200)} 24 L ${X(38200)} 44`} stroke={ACCENT} strokeWidth="2" />
      <polygon points={`${X(38200) - 5},44 ${X(38200) + 5},44 ${X(38200)},54`} fill={ACCENT} />
      <Text x={X(38200)} y={18} text="38200" size={14} color={ACCENT} bold />
    </Frame>
  );
}

/** round step3・derivation・辞書「四捨五入」：7万と8万の間に、千の位の数字 0〜9 の帯。 */
export function E4RoundStrip() {
  const W = 32;
  const L = 60;
  return (
    <Frame w={L * 2 + W * 10} h={92} label="左はしが7万、右はしが8万。その間に、千の位の数字の0から9までが、じゅんにならんだ帯" caption="7万のなかまと8万のなかまは、どこで分かれる？">
      <Text x={L + W * 5} y={18} text="千の位の数字" size={13} color={MUTED} />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x={L + i * W} y={30} width={W} height={36} fill={BLOCK} stroke={INK} strokeWidth="1.2" />
          <Text x={L + i * W + W / 2} y={54} text={String(i)} size={18} bold />
        </g>
      ))}
      <Text x={L - 10} y={54} text="7万" size={16} anchor="end" bold />
      <Text x={L + W * 10 + 10} y={54} text="8万" size={16} anchor="start" bold />
    </Frame>
  );
}

/** round step9：ねふだ 3 まい（340円・240円・440円）と千円さつ 1 まい。 */
export function E4PriceTags() {
  const prices = ["340円", "240円", "440円"];
  return (
    <Frame w={430} h={96} label="340円、240円、440円のねふだが1まいずつ。となりに千円さつが1まい" caption="千円で、全部買えるかな？">
      {prices.map((p, i) => (
        <g key={i}>
          <path d={`M ${14 + i * 84} 48 l 14 -22 h 60 v 44 h -60 z`} fill={BLOCK2} stroke={INK} strokeWidth="1.3" />
          <circle cx={27 + i * 84} cy={48} r={3} fill="var(--background)" stroke={INK} strokeWidth="1" />
          <Text x={59 + i * 84} y={53} text={p} size={14} bold />
        </g>
      ))}
      <rect x={288} y={20} width={128} height={58} rx={3} fill={BLOCK} stroke={INK} strokeWidth="1.4" />
      <rect x={294} y={26} width={116} height={46} rx={2} fill="none" stroke={INK} strokeWidth="0.7" />
      <Text x={352} y={56} text="千円" size={20} bold />
    </Frame>
  );
}

/* ===================== e4_decimal_place_01 ===================== */

/** place step1：リボンと 0.1m 目もり。はしの 0.1m を大きくして 10 等分した目もり（リボンは 6 目もり分）。 */
export function E4DecZoom() {
  const x0 = 24;
  const m = 160; // 1m
  const X = (cm: number) => x0 + (cm / 100) * m;
  const zx = 90; // 拡大図の左はし
  const zu = 26; // 0.01m
  return (
    <Frame w={470} h={186} label="上は、2mより長いリボンと、0.1mごとの目もり。下は、リボンのはしがある0.1m分を大きくして、10等分した目もり。リボンは、その6目もり分まである" caption="いちばん小さい1目もりは、何m？">
      <Text x={X(0)} y={13} text="0" size={12} />
      <Text x={X(100)} y={13} text="1m" size={12} />
      <Text x={X(200)} y={13} text="2m" size={12} />
      <line x1={X(0)} y1={30} x2={X(260)} y2={30} stroke={INK} strokeWidth="1.4" />
      {Array.from({ length: 27 }, (_, i) => {
        const big = i % 10 === 0;
        return <line key={i} x1={X(i * 10)} y1={30} x2={X(i * 10)} y2={big ? 18 : 24} stroke={INK} strokeWidth={big ? 1.5 : 0.8} />;
      })}
      <rect x={X(0)} y={34} width={X(246) - X(0)} height={20} fill={BLOCK2} stroke={INK} strokeWidth="1.1" />
      <rect x={X(240)} y={18} width={X(250) - X(240)} height={40} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <path d={`M ${X(240)} 58 L ${zx} 106 M ${X(250)} 58 L ${zx + zu * 10} 106`} stroke={ACCENT} strokeWidth="1" strokeDasharray="4 3" fill="none" />
      <rect x={zx} y={110} width={zu * 6} height={26} fill={BLOCK2} stroke={INK} strokeWidth="1.1" />
      <rect x={zx} y={106} width={zu * 10} height={50} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={`z${i}`} x1={zx + i * zu} y1={142} x2={zx + i * zu} y2={156} stroke={INK} strokeWidth={i % 10 === 0 ? 1.5 : 1} />
      ))}
      <path d={`M ${zx} 164 v 5 H ${zx + zu * 10} v -5`} fill="none" stroke={INK} strokeWidth="1" />
      <Text x={zx + zu * 5} y={183} text="0.1m" size={12} />
    </Frame>
  );
}

/** place step4・derivation：1・0.1・0.01・？ の位の表。となりへ「10等分」の矢じるし。 */
export function E4DecPlaces() {
  const cols = ["1", "0.1", "0.01", "？"];
  const W = 84;
  const L = 20;
  return (
    <Frame w={L * 2 + W * 4} h={112} label="1の位、0.1の位、0.01の位、名前をかくしたつぎの位がならぶ空の表。となりの位へ進むたびに10等分の矢じるしがある" caption="0.01を10等分すると、どんな位ができる？">
      {[0, 1, 2].map((i) => {
        const a = L + i * W + W / 2 + 8;
        const b = L + (i + 1) * W + W / 2 - 8;
        return (
          <g key={i}>
            <path d={`M ${a} 40 Q ${(a + b) / 2} 14 ${b} 36`} fill="none" stroke={ACCENT} strokeWidth="1.6" />
            <polygon points={`${b - 8},34 ${b},30 ${b + 1},40`} fill={ACCENT} />
            <Text x={(a + b) / 2} y={18} text="10等分" size={12} color={ACCENT} bold />
          </g>
        );
      })}
      <PlaceHead x={L} y={44} cols={cols} w={W} h={42} />
      {/* 小数点 */}
      <circle cx={L + W} cy={100} r={3.4} fill={INK} />
    </Frame>
  );
}

/** place step8：位の表（1・0.1・0.01・0.001）に、4.2 と 0.635 を入れる空の段。そろえ方は書かない。 */
export function E4DecAlign() {
  const cols = ["1", "0.1", "0.01", "0.001"];
  const W = 66;
  const L = 86;
  const rows = ["4.2", "0.635"];
  return (
    <Frame w={L + W * 4 + 20} h={118} label="1の位、0.1の位、0.01の位、0.001の位の表。4.2を入れる空のますと、0.635を入れる空のますがある" caption="それぞれの数字は、どの位に入る？">
      <PlaceHead x={L} y={6} cols={cols} w={W} h={84} />
      <line x1={L} y1={70} x2={L + W * 4} y2={70} stroke={INK} strokeWidth="1" />
      {rows.map((r, j) => (
        <g key={r}>
          <Text x={L - 12} y={55 + j * 42} text={r} size={17} anchor="end" bold />
          {cols.map((_, i) => (
            <Empty key={i} x={L + i * W + 16} y={36 + j * 42} w={W - 32} h={26} />
          ))}
          <circle cx={L + W} cy={62 + j * 42} r={3.2} fill={INK} />
        </g>
      ))}
    </Frame>
  );
}

/* ===================== e4_fraction_01 ===================== */

/** frac step1・辞書「仮分数」：1/5m のテープ 8 つと、1m のものさし。 */
export function E4FracTapes() {
  const U = 50;
  const L = 16;
  return (
    <Frame w={L * 2 + U * 8} h={108} label="5分の1メートルのテープが8つ、横につながっている。その下に、左はしをそろえた1メートルのものさし" caption="1mをこえた分は、テープいくつ分？">
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={L + i * U} y={8} width={U} height={42} fill={i % 2 === 0 ? BLOCK : BLOCK2} stroke={INK} strokeWidth="1.3" />
          <Frac x={L + i * U + U / 2 - 5} y={29} n="1" d="5" />
          <Text x={L + i * U + U / 2 + 9} y={34} text="m" size={12} />
        </g>
      ))}
      <rect x={L} y={64} width={U * 5} height={30} fill="none" stroke={ACCENT} strokeWidth="2" />
      <Text x={L + U * 2.5} y={84} text="1m" size={15} color={ACCENT} bold />
    </Frame>
  );
}

/** frac step3・derivation・辞書「帯分数」：円を4等分した切れが 13 こ、ばらばらに。 */
export function E4FracQuarters() {
  const r = 38;
  const gap = 58;
  return (
    <Frame w={430} h={112} label="円を同じ大きさに4つに分けた切れが、13こならんでいる" caption="ぴったり合わせると、円はいくつできる？">
      {Array.from({ length: 13 }, (_, k) => {
        const row = k < 7 ? 0 : 1;
        const col = row === 0 ? k : k - 7;
        const x = 22 + (row === 1 ? 28 : 0) + col * gap;
        const y = 48 + row * 54;
        return <path key={k} d={`M ${x} ${y} v ${-r} a ${r} ${r} 0 0 1 ${r} ${r} z`} fill={BLOCK} stroke={INK} strokeWidth="1.3" />;
      })}
    </Frame>
  );
}

/** frac step6・辞書「大きさの等しい分数」：4等分の帯（3つぬる）と、8等分の空の帯。 */
export function E4FracBands() {
  const T = 320;
  const L = 40;
  return (
    <Frame w={T + L * 2} h={120} label="同じ長さの帯が2本。上の帯は4等分して、左から3つぬってある。下の帯は8等分して、まだぬっていない" caption="下の帯を何こ分ぬると、上と同じ長さ？">
      <path d={`M ${L} 20 v -6 H ${L + T} v 6`} fill="none" stroke={INK} strokeWidth="1" />
      <rect x={L + T / 2 - 12} y={4} width={24} height={18} fill="var(--background)" />
      <Text x={L + T / 2} y={18} text="1" size={14} bold />
      {Array.from({ length: 4 }, (_, i) => (
        <rect key={i} x={L + (i * T) / 4} y={28} width={T / 4} height={32} fill={i < 3 ? BLOCK2 : "none"} stroke={INK} strokeWidth="1.4" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={`e${i}`} x={L + (i * T) / 8} y={76} width={T / 8} height={32} fill="none" stroke={INK} strokeWidth="1.4" />
      ))}
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E4_FIGURES: Record<string, () => ReactElement> = {
  "<<E4_OKU_TABLE>>": E4OkuTable,
  "<<E4_FOUR_DIGITS>>": E4FourDigits,
  "<<E4_TEN_CARDS>>": E4TenCards,
  "<<E4_ROUND_LINE>>": E4RoundLine,
  "<<E4_ROUND_STRIP>>": E4RoundStrip,
  "<<E4_PRICE_TAGS>>": E4PriceTags,
  "<<E4_DEC_ZOOM>>": E4DecZoom,
  "<<E4_DEC_PLACES>>": E4DecPlaces,
  "<<E4_DEC_ALIGN>>": E4DecAlign,
  "<<E4_FRAC_TAPES>>": E4FracTapes,
  "<<E4_FRAC_QUARTERS>>": E4FracQuarters,
  "<<E4_FRAC_BANDS>>": E4FracBands,
};
