/** 高校・ベクトル 系列11「平面の上の点（共面条件）」：問題の図（HGS）とヒント3の図（HGH）。
 *  四面体 OABC は系列を通して同じ形（O が頂上、A が左、B が手前、C が右）。点の位置は問題の比と係数から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, HOT, INK, L, MUTED, T, Tick, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ar, HID, HOTFILL, TetBase, X, comb, floorView, gram, mid, off, tet } from "./high_vec_space";
import type { Tet } from "./high_vec_space";

/** OP = x a + y b + z c となる点。 */
const at = (t: Tet, x: number, y: number, z: number): Pt => comb([1 - x - y - z, t.o], [x, t.a], [y, t.b], [z, t.c]);
const T0 = tet();
const F0 = (x: number, y: number, z: number) => at(T0, x, y, z);

/** O から出る辺の上の点。比は O 側・頂点側の順。m がない点は、中点なら等しい長さの印を付ける。 */
type On = { t: number; n: string; m?: [string, string]; d?: Pt };
const LAB: Record<"a" | "b" | "c", { d: Pt; r: Pt }> = {
  a: { d: [-11, -2], r: [-10, -4] },
  b: { d: [12, 13], r: [-8, 3] },
  c: { d: [10, -5], r: [10, -4] },
};
function Pts({ t, a, b, c, hot, size = 13 }: { t: Tet; a?: On; b?: On; c?: On; hot?: "a"; size?: number }) {
  const list: ["a" | "b" | "c", On | undefined][] = [["a", a], ["b", b], ["c", c]];
  return (
    <g>
      {list.map(([k, v]) => {
        if (!v) return null;
        const p = mid(t.o, t[k], v.t);
        const { d, r } = LAB[k];
        const h = hot === k;
        return (
          <g key={k}>
            {v.m && <T p={off(mid(t.o, p), r[0], r[1])} s={v.m[0]} c={h ? HOT : ACC} size={h ? 15 : size} bold={h} />}
            {v.m && <T p={off(mid(p, t[k]), r[0], r[1])} s={v.m[1]} c={h ? HOT : ACC} size={h ? 15 : size} bold={h} />}
            {v.t === 1 / 2 && <Tick a={t.o} b={p} c={ACC} />}
            {v.t === 1 / 2 && <Tick a={p} b={t[k]} c={ACC} />}
            <Dot p={p} c={h ? HOT : INK} />
            <T p={off(p, (v.d ?? d)[0], (v.d ?? d)[1])} s={v.n} />
          </g>
        );
      })}
    </g>
  );
}
const Plane = ({ p, c = ACC, fill = FILL }: { p: Pt[]; c?: string; fill?: string }) => <polygon points={poly(...p)} fill={fill} stroke={c} strokeWidth="1.5" />;
/** 3 本の辺の上の点を通る平面の切り口。 */
const Cut = ({ t, k, c, fill }: { t: Tet; k: [number, number, number]; c?: string; fill?: string }) => (
  <Plane p={[mid(t.o, t.a, k[0]), mid(t.o, t.b, k[1]), mid(t.o, t.c, k[2])]} c={c} fill={fill} />
);
/** 右下の空きに置く、ベクトルの名前の約束。 */
const Names = () => <X p={[352, 226]} s="OA ＝ *a*、OB ＝ *b*、OC ＝ *c*" size={12} c={MUTED} anchor="end" />;
const Base = ({ children }: { children?: ReactNode }) => (
  <g>
    <TetBase t={T0} names="OABC" />
    <Names />
    {children}
  </g>
);
const NAMED = "四面体 OABC。OA は a、OB は b、OC は c。";

const L1: On = { t: 1 / 8, n: "L", m: ["1", "7"] };
const Mh: On = { t: 1 / 2, n: "M" };
const N4: On = { t: 4 / 7, n: "N", m: ["4", "3"] };
const L4: On = { t: 4 / 7, n: "L", m: ["4", "3"] };
const N1: On = { t: 1 / 8, n: "N", m: ["1", "7"] };
const Ghalf: On = { t: 1 / 2, n: "L" };
const G = F0(1 / 3, 1 / 3, 1 / 3);

/* ---------- step1：平面 ABC の上の点 ---------- */

const P1 = F0(1 / 8, 1 / 2, 3 / 8);
function S1() {
  return (
    <Fig h={262} label={`${NAMED}辺 OA を 1 対 7 に分ける点 L、辺 OB の中点 M、平面 ABC の上の点 P`} caption="平面 ABC の上の点 P。3 つの係数は？">
      <polygon points={poly(T0.a, T0.b, T0.c)} fill={FILL} />
      <Base>
        <Pts t={T0} a={L1} b={Mh} />
      </Base>
      <Dot p={P1} c={ACC} />
      <T p={off(P1, 12, 2)} s="P" />
    </Fig>
  );
}
function H1() {
  const k = F0(1 / 2, 1 / 2, 0);
  return (
    <Fig h={262} label="平面 ABC の中で、A から AB の向きに 2 分の 1、AC の向きに 8 分の 3 進むと P に着く。a の係数は残りの 8 分の 1 で、3 つの和は 1" caption="A から 2 つの向きに進む。係数の和は 1">
      <polygon points={poly(T0.a, T0.b, T0.c)} fill={FILL} />
      <Base>
        <Pts t={T0} a={L1} b={Mh} />
      </Base>
      <Ar a={T0.a} b={k} c={HOT} w={2.8} />
      <Ar a={k} b={P1} c={HOT} w={2.8} />
      <X p={[52, 204]} s="1/2 AB" c={HOT} size={13} />
      <X p={[150, 176]} s="3/8 AC" c={HOT} size={13} anchor="start" />
      <Dot p={P1} c={HOT} />
      <T p={off(P1, 12, 5)} s="P" />
      <X p={[354, 24]} s="1/8 ＋ 1/2 ＋ γ ＝ 1" c={HOT} size={13} anchor="end" />
      <X p={[354, 46]} s="γ ＝ 3/8" c={HOT} size={15} bold anchor="end" />
    </Fig>
  );
}

/* ---------- step2：平面 LMN の上の点 ---------- */

const P2 = F0(1 / 16, 1 / 8, 1 / 7);
function S2() {
  return (
    <Fig h={262} label={`${NAMED}辺 OA を 1 対 7 に分ける点 L、辺 OB の中点 M、辺 OC を 4 対 3 に分ける点 N を通る平面と、その上の点 P`} caption="平面 LMN の上の点 P。c の係数は？">
      <Base>
        <Cut t={T0} k={[1 / 8, 1 / 2, 4 / 7]} />
        <Pts t={T0} a={L1} b={Mh} c={N4} />
      </Base>
      <Dot p={P2} c={ACC} />
      <T p={off(P2, 11, 9)} s="P" />
    </Fig>
  );
}
function H2() {
  const l = F0(1 / 8, 0, 0), k = comb([3 / 4, l], [1 / 4, F0(0, 1 / 2, 0)]);
  return (
    <Fig h={262} label="平面 LMN の中で、L から LM の向きに 4 分の 1、LN の向きに 4 分の 1 進むと P に着く。L、M、N を基準にした係数は 2 分の 1、4 分の 1、4 分の 1 で、和が 1" caption="L、M、N を基準にすると、和が 1">
      <Base>
        <Cut t={T0} k={[1 / 8, 1 / 2, 4 / 7]} />
        <Pts t={T0} a={L1} b={Mh} c={N4} />
      </Base>
      <Ar a={l} b={k} c={HOT} w={2.8} s={7} />
      <Ar a={k} b={P2} c={HOT} w={2.8} s={7} />
      <Dot p={P2} c={HOT} />
      <T p={off(P2, 11, 10)} s="P" />
      <X p={[14, 26]} s="OP ＝ 1/2 OL" c={HOT} size={13} anchor="start" />
      <X p={[14, 45]} s="＋ 1/4 OM" c={HOT} size={13} anchor="start" />
      <X p={[14, 64]} s="＋ z ON" c={HOT} size={13} anchor="start" />
      <X p={[262, 26]} s="z ＝ 1/4" c={HOT} size={13} anchor="start" />
      <X p={[262, 47]} s="r ＝ 1/7" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step3・4：直線 OG と平面 LMN ---------- */

/** OG と、その途中の交点 K。 */
function OG({ k, c, w = 2.2 }: { k: number; c: string; w?: number }) {
  const K = F0(k / 3, k / 3, k / 3);
  return (
    <g>
      <Ar a={T0.o} b={G} c={INK} w={1.6} />
      <Ar a={T0.o} b={K} c={c} w={w} />
      <Dot p={K} c={c} />
      <Dot p={G} />
      <T p={off(K, 13, 8)} s="K" />
      <T p={off(G, 13, 5)} s="G" />
    </g>
  );
}
function S3() {
  return (
    <Fig h={262} label={`${NAMED}辺 OA を 4 対 3 に分ける点 L、辺 OB の中点 M、辺 OC を 4 対 3 に分ける点 N を通る平面が、O と三角形 ABC の重心 G を結ぶ直線と K で交わる`} caption="OK は OG の何倍？">
      <Base>
        <Cut t={T0} k={[4 / 7, 1 / 2, 4 / 7]} />
        <Pts t={T0} a={L4} b={Mh} c={N4} />
        <OG k={6 / 11} c={ACC} />
      </Base>
    </Fig>
  );
}
function H3() {
  return (
    <Fig h={262} label="O から G へ向かう直線の上で、平面 LMN に乗る点が K。OK は OG の 11 分の 6" caption="直線 OG の上で、平面 LMN に乗る 1 点">
      <Base>
        <Cut t={T0} k={[4 / 7, 1 / 2, 4 / 7]} c={HOT} fill={HOTFILL} />
        <Pts t={T0} a={L4} b={Mh} c={N4} />
        <OG k={6 / 11} c={HOT} w={3} />
      </Base>
      <X p={[222, 24]} s="OK ＝ k/3（*a*＋*b*＋*c*）" c={HOT} size={12} anchor="start" />
      <X p={[262, 46]} s="k ＝ 6/11" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function S4() {
  return (
    <Fig h={262} label={`${NAMED}辺 OA の上の点 L、辺 OB の中点 M、辺 OC を 4 対 3 に分ける点 N を通る平面が、直線 OG と K で交わる。OK は OG の 7 分の 3。L の位置はたずねている値`} caption="OL : LA は？">
      <Base>
        <Cut t={T0} k={[4 / 13, 1 / 2, 4 / 7]} />
        <Pts t={T0} a={{ t: 4 / 13, n: "L", m: ["?", "?"] }} b={Mh} c={N4} />
        <OG k={3 / 7} c={ACC} />
      </Base>
      <X p={[238, 30]} s="OK ＝ 3/7 OG" size={13} anchor="start" />
    </Fig>
  );
}
function H4() {
  return (
    <Fig h={262} label="K、M、N の 3 点で平面が決まり、その平面が辺 OA と出会う所が L。OL は OA の 13 分の 4 なので、OL 対 LA は 4 対 9" caption="K・M・N で平面が決まり、L も決まる">
      <Base>
        <Cut t={T0} k={[4 / 13, 1 / 2, 4 / 7]} />
        <OG k={3 / 7} c={ACC} />
        <Ar a={T0.o} b={F0(4 / 13, 0, 0)} c={HOT} w={3} />
        <Pts t={T0} a={{ t: 4 / 13, n: "L", m: ["4", "9"] }} b={Mh} c={N4} hot="a" />
      </Base>
      <X p={[238, 24]} s="OK ＝ 3/7 OG" size={13} anchor="start" />
      <X p={[238, 46]} s="OL ＝ 4/13 *a*" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step5・6：直線 LG と平面 AMN ---------- */

/** l：OL = l a、k：LK = k LG。 */
function LG({ l, k, c, hot = false }: { l: number; k: number; c: string; hot?: boolean }) {
  const p = F0(l, 0, 0), K = comb([1 - k, p], [k, G]);
  return (
    <g>
      <L a={p} b={G} c={hot ? HOT : INK} w={hot ? 2.4 : 1.6} />
      <Dot p={G} />
      <circle cx={K[0]} cy={K[1]} r="4" fill={c} />
      <T p={off(G, 13, 5)} s="G" />
      <T p={off(K, 13, 1)} s="K" />
    </g>
  );
}
const AMN = () => <Plane p={[T0.a, F0(0, 1 / 2, 0), F0(0, 0, 1 / 8)]} />;
function S5() {
  return (
    <Fig h={262} label={`${NAMED}辺 OA を 4 対 3 に分ける点 L と三角形 ABC の重心 G を結ぶ直線が、A と、OB の中点 M と、OC を 1 対 7 に分ける点 N を通る平面と、K で交わる`} caption="K を a、b、c で表すと？">
      <Base>
        <AMN />
        <Pts t={T0} a={L4} b={Mh} c={N1} />
        <LG l={4 / 7} k={9 / 65} c={ACC} />
      </Base>
    </Fig>
  );
}
/** 赤い折れ線は、平面 AMN の中を A から AM の s 倍、AN の t 倍と進む道。 */
function H5() {
  const s = 6 / 65, t = 24 / 65;
  const q = comb([1 - s, T0.a], [s, F0(0, 1 / 2, 0)]);
  const K = comb([1 - s - t, T0.a], [s, F0(0, 1 / 2, 0)], [t, F0(0, 0, 1 / 8)]);
  return (
    <Fig h={262} label="K へ行く 2 通りの道。L から G へまっすぐ進む道と、平面 AMN の中を A から AM の向き、AN の向きへ進む道。同じ K なので係数が等しく、a の係数は 13 分の 7" caption="直線の道と平面の道。着くのは同じ K">
      <Base>
        <AMN />
        <Ar a={T0.a} b={q} c={HOT} w={2.4} s={7} />
        <Ar a={q} b={K} c={HOT} w={2.4} s={7} />
        <Pts t={T0} a={L4} b={Mh} c={N1} />
        <LG l={4 / 7} k={9 / 65} c={HOT} hot />
      </Base>
      <X p={[238, 26]} s="LK : KG ＝ 9 : 56" c={HOT} size={13} anchor="start" />
      <X p={[238, 47]} s="α ＝ 7/13" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function S6() {
  return (
    <Fig h={262} label={`${NAMED}辺 OA の中点 L と三角形 ABC の重心 G を結ぶ直線が、A と、OB の中点 M と、OC を 1 対 7 に分ける点 N を通る平面と、K で交わる`} caption="K の b の係数は？">
      <Base>
        <AMN />
        <Pts t={T0} a={Ghalf} b={Mh} c={N1} />
        <LG l={1 / 2} k={3 / 19} c={ACC} />
      </Base>
    </Fig>
  );
}
function H6() {
  const l = F0(4 / 7, 0, 0);
  return (
    <Fig h={262} label="前の問題から動いたのは L だけ。平面 AMN は同じなので、直線 LG との交点 K が動く。LK 対 KG は 3 対 16、b の係数は 19 分の 1" caption="動いたのは L だけ。平面 AMN は同じ">
      <Base>
        <AMN />
        <L a={l} b={G} c={MUTED} dash={HID} w={1.2} />
        <Dot p={l} c={MUTED} />
        <T p={off(l, -30, 5)} s="前の L" size={12} c={MUTED} />
        <Pts t={T0} a={Ghalf} b={Mh} c={N1} />
        <LG l={1 / 2} k={3 / 19} c={HOT} hot />
      </Base>
      <X p={[222, 26]} s="LK : KG ＝ 3 : 16" c={HOT} size={13} anchor="start" />
      <X p={[222, 47]} s="*b* の係数 1/19" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step7：平面 LMN と平面 ABC の交線 ---------- */

const T7 = tet(0.84, 0, 6);
const M8: On = { t: 1 / 8, n: "M", d: [11, -5] };
const Nh: On = { t: 1 / 2, n: "N" };
function S7() {
  return (
    <Fig h={232} label={`${NAMED}辺 OA を 4 対 3 に分ける点 L、辺 OB を 1 対 7 に分ける点 M、辺 OC の中点 N を通る平面 LMN と、平面 ABC`} caption="平面 LMN と平面 ABC は、どこで交わる？">
      <polygon points={poly(T7.a, T7.b, T7.c)} fill={FILL} />
      <TetBase t={T7} names="OAB " />
      <T p={off(T7.c, 5, 18)} s="C" />
      <X p={[226, 196]} s="OM : MB ＝ 1 : 7" size={13} c={ACC} anchor="start" />
      <Cut t={T7} k={[4 / 7, 1 / 8, 1 / 2]} />
      <Pts t={T7} a={L4} b={M8} c={Nh} />
    </Fig>
  );
}
function H7() {
  const p = at(T7, 0, -1 / 6, 7 / 6);
  const m = at(T7, 0, 1 / 8, 0);
  /* 直線 LM と直線 AB の交点（28/25 a − 3/25 b）。これも両方の平面に乗る。 */
  const r = at(T7, 28 / 25, -3 / 25, 0);
  const l = at(T7, 4 / 7, 0, 0);
  return (
    <Fig h={232} label="直線 MN をのばすと、直線 BC を C の側へのばした所の点 P で出会う。P は平面 LMN にも平面 ABC にも乗る。直線 LM と直線 AB の交点と P を結ぶ直線が、2 つの平面の交線" caption="α ＝ 0 の点は、直線 BC と MN の出会う所">
      <polygon points={poly(T7.a, T7.b, T7.c)} fill={FILL} />
      <TetBase t={T7} names="OAB " />
      <T p={off(T7.c, 5, 18)} s="C" />
      <X p={[226, 196]} s="OM : MB ＝ 1 : 7" size={13} c={ACC} anchor="start" />
      <Cut t={T7} k={[4 / 7, 1 / 8, 1 / 2]} />
      <L a={l} b={r} c={MUTED} dash={HID} w={1.1} />
      <L a={T7.a} b={r} c={MUTED} dash={HID} w={1.1} />
      <L a={r} b={p} c={INK} w={1.6} dash="7 3" />
      <L a={m} b={p} c={HOT} w={2.2} />
      <L a={T7.b} b={p} c={HOT} w={2.2} />
      <Pts t={T7} a={L4} b={M8} c={Nh} />
      <Dot p={p} c={HOT} />
      <T p={off(p, 12, 5)} s="P" />
      <T p={off(mid(r, p, 0.66), 0, -6)} s="交線" size={12} />
      <X p={[354, 26]} s="OP ＝ −1/6 *b* ＋ 7/6 *c*" c={HOT} size={12} bold anchor="end" />
      <X p={[250, 174]} s="β ＝ −1/6" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step8：|a|=3, |b|=5, |c|=2, a·b=6, b·c=4, c·a=3 の実際の形 ---------- */

const R8 = gram(9, 25, 4, 6, 4, 3);
const f8 = floorView(R8, 75, 10, -1, [186, 32], 59);
const T8: Tet = { o: f8([0, 0, 0]), a: f8(R8.a), b: f8(R8.b), c: f8(R8.c) };
const at8 = (x: number, y: number, z: number) => at(T8, x, y, z);
function Base8({ vec = true }: { vec?: boolean }) {
  return (
    <g>
      <polygon points={poly(T8.a, T8.b, T8.c)} fill={FILL} />
      <TetBase t={T8} names="OABC" vec={vec ? "abc" : undefined} at={0.42} />
      {[["|*a*| ＝ 3", "*a*・*b* ＝ 6"], ["|*b*| ＝ 5", "*b*・*c* ＝ 4"], ["|*c*| ＝ 2", "*c*・*a* ＝ 3"]].map(([p, q], i) => (
        <g key={p}>
          <X p={[232, 28 + 18 * i]} s={p} size={12} anchor="start" />
          <X p={[290, 28 + 18 * i]} s={q} size={12} anchor="start" />
        </g>
      ))}
    </g>
  );
}
function S8() {
  const d = at8(0, 1 / 2, 1 / 2), p = at8(1 / 2, 1 / 4, 1 / 4);
  return (
    <Fig h={242} label="四面体 OABC。a の長さは 3、b の長さは 5、c の長さは 2、a と b の内積は 6、b と c の内積は 4、c と a の内積は 3。辺 BC の中点 D と A を結ぶ線分の中点が P" caption="OP と a の内積は？">
      <Base8 />
      <L a={T8.a} b={d} c={INK} w={1.4} />
      <Ar a={T8.o} b={p} c={ACC} w={2.2} />
      <Dot p={d} />
      <Dot p={p} c={ACC} />
      <T p={off(d, 12, 8)} s="D" />
      <T p={off(p, -4, 17)} s="P" />
    </Fig>
  );
}
function H8() {
  const d = at8(0, 1 / 2, 1 / 2), p = at8(1 / 2, 1 / 4, 1 / 4);
  const u = at8(1 / 2, 0, 0), v = at8(1 / 2, 1 / 4, 0);
  return (
    <Fig h={242} label="O から P へ、a の向きに 2 分の 1、b の向きに 4 分の 1、c の向きに 4 分の 1 とつなぐ赤い道。OP と a の内積は 4 分の 27" caption="O から a、b、c の向きに進んで P へ">
      <Base8 vec={false} />
      <L a={T8.a} b={d} c={INK} w={1.4} />
      <Ar a={T8.o} b={p} c={INK} w={1.6} />
      <Ar a={T8.o} b={u} c={HOT} w={2.8} />
      <Ar a={u} b={v} c={HOT} w={2.8} />
      <Ar a={v} b={p} c={HOT} w={2.8} s={7} />
      <Dot p={d} />
      <Dot p={p} />
      <T p={off(d, 12, 8)} s="D" />
      <T p={off(p, -2, 17)} s="P" />
      <X p={off(mid(T8.o, u), -24, -2)} s="1/2 *a*" c={HOT} size={13} />
      <X p={[238, 102]} s="OP ＝ 1/2 *a*" c={HOT} size={13} anchor="start" />
      <X p={[238, 121]} s="＋1/4 *b*＋1/4 *c*" c={HOT} size={13} anchor="start" />
      <X p={[238, 150]} s="OP・*a* ＝ 27/4" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step9：γ を動かすと、P は c に平行な直線の上を動く ---------- */

function H9() {
  const f = (g: number) => F0(1 / 2, 1 / 5, g);
  return (
    <Fig h={262} label="2 分の 1 a たす 5 分の 1 b の点から、P は c に平行な直線の上を動く。平面 ABC に乗るのは、γ が 10 分の 3 の 1 回だけ" caption="平面 ABC を通り抜けるのは、1 回だけ">
      <polygon points={poly(T0.a, T0.b, T0.c)} fill={FILL} />
      <Base />
      <Ar a={T0.o} b={F0(1 / 2, 0, 0)} c={ACC} w={1.8} />
      <Ar a={F0(1 / 2, 0, 0)} b={f(0)} c={ACC} w={1.8} s={7} />
      <L a={f(0)} b={f(0.3)} c={HOT} w={2.4} />
      <Ar a={f(0.3)} b={f(0.62)} c={HOT} w={2.4} dash="6 3" />
      <Dot p={f(0)} c={ACC} />
      <circle cx={f(0.3)[0]} cy={f(0.3)[1]} r="5" fill={HOT} />
      <X p={[62, 74]} s="1/2 *a*" c={ACC} size={13} />
      <X p={[127, 105]} s="1/5 *b*" c={ACC} size={13} />
      <X p={off(f(0), 11, 1)} s="γ＝0" size={12} anchor="start" />
      <X p={[204, 178]} s="γ" c={HOT} size={14} anchor="start" bold />
      <X p={[222, 30]} s="平面に乗るのは" c={HOT} size={13} anchor="start" />
      <X p={[222, 51]} s="γ ＝ 3/10 だけ" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step10：直線 LM と平面 ABC ---------- */

const T10 = tet(0.6, 144, 54);
function S10() {
  return (
    <Fig h={262} label={`${NAMED}辺 OA を 4 対 3 に分ける点 L と、辺 OB の中点 M を通る直線 LM`} caption="直線 LM は、平面 ABC とどこで出会う？">
      <polygon points={poly(T0.a, T0.b, T0.c)} fill={FILL} />
      <Base>
        <L a={comb([1.7, F0(4 / 7, 0, 0)], [-0.7, F0(0, 1 / 2, 0)])} b={comb([-0.7, F0(4 / 7, 0, 0)], [1.7, F0(0, 1 / 2, 0)])} c={ACC} w={2} />
        <Pts t={T0} a={{ ...L4, n: "" }} b={{ ...Mh, n: "" }} />
      </Base>
      <T p={off(F0(4 / 7, 0, 0), -3, -11)} s="L" />
      <T p={off(F0(0, 1 / 2, 0), -13, 9)} s="M" />
    </Fig>
  );
}
function H10() {
  const t = T10;
  const l = at(t, 4 / 7, 0, 0), m = at(t, 0, 1 / 2, 0), p = at(t, 4, -3, 0);
  return (
    <Fig h={222} label="直線 LM を L の側へのばすと、LM の 6 倍進んだ所の点 P で、直線 BA をのばした線と出会う。P は平面 ABC の上にあり、OP は 4a ひく 3b" caption="LM の 6 倍、M と反対の側まで進む">
      <polygon points={poly(t.a, t.b, t.c)} fill={FILL} />
      <L a={t.a} b={p} c={INK} dash={HID} w={1.3} />
      <TetBase t={t} names="O  C" />
      <L a={m} b={p} c={HOT} w={2.6} />
      <Ar a={l} b={m} c={INK} w={2.4} s={7} />
      <Dot p={l} />
      <Dot p={m} />
      <Dot p={p} c={HOT} />
      <T p={off(t.a, -1, 18)} s="A" />
      <T p={off(t.b, 0, 17)} s="B" />
      <T p={off(l, 2, -9)} s="L" />
      <T p={off(m, 11, 0)} s="M" />
      <T p={off(p, 2, -9)} s="P" />
      <X p={[78, 50]} s="k ＝ −6" c={HOT} size={15} bold anchor="start" />
      <X p={[18, 146]} s="OP ＝ 4*a* − 3*b*" c={HOT} size={13} anchor="start" />
      <X p={[18, 165]} s="係数の和は 1" c={HOT} size={13} anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_coplanar_01_1>>": S1,
  "<<HGS_math3_vec_coplanar_01_2>>": S2,
  "<<HGS_math3_vec_coplanar_01_3>>": S3,
  "<<HGS_math3_vec_coplanar_01_4>>": S4,
  "<<HGS_math3_vec_coplanar_01_5>>": S5,
  "<<HGS_math3_vec_coplanar_01_6>>": S6,
  "<<HGS_math3_vec_coplanar_01_7>>": S7,
  "<<HGS_math3_vec_coplanar_01_8>>": S8,
  "<<HGS_math3_vec_coplanar_01_10>>": S10,
  "<<HGH_math3_vec_coplanar_01_1>>": H1,
  "<<HGH_math3_vec_coplanar_01_2>>": H2,
  "<<HGH_math3_vec_coplanar_01_3>>": H3,
  "<<HGH_math3_vec_coplanar_01_4>>": H4,
  "<<HGH_math3_vec_coplanar_01_5>>": H5,
  "<<HGH_math3_vec_coplanar_01_6>>": H6,
  "<<HGH_math3_vec_coplanar_01_7>>": H7,
  "<<HGH_math3_vec_coplanar_01_8>>": H8,
  "<<HGH_math3_vec_coplanar_01_9>>": H9,
  "<<HGH_math3_vec_coplanar_01_10>>": H10,
};
