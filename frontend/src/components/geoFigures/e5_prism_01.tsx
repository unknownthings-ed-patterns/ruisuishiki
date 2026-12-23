/**
 * 小学5年「角柱と円柱」：ヒント3の図 <<EGH_e5_prism_01_n>>。
 * 問題の図（figuresElementary5Area.tsx）と同じ形・同じ置き方。見えない辺は点線。
 * 切り開いた長方形の横は、円周（直径×3.14）・底面のまわりの長さから計算する。
 */

import type { ReactElement } from "react";
import { ACC, Dot, Fig, FILL, HOT, INK, L, MUTED, Sq, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { BLUF, Go, HOTF, Shape, Span, at } from "./e5_parallelogram_01";

const DASH = "5 4";

/** 立てて置いた正 n 角柱。面・辺・ちょう点を色で分けられる。 */
function Upright({ n, o, rx, ry, h, a0, top = INK, side = INK, bottom = INK, w = 1.8, base = FILL, dots = false }: { n: number; o: Pt; rx: number; ry: number; h: number; a0: number; top?: string; side?: string; bottom?: string; w?: number; base?: string; dots?: boolean }) {
  const ks = Array.from({ length: n }, (_, k) => k);
  const ang = (k: number) => ((a0 + (360 * k) / n) * Math.PI) / 180;
  const up = ks.map((k): Pt => [o[0] + rx * Math.cos(ang(k)), o[1] - ry * Math.sin(ang(k))]);
  const dn = up.map((p): Pt => [p[0], p[1] + h]);
  const next = (k: number) => (k + 1) % n;
  /** 辺 k（k 番目と次の点の間）が手前にあるか。 */
  const front = (k: number) => Math.sin(ang(k + 0.5)) < 0;
  return (
    <g>
      <Shape p={dn} fill={base} c="none" />
      <Shape p={up} fill={base} c="none" />
      {ks.map((k) => (
        <L key={`b${k}`} a={dn[k]} b={dn[next(k)]} c={bottom} w={front(k) ? w : w * 0.8} dash={front(k) ? undefined : DASH} />
      ))}
      {ks.map((k) => {
        const seen = front(k) || front((k + n - 1) % n);
        return <L key={`s${k}`} a={up[k]} b={dn[k]} c={side} w={seen ? w : w * 0.8} dash={seen ? undefined : DASH} />;
      })}
      {ks.map((k) => (
        <L key={`t${k}`} a={up[k]} b={up[next(k)]} c={top} w={w} />
      ))}
      {dots && [...up, ...dn].map((p, i) => <Dot key={i} p={p} c={HOT} />)}
    </g>
  );
}

function H1() {
  const a: Pt = [14, 60], b: Pt = [136, 50], c: Pt = [86, 90];
  const h = 104;
  const dn = (p: Pt): Pt => [p[0], p[1] + h];
  const w = 48, t = 82;
  const q = at(204, 66, 1);
  const tri = (w * Math.sqrt(3)) / 2;
  const n: [Pt, string, boolean][] = [
    [[50, 134], "1", false],
    [[111, 130], "2", false],
    [[79, 72], "4", false],
    [q(w * 0.5, t / 2 + 6), "1", false],
    [q(w * 1.5, t / 2 + 6), "2", false],
    [q(w * 2.5, t / 2 + 6), "3", true],
    [q(w * 1.5, -9), "4", false],
    [q(w * 1.5, t + 20), "5", true],
  ];
  return (
    <Fig h={222} capSize={14} label="左は立てて置いた三角柱。見えない辺は点線。右は、面を全部広げた図。長方形が3つと三角形が2つ。左の図で見えない、後ろの長方形と下の三角形が赤い。面は全部で5つ" caption="3は後ろ、5は下。面は全部で5つ">
      <Shape p={[a, c, dn(c), dn(a)]} fill={FILL} />
      <Shape p={[c, b, dn(b), dn(c)]} fill={FILL} />
      <Shape p={[a, b, c]} fill={BLUF} />
      <L a={dn(a)} b={dn(b)} c={HOT} dash={DASH} />
      <Go x={155} y={112} s={26} />
      <Shape p={[q(0, 0), q(w, 0), q(w, t), q(0, t)]} fill={FILL} />
      <Shape p={[q(w, 0), q(2 * w, 0), q(2 * w, t), q(w, t)]} fill={FILL} />
      <Shape p={[q(w, 0), q(2 * w, 0), q(1.5 * w, -tri)]} fill={BLUF} />
      <Shape p={[q(2 * w, 0), q(3 * w, 0), q(3 * w, t), q(2 * w, t)]} fill={HOTF} c={HOT} w={2.2} />
      <Shape p={[q(w, t), q(2 * w, t), q(1.5 * w, t + tri)]} fill={HOTF} c={HOT} w={2.2} />
      {n.map(([p, s, hot], i) => (
        <T key={i} p={p} s={s} c={hot ? HOT : INK} size={17} bold={hot} />
      ))}
    </Fig>
  );
}

function H2() {
  return (
    <Fig h={208} capSize={14} label="五角柱。見えない辺は点線。赤い点がちょう点で、上の底面に5つ、下の底面に5つ、全部で10" caption="ちょう点は、上に5つと下に5つ">
      <Upright n={5} o={[150, 48]} rx={76} ry={32} h={96} a0={100} dots />
      <T p={[242, 53]} s="上の底面に5つ" c={HOT} anchor="start" />
      <T p={[242, 149]} s="下の底面に5つ" c={HOT} anchor="start" />
      <T p={[242, 104]} s="5×2=10" c={HOT} size={18} bold anchor="start" />
    </Fig>
  );
}

function H3() {
  return (
    <Fig h={216} capSize={14} label="六角柱。見えない辺は点線。上の底面のまわりの辺6本が赤、たての辺が6本、下の底面のまわりの辺6本が青" caption="6本の組が3つで、6×3=18">
      <Upright n={6} o={[142, 48]} rx={80} ry={33} h={100} a0={14} top={HOT} bottom={ACC} w={2.6} />
      <T p={[238, 46]} s="上のまわり6本" c={HOT} anchor="start" bold />
      <T p={[238, 104]} s="たて6本" anchor="start" bold />
      <T p={[238, 162]} s="下のまわり6本" c={ACC} anchor="start" bold />
    </Fig>
  );
}

function H4() {
  const u = 19;
  const deg = (20 * Math.PI) / 180;
  const o: Pt = [48, 156];
  const v: Pt = [12 * u * Math.cos(deg), -12 * u * Math.sin(deg)];
  const mv = (p: Pt): Pt => [p[0] + v[0], p[1] + v[1]];
  const r: Pt = [o[0] + 4 * u, o[1]], t: Pt = [o[0], o[1] - 3 * u];
  return (
    <Fig h={224} capSize={14} label="横にたおして置いた三角柱。見えない辺は点線。手前とおくの、3センチメートル、4センチメートル、5センチメートルの直角三角形が赤い底面。その間をつなぐ12センチメートルの辺が高さ" caption="赤い2つが底面。その間が高さ">
      <Shape p={[t, r, mv(r), mv(t)]} fill={FILL} c="none" />
      <Shape p={[mv(o), mv(r), mv(t)]} fill={HOTF} c="none" />
      <L a={o} b={mv(o)} c={MUTED} dash={DASH} />
      <L a={mv(o)} b={mv(r)} c={HOT} dash={DASH} />
      <L a={mv(o)} b={mv(t)} c={HOT} dash={DASH} />
      <L a={t} b={mv(t)} />
      <L a={mv(t)} b={mv(r)} c={HOT} w={2.2} />
      <Shape p={[o, r, t]} fill={HOTF} c={HOT} w={2.2} />
      <L a={r} b={mv(r)} c={HOT} w={4} />
      <Sq v={o} p={r} q={t} />
      <T p={[o[0] - 7, o[1] - 1.5 * u + 5]} s="3cm" anchor="end" />
      <T p={[o[0] + 2 * u, o[1] + 18]} s="4cm" />
      <T p={[o[0] + 2 * u + 6, o[1] - 1.5 * u - 6]} s="5cm" size={13} anchor="start" />
      <T p={[o[0] + 2 * u, o[1] + 38]} s="底面" c={HOT} bold />
      <T p={[mv(t)[0] + 36, mv(t)[1] + 8]} s="底面" c={HOT} bold />
      <T p={[(r[0] + mv(r)[0]) / 2 + 8, (r[1] + mv(r)[1]) / 2 + 22]} s="高さ12cm" c={HOT} size={17} bold anchor="start" />
    </Fig>
  );
}

function H5() {
  return (
    <Fig h={220} capSize={14} label="八角柱。見えない辺は点線。辺24本を3組に分けると、上の底面のまわりが赤で8本、たてが8本、下の底面のまわりが青で8本" caption="3組に分けると、24÷3=8">
      <Upright n={8} o={[142, 48]} rx={84} ry={34} h={100} a0={14} top={HOT} bottom={ACC} w={2.6} />
      <T p={[240, 46]} s="上のまわり8本" c={HOT} anchor="start" bold />
      <T p={[240, 104]} s="たて8本" anchor="start" bold />
      <T p={[240, 162]} s="下のまわり8本" c={ACC} anchor="start" bold />
    </Fig>
  );
}

/** 円柱（直径 d・高さ h、左はし x・上の円の中心の高さ y）。下の円のまわりを赤くする。 */
function Can({ x, y, u, d, h, cut = false }: { x: number; y: number; u: number; d: number; h: number; cut?: boolean }) {
  const rx = (d * u) / 2, ry = rx * 0.27, H = h * u;
  return (
    <g>
      <path d={`M ${x} ${y} v ${H} a ${rx} ${ry} 0 0 0 ${2 * rx} 0 v ${-H}`} fill={FILL} stroke={INK} strokeWidth="1.8" />
      <ellipse cx={x + rx} cy={y} rx={rx} ry={ry} fill={BLUF} stroke={INK} strokeWidth="1.8" />
      <path d={`M ${x} ${y + H} a ${rx} ${ry} 0 0 1 ${2 * rx} 0`} fill="none" stroke={HOT} strokeWidth="2" strokeDasharray={DASH} />
      <path d={`M ${x} ${y + H} a ${rx} ${ry} 0 0 0 ${2 * rx} 0`} fill="none" stroke={HOT} strokeWidth="4" />
      {cut && <L a={[x + rx, y + ry]} b={[x + rx, y + ry + H]} c={INK} dash="6 4" />}
    </g>
  );
}
/** 切り開いた側面。下の辺を赤くする。 */
function Sheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <Shape p={[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]} fill={FILL} />
      <L a={[x, y + h]} b={[x + w, y + h]} c={HOT} w={4} />
    </g>
  );
}

function H6() {
  const u = 11, y = 46, h = 96 / 17;
  const w = 6 * 3.14 * u;
  return (
    <Fig h={172} capSize={14} label="左は底面の直径が6センチメートルの円柱。底面のまわりが赤い。右は切り開いた側面の長方形。横の辺が赤く、底面のまわりと同じ18.84センチメートル" caption="赤い横の辺は、底面のまわりだったところ">
      <Can x={14} y={y} u={u} d={6} h={h} cut />
      <Span a={[14, y - 16]} b={[14 + 6 * u, y - 16]} />
      <T p={[14 + 3 * u, y - 23]} s="6cm" />
      <T p={[14 + 3 * u, y + h * u + 27]} s="まわり" c={HOT} />
      <Go x={94} y={y + 34} s={26} />
      <Sheet x={136} y={y} w={w} h={h * u} />
      <T p={[136 + w / 2, y + 36]} s="側面" />
      <T p={[136 + w / 2, y + h * u + 21]} s="6×3.14=18.84cm" c={HOT} size={16} bold />
    </Fig>
  );
}

function H7() {
  const u = 6.4, y = 40, h = 10;
  const w = 31.4 * u;
  return (
    <Fig h={162} capSize={14} label="左は、横の長さが31.4センチメートルの長方形。横の辺が赤い。右は、まるめてもどした円柱。赤い底面のまわりが31.4センチメートルで、直径は10センチメートル" caption="まるめると、横の辺は底面のまわり">
      <Sheet x={14} y={y} w={w} h={h * u} />
      <T p={[14 + w / 2, y + 37]} s="側面" />
      <T p={[14 + w / 2, y + h * u + 21]} s="31.4cm" c={HOT} />
      <Go x={229} y={y + 32} s={26} />
      <Can x={272} y={y} u={u} d={10} h={h} />
      <Span a={[272, y - 14]} b={[272 + 10 * u, y - 14]} c={HOT} />
      <T p={[272 + 5 * u, y - 21]} s="10cm" c={HOT} size={16} bold />
      <T p={[272 + 5 * u, y + h * u + 28]} s="31.4cm" c={HOT} />
    </Fig>
  );
}

function H8() {
  const u = 14.5, h = 8 * u, y = 46;
  const P: Pt = [28, y + 2], Qp: Pt = [28 + 4 * u, y - 6], R: Pt = [28 + 1.9 * u, y + 22];
  const dn = (p: Pt): Pt => [p[0], p[1] + h];
  const q = at(154, y + 6, u);
  return (
    <Fig h={226} capSize={14} label="左は、底面が3センチメートル、4センチメートル、5センチメートルの三角形で、高さ8センチメートルの三角柱。下の底面のまわりが赤い。右は、広げた側面。横が3、4、5センチメートルの長方形がつながり、横12センチメートル、たて8センチメートルの長方形になる。面積は96平方センチメートル" caption="横は底面のまわり。8×12=96">
      <Shape p={[P, R, dn(R), dn(P)]} fill={FILL} />
      <Shape p={[R, Qp, dn(Qp), dn(R)]} fill={FILL} />
      <Shape p={[P, Qp, R]} fill={BLUF} />
      <L a={dn(P)} b={dn(Qp)} c={HOT} w={2} dash={DASH} />
      <L a={dn(P)} b={dn(R)} c={HOT} w={4} />
      <L a={dn(R)} b={dn(Qp)} c={HOT} w={4} />
      <T p={[57, y - 12]} s="4cm" size={13} />
      <T p={[31, y + h + 30]} s="3cm" size={13} />
      <T p={[80, y + h + 30]} s="5cm" size={13} />
      <Go x={98} y={y + 74} s={24} />
      {[[0, 3], [3, 4], [7, 5]].map(([s, w]) => (
        <g key={s}>
          <Shape p={[q(s, 0), q(s + w, 0), q(s + w, 8), q(s, 8)]} fill={FILL} />
          <T p={q(s + w / 2, 4.3)} s={String(w * 8)} size={16} bold />
          <T p={[q(s + w / 2, 0)[0], q(0, 8)[1] + 19]} s={`${w}cm`} c={HOT} />
        </g>
      ))}
      <L a={q(0, 8)} b={q(12, 8)} c={HOT} w={4} />
      <T p={[q(0, 0)[0] - 5, q(0, 2.2)[1] + 5]} s="8cm" anchor="end" />
      <Span a={[q(0, 0)[0], y - 6]} b={[q(12, 0)[0], y - 6]} c={HOT} />
      <T p={[q(6, 0)[0], y - 15]} s="3+4+5=12cm" c={HOT} size={16} bold />
    </Fig>
  );
}

function H9() {
  return (
    <Fig h={220} capSize={14} label="十角柱。見えない辺は点線。2つの底面が赤く、まわりの側面は10。赤い点がちょう点で、上に10、下に10、全部で20" caption="側面が10なので、底面は十角形">
      <Upright n={10} o={[120, 48]} rx={94} ry={34} h={100} a0={8} base={HOTF} dots />
      <T p={[232, 53]} s="底面は2つ" anchor="start" />
      <T p={[232, 92]} s="側面は12-2=10" anchor="start" />
      <T p={[232, 131]} s="ちょう点は" c={HOT} anchor="start" />
      <T p={[232, 153]} s="10×2=20" c={HOT} size={17} bold anchor="start" />
    </Fig>
  );
}

function H10() {
  const u = 6.5, y = 44, h = 7;
  const w = 31.4 * u, x = 151;
  return (
    <Fig h={150} capSize={14} label="左は底面の直径が10センチメートル、高さが7センチメートルのかん。底面のまわりが赤い。右は、はがして広げた紙。横は底面のまわりと同じ31.4センチメートル、たては7センチメートルで、面積は219.8平方センチメートル" caption="横は底面のまわり、たては高さ">
      <Can x={36} y={y} u={u} d={10} h={h} cut />
      <Span a={[36, y - 17]} b={[36 + 10 * u, y - 17]} />
      <T p={[36 + 5 * u, y - 24]} s="10cm" />
      <T p={[31, y + 28]} s="7cm" size={13} anchor="end" />
      <Go x={108} y={y + 37} s={22} />
      <Sheet x={x} y={y} w={w} h={h * u} />
      <T p={[x - 4, y + 17]} s="7cm" size={13} anchor="end" />
      <T p={[x + w / 2, y + 29]} s="219.8cm²" c={HOT} size={18} bold />
      <T p={[x + w / 2, y + h * u + 21]} s="10×3.14=31.4cm" c={HOT} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_prism_01_1>>": H1,
  "<<EGH_e5_prism_01_2>>": H2,
  "<<EGH_e5_prism_01_3>>": H3,
  "<<EGH_e5_prism_01_4>>": H4,
  "<<EGH_e5_prism_01_5>>": H5,
  "<<EGH_e5_prism_01_6>>": H6,
  "<<EGH_e5_prism_01_7>>": H7,
  "<<EGH_e5_prism_01_8>>": H8,
  "<<EGH_e5_prism_01_9>>": H9,
  "<<EGH_e5_prism_01_10>>": H10,
};
