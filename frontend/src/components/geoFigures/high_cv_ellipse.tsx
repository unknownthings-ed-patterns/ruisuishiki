/** 高校・いろいろな曲線「楕円」：問題の図（HGS）とヒント3の図（HGH）。座標はすべて問題の値から計算する。 */

import type { ComponentProps, ReactElement } from "react";
import { ACC, Dim, Dot, Fig, HOT, INK, L, MUTED, Q, Sq, T, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Axes, at } from "./highCoordKit";
import type { Plane } from "./highCoordKit";

type Lab = Omit<ComponentProps<typeof T>, "p"> & { g: Plane; x: number; y: number; dx?: number; dy?: number };
/** 座標 (x, y) の点から画面で (dx, dy) ずらした所に置く文字。 */
const Lb = ({ g, x, y, dx = 0, dy = 0, ...r }: Lab) => <T p={[at(g, x, y)[0] + dx, at(g, x, y)[1] + dy]} {...r} />;
/** 赤い太字（見つけたこと）。 */
const Hb = ({ size = 15, ...r }: Lab) => <Lb c={HOT} bold size={size} {...r} />;
/** 座標で両端を決める線分。 */
const Sg = ({ g, a, b, ...r }: Omit<ComponentProps<typeof L>, "a" | "b"> & { g: Plane; a: Pt; b: Pt }) => <L a={at(g, ...a)} b={at(g, ...b)} {...r} />;
const P = ({ g, x, y, c }: { g: Plane; x: number; y: number; c?: string }) => <Dot p={at(g, x, y)} c={c} />;
/** 点の列をつないだ曲線。 */
const Path = ({ g, pts, c = INK, w = 1.7, dash, fill = "none" }: { g: Plane; pts: Pt[]; c?: string; w?: number; dash?: string; fill?: string }) => (
  <polyline points={pts.map((p) => at(g, ...p).map((v) => v.toFixed(2)).join(",")).join(" ")} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} />
);
type Look = { c?: string; w?: number; dash?: string; fill?: string };
/** 中心 (p, q)、横の半径 a・縦の半径 b の楕円（円も）。t1〜t2 度の部分だけもかける。 */
const Ell = ({ g, p = 0, q = 0, a, b, t1 = 0, t2 = 360, ...r }: Look & { g: Plane; p?: number; q?: number; a: number; b: number; t1?: number; t2?: number }) => (
  <Path g={g} pts={Array.from({ length: 121 }, (_, i): Pt => { const t = rad(t1 + ((t2 - t1) * i) / 120); return [p + a * Math.cos(t), q + b * Math.sin(t)]; })} {...r} />
);

/* ---------- 前半：F(4, 0)・F′(−4, 0)、和 10 の楕円 ---------- */

const G1: Plane = { o: [172, 130], s: 29, x: [-5.6, 6], y: [-0.6, 3.8] };
const P1: Pt = [3, 12 / 5];
/** 軸・曲線の上半分・F・F′（座標つき）。 */
function Base1({ g = G1, xy = true }: { g?: Plane; xy?: boolean }) {
  return (
    <g>
      <Axes g={g} />
      <Ell g={g} a={5} b={3} t2={180} c={MUTED} dash="5 4" />
      <P g={g} x={4} y={0} />
      <P g={g} x={-4} y={0} />
      {xy && <Lb g={g} x={4} y={0} dx={-6} dy={18} s="F(4, 0)" size={13} anchor="start" />}
      {xy && <Lb g={g} x={-4} y={0} dy={18} s="F′(−4, 0)" size={13} />}
    </g>
  );
}
function S1() {
  const g = G1;
  return (
    <Fig h={182} label="座標平面。2 点 F(4, 0)、F′(−4, 0) と、曲線の上の点 P(3, 12/5)。P から F、P から F′ への 2 本の線分の長さは疑問符" caption="2 本の長さを足すと？">
      <Base1 />
      <Sg g={g} a={P1} b={[4, 0]} c={ACC} w={2} />
      <Sg g={g} a={P1} b={[-4, 0]} c={ACC} w={2} />
      <P g={g} x={P1[0]} y={P1[1]} />
      <Lb g={g} x={3} y={2.4} dx={8} dy={-6} s="P(3, 12/5)" size={13} anchor="start" />
      <Q p={[at(g, 3.5, 1.2)[0] - 14, at(g, 3.5, 1.2)[1] + 6]} />
      <Q p={[at(g, -0.9, 1.2)[0] - 6, at(g, -0.9, 1.2)[1] - 8]} />
    </Fig>
  );
}
function H1() {
  const g = G1;
  return (
    <Fig h={182} label="P(3, 12/5) から x 軸へ下ろした垂線で直角三角形が 2 つできる。横 1・縦 12/5 で PF は 13/5、横 7・縦 12/5 で PF′ は 37/5。和は 10" caption="縦 12/5 の直角三角形が 2 つ。斜辺の和が 10">
      <Base1 xy={false} />
      <Sg g={g} a={[-4, 0]} b={[4, 0]} c={ACC} w={2} />
      <Sg g={g} a={P1} b={[3, 0]} c={ACC} w={2} />
      <Sq v={at(g, 3, 0)} p={at(g, ...P1)} q={g.o} c={ACC} />
      <Sg g={g} a={P1} b={[4, 0]} c={HOT} w={3} />
      <Sg g={g} a={P1} b={[-4, 0]} c={HOT} w={3} />
      <P g={g} x={3} y={2.4} />
      <P g={g} x={4} y={0} />
      <P g={g} x={-4} y={0} />
      <Lb g={g} x={3} y={2.4} dx={8} dy={-6} s="P(3, 12/5)" size={13} anchor="start" />
      <Lb g={g} x={4} y={0} dx={-2} dy={18} s="F(4, 0)" size={13} anchor="start" />
      <Lb g={g} x={-4} y={0} dy={18} s="F′(−4, 0)" size={13} />
      <Lb g={g} x={-1.4} y={0} dy={17} s="7" c={ACC} />
      <Lb g={g} x={3.5} y={0} dy={17} dx={-3} s="1" c={ACC} />
      <Lb g={g} x={3} y={1} dx={-6} s="12/5" c={ACC} size={13} anchor="end" />
      <Sg g={g} a={[3.6, 1.2]} b={[4.72, 1.5]} c={HOT} w={0.9} />
      <Hb g={g} x={4.75} y={1.5} dx={2} dy={4} s="13/5" anchor="start" />
      <Hb g={g} x={-0.9} y={1.2} dx={-10} dy={-9} s="37/5" />
      <T p={[14, 22]} s="PF ＋ PF′ ＝ 10" c={HOT} size={15} bold anchor="start" />
    </Fig>
  );
}
function H2() {
  const g = G1;
  return (
    <Fig h={218} label="x 軸の上に左から (−5, 0)、F′(−4, 0)、F(4, 0)、A(5, 0)。F から A までの 1 と、(−5, 0) から F′ までの 1 が同じなので、AF ＋ AF′ は端から端までの 10" caption="両端の 1 が同じだから、和は端から端までの 10">
      <Base1 xy={false} />
      <Sg g={g} a={[4, 0]} b={[5, 0]} c={HOT} w={4} />
      <Sg g={g} a={[-5, 0]} b={[-4, 0]} c={HOT} w={4} />
      {([[-5, ""], [-4, "F′"], [4, "F"], [5, "A"]] as const).map(([x, s]) => (
        <g key={x}>
          <P g={g} x={x} y={0} />
          <Lb g={g} x={x} y={0} dy={18} s={s} />
          <Lb g={g} x={x} y={0} dy={33} s={`${x}`.replace("-", "−")} c={MUTED} size={12} />
        </g>
      ))}
      <Hb g={g} x={4.5} y={0} dy={-8} s="1" />
      <Hb g={g} x={-4.5} y={0} dy={-8} s="1" />
      <Dim a={[at(g, -4, 0)[0], g.o[1] + 44]} b={[at(g, 5, 0)[0], g.o[1] + 44]} />
      <Lb g={g} x={0.5} y={0} dy={39} s="AF′ ＝ 9" size={13} />
      <L a={[at(g, -5, 0)[0], g.o[1] + 64]} b={[at(g, 5, 0)[0], g.o[1] + 64]} c={HOT} w={3} />
      <Hb g={g} x={0} y={0} dy={59} s="10" />
    </Fig>
  );
}
function H3() {
  const g = G1;
  return (
    <Fig h={234} label="楕円の上の点 P(x, y) と F(4, 0)、F′(−4, 0)。残した根号は PF′ の長さで 5 ＋ (4/5)x。もう 1 つの根号は PF の長さで 10 − PF′" caption="残した根号は、PF′ の長さ">
      <Base1 />
      <Sg g={g} a={P1} b={[4, 0]} c={ACC} w={2} />
      <Sg g={g} a={P1} b={[-4, 0]} c={HOT} w={3} />
      <P g={g} x={3} y={2.4} />
      <Lb g={g} x={3} y={2.4} dx={8} dy={-6} s="P(x, y)" size={13} anchor="start" />
      <Hb g={g} x={-0.9} y={1.2} dx={-10} dy={-9} s="PF′" />
      <Lb g={g} x={3.5} y={1.2} dx={-6} dy={6} s="PF" c={ACC} anchor="end" />
      <T p={[180, 176]} s="PF′ ＝ √{(x ＋ 4)² ＋ y²} ＝ 5 ＋ (4/5)x" c={HOT} size={15} bold />
      <T p={[180, 199]} s="PF ＝ √{(x − 4)² ＋ y²} ＝ 10 − PF′" c={ACC} size={14} />
    </Fig>
  );
}
/** 短いほうの端 (0, b) から 2 つの焦点 (±c, 0) への等しい 2 本と、直角三角形。 */
function Half({ g, b, c }: { g: Plane; b: number; c: number }) {
  return (
    <g>
      <Sg g={g} a={[0, b]} b={[-c, 0]} c={MUTED} dash="4 3" />
      <Sg g={g} a={[0, 0]} b={[0, b]} c={ACC} w={2.2} />
      <Sg g={g} a={[0, 0]} b={[c, 0]} c={HOT} w={3} />
      <Sg g={g} a={[0, b]} b={[c, 0]} c={HOT} w={3} />
      <Sq v={g.o} p={at(g, c, 0)} q={at(g, 0, b)} c={ACC} />
      <P g={g} x={c} y={0} />
      <P g={g} x={-c} y={0} />
      <P g={g} x={0} y={b} />
    </g>
  );
}
function H4() {
  const g: Plane = { o: [180, 116], s: 28, x: [-5.9, 5.9], y: [-3.4, 3.8] };
  return (
    <Fig h={240} label="楕円 x²/25 ＋ y²/9 ＝ 1。中心 O、焦点 F(4, 0)、短いほうの端 (0, 3) の直角三角形は、横 4、縦 3、斜辺 5" caption="斜辺は和の半分 5。だから 9 ＝ 5² − 4²">
      <Axes g={g} />
      <Ell g={g} a={5} b={3} />
      <Half g={g} b={3} c={4} />
      <Hb g={g} x={2} y={1.5} dx={9} dy={-6} s="5" />
      <Hb g={g} x={2} y={0} dy={17} s="4" />
      <Lb g={g} x={0} y={1.3} dx={-7} s="3" c={ACC} size={15} bold anchor="end" />
      <Lb g={g} x={4} y={0} dy={18} s="F" />
      <Lb g={g} x={-4} y={0} dy={18} s="F′" />
      <Lb g={g} x={-2} y={1.5} dx={-8} dy={-5} s="5" c={MUTED} />
      <Lb g={g} x={3.4} y={3} s="x²/25 ＋ y²/9 ＝ 1" size={13} dx={6} />
    </Fig>
  );
}
function H5() {
  const g: Plane = { o: [180, 128], s: 20.5, x: [-8.2, 8.2], y: [-5.4, 5.9] };
  return (
    <Fig h={264} label="楕円 x²/49 ＋ y²/24 ＝ 1。中心 O、焦点 (c, 0)、短いほうの端 (0, √24) の直角三角形は、縦 √24、斜辺 7。だから c ＝ 5" caption="斜辺は和 14 の半分で 7。残る辺が c">
      <Axes g={g} />
      <Ell g={g} a={7} b={Math.sqrt(24)} />
      <Half g={g} b={Math.sqrt(24)} c={5} />
      <Hb g={g} x={2.5} y={2.45} dx={9} dy={-5} s="7" />
      <Hb g={g} x={2.5} y={0} dy={18} s="c ＝ 5" />
      <Lb g={g} x={0} y={2} dx={-6} s="√24" c={ACC} size={13} anchor="end" />
      <Lb g={g} x={-2.5} y={2.45} dx={-10} dy={-5} s="7" c={MUTED} />
      <P g={g} x={7} y={0} />
      <Lb g={g} x={7} y={0} dx={5} dy={17} s="7" size={13} anchor="start" />
      <P g={g} x={-7} y={0} />
      <Lb g={g} x={-7} y={0} dx={-4} dy={17} s="−7" size={13} anchor="end" />
      <Lb g={g} x={5} y={0} dy={18} dx={2} s="(c, 0)" size={13} />
      <Lb g={g} x={-5} y={0} dy={18} s="(−c, 0)" size={13} />
      <Lb g={g} x={5.2} y={5} s="x²/49 ＋ y²/24 ＝ 1" size={13} />
    </Fig>
  );
}
function H6() {
  const a = Math.sqrt(28), b = Math.sqrt(8);
  const g: Plane = { o: [180, 102], s: 26, x: [-6.4, 6.4], y: [-3.2, 3.6] };
  return (
    <Fig h={220} label="楕円 x²/28 ＋ y²/8 ＝ 1。x 軸の上の端は −2√7 と 2√7 で、端から端までの長軸の長さは 4√7" caption="x² の分母 28 が、端の位置の 2 乗">
      <Axes g={g} />
      <Ell g={g} a={a} b={b} />
      <Sg g={g} a={[-a, 0]} b={[a, 0]} c={HOT} w={3.4} />
      <P g={g} x={a} y={0} />
      <P g={g} x={-a} y={0} />
      <Lb g={g} x={a} y={0} dx={5} dy={18} s="2√7" size={13} anchor="start" />
      <Lb g={g} x={-a} y={0} dx={-5} dy={18} s="−2√7" size={13} anchor="end" />
      <Hb g={g} x={2.3} y={0} dy={-9} s="長軸 4√7" />
      <Lb g={g} x={3.8} y={3} s="x²/28 ＋ y²/8 ＝ 1" size={13} dx={8} />
    </Fig>
  );
}
function H7() {
  const g: Plane = { o: [180, 84], s: 11.6, x: [-14.6, 14.6], y: [-5.8, 6.4] };
  const p: Pt = [5, 60 / 13];
  return (
    <Fig h={240} label="焦点 F(12, 0)、F′(−12, 0) の楕円と、その上の点 P(5, 60/13)。PF は 109/13、PF′ は 229/13 で和は 26。これが端から端までの長さなので、半分は 13" caption="P で測った和 26 が、端から端までの長さ">
      <Axes g={g} />
      <Ell g={g} a={13} b={5} />
      <Sg g={g} a={p} b={[12, 0]} c={HOT} w={3} />
      <Sg g={g} a={p} b={[-12, 0]} c={HOT} w={3} />
      <P g={g} x={p[0]} y={p[1]} />
      <P g={g} x={12} y={0} />
      <P g={g} x={-12} y={0} />
      <Lb g={g} x={p[0]} y={p[1]} dx={6} dy={-9} s="P(5, 60/13)" size={13} anchor="start" />
      <Lb g={g} x={12} y={0} dx={-4} dy={17} s="F(12, 0)" size={12} anchor="end" />
      <Lb g={g} x={-12} y={0} dx={3} dy={17} s="F′(−12, 0)" size={12} anchor="start" />
      <Dim a={[at(g, -13, 0)[0], 162]} b={[at(g, 0, 0)[0], 162]} />
      <Dim a={[at(g, 0, 0)[0], 162]} b={[at(g, 13, 0)[0], 162]} />
      <T p={[at(g, -6.5, 0)[0], 180]} s="13" c={HOT} size={15} bold />
      <T p={[at(g, 6.5, 0)[0], 180]} s="13" c={HOT} size={15} bold />
      <T p={[180, 206]} s="PF ＋ PF′ ＝ 109/13 ＋ 229/13 ＝ 26" c={HOT} size={14} bold />
    </Fig>
  );
}
const G8: Plane = { o: [136, 126], s: 18, x: [-6.4, 10], y: [-6.5, 6.7] };
function Base8() {
  return (
    <g>
      <Axes g={G8} />
      <Ell g={G8} a={Math.sqrt(11)} b={6} />
      <Lb g={G8} x={3.4} y={5.2} s="x²/11 ＋ y²/36 ＝ 1" size={13} anchor="start" />
    </g>
  );
}
function S8() {
  const g = G8;
  return (
    <Fig h={268} label="縦に長い楕円 x²/11 ＋ y²/36 ＝ 1 と、x 軸の上の点 A(6, 0)。焦点はかかれていない" caption="2 つの焦点は、この図のどこにある？">
      <Base8 />
      <P g={g} x={6} y={0} c={ACC} />
      <Lb g={g} x={6} y={0} dy={18} s="A(6, 0)" size={13} c={ACC} />
    </Fig>
  );
}
function H8() {
  const g = G8, b = Math.sqrt(11);
  return (
    <Fig h={268} label="縦に長い楕円の焦点は y 軸の上の (0, 5) と (0, −5)。端 (√11, 0) から焦点までは 6。A(6, 0) から 2 つの焦点まではどちらも √61" caption="焦点は長いほうの軸の上。A からは √61 が 2 本">
      <Base8 />
      <Sg g={g} a={[0, 5]} b={[b, 0]} c={ACC} w={1.8} />
      <Sg g={g} a={[0, 5]} b={[6, 0]} c={HOT} w={3} />
      <Sg g={g} a={[0, -5]} b={[6, 0]} c={HOT} w={3} />
      <P g={g} x={6} y={0} />
      <P g={g} x={b} y={0} />
      <P g={g} x={0} y={5} c={HOT} />
      <P g={g} x={0} y={-5} c={HOT} />
      <Lb g={g} x={6} y={0} dx={6} dy={18} s="A(6, 0)" size={13} anchor="start" />
      <Lb g={g} x={b} y={0} dx={-4} dy={17} s="√11" size={13} anchor="end" />
      <Lb g={g} x={1.6} y={2.5} dx={-9} dy={4} s="6" c={ACC} />
      <Hb g={g} x={0} y={5} dx={-66} dy={-1} s="(0, 5)" anchor="end" />
      <Hb g={g} x={0} y={-5} dx={-66} dy={11} s="(0, −5)" anchor="end" />
      <Sg g={g} a={[-3.4, 5]} b={[-0.3, 5]} c={HOT} w={1} dash="2 3" />
      <Sg g={g} a={[-3.4, -5]} b={[-0.3, -5]} c={HOT} w={1} dash="2 3" />
      <Hb g={g} x={3.8} y={2.2} dx={10} dy={-4} s="√61" anchor="start" />
      <Hb g={g} x={3.8} y={-2.2} dx={10} dy={14} s="√61" anchor="start" />
    </Fig>
  );
}
function H9() {
  const g: Plane = { o: [36, 58], s: 34, x: [-0.7, 8.8], y: [-3.4, 1.4] };
  return (
    <Fig h={208} label="中心 (4, −1)、横の半径 √13、縦の半径 2 の楕円。焦点は中心から左右に 3 の (1, −1) と (7, −1)" caption="焦点は、中心 (4, −1) から左右に 3">
      <Axes g={g} />
      <Lb g={g} x={1} y={0} dy={-7} s="1" size={13} />
      <Lb g={g} x={4} y={0} dy={-7} s="4" size={13} />
      <Ell g={g} p={4} q={-1} a={Math.sqrt(13)} b={2} />
      <Sg g={g} a={[4, 0]} b={[4, -1]} c={MUTED} w={1} dash="3 3" />
      <Sg g={g} a={[1, 0]} b={[1, -1]} c={MUTED} w={1} dash="3 3" />
      <Sg g={g} a={[7, 0]} b={[7, -1]} c={HOT} w={1.2} dash="3 3" />
      <Sg g={g} a={[1, -1]} b={[4, -1]} c={ACC} w={2.2} />
      <Sg g={g} a={[4, -1]} b={[7, -1]} c={HOT} w={3.2} />
      <P g={g} x={4} y={-1} />
      <P g={g} x={1} y={-1} />
      <P g={g} x={7} y={-1} c={HOT} />
      <Lb g={g} x={4} y={-1} dy={20} s="中心 (4, −1)" size={13} />
      <Lb g={g} x={2.5} y={-1} dy={-7} s="3" c={ACC} />
      <Hb g={g} x={5.5} y={-1} dy={-7} s="3" />
      <Hb g={g} x={7} y={0} dy={-7} s="7" />
      <Lb g={g} x={7} y={-1} dy={20} dx={-4} s="焦点" size={13} />
      <Lb g={g} x={1} y={-1} dy={20} dx={6} s="焦点" size={13} />
    </Fig>
  );
}
function H10() {
  const g: Plane = { o: [122, 82], s: 21, x: [-3.6, 9], y: [-7.4, 3.6] };
  return (
    <Fig h={268} label="焦点 F(2, 1)、F′(2, −5)、中心 (2, −2) の縦に長い楕円。中心から F まで 3、右の端から F まで 5 の直角三角形で、横は 4" caption="横の端から焦点までは 5。だから横は 4">
      <Axes g={g} />
      <Ell g={g} p={2} q={-2} a={4} b={5} />
      <Sg g={g} a={[6, -2]} b={[2, -5]} c={MUTED} dash="4 3" />
      <Sg g={g} a={[2, -2]} b={[2, 1]} c={ACC} w={2.2} />
      <Sg g={g} a={[2, 1]} b={[6, -2]} c={HOT} w={3} />
      <Sg g={g} a={[2, -2]} b={[6, -2]} c={HOT} w={3} />
      <Sq v={at(g, 2, -2)} p={at(g, 6, -2)} q={at(g, 2, 1)} c={ACC} />
      <P g={g} x={2} y={1} />
      <P g={g} x={2} y={-5} />
      <P g={g} x={2} y={-2} />
      <P g={g} x={6} y={-2} />
      <Lb g={g} x={2} y={1} dy={-8} s="F(2, 1)" size={13} />
      <Lb g={g} x={2} y={-5} dy={18} s="F′(2, −5)" size={13} />
      <Lb g={g} x={2} y={-2} dx={-4} dy={17} s="中心" size={13} anchor="end" />
      <Lb g={g} x={2} y={-0.9} dx={-7} s="3" c={ACC} size={15} bold anchor="end" />
      <Hb g={g} x={5} y={-1.25} dx={9} dy={-5} s="5" />
      <Hb g={g} x={4} y={-2} dy={17} s="4" />
      <Hb g={g} x={6.4} y={-5} s="□ ＝ 4² ＝ 16" anchor="start" size={14} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_cv_ellipse_01_1>>": S1,
  "<<HGS_math3_cv_ellipse_01_8>>": S8,
  "<<HGH_math3_cv_ellipse_01_1>>": H1,
  "<<HGH_math3_cv_ellipse_01_2>>": H2,
  "<<HGH_math3_cv_ellipse_01_3>>": H3,
  "<<HGH_math3_cv_ellipse_01_4>>": H4,
  "<<HGH_math3_cv_ellipse_01_5>>": H5,
  "<<HGH_math3_cv_ellipse_01_6>>": H6,
  "<<HGH_math3_cv_ellipse_01_7>>": H7,
  "<<HGH_math3_cv_ellipse_01_8>>": H8,
  "<<HGH_math3_cv_ellipse_01_9>>": H9,
  "<<HGH_math3_cv_ellipse_01_10>>": H10,
};
