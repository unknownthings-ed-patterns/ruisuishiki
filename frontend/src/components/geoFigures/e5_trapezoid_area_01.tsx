/**
 * 小学5年「台形の面積」：ヒント3の図 <<EGH_e5_trapezoid_area_01_n>>。
 * 問題の図（figuresElementary5Area.tsx）と同じ形・同じ向き。座標は問題の値（cm・m）から計算する。
 * 青いうすい形がもとの台形、赤が「さかさのもう1まい」と見つけた長さ。
 */

import type { ReactElement } from "react";
import { ACC, Fig, FILL, HOT, Head, L, MUTED, Sq, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { BLUF, Grid, HOTF, Shape, Span, at } from "./e5_parallelogram_01";

type Q = (cx: number, cy: number) => Pt;

/** 上底 t・下底 b・高さ h（上底の左はしは s だけ右）の台形と、さかさにしたもう1まい。 */
function Pair({ q, t, b, h, s }: { q: Q; t: number; b: number; h: number; s: number }) {
  return (
    <g>
      <Shape p={[q(b, h), q(b + t, h), q(s + t + b, 0), q(s + t, 0)]} fill={HOTF} c={HOT} />
      <Shape p={[q(0, h), q(b, h), q(s + t, 0), q(s, 0)]} fill={FILL} />
    </g>
  );
}

function H1() {
  const u = 27, x = 74, y = 30;
  const q = at(x, y, u);
  return (
    <Fig h={218} capSize={14} label="方眼にかいた、上底3センチメートル、下底5センチメートル、高さ4センチメートルの台形の右に、同じ台形をさかさにしてくっつけた図。底辺8センチメートル、高さ4センチメートルの平行四辺形になる。台形はその半分で16平方センチメートル" caption="2まいで8×4の平行四辺形。その半分">
      <Grid x={x} y={y} u={u} cols={10} rows={4} />
      <Pair q={at(q(1, 0)[0], y, u)} t={3} b={5} h={4} s={1} />
      <T p={[q(3.5, 0)[0], y - 9]} s="上底3cm" />
      <T p={[q(3.5, 0)[0], q(0, 2.2)[1]]} s="16cm²" c={HOT} size={18} bold />
      <T p={[q(7.5, 0)[0], q(0, 2.2)[1]]} s="さかさ" c={HOT} />
      <T p={[q(3.5, 0)[0], y + 4 * u + 18]} s="下底5cm" />
      <T p={[q(7.5, 0)[0], y + 4 * u + 18]} s="3cm" c={HOT} />
      <Span a={[q(1, 0)[0], y + 4 * u + 28]} b={[q(9, 0)[0], y + 4 * u + 28]} c={HOT} />
      <T p={[q(5, 0)[0], y + 4 * u + 45]} s="5+3=8cm" c={HOT} />
      <Span a={[x - 10, y]} b={[x - 10, y + 4 * u]} />
      <T p={[x - 17, y + 2 * u - 4]} s="高さ" anchor="end" />
      <T p={[x - 17, y + 2 * u + 13]} s="4cm" anchor="end" />
    </Fig>
  );
}

function H2() {
  const u = 15, y = 28;
  const q = at(38, y, u);
  const r = at(262, y, u);
  return (
    <Fig h={142} capSize={14} label="左は、上底4センチメートル、下底6センチメートル、高さ4センチメートルの台形と、さかさの同じ台形を合わせた図。底辺10センチメートル、高さ4センチメートルの平行四辺形の半分で20平方センチメートル。右は、台形を対角線で8平方センチメートルと12平方センチメートルの三角形に分けた図" caption="合わせても、分けても、20cm²">
      <Pair q={q} t={4} b={6} h={4} s={1} />
      <T p={[q(3, 0)[0], y - 8]} s="4cm" />
      <T p={[q(3, 0)[0], q(0, 2)[1] + 6]} s="20cm²" c={HOT} size={16} bold />
      <T p={[q(8, 0)[0], q(0, 2)[1] + 5]} s="さかさ" c={HOT} size={13} />
      <T p={[q(3, 0)[0], y + 4 * u + 18]} s="6cm" />
      <T p={[q(8, 0)[0], y + 4 * u + 18]} s="4cm" c={HOT} />
      <T p={[q(0, 0)[0] - 1, q(0, 2)[1] + 5]} s="4cm" anchor="end" />
      <T p={[232, q(0, 2)[1] + 5]} s="または" size={13} />
      <Shape p={[r(1, 0), r(5, 0), r(6, 4)]} fill={BLUF} />
      <Shape p={[r(0, 4), r(6, 4), r(1, 0)]} fill={FILL} />
      <T p={[r(4.2, 0)[0], r(0, 1.3)[1]]} s="8" bold />
      <T p={[r(2, 0)[0], r(0, 3.2)[1]]} s="12" bold />
      <T p={[r(3, 0)[0], y - 8]} s="4cm" />
      <T p={[r(3, 0)[0], y + 4 * u + 18]} s="6cm" />
    </Fig>
  );
}

function H3() {
  const u = 17, x = 22, y = 48;
  const q = at(x, y, u);
  return (
    <Fig h={206} capSize={14} label="上底5センチメートル、下底9センチメートル、面積42平方センチメートルの台形と、さかさの同じ台形を合わせた図。底辺14センチメートル、面積84平方センチメートルの平行四辺形になる。高さは6センチメートル" caption="84÷14=6。台形の高さも同じ">
      <Pair q={q} t={5} b={9} h={6} s={2} />
      <T p={[q(9, 0)[0], y - 28]} s="2まいで 42×2=84cm²" c={HOT} />
      <T p={[q(4.5, 0)[0], y - 7]} s="5cm" />
      <T p={[q(4.3, 0)[0], q(0, 3)[1] + 5]} s="42cm²" size={16} bold />
      <T p={[q(11.6, 0)[0], q(0, 3)[1] + 5]} s="42cm²" size={16} c={HOT} />
      <L a={q(16, 0)} b={q(16, 6)} c={HOT} w={2} dash="6 4" />
      <L a={q(14, 6)} b={q(16.6, 6)} c={MUTED} dash="5 4" />
      <Sq v={q(16, 6)} p={q(14, 6)} q={q(16, 0)} c={HOT} />
      <T p={[q(16, 0)[0] + 7, q(0, 3)[1] + 6]} s="6cm" c={HOT} size={17} bold anchor="start" />
      <T p={[q(4.5, 0)[0], y + 6 * u + 18]} s="9cm" />
      <T p={[q(11.5, 0)[0], y + 6 * u + 18]} s="5cm" c={HOT} />
    </Fig>
  );
}

function H4() {
  const u = 15, x = 90, y = 12;
  const q = at(x, y, u);
  return (
    <Fig h={224} capSize={14} label="左の8センチメートルの辺と右の12センチメートルの辺が平行で、どちらもたてに立っている台形。この2つの辺が赤く、上底と下底になる。その間に直角に引いた10センチメートルが高さ。青い点線で、面積80の平行四辺形と、底辺4センチメートル、面積20の三角形に分けられる" caption="たてに立つ赤い2辺が、上底と下底">
      <Shape p={[q(0, 2.5), q(0, 10.5), q(10, 12), q(10, 0)]} fill={FILL} />
      <L a={q(0, 10.5)} b={q(10, 8)} c={ACC} w={2} dash="6 4" />
      <L a={q(0, 2.5)} b={q(0, 10.5)} c={HOT} w={4} />
      <L a={q(10, 0)} b={q(10, 12)} c={HOT} w={4} />
      <L a={q(0, 6)} b={q(10, 6)} w={1.8} dash="6 4" />
      <Sq v={q(0, 6)} p={q(10, 6)} q={q(0, 0)} />
      <Sq v={q(10, 6)} p={q(0, 6)} q={q(10, 0)} />
      <T p={[x - 9, q(0, 6)[1] - 4]} s="上底" c={HOT} anchor="end" />
      <T p={[x - 9, q(0, 6)[1] + 14]} s="8cm" c={HOT} anchor="end" />
      <T p={[q(10, 0)[0] + 9, q(0, 4)[1] - 4]} s="下底" c={HOT} anchor="start" />
      <T p={[q(10, 0)[0] + 9, q(0, 4)[1] + 14]} s="12cm" c={HOT} anchor="start" />
      <T p={[q(5, 0)[0], q(0, 6)[1] - 7]} s="高さ10cm" />
      <T p={[q(5, 0)[0], q(0, 7.9)[1]]} s="80" c={ACC} bold size={15} />
      <T p={[q(7.7, 0)[0], q(0, 10.4)[1]]} s="20" c={ACC} bold size={15} />
      <T p={[q(10, 0)[0] + 9, q(0, 10)[1] + 5]} s="4cm" c={ACC} anchor="start" />
    </Fig>
  );
}

function H5() {
  const u = 9.4, y = 32, h = 6 * u;
  const xs = [44, 150, 256];
  return (
    <Fig h={156} capSize={14} label="下底10センチメートル、高さ6センチメートルの台形の上底を、4センチメートル、2センチメートル、0センチメートルと短くした図。面積は42、36、30平方センチメートル。上底が0センチメートルになると、赤い三角形になる" caption="上底が0cmになると、三角形になる">
      <L a={[36, y]} b={[352, y]} c={MUTED} w={1} dash="4 4" />
      {[4, 2, 0].map((t, i) => {
        const q = at(xs[i], y, u);
        return (
          <g key={t}>
            <Shape p={[q(0, 6), q(10, 6), q(3 + t, 0), q(3, 0)]} fill={t ? FILL : HOTF} c={t ? undefined : HOT} />
            {t > 0 && <L a={q(3, 0)} b={q(3 + t, 0)} c={HOT} w={3.4} />}
            <T p={[q(5, 0)[0] - (t ? 0 : 19), y - 11]} s={`上底${t}cm`} c={HOT} anchor={t ? "middle" : "start"} />
            <T p={[q(4.6, 0)[0], q(0, 4.6)[1]]} s={`${(t + 10) * 3}cm²`} c={t ? undefined : HOT} size={13} bold />
            <T p={[q(5, 0)[0], y + h + 18]} s="10cm" />
          </g>
        );
      })}
      <Span a={[36, y]} b={[36, y + h]} />
      <T p={[31, y + h / 2 + 5]} s="6cm" anchor="end" size={13} />
    </Fig>
  );
}

function H6() {
  const u = 8, x = 28, y = 30;
  const q = at(x, y, u);
  return (
    <Fig h={150} capSize={14} label="上底15メートル、下底20メートル、高さ8メートルの台形の畑と、頭の中で合わせたさかさの同じ形。底辺35メートル、高さ8メートルの平行四辺形になる。畑はその半分で140平方メートル" caption="2つで35×8の平行四辺形。その半分">
      <Pair q={q} t={15} b={20} h={8} s={2} />
      <L a={q(37, 0)} b={q(37, 8)} c={MUTED} w={1.8} dash="5 4" />
      <L a={q(35, 8)} b={q(37, 8)} c={MUTED} dash="4 3" />
      <T p={[q(9.5, 0)[0], y - 8]} s="15m" />
      <T p={[q(9.5, 0)[0], q(0, 4)[1] + 6]} s="140m²" c={HOT} size={17} bold />
      <T p={[q(27.5, 0)[0], q(0, 4)[1] + 5]} s="さかさのもう1つ" c={HOT} size={13} />
      <T p={[q(37, 0)[0] + 5, q(0, 4)[1] + 5]} s="8m" anchor="start" />
      <T p={[q(10, 0)[0], y + 8 * u + 18]} s="20m" />
      <T p={[q(27.5, 0)[0], y + 8 * u + 18]} s="15m" c={HOT} />
    </Fig>
  );
}

function H7() {
  const u = 14.6, x = 18, y = 32;
  const q = at(x, y, u);
  return (
    <Fig h={198} capSize={14} label="面積54平方センチメートル、高さ6センチメートル、下底11センチメートルの台形と、さかさの同じ台形を合わせた図。平行四辺形の面積は108平方センチメートルで、底辺は18センチメートル。18から下底の11をひいて、上底は7センチメートル" caption="つないだ長さ18cmから、下底11cmをひく">
      <Pair q={q} t={7} b={11} h={6} s={2} />
      <L a={q(2, 0)} b={q(9, 0)} c={HOT} w={3.4} />
      <L a={q(11, 6)} b={q(18, 6)} c={HOT} w={3.4} />
      <T p={[q(10, 0)[0], y - 12]} s="2まいで 54×2=108cm²" c={HOT} />
      <T p={[q(5.2, 0)[0], q(0, 3)[1] + 5]} s="54cm²" size={16} bold />
      <L a={q(20, 0)} b={q(20, 6)} c={MUTED} w={1.8} dash="5 4" />
      <L a={q(18, 6)} b={q(20, 6)} c={MUTED} dash="4 3" />
      <T p={[q(20, 0)[0] + 5, q(0, 3)[1] + 5]} s="6cm" anchor="start" size={13} />
      <T p={[q(5.5, 0)[0], y + 6 * u + 19]} s="下底11cm" />
      <T p={[q(14.5, 0)[0], y + 6 * u + 20]} s="上底7cm" c={HOT} size={16} bold />
      <Span a={[q(0, 0)[0], y + 6 * u + 29]} b={[q(18, 0)[0], y + 6 * u + 29]} />
      <T p={[q(9, 0)[0], y + 6 * u + 46]} s="108÷6=18cm" />
    </Fig>
  );
}

/** 曲がった矢印。c は曲げる向きの点。 */
const Turn = ({ a, c, b }: { a: Pt; c: Pt; b: Pt }) => (
  <g>
    <path d={`M ${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${b[0]} ${b[1]}`} fill="none" stroke={HOT} strokeWidth="2.2" />
    <Head from={c} to={b} c={HOT} s={9} />
  </g>
);

function H8() {
  const u = 20, x = 52, y = 30;
  const q = at(x, y, u);
  return (
    <Fig h={218} capSize={14} label="上底6センチメートル、下底14センチメートル、高さ5センチメートルの台形。左右のはしを高さのまん中で切り、下に出た三角形を上へ回すと、足りないところがうまって、横10センチメートル、たて5センチメートルの長方形になる" caption="下のはしを上へ回すと、横10cmになる">
      <Shape p={[q(0, 5), q(2.5, 5), q(2.5, 2.5)]} c={MUTED} w={1.5} dash="5 4" />
      <Shape p={[q(14, 5), q(12.5, 5), q(12.5, 2.5)]} c={MUTED} w={1.5} dash="5 4" />
      <Shape p={[q(2.5, 5), q(12.5, 5), q(12.5, 2.5), q(11, 0), q(5, 0), q(2.5, 2.5)]} fill={FILL} />
      <Shape p={[q(2.5, 0), q(5, 0), q(2.5, 2.5)]} fill={HOTF} c={HOT} />
      <Shape p={[q(12.5, 0), q(11, 0), q(12.5, 2.5)]} fill={HOTF} c={HOT} />
      <Turn a={q(1.6, 4.3)} c={q(0.4, 1.2)} b={q(3.1, 0.8)} />
      <Turn a={q(13, 4.3)} c={q(14.4, 1.4)} b={q(12.1, 0.75)} />
      <L a={q(1.7, 2.5)} b={q(13.3, 2.5)} c={MUTED} w={1.2} dash="3 4" />
      <T p={[q(8, 0)[0], y - 9]} s="6cm" />
      <T p={[q(7.5, 0)[0], q(0, 1.6)[1]]} s="50cm²" size={16} bold />
      <Span a={[x - 14, y]} b={[x - 14, y + 5 * u]} />
      <T p={[x - 19, q(0, 2.5)[1] + 5]} s="5cm" size={13} anchor="end" />
      <Span a={[q(2.5, 0)[0], y + 5 * u + 11]} b={[q(12.5, 0)[0], y + 5 * u + 11]} c={HOT} />
      <T p={[q(7.5, 0)[0], y + 5 * u + 30]} s="10cm" c={HOT} size={17} bold />
      <Span a={[q(0, 0)[0], y + 5 * u + 39]} b={[q(14, 0)[0], y + 5 * u + 39]} />
      <T p={[q(7, 0)[0], y + 5 * u + 56]} s="14cm" />
    </Fig>
  );
}

function H9() {
  const u = 20, x = 24, y = 36;
  const v = (u * Math.sqrt(3)) / 2;
  const rows = [0, 1, 2, 3, 4, 5, 6, 7];
  const cx = (i: number, k: number) => x + ((7 - i) / 2 + k) * u;
  const bottom = y + 7 * v;
  return (
    <Fig h={226} capSize={14} label="丸太の山を切り口のほうから見た図。上から3本、4本、とふえて、いちばん下は10本で、8だんある。右に、さかさにした同じ山がつないである。どのだんも合わせて13本" caption="どのだんも13本。13×8の半分で52本">
      {rows.map((i) =>
        Array.from({ length: 13 }, (_, k) => (
          <circle key={`${i}-${k}`} cx={cx(i, k)} cy={y + i * v} r={u / 2 - 0.8} fill={k < 3 + i ? BLUF : HOTF} stroke={k < 3 + i ? "var(--foreground)" : HOT} strokeWidth="1.4" />
        )),
      )}
      <T p={[cx(0, 1), y - 17]} s="3本" />
      <T p={[cx(0, 7.5), y - 17]} s="10本" c={HOT} />
      <T p={[cx(7, 4.5), bottom + 25]} s="10本" />
      <T p={[cx(7, 11), bottom + 25]} s="3本" c={HOT} />
      <T p={[10, y + 8]} s="8だん" anchor="start" />
    </Fig>
  );
}

function H10() {
  const u = 16, x = 62, y = 30;
  const q = at(x, y, u);
  return (
    <Fig h={226} capSize={14} label="上底8センチメートル、下底14センチメートル、高さ9センチメートルの台形を対角線で分けた図。上の三角形は底辺8センチメートルで36平方センチメートル。下の三角形は、底辺8センチメートルで36平方センチメートルの部分と、赤い底辺6センチメートルで27平方センチメートルの部分に分けられる。ちがいは27平方センチメートル" caption="ちがいは、底辺6cm、高さ9cmの三角形">
      <Shape p={[q(2, 0), q(10, 0), q(14, 9)]} fill={BLUF} />
      <Shape p={[q(6, 9), q(14, 9), q(2, 0)]} fill={FILL} />
      <Shape p={[q(0, 9), q(6, 9), q(2, 0)]} fill={HOTF} c={HOT} w={2.4} />
      <L a={q(2, 0)} b={q(14, 9)} w={2.4} />
      <L a={q(10, 0)} b={q(14.6, 0)} c={MUTED} dash="5 4" />
      <Span a={[q(14.6, 0)[0], y]} b={[q(14.6, 0)[0], y + 9 * u]} />
      <T p={[q(14.6, 0)[0] + 7, q(0, 4.5)[1] + 5]} s="9cm" anchor="start" />
      <T p={[q(6, 0)[0], y - 9]} s="8cm" />
      <T p={[q(8.9, 0)[0], q(0, 3.2)[1]]} s="36" size={16} bold />
      <T p={[q(8.6, 0)[0], q(0, 7.4)[1]]} s="36" size={16} bold />
      <T p={[q(2.7, 0)[0], q(0, 7.4)[1]]} s="27cm²" size={16} c={HOT} bold />
      <T p={[q(3, 0)[0], y + 9 * u + 19]} s="6cm" c={HOT} />
      <T p={[q(10, 0)[0], y + 9 * u + 19]} s="8cm" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_trapezoid_area_01_1>>": H1,
  "<<EGH_e5_trapezoid_area_01_2>>": H2,
  "<<EGH_e5_trapezoid_area_01_3>>": H3,
  "<<EGH_e5_trapezoid_area_01_4>>": H4,
  "<<EGH_e5_trapezoid_area_01_5>>": H5,
  "<<EGH_e5_trapezoid_area_01_6>>": H6,
  "<<EGH_e5_trapezoid_area_01_7>>": H7,
  "<<EGH_e5_trapezoid_area_01_8>>": H8,
  "<<EGH_e5_trapezoid_area_01_9>>": H9,
  "<<EGH_e5_trapezoid_area_01_10>>": H10,
};
