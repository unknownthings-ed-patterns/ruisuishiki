/**
 * 小学校算数 4年「垂直・平行と四角形／直方体と立方体／面積」の図（背骨 docs/elementary_geometry_design.md 系列7〜9）。
 *
 * step1・質的変化 step と、図がないと問題が読めない「条件図」にだけ置く。答えの数・答えの線・答えの印は書かない。
 * 座標は計算で出す（角度は三角関数、長さの比は問題文の cm・m のとおり）。目分量で置かない。
 * 誤った考えを問題文に書く step では、図でも誤りの場所を言わない。
 * 角・直角・長さの印は、問題文が与えたものだけ。キャプションは 4年までの漢字で、問いの形で終える。
 * SVG の中ではふりがなが描けないので、5年以上の字は使わない。aria-label は読み上げ用のプレーンな日本語。
 *
 * Math.tsx の MathBody は E4G_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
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

/** 角の印（点 c、向き from から to まで左回り）。 */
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

/* ===================== e4_parallel_01 ===================== */

const TILT = 20; // 直線アのかたむき
const A0: P = [30, 190];

/** parallel step1：かたむいた直線アと、5本の直線（アとの角度・アからの高さは下の表のとおり）。 */
export function E4GParPerp() {
  // at＝アの左はしからの道のり、deg＝アとの角、lo〜hi＝アから測った、その直線の始まりと終わり
  const lines = [
    { n: "イ", at: 62, deg: 90, lo: -44, hi: 76 },
    { n: "ウ", at: 140, deg: 84, lo: -52, hi: 74 },
    { n: "エ", at: 212, deg: 90, lo: 26, hi: 92 },
    { n: "オ", at: 276, deg: 55, lo: -62, hi: 58 },
    { n: "カ", at: 352, deg: 90, lo: -84, hi: 40 },
  ];
  return (
    <Frame w={440} h={232} label="右上がりにかたむいた直線アと、イからカまでの5本の直線。イ、ウ、オ、カはアと交わっている。エは、アの上のほうにあって、アまでとどいていない" caption="三角じょうぎの直角を当てると？">
      <L a={A0} b={go(A0, TILT, 398)} color={RED} width={2.6} />
      <T p={go(A0, TILT, 410)} text="ア" bold color={RED} />
      {lines.map((l) => {
        const c = go(A0, TILT, l.at);
        return (
          <g key={l.n}>
            <L a={go(c, TILT + l.deg, l.lo)} b={go(c, TILT + l.deg, l.hi)} />
            <T p={go(c, TILT + l.deg, l.hi + 12)} text={l.n} bold />
          </g>
        );
      })}
    </Frame>
  );
}

/** parallel step2・derivation：直線ウに垂直なア・イと、アに70°で交わる直線エ。 */
export function E4GParAngle() {
  const yA = 62;
  const yI = 152;
  const onA: P = [270, yA];
  const k = (yI - yA) / Math.sin(rad(70));
  const onI = go(onA, 250, k);
  return (
    <Frame w={440} h={206} label="横にのびる2本の直線アとイ。どちらも、たての直線ウと直角に交わっている。ななめの直線エが、アと70度で交わり、イとも交わっている。イとエの交わりの、左上の角にはてなの印" caption="直線エは、イとはどんな角度で交わる？">
      <L a={[40, yA]} b={[400, yA]} />
      <L a={[40, yI]} b={[400, yI]} />
      <T p={[414, yA]} text="ア" bold />
      <T p={[414, yI]} text="イ" bold />
      <L a={[92, 24]} b={[92, 192]} color={BLUE} />
      <T p={[92, 12]} text="ウ" bold color={BLUE} />
      <Square c={[92, yA]} deg={0} />
      <Square c={[92, yI]} deg={0} />
      <L a={go(onA, 70, 42)} b={go(onI, 250, 36)} color={RED} />
      <T p={go(onA, 70, 54)} text="エ" bold color={RED} />
      <Arc c={onA} r={24} from={0} to={70} color={RED} />
      <T p={go(onA, 35, 44)} text="70°" />
      <Arc c={onI} r={18} from={70} to={180} color={RED} />
      <T p={go(onI, 125, 33)} text="？" bold color={RED} />
    </Frame>
  );
}

/** parallel step4：方眼の上の5本の直線（はしは、どれも方眼の点の上）。 */
export function E4GParGrid() {
  const u = 22;
  const cols = 18;
  const rows = 9;
  const at = ([x, y]: P): P => [22 + x * u, 10 + (rows - y) * u];
  const lines: { n: string; a: P; b: P }[] = [
    { n: "ア", a: [1, 5], b: [7, 8] },
    { n: "イ", a: [1, 2], b: [7, 4] },
    { n: "ウ", a: [8, 1], b: [14, 5] },
    { n: "エ", a: [9, 5], b: [15, 8] },
    { n: "オ", a: [11, 1], b: [17, 3] },
  ];
  return (
    <Frame w={440} h={218} label="方眼の上に、右上がりの直線がアからオまで5本。アは左はしから右へ6ます、上へ3ます。イは右へ6ます、上へ2ます。ウは右へ6ます、上へ4ます。エは右へ6ます、上へ3ます。オは右へ6ます、上へ2ます" caption="どれとどれが平行？">
      {Array.from({ length: cols + 1 }, (_, k) => (
        <L key={`v${k}`} a={at([k, 0])} b={at([k, rows])} color={MUTED} width={0.6} />
      ))}
      {Array.from({ length: rows + 1 }, (_, k) => (
        <L key={`h${k}`} a={at([0, k])} b={at([cols, k])} color={MUTED} width={0.6} />
      ))}
      {lines.map((l) => {
        const a = at(l.a);
        const b = at(l.b);
        return (
          <g key={l.n}>
            <L a={a} b={b} color={RED} width={2.4} />
            <circle cx={a[0]} cy={a[1]} r={3} fill={RED} />
            <circle cx={b[0]} cy={b[1]} r={3} fill={RED} />
            <T p={[a[0] - 11, a[1] - 9]} text={l.n} bold />
          </g>
        );
      })}
    </Frame>
  );
}

/** parallel step8：5つの四角形（印なし）。 */
export function E4GParQuads() {
  const rh = 52; // ひし形の1辺
  const quads: { n: string; ps: P[]; at: P }[] = [
    { n: "台形", ps: [[42, 18], [92, 18], [122, 72], [18, 72]], at: [70, 90] },
    { n: "平行四辺形", ps: [[186, 18], [272, 18], [248, 72], [162, 72]], at: [217, 90] },
    { n: "ひし形", ps: [[362, 45], go([362, 45], 32, rh), [362 + 2 * rh * Math.cos(rad(32)), 45], go([362, 45], -32, rh)].map(([x, y]) => [x - 40, y] as P), at: [366, 90] },
    { n: "長方形", ps: [[80, 116], [176, 116], [176, 164], [80, 164]], at: [128, 182] },
    { n: "正方形", ps: [[276, 114], [328, 114], [328, 166], [276, 166]], at: [302, 182] },
  ];
  return (
    <Frame w={440} h={196} label="5つの四角形。台形、平行四辺形、ひし形、長方形、正方形が、1つずつならんでいる" caption="向かい合った辺は、のばすと交わる？">
      {quads.map((q) => (
        <g key={q.n}>
          <polygon points={pts(q.ps)} fill={SAND} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <T p={q.at} text={q.n} size={13} />
        </g>
      ))}
    </Frame>
  );
}

/** parallel step10：台形アイウエ（アエ5・アイ6・イウ11・ウエ7）と、アから辺ウエに平行な直線アオ。 */
export function E4GParTrap() {
  const u = 27;
  // イを (0,0)、オを (6,0) とすると、アイ6・アオ7 から アの場所が決まる
  const ax = (36 - 49 + 36) / 12;
  const ay = Math.sqrt(36 - ax * ax);
  const at = (x: number, y: number): P => [72 + x * u, 180 - y * u];
  const A = at(ax, ay);
  const I = at(0, 0);
  const U = at(11, 0);
  const E = at(ax + 5, ay);
  const O = at(6, 0);
  const mid = (p: P, q: P, dx: number, dy: number): P => [(p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy];
  return (
    <Frame w={440} h={226} label="台形アイウエ。上の辺アエが5センチメートル、左の辺アイが6センチメートル、下の辺イウが11センチメートル、右の辺ウエが7センチメートル。アから辺ウエに平行な点線をひき、下の辺と交わった点がオ" caption="点線の右がわは、どんな四角形？">
      <polygon points={pts([A, I, U, E])} fill={SAND} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <L a={A} b={O} color={RED} width={2.2} dash="6 5" />
      <T p={[A[0] - 6, A[1] - 13]} text="ア" bold />
      <T p={[I[0] - 14, I[1] + 2]} text="イ" bold />
      <T p={[U[0] + 14, U[1] + 2]} text="ウ" bold />
      <T p={[E[0] + 6, E[1] - 13]} text="エ" bold />
      <T p={[O[0], O[1] + 14]} text="オ" bold color={RED} />
      <T p={mid(A, E, 0, -13)} text="5cm" />
      <T p={mid(A, I, -24, 0)} text="6cm" />
      <T p={mid(E, U, 24, 0)} text="7cm" />
      <L a={[I[0], 208]} b={[U[0], 208]} color={MUTED} width={1.2} />
      <L a={[I[0], 203]} b={[I[0], 213]} color={MUTED} width={1.2} />
      <L a={[U[0], 203]} b={[U[0], 213]} color={MUTED} width={1.2} />
      <T p={[(I[0] + U[0]) / 2, 219]} text="11cm" />
    </Frame>
  );
}

/* ===================== e4_cuboid_01 ===================== */

/** 見取図：左前の下のかどを o、横 w・たて d・高さ h（単位 u）。おく行きは半分の長さで 45°にかく。 */
function box(o: P, w: number, d: number, h: number, u: number) {
  const q = (x: number, y: number, z: number): P => [o[0] + x * u + y * u * 0.5 * Math.cos(rad(45)), o[1] - z * u - y * u * 0.5 * Math.sin(rad(45))];
  const c = { a: q(0, 0, 0), b: q(w, 0, 0), c: q(w, d, 0), d: q(0, d, 0), e: q(0, 0, h), f: q(w, 0, h), g: q(w, d, h), h: q(0, d, h) };
  const seen: [P, P][] = [[c.a, c.b], [c.b, c.c], [c.a, c.e], [c.b, c.f], [c.c, c.g], [c.e, c.f], [c.f, c.g], [c.g, c.h], [c.h, c.e]];
  const hidden: [P, P][] = [[c.a, c.d], [c.d, c.c], [c.d, c.h]];
  return { q, c, seen, hidden };
}

/** cuboid step1：たて4cm・横6cm・高さ3cm の見取図。 */
export function E4GBoxSketch() {
  const b = box([98, 170], 6, 4, 3, 34);
  return (
    <Frame w={440} h={196} label="直方体の見取図。横6センチメートル、たて4センチメートル、高さ3センチメートル。見えない辺は点線" caption="見えていない面は、どんな長方形？">
      <polygon points={pts([b.c.a, b.c.b, b.c.c, b.c.g, b.c.h, b.c.e])} fill={SAND} />
      {b.hidden.map(([p, q], k) => <L key={`h${k}`} a={p} b={q} color={MUTED} width={1.5} dash="5 5" />)}
      {b.seen.map(([p, q], k) => <L key={`s${k}`} a={p} b={q} />)}
      <T p={[(b.c.a[0] + b.c.b[0]) / 2, b.c.a[1] + 15]} text="6cm" />
      <T p={[(b.c.b[0] + b.c.c[0]) / 2 + 10, (b.c.b[1] + b.c.c[1]) / 2 + 11]} text="4cm" anchor="start" />
      <T p={[b.c.a[0] - 10, (b.c.a[1] + b.c.e[1]) / 2]} text="3cm" anchor="end" />
    </Frame>
  );
}

/** cuboid step4・derivation：直方体（6×4×3）の展開図。横にならぶ4つの面と、上と下に1つずつ。 */
export function E4GBoxNet() {
  const u = 18;
  const x0 = 40;
  const y0 = 84;
  const faces: { n: string; x: number; y: number; w: number; h: number }[] = [
    { n: "あ", x: 0, y: 0, w: 6, h: 3 },
    { n: "い", x: 6, y: 0, w: 4, h: 3 },
    { n: "う", x: 10, y: 0, w: 6, h: 3 },
    { n: "え", x: 16, y: 0, w: 4, h: 3 },
    { n: "お", x: 0, y: -4, w: 6, h: 4 },
    { n: "か", x: 10, y: 3, w: 6, h: 4 },
  ];
  return (
    <Frame w={440} h={220} label="直方体の展開図。長方形あ、い、う、えが左から横に1列にならぶ。あの上にお、うの下にかがつながっている" caption="組み立てると、それぞれの面はどこへ行く？">
      {faces.map((f) => (
        <g key={f.n}>
          <rect x={x0 + f.x * u} y={y0 + f.y * u} width={f.w * u} height={f.h * u} fill={f.n === "あ" ? WARM : SAND} stroke={INK} strokeWidth="1.8" />
          <T p={[x0 + (f.x + f.w / 2) * u, y0 + (f.y + f.h / 2) * u]} text={f.n} size={17} bold />
        </g>
      ))}
    </Frame>
  );
}

/** cuboid step6：正方形6つをつないだ図、6つ。 */
export function E4GBoxCubeNets() {
  const u = 21;
  const nets: { n: string; at: P; cells: P[] }[] = [
    { n: "ア", at: [30, 14], cells: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]] },
    { n: "イ", at: [188, 14], cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]] },
    { n: "ウ", at: [320, 14], cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]] },
    { n: "エ", at: [30, 112], cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 0]] },
    { n: "オ", at: [176, 112], cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]] },
    { n: "カ", at: [320, 112], cells: [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]] },
  ];
  return (
    <Frame w={440} h={186} label="同じ大きさの正方形を6つつないだ図が、アからカまで6つ。アとエとオは横に4つならんだ列があり、イは2つずつ3列、ウは階だんの形、カは横に3つならんだ列がある" caption="頭の中で組み立てると、重なる面はない？">
      {nets.map((t) => (
        <g key={t.n}>
          {t.cells.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={t.at[0] + x * u} y={t.at[1] + y * u} width={u} height={u} fill={SAND} stroke={INK} strokeWidth="1.5" />
          ))}
          <T p={[t.at[0] - 14, t.at[1] + 10]} text={t.n} bold />
        </g>
      ))}
    </Frame>
  );
}

/** cuboid step7：直方体の形の部屋（横6m・たて4m・高さ3m）と、もとにするすみア。いすは（横2m、たて3m、高さ0m）。 */
export function E4GBoxRoom() {
  const b = box([98, 172], 6, 4, 3, 36);
  const s = b.q(2, 3, 0);
  return (
    <Frame w={440} h={200} label="直方体の形をした部屋。左の手前のゆかのすみが点ア。アから横に6メートル、たてに4メートル、上に3メートル。ゆかの上に、いすの場所を表す点がある" caption="アからいちばん遠いすみは、どこ？">
      <polygon points={pts([b.c.a, b.c.b, b.c.c, b.c.d])} fill={SAND} />
      {b.hidden.map(([p, q], k) => <L key={`h${k}`} a={p} b={q} color={MUTED} width={1.5} dash="5 5" />)}
      {b.seen.map(([p, q], k) => <L key={`s${k}`} a={p} b={q} />)}
      <L a={b.q(2, 0, 0)} b={s} color={BLUE} width={1.4} dash="3 4" />
      <L a={b.q(0, 3, 0)} b={s} color={BLUE} width={1.4} dash="3 4" />
      <circle cx={r2(s[0])} cy={r2(s[1])} r={4.5} fill={BLUE} />
      <T p={[s[0] + 10, s[1] + 1]} text="いす" anchor="start" size={13} color={BLUE} />
      <circle cx={r2(b.c.a[0])} cy={r2(b.c.a[1])} r={5} fill={RED} />
      <T p={[b.c.a[0] - 14, b.c.a[1] + 8]} text="ア" bold color={RED} />
      <T p={[(b.c.a[0] + b.c.b[0]) / 2, b.c.a[1] + 15]} text="横6m" />
      <T p={[(b.c.b[0] + b.c.c[0]) / 2 + 10, (b.c.b[1] + b.c.c[1]) / 2 + 11]} text="たて4m" anchor="start" />
      <T p={[b.c.a[0] - 10, (b.c.a[1] + b.c.e[1]) / 2]} text="高さ3m" anchor="end" />
    </Frame>
  );
}

/* ===================== e4_area_01 ===================== */

/** 長方形の外に置く長さ（上下左右）。 */
function Side({ x, y, w, h, side, text }: { x: number; y: number; w: number; h: number; side: "left" | "bottom"; text: string }) {
  return side === "left" ? <T p={[x - 9, y + h / 2]} text={text} anchor="end" /> : <T p={[x + w / 2, y + h + 15]} text={text} />;
}

/** area step1・derivation：たて3cm・横5cm の長方形。1cm²のますは左はしの1列だけ。 */
export function E4GAreaColumn() {
  const u = 42;
  const x = 118;
  const y = 12;
  return (
    <Frame w={440} h={164} label="たて3センチメートル、横5センチメートルの長方形。左はしに、1辺が1センチメートルの正方形が、たてに3つならんでいる" caption="同じ列は、右はしまでいくつならぶ？">
      {[0, 1, 2].map((k) => (
        <rect key={k} x={x} y={y + k * u} width={u} height={u} fill={WARM} stroke={INK} strokeWidth="1" />
      ))}
      <T p={[x + u / 2, y + u / 2]} text="1cm²" size={13} />
      <rect x={x} y={y} width={5 * u} height={3 * u} fill="none" stroke={INK} strokeWidth="2" />
      <Side x={x} y={y} w={5 * u} h={3 * u} side="left" text="3cm" />
      <Side x={x} y={y} w={5 * u} h={3 * u} side="bottom" text="5cm" />
    </Frame>
  );
}

/** area step5：まわりがどちらも20cmの、2つの長方形。 */
export function E4GAreaTwo() {
  const u = 20;
  return (
    <Frame w={440} h={132} label="左に、たて4センチメートル、横6センチメートルの長方形あ。右に、たて2センチメートル、横8センチメートルの長方形い" caption="同じひもでかこんだ2つ。広さは？">
      <rect x={52} y={20} width={6 * u} height={4 * u} fill={WARM} stroke={INK} strokeWidth="2" />
      <T p={[52 + 3 * u, 20 + 2 * u]} text="あ" size={17} bold />
      <Side x={52} y={20} w={6 * u} h={4 * u} side="left" text="4cm" />
      <Side x={52} y={20} w={6 * u} h={4 * u} side="bottom" text="6cm" />
      <rect x={248} y={40} width={8 * u} height={2 * u} fill={BLUE_FILL} stroke={INK} strokeWidth="2" />
      <T p={[248 + 4 * u, 40 + u]} text="い" size={17} bold />
      <Side x={248} y={40} w={8 * u} h={2 * u} side="left" text="2cm" />
      <Side x={248} y={40} w={8 * u} h={2 * u} side="bottom" text="8cm" />
    </Frame>
  );
}

/** area step6：たて8cm・横10cm の長方形の右上から、たて3cm・横4cm を切り取った形。 */
export function E4GAreaCut() {
  const u = 19;
  const x = 118;
  const y = 14;
  const at = (a: number, b: number): P => [x + a * u, y + b * u];
  return (
    <Frame w={440} h={190} label="たて8センチメートル、横10センチメートルの長方形の右上のかどから、たて3センチメートル、横4センチメートルの長方形を切り取った形" caption="長方形だけで考えられないかな？">
      <polygon points={pts([at(0, 0), at(6, 0), at(6, 3), at(10, 3), at(10, 8), at(0, 8)])} fill={WARM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polyline points={pts([at(6, 0), at(10, 0), at(10, 3)])} fill="none" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 5" />
      <Side x={x} y={y} w={10 * u} h={8 * u} side="left" text="8cm" />
      <Side x={x} y={y} w={10 * u} h={8 * u} side="bottom" text="10cm" />
      <T p={[x + 6 * u - 8, y + 1.5 * u]} text="3cm" anchor="end" />
      <T p={[x + 8 * u, y + 3 * u + 14]} text="4cm" />
    </Frame>
  );
}

/** area step7：1辺1mの正方形と、すみに1辺10cmの正方形1つ。 */
export function E4GAreaMeter() {
  const s = 180;
  const x = 130;
  const y = 12;
  return (
    <Frame w={440} h={216} label="1辺が1メートルの正方形。左下のすみに、1辺が10センチメートルの小さい正方形が1つかいてある" caption="小さい正方形は、何まいでうまる？">
      <rect x={x} y={y} width={s} height={s} fill={SAND} stroke={INK} strokeWidth="2" />
      <rect x={x} y={y + s - s / 10} width={s / 10} height={s / 10} fill={RED} fillOpacity="0.55" stroke={INK} strokeWidth="1" />
      <T p={[x + s / 10 + 8, y + s - s / 20]} text="1辺10cm" anchor="start" size={13} />
      <Side x={x} y={y} w={s} h={s} side="left" text="1m" />
      <Side x={x} y={y} w={s} h={s} side="bottom" text="1m" />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E4G_FIGURES: Record<string, () => ReactElement> = {
  "<<E4G_PAR_PERP>>": E4GParPerp,
  "<<E4G_PAR_ANGLE>>": E4GParAngle,
  "<<E4G_PAR_GRID>>": E4GParGrid,
  "<<E4G_PAR_QUADS>>": E4GParQuads,
  "<<E4G_PAR_TRAP>>": E4GParTrap,
  "<<E4G_BOX_SKETCH>>": E4GBoxSketch,
  "<<E4G_BOX_NET>>": E4GBoxNet,
  "<<E4G_BOX_CUBE_NETS>>": E4GBoxCubeNets,
  "<<E4G_BOX_ROOM>>": E4GBoxRoom,
  "<<E4G_AREA_COLUMN>>": E4GAreaColumn,
  "<<E4G_AREA_TWO>>": E4GAreaTwo,
  "<<E4G_AREA_CUT>>": E4GAreaCut,
  "<<E4G_AREA_METER>>": E4GAreaMeter,
};
