/**
 * 小学校算数 1年「かたち」・2年「三角形と四角形」「はこの形」の図
 * （背骨 docs/elementary_geometry_design.md 系列1〜3）。
 *
 * step1・質的変化と、図がないと問題が読めない step（条件図）にだけ置く。
 * 図に答えの数・答えの線・答えの印（直角の印など）は書かない。
 * 平面の図形は頂点の座標を計算で出す（回転は三角関数、長さの比は問題文と同じ）。
 * 立体は、正面をそのままの比、奥行きを 45° 方向に 0.8 倍でかいた見取図。
 *
 * 図の中の文字は、1年の図はひらがな、2年の図は 2年までの漢字（辺・面などはひらがな。SVG ではふりがなが描けない）。
 * キャプションは問いの形で終える。aria-label は読み上げ用のプレーンな日本語（答えは言わない）。
 *
 * Math.tsx の MathBody は E2G_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const WHITE = "var(--background)";
const COOL = "color-mix(in oklch, var(--accent) 30%, transparent)";
const WARM = "color-mix(in oklch, var(--accent-warm) 45%, transparent)";
const RED_FILL = "color-mix(in oklch, #d9534f 32%, transparent)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 28%, transparent)";

type Pt = [number, number];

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

function T({ x, y, text, anchor = "middle", color = INK, size = 14 }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor}>
      {text}
    </text>
  );
}

const join = (pts: Pt[]) => pts.map((p) => `${+p[0].toFixed(2)},${+p[1].toFixed(2)}`).join(" ");

/** 多角形。うしろが透けないように、地の色をぬってから色を重ねる。 */
function Poly({ pts, fill = "none", w = 1.6 }: { pts: Pt[]; fill?: string; w?: number }) {
  const p = join(pts);
  return (
    <g strokeLinejoin="round">
      <polygon points={p} fill={WHITE} />
      <polygon points={p} fill={fill} stroke={INK} strokeWidth={w} />
    </g>
  );
}

/** 点 c を中心に、deg 度回す。 */
function rot(pts: Pt[], c: Pt, deg: number): Pt[] {
  const a = (deg * Math.PI) / 180;
  return pts.map(([x, y]) => [c[0] + (x - c[0]) * Math.cos(a) - (y - c[1]) * Math.sin(a), c[1] + (x - c[0]) * Math.sin(a) + (y - c[1]) * Math.cos(a)]);
}

/** 奥行き d を、画面の右上へのずれに直す。 */
const depth = (d: number): Pt => [d * 0.8 * Math.SQRT1_2, -d * 0.8 * Math.SQRT1_2];

/** はこの形・さいころの形。(x, y) は正面の左上。 */
function Box({ x, y, w, h, d, fill }: { x: number; y: number; w: number; h: number; d: number; fill: string }) {
  const [dx, dy] = depth(d);
  return (
    <g>
      <Poly pts={[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]} fill={fill} />
      <Poly pts={[[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]]} fill={fill} />
      <Poly pts={[[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]]} fill={fill} />
    </g>
  );
}

/** つつの形（立てた向き）。(cx, y) は上の丸のまん中。 */
function Can({ cx, y, r, h, fill }: { cx: number; y: number; r: number; h: number; fill: string }) {
  const ry = r * 0.32;
  const body = `M ${cx - r} ${y} V ${y + h} A ${r} ${ry} 0 0 0 ${cx + r} ${y + h} V ${y} Z`;
  return (
    <g>
      <path d={body} fill={WHITE} />
      <path d={body} fill={fill} stroke={INK} strokeWidth="1.6" />
      <ellipse cx={cx} cy={y} rx={r} ry={ry} fill={WHITE} />
      <ellipse cx={cx} cy={y} rx={r} ry={ry} fill={fill} stroke={INK} strokeWidth="1.6" />
    </g>
  );
}

/** つつの形（横にねかせた向き）。(x, cy) は左の丸のまん中。 */
function CanLying({ x, cy, r, len, fill }: { x: number; cy: number; r: number; len: number; fill: string }) {
  const rx = r * 0.36;
  const body = `M ${x} ${cy - r} H ${x + len} A ${rx} ${r} 0 0 1 ${x + len} ${cy + r} H ${x} Z`;
  return (
    <g>
      <path d={body} fill={WHITE} />
      <path d={body} fill={fill} stroke={INK} strokeWidth="1.6" />
      <ellipse cx={x} cy={cy} rx={rx} ry={r} fill={WHITE} />
      <ellipse cx={x} cy={cy} rx={rx} ry={r} fill={fill} stroke={INK} strokeWidth="1.6" />
    </g>
  );
}

/** ボールの形。丸みが見えるように、つやとかげをつける。 */
function Ball({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="1.6" />
      <path d={`M ${cx - r * 0.55} ${cy + r * 0.62} A ${r * 0.85} ${r * 0.85} 0 0 0 ${cx + r * 0.72} ${cy + r * 0.38}`} fill="none" stroke={MUTED} strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx={cx - r * 0.38} cy={cy - r * 0.42} rx={r * 0.24} ry={r * 0.14} fill="#ffffff" opacity="0.75" transform={`rotate(-40 ${cx - r * 0.38} ${cy - r * 0.42})`} />
    </g>
  );
}

/* ===================== 1年 e1_shapes_01 ===================== */

/** step1・derivation：つみき6こ。大きさも色もばらばらにする。 */
export function E2GShapeBlocks() {
  return (
    <Frame w={440} h={222} label="つみきが6こ。あ、おおきい ボールの かたち。い、たいらで ひろい はこの かたち。う、さいころの かたち。え、よこに ねている つつの かたち。お、ちいさい ボールの かたち。か、たてに ほそながい はこの かたち" caption="さかに おくと、どう なる？">
      <Ball cx={74} cy={52} r={34} fill={RED_FILL} />
      <Box x={168} y={60} w={88} h={24} d={40} fill={BLUE_FILL} />
      <Box x={332} y={38} w={46} h={46} d={46} fill={WARM} />
      <CanLying x={42} cy={162} r={26} len={66} fill={COOL} />
      <Ball cx={220} cy={170} r={18} fill={BLUE_FILL} />
      <Box x={342} y={134} w={26} h={54} d={26} fill={RED_FILL} />
      <T x={74} y={106} text="あ" />
      <T x={220} y={106} text="い" />
      <T x={362} y={106} text="う" />
      <T x={74} y={212} text="え" />
      <T x={220} y={212} text="お" />
      <T x={362} y={212} text="か" />
    </Frame>
  );
}

/** step4：たいらな ところを なぞる。つつ2・はこ・さいころ・ボール。 */
export function E2GShapeTrace() {
  return (
    <Frame w={440} h={132} label="つみきが5こ。あ、ほそながい つつの かたち。い、ひらたい つつの かたち。う、はこの かたち。え、さいころの かたち。お、ボールの かたち" caption="たいらな ところを なぞると、どんな かたちが かける？">
      <Can cx={44} y={22} r={17} h={74} fill={COOL} />
      <Can cx={128} y={76} r={34} h={18} fill={WARM} />
      <Box x={186} y={68} w={58} h={36} d={26} fill={BLUE_FILL} />
      <Box x={286} y={66} w={38} h={38} d={38} fill={RED_FILL} />
      <Ball cx={394} cy={76} r={29} fill={COOL} />
      <T x={44} y={126} text="あ" />
      <T x={128} y={126} text="い" />
      <T x={220} y={126} text="う" />
      <T x={312} y={126} text="え" />
      <T x={394} y={126} text="お" />
    </Frame>
  );
}

/** step6：2×2 ますの点と外わく。すみに さんかくの いろいたが 1まいだけ。 */
export function E2GShapeTiles() {
  const x = 150;
  const y = 14;
  const u = 70;
  return (
    <Frame w={440} h={166} label="おおきい ましかくの わく。わくの うえと まんなかに、おなじ あいだを あけて てんが ならぶ。ひだりしたの すみに、ちいさい さんかくの いろいたが 1まい おいてある" caption="おなじ いろいたを ならべて いくと？">
      <rect x={x} y={y} width={2 * u} height={2 * u} fill="none" stroke={INK} strokeWidth="1.8" />
      <polygon points={join([[x, y + u], [x, y + 2 * u], [x + u, y + 2 * u]])} fill={WARM} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={x + i * u} cy={y + j * u} r={3.4} fill={INK} />))}
    </Frame>
  );
}

/** ますを 4つ つなげた かたち。cells は [よこ, たて]。 */
function Cells({ x, y, cells, fill, u = 22 }: { x: number; y: number; cells: Pt[]; fill: string; u?: number }) {
  return (
    <g>
      {cells.map(([i, j]) => (
        <rect key={`${i}${j}`} x={x + i * u} y={y + j * u} width={u} height={u} fill={fill} stroke={INK} strokeWidth="1.5" />
      ))}
    </g>
  );
}

/** step9：あの かたちと、い〜か。い＝90°回転、う＝裏返し、え＝ましかく、お＝180°回転、か＝T字。 */
export function E2GShapeTurn() {
  return (
    <Frame w={440} h={206} label="おなじ おおきさの ましかくを 4つずつ つなげた かたちが 6つ。あは、たてに 3つ ならび、いちばん したの みぎに 1つ ついた かたち。い、う、え、お、かは、つなげかたや むきが いろいろ" caption="あを うごかすと、ぴったり かさなる？">
      <Cells x={52} y={10} cells={[[0, 0], [0, 1], [0, 2], [1, 2]]} fill={RED_FILL} />
      <Cells x={187} y={32} cells={[[0, 0], [1, 0], [2, 0], [0, 1]]} fill={COOL} />
      <Cells x={344} y={10} cells={[[1, 0], [1, 1], [1, 2], [0, 2]]} fill={COOL} />
      <Cells x={52} y={122} cells={[[0, 0], [1, 0], [0, 1], [1, 1]]} fill={COOL} />
      <Cells x={198} y={110} cells={[[0, 0], [1, 0], [1, 1], [1, 2]]} fill={COOL} />
      <Cells x={333} y={122} cells={[[0, 0], [1, 0], [2, 0], [1, 1]]} fill={COOL} />
      <T x={74} y={94} text="あ" />
      <T x={220} y={94} text="い" />
      <T x={366} y={94} text="う" />
      <T x={74} y={196} text="え" />
      <T x={220} y={196} text="お" />
      <T x={366} y={196} text="か" />
    </Frame>
  );
}

/* ===================== 2年 e2_polygons_01 ===================== */

/** step1：ア〜カ。ウは かどが開いている（線の終わりが始まりに届かない）、エは1つの辺が曲がっている。 */
export function E2GPolySix() {
  // ウ：(326,82)→(416,76)→(376,20) と進み、始まりの点の手前 18 で止まる
  const len = Math.hypot(326 - 376, 82 - 20);
  const stop: Pt = [376 + ((326 - 376) * (len - 18)) / len, 20 + ((82 - 20) * (len - 18)) / len];
  const line = { fill: "none", stroke: INK, strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <Frame w={440} h={222} label="6つの形。ア、ふつうの むきの 三つかどの形。イ、さかさで 細長い形。ウ、線の はじめと おわりが はなれている形。エ、下の線が まがっている形。オ、かどが 四つの形。カ、大きく かたむいた 細長い形" caption="三角形と いえるのは、どれと どれ？">
      <polygon points={join([[24, 84], [118, 84], [58, 16]])} {...line} />
      <polygon points={join([[196, 14], [246, 20], [212, 88]])} {...line} />
      <polyline points={join([[326, 82], [416, 76], [376, 20], stop])} {...line} />
      <path d="M 26 184 L 76 124 L 118 184 Q 72 206 26 184 Z" {...line} />
      <polygon points={join([[172, 188], [266, 188], [226, 126], [200, 132]])} {...line} />
      <polygon points={join([[322, 138], [416, 156], [368, 192]])} {...line} />
      <T x={70} y={108} text="ア" />
      <T x={220} y={108} text="イ" />
      <T x={370} y={108} text="ウ" />
      <T x={70} y={216} text="エ" />
      <T x={220} y={216} text="オ" />
      <T x={370} y={216} text="カ" />
    </Frame>
  );
}

/** step4：ア 長方形・イ かたむいた長方形・ウ かたむいた正方形・エ 平行四辺形・オ ひし形・カ 台形（直角は2つ）。 */
export function E2GPolyQuads() {
  const rad = Math.PI / 180;
  const box = (cx: number, cy: number, w: number, h: number): Pt[] => [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]];
  // エ：となり合う辺 80 と 54、間の角 72°
  const ex = 54 * Math.cos(72 * rad);
  const ey = 54 * Math.sin(72 * rad);
  const para: Pt[] = [[70 - (80 + ex) / 2 + ex, 156 - ey / 2], [70 + (80 + ex) / 2, 156 - ey / 2], [70 + (80 + ex) / 2 - ex, 156 + ey / 2], [70 - (80 + ex) / 2, 156 + ey / 2]];
  // オ：1辺 52、上と下のかど 76°
  const hx = 52 * Math.sin(38 * rad);
  const hy = 52 * Math.cos(38 * rad);
  const rhomb: Pt[] = [[220, 156 - hy], [220 + hx, 156], [220, 156 + hy], [220 - hx, 156]];
  const quads: Pt[][] = [
    box(70, 50, 88, 48),
    rot(box(220, 50, 84, 42), [220, 50], -24),
    rot(box(370, 50, 54, 54), [370, 50], 32),
    para,
    rhomb,
    [[330, 130], [388, 130], [412, 182], [330, 182]],
  ];
  return (
    <Frame w={440} h={234} label="6つの四角形。ア、まっすぐに おいた よこ長の形。イ、かたむいた よこ長の形。ウ、かたむいた、4つの線の 長さが 同じくらいの形。エ、よこに ずれたような形。オ、とがった かどを 上に むけた形。カ、右の線だけが ななめの形" caption="むきを かえて 見ると、かどは どうなって いる？">
      {quads.map((q, i) => (
        <Poly key={i} pts={q} fill={i % 2 ? COOL : WARM} w={1.8} />
      ))}
      {["ア", "イ", "ウ", "エ", "オ", "カ"].map((t, i) => (
        <T key={t} x={70 + (i % 3) * 150} y={i < 3 ? 108 : 222} text={t} />
      ))}
    </Frame>
  );
}

/** step8：長方形と、かどから むかいの かどへ 切る線。直角の印はつけない。 */
export function E2GPolyCut() {
  return (
    <Frame w={440} h={134} label="よこ長の 長方形の紙に、左上の かどから 右下の かどまで、切る線が ひいてある" caption="切ると、紙の かどは どう なる？">
      <Poly pts={[[125, 12], [315, 12], [315, 124], [125, 124]]} fill={WARM} w={1.8} />
      <line x1={125} y1={12} x2={315} y2={124} stroke={RED} strokeWidth="2" strokeDasharray="7 5" />
    </Frame>
  );
}

/** step9：2×2 ます。 */
export function E2GPolyGrid() {
  const x = 156;
  const u = 64;
  return (
    <Frame w={440} h={148} label="大きい正方形が、まん中の たての線と よこの線で、同じ大きさに しきられている" caption="正方形は、どこと どこに ある？">
      <rect x={x} y={10} width={2 * u} height={2 * u} fill={COOL} stroke={INK} strokeWidth="1.8" />
      <line x1={x + u} y1={10} x2={x + u} y2={10 + 2 * u} stroke={INK} strokeWidth="1.8" />
      <line x1={x} y1={10 + u} x2={x + 2 * u} y2={10 + u} stroke={INK} strokeWidth="1.8" />
    </Frame>
  );
}

/* ===================== 2年 e2_box_01 ===================== */

/** step1・derivation：はこの見取図（見える所だけ）。 */
export function E2GBoxView() {
  return (
    <Frame w={440} h={136} label="はこの形を ななめ上から 見た図。前と 上と 右が 見えている" caption="うらや 下は、どう なって いる？">
      <Box x={132} y={56} w={130} h={68} d={82} fill={WARM} />
    </Frame>
  );
}

/** step4：ひごと ねんど玉の ほね組み（たて3・よこ5・高さ2。1cm＝34）。 */
export function E2GBoxFrame() {
  const u = 34;
  const [dx, dy] = depth(3 * u);
  const x = 110;
  const y = 72;
  const w = 5 * u;
  const h = 2 * u;
  const F: Pt[] = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const B: Pt[] = F.map(([a, b]) => [a + dx, b + dy]);
  const seg = (a: Pt, b: Pt, k: string) => <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeWidth="2.6" />;
  return (
    <Frame w={440} h={166} label="ひごと ねんど玉で 作った、はこの形の ほね組み。たての ひごの1本に 3cm、よこの ひごの1本に 5cm、高さの ひごの1本に 2cmと 書いてある" caption="長さの 書いて ない ひごは、何cm？">
      {[0, 1, 2, 3].map((i) => seg(B[i], B[(i + 1) % 4], `b${i}`))}
      {[0, 1, 2, 3].map((i) => seg(F[i], B[i], `d${i}`))}
      {[0, 1, 2, 3].map((i) => seg(F[i], F[(i + 1) % 4], `f${i}`))}
      {[...B, ...F].map(([a, b], i) => (
        <g key={i}>
          <circle cx={a} cy={b} r={6.5} fill={WHITE} />
          <circle cx={a} cy={b} r={6.5} fill={RED_FILL} stroke={INK} strokeWidth="1.4" />
        </g>
      ))}
      <T x={x + w / 2} y={y + h + 20} text="5cm" />
      <T x={x - 12} y={y + h / 2 + 5} text="2cm" anchor="end" />
      <T x={x + w + dx / 2 + 10} y={y + h + dy / 2 + 14} text="3cm" anchor="start" />
    </Frame>
  );
}

/** step8：さいころの形を開いた図。横に 3・1・6・5、1の上に2、下に4。 */
export function E2GBoxNet() {
  const u = 46;
  const x = 128;
  const y = 8;
  const cells: [number, number, string][] = [[1, 0, "2"], [0, 1, "3"], [1, 1, "1"], [2, 1, "6"], [3, 1, "5"], [1, 2, "4"]];
  return (
    <Frame w={440} h={154} label="さいころの形を ひらいた図。同じ大きさの正方形が よこに4つ ならび、左から 3、1、6、5と 書いてある。1の上に 2、1の下に 4の 正方形が ついている" caption="組み立てると、1と むかい合うのは どれ？">
      {cells.map(([i, j, n]) => (
        <g key={n}>
          <rect x={x + i * u} y={y + j * u} width={u} height={u} fill={n === "1" ? WARM : COOL} stroke={INK} strokeWidth="1.6" />
          <T x={x + (i + 0.5) * u} y={y + (j + 0.5) * u + 7} text={n} size={20} />
        </g>
      ))}
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E2G_FIGURES: Record<string, () => ReactElement> = {
  "<<E2G_SHAPE_BLOCKS>>": E2GShapeBlocks,
  "<<E2G_SHAPE_TRACE>>": E2GShapeTrace,
  "<<E2G_SHAPE_TILES>>": E2GShapeTiles,
  "<<E2G_SHAPE_TURN>>": E2GShapeTurn,
  "<<E2G_POLY_SIX>>": E2GPolySix,
  "<<E2G_POLY_QUADS>>": E2GPolyQuads,
  "<<E2G_POLY_CUT>>": E2GPolyCut,
  "<<E2G_POLY_GRID>>": E2GPolyGrid,
  "<<E2G_BOX_VIEW>>": E2GBoxView,
  "<<E2G_BOX_FRAME>>": E2GBoxFrame,
  "<<E2G_BOX_NET>>": E2GBoxNet,
};
