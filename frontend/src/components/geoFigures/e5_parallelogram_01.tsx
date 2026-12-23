/**
 * 小学5年「平行四辺形の面積」：ヒント3の図 <<EGH_e5_parallelogram_01_n>>。
 * 問題の図（figuresElementary5Area.tsx）と同じ形・同じ向き。座標は問題の値（cm）から計算する。
 * 色の決まり：動かした形と、見つけた長さを赤。もとの場所は点線。
 * 下の部品（Shape・Arrow・Go など）は、三角形・台形・角柱の図ファイルでも使う。
 */

import type { ReactElement } from "react";
import { ACC, Fig, FILL, HOT, Head, INK, L, MUTED, Sq, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

export const HOTF = "color-mix(in oklch, #d9534f 30%, transparent)";
export const BLUF = "color-mix(in oklch, var(--accent) 32%, transparent)";

/** 左上 (x,y)・1cm＝u の座標（cy は下向き）。 */
export const at = (x: number, y: number, u: number) => (cx: number, cy: number): Pt => [x + cx * u, y + cy * u];

export function Shape({ p, fill = "none", c = INK, w = 1.8, dash }: { p: Pt[]; fill?: string; c?: string; w?: number; dash?: string }) {
  return <polygon points={poly(...p)} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" />;
}
export function Arrow({ a, b, c = HOT, w = 2.2 }: { a: Pt; b: Pt; c?: string; w?: number }) {
  return (
    <g>
      <L a={a} b={[b[0] - (b[0] - a[0]) * 0.03, b[1] - (b[1] - a[1]) * 0.03]} c={c} w={w} />
      <Head from={a} to={b} c={c} s={10} />
    </g>
  );
}
/** 前 → 後の、太い短い矢印。 */
export const Go = ({ x, y, s = 24 }: { x: number; y: number; s?: number }) => <Arrow a={[x, y]} b={[x + s, y]} c={MUTED} w={2.6} />;
/** 寸法線（両はしに短い線）。横かたて。 */
export function Span({ a, b, c = MUTED, w = 1.3 }: { a: Pt; b: Pt; c?: string; w?: number }) {
  const v = a[0] === b[0];
  const cap = (p: Pt) => <L a={v ? [p[0] - 4, p[1]] : [p[0], p[1] - 4]} b={v ? [p[0] + 4, p[1]] : [p[0], p[1] + 4]} c={c} w={w} />;
  return (
    <g>
      <L a={a} b={b} c={c} w={w} />
      {cap(a)}
      {cap(b)}
    </g>
  );
}
export function Grid({ x, y, u, cols, rows }: { x: number; y: number; u: number; cols: number; rows: number }) {
  return (
    <g stroke={MUTED} strokeWidth="0.8" strokeOpacity="0.6">
      {Array.from({ length: cols + 1 }, (_, k) => (
        <line key={`v${k}`} x1={x + k * u} y1={y} x2={x + k * u} y2={y + rows * u} />
      ))}
      {Array.from({ length: rows + 1 }, (_, k) => (
        <line key={`h${k}`} x1={x} y1={y + k * u} x2={x + cols * u} y2={y + k * u} />
      ))}
    </g>
  );
}

/** 底辺 b・高さ h・ずれ d の平行四辺形の、左はしを右はしへ動かして長方形にする。 */
function Cut({ q, b, h, d, arrowAt = 0.62 }: { q: (cx: number, cy: number) => Pt; b: number; h: number; d: number; arrowAt?: number }) {
  const cy = h * arrowAt;
  const mx = d * 0.62;
  return (
    <g>
      <Shape p={[q(0, h), q(d, h), q(d, 0)]} c={MUTED} w={1.5} dash="5 4" />
      <Shape p={[q(d, 0), q(d, h), q(b, h), q(b + d, 0)]} fill={FILL} />
      <Shape p={[q(b, h), q(b + d, h), q(b + d, 0)]} fill={HOTF} c={HOT} />
      <L a={q(d, 0)} b={q(d, h)} c={HOT} w={2.4} />
      <Sq v={q(d, h)} p={q(b, h)} q={q(d, 0)} c={HOT} />
      <Arrow a={q(mx, cy)} b={q(b + mx, cy)} />
    </g>
  );
}

function H1() {
  const u = 30, x = 84, y = 14;
  const q = at(x, y, u);
  return (
    <Fig h={196} capSize={14} label="方眼にかいた、底辺5センチメートル、高さ4センチメートルの平行四辺形。左はしの直角三角形を切って右はしへ動かすと、横5センチメートル、たて4センチメートルの長方形になる。面積は20平方センチメートル" caption="左はしを右へ動かすと、長方形になる">
      <Grid x={x} y={y} u={u} cols={8} rows={4} />
      <Cut q={q} b={5} h={4} d={2} arrowAt={0.7} />
      <T p={q(4.2, 1.6)} s="20cm²" c={HOT} size={18} bold />
      <Span a={[x - 12, y]} b={[x - 12, y + 4 * u]} />
      <T p={[x - 19, y + 2 * u - 4]} s="高さ" anchor="end" />
      <T p={[x - 19, y + 2 * u + 13]} s="4cm" anchor="end" />
      <Span a={[x + 2 * u, y + 4 * u + 10]} b={[x + 7 * u, y + 4 * u + 10]} c={HOT} />
      <T p={[x + 4.5 * u, y + 4 * u + 27]} s="横5cm（底辺と同じ）" c={HOT} />
    </Fig>
  );
}

function H2() {
  const u = 25, x = 62, y = 14;
  const q = at(x, y, u);
  return (
    <Fig h={202} capSize={14} label="底辺7センチメートル、高さ5センチメートルの平行四辺形。左はしを切って右はしへ動かすと、横7センチメートル、たて5センチメートルの長方形になる。面積は35平方センチメートル" caption="横7cm、たて5cmの長方形になる">
      <Cut q={q} b={7} h={5} d={2.6} arrowAt={0.7} />
      <T p={q(5, 1.9)} s="35cm²" c={HOT} size={18} bold />
      <T p={[q(9.6, 0)[0] + 8, q(0, 2.5)[1] + 5]} s="5cm" anchor="start" />
      <Span a={[x + 2.6 * u, y + 5 * u + 10]} b={[x + 9.6 * u, y + 5 * u + 10]} />
      <T p={[x + 6.1 * u, y + 5 * u + 27]} s="7cm" />
    </Fig>
  );
}

function H3() {
  const u = 22, x = 42, y = 12;
  const q = at(x, y, u);
  const d = Math.sqrt(7 * 7 - 6 * 6);
  return (
    <Fig h={206} capSize={14} label="底辺8センチメートル、ななめの辺7センチメートル、高さ6センチメートルの平行四辺形。左はしを右はしへ動かすと、横8センチメートル、たて6センチメートルの長方形になる。7センチメートルの辺は、つなぎ目になって長方形の中に入る。面積は48平方センチメートル" caption="7cmの辺は、つなぎ目になって中に入る">
      <Cut q={q} b={8} h={6} d={d} arrowAt={0.74} />
      <L a={q(8, 6)} b={q(8 + d, 0)} c={ACC} w={4} />
      <T p={[q(d / 2, 3)[0] - 9, q(0, 3)[1] - 3]} s="7cm" anchor="end" />
      <T p={[q(8 + d / 2, 3)[0] - 10, q(0, 3)[1] - 14]} s="7cm" c={ACC} anchor="end" bold />
      <T p={q(5.6, 3.2)} s="48cm²" c={HOT} size={18} bold />
      <T p={[q(8 + d, 0)[0] + 8, q(0, 3)[1] + 5]} s="6cm" anchor="start" />
      <Span a={[q(d, 0)[0], y + 6 * u + 10]} b={[q(8 + d, 0)[0], y + 6 * u + 10]} />
      <T p={[q(4 + d, 0)[0], y + 6 * u + 27]} s="8cm" />
    </Fig>
  );
}

function H4() {
  const u = 15, x = 42, y = 12;
  const q = at(x, y, u);
  return (
    <Fig h={222} capSize={14} label="底辺12センチメートル、面積120平方センチメートルの平行四辺形。左はしを右はしへ動かすと、横12センチメートル、たて四角センチメートルの長方形になる。たては10センチメートル" caption="面積は120cm²のまま。120÷12=10">
      <Cut q={q} b={12} h={10} d={4.5} arrowAt={0.72} />
      <T p={q(9, 4)} s="120cm²" size={17} bold />
      <T p={[q(16.5, 0)[0] + 7, q(0, 5)[1] - 4]} s="□cm" c={HOT} anchor="start" />
      <T p={[q(16.5, 0)[0] + 7, q(0, 5)[1] + 16]} s="10cm" c={HOT} anchor="start" size={16} bold />
      <Span a={[q(4.5, 0)[0], y + 10 * u + 10]} b={[q(16.5, 0)[0], y + 10 * u + 10]} />
      <T p={[q(10.5, 0)[0], y + 10 * u + 27]} s="12cm" />
    </Fig>
  );
}

function H5() {
  const u = 14, x = 14, y = 14;
  const q = at(x, y, u);
  const r = at(272, y, u);
  return (
    <Fig h={236} capSize={14} label="底辺5センチメートル、高さ12センチメートルの、大きくかたむいた平行四辺形。高さのまん中で横に切ると、上も下も高さ6センチメートルの平行四辺形になる。それぞれの左はしを右へ動かすと、横5センチメートル、たて6センチメートルの長方形が2つできる。積み重ねると、横5センチメートル、たて12センチメートルの長方形になり、面積は60平方センチメートル" caption="まん中で横に切ると、長方形が2つできる">
      {[q(4, 0), q(0, 6)].map((o, i) => (
        <Cut key={i} q={at(o[0], o[1], u)} b={5} h={6} d={4} arrowAt={0.75} />
      ))}
      <L a={q(1.4, 6)} b={q(14.4, 6)} c={HOT} w={2.4} dash="6 4" />
      <T p={[q(13, 0)[0] + 7, q(0, 3)[1] + 5]} s="6cm" anchor="start" />
      <T p={[q(9, 0)[0] + 7, q(0, 9)[1] + 5]} s="6cm" anchor="start" />
      <T p={[q(2.5, 6)[0], q(0, 5)[1] - 4]} s="切る" c={HOT} />
      <Span a={[q(4, 0)[0], y + 12 * u + 9]} b={[q(9, 0)[0], y + 12 * u + 9]} />
      <T p={[q(6.5, 0)[0], y + 12 * u + 26]} s="5cm" />
      <Go x={236} y={q(0, 9)[1]} />
      <Shape p={[r(0, 0), r(5, 0), r(5, 12), r(0, 12)]} fill={FILL} />
      <L a={r(0, 6)} b={r(5, 6)} c={HOT} dash="6 4" />
      <T p={[r(2.5, 0)[0], r(0, 3.2)[1]]} s="60cm²" c={HOT} size={17} bold />
      <T p={[r(2.5, 0)[0], y + 12 * u + 26]} s="5cm" />
      <T p={[r(2.5, 0)[0], r(0, 9)[1] + 5]} s="たて12cm" size={13} />
    </Fig>
  );
}

function H6() {
  const u = 14, x = 34, y = 16;
  const q = at(x, y, u);
  return (
    <Fig h={176} capSize={14} label="となり合う辺が15センチメートルと10センチメートルの平行四辺形。15センチメートルの辺を底辺とみた高さ8センチメートルは青。10センチメートルの辺を底辺とみた高さ12センチメートルは赤。どちらも底辺と直角に交わる" caption="青の組も赤の組も、面積は120cm²">
      <Shape p={[q(0, 8), q(15, 8), q(21, 0), q(6, 0)]} fill={FILL} />
      <L a={q(0, 8)} b={q(15, 8)} c={ACC} w={4} />
      <L a={q(0, 8)} b={q(6, 0)} c={HOT} w={4} />
      <L a={q(11.5, 0)} b={q(11.5, 8)} c={ACC} w={2} dash="6 4" />
      <Sq v={q(11.5, 8)} p={q(0, 8)} q={q(11.5, 0)} c={ACC} />
      <L a={q(15, 8)} b={q(5.4, 0.8)} c={HOT} w={2} dash="6 4" />
      <Sq v={q(5.4, 0.8)} p={q(15, 8)} q={q(0, 8)} c={HOT} />
      <T p={[q(7.5, 0)[0], q(0, 8)[1] + 19]} s="15cm" c={ACC} />
      <T p={[q(3, 4)[0] - 9, q(0, 4)[1] - 2]} s="10cm" c={HOT} anchor="end" />
      <T p={[q(11.5, 0)[0] + 8, q(0, 2.6)[1]]} s="8cm" c={ACC} anchor="start" />
      <T p={[q(8.2, 0)[0], q(0, 5.4)[1]]} s="12cm" c={HOT} size={16} bold />
    </Fig>
  );
}

function H7() {
  const u = 6.4, x = 84, y = 12;
  const q = at(x, y, u);
  return (
    <Fig h={230} capSize={14} label="底辺20センチメートル、高さ25センチメートルの平行四辺形のタイル。頭の中で左はしを右はしへ動かすと、横20センチメートル、たて25センチメートルの長方形になる。面積は500平方センチメートル" caption="頭の中で動かすと、長方形になる">
      <Cut q={q} b={20} h={25} d={9} arrowAt={0.72} />
      <T p={q(16.6, 10)} s="500cm²" c={HOT} size={18} bold />
      <T p={[q(29, 0)[0] + 8, q(0, 12.5)[1] + 5]} s="25cm" anchor="start" />
      <Span a={[q(9, 0)[0], y + 25 * u + 10]} b={[q(29, 0)[0], y + 25 * u + 10]} />
      <T p={[q(19, 0)[0], y + 25 * u + 27]} s="20cm" />
    </Fig>
  );
}

function H8() {
  const u = 15, x = 62, y = 14;
  const q = at(x, y, u);
  const d = Math.sqrt(9 * 9 - 7 * 7);
  return (
    <Fig h={200} capSize={14} label="たて9センチメートル、横10センチメートルの長方形のわくと、それをかたむけた高さ7センチメートルの平行四辺形を、底辺をそろえて重ねた図。ななめの辺は9センチメートルのまま。高さが2センチメートルひくくなった分の、横10センチメートル、たて2センチメートルの長方形が赤い。へった面積は20平方センチメートル" caption="へったのは、高さ2cm分の10×2">
      <Shape p={[q(0, 9), q(10, 9), q(10 + d, 2), q(d, 2)]} fill={FILL} />
      <Shape p={[q(0, 0), q(10, 0), q(10, 2), q(0, 2)]} fill={HOTF} c={HOT} />
      <L a={q(0, 2)} b={q(0, 9)} c={MUTED} dash="5 4" />
      <L a={q(10, 2)} b={q(10, 9)} c={MUTED} dash="5 4" />
      <T p={[q(5, 0)[0], q(0, 1)[1] + 6]} s="20cm²" c={HOT} size={17} bold />
      <Span a={[x - 10, y]} b={[x - 10, y + 2 * u]} c={HOT} />
      <T p={[x - 17, q(0, 1)[1] + 5]} s="2cm" c={HOT} anchor="end" />
      <Span a={[x - 10, y + 2 * u]} b={[x - 10, y + 9 * u]} />
      <T p={[x - 17, q(0, 5.5)[1] + 5]} s="7cm" anchor="end" />
      <Span a={[q(17, 0)[0], y]} b={[q(17, 0)[0], y + 9 * u]} />
      <T p={[q(17, 0)[0] + 7, q(0, 4.5)[1] + 5]} s="9cm" anchor="start" />
      <T p={[q(10 + d / 2, 0)[0] - 6, q(0, 5)[1]]} s="9cm" anchor="end" size={13} />
      <T p={[q(5, 0)[0], y + 9 * u + 18]} s="10cm" />
    </Fig>
  );
}

function H9() {
  const u = 7.4, x = 38, y = 26;
  const q = at(x, y, u);
  const r = at(224, y, u);
  return (
    <Fig h={174} capSize={14} label="左は、たて12メートル、横20メートルの花だんに、横のはばが3メートルのななめの道がある図。右は、道を取りのぞいて左右の花だんをくっつけた図。横17メートル、たて12メートルの長方形になり、面積は204平方メートル" caption="道を取って、右の花だんをくっつける">
      <Shape p={[q(0, 0), q(11, 0), q(6, 12), q(0, 12)]} fill={FILL} />
      <Shape p={[q(14, 0), q(20, 0), q(20, 12), q(9, 12)]} fill={HOTF} c={HOT} />
      <L a={q(0, 0)} b={q(20, 0)} w={1.8} />
      <L a={q(0, 12)} b={q(20, 12)} w={1.8} />
      <T p={[q(10, 0)[0], y - 8]} s="20m" />
      <T p={[x - 5, q(0, 6)[1] + 5]} s="12m" anchor="end" />
      <T p={[q(7.5, 0)[0], y + 12 * u + 17]} s="3m" />
      <T p={[q(10, 0)[0], q(0, 6)[1] + 5]} s="道" />
      <Go x={193} y={q(0, 6)[1]} s={22} />
      <Shape p={[r(0, 0), r(11, 0), r(6, 12), r(0, 12)]} fill={FILL} />
      <Shape p={[r(11, 0), r(17, 0), r(17, 12), r(6, 12)]} fill={HOTF} c={HOT} />
      <T p={[r(8.5, 0)[0], y - 8]} s="17m" c={HOT} bold />
      <T p={[r(0, 0)[0] + 5, r(0, 6)[1] + 5]} s="12m" anchor="start" />
      <T p={[r(8.5, 0)[0], y + 12 * u + 19]} s="204m²" c={HOT} size={17} bold />
    </Fig>
  );
}

function H10() {
  const u = 13;
  const o: Pt = [96, 80];
  const q = at(o[0], o[1], u);
  const r = at(230, 8, u);
  const s = at(230, 87, u);
  return (
    <Fig h={204} capSize={14} label="対角線が10センチメートルと14センチメートルのひし形を、対角線で4つの直角三角形に切った図。赤い2つを合わせると、たて5センチメートル、横7センチメートルの長方形。青い2つを合わせても同じ長方形。1つ35平方センチメートルで、2つ合わせて70平方センチメートル" caption="5×7の長方形が2つで、70cm²">
      <Shape p={[q(0, 0), q(-7, 0), q(0, -5)]} fill={HOTF} />
      <Shape p={[q(0, 0), q(7, 0), q(0, 5)]} fill={HOTF} />
      <Shape p={[q(0, 0), q(7, 0), q(0, -5)]} fill={BLUF} />
      <Shape p={[q(0, 0), q(-7, 0), q(0, 5)]} fill={BLUF} />
      <Sq v={o} p={q(7, 0)} q={q(0, -5)} />
      <T p={[q(0, -2)[0] - 6, q(0, -2)[1] + 5]} s="5cm" anchor="end" size={13} />
      <T p={[q(3.2, 0)[0], q(0, 0)[1] + 17]} s="7cm" size={13} />
      <Go x={195} y={80} s={24} />
      <Shape p={[r(0, 5), r(7, 5), r(7, 0)]} fill={HOTF} />
      <Shape p={[r(0, 0), r(7, 0), r(0, 5)]} fill={HOTF} />
      <Shape p={[s(0, 0), s(0, 5), s(7, 5)]} fill={BLUF} />
      <Shape p={[s(0, 0), s(7, 0), s(7, 5)]} fill={BLUF} />
      <T p={[s(3.5, 0)[0], s(0, 5)[1] + 17]} s="7cm" size={13} />
      <T p={[r(7, 0)[0] + 5, r(0, 2.5)[1] + 5]} s="5cm" anchor="start" size={13} />
      <T p={[s(7, 0)[0] + 5, s(0, 2.5)[1] + 5]} s="5cm" anchor="start" size={13} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_parallelogram_01_1>>": H1,
  "<<EGH_e5_parallelogram_01_2>>": H2,
  "<<EGH_e5_parallelogram_01_3>>": H3,
  "<<EGH_e5_parallelogram_01_4>>": H4,
  "<<EGH_e5_parallelogram_01_5>>": H5,
  "<<EGH_e5_parallelogram_01_6>>": H6,
  "<<EGH_e5_parallelogram_01_7>>": H7,
  "<<EGH_e5_parallelogram_01_8>>": H8,
  "<<EGH_e5_parallelogram_01_9>>": H9,
  "<<EGH_e5_parallelogram_01_10>>": H10,
};
