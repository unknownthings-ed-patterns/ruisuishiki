/**
 * 中学幾何 系列31「おうぎ形の弧と面積」：問題の図（MGS_31_*）とヒント3の図（MGH_31_*）。
 * 中心角・弧・面積の比はすべて問題の値から計算してかく。問題の図には与えた条件だけ、ヒント3の図は「見つけたこと」を赤でかき足す。
 */
import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const HOTFILL = "color-mix(in oklch, #d9534f 20%, transparent)";
/** 文字の置き場所（文字の高さの分だけ下げる）。 */
const at = (o: Pt, r: number, a: number, dy = 5): Pt => [pol(o, r, a)[0], pol(o, r, a)[1] + dy];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** おうぎ形（a1→a2・反時計回り）。 */
function Sector({ o, r, a1 = 0, a2, fill = FILL, c = INK, w = 1.5 }: { o: Pt; r: number; a1?: number; a2: number; fill?: string; c?: string; w?: number }) {
  const s = pol(o, r, a1);
  const e = pol(o, r, a2);
  return <path d={`M ${o[0]} ${o[1]} L ${s[0]} ${s[1]} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${e[0]} ${e[1]} Z`} fill={fill} stroke={c} strokeWidth={w} strokeLinejoin="round" />;
}
const Ring = ({ o, r }: { o: Pt; r: number }) => <circle cx={o[0]} cy={o[1]} r={r} fill="none" stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" />;
/** 円を n 等分する半径（うすい点線）。 */
const Spokes = ({ o, r, n }: { o: Pt; r: number; n: number }) => (
  <g>{range(n).map((k) => <L key={k} a={o} b={pol(o, r, (360 / n) * k)} c={MUTED} w={1} dash="4 4" />)}</g>
);

/* ---------- 問題の図 ---------- */

function S2() {
  const O: Pt = [160, 112];
  return (
    <Fig h={234} label="点線の円の一部に色がついたおうぎ形。半径 6 センチメートル、中心角 60 度。面積は はてな" caption="半径 6 cm、中心角 60°。色のついた部分の面積は？">
      <Ring o={O} r={90} />
      <Sector o={O} r={90} a2={60} />
      <Arc o={O} r={20} a1={0} a2={60} />
      <T p={at(O, 35, 30)} s="60°" size={12} />
      <T p={[O[0] + 45, O[1] + 18]} s="6 cm" size={13} />
      <Q p={at(O, 122, 32)} s="? cm²" />
      <Dot p={O} />
    </Fig>
  );
}

function S3() {
  const O: Pt = [170, 112];
  return (
    <Fig h={234} label="点線の円の一部に色がついたおうぎ形。半径 10 センチメートル、中心角 216 度。弧の長さは はてな" caption="半径 10 cm、中心角 216°。弧の長さは？">
      <Ring o={O} r={90} />
      <Sector o={O} r={90} a2={216} />
      <Arc o={O} r={90} a1={0} a2={216} c={ACC} w={3} />
      <Arc o={O} r={20} a1={0} a2={216} />
      <T p={at(O, 38, 100)} s="216°" size={13} />
      <T p={[O[0] + 45, O[1] + 18]} s="10 cm" size={13} />
      <Q p={at(O, 118, 150)} s="? cm" />
      <Dot p={O} />
    </Fig>
  );
}

function S4() {
  const O: Pt = [170, 118];
  return (
    <Fig h={176} label="おうぎ形。半径 8 センチメートル、弧の長さ 6 パイ センチメートル。中心角は はてな" caption="半径 8 cm、弧の長さ 6π cm。中心角は？">
      <Sector o={O} r={96} a2={135} />
      <Arc o={O} r={96} a1={0} a2={135} c={ACC} w={3} />
      <Arc o={O} r={22} a1={0} a2={135} />
      <Q p={at(O, 38, 68)} />
      <T p={[O[0] + 48, O[1] + 18]} s="8 cm" size={13} />
      <T p={at(O, 124, 35)} s="6π cm" c={ACC} bold />
      <Dot p={O} />
    </Fig>
  );
}

function S6() {
  const O: Pt = [170, 104];
  return (
    <Fig h={222} label="おうぎ形。半径 6 センチメートル、面積 24 パイ 平方センチメートル。弧の長さは はてな" caption="半径 6 cm、面積 24π cm²。弧の長さは？">
      <Sector o={O} r={84} a2={240} />
      <Arc o={O} r={84} a1={0} a2={240} c={ACC} w={3} />
      <T p={at(O, 46, 120)} s="24π cm²" />
      <T p={[O[0] + 42, O[1] + 18]} s="6 cm" size={13} />
      <Q p={at(O, 112, 150)} s="? cm" />
      <Dot p={O} />
    </Fig>
  );
}

function S7() {
  const O: Pt = [160, 116];
  return (
    <Fig h={174} label="おうぎ形。弧の長さ 5 パイ センチメートル、面積 20 パイ 平方センチメートル。半径は はてな" caption="弧の長さ 5π cm、面積 20π cm²。半径は？">
      <Sector o={O} r={96} a2={112.5} />
      <Arc o={O} r={96} a1={0} a2={112.5} c={ACC} w={3} />
      <T p={at(O, 54, 56)} s="20π cm²" />
      <Q p={[O[0] + 48, O[1] + 20]} s="? cm" />
      <T p={at(O, 124, 40)} s="5π cm" c={ACC} bold />
      <Dot p={O} />
    </Fig>
  );
}

function S9() {
  const O: Pt = [82, 106];
  const P: Pt = [204, 148];
  return (
    <Fig h={198} label="左に半径 r センチメートルの円、右に半径 2r センチメートルで中心角 90 度のおうぎ形" caption="おうぎ形の面積は、円の面積の何倍？">
      <circle cx={O[0]} cy={O[1]} r={52} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={O} b={[O[0] + 52, O[1]]} />
      <T p={[O[0] + 26, O[1] - 7]} s="r" it />
      <Dot p={O} />
      <Sector o={P} r={104} a2={90} />
      <Sq v={P} p={pol(P, 9, 0)} q={pol(P, 9, 90)} />
      <T p={[P[0] + 52, P[1] + 18]} s="2r" it />
      <T p={[P[0] - 14, P[1] - 47]} s="2r" it />
      <T p={at(P, 28, 45)} s="90°" size={12} />
    </Fig>
  );
}

/* ---------- ヒント3の図 ---------- */

function H1() {
  const O: Pt = [150, 114];
  return (
    <Fig h={240} label="半径 6 センチメートルの円を 6 等分した図。円周は 12 パイ センチメートル。中心角 60 度のおうぎ形はその 1 つ分で、弧は 2 パイ センチメートル" caption="60° は 1 周の 1/6。弧も円周の 1/6">
      <Ring o={O} r={90} />
      <Spokes o={O} r={90} n={6} />
      <Sector o={O} r={90} a2={60} />
      <Arc o={O} r={90} a1={0} a2={60} c={HOT} w={3.4} />
      <Arc o={O} r={20} a1={0} a2={60} />
      <T p={at(O, 35, 30)} s="60°" size={12} />
      <T p={[O[0] + 45, O[1] + 18]} s="6 cm" size={13} />
      <T p={at(O, 118, 30)} s="2π cm" c={HOT} size={15} bold />
      <T p={[O[0] + 78, O[1] + 78]} s="円周 12π cm" size={13} anchor="start" />
      <Dot p={O} />
    </Fig>
  );
}

function H2() {
  const O: Pt = [150, 114];
  return (
    <Fig h={240} label="半径 6 センチメートルの円を 6 等分した図。円の面積は 36 パイ 平方センチメートル。中心角 60 度のおうぎ形はその 1 つ分で、面積は 6 パイ 平方センチメートル" caption="6 等分した 1 つ分。面積も円の 1/6">
      <Ring o={O} r={90} />
      <Spokes o={O} r={90} n={6} />
      <Sector o={O} r={90} a2={60} fill={HOTFILL} c={HOT} w={2} />
      <Arc o={O} r={20} a1={0} a2={60} />
      <T p={at(O, 35, 30)} s="60°" size={12} />
      <T p={[O[0] + 45, O[1] + 18]} s="6 cm" size={13} />
      <T p={at(O, 122, 30)} s="6π cm²" c={HOT} size={15} bold />
      <T p={[O[0] + 78, O[1] + 78]} s="円全体 36π cm²" size={13} anchor="start" />
      <Dot p={O} />
    </Fig>
  );
}

function H3() {
  const O: Pt = [170, 114];
  return (
    <Fig h={240} label="半径 10 センチメートルの円を 5 等分した図。円周は 20 パイ センチメートル。中心角 216 度のおうぎ形はその 3 つ分で、弧は 12 パイ センチメートル" caption="216° は 72° の 3 つ分。弧は円周の 3/5">
      <Ring o={O} r={90} />
      <Sector o={O} r={90} a2={216} />
      <Spokes o={O} r={90} n={5} />
      <Arc o={O} r={90} a1={0} a2={216} c={HOT} w={3.4} />
      <Arc o={O} r={20} a1={0} a2={216} />
      <T p={at(O, 40, 108)} s="216°" size={13} />
      <T p={[O[0] + 45, O[1] + 18]} s="10 cm" size={13} />
      <T p={at(O, 124, 150)} s="12π cm" c={HOT} size={15} bold />
      <T p={[O[0] + 78, O[1] + 78]} s="円周 20π cm" size={13} anchor="start" />
      {[36, 108, 180].map((a, i) => <T key={a} p={at(O, 72, a)} s={String(i + 1)} c={HOT} size={13} bold />)}
      <Dot p={O} />
    </Fig>
  );
}

function H4() {
  const O: Pt = [160, 114];
  return (
    <Fig h={240} label="半径 8 センチメートルの円を 8 等分した図。円周は 16 パイ センチメートル。弧 6 パイ センチメートルはその 3 つ分で、中心角は 135 度" caption="弧は円周の 3/8。だから角も 360° の 3/8">
      <Ring o={O} r={90} />
      <Sector o={O} r={90} a2={135} />
      <Spokes o={O} r={90} n={8} />
      <Arc o={O} r={90} a1={0} a2={135} c={ACC} w={3} />
      <Arc o={O} r={22} a1={0} a2={135} c={HOT} w={2.4} />
      <T p={at(O, 54, 60)} s="135°" c={HOT} bold />
      <T p={[O[0] + 45, O[1] + 18]} s="8 cm" size={13} />
      <T p={at(O, 118, 35)} s="6π cm" c={ACC} bold />
      <T p={[O[0] + 78, O[1] + 78]} s="円周 16π cm" size={13} anchor="start" />
      {[22.5, 67.5, 112.5].map((a, i) => <T key={a} p={at(O, 77, a)} s={String(i + 1)} c={HOT} size={13} bold />)}
      <Dot p={O} />
    </Fig>
  );
}

/** 半径 7・弧 6π を 8 つに切って互い違いに並べる。弧の 1 つおきを赤・青にして、上と下に半分ずつ行くことを見せる。 */
function H5() {
  const u = 10.5;
  const r = 7 * u;
  const n = 8;
  const th = (360 * 6) / 14; // 弧 6π ÷ 円周 14π
  const O: Pt = [180, 100];
  const a0 = 90 - th / 2;
  const d = th / n;
  const h = (d / 2) * (Math.PI / 180);
  const sx = r * Math.sin(h);
  const hy = r * Math.cos(h);
  const X0 = 180 - (sx * (n - 1)) / 2;
  const Yb = 238;
  const col = (i: number) => (i % 2 === 0 ? HOT : ACC);
  return (
    <Fig h={298} label="半径 7 センチメートル、弧 6 パイ センチメートルのおうぎ形を 8 つに切り、互い違いに並べた図。弧は上と下に半分ずつ分かれ、よこは 3 パイ センチメートル、たては 7 センチメートル、面積は 21 パイ 平方センチメートル" caption="弧 6π は、上（赤）と下（青）に半分ずつ">
      {range(n).map((i) => (
        <g key={i}>
          <Sector o={O} r={r} a1={a0 + d * i} a2={a0 + d * (i + 1)} w={1} />
          <Arc o={O} r={r} a1={a0 + d * i} a2={a0 + d * (i + 1)} c={col(i)} w={3.4} />
        </g>
      ))}
      <T p={[O[0] + 84, O[1] - 46]} s="弧 6π cm" size={13} anchor="start" />
      <T p={[O[0] + 48, O[1] + 8]} s="7 cm" size={13} />
      <L a={[180, 116]} b={[180, 134]} c={MUTED} />
      <Head from={[180, 116]} to={[180, 138]} c={MUTED} />
      {range(n).map((i) => {
        const x = X0 + sx * i;
        const up = i % 2 === 0;
        const v: Pt = [x, up ? Yb : Yb - hy];
        const m = up ? 90 : 270;
        return (
          <g key={i}>
            <Sector o={v} r={r} a1={m - d / 2} a2={m + d / 2} w={1} />
            <Arc o={v} r={r} a1={m - d / 2} a2={m + d / 2} c={col(i)} w={3.4} />
          </g>
        );
      })}
      <T p={[180, Yb + 25]} s="3π cm" c={ACC} size={15} bold />
      <T p={[180, Yb - r - 8]} s="3π cm" c={HOT} size={15} bold />
      <Dim a={[X0 - sx - 16, Yb - hy]} b={[X0 - sx - 16, Yb]} />
      <T p={[X0 - sx - 24, Yb - hy / 2 + 5]} s="7 cm" size={13} anchor="end" />
      <T p={[X0 + sx * n + 14, Yb - hy / 2 - 6]} s="3π×7" size={14} anchor="start" />
      <T p={[X0 + sx * n + 14, Yb - hy / 2 + 14]} s="＝21π cm²" size={14} anchor="start" bold />
    </Fig>
  );
}

/** 底辺 ℓ・高さ r の直角三角形（おうぎ形と同じ面積）。v が直角の頂点。 */
function EqTri({ v, l, r, base, height }: { v: Pt; l: number; r: number; base: string; height: string }) {
  const top: Pt = [v[0], v[1] - r];
  const end: Pt = [v[0] + l, v[1]];
  return (
    <g>
      <polygon points={poly(v, top, end)} fill={FILL} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <L a={v} b={end} c={base} w={3.4} />
      <L a={v} b={top} c={height} w={height === HOT ? 3.4 : 1.5} />
      <Sq v={v} p={end} q={top} />
    </g>
  );
}

function H6() {
  const u = 11;
  const O: Pt = [116, 82];
  const V: Pt = [52, 238];
  return (
    <Fig h={286} label="半径 6 センチメートル、面積 24 パイ 平方センチメートルのおうぎ形と、底辺が弧の長さ、高さが 6 センチメートルの三角形。面積は等しく、弧は 8 パイ センチメートル" caption="面積は、底辺 ℓ・高さ 6 の三角形と同じ">
      <Sector o={O} r={6 * u} a2={240} />
      <Arc o={O} r={6 * u} a1={0} a2={240} c={HOT} w={3.4} />
      <T p={at(O, 36, 120)} s="24π cm²" size={13} />
      <T p={[O[0] + 34, O[1] + 18]} s="6 cm" size={13} />
      <T p={[O[0] - 72, O[1] - 26]} s="ℓ" c={HOT} size={16} bold it />
      <Dot p={O} />
      <T p={[212, 62]} s="24π ＝ ½ × ℓ × 6" size={14} anchor="start" />
      <T p={[212, 84]} s="24π ＝ 3ℓ" size={14} anchor="start" />
      <EqTri v={V} l={8 * Math.PI * u} r={6 * u} base={HOT} height={INK} />
      <T p={[V[0] - 7, V[1] - 28]} s="6 cm" size={13} anchor="end" />
      <T p={[V[0] + 70, V[1] - 16]} s="24π cm²" size={13} />
      <T p={[V[0] + 4 * Math.PI * u, V[1] + 21]} s="ℓ ＝ 8π cm" c={HOT} size={15} bold />
    </Fig>
  );
}

function H7() {
  const u = 10;
  const O: Pt = [52, 128];
  const V: Pt = [184, 128];
  return (
    <Fig h={196} label="面積 20 パイ 平方センチメートル、弧 5 パイ センチメートルのおうぎ形と、底辺が 5 パイ センチメートルの三角形。面積は等しく、高さにあたる半径は 8 センチメートル" caption="20π ＝ ½ × 5π × r。赤い長さが r">
      <Sector o={O} r={8 * u} a2={112.5} />
      <Arc o={O} r={8 * u} a1={0} a2={112.5} c={ACC} w={3.4} />
      <L a={O} b={[O[0] + 8 * u, O[1]]} c={HOT} w={3.4} />
      <T p={at(O, 46, 56)} s="20π cm²" size={13} />
      <T p={at(O, 104, 50)} s="5π cm" c={ACC} size={13} bold />
      <T p={[O[0] + 40, O[1] + 20]} s="8 cm" c={HOT} size={15} bold />
      <Dot p={O} />
      <EqTri v={V} l={5 * Math.PI * u} r={8 * u} base={ACC} height={HOT} />
      <T p={[V[0] + 6, V[1] - 86]} s="8 cm" c={HOT} size={15} bold />
      <T p={[V[0] + 45, V[1] - 18]} s="20π cm²" size={13} />
      <T p={[V[0] + 78, V[1] + 20]} s="5π cm" c={ACC} size={13} bold />
    </Fig>
  );
}

function H8() {
  const O: Pt = [180, 112];
  const r = 84;
  return (
    <Fig h={232} label="半径 4 センチメートルの円から 90 度のおうぎ形を切り取った残り。まわりは、中心角 270 度の弧 6 パイ センチメートルと、4 センチメートルの半径 2 本" caption="まわり ＝ 弧 6π ＋ 半径 2 本 ＝ 6π＋8">
      <Arc o={O} r={r} a1={0} a2={90} c={MUTED} w={1} />
      <Sector o={O} r={r} a1={90} a2={360} c="none" />
      <Arc o={O} r={r} a1={90} a2={360} c={HOT} w={3.4} />
      <L a={O} b={pol(O, r, 90)} c={HOT} w={3.4} />
      <L a={O} b={pol(O, r, 0)} c={HOT} w={3.4} />
      <Arc o={O} r={20} a1={90} a2={360} />
      <T p={at(O, 40, 225)} s="270°" size={13} />
      <Sq v={O} p={pol(O, r, 0)} q={pol(O, r, 90)} />
      <T p={at(O, 30, 45)} s="90°" size={12} />
      <T p={[O[0] - 25, O[1] - 40]} s="4 cm" c={HOT} bold />
      <T p={[O[0] + 45, O[1] + 20]} s="4 cm" c={HOT} bold />
      <T p={at(O, 116, 200)} s="6π cm" c={HOT} size={15} bold />
    </Fig>
  );
}

function H9() {
  const O: Pt = [62, 112];
  const P: Pt = [236, 112];
  return (
    <Fig h={252} label="左に半径 r の円、面積 パイ r の 2 乗。右に半径 2r の円、面積 4 パイ r の 2 乗を 4 等分した図。中心角 90 度のおうぎ形はその 1 つ分で、面積 パイ r の 2 乗" caption="半径 2 倍で面積 4 倍、その 1/4 で元どおり">
      <circle cx={O[0]} cy={O[1]} r={46} fill={HOTFILL} stroke={HOT} strokeWidth="2" />
      <L a={O} b={[O[0] + 46, O[1]]} />
      <T p={[O[0] + 24, O[1] - 7]} s="r" it />
      <T p={[O[0], O[1] + 26]} s="πr²" c={HOT} size={15} bold />
      <Dot p={O} />
      <Ring o={P} r={92} />
      <Spokes o={P} r={92} n={4} />
      <Sector o={P} r={92} a2={90} fill={HOTFILL} c={HOT} w={2} />
      <Sq v={P} p={pol(P, 9, 0)} q={pol(P, 9, 90)} />
      <T p={at(P, 28, 45)} s="90°" size={12} />
      <T p={at(P, 58, 45)} s="πr²" c={HOT} size={15} bold />
      <T p={[P[0] + 46, P[1] + 18]} s="2r" it />
      <T p={[P[0], P[1] + 110]} s="円全体 4πr²" size={13} />
    </Fig>
  );
}

function H10() {
  const u = 10.5;
  const s = 10 * u;
  const r = 3 * u;
  const x = 48, y = 74;
  const c: Pt[] = [[x + s, y], [x, y], [x, y + s], [x + s, y + s]];
  const G: Pt = [288, 126];
  return (
    <Fig h={266} label="1 辺 10 センチメートルの正方形の外側を回る円の中心の道。10 センチメートルのまっすぐな線 4 本と、半径 3 センチメートル、中心角 90 度の弧 4 つ。弧を集めると円 1 周で 6 パイ センチメートル" caption="まっすぐ 10×4 と、角の弧 4 つで円 1 周">
      <rect x={x} y={y} width={s} height={s} fill={FILL} stroke={INK} strokeWidth="1.4" />
      <T p={[x + s / 2, y + s - 9]} s="10 cm" size={13} />
      {c.map((p, i) => (
        <g key={i}>
          <Sector o={p} r={r} a1={90 * i} a2={90 * (i + 1)} fill={HOTFILL} c="none" />
          <L a={p} b={pol(p, r, 90 * i)} c={MUTED} w={1} />
          <L a={p} b={pol(p, r, 90 * (i + 1))} c={MUTED} w={1} />
          <Arc o={p} r={r} a1={90 * i} a2={90 * (i + 1)} c={HOT} w={3} />
          <L a={pol(p, r, 90 * (i + 1))} b={pol(c[(i + 1) % 4], r, 90 * (i + 1))} c={ACC} w={3} />
          <Sector o={G} r={r} a1={90 * i} a2={90 * (i + 1)} fill={HOTFILL} c={MUTED} w={1} />
        </g>
      ))}
      <circle cx={x + s / 2} cy={y - r} r={r} fill="none" stroke={MUTED} strokeWidth="1.1" />
      <Dot p={[x + s / 2, y - r]} c={ACC} />
      <L a={[x + s / 2, y - r]} b={[x + s / 2, y]} c={MUTED} w={1} />
      <Dim a={[x + s, y + s + r + 10]} b={[x + s + r, y + s + r + 10]} />
      <T p={[x + s + r / 2, y + s + r + 27]} s="3 cm" size={13} />
      <T p={[x + s + r + 6, y + s / 2 + 5]} s="10 cm" c={ACC} size={13} bold anchor="start" />
      <T p={[x + s / 2, y + s + r + 17]} s="10 cm" c={ACC} size={13} bold />
      <T p={[x + s + 32, y - 25]} s="90°" c={HOT} size={13} bold anchor="start" />
      <circle cx={G[0]} cy={G[1]} r={r} fill="none" stroke={HOT} strokeWidth="3" />
      <T p={[G[0], G[1] - r - 26]} s="角の弧を" size={13} />
      <T p={[G[0], G[1] - r - 9]} s="集めると" size={13} />
      <T p={[G[0], G[1] + r + 20]} s="6π cm" c={HOT} size={15} bold />
      <T p={[G[0], G[1] + r + 58]} s="40＋6π" size={16} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGS_31_2>>": S2,
  "<<MGS_31_3>>": S3,
  "<<MGS_31_4>>": S4,
  "<<MGS_31_6>>": S6,
  "<<MGS_31_7>>": S7,
  "<<MGS_31_9>>": S9,
  "<<MGH_31_1>>": H1,
  "<<MGH_31_2>>": H2,
  "<<MGH_31_3>>": H3,
  "<<MGH_31_4>>": H4,
  "<<MGH_31_5>>": H5,
  "<<MGH_31_6>>": H6,
  "<<MGH_31_7>>": H7,
  "<<MGH_31_8>>": H8,
  "<<MGH_31_9>>": H9,
  "<<MGH_31_10>>": H10,
};
