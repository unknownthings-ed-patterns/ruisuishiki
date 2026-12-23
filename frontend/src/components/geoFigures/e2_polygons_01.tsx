/**
 * 2年「三角形と四角形」：ヒント3の図 <<EGH_e2_polygons_01_n>>。
 * 形・置き方は問題の図 figuresElementary2Geo.tsx と同じ（よこ幅に合わせてちぢめる）。
 * 赤＝見つけてほしいところ。図の字は2年までの漢字（辺は「へん」）。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, Fig, HOT, Head, INK, L, MUTED, Sq, T, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { COOL, Num, Poly, RED_FILL, WARM } from "./e1_shapes_01";

const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const center = (q: Pt[]): Pt => [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length];

/** 辺の番号。まわりの辺のまん中から、外へ d だけはなして書く。 */
function SideNums({ q, from, d = 13, c = HOT }: { q: Pt[]; from: number; d?: number; c?: string }) {
  const o = center(q);
  return (
    <g>
      {q.map((a, i) => {
        const b = q[(i + 1) % q.length];
        const m = mid(a, b);
        const u = unit(a, b);
        const s = (m[0] - o[0]) * u[1] - (m[1] - o[1]) * u[0] > 0 ? 1 : -1;
        return <T key={i} p={[m[0] + s * u[1] * d, m[1] - s * u[0] * d + 5]} s={`${from + i}`} c={c} size={15} bold />;
      })}
    </g>
  );
}

/* ---------- step1 ---------- */

const K = 0.82;
const X = [60, 180, 300];
/** 問題の図（よこ 440）の点を、ます目のまん中をそろえてちぢめる。 */
const fit = (pts: Pt[], cx: number, to: number, dy = 0): Pt[] => pts.map(([x, y]) => [to + (x - cx) * K, y * K + dy]);

function H1() {
  const a = fit([[24, 84], [118, 84], [58, 16]], 70, X[0]);
  const i = fit([[196, 14], [246, 20], [212, 88]], 220, X[1]);
  const len = Math.hypot(50, 62);
  const u = fit([[326, 82], [416, 76], [376, 20], [376 - (50 * (len - 18)) / len, 20 + (62 * (len - 18)) / len]], 370, X[2]);
  const gap = mid(u[0], u[3]);
  const e = fit([[26, 184], [76, 124], [118, 184], [72, 206]], 70, X[0], 18);
  const o = fit([[172, 188], [266, 188], [226, 126], [200, 132]], 220, X[1], 18);
  const k = fit([[322, 138], [416, 156], [368, 192]], 370, X[2], 18);
  const line = { fill: "none", stroke: INK, strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <Fig h={254} label="6つの形。三角形の ア、イ、カに、1から 3までの 数字。ウは、線が ひらいている。エは、下の線が まがっている。オは、直線が 4本" caption="3本の 直線で かこまれた 形は、3つ" capSize={14}>
      <polygon points={poly(...a)} {...line} fill={RED_FILL} />
      <polygon points={poly(...i)} {...line} fill={RED_FILL} />
      <polygon points={poly(...k)} {...line} fill={RED_FILL} />
      <polyline points={poly(...u)} {...line} />
      <circle cx={gap[0]} cy={gap[1]} r={12} fill="none" stroke={ACC} strokeWidth="2.4" />
      <path d={`M ${e[0].join(" ")} L ${e[1].join(" ")} L ${e[2].join(" ")}`} {...line} />
      <path d={`M ${e[2].join(" ")} Q ${e[3].join(" ")} ${e[0].join(" ")}`} {...line} stroke={ACC} strokeWidth={3} />
      <polygon points={poly(...o)} {...line} />
      <SideNums q={o} from={1} c={ACC} d={11} />
      <Num p={center(a)} n={1} />
      <Num p={[center(i)[0] + 1, center(i)[1] - 6]} n={2} />
      <Num p={center(k)} n={3} />
      <T p={[X[0], 92]} s="ア" />
      <T p={[X[1], 92]} s="イ" />
      <T p={[X[2], 92]} s="ウ" />
      <T p={[X[2], 110]} s="ひらいている" c={ACC} />
      <T p={[X[0], 200]} s="エ" />
      <T p={[X[0], 218]} s="まがっている" c={ACC} />
      <T p={[X[1], 205]} s="オ" />
      <T p={[X[2], 200]} s="カ" />
    </Fig>
  );
}

/* ---------- step2・3 ---------- */

function H2() {
  const shapes: { q: Pt[]; n: number }[] = [
    { q: [[52, 22], [88, 106], [20, 106]], n: 1 },
    { q: [[134, 44], [206, 34], [160, 106]], n: 4 },
    { q: [[252, 30], [330, 44], [318, 106], [240, 96]], n: 7 },
  ];
  return (
    <Fig h={176} label="はなして かいた 三角形 2つと 四角形 1つ。まわりの 直線に、1から 10までの 数字" caption="数字は 10まで。だから 10本" capSize={14}>
      {shapes.map(({ q, n }) => (
        <g key={n}>
          <Poly pts={q} fill={q.length === 3 ? WARM : COOL} w={1.8} />
          <SideNums q={q} from={n} />
        </g>
      ))}
      <T p={[54, 144]} s="3本" />
      <T p={[166, 144]} s="3本" />
      <T p={[286, 144]} s="4本" />
    </Fig>
  );
}

function H3() {
  // 17本の直線を 3・3・3・4・4 に分ける。1本の間は 12、組の間は 26 あける
  const groups = [3, 3, 3, 4, 4];
  const step = 12, gap = 26;
  const total = 12 * step + 4 * gap;
  const starts = groups.map((_, g) => (360 - total) / 2 + groups.slice(0, g).reduce((s, k) => s + (k - 1) * step + gap, 0));
  return (
    <Fig h={206} label="17本の 直線を、3本ずつ 3つと、4本ずつ 2つに 分けた図。3本からは 三角形、赤い 4本からは 四角形が できる" caption="のこりの 8本は、4本ずつで 2つ" capSize={14}>
      {groups.map((k, g) => {
        const x0 = starts[g];
        const cx = x0 + ((k - 1) * step) / 2;
        const c = k === 4 ? HOT : INK;
        return (
          <g key={g}>
            {Array.from({ length: k }, (_, i) => (
              <line key={i} x1={x0 + i * step} y1={42} x2={x0 + i * step} y2={82} stroke={c} strokeWidth="4" strokeLinecap="round" />
            ))}
            <L a={[cx, 90]} b={[cx, 102]} c={MUTED} w={1.5} />
            <Head from={[cx, 90]} to={[cx, 110]} c={MUTED} s={9} />
            {k === 3 ? (
              <polygon points={poly([cx, 122], [cx + 18, 153], [cx - 18, 153])} fill={WARM} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
            ) : (
              <g>
                <rect x={cx - 18} y={120} width={36} height={36} fill={RED_FILL} stroke={HOT} strokeWidth="2.5" />
                <Num p={[cx, 138]} n={g - 2} />
              </g>
            )}
          </g>
        );
      })}
      <path d={`M ${starts[0]} 32 v -6 H ${starts[2] + 2 * step} v 6`} fill="none" stroke={MUTED} strokeWidth="1.3" />
      <path d={`M ${starts[3]} 32 v -6 H ${starts[4] + 3 * step} v 6`} fill="none" stroke={HOT} strokeWidth="1.3" />
      <T p={[(starts[0] + starts[2] + 2 * step) / 2, 19]} s="3 × 3 ＝ 9本" />
      <T p={[(starts[3] + starts[4] + 3 * step) / 2, 19]} s="17 － 9 ＝ 8本" c={HOT} bold />
    </Fig>
  );
}

/* ---------- step4 ---------- */

const RAD = Math.PI / 180;
const box = (cx: number, cy: number, w: number, h: number): Pt[] => [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]];
const rot = (pts: Pt[], c: Pt, deg: number): Pt[] =>
  pts.map(([x, y]) => [c[0] + (x - c[0]) * Math.cos(deg * RAD) - (y - c[1]) * Math.sin(deg * RAD), c[1] + (x - c[0]) * Math.sin(deg * RAD) + (y - c[1]) * Math.cos(deg * RAD)]);

function Corners({ q, at, c = HOT }: { q: Pt[]; at: number[]; c?: string }) {
  return (
    <g>
      {at.map((i) => (
        <Sq key={i} v={q[i]} p={q[(i + 1) % 4]} q={q[(i + 3) % 4]} c={c} />
      ))}
    </g>
  );
}

function H4() {
  const S = 1.06;
  const y1 = 48, y2 = 160;
  const ex = 54 * S * Math.cos(72 * RAD), ey = 54 * S * Math.sin(72 * RAD), ew = 80 * S;
  const para: Pt[] = [[X[0] - (ew + ex) / 2 + ex, y2 - ey / 2], [X[0] + (ew + ex) / 2, y2 - ey / 2], [X[0] + (ew + ex) / 2 - ex, y2 + ey / 2], [X[0] - (ew + ex) / 2, y2 + ey / 2]];
  const hx = 52 * S * Math.sin(38 * RAD), hy = 52 * S * Math.cos(38 * RAD);
  const quads: Pt[][] = [
    box(X[0], y1, 88 * S, 48 * S),
    rot(box(X[1], y1, 84 * S, 42 * S), [X[1], y1], -24),
    rot(box(X[2], y1, 54 * S, 54 * S), [X[2], y1], 32),
    para,
    [[X[1], y2 - hy], [X[1] + hx, y2], [X[1], y2 + hy], [X[1] - hx, y2]],
    [[X[2] - 41 * S, y2 - 26 * S], [X[2] + 17 * S, y2 - 26 * S], [X[2] + 41 * S, y2 + 26 * S], [X[2] - 41 * S, y2 + 26 * S]],
  ];
  return (
    <Fig h={254} label="6つの四角形。ア、イ、ウは、4つの かど みんなに 赤い 直角の しるしと、1から 3までの 数字。カの 直角は、左の 2つだけ。エと オには 直角が ない" caption="4つとも 直角なのは、ア・イ・ウ" capSize={14}>
      {quads.map((q, i) => (
        <Poly key={i} pts={q} fill={i < 3 ? RED_FILL : "none"} w={1.8} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Corners q={quads[i]} at={[0, 1, 2, 3]} />
          <Num p={[X[i], y1]} n={i + 1} />
        </g>
      ))}
      <Corners q={quads[5]} at={[0, 3]} c={ACC} />
      {["ア", "イ", "ウ", "エ", "オ", "カ"].map((s, i) => (
        <T key={s} p={[X[i % 3], i < 3 ? 106 : 218]} s={s} />
      ))}
    </Fig>
  );
}

/* ---------- step5・6・7 ---------- */

/** 四角形のまわりを、左上から時計回りに回る矢印。 */
function Around({ x, y, w, h, m = 16 }: { x: number; y: number; w: number; h: number; m?: number }) {
  return (
    <g>
      <path d={`M ${x + m} ${y + m} H ${x + w - m} V ${y + h - m} H ${x + m} V ${y + m + 14}`} fill="none" stroke={MUTED} strokeWidth="1.4" strokeDasharray="5 4" />
      <Head from={[x + m, y + m + 20]} to={[x + m, y + m + 6]} c={MUTED} s={9} />
    </g>
  );
}

function H5() {
  const u = 20, w = 8 * u, h = 5 * u, x = 100, y = 30;
  return (
    <Fig h={180} label="たて 5cm、よこ 8cmの 長方形。右の へんの 5cmと、上の へんの 8cmが 赤い。まわりは 26cm" caption="むかい合う へんは、同じ 長さ" capSize={14}>
      <Poly pts={[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]} fill={WARM} />
      <Around x={x} y={y} w={w} h={h} />
      <L a={[x, y]} b={[x + w, y]} c={HOT} w={4} />
      <L a={[x + w, y]} b={[x + w, y + h]} c={HOT} w={4} />
      <L a={[x, y]} b={[x, y + h]} w={3} />
      <L a={[x, y + h]} b={[x + w, y + h]} w={3} />
      <T p={[x + w / 2, y - 9]} s="8cm" c={HOT} size={15} bold />
      <T p={[x + w + 10, y + h / 2 + 5]} s="5cm" c={HOT} size={15} bold anchor="start" />
      <T p={[x - 10, y + h / 2 + 5]} s="5cm" size={15} anchor="end" />
      <T p={[x + w / 2, y + h + 19]} s="8cm" size={15} />
      <T p={[x + w / 2, y + h / 2 - 5]} s="まわり" c={HOT} />
      <T p={[x + w / 2, y + h / 2 + 17]} s="26cm" c={HOT} size={18} bold />
    </Fig>
  );
}

function H6() {
  const u = 16, w = 7 * u, x = 124, y = 30;
  return (
    <Fig h={192} label="1つの へんが 7cmの 正方形。のこりの 3つの へんも 7cmで 赤い。まわりは 28cm" caption="4つの へんは、みんな 7cm" capSize={14}>
      <Poly pts={[[x, y], [x + w, y], [x + w, y + w], [x, y + w]]} fill={COOL} />
      <Around x={x} y={y} w={w} h={w} />
      <polyline points={poly([x, y], [x + w, y], [x + w, y + w], [x, y + w])} fill="none" stroke={HOT} strokeWidth="4" strokeLinejoin="miter" />
      <L a={[x, y]} b={[x, y + w]} w={3} />
      <T p={[x + w / 2, y - 9]} s="7cm" c={HOT} size={15} bold />
      <T p={[x + w + 10, y + w / 2 + 5]} s="7cm" c={HOT} size={15} bold anchor="start" />
      <T p={[x + w / 2, y + w + 19]} s="7cm" c={HOT} size={15} bold />
      <T p={[x - 10, y + w / 2 + 5]} s="7cm" size={15} anchor="end" />
      <T p={[x + w / 2, y + w / 2 - 5]} s="まわり" c={HOT} />
      <T p={[x + w / 2, y + w / 2 + 17]} s="28cm" c={HOT} size={18} bold />
    </Fig>
  );
}

function H7() {
  const u = 8, s = 9 * u, x = 180 - s / 2, y = 26, x0 = 36, yt = 156;
  return (
    <Fig h={228} label="正方形と、その まわりを 切って まっすぐに のばした 36cmの 線。線は 同じ 長さの 4つに 分かれ、1つが 9cm" caption="36cmを、同じ 長さ 4つに" capSize={14}>
      <Poly pts={[[x, y], [x + s, y], [x + s, y + s], [x, y + s]]} fill={COOL} w={3} />
      <L a={[x, y]} b={[x + s, y]} c={HOT} w={4} />
      <T p={[180, y - 8]} s="9cm" c={HOT} size={16} bold />
      <L a={[180, y + s + 8]} b={[180, y + s + 20]} c={MUTED} w={1.5} />
      <Head from={[180, y + s + 8]} to={[180, y + s + 30]} c={MUTED} s={10} />
      <L a={[x0, yt]} b={[x0 + 4 * s, yt]} w={3} />
      <L a={[x0, yt]} b={[x0 + s, yt]} c={HOT} w={4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <L key={i} a={[x0 + i * s, yt - 8]} b={[x0 + i * s, yt + 8]} w={2} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <T key={i} p={[x0 + (i + 0.5) * s, yt - 10]} s="9cm" c={HOT} bold={i === 0} />
      ))}
      <path d={`M ${x0} ${yt + 14} v 6 H ${x0 + 4 * s} v -6`} fill="none" stroke={MUTED} strokeWidth="1.3" />
      <T p={[180, yt + 38]} s="36cm" size={15} />
    </Fig>
  );
}

/* ---------- step8・9・10 ---------- */

const angle = (v: Pt, p: Pt) => Math.atan2(v[1] - p[1], p[0] - v[0]) / RAD;

function H8() {
  // 長方形 190×112 を左上→右下に切り、2まいを少しはなす
  const w = 190, h = 112, d = 13;
  const lx = 72, ly = 24;
  const A: Pt = [lx, ly], B: Pt = [lx, ly + h], C: Pt = [lx + w, ly + h];
  const P: Pt = [lx + 2 * d, ly - d], Q: Pt = [lx + w + 2 * d, ly - d], R: Pt = [lx + w + 2 * d, ly + h - d];
  const cut = angle(A, C);
  return (
    <Fig h={178} label="長方形の紙を、左上の かどから 右下の かどへ 切って、少し はなした図。どちらの 三角形にも、直角の 赤い しるしが 1つ。切られた かどは、直角より せまい" caption="切られない かどだけ、直角の まま" capSize={14}>
      <Poly pts={[A, B, C]} fill={WARM} w={1.8} />
      <Poly pts={[P, Q, R]} fill={WARM} w={1.8} />
      <Arc o={A} r={26} a1={-90} a2={cut} c={ACC} w={2} />
      <Arc o={C} r={34} a1={180 + cut} a2={180} c={ACC} w={2} />
      <Arc o={P} r={34} a1={cut} a2={0} c={ACC} w={2} />
      <Arc o={R} r={26} a1={90} a2={180 + cut} c={ACC} w={2} />
      <path d={`M ${B[0]} ${B[1] - 15} h 15 v 15`} fill="none" stroke={HOT} strokeWidth="3" />
      <path d={`M ${Q[0]} ${Q[1] + 15} h -15 v -15`} fill="none" stroke={HOT} strokeWidth="3" />
      <T p={[B[0] + 24, B[1] - 10]} s="直角" c={HOT} size={15} bold anchor="start" />
      <T p={[Q[0] - 24, Q[1] + 20]} s="直角" c={HOT} size={15} bold anchor="end" />
    </Fig>
  );
}

function H9() {
  const u = 62, y = 14;
  const Grid = [24, 212];
  return (
    <Fig h={172} label="同じ 図を 2つ ならべた もの。左は、小さい 正方形に 1から 4までの 数字。右は、外がわの 大きい 正方形が 赤く、5" caption="小さい 4つと、大きい 1つ" capSize={14}>
      {Grid.map((x, k) => (
        <g key={x}>
          <rect x={x} y={y} width={2 * u} height={2 * u} fill={k ? RED_FILL : COOL} stroke={k ? HOT : INK} strokeWidth={k ? 5 : 1.8} />
          <L a={[x + u, y]} b={[x + u, y + 2 * u]} c={k ? MUTED : INK} w={k ? 1.2 : 1.8} />
          <L a={[x, y + u]} b={[x + 2 * u, y + u]} c={k ? MUTED : INK} w={k ? 1.2 : 1.8} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Num key={i} p={[Grid[0] + ((i % 2) + 0.5) * u, y + (Math.floor(i / 2) + 0.5) * u]} n={i + 1} />
      ))}
      <Num p={[Grid[1] + u, y + u]} n={5} />
    </Fig>
  );
}

function H10() {
  const u = 27, x = 58, y = 34, h = 4 * u;
  return (
    <Fig h={214} label="たて 4cm、よこ 9cmの 長方形を、左から 4cmの ところで 切った図。左は へんが 4cmの 正方形。右に のこった 長方形は、たて 4cm、よこ 5cmで 赤い" caption="のこりは、たて 4cm、よこ 5cm" capSize={14}>
      <Poly pts={[[x, y], [x + 4 * u, y], [x + 4 * u, y + h], [x, y + h]]} fill={COOL} />
      <Poly pts={[[x + 4 * u, y], [x + 9 * u, y], [x + 9 * u, y + h], [x + 4 * u, y + h]]} fill={RED_FILL} c={HOT} w={3} />
      <T p={[x + 2 * u, y + h / 2 + 5]} s="正方形" />
      <T p={[x + 6.5 * u, y + h / 2 - 7]} s="まわり" c={HOT} />
      <T p={[x + 6.5 * u, y + h / 2 + 15]} s="18cm" c={HOT} size={18} bold />
      <T p={[x - 9, y + h / 2 + 5]} s="4cm" anchor="end" />
      <T p={[x + 2 * u, y - 9]} s="4cm" c={ACC} bold />
      <T p={[x + 6.5 * u, y - 9]} s="5cm" c={HOT} size={15} bold />
      <T p={[x + 9 * u + 7, y + h / 2 + 5]} s="4cm" c={HOT} size={15} bold anchor="start" />
      <path d={`M ${x} ${y + h + 8} v 6 H ${x + 9 * u} v -6`} fill="none" stroke={MUTED} strokeWidth="1.3" />
      <T p={[x + 4.5 * u, y + h + 32]} s="9cm" />
      <Dot p={[x + 4 * u, y]} c={HOT} />
      <Dot p={[x + 4 * u, y + h]} c={HOT} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e2_polygons_01_1>>": H1,
  "<<EGH_e2_polygons_01_2>>": H2,
  "<<EGH_e2_polygons_01_3>>": H3,
  "<<EGH_e2_polygons_01_4>>": H4,
  "<<EGH_e2_polygons_01_5>>": H5,
  "<<EGH_e2_polygons_01_6>>": H6,
  "<<EGH_e2_polygons_01_7>>": H7,
  "<<EGH_e2_polygons_01_8>>": H8,
  "<<EGH_e2_polygons_01_9>>": H9,
  "<<EGH_e2_polygons_01_10>>": H10,
};
