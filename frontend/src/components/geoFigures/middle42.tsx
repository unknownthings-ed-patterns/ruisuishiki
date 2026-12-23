/**
 * 系列42「相似の利用」の、問題の図（MGS）とヒント3の図（MGH）。
 * 地図は 1 cm ごとのくぎりを見せる。鏡と川は縦横同じ倍率（1 m を一定の画素）。
 * 小さな穴・定規と鉄塔・模型の船は、実際の割合ではかけないので「図の長さの割合は、実際とはちがう」と書く。
 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 26%, transparent)";
const GROUND = "color-mix(in oklch, var(--muted) 18%, transparent)";
const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
/** 線分の、a から k 個目（1 つ分の長さ step 画素）のくぎり。 */
function Cuts({ a, b, step, c = HOT, s = 5 }: { a: Pt; b: Pt; step: number; c?: string; s?: number }) {
  const u = unit(a, b);
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step - 1e-6) - 1;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const m: Pt = [a[0] + u[0] * step * (i + 1), a[1] + u[1] * step * (i + 1)];
        return <L key={i} a={[m[0] - u[1] * s, m[1] + u[0] * s]} b={[m[0] + u[1] * s, m[1] - u[0] * s]} c={c} w={1.6} />;
      })}
    </g>
  );
}
const NotToScale = ({ y }: { y: number }) => <T p={[180, y]} s="（図の長さの割合は、実際とはちがう）" size={11} c={MUTED} />;

/* ---------- 地図 ---------- */

/** 地図のわく・道・建物。横の道は y=roadY。 */
function MapSheet({ y, h, scale, roadY, low = false, children }: { y: number; h: number; scale: string; roadY: number; low?: boolean; children?: ReactNode }) {
  return (
    <g>
      <rect x={20} y={y} width={320} height={h} rx={6} fill={GROUND} stroke={INK} strokeWidth="1.2" />
      <rect x={21} y={roadY - 6} width={318} height={12} fill="var(--background)" stroke="none" />
      <T p={low ? [30, y + h - 12] : [330, y + 18]} s={`縮尺 ${scale}`} size={13} anchor={low ? "start" : "end"} />
      {children}
    </g>
  );
}
/** 地図の上の道のり。1 cm＝px 画素、len cm、1 cm が実際の each m。hint ならくぎりと実際の長さをかく。 */
function MapLength({ px, len, each, scale, hint, label, caption }: { px: number; len: number; each: number; scale: string; hint: boolean; label: string; caption: string }) {
  const w = px * len;
  const a: Pt = [180 - w / 2, 112], b: Pt = [180 + w / 2, 112];
  const pieces = Array.from({ length: Math.ceil(len) }, (_, i) => [i, Math.min(1, len - i)]);
  return (
    <Fig h={hint ? 238 : 210} label={label} caption={caption}>
      <MapSheet y={16} h={hint ? 146 : 154} scale={scale} roadY={112}>
        <rect x={40} y={34} width={50} height={34} fill="none" stroke={MUTED} strokeWidth="1" />
        <rect x={130} y={34} width={42} height={28} fill="none" stroke={MUTED} strokeWidth="1" />
      </MapSheet>
      <L a={a} b={b} c={hint ? HOT : ACC} w={2.8} />
      {hint && <Cuts a={a} b={b} step={px} s={7} />}
      <Dot p={a} />
      <Dot p={b} />
      <T p={[a[0] - 12, 98]} s="P" />
      <T p={[b[0] + (hint && len % 1 ? 20 : 12), 98]} s="Q" />
      {hint &&
        pieces.map(([i, k]) => <T key={i} p={[a[0] + px * (i + k / 2) + (k < 1 ? 5 : 0), 98]} s={`${each * k} m`} size={px < 40 ? 12 : 13} c={HOT} />)}
      <Dim a={[a[0], 132]} b={[b[0], 132]} />
      <T p={[180, 151]} s={`地図の上で ${len} cm`} size={13} />
      {hint ? <T p={[180, 192]} s={`実際は ${each * len} m`} size={16} c={HOT} bold /> : <Q p={[180, 88]} s="実際は ? m" />}
      {hint && <T p={[180, 212]} s={`1 cm → ${each * 100} cm ＝ ${each} m`} size={13} />}
    </Fig>
  );
}
const H1 = () => (
  <MapLength px={30} len={6} each={5} scale="1/500" hint caption="1 cm が 5 m。それが 6 つ分" label="縮尺 500 分の 1 の地図。P から Q までの 6 センチメートルを 1 センチメートルずつに区切ると、1 つが実際の 5 メートル。6 つ分で実際は 30 メートル" />
);
const S2 = () => (
  <MapLength px={48} len={3.5} each={20} scale="1/2000" hint={false} caption="地図の 3.5 cm は、実際には何 m？" label="縮尺 2000 分の 1 の地図。地図の上の P から Q までは 3.5 センチメートル。実際の長さは はてな" />
);
const H2 = () => (
  <MapLength px={48} len={3.5} each={20} scale="1/2000" hint caption="1 cm が 20 m。それが 3 つ半" label="縮尺 2000 分の 1 の地図。P から Q までの 3.5 センチメートルを 1 センチメートルずつに区切ると、1 つが実際の 20 メートル。3 つと半分で実際は 70 メートル" />
);

function Road3({ hint }: { hint: boolean }) {
  const a: Pt = [36, 56], b: Pt = [324, 56], p: Pt = [96, 178], q: Pt = [264, 178];
  const six = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      <T p={[36, 24]} s="実際の道" size={13} anchor="start" />
      <T p={[180, 24]} s="240 m" size={14} />
      <rect x={30} y={49} width={300} height={14} fill={GROUND} stroke="none" />
      <L a={a} b={b} c={hint ? HOT : INK} w={2.8} />
      <L a={a} b={p} c={MUTED} w={1} dash="4 4" />
      <L a={b} b={q} c={MUTED} w={1} dash="4 4" />
      <MapSheet y={118} h={100} scale="1/4000" roadY={178} low />
      <L a={p} b={q} c={hint ? HOT : ACC} w={2.8} />
      {[a, b, p, q].map((d, i) => <Dot key={i} p={d} />)}
      {hint && (
        <g>
          <Cuts a={a} b={b} step={48} s={6} />
          <Cuts a={p} b={q} step={28} s={6} />
          {six.map((i) => <T key={i} p={[60 + 48 * i, 44]} s="40 m" size={13} />)}
          {six.map((i) => <T key={i} p={[110 + 28 * i, 165]} s="1" size={13} c={HOT} />)}
        </g>
      )}
      {hint ? <T p={[180, 206]} s="6 cm" size={16} c={HOT} bold /> : <Q p={[180, 206]} s="? cm" />}
    </g>
  );
}
const S3 = () => (
  <Fig h={246} label="実際の長さが 240 メートルの道と、それを縮尺 4000 分の 1 の地図にかいたもの。地図の上の長さは はてな" caption="地図の上では何 cm？">
    <Road3 hint={false} />
  </Fig>
);
const H3 = () => (
  <Fig h={246} label="240 メートルの道を 40 メートルずつ 6 つに区切った図。縮尺 4000 分の 1 の地図では 40 メートルが 1 センチメートルなので、地図の上では 6 センチメートル" caption="4000 cm ＝ 40 m が、地図の 1 cm。それが 6 つ分">
    <Road3 hint />
  </Fig>
);

/* ---------- step4：鏡（1 m＝9 画素） ---------- */

function H4() {
  const u = 9, gy = 236;
  const F: Pt = [34, gy], E: Pt = [34, gy - 1.5 * u], M: Pt = [34 + 2 * u, gy], B: Pt = [34 + 32 * u, gy], P: Pt = [34 + 32 * u, gy - 22.5 * u];
  const k = 30;
  const f: Pt = [58, 90], e: Pt = [58, 90 - 1.5 * k], e1: Pt = [58, 90 + 1.5 * k], m: Pt = [58 + 2 * k, 90], t: Pt = [m[0] + 28, 90 - 21];
  const a = (Math.atan(0.75) * 180) / Math.PI;
  return (
    <Fig h={280} label="目 E、その真下 F、鏡 M がつくる小さい直角三角形と、塔のてっぺん T、もと B、鏡 M がつくる大きい直角三角形。鏡のところの角が等しいので相似。30 メートルは 2 メートルの 15 こ分、塔の高さも 1.5 メートルの 15 こ分で 22.5 メートル。左上の拡大図には、目を地面の下へ折り返した点 E プライムがあり、E プライム、M、T は一直線に並ぶ" caption="30 m は 2 m の 15 こ分。高さも 1.5 m の 15 こ分">
      <L a={[14, gy]} b={[346, gy]} w={1.4} />
      <polygon points={poly(P, B, M)} fill={FILL} stroke="none" />
      <polygon points={poly(E, F, M)} fill={FILL} stroke="none" />
      <L a={M} b={P} c={ACC} w={1.5} />
      <L a={E} b={M} c={ACC} w={1.5} />
      <L a={F} b={E} w={2} />
      <L a={M} b={B} c={HOT} w={2} />
      <L a={B} b={P} c={HOT} w={3} />
      <Cuts a={M} b={B} step={2 * u} s={4} />
      <Cuts a={B} b={P} step={1.5 * u} s={5} />
      <Dot p={M} />
      <T p={[E[0] - 11, E[1] + 1]} s="E" size={12} />
      <T p={[F[0] - 5, F[1] + 17]} s="F" size={12} />
      <T p={[M[0] + 2, M[1] + 17]} s="M" size={12} />
      <T p={[B[0] + 2, B[1] + 18]} s="B" />
      <T p={[P[0] + 2, P[1] - 8]} s="T" />
      <T p={[190, gy + 18]} s="30 m" size={13} />
      <T p={[308, 154]} s="22.5 m" size={16} c={HOT} bold anchor="end" />
      <rect x={10} y={12} width={146} height={140} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      <T p={[17, 27]} s="左はしの拡大" size={11} c={MUTED} anchor="start" />
      <polygon points={poly(e, f, m)} fill={FILL} stroke="none" />
      <L a={[50, 90]} b={[150, 90]} w={1.3} />
      <L a={f} b={e} w={2.2} />
      <L a={f} b={e1} c={MUTED} w={1.2} dash="4 3" />
      <L a={e} b={m} c={ACC} w={1.5} />
      <L a={m} b={t} c={ACC} w={1.5} />
      <L a={e1} b={m} c={MUTED} w={1.2} dash="4 3" />
      <Arc o={m} r={16} a1={0} a2={a} c={HOT} w={2} />
      <Arc o={m} r={16} a1={180 - a} a2={180} c={HOT} w={2} />
      <Sq v={f} p={m} q={e} />
      <Dot p={e1} c={MUTED} />
      <T p={[e[0] - 11, e[1] + 5]} s="E" size={13} />
      <T p={[f[0] - 15, f[1] + 5]} s="F" size={13} />
      <T p={[m[0] + 2, m[1] + 17]} s="M" size={13} />
      <T p={[e1[0] - 12, e1[1] + 5]} s="E′" size={13} />
      <T p={[f[0] - 5, 72]} s="1.5 m" size={12} anchor="end" />
      <T p={[86, 86]} s="2 m" size={12} />
    </Fig>
  );
}

/* ---------- step5・6：小さな穴 ---------- */

const H0: Pt = [244, 108];
const top0: Pt = [76, 48], bot0: Pt = [76, 168];
const back0 = 304;
const img = (p: Pt): Pt => [back0, H0[1] + ((H0[1] - p[1]) * (back0 - H0[0])) / (H0[0] - p[0])];

function Pinhole({ obj, hint, children }: { obj: "pole" | "tree"; hint: boolean; children: ReactNode }) {
  const a = img(top0), b = img(bot0);
  const r = 18, s = r * ((back0 - H0[0]) / (H0[0] - top0[0]));
  return (
    <g>
      <L a={[56, bot0[1]]} b={[232, bot0[1]]} c={MUTED} w={1} />
      <rect x={H0[0]} y={66} width={back0 - H0[0]} height={84} fill={hint ? "none" : GROUND} stroke={INK} strokeWidth="1.4" />
      {hint && <polygon points={poly(top0, bot0, H0)} fill={FILL} stroke="none" />}
      {hint && <polygon points={poly(a, b, H0)} fill={FILL} stroke="none" />}
      <L a={top0} b={a} c={ACC} w={1.4} />
      <L a={bot0} b={b} c={ACC} w={1.4} />
      {obj === "pole" ? (
        <g>
          <polygon points={poly(top0, [top0[0] + 24, top0[1] + 8], [top0[0], top0[1] + 16])} fill={FILL} stroke={ACC} strokeWidth="1" />
          <polygon points={poly(a, [a[0] - 8.6, a[1] - 2.9], [a[0], a[1] - 5.7])} fill={FILL} stroke={ACC} strokeWidth="1" />
        </g>
      ) : (
        <g>
          <ellipse cx={top0[0]} cy={top0[1] + 30} rx={r} ry={30} fill={FILL} stroke={ACC} strokeWidth="1.2" />
          <path d={`M ${a[0]},${a[1]} A ${s} ${30 * (s / r)} 0 0 1 ${a[0]},${a[1] - 60 * (s / r)}`} fill={FILL} stroke={ACC} strokeWidth="1.2" />
        </g>
      )}
      <L a={top0} b={bot0} w={3} />
      <L a={a} b={b} c={INK} w={3} />
      <circle cx={H0[0]} cy={H0[1]} r="3" fill="var(--background)" stroke={INK} strokeWidth="1.2" />
      <T p={[H0[0] - 5, H0[1] - 12]} s="穴" size={12} anchor="end" />
      {children}
    </g>
  );
}
/** 穴のところの、向かい合う等しい角。 */
function HoleAngles() {
  const a = (Math.atan2(60, H0[0] - top0[0]) * 180) / Math.PI;
  return (
    <g>
      <Arc o={H0} r={24} a1={180 - a} a2={180 + a} c={HOT} w={2} />
      <Arc o={H0} r={24} a1={-a} a2={a} c={HOT} w={2} />
    </g>
  );
}
function Dist({ near, nearHot, ratio }: { near: string; nearHot: boolean; ratio?: string }) {
  return (
    <g>
      <Dim a={[top0[0], 184]} b={[H0[0], 184]} />
      <Dim a={[H0[0], 184]} b={[back0, 184]} />
      <T p={[160, 203]} s={ratio ? "25 m ＝ 2500 cm" : "25 m"} size={13} />
      <T p={[276, 203]} s={near} size={nearHot ? 15 : 13} c={nearHot ? HOT : INK} bold={nearHot} />
      {ratio && <T p={[244, 226]} s={`${ratio} ： 1`} size={14} c={HOT} />}
    </g>
  );
}
const H5 = () => (
  <Fig h={272} label="旗ざおと穴がつくる大きい三角形と、奥の面の像と穴がつくる小さい三角形。穴で向かい合う角は等しく、相似。穴からの距離は 2500 センチメートルと 10 センチメートルで 250 対 1。像が 4 センチメートルなので旗ざおは 10 メートル" caption="穴からの距離が 250 倍なら、高さも 250 倍">
    <Pinhole obj="pole" hint>
      <HoleAngles />
      <T p={[66, 114]} s="10 m" size={16} c={HOT} bold anchor="end" />
      <T p={[311, 113]} s="4 cm" size={13} anchor="start" />
    </Pinhole>
    <Dist near="10 cm" nearHot={false} ratio="250" />
    <NotToScale y={246} />
  </Fig>
);
const S6 = () => (
  <Fig h={250} label="左に高さ 12 メートルの木、右に小さな穴のあいた箱。木から穴まで 25 メートル。奥の面にさかさまに映った木の像の長さは 6 センチメートル。穴から奥の面までの距離は はてな" caption="像を 6 cm にしたい。穴から奥の面まで何 cm？">
    <Pinhole obj="tree" hint={false}>
      <T p={[52, 112]} s="12 m" size={13} anchor="end" />
      <T p={[311, 113]} s="6 cm" size={13} anchor="start" />
      <Dim a={[top0[0], 184]} b={[H0[0], 184]} />
      <Dim a={[H0[0], 184]} b={[back0, 184]} />
      <T p={[160, 203]} s="25 m" size={13} />
      <Q p={[276, 204]} s="? cm" />
    </Pinhole>
    <NotToScale y={224} />
  </Fig>
);
const H6 = () => (
  <Fig h={272} label="高さ 12 メートルの木と穴がつくる大きい三角形と、6 センチメートルの像と穴がつくる小さい三角形。高さは 200 対 1 なので、穴からの距離も 200 対 1。2500 センチメートルを 200 で割って 12.5 センチメートル" caption="高さが 200 倍だから、穴からの距離も 200 倍">
    <Pinhole obj="tree" hint>
      <HoleAngles />
      <T p={[52, 106]} s="12 m" size={13} anchor="end" />
      <T p={[54, 124]} s="1200 cm" size={11} anchor="end" />
      <T p={[311, 113]} s="6 cm" size={13} anchor="start" />
    </Pinhole>
    <Dist near="12.5 cm" nearHot ratio="200" />
    <NotToScale y={246} />
  </Fig>
);

/* ---------- step7：地図の 4 cm²（1 cm＝30 画素） ---------- */

const c7 = 30;
const at7 = (x: number, y: number): Pt => [44 + x * c7, 70 + y * c7];
const land7 = poly(at7(0, 0), at7(3, 0), at7(3, 1), at7(2, 1), at7(2, 2), at7(1, 2), at7(1, 1), at7(0, 1));

const S7 = () => (
  <Fig h={208} label="縮尺 25000 分の 1 の地図。その上に、面積が 4 平方センチメートルの土地がかいてある。実際の面積は はてな" caption="この土地の実際の面積は何 m²？">
    <rect x={20} y={16} width={320} height={156} rx={6} fill={GROUND} stroke={INK} strokeWidth="1.2" />
    <T p={[330, 36]} s="縮尺 1/25000" size={13} anchor="end" />
    <polygon points={land7} fill={FILL} stroke={ACC} strokeWidth="2.2" transform="translate(16 4)" />
    <T p={[106, 94]} s="4 cm²" size={13} />
    <Q p={[248, 114]} s="実際は ? m²" />
  </Fig>
);
function H7() {
  const a: Pt = [210, 52], w = 96;
  return (
    <Fig h={248} label="地図の 4 平方センチメートルの土地を 1 平方センチメートルの正方形 4 つに分けた図。1 つは実際には 1 辺 250 メートルの正方形で 62500 平方メートル。4 つ分で 250000 平方メートル" caption="1 cm² の正方形 1 つが、実際は 250 m 四方">
      <T p={[92, 32]} s="縮尺 1/25000 の地図" size={13} />
      <polygon points={land7} fill={FILL} stroke={ACC} strokeWidth="2.2" />
      <polygon points={poly(at7(2, 0), at7(3, 0), at7(3, 1), at7(2, 1))} fill={HOTFILL} stroke="none" />
      <L a={at7(1, 0)} b={at7(1, 1)} c={HOT} w={1.8} />
      <L a={at7(2, 0)} b={at7(2, 1)} c={HOT} w={1.8} />
      <L a={at7(1, 1)} b={at7(2, 1)} c={HOT} w={1.8} />
      {([[0, 0], [1, 0], [2, 0], [1, 1]] as Pt[]).map(([x, y]) => <T key={`${x}${y}`} p={[at7(x + 0.5, 0)[0], at7(0, y + 0.5)[1] + 5]} s="1" size={13} />)}
      <T p={[89, 152]} s="4 cm²" size={13} />
      <L a={at7(3, 0)} b={a} c={MUTED} w={1} dash="4 4" />
      <L a={at7(3, 1)} b={[a[0], a[1] + w]} c={MUTED} w={1} dash="4 4" />
      <rect x={a[0]} y={a[1]} width={w} height={w} fill={HOTFILL} stroke={HOT} strokeWidth="2.2" />
      <T p={[a[0] + w / 2, a[1] - 9]} s="250 m" size={13} c={HOT} />
      <T p={[a[0] + w + 6, a[1] + w / 2 + 5]} s="250 m" size={13} c={HOT} anchor="start" />
      <T p={[a[0] + w / 2, a[1] + w / 2 + 5]} s="62500 m²" size={14} />
      <T p={[180, 184]} s="62500 × 4" size={13} />
      <T p={[180, 210]} s="250000 m²" size={17} c={HOT} bold />
    </Fig>
  );
}

/* ---------- step8：定規と鉄塔 ---------- */

function Tower8({ hint, children }: { hint: boolean; children: ReactNode }) {
  const E: Pt = [32, 162], P: Pt = [312, 34], B: Pt = [312, 182];
  const r1 = lerp(E, P, 0.32), r2 = lerp(E, B, 0.32);
  const foot = [10, 7.6, 5.2, 2.8, 0.6];
  return (
    <g>
      <L a={[220, B[1]]} b={[346, B[1]]} c={MUTED} w={1} />
      {hint && <polygon points={poly(E, P, B)} fill={FILL} stroke="none" />}
      {hint && <polygon points={poly(E, r1, r2)} fill={HOTFILL} stroke="none" />}
      <L a={E} b={P} c={ACC} w={1.4} />
      <L a={E} b={B} c={ACC} w={1.4} />
      <L a={[B[0] - 10, B[1]]} b={P} w={1.6} />
      <L a={[B[0] + 10, B[1]]} b={P} w={1.6} />
      {foot.slice(1).map((f, i) => {
        const y = B[1] - (1 - f / 10) * 148;
        const y0 = B[1] - (1 - foot[i] / 10) * 148;
        return (
          <g key={i}>
            <L a={[B[0] - foot[i], y0]} b={[B[0] + f, y]} w={0.9} />
            <L a={[B[0] - f, y]} b={[B[0] + f, y]} w={0.9} />
          </g>
        );
      })}
      <rect x={r1[0]} y={104} width={9} height={76} fill={GROUND} stroke={INK} strokeWidth="1.2" />
      {Array.from({ length: 12 }, (_, i) => <L key={i} a={[r1[0], 110 + i * 6]} b={[r1[0] + 4, 110 + i * 6]} w={0.8} />)}
      <L a={r1} b={r2} c={hint ? HOT : ACC} w={3.2} />
      <Dot p={E} />
      <T p={[E[0] - 2, E[1] - 10]} s="目" size={13} />
      <T p={[r1[0] + 6, 97]} s="定規" size={12} />
      <T p={[r1[0] + 14, (r1[1] + r2[1]) / 2 + 6]} s="4.2 cm" size={13} anchor="start" />
      <T p={[P[0], P[1] - 9]} s="鉄塔" size={12} />
      <Dim a={[E[0], 200]} b={[r1[0], 200]} />
      <T p={[(E[0] + r1[0]) / 2, 218]} s="60 cm" size={13} />
      <Dim a={[E[0], 228]} b={[B[0], 228]} />
      {children}
    </g>
  );
}
const S8 = () => (
  <Fig h={292} label="左の目から 60 センチメートル先に立てた定規の上で、500 メートル先の鉄塔が 4.2 センチメートルの長さに重なって見える図。鉄塔の高さは はてな" caption="鉄塔の高さは何 m？">
    <Tower8 hint={false}>
      <T p={[210, 246]} s="500 m" size={13} />
      <Q p={[334, 116]} />
    </Tower8>
    <NotToScale y={262} />
  </Fig>
);
const H8 = () => (
  <Fig h={292} label="目と定規の 4.2 センチメートルがつくる小さい三角形と、目と鉄塔がつくる大きい三角形。目の角が共通で相似。距離が 3 分の 2500 倍なので、鉄塔の高さは 3500 センチメートル、35 メートル" caption="距離が 2500/3 倍なら、高さも 2500/3 倍">
    <Tower8 hint>
      <T p={[210, 246]} s="500 m ＝ 50000 cm" size={13} />
      <T p={[294, 120]} s="35 m" size={16} c={HOT} bold anchor="end" />
    </Tower8>
    <NotToScale y={262} />
  </Fig>
);

/* ---------- step9：船の模型 ---------- */

/** 船（横 8・高さ 5 を k 倍）。o は船底の左下。 */
function Ship({ o, k, c }: { o: Pt; k: number; c: string }) {
  const at = (x: number, y: number): Pt => [o[0] + x * k, o[1] - y * k];
  return (
    <g>
      <polygon points={poly(at(1, 0), at(6.6, 0), at(8, 2), at(0, 2))} fill={FILL} stroke={c} strokeWidth="1.7" />
      <polygon points={poly(at(1.4, 2), at(5, 2), at(5, 3.4), at(1.4, 3.4))} fill={FILL} stroke={c} strokeWidth="1.5" />
      <polygon points={poly(at(2.4, 3.4), at(3.4, 3.4), at(3.4, 5), at(2.4, 5))} fill={FILL} stroke={c} strokeWidth="1.5" />
    </g>
  );
}
/** 船を入れる箱と、3 つの向き。 */
function Crate({ o, k, c, hot }: { o: Pt; k: number; c: string; hot: boolean }) {
  const X: Pt = [8 * k, 0], Y: Pt = [0, -5 * k], Z: Pt = [2.4 * k, -1.8 * k];
  const at = (x: number, y: number, z: number): Pt => [o[0] + X[0] * x + Z[0] * z, o[1] + Y[1] * y + Z[1] * z];
  const main = hot ? HOT : INK, w = hot ? 2.6 : 1.8;
  return (
    <g>
      <polyline points={poly(at(0, 0, 0), at(0, 1, 0), at(1, 1, 0))} fill="none" stroke={c} strokeWidth="0.9" strokeDasharray="3 3" />
      <polyline points={poly(at(0, 1, 0), at(0, 1, 1), at(1, 1, 1), at(1, 1, 0))} fill="none" stroke={c} strokeWidth="0.9" strokeDasharray="3 3" />
      <L a={at(1, 1, 1)} b={at(1, 0, 1)} c={c} w={0.9} dash="3 3" />
      <L a={at(0, 0, 0)} b={at(1, 0, 0)} c={main} w={w} />
      <L a={at(1, 0, 0)} b={at(1, 1, 0)} c={main} w={w} />
      <L a={at(1, 0, 0)} b={at(1, 0, 1)} c={main} w={w} />
    </g>
  );
}
const S9 = () => (
  <Fig h={214} label="実物の船と、それを 50 分の 1 に縮めた模型。模型の体積は 2 リットル、実物の体積は はてな" caption="実物の体積は何 m³？">
    <Ship o={[26, 140]} k={7} c={INK} />
    <Ship o={[140, 140]} k={23} c={ACC} />
    <T p={[54, 162]} s="模型 2 L" size={13} />
    <T p={[54, 94]} s="1/50 の模型" size={12} />
    <Q p={[226, 163]} s="実物 ? m³" />
    <NotToScale y={186} />
  </Fig>
);
const H9 = () => (
  <Fig h={270} label="模型の船と実物の船を、それぞれ箱に入れた図。横も縦も高さも 50 倍なので、体積は 50 かける 50 かける 50 で 125000 倍。2 リットルが 250000 リットル、250 立方メートルになる" caption="のびる向きが 3 つ。体積は 50×50×50 倍">
    <Crate o={[14, 160]} k={7} c={MUTED} hot={false} />
    <Ship o={[14, 160]} k={7} c={INK} />
    <Crate o={[112, 160]} k={18} c={MUTED} hot />
    <Ship o={[112, 160]} k={18} c={ACC} />
    <L a={[88, 138]} b={[102, 138]} c={MUTED} w={1.4} />
    <Head from={[88, 138]} to={[106, 138]} c={MUTED} />
    <T p={[44, 180]} s="模型 2 L" size={13} />
    <T p={[184, 179]} s="横 ×50" size={13} c={HOT} />
    <T p={[250, 104]} s="高さ" size={13} c={HOT} anchor="end" />
    <T p={[250, 120]} s="×50" size={13} c={HOT} anchor="end" />
    <T p={[286, 160]} s="縦 ×50" size={13} c={HOT} anchor="start" />
    <T p={[180, 204]} s="2 L × 125000 ＝ 250000 L" size={13} />
    <T p={[180, 227]} s="250 m³" size={17} c={HOT} bold />
    <NotToScale y={245} />
  </Fig>
);

/* ---------- step10：川幅（1 m＝6.2 画素、問題の図と同じ形） ---------- */

function H10() {
  const u = 6.2;
  const at = (x: number, y: number): Pt => [58 + u * x, 194 - u * y];
  const A = at(0, 0), P = at(0, 24), B = at(30, 0), C = at(40, 0), D = at(40, -8);
  return (
    <Fig h={284} label="川をはさんだ大きい直角三角形 TAB と、こちら岸の小さい直角三角形 DCB。B で向かい合う角が等しいので相似。AB は 10 メートルの 3 つ分、TA も 8 メートルの 3 つ分で 24 メートル" caption="AB は CB の 3 つ分。TA も CD の 3 つ分">
      <rect x={14} y={P[1]} width={332} height={A[1] - P[1]} fill={GROUND} stroke="none" />
      <L a={[14, P[1]]} b={[346, P[1]]} w={1.4} />
      <L a={[14, A[1]]} b={[346, A[1]]} w={1.4} />
      <T p={[342, P[1] - 8]} s="向こう岸" size={12} c={MUTED} anchor="end" />
      <T p={[88, A[1] + 34]} s="こちら岸" size={12} c={MUTED} />
      <polygon points={poly(P, A, B)} fill={FILL} stroke="none" />
      <polygon points={poly(D, C, B)} fill={HOTFILL} stroke="none" />
      <L a={P} b={D} c={ACC} w={1.7} />
      <L a={P} b={A} c={HOT} w={2.8} />
      <L a={A} b={C} w={2} />
      <L a={C} b={D} c={HOT} w={2.8} />
      <Cuts a={A} b={C} step={10 * u} s={6} />
      <Cuts a={A} b={P} step={8 * u} s={6} />
      <Arc o={B} r={20} a1={180 - (Math.atan(0.8) * 180) / Math.PI} a2={180} c={HOT} w={2} />
      <Arc o={B} r={20} a1={-(Math.atan(0.8) * 180) / Math.PI} a2={0} c={HOT} w={2} />
      <Sq v={A} p={B} q={P} />
      <Sq v={C} p={B} q={D} />
      {[P, A, B, C, D].map((p, i) => <Dot key={i} p={p} />)}
      <T p={[P[0], P[1] - 9]} s="T" />
      <T p={[A[0] - 10, A[1] + 17]} s="A" />
      <T p={[B[0] - 4, B[1] + 20]} s="B" />
      <T p={[C[0] + 12, C[1] - 6]} s="C" />
      <T p={[D[0] + 12, D[1] + 6]} s="D" />
      <T p={[A[0] + 15 * u, A[1] + 19]} s="30 m" size={13} />
      <T p={[A[0] + 35.5 * u, A[1] - 8]} s="10 m" size={13} />
      <T p={[C[0] + 9, C[1] + 29]} s="8 m" size={13} anchor="start" />
      <T p={[A[0] - 10, 126]} s="24 m" size={15} c={HOT} bold anchor="end" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_42_2>>": S2,
  "<<MGS_42_3>>": S3,
  "<<MGS_42_6>>": S6,
  "<<MGS_42_7>>": S7,
  "<<MGS_42_8>>": S8,
  "<<MGS_42_9>>": S9,
  "<<MGH_42_1>>": H1,
  "<<MGH_42_2>>": H2,
  "<<MGH_42_3>>": H3,
  "<<MGH_42_4>>": H4,
  "<<MGH_42_5>>": H5,
  "<<MGH_42_6>>": H6,
  "<<MGH_42_7>>": H7,
  "<<MGH_42_8>>": H8,
  "<<MGH_42_9>>": H9,
  "<<MGH_42_10>>": H10,
};
