/** 高校・図形と方程式「数直線上の点」：問題の図（HGS）とヒント3の図（HGH）。位置はすべて座標から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, Fig, HOT, Head, INK, L, MUTED, T } from "../figuresMiddleGeoKit";

/** 数直線：左端 lo・右端 hi の座標と、線の高さ y。 */
type Line = { lo: number; hi: number; y: number };
const X = (n: Line, v: number) => 24 + ((v - n.lo) / (n.hi - n.lo)) * 304;

/** 数直線と、整数ごとの目盛り。num に書いた数だけ文字を付ける。ticks=false で目盛りなし。 */
function Base({ n, num = [], ticks = true }: { n: Line; num?: number[]; ticks?: boolean }) {
  const all = Array.from({ length: Math.floor(n.hi) - Math.ceil(n.lo) + 1 }, (_, i) => Math.ceil(n.lo) + i);
  return (
    <g>
      <L a={[12, n.y]} b={[348, n.y]} c={INK} w={1.4} />
      <Head from={[12, n.y]} to={[348, n.y]} c={INK} />
      {ticks && all.map((v) => <L key={v} a={[X(n, v), n.y - 4]} b={[X(n, v), n.y + 4]} c={MUTED} w={1.1} />)}
      {num.map((v) => <T key={v} p={[X(n, v), n.y + 21]} s={`${v}`} c={MUTED} size={13} />)}
    </g>
  );
}
/** 点と、下に付ける名前。 */
function P({ n, v, s, c = INK, bold = false }: { n: Line; v: number; s: string; c?: string; bold?: boolean }) {
  return (
    <g>
      <Dot p={[X(n, v), n.y]} c={c} />
      <T p={[X(n, v), n.y + 22]} s={s} c={c} size={bold ? 16 : 14} bold={bold} />
    </g>
  );
}
/** a から b までの弧（高さ h）と、その上の文字。 */
function Hop({ n, a, b, s, h = 22, c = HOT, w = 1.8, bold = false }: { n: Line; a: number; b: number; s: string; h?: number; c?: string; w?: number; bold?: boolean }) {
  const p = X(n, a), q = X(n, b), y = n.y - 7;
  return (
    <g>
      <path d={`M ${p} ${y} Q ${(p + q) / 2} ${y - 2 * h} ${q} ${y}`} fill="none" stroke={c} strokeWidth={w} />
      <T p={[(p + q) / 2, y - h - 6]} s={s} c={c} size={bold ? 16 : 14} bold={bold} />
    </g>
  );
}
/** 数直線の上の太い線分。 */
const Bar = ({ n, a, b, c = HOT }: { n: Line; a: number; b: number; c?: string }) => <L a={[X(n, a), n.y]} b={[X(n, b), n.y]} c={c} w={4} />;
/** 等しい 1 つ分の区切り（長い縦の線）。 */
const Cuts = ({ n, at }: { n: Line; at: number[] }) => <g>{at.map((v) => <L key={v} a={[X(n, v), n.y - 8]} b={[X(n, v), n.y + 8]} c={HOT} w={2} />)}</g>;
/** 図の上のまとめの 1 行。 */
const Note = ({ y, children }: { y: number; children: string }) => <T p={[180, y]} s={children} size={13} />;

/* ---------- 問題の図 ---------- */

function Ratio({ n, h, label, caption, children }: { n: Line; h: number; label: string; caption: string; children: ReactNode }) {
  return (
    <Fig h={h} label={label} caption={caption}>
      <Base n={n} ticks={false} />
      {children}
    </Fig>
  );
}
const N5: Line = { lo: 1, hi: 9, y: 66 };
function S5() {
  return (
    <Ratio n={N5} h={118} label="数直線。A(3) と B(7) を結ぶ線分を 1 対 1 に内分する点 P" caption="AP : PB ＝ 1 : 1 の点 P の座標は？">
      <Hop n={N5} a={3} b={5} s="1" c={ACC} />
      <Hop n={N5} a={5} b={7} s="1" c={ACC} />
      <P n={N5} v={3} s="A(3)" />
      <P n={N5} v={7} s="B(7)" />
      <P n={N5} v={5} s="P(?)" c={ACC} bold />
    </Ratio>
  );
}
const N6: Line = { lo: 0, hi: 9, y: 70 };
function S7() {
  return (
    <Ratio n={N7} h={122} label="数直線。A(1) と B を結ぶ線分を 2 対 3 に内分する点 P の座標が 5。B の座標はたずねている値" caption="AP : PB ＝ 2 : 3 のとき、B の座標は？">
      <Hop n={N7} a={1} b={5} s="2" c={ACC} />
      <Hop n={N7} a={5} b={11} s="3" c={ACC} />
      <P n={N7} v={1} s="A(1)" />
      <P n={N7} v={5} s="P(5)" />
      <P n={N7} v={11} s="B(?)" c={ACC} bold />
    </Ratio>
  );
}
const N9: Line = { lo: 0, hi: 12, y: 110 };
/** step7：A(1)・P(5)・B(11)。 */
const N7: Line = { lo: 0, hi: 12, y: 70 };
/** step10：A(1)・B(7)・P(10)。 */
const N10: Line = { lo: 0, hi: 11, y: 110 };
function S10() {
  return (
    <Ratio n={N10} h={162} label="数直線。A(1) と B を結ぶ線分を 3 対 1 に外分する点 P の座標が 10。B の座標はたずねている値" caption="AP : BP ＝ 3 : 1 のとき、B の座標は？">
      <Hop n={N10} a={1} b={10} s="3" c={ACC} h={68} />
      <Hop n={N10} a={7} b={10} s="1" c={ACC} h={16} />
      <P n={N10} v={1} s="A(1)" />
      <P n={N10} v={10} s="P(10)" />
      <P n={N10} v={7} s="B(?)" c={ACC} bold />
    </Ratio>
  );
}

/* ---------- ヒント3の図 ---------- */

const N1: Line = { lo: 0, hi: 10, y: 70 };
function H1() {
  return (
    <Fig h={122} label="数直線の A(2) から B(8) まで、目盛り 6 つ分。8 − 2 ＝ 6" caption="2 から 8 まで、目盛り 6 つ分">
      <Base n={N1} num={[0, 5, 10]} />
      <Bar n={N1} a={2} b={8} />
      <Hop n={N1} a={2} b={8} s="8 − 2 ＝ 6" bold h={26} />
      <P n={N1} v={2} s="A(2)" />
      <P n={N1} v={8} s="B(8)" />
    </Fig>
  );
}
const N2: Line = { lo: -5, hi: 7, y: 70 };
function H2() {
  return (
    <Fig h={122} label="数直線の A(−3) から 0 まで 3、0 から B(5) まで 5。合わせて 5 − (−3) ＝ 8" caption="0 までの 3 と、0 からの 5 で 8">
      <Base n={N2} num={[0]} />
      <Bar n={N2} a={-3} b={5} />
      <Hop n={N2} a={-3} b={0} s="3" />
      <Hop n={N2} a={0} b={5} s="5" />
      <P n={N2} v={-3} s="A(−3)" />
      <P n={N2} v={5} s="B(5)" />
      <T p={[300, 34]} s="AB ＝ 8" c={HOT} size={16} bold />
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={122} label="数直線の A(2) と B(8) の真ん中は 5。どちらからも 3 の所で、(2 ＋ 8) ÷ 2 ＝ 5" caption="A からも B からも 3 の所が中点">
      <Base n={N1} />
      <Hop n={N1} a={2} b={5} s="3" />
      <Hop n={N1} a={5} b={8} s="3" />
      <P n={N1} v={2} s="A(2)" />
      <P n={N1} v={8} s="B(8)" />
      <P n={N1} v={5} s="5" c={HOT} bold />
    </Fig>
  );
}
const N4: Line = { lo: -5, hi: 9, y: 70 };
function H4() {
  return (
    <Fig h={122} label="数直線の A(−3) と B(7) の真ん中は 2。どちらからも 5 の所で、(−3 ＋ 7) ÷ 2 ＝ 2" caption="A からも B からも 5 の所が中点">
      <Base n={N4} num={[0]} />
      <Hop n={N4} a={-3} b={2} s="5" />
      <Hop n={N4} a={2} b={7} s="5" />
      <P n={N4} v={-3} s="A(−3)" />
      <P n={N4} v={7} s="B(7)" />
      <P n={N4} v={2} s="2" c={HOT} bold />
    </Fig>
  );
}
function H5() {
  return (
    <Fig h={118} label="数直線の A(3) と B(7) を 1 対 1 に内分する点 P は、どちらからも 2 の所の 5。中点と同じ" caption="1 : 1 の内分点は、中点と同じ場所">
      <Base n={N5} />
      <Hop n={N5} a={3} b={5} s="2" />
      <Hop n={N5} a={5} b={7} s="2" />
      <P n={N5} v={3} s="A(3)" />
      <P n={N5} v={7} s="B(7)" />
      <P n={N5} v={5} s="P(5)" c={HOT} bold />
    </Fig>
  );
}
function H6() {
  const n: Line = { ...N6, y: 92 };
  return (
    <Fig h={144} label="数直線の A(2) と B(7) の間を 5 等分し、A から 2 つ分進んだ所が P(4)" caption="A から、AB の 5 分の 2 だけ進む">
      <Note y={22}>AB ＝ 5 を 2 ＋ 3 ＝ 5 つに分ける</Note>
      <Base n={n} />
      <Cuts n={n} at={[2, 3, 4, 5, 6, 7]} />
      <Bar n={n} a={2} b={4} />
      <Hop n={n} a={2} b={4} s="2" />
      <Hop n={n} a={4} b={7} s="3" c={ACC} />
      <P n={n} v={2} s="A(2)" />
      <P n={n} v={7} s="B(7)" />
      <P n={n} v={4} s="P(4)" c={HOT} bold />
    </Fig>
  );
}
function H7() {
  const n: Line = { ...N7, y: 92 };
  return (
    <Fig h={144} label="数直線の A(1) から P(5) までが 2 つ分で長さ 4。1 つ分は 2 なので、P から 3 つ分の 6 進んだ 11 が B" caption="P から 3 つ分進んだ所が B">
      <Note y={22}>AP ＝ 4 が 2 つ分だから、1 つ分は 2</Note>
      <Base n={n} />
      <Cuts n={n} at={[1, 3, 5, 7, 9, 11]} />
      <Bar n={n} a={5} b={11} />
      <Hop n={n} a={1} b={5} s="2 つ分で 4" c={ACC} />
      <Hop n={n} a={5} b={11} s="3 つ分で 6" />
      <P n={n} v={1} s="A(1)" />
      <P n={n} v={5} s="P(5)" />
      <P n={n} v={11} s="B(11)" c={HOT} bold />
    </Fig>
  );
}
function H8() {
  const n: Line = { lo: -5, hi: 13, y: 92 };
  return (
    <Fig h={144} label="数直線の A(−3) と B(11) の間 14 を 7 等分すると 1 つ分は 2。A から 3 つ分の 6 進んだ所が P(3)" caption="A から 3 つ分、6 だけ進む">
      <Note y={22}>AB ＝ 14 を 3 ＋ 4 ＝ 7 つに分けると、1 つ分は 2</Note>
      <Base n={n} num={[0]} />
      <Cuts n={n} at={[-3, -1, 1, 3, 5, 7, 9, 11]} />
      <Bar n={n} a={-3} b={3} />
      <Hop n={n} a={-3} b={3} s="3 つ分で 6" />
      <Hop n={n} a={3} b={11} s="4 つ分で 8" c={ACC} />
      <P n={n} v={-3} s="A(−3)" />
      <P n={n} v={11} s="B(11)" />
      <P n={n} v={3} s="P(3)" c={HOT} bold />
    </Fig>
  );
}
function H9() {
  const n: Line = { ...N9, y: 130 };
  return (
    <Fig h={182} label="数直線の A(2) と B(8) の間 6 が 2 つ分なので、1 つ分は 3。B から右へ 1 つ分進んだ 11 が P" caption="B からさらに 1 つ分、3 だけ進む">
      <Note y={20}>AB ＝ 6 が 3 − 1 ＝ 2 つ分だから、1 つ分は 3</Note>
      <Base n={n} />
      <Cuts n={n} at={[2, 5, 8, 11]} />
      <Bar n={n} a={8} b={11} />
      <Hop n={n} a={2} b={11} s="3 つ分で 9" c={ACC} h={66} />
      <T p={[X(n, 9.5), n.y - 13]} s="1 つ分" c={HOT} size={13} />
      <P n={n} v={2} s="A(2)" />
      <P n={n} v={8} s="B(8)" />
      <P n={n} v={11} s="P(11)" c={HOT} bold />
    </Fig>
  );
}
function H10() {
  const n: Line = { ...N10, y: 130 };
  return (
    <Fig h={182} label="数直線の A(1) から P(10) までの 9 が 3 つ分なので、1 つ分は 3。P から左へ 1 つ分戻った 7 が B" caption="P から 1 つ分、3 だけ戻った所が B">
      <Note y={20}>AP ＝ 9 が 3 つ分だから、1 つ分は 3</Note>
      <Base n={n} />
      <Cuts n={n} at={[1, 4, 7, 10]} />
      <Bar n={n} a={7} b={10} />
      <Hop n={n} a={1} b={10} s="3 つ分で 9" c={ACC} h={66} />
      <T p={[X(n, 8.5), n.y - 13]} s="1 つ分" c={HOT} size={13} />
      <P n={n} v={1} s="A(1)" />
      <P n={n} v={10} s="P(10)" />
      <P n={n} v={7} s="B(7)" c={HOT} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_adv_number_line_01_5>>": S5,
  "<<HGS_adv_number_line_01_7>>": S7,
  "<<HGS_adv_number_line_01_10>>": S10,
  "<<HGH_adv_number_line_01_1>>": H1,
  "<<HGH_adv_number_line_01_2>>": H2,
  "<<HGH_adv_number_line_01_3>>": H3,
  "<<HGH_adv_number_line_01_4>>": H4,
  "<<HGH_adv_number_line_01_5>>": H5,
  "<<HGH_adv_number_line_01_6>>": H6,
  "<<HGH_adv_number_line_01_7>>": H7,
  "<<HGH_adv_number_line_01_8>>": H8,
  "<<HGH_adv_number_line_01_9>>": H9,
  "<<HGH_adv_number_line_01_10>>": H10,
};
