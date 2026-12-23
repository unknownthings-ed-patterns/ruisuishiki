/** 高校・ベクトル 系列13「空間の直線と平面」：問題の図（HGS）とヒント3の図（HGH）。
 *  座標軸は x が手前左、y が右、z が上（系列を通して同じ見る向き）。どの点も問題の座標を同じ式で落とす。 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ar, Ax3, HID, HOTFILL, Sq3, X, add3, mid, off, view } from "./high_vec_space";
import type { V3 } from "./high_vec_space";

type View = ReturnType<typeof view>;
const on = (pr: View) => (v: V3) => pr(v[0], v[1], v[2]);

/* ---------- step1〜5：点 K(−1, −3, 3) を通る直線 ---------- */

const K: V3 = [-1, -3, 3];
const D: V3 = [3, 2, 6];
/** 直線 ℓ 上の、t の点。 */
const at = (t: number, d: V3 = D): V3 => add3(K, d, t);

function Line({ pr, from, to, d = D, name = "ℓ" }: { pr: View; from: number; to: number; d?: V3; name?: string }) {
  const f = on(pr);
  const e = f(at(to, d));
  return (
    <g>
      <L a={f(at(from, d))} b={e} w={1.5} />
      <T p={off(e, 9, 3)} s={name} it />
    </g>
  );
}
/** 座標平面の一部。 */
const Patch = ({ pr, p }: { pr: View; p: V3[] }) => <polygon points={poly(...p.map(on(pr)))} fill={FILL} stroke={MUTED} strokeWidth="1" />;
const XY: V3[] = [[-3, -6.5, 0], [2, -6.5, 0], [2, 3, 0], [-3, 3, 0]];
const YZ: V3[] = [[0, -6.8, 0], [0, 2.4, 0], [0, 2.4, 5.9], [0, -6.8, 5.9]];

const V1 = view([208, 172], 27);
const f1 = on(V1);
function Scene1() {
  const p = f1(at(-0.5)), k = f1(K);
  return (
    <g>
      <Patch pr={V1} p={XY} />
      <Ax3 pr={V1} x={[-3, 3]} y={[-6.5, 4]} z={[0, 3.8]} o={[13, 14]} />
      <Line pr={V1} from={-0.5} to={0.68} />
      <L a={f1(at(-0.86))} b={p} dash={HID} w={1.5} />
      <Ar a={k} b={f1(at(0.5))} c={ACC} w={2.4} />
      <Dot p={k} />
      <T p={off(k, -9, 0)} s="K（−1, −3, 3）" size={13} anchor="end" />
      <T p={[22, 194]} s="xy 平面" size={12} c={MUTED} anchor="start" />
    </g>
  );
}
function S1() {
  const p = f1(at(-0.5));
  return (
    <Fig h={252} label="点 K（−1, −3, 3）を通り、ベクトル d（3, 2, 6）に平行な直線 ℓ が、xy 平面を 1 点 P で突き抜けている" caption="ℓ が xy 平面を突き抜ける点 P は？">
      <Scene1 />
      <X p={off(f1(at(0.3)), 12, 6)} s="*d* ＝（3, 2, 6）の向き" size={13} c={ACC} anchor="start" />
      <circle cx={p[0]} cy={p[1]} r="5" fill="none" stroke={ACC} strokeWidth="2" />
      <T p={off(p, -14, 10)} s="P" />
    </Fig>
  );
}
function H1() {
  const p = f1(at(-0.5)), k = f1(K), g = V1(-1, -3, 0);
  return (
    <Fig h={252} label="K から d の マイナス 2 分の 1 倍だけ進むと、高さが 3 から 0 になって xy 平面に着く。その点 P の x 座標は マイナス 2 分の 5" caption="高さ 3 を 0 にする t は、−1/2">
      <Scene1 />
      <L a={k} b={g} c={HOT} dash={HID} w={1.6} />
      <Ar a={k} b={p} c={HOT} w={3} />
      <Dot p={p} c={HOT} />
      <T p={off(mid(k, g), 11, 2)} s="3" c={HOT} size={15} bold />
      <X p={off(mid(k, p), -12, 5)} s="−1/2 *d*" c={HOT} size={13} anchor="end" />
      <X p={off(f1(at(0.4)), 12, 4)} s="*d* ＝（3, 2, 6）" size={13} c={ACC} anchor="start" />
      <T p={off(p, -9, 3)} s="P" />
      <X p={[14, 24]} s="z ＝ 3 ＋ 6t ＝ 0" c={HOT} size={13} anchor="start" />
      <X p={[14, 230]} s="P の x ＝ −5/2" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

const V2 = view([200, 206], 26);
const f2 = on(V2);
function Scene2({ h = false }: { h?: boolean }) {
  const k = f2(K);
  return (
    <g>
      <Patch pr={V2} p={YZ} />
      <Ax3 pr={V2} x={[-2, 2.4]} y={[-6.8, 4.6]} z={[0, 6.4]} o={[13, 16]} />
      <Line pr={V2} from={1 / 3} to={0.46} />
      <L a={f2(at(-0.62))} b={f2(at(1 / 3))} w={1.5} dash={HID} />
      {!h && <Ar a={k} b={f2(at(0.22))} c={ACC} w={2.2} s={7} />}
      <Dot p={k} />
      <T p={off(k, -9, 5)} s="K（−1, −3, 3）" size={13} anchor="end" />
      <T p={off(V2(0, 2.4, 5.9), -6, 17)} s="yz 平面" size={12} c={MUTED} anchor="end" />
    </g>
  );
}
function S2() {
  const q = f2(at(1 / 3));
  return (
    <Fig h={270} label="点 K（−1, −3, 3）を通り、ベクトル d（3, 2, 6）に平行な直線 ℓ が、yz 平面を 1 点 Q で突き抜けている" caption="ℓ が yz 平面を突き抜ける点 Q は？">
      <Scene2 />
      <circle cx={q[0]} cy={q[1]} r="5" fill="none" stroke={ACC} strokeWidth="2" />
      <T p={off(q, 15, 6)} s="Q" />
      <X p={[14, 30]} s="*d* ＝（3, 2, 6）" size={13} c={ACC} anchor="start" />
    </Fig>
  );
}
function H2() {
  const q = f2(at(1 / 3));
  return (
    <Fig h={270} label="K から d の 3 分の 1 倍だけ進むと、x 座標が マイナス 1 から 0 になって yz 平面に着く。その点 Q の y 座標は マイナス 3 分の 7" caption="x の −1 を 0 にする t は、1/3">
      <Scene2 h />
      <Ar a={f2(K)} b={q} c={HOT} w={3} />
      <Dot p={q} c={HOT} />
      <T p={off(q, 15, 6)} s="Q" />
      <X p={off(mid(f2(K), q), 10, 5)} s="1/3 *d*" c={HOT} size={13} anchor="start" />
      <X p={[14, 30]} s="*d* ＝（3, 2, 6）" size={13} c={ACC} anchor="start" />
      <X p={[14, 49]} s="x ＝ −1 ＋ 3t ＝ 0" c={HOT} size={13} anchor="start" />
      <X p={[352, 32]} s="Q の y ＝ −7/3" c={HOT} size={15} bold anchor="end" />
    </Fig>
  );
}

/* step3：方向 e = (3, 2, p) */
const E: V3 = [3, 2, -5];
const V3v = view([196, 126], 27);
const f3 = on(V3v);
function Scene3() {
  return (
    <g>
      <Ax3 pr={V3v} x={[-2, 3.6]} y={[-4, 4.4]} z={[-2.6, 4]} o={[13, 14]} />
      <Line pr={V3v} from={-0.14} to={1.1} d={E} name="m" />
      <Dot p={f3(K)} />
      <Dot p={f3(at(1, E))} />
      <T p={off(f3(K), -9, 4)} s="K（−1, −3, 3）" size={13} anchor="end" />
      <T p={off(f3(at(1, E)), -10, 6)} s="R（2, −1, −2）" size={13} anchor="end" />
    </g>
  );
}
function S3() {
  return (
    <Fig h={256} label="点 K（−1, −3, 3）と点 R（2, −1, −2）を通る直線 m。m はベクトル e（3, 2, p）に平行" caption="m の向き e（3, 2, p）の p は？">
      <Scene3 />
      <Ar a={f3(K)} b={f3(at(0.45, E))} c={ACC} w={2.4} />
      <X p={[214, 60]} s="*e* ＝（3, 2, p）" size={13} c={ACC} anchor="start" />
    </Fig>
  );
}
function H3() {
  const a = f3([2, -3, 3]), b = f3([2, -1, 3]), k = f3(K), r = f3(at(1, E));
  return (
    <Fig h={256} label="K から R への動きを 3 つの向きに分けた図。x の向きに 3、y の向きに 2 なので t は 1。z の向きには 3 から マイナス 2 まで 5 下がるので、p は マイナス 5" caption="横の動きが t ＝ 1。残りの高さが p">
      <Scene3 />
      <Ar a={k} b={a} c={ACC} w={1.8} s={7} />
      <Ar a={a} b={b} c={ACC} w={1.8} s={7} />
      <Ar a={b} b={r} c={HOT} w={3} />
      <T p={off(mid(k, a), -10, 6)} s="3" c={ACC} />
      <T p={off(mid(a, b), -6, 17)} s="2" c={ACC} />
      <X p={[214, 48]} s="*e* ＝（3, 2, p）" size={13} anchor="start" />
      <X p={[214, 68]} s="x も y も t ＝ 1" c={ACC} size={13} anchor="start" />
      <X p={[230, 178]} s="3 から −2 へ" c={HOT} size={13} anchor="start" />
      <X p={[230, 200]} s="p ＝ −5" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}

/* step4・5：点 T(5, 3, 5) からの垂線の足 M */
const TT: V3 = [5, 3, 5];
const M = at(6 / 7);
const V4 = view([176, 208], 25);
const f4 = on(V4);
function Scene4({ base }: { base: boolean }) {
  return (
    <g>
      <Ax3 pr={V4} x={[0, 2.4]} y={[-3, 6]} z={[0, 7.4]} o={[13, 16]} />
      <Line pr={V4} from={-0.2} to={1.14} />
      <Dot p={f4(K)} />
      <Dot p={f4(TT)} />
      <T p={off(f4(K), -9, 4)} s="K（−1, −3, 3）" size={13} anchor="end" />
      <T p={off(f4(TT), 9, 12)} s="T（5, 3, 5）" size={13} anchor="start" />
      {base && <Ar a={f4(K)} b={f4(at(0.36))} c={ACC} w={2.2} />}
      <X p={[14, 30]} s="*d* ＝（3, 2, 6）" size={13} c={ACC} anchor="start" />
    </g>
  );
}
const Mark = ({ c = INK }: { c?: string }) => <Sq3 pr={f4} v={M} p={TT} q={K} k={0.55} c={c} w={1.5} />;
function S4() {
  return (
    <Fig h={270} label="点 K（−1, −3, 3）を通りベクトル d（3, 2, 6）に平行な直線 ℓ と、点 T（5, 3, 5）から ℓ に下ろした垂線の足 M" caption="足 M は、t がいくつの点？">
      <Scene4 base />
      <L a={f4(TT)} b={f4(M)} c={ACC} w={2} />
      <Mark />
      <Dot p={f4(M)} c={ACC} />
      <T p={off(f4(M), -12, 0)} s="M" />
    </Fig>
  );
}
function H4() {
  const u: Pt = [-9, -3];
  const g = (p: Pt): Pt => off(p, u[0], u[1]);
  return (
    <Fig h={270} label="T から ℓ に下ろした垂線 TM は d と直角。K から M までは d の 7 分の 6 倍" caption="TM と d が直角になる所が M">
      <Scene4 base={false} />
      <Ar a={f4(K)} b={f4(at(1))} c={ACC} w={2} />
      <Ar a={g(f4(K))} b={g(f4(M))} c={HOT} w={3} />
      <Ar a={f4(TT)} b={f4(M)} c={HOT} w={2.4} />
      <Mark c={HOT} />
      <Dot p={f4(M)} />
      <T p={off(f4(M), 12, -4)} s="M" />
      <X p={[84, 104]} s="6/7 *d*" c={HOT} size={15} bold anchor="end" />
      <X p={[214, 40]} s="TM・*d* ＝ 49t − 42 ＝ 0" c={HOT} size={12} anchor="start" />
      <X p={[250, 60]} s="t ＝ 6/7" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function S5() {
  return (
    <Fig h={270} label="点 K（−1, −3, 3）を通りベクトル d（3, 2, 6）に平行な直線 ℓ と、点 T（5, 3, 5）から ℓ に下ろした垂線の足 M。M の z 座標をたずねている" caption="M の z 座標は？">
      <Scene4 base />
      <L a={f4(TT)} b={f4(M)} c={ACC} w={2} />
      <Mark />
      <Dot p={f4(M)} c={ACC} />
      <T p={off(f4(M), -12, 0)} s="M" />
    </Fig>
  );
}
function H5() {
  const m = f4(M), g = f4([M[0], M[1], 0]), n = f4([M[0], M[1], 3]);
  return (
    <Fig h={270} label="M の高さは、K の高さ 3 に、d の高さ 6 の 7 分の 6 倍を足したもの。合わせて 7 分の 57" caption="K の高さ 3 に、6 の 6/7 倍を足す">
      <Scene4 base={false} />
      <Ar a={f4(K)} b={m} c={ACC} w={2.2} />
      <L a={f4(TT)} b={m} c={MUTED} w={1.4} />
      <L a={f4(K)} b={n} c={HOT} dash={HID} w={1.2} />
      <L a={g} b={n} c={HOT} w={2.2} />
      <Ar a={n} b={m} c={HOT} w={3} />
      <Dot p={m} />
      <T p={off(m, -12, 0)} s="M" />
      <X p={[84, 104]} s="6/7 *d*" c={ACC} size={13} anchor="end" />
      <T p={off(mid(g, n), 10, 10)} s="3" c={HOT} />
      <T p={off(mid(n, m), 5, 20)} s="36/7" c={HOT} size={13} anchor="start" />
      <X p={[220, 40]} s="z ＝ 3 ＋ 6 × 6/7" c={HOT} size={13} anchor="start" />
      <X p={[230, 61]} s="＝ 57/7" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step6〜9：O と平面 ABC。A(−5, −3, 0)、B(1, 3, 0)、C(2, 2, −4) ---------- */

const [A, B, C]: V3[] = [[-5, -3, 0], [1, 3, 0], [2, 2, -4]];
const H: V3 = [-8 / 9, 8 / 9, -4 / 9];
const V6 = view([140, 112], 30);
const f6 = on(V6);
/** 平面 ABC と O。O は平面の手前側にある。 */
function Scene6({ pr = V6, legs = false, sq = true, col = FILL, coord = true, axes = true }: { pr?: View; legs?: boolean; sq?: boolean; col?: string; coord?: boolean; axes?: boolean }) {
  const f = on(pr);
  const [a, b, c] = [f(A), f(B), f(C)];
  const o = f([0, 0, 0]);
  return (
    <g>
      <polygon points={poly(a, b, c)} fill={col} stroke={INK} strokeWidth="1.6" />
      {axes && <Ax3 pr={pr} x={[0, 4]} y={[0, 5]} z={[0, 2.6]} o={[10, -6]} />}
      {!axes && <T p={off(o, 5, 15)} s="O" size={13} />}
      {legs && [a, b, c].map((p, i) => <L key={i} a={o} b={p} w={1.3} />)}
      {sq && <Sq3 pr={f} v={H} p={[0, 0, 0]} q={B} k={0.36} />}
      <Dot p={o} />
      {[a, b, c].map((p, i) => <Dot key={i} p={p} />)}
      <T p={off(a, 4, -9)} s={coord ? "A（−5, −3, 0）" : "A"} size={13} />
      <T p={off(b, 9, coord ? 16 : 4)} s={coord ? "B（1, 3, 0）" : "B"} size={13} anchor="start" />
      <T p={off(c, 10, 6)} s={coord ? "C（2, 2, −4）" : "C"} size={13} anchor="start" />
    </g>
  );
}
function Foot({ c = ACC, w = 2.2, d = [1, 19] }: { c?: string; w?: number; d?: Pt }) {
  const h = f6(H);
  return (
    <g>
      <Ar a={f6([0, 0, 0])} b={h} c={c} w={w} s={7} />
      <Dot p={h} c={c} />
      <T p={off(h, d[0], d[1])} s="H" />
    </g>
  );
}
function S6() {
  return (
    <Fig h={286} label="座標空間の 3 点 A（−5, −3, 0）、B（1, 3, 0）、C（2, 2, −4）を通る平面と、原点 O からその平面に下ろした垂線の足 H" caption="H は、A から AB、AC の向きにどれだけ？">
      <Scene6 />
      <Foot />
    </Fig>
  );
}
function H6() {
  const k = f6(add3(A, [6, 6, 0], 5 / 9));
  return (
    <Fig h={286} label="H は、A から AB の向きに 9 分の 5、AC の向きに 9 分の 1 進んだ点。OH は AB の向きとも AC の向きとも直角" caption="平面の中の 2 つの向きと、どちらも直角">
      <Scene6 sq={false} />
      <Ar a={f6(A)} b={k} c={HOT} w={2.8} />
      <Ar a={k} b={f6(H)} c={HOT} w={2.8} s={7} />
      <Sq3 pr={f6} v={H} p={[0, 0, 0]} q={add3(H, [6, 6, 0])} k={0.36} c={HOT} />
      <Sq3 pr={f6} v={H} p={[0, 0, 0]} q={add3(H, [-7, -5, 4])} k={0.36} c={HOT} />
      <Foot c={INK} />
      <X p={[196, 40]} s="AB の 5/9 倍" c={HOT} size={13} anchor="start" />
      <X p={[196, 58]} s="→ AC の 1/9 倍" c={HOT} size={13} anchor="start" />
      <X p={[262, 84]} s="s ＝ 5/9" c={HOT} size={15} bold anchor="start" />
      <X p={[14, 202]} s="OH・AB ＝ 0" c={HOT} size={13} anchor="start" />
      <X p={[14, 221]} s="OH・AC ＝ 0" c={HOT} size={13} anchor="start" />
    </Fig>
  );
}
function S7() {
  return (
    <Fig h={286} label="座標空間の 3 点 A（−5, −3, 0）、B（1, 3, 0）、C（2, 2, −4）を通る平面と、原点 O から下ろした垂線の足 H。OH の長さの 2 乗をたずねている" caption="O から平面 ABC までの、OH の 2 乗は？">
      <Scene6 />
      <Foot />
      <X p={[238, 40]} s="|OH|² ＝ ?" size={14} c={ACC} bold anchor="start" />
    </Fig>
  );
}
function H7() {
  const s = view([64, 66], 15);
  const g = view([206, 74], 98);
  const f = on(g);
  const o = f([0, 0, 0]), a = f([H[0], 0, 0]), b = f([H[0], H[1], 0]), h = f(H);
  return (
    <Fig h={222} label="OH を、x、y、z の 3 つの向きに分けて大きくかいた図。9 分の 8、9 分の 8、9 分の 4 進むので、OH の 2 乗は 9 分の 16" caption="3 つの成分の 2 乗を足せば、OH の 2 乗">
      <Scene6 pr={s} coord={false} axes={false} sq={false} />
      <Ar a={on(s)([0, 0, 0])} b={on(s)(H)} c={HOT} w={2.4} s={7} />
      <T p={[14, 172]} s="OH を大きくかくと →" size={12} c={MUTED} anchor="start" />
      <Ar a={o} b={a} c={ACC} w={2} />
      <Ar a={a} b={b} c={ACC} w={2} />
      <Ar a={b} b={h} c={ACC} w={2} />
      <Ar a={o} b={h} c={HOT} w={3} />
      <Dot p={o} />
      <Dot p={h} c={HOT} />
      <T p={off(o, -11, 6)} s="O" />
      <T p={off(h, 5, 18)} s="H" />
      <T p={off(mid(o, a), -20, 0)} s="−8/9" c={ACC} size={13} />
      <T p={off(mid(a, b), 6, -8)} s="8/9" c={ACC} size={13} />
      <T p={off(mid(b, h), 20, 5)} s="−4/9" c={ACC} size={13} />
      <X p={[204, 184]} s="|OH|² ＝ 16/9" c={HOT} size={15} bold anchor="start" />
      <X p={[204, 163]} s="（8² ＋ 8² ＋ 4²）÷ 9²" c={HOT} size={12} anchor="start" />
    </Fig>
  );
}
function S8() {
  return (
    <Fig h={286} label="座標空間の 3 点 A（−5, −3, 0）、B（1, 3, 0）、C（2, 2, −4）を頂点とする三角形 ABC" caption="三角形 ABC の面積は？">
      <Scene6 sq={false} />
    </Fig>
  );
}
function H8() {
  const s = view([62, 68], 14.5);
  const u = 20;
  const b: Pt = [310, 178], a: Pt = [b[0] - Math.sqrt(72) * u, b[1]], c: Pt = [b[0], b[1] - Math.sqrt(18) * u];
  return (
    <Fig h={222} label="三角形 ABC を正面から見た図。AB は √72、AC は √90、BC は √18 で、B が直角。面積は 18" caption="正面から見ると、B が直角の三角形">
      <Scene6 pr={s} coord={false} axes={false} sq={false} col={HOTFILL} />
      <T p={[118, 34]} s="正面から見ると ↓" size={13} c={MUTED} anchor="start" />
      <polygon points={poly(a, b, c)} fill={HOTFILL} stroke={INK} strokeWidth="1.4" />
      <Ar a={a} b={c} w={2} />
      <L a={a} b={b} c={HOT} w={2.8} />
      <L a={b} b={c} c={HOT} w={2.8} />
      <Sq v={b} p={a} q={c} c={HOT} />
      <T p={off(a, -10, 5)} s="A" />
      <T p={off(b, 11, 6)} s="B" />
      <T p={off(c, 8, -7)} s="C" />
      <T p={off(mid(a, b), 0, 18)} s="√72" c={HOT} />
      <T p={off(mid(b, c), 20, 4)} s="√18" c={HOT} />
      <T p={off(mid(a, c), 4, -10)} s="√90" />
      <X p={[250, 162]} s="面積 18" c={HOT} size={16} bold />
    </Fig>
  );
}
function S9() {
  return (
    <Fig h={286} label="4 点 O（0, 0, 0）、A（−5, −3, 0）、B（1, 3, 0）、C（2, 2, −4）を頂点とする四面体" caption="四面体 OABC の体積は？">
      <Scene6 legs sq={false} />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={286} label="四面体 OABC を、面積 18 の三角形 ABC を底面、OH の長さ 3 分の 4 を高さとする角錐と見た図。体積は 8" caption="底面は三角形 ABC、高さは OH">
      <Scene6 legs sq={false} col={HOTFILL} />
      <Sq3 pr={f6} v={H} p={[0, 0, 0]} q={B} k={0.36} c={HOT} />
      <Foot c={HOT} w={3} d={[2, -8]} />
      <X p={[204, 34]} s="底面積 18" c={HOT} anchor="start" />
      <X p={[204, 54]} s="高さ OH ＝ 4/3" c={HOT} anchor="start" />
      <X p={[14, 208]} s="1/3 × 18 × 4/3" c={HOT} anchor="start" />
      <X p={[14, 230]} s="＝ 8" c={HOT} size={17} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step10：底面を三角形 OAB に取り替える ---------- */

const V10 = view([134, 238], 16);
const f10 = on(V10);
const D10: V3 = [-3, 5, 13];
function Scene10({ h }: { h: boolean }) {
  const [o, a, b, d] = [f10([0, 0, 0]), f10(A), f10(B), f10(D10)];
  return (
    <g>
      <Ax3 pr={V10} x={[-5, 3]} y={[-4, 9]} z={[0, 12]} o={[-10, 13]} />
      <polygon points={poly(o, a, b)} fill={h ? HOTFILL : FILL} stroke={INK} strokeWidth="1.6" />
      <L a={d} b={a} w={1.6} />
      <L a={d} b={b} w={1.6} />
      <L a={d} b={o} w={1.6} />
      {[o, a, b, d].map((p, i) => <Dot key={i} p={p} />)}
      <T p={off(a, -9, 0)} s="A（−5, −3, 0）" size={13} anchor="end" />
      <T p={off(b, -2, 19)} s="B（1, 3, 0）" size={13} anchor="start" />
    </g>
  );
}
function S10() {
  return (
    <Fig h={292} label="O（0, 0, 0）、A（−5, −3, 0）、B（1, 3, 0）と D（−3, 5, z）を頂点とする四面体 OABD。体積は 26" caption="体積が 26 になる、D の z 座標は？">
      <Scene10 h={false} />
      <T p={off(f10(D10), 9, 4)} s="D（−3, 5, z）" size={13} anchor="start" />
      <X p={[16, 40]} s="体積 26" anchor="start" />
    </Fig>
  );
}
function H10() {
  const g = f10([-3, 5, 0]);
  return (
    <Fig h={292} label="底面を xy 平面の上の三角形 OAB に取り替えた図。底面積は 6、D から xy 平面へ下ろした高さが z。体積が 26 なので z は 13" caption="底面を xy 平面に取れば、高さは z そのもの">
      <Scene10 h />
      <L a={f10([0, 0, 0])} b={g} c={MUTED} dash={HID} w={1.1} />
      <L a={f10(D10)} b={g} c={HOT} w={3} />
      <Sq3 pr={f10} v={[-3, 5, 0]} p={D10} q={[0, 0, 0]} k={0.7} c={HOT} />
      <T p={off(f10(D10), 9, 4)} s="D（−3, 5, z）" size={13} anchor="start" />
      <T p={off(mid(f10(D10), g), 10, 0)} s="高さ z" c={HOT} anchor="start" />
      <X p={[16, 30]} s="底面積 6" c={HOT} anchor="start" />
      <X p={[16, 50]} s="1/3 × 6 × z ＝ 26" c={HOT} anchor="start" size={13} />
      <X p={[16, 74]} s="z ＝ 13" c={HOT} size={17} bold anchor="start" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_space_line_01_1>>": S1,
  "<<HGS_math3_vec_space_line_01_2>>": S2,
  "<<HGS_math3_vec_space_line_01_3>>": S3,
  "<<HGS_math3_vec_space_line_01_4>>": S4,
  "<<HGS_math3_vec_space_line_01_5>>": S5,
  "<<HGS_math3_vec_space_line_01_6>>": S6,
  "<<HGS_math3_vec_space_line_01_7>>": S7,
  "<<HGS_math3_vec_space_line_01_8>>": S8,
  "<<HGS_math3_vec_space_line_01_9>>": S9,
  "<<HGS_math3_vec_space_line_01_10>>": S10,
  "<<HGH_math3_vec_space_line_01_1>>": H1,
  "<<HGH_math3_vec_space_line_01_2>>": H2,
  "<<HGH_math3_vec_space_line_01_3>>": H3,
  "<<HGH_math3_vec_space_line_01_4>>": H4,
  "<<HGH_math3_vec_space_line_01_5>>": H5,
  "<<HGH_math3_vec_space_line_01_6>>": H6,
  "<<HGH_math3_vec_space_line_01_7>>": H7,
  "<<HGH_math3_vec_space_line_01_8>>": H8,
  "<<HGH_math3_vec_space_line_01_9>>": H9,
  "<<HGH_math3_vec_space_line_01_10>>": H10,
};
