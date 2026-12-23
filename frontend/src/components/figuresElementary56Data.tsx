/**
 * 小学校算数 5年・6年「データの活用」の図
 * （背骨 docs/elementary_data_measure_design.md 系列13〜16）。
 *
 * step1・質的変化 step と、図がないと読めない step（条件図）にだけ置く。図に答えや、答えと同じ数字は書かない。
 * 目もり・点・柱・帯・円の位置は、すべて値から計算で出す（値を直接かかず、座標の式を1つだけ持つ）。
 * 目もりの数字は、1目もりの大きさを自分で求められる分だけ書く。
 * 誤った答えを問題文に書く step では、図でも誤りの場所を言わない。
 * キャプションはその学年までの漢字で、問いの形で終える（SVG の中ではふりがなが描けない）。
 * aria-label は読み上げ用のプレーンな日本語（図の内容は言うが、答えは言わない）。
 *
 * Math.tsx の MathBody は E6D_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
const WARM = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";
const GRAY_FILL = "color-mix(in oklch, var(--muted) 22%, transparent)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 34%, transparent)";
const RED_FILL = "color-mix(in oklch, #d9534f 32%, transparent)";
const GREEN_FILL = "color-mix(in oklch, #3f9a63 34%, transparent)";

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

/* ===================== e5_mean_01 ===================== */

/** つみ木を n こ積んだ山。下から積む。 */
function Pile({ x, base, n, u, fill }: { x: number; base: number; n: number; u: number; fill: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <rect key={k} x={x} y={base - (k + 1) * u} width={u * 2.4} height={u} fill={fill} stroke={INK} strokeWidth="1" />
      ))}
    </g>
  );
}

/** mean step1・derivation：6・8・10 のつみ木の山。ならした高さはかかない。 */
export function E6DMeanBlocks() {
  const u = 14;
  const base = 166;
  const xs = [84, 163, 242];
  return (
    <Frame w={360} h={184} label="つみ木の山が3つならんでいる。左から6こ、8こ、10こ" caption="つみ木を動かして、3つの山を同じ高さにできる？">
      {[6, 8, 10].map((n, i) => (
        <Pile key={n} x={xs[i]} base={base} n={n} u={u} fill={[BLUE_FILL, GREEN_FILL, WARM][i]} />
      ))}
      <line x1={60} y1={base} x2={300} y2={base} stroke={INK} strokeWidth="1.8" />
    </Frame>
  );
}

/** mean step4：5試合の得点 3・0・4・2・6 を、つみ木の山で。得点の数字は書かない。 */
export function E6DMeanZero() {
  const u = 17;
  const base = 134;
  const pts = [3, 0, 4, 2, 6];
  const x0 = 54;
  const step = 66;
  return (
    <Frame w={400} h={160} label="5つの試合の得点を、つみ木の山で表した図。2試合目の場所には、つみ木が1つもない" caption="5つの試合を平らにならすと、どんな高さになる？">
      {pts.map((n, i) => (
        <g key={i}>
          <rect x={x0 + i * step - 6} y={base - 6 * u - 6} width={u * 2.4 + 12} height={6 * u + 6} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="3 4" />
          <Pile x={x0 + i * step} base={base} n={n} u={u} fill={BLUE_FILL} />
        </g>
      ))}
      <line x1={36} y1={base} x2={370} y2={base} stroke={INK} strokeWidth="1.8" />
      <T x={x0 + u * 1.2} y={base + 18} text="1試合目" size={12} />
      <T x={x0 + 4 * step + u * 1.2} y={base + 18} text="5試合目" size={12} />
    </Frame>
  );
}

/** mean step7：横が人数・たてが1人平均のさっ数の長方形2つ（面積＝合計）。 */
export function E6DMeanTwo() {
  const px = 5.6; // 1人
  const py = 7.4; // 1さつ
  const base = 164;
  const x0 = 66;
  const w1 = 20 * px;
  const w2 = 30 * px;
  return (
    <Frame w={420} h={190} label="長方形が2つ横にならんでいる。左は横が20人、高さが12さつ。右は横が30人、高さが17さつ" caption="2つを合わせて平らにならすと、高さはどこにくる？">
      <rect x={x0} y={base - 12 * py} width={w1} height={12 * py} fill={BLUE_FILL} stroke={INK} strokeWidth="1.5" />
      <rect x={x0 + w1} y={base - 17 * py} width={w2} height={17 * py} fill={WARM} stroke={INK} strokeWidth="1.5" />
      <line x1={x0 - 18} y1={base} x2={x0 + w1 + w2 + 18} y2={base} stroke={INK} strokeWidth="1.8" />
      <T x={x0 + w1 / 2} y={base + 19} text="20人" />
      <T x={x0 + w1 + w2 / 2} y={base + 19} text="30人" />
      <T x={x0 - 8} y={base - 6 * py + 5} text="12さつ" anchor="end" />
      <T x={x0 + w1 + w2 + 8} y={base - 8.5 * py + 5} text="17さつ" anchor="start" />
      <T x={x0 + w1 / 2} y={base - 6 * py + 5} text="あの組" />
      <T x={x0 + w1 + w2 / 2} y={base - 8.5 * py + 5} text="いの組" />
    </Frame>
  );
}

/* ===================== e5_ratio_graph_01 ===================== */

type Part = { name: string; pct: number; fill: string };

/** 帯グラフの帯1本。len が 100%。 */
function Band({ x0, len, y, h, parts, showPct = false }: { x0: number; len: number; y: number; h: number; parts: Part[]; showPct?: boolean }) {
  return (
    <g>
      {parts.map((p, i) => {
        const at = parts.slice(0, i).reduce((sum, q) => sum + q.pct, 0);
        const x = x0 + (len * at) / 100;
        const w = (len * p.pct) / 100;
        return (
          <g key={p.name}>
            <rect x={x} y={y} width={w} height={h} fill={p.fill} stroke={INK} strokeWidth="1.4" />
            <T x={x + w / 2} y={y + h / 2 + (showPct ? -2 : 5)} text={p.name} />
            {showPct && <T x={x + w / 2} y={y + h / 2 + 15} text={`${p.pct}%`} />}
          </g>
        );
      })}
    </g>
  );
}

/** 帯の下の 0〜100% の目もり。minor ごとに短い線、5・10 で長くなる。数字は10ごと。 */
function PctScale({ x0, len, y, minor }: { x0: number; len: number; y: number; minor: number }) {
  return (
    <g>
      <line x1={x0} y1={y} x2={x0 + len} y2={y} stroke={INK} strokeWidth="1.2" />
      {Array.from({ length: 100 / minor + 1 }, (_, k) => {
        const v = k * minor;
        const l = v % 10 === 0 ? 14 : v % 5 === 0 ? 10 : 5;
        return <line key={v} x1={x0 + (len * v) / 100} y1={y} x2={x0 + (len * v) / 100} y2={y + l} stroke={INK} strokeWidth={v % 10 === 0 ? 1.4 : 0.9} />;
      })}
      {Array.from({ length: 11 }, (_, k) => (
        <T key={k} x={x0 + (len * k) / 10} y={y + 29} text={k === 10 ? "100%" : `${k * 10}`} size={12} />
      ))}
    </g>
  );
}

/** ratio step1：100目もりの帯グラフ。区切りは 42・67・85。 */
export function E6DBandRead() {
  const x0 = 24;
  const len = 640;
  return (
    <Frame w={700} h={122} label="0から100パーセントまでの目もりがついた帯グラフ。左から物語、図かん、伝記、その他の順。物語と図かんの区切りは42、図かんと伝記の区切りは67、伝記とその他の区切りは85の目もり" caption="それぞれの部分は、どこからどこまで？">
      <T x={x0} y={18} text="図書室でかりられた本の種類" anchor="start" />
      <Band
        x0={x0}
        len={len}
        y={28}
        h={44}
        parts={[
          { name: "物語", pct: 42, fill: BLUE_FILL },
          { name: "図かん", pct: 25, fill: WARM },
          { name: "伝記", pct: 18, fill: GREEN_FILL },
          { name: "その他", pct: 15, fill: GRAY_FILL },
        ]}
      />
      <PctScale x0={x0} len={len} y={76} minor={1} />
    </Frame>
  );
}

/** ratio step2：円グラフ。区切りは 35・55・72。真上から右回り。目もりの数字は 0・25・50・75。 */
export function E6DPieRead() {
  const cx = 190;
  const cy = 158;
  const r = 108;
  const pt = (v: number, d: number): [number, number] => {
    const t = (v / 100) * 2 * Math.PI;
    return [Number((cx + d * Math.sin(t)).toFixed(2)), Number((cy - d * Math.cos(t)).toFixed(2))];
  };
  const parts: Part[] = [
    { name: "キャベツ", pct: 35, fill: GREEN_FILL },
    { name: "玉ねぎ", pct: 20, fill: WARM },
    { name: "にんじん", pct: 17, fill: RED_FILL },
    { name: "その他", pct: 28, fill: GRAY_FILL },
  ];
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((s, p) => s + p.pct, 0));
  return (
    <Frame w={380} h={306} label="円グラフ。まわりに100等分の目もりがあり、真上が0で右回り。キャベツは0から35、玉ねぎは35から55、にんじんは55から72、その他は72から100の目もりまで" caption="1周は100目もり。それぞれの部分はどこからどこまで？">
      {parts.map((p, i) => {
        const [x1, y1] = pt(starts[i], r);
        const [x2, y2] = pt(starts[i] + p.pct, r);
        const [tx, ty] = pt(starts[i] + p.pct / 2, r * 0.62);
        return (
          <g key={p.name}>
            <path d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${p.pct > 50 ? 1 : 0} 1 ${x2} ${y2} Z`} fill={p.fill} stroke={INK} strokeWidth="1.5" />
            <T x={tx} y={ty + 5} text={p.name} />
          </g>
        );
      })}
      {Array.from({ length: 100 }, (_, v) => {
        const [x1, y1] = pt(v, r + 2);
        const [x2, y2] = pt(v, r + (v % 5 === 0 ? 14 : 7));
        return <line key={v} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={v % 5 === 0 ? 1.4 : 0.8} />;
      })}
      <T x={cx} y={cy - r - 20} text="0" />
      <T x={cx + r + 20} y={cy + 5} text="25" anchor="start" />
      <T x={cx} y={cy + r + 30} text="50" />
      <T x={cx - r - 20} y={cy + 5} text="75" anchor="end" />
    </Frame>
  );
}

/** ratio step5・derivation：全体の人数がちがう2つの学校の帯グラフ。帯の長さはどちらも 100%。 */
export function E6DBandTwo() {
  const x0 = 116;
  const len = 440;
  return (
    <Frame w={580} h={138} label="同じ長さの帯グラフが2本。東小は全体が500人で、読書が30パーセント。西小は全体が300人で、読書が40パーセント" caption="この2本の帯グラフから、どんなことがわかる？">
      <T x={x0 - 12} y={34} text="東小" anchor="end" size={14} bold />
      <T x={x0 - 12} y={52} text="全体500人" anchor="end" size={12} />
      <Band
        x0={x0}
        len={len}
        y={16}
        h={46}
        showPct
        parts={[
          { name: "読書", pct: 30, fill: BLUE_FILL },
          { name: "運動", pct: 45, fill: WARM },
          { name: "その他", pct: 25, fill: GRAY_FILL },
        ]}
      />
      <T x={x0 - 12} y={96} text="西小" anchor="end" size={14} bold />
      <T x={x0 - 12} y={114} text="全体300人" anchor="end" size={12} />
      <Band
        x0={x0}
        len={len}
        y={78}
        h={46}
        showPct
        parts={[
          { name: "読書", pct: 40, fill: BLUE_FILL },
          { name: "運動", pct: 35, fill: WARM },
          { name: "その他", pct: 25, fill: GRAY_FILL },
        ]}
      />
    </Frame>
  );
}

/** ratio step9：全体の人数がわからない2本の帯グラフ。区切りは 東40・60・75／西30・55・75。 */
export function E6DBandUnknown() {
  const x0 = 70;
  const len = 500;
  return (
    <Frame w={610} h={174} label="同じ長さの帯グラフが2本。目もりは5パーセントごと。東小は体育が0から40、算数が40から60、国語が60から75、その他が75から100まで。西小は体育が0から30、算数が30から55、国語が55から75、その他が75から100まで。全体の人数は書かれていない" caption="この図から、たしかに言えることはどれ？">
      <T x={x0 - 12} y={39} text="東小" anchor="end" size={14} bold />
      <Band
        x0={x0}
        len={len}
        y={14}
        h={40}
        parts={[
          { name: "体育", pct: 40, fill: BLUE_FILL },
          { name: "算数", pct: 20, fill: WARM },
          { name: "国語", pct: 15, fill: GREEN_FILL },
          { name: "その他", pct: 25, fill: GRAY_FILL },
        ]}
      />
      <T x={x0 - 12} y={95} text="西小" anchor="end" size={14} bold />
      <Band
        x0={x0}
        len={len}
        y={70}
        h={40}
        parts={[
          { name: "体育", pct: 30, fill: BLUE_FILL },
          { name: "算数", pct: 25, fill: WARM },
          { name: "国語", pct: 20, fill: GREEN_FILL },
          { name: "その他", pct: 25, fill: GRAY_FILL },
        ]}
      />
      <PctScale x0={x0} len={len} y={126} minor={5} />
    </Frame>
  );
}

/* ===================== e6_data_01 ===================== */

/** ドットプロット1つ。data を小さい順に、同じ値は上へ積む。labels だけ数字を書く。 */
function DotPlot({ data, from, to, minor, major, labels, x0, len, y, r, color = BLUE, unit }: {
  data: number[]; from: number; to: number; minor: number; major: number; labels: number[];
  x0: number; len: number; y: number; r: number; color?: string; unit: string;
}) {
  const px = (v: number) => Number((x0 + ((v - from) / (to - from)) * len).toFixed(2));
  const count: Record<number, number> = {};
  const n = Math.round((to - from) / minor);
  return (
    <g>
      <line x1={x0 - 10} y1={y} x2={x0 + len + 10} y2={y} stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: n + 1 }, (_, k) => {
        const v = from + k * minor;
        return <line key={v} x1={px(v)} y1={y} x2={px(v)} y2={y + (v % major === 0 ? 11 : 6)} stroke={INK} strokeWidth={v % major === 0 ? 1.5 : 1} />;
      })}
      {labels.map((v) => (
        <T key={v} x={px(v)} y={y + 26} text={`${v}`} />
      ))}
      <T x={x0 + len + 16} y={y + 5} text={unit} anchor="start" size={12} color={MUTED} />
      {[...data].sort((a, b) => a - b).map((v, i) => {
        count[v] = (count[v] ?? 0) + 1;
        return <circle key={i} cx={px(v)} cy={y - 4 - r - (count[v] - 1) * (2 * r + 2)} r={r} fill={color} />;
      })}
    </g>
  );
}

/** data step1・derivation：7・9・6・10・8 のドットプロット。平均の印はかかない。数字は 5 と 10 だけ。 */
export function E6DDotFive() {
  return (
    <Frame w={400} h={82} label="数直線の上に、5人の記録を1つずつ点で表した図。目もりは1ずつで、点は6から10までに1つずつある" caption="5つの点を1か所で代表するなら、どこ？">
      <DotPlot data={[7, 9, 6, 10, 8]} from={5} to={11} minor={1} major={5} labels={[5, 10]} x0={50} len={290} y={42} r={8} unit="こ" />
    </Frame>
  );
}

/** data step2：5が1・6が3・7が5・8が2・9が4。数字は 5 と 10 だけ。 */
export function E6DDotMode() {
  const data = [5, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 9, 9, 9, 9];
  return (
    <Frame w={400} h={138} label="漢字テストの点数のドットプロット。目もりは1点ずつ。5点の上に点が1つ、6点の上に3つ、7点の上に5つ、8点の上に2つ、9点の上に4つある" caption="点の積み重なりは、何を表している？">
      <DotPlot data={data} from={4} to={10} minor={1} major={5} labels={[5, 10]} x0={50} len={290} y={98} r={7} unit="点" />
    </Frame>
  );
}

/** data step5・derivation：10人のちょ金箱の中身。平均の位置はかかない。 */
export function E6DDotSaving() {
  const data = [400, 400, 500, 500, 500, 500, 600, 600, 700, 8300];
  return (
    <Frame w={680} h={96} label="10人の貯金箱の中身のドットプロット。目もりは1000円ごと。9人は400円から700円の間に集まり、1人だけ8300円のところにはなれている" caption="平均の1300円は、この図のどのあたり？">
      <DotPlot data={data} from={0} to={9000} minor={1000} major={2000} labels={[0, 2000, 4000, 6000, 8000]} x0={26} len={610} y={56} r={3.1} unit="円" />
    </Frame>
  );
}

/** data step6・7・8：ソフトボール投げの柱状グラフ。柱は 3・7・9・5・1人。数字は横 10・30、たて 0・5・10 だけ。 */
export function E6DHist() {
  const x0 = 74;
  const cw = 56; // 5m
  const base = 226;
  const py = 19; // 1人
  const n = [3, 7, 9, 5, 1];
  return (
    <Frame w={420} h={266} label="ソフトボール投げの記録の柱状グラフ。横の目もりは10メートルから35メートルまで5メートルごと、たての目もりは1人ごと。柱の高さは左から順に、3人、7人、9人、5人、1人" caption="それぞれの柱は、どんな記録の人を集めたもの？">
      {Array.from({ length: 11 }, (_, k) => (
        <line key={k} x1={x0} y1={base - k * py} x2={x0 + 5 * cw + 24} y2={base - k * py} stroke={MUTED} strokeWidth={k % 5 === 0 ? 1.3 : 0.6} opacity={k % 5 === 0 ? 0.9 : 0.6} />
      ))}
      {n.map((v, i) => (
        <rect key={i} x={x0 + 12 + i * cw} y={base - v * py} width={cw} height={v * py} fill={BLUE_FILL} stroke={INK} strokeWidth="1.5" />
      ))}
      <line x1={x0} y1={base} x2={x0 + 5 * cw + 24} y2={base} stroke={INK} strokeWidth="1.8" />
      <line x1={x0} y1={base} x2={x0} y2={base - 10 * py - 8} stroke={INK} strokeWidth="1.5" />
      {[0, 5, 10].map((k) => (
        <T key={k} x={x0 - 8} y={base - k * py + 5} text={`${k}`} anchor="end" />
      ))}
      <T x={x0 - 10} y={16} text="(人)" anchor="end" size={12} />
      {Array.from({ length: 6 }, (_, k) => (
        <line key={k} x1={x0 + 12 + k * cw} y1={base} x2={x0 + 12 + k * cw} y2={base + 7} stroke={INK} strokeWidth="1.3" />
      ))}
      <T x={x0 + 12} y={base + 22} text="10" />
      <T x={x0 + 12 + 4 * cw} y={base + 22} text="30" />
      <T x={x0 + 5 * cw + 44} y={base + 22} text="(m)" size={12} />
    </Frame>
  );
}

/** data step9・derivation：2つの機械でつめた10ふくろずつの重さ。どちらも平均20g（印はかかない）。 */
export function E6DDotMachines() {
  const a = [18, 19, 19, 20, 20, 20, 20, 21, 21, 22];
  const b = [12, 15, 18, 19, 20, 20, 21, 22, 26, 27];
  const common = { from: 10, to: 30, minor: 1, major: 5, labels: [10, 20, 30], x0: 62, len: 420, r: 6, unit: "g" };
  return (
    <Frame w={520} h={210} label="2つのドットプロット。目もりは1グラムずつ。機械アは18に1つ、19に2つ、20に4つ、21に2つ、22に1つ。機械イは12、15、18、19に1つずつ、20に2つ、21、22、26、27に1つずつ" caption="アとイで、点の広がり方はどうちがう？">
      <T x={24} y={62} text="ア" size={16} bold />
      <DotPlot {...common} data={a} y={76} />
      <T x={24} y={154} text="イ" size={16} bold />
      <DotPlot {...common} data={b} y={168} color={RED} />
    </Frame>
  );
}

/* ===================== e6_counting_01 ===================== */

/** 丸に字を1つ入れた節。 */
function Node({ x, y, text, color = INK }: { x: number; y: number; text: string; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} fill={WHITE} stroke={color} strokeWidth="1.6" />
      <T x={x} y={y + 5} text={text} size={14} bold color={color} />
    </g>
  );
}

/** counting step1・derivation：1番目を あ・い・う に分けたところまで。2番目から先は空。 */
export function E6DTreeStart() {
  const ys = [54, 94, 134];
  return (
    <Frame w={400} h={160} label="枝分かれの図のはじめの部分。1番目が、あ、い、うの3つに分かれている。2番目と3番目は、まだかかれていない" caption="1番目を決めたら、2番目にはだれが来られる？">
      <T x={150} y={22} text="1番目" />
      <T x={235} y={22} text="2番目" color={MUTED} />
      <T x={320} y={22} text="3番目" color={MUTED} />
      <circle cx={60} cy={94} r={4} fill={INK} />
      {ys.map((y, i) => (
        <g key={y}>
          <line x1={60} y1={94} x2={136} y2={y} stroke={INK} strokeWidth="1.5" />
          <Node x={150} y={y} text={["あ", "い", "う"][i]} color={i === 0 ? RED : INK} />
          <T x={235} y={y + 5} text="…" color={MUTED} size={16} />
          <T x={320} y={y + 5} text="…" color={MUTED} size={16} />
        </g>
      ))}
    </Frame>
  );
}

/** counting step4：4まいのカード 0・2・5・7 と、百の位から始まる枝分かれの図。 */
export function E6DTreeCards() {
  const cards = ["0", "2", "5", "7"];
  const y0 = 76;
  const gap = 34;
  const mid = y0 + 1.5 * gap;
  return (
    <Frame w={440} h={200} label="0、2、5、7の4まいのカードと、枝分かれの図のはじめの部分。いちばん左の位に置くカードで、0、2、5、7の4本に枝が分かれている。その先はまだかかれていない" caption="それぞれの枝の先には、どんな整数ができる？">
      {cards.map((c, i) => (
        <g key={c}>
          <rect x={18 + i * 34} y={10} width={28} height={36} rx={4} fill={WHITE} stroke={INK} strokeWidth="1.5" />
          <T x={32 + i * 34} y={34} text={c} size={17} bold />
        </g>
      ))}
      <T x={200} y={34} text="百の位" />
      <T x={290} y={34} text="十の位" color={MUTED} />
      <T x={380} y={34} text="一の位" color={MUTED} />
      <circle cx={100} cy={mid} r={4} fill={INK} />
      {cards.map((c, i) => (
        <g key={c}>
          <line x1={100} y1={mid} x2={186} y2={y0 + i * gap} stroke={INK} strokeWidth="1.5" />
          <Node x={200} y={y0 + i * gap} text={c} />
          <T x={290} y={y0 + i * gap + 5} text="…" color={MUTED} size={16} />
          <T x={380} y={y0 + i * gap + 5} text="…" color={MUTED} size={16} />
        </g>
      ))}
    </Frame>
  );
}

/** counting step5・derivation：正五角形の頂点に5チーム。A から出る線だけをひく。 */
export function E6DLeague() {
  const cx = 190;
  const cy = 104;
  const r = 78;
  const p = ["A", "B", "C", "D", "E"].map((name, i) => {
    const t = (i / 5) * 2 * Math.PI;
    return { name, x: Number((cx + r * Math.sin(t)).toFixed(2)), y: Number((cy - r * Math.cos(t)).toFixed(2)) };
  });
  return (
    <Frame w={380} h={192} label="AからEまでの5つのチームを、点で円の形にならべた図。Aからほかのチームへ線がひかれている。ほかの線はまだひかれていない" caption="どの2チームも線で結ぶと、線は全部で何本？">
      {p.slice(1).map((q) => (
        <line key={q.name} x1={p[0].x} y1={p[0].y} x2={q.x} y2={q.y} stroke={BLUE} strokeWidth="2" />
      ))}
      {p.map((q) => (
        <Node key={q.name} x={q.x} y={q.y} text={q.name} />
      ))}
    </Frame>
  );
}

export const E6D_FIGURES: Record<string, () => ReactElement> = {
  "<<E6D_MEAN_BLOCKS>>": E6DMeanBlocks,
  "<<E6D_MEAN_ZERO>>": E6DMeanZero,
  "<<E6D_MEAN_TWO>>": E6DMeanTwo,
  "<<E6D_BAND_READ>>": E6DBandRead,
  "<<E6D_PIE_READ>>": E6DPieRead,
  "<<E6D_BAND_TWO>>": E6DBandTwo,
  "<<E6D_BAND_UNKNOWN>>": E6DBandUnknown,
  "<<E6D_DOT_FIVE>>": E6DDotFive,
  "<<E6D_DOT_MODE>>": E6DDotMode,
  "<<E6D_DOT_SAVING>>": E6DDotSaving,
  "<<E6D_HIST>>": E6DHist,
  "<<E6D_DOT_MACHINES>>": E6DDotMachines,
  "<<E6D_TREE_START>>": E6DTreeStart,
  "<<E6D_TREE_CARDS>>": E6DTreeCards,
  "<<E6D_LEAGUE>>": E6DLeague,
};
