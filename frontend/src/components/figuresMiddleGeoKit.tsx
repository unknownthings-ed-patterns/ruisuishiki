/** 中学幾何の図の部品（figuresMiddleGeoSteps.tsx＝問題の図・figuresMiddleGeoHints.tsx＝ヒント3の図で共用）。 */

import type { ReactNode } from "react";

export type Pt = [number, number];

export const INK = "var(--foreground)";
export const ACC = "var(--accent)";
export const MUTED = "var(--muted)";
/** ヒント3の図で「見つけたこと」に使う色。 */
export const HOT = "#d9534f";
export const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";

export const rad = (a: number) => (a * Math.PI) / 180;
/** 中心 c から角 a（度・反時計回り）の向きに r だけ進んだ点。 */
export const pol = (c: Pt, r: number, a: number): Pt => [c[0] + r * Math.cos(rad(a)), c[1] - r * Math.sin(rad(a))];
/** 点 p から直線 ab に下ろした垂線の足。 */
export function foot(p: Pt, a: Pt, b: Pt): Pt {
  const d: Pt = [b[0] - a[0], b[1] - a[1]];
  const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
  return [a[0] + t * d[0], a[1] + t * d[1]];
}
export const unit = (a: Pt, b: Pt): Pt => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
};

export function Fig({ h, label, caption, capSize = 12, children }: { h: number; label: string; caption: string; capSize?: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 360 ${h}`} className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label={label}>
      {children}
      <text x={180} y={h - 8} fontSize={capSize} fill={MUTED} textAnchor="middle">{caption}</text>
    </svg>
  );
}
export function L({ a, b, c = INK, w = 1.5, dash }: { a: Pt; b: Pt; c?: string; w?: number; dash?: string }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeDasharray={dash} />;
}
export function T({ p, s, c = INK, size = 14, bold = false, anchor = "middle", it = false }: { p: Pt; s: string; c?: string; size?: number; bold?: boolean; anchor?: "start" | "middle" | "end"; it?: boolean }) {
  return (
    <text x={p[0]} y={p[1]} fontSize={size} fill={c} textAnchor={anchor} fontWeight={bold ? 700 : 400} fontStyle={it ? "italic" : "normal"}>{s}</text>
  );
}
export const Q = ({ p, s = "?" }: { p: Pt; s?: string }) => <T p={p} s={s} c={ACC} size={16} bold />;
export const Dot = ({ p, c = INK }: { p: Pt; c?: string }) => <circle cx={p[0]} cy={p[1]} r="3.2" fill={c} />;
/** 角 a1→a2（反時計回り）の弧。 */
export function Arc({ o, r, a1, a2, c = INK, w = 1.3 }: { o: Pt; r: number; a1: number; a2: number; c?: string; w?: number }) {
  const s = pol(o, r, a1);
  const e = pol(o, r, a2);
  return <path d={`M ${s[0]} ${s[1]} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${e[0]} ${e[1]}`} fill="none" stroke={c} strokeWidth={w} />;
}
/** 直角の印。v から p・q の向き。 */
export function Sq({ v, p, q, c = INK }: { v: Pt; p: Pt; q: Pt; c?: string }) {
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
export function Tick({ a, b, c = INK }: { a: Pt; b: Pt; c?: string }) {
  const u = unit(a, b);
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return <L a={[m[0] - u[1] * 5, m[1] + u[0] * 5]} b={[m[0] + u[1] * 5, m[1] - u[0] * 5]} c={c} w={1.6} />;
}
export function Head({ from, to, c, s = 7 }: { from: Pt; to: Pt; c: string; s?: number }) {
  const u = unit(from, to);
  const b: Pt = [to[0] - u[0] * s, to[1] - u[1] * s];
  return <polygon points={`${to[0]},${to[1]} ${b[0] - u[1] * s * 0.5},${b[1] + u[0] * s * 0.5} ${b[0] + u[1] * s * 0.5},${b[1] - u[0] * s * 0.5}`} fill={c} />;
}
/** 寸法線（両端に矢じり）。 */
export function Dim({ a, b }: { a: Pt; b: Pt }) {
  return (
    <g>
      <L a={a} b={b} c={MUTED} w={1} />
      <Head from={a} to={b} c={MUTED} s={6} />
      <Head from={b} to={a} c={MUTED} s={6} />
    </g>
  );
}
export const poly = (...p: Pt[]) => p.map((q) => q.join(",")).join(" ");
