/**
 * 系列41「相似な図形の面積比と体積比」の、問題の図（MGS）とヒント3の図（MGH）。
 * 面積比は「同じ小さい三角形が何枚か」、体積比は「同じ積み木が何こか」で見せる。
 * 2 つの図形の大きさは、いつも問題の相似比どおりにかく。
 */

import type { ReactElement } from "react";
import { ACC, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 26%, transparent)";
const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
const add = (p: Pt, ...v: Pt[]): Pt => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], p);
const mul = (v: Pt, k: number): Pt => [v[0] * k, v[1] * k];

/** 線分 ab を n 等分するくぎり。 */
function Cuts({ a, b, n, c = HOT, s = 5 }: { a: Pt; b: Pt; n: number; c?: string; s?: number }) {
  const u = unit(a, b);
  return (
    <g>
      {Array.from({ length: n - 1 }, (_, i) => {
        const m = lerp(a, b, (i + 1) / n);
        return <L key={i} a={[m[0] - u[1] * s, m[1] + u[0] * s]} b={[m[0] + u[1] * s, m[1] - u[0] * s]} c={c} w={1.6} />;
      })}
    </g>
  );
}
/** 三角形を、3 辺に平行な線で n×n 枚の同じ三角形に分ける線。 */
function TriGrid({ t: [A, B, C], n, c = HOT, w = 1.1 }: { t: [Pt, Pt, Pt]; n: number; c?: string; w?: number }) {
  return (
    <g>
      {Array.from({ length: n - 1 }, (_, i) => {
        const k = (i + 1) / n;
        return (
          <g key={i}>
            <L a={lerp(A, B, k)} b={lerp(A, C, k)} c={c} w={w} />
            <L a={lerp(B, A, k)} b={lerp(B, C, k)} c={c} w={w} />
            <L a={lerp(C, A, k)} b={lerp(C, B, k)} c={c} w={w} />
          </g>
        );
      })}
    </g>
  );
}

/** 直方体。o は手前の面の左下。w・h・d は 1 つ分の横・高さ・奥行き（画素）、n は 1 辺が何つ分か。 */
function Box({ o, n, w, h, d, c = INK, grid = false, face = false, one = false }: { o: Pt; n: number; w: number; h: number; d: number; c?: string; grid?: boolean; face?: boolean; one?: boolean }) {
  const X: Pt = [w, 0], Y: Pt = [0, -h], Z: Pt = [d * 0.8, -d * 0.6];
  const at = (x: number, y: number, z: number) => add(o, mul(X, x), mul(Y, y), mul(Z, z));
  const k = Array.from({ length: n - 1 }, (_, i) => i + 1);
  return (
    <g>
      <polygon points={poly(at(0, 0, 0), at(n, 0, 0), at(n, 0, n), at(n, n, n), at(0, n, n), at(0, n, 0))} fill={FILL} stroke="none" />
      {face && <polygon points={poly(at(0, 0, 0), at(n, 0, 0), at(n, n, 0), at(0, n, 0))} fill={HOTFILL} stroke="none" />}
      {one && <polygon points={poly(at(0, n - 1, 0), at(1, n - 1, 0), at(1, n, 0), at(1, n, 1), at(0, n, 1), at(0, n, 0))} fill={HOT} stroke="none" />}
      {grid && k.map((i) => (
        <g key={i}>
          <L a={at(i, 0, 0)} b={at(i, n, 0)} c={face ? HOT : c} w={face ? 1.3 : 0.8} />
          <L a={at(0, i, 0)} b={at(n, i, 0)} c={face ? HOT : c} w={face ? 1.3 : 0.8} />
          <L a={at(i, n, 0)} b={at(i, n, n)} c={c} w={0.8} />
          <L a={at(0, n, i)} b={at(n, n, i)} c={c} w={0.8} />
          <L a={at(n, i, 0)} b={at(n, i, n)} c={c} w={0.8} />
          <L a={at(n, 0, i)} b={at(n, n, i)} c={c} w={0.8} />
        </g>
      ))}
      <polygon points={poly(at(0, 0, 0), at(n, 0, 0), at(n, n, 0), at(0, n, 0))} fill="none" stroke={face ? HOT : c} strokeWidth={face ? 2.2 : 1.6} />
      <polyline points={poly(at(0, n, 0), at(0, n, n), at(n, n, n), at(n, n, 0))} fill="none" stroke={c} strokeWidth="1.6" />
      <polyline points={poly(at(n, n, n), at(n, 0, n), at(n, 0, 0))} fill="none" stroke={c} strokeWidth="1.6" />
    </g>
  );
}

/* ---------- step1：相似比 3:5（1 枚＝3 cm²） ---------- */

/** 底辺 5・高さ 3・頂点の位置 1.5 の三角形を k 倍、左下を B に。 */
const tri1 = (B: Pt, k: number): [Pt, Pt, Pt] => [[B[0] + 1.5 * k, B[1] - 3 * k], B, [B[0] + 5 * k, B[1]]];

function H1() {
  const a = tri1([16, 160], 22.5), b = tri1([154, 160], 37.5);
  return (
    <Fig h={234} label="相似比 3 対 5 の 2 つの三角形を、同じ大きさの小さい三角形に分けた図。小さいほうは 9 枚で 27 平方センチメートル、大きいほうは 25 枚で 75 平方センチメートル。1 枚は 3 平方センチメートル" caption="同じ三角形が 9 枚と 25 枚。1 枚は 3 cm²">
      <T p={[72, 30]} s="相似比 3：5" size={14} />
      <polygon points={poly(...a)} fill={FILL} stroke="none" />
      <polygon points={poly(...b)} fill={FILL} stroke="none" />
      <polygon points={poly(a[0], lerp(a[0], a[1], 1 / 3), lerp(a[0], a[2], 1 / 3))} fill={HOTFILL} stroke="none" />
      <polygon points={poly(b[0], lerp(b[0], b[1], 1 / 5), lerp(b[0], b[2], 1 / 5))} fill={HOTFILL} stroke="none" />
      <TriGrid t={a} n={3} />
      <TriGrid t={b} n={5} />
      <polygon points={poly(...a)} fill="none" stroke={INK} strokeWidth="1.8" />
      <polygon points={poly(...b)} fill="none" stroke={ACC} strokeWidth="2" />
      <T p={[72, 182]} s="3×3＝9 枚" size={13} />
      <T p={[72, 202]} s="27 cm²" size={14} />
      <T p={[248, 182]} s="5×5＝25 枚" size={13} />
      <T p={[248, 202]} s="75 cm²" size={16} c={HOT} bold />
    </Fig>
  );
}

/* ---------- step2：相似比 2:3 の四角形 ---------- */

/** 四角形 ABCD（A から反時計回り）を 1 つ分 k 画素で。 */
const quad = (o: Pt, k: number): Pt[] => ([[0.5, 1.7], [0, 0], [2.2, 0], [1.9, 1.3]] as Pt[]).map(([x, y]) => [o[0] + x * k, o[1] - y * k]);

const S2 = () => (
  <Fig h={214} label="相似比が 2 対 3 の 2 つの相似な四角形。大きいほうの面積は 36 平方センチメートル、小さいほうの面積は はてな" caption="小さいほうの面積は何 cm²？">
    <T p={[78, 34]} s="相似比 2：3" size={14} />
    <polygon points={poly(...quad([26, 168], 52))} fill={FILL} stroke={ACC} strokeWidth="2" />
    <polygon points={poly(...quad([172, 168], 78))} fill="none" stroke={INK} strokeWidth="1.8" />
    <Q p={[84, 136]} s="? cm²" />
    <T p={[256, 124]} s="36 cm²" size={15} />
  </Fig>
);
function H2() {
  const a = quad([26, 168], 52), b = quad([172, 168], 78);
  return (
    <Fig h={246} label="相似比が 2 対 3 の 2 つの四角形を対角線で三角形に分け、それぞれの三角形を同じ大きさの小さい三角形に分けた図。どちらの三角形も、小さいほうが 4 枚、大きいほうが 9 枚。面積は 16 平方センチメートルと 36 平方センチメートル" caption="対角線で切ったどちらの三角形も、4 枚と 9 枚">
      <T p={[78, 34]} s="相似比 2：3" size={14} />
      <polygon points={poly(a[0], a[1], a[2])} fill={FILL} stroke="none" />
      <polygon points={poly(b[0], b[1], b[2])} fill={FILL} stroke="none" />
      <TriGrid t={[a[0], a[1], a[2]]} n={2} />
      <TriGrid t={[a[0], a[2], a[3]]} n={2} />
      <TriGrid t={[b[0], b[1], b[2]]} n={3} />
      <TriGrid t={[b[0], b[2], b[3]]} n={3} />
      <L a={a[0]} b={a[2]} c={HOT} w={2.6} />
      <L a={b[0]} b={b[2]} c={HOT} w={2.6} />
      <polygon points={poly(...a)} fill="none" stroke={ACC} strokeWidth="2" />
      <polygon points={poly(...b)} fill="none" stroke={INK} strokeWidth="1.8" />
      <T p={[84, 190]} s="4 枚ずつ" size={13} />
      <T p={[84, 212]} s="16 cm²" size={16} c={HOT} bold />
      <T p={[258, 190]} s="9 枚ずつ" size={13} />
      <T p={[258, 212]} s="36 cm²" size={14} />
    </Fig>
  );
}

/* ---------- step3：面積比 16:49 → 相似比 4:7 ---------- */

/** 底辺 1・高さ 0.8・頂点の位置 0.35 の三角形を k 倍。 */
const tri3 = (B: Pt, k: number): [Pt, Pt, Pt] => [[B[0] + 0.35 * k, B[1] - 0.8 * k], B, [B[0] + k, B[1]]];
const a3 = tri3([22, 178], 4 * 26), b3 = tri3([154, 178], 7 * 26);

const S3 = () => (
  <Fig h={232} label="面積比が 16 対 49 の 2 つの相似な図形。小さいほうの辺をもとにすると、大きいほうの対応する辺は何倍か、はてな" caption="面積比は 16：49。辺の長さは何倍？">
    <polygon points={poly(...a3)} fill="none" stroke={INK} strokeWidth="1.8" />
    <polygon points={poly(...b3)} fill={FILL} stroke={ACC} strokeWidth="2" />
    <T p={[68, 158]} s="16" size={15} />
    <T p={[230, 136]} s="49" size={15} />
    <T p={[74, 198]} s="もとの辺" size={13} />
    <Q p={[245, 200]} s="? 倍" />
  </Fig>
);
const H3 = () => (
  <Fig h={250} label="面積比が 16 対 49 の 2 つの三角形を、同じ大きさの小さい三角形 16 枚と 49 枚に分けた図。底辺は、小さいほうが 4 つ分、大きいほうが 7 つ分" caption="16 枚なら 1 辺は 4 つ分、49 枚なら 7 つ分">
    <polygon points={poly(...a3)} fill={FILL} stroke="none" />
    <polygon points={poly(...b3)} fill={FILL} stroke="none" />
    <TriGrid t={a3} n={4} c={ACC} w={0.9} />
    <TriGrid t={b3} n={7} c={ACC} w={0.9} />
    <polygon points={poly(...a3)} fill="none" stroke={INK} strokeWidth="1.8" />
    <polygon points={poly(...b3)} fill="none" stroke={INK} strokeWidth="1.8" />
    <L a={a3[1]} b={a3[2]} c={HOT} w={3} />
    <L a={b3[1]} b={b3[2]} c={HOT} w={3} />
    <Cuts a={a3[1]} b={a3[2]} n={4} />
    <Cuts a={b3[1]} b={b3[2]} n={7} />
    <T p={[54, 76]} s="16 枚" size={13} />
    <T p={[284, 76]} s="49 枚" size={13} />
    <T p={[74, 200]} s="4 つ分" size={14} c={HOT} />
    <T p={[245, 200]} s="7 つ分" size={14} c={HOT} />
    <T p={[245, 221]} s="7/4 倍" size={16} c={HOT} bold />
  </Fig>
);

/* ---------- step4：△ABC 42 cm²、BD:DC＝2:5 ---------- */

const u4 = 38;
const B4: Pt = [46, 188], C4: Pt = [46 + 7 * u4, 188], D4: Pt = [46 + 2 * u4, 188], A4: Pt = [46 + 3 * u4, 32];
const Names4 = () => (
  <g>
    <T p={[A4[0], A4[1] - 8]} s="A" />
    <T p={[B4[0] - 11, B4[1] + 5]} s="B" />
    <T p={[C4[0] + 11, C4[1] + 5]} s="C" />
    <T p={[D4[0], D4[1] + 18]} s="D" />
  </g>
);
const S4 = () => (
  <Fig h={242} label="三角形 ABC。面積は 42 平方センチメートル。辺 BC 上の点 D は、BD と DC が 2 対 5 になる点。三角形 ABD の面積は はてな" caption="△ABC は 42 cm²。△ABD は何 cm²？">
    <polygon points={poly(A4, B4, D4)} fill={FILL} stroke="none" />
    <polygon points={poly(A4, B4, C4)} fill="none" stroke={INK} strokeWidth="1.7" />
    <L a={A4} b={D4} c={ACC} w={1.9} />
    <Q p={[105, 160]} />
    <T p={[(B4[0] + D4[0]) / 2, 208]} s="2" size={14} />
    <T p={[(D4[0] + C4[0]) / 2, 208]} s="5" size={14} />
    <Names4 />
  </Fig>
);
const H4 = () => (
  <Fig h={242} label="三角形 ABC の底辺 BC を 7 等分し、頂点 A と結んだ図。高さが同じなので、7 つの三角形はどれも 6 平方センチメートル。三角形 ABD はそのうち 2 つ分で 12 平方センチメートル" caption="高さはどれも同じ。42 ÷ 7 ＝ 6 が 2 つ分">
    <polygon points={poly(A4, B4, D4)} fill={HOTFILL} stroke="none" />
    {[1, 4, 5, 6].map((k) => (
      <L key={k} a={A4} b={lerp(B4, C4, k / 7)} c={MUTED} w={1} />
    ))}
    <L a={A4} b={lerp(B4, C4, 3 / 7)} c={ACC} w={1.4} dash="5 3" />
    <Sq v={lerp(B4, C4, 3 / 7)} p={C4} q={A4} c={ACC} />
    <polygon points={poly(A4, B4, C4)} fill="none" stroke={INK} strokeWidth="1.7" />
    <L a={A4} b={D4} w={1.6} />
    <L a={B4} b={D4} c={HOT} w={3} />
    <Cuts a={B4} b={C4} n={7} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => {
      const m = lerp(A4, lerp(B4, C4, (k + 0.5) / 7), 0.82);
      return <T key={k} p={[m[0] + (k === 3 ? 2 : 0), m[1] + 5]} s="6" size={13} c={k < 2 ? HOT : INK} bold={k < 2} />;
    })}
    <T p={[72, 92]} s="12 cm²" size={16} c={HOT} bold />
    <T p={[272, 74]} s="△ABC は 42 cm²" size={13} />
    <T p={[(B4[0] + D4[0]) / 2 - 4, 208]} s="2" size={14} c={HOT} />
    <T p={[(D4[0] + C4[0]) / 2, 208]} s="5" size={14} />
    <Names4 />
  </Fig>
);

/* ---------- step5：相似比 2:3 の円錐（半径 n・高さ 1.5n、問題の図と同じ形） ---------- */

function Cone({ cx, cy, n, u, c }: { cx: number; cy: number; n: number; u: number; c: string }) {
  const r = n * u, ry = r / 4, top: Pt = [cx, cy - 1.5 * r], o: Pt = [cx, cy];
  const side: Pt = [cx + r, cy], front: Pt = [cx - r * 0.45, cy + ry * Math.sqrt(1 - 0.45 * 0.45)];
  return (
    <g>
      <path d={`M ${cx - r},${cy} L ${top.join(",")} L ${cx + r},${cy} A ${r} ${ry} 0 0 1 ${cx - r},${cy} Z`} fill={FILL} stroke="none" />
      <L a={[cx - r, cy]} b={top} c={c} w={1.7} />
      <L a={side} b={top} c={c} w={1.7} />
      <path d={`M ${cx - r},${cy} A ${r} ${ry} 0 0 0 ${cx + r},${cy}`} fill="none" stroke={c} strokeWidth="1.7" />
      <path d={`M ${cx + r},${cy} A ${r} ${ry} 0 0 0 ${cx - r},${cy}`} fill="none" stroke={c} strokeWidth="1.1" strokeDasharray="4 3" />
      <L a={o} b={top} c={HOT} w={2} />
      <L a={o} b={side} c={HOT} w={2} />
      <L a={o} b={front} c={HOT} w={2} />
      <Cuts a={o} b={top} n={n} s={4} />
      <Cuts a={o} b={side} n={n} s={4} />
      <Cuts a={o} b={front} n={n} s={3} />
    </g>
  );
}
const H5 = () => (
  <Fig h={322} label="相似比 2 対 3 の 2 つの円錐。横・奥行き・高さの 3 つの向きが、どれも 2 つ分と 3 つ分。同じ割合を積み木で表すと 8 こと 27 こ。体積は 16 立方センチメートルと 54 立方センチメートル" caption="3 つの向きが、どれも 2 つ分と 3 つ分">
    <T p={[70, 30]} s="相似比 2：3" size={14} />
    <Cone cx={92} cy={134} n={2} u={21} c={INK} />
    <Cone cx={252} cy={134} n={3} u={21} c={ACC} />
    <Box o={[64, 246]} n={2} w={22} h={22} d={14} grid />
    <Box o={[210, 246]} n={3} w={22} h={22} d={14} c={ACC} grid />
    <T p={[92, 267]} s="2×2×2＝8 こ分" size={13} />
    <T p={[92, 288]} s="16 cm³" size={14} />
    <T p={[252, 267]} s="3×3×3＝27 こ分" size={13} />
    <T p={[252, 288]} s="54 cm³" size={16} c={HOT} bold />
  </Fig>
);

/* ---------- step6：三角錐を、高さ 1:3 のところで切る ---------- */

const V6: Pt = [122, 34];
const P6: Pt[] = [[52, 196], [134, 224], [196, 184]];
const F6: Pt = [(P6[0][0] + P6[1][0] + P6[2][0]) / 3, (P6[0][1] + P6[1][1] + P6[2][1]) / 3];

/** 三角錐と、頂点から k 倍のところの切り口。頂点の真下に底面の重心が来るようにずらす。 */
function Pyramid({ hint }: { hint: boolean }) {
  const V: Pt = [F6[0], V6[1]];
  const cut = P6.map((p) => lerp(V, p, 0.25));
  return (
    <g>
      <polygon points={poly(V, P6[0], P6[1], P6[2])} fill={FILL} stroke="none" />
      {hint && <polygon points={poly(V, cut[0], cut[1], cut[2])} fill={HOT} stroke="none" />}
      <polygon points={poly(...cut)} fill={hint ? HOT : FILL} stroke={hint ? HOT : ACC} strokeWidth="1.7" />
      <L a={P6[0]} b={P6[2]} w={1.1} dash="4 3" />
      <L a={V} b={F6} c={MUTED} w={1.1} dash="3 3" />
      <Dot p={F6} c={MUTED} />
      {P6.map((p, i) => <L key={i} a={V} b={p} w={1.7} />)}
      <L a={P6[0]} b={P6[1]} w={1.7} />
      <L a={P6[1]} b={P6[2]} w={1.7} />
    </g>
  );
}
const cutY = V6[1] + (F6[1] - V6[1]) / 4;
const S6 = () => (
  <Fig h={262} label="体積が 64 立方センチメートルの三角錐を、高さを頂点の側から 1 対 3 に分ける点を通り、底面に平行な平面で切った図。下の部分の体積は はてな" caption="全体で 64 cm³。下の部分は何 cm³？">
    <Pyramid hint={false} />
    {[V6[1], cutY, F6[1]].map((y) => <L key={y} a={[136, y]} b={[250, y]} c={MUTED} w={0.9} dash="2 3" />)}
    <Dim a={[238, V6[1]]} b={[238, cutY]} />
    <Dim a={[238, cutY]} b={[238, F6[1]]} />
    <T p={[252, (V6[1] + cutY) / 2 + 5]} s="1" anchor="start" />
    <T p={[252, (cutY + F6[1]) / 2 + 5]} s="3" anchor="start" />
    <T p={[290, 124]} s="（高さの比）" size={12} c={MUTED} />
    <Q p={[104, 160]} />
  </Fig>
);
const H6 = () => (
  <Fig h={262} label="三角錐の高さを 4 等分すると、上の小さい三角錐はもとの三角錐の 4 分の 1 の大きさ。同じ割合を積み木で表すと、上は 64 このうち 1 こ分で 1 立方センチメートル、下の部分は 63 立方センチメートル" caption="高さは 1：4。体積は 64 こ分のうち 1 こ分">
    <Pyramid hint />
    <Dim a={[28, V6[1]]} b={[28, F6[1]]} />
    <Cuts a={[28, V6[1]]} b={[28, F6[1]]} n={4} />
    <T p={[43, (V6[1] + cutY) / 2 + 5]} s="1" c={HOT} bold />
    <T p={[16, 122]} s="4" />
    <T p={[166, 50]} s="1 cm³" size={13} c={HOT} />
    <Box o={[218, 190]} n={4} w={21} h={21} d={13} grid one />
    <T p={[276, 212]} s="4×4×4＝64 こ分" size={13} />
    <T p={[276, 234]} s="下は 63 cm³" size={15} c={HOT} bold />
  </Fig>
);

/* ---------- step7・8・10：相似な立体（直方体でかく） ---------- */

function Pair({ m, n, k, shape = [1.15, 0.6], hint, y }: { m: number; n: number; k: number; shape?: [number, number]; hint: boolean; y: number }) {
  const w = k * shape[0], d = k * shape[1];
  const full = (a: number) => a * (w + d * 0.8);
  const gap = (360 - full(m) - full(n)) / 3;
  return (
    <g>
      <Box o={[gap, y]} n={m} w={w} h={k} d={d} grid={hint} face={hint} />
      <Box o={[gap * 2 + full(m), y]} n={n} w={w} h={k} d={d} c={hint ? INK : ACC} grid={hint} face={hint} />
    </g>
  );
}
/** 2 つの立体の手前の面のまん中の x。 */
function mids(m: number, n: number, k: number, shape: [number, number] = [1.15, 0.6]): [number, number] {
  const w = k * shape[0], f = w + k * shape[1] * 0.8;
  const gap = (360 - f * (m + n)) / 3;
  return [gap + (m * w) / 2, gap * 2 + f * m + (n * w) / 2];
}
/** 立体の下に、左右 1 行ずつ。 */
function Under({ x, y, a, b, hot }: { x: [number, number]; y: number; a: string; b: string; hot?: boolean }) {
  return (
    <g>
      <T p={[x[0], y]} s={a} size={hot ? 14 : 13} />
      <T p={[x[1], y]} s={b} size={hot ? 16 : 13} c={hot ? HOT : INK} bold={hot} />
    </g>
  );
}

const x7 = mids(5, 6, 16), x8 = mids(3, 5, 20), x10 = mids(2, 3, 34);

const S7 = () => (
  <Fig h={234} label="相似比が 5 対 6 の 2 つの相似な立体。小さいほうの表面積は 50 平方センチメートル、大きいほうの表面積は はてな" caption="大きいほうの表面積は何 cm²？">
    <T p={[180, 22]} s="相似比 5：6" size={14} />
    <Pair m={5} n={6} k={16} hint={false} y={172} />
    <T p={[x7[0], 196]} s="表面積 50 cm²" size={13} />
    <Q p={[x7[1], 197]} s="表面積 ? cm²" />
  </Fig>
);
const H7 = () => (
  <Fig h={254} label="相似比が 5 対 6 の 2 つの立体。どの面も、同じ大きさのます目が、小さいほうは 25、大きいほうは 36。表面積は 50 平方センチメートルと 72 平方センチメートル" caption="どの面も 25 マスと 36 マス。だから和も 25：36">
    <T p={[180, 22]} s="相似比 5：6" size={14} />
    <Pair m={5} n={6} k={16} hint y={172} />
    <Under x={x7} y={193} a="5×5＝25 マス" b="6×6＝36 マス" />
    <Under x={x7} y={216} a="表面積 50 cm²" b="表面積 72 cm²" hot />
  </Fig>
);

const S8 = () => (
  <Fig h={226} label="体積比が 27 対 125 の 2 つの相似な立体。小さいほうの表面積は 18 平方センチメートル、大きいほうの表面積は はてな" caption="大きいほうの表面積は何 cm²？">
    <T p={[92, 32]} s="体積比 27：125" size={14} />
    <Pair m={3} n={5} k={20} hint={false} y={164} />
    <T p={[x8[0] + 6, 188]} s="表面積 18 cm²" size={13} />
    <Q p={[x8[1], 189]} s="表面積 ? cm²" />
  </Fig>
);
const H8 = () => (
  <Fig h={268} label="体積比が 27 対 125 の 2 つの立体を、同じ大きさの積み木 27 こと 125 こに分けた図。1 辺は 3 つ分と 5 つ分、1 つの面は 9 マスと 25 マス。表面積は 18 平方センチメートルと 50 平方センチメートル" caption="体積比 → 1 辺の比 → 面の比、の順にたどる">
    <T p={[92, 32]} s="体積比 27：125" size={14} />
    <Pair m={3} n={5} k={20} hint y={164} />
    <Under x={[x8[0] + 6, x8[1]]} y={185} a="27 こ → 1 辺は 3" b="125 こ → 1 辺は 5" />
    <Under x={[x8[0] + 6, x8[1]]} y={205} a="1 つの面は 9 マス" b="1 つの面は 25 マス" />
    <Under x={[x8[0] + 6, x8[1]]} y={229} a="表面積 18 cm²" b="表面積 50 cm²" hot />
  </Fig>
);

const S10 = () => (
  <Fig h={234} label="表面積比が 4 対 9 の 2 つの相似な立体。小さいほうの体積は 40 立方センチメートル、大きいほうの体積は はてな" caption="大きいほうの体積は何 cm³？">
    <T p={[88, 40]} s="表面積比 4：9" size={14} />
    <Pair m={2} n={3} k={34} hint={false} y={172} />
    <T p={[x10[0], 196]} s="体積 40 cm³" size={13} />
    <Q p={[x10[1], 197]} s="体積 ? cm³" />
  </Fig>
);
const H10 = () => (
  <Fig h={276} label="表面積比が 4 対 9 の 2 つの立体。1 つの面は 4 マスと 9 マスなので、1 辺は 2 つ分と 3 つ分。積み木は 8 こと 27 こ。体積は 40 立方センチメートルと 135 立方センチメートル" caption="面の比 → 1 辺の比 → 体積比、の順にたどる">
    <T p={[88, 40]} s="表面積比 4：9" size={14} />
    <Pair m={2} n={3} k={34} hint y={172} />
    <Under x={x10} y={193} a="4 マス → 1 辺は 2" b="9 マス → 1 辺は 3" />
    <Under x={x10} y={213} a="2×2×2＝8 こ" b="3×3×3＝27 こ" />
    <Under x={x10} y={237} a="体積 40 cm³" b="体積 135 cm³" hot />
  </Fig>
);

/* ---------- step9：△ABC 96 cm² を 4 段に（問題の図と同じ形） ---------- */

function H9() {
  const t: [Pt, Pt, Pt] = [[156, 26], [26, 226], [306, 226]];
  const [A, B, C] = t;
  const at = (r: number, x: number): Pt => lerp(lerp(A, B, r / 4), lerp(A, C, r / 4), x);
  return (
    <Fig h={262} label="三角形 ABC を、同じ大きさの小さい三角形 16 枚に分けた図。上の段から 1 枚、3 枚、5 枚、7 枚。1 枚は 6 平方センチメートルなので、3 番目の部分は 5 枚分で 30 平方センチメートル" caption="16 枚で 96 cm²。1 枚は 6 cm²、3 番目は 5 枚">
      <polygon points={poly(at(2, 0), at(2, 1), at(3, 1), at(3, 0))} fill={HOTFILL} stroke="none" />
      <TriGrid t={t} n={4} c={ACC} />
      {[1, 2, 3].map((r) => <L key={r} a={at(r, 0)} b={at(r, 1)} w={1.6} />)}
      <polygon points={poly(...t)} fill="none" stroke={INK} strokeWidth="1.7" />
      <polygon points={poly(at(2, 0), at(2, 1), at(3, 1), at(3, 0))} fill="none" stroke={HOT} strokeWidth="2.6" />
      {[0, 1, 2].map((i) => {
        const a = at(2, 0), b = at(3, i / 3), c = at(3, (i + 1) / 3), top = at(2, i / 2 > 1 ? 1 : i / 2);
        const x = i === 0 ? (a[0] + b[0] + c[0]) / 3 : (top[0] + b[0] + c[0]) / 3;
        return <T key={i} p={[x, b[1] - 11]} s="6" size={14} c={HOT} bold />;
      })}
      {[0, 1].map((i) => {
        const a = at(2, i / 2), b = at(2, (i + 1) / 2), c = at(3, (i + 1) / 3);
        return <T key={i} p={[(a[0] + b[0] + c[0]) / 3, a[1] + 22]} s="6" size={14} c={HOT} bold />;
      })}
      <T p={[190, 56]} s="1 枚" size={13} anchor="start" />
      <T p={[228, 106]} s="3 枚" size={13} anchor="start" />
      <T p={[262, 148]} s="5 枚" size={14} c={HOT} anchor="start" />
      <T p={[272, 168]} s="30 cm²" size={16} c={HOT} bold anchor="start" />
      <T p={[304, 206]} s="7 枚" size={13} anchor="start" />
      <T p={[A[0], A[1] - 8]} s="A" />
      <T p={[B[0] - 10, B[1] + 8]} s="B" />
      <T p={[C[0] + 10, C[1] + 8]} s="C" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_41_2>>": S2,
  "<<MGS_41_3>>": S3,
  "<<MGS_41_4>>": S4,
  "<<MGS_41_6>>": S6,
  "<<MGS_41_7>>": S7,
  "<<MGS_41_8>>": S8,
  "<<MGS_41_10>>": S10,
  "<<MGH_41_1>>": H1,
  "<<MGH_41_2>>": H2,
  "<<MGH_41_3>>": H3,
  "<<MGH_41_4>>": H4,
  "<<MGH_41_5>>": H5,
  "<<MGH_41_6>>": H6,
  "<<MGH_41_7>>": H7,
  "<<MGH_41_8>>": H8,
  "<<MGH_41_9>>": H9,
  "<<MGH_41_10>>": H10,
};
