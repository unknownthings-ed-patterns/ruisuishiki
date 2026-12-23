/**
 * 6年「およその面積と体積」のヒント3の図 <<EGH_e6_estimate_01_n>>。
 * 問題の図（figuresElementary6Geo.tsx）と同じ形・置き方を土台に、「重ねた、知っている形」を赤でかき足す。
 * 湖・公園・島の岸の線は、重ねた形の辺を波うたせて作り、はみ出すところと足りないところがつり合うようにしてある。
 */

import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, poly, rad, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 28%, transparent)";
const LAND = "color-mix(in oklch, #4f9d69 34%, transparent)";
const WATER = "color-mix(in oklch, var(--accent) 24%, transparent)";
const DASH = "6 4";
const FLAT = 0.26;
const Ans = ({ y, s }: { y: number; s: string }) => <T p={[180, y]} s={s} c={HOT} bold size={16} />;
const Path = ({ d, c = INK, w = 1.4, dash }: { d: Pt[]; c?: string; w?: number; dash?: string }) => (
  <polyline points={poly(...d)} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" />
);

/** 多角形の辺を波うたせ、かどを丸めた線。波は行きと帰りが同じ大きさなので、広さはほとんど変わらない。 */
function shore(vs: Pt[], amp: number): Pt[] {
  const raw = vs.flatMap((a, i) => {
    const b = vs[(i + 1) % vs.length];
    const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3);
    const u = unit(a, b);
    const waves = n > 45 ? 3 : 2;
    return Array.from({ length: n }, (_, k): Pt => {
      const t = k / n;
      const o = amp * Math.sin(2 * Math.PI * waves * t + i) - 0.6;
      return [a[0] + (b[0] - a[0]) * t - u[1] * o, a[1] + (b[1] - a[1]) * t + u[0] * o];
    });
  });
  const m = raw.length;
  return raw.map((_, k): Pt => {
    const near = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((d) => raw[(k + d + m) % m]);
    return [near.reduce((s, p) => s + p[0], 0) / 9, near.reduce((s, p) => s + p[1], 0) / 9];
  });
}

/* ---------- step1：葉（問題の図と同じりんかく） ---------- */

/** 葉のりんかくの、角度 deg のところの中心からの長さ（cm）。 */
function leafR(deg: number): number {
  const c = Math.cos(rad(deg)), s = Math.sin(rad(deg));
  const base = 2.74 / (Math.abs(c) ** 3 + Math.abs(s) ** 3) ** (1 / 3);
  const d = Math.min(Math.abs(((deg - 45 + 540) % 360) - 180), 45);
  return base + 0.85 * (1 - d / 45) ** 2;
}
const inLeaf = (x: number, y: number) => Math.hypot(x, y) < leafR(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);
const STEP = Array.from({ length: 13 }, (_, k) => k / 12);
/** 左下が (i, j) のます。全部うまる＝full、一部だけ＝part。 */
const CELLS = [-4, -3, -2, -1, 0, 1, 2, 3].flatMap((i) =>
  [-4, -3, -2, -1, 0, 1, 2, 3].map((j) => {
    const hits = STEP.flatMap((a) => STEP.map((b) => inLeaf(i + a, j + b)));
    return { i, j, kind: hits.every(Boolean) ? "full" : hits.some(Boolean) ? "part" : "none" };
  }),
);
function H1() {
  const u = 21, O: Pt = [126, 92];
  const at = (x: number, y: number): Pt => [O[0] + x * u, O[1] - y * u];
  const line = Array.from({ length: 180 }, (_, k) => at(leafR(k * 2) * Math.cos(rad(k * 2)), leafR(k * 2) * Math.sin(rad(k * 2))));
  const cell = (kind: string, fill: string) =>
    CELLS.filter((c) => c.kind === kind).map((c) => <rect key={`${c.i},${c.j}`} x={at(c.i, 0)[0]} y={at(0, c.j + 1)[1]} width={u} height={u} fill={fill} />);
  return (
    <Fig h={232} capSize={14} label="1ますが1平方センチメートルの方眼にのせた葉。全部うまっている16のますは緑、一部だけの20のますは赤。赤いますは、2つで1平方センチメートルとみる" caption="一部だけのますは、2つで 1cm² とみる">
      {cell("full", LAND)}
      {cell("part", HOTFILL)}
      <g stroke={MUTED} strokeWidth="0.8">
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={at(k, 0)[0]} y1={at(0, 4)[1]} x2={at(k, 0)[0]} y2={at(0, -4)[1]} />)}
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => <line key={k} x1={at(-5, 0)[0]} y1={at(0, k)[1]} x2={at(5, 0)[0]} y2={at(0, k)[1]} />)}
      </g>
      <L a={at(-2.9, -2.9)} b={at(2.3, 2.3)} c="#4f9d69" w={1.8} />
      <polygon points={poly(...line)} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x={244} y={36} width={14} height={14} fill={LAND} stroke={MUTED} strokeWidth="0.8" />
      <T p={[264, 48]} s="全部：16ます" anchor="start" />
      <T p={[264, 68]} s="→ 16cm²" anchor="start" />
      <rect x={244} y={94} width={14} height={14} fill={HOTFILL} stroke={MUTED} strokeWidth="0.8" />
      <T p={[264, 106]} s="一部：20ます" anchor="start" c={HOT} />
      <T p={[264, 126]} s="→ 10cm²" anchor="start" c={HOT} />
      <Ans y={203} s="16 ＋ 10 = およそ 26cm²" />
    </Fig>
  );
}

/* step2：底辺8km・高さ5km の三角形とみる。 */
function H2() {
  const u = 27, x = 72, y = 158;
  const A: Pt = [x, y], B: Pt = [x + 8 * u, y], C: Pt = [x + 3.2 * u, y - 5 * u], F: Pt = [C[0], y];
  return (
    <Fig h={234} capSize={14} label="湖の形に、底辺8キロメートル、高さ5キロメートルの赤い三角形を重ねた図。岸は、三角形からはみ出すところも、足りないところもある" caption="はみ出すところと足りないところが、つり合う">
      <polygon points={poly(...shore([A, C, B], -7))} fill={WATER} stroke={ACC} strokeWidth="1.5" />
      <polygon points={poly(A, B, C)} fill="none" stroke={HOT} strokeWidth="2.4" strokeLinejoin="round" />
      <L a={C} b={F} c={HOT} w={1.4} dash="4 3" />
      <Sq v={F} p={B} q={C} c={HOT} />
      <T p={[F[0] + 8, y - 2 * u]} s="5km" anchor="start" />
      <Dim a={[A[0], y + 13]} b={[B[0], y + 13]} />
      <T p={[x + 4 * u, y + 31]} s="8km" />
      <T p={[C[0] - 14, y - 16]} s="湖" anchor="end" />
      <Ans y={209} s="8 × 5 ÷ 2 = およそ 20km²" />
    </Fig>
  );
}

/* step3：上底30m・下底50m・高さ40m の台形とみる。 */
function H3() {
  const u = 3.5, x = 92, y = 158;
  const A: Pt = [x, y], B: Pt = [x + 50 * u, y], C: Pt = [x + 42 * u, y - 40 * u], D: Pt = [x + 12 * u, y - 40 * u], F: Pt = [D[0], y];
  return (
    <Fig h={238} capSize={14} label="公園の形に、上底30メートル、下底50メートル、高さ40メートルの赤い台形を重ねた図" caption="よくにた台形を重ねると、長さ 3つで求められる">
      <polygon points={poly(...shore([A, D, C, B], -6))} fill={LAND} stroke="#4f9d69" strokeWidth="1.5" />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={HOT} strokeWidth="2.4" strokeLinejoin="round" />
      <L a={D} b={F} c={HOT} w={1.4} dash="4 3" />
      <Sq v={F} p={B} q={D} c={HOT} />
      <T p={[(C[0] + D[0]) / 2, C[1] + 23]} s="30m" />
      <T p={[F[0] + 8, y - 18 * u]} s="40m" anchor="start" />
      <Dim a={[A[0], y + 14]} b={[B[0], y + 14]} />
      <T p={[x + 25 * u, y + 32]} s="50m" />
      <T p={[x + 31 * u, y - 17 * u]} s="公園" />
      <T p={[180, 212]} s="（30 ＋ 50）× 40 ÷ 2 = およそ 1600m²" c={HOT} bold size={15} />
    </Fig>
  );
}

/* step4：同じ池を、円とみる・正方形とみる。形がちがうところが赤い。 */
function H4() {
  const u = 7, y = 82, l = 92, r = 268;
  const pond = (cx: number): Pt[] =>
    Array.from({ length: 120 }, (_, k): Pt => {
      const t = rad(k * 3);
      const d = (9.4 * u) / (Math.abs(Math.cos(t)) ** 2.9 + Math.abs(Math.sin(t)) ** 2.9) ** (1 / 2.9);
      return [cx + d * Math.cos(t), y - d * Math.sin(t)];
    });
  const pathOf = (ps: Pt[]) => `M ${ps.map((p) => p.join(" ")).join(" L ")} Z`;
  const R = 10 * u, h = 9 * u;
  const circle = `M ${l - R} ${y} a ${R} ${R} 0 1 0 ${2 * R} 0 a ${R} ${R} 0 1 0 ${-2 * R} 0 Z`;
  const square = `M ${r - h} ${y - h} h ${2 * h} v ${2 * h} h ${-2 * h} Z`;
  return (
    <Fig h={252} capSize={14} label="同じ池に、直径20メートルの円を重ねた図と、1辺18メートルの正方形を重ねた図。はみ出すところと足りないところが赤くぬってあり、どちらも少しだけ。円とみると314平方メートル、正方形とみると324平方メートル" caption="赤は、はみ出すところと足りないところ">
      {[l, r].map((cx) => <polygon key={cx} points={poly(...pond(cx))} fill={WATER} stroke={ACC} strokeWidth="1.4" />)}
      <path d={`${circle} ${pathOf(pond(l))}`} fill={HOT} fillOpacity="0.55" fillRule="evenodd" />
      <path d={`${square} ${pathOf(pond(r))}`} fill={HOT} fillOpacity="0.55" fillRule="evenodd" />
      <path d={circle} fill="none" stroke={HOT} strokeWidth="2" strokeDasharray={DASH} />
      <path d={square} fill="none" stroke={HOT} strokeWidth="2" strokeDasharray={DASH} />
      <L a={[l - R, y]} b={[l + R, y]} w={1.2} />
      <T p={[l, y - 8]} s="直径 20m" />
      <T p={[r, y + 5]} s="1辺 18m" />
      <T p={[l, 176]} s="円とみる" />
      <T p={[l, 197]} s="314m²" bold size={16} />
      <T p={[r, 176]} s="正方形とみる" />
      <T p={[r, 197]} s="324m²" bold size={16} />
      <Ans y={225} s="ちがいは 324 − 314 = 10m²" />
    </Fig>
  );
}

/* step5：かばんを直方体とみる。1辺10cm の立方体（1L）で区切る。 */
function H5() {
  const u = 3.6, x = 96, y = 162;
  const q = (a: number, b: number, z: number): Pt => [x + (a + b * 0.625 * Math.cos(rad(38))) * u, y - (z + b * 0.625 * Math.sin(rad(38))) * u];
  const W = 30, D = 12, H = 40, g = 5;
  const bag = `M ${q(g, 0, 0).join(" ")} L ${q(W - g, 0, 0).join(" ")} Q ${q(W, 0, 0).join(" ")} ${q(W, 0, g).join(" ")} L ${q(W, 0, H - g).join(" ")} Q ${q(W, 0, H).join(" ")} ${q(W - g, 0, H).join(" ")} L ${q(g, 0, H).join(" ")} Q ${q(0, 0, H).join(" ")} ${q(0, 0, H - g).join(" ")} L ${q(0, 0, g).join(" ")} Q ${q(0, 0, 0).join(" ")} ${q(g, 0, 0).join(" ")} Z`;
  const cut = (d: Pt[], k: string) => <Path key={k} d={d} c={HOT} w={1} dash="4 3" />;
  return (
    <Fig h={238} capSize={14} label="角の丸いかばんに、たて12センチ、横30センチ、高さ40センチの赤い直方体を重ねた図。10センチごとに区切ってあり、1辺10センチの立方体1つ分が1リットル" caption="直方体とみる。角の丸い分だけ、少し小さい">
      <path d={bag} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(q(0, 0, 0), q(10, 0, 0), q(10, 0, 10), q(0, 0, 10))} fill={HOTFILL} />
      {[10, 20].map((k) => cut([q(k, 0, 0), q(k, 0, H), q(k, D, H)], `v${k}`))}
      {[10, 20, 30].map((k) => cut([q(0, 0, k), q(W, 0, k), q(W, D, k)], `h${k}`))}
      {cut([q(W, 10, 0), q(W, 10, H), q(0, 10, H)], "d")}
      <polygon points={poly(q(0, 0, 0), q(W, 0, 0), q(W, 0, H), q(0, 0, H))} fill="none" stroke={HOT} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d={[q(W, 0, 0), q(W, D, 0), q(W, D, H), q(0, D, H), q(0, 0, H)]} c={HOT} w={2.2} />
      <Path d={[q(W, 0, H), q(W, D, H)]} c={HOT} w={2.2} />
      <Dim a={[x - 12, y]} b={[x - 12, y - H * u]} />
      <T p={[x - 19, y - (H * u) / 2 + 5]} s="40cm" anchor="end" />
      <T p={[x + (W * u) / 2, y + 19]} s="30cm" />
      <T p={[q(W, D / 2, 0)[0] + 7, q(W, D / 2, 0)[1] + 13]} s="12cm" anchor="start" />
      <T p={[x + 5 * u, y - 5 * u + 5]} s="1L" c={HOT} bold />
      <T p={[q(W, D, 0)[0] + 9, y - 20 * u]} s="1辺 10cm の" anchor="start" size={13} />
      <T p={[q(W, D, 0)[0] + 9, y - 20 * u + 18]} s="立方体が 1L" anchor="start" size={13} />
      <Ans y={209} s="1.2 × 3 × 4 = およそ 14.4L" />
    </Fig>
  );
}

/** 円柱の側面と底の、手前の線。 */
const front = (cx: number, R: number, z: number) => `M ${cx - R} ${z} A ${R} ${R * FLAT} 0 0 0 ${cx + R} ${z}`;

/* step6：底面積40cm² の円柱とみて、300cm³ を 40cm³ の段に分ける。 */
function H6() {
  const u = 13.5, cx = 158, y = 154;
  const R = Math.sqrt(40 / 3.14) * u, e = R * FLAT;
  const s = y - 7.5 * u, top = y - 10 * u;
  return (
    <Fig h={234} capSize={14} label="コップの内側を、底面積40平方センチメートルの円柱とみた図。300立方センチメートルの飲み物を、深さ1センチ分の40立方センチメートルの段に分けると、7段と半分で、深さは7.5センチ" caption="300 の中に、40 が 7つと半分">
      <path d={`M ${cx - R} ${s} V ${y} A ${R} ${e} 0 0 0 ${cx + R} ${y} V ${s} A ${R} ${e} 0 0 0 ${cx - R} ${s} Z`} fill={WATER} />
      <path d={`M ${cx - R} ${y - u} V ${y} A ${R} ${e} 0 0 0 ${cx + R} ${y} V ${y - u} A ${R} ${e} 0 0 1 ${cx - R} ${y - u} Z`} fill={HOTFILL} />
      {[1, 2, 3, 4, 5, 6, 7].map((k) => <path key={k} d={front(cx, R, y - k * u)} fill="none" stroke={HOT} strokeWidth={k === 1 ? 2.2 : 1.2} />)}
      <ellipse cx={cx} cy={s} rx={R} ry={e} fill="none" stroke={ACC} strokeWidth="1.8" />
      <ellipse cx={cx} cy={top} rx={R} ry={e} fill="none" stroke={INK} strokeWidth="1.6" />
      <path d={`M ${cx - R} ${top} V ${y} A ${R} ${e} 0 0 0 ${cx + R} ${y} V ${top}`} fill="none" stroke={INK} strokeWidth="1.6" />
      <Dim a={[cx - R - 12, y]} b={[cx - R - 12, s]} />
      <T p={[cx - R - 19, (y + s) / 2 + 5]} s="7.5cm" c={HOT} bold anchor="end" />
      <T p={[cx + R + 9, s + 5]} s="全部で 300cm³" anchor="start" />
      <T p={[cx + R + 9, y - 3]} s="1cm分 40cm³" anchor="start" c={HOT} />
      <T p={[cx, y + e + 19]} s="底面積 40cm²" size={13} />
      <Ans y={207} s="300 ÷ 40 = およそ 7.5cm" />
    </Fig>
  );
}

/* step7：上22cm・底18cm・深さ25cm のバケツを、直径20cm の円柱とみる。 */
function H7() {
  const u = 5.4, cx = 170, t = 34, y = t + 25 * u;
  const a = 11 * u, b = 9 * u, m = 10 * u;
  return (
    <Fig h={266} capSize={14} label="上の直径22センチ、底の直径18センチ、深さ25センチのバケツに、直径20センチの赤い円柱を重ねた図。上ではバケツのほうが広く、下では円柱のほうが広い" caption="上で足りない分と、下で余る分が、つり合う">
      <path d={`M ${cx - a} ${t} L ${cx - b} ${y} A ${b} ${b * FLAT} 0 0 0 ${cx + b} ${y} L ${cx + a} ${t} A ${a} ${a * FLAT} 0 0 1 ${cx - a} ${t} Z`} fill={FILL} />
      <ellipse cx={cx} cy={t} rx={a} ry={a * FLAT} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <path d={`M ${cx - a} ${t} L ${cx - b} ${y} A ${b} ${b * FLAT} 0 0 0 ${cx + b} ${y} L ${cx + a} ${t}`} fill="none" stroke={INK} strokeWidth="1.6" />
      <ellipse cx={cx} cy={t} rx={m} ry={m * FLAT} fill="none" stroke={HOT} strokeWidth="2" strokeDasharray={DASH} />
      <path d={`M ${cx - m} ${t} V ${y} A ${m} ${m * FLAT} 0 0 0 ${cx + m} ${y} V ${t}`} fill="none" stroke={HOT} strokeWidth="2" strokeDasharray={DASH} />
      <Path d={[[cx - m, t + 12.5 * u], [cx + m, t + 12.5 * u]]} c={HOT} w={1.6} />
      <T p={[cx, t + 12.5 * u - 8]} s="直径 20cm" c={HOT} />
      <T p={[cx, t + 5]} s="22cm" />
      <T p={[cx, y + 4]} s="18cm" />
      <Dim a={[cx - a - 14, y]} b={[cx - a - 14, t]} />
      <T p={[cx - a - 21, (t + y) / 2 + 5]} s="25cm" anchor="end" />
      <T p={[cx + a + 10, t + 22]} s="上は足りない" anchor="start" />
      <T p={[cx + a + 10, y - 6]} s="下は余る" anchor="start" c={HOT} />
      <T p={[180, 212]} s="10 × 10 × 3.14 × 25" />
      <Ans y={235} s="= およそ 7850cm³" />
    </Fig>
  );
}

/* step8：はかった長さのはばと、面積のはば（数直線）。 */
function H8() {
  const u = 13.5, x = 18, y = 16;
  const at = (v: number) => 40 + (v - 49.5) * 125;
  const ly = 172;
  return (
    <Fig h={252} capSize={14} label="たてがおよそ6.1メートル、横がおよそ8.3メートルの花だん。横は8.25以上8.35未満、たては6.05以上6.15未満。数直線では、ほんとうの面積はおよそ49.9から51.4の間にあり、50.63も51もその中にある" caption="はばがあるので、「.63」までは言えない">
      <rect x={x} y={y} width={8.3 * u} height={6.1 * u} fill={LAND} stroke={INK} strokeWidth="1.6" />
      <T p={[x + 4.15 * u, y + 6.1 * u + 19]} s="およそ8.3m" />
      <T p={[x + 4.15 * u, y + 3.05 * u + 5]} s="およそ6.1m" />
      <T p={[150, 34]} s="横：8.25m以上 8.35m未満" anchor="start" />
      <T p={[150, 58]} s="たて：6.05m以上 6.15m未満" anchor="start" />
      <T p={[150, 86]} s="面積：およそ 49.9〜51.4m²" anchor="start" c={HOT} bold />
      <L a={[18, ly]} b={[342, ly]} />
      <L a={[at(6.05 * 8.25), ly]} b={[at(6.15 * 8.35), ly]} c={HOT} w={7} />
      {[50, 51].map((v) => (
        <g key={v}>
          <L a={[at(v), ly - 10]} b={[at(v), ly + 10]} w={1.8} />
          {v === 50 ? <T p={[at(v), ly + 27]} s="50" /> : <T p={[at(v), ly + 28]} s="51" c={HOT} bold size={17} />}
        </g>
      ))}
      <Dot p={[at(50.63), ly]} />
      <T p={[at(50.63), ly - 15]} s="50.63" />
      <T p={[at(6.05 * 8.25), ly - 15]} s="49.9" c={HOT} />
      <T p={[at(6.15 * 8.35), ly - 15]} s="51.4" c={HOT} />
      <T p={[180, 224]} s="上から 2けたで、およそ 51m²" c={HOT} bold size={15} />
    </Fig>
  );
}

/* step9：30m×50m の広場。1m² を大きくすると 4人。 */
function H9() {
  const u = 3.8, x = 48, y = 22;
  const z = 64, zx = 278, zy = 46;
  const m: Pt = [x + 49 * u, y + 14 * u];
  return (
    <Fig h={228} capSize={14} label="たて30メートル、横50メートルの長方形とみた広場。1平方メートルの正方形を大きくすると、4人が立っている。それが1500こ分" caption="1m² の正方形が、30 × 50 = 1500こ">
      <rect x={x} y={y} width={50 * u} height={30 * u} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <T p={[x + 25 * u, y + 30 * u + 19]} s="50m" />
      <T p={[x - 7, y + 15 * u + 5]} s="30m" anchor="end" />
      <T p={[x + 23 * u, y + 15 * u + 5]} s="1500m²" size={16} />
      <rect x={m[0]} y={m[1]} width={u} height={u} fill={HOT} />
      <L a={[m[0] + u, m[1]]} b={[zx, zy]} c={HOT} w={1} dash="4 3" />
      <L a={[m[0] + u, m[1] + u]} b={[zx, zy + z]} c={HOT} w={1} dash="4 3" />
      <rect x={zx} y={zy} width={z} height={z} fill={HOTFILL} stroke={HOT} strokeWidth="2.2" />
      {[0.27, 0.73].flatMap((a) => [0.27, 0.73].map((b) => (
        <g key={`${a}${b}`}>
          <circle cx={zx + a * z} cy={zy + b * z - 6} r="5" fill={INK} />
          <path d={`M ${zx + a * z - 8} ${zy + b * z + 11} a 8 9 0 0 1 16 0 Z`} fill={INK} />
        </g>
      )))}
      <T p={[zx + z / 2, zy - 9]} s="1m²" c={HOT} />
      <T p={[zx + z / 2, zy + z + 20]} s="4人" c={HOT} bold />
      <Ans y={196} s="4 × 1500 = およそ 6000人" />
    </Fig>
  );
}

/* step10：地図の上の島（底辺6cm・高さ4cm の三角形）。1cm＝0.5km のます目。 */
function H10() {
  const u = 32, x = 44, y = 142;
  const A: Pt = [x, y], B: Pt = [x + 6 * u, y], C: Pt = [x + 3.5 * u, y - 4 * u], F: Pt = [C[0], y];
  return (
    <Fig h={246} capSize={14} label="1センチごとの方眼にかいた地図の島に、底辺6センチ、高さ4センチの赤い三角形を重ねた図。地図の1センチは実際の0.5キロメートルなので、底辺は3キロメートル、高さは2キロメートル" caption="長さを先にもどしてから、面積を求める">
      <g stroke={MUTED} strokeWidth="0.8">
        {[0, 1, 2, 3, 4, 5, 6].map((k) => <line key={`v${k}`} x1={x + k * u} y1={y} x2={x + k * u} y2={y - 4 * u} />)}
        {[0, 1, 2, 3, 4].map((k) => <line key={`h${k}`} x1={x} y1={y - k * u} x2={x + 6 * u} y2={y - k * u} />)}
      </g>
      <polygon points={poly(...shore([A, C, B], -6))} fill={LAND} stroke="#4f9d69" strokeWidth="1.5" />
      <polygon points={poly(A, B, C)} fill="none" stroke={HOT} strokeWidth="2.4" strokeLinejoin="round" />
      <L a={C} b={F} c={HOT} w={1.6} dash="4 3" />
      <Sq v={F} p={B} q={C} c={HOT} />
      <Dim a={[A[0], y + 13]} b={[B[0], y + 13]} />
      <T p={[x + 3 * u, y + 31]} s="6cm → 3km" c={HOT} />
      <Dim a={[x + 6 * u + 12, y]} b={[x + 6 * u + 12, y - 4 * u]} />
      <T p={[x + 6 * u + 20, y - 2 * u + 5]} s="4cm → 2km" anchor="start" c={HOT} />
      <T p={[x + 6 * u + 20, y - 3.4 * u]} s="地図の 1cm" anchor="start" size={13} />
      <T p={[x + 6 * u + 20, y - 3.4 * u + 18]} s="＝ 0.5km" anchor="start" size={13} />
      <Ans y={211} s="3 × 2 ÷ 2 = およそ 3km²" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e6_estimate_01_1>>": H1,
  "<<EGH_e6_estimate_01_2>>": H2,
  "<<EGH_e6_estimate_01_3>>": H3,
  "<<EGH_e6_estimate_01_4>>": H4,
  "<<EGH_e6_estimate_01_5>>": H5,
  "<<EGH_e6_estimate_01_6>>": H6,
  "<<EGH_e6_estimate_01_7>>": H7,
  "<<EGH_e6_estimate_01_8>>": H8,
  "<<EGH_e6_estimate_01_9>>": H9,
  "<<EGH_e6_estimate_01_10>>": H10,
};
