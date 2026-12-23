/**
 * 中学幾何の「前題を見なくても読める」ための図（2026-12-23・岩井の歩行から）。
 * 幾何の図は足場ではなく問題文の一部なので、図のなかった step にも用意する。
 * 前題の条件を引きつぐ step ＝最初から出す。ほか＝ LearnerStep.figureFolded で「図を見る」ボタンの中に置く。
 *
 * 書いてよいのは問題で与えた条件だけ。求める値は「?」のまま。解き方で見つける事実（等しい長さ・行き先など）も書かない。
 * 座標はすべて問題の値から計算する。Math.tsx は MG_STEP_FIGURES[marker] を引く。
 */

import type { ReactElement, ReactNode } from "react";

type Pt = [number, number];

const INK = "var(--foreground)";
const ACC = "var(--accent)";
const MUTED = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";

const rad = (a: number) => (a * Math.PI) / 180;
/** 中心 c から角 a（度・反時計回り）の向きに r だけ進んだ点。 */
const pol = (c: Pt, r: number, a: number): Pt => [c[0] + r * Math.cos(rad(a)), c[1] - r * Math.sin(rad(a))];
/** 点 p から直線 ab に下ろした垂線の足。 */
function foot(p: Pt, a: Pt, b: Pt): Pt {
  const d: Pt = [b[0] - a[0], b[1] - a[1]];
  const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
  return [a[0] + t * d[0], a[1] + t * d[1]];
}
const unit = (a: Pt, b: Pt): Pt => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
};

function Fig({ h, label, caption, children }: { h: number; label: string; caption: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 360 ${h}`} className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label={label}>
      {children}
      <text x={180} y={h - 8} fontSize="12" fill={MUTED} textAnchor="middle">{caption}</text>
    </svg>
  );
}
function L({ a, b, c = INK, w = 1.5, dash }: { a: Pt; b: Pt; c?: string; w?: number; dash?: string }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeDasharray={dash} />;
}
function T({ p, s, c = INK, size = 14, bold = false, anchor = "middle", it = false }: { p: Pt; s: string; c?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end"; it?: boolean }) {
  return (
    <text x={p[0]} y={p[1]} fontSize={size} fill={c} textAnchor={anchor} fontWeight={bold ? 700 : 400} fontStyle={it ? "italic" : "normal"}>{s}</text>
  );
}
const Q = ({ p, s = "?" }: { p: Pt; s?: string }) => <T p={p} s={s} c={ACC} size={16} bold />;
const Dot = ({ p, c = INK }: { p: Pt; c?: string }) => <circle cx={p[0]} cy={p[1]} r="3.2" fill={c} />;
/** 角 a1→a2（反時計回り）の弧。 */
function Arc({ o, r, a1, a2, c = INK, w = 1.3 }: { o: Pt; r: number; a1: number; a2: number; c?: string; w?: number }) {
  const s = pol(o, r, a1);
  const e = pol(o, r, a2);
  return <path d={`M ${s[0]} ${s[1]} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${e[0]} ${e[1]}`} fill="none" stroke={c} strokeWidth={w} />;
}
/** 直角の印。v から p・q の向き。 */
function Sq({ v, p, q, c = INK }: { v: Pt; p: Pt; q: Pt; c?: string }) {
  const s = 9;
  const a = unit(v, p);
  const b = unit(v, q);
  return (
    <polyline
      points={`${v[0] + a[0] * s},${v[1] + a[1] * s} ${v[0] + (a[0] + b[0]) * s},${v[1] + (a[1] + b[1]) * s} ${v[0] + b[0] * s},${v[1] + b[1] * s}`}
      fill="none"
      stroke={c}
      strokeWidth="1.1"
    />
  );
}
/** 等しい長さの印（線分 ab の中ほどの短い線）。 */
function Tick({ a, b }: { a: Pt; b: Pt }) {
  const u = unit(a, b);
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return <L a={[m[0] - u[1] * 5, m[1] + u[0] * 5]} b={[m[0] + u[1] * 5, m[1] - u[0] * 5]} w={1.4} />;
}
function Head({ from, to, c, s = 7 }: { from: Pt; to: Pt; c: string; s?: number }) {
  const u = unit(from, to);
  const b: Pt = [to[0] - u[0] * s, to[1] - u[1] * s];
  return <polygon points={`${to[0]},${to[1]} ${b[0] - u[1] * s * 0.5},${b[1] + u[0] * s * 0.5} ${b[0] + u[1] * s * 0.5},${b[1] - u[0] * s * 0.5}`} fill={c} />;
}
/** 寸法線（両端に矢じり）。 */
function Dim({ a, b }: { a: Pt; b: Pt }) {
  return (
    <g>
      <L a={a} b={b} c={MUTED} w={1} />
      <Head from={a} to={b} c={MUTED} s={6} />
      <Head from={b} to={a} c={MUTED} s={6} />
    </g>
  );
}
const poly = (...p: Pt[]) => p.map((q) => q.join(",")).join(" ");

/* ---------- 系列29 平面図形の基礎と移動 ---------- */

function M29s2() {
  const B: Pt = [115, 186];
  const A = pol(B, 78, 164);
  const C = pol(B, 90, 164 - 47);
  const mv = (p: Pt): Pt => [p[0] + 175, p[1] - 62];
  const P = mv(A), Qq = mv(B), R = mv(C);
  return (
    <Fig h={232} label="三角形 ABC と、それを平行移動した三角形 PQR。角 ABC は 47 度。角 PQR は はてな" caption="△ABC を平行移動して △PQR をつくった">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(P, Qq, R)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <L a={A} b={P} c={MUTED} w={1.2} dash="5 4" />
      <Head from={A} to={P} c={MUTED} />
      <Arc o={B} r={22} a1={117} a2={164} />
      <T p={[pol(B, 40, 140)[0], pol(B, 40, 140)[1] + 4]} s="47°" size={12} />
      <Arc o={Qq} r={22} a1={117} a2={164} c={ACC} />
      <Q p={[pol(Qq, 36, 140)[0], pol(Qq, 36, 140)[1] + 5]} />
      <T p={[A[0] - 11, A[1] + 5]} s="A" />
      <T p={[B[0] + 10, B[1] + 12]} s="B" />
      <T p={[C[0], C[1] - 7]} s="C" />
      <T p={[P[0] - 4, P[1] - 9]} s="P" />
      <T p={[Qq[0] + 10, Qq[1] + 12]} s="Q" />
      <T p={[R[0], R[1] - 7]} s="R" />
    </Fig>
  );
}

/** 軸 ℓ と、A・A′。given="half" なら距離 3 cm、"whole" なら AA′＝11 cm が与えられている。 */
function Mirror({ half, given }: { half: number; given: "half" | "whole" }) {
  const x = 180;
  const y = 84;
  const A: Pt = [x - half, y];
  const A1: Pt = [x + half, y];
  const D: Pt = [x, y];
  const w = given === "whole";
  return (
    <Fig
      h={186}
      label={w ? "たての直線 l の左に点 A、右に点 A プライム。AA プライムは 11 センチメートル。A と l の距離は はてな" : "たての直線 l の左に点 A、右に点 A プライム。A と l の距離は 3 センチメートル。AA プライムの長さは はてな"}
      caption={w ? "ℓ で折り返すと A は A′ に重なる。A から ℓ までは？" : "ℓ で折り返すと A は A′ に重なる。A から A′ までは？"}
    >
      <L a={[x, 18]} b={[x, 150]} />
      <T p={[x + 10, 26]} s="ℓ" it />
      <L a={A} b={A1} c={MUTED} w={1.2} dash="5 4" />
      <Sq v={D} p={A} q={[x, 0]} />
      <Dot p={A} c={ACC} />
      <Dot p={A1} c={ACC} />
      <T p={[A[0] - 12, y + 5]} s="A" />
      <T p={[A1[0] + 14, y + 5]} s="A′" />
      <Dim a={[A[0], y - 24]} b={[x, y - 24]} />
      {w ? <Q p={[x - half / 2, y - 31]} s="? cm" /> : <T p={[x - half / 2, y - 31]} s="3 cm" size={13} />}
      <Dim a={[A[0], y + 30]} b={[A1[0], y + 30]} />
      {w ? <T p={[x + 32, y + 48]} s="11 cm" size={13} /> : <Q p={[x + 32, y + 49]} s="? cm" />}
    </Fig>
  );
}
const M29s4 = () => <Mirror half={75} given="half" />;
const M29s5 = () => <Mirror half={110} given="whole" />;

function M29s6() {
  const u = 20;
  const yL = 166;
  const yM = yL - 5 * u;
  const P: Pt = [190, yL - u];
  return (
    <Fig h={226} label="横に平行な 2 本の直線。上が m、下が l で、あいだは 5 センチメートル。点 P は l と m のあいだにあり、l から 1 センチメートル" caption="P を ℓ で裏返して P′、P′ を m で裏返して P″">
      <L a={[36, yM]} b={[322, yM]} />
      <L a={[36, yL]} b={[322, yL]} />
      <T p={[334, yM + 5]} s="m" it />
      <T p={[334, yL + 5]} s="ℓ" it />
      <Dim a={[84, yM]} b={[84, yL]} />
      <T p={[76, (yM + yL) / 2 + 4]} s="5 cm" size={13} anchor="end" />
      <L a={P} b={[P[0], yL]} c={MUTED} w={1.2} />
      <T p={[P[0] - 8, yL - 6]} s="1 cm" size={12} anchor="end" />
      <Dot p={P} c={ACC} />
      <T p={[P[0] + 13, P[1] + 3]} s="P" />
      <T p={[P[0], yL + 25]} s="P′ はどこ？" c={ACC} size={13} />
      <T p={[P[0], yM - 28]} s="P″ はどこ？" c={ACC} size={13} />
    </Fig>
  );
}

function M29s8() {
  const O: Pt = [140, 168];
  const t = 48;
  const r = 118;
  const a = 15;
  const P = pol(O, r, a), P1 = pol(O, r, -a), P2 = pol(O, r, 2 * t + a);
  return (
    <Fig h={244} label="点 O で交わる 2 直線 l と m。m は l から反時計回りに 48 度。点 P を l で裏返した点が P プライム、それを m で裏返した点が P ツープライム。角 POP ツープライムは はてな" caption="ℓ で裏返し、続けて m で裏返す。P は O のまわりに何度回った？">
      <L a={pol(O, 110, 180)} b={pol(O, 196, 0)} />
      <L a={pol(O, 58, 180 + t)} b={pol(O, 196, t)} />
      <T p={[346, O[1] + 5]} s="ℓ" it />
      <T p={[pol(O, 208, t)[0], pol(O, 208, t)[1] + 6]} s="m" it />
      <Arc o={O} r={28} a1={0} a2={t} />
      <T p={[pol(O, 44, 28)[0], pol(O, 44, 28)[1] + 4]} s="48°" size={12} />
      <L a={O} b={P} c={ACC} w={1.2} />
      <L a={O} b={P1} c={MUTED} w={1} dash="4 3" />
      <L a={O} b={P2} c={ACC} w={1.2} />
      <L a={P} b={P1} c={MUTED} w={1} dash="2 3" />
      <L a={P1} b={P2} c={MUTED} w={1} dash="2 3" />
      <Arc o={O} r={68} a1={a} a2={2 * t + a} c={ACC} />
      <Q p={[pol(O, 84, 78)[0], pol(O, 84, 78)[1] + 5]} />
      <Dot p={P} c={ACC} />
      <Dot p={P1} c={MUTED} />
      <Dot p={P2} c={ACC} />
      <Dot p={O} />
      <T p={[O[0] - 3, O[1] + 20]} s="O" />
      <T p={[P[0] + 12, P[1] + 2]} s="P" />
      <T p={[P1[0] + 14, P1[1] + 6]} s="P′" />
      <T p={[P2[0] - 6, P2[1] - 8]} s="P″" />
    </Fig>
  );
}

function M29s9() {
  const O: Pt = [180, 150];
  const a = 16;
  const P = pol(O, 110, a), P2 = pol(O, 110, a + 150);
  return (
    <Fig h={216} label="点 O を通る横の直線 l。点 P が O のまわりに反時計回りに 150 度回って P ツープライムに移っている。直線 m はかいていない" caption="2 回裏返して 150° 回したい。m は ℓ から何度のところ？">
      <L a={[36, O[1]]} b={[326, O[1]]} />
      <T p={[338, O[1] + 5]} s="ℓ" it />
      <L a={O} b={P} c={ACC} w={1.2} />
      <L a={O} b={P2} c={ACC} w={1.2} />
      <Arc o={O} r={52} a1={a} a2={a + 150} c={ACC} />
      <Head from={pol(O, 53, a + 138)} to={pol(O, 52, a + 150)} c={ACC} />
      <T p={[O[0], O[1] - 62]} s="150°" size={14} />
      <Dot p={P} c={ACC} />
      <Dot p={P2} c={ACC} />
      <Dot p={O} />
      <T p={[O[0], O[1] + 20]} s="O" />
      <T p={[P[0] + 12, P[1] + 2]} s="P" />
      <T p={[P2[0] - 13, P2[1] + 2]} s="P″" />
      <T p={[180, 28]} s="m はどこに引く？" c={ACC} size={13} />
    </Fig>
  );
}

/* ---------- 系列30 作図 ---------- */

function M30s2() {
  const u = 13;
  const A: Pt = [180 - 5 * u, 196];
  const B: Pt = [180 + 5 * u, 196];
  const M: Pt = [180, 196];
  const P: Pt = [180, 196 - 12 * u];
  return (
    <Fig h={250} label="線分 AB は 10 センチメートル。その垂直二等分線の上に点 P があり、PA は 13 センチメートル。三角形 PAB のまわりが太くなっている" caption="太い線ぜんぶの長さは？">
      <L a={[180, 218]} b={[180, 14]} c={ACC} w={1.3} dash="5 4" />
      <polygon points={poly(A, B, P)} fill={FILL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Sq v={M} p={B} q={P} />
      <Tick a={A} b={M} />
      <Tick a={M} b={B} />
      <Dot p={P} />
      <T p={[A[0] - 12, A[1] + 5]} s="A" />
      <T p={[B[0] + 12, B[1] + 5]} s="B" />
      <T p={[P[0] + 14, P[1] + 2]} s="P" />
      <T p={[148, 216]} s="10 cm" size={13} />
      <T p={[136, 118]} s="13 cm" size={13} anchor="end" />
    </Fig>
  );
}

function M30s5() {
  const O: Pt = [70, 200];
  const g = 74;
  const P = pol(O, 170, g / 2);
  const H = foot(P, O, pol(O, 100, 0));
  const K = foot(P, O, pol(O, 100, g));
  return (
    <Fig h={246} label="角 AOB は 74 度。その内部の点 P から辺 OA と辺 OB に下ろした 2 本の垂線の長さが等しい。角 AOP は はてな" caption="P から 2 辺までの距離は等しい。∠AOP は？">
      <L a={O} b={pol(O, 230, 0)} w={1.6} />
      <L a={O} b={pol(O, 190, g)} w={1.6} />
      <L a={O} b={P} c={ACC} w={1.4} dash="5 4" />
      <L a={P} b={H} />
      <L a={P} b={K} />
      <Tick a={P} b={H} />
      <Tick a={P} b={K} />
      <Sq v={H} p={O} q={P} />
      <Sq v={K} p={O} q={P} />
      <Arc o={O} r={26} a1={0} a2={g} />
      <T p={[O[0] - 8, O[1] - 26]} s="74°" size={13} anchor="end" />
      <Arc o={O} r={52} a1={0} a2={g / 2} c={ACC} />
      <Q p={[pol(O, 66, 17)[0], pol(O, 66, 17)[1] + 5]} />
      <Dot p={P} />
      <T p={[O[0] - 8, O[1] + 16]} s="O" />
      <T p={[pol(O, 230, 0)[0] - 4, O[1] + 18]} s="A" />
      <T p={[pol(O, 190, g)[0] + 14, pol(O, 190, g)[1] + 8]} s="B" />
      <T p={[P[0] + 13, P[1] + 2]} s="P" />
    </Fig>
  );
}

function M30s6() {
  const A: Pt = [138, 26];
  const B: Pt = [50, 204];
  const C: Pt = [312, 204];
  const d = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const a = d(B, C), b = d(C, A), c = d(A, B);
  const I: Pt = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
  const D = foot(I, B, C);
  const E = foot(I, A, B);
  const ang = (o: Pt, p: Pt) => (Math.atan2(o[1] - p[1], p[0] - o[0]) * 180) / Math.PI;
  const bA = ang(B, A), cA = ang(C, A);
  return (
    <Fig h={246} label="三角形 ABC。角 B の二等分線と角 C の二等分線が点 I で交わる。I と辺 BC の距離は 3 センチメートル。I と辺 AB の距離は はてな" caption="点線は ∠B と ∠C の二等分線。I から AB までは？">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={B} b={I} c={ACC} w={1.3} dash="5 4" />
      <L a={C} b={I} c={ACC} w={1.3} dash="5 4" />
      <Arc o={B} r={26} a1={0} a2={bA / 2} c={ACC} />
      <Arc o={B} r={31} a1={bA / 2} a2={bA} c={ACC} />
      <Arc o={C} r={34} a1={cA} a2={(cA + 180) / 2} c={ACC} />
      <Arc o={C} r={38} a1={cA} a2={(cA + 180) / 2} c={ACC} />
      <Arc o={C} r={40} a1={(cA + 180) / 2} a2={180} c={ACC} />
      <Arc o={C} r={44} a1={(cA + 180) / 2} a2={180} c={ACC} />
      <L a={I} b={D} />
      <L a={I} b={E} />
      <Sq v={D} p={C} q={I} />
      <Sq v={E} p={A} q={I} />
      <Dot p={I} />
      <T p={[I[0] + 12, I[1] - 5]} s="I" />
      <T p={[D[0] + 8, (I[1] + D[1]) / 2 + 4]} s="3 cm" size={13} anchor="start" />
      <Q p={[(I[0] + E[0]) / 2 + 6, (I[1] + E[1]) / 2 - 8]} s="? cm" />
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 12, B[1] + 8]} s="B" />
      <T p={[C[0] + 12, C[1] + 8]} s="C" />
    </Fig>
  );
}

function M30s7() {
  const y = 142;
  const E: Pt = [22, y];
  const F: Pt = [142, y];
  const O: Pt = [252, y];
  const r = 84;
  const s = pol(O, r, 60), t = pol(O, r, 90);
  return (
    <Fig h={196} label="左に正三角形と 60 度の角、中央に垂線と 90 度の角。右には 60 度と 90 度のあいだの範囲がぬってあり、はてなと書いてある" caption="60° と 90° と、二等分 1 回で、色のところに入る角は？">
      <polygon points={poly(E, pol(E, 78, 0), pol(E, 78, 60))} fill="none" stroke={INK} strokeWidth="1.6" />
      <Arc o={E} r={18} a1={0} a2={60} />
      <T p={[E[0] + 37, y - 13]} s="60°" size={12} />
      <L a={F} b={pol(F, 70, 0)} w={1.6} />
      <L a={F} b={pol(F, 78, 90)} w={1.6} />
      <Sq v={F} p={pol(F, 9, 0)} q={pol(F, 9, 90)} />
      <T p={[F[0] + 28, y - 14]} s="90°" size={12} />
      <path d={`M ${O[0]} ${O[1]} L ${s[0]} ${s[1]} A ${r} ${r} 0 0 0 ${t[0]} ${t[1]} Z`} fill={FILL} />
      <L a={O} b={pol(O, 88, 0)} w={1.6} />
      <L a={O} b={pol(O, 92, 60)} c={MUTED} w={1.2} dash="4 3" />
      <L a={O} b={pol(O, 92, 90)} c={MUTED} w={1.2} dash="4 3" />
      <T p={[pol(O, 108, 60)[0] + 2, pol(O, 108, 60)[1] + 6]} s="60°" size={12} />
      <T p={[O[0], O[1] - 98]} s="90°" size={12} />
      <Q p={[O[0] + 17, O[1] - 56]} />
      <T p={[E[0] + 39, y + 20]} s="正三角形" size={12} />
      <T p={[F[0] + 34, y + 20]} s="垂線" size={12} />
      <T p={[O[0] + 40, y + 20]} s="作りたい角" size={12} />
    </Fig>
  );
}

function M30s8() {
  const O: Pt = [58, 204];
  const w = 60;
  const r = 236;
  return (
    <Fig h={244} label="1 つの角を二等分する線がひいてあり、下の半分がもう一度二等分されている。いちばん小さい角は 15 度。もとの角は はてな" caption="点線は 1 回目、細い点線は 2 回目の二等分。もとの角は？">
      <L a={O} b={pol(O, r + 20, 0)} w={1.6} />
      <L a={O} b={pol(O, r - 14, w)} w={1.6} />
      <L a={O} b={pol(O, r, w / 2)} c={ACC} w={1.7} dash="6 4" />
      <L a={O} b={pol(O, r, w / 4)} c={ACC} w={1.1} dash="2 3" />
      <Arc o={O} r={112} a1={0} a2={w / 4} />
      <T p={[pol(O, 134, w / 8)[0], pol(O, 134, w / 8)[1] + 4]} s="15°" size={13} />
      <Arc o={O} r={46} a1={0} a2={w} c={ACC} />
      <Q p={[pol(O, 62, 45)[0], pol(O, 62, 45)[1] + 5]} />
    </Fig>
  );
}

export const MG_STEP_FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_29_2>>": M29s2,
  "<<MGS_29_4>>": M29s4,
  "<<MGS_29_5>>": M29s5,
  "<<MGS_29_6>>": M29s6,
  "<<MGS_29_8>>": M29s8,
  "<<MGS_29_9>>": M29s9,
  "<<MGS_30_2>>": M30s2,
  "<<MGS_30_5>>": M30s5,
  "<<MGS_30_6>>": M30s6,
  "<<MGS_30_7>>": M30s7,
  "<<MGS_30_8>>": M30s8,
};
