/**
 * 小学校算数 5年「整数と小数のしくみ／小数のかけ算／小数でわることの意味／小数でわる筆算」の図
 * （背骨 docs/elementary_e5_number_design.md 系列1〜4）。
 *
 * step1・質的変化 step にだけ図を置く（計9枚）。図に答えは書かない（求める大きさは □、入れる場所は空のます）。
 * 数直線の目もりの位置と、テープの長さの比は正しい。
 * 誤った答えを問題文に書く step（place step6・mult step4・div step4・alg step7）では、図でも誤りの場所を言わない。
 * キャプションは 5年までの漢字で、問いの形で終える。SVG の中ではふりがなが描けないので、6年以上の字は使わない。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E5D_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const HEAD = "color-mix(in oklch, var(--accent) 12%, transparent)";
const SHADE = "color-mix(in oklch, var(--accent) 40%, transparent)";
const WARM = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";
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

/* ===================== 位の表 ===================== */

type PlaceRow = { label: string; digits: (string | null)[] };

/**
 * 位の表。rows の digits は左の位から（null は何も書かない）。
 * empty の段は、数字を入れる空のます（点線）だけをかく。小数点は一の位と 0.1 の位の境目（整数の段にはかかない）。
 */
function PlaceTable({ cols, rows, onesIndex }: { cols: string[]; rows: (PlaceRow & { empty?: boolean })[]; onesIndex: number }) {
  const W = 62;
  const L = 112;
  const RH = 36;
  return (
    <g>
      {cols.map((c, i) => (
        <g key={c}>
          <rect x={L + i * W} y={6} width={W} height={22} fill={HEAD} stroke={INK} strokeWidth="1.2" />
          <T x={L + i * W + W / 2} y={22} text={c} size={12} />
        </g>
      ))}
      {rows.map((r, j) => {
        const y = 28 + j * RH;
        return (
          <g key={r.label}>
            <T x={L - 10} y={y + 23} text={r.label} anchor="end" size={13} />
            {cols.map((c, i) => (
              <g key={c}>
                <rect x={L + i * W} y={y} width={W} height={RH} fill="none" stroke={INK} strokeWidth="1.1" />
                {r.empty ? (
                  <rect x={L + i * W + 16} y={y + 5} width={W - 32} height={RH - 10} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
                ) : (
                  r.digits[i] && <T x={L + i * W + W / 2} y={y + 26} text={r.digits[i] as string} size={21} bold />
                )}
              </g>
            ))}
            {(r.empty || r.digits.slice(onesIndex + 1).some(Boolean)) && <circle cx={L + (onesIndex + 1) * W} cy={y + RH - 7} r={3.2} fill={INK} />}
          </g>
        );
      })}
    </g>
  );
}

/** place step1・derivation：位の表に 2.3。下の「10倍した数」の段は空。 */
export function E5DPlaceTable() {
  return (
    <Frame w={440} h={106} label="百の位、十の位、一の位、0.1の位、0.01の位の表。上のだんは2.3で、一の位に2、0.1の位に3。下のだんは、10倍した数を入れる空のます" caption="10倍すると、2と3は、それぞれどの位に入る？">
      <PlaceTable
        cols={["100", "10", "1", "0.1", "0.01"]}
        onesIndex={2}
        rows={[
          { label: "2.3", digits: [null, null, "2", "3", null] },
          { label: "10倍した数", digits: [], empty: true },
        ]}
      />
    </Frame>
  );
}

/** place step6：整数の 36→360 だけを見せ、3.6 を10倍した段は空。 */
export function E5DPlaceZero() {
  return (
    <Frame w={440} h={182} label="百の位、十の位、一の位、0.1の位、0.01の位の表。1だん目は整数の52、2だん目はそれを10倍した520。3だん目は3.6で、4だん目は3.6を10倍した数を入れる空のます" caption="整数のとき、5と2の位はどう動いた？ 3.6のときは？">
      <PlaceTable
        cols={["100", "10", "1", "0.1", "0.01"]}
        onesIndex={2}
        rows={[
          { label: "52", digits: [null, "5", "2", null, null] },
          { label: "52の10倍", digits: ["5", "2", "0", null, null] },
          { label: "3.6", digits: [null, null, "3", "6", null] },
          { label: "3.6の10倍", digits: [], empty: true },
        ]}
      />
      <line x1={8} y1={100} x2={422} y2={100} stroke={INK} strokeWidth="2.4" />
    </Frame>
  );
}

/** place step9：カードを置く空のます5つと、カード5まい（0・2・5・8・小数点）。小数点の場所は決めない。 */
export function E5DPlaceCards() {
  const W = 56;
  const L = 60;
  const cards = ["8", "0", "．", "5", "2"];
  return (
    <Frame w={400} h={136} label="カードを置く空のますが5つ、横にならんでいる。その下に、8、0、小数点、5、2のカードが1まいずつ、合わせて5まいある" caption="小数点は、どこに置く？ その左には、どの数字を置く？">
      {cards.map((_, i) => (
        <rect key={i} x={L + i * W + 5} y={8} width={W - 10} height={50} fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="4 3" />
      ))}
      {cards.map((c, i) => (
        <g key={c}>
          <rect x={L + i * W + 6} y={80} width={W - 12} height={50} rx={4} fill={c === "．" ? WARM : SHADE} stroke={INK} strokeWidth="1.2" />
          {c === "．" ? <circle cx={L + i * W + W / 2} cy={116} r={4.2} fill={INK} /> : <T x={L + i * W + W / 2} y={113} text={c} size={22} bold />}
        </g>
      ))}
    </Frame>
  );
}

/* ===================== 2本の数直線 ===================== */

type Mark = { at: number; top?: string; bottom: string; ask?: boolean; key?: boolean };

/**
 * 上に求めたい量（重さ・代金）、下に長さ をそろえた 2 本の数直線。
 * marks.at は下の線での値（位置は値に比例）。ask は求める大きさ（□）で青、key はわかっている組で赤。
 */
function DoubleLine({ max, marks, topName, bottomName }: { max: number; marks: Mark[]; topName: string; bottomName: string }) {
  const x0 = 84;
  const len = 330;
  const y1 = 36;
  const y2 = 84;
  const X = (v: number) => x0 + (v / max) * len;
  const color = (m: Mark) => (m.ask ? BLUE : m.key ? RED : INK);
  return (
    <g>
      <T x={x0 - 22} y={y1 + 5} text={topName} anchor="end" size={12} color={MUTED} />
      <T x={x0 - 22} y={y2 + 5} text={bottomName} anchor="end" size={12} color={MUTED} />
      {marks
        .filter((m) => m.top && m.at > 0)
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
          {m.top && <T x={X(m.at)} y={y1 - 13} text={m.top} color={color(m)} size={14} bold={m.ask || m.key} />}
          <T x={X(m.at)} y={y2 + 24} text={m.bottom} color={color(m)} size={14} bold={m.ask || m.key} />
        </g>
      ))}
    </g>
  );
}

/** mult step1・derivation：1m が 30g のはり金。2.4m のところが □。 */
export function E5DMultWire() {
  return (
    <Frame w={440} h={116} label="上に重さ、下に長さをそろえた2本の数直線。長さ1メートルの真上が30グラム。2と3の間の2.4メートルの真上が、求める重さで四角" caption="30gを1とみると、□gはいくつにあたる？">
      <DoubleLine
        max={3}
        topName="重さ(g)"
        bottomName="長さ(m)"
        marks={[
          { at: 0, top: "0", bottom: "0" },
          { at: 1, top: "30", bottom: "1", key: true },
          { at: 2, bottom: "2" },
          { at: 2.4, top: "□", bottom: "2.4", ask: true },
          { at: 3, bottom: "3" },
        ]}
      />
    </Frame>
  );
}

/** mult step4：1m が 1.2kg の鉄のぼう。0.5m（1 の左）のところが □。 */
export function E5DMultRod() {
  return (
    <Frame w={440} h={116} label="上に重さ、下に長さをそろえた2本の数直線。長さ1メートルの真上が1.2キログラム。0と1の間の0.5メートルの真上が、求める重さで四角" caption="□kgは、1.2kgの右にある？ 左にある？">
      <DoubleLine
        max={1.4}
        topName="重さ(kg)"
        bottomName="長さ(m)"
        marks={[
          { at: 0, top: "0", bottom: "0" },
          { at: 0.5, top: "□", bottom: "0.5", ask: true },
          { at: 1, top: "1.2", bottom: "1", key: true },
        ]}
      />
    </Frame>
  );
}

/** div step1・derivation：2.5m が 300円。1m のところが □。 */
export function E5DDivRibbon() {
  return (
    <Frame w={440} h={116} label="上に代金、下に長さをそろえた2本の数直線。長さ2.5メートルの真上が300円。1メートルの真上が、求めるねだんで四角" caption="300円が2.5にあたるとき、1にあたるのは何円？">
      <DoubleLine
        max={2.8}
        topName="代金(円)"
        bottomName="長さ(m)"
        marks={[
          { at: 0, top: "0", bottom: "0" },
          { at: 1, top: "□", bottom: "1", ask: true },
          { at: 2, bottom: "2" },
          { at: 2.5, top: "300", bottom: "2.5", key: true },
        ]}
      />
    </Frame>
  );
}

/** div step4：0.8m が 240円。1m（0.8 の右）のところが □。 */
export function E5DDivBlue() {
  return (
    <Frame w={440} h={116} label="上に代金、下に長さをそろえた2本の数直線。長さ0.8メートルの真上が240円。0.8より右にある1メートルの真上が、求めるねだんで四角" caption="□円は、240円の右にある？ 左にある？">
      <DoubleLine
        max={1.2}
        topName="代金(円)"
        bottomName="長さ(m)"
        marks={[
          { at: 0, top: "0", bottom: "0" },
          { at: 0.8, top: "240", bottom: "0.8", key: true },
          { at: 1, top: "□", bottom: "1", ask: true },
        ]}
      />
    </Frame>
  );
}

/* ===================== e5_decimal_div_algorithm_01 ===================== */

/** alg step1・derivation：上は 6.3 と 7.56、下は 63 と □。全体に対する太い線の長さは上下で同じ。 */
export function E5DAlgLines() {
  const x0 = 40;
  const len = 378; // 7.56 → 378（6.3 → 315）
  const one = (6.3 / 7.56) * len;
  const row = (y: number, unit: string, all: string, color: string, ask: boolean) => (
    <g>
      <line x1={x0} y1={y} x2={x0 + len} y2={y} stroke={INK} strokeWidth="1.6" />
      <line x1={x0} y1={y} x2={x0 + one} y2={y} stroke={color} strokeWidth="6" />
      {[0, one, len].map((d) => (
        <line key={d} x1={x0 + d} y1={y - 8} x2={x0 + d} y2={y + 8} stroke={INK} strokeWidth="1.4" />
      ))}
      <T x={x0 - 12} y={y + 5} text="0" anchor="end" />
      <T x={x0 + one} y={y + 25} text={unit} color={color} size={14} bold />
      <T x={x0 + len} y={y + 25} text={all} size={14} bold={ask} />
    </g>
  );
  return (
    <Frame w={450} h={120} label="上下に2本の数直線がある。上は、太い線が0から6.3まで、右はしが7.56。下は、太い線が0から63まで、右はしが四角。太い線の長さも全体の長さも、上下で同じ" caption="太い線の「いくつ分か」を変えないためには、□はいくつ？">
      {row(20, "6.3", "7.56", RED, false)}
      <line x1={x0} y1={34} x2={x0} y2={70} stroke={MUTED} strokeDasharray="3 3" />
      <line x1={x0 + one} y1={50} x2={x0 + one} y2={70} stroke={MUTED} strokeDasharray="3 3" />
      <line x1={x0 + len} y1={50} x2={x0 + len} y2={70} stroke={MUTED} strokeDasharray="3 3" />
      {row(82, "63", "□", BLUE, true)}
    </Frame>
  );
}

/** alg step7：4.8 のテープと 0.6 のテープ（長さの比は正しい。いくつ分かは書かない）。 */
export function E5DAlgTape() {
  const u = 80; // 1
  const x0 = 28;
  return (
    <Frame w={440} h={114} label="長さ4.8のテープがある。その下に、左はしをそろえて、長さ0.6の短いテープがおいてある" caption="0.6は、4.8の中にいくつ分ある？">
      <Dim x1={x0} x2={x0 + 4.8 * u} y={22} text="4.8" />
      <rect x={x0} y={34} width={4.8 * u} height={24} rx={3} fill={BLUE_FILL} stroke={INK} strokeWidth="1.4" />
      <rect x={x0} y={66} width={0.6 * u} height={20} rx={2} fill={WARM} stroke={INK} strokeWidth="1.3" />
      <Dim x1={x0} x2={x0 + 0.6 * u} y={93} text="0.6" below />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E5D_FIGURES: Record<string, () => ReactElement> = {
  "<<E5D_PLACE_TABLE>>": E5DPlaceTable,
  "<<E5D_PLACE_ZERO>>": E5DPlaceZero,
  "<<E5D_PLACE_CARDS>>": E5DPlaceCards,
  "<<E5D_MULT_WIRE>>": E5DMultWire,
  "<<E5D_MULT_ROD>>": E5DMultRod,
  "<<E5D_DIV_RIBBON>>": E5DDivRibbon,
  "<<E5D_DIV_BLUE>>": E5DDivBlue,
  "<<E5D_ALG_LINES>>": E5DAlgLines,
  "<<E5D_ALG_TAPE>>": E5DAlgTape,
};
