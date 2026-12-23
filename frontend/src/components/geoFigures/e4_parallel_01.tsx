/**
 * 小学校4年「すい直・平行と四角形」（e4_parallel_01）のヒント3の図 <<EGH_e4_parallel_01_n>>。
 * step1・2・4・8・10 は問題の図（figuresElementary4Geo.tsx）と同じ形・同じ置き方。角度と長さの比は問題の値のまま。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, Tick, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 20%, transparent)";

const at = (o: Pt, r: number, a: number): Pt => {
  const p = pol(o, r, a);
  return [p[0], p[1] + 5];
};
const mid = (a: Pt, b: Pt, dx = 0, dy = 0): Pt => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];
/** 角 a1→a2（反時計回り）の弧と、その中ほどの文字。 */
function Ang({ o, r, a1, a2, s, d, c = INK, size = 14, bold = false }: { o: Pt; r: number; a1: number; a2: number; s: string; d: number; c?: string; size?: number; bold?: boolean }) {
  return (
    <g>
      <Arc o={o} r={r} a1={a1} a2={a2} c={c} w={c === HOT ? 2 : 1.6} />
      <T p={at(o, d, (a1 + a2) / 2)} s={s} c={c} size={size} bold={bold} />
    </g>
  );
}

/* ---------- step1：かたむいた直線アと5本の直線 ---------- */

function H1() {
  const TILT = 20;
  const A0: Pt = [22, 156];
  const lines = [
    { n: "イ", at: 50, deg: 90, lo: -35, hi: 61 },
    { n: "ウ", at: 113, deg: 84, lo: -42, hi: 60 },
    { n: "エ", at: 172, deg: 90, lo: 21, hi: 75 },
    { n: "オ", at: 223, deg: 55, lo: -50, hi: 47 },
    { n: "カ", at: 284, deg: 90, lo: -68, hi: 32 },
  ];
  const U = pol(A0, 113, TILT);
  const E = pol(A0, 172, TILT);
  return (
    <Fig h={208} capSize={14} label="かたむいた直線アと、イからカまでの5本の直線。イ、エ、カが赤く、アと直角に交わる印がついている。エは赤い点線でアまでのばしてある。ウは、直角との間に細いすきまがある" caption="赤い3本が、アと直角に交わる">
      <polygon points={poly(U, pol(U, 60, TILT + 84), pol(U, 60, TILT + 90))} fill={ACC} />
      <L a={A0} b={pol(A0, 320, TILT)} w={2.4} />
      <T p={at(A0, 331, TILT)} s="ア" bold />
      {lines.map((l) => {
        const c = pol(A0, l.at, TILT);
        const hot = l.deg === 90;
        return (
          <g key={l.n}>
            <L a={pol(c, l.lo, TILT + l.deg)} b={pol(c, l.hi, TILT + l.deg)} c={hot ? HOT : INK} w={hot ? 2.4 : 1.6} />
            {hot && <Sq v={c} p={A0} q={pol(c, 20, TILT + 90)} c={HOT} />}
            <T p={at(c, l.hi + 11, TILT + l.deg)} s={l.n} bold c={hot ? HOT : INK} />
          </g>
        );
      })}
      <L a={E} b={pol(E, 21, TILT + 90)} c={HOT} w={2} dash="4 4" />
      <T p={[88, 40]} s="すきま" size={13} c={ACC} />
    </Fig>
  );
}

/* ---------- step2・3：平行な2直線に、ななめの直線が交わる ---------- */

function H2() {
  const yA = 58, yI = 138;
  const P: Pt = [222, yA];
  const R = pol(P, (yI - yA) / Math.sin((70 * Math.PI) / 180), 250);
  return (
    <Fig h={214} capSize={14} label="平行な2本の直線アとイに、直線エがななめに交わった図。エは、アとも、イとも、同じ右上のところで70度。イとの角の70度と、そのとなりの110度が赤い" caption="エは、アともイとも70°で交わる">
      <L a={[24, yA]} b={[330, yA]} w={2} />
      <L a={[24, yI]} b={[330, yI]} w={2} />
      <T p={[344, yA + 5]} s="ア" bold />
      <T p={[344, yI + 5]} s="イ" bold />
      <L a={[72, 26]} b={[72, 172]} c={ACC} w={2} />
      <T p={[72, 18]} s="ウ" bold c={ACC} />
      <Sq v={[72, yA]} p={[80, yA]} q={[72, 0]} c={ACC} />
      <Sq v={[72, yI]} p={[80, yI]} q={[72, 0]} c={ACC} />
      <L a={pol(P, 32, 70)} b={pol(R, 32, 250)} w={2} />
      <T p={at(P, 43, 70)} s="エ" bold />
      <Ang o={P} r={22} a1={0} a2={70} s="70°" d={40} />
      <Ang o={R} r={22} a1={0} a2={70} s="70°" d={40} c={HOT} />
      <Ang o={R} r={16} a1={70} a2={180} s="110°" d={37} c={HOT} size={16} bold />
    </Fig>
  );
}

function H3() {
  const yA = 52, yI = 134;
  const P: Pt = [226, yA];
  const R = pol(P, (yI - yA) / Math.sin((55 * Math.PI) / 180), 235);
  return (
    <Fig h={218} capSize={14} label="平行な2本の直線アとイに、べつの直線がななめに交わった図。アとの角は55度。イとの4つの角は、55度が2つと、赤い125度が2つ" caption="イとの角は、55°が2つと125°が2つ">
      <L a={[24, yA]} b={[330, yA]} w={2} />
      <L a={[24, yI]} b={[330, yI]} w={2} />
      <T p={[344, yA + 5]} s="ア" bold />
      <T p={[344, yI + 5]} s="イ" bold />
      <L a={pol(P, 40, 55)} b={pol(R, 62, 235)} w={2} />
      <Ang o={P} r={24} a1={0} a2={55} s="55°" d={44} />
      <Ang o={R} r={24} a1={0} a2={55} s="55°" d={44} />
      <Ang o={R} r={24} a1={180} a2={235} s="55°" d={44} />
      <Ang o={R} r={17} a1={55} a2={180} s="125°" d={36} c={HOT} size={16} bold />
      <Ang o={R} r={17} a1={235} a2={360} s="125°" d={36} c={HOT} size={16} bold />
    </Fig>
  );
}

/* ---------- step4：方眼の上の5本 ---------- */

function H4() {
  const u = 18;
  const g = (x: number, y: number): Pt => [18 + x * u, 10 + (9 - y) * u];
  // 右へ6ます。オの横の点線は、ウの横の点線と重ならないように少し下げる
  const lines: { n: string; a: Pt; up: number; c: string; low: number }[] = [
    { n: "ア", a: [1, 5], up: 3, c: HOT, low: 0 },
    { n: "イ", a: [1, 2], up: 2, c: ACC, low: 0 },
    { n: "ウ", a: [8, 1], up: 4, c: INK, low: 0 },
    { n: "エ", a: [9, 5], up: 3, c: HOT, low: 0 },
    { n: "オ", a: [11, 1], up: 2, c: ACC, low: 4 },
  ];
  return (
    <Fig h={206} capSize={14} label="ますの上の5本の直線。どれも右へ6ます進む間に、アは3ます、イは2ます、ウは4ます、エは3ます、オは2ます上がる。同じ上がり方のアとエが赤、イとオが青" caption="右へ6ますで、上がり方が同じ2組">
      {Array.from({ length: 19 }, (_, k) => (
        <L key={`v${k}`} a={g(k, 0)} b={g(k, 9)} c={MUTED} w={0.4} />
      ))}
      {Array.from({ length: 10 }, (_, k) => (
        <L key={`h${k}`} a={g(0, k)} b={g(18, k)} c={MUTED} w={0.4} />
      ))}
      {lines.map((l) => {
        const a = g(l.a[0], l.a[1]), b = g(l.a[0] + 6, l.a[1] + l.up), k: Pt = [b[0], a[1] + l.low];
        return (
          <g key={l.n}>
            <L a={[a[0], a[1] + l.low]} b={k} c={l.c} w={1.4} dash="4 3" />
            <L a={k} b={b} c={l.c} w={1.4} dash="4 3" />
            <L a={a} b={b} c={l.c} w={2.6} />
            <T p={[a[0] - 9, a[1] - 4]} s={l.n} bold c={l.c} />
            <T p={[b[0] + 9, (a[1] + b[1]) / 2 + 5]} s={`${l.up}`} bold c={l.c} />
          </g>
        );
      })}
    </Fig>
  );
}

/* ---------- step5・6：平行四辺形 ---------- */

function H5() {
  const u = 19;
  const B: Pt = [52, 152];
  const C: Pt = [B[0] + 11 * u, B[1]], A = pol(B, 7 * u, 65), D: Pt = [A[0] + 11 * u, A[1]];
  return (
    <Fig h={206} capSize={14} label="平行四辺形。下の辺が11センチメートル、左の辺が7センチメートル。向かい合った上の辺も11センチメートル、右の辺も7センチメートルで、赤い。まわりの長さは36センチメートル" caption="向かい合った辺の長さは等しい">
      <polygon points={poly(A, B, C, D)} fill={FILL} />
      <L a={B} b={C} w={2} />
      <L a={A} b={B} w={2} />
      <L a={A} b={D} c={HOT} w={2.8} />
      <L a={D} b={C} c={HOT} w={2.8} />
      <T p={mid(B, C, 0, 19)} s="11cm" />
      <T p={mid(A, B, -26, 2)} s="7cm" />
      <T p={mid(A, D, 0, -8)} s="11cm" c={HOT} />
      <T p={mid(D, C, 26, 8)} s="7cm" c={HOT} />
      <T p={mid(B, D, 0, -6)} s="7＋11が2組で" />
      <T p={mid(B, D, 0, 18)} s="36cm" c={HOT} size={17} bold />
    </Fig>
  );
}

function H6() {
  const B: Pt = [92, 166];
  const A = pol(B, 108, 65);
  const w = 160;
  const C: Pt = [B[0] + w, B[1]], D: Pt = [A[0] + w, A[1]];
  return (
    <Fig h={208} capSize={14} label="平行四辺形の、上の辺と下の辺と左の辺を点線でのばした図。左下の角は65度。左の辺を上へのばすと、上の辺とも65度で交わる。そのとなりの、四角形の角が赤く、115度" caption="上の辺とも65°。合わせて一直線">
      <polygon points={poly(A, B, C, D)} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <L a={[30, A[1]]} b={A} c={MUTED} w={1.6} dash="5 4" />
      <L a={D} b={[336, A[1]]} c={MUTED} w={1.6} dash="5 4" />
      <L a={[30, B[1]]} b={B} c={MUTED} w={1.6} dash="5 4" />
      <L a={C} b={[336, B[1]]} c={MUTED} w={1.6} dash="5 4" />
      <L a={A} b={pol(A, 54, 65)} c={HOT} w={2} dash="6 4" />
      <Ang o={B} r={24} a1={0} a2={65} s="65°" d={44} />
      <Ang o={A} r={24} a1={0} a2={65} s="65°" d={44} c={HOT} />
      <Ang o={A} r={18} a1={-115} a2={0} s="115°" d={41} c={HOT} size={16} bold />
    </Fig>
  );
}

/* ---------- step7・9：ひし形 ---------- */

function H7() {
  const o: Pt = [180, 84];
  const s = 116;
  const x = s * Math.cos((32 * Math.PI) / 180), y = s * Math.sin((32 * Math.PI) / 180);
  const l: Pt = [o[0] - x, o[1]], t: Pt = [o[0], o[1] - y], r: Pt = [o[0] + x, o[1]], b: Pt = [o[0], o[1] + y];
  return (
    <Fig h={188} capSize={14} label="ひし形。4つの辺はみな等しく、どれも13センチメートル。まわりの長さは52センチメートル" caption="同じ長さの辺が4本で、52cm">
      <polygon points={poly(l, t, r, b)} fill={FILL} stroke={HOT} strokeWidth="2.6" strokeLinejoin="round" />
      <Tick a={l} b={t} c={HOT} />
      <Tick a={t} b={r} c={HOT} />
      <Tick a={r} b={b} c={HOT} />
      <Tick a={b} b={l} c={HOT} />
      <T p={mid(l, t, -28, -6)} s="13cm" c={HOT} size={16} bold />
      <T p={mid(t, r, 26, -6)} s="13cm" c={HOT} />
      <T p={mid(r, b, 26, 18)} s="13cm" c={HOT} />
      <T p={mid(b, l, -26, 18)} s="13cm" c={HOT} />
      <T p={[180, 80]} s="まわり" />
      <T p={[180, 100]} s="52cm" />
    </Fig>
  );
}

function H9() {
  const u = 23;
  const o: Pt = [190, 82];
  const l: Pt = [o[0] - 4 * u, o[1]], r: Pt = [o[0] + 4 * u, o[1]], t: Pt = [o[0], o[1] - 3 * u], b: Pt = [o[0], o[1] + 3 * u];
  return (
    <Fig h={222} capSize={14} label="対角線が6センチメートルと8センチメートルのひし形。2本の対角線は、まん中で半分ずつに分かれ、直角に交わる。右上の三角形が赤く、辺は3センチメートル、4センチメートル、5センチメートル" caption="対角線は、まん中で半分に分かれる">
      <polygon points={poly(o, r, t)} fill={RED_FILL} />
      <polygon points={poly(l, t, r, b)} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <L a={l} b={o} w={1.6} />
      <L a={o} b={b} w={1.6} />
      <polygon points={poly(o, r, t)} fill="none" stroke={HOT} strokeWidth="2.6" strokeLinejoin="round" />
      <Sq v={o} p={r} q={t} c={HOT} />
      <T p={mid(o, t, -22, 14)} s="3cm" c={HOT} bold />
      <T p={mid(o, r, -14, 19)} s="4cm" c={HOT} bold />
      <T p={mid(t, r, 24, -4)} s="5cm" c={HOT} bold />
      <L a={[70, t[1]]} b={[o[0] - 6, t[1]]} c={MUTED} w={1} dash="2 3" />
      <L a={[70, b[1]]} b={[o[0] - 6, b[1]]} c={MUTED} w={1} dash="2 3" />
      <Dim a={[74, t[1]]} b={[74, b[1]]} />
      <T p={[50, o[1] + 5]} s="6cm" />
      <Dim a={[l[0], 172]} b={[r[0], 172]} />
      <T p={[o[0], 191]} s="8cm" />
    </Fig>
  );
}

/* ---------- step8：5つの四角形 ---------- */

function H8() {
  const k = 0.8;
  // もとの図の座標を 0.8 倍にし、台形の辺をのばす分だけ下げる
  const p = (x: number, y: number, dx: number, dy: number): Pt => [x * k + dx, y * k + dy];
  const c32 = 52 * Math.cos((32 * Math.PI) / 180), s32 = 52 * Math.sin((32 * Math.PI) / 180);
  const quads: { n: string; ps: Pt[]; two: boolean; at: Pt }[] = [
    { n: "台形", ps: [p(42, 18, 8, 32), p(92, 18, 8, 32), p(122, 72, 8, 32), p(18, 72, 8, 32)], two: false, at: [64, 107] },
    { n: "平行四辺形", ps: [p(186, 18, 6, 32), p(272, 18, 6, 32), p(248, 72, 6, 32), p(162, 72, 6, 32)], two: true, at: [180, 107] },
    { n: "ひし形", ps: [p(322, 45, 4, 32), p(322 + c32, 45 - s32, 4, 32), p(322 + 2 * c32, 45, 4, 32), p(322 + c32, 45 + s32, 4, 32)], two: true, at: [297, 107] },
    { n: "長方形", ps: [p(80, 116, 14, 56), p(176, 116, 14, 56), p(176, 164, 14, 56), p(80, 164, 14, 56)], two: true, at: [116, 206] },
    { n: "正方形", ps: [p(276, 114, 0, 56), p(328, 114, 0, 56), p(328, 166, 0, 56), p(276, 166, 0, 56)], two: true, at: [242, 206] },
  ];
  // 台形の左右の辺をのばして交わる点
  const [A, B, C, D] = quads[0].ps;
  const f = (C[0] - D[0]) / (C[0] - D[0] - (B[0] - A[0]));
  const X: Pt = [D[0] + (A[0] - D[0]) * f, D[1] + (A[1] - D[1]) * f];
  return (
    <Fig h={256} capSize={14} label="台形、平行四辺形、ひし形、長方形、正方形。平行な辺を、同じ色でぬってある。台形は上と下の1組だけで、左と右の辺をのばすと交わる。ほかの4つは2組とも平行" caption="2組とも平行なのは、台形のほかの4つ">
      <L a={A} b={X} c={MUTED} w={1.4} dash="4 3" />
      <L a={B} b={X} c={MUTED} w={1.4} dash="4 3" />
      <Dot p={X} c={MUTED} />
      <T p={[X[0] + 12, X[1] + 7]} s="交わる" size={13} anchor="start" />
      {quads.map((q) => (
        <g key={q.n}>
          <polygon points={poly(...q.ps)} fill={q.two ? FILL : "none"} />
          <L a={q.ps[1]} b={q.ps[2]} c={q.two ? ACC : INK} w={q.two ? 2.8 : 1.6} />
          <L a={q.ps[3]} b={q.ps[0]} c={q.two ? ACC : INK} w={q.two ? 2.8 : 1.6} />
          <L a={q.ps[0]} b={q.ps[1]} c={HOT} w={2.8} />
          <L a={q.ps[2]} b={q.ps[3]} c={HOT} w={2.8} />
          <T p={q.at} s={q.n} size={13} />
          <T p={[q.at[0], q.at[1] + 17]} s={q.two ? "2組" : "1組だけ"} size={14} c={q.two ? HOT : INK} bold={q.two} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step10：台形アイウエ ---------- */

function H10() {
  const u = 23;
  const ax = (36 - 49 + 36) / 12;
  const ay = Math.sqrt(36 - ax * ax);
  const g = (x: number, y: number): Pt => [54 + x * u, 164 - y * u];
  const A = g(ax, ay), I = g(0, 0), U = g(11, 0), E = g(ax + 5, ay), O = g(6, 0);
  return (
    <Fig h={236} capSize={14} label="台形アイウエを、アからウエに平行な直線アオで分けた図。右の平行四辺形から、アオは7センチメートル、オウは5センチメートル。左の三角形の辺イオは6センチメートル。イウは11センチメートル" caption="右は平行四辺形。だからアオは7cm">
      <polygon points={poly(A, O, U, E)} fill={FILL} />
      <polygon points={poly(A, I, O)} fill={RED_FILL} />
      <polygon points={poly(A, I, U, E)} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <L a={I} b={O} c={HOT} w={3} />
      <L a={A} b={O} c={HOT} w={3} />
      <T p={[A[0] - 6, A[1] - 8]} s="ア" bold />
      <T p={[I[0] - 14, I[1] + 6]} s="イ" bold />
      <T p={[U[0] + 14, U[1] + 6]} s="ウ" bold />
      <T p={[E[0] + 6, E[1] - 8]} s="エ" bold />
      <T p={[O[0], O[1] + 19]} s="オ" bold />
      <T p={mid(A, E, 0, -8)} s="5cm" />
      <T p={mid(A, I, -24, 4)} s="6cm" />
      <T p={mid(E, U, 24, 2)} s="7cm" />
      <T p={mid(A, O, 26, 2)} s="7cm" c={HOT} bold />
      <T p={mid(I, O, 0, 19)} s="6cm" c={HOT} bold />
      <T p={mid(O, U, 0, 19)} s="5cm" c={ACC} />
      <Dim a={[I[0], 192]} b={[U[0], 192]} />
      <T p={mid(I, U, 0, 45)} s="11cm" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e4_parallel_01_1>>": H1,
  "<<EGH_e4_parallel_01_2>>": H2,
  "<<EGH_e4_parallel_01_3>>": H3,
  "<<EGH_e4_parallel_01_4>>": H4,
  "<<EGH_e4_parallel_01_5>>": H5,
  "<<EGH_e4_parallel_01_6>>": H6,
  "<<EGH_e4_parallel_01_7>>": H7,
  "<<EGH_e4_parallel_01_8>>": H8,
  "<<EGH_e4_parallel_01_9>>": H9,
  "<<EGH_e4_parallel_01_10>>": H10,
};
