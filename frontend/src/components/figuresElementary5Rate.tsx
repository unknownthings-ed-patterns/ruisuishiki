/**
 * 小学校算数 5年「単位量あたりの大きさ／速さ／割合」の図（背骨 docs/elementary_relation_design.md 系列5〜7）。
 *
 * step1・質的変化 step にだけ図を置く（1系列3枚・計9枚）。図に答え（1つ分の大きさ・割合・もとのねだん）は書かない。
 * ますと点の個数、道のり・帯・面積の長さの比は問題文と一致させる。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 5年までの漢字で、問いの形で終える。SVG の中ではふりがなが描けないので、6年以上の字は使わない。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E5U_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
const WARM = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";
const SAND = "color-mix(in oklch, var(--accent-warm) 22%, transparent)";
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

/** ます目の場所と、中に散らばった人の点。dots はます単位の座標（左上が 0,0）。 */
function Place({ x, y, u, cols, rows, dots, fill }: { x: number; y: number; u: number; cols: number; rows: number; dots: [number, number][]; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={cols * u} height={rows * u} fill={SAND} />
      <g stroke={MUTED} strokeWidth="0.9">
        {Array.from({ length: cols - 1 }, (_, k) => (
          <line key={`v${k}`} x1={x + (k + 1) * u} y1={y} x2={x + (k + 1) * u} y2={y + rows * u} />
        ))}
        {Array.from({ length: rows - 1 }, (_, k) => (
          <line key={`h${k}`} x1={x} y1={y + (k + 1) * u} x2={x + cols * u} y2={y + (k + 1) * u} />
        ))}
      </g>
      <rect x={x} y={y} width={cols * u} height={rows * u} fill="none" stroke={INK} strokeWidth="1.6" />
      {dots.map(([dx, dy], k) => (
        <circle key={k} cx={x + dx * u} cy={y + dy * u} r={4.6} fill={fill} stroke={INK} strokeWidth="0.8" />
      ))}
    </g>
  );
}

/** 上下にそろえた2本の数直線。marks は 0〜1 の位置と、上・下の目もりの字。 */
function DoubleLine({ x0, len, tail, y1, y2, top, bottom, marks }: {
  x0: number; len: number; tail: number; y1: number; y2: number; top: string; bottom: string;
  marks: { at: number; up: string; down: string; color?: string }[];
}) {
  return (
    <g>
      <T x={x0 - 20} y={y1 + 5} text={top} anchor="end" size={12} color={MUTED} />
      <T x={x0 - 20} y={y2 + 5} text={bottom} anchor="end" size={12} color={MUTED} />
      {marks.filter((m) => m.at > 0).map((m) => (
        <line key={m.at} x1={x0 + len * m.at} y1={y1 + 8} x2={x0 + len * m.at} y2={y2 - 8} stroke={m.color ?? MUTED} strokeWidth="1.2" strokeDasharray="4 3" />
      ))}
      {[y1, y2].map((y) => (
        <g key={y} stroke={INK}>
          <line x1={x0} y1={y} x2={x0 + len + tail} y2={y} strokeWidth="1.6" />
          {marks.map((m) => (
            <line key={m.at} x1={x0 + len * m.at} y1={y - 7} x2={x0 + len * m.at} y2={y + 7} strokeWidth="1.4" />
          ))}
        </g>
      ))}
      {marks.map((m) => (
        <g key={m.at}>
          <T x={x0 + len * m.at} y={y1 - 13} text={m.up} size={14} color={m.color} bold={!!m.color} />
          <T x={x0 + len * m.at} y={y2 + 24} text={m.down} size={14} color={m.color} bold={!!m.color} />
        </g>
      ))}
    </g>
  );
}

/** 右（または左）向きの矢じるし。 */
function Arrow({ x1, x2, y, color }: { x1: number; x2: number; y: number; color: string }) {
  const s = x2 > x1 ? -1 : 1;
  return (
    <g stroke={color} strokeWidth="2" fill="none">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <path d={`M ${x2 + s * 9} ${y - 5.5} L ${x2} ${y} L ${x2 + s * 9} ${y + 5.5}`} />
    </g>
  );
}

/* ===================== e5_per_unit_01 ===================== */

/** unit step1：2×5 のます（10m²）に、点15こがばらばら。 */
export function E5UUnitSand() {
  const dots: [number, number][] = [
    [0.3, 0.35], [0.72, 0.7], [1.55, 0.4], [2.25, 0.72], [2.7, 0.28], [3.45, 0.62], [4.3, 0.3], [4.68, 0.74],
    [0.55, 1.55], [1.28, 1.72], [1.74, 1.28], [2.5, 1.6], [3.3, 1.26], [3.72, 1.74], [4.5, 1.45],
  ];
  return (
    <Frame w={440} h={144} label="1平方メートルのますが、たてに2つ、横に5つならんだすな場。子どもを表す点が15こ、ばらばらに散らばっている" caption="どのますも同じ人数になるようにならすと？">
      <Place x={80} y={12} u={56} cols={5} rows={2} dots={dots} fill={RED} />
      <T x={370} y={38} text="1ます" anchor="start" size={12} color={MUTED} />
      <T x={370} y={54} text="1m²" anchor="start" size={12} color={MUTED} />
      <T x={370} y={94} text="点1つ" anchor="start" size={12} color={MUTED} />
      <T x={370} y={110} text="1人" anchor="start" size={12} color={MUTED} />
    </Frame>
  );
}

/** unit step3・derivation：A（3×4ます・点18こ）と B（5ます・点8こ）。1ますの大きさは同じ。 */
export function E5UUnitTwo() {
  const a: [number, number][] = [
    [0.3, 0.3], [0.7, 0.72], [1.5, 0.45], [2.28, 0.7], [2.72, 0.3], [3.5, 0.6],
    [0.45, 1.5], [1.3, 1.28], [1.7, 1.74], [2.55, 1.45], [3.25, 1.7], [3.72, 1.3],
    [0.28, 2.3], [0.7, 2.7], [1.5, 2.6], [2.3, 2.28], [2.7, 2.72], [3.55, 2.4],
  ];
  const b: [number, number][] = [[0.3, 0.32], [0.7, 0.7], [1.5, 0.4], [2.28, 0.7], [2.72, 0.3], [3.45, 0.62], [4.3, 0.3], [4.7, 0.7]];
  return (
    <Frame w={440} h={150} label="左にAのすな場。1平方メートルのますが12こで、点が18こある。右にBのすな場。同じ大きさのますが5こで、点が8こある" caption="こんでいるのは、どっち？">
      <T x={92} y={17} text="A" size={15} bold color={RED} />
      <Place x={16} y={26} u={38} cols={4} rows={3} dots={a} fill={RED} />
      <T x={323} y={17} text="B" size={15} bold color={BLUE} />
      <Place x={228} y={26} u={38} cols={5} rows={1} dots={b} fill={BLUE} />
      <T x={323} y={104} text="1ますは1m²、点1つは1人" size={12} color={MUTED} />
    </Frame>
  );
}

/** unit step9：面積の比が 2：3 の長方形2つ。点1つが500人（東12こ・西6こ）。 */
export function E5UUnitTowns() {
  const u = 7.2; // 1km² の横はば（高さは同じ）
  const x0 = 40;
  const y0 = 34;
  const h = 84;
  const wE = 20 * u;
  const wW = 30 * u;
  const dots = (x: number, w: number, cols: number, rows: number, fill: string) =>
    Array.from({ length: cols * rows }, (_, k) => {
      const c = k % cols;
      const r = Math.floor(k / cols);
      const jx = ((k * 7) % 5) - 2;
      const jy = ((k * 11) % 7) - 3;
      return <circle key={k} cx={x + ((c + 0.5) * w) / cols + jx * 2.4} cy={y0 + ((r + 0.5) * h) / rows + jy * 1.6} r={4.6} fill={fill} stroke={INK} strokeWidth="0.8" />;
    });
  return (
    <Frame w={440} h={158} label="左に東の町、右に西の町。高さが同じ長方形で、西の町のほうが横に長い。東の町は20平方キロメートルで6000人、西の町は30平方キロメートルで3000人。点1つが500人を表し、東の町のほうが点が多い" caption="2つの町を1つにすると、こみぐあいはどうなる？">
      <rect x={x0} y={y0} width={wE} height={h} fill={RED_FILL} stroke={INK} strokeWidth="1.6" />
      <rect x={x0 + wE} y={y0} width={wW} height={h} fill={BLUE_FILL} stroke={INK} strokeWidth="1.6" />
      {dots(x0, wE, 4, 3, RED)}
      {dots(x0 + wE, wW, 3, 2, BLUE)}
      <T x={x0 + wE / 2} y={24} text="東の町" />
      <T x={x0 + wE + wW / 2} y={24} text="西の町" />
      <T x={x0 + wE / 2} y={y0 + h + 18} text="20km²・6000人" />
      <T x={x0 + wE + wW / 2} y={y0 + h + 18} text="30km²・3000人" />
      <T x={x0 + (wE + wW) / 2} y={y0 + h + 37} text="点1つは500人" size={12} color={MUTED} />
    </Frame>
  );
}

/* ===================== e5_speed_01 ===================== */

/** speed step1：上に道のり、下に時間。1時間の真上が □。 */
export function E5USpeedLines() {
  return (
    <Frame w={440} h={122} label="上に道のり、下に時間をそろえた2本の数直線。2時間の真上が120キロメートル。1時間の真上が、求める道のりで四角" caption="1時間の真上の道のりは？">
      <DoubleLine x0={104} len={280} tail={26} y1={36} y2={84} top="道のり(km)" bottom="時間(時間)" marks={[
        { at: 0, up: "0", down: "0" },
        { at: 0.5, up: "□", down: "1", color: BLUE },
        { at: 1, up: "120", down: "2" },
      ]} />
    </Frame>
  );
}

/** speed step3・derivation：200m（50秒）と 90m（20秒）の道。長さの比は正しい。 */
export function E5USpeedRoads() {
  const u = 1.8; // 1m
  const x0 = 48;
  const row = (y: number, name: string, m: number, sec: string, fill: string, color: string) => (
    <g>
      <T x={x0 - 14} y={y + 16} text={name} size={15} bold color={color} anchor="end" />
      <Dim x1={x0} x2={x0 + m * u} y={y - 10} text={`${m}m`} />
      <rect x={x0} y={y} width={m * u} height={22} fill={fill} stroke={INK} strokeWidth="1.3" />
      <Arrow x1={x0 + 10} x2={x0 + m * u - 10} y={y + 11} color={color} />
      <T x={x0 + (m * u) / 2} y={y + 40} text={`かかった時間 ${sec}`} size={12.5} />
    </g>
  );
  return (
    <Frame w={440} h={166} label="左はしをそろえた2本の道。Aさんの道は200メートルで、かかった時間は50秒。Bさんの道は90メートルで、かかった時間は20秒" caption="速いのは、どっち？">
      {row(32, "A", 200, "50秒", RED_FILL, RED)}
      {row(114, "B", 90, "20秒", BLUE_FILL, BLUE)}
    </Frame>
  );
}

/** speed step8：同じ120kmの行きと帰り。時速だけを書き、時間は書かない。 */
export function E5USpeedTrip() {
  const x0 = 70;
  const x1 = 410;
  return (
    <Frame w={440} h={132} label="同じ120キロメートルの道が上下に2本。上は行きで、右向きの矢じるしと、時速60キロメートル。下は帰りで、左向きの矢じるしと、時速40キロメートル" caption="行きと帰りで、同じものと、ちがうものは？">
      <Dim x1={x0} x2={x1} y={24} text="120km" />
      <T x={x0 - 14} y={57} text="行き" anchor="end" />
      <rect x={x0} y={38} width={x1 - x0} height={30} fill={BLUE_FILL} stroke={INK} strokeWidth="1.3" />
      <T x={x0 + 14} y={58} text="時速60km" anchor="start" />
      <Arrow x1={x0 + 96} x2={x1 - 12} y={53} color={BLUE} />
      <T x={x0 - 14} y={107} text="帰り" anchor="end" />
      <rect x={x0} y={88} width={x1 - x0} height={30} fill={RED_FILL} stroke={INK} strokeWidth="1.3" />
      <T x={x1 - 14} y={108} text="時速40km" anchor="end" />
      <Arrow x1={x1 - 96} x2={x0 + 12} y={103} color={RED} />
    </Frame>
  );
}

/* ===================== ratio_basic_01 ===================== */

/** ratio step1：上にねだん、下に倍。0.5 の真上が □、1 の真上が100円。 */
export function E5URatioLines() {
  return (
    <Frame w={440} h={122} label="上にねだん、下に倍をそろえた2本の数直線。1の真上が100円。0.5の真上が、求めるねだんで四角" caption="もとのねだんを1とみると、半額はどこ？">
      <DoubleLine x0={104} len={280} tail={26} y1={36} y2={84} top="ねだん(円)" bottom="倍" marks={[
        { at: 0, up: "0", down: "0" },
        { at: 0.5, up: "□", down: "0.5", color: BLUE },
        { at: 1, up: "100", down: "1" },
      ]} />
    </Frame>
  );
}

/** ratio step5・derivation：40回の帯（26回に色）と25回の帯（18回に色）。1回分のはばは同じ。 */
export function E5URatioBands() {
  const u = 9.4; // 1回
  const x0 = 40;
  const row = (y: number, name: string, all: number, hit: number, fill: string, color: string) => (
    <g>
      <T x={x0 - 12} y={y + 20} text={name} size={15} bold color={color} anchor="end" />
      <Dim x1={x0} x2={x0 + all * u} y={y - 10} text={`シュート ${all}回`} />
      <rect x={x0} y={y} width={all * u} height={28} fill={WHITE} />
      <rect x={x0} y={y} width={hit * u} height={28} fill={fill} />
      {Array.from({ length: all - 1 }, (_, k) => (
        <line key={k} x1={x0 + (k + 1) * u} y1={y + 21} x2={x0 + (k + 1) * u} y2={y + 28} stroke={MUTED} strokeWidth="0.7" />
      ))}
      <line x1={x0 + hit * u} y1={y} x2={x0 + hit * u} y2={y + 28} stroke={INK} strokeWidth="1.3" />
      <rect x={x0} y={y} width={all * u} height={28} fill="none" stroke={INK} strokeWidth="1.5" />
      <T x={x0 + (hit * u) / 2} y={y + 16} text={`入った ${hit}回`} size={12.5} />
    </g>
  );
  return (
    <Frame w={440} h={140} label="長さのちがう2本の帯。上のAさんの帯は40回分で、26回分に色がついている。下のBさんの帯は25回分で、18回分に色がついている" caption="全体の長さがちがう2本を、どうくらべる？">
      {row(30, "A", 40, 26, RED_FILL, RED)}
      {row(98, "B", 25, 18, BLUE_FILL, BLUE)}
    </Frame>
  );
}

/** ratio step9：0.8 の真上が960円、1 の真上が □円。 */
export function E5URatioBack() {
  return (
    <Frame w={440} h={122} label="上にねだん、下に倍をそろえた2本の数直線。960円の真下は、いくつにあたるかがわからないので、はてなマーク。その右の1の真上が、求めるねだんで四角" caption="960円は、もとのねだんを1とみると、いくつにあたる？">
      <DoubleLine x0={104} len={280} tail={26} y1={36} y2={84} top="ねだん(円)" bottom="倍" marks={[
        { at: 0, up: "0", down: "0" },
        { at: 0.8, up: "960", down: "？", color: RED },
        { at: 1, up: "□", down: "1", color: BLUE },
      ]} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E5U_FIGURES: Record<string, () => ReactElement> = {
  "<<E5U_UNIT_SAND>>": E5UUnitSand,
  "<<E5U_UNIT_TWO>>": E5UUnitTwo,
  "<<E5U_UNIT_TOWNS>>": E5UUnitTowns,
  "<<E5U_SPEED_LINES>>": E5USpeedLines,
  "<<E5U_SPEED_ROADS>>": E5USpeedRoads,
  "<<E5U_SPEED_TRIP>>": E5USpeedTrip,
  "<<E5U_RATIO_LINES>>": E5URatioLines,
  "<<E5U_RATIO_BANDS>>": E5URatioBands,
  "<<E5U_RATIO_BACK>>": E5URatioBack,
};
