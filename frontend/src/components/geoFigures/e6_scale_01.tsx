/**
 * 6年「拡大図と縮図」のヒント3の図 <<EGH_e6_scale_01_n>>。
 * 問題の図（figuresElementary6Geo.tsx）と同じ形・向きを土台に、「もとの長さの何こ分か」のくぎりと、変わらない角をかき足す。
 * 長さは、1つの図の中で同じ縮め方にそろえて計算する。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, pol, poly, rad, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 26%, transparent)";
const DASH = "5 4";
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const add = (p: Pt, x: number, y: number): Pt => [p[0] + x, p[1] + y];
/** a から b へ、t の割合だけ進んだ点。 */
const along = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const deg = (v: Pt, p: Pt) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;
const Shape = ({ ps, fill = FILL, c = INK, w = 1.5 }: { ps: Pt[]; fill?: string; c?: string; w?: number }) => (
  <polygon points={poly(...ps)} fill={fill} stroke={c} strokeWidth={w} strokeLinejoin="round" />
);
/** 角 p-v-q（180°より小さい）の印と、二等分するところの文字。 */
function Ang({ v, p, q, r = 14, d, s, c = ACC, bold = false, size = 13 }: { v: Pt; p: Pt; q: Pt; r?: number; d?: number; s?: string; c?: string; bold?: boolean; size?: number }) {
  const a = deg(v, p);
  const t = (((deg(v, q) - a) % 360) + 360) % 360;
  const [a1, a2] = t <= 180 ? [a, a + t] : [a + t - 360, a];
  const m = pol(v, d ?? r + 16, (a1 + a2) / 2);
  return (
    <g>
      <Arc o={v} r={r} a1={a1} a2={a2} c={c} w={1.8} />
      {s && <T p={[m[0], m[1] + 5]} s={s} c={c} size={size} bold={bold} />}
    </g>
  );
}
/** 線分 ab を横切る、くぎりの短い線（t の割合のところ）。 */
function Cut({ a, b, t, c = HOT, h = 7 }: { a: Pt; b: Pt; t: number; c?: string; h?: number }) {
  const m = along(a, b, t);
  const u = unit(a, b);
  return <L a={[m[0] - u[1] * h, m[1] + u[0] * h]} b={[m[0] + u[1] * h, m[1] - u[0] * h]} c={c} w={2} />;
}

/* step1：四角形アと2倍の拡大図イ。EF は AB の 2つ分。 */
function H1() {
  const u = 17;
  const base: Pt[] = [[0, 0], [3.5, 0], [4.4, 2.6], [1, 3.4]];
  const place = (ox: number, k: number): Pt[] => base.map(([x, y]) => [ox + x * u * k, 142 - y * u * k]);
  const a = place(32, 1), b = place(178, 2);
  const corner = (ps: Pt[]) => ps.map((v, k) => <Ang key={k} v={v} p={ps[(k + 3) % 4]} q={ps[(k + 1) % 4]} r={10} />);
  const names = (ps: Pt[], s: string) => ps.map((p, k) => <T key={s[k]} p={add(p, [-10, 11, 11, -6][k], [6, 6, -2, -8][k])} s={s[k]} />);
  return (
    <Fig h={214} capSize={14} label="四角形アと、2倍の拡大図の四角形イ。アの辺ABは3.5センチ。イの辺EFは、3.5センチの2つ分にくぎられていて、7センチ。4つの角の大きさは、アもイも同じ" caption="辺は 2倍。青い角の大きさは同じ">
      <Shape ps={a} />
      <Shape ps={b} fill="none" />
      {corner(a)}
      {corner(b)}
      <L a={a[0]} b={a[1]} c={HOT} w={3} />
      <L a={b[0]} b={b[1]} c={HOT} w={3} />
      <Cut a={b[0]} b={b[1]} t={0.5} />
      {names(a, "ABCD")}
      {names(b, "EFGH")}
      <T p={add(mid(a[0], a[1]), 0, 21)} s="3.5cm" c={HOT} />
      <T p={add(along(b[0], b[1], 0.25), 0, 21)} s="3.5cm" c={HOT} />
      <T p={add(along(b[0], b[1], 0.75), 0, 21)} s="3.5cm" c={HOT} />
      <T p={add(mid(b[0], b[1]), 0, 41)} s="3.5 × 2 = 7cm" c={HOT} bold size={15} />
      <T p={[32 + 2.3 * u, 142 - 1.4 * u]} s="ア" size={15} bold />
      <T p={[178 + 4.6 * u, 142 - 3 * u]} s="イ" size={15} bold />
    </Fig>
  );
}

/* step2：12cm の辺を 3 つに分けた 1 つ分。 */
function H2() {
  const u = 14.5, y = 124;
  const tri = (ox: number, k: number): Pt[] => [[ox, y], [ox + 12 * u * k, y], [ox + 4.5 * u * k, y - 7 * u * k]];
  const a = tri(22, 1), b = tri(262, 1 / 3);
  return (
    <Fig h={202} capSize={14} label="もとの三角形の12センチの辺を、4センチずつ3つに分けた図。右の3分の1の縮図では、対応する辺が、その1つ分の4センチ" caption="縮図の辺は、もとの辺を 3つに分けた 1つ分">
      <Shape ps={a} />
      <Shape ps={b} fill={HOTFILL} />
      <L a={a[0]} b={along(a[0], a[1], 1 / 3)} c={HOT} w={3.2} />
      <L a={b[0]} b={b[1]} c={HOT} w={3.2} />
      <Cut a={a[0]} b={a[1]} t={1 / 3} />
      <Cut a={a[0]} b={a[1]} t={2 / 3} />
      <T p={add(along(a[0], a[1], 1 / 6), 0, 22)} s="4cm" c={HOT} />
      <T p={add(along(a[0], a[1], 1 / 2), 0, 22)} s="4cm" />
      <T p={add(along(a[0], a[1], 5 / 6), 0, 22)} s="4cm" />
      <Dim a={add(a[0], 0, 34)} b={add(a[1], 0, 34)} />
      <T p={add(mid(a[0], a[1]), 0, 52)} s="12cm" />
      <T p={add(mid(b[0], b[1]), 0, 22)} s="4cm" c={HOT} bold size={16} />
      <T p={add(mid(a[0], a[1]), -14, -24)} s="もとの三角形" size={13} />
      <T p={add(mid(b[0], b[1]), 0, -48)} s="縮図" size={13} />
    </Fig>
  );
}

/* step3：65°・48°・67° の三角形と、2倍の拡大図。 */
function H3() {
  const y = 158;
  const tri = (ox: number, w: number): Pt[] => {
    const l = (w * Math.sin(rad(48))) / Math.sin(rad(67));
    return [[ox, y], [ox + w, y], pol([ox, y], l, 65)];
  };
  const a = tri(18, 100), b = tri(144, 200);
  return (
    <Fig h={214} capSize={14} label="65度と48度の角がある三角形と、その2倍の拡大図。拡大図の角も65度と48度で、残りの角は、どちらの三角形も67度" caption="大きくしても、角の大きさは変わらない">
      <Shape ps={a} />
      <Shape ps={b} fill="none" />
      <Ang v={a[0]} p={a[1]} q={a[2]} s="65°" c={INK} d={29} />
      <Ang v={a[1]} p={a[0]} q={a[2]} s="48°" c={INK} d={31} />
      <Ang v={a[2]} p={a[0]} q={a[1]} s="67°" c={HOT} r={12} d={27} />
      <Ang v={b[0]} p={b[1]} q={b[2]} s="65°" c={INK} d={32} size={14} />
      <Ang v={b[1]} p={b[0]} q={b[2]} s="48°" c={INK} d={34} size={14} />
      <Ang v={b[2]} p={b[0]} q={b[1]} s="67°" c={HOT} bold size={16} d={44} />
      <T p={add(mid(a[0], a[1]), 0, 21)} s="もとの三角形" size={13} />
      <T p={add(mid(b[0], b[1]), 0, 21)} s="2倍の拡大図" size={13} />
    </Fig>
  );
}

/** 3辺が a（下）・b（左）・c（右）の三角形。左下を (ox, oy) に置く。 */
function sss(ox: number, oy: number, a: number, b: number, c: number): Pt[] {
  const x = (a * a + b * b - c * c) / (2 * a);
  return [[ox, oy], [ox + a, oy], [ox + x, oy - Math.sqrt(b * b - x * x)]];
}
/* step4：イの辺を、アの辺の長さのところでくぎる。のびた分は、どの辺も、もとの半分。 */
function H4() {
  const u = 14.5, y = 112;
  const a = sss(34, y, 8 * u, 4 * u, 6 * u), b = sss(178, y, 12 * u, 6 * u, 9 * u);
  const s1 = along(b[0], b[2], 4 / 6), l1 = along(b[0], b[1], 8 / 12);
  return (
    <Fig h={206} capSize={14} label="三角形アは4センチ、6センチ、8センチ。拡大図のイは、いちばん短い辺が4センチと2センチで6センチ、いちばん長い辺が8センチと4センチで12センチ。のびた分が赤い。どちらの辺も1.5倍" caption="どの辺も 1.5倍。のびた長さは、ちがう">
      <Shape ps={a} />
      <Shape ps={b} fill="none" />
      <L a={s1} b={b[2]} c={HOT} w={4} />
      <L a={l1} b={b[1]} c={HOT} w={4} />
      <Cut a={b[0]} b={b[2]} t={4 / 6} />
      <Cut a={b[0]} b={b[1]} t={8 / 12} />
      <T p={add(mid(a[0], a[2]), -8, 0)} s="4cm" anchor="end" />
      <T p={add(mid(a[2], a[1]), 5, -6)} s="6cm" anchor="start" />
      <T p={add(mid(a[0], a[1]), 0, 21)} s="8cm" />
      <T p={add(mid(b[0], s1), -8, 2)} s="4cm" anchor="end" />
      <T p={add(mid(s1, b[2]), -9, -2)} s="2cm" anchor="end" c={HOT} />
      <T p={add(mid(b[0], l1), 0, 21)} s="8cm" />
      <T p={add(mid(l1, b[1]), 0, 21)} s="4cm" c={HOT} />
      <T p={add(a[2], 7, 32)} s="ア" size={15} bold />
      <T p={add(b[2], 14, 44)} s="イ" size={15} bold />
      <T p={[180, 158]} s="短い辺：4 × 1.5 = 6cm" />
      <T p={[180, 179]} s="長い辺：8 × 1.5 = 12cm" c={HOT} bold size={15} />
    </Fig>
  );
}

/* step5：もとの長方形（点線）を左下に重ねて、たてと横が何倍かをくらべる。 */
function H5() {
  const u = 8;
  const items: { s: string; x: number; y: number; h: number; w: number; t: string; k: string; ok: boolean }[] = [
    { s: "もと", x: 36, y: 60, h: 4, w: 6, t: "たて 4cm", k: "横 6cm", ok: false },
    { s: "ア", x: 146, y: 60, h: 6, w: 8, t: "たて 1.5倍", k: "横 1.33…倍", ok: false },
    { s: "イ", x: 264, y: 60, h: 6, w: 9, t: "たて 1.5倍", k: "横 1.5倍", ok: true },
    { s: "ウ", x: 10, y: 198, h: 10, w: 15, t: "たて 2.5倍", k: "横 2.5倍", ok: true },
    { s: "エ", x: 142, y: 198, h: 8, w: 16, t: "たて 2倍", k: "横 2.66…倍", ok: false },
    { s: "オ", x: 300, y: 198, h: 2, w: 3, t: "たて 0.5倍", k: "横 0.5倍", ok: true },
  ];
  return (
    <Fig h={266} capSize={14} label="もとの長方形と、ア〜オの5つの長方形。アはたて1.5倍で横1.33倍。イはたても横も1.5倍。ウはたても横も2.5倍。エはたて2倍で横2.66倍。オはたても横も0.5倍。たてと横が同じ倍のイ、ウ、オが赤い" caption="赤い 3つは、たても横も同じ倍">
      {items.map((r) => {
        const cx = r.x + (r.w * u) / 2;
        const c = r.ok ? HOT : INK;
        return (
          <g key={r.s}>
            <rect x={r.x} y={r.y - r.h * u} width={r.w * u} height={r.h * u} fill={r.ok ? HOTFILL : r.s === "もと" ? FILL : "none"} stroke={c} strokeWidth={r.ok ? 2.4 : 1.5} />
            {r.s !== "もと" && <rect x={r.x} y={r.y - 4 * u} width={6 * u} height={4 * u} fill="none" stroke={MUTED} strokeWidth="1.3" strokeDasharray="4 3" />}
            <T p={r.s === "オ" ? [r.x - 14, r.y - 15] : [r.x + (r.s === "もと" ? 24 : 14), r.y - 11]} s={r.s} c={c} bold size={15} />
            <T p={[cx, r.y + 19]} s={r.t} c={c} size={13} />
            <T p={[cx, r.y + 36]} s={r.k} c={c} size={13} />
          </g>
        );
      })}
    </Fig>
  );
}

/** 地図の上の長さ n cm と、実際のきょりを 1cm ずつならべる。 */
function MapLine({ n, each, whole, ans, from, to, h, label, caption, children }: { n: number; each: string; whole: string; ans: "map" | "real"; from?: string; to?: string; h: number; label: string; caption: string; children: ReactElement }) {
  const u = 260 / n, x = 50;
  const ks = Array.from({ length: n }, (_, k) => k);
  const ym = 58, yr = 128;
  return (
    <Fig h={h} capSize={14} label={label} caption={caption}>
      <T p={[180, 20]} s={`地図の上：${n}cm`} c={ans === "map" ? HOT : INK} bold={ans === "map"} size={ans === "map" ? 16 : 14} />
      <L a={[x, ym]} b={[x + 260, ym]} w={2.2} />
      {[...ks, n].map((k) => (
        <g key={k}>
          <L a={[x + k * u, ym - 7]} b={[x + k * u, ym + 7]} w={1.6} />
          <L a={[x + k * u, ym + 9]} b={[x + k * u, yr - 9]} c={MUTED} w={1} dash="3 3" />
          <L a={[x + k * u, yr - 7]} b={[x + k * u, yr + 7]} c={HOT} w={2} />
        </g>
      ))}
      <L a={[x, yr]} b={[x + 260, yr]} c={HOT} w={2.8} />
      {ks.map((k) => (
        <g key={k}>
          <T p={[x + (k + 0.5) * u, ym - 9]} s="1cm" />
          <T p={[x + (k + 0.5) * u, yr - 10]} s={each} c={HOT} />
        </g>
      ))}
      <Dot p={[x, ym]} />
      <Dot p={[x + 260, ym]} />
      {from && <T p={[x - 8, ym + 5]} s={from} anchor="end" size={13} />}
      {to && <T p={[x + 268, ym + 5]} s={to} anchor="start" size={13} />}
      <T p={[180, yr + 28]} s={`実際：${whole}`} c={ans === "real" ? HOT : INK} bold={ans === "real"} size={ans === "real" ? 16 : 14} />
      {children}
    </Fig>
  );
}
const H6 = () => (
  <MapLine n={4} each="25m" whole="25 × 4 = 100m" ans="real" from="駅" to="公園" h={206} label="地図の上の、駅から公園までの4センチを、1センチずつにくぎった図。1センチごとに実際の25メートルが対応し、4つ分で100メートル" caption="地図の 1cm が、実際の 25m">
    <T p={[180, 177]} s="1cm × 2500 = 2500cm = 25m" size={13} />
  </MapLine>
);
const H7 = () => (
  <MapLine n={3} each="500m" whole="1.5km = 1500m" ans="map" h={206} label="実際の1.5キロメートル、つまり1500メートルを、500メートルずつ3つにくぎった図。500メートルごとに地図の1センチが対応し、地図の上では3センチ" caption="500m が 3つ分だから、地図では 3cm">
    <T p={[180, 177]} s="1cm × 50000 = 50000cm = 500m" size={13} />
  </MapLine>
);

/* step8：ぼうとかげ、木とかげ。同じ縮め方でかく。 */
function H8() {
  const u = 20, y = 176;
  const P: Pt = [44, y], P1: Pt = [44, y - u], P2: Pt = [44 + 0.8 * u, y];
  const W: Pt = [178, y], W1: Pt = [178, y - 7.5 * u], W2: Pt = [178 + 6 * u, y];
  return (
    <Fig h={254} capSize={14} label="地面に立てた1メートルのぼうと0.8メートルのかげがつくる小さい直角三角形と、木と6メートルのかげがつくる大きい直角三角形。太陽の光の角度は同じ。かげも高さも7.5倍で、木の高さは7.5メートル" caption="光の角度が同じだから、木の三角形は拡大図">
      <ellipse cx={W1[0]} cy={W1[1] + 52} rx={34} ry={52} fill={FILL} />
      <polygon points={poly(P, P1, P2)} fill={HOTFILL} />
      <polygon points={poly(W, W1, W2)} fill={HOTFILL} />
      <L a={[16, y]} b={[344, y]} />
      <L a={P1} b={P2} c={ACC} w={1.8} dash={DASH} />
      <L a={W1} b={W2} c={ACC} w={1.8} dash={DASH} />
      <L a={P} b={P1} w={3} />
      <L a={W} b={W1} c={HOT} w={3} />
      <Sq v={W} p={W1} q={W2} />
      <Ang v={W2} p={W} q={W1} r={20} />
      <Ang v={P2} p={P} q={P1} r={7} />
      <T p={[36, y - 6]} s="1m" anchor="end" />
      <T p={[54, y + 20]} s="0.8m" />
      <T p={[170, y - 3.7 * u]} s="7.5m" anchor="end" c={HOT} bold size={17} />
      <T p={[W[0] + 3 * u, y + 20]} s="6m" />
      <T p={[W[0] + 3.4 * u, y - 4.9 * u]} s="太陽の光" anchor="start" c={ACC} size={13} />
      <T p={[54, y - 34]} s="ぼう" size={13} />
      <T p={[180, y + 43]} s="かげ 6 ÷ 0.8 = 7.5倍、高さも 7.5倍" c={HOT} />
    </Fig>
  );
}

/* step9：3倍の拡大図を、もとの三角形 9 まいに分ける。 */
function H9() {
  const u = 12.5, y = 204;
  const tri = (ox: number, k: number): Pt[] => [[ox, y], [ox + 4 * u * k, y], [ox + 1.5 * u * k, y - 5 * u * k]];
  const a = tri(38, 1), b = tri(134, 3);
  const [A, B, C] = b;
  const row = (k: number) => [along(C, A, k / 3), along(C, B, k / 3)] as const;
  return (
    <Fig h={262} capSize={14} label="底辺4センチ、高さ5センチの三角形と、3倍の拡大図。拡大図は底辺12センチ、高さ15センチで、上の段から1まい、3まい、5まい、合わせて9まいの小さい三角形に分かれる" caption="底辺も高さも 3倍だから、3 × 3 = 9まい分">
      <Shape ps={a} fill={HOTFILL} />
      <L a={a[2]} b={[a[2][0], y]} c={MUTED} w={1.2} dash="4 3" />
      <Sq v={[a[2][0], y]} p={a[1]} q={a[2]} />
      <T p={[a[0][0] + 1, y - 34]} s="5cm" anchor="end" />
      <T p={add(mid(a[0], a[1]), 0, 20)} s="4cm" />
      <T p={add(a[2], 2, -10)} s="10cm²" />
      <polygon points={poly(C, ...row(1))} fill={HOTFILL} />
      <Shape ps={b} fill="none" />
      {[1, 2].map((k) => (
        <g key={k}>
          <L a={row(k)[0]} b={row(k)[1]} c={HOT} w={1.8} />
          <L a={along(A, B, k / 3)} b={along(A, C, k / 3)} c={HOT} w={1.8} />
          <L a={along(B, A, k / 3)} b={along(B, C, k / 3)} c={HOT} w={1.8} />
        </g>
      ))}
      {["1まい", "3まい", "5まい"].map((s, k) => (
        <T key={s} p={add(along(C, B, (k + 0.5) / 3), 14, 4)} s={s} anchor="start" c={HOT} />
      ))}
      <T p={add(mid(A, B), 0, 20)} s="4 × 3 = 12cm" />
      <Dim a={[126, y]} b={[126, C[1]]} />
      <L a={[121, C[1]]} b={C} c={MUTED} w={0.9} dash="3 3" />
      <T p={[118, y - 104]} s="15cm" anchor="end" />
      <T p={[62, 34]} s="10 × 9" c={HOT} bold size={16} />
      <T p={[62, 56]} s="= 90cm²" c={HOT} bold size={16} />
    </Fig>
  );
}

/* step10：目の高さから木の先までの 16m と、目の高さ 1.4m。 */
function H10() {
  const u = 9, y = 198, x = 40;
  const E: Pt = [x, y - 1.4 * u], F: Pt = [x + 20 * u, y - 1.4 * u], W: Pt = [F[0], y - 17.4 * u], G: Pt = [F[0], y];
  const v = 13;
  const s: Pt[] = [[22, 78], [22 + 4 * v, 78], [22 + 4 * v, 78 - 3.2 * v]];
  return (
    <Fig h={262} capSize={14} label="木から20メートルはなれた人の目から、木の先を見上げた図。目の高さから木の先までは16メートル、地面から目までは1.4メートルで、木の高さは17.4メートル。左上に、高さ3.2センチの縮図の三角形" caption="縮図の高さは、目の高さから上だけ">
      <ellipse cx={W[0]} cy={W[1] + 50} rx={30} ry={50} fill={FILL} />
      <polygon points={poly(E, F, W)} fill={HOTFILL} />
      <L a={[16, y]} b={[344, y]} />
      <L a={[x, y]} b={E} w={3} />
      <circle cx={E[0]} cy={E[1]} r="4" fill={INK} />
      <L a={E} b={F} dash={DASH} />
      <L a={E} b={W} c={ACC} w={1.8} />
      <L a={W} b={F} c={HOT} w={3.4} />
      <L a={F} b={G} w={3.4} />
      <Sq v={F} p={E} q={W} />
      <Ang v={E} p={F} q={W} r={24} />
      <T p={[F[0] + 8, (F[1] + W[1]) / 2 + 26]} s="16m" anchor="start" c={HOT} bold size={15} />
      <T p={[F[0] + 8, y - 3]} s="1.4m" anchor="start" />
      <T p={[x - 9, E[1] + 5]} s="目" anchor="end" />
      <Dim a={[282, y]} b={[282, W[1]]} />
      <L a={W} b={[288, W[1]]} c={MUTED} w={0.9} dash="3 3" />
      <T p={[289, y - 92]} s="17.4m" anchor="start" c={HOT} bold size={15} />
      <Dim a={[x, y + 12]} b={[F[0], y + 12]} />
      <T p={[x + 10 * u, y + 31]} s="20m" />
      <Shape ps={s} />
      <Ang v={s[0]} p={s[1]} q={s[2]} r={12} />
      <T p={add(mid(s[1], s[2]), 6, 5)} s="3.2cm" anchor="start" c={HOT} />
      <T p={add(mid(s[0], s[1]), 0, 18)} s="4cm" size={13} />
      <T p={[20, 24]} s="縮図（500分の1）" anchor="start" size={13} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e6_scale_01_1>>": H1,
  "<<EGH_e6_scale_01_2>>": H2,
  "<<EGH_e6_scale_01_3>>": H3,
  "<<EGH_e6_scale_01_4>>": H4,
  "<<EGH_e6_scale_01_5>>": H5,
  "<<EGH_e6_scale_01_6>>": H6,
  "<<EGH_e6_scale_01_7>>": H7,
  "<<EGH_e6_scale_01_8>>": H8,
  "<<EGH_e6_scale_01_9>>": H9,
  "<<EGH_e6_scale_01_10>>": H10,
};
