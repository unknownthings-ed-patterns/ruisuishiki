/**
 * 小5「正多角形」：ヒント3の図 <<EGH_e5_regular_polygon_01_n>>。
 * step1・4・7 は figuresElementary5Solid.tsx と同じ形・同じ向き。正多角形のちょう点は、円周を等しく分けた点を計算で出す。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, INK, L, MUTED, T, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 24%, transparent)";

const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 5];
};
const deg = (v: Pt, p: Pt) => (Math.atan2(v[1] - p[1], p[0] - v[0]) * 180) / Math.PI;
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const ring = (c: Pt, r: number, n: number, start: number): Pt[] => Array.from({ length: n }, (_, k) => pol(c, r, start + (360 * k) / n));

/** 角 p-v-q（180° 未満）の印と、二等分した向きの文字。 */
function Ang({ v, p, q, r = 24, d, s, c = INK, bold = false, size = 14, w = 1.8 }: { v: Pt; p: Pt; q: Pt; r?: number; d?: number; s?: string; c?: string; bold?: boolean; size?: number; w?: number }) {
  const a = deg(v, p);
  const turn = (((deg(v, q) - a) % 360) + 360) % 360;
  const [a1, a2] = turn <= 180 ? [a, a + turn] : [a + turn - 360, a];
  return (
    <g>
      <Arc o={v} r={r} a1={a1} a2={a2} c={c} w={w} />
      {s && <T p={at(v, d ?? r + 18, (a1 + a2) / 2)} s={s} c={c} size={size} bold={bold} />}
    </g>
  );
}
/** 辺のまん中の、等しい長さの印。 */
function Tick({ a, b, c = INK }: { a: Pt; b: Pt; c?: string }) {
  const u = unit(a, b);
  const m = mid(a, b);
  return <L a={[m[0] - u[1] * 5, m[1] + u[0] * 5]} b={[m[0] + u[1] * 5, m[1] - u[0] * 5]} c={c} w={1.8} />;
}
const Shape = ({ ps, fill = FILL, c = INK, w = 1.8 }: { ps: Pt[]; fill?: string; c?: string; w?: number }) => (
  <polygon points={poly(...ps)} fill={fill} stroke={c} strokeWidth={w} strokeLinejoin="round" />
);
const Circle = ({ c, r, stroke = MUTED, w = 1.4 }: { c: Pt; r: number; stroke?: string; w?: number }) => <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={stroke} strokeWidth={w} />;

/** 円の中心のまわりを n こに等しく分けた図。はじめの1つが赤い。 */
function Center({ c, r, n, start, d, name }: { c: Pt; r: number; n: number; start: number; d: number; name: (k: number) => string }) {
  const ps = ring(c, r, n, start);
  const step = 360 / n;
  return (
    <g>
      <Circle c={c} r={r} />
      <Shape ps={ps} />
      <polygon points={poly(c, ps[0], ps[1])} fill={RED_FILL} />
      {ps.map((p, k) => (
        <L key={k} a={c} b={p} c={ACC} w={1.5} />
      ))}
      {ps.map((p, k) => (
        <g key={k}>
          <Tick a={p} b={ps[(k + 1) % n]} />
          <T p={at(c, d, start + step * (k + 0.5))} s={name(k)} c={k === 0 ? HOT : INK} bold={k === 0} size={k === 0 ? 15 : 13} />
        </g>
      ))}
      <Arc o={c} r={24} a1={start} a2={start + step} c={HOT} w={2.6} />
      <Dot p={c} />
    </g>
  );
}

/* step1：正八角形 */
function H1() {
  return (
    <Fig h={266} capSize={14} label="円の中心のまわりを8等分した正八角形。中心の角はどれも45度で、1つが赤い。8つの三角形は合同で、外側の辺の長さもみな等しい" caption="1周360°を、同じ角8つに分ける">
      <Center c={[180, 108]} r={98} n={8} start={0} d={56} name={() => "45°"} />
      <T p={[180, 234]} s="360÷8＝45°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step2：正五角形 */
function H2() {
  return (
    <Fig h={256} capSize={14} label="円の中心のまわりを5等分した正五角形。中心の角はどれも72度で、1つが赤い" caption="1周360°を、同じ角5つに分ける">
      <Center c={[180, 104]} r={94} n={5} start={18} d={46} name={() => "72°"} />
      <T p={[180, 224]} s="360÷5＝72°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step3：正十角形。はじめの角だけ 36°、あとは番号 */
function H3() {
  return (
    <Fig h={278} capSize={14} label="円の中心のまわりを36度ずつに分けた図。1周の中に36度が10こ入り、辺が10本の正十角形になる" caption="1周の中に、36°が10こ入る">
      <Center c={[180, 114]} r={104} n={10} start={0} d={70} name={(k) => (k === 0 ? "36°" : `${k + 1}`)} />
      <T p={[180, 246]} s="360÷36＝10本" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step4：半径7cm の円の中の正六角形 */
function H4() {
  const c: Pt = [180, 118];
  const r = 96;
  const ps = ring(c, r, 6, 0);
  return (
    <Fig h={276} capSize={14} label="半径7センチの円の中の正六角形。上の色のついた三角形は、3つの角がみな60度なので正三角形。外側の辺も半径と同じ7センチで、赤い" caption="角がみな60°だから、正三角形">
      <Circle c={c} r={r} />
      <Shape ps={ps} />
      <polygon points={poly(c, ps[1], ps[2])} fill={RED_FILL} />
      {[0, 3, 4, 5].map((k) => (
        <L key={k} a={c} b={ps[k]} c={ACC} w={1.3} dash="4 4" />
      ))}
      <L a={c} b={ps[1]} />
      <L a={c} b={ps[2]} />
      <L a={ps[1]} b={ps[2]} c={HOT} w={4} />
      {ps.map((p, k) => (
        <Tick key={k} a={p} b={ps[(k + 1) % 6]} c={k === 1 ? HOT : INK} />
      ))}
      <Ang v={c} p={ps[1]} q={ps[2]} s="60°" r={18} d={33} c={HOT} />
      <Ang v={ps[1]} p={ps[2]} q={c} s="60°" r={16} d={33} c={HOT} size={13} />
      <Ang v={ps[2]} p={ps[1]} q={c} s="60°" r={16} d={33} c={HOT} size={13} />
      <T p={[c[0] + 47, c[1] - 34]} s="7cm" />
      <T p={[c[0] - 47, c[1] - 34]} s="7cm" />
      <T p={[c[0], 16]} s="7cm" c={HOT} bold size={16} />
      <Dot p={c} />
      <T p={[180, 244]} s="7×6＝42cm" c={HOT} bold size={15} />
    </Fig>
  );
}
/** 上のちょう点と、となり合う2つの三角形。half はちょう点の角の半分、mid は中心の角。 */
function Corner({ c, r, n, half, whole, center, d, size = 13, arc = 16 }: { c: Pt; r: number; n: number; half: string; whole: string; center: string; d: number; size?: number; arc?: number }) {
  const ps = ring(c, r, n, 90);
  const [top, l, rr] = [ps[0], ps[1], ps[n - 1]];
  return (
    <g>
      <Circle c={c} r={r} />
      <Shape ps={ps} />
      <polygon points={poly(c, top, l)} fill={RED_FILL} />
      <polygon points={poly(c, top, rr)} fill={RED_FILL} />
      {[top, l, rr].map((p, k) => (
        <L key={k} a={c} b={p} c={ACC} w={1.8} />
      ))}
      <Ang v={top} p={l} q={c} s={half} r={arc} d={d} size={size} c={HOT} w={2.2} />
      <Ang v={top} p={rr} q={c} s={half} r={arc} d={d} size={size} c={HOT} w={2.2} />
      <Arc o={c} r={20} a1={90 - 360 / n} a2={90} w={1.8} />
      <T p={[c[0] + 26, c[1] + 4]} s={center} anchor="start" size={13} />
      <T p={[top[0], top[1] - 9]} s={whole} c={HOT} bold size={16} />
      <Dot p={c} />
    </g>
  );
}
/* step5：正八角形の1つの角 */
function H5() {
  return (
    <Fig h={284} capSize={14} label="正八角形の中心と、となり合う3つのちょう点を結んだ図。中心の角は45度。上のちょう点には67.5度の角が2つ集まり、合わせて135度" caption="67.5°が2つ合わさって、1つの角">
      <Corner c={[180, 128]} r={100} n={8} half="67.5°" whole="135°" center="45°" d={40} />
      <T p={[180, 252]} s="(180−45)÷2×2＝135°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step6：正十二角形の1つの角。左＝三角形10こ、右＝中心から */
function H6() {
  const r = 78;
  const a: Pt = [92, 112];
  const ps = ring(a, r, 12, 90);
  return (
    <Fig h={256} capSize={14} label="正十二角形の2つの図。左は、1つのちょう点から対角線を引いて、三角形10こに分けた図。右は、中心の角が30度で、上のちょう点に75度の角が2つ集まり、合わせて150度" caption="どちらの道でも、1つの角は150°">
      <Shape ps={ps} />
      {ps.slice(2, 11).map((p, k) => (
        <L key={k} a={ps[0]} b={p} c={HOT} w={1.6} />
      ))}
      <Dot p={ps[0]} c={HOT} />
      <Corner c={[268, 112]} r={r} n={12} half="75°" whole="150°" center="30°" d={26} arc={11} />
      <T p={[92, 212]} s="180×10÷12＝150" c={HOT} bold size={15} />
      <T p={[268, 212]} s="180−30＝150" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step7：5つの図形 */
function H7() {
  const k = 0.8;
  const y = 52;
  const s = 56 * k;
  const rh = 62;
  const h = (s * Math.sin((rh * Math.PI) / 180)) / 2;
  const w = (s * Math.cos((rh * Math.PI) / 180)) / 2;
  const xs = [58, 130, 200, 262, 324];
  const rect = (x: number, a: number, b: number): Pt[] => [[x - a, y + b], [x + a, y + b], [x + a, y - b], [x - a, y - b]];
  const shapes: { n: string; name: string; ps: Pt[]; side: boolean; angle: boolean }[] = [
    { n: "ア", name: "ひし形", ps: [[xs[0] - s / 2 - w, y + h], [xs[0] + s / 2 - w, y + h], [xs[0] + s / 2 + w, y - h], [xs[0] - s / 2 + w, y - h]], side: true, angle: false },
    { n: "イ", name: "長方形", ps: rect(xs[1], 33 * k, 20 * k), side: false, angle: true },
    { n: "ウ", name: "正三角形", ps: ring([xs[2], y + 8], s / Math.sqrt(3), 3, 90), side: true, angle: true },
    { n: "エ", name: "正方形", ps: rect(xs[3], s / 2, s / 2), side: true, angle: true },
    { n: "オ", name: "五角形", ps: ring([xs[4], y + 3], 34 * k, 5, 90), side: true, angle: true },
  ];
  return (
    <Fig h={202} capSize={14} label="5つの図形をくらべた表。ひし形は、辺は等しいが、角がちがう。長方形は、角は等しいが、辺がちがう。正三角形、正方形、五角形は、辺も角もみな等しく、赤い" caption="両方○なのは、ウ・エ・オの3つ">
      {shapes.map((q, i) => {
        const ok = q.side && q.angle;
        return (
          <g key={q.n}>
            <Shape ps={q.ps} fill={ok ? RED_FILL : FILL} c={ok ? HOT : INK} w={ok ? 2.6 : 1.6} />
            <T p={[xs[i], y + 6]} s={q.n} bold />
            <T p={[xs[i], 102]} s={q.name} size={13} />
            {[q.side, q.angle].map((v, j) => (
              <T key={j} p={[xs[i], 134 + 28 * j]} s={v ? "○" : "×"} c={v ? HOT : INK} bold size={18} />
            ))}
          </g>
        );
      })}
      <T p={[6, 133]} s="辺" anchor="start" bold />
      <T p={[6, 161]} s="角" anchor="start" bold />
      <L a={[4, 112]} b={[356, 112]} c={MUTED} w={1} />
      <L a={[4, 141]} b={[356, 141]} c={MUTED} w={1} />
    </Fig>
  );
}
/** 左へ向きを変えながら進むロボットの道。ちょう点ごとに、まっすぐ先の点線と、変える角。 */
function Walk({ c, r, n, ext, arc }: { c: Pt; r: number; n: number; ext: number; arc: number }) {
  const turn = 360 / n;
  const ps = ring(c, r, n, 270 - turn / 2);
  return (
    <g>
      <Shape ps={ps} />
      {ps.map((p, k) => {
        const head = turn * (k - 1);
        return (
          <g key={k}>
            <L a={p} b={pol(p, ext, head)} c={MUTED} w={1.4} dash="4 3" />
            <Arc o={p} r={arc} a1={head} a2={head + turn} c={HOT} w={2.4} />
          </g>
        );
      })}
      <polygon points={poly(pol(mid(ps[0], ps[1]), 9, 0), pol(mid(ps[0], ps[1]), 8, 140), pol(mid(ps[0], ps[1]), 8, 220))} fill={INK} />
    </g>
  );
}
/* step8：正九角形、1つの角140° */
function H8() {
  const c: Pt = [180, 116];
  const ps = ring(c, 82, 9, 250);
  return (
    <Fig h={276} capSize={14} label="ロボットが正九角形をかく道。どのかどでも、まっすぐ先の点線から次の辺まで、左へ40度向きを変える。その角が赤い。内側の角は140度" caption="回るのは、内側の角ではなく外側の角">
      <Walk c={c} r={82} n={9} ext={42} arc={22} />
      <Ang v={ps[1]} p={ps[0]} q={ps[2]} r={14} c={ACC} />
      <T p={at(ps[1], 30, 110)} s="140°" />
      <T p={at(ps[1], 63, 11)} s="40°" c={HOT} bold size={16} />
      <T p={[c[0], c[1] - 4]} s="1周で360°" />
      <T p={[c[0], c[1] + 16]} s="40°が9回" />
      <T p={[180, 246]} s="180−140＝40°" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step9：24°ずつ → 正十五角形 */
function H9() {
  const c: Pt = [180, 122];
  const n = 15;
  const ps = ring(c, 94, n, 270 - 12);
  return (
    <Fig h={288} capSize={14} label="ロボットが24度ずつ左へ向きを変えて、1周した道。向きを変えたかどは15こで、正十五角形になる" caption="360°の中に、24°が15回">
      <Walk c={c} r={94} n={n} ext={27} arc={20} />
      {ps.map((_, k) => (
        <T key={k} p={at(c, 78, 270 - 12 + 24 * k)} s={`${k === 0 ? 15 : k}`} size={13} />
      ))}
      <T p={at(ps[1], 52, 6)} s="24°" c={HOT} bold size={15} />
      <T p={[c[0], c[1] + 5]} s="1周で360°" />
      <T p={[180, 257]} s="360÷24＝15" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step10：半径10cm の円と正六角形 */
function H10() {
  const c: Pt = [92, 90];
  const r = 80;
  const ps = ring(c, r, 6, 0);
  const u = 5;
  const x = 23;
  return (
    <Fig h={312} capSize={14} label="半径10センチの円の中の正六角形。1つの辺は半径と同じ10センチ。まっすぐのばすと、円周は62.8センチ、正六角形のまわりは60センチで、ちがいの2.8センチが赤い" caption="直径の3.14倍と、3倍のちがい">
      <path d={`M ${c[0] - r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] + r} ${c[1]} A ${r} ${r} 0 1 0 ${c[0] - r} ${c[1]} Z M ${ps.map((p) => p.join(" ")).join(" L ")} Z`} fill={RED_FILL} fillRule="evenodd" />
      <Circle c={c} r={r} stroke={HOT} w={2.4} />
      <Shape ps={ps} c={ACC} w={2.4} />
      <L a={c} b={ps[1]} />
      <L a={c} b={ps[2]} />
      <Dot p={c} />
      <T p={[c[0] + 38, c[1] - 26]} s="10cm" size={13} />
      <T p={[c[0] - 38, c[1] - 26]} s="10cm" size={13} />
      <T p={[c[0], c[1] - 52]} s="10cm" bold size={13} />
      <T p={[192, 54]} s="円周" anchor="start" c={HOT} bold />
      <T p={[192, 74]} s="20×3.14＝62.8cm" anchor="start" />
      <T p={[192, 112]} s="正六角形のまわり" anchor="start" c={ACC} bold />
      <T p={[192, 132]} s="10×6＝60cm" anchor="start" />
      <T p={[x, 202]} s="円周 62.8cm" anchor="start" />
      <L a={[x, 212]} b={[x + 62.8 * u, 212]} c={HOT} w={4} />
      <T p={[x, 236]} s="正六角形 60cm" anchor="start" />
      <L a={[x, 246]} b={[x + 60 * u, 246]} c={ACC} w={4} />
      <L a={[x + 60 * u, 206]} b={[x + 60 * u, 252]} c={MUTED} w={1.2} dash="3 3" />
      <rect x={x + 60 * u} y={206} width={2.8 * u} height={12} fill={HOT} />
      <T p={[x + 60 * u + 8, 200]} s="2.8cm" c={HOT} bold size={14} />
      <T p={[180, 280]} s="62.8−60＝2.8cm" c={HOT} bold size={15} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_regular_polygon_01_1>>": H1,
  "<<EGH_e5_regular_polygon_01_2>>": H2,
  "<<EGH_e5_regular_polygon_01_3>>": H3,
  "<<EGH_e5_regular_polygon_01_4>>": H4,
  "<<EGH_e5_regular_polygon_01_5>>": H5,
  "<<EGH_e5_regular_polygon_01_6>>": H6,
  "<<EGH_e5_regular_polygon_01_7>>": H7,
  "<<EGH_e5_regular_polygon_01_8>>": H8,
  "<<EGH_e5_regular_polygon_01_9>>": H9,
  "<<EGH_e5_regular_polygon_01_10>>": H10,
};
