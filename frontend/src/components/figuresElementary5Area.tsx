/**
 * 小学校算数 5年「平行四辺形・三角形・台形の面積／角柱と円柱」の図（背骨 docs/elementary_geometry_design.md 系列15〜18）。
 *
 * step1・質的変化 step と、図がないと問題が読めない「条件図」にだけ置く。答えの数・答えの線・答えの印は書かない。
 * 座標は計算で出す（ななめの辺と高さから、横のずれを三平方の定理で求める。長さの比は問題文の cm のとおり）。
 * 誤った考えを問題文に書く step では、図でも誤りの場所を言わない。
 * 聞かれている長さは「□cm」とし、はしを点線でとぎれた形にする（ものさしで測っても答えが出ない）。
 * 直角の印は、問題文が高さ・直角と言っているところだけ。キャプションは 5年までの漢字で、問いの形で終える。
 * SVG の中ではふりがなが描けないので、6年以上の字は使わない。aria-label は読み上げ用のプレーンな日本語。
 *
 * Math.tsx の MathBody は E5A_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const SAND = "color-mix(in oklch, var(--accent-warm) 22%, transparent)";
const WARM = "color-mix(in oklch, var(--accent-warm) 45%, transparent)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 26%, transparent)";

type P = [number, number];

/** SVG に書く数は小数第2位まで。 */
const r2 = (v: number) => Math.round(v * 100) / 100;
const pts = (ps: P[]) => ps.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" ");
const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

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

function T({ p, text, anchor = "middle", color = INK, size = 14, bold = false }: { p: P; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number; bold?: boolean }) {
  return (
    <text x={r2(p[0])} y={r2(p[1])} fontSize={size} fill={color} textAnchor={anchor} dominantBaseline="central" fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

function L({ a, b, color = INK, width = 2, dash }: { a: P; b: P; color?: string; width?: number; dash?: string }) {
  return <line x1={r2(a[0])} y1={r2(a[1])} x2={r2(b[0])} y2={r2(b[1])} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />;
}

function Poly({ ps, fill = WARM, width = 2 }: { ps: P[]; fill?: string; width?: number }) {
  return <polygon points={pts(ps)} fill={fill} stroke={INK} strokeWidth={width} strokeLinejoin="round" />;
}

/** 直角の印。c から、横に sx・たてに sy の向き（±1）。 */
function Right({ c, sx, sy, s = 9 }: { c: P; sx: number; sy: number; s?: number }) {
  return <path d={`M ${r2(c[0] + sx * s)} ${r2(c[1])} v ${sy * s} h ${-sx * s}`} fill="none" stroke={RED} strokeWidth="1.3" />;
}

/** 寸法線（横またはたて。両はしに短い線）。字は呼び出し側で置く。 */
function Dim({ a, b }: { a: P; b: P }) {
  const v = a[0] === b[0];
  const cap = (p: P) => <L a={v ? [p[0] - 4, p[1]] : [p[0], p[1] - 4]} b={v ? [p[0] + 4, p[1]] : [p[0], p[1] + 4]} color={MUTED} width={1.2} />;
  return (
    <g>
      <L a={a} b={b} color={MUTED} width={1.2} />
      {cap(a)}
      {cap(b)}
    </g>
  );
}

/** 1ます u の方眼。 */
function Grid({ x, y, u, cols, rows }: { x: number; y: number; u: number; cols: number; rows: number }) {
  return (
    <g stroke={MUTED} strokeWidth="0.8" strokeOpacity="0.7">
      {Array.from({ length: cols + 1 }, (_, k) => (
        <line key={`v${k}`} x1={x + k * u} y1={y} x2={x + k * u} y2={y + rows * u} />
      ))}
      {Array.from({ length: rows + 1 }, (_, k) => (
        <line key={`h${k}`} x1={x} y1={y + k * u} x2={x + cols * u} y2={y + k * u} />
      ))}
    </g>
  );
}

/** 右はしがとぎれた長方形（横の長さを聞いているとき）。w は、かいてある所まで。 */
function OpenRect({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
  const tail = 34;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} />
      <L a={[x, y]} b={[x, y + h]} />
      {[y, y + h].map((yy) => (
        <g key={yy}>
          <L a={[x, yy]} b={[x + w, yy]} />
          <L a={[x + w + 6, yy]} b={[x + w + tail, yy]} dash="3 6" />
        </g>
      ))}
    </g>
  );
}

/* ===================== e5_parallelogram_01 ===================== */

/** para step1：1cm の方眼に、底辺5・高さ4・ずれ2の平行四辺形。 */
export function E5AParaGrid() {
  const u = 30;
  const x = 100;
  const y = 14;
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={164} label="1センチメートルの方眼にかいた平行四辺形。底辺は5センチメートル、高さは4センチメートル。左右のはしは、ますをななめに横切っている" caption="ななめに切れたますは、どうすればいい？">
      <Grid x={x} y={y} u={u} cols={8} rows={4} />
      <Poly ps={[q(0, 4), q(5, 4), q(7, 0), q(2, 0)]} />
      <T p={[x + 2.5 * u, y + 4 * u + 15]} text="底辺5cm" />
      <Dim a={[x - 14, y]} b={[x - 14, y + 4 * u]} />
      <T p={[x - 22, y + 2 * u]} text="高さ4cm" anchor="end" />
      <T p={[x + 8 * u + 10, y + 12]} text="1ますは" anchor="start" size={12} color={MUTED} />
      <T p={[x + 8 * u + 10, y + 28]} text="1cm²" anchor="start" size={12} color={MUTED} />
    </Frame>
  );
}

/** para step3：底辺8・ななめの辺7・高さ6。ずれは √(7²−6²)。 */
export function E5AParaSlant() {
  const u = 23;
  const x = 82;
  const y = 12;
  const d = Math.sqrt(7 * 7 - 6 * 6);
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={176} label="平行四辺形。底辺は8センチメートル、ななめの辺は7センチメートル、底辺に垂直な高さは6センチメートル" caption="3つの長さは、それぞれどこの長さ？">
      <Poly ps={[q(0, 6), q(8, 6), q(8 + d, 0), q(d, 0)]} />
      <L a={q(d, 0)} b={q(d, 6)} color={RED} width={1.6} dash="5 4" />
      <Right c={q(d, 6)} sx={1} sy={-1} />
      <T p={[x + d * u + 8, y + 3 * u]} text="6cm" anchor="start" />
      <T p={[mid(q(0, 6), q(d, 0))[0] - 10, y + 3 * u - 6]} text="7cm" anchor="end" />
      <T p={[x + 4 * u, y + 6 * u + 16]} text="8cm" />
    </Frame>
  );
}

/** para step5・derivation：底辺5・高さ12・ずれ8。高さは底辺をのばした直線の上。 */
export function E5AParaOut() {
  const u = 13;
  const x = 130;
  const y = 12;
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={192} label="大きくかたむいた細長い平行四辺形。底辺は5センチメートル。底辺を右へのばした点線と、上の辺の右はしから下ろした点線が垂直に交わり、その長さが高さ12センチメートル" caption="底辺の真上に、上の辺がない。面積は？">
      <Poly ps={[q(0, 12), q(5, 12), q(13, 0), q(8, 0)]} />
      <L a={q(5, 12)} b={q(14.5, 12)} color={MUTED} width={1.4} dash="5 4" />
      <L a={q(13, 0)} b={q(13, 12)} color={RED} width={1.6} dash="5 4" />
      <Right c={q(13, 12)} sx={-1} sy={-1} />
      <T p={[x + 13 * u + 9, y + 6 * u]} text="12cm" anchor="start" />
      <T p={[x + 2.5 * u, y + 12 * u + 15]} text="5cm" />
    </Frame>
  );
}

/* ===================== e5_triangle_area_01 ===================== */

/** tri step1：1cm の方眼に、底辺4・高さ6の三角形。 */
export function E5ATriGrid() {
  const u = 25;
  const x = 130;
  const y = 12;
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={196} label="1センチメートルの方眼にかいた三角形。底辺は4センチメートル、高さは6センチメートル。2つの辺が、ますをななめに横切っている" caption="ますの数で数えられない形を、どうする？">
      <Grid x={x} y={y} u={u} cols={8} rows={6} />
      <Poly ps={[q(2, 6), q(6, 6), q(3, 0)]} />
      <T p={[x + 4 * u, y + 6 * u + 15]} text="底辺4cm" />
      <Dim a={[x - 14, y]} b={[x - 14, y + 6 * u]} />
      <T p={[x - 22, y + 3 * u]} text="高さ6cm" anchor="end" />
      <T p={[x + 8 * u + 10, y + 12]} text="1ますは" anchor="start" size={12} color={MUTED} />
      <T p={[x + 8 * u + 10, y + 28]} text="1cm²" anchor="start" size={12} color={MUTED} />
    </Frame>
  );
}

/** tri step4・derivation：底辺10・ななめの辺7・高さ6。ちょう点は底辺の外の真上（√(7²−6²) だけ外）。 */
export function E5ATriOut() {
  const u = 20;
  const x = 66;
  const y = 14;
  const d = Math.sqrt(7 * 7 - 6 * 6);
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={160} label="右へかたむいた三角形。底辺は10センチメートル、右のななめの辺は7センチメートル。底辺を右へのばした点線と、上の角から下ろした点線が垂直に交わり、その長さは6センチメートル" caption="3つの長さは、それぞれどこの長さ？">
      <Poly ps={[q(0, 6), q(10, 6), q(10 + d, 0)]} />
      <L a={q(10, 6)} b={q(10 + d + 1.2, 6)} color={MUTED} width={1.4} dash="5 4" />
      <L a={q(10 + d, 0)} b={q(10 + d, 6)} color={RED} width={1.6} dash="5 4" />
      <Right c={q(10 + d, 6)} sx={-1} sy={-1} />
      <T p={[x + (10 + d) * u + 9, y + 3 * u]} text="6cm" anchor="start" />
      <T p={[mid(q(10, 6), q(10 + d, 0))[0] - 9, y + 3 * u - 10]} text="7cm" anchor="end" />
      <T p={[x + 5 * u, y + 6 * u + 16]} text="10cm" />
    </Frame>
  );
}

/** tri step8：底辺6・高さ5の三角形と、底辺も高さも2倍の三角形。 */
export function E5ATriDouble() {
  const u = 15;
  const base = 164;
  const tri = (x: number, k: number, fill: string) => {
    const top: P = [x + 2 * k * u, base - 5 * k * u];
    return (
      <g>
        <Poly ps={[[x, base], [x + 6 * k * u, base], top]} fill={fill} />
        <L a={top} b={[top[0], base]} color={RED} width={1.4} dash="5 4" />
        <Right c={[top[0], base]} sx={1} sy={-1} s={8} />
      </g>
    );
  };
  return (
    <Frame w={440} h={192} label="左に、底辺6センチメートル、高さ5センチメートルの三角形。右に、底辺も高さもその2倍の三角形" caption="小さい三角形の何こ分に見える？">
      {tri(50, 1, WARM)}
      {tri(210, 2, BLUE_FILL)}
      <T p={[50 + 3 * u, base + 16]} text="6cm" />
      <T p={[50 + 2 * u + 12, base - 1.1 * u]} text="5cm" anchor="start" size={13} />
      <T p={[210 + 6 * u, base + 16]} text="底辺2倍" />
      <T p={[210 + 4 * u + 8, base - 4 * u]} text="高さ2倍" anchor="start" size={13} />
    </Frame>
  );
}

/** tri step10：1辺10の正方形 ABCD と、BE=5・CF=4 の点。 */
export function E5ATriSquare() {
  const u = 17;
  const x = 135;
  const y = 22;
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={222} label="1辺10センチメートルの正方形ABCD。左上がA、左下がB、右下がC、右上がD。下の辺BCの上に、Bから5センチメートルの点E。右の辺CDの上に、Cから4センチメートルの点F。三角形AEFに色がついている" caption="色のついた三角形の、底辺と高さはわかる？">
      <Poly ps={[q(0, 0), q(0, 10), q(10, 10), q(10, 0)]} fill="none" />
      <Poly ps={[q(0, 0), q(5, 10), q(10, 6)]} fill={WARM} />
      <T p={[x - 13, y - 6]} text="A" bold />
      <T p={[x - 13, y + 10 * u + 8]} text="B" bold />
      <T p={[x + 10 * u + 13, y + 10 * u + 8]} text="C" bold />
      <T p={[x + 10 * u + 13, y - 6]} text="D" bold />
      <T p={[x + 5 * u, y + 10 * u + 16]} text="E" bold />
      <T p={[x + 10 * u + 13, y + 6 * u]} text="F" bold />
      <T p={[x - 9, y + 5 * u]} text="10cm" anchor="end" />
      <T p={[x + 2.5 * u, y + 10 * u + 16]} text="5cm" />
      <T p={[x + 10 * u + 9, y + 8 * u]} text="4cm" anchor="start" />
    </Frame>
  );
}

/* ===================== e5_trapezoid_area_01 ===================== */

/** trap step1：1cm の方眼に、上底3・下底5・高さ4の台形。 */
export function E5ATrapGrid() {
  const u = 30;
  const x = 100;
  const y = 28;
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={180} label="1センチメートルの方眼にかいた台形。上底は3センチメートル、下底は5センチメートル、高さは4センチメートル" caption="上と下で長さがちがう。どうすればそろう？">
      <Grid x={x} y={y} u={u} cols={8} rows={4} />
      <Poly ps={[q(1, 4), q(6, 4), q(5, 0), q(2, 0)]} />
      <T p={[x + 3.5 * u, y - 13]} text="上底3cm" />
      <T p={[x + 3.5 * u, y + 4 * u + 15]} text="下底5cm" />
      <Dim a={[x - 14, y]} b={[x - 14, y + 4 * u]} />
      <T p={[x - 22, y + 2 * u]} text="高さ4cm" anchor="end" />
      <T p={[x + 8 * u + 10, y + 12]} text="1ますは" anchor="start" size={12} color={MUTED} />
      <T p={[x + 8 * u + 10, y + 28]} text="1cm²" anchor="start" size={12} color={MUTED} />
    </Frame>
  );
}

/** trap step4：平行な辺がたてに立つ台形。左8・右12・その間10。 */
export function E5ATrapSide() {
  const u = 14;
  const x = 150;
  const y = 12;
  const q = (cx: number, cy: number): P => [x + cx * u, y + cy * u];
  return (
    <Frame w={440} h={190} label="左と右の辺がたてに立っていて、平行な台形。左の辺は8センチメートル、右の辺は12センチメートル。左右の辺に垂直にひいた点線は10センチメートル。上の辺と下の辺は、どちらもななめ" caption="平行な2つの辺は、どれとどれ？">
      <Poly ps={[q(0, 2.5), q(0, 10.5), q(10, 12), q(10, 0)]} />
      <L a={q(0, 6)} b={q(10, 6)} color={RED} width={1.6} dash="5 4" />
      <Right c={q(0, 6)} sx={1} sy={-1} />
      <Right c={q(10, 6)} sx={-1} sy={-1} />
      <T p={[x - 9, y + 6.5 * u]} text="8cm" anchor="end" />
      <T p={[x + 10 * u + 9, y + 6 * u]} text="12cm" anchor="start" />
      <T p={[x + 5 * u, y + 6 * u + 14]} text="10cm" />
    </Frame>
  );
}

/** trap step5・derivation：下底10・高さ6のまま、上底が 4→2→0。3つ目は形をかかない。 */
export function E5ATrapShrink() {
  const u = 11;
  const top = 34;
  const bottom = top + 6 * u;
  const xs = [58, 188, 318];
  return (
    <Frame w={440} h={128} label="下底10センチメートル、高さ6センチメートルの台形が左から順にならぶ。1つ目の上底は4センチメートル、2つ目の上底は2センチメートル。3つ目は上底が0センチメートルで、下底だけがかいてあり、形はかいていない" caption="上底が0cmになると、どんな形になる？">
      <L a={[44, top]} b={[432, top]} color={MUTED} width={1} dash="4 4" />
      {[4, 2].map((t, i) => {
        const s = 3 * u;
        return <Poly key={t} ps={[[xs[i], bottom], [xs[i] + 10 * u, bottom], [xs[i] + s + t * u, top], [xs[i] + s, top]]} />;
      })}
      <L a={[xs[2], bottom]} b={[xs[2] + 10 * u, bottom]} />
      {["上底4cm", "上底2cm", "上底0cm"].map((s, i) => (
        <T key={s} p={[xs[i] + 5 * u, top - 15]} text={s} size={13} />
      ))}
      {xs.map((x) => (
        <T key={x} p={[x + 5 * u, bottom + 15]} text="10cm" size={13} />
      ))}
      <T p={[xs[2] + 5 * u, (top + bottom) / 2]} text="？" size={22} color={BLUE} bold />
      <Dim a={[44, top]} b={[44, bottom]} />
      <T p={[37, (top + bottom) / 2]} text="6cm" anchor="end" size={13} />
    </Frame>
  );
}

/** trap step8：上底6・下底14・高さ5の台形と、高さが同じで横が□の長方形（右はしはとぎれている）。 */
export function E5ATrapMean() {
  const u = 14;
  const y = 30;
  const h = 5 * u;
  const x = 46;
  const x2 = 296;
  return (
    <Frame w={440} h={126} label="左に、上底6センチメートル、下底14センチメートル、高さ5センチメートルの台形。右に、高さが同じ5センチメートルの長方形。長方形の右はしは点線でとぎれていて、横の長さはわからない" caption="広さが同じになる長方形の、右はしはどこ？">
      <Poly ps={[[x, y + h], [x + 14 * u, y + h], [x + 11 * u, y], [x + 5 * u, y]]} />
      <T p={[x + 8 * u, y - 13]} text="6cm" />
      <T p={[x + 7 * u, y + h + 15]} text="14cm" />
      <Dim a={[x - 12, y]} b={[x - 12, y + h]} />
      <T p={[x - 6, y + h / 2 - 8]} text="5cm" anchor="start" size={13} />
      <OpenRect x={x2} y={y} w={70} h={h} fill={BLUE_FILL} />
      <T p={[x2 - 8, y + h / 2]} text="5cm" anchor="end" size={13} />
      <T p={[x2 + 50, y + h + 15]} text="横 □cm" color={BLUE} bold />
    </Frame>
  );
}

/* ===================== e5_prism_01 ===================== */

/** prism step1：立てた三角柱。見える面だけをかき、見えない辺はかかない。 */
export function E5APrismTri() {
  const a: P = [160, 44];
  const b: P = [282, 34];
  const c: P = [232, 74];
  const h = 104;
  const dn = (p: P): P => [p[0], p[1] + h];
  return (
    <Frame w={440} h={190} label="立てて置いた三角柱。上に三角形の面、手前に長方形の面が2つ見えている。後ろの面と下の面は見えない" caption="見えていない所には、どんな面がある？">
      <Poly ps={[a, c, dn(c), dn(a)]} fill={WARM} />
      <Poly ps={[c, b, dn(b), dn(c)]} fill={SAND} />
      <Poly ps={[a, b, c]} fill={BLUE_FILL} />
    </Frame>
  );
}

/** prism step4：横にたおした三角柱。手前の直角三角形は3・4・5、おくへの辺は12（どれも同じ縮尺）。 */
export function E5APrismLying() {
  const u = 22;
  const deg = 20;
  const o: P = [62, 172];
  const v: P = [12 * u * Math.cos((deg * Math.PI) / 180), -12 * u * Math.sin((deg * Math.PI) / 180)];
  const mv = (p: P): P => [p[0] + v[0], p[1] + v[1]];
  const right: P = [o[0] + 4 * u, o[1]];
  const top: P = [o[0], o[1] - 3 * u];
  return (
    <Frame w={440} h={198} label="横にたおして、長方形の面を下にして置いた三角柱。手前に、3センチメートル、4センチメートル、5センチメートルの辺でできた直角三角形の面。そこからおくへのびる辺は12センチメートル。見えない辺は点線" caption="底面と高さは、それぞれどこ？">
      <Poly ps={[top, right, mv(right), mv(top)]} fill={SAND} />
      <Poly ps={[o, right, top]} fill={WARM} />
      <L a={o} b={mv(o)} color={MUTED} width={1.4} dash="5 4" />
      <L a={mv(o)} b={mv(right)} color={MUTED} width={1.4} dash="5 4" />
      <L a={mv(o)} b={mv(top)} color={MUTED} width={1.4} dash="5 4" />
      <Right c={o} sx={1} sy={-1} />
      <T p={[o[0] - 8, o[1] - 1.5 * u]} text="3cm" anchor="end" />
      <T p={[o[0] + 2 * u, o[1] + 15]} text="4cm" />
      <T p={[mid(top, right)[0] + 6, mid(top, right)[1] - 10]} text="5cm" anchor="start" size={13} />
      <T p={[mid(right, mv(right))[0] + 10, mid(right, mv(right))[1] + 14]} text="12cm" anchor="start" />
    </Frame>
  );
}

/** prism step6・derivation：直径6の円柱と、切り開いた側面（右はしはとぎれている）。 */
export function E5APrismUnroll() {
  const u = 17;
  const rx = 3 * u;
  const ry = 14;
  const cx = 106;
  const y = 40;
  const h = 96;
  const x2 = 236;
  return (
    <Frame w={440} h={170} label="左に、底面の直径が6センチメートルの円柱。側面に、上から下まで切る点線がある。右に、切り開いた側面。左はしと上下の辺だけがかいてあり、右はしは点線でとぎれていて、横の長さはわからない" caption="切り開いた面の横の長さは、円柱のどこの長さ？">
      <path d={`M ${cx - rx} ${y} v ${h} a ${rx} ${ry} 0 0 0 ${2 * rx} 0 v ${-h} a ${rx} ${ry} 0 0 1 ${-2 * rx} 0`} fill={BLUE_FILL} stroke={INK} strokeWidth="2" />
      <ellipse cx={cx} cy={y} rx={rx} ry={ry} fill={SAND} stroke={INK} strokeWidth="2" />
      <Dim a={[cx - rx, y - 24]} b={[cx + rx, y - 24]} />
      <T p={[cx, y - 33]} text="6cm" size={13} />
      <L a={[cx, y + ry]} b={[cx, y + ry + h]} color={RED} width={1.8} dash="6 4" />
      <T p={[cx + 7, y + h / 2 + 12]} text="切る" anchor="start" size={12} color={RED} />
      <path d="M 176 90 h 34 m -8 -6 l 8 6 l -8 6" fill="none" stroke={MUTED} strokeWidth="2" />
      <OpenRect x={x2} y={y} w={120} h={h} fill={BLUE_FILL} />
      <T p={[x2 + 76, y + h + 17]} text="横 □cm" color={BLUE} bold />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E5A_FIGURES: Record<string, () => ReactElement> = {
  "<<E5A_PARA_GRID>>": E5AParaGrid,
  "<<E5A_PARA_SLANT>>": E5AParaSlant,
  "<<E5A_PARA_OUT>>": E5AParaOut,
  "<<E5A_TRI_GRID>>": E5ATriGrid,
  "<<E5A_TRI_OUT>>": E5ATriOut,
  "<<E5A_TRI_DOUBLE>>": E5ATriDouble,
  "<<E5A_TRI_SQUARE>>": E5ATriSquare,
  "<<E5A_TRAP_GRID>>": E5ATrapGrid,
  "<<E5A_TRAP_SIDE>>": E5ATrapSide,
  "<<E5A_TRAP_SHRINK>>": E5ATrapShrink,
  "<<E5A_TRAP_MEAN>>": E5ATrapMean,
  "<<E5A_PRISM_TRI>>": E5APrismTri,
  "<<E5A_PRISM_LYING>>": E5APrismLying,
  "<<E5A_PRISM_UNROLL>>": E5APrismUnroll,
};
