/**
 * 小学校算数 5年「直方体の体積／多角形の角／合同な図形／円周／正多角形」の図（背骨 docs/elementary_geometry_design.md 系列10〜14）。
 *
 * step1・質的変化 step と、図がないと問題が読めない「条件図」にだけ置く。答えの数・答えの線・答えの印は書かない。
 * 座標は計算で出す（角度は三角関数、長さの比は問題文の cm・m のとおり）。目分量で置かない。
 * 立体は見取図：たての長さは、ななめ 45°・半分の長さでかく（どの図も同じかき方）。
 * 誤った考えを問題文に書く step では、図でも誤りの場所を言わない。
 * 角・直角・長さの印は、問題文が与えたものだけ。キャプションは 5年までの漢字で、問いの形で終える。
 * SVG の中ではふりがなが描けないので、6年以上の字は使わない（頂点は「ちょう点」）。aria-label は読み上げ用のプレーンな日本語。
 *
 * 合同の step1 は既存の <<CONGRUENCE_STEP1>>、derivation は既存の <<CUBOID>>・<<CONGRUENCE_STEP7>> も使う（Math.tsx）。
 * Math.tsx の MathBody は E5G_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const SAND = "color-mix(in oklch, var(--accent-warm) 22%, transparent)";
const WARM = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 24%, transparent)";

type P = [number, number];

const rad = (deg: number) => (deg * Math.PI) / 180;
/** SVG に書く数は小数第2位まで。 */
const r2 = (v: number) => Math.round(v * 100) / 100;
const pts = (ps: P[]) => ps.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" ");
/** 点 p から、水平右向きを 0°・左回りを正とした向き deg へ d だけ進んだ点。 */
const go = (p: P, deg: number, d: number): P => [p[0] + d * Math.cos(rad(deg)), p[1] - d * Math.sin(rad(deg))];
/** 点 a から見た点 b の向き（度）。 */
const dir = (a: P, b: P) => (Math.atan2(a[1] - b[1], b[0] - a[0]) * 180) / Math.PI;
/** 中心 c・半径 r の円に入る正 n 角形のちょう点（はじめの向き start から左回り）。 */
const ring = (c: P, r: number, n: number, start: number): P[] => Array.from({ length: n }, (_, k) => go(c, start + (360 * k) / n, r));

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

function Poly({ ps, fill = "none", stroke = INK, width = 2, dash }: { ps: P[]; fill?: string; stroke?: string; width?: number; dash?: string }) {
  return <polygon points={pts(ps)} fill={fill} stroke={stroke} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" />;
}

/** 角の印（点 c、向き from から to まで左回り。180° より小さい角）。 */
function Arc({ c, r, from, to, color }: { c: P; r: number; from: number; to: number; color: string }) {
  const [x1, y1] = go(c, from, r);
  const [x2, y2] = go(c, to, r);
  return <path d={`M ${r2(x1)} ${r2(y1)} A ${r} ${r} 0 0 0 ${r2(x2)} ${r2(y2)}`} fill="none" stroke={color} strokeWidth="2" />;
}

/** 直角の印（点 c から向き deg と deg+90 の側）。 */
function Square({ c, deg, s = 11 }: { c: P; deg: number; s?: number }) {
  const a = go(c, deg, s);
  const b = go(a, deg + 90, s);
  const d = go(c, deg + 90, s);
  return <polyline points={pts([a, b, d])} fill="none" stroke={BLUE} strokeWidth="1.6" />;
}

/** 見取図の写し方：横 x・たて（おく）y・高さ z（cm）を、手前の左下 o・1cm＝u で平面へ。 */
const solid = (o: P, u: number) => (x: number, y: number, z: number): P => {
  const k = 0.5 * u * Math.SQRT1_2;
  return [o[0] + x * u + y * k, o[1] - z * u - y * k];
};

/** 直方体の見取図（見える辺は実線、見えない辺は点線）。 */
function Box({ o, u, w, d, h }: { o: P; u: number; w: number; d: number; h: number }) {
  const q = solid(o, u);
  return (
    <g>
      <Poly ps={[q(0, 0, 0), q(w, 0, 0), q(w, 0, h), q(0, 0, h)]} fill={SAND} />
      <Poly ps={[q(0, 0, h), q(w, 0, h), q(w, d, h), q(0, d, h)]} fill={SAND} />
      <Poly ps={[q(w, 0, 0), q(w, d, 0), q(w, d, h), q(w, 0, h)]} fill={WARM} />
      {[q(0, 0, 0), q(w, d, 0), q(0, d, h)].map((e, k) => (
        <L key={k} a={q(0, d, 0)} b={e} color={MUTED} width={1.2} dash="4 4" />
      ))}
    </g>
  );
}

/* ===================== e5_volume_01 ===================== */

/** volume step1：たて2・横3・高さ4の直方体と、手前の左下のかどに置いた1cm³の立方体1つ。 */
export function E5GVolBox() {
  const u = 38;
  const o: P = [130, 184];
  const q = solid(o, u);
  const [w, d, h] = [3, 2, 4];
  return (
    <Frame w={440} h={206} label="たて2センチ、横3センチ、高さ4センチの直方体の見取図。手前の左下のかどに、1辺が1センチの立方体が1つだけ置いてある" caption="この小さい立方体は、箱の中にどうならぶ？">
      <Box o={o} u={u} w={w} d={d} h={h} />
      <Poly ps={[q(0, 0, 0), q(1, 0, 0), q(1, 0, 1), q(0, 0, 1)]} fill={BLUE_FILL} stroke={BLUE} width={1.6} />
      <Poly ps={[q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)]} fill={BLUE_FILL} stroke={BLUE} width={1.6} />
      <Poly ps={[q(1, 0, 0), q(1, 1, 0), q(1, 1, 1), q(1, 0, 1)]} fill={BLUE_FILL} stroke={BLUE} width={1.6} />
      <T p={[o[0] - 12, o[1] - u / 2]} text="1cm³" anchor="end" color={BLUE} bold />
      <T p={[o[0] + (w * u) / 2, o[1] + 13]} text="横 3cm" />
      <T p={[q(w, d / 2, 0)[0] + 12, q(w, d / 2, 0)[1] + 8]} text="たて 2cm" anchor="start" />
      <T p={[q(w, d, h / 2)[0] + 10, q(w, d, h / 2)[1]]} text="高さ 4cm" anchor="start" />
    </Frame>
  );
}

/** volume step5：ア たて2・横5・高さ8 と、イ 1辺5の立方体（同じ縮尺）。 */
export function E5GVolTwo() {
  const u = 17;
  const base = 168;
  const oa: P = [70, base];
  const ob: P = [262, base];
  const qa = solid(oa, u);
  const qb = solid(ob, u);
  return (
    <Frame w={440} h={190} label="2つの立体の見取図。アは、たて2センチ、横5センチ、高さ8センチの直方体。イは、1辺が5センチの立方体" caption="中に入る1cm³の立方体の数も、同じになる？">
      <Box o={oa} u={u} w={5} d={2} h={8} />
      <Box o={ob} u={u} w={5} d={5} h={5} />
      <T p={[oa[0] + 2.5 * u, base - 4 * u]} text="ア" bold size={17} />
      <T p={[ob[0] + 2.5 * u, base - 2.5 * u]} text="イ" bold size={17} />
      <T p={[oa[0] + 2.5 * u, base + 13]} text="5cm" />
      <T p={[qa(5, 1, 0)[0] + 10, qa(5, 1, 0)[1] + 8]} text="2cm" anchor="start" />
      <T p={[oa[0] - 8, base - 4 * u]} text="8cm" anchor="end" />
      <T p={[ob[0] + 2.5 * u, base + 13]} text="5cm" />
      <T p={[qb(5, 2.5, 0)[0] + 10, qb(5, 2.5, 0)[1] + 8]} text="5cm" anchor="start" />
      <T p={[ob[0] - 8, base - 2.5 * u]} text="5cm" anchor="end" />
    </Frame>
  );
}

/** volume step6：たて6・横10・高さ5の直方体の右上から、たて6・横4・高さ3を切り取った立体。 */
export function E5GVolNotch() {
  const u = 23;
  const o: P = [76, 180];
  const q = solid(o, u);
  const front: P[] = [q(0, 0, 0), q(10, 0, 0), q(10, 0, 2), q(6, 0, 2), q(6, 0, 5), q(0, 0, 5)];
  return (
    <Frame w={440} h={204} label="たて6センチ、横10センチ、高さ5センチの直方体の右上から、たて6センチ、横4センチ、高さ3センチの直方体を切り取った立体の見取図。切り取ったところは点線でかいてある" caption="知っている形だけで、この立体を言い表せる？">
      <Poly ps={front} fill={SAND} />
      <Poly ps={[q(0, 0, 5), q(6, 0, 5), q(6, 6, 5), q(0, 6, 5)]} fill={SAND} />
      <Poly ps={[q(6, 0, 2), q(6, 0, 5), q(6, 6, 5), q(6, 6, 2)]} fill={WARM} />
      <Poly ps={[q(6, 0, 2), q(10, 0, 2), q(10, 6, 2), q(6, 6, 2)]} fill={SAND} />
      <Poly ps={[q(10, 0, 0), q(10, 6, 0), q(10, 6, 2), q(10, 0, 2)]} fill={WARM} />
      {(
        [
          [q(6, 0, 5), q(10, 0, 5)],
          [q(10, 0, 5), q(10, 0, 2)],
          [q(10, 0, 5), q(10, 6, 5)],
          [q(6, 6, 5), q(10, 6, 5)],
          [q(10, 6, 5), q(10, 6, 2)],
        ] as [P, P][]
      ).map(([a, b], k) => (
        <L key={k} a={a} b={b} color={RED} width={1.4} dash="5 4" />
      ))}
      <T p={[o[0] + 5 * u, o[1] + 14]} text="10cm" />
      <T p={[o[0] - 8, o[1] - 2.5 * u]} text="5cm" anchor="end" />
      <T p={[q(10, 3, 0)[0] + 10, q(10, 3, 0)[1] + 8]} text="6cm" anchor="start" />
      <T p={[q(8, 6, 5)[0], q(8, 6, 5)[1] - 11]} text="4cm" color={RED} />
      <T p={[q(10, 6, 3.5)[0] + 9, q(10, 6, 3.5)[1]]} text="3cm" anchor="start" color={RED} />
    </Frame>
  );
}

/** volume step8：1辺1mの立方体と、手前の左下のかどの1辺1cmの立方体（長さの比 100：1 のまま）。 */
export function E5GVolMeter() {
  const u = 116; // 1m
  const o: P = [140, 172];
  const s = u / 100;
  return (
    <Frame w={440} h={194} label="1辺が1メートルの立方体の見取図。手前の左下のかどに、1辺が1センチの立方体が、とても小さい点のように置いてある" caption="小さい立方体は、どの向きに、何こずつならぶ？">
      <Box o={o} u={u} w={1} d={1} h={1} />
      <rect x={o[0]} y={o[1] - s} width={s} height={s} fill={RED} stroke={RED} strokeWidth="0.8" />
      <L a={[96, 140]} b={[o[0] - 4, o[1] - 4]} color={RED} width={1.2} />
      <T p={[92, 126]} text="1cm³の立方体" color={RED} size={13} />
      <T p={[o[0] + u / 2, o[1] + 14]} text="1m" />
      <T p={[solid(o, u)(1, 0.5, 0)[0] + 10, solid(o, u)(1, 0.5, 0)[1] + 8]} text="1m" anchor="start" />
      <T p={[solid(o, u)(1, 1, 0.5)[0] + 10, solid(o, u)(1, 1, 0.5)[1]]} text="1m" anchor="start" />
    </Frame>
  );
}

/* ===================== e5_polygon_angle_01 ===================== */

/** angle step1：対角線で切った長方形。 */
export function E5GAngRect() {
  const [x0, y0, w, h] = [120, 18, 200, 118];
  const A: P = [x0, y0 + h];
  const B: P = [x0 + w, y0 + h];
  const C: P = [x0 + w, y0];
  const D: P = [x0, y0];
  return (
    <Frame w={440} h={150} label="長方形が、対角線で2つの三角形に切ってある。長方形の4つの角には、直角の印がある" caption="長方形の4つの角は、切ったあと、どこにある？">
      <Poly ps={[A, B, C]} fill={BLUE_FILL} />
      <Poly ps={[A, C, D]} fill={SAND} />
      <Square c={A} deg={0} />
      <Square c={B} deg={90} />
      <Square c={C} deg={180} />
      <Square c={D} deg={270} />
    </Frame>
  );
}

/** angle step3：40°・65°の三角形と、のばした辺の外側の角（印だけ）。 */
export function E5GAngOutside() {
  const A: P = [70, 142];
  const base = 180;
  // 左下 40°、上 65°。のこりの角は計算で出る（図には書かない）
  const rest = 180 - 40 - 65;
  const side = (base * Math.sin(rad(rest))) / Math.sin(rad(65));
  const B: P = [A[0] + base, A[1]];
  const C = go(A, 40, side);
  const out = dir(B, C);
  return (
    <Frame w={440} h={172} label="三角形の左下の角が40度、上の角が65度。下の辺を右へまっすぐのばしてあり、右下のちょう点の外側にできる角に、はてなの印がある" caption="はてなの角は、三角形のどの角と、つながっている？">
      <Poly ps={[A, B, C]} fill={SAND} />
      <L a={B} b={[B[0] + 110, B[1]]} />
      <Arc c={A} r={28} from={0} to={40} color={BLUE} />
      <T p={go(A, 20, 48)} text="40°" />
      <Arc c={C} r={24} from={dir(C, A)} to={dir(C, B)} color={BLUE} />
      <T p={go(C, (dir(C, A) + dir(C, B)) / 2, 42)} text="65°" />
      <Arc c={B} r={24} from={0} to={out} color={RED} />
      <T p={go(B, out / 2, 40)} text="？" bold color={RED} size={16} />
    </Frame>
  );
}

/** angle step4・derivation：どの辺も平行でない四角形と、4つの角の印。 */
export function E5GAngQuad() {
  const q: P[] = [[110, 146], [318, 132], [282, 30], [164, 18]];
  return (
    <Frame w={440} h={164} label="向かい合う辺が平行でない四角形。4つの角に印がある" caption="角をはからなくても、4つの角の和は言える？">
      <Poly ps={q} fill={SAND} />
      {q.map((c, k) => {
        const from = dir(c, q[(k + 1) % 4]);
        const to = dir(c, q[(k + 3) % 4]);
        return <Arc key={k} c={c} r={22} from={from} to={to} color={BLUE} />;
      })}
    </Frame>
  );
}

/** angle step7：六角形の中の点と、6つのちょう点を結んだ図。 */
export function E5GAngCenter() {
  const q: P[] = [[96, 96], [150, 166], [274, 172], [342, 108], [296, 26], [166, 18]];
  const m: P = [212, 100];
  return (
    <Frame w={440} h={184} label="六角形の中に点が1つあり、その点と6つのちょう点が直線で結ばれている。六角形は6つの三角形に分かれている" caption="この分け方から、六角形の角の和をどう求める？">
      <Poly ps={q} fill={SAND} />
      {q.map((c, k) => (
        <L key={k} a={m} b={c} color={BLUE} width={1.6} />
      ))}
      <circle cx={m[0]} cy={m[1]} r={4} fill={RED} />
    </Frame>
  );
}

/* ===================== e5_congruent_figures_01 ===================== */

/** 3つの辺 a（底）・b（左）・c（右）の三角形。重心を center に置き、うら返してから deg だけ左へ回す。 */
function triangle(a: number, b: number, c: number, center: P, deg: number, flip = false): P[] {
  const x = (a * a + b * b - c * c) / (2 * a);
  const y = Math.sqrt(b * b - x * x);
  const raw: P[] = [[0, 0], [a, 0], [x, y]];
  const g: P = [(a + x) / 3, y / 3];
  return raw.map(([px, py]) => {
    const u = (px - g[0]) * (flip ? -1 : 1);
    const v = py - g[1];
    const [co, si] = [Math.cos(rad(deg)), Math.sin(rad(deg))];
    return [center[0] + u * co - v * si, center[1] - (u * si + v * co)];
  });
}

/** 三角形「き」の右の辺：80 と 50 の辺の間の角を、もとの角より 17° 大きくしたとき。 */
const WIDE = (() => {
  const base = (Math.acos((80 * 80 + 50 * 50 - 72 * 72) / (2 * 80 * 50)) * 180) / Math.PI;
  return Math.sqrt(80 * 80 + 50 * 50 - 2 * 80 * 50 * Math.cos(rad(base + 17)));
})();

/** あ と、い〜き の三角形。k＝大きさの倍、c＝右の辺。 */
export const CON_PICK_SHAPES: { n: string; at: P; deg: number; k?: number; flip?: boolean; c?: number }[] = [
  { n: "あ", at: [62, 58], deg: 0 },
  { n: "い", at: [178, 58], deg: 130 },
  { n: "う", at: [290, 60], deg: 0, k: 0.75 },
  { n: "え", at: [402, 58], deg: 20, flip: true },
  { n: "お", at: [74, 166], deg: 190, k: 1.25 },
  { n: "か", at: [226, 164], deg: 0 },
  { n: "き", at: [372, 166], deg: 0, c: WIDE },
];

/** congruent step3：あ と、い〜き。 */
export function E5GConPick() {
  return (
    <Frame w={460} h={214} label="7つの三角形。左上の、あ、がもとの三角形。い、う、え、お、か、き、の6つは、置き方や大きさや形が、あ、とくらべられるようにならんでいる" caption="紙に写して切りぬいた あ は、どれにぴったり重なる？">
      {CON_PICK_SHAPES.map((s) => {
        const k = s.k ?? 1;
        const ps = triangle(80 * k, 50 * k, (s.c ?? 72) * k, s.at, s.deg, s.flip);
        return (
          <g key={s.n}>
            <Poly ps={ps} fill={s.n === "あ" ? BLUE_FILL : SAND} />
            <T p={s.at} text={s.n} bold />
          </g>
        );
      })}
    </Frame>
  );
}

/** congruent step7：1つの辺と、その両はしの角まで写した、とちゅうの図（2本の線は、まだ出会っていない）。 */
export function E5GConHalf() {
  const u = 26;
  const [a, b, c] = [6, 5, 4.4]; // 底・左・右の辺
  const at = (x: number): P => [x, 154];
  const L0 = at(44);
  const R0 = at(44 + a * u);
  const degL = (Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180) / Math.PI;
  const degR = 180 - (Math.acos((a * a + c * c - b * b) / (2 * a * c)) * 180) / Math.PI;
  const top = go(L0, degL, b * u);
  const dx = 212;
  const L1: P = [L0[0] + dx, L0[1]];
  const R1: P = [R0[0] + dx, R0[1]];
  return (
    <Frame w={440} h={176} label="左に、もとの三角形。右に、かいているとちゅうの図。下の辺と、その両はしの角だけが写してあり、両はしから出た2本の線は、まだとちゅうで止まっている" caption="このあと、3つ目のちょう点は、どこに決まる？">
      <Poly ps={[L0, R0, top]} fill={SAND} />
      <T p={[(L0[0] + R0[0]) / 2, 168]} text="もとの三角形" size={13} />
      <L a={L1} b={R1} color={RED} width={2.6} />
      <L a={L1} b={go(L1, degL, b * u * 0.62)} />
      <L a={R1} b={go(R1, degR, c * u * 0.62)} />
      {([[L0, R0], [L1, R1]] as [P, P][]).map(([l, r], k) => (
        <g key={k}>
          <Arc c={l} r={20} from={0} to={degL} color={BLUE} />
          <Arc c={r} r={20} from={degR} to={180} color={BLUE} />
          <Arc c={r} r={25} from={degR} to={180} color={BLUE} />
        </g>
      ))}
      <T p={[(L1[0] + R1[0]) / 2, 168]} text="かいているとちゅう" size={13} />
    </Frame>
  );
}

/* ===================== e5_circumference_01 ===================== */

/** circumference step1：直径10cmの円と、まわりにまいたひもをのばした線（円周と同じ長さ）、直径と同じ長さの線。 */
export function E5GCirRoll() {
  const d = 72;
  const c: P = [70, 62];
  const x0 = 172;
  return (
    <Frame w={440} h={122} label="左に、直径10センチの円。まわりにひもがまいてある。右に、そのひもをまっすぐのばした線と、直径と同じ長さの線が、左はしをそろえてならんでいる" caption="ひもの長さは、直径の何こ分くらい？">
      <circle cx={c[0]} cy={c[1]} r={d / 2} fill={SAND} stroke={RED} strokeWidth="2.6" />
      <L a={[c[0] - d / 2, c[1]]} b={[c[0] + d / 2, c[1]]} color={BLUE} width={2.4} />
      <circle cx={c[0]} cy={c[1]} r={2.6} fill={INK} />
      <T p={[c[0], c[1] - 13]} text="10cm" size={13} />
      <L a={[x0, 48]} b={[x0 + Math.PI * d, 48]} color={RED} width={2.6} />
      <T p={[x0, 32]} text="まわりのひもをのばした長さ" anchor="start" size={13} />
      <L a={[x0, 82]} b={[x0 + d, 82]} color={BLUE} width={2.4} />
      <T p={[x0 + d + 10, 82]} text="直径の長さ" anchor="start" size={13} />
    </Frame>
  );
}

/** circumference step5・derivation：円と、内側の正六角形（中心とちょう点を結ぶ）と、外側の正方形。 */
export function E5GCirSandwich() {
  const r = 84;
  const c: P = [220, 96];
  const hex = ring(c, r, 6, 0);
  return (
    <Frame w={440} h={190} label="円の中に正六角形がぴったり入り、円の外側に正方形がぴったりついている。円の中心と正六角形のちょう点が、点線で結ばれている。円の直径に、直径と書いてある" caption="まっすぐな線だけの形とくらべると、円周は直径の何倍くらい？">
      <Poly ps={[[c[0] - r, c[1] - r], [c[0] + r, c[1] - r], [c[0] + r, c[1] + r], [c[0] - r, c[1] + r]]} />
      <circle cx={c[0]} cy={c[1]} r={r} fill={SAND} stroke={RED} strokeWidth="2.4" />
      <Poly ps={hex} fill={BLUE_FILL} stroke={BLUE} />
      {[1, 2].map((k) => (
        <L key={k} a={hex[k]} b={hex[k + 3]} color={BLUE} width={1.2} dash="4 4" />
      ))}
      <L a={hex[3]} b={hex[0]} width={1.6} />
      <circle cx={c[0]} cy={c[1]} r={3} fill={INK} />
      <T p={[c[0], c[1] + 14]} text="直径" size={13} />
    </Frame>
  );
}

/** circumference step6：直径10mの円と、直径を2mのばした円（中心は同じ。長さの比は 10：12）。 */
export function E5GCirGap() {
  const u = 14.8; // 1m あたり
  const c: P = [170, 100];
  const inner = (10 / 2) * u;
  const outer = ((10 + 2) / 2) * u;
  return (
    <Frame w={440} h={200} label="中心が同じ2つの円。小さい円の直径は10メートル。大きい円は、直径を2メートルのばした円" caption="直径を2mのばすと、円周はどれだけ長くなる？">
      <circle cx={c[0]} cy={c[1]} r={outer} fill={BLUE_FILL} stroke={BLUE} strokeWidth="2.4" />
      <circle cx={c[0]} cy={c[1]} r={inner} fill="var(--background)" stroke={RED} strokeWidth="2.4" />
      <L a={[c[0] - inner, c[1]]} b={[c[0] + inner, c[1]]} width={1.6} />
      <circle cx={c[0]} cy={c[1]} r={3} fill={INK} />
      <T p={[c[0], c[1] - 14]} text="直径10m" />
      <L a={[c[0] + outer + 2, c[1] - 36]} b={[288, 64]} color={BLUE} width={1} />
      <T p={[292, 58]} text="直径を2mのばした円" anchor="start" size={13} color={BLUE} />
    </Frame>
  );
}

/* ===================== e5_regular_polygon_01 ===================== */

/** regular step1・derivation：円の中心のまわりを8等分する半径と、円周の8つの点を結んだ形。 */
export function E5GRegCenter() {
  const c: P = [220, 92];
  const r = 82;
  const ps = ring(c, r, 8, 0);
  return (
    <Frame w={440} h={184} label="円の中心から、8本の半径が同じ角ずつあいて出ている。円周の8つの点が、となりどうし直線で結ばれている。中心の1つの角に、はてなの印がある" caption="中心のまわりを、同じ角8つに分けると、1つは何度？">
      <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={MUTED} strokeWidth="1.4" />
      <Poly ps={ps} fill={SAND} />
      {ps.map((q, k) => (
        <L key={k} a={c} b={q} color={BLUE} width={1.5} />
      ))}
      <Arc c={c} r={22} from={0} to={45} color={RED} />
      <T p={go(c, 22.5, 36)} text="？" bold color={RED} />
      <circle cx={c[0]} cy={c[1]} r={3} fill={INK} />
    </Frame>
  );
}

/** regular step4：半径7cmの円の中の正六角形。1つの三角形に色。 */
export function E5GRegHex() {
  const c: P = [220, 92];
  const r = 82;
  const ps = ring(c, r, 6, 0);
  return (
    <Frame w={440} h={184} label="半径7センチの円の中に、正六角形がぴったり入っている。中心と6つのちょう点が結ばれ、上の三角形に色がついている。色のついた三角形の2つの辺は半径で、7センチ" caption="色をつけた三角形は、どんな三角形？">
      <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={MUTED} strokeWidth="1.4" />
      <Poly ps={ps} fill={SAND} />
      <Poly ps={[c, ps[1], ps[2]]} fill={BLUE_FILL} />
      {[0, 3, 4, 5].map((k) => (
        <L key={k} a={c} b={ps[k]} color={BLUE} width={1.3} dash="4 4" />
      ))}
      <T p={[c[0] + 42, c[1] - 30]} text="7cm" size={13} />
      <T p={[c[0] - 42, c[1] - 30]} text="7cm" size={13} />
      <circle cx={c[0]} cy={c[1]} r={3} fill={INK} />
    </Frame>
  );
}

/** regular step7：5つの図形（印なし）。 */
export function E5GRegPick() {
  const s = 56; // ひし形・正三角形・正方形の1辺
  const rh = 62; // ひし形のとがったほうの角
  const y = 60;
  const penta = ring([398, y + 4], 34, 5, 90);
  const tri = ring([224, y + 10], s / Math.sqrt(3), 3, 90);
  const p0: P = [16, y + (s * Math.sin(rad(rh))) / 2];
  const shapes: { n: string; name: string; ps: P[]; x: number }[] = [
    { n: "ア", name: "ひし形", ps: [p0, go(p0, 0, s), go(go(p0, 0, s), rh, s), go(p0, rh, s)], x: 57 },
    { n: "イ", name: "長方形", ps: [[110, y - 20], [176, y - 20], [176, y + 20], [110, y + 20]], x: 143 },
    { n: "ウ", name: "正三角形", ps: tri, x: 224 },
    { n: "エ", name: "正方形", ps: [[282, y - s / 2], [282 + s, y - s / 2], [282 + s, y + s / 2], [282, y + s / 2]], x: 310 },
    { n: "オ", name: "五角形", ps: penta, x: 398 },
  ];
  return (
    <Frame w={450} h={130} label="5つの図形。ア、ひし形。イ、長方形。ウ、正三角形。エ、正方形。オ、辺も角もみな等しい五角形" caption="辺の長さと角の大きさを、両方くらべると？">
      {shapes.map((q) => (
        <g key={q.n}>
          <Poly ps={q.ps} fill={SAND} />
          <T p={[q.x, y + 1]} text={q.n} bold />
          <T p={[q.x, 112]} text={q.name} size={13} />
        </g>
      ))}
    </Frame>
  );
}

/** マーカー → 部品（Math.tsx の MathBody が引く） */
export const E5G_FIGURES: Record<string, () => ReactElement> = {
  "<<E5G_VOL_BOX>>": E5GVolBox,
  "<<E5G_VOL_TWO>>": E5GVolTwo,
  "<<E5G_VOL_NOTCH>>": E5GVolNotch,
  "<<E5G_VOL_METER>>": E5GVolMeter,
  "<<E5G_ANG_RECT>>": E5GAngRect,
  "<<E5G_ANG_OUTSIDE>>": E5GAngOutside,
  "<<E5G_ANG_QUAD>>": E5GAngQuad,
  "<<E5G_ANG_CENTER>>": E5GAngCenter,
  "<<E5G_CON_PICK>>": E5GConPick,
  "<<E5G_CON_HALF>>": E5GConHalf,
  "<<E5G_CIR_ROLL>>": E5GCirRoll,
  "<<E5G_CIR_SANDWICH>>": E5GCirSandwich,
  "<<E5G_CIR_GAP>>": E5GCirGap,
  "<<E5G_REG_CENTER>>": E5GRegCenter,
  "<<E5G_REG_HEX>>": E5GRegHex,
  "<<E5G_REG_PICK>>": E5GRegPick,
};
