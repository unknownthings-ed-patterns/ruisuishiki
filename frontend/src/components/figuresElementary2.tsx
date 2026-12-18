/**
 * 小学校算数 2年「数と計算」5 系列の図（背骨 docs/elementary_e2_number_design.md §2）。
 *
 * 2年は step1・質的変化だけに図を置く（裁定3 の例外は 1年だけ）。図に答えは書かない。
 * 素材は一般的な「100・10・1 のまとまり（方眼の板・棒・小さな正方形）」と
 * テープ図（ぜんたいと ぶぶん）。特定の教科書の数カード・色分け・場面は使わない。
 *
 * 図の中の文字（キャプション）は 2年の言葉で書き、問いの形で終える（Q5）。
 * aria-label は読み上げ用のプレーンな日本語。
 *
 * Math.tsx の MathBody は E2_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const ACCENT = "var(--accent)";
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

/** 1 の まとまり（小さな正方形）。 */
function One({ x, y, s = 8, fill = BLOCK }: { x: number; y: number; s?: number; fill?: string }) {
  return <rect x={x} y={y} width={s} height={s} fill={fill} stroke={INK} strokeWidth="1" />;
}

/** 10 の まとまり（たて 10 マスの棒）。 */
function Ten({ x, y, s = 8, fill = BLOCK }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s * 10} fill={fill} stroke={INK} strokeWidth="1.2" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={x} y1={y + (i + 1) * s} x2={x + s} y2={y + (i + 1) * s} stroke={INK} strokeWidth="0.5" />
      ))}
    </g>
  );
}

/** 100 の まとまり（10×10 の板）。 */
function Hundred({ x, y, s = 8, fill = BLOCK }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={s * 10} height={s * 10} fill={fill} stroke={INK} strokeWidth="1.3" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <line x1={x + (i + 1) * s} y1={y} x2={x + (i + 1) * s} y2={y + s * 10} stroke={INK} strokeWidth="0.4" />
          <line x1={x} y1={y + (i + 1) * s} x2={x + s * 10} y2={y + (i + 1) * s} stroke={INK} strokeWidth="0.4" />
        </g>
      ))}
    </g>
  );
}

/** 1000 の まとまり（100 の板を 10 まい かさねた 立方体の見取り図）。 */
function Thousand({ x, y, a = 54 }: { x: number; y: number; a?: number }) {
  const d = a * 0.4;
  return (
    <g stroke={INK} strokeWidth="1.3">
      <rect x={x} y={y + d} width={a} height={a} fill={BLOCK} />
      <polygon points={`${x},${y + d} ${x + d},${y} ${x + a + d},${y} ${x + a},${y + d}`} fill={BLOCK2} />
      <polygon points={`${x + a},${y + d} ${x + a + d},${y} ${x + a + d},${y + a} ${x + a},${y + a + d}`} fill="color-mix(in oklch, var(--accent) 35%, transparent)" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={x} y1={y + d + ((i + 1) * a) / 10} x2={x + a} y2={y + d + ((i + 1) * a) / 10} strokeWidth="0.4" />
      ))}
    </g>
  );
}

/** ばらの 1 を n こ、3 れつで ならべる。 */
function Ones({ n, x, y, s = 8, cols = 3 }: { n: number; x: number; y: number; s?: number; cols?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <One key={i} x={x + (i % cols) * (s + 4)} y={y + Math.floor(i / cols) * (s + 4)} s={s} />
      ))}
    </>
  );
}

function Tens({ n, x, y, s = 8, gap = 4 }: { n: number; x: number; y: number; s?: number; gap?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Ten key={i} x={x + i * (s + gap)} y={y} s={s} />
      ))}
    </>
  );
}

/* ===================== e2_three_digit_01 ===================== */

/** three step1・derivation・辞書「百のくらい」：100 が 2・10 が 4・1 が 7。 */
export function E2ThreeBlocks() {
  return (
    <Frame w={380} h={110} label="100のまとまりの板が2まい、10のまとまりの棒が4本、ばらの1が7こ" caption="ぜんぶで 何こ？">
      <Hundred x={14} y={14} />
      <Hundred x={102} y={14} />
      <Tens n={4} x={200} y={14} />
      <Ones n={7} x={268} y={30} />
    </Frame>
  );
}

/** three step5：100 が 2・10 が 8（ばら なし）。10 の まとまりの 数を問う。 */
export function E2ThreeRegroup() {
  return (
    <Frame w={360} h={110} label="100のまとまりの板が2まい、10のまとまりの棒が8本" caption="10の まとまりは 何こ？">
      <Hundred x={14} y={14} />
      <Hundred x={102} y={14} />
      <Tens n={8} x={200} y={14} />
    </Frame>
  );
}

/* ===================== e2_four_digit_01 ===================== */

/** four step1・derivation・辞書「千のくらい」：1000 が 3・100 が 1・10 が 5・1 が 6。 */
export function E2FourBlocks() {
  return (
    <Frame w={440} h={110} label="1000のまとまりの立方体が3こ、100のまとまりの板が1まい、10のまとまりの棒が5本、ばらの1が6こ" caption="ぜんぶで 何こ？">
      <Thousand x={10} y={14} />
      <Thousand x={86} y={14} />
      <Thousand x={162} y={14} />
      <Hundred x={244} y={20} s={7} />
      <Tens n={5} x={322} y={20} s={7} />
      <Ones n={6} x={384} y={40} s={7} cols={2} />
    </Frame>
  );
}

/** four step5：1000 が 4・100 が 7。100 の まとまりの 数を問う。 */
export function E2FourRegroup() {
  return (
    <Frame w={440} h={130} label="1000のまとまりの立方体が4こ、100のまとまりの板が7まい" caption="100の まとまりは 何こ？">
      {Array.from({ length: 4 }, (_, i) => <Thousand key={i} x={10 + i * 70} y={14} a={48} />)}
      {Array.from({ length: 7 }, (_, i) => (
        <Hundred key={`h${i}`} x={296 + (i % 4) * 34} y={20 + Math.floor(i / 4) * 40} s={3} />
      ))}
    </Frame>
  );
}

/* ===================== e2_column_01 ===================== */

/** 十のくらい・一のくらい（・百のくらい）の ひょうの わく。 */
function PlaceTable({ x, y, cols, w = 110, rowH = 96, rows }: { x: number; y: number; cols: string[]; w?: number; rowH?: number; rows: number }) {
  return (
    <g>
      {cols.map((c, i) => (
        <g key={i}>
          <rect x={x + i * w} y={y} width={w} height={22} fill="color-mix(in oklch, var(--accent) 12%, transparent)" stroke={INK} strokeWidth="1.2" />
          <Text x={x + i * w + w / 2} y={y + 16} text={c} size={12} />
          <rect x={x + i * w} y={y + 22} width={w} height={rowH * rows} fill="none" stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
      {Array.from({ length: rows - 1 }, (_, r) => (
        <line key={r} x1={x} y1={y + 22 + rowH * (r + 1)} x2={x + cols.length * w} y2={y + 22 + rowH * (r + 1)} stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      ))}
    </g>
  );
}

/** column step1・derivation：34 と 52 を 十のくらい・一のくらい の ひょうに。 */
export function E2ColumnBlocks() {
  const L = 60;
  return (
    <Frame w={300} h={222} label="十のくらいと一のくらいの表。上の段は34で、10の棒が3本とばらが4こ。下の段は52で、10の棒が5本とばらが2こ" caption="あわせて 何こ？">
      <PlaceTable x={L} y={6} cols={["十のくらい", "一のくらい"]} rows={2} rowH={96} />
      <Text x={L - 10} y={80} text="34" size={16} anchor="end" bold />
      <Text x={L - 10} y={176} text="52" size={16} anchor="end" bold />
      <Tens n={3} x={L + 30} y={36} s={7} />
      <Ones n={4} x={L + 140} y={60} s={9} cols={2} />
      <Tens n={5} x={L + 18} y={132} s={7} />
      <Ones n={2} x={L + 140} y={160} s={9} cols={2} />
    </Frame>
  );
}

/** column step6：63 を ひょうに。ここから 28 とる。 */
export function E2ColumnBorrow() {
  const L = 30;
  return (
    <Frame w={260} h={124} label="十のくらいと一のくらいの表に63。10の棒が6本と、ばらが3こ" caption="ここから 28 とると？">
      <PlaceTable x={L} y={6} cols={["十のくらい", "一のくらい"]} rows={1} rowH={96} />
      <Tens n={6} x={L + 14} y={34} s={7} gap={7} />
      <Ones n={3} x={L + 142} y={60} s={9} cols={3} />
    </Frame>
  );
}

/* ===================== e2_column_hundreds_01 ===================== */

/** hund step1・derivation：74 と 52 を 百・十・一 の ひょうに（百のくらいは 空）。 */
export function E2HundBlocks() {
  const L = 50;
  return (
    <Frame w={390} h={222} label="百のくらい、十のくらい、一のくらいの表。上の段は74で、10の棒が7本とばらが4こ。下の段は52で、10の棒が5本とばらが2こ。百のくらいの列はまだ空" caption="十のくらいが 10を こえたら？">
      <PlaceTable x={L} y={6} cols={["百のくらい", "十のくらい", "一のくらい"]} rows={2} rowH={96} />
      <Text x={L - 8} y={80} text="74" size={16} anchor="end" bold />
      <Text x={L - 8} y={176} text="52" size={16} anchor="end" bold />
      <Tens n={7} x={L + 116} y={36} s={7} gap={6} />
      <Ones n={4} x={L + 250} y={60} s={9} cols={2} />
      <Tens n={5} x={L + 124} y={132} s={7} gap={6} />
      <Ones n={2} x={L + 250} y={160} s={9} cols={2} />
    </Frame>
  );
}

/** hund step6：103 を ひょうに（十のくらいは 空）。ここから 47 とる。 */
export function E2HundZero() {
  const L = 20;
  return (
    <Frame w={370} h={124} label="百のくらい、十のくらい、一のくらいの表に103。100の板が1まい、十のくらいは何もない、ばらが3こ" caption="ここから 47 とると？">
      <PlaceTable x={L} y={6} cols={["百のくらい", "十のくらい", "一のくらい"]} rows={1} rowH={96} />
      <Hundred x={L + 15} y={34} />
      <Ones n={3} x={L + 252} y={60} s={9} cols={3} />
    </Frame>
  );
}

/* ===================== e2_part_whole_01 ===================== */

/** テープ図の 1 本。parts は [長さ, ラベル]。 */
function Tape({ x, y, parts, h = 30 }: { x: number; y: number; parts: [number, string][]; h?: number }) {
  let cx = x;
  return (
    <g>
      {parts.map(([w, lab], i) => {
        const el = (
          <g key={i}>
            <rect x={cx} y={y} width={w} height={h} fill={i % 2 === 0 ? BLOCK : BLOCK2} stroke={INK} strokeWidth="1.4" />
            <Text x={cx + w / 2} y={y + h / 2 + 5} text={lab} size={15} bold />
          </g>
        );
        cx += w;
        return el;
      })}
    </g>
  );
}

/** テープの 上（または 下）に つける かっこと ラベル。 */
function Brace({ x1, x2, y, label, up = true }: { x1: number; x2: number; y: number; label: string; up?: boolean }) {
  const s = up ? -1 : 1;
  const m = (x1 + x2) / 2;
  return (
    <g>
      <path d={`M ${x1} ${y} q 0 ${s * 10} 10 ${s * 10} L ${m - 8} ${y + s * 10} q 8 0 8 ${s * 8} q 0 ${-s * 8} 8 ${-s * 8} L ${x2 - 10} ${y + s * 10} q 10 0 10 ${-s * 10}`} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <Text x={m} y={up ? y - 24 : y + 34} text={label} size={14} color={ACCENT} bold />
    </g>
  );
}

/** pw step1・辞書「テープ図」：ぶぶん 24（赤）と 13（白）、ぜんたいは ？。 */
export function E2PwJoin() {
  return (
    <Frame w={360} h={110} label="テープ図。左のぶぶんは赤い花24本、右のぶぶんは白い花13本。上のかっこのぜんたいははてな" caption="ぜんぶで 何本？">
      <Brace x1={30} x2={330} y={50} label="ぜんたい ？本" />
      <Tape x={30} y={54} parts={[[194, "24本"], [106, "13本"]]} />
      <Text x={127} y={104} text="赤" size={12} color={MUTED} />
      <Text x={277} y={104} text="白" size={12} color={MUTED} />
    </Frame>
  );
}

/** pw step5・derivation：ぜんたい 52、ぶぶん ？（はじめ）と 14（あと）。 */
export function E2PwStart() {
  return (
    <Frame w={360} h={116} label="テープ図。上のかっこのぜんたいは52こ。テープの左のぶぶんは、はじめにひろったはてな、右のぶぶんはあとでひろった14こ" caption="はじめに ひろったのは 何こ？">
      <Brace x1={30} x2={330} y={50} label="ぜんぶで 52こ" />
      <Tape x={30} y={54} parts={[[220, "？こ"], [80, "14こ"]]} />
      <Text x={140} y={104} text="はじめ" size={12} color={MUTED} />
      <Text x={290} y={104} text="あと" size={12} color={MUTED} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E2_FIGURES: Record<string, () => ReactElement> = {
  "<<E2_THREE_BLOCKS>>": E2ThreeBlocks,
  "<<E2_THREE_REGROUP>>": E2ThreeRegroup,
  "<<E2_FOUR_BLOCKS>>": E2FourBlocks,
  "<<E2_FOUR_REGROUP>>": E2FourRegroup,
  "<<E2_COLUMN_BLOCKS>>": E2ColumnBlocks,
  "<<E2_COLUMN_BORROW>>": E2ColumnBorrow,
  "<<E2_HUND_BLOCKS>>": E2HundBlocks,
  "<<E2_HUND_ZERO>>": E2HundZero,
  "<<E2_PW_JOIN>>": E2PwJoin,
  "<<E2_PW_START>>": E2PwStart,
};
