/**
 * 小学校算数 3年「数と計算」5 系列の図（背骨 docs/elementary_e3_number_design.md §2）。
 *
 * 3年は step1・質的変化だけに図を置く。図に答えは書かない。
 * 素材は一般的な「位の表」「数のカード（10000・1000…と書いた札）」「筆算の形」「数直線」
 * 「1L ます」「テープ図」。特定の教科書の数カード・色分け・段階づけ・場面は使わない。
 *
 * 図の中の文字（キャプション）は 3年の言葉で書き、問いの形で終える（Q5）。
 * SVG の中ではふりがなを描けないので、4年以上の字（位など）は図の中ではひらがなにする。
 * aria-label は読み上げ用のプレーンな日本語。
 *
 * Math.tsx の MathBody は E3_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 * 3年かけ算・わり算（別担当）は <<E3M_…>> で別の表。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const ACCENT = "var(--accent)";
const BLOCK = "color-mix(in oklch, var(--accent) 22%, transparent)";
const BLOCK2 = "color-mix(in oklch, var(--accent-warm) 30%, transparent)";
const WATER = "color-mix(in oklch, var(--accent) 30%, transparent)";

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
          <rect x={x + i * w} y={y} width={w} height={22} fill="color-mix(in oklch, var(--accent) 12%, transparent)" stroke={INK} strokeWidth="1.2" />
          <Text x={x + i * w + w / 2} y={y + 16} text={c} size={12} />
          <rect x={x + i * w} y={y + 22} width={w} height={h} fill="none" stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
    </g>
  );
}

/** 数を書いた札（10000・1000 など）。 */
function Card({ x, y, w, label, fill = BLOCK }: { x: number; y: number; w: number; label: string; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={16} rx={3} fill={fill} stroke={INK} strokeWidth="1" />
      <Text x={x + w / 2} y={y + 12} text={label} size={10} />
    </g>
  );
}

/* ===================== e3_ten_thousand_01 ===================== */

/** ten step1・derivation・辞書「一万の位」：一万 4・千 2・百 7・十 3・一 6 の札を位の表に。 */
export function E3ManTiles() {
  const cols = ["一万", "千", "百", "十", "一"];
  const counts = [4, 2, 7, 3, 6];
  const labels = ["10000", "1000", "100", "10", "1"];
  const W = 72;
  const L = 14;
  return (
    <Frame w={L * 2 + W * 5} h={176} label="一万、千、百、十、一の表。10000の札が4まい、1000の札が2まい、100の札が7まい、10の札が3まい、1の札が6まい" caption="数字で書くと、いくつ？">
      <PlaceHead x={L} y={6} cols={cols} w={W} h={146} />
      {counts.map((n, c) =>
        Array.from({ length: n }, (_, i) => (
          <Card key={`${c}-${i}`} x={L + c * W + 10} y={34 + i * 19} w={W - 20} label={labels[c]} />
        )),
      )}
    </Frame>
  );
}

/** ten step6：10000 まいの箱 4 つと 1000 まいのたば 7 つ。千のたばの数を問う。 */
export function E3ManBundle() {
  return (
    <Frame w={440} h={120} label="10000まい入りの箱が4つと、1000まいのたばが7つ" caption="1000まいのたばは、何たば？">
      {Array.from({ length: 4 }, (_, i) => (
        <g key={i}>
          <rect x={12 + i * 64} y={20} width={56} height={70} rx={4} fill={BLOCK} stroke={INK} strokeWidth="1.4" />
          <Text x={40 + i * 64} y={52} text="10000" size={12} bold />
          <Text x={40 + i * 64} y={68} text="まい" size={11} />
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <g key={`b${i}`}>
          <rect x={276 + (i % 4) * 40} y={20 + Math.floor(i / 4) * 40} width={34} height={32} rx={3} fill={BLOCK2} stroke={INK} strokeWidth="1.2" />
          <Text x={293 + (i % 4) * 40} y={34 + Math.floor(i / 4) * 40} text="1000" size={9} />
          <Text x={293 + (i % 4) * 40} y={46 + Math.floor(i / 4) * 40} text="まい" size={9} />
        </g>
      ))}
    </Frame>
  );
}

/** ten step7：位の表の上の段に 380、下の段（10倍）は空。 */
export function E3TimesTen() {
  const cols = ["一万", "千", "百", "十", "一"];
  const W = 56;
  const L = 70;
  const top = ["", "", "3", "8", "0"];
  return (
    <Frame w={L + W * 5 + 14} h={118} label="一万、千、百、十、一の表。上の段に380、下の段は10倍した数を書く空の段" caption="3と8は、どこへ動く？">
      <PlaceHead x={L} y={6} cols={cols} w={W} h={88} />
      <line x1={L} y1={72} x2={L + W * 5} y2={72} stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      <Text x={L - 8} y={56} text="380" size={14} anchor="end" bold />
      <Text x={L - 8} y={100} text="10倍" size={13} anchor="end" color={ACCENT} bold />
      {top.map((d, i) => (d ? <Text key={i} x={L + i * W + W / 2} y={57} text={d} size={20} bold /> : null))}
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={`e${i}`} x={L + i * W + 14} y={80} width={W - 28} height={24} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      ))}
    </Frame>
  );
}

/* ===================== e3_column_mental_01 ===================== */

/** col step1・derivation・辞書「筆算」：427＋356 の筆算の形（答えの段は空）。 */
export function E3ColForm() {
  const cols = ["百", "十", "一"];
  const W = 56;
  const L = 60;
  const r1 = ["4", "2", "7"];
  const r2 = ["3", "5", "6"];
  return (
    <Frame w={L + W * 3 + 30} h={150} label="百、十、一のくらいをそろえた筆算。上に427、下にたす356、線の下の答えの段は空" caption="一のくらいから計算すると？">
      <PlaceHead x={L} y={6} cols={cols} w={W} h={120} />
      {r1.map((d, i) => <Text key={`a${i}`} x={L + i * W + W / 2} y={56} text={d} size={22} bold />)}
      {r2.map((d, i) => <Text key={`b${i}`} x={L + i * W + W / 2} y={92} text={d} size={22} bold />)}
      <Text x={L - 14} y={92} text="＋" size={20} bold />
      <line x1={L - 24} y1={102} x2={L + W * 3} y2={102} stroke={INK} strokeWidth="2" />
      {Array.from({ length: 3 }, (_, i) => (
        <rect key={i} x={L + i * W + 14} y={108} width={W - 28} height={26} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      ))}
    </Frame>
  );
}

/** col step7・辞書「暗算」：50〜90 の数直線に 56 の点。27 をどう分けてとぶかを問う。 */
export function E3MentalJump() {
  const x0 = 30;
  const unit = 9; // 1 あたりの長さ
  const X = (v: number) => x0 + (v - 50) * unit;
  return (
    <Frame w={420} h={90} label="50から90までの数直線。56のところに点がある" caption="27を、どう分けてとぶ？">
      <line x1={X(50)} y1={50} x2={X(90)} y2={50} stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 41 }, (_, i) => {
        const v = 50 + i;
        const big = v % 10 === 0;
        return <line key={i} x1={X(v)} y1={big ? 40 : 45} x2={X(v)} y2={big ? 60 : 55} stroke={INK} strokeWidth={big ? 1.4 : 0.7} />;
      })}
      {[50, 60, 70, 80, 90].map((v) => <Text key={v} x={X(v)} y={78} text={String(v)} size={12} />)}
      <circle cx={X(56)} cy={50} r={5} fill={ACCENT} />
      <Text x={X(56)} y={30} text="56" size={14} color={ACCENT} bold />
    </Frame>
  );
}

/* ===================== e3_decimal_01 ===================== */

/** 1L ます（たて長）。div で等分の目もり、fill で下から何目もり分ぬるか。 */
function Masu({ x, y, w, h, div, fill, label }: { x: number; y: number; w: number; h: number; div: number; fill: number; label: string }) {
  const step = h / div;
  return (
    <g>
      <rect x={x} y={y + h - step * fill} width={w} height={step * fill} fill={WATER} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: div - 1 }, (_, i) => (
        <line key={i} x1={x} y1={y + step * (i + 1)} x2={x + w * 0.45} y2={y + step * (i + 1)} stroke={INK} strokeWidth="1" />
      ))}
      <Text x={x + w / 2} y={y - 8} text={label} size={13} bold />
    </g>
  );
}

/** dec step1・derivation・辞書「小数」：1L ますを 10 等分、水は 7 目もり分。 */
export function E3DecLitre() {
  return (
    <Frame w={240} h={230} label="1Lますを同じかさに10に分けた目もり。水は下から7目もり分まで入っている" caption="水は何L？">
      <Masu x={80} y={24} w={80} h={190} div={10} fill={7} label="1L" />
    </Frame>
  );
}

/** dec step5：0〜3 の数直線（0.1 の目もり）に 2.8 の点。 */
export function E3DecLine() {
  const x0 = 20;
  const unit = 13; // 0.1 あたり
  const X = (t: number) => x0 + t * unit; // t は 0.1 の何こ分
  return (
    <Frame w={430} h={96} label="0から3までの数直線。1目もりは0.1。2.8のところに矢じるしがある" caption="0.1の目もりは、何こ分？">
      <line x1={X(0)} y1={56} x2={X(30)} y2={56} stroke={INK} strokeWidth="1.6" />
      {Array.from({ length: 31 }, (_, i) => {
        const big = i % 10 === 0;
        const mid = i % 5 === 0;
        return <line key={i} x1={X(i)} y1={big ? 44 : mid ? 48 : 51} x2={X(i)} y2={big ? 68 : mid ? 64 : 61} stroke={INK} strokeWidth={big ? 1.4 : 0.7} />;
      })}
      {[0, 1, 2, 3].map((v) => <Text key={v} x={X(v * 10)} y={86} text={String(v)} size={13} />)}
      <path d={`M ${X(28)} 22 L ${X(28)} 40`} stroke={ACCENT} strokeWidth="2" />
      <polygon points={`${X(28) - 5},36 ${X(28) + 5},36 ${X(28)},44`} fill={ACCENT} />
      <Text x={X(28)} y={18} text="2.8" size={14} color={ACCENT} bold />
    </Frame>
  );
}

/* ===================== e3_fraction_01 ===================== */

/** frac step1・辞書「単位分数」：1L ますを 5 等分、1 つ分をぬる。 */
export function E3FracLitre() {
  return (
    <Frame w={240} h={230} label="1Lますを同じかさに5つに分けた目もり。下の1つ分に水が入っている。1Lは10dL" caption="1つ分は何dL？">
      <Masu x={80} y={24} w={80} h={190} div={5} fill={1} label="1L（10dL）" />
    </Frame>
  );
}

/** frac step6・derivation：1L と 2L の入れ物を、どちらも 5 等分して 1 つ分をぬる。 */
export function E3FracTwo() {
  return (
    <Frame w={320} h={300} label="左は1Lの入れ物、右は2Lの入れ物。どちらも同じかさに5つに分けて、下の1つ分に水が入っている。右の入れ物は左の2ばいの高さ" caption="どちらも5つに分けた1つ分。同じかさ？">
      <Masu x={60} y={164} w={80} h={120} div={5} fill={1} label="1L" />
      <Masu x={190} y={44} w={80} h={240} div={5} fill={1} label="2L" />
    </Frame>
  );
}

/* ===================== e3_box_equation_01 ===================== */

/** テープ図の 1 本。parts は [長さ, ラベル]。 */
function Tape({ x, y, parts, h = 30 }: { x: number; y: number; parts: [number, string][]; h?: number }) {
  let cx = x;
  return (
    <g>
      {parts.map(([w, lab], i) => {
        const el = (
          <g key={i}>
            <rect x={cx} y={y} width={w} height={h} fill={i % 2 === 0 ? BLOCK : BLOCK2} stroke={INK} strokeWidth="1.4" />
            <Text x={cx + w / 2} y={y + h / 2 + 5} text={lab} size={14} bold />
          </g>
        );
        cx += w;
        return el;
      })}
    </g>
  );
}

function Brace({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  const m = (x1 + x2) / 2;
  return (
    <g>
      <path d={`M ${x1} ${y} q 0 -10 10 -10 L ${m - 8} ${y - 10} q 8 0 8 -8 q 0 8 8 8 L ${x2 - 10} ${y - 10} q 10 0 10 10`} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <Text x={m} y={y - 24} text={label} size={14} color={ACCENT} bold />
    </g>
  );
}

/** box step1・derivation・辞書「□を使った式」：テープ □まい と 18まい、ぜんぶで 45まい。 */
export function E3BoxTape() {
  return (
    <Frame w={360} h={110} label="テープ図。左のぶぶんは、はじめに持っていた四角のまい数、右のぶぶんはもらった18まい。上のかっこはぜんぶで45まい" caption="□は、ぜんたいかな？ ぶぶんかな？">
      <Brace x1={30} x2={330} y={50} label="ぜんぶで 45まい" />
      <Tape x={30} y={54} parts={[[180, "□まい"], [120, "18まい"]]} />
      <Text x={120} y={104} text="はじめ" size={12} color={MUTED} />
      <Text x={270} y={104} text="もらった" size={12} color={MUTED} />
    </Frame>
  );
}

/** box step5：□こずつ入ったふくろが 6 つ、ぜんぶで 42 こ。 */
export function E3BoxMult() {
  return (
    <Frame w={400} h={120} label="同じ数ずつ入ったふくろが6つ。どのふくろにも四角こ入っている。ぜんぶで42こ" caption="1ふくろは何こ？">
      <Brace x1={20} x2={380} y={50} label="ぜんぶで 42こ" />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <path d={`M ${28 + i * 60} 60 q -4 46 22 46 q 26 0 22 -46 z`} fill={BLOCK} stroke={INK} strokeWidth="1.3" />
          <Text x={50 + i * 60} y={90} text="□こ" size={13} bold />
        </g>
      ))}
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E3_FIGURES: Record<string, () => ReactElement> = {
  "<<E3_MAN_TILES>>": E3ManTiles,
  "<<E3_MAN_BUNDLE>>": E3ManBundle,
  "<<E3_TIMES_TEN>>": E3TimesTen,
  "<<E3_COL_FORM>>": E3ColForm,
  "<<E3_MENTAL_JUMP>>": E3MentalJump,
  "<<E3_DEC_LITRE>>": E3DecLitre,
  "<<E3_DEC_LINE>>": E3DecLine,
  "<<E3_FRAC_LITRE>>": E3FracLitre,
  "<<E3_FRAC_TWO>>": E3FracTwo,
  "<<E3_BOX_TAPE>>": E3BoxTape,
  "<<E3_BOX_MULT>>": E3BoxMult,
};
