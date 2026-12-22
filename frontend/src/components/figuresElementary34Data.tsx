/**
 * 小学校算数 3年「かけ算の筆算(2)／ぼうグラフと表」・4年「折れ線グラフと表」の図
 * （背骨 docs/elementary_data_measure_design.md 系列9・11・12）。
 *
 * step1・質的変化 step と、図がないと問題が読めない「条件図」にだけ置く。
 * ぼうの高さ・点の位置・ますの数は、下のデータ（値）から座標を計算して出す。目もりの線は1目もりごとに全部ひく。
 * 答えの数は、図にも aria-label にも書かない（目もりの数字は、1目もりを自分で求められる分だけ書く）。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * SVG の中はふりがなが描けないので、その系列の学年までの漢字だけを使う。
 *
 * Math.tsx の MathBody は E3T_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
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

/** 横向きの寸法線＋ラベル（ラベルは線の上）。 */
function DimH({ x1, x2, y, text, color = MUTED }: { x1: number; x2: number; y: number; text: string; color?: string }) {
  return (
    <g stroke={color} strokeWidth="1.2">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <text x={(x1 + x2) / 2} y={y - 8} fontSize="13" fill={INK} stroke="none" textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

/** たて向きの寸法線＋ラベル（ラベルは線の左）。 */
function DimV({ y1, y2, x, text, color = MUTED }: { y1: number; y2: number; x: number; text: string; color?: string }) {
  return (
    <g stroke={color} strokeWidth="1.2">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 5} y1={y1} x2={x + 5} y2={y1} />
      <line x1={x - 5} y1={y2} x2={x + 5} y2={y2} />
      <text x={x - 9} y={(y1 + y2) / 2 + 5} fontSize="13" fill={INK} stroke="none" textAnchor="end">
        {text}
      </text>
    </g>
  );
}

/** 小さいます目（cols × rows）の線。 */
function Grid({ x, y, u, cols, rows }: { x: number; y: number; u: number; cols: number; rows: number }) {
  return (
    <g stroke={MUTED} strokeWidth="0.5">
      {Array.from({ length: cols - 1 }, (_, k) => (
        <line key={`v${k}`} x1={x + (k + 1) * u} y1={y} x2={x + (k + 1) * u} y2={y + rows * u} />
      ))}
      {Array.from({ length: rows - 1 }, (_, k) => (
        <line key={`h${k}`} x1={x} y1={y + (k + 1) * u} x2={x + cols * u} y2={y + (k + 1) * u} />
      ))}
    </g>
  );
}

/**
 * グラフのたてのじくと、1目もりごとの横線。yOf(値) は base から計算する。
 * ticks＝目もりの数、px＝1目もりの高さ、every＝数字を書く（線を太くする）目もりのとび方。
 */
function Axis({ x, base, w, ticks, px, every, per, from = 0, unit }: { x: number; base: number; w: number; ticks: number; px: number; every: number; per: number; from?: number; unit: string }) {
  return (
    <g>
      {Array.from({ length: ticks + 1 }, (_, k) => {
        const y = base - k * px;
        const major = k % every === 0;
        return (
          <g key={k}>
            <line data-tick={k} x1={x} y1={y} x2={x + w} y2={y} stroke={MUTED} strokeWidth={major ? 1.3 : 0.6} opacity={major ? 0.9 : 0.6} />
            {major && <T x={x - 7} y={y + 4.5} text={String(from + k * per)} anchor="end" />}
          </g>
        );
      })}
      <line x1={x} y1={base} x2={x} y2={base - ticks * px - 6} stroke={INK} strokeWidth="1.6" />
      <line x1={x} y1={base} x2={x + w} y2={base} stroke={INK} strokeWidth="1.6" />
      <T x={x - 4} y={base - ticks * px - 13} text={`（${unit}）`} size={12} color={MUTED} />
    </g>
  );
}

/** ぼう（1目もりの大きさ per で高さを計算する）。 */
function Bars({ x, base, step, width, px, per, data, fill }: { x: number; base: number; step: number; width: number; px: number; per: number; data: [string, number][]; fill: string }) {
  return (
    <g>
      {data.map(([name, v], i) => {
        const cx = x + (i + 0.5) * step;
        const h = (v / per) * px;
        return (
          <g key={name}>
            <rect data-bar={name} x={cx - width / 2} y={base - h} width={width} height={h} fill={WHITE} />
            <rect x={cx - width / 2} y={base - h} width={width} height={h} fill={fill} stroke={INK} strokeWidth="1.4" />
            <T x={cx} y={base + 18} text={name} size={12.5} />
          </g>
        );
      })}
    </g>
  );
}

/** 折れ線（点の位置は値から計算する）。 */
function Line({ xs, ys, color }: { xs: number[]; ys: number[]; color: string }) {
  return (
    <g>
      <polyline points={xs.map((x, i) => `${x},${ys[i]}`).join(" ")} fill="none" stroke={color} strokeWidth="2.2" />
      {xs.map((x, i) => (
        <circle key={i} data-point={i} cx={x} cy={ys[i]} r={3.8} fill={color} stroke={INK} strokeWidth="0.8" />
      ))}
    </g>
  );
}

/* ===================== e3_mult_column2_01 ===================== */

/** mult2 step1：1だん14こが20だん。2だんずつで区切り、はじめの2だんだけに色。 */
export function E3TMultTens() {
  const u = 10;
  const x = 130;
  const y = 34;
  return (
    <Frame w={440} h={246} label="小さいますが横に14こならんだだんが、20だんある。1だんがシート1まい。2だんごとに太い線で区切ってあり、いちばん上の2だんだけに色がついている" caption="色のついたところが、いくつあると全部になる？">
      <rect x={x} y={y} width={14 * u} height={20 * u} fill={SAND} />
      <rect x={x} y={y} width={14 * u} height={2 * u} fill={RED_FILL} />
      <Grid x={x} y={y} u={u} cols={14} rows={20} />
      {Array.from({ length: 9 }, (_, k) => (
        <line key={k} x1={x} y1={y + (k + 1) * 2 * u} x2={x + 14 * u} y2={y + (k + 1) * 2 * u} stroke={INK} strokeWidth="1.5" />
      ))}
      <rect x={x} y={y} width={14 * u} height={20 * u} fill="none" stroke={INK} strokeWidth="1.6" />
      <DimH x1={x} x2={x + 14 * u} y={y - 9} text="14こ" />
      <DimV y1={y} y2={y + 20 * u} x={x - 12} text="20まい" />
      <T x={x + 14 * u + 12} y={y + u + 5} text="シート2まい分" anchor="start" color={RED} />
    </Frame>
  );
}

/** mult2 step3・derivation：1だん23こが12だん。10だんと2だんに分ける。 */
export function E3TMultSplit() {
  const u = 12;
  const x = 92;
  const y = 34;
  return (
    <Frame w={440} h={186} label="小さいますが横に23こならんだだんが、12だんある。1だんが1箱。上の10だんと下の2だんが、ちがう色で分けてある" caption="上と下には、それぞれ何こある？">
      <rect x={x} y={y} width={23 * u} height={10 * u} fill={BLUE_FILL} />
      <rect x={x} y={y + 10 * u} width={23 * u} height={2 * u} fill={RED_FILL} />
      <Grid x={x} y={y} u={u} cols={23} rows={12} />
      <line x1={x - 6} y1={y + 10 * u} x2={x + 23 * u + 6} y2={y + 10 * u} stroke={INK} strokeWidth="2" />
      <rect x={x} y={y} width={23 * u} height={12 * u} fill="none" stroke={INK} strokeWidth="1.6" />
      <DimH x1={x} x2={x + 23 * u} y={y - 9} text="23こ" />
      <DimV y1={y} y2={y + 10 * u} x={x - 14} text="10箱" />
      <DimV y1={y + 10 * u} y2={y + 12 * u} x={x - 14} text="2箱" />
    </Frame>
  );
}

/** mult2 step9：たて25こが48れつ。4れつずつで区切り、はじめの4れつだけに色。 */
export function E3TMultFour() {
  const u = 7;
  const x = 66;
  const y = 36;
  return (
    <Frame w={440} h={244} label="小さいますがたてに25こならんだれつが、横に48れつある。4れつごとに太い線で区切ってあり、いちばん左の4れつだけに色がついている" caption="4れつずつのまとまりは、いくつある？">
      <rect x={x} y={y} width={48 * u} height={25 * u} fill={SAND} />
      <rect x={x} y={y} width={4 * u} height={25 * u} fill={RED_FILL} />
      <Grid x={x} y={y} u={u} cols={48} rows={25} />
      {Array.from({ length: 11 }, (_, k) => (
        <line key={k} x1={x + (k + 1) * 4 * u} y1={y} x2={x + (k + 1) * 4 * u} y2={y + 25 * u} stroke={INK} strokeWidth="1.6" />
      ))}
      <rect x={x} y={y} width={48 * u} height={25 * u} fill="none" stroke={INK} strokeWidth="1.6" />
      <DimH x1={x} x2={x + 4 * u} y={y - 9} text="4れつ" color={RED} />
      <DimV y1={y} y2={y + 25 * u} x={x - 12} text="25こ" />
      <DimH x1={x} x2={x + 48 * u} y={y + 25 * u + 26} text="48れつ" />
    </Frame>
  );
}

/* ===================== e3_bar_graph_01 ===================== */

/** bar step1：1目もり1人。数字は 0・5・10・15。 */
export function E3TBarFlowers() {
  const x = 70;
  const base = 222;
  const px = 12.5;
  const data: [string, number][] = [["ひまわり", 14], ["あさがお", 12], ["コスモス", 7], ["パンジー", 4]];
  return (
    <Frame w={420} h={246} label="育ててみたい花のぼうグラフ。たての線に0、5、10、15の数字があり、数字と数字の間は5つに分かれている。ぼうは左から、ひまわり、あさがお、コスモス、パンジーで、右へ行くほど短い" caption="「あさがお」のぼうの先は、どの目もり？">
      <Axis x={x} base={base} w={320} ticks={15} px={px} every={5} per={1} unit="人" />
      <Bars x={x} base={base} step={80} width={38} px={px} per={1} data={data} fill={BLUE_FILL} />
    </Frame>
  );
}

/** bar step2：1目もり2人。数字は 0・10・20（間が5つ）。 */
export function E3TBarPlaces() {
  const x = 70;
  const base = 202;
  const px = 17;
  const data: [string, number][] = [["動物園", 18], ["海", 14], ["山", 10], ["湖", 6]];
  return (
    <Frame w={420} h={226} label="行ってみたい所のぼうグラフ。たての線に0、10、20の数字があり、数字と数字の間は5つに分かれている。ぼうは左から、動物園、海、山、湖で、右へ行くほど短い" caption="「海」のぼうは、何人を表している？">
      <Axis x={x} base={base} w={320} ticks={10} px={px} every={5} per={2} unit="人" />
      <Bars x={x} base={base} step={80} width={38} px={px} per={2} data={data} fill={BLUE_FILL} />
    </Frame>
  );
}

/** bar step6・derivation：ア（1目もり2人・9目もり）とイ（1目もり5人・5目もり）。1目もりの高さは同じ。 */
export function E3TBarTwo() {
  const base = 222;
  const px = 17;
  const one = (x: number, name: string, under: string, per: number, every: number, v: number, fill: string, color: string) => (
    <g>
      <T x={x + 65} y={20} text={name} size={16} bold color={color} />
      <Axis x={x} base={base} w={130} ticks={10} px={px} every={every} per={per} unit="人" />
      <Bars x={x} base={base} step={130} width={44} px={px} per={per} data={[[under, v]]} fill={fill} />
    </g>
  );
  return (
    <Frame w={440} h={246} label="2つのぼうグラフ。左のアは3年生のぼうで、たての線の数字は0、10、20、数字と数字の間は5つに分かれている。右のイは4年生のぼうで、たての線の数字は0、10、20、30、40、50、数字と数字の間は2つに分かれている。ぼうの長さは、アのほうが長い" caption="一りん車に乗れる人が多いのは、どっち？">
      {one(66, "ア", "3年生", 2, 5, 18, RED_FILL, RED)}
      {one(280, "イ", "4年生", 5, 2, 25, BLUE_FILL, BLUE)}
    </Frame>
  );
}

/** bar step9：たてと横に合計がある表。ア〜エがわからないところ。 */
export function E3TBarTable() {
  const rows = [
    ["", "4月", "5月", "6月", "合計"],
    ["物語", "17", "21", "12", "エ"],
    ["図かん", "13", "14", "ア", "ウ"],
    ["合計", "30", "35", "イ", "96"],
  ];
  const cw = 72;
  const rh = 34;
  const x = 40;
  const y = 30;
  return (
    <Frame w={440} h={176} label="月と本のしゅるいで分けた表。横のだんは、物語、図かん、合計。たてのれつは、4月、5月、6月、合計。物語のだんは17、21、12、エ。図かんのだんは13、14、ア、ウ。合計のだんは30、35、イ、96" caption="アは、どのだんと、どのれつが出会うところ？">
      <T x={x + 5 * cw} y={20} text="（さつ）" anchor="end" size={12} color={MUTED} />
      <rect x={x} y={y} width={5 * cw} height={rh} fill={SAND} />
      <rect x={x} y={y + rh} width={cw} height={3 * rh} fill={SAND} />
      <rect x={x + 3 * cw} y={y + 2 * rh} width={cw} height={rh} fill={RED_FILL} />
      {rows.map((r, i) =>
        r.map((c, j) => {
          const letter = /^[ア-エ]$/.test(c);
          return <T key={`${i}-${j}`} x={x + (j + 0.5) * cw} y={y + (i + 0.5) * rh + 5} text={c} size={14} bold={letter} color={c === "ア" ? RED : letter ? BLUE : INK} />;
        }),
      )}
      <g stroke={INK} strokeWidth="1">
        {[0, 1, 2, 3, 4].map((k) => (
          <line key={`h${k}`} x1={x} y1={y + k * rh} x2={x + 5 * cw} y2={y + k * rh} strokeWidth={k === 3 ? 1.8 : 1} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <line key={`v${k}`} x1={x + k * cw} y1={y} x2={x + k * cw} y2={y + 4 * rh} strokeWidth={k === 4 ? 1.8 : 1} />
        ))}
      </g>
    </Frame>
  );
}

/* ===================== e4_line_graph_01 ===================== */

/** line step1・2：8時〜15時の気温。1目もり1度。数字は 0・10・20・30。 */
export function E3TLineDay() {
  const x = 62;
  const base = 262;
  const px = 7.6;
  const dx = 44;
  const vals = [12, 14, 17, 19, 24, 25, 25, 22];
  const xs = vals.map((_, i) => x + 20 + i * dx);
  return (
    <Frame w={440} h={290} label="ある日の気温の折れ線グラフ。横の線は8時から15時まで1時間ごとの時こく。たての線に0、10、20、30の数字があり、数字と数字の間は10に分かれている。線は8時から13時まで上がり、14時まで横に進み、15時に下がる" caption="線の1つ1つの点は、何を表している？">
      <Axis x={x} base={base} w={348} ticks={30} px={px} every={10} per={1} unit="度" />
      {[5, 15, 25].map((k) => (
        <line key={k} x1={x} y1={base - k * px} x2={x + 348} y2={base - k * px} stroke={MUTED} strokeWidth="1" opacity="0.8" />
      ))}
      {xs.map((cx, i) => (
        <g key={i}>
          <line x1={cx} y1={base} x2={cx} y2={base - 30 * px} stroke={MUTED} strokeWidth="0.6" opacity="0.6" />
          <T x={cx} y={base + 18} text={String(8 + i)} />
        </g>
      ))}
      <T x={x + 363} y={base + 18} text="（時）" size={12} color={MUTED} />
      <Line xs={xs} ys={vals.map((v) => base - v * px)} color={RED} />
    </Frame>
  );
}

/** line step3・derivation：6・8・9・10時を同じ間かくでならべたグラフ。1目もり2度。 */
export function E3TLineGap() {
  const x = 80;
  const base = 212;
  const px = 18;
  const dx = 84;
  const times = [6, 8, 9, 10];
  const vals = [4, 10, 14, 16];
  const xs = vals.map((_, i) => x + 28 + i * dx);
  return (
    <Frame w={440} h={240} label="朝の気温の折れ線グラフ。横の線に、左から6、8、9、10の時こくが、同じはばでならんでいる。たての線に0、10、20の数字があり、数字と数字の間は5つに分かれている。3本の線はどれも上がっていて、左の線ほど急に見える" caption="1時間あたりで、いちばん大きく上がったのは？">
      <Axis x={x} base={base} w={308} ticks={10} px={px} every={5} per={2} unit="度" />
      {xs.map((cx, i) => (
        <g key={i}>
          <line x1={cx} y1={base} x2={cx} y2={base - 10 * px} stroke={MUTED} strokeWidth="0.6" opacity="0.6" />
          <T x={cx} y={base + 18} text={String(times[i])} />
        </g>
      ))}
      <T x={x + 325} y={base + 18} text="（時）" size={12} color={MUTED} />
      <Line xs={xs} ys={vals.map((v) => base - (v / 2) * px)} color={RED} />
    </Frame>
  );
}

/** line step5：ア 体温（36〜37・1目もり0.1度・とちゅうを省く）とイ 気温（0〜20・1目もり2度）。 */
export function E3TLineTwo() {
  const base = 226;
  const dx = 52;
  const names = ["朝", "昼", "夕方"];
  const xA = 60;
  const xB = 278;
  const w = 140;
  const pxA = 14.4;
  const baseA = base - 36; // 36度の線
  const pxB = 18;
  const a = [36.2, 36.6, 36.8];
  const b = [10, 14, 16];
  const xsOf = (x: number) => names.map((_, i) => x + 18 + i * dx);
  const wave = (y: number, dir: 1 | -1) => {
    const n = 12;
    const s = (w + 16) / n;
    let d = `${dir === 1 ? "M" : "L"} ${dir === 1 ? xA - 8 : xA - 8 + n * s} ${y}`;
    for (let k = 0; k < n; k++) d += ` q ${(dir * s) / 2} ${(k % 2 === 0 ? -1 : 1) * 5 * dir} ${dir * s} 0`;
    return d;
  };
  const yW = base - 17;
  const days = (x: number) =>
    xsOf(x).map((cx, i) => (
      <g key={i}>
        <line x1={cx} y1={base} x2={cx} y2={x === xA ? baseA - 10 * pxA : base - 10 * pxB} stroke={MUTED} strokeWidth="0.6" opacity="0.6" />
        <T x={cx} y={base + 18} text={names[i]} />
      </g>
    ));
  return (
    <Frame w={440} h={252} label="2つの折れ線グラフ。左のアは体温で、たての線の数字は0、36、37。0と36の間は、なみ線で省いてある。36と37の間は10に分かれている。右のイは気温で、たての線の数字は0、10、20、数字と数字の間は5つに分かれている。どちらも朝、昼、夕方と上がり、線はアのほうが急" caption="アとイの1目もりは、それぞれ何度？">
      <T x={xA + w / 2} y={18} text="ア 体温" size={15} bold color={RED} />
      <T x={xB + w / 2} y={18} text="イ 気温" size={15} bold color={BLUE} />
      <Axis x={xA} base={baseA} w={w} ticks={10} px={pxA} every={10} per={0.1} from={36} unit="度" />
      <line x1={xA} y1={base} x2={xA} y2={baseA} stroke={INK} strokeWidth="1.6" />
      <line x1={xA} y1={base} x2={xA + w} y2={base} stroke={INK} strokeWidth="1.6" />
      <T x={xA - 7} y={base + 4.5} text="0" anchor="end" />
      {days(xA)}
      <path d={`${wave(yW - 3, 1)} ${wave(yW + 3, -1)} Z`} fill={WHITE} stroke={INK} strokeWidth="1.1" />
      <Line xs={xsOf(xA)} ys={a.map((v) => baseA - (v - 36) * 10 * pxA)} color={RED} />
      <Axis x={xB} base={base} w={w} ticks={10} px={pxB} every={5} per={2} unit="度" />
      {days(xB)}
      <Line xs={xsOf(xB)} ys={b.map((v) => base - (v / 2) * pxB)} color={BLUE} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E3T_FIGURES: Record<string, () => ReactElement> = {
  "<<E3T_MULT_TENS>>": E3TMultTens,
  "<<E3T_MULT_SPLIT>>": E3TMultSplit,
  "<<E3T_MULT_FOUR>>": E3TMultFour,
  "<<E3T_BAR_FLOWERS>>": E3TBarFlowers,
  "<<E3T_BAR_PLACES>>": E3TBarPlaces,
  "<<E3T_BAR_TWO>>": E3TBarTwo,
  "<<E3T_BAR_TABLE>>": E3TBarTable,
  "<<E3T_LINE_DAY>>": E3TLineDay,
  "<<E3T_LINE_GAP>>": E3TLineGap,
  "<<E3T_LINE_TWO>>": E3TLineTwo,
};
