/**
 * 小学校算数 4年「倍の見方／変わり方」の図（背骨 docs/elementary_relation_design.md 系列1・2）。
 *
 * step1・質的変化 step にだけ図を置く（計5枚）。図に答えや、答えと同じ数字は書かない。
 * 長さの比（テープ・なえの帯）は問題文と一致させる。誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 4年までの漢字で、問いの形で終える（SVG の中ではふりがなが描けない）。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E4C_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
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

/** 2行の表。見出しの列は左。「□」は求める数として青で強調する。 */
function Table({ x, y, head, cell, rows }: { x: number; y: number; head: number; cell: number; rows: [string, string[]][] }) {
  const rh = 38;
  const n = rows[0][1].length;
  const w = head + n * cell;
  return (
    <g>
      <rect x={x} y={y} width={head} height={rh * 2} fill={SHADE} />
      <g stroke={INK} fill="none">
        <rect x={x} y={y} width={w} height={rh * 2} strokeWidth="1.5" />
        <line x1={x} y1={y + rh} x2={x + w} y2={y + rh} strokeWidth="1.1" />
        {Array.from({ length: n }, (_, k) => (
          <line key={k} x1={x + head + k * cell} y1={y} x2={x + head + k * cell} y2={y + rh * 2} strokeWidth={k === 0 ? 1.4 : 0.9} />
        ))}
      </g>
      {rows.map(([name, vals], r) => (
        <g key={name}>
          <T x={x + head / 2} y={y + rh * r + 24} text={name} size={13} />
          {vals.map((v, k) => (
            <T key={k} x={x + head + (k + 0.5) * cell} y={y + rh * r + 25} text={v} size={v === "□" ? 19 : 16} color={v === "□" ? BLUE : INK} bold={v === "□"} />
          ))}
        </g>
      ))}
    </g>
  );
}

/* ===================== e4_times_compare_01 ===================== */

/** times step1：赤3m・青15m のテープ（1m＝22）。赤に「1とみる」。 */
export function E4CTimesTapes() {
  const u = 22;
  const x0 = 64;
  return (
    <Frame w={440} h={122} label="3メートルの赤いリボンと、15メートルの青いリボンが、左はしをそろえて上下にならんでいる。赤いリボンに、1とみる、と書いてある" caption="赤を1とみると、青はいくつにあたる？">
      <T x={x0 - 12} y={37} text="赤" anchor="end" color={RED} />
      <T x={x0 - 12} y={89} text="青" anchor="end" color={BLUE} />
      <line x1={x0} y1={8} x2={x0} y2={114} stroke={MUTED} strokeDasharray="3 3" />
      <rect x={x0} y={18} width={3 * u} height={28} fill={RED_FILL} stroke={INK} strokeWidth="1.4" />
      <T x={x0 + 1.5 * u} y={37} text="3m" size={14} />
      <T x={x0 + 3 * u + 12} y={37} text="← 1とみる" anchor="start" color={RED} bold />
      <rect x={x0} y={70} width={15 * u} height={28} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      <T x={x0 + 7.5 * u} y={89} text="15m" size={14} />
    </Frame>
  );
}

/** times step5・derivation：ア 20→60、イ 40→80 の4本の帯（1cm＝3.6）。長さの数字だけを書く。 */
export function E4CTimesGrow() {
  const u = 3.6;
  const x0 = 96;
  const rows: [number, string, number, string][] = [
    [14, "もと", 20, WARM],
    [44, "今", 60, SHADE],
    [92, "もと", 40, WARM],
    [122, "今", 80, SHADE],
  ];
  return (
    <Frame w={440} h={156} label="ひまわりのなえの高さを表す帯が4本ある。アは、もとが20センチ、今が60センチ。イは、もとが40センチ、今が80センチ" caption="もとの高さを1とみると、今はいくつにあたる？">
      <T x={26} y={48} text="ア" size={17} bold />
      <T x={26} y={126} text="イ" size={17} bold />
      <line x1={14} y1={79} x2={426} y2={79} stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" />
      {rows.map(([y, name, cm, fill]) => (
        <g key={y}>
          <T x={x0 - 10} y={y + 16} text={name} anchor="end" />
          <rect x={x0} y={y} width={cm * u} height={23} fill={fill} stroke={INK} strokeWidth="1.3" />
          <T x={x0 + (cm * u) / 2} y={y + 17} text={`${cm}cm`} size={14} />
        </g>
      ))}
    </Frame>
  );
}

/* ===================== e4_change_01 ===================== */

/** change step1：兄と妹のあめの表。4列目の妹は□。 */
export function E4CChgShare() {
  return (
    <Frame w={440} h={96} label="兄と妹のあめの数の表。兄が1、2、3、4のとき、妹は23、22、21、四角。表はまだ右に続く" caption="上の数と下の数で、いつも変わらないことは何？">
      <Table x={26} y={10} head={96} cell={58} rows={[["兄(こ)", ["1", "2", "3", "4", "…"]], ["妹(こ)", ["23", "22", "21", "□", "…"]]]} />
    </Frame>
  );
}

/** change step4・derivation：正三角形の1辺とまわりの表。35 の下が□。 */
export function E4CChgTri() {
  const tri = (x: number, s: number) => {
    const y = 66;
    return <path key={s} d={`M ${x} ${y} h ${s} l ${-s / 2} ${-s * 0.866} Z`} fill={WARM} stroke={INK} strokeWidth="1.4" />;
  };
  return (
    <Frame w={440} h={172} label="だんだん大きくなる正三角形が3つならんでいる。その下に表がある。1辺が1、2、3、とちゅうをとばして35のとき、まわりは3、6、9、とちゅうをとばして四角" caption="「…」をとばして、□へ行ける見方はある？">
      {tri(122, 20)}
      {tri(176, 40)}
      {tri(250, 60)}
      <T x={334} y={58} text="…" size={20} />
      <Table x={26} y={84} head={104} cell={56} rows={[["1辺(cm)", ["1", "2", "3", "…", "35"]], ["まわり(cm)", ["3", "6", "9", "…", "□"]]]} />
    </Frame>
  );
}

/** change step7：1本の木に、切る線が2本だけ（短い例。回数も本数も書かない）。 */
export function E4CChgCut() {
  const x0 = 40;
  const w = 360;
  const y = 40;
  const h = 40;
  return (
    <Frame w={440} h={104} label="横にした長い木が1本ある。とちゅうに、切るところを表す点線が入っている" caption="切る回数と、できる木の本数は、どんな関係？">
      <path d={`M ${x0} ${y} H ${x0 + w} a 9 ${h / 2} 0 0 1 0 ${h} H ${x0} a 9 ${h / 2} 0 0 1 0 ${-h} Z`} fill={WARM} stroke={INK} strokeWidth="1.5" />
      <ellipse cx={x0 + w} cy={y + h / 2} rx={9} ry={h / 2} fill={WARM} stroke={INK} strokeWidth="1.3" />
      <ellipse cx={x0 + w} cy={y + h / 2} rx={4} ry={10} fill="none" stroke={INK} strokeWidth="0.8" />
      {[1, 2].map((k) => {
        const x = x0 + (w * k) / 3;
        return (
          <g key={k}>
            <line x1={x} y1={y - 8} x2={x} y2={y + h + 8} stroke={RED} strokeWidth="2" strokeDasharray="6 4" />
            <T x={x} y={y - 15} text="切る" color={RED} />
          </g>
        );
      })}
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E4C_FIGURES: Record<string, () => ReactElement> = {
  "<<E4C_TIMES_TAPES>>": E4CTimesTapes,
  "<<E4C_TIMES_GROW>>": E4CTimesGrow,
  "<<E4C_CHG_SHARE>>": E4CChgShare,
  "<<E4C_CHG_TRI>>": E4CChgTri,
  "<<E4C_CHG_CUT>>": E4CChgCut,
};
