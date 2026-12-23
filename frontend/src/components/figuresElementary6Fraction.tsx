/**
 * 小学校算数 6年「分数のかけ算／分数のわり算」の図（背骨 docs/elementary_e6_number_design.md 系列3・4）。
 *
 * step1・質的変化 step にだけ図を置く（かけ算2枚・わり算3枚）。図に答え（□に入る数）は書かない。
 * 数直線の位置・正方形の目もり・テープの長さの比は問題文と一致させる。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 6年までの漢字で、問いの形で終える。SVG の中ではふりがなが描けない。
 * aria-label は読み上げ用のプレーンな日本語（答えは言わない）。
 *
 * Math.tsx の MathBody は E6F_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 30%, transparent)";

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

/** たてに書く分数。(x, y) は分数の線のまん中。unit は線の右に書く単位。 */
function Frac({ x, y, n, d, unit, color = INK, size = 14 }: { x: number; y: number; n: string; d: string; unit?: string; color?: string; size?: number }) {
  const half = size * 0.5;
  return (
    <g>
      <T x={x} y={y - 4} text={n} color={color} size={size} bold />
      <line x1={x - half} y1={y} x2={x + half} y2={y} stroke={color} strokeWidth="1.4" />
      <T x={x} y={y + size - 1} text={d} color={color} size={size} bold />
      {unit && <T x={x + half + 4} y={y + size * 0.35} text={unit} anchor="start" color={color} size={size} />}
    </g>
  );
}

type Label = string | [string, string];
type Mark = { at: number; top: Label; bottom: Label; ask?: boolean; key?: boolean };

/**
 * 上に重さ、下に長さをそろえた 2 本の数直線（5年の小数の図と同じ形）。
 * marks.at は下の線での値（位置は値に比例）。ask は求める大きさ（□）で青、key はわかっている組で赤。
 */
function DoubleLine({ max, marks, topName, bottomName }: { max: number; marks: Mark[]; topName: string; bottomName: string }) {
  const x0 = 84;
  const len = 330;
  const y1 = 56;
  const y2 = 104;
  const X = (v: number) => x0 + (v / max) * len;
  const color = (m: Mark) => (m.ask ? BLUE : m.key ? RED : INK);
  const put = (l: Label, x: number, yText: number, yFrac: number, c: string, bold: boolean) =>
    typeof l === "string" ? <T x={x} y={yText} text={l} color={c} size={14} bold={bold} /> : <Frac x={x} y={yFrac} n={l[0]} d={l[1]} color={c} />;
  return (
    <g>
      <T x={x0 - 22} y={y1 + 5} text={topName} anchor="end" size={12} color={MUTED} />
      <T x={x0 - 22} y={y2 + 5} text={bottomName} anchor="end" size={12} color={MUTED} />
      {marks
        .filter((m) => m.at > 0)
        .map((m) => (
          <line key={m.at} x1={X(m.at)} y1={y1 + 8} x2={X(m.at)} y2={y2 - 8} stroke={color(m)} strokeWidth="1.2" strokeDasharray="4 3" />
        ))}
      {[y1, y2].map((y) => (
        <g key={y} stroke={INK}>
          <line x1={x0} y1={y} x2={x0 + len + 14} y2={y} strokeWidth="1.6" />
          {marks.map((m) => (
            <line key={m.at} x1={X(m.at)} y1={y - 7} x2={X(m.at)} y2={y + 7} strokeWidth="1.4" />
          ))}
        </g>
      ))}
      {marks.map((m) => (
        <g key={m.at}>
          {put(m.top, X(m.at), y1 - 13, y1 - 28, color(m), !!(m.ask || m.key))}
          {put(m.bottom, X(m.at), y2 + 24, y2 + 28, color(m), !!(m.ask || m.key))}
        </g>
      ))}
    </g>
  );
}

/* ===================== e6_fraction_mult_01 ===================== */

/** mult step1：1m が 4/5kg の鉄のぼう。1/3m のところが □。 */
export function E6FMultRod() {
  return (
    <Frame w={440} h={152} label="上に重さ、下に長さをそろえた2本の数直線。長さ1メートルの真上が5分の4キログラム。0と1の間の3分の1メートルの真上が、求める重さではてなマーク" caption="1mを1とみると、？kgはどれだけにあたる？">
      <DoubleLine
        max={1.1}
        topName="重さ(kg)"
        bottomName="長さ(m)"
        marks={[
          { at: 0, top: "0", bottom: "0" },
          { at: 1 / 3, top: "？", bottom: ["1", "3"], ask: true },
          { at: 1, top: ["4", "5"], bottom: "1", key: true },
        ]}
      />
    </Frame>
  );
}

/** mult step4・derivation：1m四方の正方形。左の辺に4等分、下の辺に5等分の目もり。3/4m・2/5m の線は点線。 */
export function E6FMultSquare() {
  const S = 160;
  const x0 = 140;
  const y0 = 32;
  const xr = x0 + (S * 2) / 5;
  const yt = y0 + S / 4;
  return (
    <Frame w={440} h={242} label="1辺が1メートルの正方形。左の辺には4等分、下の辺には5等分の目もりがついている。下から4分の3メートルの高さと、左から5分の2メートルのところに点線が引かれ、左下に長方形ができている" caption="点線でかこまれた長方形は、1m²のどれだけ？">
      <rect x={x0} y={y0} width={S} height={S} fill={WHITE} stroke={INK} strokeWidth="1.6" />
      <rect x={x0} y={yt} width={xr - x0} height={y0 + S - yt} fill={BLUE_FILL} />
      <path d={`M ${x0} ${yt} H ${xr} V ${y0 + S}`} fill="none" stroke={BLUE} strokeWidth="1.8" strokeDasharray="5 4" />
      {[1, 2, 3].map((k) => (
        <line key={`l${k}`} x1={x0 - 6} y1={y0 + (k * S) / 4} x2={x0 + 6} y2={y0 + (k * S) / 4} stroke={INK} strokeWidth="1.5" />
      ))}
      {[1, 2, 3, 4].map((k) => (
        <line key={`b${k}`} x1={x0 + (k * S) / 5} y1={y0 + S - 6} x2={x0 + (k * S) / 5} y2={y0 + S + 6} stroke={INK} strokeWidth="1.5" />
      ))}
      <T x={x0 + S / 2} y={y0 - 10} text="1m" />
      <T x={x0 + S + 12} y={y0 + S / 2 + 5} text="1m" anchor="start" />
      {/* たて・横の長さ */}
      <g stroke={BLUE} strokeWidth="1.2">
        <line x1={x0 - 20} y1={yt} x2={x0 - 20} y2={y0 + S} />
        <line x1={x0 - 25} y1={yt} x2={x0 - 15} y2={yt} />
        <line x1={x0 - 25} y1={y0 + S} x2={x0 - 15} y2={y0 + S} />
        <line x1={x0} y1={y0 + S + 18} x2={xr} y2={y0 + S + 18} />
        <line x1={x0} y1={y0 + S + 13} x2={x0} y2={y0 + S + 23} />
        <line x1={xr} y1={y0 + S + 13} x2={xr} y2={y0 + S + 23} />
      </g>
      <Frac x={x0 - 58} y={(yt + y0 + S) / 2} n="3" d="4" unit="m" color={BLUE} />
      <Frac x={(x0 + xr) / 2 - 6} y={y0 + S + 38} n="2" d="5" unit="m" color={BLUE} />
    </Frame>
  );
}

/* ===================== e6_fraction_div_01 ===================== */

/** div step1：1/3m が 2/7kg のパイプ。1m のところが □。 */
export function E6FDivPipe() {
  return (
    <Frame w={440} h={152} label="上に重さ、下に長さをそろえた2本の数直線。長さ3分の1メートルの真上が7分の2キログラム。3分の1より右にある1メートルの真上が、求める重さではてなマーク" caption="1mは、わかっている長さの何こ分？">
      <DoubleLine
        max={1.1}
        topName="重さ(kg)"
        bottomName="長さ(m)"
        marks={[
          { at: 0, top: "0", bottom: "0" },
          { at: 1 / 3, top: ["2", "7"], bottom: ["1", "3"], key: true },
          { at: 1, top: "？", bottom: "1", ask: true },
        ]}
      />
    </Frame>
  );
}

/** div step4・derivation：4/9 ÷ 3/5 の下に「？ ÷ 1」。両方に同じ「×？」の矢印。 */
export function E6FDivOne() {
  const xa = 150;
  const xb = 290;
  const y1 = 32;
  const y2 = 132;
  const arrow = (x: number, side: -1 | 1) => (
    <g>
      <line x1={x} y1={y1 + 24} x2={x} y2={y2 - 28} stroke={RED} strokeWidth="1.8" />
      <path d={`M ${x - 5} ${y2 - 30} L ${x} ${y2 - 20} L ${x + 5} ${y2 - 30} Z`} fill={RED} />
      <T x={x + side * 12} y={(y1 + y2) / 2 + 4} text="×？" color={RED} size={16} anchor={side < 0 ? "end" : "start"} bold />
    </g>
  );
  return (
    <Frame w={440} h={154} label="上に、9分の4わる5分の3、という式がある。下に、はてなわる1、という式がある。上のわられる数とわる数の両方から、かけるはてな、と書いた矢印が下へのびている" caption="わる数を1にするには、両方に何をかければいい？">
      <Frac x={xa} y={y1} n="4" d="9" size={18} />
      <T x={(xa + xb) / 2} y={y1 + 7} text="÷" size={20} />
      <Frac x={xb} y={y1} n="3" d="5" size={18} />
      {arrow(xa, -1)}
      {arrow(xb, 1)}
      <T x={xa} y={y2 + 7} text="？" size={20} color={BLUE} bold />
      <T x={(xa + xb) / 2} y={y2 + 7} text="÷" size={20} />
      <T x={xb} y={y2 + 7} text="1" size={20} bold />
    </Frame>
  );
}

/** div step9：3L の水をテープで表す。1L を5等分した目もり。はじめのコップ1こ分だけかこむ。 */
export function E6FDivCups() {
  const x0 = 25;
  const u = 26;
  const y0 = 54;
  const h = 34;
  return (
    <Frame w={440} h={118} label="3リットルの水を表す横長のテープ。1リットルごとに太い線、その間に5等分の細い目もりがある。左はしの、コップ1こ分の5分の2リットルだけがかこんである" caption="コップ1こ分ずつかこんでいくと、さいごに何が残る？">
      <rect x={x0} y={y0} width={15 * u} height={h} fill={BLUE_FILL} />
      {Array.from({ length: 14 }, (_, k) => k + 1).map((k) => (
        <line key={k} x1={x0 + k * u} y1={k % 5 === 0 ? y0 : y0 + h - 14} x2={x0 + k * u} y2={y0 + h} stroke={INK} strokeWidth={k % 5 === 0 ? 2 : 1} />
      ))}
      <rect x={x0} y={y0} width={15 * u} height={h} fill="none" stroke={INK} strokeWidth="1.5" />
      <rect x={x0 - 4} y={y0 - 5} width={2 * u + 4} height={h + 10} rx={5} fill="none" stroke={RED} strokeWidth="2.2" />
      <Frac x={x0 + u - 6} y={y0 - 28} n="2" d="5" unit="L" color={RED} />
      {[0, 1, 2, 3].map((k) => (
        <T key={k} x={x0 + 5 * k * u} y={y0 + h + 22} text={k === 0 ? "0" : `${k}L`} />
      ))}
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E6F_FIGURES: Record<string, () => ReactElement> = {
  "<<E6F_MULT_ROD>>": E6FMultRod,
  "<<E6F_MULT_SQUARE>>": E6FMultSquare,
  "<<E6F_DIV_PIPE>>": E6FDivPipe,
  "<<E6F_DIV_ONE>>": E6FDivOne,
  "<<E6F_DIV_CUPS>>": E6FDivCups,
};
