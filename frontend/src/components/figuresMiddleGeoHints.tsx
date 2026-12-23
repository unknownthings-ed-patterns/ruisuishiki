/**
 * 中学幾何のヒント3の図（2026-12-23・岩井の歩行から）。
 * ヒント3まで開くと問題の図は画面の外に出るので、この1枚で条件も読めるようにする。
 * 問題の図と同じ形・同じ向きを土台に、「見つけたこと」だけを赤（HOT）でかき足す。ヒント3は手本なので答えを書いてよい。
 * Math.tsx は MG_HINT_FIGURES[marker] を引く。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, Tick, foot, pol, poly } from "./figuresMiddleGeoKit";
import type { Pt } from "./figuresMiddleGeoKit";

/** 中心 c から角 a の向きに r、文字の高さぶん下げた位置。 */
const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 4.5];
};
/** a から b へ、(cx, cy) に引かれる曲がった矢印。 */
function Bend({ a, b, via, c = HOT }: { a: Pt; b: Pt; via: Pt; c?: string }) {
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} Q ${via[0]} ${via[1]} ${b[0]} ${b[1]}`} fill="none" stroke={c} strokeWidth="1.4" />
      <Head from={via} to={b} c={c} />
    </g>
  );
}

/* ---------- 系列29 ---------- */

function H29s1() {
  const A: Pt = [40, 170], B: Pt = [115, 192], C: Pt = [78, 112];
  const mv = (p: Pt): Pt => [p[0] + 175, p[1] - 62];
  const lab: [Pt, string, Pt, string][] = [[A, "A", [-11, 5], "P"], [B, "B", [9, 14], "Q"], [C, "C", [0, -8], "R"]];
  return (
    <Fig h={232} label="三角形 ABC を平行移動した三角形 PQR。A から P、B から Q、C から R への 3 本の矢印は、どれも同じ向きで 8 センチメートル" caption="3 本の矢印は、向きも長さも同じ">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(mv(A), mv(B), mv(C))} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      {lab.map(([p, s, d, t]) => {
        const q = mv(p);
        const f = t === "P" ? 0.56 : 0.5;
        return (
          <g key={s}>
            <L a={p} b={q} c={HOT} w={t === "Q" ? 2.4 : 1.5} />
            <Head from={p} to={q} c={HOT} s={9} />
            <T p={[p[0] + 175 * f, p[1] - 62 * f + (t === "Q" ? 18 : -7)]} s="8 cm" c={HOT} size={13} bold={t === "Q"} />
            <T p={[p[0] + d[0], p[1] + d[1]]} s={s} />
            <T p={t === "P" ? [q[0] - 2, q[1] - 10] : [q[0] + d[0], q[1] + d[1]]} s={t} />
          </g>
        );
      })}
    </Fig>
  );
}

function H29s2() {
  const B: Pt = [115, 186];
  const A = pol(B, 78, 164), C = pol(B, 90, 117);
  const mv = (p: Pt): Pt => [p[0] + 175, p[1] - 62];
  const P = mv(A), Q = mv(B), R = mv(C);
  return (
    <Fig h={232} label="三角形 ABC と、平行移動した三角形 PQR。角 ABC も角 PQR も 47 度" caption="B が Q に重なる。角の開きは変わらない">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(P, Q, R)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <L a={B} b={Q} c={HOT} w={1.4} dash="5 4" />
      <Head from={B} to={Q} c={HOT} />
      <Arc o={B} r={22} a1={117} a2={164} c={HOT} w={1.8} />
      <Arc o={Q} r={22} a1={117} a2={164} c={HOT} w={1.8} />
      <T p={at(B, 39, 140)} s="47°" size={13} c={HOT} bold />
      <T p={at(Q, 39, 140)} s="47°" size={13} c={HOT} bold />
      <T p={[A[0] - 11, A[1] + 5]} s="A" />
      <T p={[B[0] + 4, B[1] + 18]} s="B" />
      <T p={[C[0], C[1] - 7]} s="C" />
      <T p={[P[0] - 4, P[1] - 9]} s="P" />
      <T p={[Q[0] + 11, Q[1] + 12]} s="Q" />
      <T p={[R[0], R[1] - 7]} s="R" />
    </Fig>
  );
}

function H29s3() {
  const O: Pt = [190, 160];
  const A = pol(O, 130, 160), B = pol(O, 76, 150), C = pol(O, 114, 128);
  const P = pol(O, 130, 90), Q = pol(O, 76, 80), R = pol(O, 114, 58);
  return (
    <Fig h={214} label="点 O を中心に三角形 ABC を時計回りに 70 度回した三角形 PQR。角 AOP も角 BOQ も 70 度" caption="遠い A も、近い B も、回った角は同じ 70°">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(P, Q, R)} fill={FILL} stroke={ACC} strokeWidth="1.8" />
      <L a={O} b={A} c={MUTED} w={1.1} />
      <L a={O} b={P} c={MUTED} w={1.1} />
      <L a={O} b={B} c={HOT} w={1.8} />
      <L a={O} b={Q} c={HOT} w={1.8} />
      <Arc o={O} r={130} a1={90} a2={160} c={MUTED} w={1} />
      <Arc o={O} r={24} a1={90} a2={160} />
      <T p={at(O, 36, 122)} s="70°" size={11} />
      <Arc o={O} r={54} a1={80} a2={150} c={HOT} w={1.8} />
      <T p={at(O, 68, 116)} s="70°" size={14} c={HOT} bold />
      <Dot p={O} />
      <T p={[O[0] + 6, O[1] + 18]} s="O" />
      <T p={[A[0] - 12, A[1] + 5]} s="A" />
      <T p={[B[0] + 10, B[1] - 4]} s="B" />
      <T p={[C[0] + 11, C[1] - 1]} s="C" />
      <T p={[P[0], P[1] - 7]} s="P" />
      <T p={[Q[0] + 13, Q[1] + 9]} s="Q" />
      <T p={[R[0] + 12, R[1] - 2]} s="R" />
    </Fig>
  );
}

/** 軸 ℓ の両側に同じ長さ half（表示 s）、全体 whole。 */
function Fold({ half, s, whole, given }: { half: number; s: string; whole: string; given: "half" | "whole" }) {
  const x = 180, y = 80;
  const A: Pt = [x - half, y], A1: Pt = [x + half, y], D: Pt = [x, y];
  return (
    <Fig h={182} label={`直線 l をはさんで、A から l までも l から A プライムまでも ${s}。AA プライムは ${whole}`} caption="軸は AA′ を垂直に 2 等分する">
      <L a={[x, 14]} b={[x, 146]} />
      <T p={[x + 10, 22]} s="ℓ" it />
      <L a={A} b={A1} c={HOT} w={2.2} />
      <Tick a={A} b={D} c={HOT} />
      <Tick a={D} b={A1} c={HOT} />
      <Sq v={D} p={A} q={[x, 0]} />
      <Dot p={A} c={ACC} />
      <Dot p={A1} c={ACC} />
      <T p={[A[0] - 12, y + 5]} s="A" />
      <T p={[A1[0] + 14, y + 5]} s="A′" />
      <T p={[x + 11, y + 17]} s="D" size={12} />
      <T p={[x - half / 2 - 4, y - 13]} s={s} c={HOT} size={13} bold={given === "whole"} />
      <T p={[x + half / 2 + 4, y - 13]} s={s} c={HOT} size={13} />
      <Dim a={[A[0], y + 34]} b={[A1[0], y + 34]} />
      <T p={[x + 32, y + 52]} s={whole} size={14} bold={given === "half"} />
    </Fig>
  );
}
const H29s4 = () => <Fold half={75} s="3 cm" whole="6 cm" given="half" />;
const H29s5 = () => <Fold half={110} s="5.5 cm" whole="11 cm" given="whole" />;

/** 平行な 2 軸で 2 回裏返す。ℓ を 0、m を d（cm）、P を p とする。 */
function TwoFolds({ d, p, caption }: { d: number; p: number; caption: string }) {
  const p1 = -p;
  const p2 = 2 * d - p1;
  const lo = Math.min(p, p1);
  const u = 19;
  const y = (v: number) => 34 + (p2 - v) * u;
  const x = 170;
  const seg = (a: number, b: number, c: string, dx: number) => (
    <g>
      <L a={[x, y(a)]} b={[x, y(b)]} c={c} w={3} />
      <T p={[x + dx, (y(a) + y(b)) / 2 + 5]} s={`${Math.abs(a - b)} cm`} c={c} size={13} bold anchor={dx > 0 ? "start" : "end"} />
    </g>
  );
  const pt = (v: number, s: string) => (
    <g>
      <Dot p={[x, y(v)]} />
      <T p={[x - 12, y(v) + 5]} s={s} anchor="end" />
    </g>
  );
  const inside = p > 0;
  return (
    <Fig
      h={y(lo) + 48}
      label={`平行な 2 直線 l と m。間は ${d} センチメートル。P と P プライムは l から ${Math.abs(p)} センチメートルずつ、P プライムと P ツープライムは m から ${d - p1} センチメートルずつ。PP ツープライムは ${p2 - p} センチメートル`}
      caption={caption}
    >
      <L a={[30, y(d)]} b={[326, y(d)]} />
      <L a={[30, y(0)]} b={[326, y(0)]} />
      <T p={[338, y(d) + 5]} s="m" it />
      <T p={[338, y(0) + 5]} s="ℓ" it />
      <Dim a={[72, y(d)]} b={[72, y(0)]} />
      <T p={[65, (y(d) + y(0)) / 2 + 5]} s={`${d} cm`} size={13} anchor="end" />
      {seg(p1, d, HOT, 12)}
      {seg(d, p2, HOT, 12)}
      {inside ? (
        <g>
          <L a={[x + 6, y(p)]} b={[x + 6, y(0)]} c={ACC} w={3} />
          <L a={[x + 6, y(0)]} b={[x + 6, y(p1)]} c={ACC} w={3} />
          <T p={[x + 14, y(p / 2) + 4]} s="1 cm" c={ACC} size={12} anchor="start" bold />
          <T p={[x + 14, y(p1 / 2) + 6]} s="1 cm" c={ACC} size={12} anchor="start" bold />
        </g>
      ) : (
        <g>
          {seg(p, 0, ACC, 12)}
          {seg(0, p1, ACC, 12)}
        </g>
      )}
      {pt(p, "P")}
      {pt(p1, "P′")}
      {pt(p2, "P″")}
      <Dim a={[262, y(p)]} b={[262, y(p2)]} />
      <L a={[x + 8, y(p2)]} b={[270, y(p2)]} c={MUTED} w={1} dash="2 3" />
      <L a={[x + 12, y(p)]} b={[270, y(p)]} c={MUTED} w={1} dash="2 3" />
      <T p={[269, (y(p) + y(p2)) / 2 - (inside ? 14 : 18)]} s={`${p2 - p} cm`} size={15} bold anchor="start" />
    </Fig>
  );
}
const H29s6 = () => <TwoFolds d={5} p={1} caption="下へ 1＋1、上へ 6＋6。差し引き 10 cm" />;
const H29s10 = () => <TwoFolds d={6} p={-2} caption="上へ 2＋2＋4＋4。ℓ と m の間は 2＋4" />;

function H29s7() {
  const O: Pt = [128, 162];
  const a = 14, t = 35, r = 128;
  const e = 2 * t + a;
  return (
    <Fig h={234} label="点 O で交わる l と m。P は l から a 度、P プライムは l の反対側に a 度。P プライムから m までと、m から P ツープライムまでは、どちらも 2a たす b 度" caption="赤い 2 つの弧は同じ大きさ（どちらも 2a＋b）">
      <L a={pol(O, 100, 180)} b={pol(O, 206, 0)} />
      <L a={pol(O, 56, 180 + t)} b={pol(O, 200, t)} />
      <T p={[344, O[1] + 5]} s="ℓ" it />
      <T p={at(O, 212, t)} s="m" it />
      <L a={O} b={pol(O, r, a)} c={ACC} w={1.2} />
      <L a={O} b={pol(O, r, -a)} c={MUTED} w={1} dash="4 3" />
      <L a={O} b={pol(O, r, e)} c={ACC} w={1.2} />
      <Arc o={O} r={92} a1={0} a2={a} c={ACC} w={1.8} />
      <Arc o={O} r={92} a1={-a} a2={0} c={ACC} w={1.8} />
      <T p={at(O, 104, 6.5)} s="a" c={ACC} it bold />
      <T p={at(O, 104, -7.5)} s="a" c={ACC} it bold />
      <Arc o={O} r={78} a1={a} a2={t} />
      <T p={at(O, 91, 25)} s="b" it bold />
      <Arc o={O} r={46} a1={-a} a2={t} c={HOT} w={2} />
      <Arc o={O} r={46} a1={t} a2={e} c={HOT} w={2} />
      <L a={pol(O, 41, (t - a) / 2)} b={pol(O, 51, (t - a) / 2)} c={HOT} w={1.6} />
      <L a={pol(O, 41, (t + e) / 2)} b={pol(O, 51, (t + e) / 2)} c={HOT} w={1.6} />
      <T p={at(O, 74, 62)} s="2a＋b" c={HOT} size={13} bold />
      <Dot p={pol(O, r, a)} c={ACC} />
      <Dot p={pol(O, r, -a)} c={MUTED} />
      <Dot p={pol(O, r, e)} c={ACC} />
      <Dot p={O} />
      <T p={[O[0] - 4, O[1] + 19]} s="O" />
      <T p={at(O, r + 12, a)} s="P" />
      <T p={at(O, r + 14, -a)} s="P′" />
      <T p={[pol(O, r, e)[0], pol(O, r, e)[1] - 7]} s="P″" />
    </Fig>
  );
}

/** P を ℓ の上に置いた形。m は ∠POP″ をちょうど半分にする。 */
function OnAxis({ t, caption }: { t: number; caption: string }) {
  const O: Pt = [180, 168];
  const r = 122;
  return (
    <Fig h={216} label={`点 P を直線 l の上に置いた図。P から m までが ${t} 度、m から P ツープライムまでも ${t} 度。合わせて ${2 * t} 度`} caption={caption}>
      <L a={[24, O[1]]} b={[332, O[1]]} />
      <T p={[343, O[1] + 5]} s="ℓ" it />
      <L a={pol(O, 26, 180 + t)} b={pol(O, 152, t)} c={HOT} w={2} />
      <T p={at(O, 162, t)} s="m" c={HOT} it bold />
      <L a={O} b={pol(O, r, 0)} c={ACC} w={2} />
      <L a={O} b={pol(O, r, 2 * t)} c={ACC} w={2} />
      <Arc o={O} r={58} a1={0} a2={t} c={HOT} w={1.8} />
      <Arc o={O} r={58} a1={t} a2={2 * t} c={HOT} w={1.8} />
      <T p={at(O, 77, t / 2)} s={`${t}°`} c={HOT} bold />
      <T p={at(O, 77, 1.5 * t)} s={`${t}°`} c={HOT} bold />
      <Arc o={O} r={24} a1={0} a2={2 * t} />
      <T p={at(O, 38, t * 0.55)} s={`${2 * t}°`} size={12} />
      <Dot p={pol(O, r, 0)} c={ACC} />
      <Dot p={pol(O, r, 2 * t)} c={ACC} />
      <Dot p={O} />
      <T p={[O[0] + 13, O[1] + 20]} s="O" />
      <T p={[O[0] + r, O[1] + 20]} s="P（P′）" />
      <T p={at(O, r + 15, 2 * t)} s="P″" />
    </Fig>
  );
}
const H29s8 = () => <OnAxis t={48} caption="ℓ の上の P は、1 回目では動かない。2 回目で m の向こうへ" />;
const H29s9 = () => <OnAxis t={75} caption="m は、150° をちょうど半分にするところ" />;

/* ---------- 系列30 ---------- */

/** 線分 AB・垂直二等分線・点 P。 */
function H30s1() {
  const u = 13;
  const A: Pt = [180 - 5 * u, 190], B: Pt = [180 + 5 * u, 190], M: Pt = [180, 190], P: Pt = [180, 190 - 12 * u];
  return (
    <Fig h={250} label="線分 AB の垂直二等分線の上に点 P。PA も PB も 13 センチメートル。A は折ると B に重なる" caption="点線で折ると A は B に重なる。だから PA は PB に重なる">
      <L a={[180, 206]} b={[180, 10]} c={ACC} w={1.3} dash="5 4" />
      <L a={A} b={B} w={1.8} />
      <L a={P} b={A} c={HOT} w={2.4} />
      <L a={P} b={B} c={HOT} w={2.4} />
      <Tick a={A} b={M} />
      <Tick a={M} b={B} />
      <Sq v={M} p={B} q={P} />
      <Bend a={[A[0] + 4, 198]} b={[B[0] - 4, 198]} via={[180, 240]} c={MUTED} />
      <Dot p={A} /><Dot p={B} /><Dot p={P} />
      <T p={[A[0] - 12, A[1] + 5]} s="A" />
      <T p={[B[0] + 12, B[1] + 5]} s="B" />
      <T p={[P[0] + 14, P[1] + 2]} s="P" />
      <T p={[136, 112]} s="13 cm" size={13} anchor="end" c={HOT} />
      <T p={[224, 112]} s="13 cm" size={14} anchor="start" c={HOT} bold />
      <T p={[156, 183]} s="10 cm" size={12} />
    </Fig>
  );
}

function H30s2() {
  const u = 13;
  const A: Pt = [180 - 5 * u, 190], B: Pt = [180 + 5 * u, 190], P: Pt = [180, 190 - 12 * u];
  return (
    <Fig h={244} label="三角形 PAB。PA と PB が 13 センチメートル、AB が 10 センチメートル" caption="13 ＋ 13 ＋ 10">
      <polygon points={poly(A, B, P)} fill={FILL} stroke="none" />
      <L a={[180, 206]} b={[180, 10]} c={ACC} w={1.3} dash="5 4" />
      <L a={A} b={B} w={2.6} />
      <L a={P} b={A} c={HOT} w={2.6} />
      <L a={P} b={B} c={HOT} w={2.6} />
      <Tick a={A} b={P} c={HOT} />
      <Tick a={B} b={P} c={HOT} />
      <Dot p={P} />
      <T p={[A[0] - 12, A[1] + 5]} s="A" />
      <T p={[B[0] + 12, B[1] + 5]} s="B" />
      <T p={[P[0] + 14, P[1] + 2]} s="P" />
      <T p={[134, 112]} s="13 cm" size={13} anchor="end" c={HOT} />
      <T p={[226, 112]} s="13 cm" size={13} anchor="start" c={HOT} bold />
      <T p={[150, 209]} s="10 cm" size={13} />
    </Fig>
  );
}

function H30s3() {
  const u = 26;
  const ax = 0.75;
  const ay = Math.sqrt(36 - ax * ax);
  const p = (x: number, y: number): Pt => [40 + u * x, 186 - u * y];
  const A = p(ax, ay), B = p(0, 0), C = p(10, 0), M = p(5, 0);
  const D = p(5, ay * (1 - (5 - ax) / (10 - ax)));
  const mid = (a: Pt, b: Pt, f: number): Pt => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  return (
    <Fig h={234} label="三角形 ABC と、BC の垂直二等分線上の点 D。DB と DC が等しいので、BD を DC に置きかえると、D を通る道は辺 AC になる" caption="AB ＋ BD ＋ DA ＝ AB ＋ DC ＋ DA ＝ 6 ＋ 11">
      <polygon points={poly(A, B, D)} fill={FILL} stroke="none" />
      <L a={B} b={C} />
      <L a={A} b={B} w={2.4} />
      <L a={A} b={D} w={2.4} />
      <L a={[M[0], M[1] + 14]} b={[M[0], D[1] - 34]} c={ACC} w={1.3} dash="5 4" />
      <L a={B} b={D} c={HOT} w={2.8} />
      <L a={D} b={C} c={HOT} w={2.8} />
      <Tick a={B} b={D} c={HOT} />
      <Tick a={D} b={C} c={HOT} />
      <Sq v={M} p={C} q={D} />
      <Bend a={mid(B, D, 0.62)} b={mid(C, D, 0.6)} via={[M[0], M[1] - 8]} c={MUTED} />
      <Dot p={A} /><Dot p={B} /><Dot p={C} /><Dot p={D} />
      <T p={[A[0] - 4, A[1] - 9]} s="A" />
      <T p={[B[0] - 12, B[1] + 6]} s="B" />
      <T p={[C[0] + 12, C[1] + 6]} s="C" />
      <T p={[D[0] + 12, D[1] - 6]} s="D" />
      <T p={[(A[0] + B[0]) / 2 - 7, (A[1] + B[1]) / 2]} s="6 cm" size={13} anchor="end" bold />
      <T p={[212, 66]} s="A → D → C で 11 cm" size={13} anchor="start" />
    </Fig>
  );
}

function H30s4() {
  const O: Pt = [44, 206];
  const g = 64;
  const P = pol(O, 220, g / 2);
  const H = foot(P, O, pol(O, 100, 0)), K = foot(P, O, pol(O, 100, g));
  return (
    <Fig h={248} label="角 AOB の二等分線の上の点 P。辺 OA までの垂線も辺 OB までの垂線も 5 センチメートル" caption="点線で折ると OA は OB に重なる。垂線どうしも重なる">
      <L a={O} b={pol(O, 290, 0)} w={1.6} />
      <L a={O} b={pol(O, 216, g)} w={1.6} />
      <L a={O} b={pol(O, 270, g / 2)} c={ACC} w={1.3} dash="5 4" />
      <Arc o={O} r={36} a1={0} a2={g / 2} c={ACC} />
      <Arc o={O} r={41} a1={g / 2} a2={g} c={ACC} />
      <L a={P} b={H} c={HOT} w={2.6} />
      <L a={P} b={K} c={HOT} w={2.6} />
      <Sq v={H} p={O} q={P} />
      <Sq v={K} p={O} q={P} />
      <Bend a={pol(O, 118, 6)} b={pol(O, 118, g - 6)} via={pol(O, 148, g / 2)} c={MUTED} />
      <Dot p={P} /><Dot p={O} />
      <T p={[O[0] - 8, O[1] + 16]} s="O" />
      <T p={[pol(O, 290, 0)[0], O[1] + 18]} s="A" />
      <T p={[pol(O, 216, g)[0] - 14, pol(O, 216, g)[1] + 8]} s="B" />
      <T p={[P[0] + 13, P[1] + 14]} s="P" />
      <T p={[H[0] + 8, (H[1] + P[1]) / 2 + 5]} s="5 cm" size={13} anchor="start" c={HOT} />
      <T p={[(K[0] + P[0]) / 2 + 8, (K[1] + P[1]) / 2 - 9]} s="5 cm" size={14} anchor="start" c={HOT} bold />
    </Fig>
  );
}

function H30s5() {
  const O: Pt = [70, 200];
  const g = 74;
  const P = pol(O, 170, g / 2);
  const H = foot(P, O, pol(O, 100, 0)), K = foot(P, O, pol(O, 100, g));
  return (
    <Fig h={246} label="角 AOB は 74 度。P から 2 辺への垂線 PH と PK が等しいので、角 AOP も角 BOP も 37 度" caption="2 つの直角三角形が重なるので、74° が半分ずつに分かれる">
      <polygon points={poly(O, H, P)} fill={FILL} />
      <polygon points={poly(O, K, P)} fill={FILL} />
      <L a={O} b={pol(O, 230, 0)} w={1.6} />
      <L a={O} b={pol(O, 190, g)} w={1.6} />
      <L a={O} b={P} c={ACC} w={1.8} />
      <L a={P} b={H} />
      <L a={P} b={K} />
      <Tick a={P} b={H} />
      <Tick a={P} b={K} />
      <Sq v={H} p={O} q={P} />
      <Sq v={K} p={O} q={P} />
      <Arc o={O} r={48} a1={0} a2={g / 2} c={HOT} w={1.8} />
      <Arc o={O} r={48} a1={g / 2} a2={g} c={HOT} w={1.8} />
      <T p={at(O, 67, 18)} s="37°" c={HOT} bold />
      <T p={at(O, 67, 56)} s="37°" c={HOT} />
      <Dot p={P} />
      <T p={[O[0] - 8, O[1] + 16]} s="O" />
      <T p={[pol(O, 230, 0)[0] - 4, O[1] + 18]} s="A" />
      <T p={[pol(O, 190, g)[0] + 14, pol(O, 190, g)[1] + 8]} s="B" />
      <T p={[P[0] + 13, P[1] + 2]} s="P" />
      <T p={[H[0], H[1] + 18]} s="H" />
      <T p={[K[0] - 13, K[1] + 2]} s="K" />
    </Fig>
  );
}

function H30s6() {
  const A: Pt = [138, 26], B: Pt = [50, 204], C: Pt = [312, 204];
  const d = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const a = d(B, C), b = d(C, A), c = d(A, B);
  const I: Pt = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
  const D = foot(I, B, C), E = foot(I, A, B);
  const bA = (Math.atan2(B[1] - A[1], A[0] - B[0]) * 180) / Math.PI;
  return (
    <Fig h={246} label="三角形 ABC と点 I。I から BC への垂線も AB への垂線も 3 センチメートル。I を中心とする半径 3 センチメートルの円が 3 辺に接している" caption="∠B の二等分線の上なので、AB までと BC までは同じ">
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <circle cx={I[0]} cy={I[1]} r={d(I, D)} fill={FILL} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      <L a={B} b={I} c={ACC} w={1.8} />
      <L a={C} b={I} c={ACC} w={1.1} dash="5 4" />
      <Arc o={B} r={26} a1={0} a2={bA / 2} c={ACC} />
      <Arc o={B} r={31} a1={bA / 2} a2={bA} c={ACC} />
      <L a={I} b={D} c={HOT} w={2.6} />
      <L a={I} b={E} c={HOT} w={2.6} />
      <Sq v={D} p={C} q={I} />
      <Sq v={E} p={A} q={I} />
      <Dot p={I} />
      <T p={[I[0] + 12, I[1] - 5]} s="I" />
      <T p={[D[0] + 8, (I[1] + D[1]) / 2 + 4]} s="3 cm" size={13} anchor="start" c={HOT} />
      <T p={[(I[0] + E[0]) / 2 + 7, (I[1] + E[1]) / 2 - 9]} s="3 cm" size={14} c={HOT} bold />
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 12, B[1] + 8]} s="B" />
      <T p={[C[0] + 12, C[1] + 8]} s="C" />
    </Fig>
  );
}

function H30s7() {
  const O: Pt = [104, 196];
  const r = 152;
  return (
    <Fig h={236} label="60 度の線と 90 度の線のあいだの 30 度を二等分して 15 度ずつにした図。60 度と 15 度を合わせて 75 度" caption="90° − 60° の 30° を二等分して、60° にたす">
      <path d={`M ${O[0]} ${O[1]} L ${pol(O, 100, 60).join(" ")} A 100 100 0 0 0 ${pol(O, 100, 90).join(" ")} Z`} fill={FILL} />
      <L a={O} b={pol(O, 200, 0)} w={1.6} />
      <L a={O} b={pol(O, r, 60)} w={1.6} />
      <L a={O} b={pol(O, r, 90)} w={1.6} />
      <L a={O} b={pol(O, r + 12, 75)} c={HOT} w={2.4} />
      <Arc o={O} r={44} a1={0} a2={60} />
      <T p={at(O, 60, 30)} s="60°" size={13} />
      <Arc o={O} r={100} a1={60} a2={90} c={ACC} />
      <T p={at(O, 113, 67.5)} s="15°" size={12} c={ACC} bold />
      <T p={at(O, 113, 82.5)} s="15°" size={12} c={ACC} bold />
      <Arc o={O} r={130} a1={0} a2={75} c={HOT} w={1.8} />
      <T p={at(O, 150, 34)} s="75°" size={16} c={HOT} bold />
      <T p={[O[0], O[1] - r - 7]} s="90°" size={12} />
    </Fig>
  );
}

function H30s8() {
  const O: Pt = [58, 204];
  const r = 236;
  return (
    <Fig h={244} label="15 度が 2 つで 30 度、30 度が 2 つで 60 度になっている図" caption="15° が 2 つで 30°、30° が 2 つで 60°">
      <L a={O} b={pol(O, r + 20, 0)} w={1.6} />
      <L a={O} b={pol(O, r - 14, 60)} w={1.6} />
      <L a={O} b={pol(O, r, 30)} c={ACC} w={1.7} dash="6 4" />
      <L a={O} b={pol(O, r, 15)} c={ACC} w={1.1} dash="2 3" />
      <Arc o={O} r={176} a1={0} a2={15} />
      <Arc o={O} r={176} a1={15} a2={30} />
      <T p={at(O, 196, 7.5)} s="15°" size={13} />
      <T p={at(O, 196, 22.5)} s="15°" size={13} />
      <Arc o={O} r={104} a1={0} a2={30} c={ACC} w={1.8} />
      <Arc o={O} r={104} a1={30} a2={60} c={ACC} w={1.8} />
      <T p={at(O, 124, 21)} s="30°" size={13} c={ACC} bold />
      <T p={at(O, 124, 45)} s="30°" size={13} c={ACC} bold />
      <Arc o={O} r={44} a1={0} a2={60} c={HOT} w={2} />
      <T p={at(O, 63, 42)} s="60°" size={15} c={HOT} bold />
    </Fig>
  );
}

function H30s9() {
  const u = 15;
  const y = 176;
  const P: Pt = [180, 46], H: Pt = [180, y], A: Pt = [180 - 6 * u, y], B: Pt = [180 + 6 * u, y];
  const R = Math.hypot(6 * u, y - 46);
  const half = (Math.atan2(6 * u, y - 46) * 180) / Math.PI;
  return (
    <Fig h={234} label="直線 l の外の点 P を中心とする円が l と A、B で交わる。PA と PB は同じ半径。垂線の足 H は AB の真ん中で、AH も HB も 6 センチメートル" caption="PA ＝ PB なので、P は AB の垂直二等分線の上">
      <L a={[20, y]} b={[334, y]} w={1.6} />
      <T p={[344, y + 5]} s="ℓ" it />
      <Arc o={P} r={R} a1={270 - half - 5} a2={270 + half + 5} c={MUTED} w={1.2} />
      <L a={P} b={A} c={HOT} w={2} />
      <L a={P} b={B} c={HOT} w={2} />
      <Tick a={P} b={A} c={HOT} />
      <Tick a={P} b={B} c={HOT} />
      <L a={[180, 28]} b={[180, y + 18]} c={ACC} w={1.5} />
      <Sq v={H} p={B} q={P} />
      <Dot p={P} /><Dot p={A} /><Dot p={B} /><Dot p={H} />
      <T p={[P[0] + 13, P[1] - 3]} s="P" />
      <T p={[A[0] - 14, A[1] + 18]} s="A" />
      <T p={[B[0] + 14, B[1] + 18]} s="B" />
      <T p={[H[0] + 10, H[1] + 17]} s="H" />
      <T p={[A[0] + 45, y - 8]} s="6 cm" size={14} c={HOT} bold />
      <T p={[B[0] - 45, y - 8]} s="6 cm" size={13} c={HOT} />
    </Fig>
  );
}

function H30s10() {
  const O: Pt = [180, 146];
  const r = 128;
  return (
    <Fig h={272} label="50 度で交わる 2 直線 l と m。50 度の角の二等分線と 130 度の角の二等分線が、直角に交わっている" caption="25° ＋ 65° ＝ 90°。2 本の二等分線は垂直に交わる">
      <L a={[24, O[1]]} b={[330, O[1]]} w={1.6} />
      <L a={pol(O, 100, 230)} b={pol(O, r + 6, 50)} w={1.6} />
      <T p={[342, O[1] + 5]} s="ℓ" it />
      <T p={at(O, r + 17, 50)} s="m" it />
      <L a={pol(O, 118, 205)} b={pol(O, 150, 25)} c={ACC} w={1.8} dash="6 4" />
      <L a={pol(O, 96, 295)} b={pol(O, r, 115)} c={HOT} w={2.4} />
      <Arc o={O} r={48} a1={0} a2={25} c={ACC} />
      <Arc o={O} r={48} a1={25} a2={50} c={ACC} />
      <Arc o={O} r={36} a1={50} a2={115} c={HOT} />
      <Arc o={O} r={36} a1={115} a2={180} c={HOT} />
      <T p={at(O, 66, 11)} s="25°" size={12} c={ACC} bold />
      <T p={at(O, 66, 37.5)} s="25°" size={12} c={ACC} bold />
      <T p={at(O, 53, 82)} s="65°" size={12} c={HOT} bold />
      <T p={at(O, 54, 148)} s="65°" size={12} c={HOT} bold />
      <Sq v={O} p={pol(O, 9, 25)} q={pol(O, 9, 115)} />
      <Dot p={O} />
      <T p={[O[0] - 2, O[1] + 24]} s="O" />
    </Fig>
  );
}

export const MG_HINT_FIGURES: Record<string, () => ReactElement> = {
  "<<MGH_29_1>>": H29s1,
  "<<MGH_29_2>>": H29s2,
  "<<MGH_29_3>>": H29s3,
  "<<MGH_29_4>>": H29s4,
  "<<MGH_29_5>>": H29s5,
  "<<MGH_29_6>>": H29s6,
  "<<MGH_29_7>>": H29s7,
  "<<MGH_29_8>>": H29s8,
  "<<MGH_29_9>>": H29s9,
  "<<MGH_29_10>>": H29s10,
  "<<MGH_30_1>>": H30s1,
  "<<MGH_30_2>>": H30s2,
  "<<MGH_30_3>>": H30s3,
  "<<MGH_30_4>>": H30s4,
  "<<MGH_30_5>>": H30s5,
  "<<MGH_30_6>>": H30s6,
  "<<MGH_30_7>>": H30s7,
  "<<MGH_30_8>>": H30s8,
  "<<MGH_30_9>>": H30s9,
  "<<MGH_30_10>>": H30s10,
};
