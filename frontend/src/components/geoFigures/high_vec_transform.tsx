/** 高校・ベクトル 系列2「基本変形（寄り道と、終点−始点）」：問題の図（HGS）とヒント3の図（HGH）。分ける点は全部、問題の比から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, T, Tick, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ar, Nm, RT, go, on, sh } from "./high_vec_quantity";

/* ---------- step1〜6：三角形 ABC（A が上、BC が底辺） ---------- */

const A: Pt = [104, 30];
const b: Pt = [-60, 140];
const c: Pt = [210, 140];
const B = go(A, b, 1);
const C = go(A, c, 1);
/** 辺 BC を m : n に分ける点。 */
const div = (m: number, n: number) => on(B, C, m / (m + n));

/** 三角形と b・c の矢印。ab=false なら A→B の矢印を、lab=false なら b・c の文字を省く。 */
function Tri({ bc = ACC, cc = ACC, ab = true, lab = true, children }: { bc?: string; cc?: string; ab?: boolean; lab?: boolean; children?: ReactNode }) {
  return (
    <g>
      <polygon points={poly(A, B, C)} fill={FILL} />
      <L a={B} b={C} w={1.6} />
      {ab && <Ar a={A} b={B} c={bc} w={bc === HOT ? 3 : 2.2} />}
      <Ar a={A} b={C} c={cc} w={cc === HOT ? 3 : 2.2} />
      {lab && <RT p={sh(on(A, B, 0.5), -13, 2)} s="*b*" c={bc} size={15} />}
      {lab && <RT p={sh(on(A, C, 0.5), 11, -5)} s="*c*" c={cc} size={15} />}
      <T p={sh(A, 0, -9)} s="A" />
      <T p={sh(B, -11, 8)} s="B" />
      <T p={sh(C, 12, 8)} s="C" />
      {children}
    </g>
  );
}
/** BC の下に書く比と、分ける点の名前。 */
function Ratio({ p, s, m, n, col = INK }: { p: Pt; s: string; m: string; n: string; col?: string }) {
  return (
    <g>
      <Nm p={p} s={s} x={0} y={19} />
      <T p={sh(on(B, p, 0.5), 0, 18)} s={m} c={col} size={14} bold={col === HOT} />
      <T p={sh(on(p, C, 0.5), 0, 18)} s={n} c={col} size={14} bold={col === HOT} />
    </g>
  );
}

function S1() {
  return (
    <Fig h={216} label="三角形 ABC。A から B への矢印が b、A から C への矢印が c。辺 BC 上に BP 対 PC が 1 対 3 の点 P" caption="B から P への矢印を b、c で書くと？">
      <Tri />
      <Ar a={B} b={div(1, 3)} w={2.6} back={4} />
      <Ratio p={div(1, 3)} s="P" m="1" n="3" />
    </Fig>
  );
}
function H1() {
  const p = div(1, 3);
  return (
    <Fig h={216} label="B から C へ行くのに、B から A、A から C と寄り道する道。だから B から C への矢印は c 引く b。赤い BP はその 4 分の 1" caption="BC＝c − b。その 1/4 が BP">
      <Tri cc={HOT} ab={false} lab={false} />
      <Ar a={B} b={A} c={HOT} w={3} />
      <Ar a={B} b={C} w={2} />
      <Ar a={B} b={p} c={HOT} w={3.4} back={4} />
      <RT p={sh(on(A, B, 0.5), -9, 0)} s="−*b*" c={HOT} size={15} anchor="end" />
      <RT p={sh(on(A, C, 0.5), 11, -5)} s="*c*" c={HOT} size={15} />
      <Ratio p={p} s="P" m="1" n="3" />
      <RT p={sh(on(B, C, 0.6), 0, -9)} s="BC＝*c*−*b*" />
      <RT p={[232, 48]} s="BP＝" anchor="start" />
      <RT p={[232, 66]} s="−1/4 *b*＋1/4 *c*" c={HOT} anchor="start" bold />
    </Fig>
  );
}

function S2() {
  return (
    <Fig h={216} label="三角形 ABC。A から B への矢印が b、A から C への矢印が c。辺 BC を 2 対 5 に内分する点 R と、A から R への矢印" caption="A から R への矢印を b、c で書くと？">
      <Tri />
      <Ar a={A} b={div(2, 5)} w={2.4} back={4} />
      <Ratio p={div(2, 5)} s="R" m="2" n="5" />
    </Fig>
  );
}
function H2() {
  const r = div(2, 5);
  return (
    <Fig h={216} label="A から B へ、B から R へと寄り道する赤い 2 本の矢印。B から R は 7 分の 2 かける c 引く b" caption="B に寄り道。BR は BC の 2/7">
      <Tri bc={HOT} />
      <Ar a={A} b={r} w={2.4} back={4} />
      <Ar a={B} b={r} c={HOT} w={3} back={4} />
      <Ratio p={r} s="R" m="2" n="5" />
      <RT p={sh(on(B, C, 0.66), 0, -10)} s="BR＝2/7(*c*−*b*)" c={HOT} />
      <RT p={[232, 48]} s="AR＝" anchor="start" />
      <RT p={[232, 66]} s="5/7 *b*＋2/7 *c*" c={HOT} size={14} anchor="start" bold />
    </Fig>
  );
}

function S3() {
  return (
    <Fig h={216} label="三角形 ABC。A から B への矢印が b、A から C への矢印が c。辺 BC を 3 対 4 に内分する点 S と、A から S への矢印" caption="A から S への矢印を b、c で書くと？">
      <Tri />
      <Ar a={A} b={div(3, 4)} w={2.4} back={4} />
      <Ratio p={div(3, 4)} s="S" m="3" n="4" />
    </Fig>
  );
}
function H3() {
  const s = div(3, 4);
  return (
    <Fig h={216} label="A から S へ行く 2 つの道。赤い道は B に寄り道し、青い道は C に寄り道する。どちらも同じ S に着く" caption="B に寄っても C に寄っても、着くのは S">
      <Tri bc={HOT} />
      <Ar a={A} b={s} w={2.4} back={4} />
      <Ar a={B} b={s} c={HOT} w={3} back={4} />
      <Ar a={C} b={s} c={ACC} w={3} back={4} />
      <Nm p={s} s="S" x={0} y={19} />
      <RT p={sh(on(B, s, 0.5), -4, 19)} s="3/7(*c*−*b*)" c={HOT} />
      <RT p={sh(on(s, C, 0.5), 2, 19)} s="4/7(*b*−*c*)" c={ACC} />
      <RT p={[232, 48]} s="AS＝" anchor="start" />
      <RT p={[232, 66]} s="4/7 *b*＋3/7 *c*" c={HOT} size={14} anchor="start" bold />
    </Fig>
  );
}

function S4() {
  return (
    <Fig h={216} label="三角形 ABC。A から B への矢印が b、A から C への矢印が c。辺 BC 上の点 T へ A から矢印。c の係数は 9 分の 5。BT 対 TC は、たずねている比" caption="c の係数が 5/9 になる点 T は、どこ？">
      <Tri />
      <Ar a={A} b={div(5, 4)} w={2.4} back={4} />
      <Nm p={div(5, 4)} s="T" x={0} y={19} />
      <Q p={sh(on(B, div(5, 4), 0.5), 0, 19)} />
      <Q p={sh(on(div(5, 4), C, 0.5), 0, 19)} />
      <RT p={[208, 44]} s="AT＝□*b*＋5/9 *c*" anchor="start" />
    </Fig>
  );
}
function H4() {
  const t = div(5, 4);
  return (
    <Fig h={216} label="A から B、B から T への寄り道。c の係数 9 分の 5 は、BT が BC 全体の 9 分の 5 ということなので、BT 対 TC は 5 対 4" caption="c の係数は、BT が BC の何倍か">
      <Tri />
      <Ar a={A} b={t} w={2.4} back={4} />
      <Ar a={B} b={t} c={HOT} w={3.4} back={4} />
      <Ratio p={t} s="T" m="5" n="4" col={HOT} />
      <RT p={sh(on(B, C, 0.29), 4, -10)} s="5/9(*c*−*b*)" c={HOT} />
      <RT p={[208, 44]} s="AT＝4/9 *b*＋5/9 *c*" anchor="start" />
      <T p={[232, 66]} s="BT/TC＝5/4" c={HOT} anchor="start" bold />
    </Fig>
  );
}

/** step5：外分点 Q が入るように縮めた、同じ形の三角形。 */
const A5: Pt = [76, 28];
const K5 = 0.78;
const B5 = go(A5, b, K5);
const C5 = go(A5, c, K5);
const Q5 = on(B5, C5, 4 / 3);
function Tri5() {
  return (
    <g>
      <polygon points={poly(A5, B5, C5)} fill={FILL} />
      <L a={B5} b={C5} w={1.6} />
      <L a={C5} b={Q5} w={1.4} dash="5 3" />
      <Ar a={A5} b={B5} c={ACC} w={2.2} />
      <Ar a={A5} b={C5} c={ACC} w={2.2} />
      <RT p={sh(on(A5, B5, 0.5), -13, 2)} s="*b*" c={ACC} size={15} />
      <T p={sh(A5, 0, -9)} s="A" />
      <T p={sh(B5, -11, 8)} s="B" />
      <Nm p={Q5} s="Q" x={14} y={3} />
    </g>
  );
}
function S5() {
  return (
    <Fig h={204} label="三角形 ABC。A から B への矢印が b、A から C への矢印が c。辺 BC を C の側に延ばした先に、BQ 対 QC が 4 対 1 の点 Q" caption="BC を 4：1 に外分する点 Q">
      <Tri5 />
      <Ar a={A5} b={Q5} w={2.2} back={4} />
      <RT p={sh(on(A5, C5, 0.5), -11, 10)} s="*c*" c={ACC} size={15} />
      <T p={sh(C5, 0, 18)} s="C" />
      <T p={sh(on(C5, Q5, 0.5), 0, 17)} s="1" />
      <L a={sh(B5, 0, 22)} b={sh(Q5, 0, 22)} c={MUTED} w={1} />
      <L a={sh(B5, 0, 17)} b={sh(B5, 0, 27)} c={MUTED} w={1} />
      <L a={sh(Q5, 0, 17)} b={sh(Q5, 0, 27)} c={MUTED} w={1} />
      <T p={sh(on(B5, Q5, 0.5), 0, 37)} s="4" />
    </Fig>
  );
}
function H5() {
  const k = go(A5, c, (K5 * 4) / 3);
  return (
    <Fig h={218} label="A から C の向きに 3 分の 4 c まで進み、そこから b と逆向きに 3 分の 1 だけ戻ると Q に着く、赤い 2 本の矢印。BQ は BC の 3 分の 4 倍" caption="BQ は BC の 4/3 倍。b は戻る向き">
      <Tri5 />
      <Ar a={A5} b={Q5} w={2.2} back={4} />
      <Ar a={A5} b={k} c={HOT} w={2.2} />
      <Ar a={k} b={Q5} c={HOT} w={3.2} back={4} />
      <RT p={sh(on(A5, k, 0.42), -8, 12)} s="4/3 *c*" c={HOT} anchor="end" />
      <RT p={sh(k, 6, 17)} s="−1/3 *b*" c={HOT} size={14} bold />
      <T p={sh(C5, -5, 18)} s="C" />
      <T p={sh(on(B5, C5, 0.42), 0, 18)} s="3" />
      <T p={sh(on(C5, Q5, 0.5), 7, 15)} s="1" size={13} />
      <RT p={[206, 40]} s="AQ＝" anchor="start" />
      <RT p={[206, 58]} s="−1/3 *b*＋4/3 *c*" c={HOT} size={14} anchor="start" bold />
    </Fig>
  );
}

const M6 = div(1, 1);
const G6 = on(A, M6, 5 / 7);
function S6() {
  return (
    <Fig h={216} label="三角形 ABC。A から B への矢印が b、A から C への矢印が c。辺 BC の中点 M と、線分 AM 上に AG 対 GM が 5 対 2 の点 G" caption="A から G への矢印を b、c で書くと？">
      <Tri />
      <L a={A} b={M6} w={1.4} />
      <Tick a={B} b={M6} />
      <Tick a={M6} b={C} />
      <Ar a={A} b={G6} w={2.4} back={4} />
      <Nm p={M6} s="M" x={0} y={19} />
      <Nm p={G6} s="G" x={-13} y={7} />
      <T p={sh(on(A, G6, 0.55), -10, 8)} s="5" />
      <T p={sh(on(G6, M6, 0.5), 11, 3)} s="2" />
    </Fig>
  );
}
function H6() {
  const p = go(A, b, 5 / 14), q = go(A, c, 5 / 14);
  return (
    <Fig h={216} label="AM は 2 分の 1 b 足す 2 分の 1 c。赤い AG はその 7 分の 5 倍。G から平行線を引くと、b と c の上に 14 分の 5 ずつの長さが現れる" caption="AM を 5/7 倍すると、b も c も 5/14">
      <Tri />
      <L a={A} b={M6} w={1.4} />
      <Tick a={B} b={M6} />
      <Tick a={M6} b={C} />
      <L a={p} b={G6} c={HOT} w={1.4} dash="4 3" />
      <L a={q} b={G6} c={HOT} w={1.4} dash="4 3" />
      <Ar a={A} b={G6} c={HOT} w={3} back={4} />
      <Dot p={p} c={HOT} />
      <Dot p={q} c={HOT} />
      <RT p={sh(p, -7, -3)} s="5/14 *b*" c={HOT} size={14} anchor="end" bold />
      <RT p={sh(q, 7, -5)} s="5/14 *c*" c={HOT} size={14} anchor="start" />
      <Nm p={M6} s="M" x={0} y={19} />
      <Nm p={G6} s="G" x={-13} y={9} />
      <T p={sh(on(A, G6, 0.62), -9, 10)} s="5" />
      <T p={sh(on(G6, M6, 0.5), 11, 3)} s="2" />
      <RT p={[232, 44]} s="AM＝1/2(*b*＋*c*)" size={12} anchor="start" />
    </Fig>
  );
}

/* ---------- step7〜9：三角形の外の点 O から見る ---------- */

const O: Pt = [32, 214];
const A7: Pt = [176, 28];
const B7: Pt = [112, 150];
const C7: Pt = [332, 150];
const P7 = on(B7, C7, 1 / 4);
const U8 = on(A7, P7, 4 / 5);
const V9 = on(A7, P7, 5 / 7);

function Out({ ac = ACC, bc = ACC, cc = ACC, ap = false, pr = 1, children }: { ac?: string; bc?: string; cc?: string; ap?: boolean; pr?: number; children?: ReactNode }) {
  return (
    <g>
      <polygon points={poly(A7, B7, C7)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      {ap && <L a={A7} b={P7} w={1.4} />}
      <Ar a={O} b={A7} c={ac} w={ac === HOT ? 3 : 1.8} />
      <Ar a={O} b={B7} c={bc} w={bc === HOT ? 3 : 1.8} />
      <Ar a={O} b={C7} c={cc} w={1.8} />
      <RT p={sh(on(O, A7, 0.6), -11, 0)} s="*a*" c={ac} size={15} />
      <RT p={sh(B7, -20, 7)} s="*b*" c={bc} size={15} />
      <RT p={sh(on(O, C7, 0.6), 4, 19)} s="*c*" c={cc} size={15} />
      <T p={sh(A7, 0, -9)} s="A" />
      <T p={sh(B7, -7, -7)} s="B" />
      <T p={sh(C7, 12, 5)} s="C" />
      <Nm p={O} s="O" x={-13} y={5} />
      {pr > 0 && <T p={ap ? sh(P7, -12, -4) : sh(on(B7, P7, 0.5), 0, -7)} s="1" size={ap ? 12 : 14} />}
      <T p={sh(on(P7, C7, 0.5), 0, -7)} s="3" />
      {children}
    </g>
  );
}
function S7() {
  return (
    <Fig h={244} label="三角形 ABC と、その外の点 O。O から A、B、C への矢印が a、b、c。辺 BC 上に BP 対 PC が 1 対 3 の点 P があり、O から P へ矢印" caption="O から P への矢印を a、b、c で書くと？">
      <Out>
        <Ar a={O} b={P7} w={2.4} back={4} />
        <Nm p={P7} s="P" x={9} y={-8} />
      </Out>
    </Fig>
  );
}
function H7() {
  return (
    <Fig h={244} label="O から B へ、B から P へと寄り道する赤い 2 本の矢印。B から P は 4 分の 1 かける c 引く b。A への矢印 a は使わない" caption="B に寄り道すれば、a は使わない">
      <Out bc={HOT} ac={MUTED} pr={0}>
        <Ar a={O} b={P7} w={2.4} back={4} />
        <Ar a={B7} b={P7} c={HOT} w={3} back={4} />
        <Nm p={P7} s="P" x={9} y={-8} />
        <T p={sh(on(B7, P7, 0.5), 3, -7)} s="1" />
        <RT p={[222, 24]} s="BP＝1/4(*c*−*b*)" c={HOT} anchor="start" />
        <RT p={[222, 46]} s="OP＝" anchor="start" />
        <RT p={[234, 64]} s="3/4 *b*＋1/4 *c*" c={HOT} size={14} anchor="start" bold />
      </Out>
    </Fig>
  );
}
function S8() {
  return (
    <Fig h={244} label="三角形 ABC と外の点 O。O から A、B、C への矢印が a、b、c。辺 BC を 1 対 3 に内分する点 P と、線分 AP 上に AU 対 UP が 4 対 1 の点 U。O から U へ矢印" caption="O から U への矢印を a、b、c で書くと？">
      <Out ap>
        <Ar a={O} b={U8} w={2.4} back={4} />
        <Nm p={P7} s="P" x={10} y={17} />
        <Nm p={U8} s="U" x={13} y={2} />
        <T p={sh(on(A7, U8, 0.5), 10, 4)} s="4" />
        <T p={sh(on(U8, P7, 0.5), 9, 6)} s="1" size={12} />
      </Out>
    </Fig>
  );
}
function H8() {
  return (
    <Fig h={244} label="O から A へ、A から U へと寄り道する赤い 2 本の矢印。A から U は AP の 5 分の 4。P への矢印は前題で求めたもの" caption="A に寄り道。AU は AP の 4/5">
      <Out ap ac={HOT}>
        <Ar a={O} b={P7} c={MUTED} w={1.6} back={4} dash="5 3" />
        <Ar a={O} b={U8} w={2.4} back={4} />
        <Ar a={A7} b={U8} c={HOT} w={3} back={4} />
        <Nm p={P7} s="P" x={10} y={17} />
        <Nm p={U8} s="U" x={13} y={2} />
        <RT p={sh(on(A7, U8, 0.62), 8, 4)} s="4/5 AP" c={HOT} anchor="start" />
        <RT p={[206, 24]} s="OP＝3/4 *b*＋1/4 *c*" size={12} anchor="start" />
        <RT p={[222, 45]} s="OU＝" anchor="start" />
        <RT p={[234, 63]} s="1/5 *a*＋4/5 OP" c={HOT} size={14} anchor="start" bold />
      </Out>
    </Fig>
  );
}
function S9() {
  return (
    <Fig h={244} label="三角形 ABC と外の点 O。O から A、B、C への矢印が a、b、c。辺 BC を 1 対 3 に内分する点 P と、線分 AP 上の点 V。O から V への矢印の c の係数は 28 分の 5。AV 対 VP は、たずねている比" caption="c の係数が 5/28 になる点 V は、どこ？">
      <Out ap>
        <Ar a={O} b={V9} w={2.4} back={4} />
        <Nm p={P7} s="P" x={10} y={17} />
        <Nm p={V9} s="V" x={13} y={2} />
        <Q p={sh(on(A7, V9, 0.5), 11, 6)} />
        <Q p={sh(on(V9, P7, 0.5), 11, 5)} />
        <RT p={[206, 40]} s="OV＝□*a*＋□*b*＋5/28 *c*" size={12} anchor="start" />
      </Out>
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={244} label="赤い AV は AP の k 倍。P の c の係数 4 分の 1 が k 倍されて 28 分の 5 になるので、k は 7 分の 5。AV 対 VP は 5 対 2" caption="1/4 を k 倍して 5/28。だから k は 5/7">
      <Out ap>
        <Ar a={O} b={P7} c={MUTED} w={1.6} back={4} dash="5 3" />
        <Ar a={O} b={V9} w={2.4} back={4} />
        <Ar a={A7} b={V9} c={HOT} w={3.2} back={4} />
        <Nm p={P7} s="P" x={10} y={17} />
        <Nm p={V9} s="V" x={13} y={2} />
        <T p={sh(on(A7, V9, 0.6), 11, 5)} s="5" c={HOT} size={15} bold />
        <T p={sh(on(V9, P7, 0.5), 10, 7)} s="2" c={HOT} size={15} bold />
        <RT p={[206, 30]} s="P の *c* の係数：1/4" size={12} anchor="start" />
        <RT p={[216, 48]} s="V の *c* の係数：k/4" size={12} anchor="start" />
        <T p={[252, 72]} s="k＝5/7" c={HOT} anchor="start" bold />
      </Out>
    </Fig>
  );
}

/* ---------- step10：四角形 ABCD（AC = 2b + 3d） ---------- */

const A10: Pt = [34, 176];
const b10: Pt = [150, 10];
const d10: Pt = [-6, -56];
const B10 = go(A10, b10, 1);
const D10 = go(A10, d10, 1);
const C10 = go(A10, b10, 2, d10, 3);
const P10 = on(A10, C10, 3 / 7);
const Q10 = on(B10, D10, 2 / 7);
function Quad() {
  return (
    <g>
      <polygon points={poly(A10, B10, C10, D10)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={A10} b={C10} c={MUTED} w={1.3} />
      <L a={B10} b={D10} c={MUTED} w={1.3} />
      <Ar a={A10} b={B10} c={ACC} w={2.2} />
      <Ar a={A10} b={D10} c={ACC} w={2.2} />
      <RT p={sh(on(A10, B10, 0.5), 0, 19)} s="*b*" c={ACC} size={15} />
      <RT p={sh(on(A10, D10, 0.5), -12, 4)} s="*d*" c={ACC} size={15} />
      <T p={sh(A10, -10, 12)} s="A" />
      <T p={sh(B10, 9, 14)} s="B" />
      <T p={sh(C10, 12, 0)} s="C" />
      <T p={sh(D10, -10, -5)} s="D" />
    </g>
  );
}
function S10() {
  return (
    <Fig h={222} label="四角形 ABCD。A から B が b、A から D が d、対角線 AC は 2b 足す 3d。AC を 3 対 4 に内分する点 P、BD を 2 対 5 に内分する点 Q。P から Q へ矢印" caption="P から Q への矢印を b、d で書くと？">
      <Quad />
      <Ar a={P10} b={Q10} w={2.4} back={4} />
      <Nm p={P10} s="P" x={-4} y={-9} />
      <Nm p={Q10} s="Q" x={17} y={0} />
      <T p={sh(on(A10, P10, 0.66), -6, -7)} s="3" />
      <T p={sh(on(P10, C10, 0.45), 6, 15)} s="4" />
      <T p={sh(on(B10, Q10, 0.45), 6, -5)} s="2" size={13} />
      <T p={sh(on(Q10, D10, 0.74), 4, -6)} s="5" size={13} />
      <RT p={[246, 142]} s="AC＝2*b*＋3*d*" anchor="start" />
    </Fig>
  );
}
function H10() {
  return (
    <Fig h={246} label="A から P への矢印と A から Q への矢印を青でかき、P から Q への矢印を赤でかいた図。PQ は AQ 引く AP" caption="両端を A から見て、AQ − AP">
      <Quad />
      <Ar a={A10} b={P10} c={ACC} w={2.6} back={4} />
      <Ar a={A10} b={Q10} c={ACC} w={2.6} back={4} />
      <Ar a={P10} b={Q10} c={HOT} w={3.2} back={4} />
      <Nm p={P10} s="P" x={-4} y={-9} />
      <Nm p={Q10} s="Q" x={17} y={0} />
      <T p={sh(on(A10, P10, 0.66), -6, -7)} s="3" />
      <T p={sh(on(P10, C10, 0.45), 6, 15)} s="4" />
      <T p={sh(on(B10, Q10, 0.45), 6, -5)} s="2" size={13} />
      <T p={sh(on(Q10, D10, 0.74), 4, -6)} s="5" size={13} />
      <RT p={[250, 134]} s="AC＝2*b*＋3*d*" size={12} anchor="start" />
      <RT p={[228, 158]} s="AP＝6/7 *b*＋9/7 *d*" c={ACC} anchor="start" />
      <RT p={[228, 178]} s="AQ＝5/7 *b*＋2/7 *d*" c={ACC} anchor="start" />
      <RT p={[222, 206]} s="PQ＝−1/7 *b*−*d*" c={HOT} size={14} anchor="start" bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_transform_01_1>>": S1,
  "<<HGS_math3_vec_transform_01_2>>": S2,
  "<<HGS_math3_vec_transform_01_3>>": S3,
  "<<HGS_math3_vec_transform_01_4>>": S4,
  "<<HGS_math3_vec_transform_01_5>>": S5,
  "<<HGS_math3_vec_transform_01_6>>": S6,
  "<<HGS_math3_vec_transform_01_7>>": S7,
  "<<HGS_math3_vec_transform_01_8>>": S8,
  "<<HGS_math3_vec_transform_01_9>>": S9,
  "<<HGS_math3_vec_transform_01_10>>": S10,
  "<<HGH_math3_vec_transform_01_1>>": H1,
  "<<HGH_math3_vec_transform_01_2>>": H2,
  "<<HGH_math3_vec_transform_01_3>>": H3,
  "<<HGH_math3_vec_transform_01_4>>": H4,
  "<<HGH_math3_vec_transform_01_5>>": H5,
  "<<HGH_math3_vec_transform_01_6>>": H6,
  "<<HGH_math3_vec_transform_01_7>>": H7,
  "<<HGH_math3_vec_transform_01_8>>": H8,
  "<<HGH_math3_vec_transform_01_9>>": H9,
  "<<HGH_math3_vec_transform_01_10>>": H10,
};
