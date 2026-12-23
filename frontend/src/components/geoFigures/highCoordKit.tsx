/** 高校「図形と方程式」などの座標平面の図の共通部品。1 目盛りの長さ s は x と y で同じ。 */
import type { Pt } from "../figuresMiddleGeoKit";
import { ACC, Head, INK, L, MUTED, T } from "../figuresMiddleGeoKit";

/** 座標平面：原点の画面上の位置 o、1 目盛り s px、見せる範囲。sy を渡すと y だけ別の縮尺（円や垂直をかかない図だけ）。 */
export type Plane = { o: Pt; s: number; sy?: number; x: Pt; y: Pt };
/** 座標 (x, y) → 画面の点。 */
export const at = (g: Plane, x: number, y: number): Pt => [g.o[0] + x * g.s, g.o[1] - y * (g.sy ?? g.s)];

/** 軸・矢印・O・目盛り。tx・ty に書いた数だけ目盛りを付ける。 */
export function Axes({ g, tx = [], ty = [] }: { g: Plane; tx?: number[]; ty?: number[] }) {
  const xe = at(g, g.x[1], 0);
  const ye = at(g, 0, g.y[1]);
  return (
    <g>
      <L a={at(g, g.x[0], 0)} b={xe} c={MUTED} w={1.2} />
      <L a={at(g, 0, g.y[0])} b={ye} c={MUTED} w={1.2} />
      <Head from={g.o} to={xe} c={MUTED} />
      <Head from={g.o} to={ye} c={MUTED} />
      <T p={[xe[0] + 2, xe[1] - 8]} s="x" c={MUTED} size={13} it />
      <T p={[ye[0] + 11, ye[1] + 8]} s="y" c={MUTED} size={13} it />
      <T p={[g.o[0] - 9, g.o[1] + 15]} s="O" size={13} />
      {tx.map((v) => {
        const p = at(g, v, 0);
        return (
          <g key={v}>
            <L a={[p[0], p[1] - 3]} b={[p[0], p[1] + 3]} c={MUTED} w={1.2} />
            <T p={[p[0], p[1] + 16]} s={`${v}`.replace("-", "−")} c={MUTED} size={12} />
          </g>
        );
      })}
      {ty.map((v) => {
        const p = at(g, 0, v);
        return (
          <g key={v}>
            <L a={[p[0] - 3, p[1]]} b={[p[0] + 3, p[1]]} c={MUTED} w={1.2} />
            <T p={[p[0] - 7, p[1] + 4]} s={`${v}`.replace("-", "−")} c={MUTED} size={12} anchor="end" />
          </g>
        );
      })}
    </g>
  );
}

/** 直線 ax + by + c = 0 を、範囲の枠いっぱいに引く。 */
export function LineEq({ g, a, b, c, col = INK, w = 1.6, dash }: { g: Plane; a: number; b: number; c: number; col?: string; w?: number; dash?: string }) {
  const e = 1e-9;
  const ps: Pt[] = [];
  if (Math.abs(b) > e) for (const x of g.x) ps.push([x, (-a * x - c) / b]);
  if (Math.abs(a) > e) for (const y of g.y) ps.push([(-b * y - c) / a, y]);
  const ok = ps.filter(([x, y]) => x >= g.x[0] - e && x <= g.x[1] + e && y >= g.y[0] - e && y <= g.y[1] + e).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  if (ok.length < 2) return null;
  const p = ok[0];
  const q = ok[ok.length - 1];
  return <L a={at(g, p[0], p[1])} b={at(g, q[0], q[1])} c={col} w={w} dash={dash} />;
}

/** 中心 (p, q)・半径 r の円。 */
export function CircleEq({ g, p, q, r, col = INK, w = 1.6, dash, fill = "none" }: { g: Plane; p: number; q: number; r: number; col?: string; w?: number; dash?: string; fill?: string }) {
  const c = at(g, p, q);
  return <circle cx={c[0]} cy={c[1]} r={r * g.s} fill={fill} stroke={col} strokeWidth={w} strokeDasharray={dash} />;
}

/** y = f(x) の曲線（from ≦ x ≦ to）。 */
export function Curve({ g, f, from, to, col = ACC, w = 1.8, dash }: { g: Plane; f: (x: number) => number; from: number; to: number; col?: string; w?: number; dash?: string }) {
  const pts = Array.from({ length: 81 }, (_, i) => from + ((to - from) * i) / 80).map((x) => at(g, x, f(x)).map((v) => v.toFixed(2)).join(","));
  return <polyline points={pts.join(" ")} fill="none" stroke={col} strokeWidth={w} strokeDasharray={dash} />;
}
