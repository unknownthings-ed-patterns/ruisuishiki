/**
 * 小学校算数 2年「かけ算の いみ／九九を つくる／分数（半分）」の図
 * （背骨 docs/elementary_e2_mult_design.md §4）。
 *
 * 2年は step1・質的変化 step にだけ図を置く（裁定3の例外は1年だけ）。
 * 例外：e2_half_01 step9 は形を見て判定する問題なので、図そのものが問題文。
 * 図に答え（合計・長さ・何ばい）は書かない。キャプションは 2年までの漢字で、問いの形で終える（Q5）。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かない）。
 *
 * Math.tsx の MathBody は E2M_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
const SHADE = "color-mix(in oklch, var(--accent) 40%, transparent)";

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

function Dot({ x, y, r = 8, fill }: { x: number; y: number; r?: number; fill: string }) {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={INK} strokeWidth="1.3" />;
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

function Tape({ x, y, len, fill, h = 22 }: { x: number; y: number; len: number; fill: string; h?: number }) {
  return <rect x={x} y={y} width={len} height={h} rx={3} fill={fill} stroke={INK} strokeWidth="1.4" />;
}

/* ===================== e2_mult_meaning_01 ===================== */

/** mult step1・derivation：おさら 4まい・いちご 3こずつ。 */
export function E2MMultPlates() {
  return (
    <Frame w={400} h={90} label="おさらが4まい。どのおさらにも、いちごが3こずつのっている" caption="いちごは ぜんぶで 何こ？">
      {Array.from({ length: 4 }, (_, i) => {
        const cx = 55 + i * 97;
        return (
          <g key={i}>
            <ellipse cx={cx} cy={50} rx={40} ry={20} fill={WHITE} stroke={INK} strokeWidth="1.5" />
            {[-16, 0, 16].map((dx, k) => (
              <Dot key={k} x={cx + dx} y={47} r={7} fill={RED} />
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

/** mult step4：長いす 4つ・子ども 3人、3人、5人、2人（そろっていない）。 */
export function E2MMultUneven() {
  const counts = [3, 3, 5, 2];
  return (
    <Frame w={420} h={92} label="長いすが4つ。すわっている子どもは、左から3人、3人、5人、2人で、そろっていない" caption="子どもは ぜんぶで 何人？">
      {counts.map((n, i) => {
        const x0 = 12 + i * 102;
        return (
          <g key={i}>
            <rect x={x0} y={56} width={94} height={12} rx={3} fill="color-mix(in oklch, var(--accent-warm) 30%, transparent)" stroke={INK} strokeWidth="1.3" />
            {Array.from({ length: n }, (_, k) => (
              <Dot key={k} x={x0 + 47 + (k - (n - 1) / 2) * 17} y={42} r={7} fill="color-mix(in oklch, var(--accent-warm) 55%, transparent)" />
            ))}
            <T x={x0 + 47} y={86} text={`${i + 1}つ目`} color={MUTED} size={12} />
          </g>
        );
      })}
    </Frame>
  );
}

/** mult step7：青 3cm・赤は青の4つ分（区切りの点線だけ。赤の長さは書かない）。 */
export function E2MMultTape() {
  const u = 24; // 1cm
  return (
    <Frame w={380} h={130} label="青いテープは3センチ。その下に、青いテープ4つ分の長さの赤いテープがあり、青の長さごとに点線で区切ってある。赤の長さは、はてな" caption="赤い テープは 何cm？">
      <T x={28} y={40} text="青" anchor="end" color={BLUE} />
      <Tape x={36} y={24} len={3 * u} fill="color-mix(in oklch, #3b78c9 35%, transparent)" />
      <Dim x1={36} x2={36 + 3 * u} y={16} text="3cm" />
      <T x={28} y={84} text="赤" anchor="end" color={RED} />
      <Tape x={36} y={68} len={12 * u} fill="color-mix(in oklch, #d9534f 30%, transparent)" />
      {[1, 2, 3].map((k) => (
        <line key={k} x1={36 + k * 3 * u} y1={68} x2={36 + k * 3 * u} y2={90} stroke={INK} strokeDasharray="3 3" />
      ))}
      <Dim x1={36} x2={36 + 12 * u} y={118} text="？cm" />
    </Frame>
  );
}

/* ===================== e2_times_table_01 ===================== */

/** tt step1・derivation：5この列が3つ（5×3＝15）と、ふえた 1つ分の列。 */
export function E2MTtFive() {
  return (
    <Frame w={340} h={150} label="5この点の列が3つあり、5かける3は15と書いてある。その下に、色のちがう5この点の列が1つふえている" caption="5×4 は いくつ？">
      {[0, 1, 2, 3].map((r) =>
        Array.from({ length: 5 }, (_, c) => (
          <Dot key={`${r}-${c}`} x={40 + c * 30} y={24 + r * 30} r={9} fill={r < 3 ? SHADE : RED} />
        )),
      )}
      <g stroke={MUTED} strokeWidth="1.4" fill="none">
        <path d="M 196 14 H 204 V 94 H 196" />
      </g>
      <T x={216} y={58} text="5×3＝15" anchor="start" />
      <T x={196} y={118} text="← 1つ分 ふえた" anchor="start" color={RED} />
    </Frame>
  );
}

/** tt step5：点の長方形（3だん × 7れつ）。よこに見る／たてに見る。 */
export function E2MTtArray() {
  return (
    <Frame w={340} h={140} label="点が、よこに7こずつ3だん、長方形にならんでいる。よこに見ると7が3つ、たてに見ると3が7つ" caption="よこに 見ると？ たてに 見ると？">
      {[0, 1, 2].map((r) =>
        Array.from({ length: 7 }, (_, c) => <Dot key={`${r}-${c}`} x={60 + c * 32} y={40 + r * 30} r={9} fill={SHADE} />),
      )}
      <rect x={44} y={26} width={226} height={28} rx={14} fill="none" stroke={RED} strokeWidth="1.6" />
      <T x={278} y={45} text="7こ" anchor="start" color={RED} />
      <rect x={46} y={24} width={28} height={92} rx={14} fill="none" stroke={BLUE} strokeWidth="1.6" strokeDasharray="4 3" />
      <T x={60} y={132} text="3こ" color={BLUE} />
    </Frame>
  );
}

/* ===================== e2_half_01 ===================== */

/** half step1・derivation：8cm の テープ、まん中に おり目（点線）。 */
export function E2MHalfTape8() {
  const u = 30;
  return (
    <Frame w={300} h={96} label="長さ8センチのテープ。まん中に、半分におったおり目の点線がある。左半分の長さは、はてな" caption="1つ分は 何cm？">
      <Dim x1={30} x2={30 + 8 * u} y={18} text="8cm" />
      <Tape x={30} y={30} len={8 * u} fill="color-mix(in oklch, var(--accent-warm) 35%, transparent)" h={26} />
      <line x1={30 + 4 * u} y1={24} x2={30 + 4 * u} y2={62} stroke={INK} strokeDasharray="4 3" strokeWidth="1.5" />
      <Dim x1={30} x2={30 + 4 * u} y={82} text="？cm" />
    </Frame>
  );
}

/** half step3：10cm を 3cm と 7cm に 切った（同じ長さではない）。 */
export function E2MHalfUnequal() {
  const u = 28;
  return (
    <Frame w={330} h={96} label="長さ10センチのテープを、3センチと7センチの2つに切った" caption="半分に するには、何cm うつす？">
      <Dim x1={20} x2={20 + 10 * u + 8} y={18} text="10cm" />
      <Tape x={20} y={30} len={3 * u} fill="color-mix(in oklch, #3b78c9 30%, transparent)" h={26} />
      <Tape x={28 + 3 * u} y={30} len={7 * u} fill="color-mix(in oklch, #d9534f 28%, transparent)" h={26} />
      <T x={20 + 1.5 * u} y={80} text="3cm" />
      <T x={28 + 6.5 * u} y={80} text="7cm" />
    </Frame>
  );
}

/** half step7：青 3cm・赤 12cm（左そろえ、区切りなし）。 */
export function E2MHalfTwoTapes() {
  const u = 24;
  return (
    <Frame w={390} h={84} label="青いテープは3センチ、赤いテープは12センチ。左をそろえてならべてある" caption="青は 赤の 何分の一？">
      <T x={28} y={30} text="青" anchor="end" color={BLUE} />
      <Tape x={36} y={14} len={3 * u} fill="color-mix(in oklch, #3b78c9 35%, transparent)" />
      <T x={44 + 3 * u} y={30} text="3cm" anchor="start" />
      <T x={28} y={70} text="赤" anchor="end" color={RED} />
      <Tape x={36} y={54} len={12 * u} fill="color-mix(in oklch, #d9534f 30%, transparent)" />
      <T x={44 + 12 * u} y={70} text="12cm" anchor="start" />
    </Frame>
  );
}

/** half step9：ア〜オ の 5つの形（色をぬった ところ）。 */
export function E2MHalfShapes() {
  const s = 64;
  const y = 20;
  const box = (x: number) => ({ x, y });
  const A = box(14);
  const B = box(96);
  const C = box(178);
  const D = { cx: 300, cy: y + s / 2 };
  const E = { cx: 382, cy: y + s / 2 };
  const r = s / 2;
  // オ：中心から右へずれた たての線（x = cx + 14）で分ける。左の大きいほうをぬらず、右の小さいほうをぬる
  const off = 14;
  const hy = Math.sqrt(r * r - off * off);
  return (
    <Frame w={430} h={118} label="5つの形。アは正方形をたてにまん中で分けて左をぬった。イは正方形をななめに分けて下の三角をぬった。ウは長方形を小さい部分と大きい部分に分けて小さいほうをぬった。エは円をまん中を通るたての線で分けて左をぬった。オは円を、まん中からはずれたたての線で分けて、小さいほうをぬった" caption="ぬった ところが 半分に なって いるのは いくつ？">
      {/* ア */}
      <rect x={A.x} y={A.y} width={s / 2} height={s} fill={SHADE} />
      <rect x={A.x} y={A.y} width={s} height={s} fill="none" stroke={INK} strokeWidth="1.5" />
      <line x1={A.x + s / 2} y1={A.y} x2={A.x + s / 2} y2={A.y + s} stroke={INK} strokeWidth="1.5" />
      {/* イ */}
      <polygon points={`${B.x},${B.y} ${B.x},${B.y + s} ${B.x + s},${B.y + s}`} fill={SHADE} />
      <rect x={B.x} y={B.y} width={s} height={s} fill="none" stroke={INK} strokeWidth="1.5" />
      <line x1={B.x} y1={B.y} x2={B.x + s} y2={B.y + s} stroke={INK} strokeWidth="1.5" />
      {/* ウ：長方形（はば 80）を 25 と 55 に */}
      <rect x={C.x} y={C.y + 8} width={25} height={s - 16} fill={SHADE} />
      <rect x={C.x} y={C.y + 8} width={80} height={s - 16} fill="none" stroke={INK} strokeWidth="1.5" />
      <line x1={C.x + 25} y1={C.y + 8} x2={C.x + 25} y2={C.y + s - 8} stroke={INK} strokeWidth="1.5" />
      {/* エ */}
      <path d={`M ${D.cx} ${D.cy - r} A ${r} ${r} 0 0 0 ${D.cx} ${D.cy + r} Z`} fill={SHADE} />
      <circle cx={D.cx} cy={D.cy} r={r} fill="none" stroke={INK} strokeWidth="1.5" />
      <line x1={D.cx} y1={D.cy - r} x2={D.cx} y2={D.cy + r} stroke={INK} strokeWidth="1.5" />
      {/* オ */}
      <path d={`M ${E.cx + off} ${E.cy - hy} A ${r} ${r} 0 0 1 ${E.cx + off} ${E.cy + hy} Z`} fill={SHADE} />
      <circle cx={E.cx} cy={E.cy} r={r} fill="none" stroke={INK} strokeWidth="1.5" />
      <line x1={E.cx + off} y1={E.cy - hy} x2={E.cx + off} y2={E.cy + hy} stroke={INK} strokeWidth="1.5" />
      {/* 名前 */}
      <T x={A.x + s / 2} y={108} text="ア" />
      <T x={B.x + s / 2} y={108} text="イ" />
      <T x={C.x + 40} y={108} text="ウ" />
      <T x={D.cx} y={108} text="エ" />
      <T x={E.cx} y={108} text="オ" />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E2M_FIGURES: Record<string, () => ReactElement> = {
  "<<E2M_MULT_PLATES>>": E2MMultPlates,
  "<<E2M_MULT_UNEVEN>>": E2MMultUneven,
  "<<E2M_MULT_TAPE>>": E2MMultTape,
  "<<E2M_TT_FIVE>>": E2MTtFive,
  "<<E2M_TT_ARRAY>>": E2MTtArray,
  "<<E2M_HALF_TAPE8>>": E2MHalfTape8,
  "<<E2M_HALF_UNEQUAL>>": E2MHalfUnequal,
  "<<E2M_HALF_TWO_TAPES>>": E2MHalfTwoTapes,
  "<<E2M_HALF_SHAPES>>": E2MHalfShapes,
};
