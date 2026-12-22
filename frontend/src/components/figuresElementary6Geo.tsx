/**
 * 小学校算数 6年「対称な図形／拡大図と縮図／円の面積／角柱と円柱の体積／およその面積と体積」の図
 * （背骨 docs/elementary_geometry_design.md 系列19〜23）。
 *
 * step1・質的変化 step と、図がないと読めない step（条件図）にだけ図を置く。
 * 座標は計算で出し、長さ・角度の比を問題文と一致させる。図に答えや、答えと同じ数字は書かない。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションは 6年までの漢字で、問いの形で終える（SVG の中ではふりがなが描けない）。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かず、答えも言わない）。
 *
 * Math.tsx の MathBody は E6G_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const GREEN = "#4f9d69";
const WARM = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 30%, transparent)";
const RED_FILL = "color-mix(in oklch, #d9534f 35%, transparent)";
const GREEN_FILL = "color-mix(in oklch, #4f9d69 38%, transparent)";

type P = readonly [number, number];
const RAD = Math.PI / 180;
const f2 = (v: number) => Math.round(v * 100) / 100;
/** 頂点の列 → path の d（閉じる）。 */
const poly = (ps: readonly P[]) => `M ${ps.map(([x, y]) => `${f2(x)} ${f2(y)}`).join(" L ")} Z`;
/** 中心 (cx,cy)・半径 r の円の上の点。角度は上向きを 0°、時計回り。 */
const at = (cx: number, cy: number, r: number, deg: number): P => [cx + r * Math.sin(deg * RAD), cy - r * Math.cos(deg * RAD)];
/** 正 n 角形（1つの頂点が真上から start 度）。 */
const regular = (cx: number, cy: number, r: number, n: number, start = 0): P[] =>
  Array.from({ length: n }, (_, k) => at(cx, cy, r, start + (360 * k) / n));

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

function T({ x, y, text, anchor = "middle", color = INK, size = 13, bold = false, halo = false }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number; bold?: boolean; halo?: boolean }) {
  return (
    <text x={f2(x)} y={f2(y)} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 400} stroke={halo ? "var(--background)" : undefined} strokeWidth={halo ? 4 : undefined} paintOrder="stroke">
      {text}
    </text>
  );
}

/** 寸法線（両はしに短い線）。横・たてのどちらでも使う。 */
function Span({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const L = Math.hypot(x2 - x1, y2 - y1);
  const nx = (-(y2 - y1) / L) * 5;
  const ny = ((x2 - x1) / L) * 5;
  return (
    <g stroke={MUTED} strokeWidth="1.2">
      <line x1={f2(x1)} y1={f2(y1)} x2={f2(x2)} y2={f2(y2)} />
      <line x1={f2(x1 - nx)} y1={f2(y1 - ny)} x2={f2(x1 + nx)} y2={f2(y1 + ny)} />
      <line x1={f2(x2 - nx)} y1={f2(y2 - ny)} x2={f2(x2 + nx)} y2={f2(y2 + ny)} />
    </g>
  );
}

/** 右向きの矢じるし。 */
function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke={MUTED} strokeWidth="1.8" fill="none">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <path d={`M ${x2 - 7} ${y - 5} L ${x2} ${y} L ${x2 - 7} ${y + 5}`} />
    </g>
  );
}

/* ===================== e6_symmetry_01 ===================== */

/** 平行四辺形（中心 cx,cy・底辺 b・高さ h・上の辺のずれ s）。 */
const para = (cx: number, cy: number, b: number, h: number, s: number): P[] => [
  [cx - (b + s) / 2, cy + h / 2],
  [cx + (b - s) / 2, cy + h / 2],
  [cx + (b + s) / 2, cy - h / 2],
  [cx - (b - s) / 2, cy - h / 2],
];

/** 風車：直角二等辺三角形の羽根4まいを、90°ずつ回して置く。 */
const pinwheel = (cx: number, cy: number, r: number) =>
  [0, 90, 180, 270].map((d) => poly([[cx, cy], at(cx, cy, r, d), at(cx, cy, r / Math.SQRT2, d + 45)])).join(" ");

/** symmetry step1（条件図）：ア〜カの6つの図形。 */
export function E6GSymSix() {
  const cx = [80, 220, 360];
  const y1 = 58;
  const y2 = 176;
  const heart = (x: number, y: number) =>
    `M ${x} ${y + 38} C ${x - 14} ${y + 22} ${x - 42} ${y + 6} ${x - 42} ${y - 14} C ${x - 42} ${y - 38} ${x - 10} ${y - 42} ${x} ${y - 18} C ${x + 10} ${y - 42} ${x + 42} ${y - 38} ${x + 42} ${y - 14} C ${x + 42} ${y + 6} ${x + 14} ${y + 22} ${x} ${y + 38} Z`;
  const st = { fill: BLUE_FILL, stroke: INK, strokeWidth: 1.6, strokeLinejoin: "round" as const };
  return (
    <Frame w={440} h={244} label="6つの図形。アは二等辺三角形、イは平行四辺形、ウは正方形、エはハートの形、オは円、カは4まいの羽根が同じ向きにならんだ風車の形" caption="折ってぴったり重なる直線は、かける？">
      <path d={poly([[cx[0], y1 - 40], [cx[0] + 30, y1 + 38], [cx[0] - 30, y1 + 38]])} {...st} />
      <path d={poly(para(cx[1], y1, 78, 54, 30))} {...st} />
      <path d={poly(regular(cx[2], y1, 48, 4, 45))} {...st} />
      <path d={heart(cx[0], y2)} {...st} />
      <circle cx={cx[1]} cy={y2} r={38} {...st} />
      <path d={pinwheel(cx[2], y2, 42)} {...st} />
      {["ア 二等辺三角形", "イ 平行四辺形", "ウ 正方形"].map((t, k) => (
        <T key={t} x={cx[k]} y={y1 + 58} text={t} />
      ))}
      {["エ ハートの形", "オ 円", "カ 風車の形"].map((t, k) => (
        <T key={t} x={cx[k]} y={y2 + 62} text={t} />
      ))}
    </Frame>
  );
}

/** symmetry step4・derivation：ア〜オの5つの図形と、回す中心の点。 */
export function E6GSymTurn() {
  const cy = 64;
  const st = { fill: WARM, stroke: INK, strokeWidth: 1.6, strokeLinejoin: "round" as const };
  const items: { name: string; x: number; d: string }[] = [
    { name: "ア 正三角形", x: 50, d: poly(regular(50, cy, 38, 3)) },
    { name: "イ 正方形", x: 136, d: poly(regular(136, cy, 38, 4, 45)) },
    { name: "ウ 平行四辺形", x: 232, d: poly(para(232, cy, 66, 46, 26)) },
    { name: "エ 正五角形", x: 330, d: poly(regular(330, cy, 38, 5)) },
    { name: "オ 正六角形", x: 422, d: poly(regular(422, cy, 38, 6)) },
  ];
  return (
    <Frame w={474} h={132} label="5つの図形が横にならんでいる。アは正三角形、イは正方形、ウは平行四辺形、エは正五角形、オは正六角形。どれも、まん中に点がうってある" caption="まん中の点を中心に180°回すと、どうなる？">
      {items.map((s) => (
        <g key={s.name}>
          <path d={s.d} {...st} />
          <circle cx={s.x} cy={cy} r="3.2" fill={RED} />
          <T x={s.x} y={126} text={s.name} size={12} />
        </g>
      ))}
    </Frame>
  );
}

/** symmetry step8：横に半分→たてに半分に折った紙。折り目が交わるかどを、2cm と 3cm のところで切る。 */
export function E6GSymFold() {
  const u = 6.5; // 左の紙：1cm＝6.5（紙は 16cm×12cm）
  const x0 = 20;
  const y0 = 44;
  const W = 16 * u;
  const H = 12 * u;
  const v = 17; // 右の紙：1cm＝17（折ったあと 8cm×6cm）
  const X = 262;
  const Y = 142; // 折り目が交わるかど（左下）
  const half = 160;
  return (
    <Frame w={440} h={182} label="左は長方形の紙。横に半分とたてに半分の折り目が点線でかいてあり、まん中で交わる。右は、2回折って重なった紙。左の辺と下の辺が折り目で、その2つが交わるかどから、下の折り目にそって2センチ、左の折り目にそって3センチのところを結ぶ切り取り線がある" caption="切ってから開くと、どんな形の穴があく？">
      <rect x={x0} y={y0} width={W} height={H} fill={BLUE_FILL} stroke={INK} strokeWidth="1.5" />
      <g stroke={RED} strokeWidth="1.6" strokeDasharray="6 4">
        <line x1={x0} y1={y0 + H / 2} x2={x0 + W} y2={y0 + H / 2} />
        <line x1={x0 + W / 2} y1={y0} x2={x0 + W / 2} y2={y0 + H} />
      </g>
      <circle cx={x0 + W / 2} cy={y0 + H / 2} r="3.6" fill={RED} />
      <T x={x0 + W / 2} y={y0 + H + 20} text="点線は折り目" size={12} color={MUTED} />
      <Arrow x1={half - 16} x2={half + 14} y={y0 + H / 2} />
      <T x={half} y={y0 + H / 2 - 12} text="2回折る" size={12} color={MUTED} />
      {/* 下に重なっている紙 */}
      {[6, 4, 2].map((d) => (
        <path key={d} d={`M ${X} ${Y - 6 * v - d} H ${X + 8 * v + d} V ${Y}`} fill="none" stroke={MUTED} strokeWidth="1" />
      ))}
      <rect x={X} y={Y - 6 * v} width={8 * v} height={6 * v} fill={BLUE_FILL} />
      <path d={`M ${X} ${Y - 6 * v} H ${X + 8 * v} V ${Y}`} fill="none" stroke={INK} strokeWidth="1.5" />
      <path d={poly([[X, Y], [X + 2 * v, Y], [X, Y - 3 * v]])} fill={RED_FILL} />
      <path d={`M ${X} ${Y - 6 * v} V ${Y} H ${X + 8 * v}`} fill="none" stroke={RED} strokeWidth="2.6" />
      <line x1={X - 5} y1={Y - 3 * v - 7.5} x2={X + 2 * v + 5} y2={Y + 7.5} stroke={INK} strokeWidth="1.8" strokeDasharray="5 3" />
      <circle cx={X} cy={Y} r="4" fill={RED} />
      <T x={X - 10} y={Y - 1.5 * v + 5} text="3cm" anchor="end" />
      <T x={X + v} y={Y + 21} text="2cm" />
      <T x={X + 5.5 * v} y={Y + 19} text="折り目" size={12} color={RED} />
      <T x={X - 10} y={Y - 5 * v} text="折り目" size={12} color={RED} anchor="end" />
      <T x={X + 2.3 * v} y={Y - 2.6 * v} text="切り取り線" size={12} anchor="start" />
    </Frame>
  );
}

/* ===================== e6_scale_01 ===================== */

/** scale step1：四角形アと、その2倍の拡大図イ。辺ABは 3.5cm。 */
export function E6GScaleTwo() {
  const u = 17; // 1cm＝17
  const shape: P[] = [[0, 0], [3.5, 0], [4.4, 2.6], [1, 3.4]]; // 左下から反時計回り（y は上向き）
  const place = (ox: number, oy: number, k: number): P[] => shape.map(([x, y]) => [ox + x * u * k, oy - y * u * k]);
  const a = place(44, 140, 1);
  const b = place(220, 140, 2);
  const names = (ps: P[], s: string) =>
    ps.map(([x, y], k) => <T key={s[k]} x={x + [-10, 11, 11, -6][k]} y={y + [6, 6, -2, -8][k]} text={s[k]} size={13} />);
  return (
    <Frame w={440} h={176} label="小さい四角形アと、それを形を変えないで2倍に大きくした四角形イ。アの辺ABは3.5センチ。イの辺EFがこれに対応し、長さははてなになっている" caption="大きくしても変わらないのは、何？">
      <path d={poly(a)} fill={BLUE_FILL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d={poly(b)} fill={WARM} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <line x1={a[0][0]} y1={a[0][1]} x2={a[1][0]} y2={a[1][1]} stroke={RED} strokeWidth="3" />
      <line x1={b[0][0]} y1={b[0][1]} x2={b[1][0]} y2={b[1][1]} stroke={RED} strokeWidth="3" />
      {names(a, "ABCD")}
      {names(b, "EFGH")}
      <T x={(a[0][0] + a[1][0]) / 2} y={160} text="3.5cm" color={RED} bold />
      <T x={(b[0][0] + b[1][0]) / 2} y={160} text="？cm" color={RED} bold />
      <T x={a[0][0] + 2.3 * u} y={140 - 1.4 * u} text="ア" size={15} bold />
      <T x={b[0][0] + 4.6 * u} y={140 - 3 * u} text="イ" size={15} bold />
    </Frame>
  );
}

/** 3辺が a（下の辺）・b（左の辺）・c（右の辺）の三角形。左下を (ox,oy) に置く。 */
function sss(ox: number, oy: number, a: number, b: number, c: number): P[] {
  const x = (a * a + b * b - c * c) / (2 * a);
  return [[ox, oy], [ox + a, oy], [ox + x, oy - Math.sqrt(b * b - x * x)]];
}

/** scale step4：辺が 4・6・8cm の三角形アと、いちばん短い辺が 6cm の拡大図イ。 */
export function E6GScaleTri() {
  const u = 16;
  const a = sss(44, 112, 8 * u, 4 * u, 6 * u);
  const b = sss(232, 112, 12 * u, 6 * u, 9 * u);
  const mid = (p: P, q: P): P => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const al = mid(a[0], a[2]);
  const ar = mid(a[2], a[1]);
  const bl = mid(b[0], b[2]);
  return (
    <Frame w={440} h={142} label="三角形アと、その拡大図の三角形イ。アの辺は短い順に4センチ、6センチ、8センチ。イのいちばん短い辺は6センチ。いちばん長い辺は、はてなになっている" caption="短い辺と長い辺は、同じようにのびる？">
      <path d={poly(a)} fill={BLUE_FILL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d={poly(b)} fill={WARM} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <T x={al[0] - 8} y={al[1] - 2} text="4cm" anchor="end" color={RED} bold />
      <T x={ar[0] + 6} y={ar[1] - 6} text="6cm" anchor="start" />
      <T x={44 + 4 * u} y={132} text="8cm" color={BLUE} bold />
      <T x={bl[0] - 8} y={bl[1] - 2} text="6cm" anchor="end" color={RED} bold />
      <T x={232 + 6 * u} y={132} text="？cm" color={BLUE} bold />
      <T x={a[2][0] + 10} y={101} text="ア" size={15} bold />
      <T x={b[2][0] + 14} y={95} text="イ" size={15} bold />
    </Frame>
  );
}

/** scale step9・derivation：底辺 4cm・高さ 5cm の三角形と、その3倍の拡大図。 */
export function E6GScaleArea() {
  const u = 11;
  const base = 182;
  const tri = (ox: number, k: number): P[] => [[ox, base], [ox + 4 * u * k, base], [ox + 1.5 * u * k, base - 5 * u * k]];
  const a = tri(80, 1);
  const b = tri(230, 3);
  return (
    <Frame w={440} h={210} label="底辺4センチ、高さ5センチの三角形と、その3倍の拡大図。大きい三角形は、底辺も高さも3倍になっている" caption="大きい三角形に、小さい三角形は何まい入りそう？">
      <path d={poly(a)} fill={BLUE_FILL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <path d={poly(b)} fill={WARM} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <line x1={a[2][0]} y1={a[2][1]} x2={a[2][0]} y2={base} stroke={RED} strokeWidth="1.3" strokeDasharray="4 3" />
      <path d={`M ${a[2][0]} ${base - 7} h 7 v 7`} fill="none" stroke={RED} strokeWidth="1.1" />
      <Span x1={62} y1={base - 5 * u} x2={62} y2={base} />
      <T x={54} y={base - 2.5 * u + 5} text="5cm" anchor="end" />
      <T x={80 + 2 * u} y={base + 19} text="4cm" />
      <Arrow x1={150} x2={200} y={base - 40} />
      <T x={175} y={base - 50} text="3倍の拡大図" size={12} color={MUTED} />
    </Frame>
  );
}

/* ===================== e6_circle_area_01 ===================== */

/** circle step1：半径 10cm の円と、外側・内側にぴったり付く正方形。 */
export function E6GCirBetween() {
  const r = 80;
  const cx = 220;
  const cy = 90;
  return (
    <Frame w={440} h={180} label="半径10センチの円。外側に、円にぴったり付く正方形がある。内側には、4つの頂点が円の上にある、かたむいた正方形がある" caption="円の広さは、何と何の間にある？">
      <rect x={cx - r} y={cy - r} width={2 * r} height={2 * r} fill="none" stroke={BLUE} strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r} fill={WARM} stroke={INK} strokeWidth="1.8" />
      <path d={poly(regular(cx, cy, r, 4))} fill="none" stroke={GREEN} strokeWidth="2" />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={RED} strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="3" fill={RED} />
      <T x={cx + r / 2 - 4} y={cy - 6} text="10cm" color={RED} bold />
      <T x={cx + r + 12} y={24} text="外側の正方形" anchor="start" color={BLUE} size={12} />
      <T x={cx - r - 12} y={cy + 4} text="内側の正方形" anchor="end" color={GREEN} size={12} />
      <line x1={cx - r - 9} y1={cy} x2={cx - r + 10} y2={cy + 4} stroke={GREEN} strokeWidth="1" />
    </Frame>
  );
}

/** circle step3・derivation：16等分した円と、たがいちがいにならべかえた形。 */
export function E6GCirSlice() {
  const n = 16;
  const r = 62;
  const cx = 78;
  const cy = 82;
  const half = 180 / n; // おうぎ形の半分の角
  const c = 2 * r * Math.sin(half * RAD); // 1つ分のはば
  const hgt = r * Math.cos(half * RAD);
  const x0 = 206;
  const top = cy - hgt / 2;
  const bot = cy + hgt / 2;
  const slice = (p: P, q: P, s: P) => `M ${f2(p[0])} ${f2(p[1])} L ${f2(q[0])} ${f2(q[1])} A ${r} ${r} 0 0 1 ${f2(s[0])} ${f2(s[1])} Z`;
  return (
    <Frame w={440} h={150} label="左は、中心から16等分した円で、上半分と下半分の色がちがう。右は、切り分けた形をたがいちがいにならべたもので、長方形に近い形になっている。たては半径の10センチ。横の長さは、はてな" caption="横の長さは、円のどこの長さ？">
      {Array.from({ length: n }, (_, k) => {
        const s = -90 + (360 * k) / n;
        return <path key={k} d={slice([cx, cy], at(cx, cy, r, s), at(cx, cy, r, s + 360 / n))} fill={k < n / 2 ? RED_FILL : BLUE_FILL} stroke={INK} strokeWidth="1" />;
      })}
      <T x={cx} y={12} text="半径10cm" size={12} />
      <Arrow x1={152} x2={182} y={cy} />
      {Array.from({ length: n / 2 }, (_, k) => {
        const x = x0 + k * c;
        // 弧が上（とがったほうが下）
        return <path key={`u${k}`} d={slice([x + c / 2, bot], [x, top], [x + c, top])} fill={RED_FILL} stroke={INK} strokeWidth="1" />;
      })}
      {Array.from({ length: n / 2 }, (_, k) => {
        const x = x0 + c / 2 + k * c;
        // 弧が下（とがったほうが上）
        return <path key={`d${k}`} d={slice([x + c / 2, top], [x + c, bot], [x, bot])} fill={BLUE_FILL} stroke={INK} strokeWidth="1" />;
      })}
      <Span x1={x0} y1={bot + 14} x2={x0 + (n / 2) * c} y2={bot + 14} />
      <T x={x0 + (n / 4) * c} y={bot + 32} text="？cm" color={RED} bold />
      <T x={x0 - 4} y={cy + 5 - 24} text="10cm" anchor="end" size={12} />
    </Frame>
  );
}

/** circle step7：直径 40cm と 20cm のピザ。外側の正方形も点線でかく。 */
export function E6GCirPizza() {
  const u = 3.6; // 1cm＝3.6
  const base = 162;
  const pizza = (cx: number, d: number) => {
    const r = (d / 2) * u;
    const cy = base - r;
    return (
      <g>
        <rect x={cx - r} y={cy - r} width={2 * r} height={2 * r} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />
        <circle cx={cx} cy={cy} r={r} fill={WARM} stroke={INK} strokeWidth="1.8" />
        <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={RED} strokeWidth="1.6" />
        <T x={cx} y={cy - 7} text={`${d}cm`} color={RED} bold />
      </g>
    );
  };
  return (
    <Frame w={440} h={172} label="直径40センチの大きい円と、直径20センチの小さい円。どちらも、外側にぴったり付く正方形が点線でかいてある" caption="広さのちがいは、何で決まる？">
      {pizza(150, 40)}
      {pizza(326, 20)}
    </Frame>
  );
}

/** circle step10（条件図）：1辺 10cm の正方形と、向かい合う頂点を中心にした2つの1/4円。 */
export function E6GCirLeaf() {
  const s = 150;
  const x = 145;
  const y = 14;
  return (
    <Frame w={440} h={190} label="1辺10センチの正方形ABCD。左下の頂点Bと、右上の頂点Dを中心にして、半径10センチの円の4分の1がそれぞれかいてある。2つが重なった葉の形に色がついている" caption="葉の形は、どんな形の重なり？">
      <path d={`M ${x} ${y} A ${s} ${s} 0 0 1 ${x + s} ${y + s} A ${s} ${s} 0 0 1 ${x} ${y} Z`} fill={GREEN_FILL} />
      <path d={`M ${x} ${y} A ${s} ${s} 0 0 1 ${x + s} ${y + s}`} fill="none" stroke={BLUE} strokeWidth="2" />
      <path d={`M ${x + s} ${y + s} A ${s} ${s} 0 0 1 ${x} ${y}`} fill="none" stroke={RED} strokeWidth="2" />
      <rect x={x} y={y} width={s} height={s} fill="none" stroke={INK} strokeWidth="1.6" />
      <circle cx={x} cy={y + s} r="3.4" fill={BLUE} />
      <circle cx={x + s} cy={y} r="3.4" fill={RED} />
      <T x={x - 11} y={y + 8} text="A" />
      <T x={x - 11} y={y + s + 4} text="B" color={BLUE} bold />
      <T x={x + s + 11} y={y + s + 4} text="C" />
      <T x={x + s + 11} y={y + 8} text="D" color={RED} bold />
      <T x={x + s / 2} y={y + s + 19} text="10cm" />
      <T x={x - 9} y={y + s / 2 + 5} text="10cm" anchor="end" />
    </Frame>
  );
}

/* ===================== e6_prism_volume_01 ===================== */

/** prism step1・derivation：たて3cm・横5cm・高さ4cm の直方体。いちばん下の1cm分の段だけ区切る。 */
export function E6GPriLayer() {
  const u = 27;
  const dx = 0.5 * u * Math.cos(38 * RAD) * 1.25; // おくゆき1cm分
  const dy = 0.5 * u * Math.sin(38 * RAD) * 1.25;
  const x0 = 140;
  const y0 = 158;
  const q = (x: number, y: number, z: number): P => [x0 + x * u + y * dx, y0 - z * u - y * dy];
  const seg = (a: P, b: P, key: string, dash = false, w = 1) => (
    <line key={key} x1={f2(a[0])} y1={f2(a[1])} x2={f2(b[0])} y2={f2(b[1])} stroke={dash ? MUTED : INK} strokeWidth={w} strokeDasharray={dash ? "4 3" : undefined} />
  );
  const lab = q(5, 1.5, 0);
  return (
    <Frame w={440} h={184} label="たて3センチ、横5センチ、高さ4センチの直方体。いちばん下に、高さ1センチ分の段が色でしめされ、1センチごとに区切られている。上のほうは区切られていない" caption="同じ段が、いくつ重なっている？">
      <path d={poly([q(0, 0, 0), q(5, 0, 0), q(5, 0, 1), q(0, 0, 1)])} fill={WARM} />
      <path d={poly([q(5, 0, 0), q(5, 3, 0), q(5, 3, 1), q(5, 0, 1)])} fill={WARM} />
      <path d={poly([q(0, 0, 1), q(5, 0, 1), q(5, 3, 1), q(0, 3, 1)])} fill={BLUE_FILL} />
      {[1, 2, 3, 4].map((k) => seg(q(k, 0, 0), q(k, 0, 1), `f${k}`))}
      {[1, 2, 3, 4].map((k) => seg(q(k, 0, 1), q(k, 3, 1), `t${k}`))}
      {[1, 2].map((k) => seg(q(5, k, 0), q(5, k, 1), `s${k}`))}
      {[1, 2].map((k) => seg(q(0, k, 1), q(5, k, 1), `r${k}`))}
      {seg(q(0, 0, 1), q(5, 0, 1), "e1", false, 1.4)}
      {seg(q(5, 0, 1), q(5, 3, 1), "e2", false, 1.4)}
      {seg(q(0, 0, 1), q(0, 3, 1), "e3", true)}
      {seg(q(0, 3, 1), q(5, 3, 1), "e4", true)}
      {seg(q(0, 3, 1), q(0, 3, 4), "e5", true)}
      <path d={poly([q(0, 0, 0), q(5, 0, 0), q(5, 0, 4), q(0, 0, 4)])} fill="none" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d={`${poly([q(5, 0, 0), q(5, 3, 0), q(5, 3, 4), q(5, 0, 4)])} ${poly([q(0, 0, 4), q(5, 0, 4), q(5, 3, 4), q(0, 3, 4)])}`} fill="none" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <T x={x0 + 2.5 * u} y={y0 + 19} text="5cm" />
      <T x={lab[0] + 12} y={lab[1] + 12} text="3cm" anchor="start" />
      <Span x1={x0 - 14} y1={y0 - 4 * u} x2={x0 - 14} y2={y0} />
      <T x={x0 - 24} y={y0 - 2 * u + 5} text="4cm" anchor="end" />
      <T x={q(5, 3, 0.5)[0] + 10} y={q(5, 3, 0.5)[1] + 2} text="1cm分の段" anchor="start" size={12} color={MUTED} />
    </Frame>
  );
}

/** prism step4：ねかせた四角柱。手前の面が、上底3cm・下底7cm・高さ4cmの台形。長さ12cm。 */
export function E6GPriLying() {
  const u = 17;
  const x0 = 78;
  const y0 = 148;
  const ox = 12 * u * 0.8 * Math.cos(22 * RAD); // おくへ12cm（ななめにかくので 0.8 に縮める）
  const oy = 12 * u * 0.8 * Math.sin(22 * RAD);
  const front: P[] = [[x0, y0], [x0 + 7 * u, y0], [x0 + 5 * u, y0 - 4 * u], [x0 + 2 * u, y0 - 4 * u]];
  const back = front.map(([x, y]) => [x + ox, y - oy] as const);
  const ln = (a: P, b: P, key: string, dash = false) => (
    <line key={key} x1={f2(a[0])} y1={f2(a[1])} x2={f2(b[0])} y2={f2(b[1])} stroke={dash ? MUTED : INK} strokeWidth={dash ? 1.1 : 1.7} strokeDasharray={dash ? "4 3" : undefined} />
  );
  return (
    <Frame w={440} h={176} label="横にねかせた四角柱。手前とおくの面は台形で、上底3センチ、下底7センチ、高さ4センチ。手前からおくまでの長さは12センチ。下になっている面は長方形" caption="この四角柱の底面は、どの面？">
      <path d={poly([front[1], back[1], back[2], front[2]])} fill={BLUE_FILL} />
      <path d={poly([front[2], back[2], back[3], front[3]])} fill={BLUE_FILL} />
      <path d={poly(front)} fill={BLUE_FILL} />
      {ln(front[0], back[0], "h1", true)}
      {ln(back[0], back[1], "h2", true)}
      {ln(back[0], back[3], "h3", true)}
      <path d={poly(front)} fill="none" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      {[1, 2, 3].map((k) => ln(front[k], back[k], `b${k}`))}
      {ln(back[1], back[2], "c1")}
      {ln(back[2], back[3], "c2")}
      <line x1={front[3][0]} y1={front[3][1]} x2={front[3][0]} y2={y0} stroke={RED} strokeWidth="1.3" strokeDasharray="4 3" />
      <path d={`M ${front[3][0]} ${y0 - 7} h 7 v 7`} fill="none" stroke={RED} strokeWidth="1.1" />
      <T x={front[3][0] + 6} y={y0 - 1.3 * u} text="4cm" anchor="start" color={RED} halo />
      <T x={x0 + 3.5 * u} y={y0 + 19} text="7cm" />
      <T x={x0 + 3.5 * u} y={y0 - 4 * u + 15} text="3cm" />
      <T x={(front[1][0] + back[1][0]) / 2 + 8} y={(front[1][1] + back[1][1]) / 2 + 15} text="12cm" anchor="start" />
    </Frame>
  );
}

/** prism step8：半径5cm・高さ8cm の円柱と、半径10cm・高さ4cm の円柱。 */
export function E6GPriCyl() {
  const u = 9;
  const base = 124;
  const cyl = (cx: number, r: number, h: number, fill: string) => {
    const R = r * u;
    const e = R * 0.26;
    const top = base - h * u;
    return (
      <g>
        <path d={`M ${cx - R} ${top} V ${base} A ${R} ${e} 0 0 0 ${cx + R} ${base} V ${top} A ${R} ${e} 0 0 1 ${cx - R} ${top} Z`} fill={fill} />
        <ellipse cx={cx} cy={top} rx={R} ry={e} fill={fill} />
        <path d={`M ${cx - R} ${base} A ${R} ${e} 0 0 1 ${cx + R} ${base}`} fill="none" stroke={MUTED} strokeWidth="1.1" strokeDasharray="4 3" />
        <path d={`M ${cx - R} ${top} V ${base} A ${R} ${e} 0 0 0 ${cx + R} ${base} V ${top}`} fill="none" stroke={INK} strokeWidth="1.7" />
        <ellipse cx={cx} cy={top} rx={R} ry={e} fill="none" stroke={INK} strokeWidth="1.7" />
        <line x1={cx} y1={top} x2={cx + R} y2={top} stroke={RED} strokeWidth="1.8" />
        <circle cx={cx} cy={top} r="2.6" fill={RED} />
        <T x={cx + R / 2} y={top - e - 5} text={`${r}cm`} color={RED} bold />
        <Span x1={cx - R - 12} y1={top} x2={cx - R - 12} y2={base} />
        <T x={cx - R - 20} y={(top + base) / 2 + 5} text={`${h}cm`} anchor="end" />
      </g>
    );
  };
  return (
    <Frame w={440} h={156} label="2つの円柱。左は底面の半径5センチ、高さ8センチ。右は底面の半径10センチ、高さ4センチ" caption="体積は、どちらが大きい？ それとも同じ？">
      {cyl(108, 5, 8, BLUE_FILL)}
      <Arrow x1={170} x2={196} y={90} />
      {cyl(334, 10, 4, WARM)}
    </Frame>
  );
}

/* ===================== e6_estimate_01 ===================== */

/** 葉のりんかく（中心は方眼の交点・単位は cm・y は上向き）。右上がとがる。 */
function leafOutline(): P[] {
  const n = 3;
  const R = 2.74;
  return Array.from({ length: 180 }, (_, k) => {
    const t = k * 2 * RAD;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const base = R / (Math.abs(c) ** n + Math.abs(s) ** n) ** (1 / n);
    let d = Math.abs(((k * 2 - 45 + 540) % 360) - 180); // 右上（45°）からのずれ
    d = Math.min(d, 45);
    const r = base + 0.85 * (1 - d / 45) ** 2;
    return [r * c, r * s] as const;
  });
}

/** estimate step1：1cm² の方眼と葉。全部うまるます 16・一部だけのます 20 になるように、りんかくを計算で決めた。 */
export function E6GEstLeaf() {
  const u = 21;
  const cx = 220;
  const cy = 92;
  const pt = (x: number, y: number): P => [cx + x * u, cy - y * u];
  const vein = (t: number, side: 1 | -1) => {
    const a = pt(t, t);
    const b = side === 1 ? pt(t + 0.15, t + 1.35) : pt(t + 1.35, t + 0.15);
    return <line key={`${t}${side}`} x1={f2(a[0])} y1={f2(a[1])} x2={f2(b[0])} y2={f2(b[1])} />;
  };
  const s0 = pt(-2.9, -2.9);
  const s1 = pt(2.3, 2.3);
  return (
    <Frame w={440} h={184} label="1ますが1平方センチメートルの方眼に、角の丸いひし形のような葉が1まいのっている。全部が葉でうまっているますと、一部だけが葉のますがある" caption="はしのますは、どう数える？">
      <g stroke={MUTED} strokeWidth="0.9">
        {Array.from({ length: 13 }, (_, k) => (
          <line key={`v${k}`} x1={cx + (k - 6) * u} y1={cy - 4 * u} x2={cx + (k - 6) * u} y2={cy + 4 * u} />
        ))}
        {Array.from({ length: 9 }, (_, k) => (
          <line key={`h${k}`} x1={cx - 6 * u} y1={cy + (k - 4) * u} x2={cx + 6 * u} y2={cy + (k - 4) * u} />
        ))}
      </g>
      <path d={poly(leafOutline().map(([x, y]) => pt(x, y)))} fill={GREEN_FILL} stroke={GREEN} strokeWidth="2" strokeLinejoin="round" />
      <g stroke={GREEN} strokeWidth="1" opacity="0.8">
        <line x1={f2(s0[0])} y1={f2(s0[1])} x2={f2(s1[0])} y2={f2(s1[1])} strokeWidth="1.8" />
        {[-1.3, -0.4, 0.5].flatMap((t) => [vein(t, 1), vein(t, -1)])}
      </g>
      <T x={cx + 6 * u + 8} y={cy + 4 * u - 5} text="1ますは1cm²" anchor="start" size={12} color={MUTED} />
    </Frame>
  );
}

/** 角の丸い池：半径のめやす aの、円と正方形の間の形。 */
const pond = (cx: number, cy: number, a: number, n: number): P[] =>
  Array.from({ length: 120 }, (_, k) => {
    const t = k * 3 * RAD;
    const r = a / (Math.abs(Math.cos(t)) ** n + Math.abs(Math.sin(t)) ** n) ** (1 / n);
    return [cx + r * Math.cos(t), cy - r * Math.sin(t)] as const;
  });

/** estimate step4：同じ池を、直径20m の円とみた図と、1辺18m の正方形とみた図。 */
export function E6GEstPond() {
  const u = 7; // 1m＝7
  const cy = 84;
  const l = 116;
  const r = 324;
  const st = { fill: BLUE_FILL, stroke: BLUE, strokeWidth: 1.4 };
  return (
    <Frame w={440} h={186} label="角の丸い同じ池が2つかいてある。左は、直径20メートルの円とみたところ。右は、1辺18メートルの正方形とみたところ。どちらも、池のふちから少しはみ出したり、足りなかったりする" caption="はみ出すところと足りないところは、どのくらい？">
      <path d={poly(pond(l, cy, 9.4 * u, 2.9))} {...st} />
      <path d={poly(pond(r, cy, 9.4 * u, 2.9))} {...st} />
      <circle cx={l} cy={cy} r={10 * u} fill="none" stroke={RED} strokeWidth="1.8" strokeDasharray="6 4" />
      <line x1={l - 10 * u} y1={cy} x2={l + 10 * u} y2={cy} stroke={RED} strokeWidth="1.2" />
      <T x={l} y={cy - 7} text="20m" color={RED} bold />
      <rect x={r - 9 * u} y={cy - 9 * u} width={18 * u} height={18 * u} fill="none" stroke={RED} strokeWidth="1.8" strokeDasharray="6 4" />
      <T x={r} y={cy + 9 * u - 8} text="18m" color={RED} bold />
      <T x={l} y={cy + 10 * u + 22} text="円とみる" />
      <T x={r} y={cy + 10 * u + 22} text="正方形とみる" />
    </Frame>
  );
}

/** estimate step8：およそ 8.3m と 6.1m の花だんと、大きくした目もり（0.1m ごと）。 */
export function E6GEstMeasure() {
  const u = 19;
  const x0 = 60;
  const y0 = 24;
  const m = 66; // 大きくした目もり：0.1m＝66
  const c = 336; // 8.3 の目もり
  const y = 100;
  const edge = c + 0.22 * m;
  return (
    <Frame w={440} h={172} label="左は、たてがおよそ6.1メートル、横がおよそ8.3メートルの長方形の花だん。右は、横の長さをはかったまきじゃくの目もりを大きくしたもの。花だんのはしは、8.3の目もりの近くにあるが、ぴったりではない" caption="8.3の次の位の数字は、わかっている？">
      <rect x={x0} y={y0} width={8.3 * u} height={6.1 * u} fill={GREEN_FILL} stroke={INK} strokeWidth="1.6" />
      <T x={x0 + 4.15 * u} y={y0 + 6.1 * u + 19} text="およそ8.3m" />
      <T x={x0 + 8} y={y0 + 3.05 * u + 5} text="およそ6.1m" anchor="start" />
      <path d={`M ${x0 + 8.3 * u + 4} ${y0 + 6.1 * u - 4} L ${c - 1.35 * m} ${y + 22}`} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" fill="none" />
      <rect x={c - 1.35 * m} y={y0} width={edge - (c - 1.35 * m)} height={y - y0} fill={GREEN_FILL} />
      <line x1={edge} y1={y0} x2={edge} y2={y} stroke={INK} strokeWidth="2.4" />
      <rect x={c - 1.35 * m} y={y} width={2.7 * m} height={34} fill={WARM} stroke={INK} strokeWidth="1.2" />
      {[-1, 0, 1].map((k) => (
        <g key={k}>
          <line x1={c + k * m} y1={y} x2={c + k * m} y2={y + 13} stroke={INK} strokeWidth="1.6" />
          <T x={c + k * m} y={y + 28} text={(8.3 + k * 0.1).toFixed(1)} />
        </g>
      ))}
      <T x={edge - 6} y={y0 + 20} text="花だんのはし" anchor="end" size={12} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E6G_FIGURES: Record<string, () => ReactElement> = {
  "<<E6G_SYM_SIX>>": E6GSymSix,
  "<<E6G_SYM_TURN>>": E6GSymTurn,
  "<<E6G_SYM_FOLD>>": E6GSymFold,
  "<<E6G_SCALE_TWO>>": E6GScaleTwo,
  "<<E6G_SCALE_TRI>>": E6GScaleTri,
  "<<E6G_SCALE_AREA>>": E6GScaleArea,
  "<<E6G_CIR_BETWEEN>>": E6GCirBetween,
  "<<E6G_CIR_SLICE>>": E6GCirSlice,
  "<<E6G_CIR_PIZZA>>": E6GCirPizza,
  "<<E6G_CIR_LEAF>>": E6GCirLeaf,
  "<<E6G_PRI_LAYER>>": E6GPriLayer,
  "<<E6G_PRI_LYING>>": E6GPriLying,
  "<<E6G_PRI_CYL>>": E6GPriCyl,
  "<<E6G_EST_LEAF>>": E6GEstLeaf,
  "<<E6G_EST_POND>>": E6GEstPond,
  "<<E6G_EST_MEASURE>>": E6GEstMeasure,
};
