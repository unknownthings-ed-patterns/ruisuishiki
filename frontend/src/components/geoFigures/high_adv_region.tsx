/** 高校・図形と方程式「領域」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, L, MUTED, T, pol, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, CircleEq, LineEq, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; x: number; y: number; dx?: number; dy?: number };
/** 座標 (x, y) の点から画面で (dx, dy) ずらした所に置く文字。 */
const Lb = ({ g, x, y, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, x, y)[0] + dx, at(g, x, y)[1] + dy]} {...r} />;
/** 座標で両端を決める線分。 */
const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
const P = ({ g, x, y, c }: { g: Plane; x: number; y: number; c?: string }) => <Dot p={at(g, x, y)} c={c} />;

/** 半平面 ax + by + c ≧ 0 で多角形を切る。 */
function cut(ps: Pt[], [a, b, c]: [number, number, number]): Pt[] {
  const v = ([x, y]: Pt) => a * x + b * y + c;
  return ps.flatMap((p, i) => {
    const q = ps[(i + 1) % ps.length];
    const [m, n] = [v(p), v(q)];
    const t = m / (m - n);
    const x: Pt[] = m * n < 0 ? [[p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]] : [];
    return m >= 0 ? [p, ...x] : x;
  });
}
const box = (g: Plane): Pt[] => [[g.x[0], g.y[0]], [g.x[1], g.y[0]], [g.x[1], g.y[1]], [g.x[0], g.y[1]]];
const Area = ({ g, ps }: { g: Plane; ps: Pt[] }) => <polygon points={poly(...ps.map((p) => at(g, ...p)))} fill={FILL} />;
/** 含まない端の点（白い丸）。 */
const Hole = ({ g, x, y, c = HOT }: { g: Plane; x: number; y: number; c?: string }) => <circle cx={at(g, x, y)[0]} cy={at(g, x, y)[1]} r="3.6" fill="var(--background)" stroke={c} strokeWidth="1.8" />;

/** 円の外側をぬる（枠から円をくりぬく）。 */
function Outside({ g, p, q, r }: { g: Plane; p: number; q: number; r: number }) {
  const [a, b] = [at(g, g.x[0], g.y[1]), at(g, g.x[1], g.y[0])];
  const c = at(g, p, q), R = r * g.s;
  return <path d={`M ${a[0]} ${a[1]} H ${b[0]} V ${b[1]} H ${a[0]} Z M ${c[0] - R} ${c[1]} a ${R} ${R} 0 1 0 ${2 * R} 0 a ${R} ${R} 0 1 0 ${-2 * R} 0 Z`} fill={FILL} fillRule="evenodd" />;
}
const G8: Plane = { o: [180, 122], s: 26, x: [-6, 6], y: [-3.8, 3.9] };
const G10: Plane = { o: [168, 122], s: 18.5, x: [-7.5, 9], y: [-5.6, 5.7] };
const disc10: Pt[] = Array.from({ length: 180 }, (_, i) => [5 * Math.cos(rad(2 * i)), 5 * Math.sin(rad(2 * i))]);
function Base10() {
  const g = G10;
  return (
    <g>
      <Area g={g} ps={cut(disc10, [-1, 1, 1])} />
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={5} dash="5 4" />
      <LineEq g={g} a={1} b={-1} c={-1} dash="5 4" />
      <Lb g={g} x={5.6} y={4.6} dx={18} dy={8} s="y ＝ x − 1" size={13} anchor="start" />
      <Lb g={g} x={-3.8} y={3.8} dx={-4} dy={-6} s="x² ＋ y² ＝ 25" size={13} anchor="end" />
    </g>
  );
}

/* ---------- 問題の図 ---------- */

function S8() {
  const g = G8;
  return (
    <Fig h={246} label="円 x² ＋ y² ＝ 9 の外側をぬった図。円周と x 軸の正の側の交点が (N, 0)" caption="円周の上の点 (N, 0) の N は？">
      <Outside g={g} p={0} q={0} r={3} />
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={3} dash="5 4" />
      <P g={g} x={3} y={0} c={ACC} />
      <Lb g={g} x={3} y={0} dx={8} dy={18} s="(N, 0)" c={ACC} bold anchor="start" />
      <Lb g={g} x={2.3} y={2.6} dx={4} dy={-4} s="x² ＋ y² ＞ 9" size={14} anchor="start" />
    </Fig>
  );
}
function S10() {
  return (
    <Fig h={246} label="円 x² ＋ y² ＝ 25 の内側で、直線 y ＝ x − 1 の上側の部分をぬった図" caption="円の内側で、しかも直線の上側">
      <Base10 />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

/** 直線 y = mx + n の上側と、x = v の縦線。境界の高さから上が赤。 */
function Upper({ g, m, n, v, eq, eqAt, eqEnd = false }: { g: Plane; m: number; n: number; v: number; eq: string; eqAt: Pt; eqEnd?: boolean }) {
  const b = m * v + n, top = g.y[1];
  return (
    <g>
      <Area g={g} ps={cut(box(g), [-m, 1, -n])} />
      <Axes g={g} tx={[v]} />
      <LineEq g={g} a={m} b={-1} c={n} dash="5 4" />
      <Sg g={g} a={[v, 0]} b={[v, b]} c={MUTED} w={1.2} dash="3 3" />
      <Sg g={g} a={[0, b]} b={[v, b]} c={MUTED} w={1.2} dash="3 3" />
      <Sg g={g} a={[v, b]} b={[v, top]} c={HOT} w={3} />
      <Head from={at(g, v, b)} to={at(g, v, top)} c={HOT} s={10} />
      <Hole g={g} x={v} y={b} />
      <Lb g={g} x={0} y={b} dx={-7} dy={6} s={`${b}`} c={HOT} size={17} bold anchor="end" />
      <Lb g={g} x={v} y={top} dx={-9} dy={18} s={`y ＞ ${b}`} c={HOT} size={15} bold anchor="end" />
      <Lb g={g} x={eqAt[0]} y={eqAt[1]} s={eq} size={13} anchor={eqEnd ? "end" : "start"} />
    </g>
  );
}
function H1() {
  return (
    <Fig h={246} label="直線 y ＝ x ＋ 1 の上側。x ＝ 3 の縦線は、高さ 4 で境界をこえて領域に入る" caption="x ＝ 3 の縦線は、高さ 4 から上が領域の中">
      <Upper g={{ o: [96, 190], s: 26, x: [-2.8, 9], y: [-1.1, 6.5] }} m={1} n={1} v={3} eq="y ＝ x ＋ 1" eqAt={[4.7, 4.6]} />
    </Fig>
  );
}
function H2() {
  return (
    <Fig h={246} label="直線 y ＝ x ＋ 1 の上側。x ＝ 5 の縦線は、高さ 6 で境界をこえて領域に入る" caption="縦線を x ＝ 5 へ動かすと、境界の高さは 6">
      <Upper g={{ o: [96, 194], s: 20, x: [-3.6, 11.6], y: [-1.2, 8.7] }} m={1} n={1} v={5} eq="y ＝ x ＋ 1" eqAt={[6.7, 6.6]} />
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={250} label="直線 y ＝ 2x − 3 の上側。x ＝ 4 の縦線は、高さ 5 で境界をこえて領域に入る" caption="直線が変わっても、縦線が境界をこえる高さを読む">
      <Upper g={{ o: [110, 166], s: 19, x: [-4.4, 11.2], y: [-3.2, 7.6] }} m={2} n={-3} v={4} eq="y ＝ 2x − 3" eqAt={[4.7, 4.6]} />
    </Fig>
  );
}
/** 縦の直線 x = v の左右。高さ y0 の横線のうち領域に入る方が赤。 */
function Side({ g, v, y0, right }: { g: Plane; v: number; y0: number; right: boolean }) {
  const e = right ? g.x[1] : g.x[0];
  return (
    <g>
      <Area g={g} ps={cut(box(g), right ? [1, 0, -v] : [-1, 0, v])} />
      <Axes g={g} ty={right ? [y0] : []} />
      <LineEq g={g} a={1} b={0} c={-v} dash="5 4" />
      {!right || <Sg g={g} a={[0, y0]} b={[v, y0]} c={MUTED} w={1.2} dash="3 3" />}
      {right || <Sg g={g} a={[v, y0]} b={[0, y0]} c={MUTED} w={1.2} dash="3 3" />}
      {right || <Lb g={g} x={0} y={y0} dx={8} dy={5} s={`${y0}`} c={MUTED} size={12} anchor="start" />}
      <Sg g={g} a={[v, y0]} b={[e, y0]} c={HOT} w={3} />
      <Head from={at(g, v, y0)} to={at(g, e, y0)} c={HOT} s={10} />
      <Hole g={g} x={v} y={y0} />
      <Lb g={g} x={(v + e) / 2} y={y0} dy={-9} s={right ? `x ＞ ${v}` : `x ＜ −${-v}`} c={HOT} size={15} bold />
      <Lb g={g} x={v} y={0} dx={-6} dy={17} s={v < 0 ? `−${-v}` : `${v}`} c={HOT} size={16} bold anchor="end" />
    </g>
  );
}
/** 番号を付けた点（問題の ①②…）。hit＝領域に入る点は赤。 */
function Num({ g, x, y, s, hit = false, dx = 8, dy = 5, end = false }: { g: Plane; x: number; y: number; s: string; hit?: boolean; dx?: number; dy?: number; end?: boolean }) {
  return (
    <g>
      <P g={g} x={x} y={y} c={hit ? HOT : undefined} />
      <Lb g={g} x={x} y={y} dx={dx} dy={dy} s={s} c={hit ? HOT : undefined} size={14} bold={hit} anchor={end ? "end" : "start"} />
    </g>
  );
}
function H4() {
  const g: Plane = { o: [76, 178], s: 20, x: [-2.6, 13.4], y: [-2.4, 8.7] };
  return (
    <Fig h={256} label="縦の直線 x ＝ 3 の右側の領域と、4 つの点。右側にあるのは ② (4, −1) と ④ (5, 0)。① (2, 7) は左側、③ (3, 5) は境界の上。高さ 7 の横線は、x ＝ 3 をこえると領域に入る" caption="境界は縦の線。こえると右側に入る">
      <Side g={g} v={3} y0={7} right />
      <Num g={g} x={2} y={7} s="①" dx={4} dy={18} end />
      <Num g={g} x={4} y={-1} s="②" hit />
      <Num g={g} x={3} y={5} s="③" dx={-7} end />
      <Num g={g} x={5} y={0} s="④" hit dy={-7} dx={2} />
    </Fig>
  );
}
function H5() {
  const g: Plane = { o: [258, 128], s: 22, x: [-9.8, 3.6], y: [-6.2, 5.2] };
  return (
    <Fig h={294} label="縦の直線 x ＝ −2 の左側の領域と、5 つの点。左側にあるのは ① (−3, 4) と ④ (−6, 1)。② (−2, 0) は境界の上、③ (−1, −5) と ⑤ (0, −3) は右側。高さ 4 の横線は、x ＝ −2 より左で領域に入る" caption="境界は縦の線。今度は左側">
      <Side g={g} v={-2} y0={4} right={false} />
      <Num g={g} x={-3} y={4} s="①" hit dx={-6} dy={20} />
      <Num g={g} x={-2} y={0} s="②" dx={6} dy={-7} />
      <Num g={g} x={-1} y={-5} s="③" />
      <Num g={g} x={-6} y={1} s="④" hit />
      <Num g={g} x={0} y={-3} s="⑤" />
    </Fig>
  );
}
function H6() {
  const g: Plane = { o: [130, 186], s: 28, x: [-4, 7.4], y: [-1.1, 5.9] };
  return (
    <Fig h={240} label="直線 y ＝ x ＋ 1 の上側と、直線 y ＝ 5 の下側が重なった領域。x ＝ 1 の縦線では、高さ 2 から 5 までが領域の中" caption="x ＝ 1 の縦線は、2 と 5 にはさまれる">
      <Area g={g} ps={cut(cut(box(g), [-1, 1, -1]), [0, -1, 5])} />
      <Axes g={g} tx={[1]} />
      <LineEq g={g} a={1} b={-1} c={1} dash="5 4" />
      <LineEq g={g} a={0} b={1} c={-5} dash="5 4" />
      <Sg g={g} a={[1, 0]} b={[1, 2]} c={MUTED} w={1.2} dash="3 3" />
      <Sg g={g} a={[0, 2]} b={[1, 2]} c={MUTED} w={1.2} dash="3 3" />
      <Sg g={g} a={[1, 2]} b={[1, 5]} c={HOT} w={3} />
      <Hole g={g} x={1} y={2} />
      <Hole g={g} x={1} y={5} />
      <Lb g={g} x={0} y={2} dx={-7} dy={6} s="2" c={HOT} size={17} bold anchor="end" />
      <Lb g={g} x={0} y={5} dx={-7} dy={-6} s="5" c={HOT} size={15} bold anchor="end" />
      <Lb g={g} x={5} y={5} dx={0} dy={18} s="y ＝ 5" size={13} anchor="start" />
      <Lb g={g} x={2.4} y={2.6} dx={2} s="y ＝ x ＋ 1" size={13} anchor="start" />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [120, 176], s: 21, x: [-4, 8.6], y: [-1.9, 7.3] };
  return (
    <Fig h={246} label="直線 y ＝ −2x ＋ 6 の下側の領域。境界は 2 点 (0, 6) と (3, 0) を通る直線で、右へ 1 進むと下へ 2 さがるので傾き −2" caption="境界の傾き −2 が、そのまま a">
      <Area g={g} ps={cut(box(g), [-2, -1, 6])} />
      <Axes g={g} />
      <LineEq g={g} a={2} b={1} c={-6} dash="5 4" />
      <Sg g={g} a={[1, 4]} b={[2, 4]} c={HOT} w={2.8} />
      <Sg g={g} a={[2, 4]} b={[2, 2]} c={HOT} w={2.8} />
      <Head from={at(g, 2, 4)} to={at(g, 2, 2)} c={HOT} s={9} />
      <Lb g={g} x={1.5} y={4} dy={-7} s="1" c={HOT} size={15} bold anchor="start" />
      <Lb g={g} x={2} y={3} dx={7} dy={5} s="−2" c={HOT} size={16} bold anchor="start" />
      <Lb g={g} x={3.3} y={5.4} s="y ＝ −2x ＋ 6" size={13} anchor="start" />
      <Lb g={g} x={-2} y={1.8} s="下側" size={13} />
      <P g={g} x={0} y={6} />
      <P g={g} x={3} y={0} />
      <Lb g={g} x={0} y={6} dx={-8} dy={5} s="(0, 6)" size={12} anchor="end" />
      <Lb g={g} x={3} y={0} dx={7} dy={-7} s="(3, 0)" size={12} anchor="start" />
    </Fig>
  );
}
function H8() {
  const g = G8, q = pol(g.o, 4.3 * g.s, 45);
  return (
    <Fig h={246} label="円 x² ＋ y² ＝ 9 の外側の点 P は、中心からの距離 OP が半径 3 より大きい。円周と x 軸の交点は (3, 0)" caption="円の外側は、中心からの距離が 3 より大きい">
      <Outside g={g} p={0} q={0} r={3} />
      <Axes g={g} />
      <CircleEq g={g} p={0} q={0} r={3} dash="5 4" />
      <L a={g.o} b={q} c={ACC} w={1.8} />
      <Dot p={q} />
      <T p={[q[0] + 8, q[1] + 2]} s="P" anchor="start" />
      <T p={[q[0] + 8, q[1] + 22]} s="OP ＞ 3" c={ACC} size={14} anchor="start" />
      <L a={g.o} b={at(g, 3, 0)} c={HOT} w={3.4} />
      <Lb g={g} x={1.6} y={0} dy={18} s="3" c={HOT} size={17} bold />
      <Dot p={g.o} />
      <P g={g} x={3} y={0} c={HOT} />
      <Lb g={g} x={3} y={0} dx={8} dy={18} s="(3, 0)" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [130, 150], s: 19, x: [-5.6, 11.2], y: [-3.9, 6.7] };
  return (
    <Fig h={250} label="中心 (2, 1)、半径 4 の円の外側。中心から真上に 4 進むと円周の点 (2, 5)" caption="中心 (2, 1) から真上に半径 4">
      <Outside g={g} p={2} q={1} r={4} />
      <Axes g={g} />
      <CircleEq g={g} p={2} q={1} r={4} dash="5 4" />
      <Sg g={g} a={[2, 1]} b={[2, 5]} c={HOT} w={3.4} />
      <Lb g={g} x={2} y={3} dx={10} dy={5} s="4" c={HOT} size={17} bold />
      <P g={g} x={2} y={1} />
      <Lb g={g} x={2} y={1} dx={8} dy={4} s="(2, 1)" size={13} anchor="start" />
      <P g={g} x={2} y={5} c={HOT} />
      <Lb g={g} x={2} y={5} dx={8} dy={-9} s="(2, 5)" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H10() {
  const g = G10;
  return (
    <Fig h={246} label="円の内側と直線 y ＝ x − 1 の上側が重なった領域。x ＝ 3 の縦線では、直線の高さ 2 から円の高さ 4 までが領域の中" caption="x ＝ 3 の縦線は、下が直線、上が円で切れる">
      <Base10 />
      <Sg g={g} a={[3, -4]} b={[3, 2]} c={MUTED} w={1.2} dash="3 3" />
      <Sg g={g} a={[3, 2]} b={[3, 4]} c={HOT} w={3.4} />
      <Lb g={g} x={3} y={0} dx={-5} dy={16} s="3" c={MUTED} size={12} anchor="end" />
      <Hole g={g} x={3} y={2} />
      <Hole g={g} x={3} y={4} />
      <Hole g={g} x={3} y={-4} c={MUTED} />
      <Lb g={g} x={3} y={2} dx={-7} dy={-3} s="(3, 2)" c={HOT} size={14} bold anchor="end" />
      <Lb g={g} x={3} y={4} dx={6} dy={-8} s="(3, 4)" c={HOT} size={13} anchor="start" />
      <Lb g={g} x={3} y={-4} dx={8} dy={12} s="(3, −4)" c={MUTED} size={12} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGH_adv_region_01_1>>": H1,
  "<<HGH_adv_region_01_2>>": H2,
  "<<HGH_adv_region_01_3>>": H3,
  "<<HGH_adv_region_01_4>>": H4,
  "<<HGH_adv_region_01_5>>": H5,
  "<<HGH_adv_region_01_6>>": H6,
  "<<HGH_adv_region_01_7>>": H7,
  "<<HGH_adv_region_01_8>>": H8,
  "<<HGH_adv_region_01_9>>": H9,
  "<<HGH_adv_region_01_10>>": H10,
  "<<HGS_adv_region_01_8>>": S8,
  "<<HGS_adv_region_01_10>>": S10,
};
