/**
 * 小学校算数 1年「くらべかた／とけい」・2年「時こくと時間／グラフとひょう」の図
 * （背骨 docs/elementary_data_measure_design.md 系列1・2・6・10）。
 *
 * step1・質的変化と、図がないと問題が読めない条件図だけに置く。答えの数は、図にも aria-label にも書かない。
 * ますの数・はりの角度・時こくの位置・列の長さは、すべて問題文の値から座標を計算する。
 * みじかい はりは、分に合わせて進んだ位置にかく（1時間で30°、1分で0.5°）。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。キャプションは問いの形で終える。
 * SVG の中の字：1年の図は ひらがなと数字だけ、2年の図は 2年までの漢字だけ。
 *
 * Math.tsx の MathBody は E1T_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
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

type Cell = [number, number];

function Frame({ children, w, h, label, caption }: { children: ReactNode; w: number; h: number; label: string; caption: string }) {
  const H = h + 26;
  return (
    <svg viewBox={`0 0 ${w} ${H}`} className="w-full h-auto" style={{ maxWidth: w }} role="img" aria-label={label}>
      {children}
      <text x={w / 2} y={H - 8} fontSize="14" fill={INK} textAnchor="middle">
        {caption}
      </text>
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

/** ますの線（cols × rows）。 */
function Grid({ x, y, u, cols, rows }: { x: number; y: number; u: number; cols: number; rows: number }) {
  return (
    <g stroke={MUTED} strokeWidth="0.9">
      {Array.from({ length: cols + 1 }, (_, k) => (
        <line key={`v${k}`} x1={x + k * u} y1={y} x2={x + k * u} y2={y + rows * u} />
      ))}
      {Array.from({ length: rows + 1 }, (_, k) => (
        <line key={`h${k}`} x1={x} y1={y + k * u} x2={x + cols * u} y2={y + k * u} />
      ))}
    </g>
  );
}

/* ===================== e1_compare_01 ===================== */

/** compare step1：12ますの列の上のテープ。左の はしから 2ます ずらして置く。 */
export function E1TTape() {
  const u = 32;
  const x0 = 28;
  const from = 2;
  const len = 7;
  return (
    <Frame w={440} h={78} label="おなじ おおきさの ますが よこに ならび、その うえに「あ」の テープが ある。テープの ひだりの はしは、いちばん ひだりの ますより みぎに ある" caption="テープは、どこから どこまで？">
      <T x={x0 + (from + len / 2) * u} y={20} text="あ" size={15} bold />
      <rect data-part="tape" x={x0 + from * u} y={34} width={len * u} height={20} fill={RED_FILL} />
      <Grid x={x0} y={28} u={u} cols={12} rows={1} />
      <rect x={x0 + from * u} y={34} width={len * u} height={20} fill="none" stroke={INK} strokeWidth="1.6" />
    </Frame>
  );
}

/** まがった ひもが とおる ます（となりあう ますを 順に）。ますの まん中を とおるので、1ますにつき ちょうど 1ますぶん。 */
const ROPE_CELLS: Cell[] = [[0, 2], [1, 2], [1, 1], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [4, 2], [5, 2], [5, 1]];

/** compare step2・derivation：まっすぐな ひも（8ます）と まがった ひも（11ます）。 */
export function E1TRopes() {
  const u = 28;
  const x0 = 62;
  const yA = 14;
  const yB = 58;
  const pts = ROPE_CELLS.map(([c, r]) => [x0 + (c + 0.5) * u, yB + (r + 0.5) * u]);
  const start = [x0, yB + 2.5 * u]; // さいしょの ますの ひだりの へり
  const end = [x0 + 5.5 * u, yB + u]; // さいごの ますの うえの へり
  const path = [start, ...pts, end].map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <Frame w={440} h={150} label="おなじ おおきさの ますの うえに、ひもが 2ほん ある。うえの「い」は まっすぐで、よこに ながく のびる。したの「う」は くねくねと まがり、よこの はばは「い」より せまい" caption="ながい ひもは、どちら？">
      <T x={x0 - 20} y={yA + u / 2 + 5} text="い" size={15} bold color={BLUE} />
      <Grid x={x0} y={yA} u={u} cols={12} rows={1} />
      <line data-part="i" x1={x0} y1={yA + u / 2} x2={x0 + 8 * u} y2={yA + u / 2} stroke={BLUE} strokeWidth="8" />
      <T x={x0 - 20} y={yB + 1.5 * u + 5} text="う" size={15} bold color={RED} />
      <Grid x={x0} y={yB} u={u} cols={12} rows={3} />
      <polyline data-part="u" points={path} fill="none" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
    </Frame>
  );
}

/** compare step5：えんぴつ 1ぽんの ながさ ＝ けしごむ 3こぶん。はしを そろえて ならべる。 */
export function E1TPencil() {
  const u = 74; // けしごむ 1こ
  const x0 = 130;
  const L = 3 * u;
  return (
    <Frame w={440} h={104} label="うえに えんぴつが 1ぽん。その したに、けしごむが 3こ、すきまなく ならぶ。りょうほうの はしが そろって いる" caption="つくえと たな、ながいのは どちら？">
      <T x={x0 - 16} y={34} text="えんぴつ" anchor="end" />
      <rect x={x0} y={20} width={L - 26} height={18} fill={WARM} stroke={INK} strokeWidth="1.4" />
      <path d={`M ${x0 + L - 26} 20 L ${x0 + L} 29 L ${x0 + L - 26} 38 Z`} fill={SAND} stroke={INK} strokeWidth="1.4" />
      <path d={`M ${x0 + L - 8} 26.2 L ${x0 + L} 29 L ${x0 + L - 8} 31.8 Z`} fill={INK} />
      {[0, L].map((d) => (
        <line key={d} x1={x0 + d} y1={12} x2={x0 + d} y2={90} stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      ))}
      <T x={x0 - 16} y={76} text="けしごむ" anchor="end" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={x0 + k * u} y={58} width={u} height={26} rx={3} fill={WHITE} stroke={INK} strokeWidth="1.4" />
          <rect x={x0 + k * u + 20} y={58} width={u - 40} height={26} fill={BLUE_FILL} stroke={INK} strokeWidth="1" />
        </g>
      ))}
    </Frame>
  );
}

const AREA_LONG: Cell[] = Array.from({ length: 8 }, (_, k) => [k + 1, 1] as Cell);
const AREA_FAT: Cell[] = [[11, 0], [12, 0], [13, 0], [10, 1], [11, 1], [12, 1], [13, 1], [10, 2], [11, 2], [12, 2]];

/** compare step7：ほそながい かたち（8ます）と、ずんぐりした かたち（10ます）。 */
export function E1TArea() {
  const u = 27;
  const x0 = 17;
  const y0 = 28;
  const cells = (list: Cell[], fill: string, part: string) =>
    list.map(([c, r]) => <rect key={`${part}${c}-${r}`} data-part={part} x={x0 + c * u} y={y0 + r * u} width={u} height={u} fill={fill} />);
  return (
    <Frame w={440} h={118} label="おなじ おおきさの ますの うえに、かたちが 2つ ある。「あ」は よこに ほそながい かたち。「い」は たてにも よこにも ふとい、ずんぐりした かたち" caption="ひろいのは、どちら？">
      <T x={x0 + 5 * u} y={19} text="あ" size={15} bold color={BLUE} />
      <T x={x0 + 12 * u} y={19} text="い" size={15} bold color={RED} />
      {cells(AREA_LONG, BLUE_FILL, "a")}
      {cells(AREA_FAT, RED_FILL, "i")}
      <Grid x={x0} y={y0} u={u} cols={15} rows={3} />
    </Frame>
  );
}

/* ===================== とけい（1年・2年で共通） ===================== */

/** とけい。数字は目もりの外がわに置き、はりで かくれないようにする。 */
function Clock({ cx, cy, h, m, s = 1 }: { cx: number; cy: number; h: number; m: number; s?: number }) {
  const at = (deg: number, r: number): [number, number] => {
    const a = (deg * Math.PI) / 180;
    return [cx + r * s * Math.sin(a), cy - r * s * Math.cos(a)];
  };
  const r2 = (v: number) => Math.round(v * 100) / 100;
  const hand = (deg: number, r: number, w: number, color: string, part: string) => {
    const [x2, y2] = at(deg, r);
    return <line data-part={part} x1={cx} y1={cy} x2={r2(x2)} y2={r2(y2)} stroke={color} strokeWidth={w * s} strokeLinecap="round" />;
  };
  return (
    <g>
      <circle cx={cx} cy={cy} r={92 * s} fill={WHITE} stroke={INK} strokeWidth="2" />
      {Array.from({ length: 60 }, (_, k) => {
        const big = k % 5 === 0;
        const [x1, y1] = at(k * 6, big ? 62 : 66);
        const [x2, y2] = at(k * 6, 72);
        return <line key={k} x1={r2(x1)} y1={r2(y1)} x2={r2(x2)} y2={r2(y2)} stroke={INK} strokeWidth={big ? 2 : 1} />;
      })}
      {Array.from({ length: 12 }, (_, k) => {
        const [x, y] = at((k + 1) * 30, 82);
        return <T key={k} x={r2(x)} y={r2(y + 5 * s)} text={String(k + 1)} size={14 * s} bold />;
      })}
      {hand(30 * (h % 12) + 0.5 * m, 40, 6.5, RED, "short")}
      {hand(6 * m, 64, 3.2, BLUE, "long")}
      <circle cx={cx} cy={cy} r={4.5 * s} fill={INK} />
    </g>
  );
}

function OneClock({ h, m, label, caption }: { h: number; m: number; label: string; caption: string }) {
  return (
    <Frame w={300} h={196} label={label} caption={caption}>
      <Clock cx={150} cy={98} h={h} m={m} />
    </Frame>
  );
}

/* ===================== e1_clock_01 ===================== */

/** clock step1：3じ。 */
export function E1TClockSharp() {
  return <OneClock h={3} m={0} label="1から 12までの すうじが ある とけい。ながい はりは 12を さす。みじかい はりは、1つの すうじを ちょうど さす" caption="みじかい はりは、どこを さして いる？" />;
}

/** clock step2・derivation：7じはん。 */
export function E1TClockHalf() {
  return <OneClock h={7} m={30} label="とけい。ながい はりは 6を さす。みじかい はりは、2つの すうじの まんなかに ある" caption="みじかい はりは、どこに ある？" />;
}

/** clock step4：10じ35ふん。 */
export function E1TClockRead() {
  return <OneClock h={10} m={35} label="とけい。みじかい はりは 10と 11の あいだに ある。ながい はりは、すうじの ところの おおきい めもりを さす" caption="ながい はりは、なんぷんを さして いる？" />;
}

/** clock step5：2じ52ふん。 */
export function E1TClockNear() {
  return <OneClock h={2} m={52} label="とけい。みじかい はりは 3の すぐ ちかくに ある。ながい はりは 10と 11の あいだの めもりを さす" caption="この とけいは、なんじ 52ふん？" />;
}

/** clock step10：9じ25ふん。 */
export function E1TClockToGo() {
  return <OneClock h={9} m={25} label="とけい。みじかい はりは 9と 10の あいだに ある。ながい はりは 5を さす" caption="10じの とき、ながい はりは どこに ある？" />;
}

/* ===================== e2_time_01 ===================== */

/** time step1：8時と 8時20分の とけい。 */
export function E1TTimeClocks() {
  return (
    <Frame w={440} h={182} label="左に 8時の とけい、右に 8時20分の とけい。間に 右むきの やじるしが ある" caption="長い はりは、どこから どこまで うごいた？">
      <T x={110} y={17} text="家を 出た" />
      <Clock cx={110} cy={102} h={8} m={0} s={0.82} />
      <g stroke={MUTED} strokeWidth="2" fill="none">
        <line x1={200} y1={102} x2={240} y2={102} />
        <path d="M 232 96 L 240 102 L 232 108" />
      </g>
      <T x={330} y={17} text="ついた" />
      <Clock cx={330} cy={102} h={8} m={20} s={0.82} />
    </Frame>
  );
}

/** 下むきの しるし（先が線の上に つく）と、その上の字。 */
function Pin({ x, y, text, color, part }: { x: number; y: number; text: string; color: string; part: string }) {
  return (
    <g>
      <path data-part={part} d={`M ${x} ${y} L ${x - 6} ${y - 12} L ${x + 6} ${y - 12} Z`} fill={color} />
      <T x={x} y={y - 18} text={text} color={color} bold />
    </g>
  );
}

/** time step5：9時から 11時までの 直線。小さい目もりは 5分、数字は 9時・10時・11時だけ。 */
export function E1TTimeLine() {
  const x0 = 40;
  const u = 3; // 1分
  const y = 66;
  return (
    <Frame w={440} h={100} label="9時、10時、11時の 目もりが ある 時間の 直線。1時間は 同じ はばの 小さい 目もりで 12に 分かれて いる。9時50分と 10時15分の ところに しるしが ある" caption="2つの 時こくの 間は、どれだけ？">
      <line x1={x0} y1={y} x2={x0 + 120 * u} y2={y} stroke={INK} strokeWidth="1.8" />
      {Array.from({ length: 25 }, (_, k) => {
        const hour = k % 12 === 0;
        const d = hour ? 11 : 5;
        return <line key={k} x1={x0 + k * 5 * u} y1={y - d} x2={x0 + k * 5 * u} y2={y + d} stroke={INK} strokeWidth={hour ? 2 : 1} />;
      })}
      {[9, 10, 11].map((h, k) => (
        <T key={h} x={x0 + k * 60 * u} y={y + 28} text={`${h}時`} size={14} bold />
      ))}
      <Pin x={x0 + 50 * u} y={y - 8} text="9時50分" color={BLUE} part="from" />
      <Pin x={x0 + 75 * u} y={y - 8} text="10時15分" color={RED} part="to" />
    </Frame>
  );
}

/** time step8・derivation：1日の 直線（0時〜24時）。1目もりは 1時間。 */
export function E1TTimeDay() {
  const x0 = 34;
  const u = 15.5; // 1時間
  const y = 74;
  const x = (h: number) => x0 + h * u;
  const names: [number, string][] = [[0, "0時"], [6, "6時"], [12, "正午"], [18, "6時"], [24, "12時"]];
  return (
    <Frame w={440} h={134} label="1日を あらわす 直線。左の はしが 午前0時、まん中が 正午、右の はしが 午後12時。小さい 目もりは 1時間ごと。午前10時と 午後2時の ところに しるしが ある" caption="午前10時から 午後2時までは、どこから どこまで？">
      <rect x={x(0)} y={y - 5} width={12 * u} height={10} fill={BLUE_FILL} />
      <rect x={x(12)} y={y - 5} width={12 * u} height={10} fill={RED_FILL} />
      <line x1={x(0)} y1={y} x2={x(24)} y2={y} stroke={INK} strokeWidth="1.8" />
      {Array.from({ length: 25 }, (_, k) => {
        const big = k % 6 === 0;
        const d = big ? 11 : 6;
        return <line key={k} x1={x(k)} y1={y - d} x2={x(k)} y2={y + d} stroke={INK} strokeWidth={big ? 2 : 1} />;
      })}
      {names.map(([h, t]) => (
        <T key={h} x={x(h)} y={y + 28} text={t} size={13} />
      ))}
      <T x={x(6)} y={y + 50} text="午前" size={14} bold color={BLUE} />
      <T x={x(18)} y={y + 50} text="午後" size={14} bold color={RED} />
      <Pin x={x(10)} y={y - 9} text="午前10時" color={BLUE} part="from" />
      <Pin x={x(14)} y={y - 9} text="午後2時" color={RED} part="to" />
    </Frame>
  );
}

/* ===================== e2_graph_table_01 ===================== */

/** ばらばらの カード。[まん中の x, まん中の y, かたむき, 名前]。3つの だんに ゆるく ならぶ。 */
const CARDS: [number, number, number, string][] = [
  [48, 30, -7, "みかん"], [130, 26, 5, "いちご"], [214, 33, -3, "りんご"], [300, 27, 8, "いちご"], [388, 32, -6, "ぶどう"],
  [84, 80, 6, "りんご"], [172, 84, -8, "みかん"], [262, 79, 4, "いちご"], [350, 84, -4, "みかん"],
  [44, 132, 4, "いちご"], [128, 136, -5, "ぶどう"], [216, 131, 7, "みかん"], [304, 136, -7, "りんご"], [390, 131, 5, "いちご"],
];

/** graph step1〜3：くだものの 名前を 書いた カード 14まい。 */
export function E1TGraphCards() {
  return (
    <Frame w={440} h={162} label="りんご、みかん、ぶどう、いちごの どれか 1つの 名前が 書かれた カードが、ばらばらに おいて ある" caption="おとさずに 数えるには、どう する？">
      {CARDS.map(([x, y, a, t], k) => (
        <g key={k} transform={`rotate(${a} ${x} ${y})`}>
          <rect x={x - 32} y={y - 16} width={64} height={32} rx={4} fill={SAND} stroke={INK} strokeWidth="1.3" />
          <T x={x} y={y + 5} text={t} size={14} />
        </g>
      ))}
    </Frame>
  );
}

/** ボタン。[名前, まるか しかくか, あなの数, 色]。形・あな・色の 分け方は たがいに ずらして ある。 */
const BUTTONS: [string, "round" | "square", 2 | 4, "red" | "blue"][] = [
  ["ア", "round", 4, "red"], ["イ", "square", 4, "blue"], ["ウ", "round", 2, "blue"], ["エ", "round", 4, "blue"],
  ["オ", "square", 2, "red"], ["カ", "round", 4, "red"], ["キ", "square", 4, "red"], ["ク", "round", 4, "blue"],
  ["ケ", "round", 2, "red"], ["コ", "square", 2, "blue"], ["サ", "round", 4, "blue"], ["シ", "square", 4, "red"],
];

/** graph step4：ボタン 12こ。 */
export function E1TGraphButtons() {
  return (
    <Frame w={440} h={168} label="アから シまでの 名前が ついた ボタンが 12こ。丸い ものと 四角い もの、あなが 4つの ものと 2つの もの、赤い ものと 青い ものが まざって いる" caption="12この ボタン、どう 分ける？">
      {BUTTONS.map(([name, shape, holes, color], k) => {
        const cx = 45 + (k % 6) * 70;
        const cy = 48 + Math.floor(k / 6) * 82;
        const fill = color === "red" ? RED_FILL : BLUE_FILL;
        const d = 7;
        const at: Cell[] = holes === 4 ? [[-d, -d], [d, -d], [-d, d], [d, d]] : [[-d, 0], [d, 0]];
        return (
          <g key={name}>
            <T x={cx} y={cy - 30} text={name} size={13} bold />
            {shape === "round" ? (
              <circle cx={cx} cy={cy} r={23} fill={fill} stroke={INK} strokeWidth="1.5" />
            ) : (
              <rect x={cx - 21} y={cy - 21} width={42} height={42} rx={4} fill={fill} stroke={INK} strokeWidth="1.5" />
            )}
            {at.map(([dx, dy], i) => (
              <circle key={i} data-hole={name} cx={cx + dx} cy={cy + dy} r={3.4} fill={WHITE} stroke={INK} strokeWidth="1.2" />
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

/** 花の 絵 1つ（花びら 6まい）。r は 絵の 大きさの 半分。 */
function Flower({ cx, cy, r, fill, part }: { cx: number; cy: number; r: number; fill: string; part: string }) {
  return (
    <g data-part={part} stroke={INK} strokeWidth="1">
      {Array.from({ length: 6 }, (_, k) => {
        const a = (k * Math.PI) / 3;
        return <circle key={k} cx={Math.round((cx + 0.62 * r * Math.cos(a)) * 100) / 100} cy={Math.round((cy + 0.62 * r * Math.sin(a)) * 100) / 100} r={0.36 * r} fill={fill} />;
      })}
      <circle cx={cx} cy={cy} r={0.34 * r} fill={WARM} />
    </g>
  );
}

/** graph step7・derivation：「あ」は 大きい 絵の 列、「い」は 小さい 絵の 列。左の はしは そろえる。 */
export function E1TGraphRows() {
  const x0 = 60;
  const big = 54;
  const small = 30;
  return (
    <Frame w={440} h={132} label="左の はしを そろえた 2つの れつ。上の「あ」は 大きい 花の 絵、下の「い」は 小さい 花の 絵が、すきまなく ならぶ。れつの 長さは「あ」の ほうが 長い" caption="人数が 多いのは、どちら？">
      <line x1={x0} y1={8} x2={x0} y2={124} stroke={MUTED} strokeWidth="1.4" />
      <T x={x0 - 22} y={43} text="あ" size={15} bold color={RED} />
      {Array.from({ length: 6 }, (_, k) => (
        <Flower key={k} part="a" cx={x0 + (k + 0.5) * big} cy={38} r={big / 2} fill={RED_FILL} />
      ))}
      <T x={x0 - 22} y={103} text="い" size={15} bold color={BLUE} />
      {Array.from({ length: 9 }, (_, k) => (
        <Flower key={k} part="i" cx={x0 + (k + 0.5) * small} cy={98} r={small / 2} fill={BLUE_FILL} />
      ))}
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E1T_FIGURES: Record<string, () => ReactElement> = {
  "<<E1T_COMPARE_TAPE>>": E1TTape,
  "<<E1T_COMPARE_ROPES>>": E1TRopes,
  "<<E1T_COMPARE_PENCIL>>": E1TPencil,
  "<<E1T_COMPARE_AREA>>": E1TArea,
  "<<E1T_CLOCK_SHARP>>": E1TClockSharp,
  "<<E1T_CLOCK_HALF>>": E1TClockHalf,
  "<<E1T_CLOCK_READ>>": E1TClockRead,
  "<<E1T_CLOCK_NEAR>>": E1TClockNear,
  "<<E1T_CLOCK_TOGO>>": E1TClockToGo,
  "<<E1T_TIME_CLOCKS>>": E1TTimeClocks,
  "<<E1T_TIME_LINE>>": E1TTimeLine,
  "<<E1T_TIME_DAY>>": E1TTimeDay,
  "<<E1T_GRAPH_CARDS>>": E1TGraphCards,
  "<<E1T_GRAPH_BUTTONS>>": E1TGraphButtons,
  "<<E1T_GRAPH_ROWS>>": E1TGraphRows,
};
