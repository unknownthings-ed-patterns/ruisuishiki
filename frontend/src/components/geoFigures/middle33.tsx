/**
 * 中学幾何 系列33「立体の表面積と体積」：問題の図（MGS_33_*）とヒント3の図（MGH_33_*）。
 * 立体の辺の比・展開図の中心角は問題の値から計算してかく。見えない辺は点線。
 * 体積の「柱の 1/3」は、同じ柱を高さで 3 等分した 1 段分として見せる（段の体積 ＝ 柱の 1/3 で正確）。
 */
import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

type P3 = [number, number, number];
type Proj = (p: P3) => Pt;
const HOTFILL = "color-mix(in oklch, #d9534f 24%, transparent)";
/** 斜投影：x 右・y 奥（右上 30° に 0.5 倍）・z 上。既存の図 MS33_* と同じ向き。 */
const oblique = (ox: number, oy: number, u: number): Proj => ([x, y, z]) => [ox + u * (x + 0.433 * y), oy - u * (z + 0.25 * y)];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** 円を横から見た楕円の、たて÷よこ。 */
const FLAT = 0.24;

/* ---------- 正四角柱（底面 5×5・高さ 6） ---------- */

/** 1 辺 a・高さ h の正四角柱の辺。左奥の下に集まる 3 本は点線。 */
function PrismEdges({ p, a, h, c = INK, ghost = false }: { p: Proj; a: number; h: number; c?: string; ghost?: boolean }) {
  const hid: [P3, P3][] = [[[0, a, 0], [0, 0, 0]], [[0, a, 0], [a, a, 0]], [[0, a, 0], [0, a, h]]];
  const vis: [P3, P3][] = [
    [[0, 0, 0], [a, 0, 0]], [[a, 0, 0], [a, a, 0]], [[0, 0, 0], [0, 0, h]], [[a, 0, 0], [a, 0, h]], [[a, a, 0], [a, a, h]],
    [[0, 0, h], [a, 0, h]], [[a, 0, h], [a, a, h]], [[a, a, h], [0, a, h]], [[0, a, h], [0, 0, h]],
  ];
  return (
    <g>
      {hid.map(([s, e], i) => <L key={`h${i}`} a={p(s)} b={p(e)} c={MUTED} w={1} dash="4 3" />)}
      {vis.map(([s, e], i) => <L key={`v${i}`} a={p(s)} b={p(e)} c={ghost ? MUTED : c} w={ghost ? 1 : 1.5} dash={ghost ? "2 3" : undefined} />)}
    </g>
  );
}
/** 高さ z0→z1 の板（見える 3 面）。 */
const Slab = ({ p, a, z0, z1, fill }: { p: Proj; a: number; z0: number; z1: number; fill: string }) => (
  <g>
    <polygon points={poly(p([0, 0, z0]), p([a, 0, z0]), p([a, 0, z1]), p([0, 0, z1]))} fill={fill} />
    <polygon points={poly(p([a, 0, z0]), p([a, a, z0]), p([a, a, z1]), p([a, 0, z1]))} fill={fill} />
    <polygon points={poly(p([0, 0, z1]), p([a, 0, z1]), p([a, a, z1]), p([0, a, z1]))} fill={fill} />
  </g>
);

function H1() {
  const p = oblique(28, 196, 22);
  return (
    <Fig h={244} label="底面が 1 辺 5 センチメートルの正方形で高さ 6 センチメートルの正四角柱。いちばん下の厚さ 1 センチメートルの板が赤く、立方体が 25 個のっている。板は 6 枚で 150 立方センチメートル" caption="25 個のる板を、6 枚重ねる">
      <Slab p={p} a={5} z0={0} z1={1} fill={HOTFILL} />
      {[1, 2, 3, 4].map((k) => (
        <g key={k}>
          <L a={p([k, 0, 1])} b={p([k, 5, 1])} c={HOT} w={0.8} />
          <L a={p([0, k, 1])} b={p([5, k, 1])} c={HOT} w={0.8} />
          <L a={p([k, 0, 0])} b={p([k, 0, 1])} c={HOT} w={0.8} />
          <L a={p([5, k, 0])} b={p([5, k, 1])} c={HOT} w={0.8} />
        </g>
      ))}
      <polyline points={poly(p([0, 0, 1]), p([5, 0, 1]), p([5, 5, 1]))} fill="none" stroke={HOT} strokeWidth="1.8" />
      {[2, 3, 4, 5].map((k) => <polyline key={k} points={poly(p([0, 0, k]), p([5, 0, k]), p([5, 5, k]))} fill="none" stroke={MUTED} strokeWidth="1" />)}
      <PrismEdges p={p} a={5} h={6} />
      <T p={[p([2.5, 0, 0])[0], p([2.5, 0, 0])[1] + 18]} s="5 cm" size={13} />
      <T p={[p([5, 2.5, 0])[0] + 8, p([5, 2.5, 0])[1] + 13]} s="5 cm" size={13} anchor="start" />
      <Dim a={[p([5, 5, 0])[0] + 14, p([5, 5, 0])[1]]} b={[p([5, 5, 0])[0] + 14, p([5, 5, 6])[1]]} />
      <T p={[p([5, 5, 3])[0] + 20, p([5, 5, 3])[1] + 5]} s="6 cm" size={13} anchor="start" />
      <T p={[212, 184]} s="板 1 枚 5×5×1＝25" size={13} c={HOT} bold anchor="start" />
      <T p={[252, 60]} s="25×6" size={15} anchor="start" />
      <T p={[252, 82]} s="＝150 cm³" size={15} bold anchor="start" />
    </Fig>
  );
}

function H2() {
  const p = oblique(24, 146, 15);
  const q = oblique(208, 146, 15);
  const top = p([2.5, 2.5, 6]);
  const o = p([2.5, 2.5, 0]);
  return (
    <Fig h={214} label="左に、正四角柱の中にぴったり入った正四角錐。右に、同じ正四角柱を高さで 3 等分した図。錐の体積 50 立方センチメートルは、柱 150 立方センチメートルの 3 つに分けた 1 つ分" caption="錐の体積は、柱を 3 等分した 1 つ分と同じ">
      <PrismEdges p={p} a={5} h={6} ghost />
      <polygon points={poly(top, p([0, 0, 0]), p([5, 0, 0]), p([5, 5, 0]))} fill={HOTFILL} />
      {([[0, 0, 0], [5, 0, 0], [5, 5, 0]] as P3[]).map((v, i) => <L key={i} a={top} b={p(v)} c={HOT} w={2} />)}
      <L a={top} b={p([0, 5, 0])} c={HOT} w={1.2} dash="4 3" />
      <L a={p([0, 0, 0])} b={p([5, 0, 0])} c={HOT} w={2} />
      <L a={p([5, 0, 0])} b={p([5, 5, 0])} c={HOT} w={2} />
      <L a={top} b={o} w={1} dash="3 3" />
      <Dot p={o} />
      <Slab p={q} a={5} z0={0} z1={2} fill={HOTFILL} />
      {[2, 4].map((k) => <polyline key={k} points={poly(q([0, 0, k]), q([5, 0, k]), q([5, 5, k]))} fill="none" stroke={k === 2 ? HOT : INK} strokeWidth="1.6" />)}
      <PrismEdges p={q} a={5} h={6} />
      <T p={[166, 104]} s="＝" size={20} bold />
      <Dim a={[p([5, 5, 0])[0] + 10, p([5, 5, 0])[1]]} b={[p([5, 5, 0])[0] + 10, p([5, 5, 6])[1]]} />
      <T p={[p([5, 5, 0])[0] + 16, p([5, 5, 6])[1] + 22]} s="6 cm" size={12} anchor="start" />
      {[p, q].map((f, i) => <T key={i} p={[f([2.5, 0, 0])[0], f([2.5, 0, 0])[1] + 16]} s="5 cm" size={12} />)}
      {[p, q].map((f, i) => <T key={i} p={[f([5, 2.5, 0])[0] + 5, f([5, 2.5, 0])[1] + 12]} s="5 cm" size={12} anchor="start" />)}
      {[1, 3, 5].map((z) => <T key={z} p={[q([3.6, 0, z])[0], q([3.6, 0, z])[1] + 5]} s="50" size={13} c={z === 1 ? HOT : INK} bold={z === 1} />)}
      <T p={[68, 184]} s="錐 50 cm³" c={HOT} size={15} bold />
      <T p={[262, 184]} s="柱 50×3＝150 cm³" size={13} />
    </Fig>
  );
}

/* ---------- 円錐・円柱 ---------- */

/** 底面の円（手前は実線・奥は点線）。 */
const Base = ({ o, r, c = INK, w = 1.5, full = false }: { o: Pt; r: number; c?: string; w?: number; full?: boolean }) => (
  <g>
    <path d={`M ${o[0] - r} ${o[1]} A ${r} ${r * FLAT} 0 0 0 ${o[0] + r} ${o[1]}`} fill="none" stroke={c} strokeWidth={w} />
    <path d={`M ${o[0] - r} ${o[1]} A ${r} ${r * FLAT} 0 0 1 ${o[0] + r} ${o[1]}`} fill="none" stroke={full ? c : MUTED} strokeWidth={full ? w : 1} strokeDasharray={full ? undefined : "4 3"} />
  </g>
);
function Cone({ o, r, h, c = INK, fill = FILL }: { o: Pt; r: number; h: number; c?: string; fill?: string }) {
  const top: Pt = [o[0], o[1] - h];
  return (
    <g>
      <path d={`M ${o[0] - r} ${o[1]} L ${top[0]} ${top[1]} L ${o[0] + r} ${o[1]} A ${r} ${r * FLAT} 0 0 1 ${o[0] - r} ${o[1]} Z`} fill={fill} />
      <L a={top} b={[o[0] - r, o[1]]} c={c} w={1.8} />
      <L a={top} b={[o[0] + r, o[1]]} c={c} w={1.8} />
      <Base o={o} r={r} c={c} w={1.8} />
    </g>
  );
}
/** 円柱（高さ h）。cuts 等分し、下から hot 段を赤くする。each は 1 段の体積。 */
function Cyl({ o, r, h, cuts = 1, hot = 0, each }: { o: Pt; r: number; h: number; cuts?: number; hot?: number; each?: string }) {
  const y = (k: number) => o[1] - (h * k) / cuts;
  const e = r * FLAT;
  return (
    <g>
      {hot > 0 && <path d={`M ${o[0] - r} ${o[1]} L ${o[0] - r} ${y(hot)} A ${r} ${e} 0 0 1 ${o[0] + r} ${y(hot)} L ${o[0] + r} ${o[1]} A ${r} ${e} 0 0 1 ${o[0] - r} ${o[1]} Z`} fill={HOTFILL} />}
      {range(cuts - 1).map((k) => <path key={k} d={`M ${o[0] - r} ${y(k + 1)} A ${r} ${e} 0 0 0 ${o[0] + r} ${y(k + 1)}`} fill="none" stroke={k < hot ? HOT : INK} strokeWidth="1.6" />)}
      <Base o={o} r={r} />
      <Base o={[o[0], y(cuts)]} r={r} full />
      <L a={[o[0] - r, o[1]]} b={[o[0] - r, o[1] - h]} />
      <L a={[o[0] + r, o[1]]} b={[o[0] + r, o[1] - h]} />
      {each && range(cuts).map((k) => <T key={k} p={[o[0], k === 0 ? o[1] + 5 : (y(k) + y(k + 1)) / 2 + (hot > 0 && k === hot ? 0 : e) + 5]} s={each} size={13} c={k < hot ? HOT : INK} bold={k < hot} />)}
    </g>
  );
}

function S3() {
  const u = 17;
  const o: Pt = [172, 168];
  return (
    <Fig h={210} label="円錐の見取図。底面の半径 3 センチメートル、高さ 8 センチメートル。体積は はてな" caption="底面の半径 3 cm、高さ 8 cm の円錐。体積は？">
      <Cone o={o} r={3 * u} h={8 * u} />
      <L a={o} b={[o[0], o[1] - 8 * u]} dash="4 3" w={1.1} />
      <L a={o} b={[o[0] + 3 * u, o[1]]} w={1.3} />
      <Sq v={o} p={[o[0] + 9, o[1]]} q={[o[0], o[1] - 9]} />
      <Dot p={o} />
      <Dim a={[o[0] - 70, o[1]]} b={[o[0] - 70, o[1] - 8 * u]} />
      <T p={[o[0] - 78, o[1] - 4 * u + 5]} s="8 cm" size={13} anchor="end" />
      <T p={[o[0] + 3 * u + 8, o[1] + 5]} s="3 cm" size={13} anchor="start" />
      <Q p={[o[0] + 88, o[1] - 82]} s="? cm³" />
    </Fig>
  );
}
function H3() {
  const u = 15;
  const o: Pt = [84, 152];
  const q: Pt = [238, 152];
  return (
    <Fig h={224} label="左に底面の半径 3 センチメートル、高さ 8 センチメートルの円錐。右に、同じ底面と高さの円柱を 3 等分した図。円柱は 72 パイ、円錐はその 1 つ分で 24 パイ 立方センチメートル" caption="底面が円でも、錐は柱を 3 等分した 1 つ分">
      <Cone o={o} r={3 * u} h={8 * u} c={HOT} fill={HOTFILL} />
      <L a={o} b={[o[0], o[1] - 8 * u]} dash="4 3" w={1.1} />
      <L a={o} b={[o[0] + 3 * u, o[1]]} w={1.3} />
      <Dot p={o} />
      <T p={[o[0] + 3 * u + 7, o[1] + 5]} s="3 cm" size={12} anchor="start" />
      <Dim a={[24, o[1]]} b={[24, o[1] - 8 * u]} />
      <T p={[30, o[1] - 5 * u]} s="8 cm" size={12} anchor="start" />
      <T p={[161, 96]} s="＝" size={20} bold />
      <Cyl o={q} r={3 * u} h={8 * u} cuts={3} hot={1} each="24π" />
      <T p={[o[0], 192]} s="錐 24π cm³" c={HOT} size={15} bold />
      <T p={[q[0], 192]} s="柱 9π×8＝72π cm³" size={13} />
    </Fig>
  );
}

function S4() {
  const u = 14;
  const o: Pt = [172, 122];
  return (
    <Fig h={176} label="円錐の見取図。底面の半径 6 センチメートル、体積 84 パイ 立方センチメートル。高さは はてな" caption="体積 84π cm³、底面の半径 6 cm。高さは？">
      <Cone o={o} r={6 * u} h={7 * u} />
      <L a={o} b={[o[0], o[1] - 7 * u]} dash="4 3" w={1.1} />
      <L a={o} b={[o[0] + 6 * u, o[1]]} w={1.3} />
      <Sq v={o} p={[o[0] + 9, o[1]]} q={[o[0], o[1] - 9]} />
      <Dot p={o} />
      <Dim a={[o[0] - 104, o[1]]} b={[o[0] - 104, o[1] - 7 * u]} />
      <Q p={[o[0] - 134, o[1] - 42]} s="? cm" />
      <T p={[o[0] + 6 * u + 8, o[1] + 5]} s="6 cm" size={13} anchor="start" />
      <T p={[o[0] + 62, o[1] - 78]} s="体積 84π cm³" size={13} anchor="start" />
    </Fig>
  );
}
function H4() {
  const u = 12;
  const o: Pt = [86, 126];
  const q: Pt = [270, 126];
  return (
    <Fig h={208} label="左に体積 84 パイ、底面の半径 6 センチメートルの円錐。右に、同じ底面と高さの円柱を 3 等分した図。1 つ分が 84 パイなので円柱は 252 パイ。高さは 7 センチメートル" caption="柱は 84π の 3 つ分。底面積 36π で割ると高さ">
      <Cone o={o} r={6 * u} h={7 * u} fill={FILL} />
      <L a={o} b={[o[0], o[1] - 7 * u]} c={HOT} w={2.6} />
      <L a={o} b={[o[0] + 6 * u, o[1]]} w={1.3} />
      <Dot p={o} />
      <T p={[o[0] + 6 * u + 6, o[1] + 5]} s="6 cm" size={12} anchor="start" />
      <T p={[o[0] + 50, o[1] - 76]} s="84π" size={13} />
      <Cyl o={q} r={6 * u} h={7 * u} cuts={3} each="84π" />
      <L a={[q[0] - 6 * u, q[1]]} b={[q[0] - 6 * u, q[1] - 7 * u]} c={HOT} w={2.6} />
      <T p={[172, q[1] - 40]} s="7 cm" c={HOT} size={15} bold />
      <T p={[o[0], 168]} s="錐 84π cm³" size={13} />
      <T p={[q[0], 168]} s="柱 84π×3＝252π cm³" size={13} />
    </Fig>
  );
}

/* ---------- 円錐の展開図 ---------- */

/** 側面（半径 R のおうぎ形・頂点 v が上）と底面（半径 r の円）。中心角は 360×r÷R。 */
function net(v: Pt, R: number, r: number, u: number) {
  const half = (180 * r) / R;
  return { a1: 270 - half, a2: 270 + half, l: pol(v, R * u, 270 - half), e: pol(v, R * u, 270 + half), o: [v[0], v[1] + (R + r) * u] as Pt };
}
function Net({ v, R, r, u, arc }: { v: Pt; R: number; r: number; u: number; arc: string }) {
  const n = net(v, R, r, u);
  return (
    <g>
      <path d={`M ${v[0]} ${v[1]} L ${n.l[0]} ${n.l[1]} A ${R * u} ${R * u} 0 0 0 ${n.e[0]} ${n.e[1]} Z`} fill={FILL} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx={n.o[0]} cy={n.o[1]} r={r * u} fill={FILL} stroke={arc} strokeWidth={arc === HOT ? 3.2 : 1.5} />
      {arc === HOT && <Arc o={v} r={R * u} a1={n.a1} a2={n.a2} c={HOT} w={3.2} />}
      <Dot p={n.o} />
    </g>
  );
}

function H5() {
  const u = 10.8;
  const v: Pt = [130, 18];
  const n = net(v, 11, 3, u);
  return (
    <Fig h={240} label="円錐の展開図。側面のおうぎ形の弧も、底面の円周も 6 パイ センチメートル。側面積は 33 パイ、底面積は 9 パイ、表面積は 42 パイ 平方センチメートル" caption="赤い弧と赤い円周は、組み立てると重なる">
      <Net v={v} R={11} r={3} u={u} arc={HOT} />
      <L a={n.o} b={[n.o[0] + 3 * u, n.o[1]]} w={1.3} />
      <T p={[n.o[0] + 16, n.o[1] - 5]} s="3 cm" size={11} />
      <T p={[(v[0] + n.l[0]) / 2 - 8, (v[1] + n.l[1]) / 2 - 4]} s="11 cm" size={13} anchor="end" />
      <T p={[v[0], v[1] + 72]} s="側面 33π" size={14} />
      <T p={[n.o[0], n.o[1] + 18]} s="9π" size={13} />
      <T p={[v[0] - 78, v[1] + 126]} s="6π cm" c={HOT} bold />
      <T p={[n.o[0] - 40, n.o[1] + 14]} s="6π cm" c={HOT} bold anchor="end" />
      <T p={[222, 128]} s="側面 ½×6π×11" size={13} anchor="start" />
      <T p={[222, 156]} s="9π＋33π" size={15} anchor="start" />
      <T p={[222, 178]} s="＝42π cm²" size={15} bold anchor="start" />
    </Fig>
  );
}

function S6() {
  const u = 11;
  const v: Pt = [180, 16];
  const n = net(v, 10, 4, u);
  return (
    <Fig h={244} label="円錐の展開図。側面のおうぎ形は中心角 144 度、半径 10 センチメートル。底面の円の半径は はてな" caption="側面のおうぎ形は中心角 144°。底面の半径は？">
      <Net v={v} R={10} r={4} u={u} arc={INK} />
      <Arc o={v} r={18} a1={n.a1} a2={n.a2} />
      <T p={[v[0], v[1] + 36]} s="144°" size={13} />
      <T p={[(v[0] + n.l[0]) / 2 - 6, (v[1] + n.l[1]) / 2 - 7]} s="10 cm" size={13} anchor="end" />
      <L a={n.o} b={[n.o[0] + 4 * u, n.o[1]]} w={1.3} />
      <Q p={[n.o[0] + 21, n.o[1] - 6]} />
      <T p={[v[0], v[1] + 78]} s="側面" size={13} />
      <T p={[n.o[0], n.o[1] + 22]} s="底面" size={13} />
    </Fig>
  );
}
function H6() {
  const u = 11;
  const v: Pt = [150, 16];
  const n = net(v, 10, 4, u);
  return (
    <Fig h={244} label="円錐の展開図。中心角 144 度、半径 10 センチメートルのおうぎ形の弧は 8 パイ センチメートルで、底面の円周と等しい。底面の半径は 4 センチメートル" caption="赤い弧 8π と、赤い円周 2πr は同じ長さ">
      <Net v={v} R={10} r={4} u={u} arc={HOT} />
      <Arc o={v} r={18} a1={n.a1} a2={n.a2} />
      <T p={[v[0], v[1] + 36]} s="144°" size={13} />
      <T p={[(v[0] + n.l[0]) / 2 - 6, (v[1] + n.l[1]) / 2 - 7]} s="10 cm" size={13} anchor="end" />
      <L a={n.o} b={[n.o[0] + 4 * u, n.o[1]]} c={HOT} w={2.4} />
      <T p={[n.o[0] + 14, n.o[1] - 9]} s="4 cm" c={HOT} bold />
      <T p={[v[0] - 82, v[1] + 104]} s="8π cm" c={HOT} bold />
      <T p={[n.o[0] - 52, n.o[1] + 14]} s="2πr" c={HOT} bold anchor="end" />
      <T p={[222, 160]} s="2πr＝8π" size={15} anchor="start" />
      <T p={[222, 184]} s="r＝4" size={16} bold anchor="start" />
    </Fig>
  );
}

/* ---------- 球と円柱（半径 9・高さ 18） ---------- */

/** 球と、ぴったり入る円柱。o は球の中心、r は半径（px）。 */
const Ball = ({ o, r }: { o: Pt; r: number }) => (
  <g>
    <circle cx={o[0]} cy={o[1]} r={r} fill={FILL} stroke={ACC} strokeWidth="1.8" />
    <path d={`M ${o[0] - r} ${o[1]} A ${r} ${r * FLAT} 0 0 0 ${o[0] + r} ${o[1]}`} fill="none" stroke={ACC} strokeWidth="1" />
    <path d={`M ${o[0] - r} ${o[1]} A ${r} ${r * FLAT} 0 0 1 ${o[0] + r} ${o[1]}`} fill="none" stroke={ACC} strokeWidth="0.8" strokeDasharray="4 3" />
  </g>
);

function H7() {
  const r = 54;
  const o: Pt = [104, 86];
  const q: Pt = [280, 86 + r];
  return (
    <Fig h={222} label="左に、半径 9 センチメートルの球と、ぴったり入る底面の半径 9 センチメートル、高さ 18 センチメートルの円柱。右に、同じ円柱を 3 等分した図。球はそのうち 2 つ分で 972 パイ 立方センチメートル" caption="球の体積は、円柱を 3 等分した 2 つ分">
      <Ball o={o} r={r} />
      <Cyl o={[o[0], o[1] + r]} r={r} h={2 * r} />
      <L a={o} b={pol(o, r, 50)} w={1.4} />
      <Dot p={o} />
      <T p={[pol(o, r / 2, 50)[0] - 6, pol(o, r / 2, 50)[1] - 1]} s="9 cm" size={12} anchor="end" />
      <Dim a={[42, o[1] + r]} b={[42, o[1] - r]} />
      <T p={[37, o[1] + 5]} s="18" size={13} c={HOT} bold anchor="end" />
      <T p={[37, o[1] + 21]} s="cm" size={12} c={HOT} anchor="end" />
      <T p={[192, 92]} s="＝" size={20} bold />
      <Cyl o={q} r={r} h={2 * r} cuts={3} hot={2} each="486π" />
      <T p={[o[0], 190]} s="球 972π cm³" c={HOT} size={15} bold />
      <T p={[266, 190]} s="柱 81π×18＝1458π" size={13} />
    </Fig>
  );
}

function S8() {
  const r = 74;
  const o: Pt = [160, 108];
  return (
    <Fig h={240} label="半径 9 センチメートルの球が、ぴったり入る円柱に入っている図。円柱の高さは球の直径と同じ。球の表面積は はてな" caption="球の表面積は、この円柱の側面積と等しい">
      <Ball o={o} r={r} />
      <Cyl o={[o[0], o[1] + r]} r={r} h={2 * r} />
      <L a={o} b={pol(o, r, 50)} w={1.4} />
      <Dot p={o} />
      <T p={[pol(o, r / 2, 50)[0] + 9, pol(o, r / 2, 50)[1] + 5]} s="9 cm" size={13} anchor="start" />
      <T p={[o[0] + r + 10, 70]} s="球の表面積は" size={13} anchor="start" />
      <T p={[o[0] + r + 44, 94]} s="? cm²" size={16} c={ACC} bold />
    </Fig>
  );
}
function H8() {
  const u = 3.6;
  const r = 9 * u, h = 18 * u, w = 18 * Math.PI * u;
  const o: Pt = [46, 84];
  const x = 138, y = o[1] - r;
  return (
    <Fig h={184} label="左に半径 9 センチメートルの球が入った円柱。右に、円柱の側面を開いた長方形。たて 18 センチメートル、よこは底面の円周の 18 パイ センチメートル。面積は 324 パイ 平方センチメートル" caption="側面を開くと、よこは底面の円周 18π">
      <Ball o={o} r={r} />
      <Cyl o={[o[0], o[1] + r]} r={r} h={h} />
      <Base o={[o[0], o[1] + r]} r={r} c={HOT} w={3} full />
      <L a={o} b={[o[0] + r, o[1]]} w={1.2} />
      <Dot p={o} />
      <T p={[o[0], o[1] - r - 14]} s="半径 9 cm" size={12} />
      <T p={[o[0], o[1] + r + 27]} s="2π×9" size={13} c={HOT} bold />
      <rect x={x} y={y} width={w} height={h} fill={FILL} stroke={INK} strokeWidth="1.5" />
      <L a={[x, y + h]} b={[x + w, y + h]} c={HOT} w={3.2} />
      <T p={[x - 6, y + h / 2 + 18]} s="18 cm" size={13} anchor="end" />
      <L a={[92, y + 18]} b={[118, y + 18]} c={MUTED} />
      <Head from={[92, y + 18]} to={[121, y + 18]} c={MUTED} />
      <T p={[106, y + 9]} s="開く" size={12} c={MUTED} />
      <T p={[x + w / 2, y + h / 2 + 6]} s="18×18π＝324π cm²" size={15} bold />
      <T p={[x + w / 2, y + h + 22]} s="18π cm" c={HOT} size={15} bold />
    </Fig>
  );
}

/* ---------- 回転体（step9）・立方体の角（step10） ---------- */

function H9() {
  const u = 16;
  const o: Pt = [116, 184];
  const top: Pt = [o[0], o[1] - 9 * u];
  const r = 4 * u;
  return (
    <Fig h={230} label="直角三角形を 9 センチメートルの辺のまわりに回した円錐。底面の半径は 4 センチメートル、高さは 9 センチメートル。体積は 48 パイ 立方センチメートル" caption="軸の 9 cm が高さ、軸からの 4 cm が半径">
      <Cone o={o} r={r} h={9 * u} fill="none" />
      <polygon points={poly(top, o, [o[0] + r, o[1]])} fill={FILL} />
      <L a={[top[0], top[1] - 14]} b={[o[0], o[1] + 24]} dash="8 3 2 3" w={1} />
      <L a={top} b={o} c={ACC} w={2.8} />
      <L a={top} b={[o[0] + r, o[1]]} c={ACC} w={2} />
      <L a={o} b={[o[0] + r, o[1]]} c={HOT} w={3.4} />
      <Sq v={o} p={[o[0] + r, o[1]]} q={top} />
      <T p={[o[0] - 7, o[1] - 28]} s="9 cm" size={13} c={ACC} bold anchor="end" />
      <T p={[o[0] + r + 8, o[1] + 6]} s="4 cm" c={HOT} size={15} bold anchor="start" />
      <T p={[210, 92]} s="⅓×π×4²×9" size={15} anchor="start" />
      <T p={[210, 116]} s="＝48π cm³" size={16} bold anchor="start" />
    </Fig>
  );
}

function H10() {
  const p = oblique(16, 172, 18.5);
  const a = 6, m = 3;
  const faces: ((s: number, t: number) => P3)[] = [(s, t) => [s, 0, t], (s, t) => [a, s, t], (s, t) => [s, t, a]];
  const corners: [number, number][] = [[0, 0], [a, 0], [a, a], [0, a]];
  const cut: P3[] = [[m, 0, a], [a, m, a], [a, 0, m]];
  const c = p([a, 0, a]);
  // 右の拡大図：同じ角を同じ向きで大きく
  const g = oblique(126, 212, 26);
  const G = g([a, 0, a]);
  const cg = cut.map(g);
  return (
    <Fig h={224} label="1 辺 6 センチメートルの立方体。切り落とす角の 1 つが赤く、右に拡大してある。3 センチメートルの辺 3 本が直角に集まる三角錐で、体積は 2 分の 9。8 つで 36。残りは 216 ひく 36 で 180 立方センチメートル" caption="赤い角は、3 cm の辺 3 本が直角に集まる三角錐">
      {faces.map((F, i) => corners.map(([s, t]) => <polygon key={`${i}${s}${t}`} points={poly(p(F(s, t)), p(F(m, t)), p(F(s, m)))} fill={FILL} />))}
      <PrismEdges p={p} a={a} h={a} />
      {faces.map((F, i) => <polygon key={i} points={poly(p(F(m, 0)), p(F(a, m)), p(F(m, a)), p(F(0, m)))} fill="none" stroke={ACC} strokeWidth="1.3" />)}
      <polygon points={poly(...cut.map(p))} fill={HOTFILL} stroke={HOT} strokeWidth="2.2" strokeLinejoin="round" />
      {cut.map((q, i) => <L key={i} a={c} b={p(q)} c={HOT} w={2.2} />)}
      <T p={[p([m, 0, 0])[0], p([m, 0, 0])[1] + 18]} s="6 cm" size={13} />
      <polygon points={poly(...cg)} fill={HOTFILL} stroke={HOT} strokeWidth="2" strokeLinejoin="round" />
      {cg.map((q, i) => <L key={i} a={G} b={q} c={HOT} w={2.4} />)}
      <T p={[(G[0] + cg[0][0]) / 2 - 8, G[1] - 8]} s="3 cm" size={13} />
      <T p={[cg[1][0] + 5, cg[1][1] + 12]} s="3 cm" size={13} anchor="start" />
      <T p={[G[0] - 7, G[1] + 24]} s="3 cm" size={13} anchor="end" />
      <T p={[204, 156]} s="1 つ 9/2、8 つで 36" size={13} c={HOT} bold anchor="start" />
      <T p={[204, 180]} s="216−36＝180 cm³" size={14} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_33_3>>": S3,
  "<<MGS_33_4>>": S4,
  "<<MGS_33_6>>": S6,
  "<<MGS_33_8>>": S8,
  "<<MGH_33_1>>": H1,
  "<<MGH_33_2>>": H2,
  "<<MGH_33_3>>": H3,
  "<<MGH_33_4>>": H4,
  "<<MGH_33_5>>": H5,
  "<<MGH_33_6>>": H6,
  "<<MGH_33_7>>": H7,
  "<<MGH_33_8>>": H8,
  "<<MGH_33_9>>": H9,
  "<<MGH_33_10>>": H10,
};
