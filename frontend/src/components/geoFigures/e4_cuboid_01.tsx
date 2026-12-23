/**
 * 小学校4年「直方体と立方体」（e4_cuboid_01）のヒント3の図 <<EGH_e4_cuboid_01_n>>。
 * 見取図は問題の図（figuresElementary4Geo.tsx の box）と同じかき方：おく行きは半分の長さで45°、見えない辺は点線。辺の比は問題の値のまま。
 * step4 の箱と step6 の面の行き先は、展開図をおって確かめた場所（step6 は foldNet で計算）。
 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 24%, transparent)";
type Edge = [Pt, Pt];

/** 左前の下のかどを o、横 w・たて d・高さ h（1単位 u px）の箱。 */
function box(o: Pt, w: number, d: number, h: number, u: number) {
  const k = 0.5 * Math.SQRT1_2 * u;
  const q = (x: number, y: number, z: number): Pt => [o[0] + x * u + y * k, o[1] - z * u - y * k];
  const c = { a: q(0, 0, 0), b: q(w, 0, 0), c: q(w, d, 0), d: q(0, d, 0), e: q(0, 0, h), f: q(w, 0, h), g: q(w, d, h), h: q(0, d, h) };
  const seen: Edge[] = [[c.a, c.b], [c.b, c.c], [c.a, c.e], [c.b, c.f], [c.c, c.g], [c.e, c.f], [c.f, c.g], [c.g, c.h], [c.h, c.e]];
  const hidden: Edge[] = [[c.a, c.d], [c.d, c.c], [c.d, c.h]];
  return { q, c, seen, hidden };
}
type Box = ReturnType<typeof box>;

const Edges = ({ b, c = INK, w = 1.8 }: { b: Box; c?: string; w?: number }) => (
  <g>
    {b.hidden.map(([p, q], k) => <L key={`h${k}`} a={p} b={q} c={c === INK ? MUTED : c} w={w * 0.8} dash="5 4" />)}
    {b.seen.map(([p, q], k) => <L key={`s${k}`} a={p} b={q} c={c} w={w} />)}
  </g>
);
const mid = (a: Pt, b: Pt, dx = 0, dy = 0): Pt => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];
/** 横・たて・高さの長さ（たて＝右下の辺の外、高さ＝左の外）。 */
const Sizes = ({ b, w, d, h, c = INK }: { b: Box; w: string; d: string; h: string; c?: string }) => (
  <g>
    <T p={mid(b.c.a, b.c.b, 0, 19)} s={w} c={c} />
    <T p={mid(b.c.b, b.c.c, 8, 14)} s={d} c={c} anchor="start" />
    <T p={mid(b.c.a, b.c.e, -8, 5)} s={h} c={c} anchor="end" />
  </g>
);

function H1() {
  const b = box([80, 146], 6, 4, 3, 29);
  const { a, b: B, c, d, e, f, g, h } = b.c;
  return (
    <Fig h={196} capSize={14} label="横6センチメートル、たて4センチメートル、高さ3センチメートルの直方体の見取図。上の面と、かくれている下の面が赤く、どちらもたて4センチメートル、横6センチメートル" caption="上の面と、その真下のかくれた面">
      <polygon points={poly(e, f, g, h)} fill={RED_FILL} />
      <polygon points={poly(a, B, c, d)} fill={RED_FILL} />
      <Edges b={b} />
      <polygon points={poly(e, f, g, h)} fill="none" stroke={HOT} strokeWidth="2.6" strokeLinejoin="round" />
      <L a={a} b={B} c={HOT} w={2.6} />
      <L a={B} b={c} c={HOT} w={2.6} />
      <L a={c} b={d} c={HOT} w={2} dash="5 4" />
      <L a={d} b={a} c={HOT} w={2} dash="5 4" />
      <T p={mid(e, g, 0, 5)} s="上" c={HOT} bold />
      <T p={mid(a, c, 0, 5)} s="下" c={HOT} bold />
      <Sizes b={b} w="6cm" d="4cm" h="3cm" />
    </Fig>
  );
}

function H2() {
  const b = box([22, 136], 6, 4, 3, 28);
  const { a, b: B, c, d, e, f, g, h } = b.c;
  const groups: { c: string; seen: Edge[]; hid: Edge }[] = [
    { c: HOT, seen: [[B, c], [f, g], [e, h]], hid: [a, d] },
    { c: ACC, seen: [[a, B], [e, f], [h, g]], hid: [d, c] },
    { c: INK, seen: [[a, e], [B, f], [c, g]], hid: [d, h] },
  ];
  return (
    <Fig h={192} capSize={14} label="直方体の12本の辺を、3つの色に分けた図。たて4センチメートルの赤い辺が4本、横6センチメートルの青い辺が4本、のこりの、高さ3センチメートルの辺が4本" caption="同じ長さの辺が、4本ずつある">
      {groups.map((s, i) => (
        <g key={i}>
          <L a={s.hid[0]} b={s.hid[1]} c={s.c} w={2} dash="5 4" />
          {s.seen.map(([p, q], k) => <L key={k} a={p} b={q} c={s.c} w={2.8} />)}
        </g>
      ))}
      <T p={[298, 40]} s="たて4cmが4本" c={HOT} bold />
      <T p={[298, 66]} s="横6cmが4本" c={ACC} bold />
      <T p={[298, 92]} s="高さ3cmが4本" bold />
      <T p={[298, 126]} s="全部で" />
      <T p={[298, 149]} s="52cm" c={HOT} size={17} bold />
    </Fig>
  );
}

function H3() {
  const b = box([60, 138], 1, 1, 1, 92);
  return (
    <Fig h={192} capSize={14} label="立方体の見取図。12本の辺がみな赤く、どれも7センチメートル。すべての辺を合わせると84センチメートル" caption="12本の辺が、みな同じ長さ">
      <Edges b={b} c={HOT} w={2.6} />
      <Sizes b={b} w="7cm" d="7cm" h="7cm" c={HOT} />
      <T p={[286, 60]} s="12本で84cm" />
      <T p={[286, 92]} s="1本は" />
      <T p={[286, 115]} s="7cm" c={HOT} size={17} bold />
    </Fig>
  );
}

function H4() {
  const u = 14;
  const x0 = 40, y0 = 64;
  const faces: { n: string; x: number; y: number; w: number; h: number; hot: boolean }[] = [
    { n: "あ", x: 0, y: 0, w: 6, h: 3, hot: false },
    { n: "い", x: 6, y: 0, w: 4, h: 3, hot: true },
    { n: "う", x: 10, y: 0, w: 6, h: 3, hot: false },
    { n: "え", x: 16, y: 0, w: 4, h: 3, hot: true },
    { n: "お", x: 0, y: -4, w: 6, h: 4, hot: true },
    { n: "か", x: 10, y: 3, w: 6, h: 4, hot: true },
  ];
  // 「あ」をゆかにおくと、横6・たて3・高さ4 の箱。い＝右、お＝おく、う＝上、え＝左、か＝手前
  const b = box([124, 296], 6, 3, 4, 18);
  const { a, b: B, c, e, f, g, h } = b.c;
  const side: Pt = mid(a, h, 0, 0);
  const back: Pt = [mid(e, g)[0] + 34, h[1] + 12];
  const floor: Pt = mid(a, B, -8, -3);
  return (
    <Fig h={354} capSize={14} label="直方体を開いた図と、それを組み立てた箱。あが下、うが上。赤い、いは右、えは左、おはおく、かは手前に、まっすぐ立っている" caption="い・え・お・かが、あに直角に立つ">
      {faces.map((s) => (
        <g key={s.n}>
          <rect x={x0 + s.x * u} y={y0 + s.y * u} width={s.w * u} height={s.h * u} fill={s.hot ? RED_FILL : FILL} stroke={INK} strokeWidth="1.6" />
          <T p={[x0 + (s.x + s.w / 2) * u, y0 + (s.y + s.h / 2) * u + 6]} s={s.n} size={16} bold c={s.hot ? HOT : INK} />
        </g>
      ))}
      <T p={[72, 190]} s="組み立てると" />
      <polygon points={poly(a, B, f, e)} fill={RED_FILL} />
      <polygon points={poly(B, c, g, f)} fill={RED_FILL} />
      <polygon points={poly(e, f, g, h)} fill={FILL} />
      <Edges b={b} />
      <T p={mid(a, f, 0, 6)} s="か" size={16} bold c={HOT} />
      <T p={mid(B, g, 0, 6)} s="い" size={15} bold c={HOT} />
      <T p={mid(e, g, 0, 5)} s="う" size={15} bold />
      <L a={[88, side[1]]} b={side} c={MUTED} w={1.2} />
      <Dot p={side} c={HOT} />
      <T p={[78, side[1] + 6]} s="え" size={16} bold c={HOT} />
      <T p={[78, side[1] + 23]} s="左" size={13} />
      <L a={[back[0], 199]} b={back} c={MUTED} w={1.2} />
      <Dot p={back} c={HOT} />
      <T p={[back[0], 193]} s="お" size={16} bold c={HOT} />
      <T p={[back[0] + 28, 193]} s="おく" size={13} />
      <L a={[floor[0], 310]} b={floor} c={MUTED} w={1.2} />
      <Dot p={floor} />
      <T p={[floor[0], 324]} s="あ" size={16} bold />
      <T p={[floor[0] + 20, 324]} s="下" size={13} />
    </Fig>
  );
}

function H5() {
  const b = box([92, 156], 6, 4, 4, 27);
  const { a, b: B, c, d, e, f, g, h } = b.c;
  return (
    <Fig h={190} capSize={14} label="直方体の見取図。えらんだ辺は左の手前の高さの辺で、青い。同じ向きの赤い辺が、右の手前、右のおく、左のおくに1本ずつあって、3本" caption="同じ向きの辺は、ほかに3本">
      <Edges b={b} />
      <L a={a} b={e} c={ACC} w={4} />
      <L a={B} b={f} c={HOT} w={3.4} />
      <L a={c} b={g} c={HOT} w={3.4} />
      <L a={d} b={h} c={HOT} w={2.8} dash="6 4" />
      <T p={[44, mid(a, e)[1] - 2]} s="えらんだ" c={ACC} bold />
      <T p={[44, mid(a, e)[1] + 17]} s="辺" c={ACC} bold />
      <T p={mid(B, f, -11, 5)} s="1" c={HOT} size={16} bold />
      <T p={mid(c, g, 12, 5)} s="2" c={HOT} size={16} bold />
      <T p={mid(d, h, 12, 5)} s="3" c={HOT} size={16} bold />
    </Fig>
  );
}

/* ---------- step6：正方形6つを立方体の6つの面におる ---------- */

const OPP: Record<string, string> = { 上: "下", 下: "上", 左: "右", 右: "左", 前: "後", 後: "前" };
/** start を「前」において、つながったますを順におったとき、それぞれのますが行く面。 */
function foldNet(cells: Pt[], start: Pt): Record<string, string> {
  const key = (p: Pt) => `${p[0]},${p[1]}`;
  const has = new Set(cells.map(key));
  const out: Record<string, string> = {};
  const queue: { p: Pt; face: string; up: string; right: string }[] = [{ p: start, face: "前", up: "上", right: "右" }];
  while (queue.length) {
    const s = queue.shift();
    if (!s || !has.has(key(s.p)) || out[key(s.p)]) continue;
    out[key(s.p)] = s.face;
    const [x, y] = s.p;
    queue.push(
      { p: [x + 1, y], face: s.right, up: s.up, right: OPP[s.face] },
      { p: [x - 1, y], face: OPP[s.right], up: s.up, right: s.face },
      { p: [x, y - 1], face: s.up, up: OPP[s.face], right: s.right },
      { p: [x, y + 1], face: OPP[s.up], up: s.face, right: s.right },
    );
  }
  return out;
}

const NETS: { n: string; at: Pt; cells: Pt[]; start: Pt; bad?: "point" | "same" }[] = [
  { n: "ア", at: [24, 12], cells: [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], start: [0, 1] },
  { n: "イ", at: [152, 12], cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], start: [0, 0], bad: "point" },
  { n: "ウ", at: [262, 12], cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], start: [1, 1] },
  { n: "エ", at: [24, 122], cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 0]], start: [0, 1], bad: "same" },
  { n: "オ", at: [143, 122], cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]], start: [0, 1] },
  { n: "カ", at: [262, 122], cells: [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], start: [1, 1] },
];

function H6() {
  const u = 22;
  return (
    <Fig h={236} capSize={14} label="アからカまでの6つの図の、どの正方形がどの面になるかをかいた図。ア、ウ、オ、カは、上、下、左、右、前、後の6つがそろう。エは上が2つあって重なり、下がない。イは1つの点のまわりに正方形が4つ集まっていて、おると重なる" caption="6つの面が、1つずつそろえば箱になる">
      {NETS.map((t) => {
        const face = foldNet(t.cells, t.start);
        const g = (x: number, y: number): Pt => [t.at[0] + x * u, t.at[1] + y * u];
        const low = t.at[1] + (t.bad === "point" ? 2 : t.bad === "same" ? 2 : 3) * u;
        return (
          <g key={t.n}>
            {t.cells.map(([x, y]) => {
              const f = face[`${x},${y}`];
              const twice = t.bad === "same" && Object.values(face).filter((v) => v === f).length > 1;
              return (
                <g key={`${x}-${y}`}>
                  <rect x={g(x, y)[0]} y={g(x, y)[1]} width={u} height={u} fill={twice ? RED_FILL : t.bad ? "none" : FILL} stroke={INK} strokeWidth="1.4" />
                  {t.bad !== "point" && <T p={[g(x, y)[0] + u / 2, g(x, y)[1] + 16]} s={f} size={14} c={twice ? HOT : INK} bold={twice} />}
                </g>
              );
            })}
            {t.bad === "point" && [1, 2].map((x) => <circle key={x} cx={g(x, 1)[0]} cy={g(x, 1)[1]} r="4.5" fill={HOT} />)}
            <T p={[t.at[0] - 11, t.at[1] + 15]} s={t.n} bold />
            <T p={[t.at[0] + (t.bad === "point" ? 1.5 : 2) * u, low + 18]} s={t.bad ? "重なる" : "箱になる"} c={t.bad ? HOT : ACC} bold />
          </g>
        );
      })}
    </Fig>
  );
}

function H7() {
  const b = box([76, 166], 6, 4, 3, 30);
  const { a, b: B, c, d, g } = b.c;
  const s = b.q(2, 3, 0);
  return (
    <Fig h={216} capSize={14} label="直方体の形をした部屋。点アから、横に6メートル、たてに4メートル、上に3メートル進む赤い矢じるしが、いちばん遠いすみにとどいている。いすは、横2メートル、たて3メートル、高さ0メートルのところ" caption="横、たて、高さの順に進む">
      <polygon points={poly(a, B, c, d)} fill={FILL} />
      <Edges b={b} />
      <L a={b.q(2, 0, 0)} b={s} c={ACC} w={1.3} dash="3 3" />
      <L a={b.q(0, 3, 0)} b={s} c={ACC} w={1.3} dash="3 3" />
      <Dot p={s} c={ACC} />
      <T p={[s[0] + 9, s[1] + 5]} s="いす" size={13} c={ACC} anchor="start" />
      {([[a, B], [B, c], [c, g]] as Edge[]).map(([p, q], k) => (
        <g key={k}>
          <L a={p} b={q} c={HOT} w={3} />
          <Head from={p} to={q} c={HOT} s={11} />
        </g>
      ))}
      <Dot p={a} />
      <T p={[a[0] - 13, a[1] + 8]} s="ア" bold />
      <circle cx={g[0]} cy={g[1]} r="5" fill={HOT} />
      <T p={[g[0] - 8, g[1] - 11]} s="いちばん遠いすみ" c={HOT} bold />
      <T p={mid(a, B, 0, 20)} s="横6m" c={HOT} />
      <T p={mid(B, c, 9, 15)} s="たて4m" c={HOT} anchor="start" />
      <T p={mid(c, g, 9, 5)} s="高さ3m" c={HOT} anchor="start" />
    </Fig>
  );
}

function H8() {
  const { q } = box([44, 200], 8, 2, 7, 23);
  const O = q(0, 0, 0), S = q(5, 2, 1), M = q(8, 2, 1), E = q(8, 2, 7);
  return (
    <Fig h={250} capSize={14} label="もとのすみから、横5メートル、たて2メートル、高さ1メートルのところがはじめの場所。そこから赤い矢じるしが、横に3メートル、真上に6メートル進む。今の場所は、横8メートル、たて2メートル、高さ7メートル" caption="変わったのは、横と高さだけ">
      <L a={O} b={q(9.4, 0, 0)} c={MUTED} w={1.4} />
      <L a={O} b={q(0, 5, 0)} c={MUTED} w={1.4} />
      <L a={O} b={q(0, 0, 7.4)} c={MUTED} w={1.4} />
      <L a={O} b={q(5, 0, 0)} c={ACC} w={2.4} />
      <L a={q(5, 0, 0)} b={q(5, 2, 0)} c={ACC} w={2.4} />
      <L a={q(5, 2, 0)} b={S} c={ACC} w={2.4} />
      <T p={mid(O, q(5, 0, 0), 14, 19)} s="横5m" c={ACC} />
      <T p={[q(5, 0, 0)[0] + 20, q(5, 0, 0)[1] - 5]} s="たて2m" c={ACC} anchor="start" size={13} />
      <T p={[S[0] - 8, S[1] + 17]} s="高さ1m" c={ACC} anchor="end" size={13} />
      <L a={S} b={M} c={HOT} w={2.8} />
      <Head from={S} to={M} c={HOT} s={10} />
      <L a={M} b={E} c={HOT} w={2.8} />
      <Head from={M} to={E} c={HOT} s={11} />
      <Dot p={S} c={ACC} />
      <Dot p={O} />
      <T p={[O[0] + 4, O[1] + 19]} s="もとのすみ" size={13} />
      <T p={[S[0] - 6, S[1] - 9]} s="はじめ" c={ACC} />
      <T p={mid(S, M, 0, -8)} s="3m" c={HOT} />
      <T p={mid(M, E, -8, 5)} s="6m" c={HOT} anchor="end" />
      <circle cx={E[0]} cy={E[1]} r="5" fill={HOT} />
      <T p={[E[0] + 14, E[1] + 5]} s="今の場所" c={HOT} bold anchor="start" />
      <T p={[E[0] + 14, E[1] + 29]} s="横8m" anchor="start" />
      <T p={[E[0] + 14, E[1] + 49]} s="たて2m" anchor="start" />
      <T p={[E[0] + 14, E[1] + 69]} s="高さ7m" anchor="start" />
    </Fig>
  );
}

function H9() {
  const b = box([66, 172], 3, 3, 5, 26);
  const { a, b: B, c, d, e, f, g, h } = b.c;
  return (
    <Fig h={222} capSize={14} label="たて3センチメートル、横3センチメートル、高さ5センチメートルの直方体。上と下の赤い面が正方形2まい。まわりの面が長方形4まい" caption="たて3cm、横3cm、高さ5cmの箱">
      <polygon points={poly(e, f, g, h)} fill={RED_FILL} />
      <polygon points={poly(a, B, c, d)} fill={RED_FILL} />
      <Edges b={b} />
      <Sizes b={b} w="3cm" d="3cm" h="5cm" />
      <L a={mid(e, g, 6, 0)} b={[214, 34]} c={HOT} w={1.2} />
      <L a={mid(a, c, 6, 0)} b={[214, 152]} c={HOT} w={1.2} />
      <Dot p={mid(e, g, 6, 0)} c={HOT} />
      <Dot p={mid(a, c, 6, 0)} c={HOT} />
      <T p={[220, 39]} s="正方形（上の面）" c={HOT} anchor="start" />
      <T p={[220, 157]} s="正方形（下の面）" c={HOT} anchor="start" />
      <T p={[220, 90]} s="まわりは" anchor="start" />
      <T p={[220, 110]} s="長方形4まい" anchor="start" />
    </Fig>
  );
}

function H10() {
  const b = box([50, 172], 4, 5, 6, 21);
  const { a, b: B, c, f } = b.c;
  return (
    <Fig h={222} capSize={14} label="横4センチメートル、たて5センチメートルの直方体のわく。1つのかどに集まる、横、たて、高さの3本が太い。高さは赤く、6センチメートル。3本で15センチメートル、それが4組で60センチメートル" caption="1つのかどの3本が1組。それが4組">
      <Edges b={b} w={1.4} />
      <L a={B} b={a} c={ACC} w={3.6} />
      <L a={B} b={c} c={ACC} w={3.6} />
      <L a={B} b={f} c={HOT} w={3.6} />
      <circle cx={B[0]} cy={B[1]} r="4.5" fill={INK} />
      <T p={mid(a, B, 0, 19)} s="4cm" c={ACC} />
      <T p={mid(B, c, 9, 15)} s="5cm" c={ACC} anchor="start" />
      <T p={mid(B, f, -6, 5)} s="6cm" c={HOT} size={15} bold anchor="end" />
      <T p={[278, 58]} s="60cmは4組分" />
      <T p={[278, 84]} s="1組は15cm" />
      <T p={[278, 118]} s="高さは" />
      <T p={[278, 140]} s="15－5－4＝6cm" c={HOT} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e4_cuboid_01_1>>": H1,
  "<<EGH_e4_cuboid_01_2>>": H2,
  "<<EGH_e4_cuboid_01_3>>": H3,
  "<<EGH_e4_cuboid_01_4>>": H4,
  "<<EGH_e4_cuboid_01_5>>": H5,
  "<<EGH_e4_cuboid_01_6>>": H6,
  "<<EGH_e4_cuboid_01_7>>": H7,
  "<<EGH_e4_cuboid_01_8>>": H8,
  "<<EGH_e4_cuboid_01_9>>": H9,
  "<<EGH_e4_cuboid_01_10>>": H10,
};
