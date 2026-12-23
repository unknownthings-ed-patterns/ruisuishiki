/**
 * 中学幾何 系列47「三平方の定理と空間図形」の図。MGS_＝問題の図（条件だけ・求める値は「?」）、MGH_＝ヒント3の図。
 * 立体は 3 次元座標（x 右・y 上・z 奥）から、問題の図（figuresMiddleGeo47.tsx）と同じ斜投影で置く。
 * ヒント3は、立体の中の直角三角形（1 回目＝青・2 回目＝赤）を、となりに平らにかき直す。
 */

import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { HF, Lab, Rt, mid } from "./middle45";

const R2 = Math.SQRT2;
const R3 = Math.sqrt(3);
/** 斜投影：奥行きは右上 30° に 0.5 倍。 */
const obl = (ox: number, oy: number, u: number) => (x: number, y: number, z: number): Pt => [ox + u * (x + z * (R3 / 4)), oy - u * (y + z / 4)];
const HID = "4 3";

/* ---------- 直方体（step1・2・3・8） ---------- */

const cuboid = (ox: number, oy: number, u: number, W: number, D: number, H: number) => {
  const p = obl(ox, oy, u);
  return { A: p(0, H, 0), B: p(W, H, 0), C: p(W, H, D), D: p(0, H, D), E: p(0, 0, 0), F: p(W, 0, 0), G: p(W, 0, D), H: p(0, 0, D) };
};
type Cub = ReturnType<typeof cuboid>;
function Edges({ P }: { P: Cub }) {
  return (
    <g>
      <L a={P.E} b={P.H} w={1} dash={HID} /><L a={P.H} b={P.G} w={1} dash={HID} /><L a={P.D} b={P.H} w={1} dash={HID} />
      <polygon points={poly(P.A, P.B, P.C, P.D)} fill="none" stroke={INK} strokeWidth="1.4" />
      <L a={P.A} b={P.E} /><L a={P.B} b={P.F} /><L a={P.C} b={P.G} /><L a={P.E} b={P.F} /><L a={P.F} b={P.G} />
    </g>
  );
}

function S2() {
  const P = cuboid(138, 194, 26, 3, 2, 6);
  return (
    <Fig h={246} label="たて 2 センチメートル、よこ 3 センチメートル、高さ 6 センチメートルの直方体。1 つの頂点と、そこからいちばん遠い頂点を結ぶ対角線の長さは はてな" caption="たて 2 cm、よこ 3 cm、高さ 6 cm。対角線は？">
      <Edges P={P} />
      <L a={P.A} b={P.G} c={ACC} w={2.4} />
      <Dot p={P.A} c={ACC} /><Dot p={P.G} c={ACC} />
      <Lab a={P.E} b={P.F} s="3 cm" d={-16} />
      <T p={[mid(P.F, P.G)[0] + 8, mid(P.F, P.G)[1] + 14]} s="2 cm" size={13} anchor="start" />
      <Lab a={P.E} b={P.A} s="6 cm" d={24} />
      <Q p={[P.C[0] + 32, 120]} s="? cm" />
      <L a={[mid(P.A, P.G)[0] + 6, mid(P.A, P.G)[1] - 2]} b={[P.C[0] + 8, 116]} c={MUTED} w={0.9} />
    </Fig>
  );
}
function S3() {
  const P = cuboid(88, 188, 22, 6, 6, 6);
  return (
    <Fig h={240} label="立方体。1 つの頂点と、そこからいちばん遠い頂点を結ぶ対角線が 6 ルート 3 センチメートル。1 辺の長さは はてな" caption="立方体の対角線が 6√3 cm。1 辺は？">
      <Edges P={P} />
      <L a={P.A} b={P.G} w={2.2} />
      <Dot p={P.A} /><Dot p={P.G} />
      <L a={mid(P.A, P.G, 0.42)} b={[298, 66]} c={MUTED} w={0.9} />
      <T p={[302, 66]} s="6√3 cm" size={13} anchor="start" />
      <L a={P.E} b={P.F} c={ACC} w={2.6} />
      <Q p={[mid(P.E, P.F)[0], P.E[1] + 21]} s="? cm" />
    </Fig>
  );
}

/** 直方体の対角線。左に見取図、右に「底面の直角三角形」と「縦の切り口の直角三角形」を同じ縮尺で平らにかく。 */
function Diagonal({ W, D, H, u, ox, x1, x2, base, side, dims, names = false, label, caption }: { W: number; D: number; H: number; u: number; ox: number; x1: number; x2: number; base: [string, string, string]; side: [string, string, string]; dims: [string, string, string]; names?: boolean; label: string; caption: string }) {
  const oy = 30 + H * u + (D * u) / 4;
  const P = cuboid(ox, oy, u, W, D, H);
  const g = Math.hypot(W, D);
  const v1: Pt = [x1, oy], v2: Pt = [x2, oy];
  return (
    <Fig h={oy + 54} label={label} caption={caption}>
      <polygon points={poly(P.E, P.F, P.G)} fill={FILL} />
      <polygon points={poly(P.A, P.E, P.G)} fill={HF} />
      <Edges P={P} />
      <L a={P.E} b={P.G} c={ACC} w={2.4} />
      <L a={P.A} b={P.G} c={HOT} w={2.6} />
      <Lab a={P.E} b={P.F} s={dims[0]} d={-15} />
      <T p={[mid(P.F, P.G)[0] + 6, mid(P.F, P.G)[1] + 14]} s={dims[1]} size={13} anchor="start" />
      <T p={[P.A[0] - 7, (P.A[1] + P.E[1]) / 2]} s={dims[2]} size={13} anchor="end" />
      <Rt v={v1} w={W * u} h={D * u} s={base} fill={FILL} />
      <L a={[v1[0] - W * u, oy]} b={[v1[0], oy - D * u]} c={ACC} w={2.6} />
      <Rt v={v2} w={g * u} h={H * u} s={side} hot={[2]} fill={HF} left />
      <L a={v2} b={[v2[0] + g * u, oy]} c={ACC} w={2.6} />
      <T p={[x1 - (W * u) / 2 + 2, 18]} s="① 底面" size={12} c={MUTED} />
      <T p={[x2 + 32, 18]} s="② 縦の切り口" size={12} c={MUTED} />
      {names && (
        <g>
          <T p={[P.A[0] - 9, P.A[1] - 2]} s="A" size={13} />
          <T p={[P.E[0] - 9, P.E[1] + 9]} s="E" size={13} />
          <T p={[P.F[0] + 2, P.F[1] + 16]} s="F" size={13} />
          <T p={[P.G[0] + 10, P.G[1] + 5]} s="G" size={13} />
          <T p={[v1[0] - W * u - 8, oy + 9]} s="E" size={13} />
          <T p={[v1[0] + 9, oy + 10]} s="F" size={13} />
          <T p={[v1[0], oy - D * u - 7]} s="G" size={13} />
          <T p={[v2[0] - 9, oy + 10]} s="E" size={13} />
          <T p={[v2[0] - 9, oy - H * u + 4]} s="A" size={13} />
          <T p={[v2[0] + g * u + 9, oy + 9]} s="G" size={13} />
        </g>
      )}
    </Fig>
  );
}

function H8() {
  const P = cuboid(64, 124, 13, 6, 6, 6);
  const m = mid(P.B, P.F);
  const u = 20, x = 56, y = 172;
  const n = (a: number, b: number): Pt => [x + a * u, y + b * u];
  const A = n(0, 0), B = n(6, 0), C = n(12, 0), E = n(0, 6), F = n(6, 6), G = n(12, 6);
  const nm: [Pt, string, number, number][] = [[A, "A", -10, 2], [B, "B", 0, -7], [C, "C", 10, 2], [E, "E", -10, 12], [F, "F", 0, 17], [G, "G", 10, 12]];
  const cn: [Pt, string, number, number][] = [[P.A, "A", -9, -2], [P.B, "B", 0, -7], [P.C, "C", 10, 0], [P.E, "E", -9, 10], [P.F, "F", 2, 16], [P.G, "G", 11, 7]];
  return (
    <Fig h={362} label="立方体の前の面と右の面を通る道と、その 2 つの面を辺 BF でつないで広げた図。A と G は、たて 6 センチメートル、よこ 12 センチメートルの長方形の向かい合う頂点で、まっすぐ結ぶと 6 ルート 5 センチメートル" caption="広げて、A と G をまっすぐ結ぶ">
      <polygon points={poly(P.A, P.B, P.F, P.E)} fill={FILL} /><polygon points={poly(P.B, P.C, P.G, P.F)} fill={FILL} />
      <Edges P={P} />
      <L a={P.A} b={m} c={HOT} w={2.4} /><L a={m} b={P.G} c={HOT} w={2.4} />
      <Dot p={P.A} c={HOT} /><Dot p={P.G} c={HOT} />
      {cn.map(([p, s, dx, dy]) => <T key={s} p={[p[0] + dx, p[1] + dy]} s={s} size={13} />)}
      <T p={[212, 84]} s="前の面と右の面を、" size={12} c={MUTED} anchor="start" />
      <T p={[212, 102]} s="辺 BF でつないで広げる" size={12} c={MUTED} anchor="start" />
      <polygon points={poly(A, C, G, E)} fill={FILL} />
      <polygon points={poly(A, E, G)} fill={HF} />
      <polygon points={poly(A, C, G, E)} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={B} b={F} w={1} dash={HID} />
      <L a={A} b={G} c={HOT} w={2.8} />
      <Sq v={E} p={A} q={G} />
      <Dot p={A} c={HOT} /><Dot p={G} c={HOT} />
      {nm.map(([p, s, dx, dy]) => <T key={s} p={[p[0] + dx, p[1] + dy]} s={s} />)}
      <Lab a={A} b={G} s="6√5 cm" d={25} f={0.72} c={HOT} bold size={15} />
      <T p={[A[0] - 7, y + 66]} s="6 cm" size={13} anchor="end" />
      <T p={[x + 60, E[1] + 17]} s="6 cm" size={13} />
      <T p={[x + 180, E[1] + 17]} s="6 cm" size={13} />
      <Dim a={[x, E[1] + 26]} b={[G[0], E[1] + 26]} />
      <T p={[x + 120, E[1] + 40]} s="12 cm" size={13} />
    </Fig>
  );
}

/* ---------- 正四角錐（step4・5） ---------- */

const pyramid = (ox: number, oy: number, u: number) => {
  const p = obl(ox, oy, u);
  return { A: p(0, 0, 0), B: p(8, 0, 0), C: p(8, 0, 8), D: p(0, 0, 8), O: p(4, 7, 4), H: p(4, 0, 4) };
};
type Pyr = ReturnType<typeof pyramid>;
function PyrEdges({ P }: { P: Pyr }) {
  return (
    <g>
      <L a={P.D} b={P.A} w={1} dash={HID} /><L a={P.D} b={P.C} w={1} dash={HID} /><L a={P.O} b={P.D} w={1} dash={HID} />
      <L a={P.A} b={P.B} /><L a={P.B} b={P.C} /><L a={P.O} b={P.A} /><L a={P.O} b={P.B} /><L a={P.O} b={P.C} />
      <T p={[P.O[0], P.O[1] - 8]} s="O" />
      <T p={[P.A[0] - 10, P.A[1] + 10]} s="A" />
      <T p={[P.B[0] + 6, P.B[1] + 15]} s="B" />
      <T p={[P.C[0] + 11, P.C[1] + 5]} s="C" />
      <T p={[P.D[0] - 10, P.D[1] - 4]} s="D" />
    </g>
  );
}

function H4() {
  const P = pyramid(26, 206, 14.5);
  const s = 78, x = 238, y = 112;
  const A: Pt = [x, y], B: Pt = [x + s, y], C: Pt = [x + s, y - s], D: Pt = [x, y - s], H: Pt = [x + s / 2, y - s / 2];
  const w = 4 * R2 * 11;
  const v: Pt = [x + w, 236];
  return (
    <Fig h={286} label="正四角錐と、その中の直角三角形 OAH。底面の対角線 AC は 8 ルート 2 センチメートルで、AH はその半分の 4 ルート 2 センチメートル。OA は 9、OH は 7 センチメートル" caption="① で AC、② で OH。AH は AC の半分">
      <polygon points={poly(P.A, P.B, P.C)} fill={FILL} />
      <polygon points={poly(P.O, P.A, P.H)} fill={HF} />
      <PyrEdges P={P} />
      <L a={P.A} b={P.C} c={ACC} w={1.8} />
      <L a={P.O} b={P.A} c={HOT} w={1.8} />
      <L a={P.O} b={P.H} c={HOT} w={2.8} />
      <Sq v={P.H} p={P.O} q={P.A} />
      <Dot p={P.H} c={HOT} />
      <T p={[P.H[0] + 2, P.H[1] + 13]} s="H" size={12} />
      <Lab a={P.A} b={P.B} s="8 cm" d={-16} />
      <T p={[mid(P.B, P.C)[0] + 8, mid(P.B, P.C)[1] + 14]} s="8 cm" size={13} anchor="start" />
      <Lab a={P.A} b={P.O} s="9 cm" d={22} />

      <T p={[x - 12, 66]} s="① 底面" size={12} c={MUTED} anchor="end" />
      <polygon points={poly(A, B, C)} fill={FILL} />
      <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.4" />
      <L a={A} b={C} c={ACC} w={2.6} />
      <Sq v={B} p={A} q={C} />
      <Dot p={H} c={HOT} />
      <Lab a={A} b={C} s="8√2" d={14} f={0.4} c={ACC} bold />
      <T p={[H[0] + 9, H[1] + 13]} s="H" size={13} />
      <T p={[A[0] - 9, A[1] + 10]} s="A" size={13} />
      <T p={[B[0] + 9, B[1] + 10]} s="B" size={13} />
      <T p={[C[0] + 9, C[1] + 2]} s="C" size={13} />
      <T p={[D[0] - 9, D[1] + 2]} s="D" size={13} />
      <T p={[x + s / 2, y + 16]} s="8" size={13} />
      <T p={[x + s + 7, y - s / 2 + 5]} s="8" size={13} anchor="start" />

      <T p={[x - 26, 154]} s="② 縦の切り口" size={12} c={MUTED} anchor="start" />
      <Rt v={v} w={w} h={77} s={["4√2", "7 cm", "9"]} hot={[1]} fill={HF} />
      <T p={[v[0], v[1] - 83]} s="O" size={13} />
      <T p={[x - 9, v[1] + 8]} s="A" size={13} />
      <T p={[v[0] + 10, v[1] + 9]} s="H" size={13} />
    </Fig>
  );
}
const S5 = () => {
  const P = pyramid(48, 192, 20);
  return (
    <Fig h={242} label="正四角錐 O-ABCD。底面は 1 辺 8 センチメートルの正方形で、OA、OB、OC、OD はどれも 9 センチメートル。体積は はてな" caption="底面は 1 辺 8 cm の正方形、OA などは 9 cm。体積は？">
      <PyrEdges P={P} />
      <Lab a={P.A} b={P.B} s="8 cm" d={-17} />
      <T p={[mid(P.B, P.C)[0] + 8, mid(P.B, P.C)[1] + 14]} s="8 cm" size={13} anchor="start" />
      <Lab a={P.A} b={P.O} s="9 cm" d={22} />
      <Lab a={P.O} b={P.C} s="9 cm" d={22} />
      <T p={[298, 48]} s="体積 ?" c={ACC} bold size={16} />
    </Fig>
  );
};
const H5 = () => {
  const P = pyramid(48, 192, 20);
  return (
    <Fig h={268} label="正四角錐 O-ABCD。底面積は 64 平方センチメートル、高さ OH は 7 センチメートル。体積は 3 分の 448 立方センチメートル" caption="底面積 64 cm² と高さ 7 cm から、体積へ">
      <polygon points={poly(P.A, P.B, P.C, P.D)} fill={HF} />
      <PyrEdges P={P} />
      <L a={P.O} b={P.H} c={HOT} w={2.8} />
      <Dot p={P.H} c={HOT} />
      <T p={[P.H[0], P.H[1] + 16]} s="H" size={13} />
      <L a={[P.H[0] + 5, 112]} b={[266, 92]} c={MUTED} w={0.9} />
      <T p={[270, 95]} s="高さ 7 cm" c={HOT} bold anchor="start" />
      <T p={[128, 226]} s="底面積 8 × 8 ＝ 64 cm²" c={HOT} bold />
      <T p={[mid(P.B, P.C)[0] + 8, mid(P.B, P.C)[1] + 14]} s="8 cm" size={13} anchor="start" />
      <Lab a={P.A} b={P.O} s="9 cm" d={22} />
      <T p={[288, 36]} s="体積 448/3 cm³" size={14} bold />
    </Fig>
  );
};

/* ---------- 円錐（step6・7） ---------- */

/** 底面の中心 c、底面の半径 r、高さ h（px）。 */
function Cone({ c, r, h }: { c: Pt; r: number; h: number }) {
  const e = r * 0.28;
  return (
    <g>
      <path d={`M ${c[0] - r} ${c[1]} A ${r} ${e} 0 0 1 ${c[0] + r} ${c[1]}`} fill="none" stroke={INK} strokeWidth="1" strokeDasharray={HID} />
      <path d={`M ${c[0] - r} ${c[1]} A ${r} ${e} 0 0 0 ${c[0] + r} ${c[1]}`} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={[c[0], c[1] - h]} b={[c[0] - r, c[1]]} /><L a={[c[0], c[1] - h]} b={[c[0] + r, c[1]]} />
    </g>
  );
}
const S6 = () => (
  <Fig h={232} label="円錐。母線は 13 センチメートル、底面の半径は 5 センチメートル。体積は はてな" caption="母線 13 cm、底面の半径 5 cm。体積は？">
    <Cone c={[180, 176]} r={65} h={156} />
    <L a={[180, 176]} b={[245, 176]} w={1.2} dash={HID} />
    <Dot p={[180, 176]} />
    <T p={[207, 171]} s="5 cm" size={13} />
    <Lab a={[180, 20]} b={[245, 176]} s="13 cm" d={29} />
    <T p={[82, 60]} s="体積 ?" c={ACC} bold size={16} />
  </Fig>
);
const S7 = () => (
  <Fig h={236} label="円錐。高さは 8 センチメートル、体積は 96 パイ立方センチメートル。母線の長さは はてな" caption="高さ 8 cm、体積 96π cm³。母線は？">
    <Cone c={[180, 172]} r={108} h={144} />
    <L a={[180, 28]} b={[180, 172]} w={1.2} dash={HID} />
    <Dot p={[180, 172]} />
    <Sq v={[180, 172]} p={[288, 172]} q={[180, 28]} />
    <T p={[173, 118]} s="8 cm" size={13} anchor="end" />
    <L a={[180, 28]} b={[288, 172]} c={ACC} w={2.4} />
    <Lab a={[180, 28]} b={[288, 172]} s="? cm" d={26} c={ACC} bold size={16} />
    <T p={[72, 48]} s="体積 96π cm³" size={13} />
  </Fig>
);
/** 円錐の切り口の半分を取り出して、となりに平らにかき直す。 */
function ConeHint({ r, h, l, u, cx, x, find, vol, caption }: { r: number; h: number; l: number; u: number; cx: number; x: number; find: 1 | 2; vol: string; caption: string }) {
  const y = 34 + h * u;
  const c: Pt = [cx, y], o: Pt = [cx, y - h * u], e: Pt = [cx + r * u, y];
  return (
    <Fig h={y + 72} label={`円錐を頂点と底面の中心を通る平面で切った切り口の半分。直角をはさむ辺は半径 ${r} センチメートルと高さ ${h} センチメートル、斜辺は母線 ${l} センチメートル。体積は ${vol.replace("π", " パイ ")}`} caption={caption}>
      <polygon points={poly(c, o, e)} fill={HF} />
      <Cone c={c} r={r * u} h={h * u} />
      <polygon points={poly(c, o, e)} fill="none" stroke={HOT} strokeWidth="2.2" />
      <Sq v={c} p={e} q={o} />
      <Rt v={[x, y]} w={r * u} h={h * u} s={[`${r} cm`, `${h} cm`, `${l} cm`]} hot={[find]} fill={HF} left size={14} />
      <T p={[x + (r * u) / 2, y + 36]} s="半径" size={12} c={MUTED} />
      <T p={[x - 9, y - (h * u) / 2 - 12]} s="高さ" size={12} c={MUTED} anchor="end" />
      <T p={[x + (r * u) / 2 + 12, y - (h * u) / 2 - 24]} s="母線" size={12} c={MUTED} anchor="start" />
      <T p={[cx, y + r * u * 0.28 + 18]} s={`体積 ${vol}`} size={14} bold={find === 1} />
    </Fig>
  );
}

/* ---------- 球（step9） ---------- */

const EL = (17 * Math.PI) / 180;
/** 球の中心 o から高さ y、水平に x・奥へ z の点を、少し上から見た向き（17°）で平行投影する。 */
const orb = (o: Pt, u: number) => (x: number, y: number, z: number): Pt => [o[0] + u * x, o[1] - u * (y * Math.cos(EL) + z * Math.sin(EL))];
function S9() {
  const o: Pt = [180, 128];
  const p = orb(o, 10);
  const c = p(0, 6, 0);
  const cs = [28, 118, 208, 298].map((a) => p(15 * Math.cos((a * Math.PI) / 180), 6, 15 * Math.sin((a * Math.PI) / 180)));
  const e: Pt = [o[0] + 100 * Math.cos(0.6), o[1] + 100 * Math.sin(0.6)];
  return (
    <Fig h={268} label="半径 10 センチメートルの球を、中心から 6 センチメートルはなれた平面で切った図。切り口は円。切り口の円の面積は はてな" caption="球の半径 10 cm、中心から平面まで 6 cm。切り口の面積は？">
      <circle cx={o[0]} cy={o[1]} r={100} fill="none" stroke={INK} strokeWidth="1.5" />
      <polygon points={poly(...cs)} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <ellipse cx={c[0]} cy={c[1]} rx={80} ry={80 * Math.sin(EL)} fill={FILL} stroke={ACC} strokeWidth="2" />
      <L a={o} b={c} w={1.2} dash={HID} />
      <L a={o} b={e} w={1.2} dash={HID} />
      <Dot p={o} />
      <T p={[c[0] + 38, c[1] + 6]} s="面積 ?" c={ACC} bold size={15} />
      <T p={[o[0] - 7, (o[1] + c[1]) / 2 + 14]} s="6 cm" size={13} anchor="end" />
      <T p={[o[0] - 10, o[1] + 14]} s="中心" size={12} />
      <Lab a={o} b={e} s="10 cm" d={18} f={0.6} />
    </Fig>
  );
}
function H9() {
  const o: Pt = [102, 118];
  const u = 8.6;
  const p = orb(o, u);
  const P = p(0, 6, 0), Qq = p(8, 6, 0);
  const v: Pt = [242, 78], q: Pt = [242 + 88, 78], w: Pt = [242, 78 + 66];
  return (
    <Fig h={244} label="球の中心 O、切り口の円の中心 P、円周上の点 Q でできる直角三角形 OPQ。OP は 6、球の半径 OQ は 10、切り口の半径 PQ は 8 センチメートル" caption="取り出すのは △OPQ。斜辺は球の半径">
      <circle cx={o[0]} cy={o[1]} r={10 * u} fill="none" stroke={INK} strokeWidth="1.4" />
      <ellipse cx={P[0]} cy={P[1]} rx={8 * u} ry={8 * u * Math.sin(EL)} fill={FILL} stroke={INK} strokeWidth="1.4" />
      <polygon points={poly(o, P, Qq)} fill={HF} stroke={HOT} strokeWidth="2.2" />
      <Sq v={P} p={o} q={Qq} />
      <Dot p={o} /><Dot p={P} /><Dot p={Qq} />
      <T p={[o[0] - 3, o[1] + 18]} s="O" />
      <T p={[P[0] - 11, P[1] + 4]} s="P" />
      <T p={[Qq[0] + 12, Qq[1] + 1]} s="Q" />
      <polygon points={poly(v, q, w)} fill={HF} stroke={INK} strokeWidth="1.6" />
      <L a={v} b={q} c={HOT} w={2.8} />
      <Sq v={v} p={q} q={w} />
      <T p={[v[0] - 10, v[1] - 3]} s="P" />
      <T p={[q[0] + 11, q[1] + 2]} s="Q" />
      <T p={[w[0] - 3, w[1] + 18]} s="O" />
      <T p={[286, 69]} s="8 cm" c={HOT} bold size={15} />
      <T p={[235, 116]} s="6 cm" size={13} anchor="end" />
      <T p={[295, 126]} s="10 cm" size={13} anchor="start" />
      <T p={[280, 188]} s="面積 π × 64" size={13} />
      <T p={[280, 208]} s="＝ 64π cm²" size={15} bold />
    </Fig>
  );
}

/* ---------- 正四面体（step10） ---------- */

const tetra = (ox: number, oy: number, u: number) => {
  const p = obl(ox, oy, u);
  return { A: p(3, 2 * Math.sqrt(6), 2 * R3), B: p(0, 0, 3 * R3), C: p(6, 0, 3 * R3), D: p(3, 0, 0), H: p(3, 0, 2 * R3), M: p(4.5, 0, 1.5 * R3) };
};
function TetraEdges({ P }: { P: ReturnType<typeof tetra> }) {
  return (
    <g>
      <L a={P.B} b={P.C} w={1} dash={HID} />
      <L a={P.B} b={P.D} /><L a={P.C} b={P.D} /><L a={P.A} b={P.B} /><L a={P.A} b={P.C} /><L a={P.A} b={P.D} />
      <T p={[P.A[0], P.A[1] - 8]} s="A" />
      <T p={[P.B[0] - 11, P.B[1] - 1]} s="B" />
      <T p={[P.C[0] + 11, P.C[1] + 3]} s="C" />
      <T p={[P.D[0], P.D[1] + 17]} s="D" />
    </g>
  );
}
function S10() {
  const P = tetra(22, 208, 30);
  return (
    <Fig h={256} label="1 辺 6 センチメートルの正四面体 ABCD。頂点 A から底面 BCD にひいた垂線と底面との交点が H。H は B から辺 CD にひいた垂線の上にある。高さ AH は はてな" caption="1 辺 6 cm の正四面体。H は底面の中心。高さ AH は？">
      <TetraEdges P={P} />
      <L a={P.B} b={P.M} c={MUTED} w={1.3} dash={HID} />
      <L a={P.A} b={P.H} c={ACC} w={2.2} dash="5 3" />
      <Dot p={P.H} c={ACC} />
      <T p={[P.H[0] + 2, P.H[1] + 32]} s="H" size={13} />
      <Lab a={P.A} b={P.C} s="6 cm" d={24} />
      <T p={[mid(P.D, P.C)[0] + 22, mid(P.D, P.C)[1] + 22]} s="6 cm" size={13} />
      <L a={[P.H[0] + 5, 130]} b={[282, 96]} c={MUTED} w={0.9} />
      <Q p={[304, 98]} s="? cm" />
    </Fig>
  );
}
function H10() {
  const P = tetra(-18, 214, 22);
  const k = 17, x = 226;
  const B: Pt = [x, 78], M: Pt = [x + 3 * R3 * k, 78], C: Pt = [M[0], 78 - 3 * k], D: Pt = [M[0], 78 + 3 * k], H: Pt = [x + 2 * R3 * k, 78];
  const v: Pt = [H[0], 264];
  const h = 2 * Math.sqrt(6) * k;
  return (
    <Fig h={316} label="正四面体 ABCD と、その中の直角三角形 ABH。底面の正三角形 BCD の高さは 3 ルート 3 センチメートルで、BH はその 3 分の 2 の 2 ルート 3 センチメートル。AB は 6、AH は 2 ルート 6 センチメートル" caption="① で BH、② で AH。直角三角形を 2 回つなぐ">
      <polygon points={poly(P.B, P.C, P.M)} fill={FILL} />
      <polygon points={poly(P.A, P.B, P.H)} fill={HF} />
      <TetraEdges P={P} />
      <L a={P.B} b={P.M} c={MUTED} w={1.3} dash={HID} />
      <L a={P.B} b={P.H} c={ACC} w={2.4} />
      <L a={P.A} b={P.B} c={HOT} w={1.8} />
      <L a={P.A} b={P.H} c={HOT} w={2.8} />
      <Sq v={P.H} p={P.A} q={P.B} />
      <Dot p={P.H} c={HOT} />
      <T p={[P.H[0] + 2, P.H[1] + 27]} s="H" size={13} />
      <Lab a={P.A} b={P.C} s="6 cm" d={22} />
      <T p={[mid(P.D, P.C)[0] + 20, mid(P.D, P.C)[1] + 20]} s="6 cm" size={13} />

      <T p={[x + 30, 18]} s="① 底面" size={12} c={MUTED} anchor="end" />
      <polygon points={poly(B, C, M)} fill={FILL} />
      <polygon points={poly(B, C, D)} fill="none" stroke={INK} strokeWidth="1.4" />
      <L a={B} b={M} c={MUTED} w={1.4} />
      <L a={B} b={H} c={ACC} w={2.8} />
      <Sq v={M} p={B} q={C} />
      <Dot p={H} c={HOT} />
      <T p={[B[0] - 10, B[1] + 5]} s="B" size={13} />
      <T p={[C[0] + 10, C[1] + 2]} s="C" size={13} />
      <T p={[D[0] + 10, D[1] + 8]} s="D" size={13} />
      <T p={[H[0] + 1, H[1] + 17]} s="H" size={13} />
      <Lab a={B} b={C} s="6" d={11} size={13} />
      <T p={[M[0] + 7, 57]} s="3" size={13} anchor="start" />
      <T p={[x + 38, 93]} s="2√3" c={ACC} bold size={12} />
      <L a={[x, 84]} b={[x, 134]} c={MUTED} w={0.8} dash="2 3" />
      <Dim a={[x, 138]} b={[M[0], 138]} />
      <T p={[x + 44, 153]} s="3√3" size={13} />

      <T p={[x - 28, 180]} s="② 縦の切り口" size={12} c={MUTED} anchor="start" />
      <Rt v={v} w={2 * R3 * k} h={h} s={["2√3", "2√6 cm", "6"]} hot={[1]} fill={HF} />
      <L a={[x, v[1]]} b={v} c={ACC} w={2.6} />
      <T p={[v[0], v[1] - h - 6]} s="A" size={13} />
      <T p={[x - 10, v[1] + 8]} s="B" size={13} />
      <T p={[v[0] + 10, v[1] + 10]} s="H" size={13} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_47_2>>": S2,
  "<<MGS_47_3>>": S3,
  "<<MGS_47_5>>": S5,
  "<<MGS_47_6>>": S6,
  "<<MGS_47_7>>": S7,
  "<<MGS_47_9>>": S9,
  "<<MGS_47_10>>": S10,
  "<<MGH_47_1>>": () => (
    <Diagonal W={4} D={3} H={12} u={14} ox={50} x1={226} x2={264} names base={["4", "3", "5"]} side={["5", "12", "13 cm"]} dims={["4 cm", "3 cm", "12 cm"]}
      label="直方体と、その中の 2 つの直角三角形。底面の直角三角形 EFG は 4、3、5。縦の切り口の直角三角形 AEG は 12、5、13" caption="① の斜辺 EG（青）が、② の 1 辺になる" />
  ),
  "<<MGH_47_2>>": () => (
    <Diagonal W={3} D={2} H={6} u={21} ox={50} x1={224} x2={270} base={["3", "2", "√13"]} side={["√13", "6", "7 cm"]} dims={["3 cm", "2 cm", "6 cm"]}
      label="直方体と、その中の 2 つの直角三角形。底面の直角三角形は 3、2、ルート 13。縦の切り口の直角三角形は 6、ルート 13、7" caption="① の斜辺 √13（青）が、② の 1 辺になる" />
  ),
  "<<MGH_47_3>>": () => (
    <Diagonal W={1} D={1} H={1} u={66} ox={26} x1={204} x2={250} base={["a", "a", "√2a"]} side={["√2a", "a", "6√3"]} dims={["a", "a", "a"]}
      label="1 辺 a の立方体と、その中の 2 つの直角三角形。底面の直角三角形は a、a、ルート 2 a。縦の切り口の直角三角形は a、ルート 2 a で、斜辺は 6 ルート 3。a は 6 センチメートル" caption="a²＋a²＋a² ＝（6√3）²。だから a ＝ 6 cm" />
  ),
  "<<MGH_47_4>>": H4,
  "<<MGH_47_5>>": H5,
  "<<MGH_47_6>>": () => <ConeHint r={5} h={12} l={13} u={12} cx={98} x={230} find={1} vol="100π cm³" caption="切り口の半分が直角三角形。斜辺は母線" />,
  "<<MGH_47_7>>": () => <ConeHint r={6} h={8} l={10} u={15} cx={104} x={250} find={2} vol="96π cm³" caption="体積から半径 6 cm。直角三角形で母線へ" />,
  "<<MGH_47_8>>": H8,
  "<<MGH_47_9>>": H9,
  "<<MGH_47_10>>": H10,
};
