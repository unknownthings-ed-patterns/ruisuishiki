/**
 * 中学幾何 系列44「円の接線と2つの円」：問題の図 <<MGS_44_n>> とヒント3の図 <<MGH_44_n>>。
 * 土台の形は figuresMiddleGeo44.tsx と同じ。座標はすべて問題の値から計算する。
 * step10 の問題の図は、2 つの円を並べて置くと「外接している」が見えてしまうので、円と 8 cm を別々に見せる。
 */

import type { ReactElement } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, Tick, foot, pol, poly, rad, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const at = (c: Pt, r: number, a: number): Pt => {
  const p = pol(c, r, a);
  return [p[0], p[1] + 5];
};
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** 線分 ab の中ほどから、点 o と反対側へ d だけ離れた文字の位置。 */
const outer = (a: Pt, b: Pt, o: Pt, d: number): Pt => {
  const m = mix(a, b, 0.5);
  const u = unit(foot(o, a, b), o);
  return [m[0] - u[0] * d, m[1] - u[1] * d + 5];
};
const Circle = ({ o, r, c = INK, fill = "none", dash, w = 1.5 }: { o: Pt; r: number; c?: string; fill?: string; dash?: string; w?: number }) => (
  <circle cx={o[0]} cy={o[1]} r={r} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} />
);

/* ---------- step1〜3：外の点 P からの 2 本の接線。p＝∠APB ---------- */

function twoTangents(p: number) {
  const O: Pt = [250, 116];
  const r = 72;
  const P: Pt = [O[0] - r / Math.sin(rad(p / 2)), O[1]];
  const A = pol(O, r, 90 + p / 2), B = pol(O, r, 270 - p / 2);
  return { O, r, P, A, B };
}
function Names({ p }: { p: number }) {
  const { O, P, A, B } = twoTangents(p);
  return (
    <g>
      <Dot p={O} />
      <Dot p={P} />
      <T p={[O[0] + 13, O[1] + 5]} s="O" />
      <T p={[P[0] - 13, P[1] + 5]} s="P" />
      <T p={[A[0] - 3, A[1] - 9]} s="A" />
      <T p={[B[0] - 3, B[1] + 20]} s="B" />
    </g>
  );
}

/** 角の図（step1・3）。ask＝求める角。 */
function Angle({ p, ask, hint = false }: { p: number; ask: "O" | "P"; hint?: boolean }) {
  const { O, r, P, A, B } = twoTangents(p);
  const o = 180 - p;
  const askO = ask === "O";
  return (
    <Fig
      h={240}
      label={
        hint
          ? `円 O と外の点 P からの 2 本の接線。接点 A と B のところに、半径と接線の直角の印が赤い。角 APB は ${p} 度、角 AOB は ${o} 度`
          : `円 O と、外の点 P からの 2 本の接線。接点は A と B。角 ${askO ? "APB" : "AOB"} は ${askO ? p : o} 度。角 ${askO ? "AOB" : "APB"} は はてな`
      }
      caption={hint ? "接線と半径は垂直。A と B に 90° が 2 つ" : `PA・PB は接線、∠AOB = ${o}°。∠APB は？`}
    >
      {hint && <polygon points={poly(P, A, O, B)} fill={FILL} stroke="none" />}
      <Circle o={O} r={r} />
      <L a={P} b={mix(P, A, 1.25)} c={ACC} w={1.8} />
      <L a={P} b={mix(P, B, 1.25)} c={ACC} w={1.8} />
      <L a={O} b={A} c={INK} w={hint ? 1.8 : 1.3} dash={hint ? undefined : "4 3"} />
      <L a={O} b={B} c={INK} w={hint ? 1.8 : 1.3} dash={hint ? undefined : "4 3"} />
      <Arc o={P} r={28} a1={-p / 2} a2={p / 2} c={askO ? INK : hint ? HOT : ACC} />
      <Arc o={O} r={20} a1={90 + p / 2} a2={270 - p / 2} c={askO ? HOT : INK} />
      {hint ? (
        <g>
          <Sq v={A} p={P} q={O} c={HOT} />
          <Sq v={B} p={P} q={O} c={HOT} />
          <T p={at(A, 32, 225 + p / 2)} s="90°" c={HOT} />
          <T p={at(B, 32, 135 - p / 2)} s="90°" c={HOT} />
          <T p={at(P, 50, 0)} s={`${p}°`} c={askO ? INK : HOT} size={askO ? 13 : 15} bold={!askO} />
          <T p={at(O, 45, 180)} s={`${o}°`} c={askO ? HOT : INK} size={askO ? 15 : 13} bold={askO} />
        </g>
      ) : (
        <g>
          <Q p={at(P, 41, 0)} />
          <T p={at(O, 38, 180)} s={`${o}°`} size={13} />
        </g>
      )}
      <Names p={p} />
    </Fig>
  );
}
const H1 = () => <Angle p={50} ask="O" hint />;
const S3 = () => <Angle p={62} ask="P" />;
const H3 = () => <Angle p={62} ask="P" hint />;

/** 接線の長さ（step2）。 */
function Length({ hint = false }: { hint?: boolean }) {
  const { O, r, P, A, B } = twoTangents(50);
  const c = hint ? HOT : ACC;
  return (
    <Fig
      h={240}
      label={hint ? "円 O と外の点 P からの 2 本の接線に、線分 PO をかき足した図。直角三角形 PAO と PBO は、斜辺 PO が共通で OA と OB が等しい。PA も PB も 7 センチメートル" : "円 O と、外の点 P からの 2 本の接線。接点は A と B。PA は 7 センチメートル。PB は はてな"}
      caption={hint ? "△PAO と △PBO はぴったり重なる" : "PA・PB は接線。PA = 7 cm、PB は？"}
    >
      {hint && <polygon points={poly(P, A, O, B)} fill={FILL} stroke="none" />}
      <Circle o={O} r={r} />
      <L a={P} b={mix(P, A, 1.25)} c={ACC} w={1.4} />
      <L a={P} b={mix(P, B, 1.25)} c={ACC} w={1.4} />
      <L a={P} b={A} c={c} w={hint ? 3 : 1.8} />
      <L a={P} b={B} c={c} w={hint ? 3 : 1.8} />
      <T p={outer(P, A, O, 21)} s="7 cm" c={hint ? HOT : INK} size={13} />
      {hint ? (
        <g>
          <L a={P} b={O} c={ACC} w={2} dash="6 4" />
          <L a={O} b={A} w={1.8} />
          <L a={O} b={B} w={1.8} />
          <Tick a={O} b={A} />
          <Tick a={O} b={B} />
          <Sq v={A} p={P} q={O} c={HOT} />
          <Sq v={B} p={P} q={O} c={HOT} />
          <T p={outer(P, B, O, 23)} s="7 cm" c={HOT} size={15} bold />
        </g>
      ) : (
        <Q p={outer(P, B, O, 20)} s="? cm" />
      )}
      <Names p={50} />
    </Fig>
  );
}
const S2 = () => <Length />;
const H2 = () => <Length hint />;

/* ---------- step4：三角形の内接円。接線の長さ x・y・z ---------- */

function H4() {
  const s = 24;
  const X = (x: number, y: number): Pt => [48 + s * x, 226 - s * y];
  const h = Math.sqrt(63), r = Math.sqrt(7);
  const A = X(9, h), B = X(0, 0), C = X(10, 0), I = X(7, r);
  const D = mix(A, B, 5 / 12), E = X(7, 0), F = mix(C, A, 3 / 8);
  const seg = (a: Pt, b: Pt, c: string, t: string) => (
    <g>
      <L a={a} b={b} c={c} w={3.4} />
      <T p={outer(a, b, I, 13)} s={t} c={c} size={16} bold it />
    </g>
  );
  return (
    <Fig h={274} label="三角形 ABC と内接円。接点は D、E、F。AD と AF がどちらも x、BD と BE がどちらも y、CE と CF がどちらも z。x たす y は 12、y たす z は 10、z たす x は 8 で、x は 5 センチメートル" caption="同じ頂点からの 2 本は等しい。x・y・z が 2 本ずつ">
      <Circle o={I} r={s * r} c={MUTED} fill={FILL} />
      {seg(A, D, HOT, "x")}
      {seg(A, F, HOT, "x")}
      {seg(B, D, ACC, "y")}
      {seg(B, E, ACC, "y")}
      {seg(C, E, INK, "z")}
      {seg(C, F, INK, "z")}
      {[D, E, F].map((p, k) => (
        <circle key={k} cx={p[0]} cy={p[1]} r="3.6" fill="var(--background)" stroke={INK} strokeWidth="1.4" />
      ))}
      <T p={[A[0] + 4, A[1] - 8]} s="A" />
      <T p={[B[0] - 13, B[1] + 5]} s="B" />
      <T p={[C[0] + 13, C[1] + 6]} s="C" />
      <T p={[D[0] - 9, D[1] - 9]} s="D" size={13} />
      <T p={[E[0], E[1] + 19]} s="E" size={13} />
      <T p={[F[0] + 13, F[1] + 3]} s="F" size={13} />
      <T p={[16, 32]} s="AB：x ＋ y ＝ 12" size={13} anchor="start" />
      <T p={[16, 54]} s="BC：y ＋ z ＝ 10" size={13} anchor="start" />
      <T p={[16, 76]} s="CA：z ＋ x ＝ 8" size={13} anchor="start" />
      <T p={[16, 102]} s="AD ＝ x ＝ 5 cm" size={14} c={HOT} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step5：28・45・53 の直角三角形の内接円 ---------- */

function Right({ hint = false }: { hint?: boolean }) {
  const s = 6;
  const X = (x: number, y: number): Pt => [64 + s * x, 202 - s * y];
  const C = X(0, 0), A = X(0, 28), B = X(45, 0), I = X(10, 10);
  const K = foot(I, A, B), M = X(10, 0), N = X(0, 10);
  return (
    <Fig
      h={250}
      label={hint ? "直角をはさむ辺が 28 と 45、斜辺が 53 センチメートルの直角三角形。内接円の中心 I と 3 つの頂点を結び、3 つの三角形に分けた図。I から 3 辺への半径 r は、どれも辺に垂直で 10 センチメートル" : "直角をはさむ辺が 28 と 45、斜辺が 53 センチメートルの直角三角形と、その内接円。半径は はてな"}
      caption={hint ? "I で 3 つに分けると、どれも高さが r" : "3 辺に接する円。半径は何 cm？"}
    >
      <Circle o={I} r={10 * s} c={ACC} fill={FILL} />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <Sq v={C} p={A} q={B} />
      {hint ? (
        <g>
          <L a={I} b={A} c={ACC} w={1.5} dash="5 4" />
          <L a={I} b={B} c={ACC} w={1.5} dash="5 4" />
          <L a={I} b={C} c={ACC} w={1.5} dash="5 4" />
          <L a={I} b={K} c={HOT} w={2.4} />
          <L a={I} b={M} c={HOT} w={2.4} />
          <L a={I} b={N} c={HOT} w={2.4} />
          <Sq v={K} p={A} q={I} c={HOT} />
          <Sq v={M} p={B} q={I} c={HOT} />
          <Sq v={N} p={A} q={I} c={HOT} />
          <T p={[(I[0] + N[0]) / 2, I[1] - 6]} s="r" c={HOT} size={15} bold it />
          <T p={[I[0] + 9, (I[1] + M[1]) / 2 + 7]} s="r" c={HOT} size={15} bold it />
          <T p={[(I[0] + K[0]) / 2 + 12, (I[1] + K[1]) / 2 + 8]} s="r" c={HOT} size={15} bold it />
          <T p={[244, 56]} s="r ＝ 10 cm" c={HOT} size={15} bold anchor="start" />
          <T p={at(I, 22, 84)} s="I" />
        </g>
      ) : (
        <g>
          <L a={I} b={pol(I, 10 * s, 318)} c={ACC} w={1.6} dash="4 3" />
          <Q p={[I[0] + 33, I[1] + 10]} />
        </g>
      )}
      <Dot p={I} />
      <T p={[C[0] - 9, 118]} s="28 cm" size={13} anchor="end" />
      <T p={[(C[0] + B[0]) / 2, C[1] + 20]} s="45 cm" size={13} />
      <T p={outer(A, B, I, 26)} s="53 cm" size={13} />
    </Fig>
  );
}
const S5 = () => <Right />;
const H5 = () => <Right hint />;

/* ---------- step6：円に外接する四角形。接線の長さ 3・5・6・4（半径 √19） ---------- */

function Quad({ hint = false }: { hint?: boolean }) {
  const O: Pt = [172, 132];
  const u = 20;
  const r = Math.sqrt(19);
  const w = (t: number) => (Math.atan(t / r) * 180) / Math.PI;
  const k = { bc: 270, ab: 270 - 2 * w(5), da: 270 - 2 * w(5) - 2 * w(3), cd: 270 + 2 * w(6) };
  const V = (t: number, a: number) => pol(O, u * Math.hypot(t, r), a);
  const A = V(3, k.ab - w(3)), B = V(5, 270 - w(5)), C = V(6, 270 + w(6)), D = V(4, k.da - w(4));
  const [ab, bc, cd, da] = [k.ab, k.bc, k.cd, k.da].map((a) => pol(O, u * r, a));
  const seg = (a: Pt, b: Pt, c: string, t: string) => (
    <g>
      <L a={a} b={b} c={c} w={3} />
      <T p={outer(a, b, O, 13)} s={t} c={c} size={15} bold it />
    </g>
  );
  return (
    <Fig
      h={286}
      label={hint ? "円に外接する四角形 ABCD。頂点 A からの接線の長さは a、B からは b、C からは c、D からは d で、2 本ずつ等しい。AB と CD が青、BC と DA が赤。AB は 8、BC は 11、CD は 10、DA は 7 センチメートル" : "4 つの辺がどれも 1 つの円に接している四角形 ABCD。AB は 8、BC は 11、CD は 10 センチメートル。DA は はてな"}
      caption={hint ? "青 2 辺も赤 2 辺も、和は a＋b＋c＋d" : "4 つの辺が 1 つの円に接する。DA は？"}
    >
      <Circle o={O} r={u * r} c={hint ? MUTED : ACC} fill={FILL} />
      {hint ? (
        <g>
          {seg(A, ab, ACC, "a")}
          {seg(ab, B, ACC, "b")}
          {seg(C, cd, ACC, "c")}
          {seg(cd, D, ACC, "d")}
          {seg(B, bc, HOT, "b")}
          {seg(bc, C, HOT, "c")}
          {seg(D, da, HOT, "d")}
          {seg(da, A, HOT, "a")}
          {[ab, bc, cd, da].map((p, i) => (
            <circle key={i} cx={p[0]} cy={p[1]} r="3.6" fill="var(--background)" stroke={INK} strokeWidth="1.4" />
          ))}
        </g>
      ) : (
        <polygon points={poly(A, B, C, D)} fill="none" stroke={INK} strokeWidth="1.6" />
      )}
      <T p={outer(A, B, O, hint ? 32 : 26)} s="8 cm" size={13} />
      <T p={outer(B, C, O, hint ? 29 : 18)} s="11 cm" size={13} />
      <T p={outer(C, D, O, hint ? 34 : 28)} s="10 cm" size={13} />
      {hint ? <T p={outer(D, A, O, 29)} s="7 cm" c={HOT} size={15} bold /> : <Q p={outer(D, A, O, 18)} s="? cm" />}
      <T p={[A[0] - 10, A[1] - 4]} s="A" />
      <T p={[B[0] - 11, B[1] + 9]} s="B" />
      <T p={[C[0] + 12, C[1] + 9]} s="C" />
      <T p={[D[0] + 9, D[1] - 6]} s="D" />
    </Fig>
  );
}
const S6 = () => <Quad />;
const H6 = () => <Quad hint />;

/* ---------- step7：内接する 2 円（半径 9・4） ---------- */

function H7() {
  const u = 11;
  const O: Pt = [150, 118], O1: Pt = [150 + 5 * u, 118], S: Pt = [150 + 9 * u, 118];
  return (
    <Fig h={252} label="半径 9 センチメートルの円 O の内側に、半径 4 センチメートルの円 O プライムが点 T で接している。T での共通の接線 l をかき足すと、OT も O プライム T も l に垂直で、O、O プライム、T は一直線。OO プライムは 5 センチメートル" caption="O、O′、T は一直線。9 − 4 ＝ 5">
      <Circle o={O} r={9 * u} />
      <Circle o={O1} r={4 * u} c={ACC} fill={FILL} />
      <L a={[S[0], 16]} b={[S[0], 220]} c={HOT} w={2} />
      <T p={[S[0] + 11, 28]} s="ℓ" c={HOT} it />
      <L a={O} b={O1} c={HOT} w={3} />
      <L a={O1} b={S} c={ACC} w={3} />
      <Sq v={S} p={O} q={[S[0], 0]} c={HOT} />
      <T p={[184, 109]} s="5 cm" c={HOT} size={14} bold />
      <T p={[(O1[0] + S[0]) / 2 - 1, 105]} s="4 cm" c={ACC} size={12} bold />
      <Dim a={[O[0], 178]} b={[S[0], 178]} />
      <L a={O} b={[O[0], 184]} c={MUTED} w={1} dash="2 3" />
      <T p={[188, 195]} s="9 cm" size={13} />
      <Dot p={O} />
      <Dot p={O1} />
      <Dot p={S} c={HOT} />
      <T p={[O[0] - 11, 123]} s="O" />
      <T p={[O1[0] + 1, 137]} s="O′" />
      <T p={[S[0] + 12, 123]} s="T" />
    </Fig>
  );
}

/* ---------- step8：外接する 2 円（半径 9・4） ---------- */

function Outer({ hint = false }: { hint?: boolean }) {
  const u = 12;
  const O: Pt = [128, 124], S: Pt = [128 + 9 * u, 124], O1: Pt = [128 + 13 * u, 124];
  return (
    <Fig
      h={272}
      label={hint ? "外接する円 O と円 O プライム。接点 T での共通の接線 l をかき足すと、OT も O プライム T も l に垂直で、O、T、O プライムは一直線。9 センチメートルと 4 センチメートルをたして 13 センチメートル" : "半径 9 センチメートルの円 O と半径 4 センチメートルの円 O プライムが、たがいに外側にあって 1 点で接している。OO プライムは はてな"}
      caption={hint ? "T は O と O′ のあいだ。9 ＋ 4 ＝ 13" : "2 つの円は外側で接している。OO′ は？"}
    >
      <Circle o={O} r={9 * u} />
      <Circle o={O1} r={4 * u} c={ACC} fill={FILL} />
      {hint ? (
        <g>
          <L a={[S[0], 20]} b={[S[0], 218]} c={HOT} w={2} />
          <T p={[S[0] + 11, 32]} s="ℓ" c={HOT} it />
          <L a={O} b={S} w={3} />
          <L a={S} b={O1} c={ACC} w={3} />
          <Sq v={S} p={O} q={[S[0], 0]} c={HOT} />
          <T p={[(O[0] + S[0]) / 2, 114]} s="9 cm" size={13} bold />
          <T p={[(S[0] + O1[0]) / 2 + 2, 114]} s="4 cm" c={ACC} size={13} bold />
          <Dim a={[O[0], 190]} b={[O1[0], 190]} />
          <L a={O} b={[O[0], 196]} c={MUTED} w={1} dash="2 3" />
          <L a={O1} b={[O1[0], 196]} c={MUTED} w={1} dash="2 3" />
          <T p={[164, 209]} s="13 cm" c={HOT} size={15} bold />
          <Dot p={S} c={HOT} />
          <T p={[S[0] - 10, 142]} s="T" />
        </g>
      ) : (
        <g>
          <L a={O} b={O1} c={ACC} w={2.4} />
          <Q p={[(O[0] + S[0]) / 2 + 6, 146]} s="? cm" />
          <L a={O} b={pol(O, 9 * u, 135)} w={1.2} dash="4 3" />
          <T p={[pol(O, 54, 135)[0] + 24, pol(O, 54, 135)[1] - 2]} s="9 cm" size={13} />
          <L a={O1} b={pol(O1, 4 * u, 100)} c={ACC} w={1.2} dash="4 3" />
          <T p={[O1[0] + 18, 104]} s="4 cm" c={ACC} size={12} />
        </g>
      )}
      <Dot p={O} />
      <Dot p={O1} />
      <T p={[O[0] - 11, 130]} s="O" />
      <T p={[O1[0] + 13, 130]} s="O′" />
    </Fig>
  );
}
const S8 = () => <Outer />;
const H8 = () => <Outer hint />;

/* ---------- step9：2 点で交わる 2 円（半径 10・4） ---------- */

function S9() {
  const u = 11;
  const O: Pt = [152, 122], O1: Pt = [152 + 11 * u, 122];
  return (
    <Fig h={264} label="半径 10 センチメートルの円と半径 4 センチメートルの円が 2 点で交わっている。中心間の距離は はてなで、整数" caption="2 点で交わる 2 つの円。中心間の距離は整数">
      <Circle o={O} r={10 * u} />
      <Circle o={O1} r={4 * u} c={ACC} fill={FILL} />
      <L a={O} b={O1} c={ACC} w={2.4} />
      <Q p={[(O[0] + O1[0]) / 2 - 8, 144]} s="? cm" />
      <L a={O} b={pol(O, 10 * u, 135)} w={1.2} dash="4 3" />
      <T p={[pol(O, 55, 135)[0] + 27, pol(O, 55, 135)[1] - 2]} s="10 cm" size={13} />
      <L a={O1} b={pol(O1, 4 * u, 0)} c={ACC} w={1.2} dash="4 3" />
      <T p={[O1[0] + 22, 115]} s="4 cm" c={ACC} size={12} />
      <Dot p={O} />
      <Dot p={O1} />
    </Fig>
  );
}

function H9() {
  const u = 9.5;
  const O: Pt = [142, 106];
  const x = (d: number) => 180 + (d - 10) * 28;
  const y = 236;
  const place = (d: number, c: string, dash?: string) => (
    <g>
      <Circle o={[O[0] + d * u, O[1]]} r={4 * u} c={c} dash={dash} w={dash ? 1.4 : 2} />
      <Dot p={[O[0] + d * u, O[1]]} c={c} />
    </g>
  );
  return (
    <Fig h={296} label="半径 10 センチメートルの円に対して、半径 4 センチメートルの円を、内接する位置から外接する位置まで動かした図。下の数直線で、中心間の距離 6 は内接、14 は外接、あいだの 7 から 13 までの整数 7 つが赤い" caption="内接 6 と外接 14 は入らない。あいだの 7 通り">
      <Circle o={O} r={10 * u} />
      {place(6, ACC, "4 3")}
      {place(14, ACC, "4 3")}
      {place(10, HOT)}
      <L a={O} b={pol(O, 10 * u, 135)} w={1.2} dash="4 3" />
      <T p={[pol(O, 48, 135)[0] + 26, pol(O, 48, 135)[1] - 4]} s="10 cm" size={13} />
      <L a={[O[0] + 14 * u, O[1]]} b={pol([O[0] + 14 * u, O[1]], 4 * u, 0)} c={ACC} w={1.2} dash="4 3" />
      <T p={[O[0] + 16.2 * u, O[1] - 7]} s="4 cm" c={ACC} size={12} />
      <Dot p={O} />
      <L a={[x(5.3), y]} b={[x(14.7), y]} w={1.3} />
      <L a={[x(6), y]} b={[x(14), y]} c={HOT} w={3} />
      {[7, 8, 9, 10, 11, 12, 13].map((d) => (
        <g key={d}>
          <Dot p={[x(d), y]} c={HOT} />
          <T p={[x(d), y + 20]} s={`${d}`} c={HOT} size={13} bold />
        </g>
      ))}
      {[6, 14].map((d) => (
        <g key={d}>
          <circle cx={x(d)} cy={y} r="4.2" fill="var(--background)" stroke={ACC} strokeWidth="1.6" />
          <T p={[x(d), y + 20]} s={`${d}`} c={ACC} size={13} />
          <T p={[x(d), y - 12]} s={d === 6 ? "内接" : "外接"} c={ACC} size={12} />
        </g>
      ))}
      <T p={[x(10), y - 12]} s="中心間の距離（cm）" size={12} />
    </Fig>
  );
}

/* ---------- step10：共通接線の本数（半径 6・2、中心間 8） ---------- */

function S10() {
  const u = 11;
  const a: Pt = [92, 88], b: Pt = [268, 48];
  return (
    <Fig h={208} label="材料の図。半径 6 センチメートルの円、半径 2 センチメートルの円、中心間の距離 8 センチメートルの線分が、別々にかいてある" caption="中心を 8 cm はなして置くと、どんな図になる？">
      <Circle o={a} r={6 * u} />
      <L a={a} b={pol(a, 6 * u, 0)} w={1.2} dash="4 3" />
      <T p={[a[0] + 33, a[1] - 7]} s="6 cm" size={13} />
      <Dot p={a} />
      <L a={[180, 14]} b={[180, 170]} c={MUTED} w={1} dash="3 4" />
      <Circle o={b} r={2 * u} c={ACC} fill={FILL} />
      <L a={b} b={pol(b, 2 * u, 0)} c={ACC} w={1.2} dash="4 3" />
      <Dot p={b} c={ACC} />
      <T p={[b[0] + 45, b[1] + 5]} s="2 cm" c={ACC} size={13} />
      <L a={[196, 96]} b={[344, 96]} c={MUTED} w={1} dash="3 4" />
      <T p={[268, 124]} s="中心間の距離" size={13} />
      <L a={[268 - 4 * u, 140]} b={[268 + 4 * u, 140]} w={2} />
      <Dot p={[268 - 4 * u, 140]} />
      <Dot p={[268 + 4 * u, 140]} c={ACC} />
      <T p={[268, 160]} s="8 cm" size={13} />
    </Fig>
  );
}

function H10() {
  const u = 17;
  const O: Pt = [112, 142], S: Pt = [112 + 6 * u, 142], O1: Pt = [112 + 8 * u, 142];
  // 半径の差 4・中心間 8 なので、接点の向きは中心を結ぶ線から 60°
  const up = pol(O, 6 * u, 60), up1 = pol(O1, 2 * u, 60), dn = pol(O, 6 * u, -60), dn1 = pol(O1, 2 * u, -60);
  return (
    <Fig h={308} label="半径 6 センチメートルと 2 センチメートルの円が、中心間 8 センチメートルで外接している。上と下から同じ側ではさむ共通接線が 2 本、接点を通って中心を結ぶ直線に垂直な共通接線が 1 本で、合わせて 3 本" caption="6 ＋ 2 ＝ 8 なので外接。共通接線は 3 本">
      <Circle o={O} r={6 * u} />
      <Circle o={O1} r={2 * u} c={ACC} fill={FILL} />
      <L a={mix(up, up1, -0.55)} b={mix(up, up1, 1.75)} c={HOT} w={2.2} />
      <L a={mix(dn, dn1, -0.55)} b={mix(dn, dn1, 1.75)} c={HOT} w={2.2} />
      <L a={[S[0], 24]} b={[S[0], 260]} c={HOT} w={2.2} />
      <L a={O} b={S} w={2} />
      <L a={S} b={O1} c={ACC} w={2} />
      <Sq v={S} p={O} q={[S[0], 0]} c={HOT} />
      <T p={[(O[0] + S[0]) / 2 - 4, 134]} s="6 cm" size={13} />
      <T p={[(S[0] + O1[0]) / 2 + 1, 135]} s="2 cm" c={ACC} size={11} />
      <Dim a={[O[0], 168]} b={[O1[0], 168]} />
      <T p={[(O[0] + S[0]) / 2, 185]} s="8 cm" size={13} />
      <Dot p={O} />
      <Dot p={O1} c={ACC} />
      <Dot p={S} c={HOT} />
      <T p={[mix(up, up1, 1)[0] + 12, mix(up, up1, 1)[1] - 8]} s="①" c={HOT} size={16} bold />
      <T p={[mix(dn, dn1, 1)[0] + 12, mix(dn, dn1, 1)[1] + 20]} s="②" c={HOT} size={16} bold />
      <T p={[S[0] + 14, 36]} s="③" c={HOT} size={16} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<MGH_44_1>>": H1,
  "<<MGS_44_2>>": S2,
  "<<MGH_44_2>>": H2,
  "<<MGS_44_3>>": S3,
  "<<MGH_44_3>>": H3,
  "<<MGH_44_4>>": H4,
  "<<MGS_44_5>>": S5,
  "<<MGH_44_5>>": H5,
  "<<MGS_44_6>>": S6,
  "<<MGH_44_6>>": H6,
  "<<MGH_44_7>>": H7,
  "<<MGS_44_8>>": S8,
  "<<MGH_44_8>>": H8,
  "<<MGS_44_9>>": S9,
  "<<MGH_44_9>>": H9,
  "<<MGS_44_10>>": S10,
  "<<MGH_44_10>>": H10,
};
