/** 高校・ベクトル 系列3「内分・外分・重心」：問題の図（HGS）とヒント3の図（HGH）。分ける点・重心は全部、問題の比から計算する。 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, T, Tick, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { Ar, Nm, RT, go, on, sh } from "./high_vec_quantity";

/* ---------- step1〜4：線分と、外の点 O ---------- */

const O: Pt = [130, 186];
const A: Pt = [44, 56];
const B: Pt = [320, 84];

/** 線分 XY と、O から両端への矢印。 */
function Seg({ x = "A", y = "B", b = B, xc = ACC, yc = ACC, children }: { x?: string; y?: string; b?: Pt; xc?: string; yc?: string; children?: ReactNode }) {
  return (
    <g>
      <L a={A} b={b} w={1.8} />
      <Ar a={O} b={A} c={xc} w={xc === HOT ? 3 : 1.8} back={3} />
      <Ar a={O} b={b} c={yc} w={1.8} back={3} />
      <Nm p={A} s={x} x={-12} y={-5} />
      <Nm p={b} s={y} x={b === B ? 13 : 4} y={b === B ? -3 : -10} />
      <Nm p={O} s="O" x={-4} y={19} />
      {children}
    </g>
  );
}
function S1() {
  const p = on(A, B, 1 / 5);
  return (
    <Fig h={226} label="線分 AB と、その外の点 O。AB 上に AP 対 PB が 1 対 4 の点 P。O から A、B、P へ矢印" caption="O から見ると、P への矢印はどう書ける？">
      <Seg>
        <Ar a={O} b={p} w={2.4} back={4} />
        <Nm p={p} s="P" x={3} y={-10} />
        <T p={sh(on(A, p, 0.5), 2, -9)} s="1" />
        <T p={sh(on(p, B, 0.5), 2, -9)} s="4" />
      </Seg>
    </Fig>
  );
}
function H1() {
  const p = on(A, B, 1 / 5);
  return (
    <Fig h={226} label="O から A へ、A から P へと寄り道する赤い 2 本の矢印。A から P は AB の 5 分の 1" caption="A に寄り道。AP は AB の 1/5">
      <Seg xc={HOT}>
        <Ar a={O} b={p} w={2.4} back={4} />
        <Ar a={A} b={p} c={HOT} w={3.2} back={4} />
        <Dot p={A} />
        <Nm p={p} s="P" x={3} y={-10} />
        <T p={sh(on(A, p, 0.5), 2, -9)} s="1" />
        <T p={sh(on(p, B, 0.5), 2, -9)} s="4" />
        <T p={[14, 124]} s="寄り道" c={HOT} size={12} anchor="start" />
        <T p={[176, 26]} s="AP＝1/5 AB＝1/5（OB−OA）" c={HOT} size={12} />
        <T p={[222, 164]} s="OP＝" size={13} anchor="start" />
        <T p={[222, 183]} s="4/5 OA＋1/5 OB" c={HOT} anchor="start" bold size={13} />
      </Seg>
    </Fig>
  );
}

/** 重みを、O から出る 2 本の上の長さで見せる（平行四辺形）。k は終点側の重み。 */
function Weight({ k, name }: { k: number; name: string }) {
  const p = on(A, B, k), s = on(O, A, 1 - k), t = on(O, B, k);
  return (
    <g>
      <L a={s} b={p} c={HOT} w={1.4} dash="4 3" />
      <L a={t} b={p} c={HOT} w={1.4} dash="4 3" />
      <Ar a={O} b={s} c={HOT} w={3.2} />
      <Ar a={O} b={t} c={HOT} w={3.2} />
      <Ar a={O} b={p} w={2.4} back={4} />
      <Dot p={O} />
      <Nm p={p} s={name} x={3} y={-10} />
    </g>
  );
}
function S2() {
  const r = on(A, B, 2 / 9);
  return (
    <Fig h={226} label="線分 CD と、その外の点 O。CD 上に CR 対 RD が 2 対 7 の点 R。O から C、D、R へ矢印" caption="CD を 2：7 に内分する点 R">
      <Seg x="C" y="D">
        <Ar a={O} b={r} w={2.4} back={4} />
        <Nm p={r} s="R" x={3} y={-10} />
        <T p={sh(on(A, r, 0.5), 2, -9)} s="2" />
        <T p={sh(on(r, B, 0.5), 2, -9)} s="7" />
      </Seg>
    </Fig>
  );
}
function H2() {
  const r = on(A, B, 2 / 9);
  return (
    <Fig h={226} label="R から OC、OD に平行な線を引いた平行四辺形。OC の上には 9 分の 7、OD の上には 9 分の 2 の赤い矢印が現れる" caption="R に近い C の側が、長く（重く）なる">
      <Seg x="C" y="D">
        <Weight k={2 / 9} name="R" />
        <T p={sh(on(A, r, 0.5), 2, -9)} s="2" />
        <T p={sh(on(r, B, 0.5), 2, -9)} s="7" />
        <T p={sh(on(O, A, 0.4), -9, 6)} s="7/9 OC" c={HOT} anchor="end" bold size={15} />
        <T p={sh(on(O, B, 2 / 9), 6, 14)} s="2/9 OD" c={HOT} anchor="start" />
      </Seg>
    </Fig>
  );
}
function S3() {
  const s = on(A, B, 3 / 8);
  return (
    <Fig h={226} label="線分 AB と、その外の点 O。AB 上の点 S へ O から矢印。OS は 8 分の 5 OA 足す 8 分の 3 OB。AS 対 SB は、たずねている比" caption="重み 5/8 と 3/8 の点 S は、どこ？">
      <Seg>
        <Ar a={O} b={s} w={2.4} back={4} />
        <Nm p={s} s="S" x={3} y={-10} />
        <Q p={sh(on(A, s, 0.5), 2, -9)} />
        <Q p={sh(on(s, B, 0.5), 2, -9)} />
        <T p={[216, 160]} s="OS＝" size={13} anchor="start" />
        <T p={[216, 178]} s="5/8 OA＋3/8 OB" size={13} anchor="start" />
      </Seg>
    </Fig>
  );
}
function H3() {
  const s = on(A, B, 3 / 8);
  return (
    <Fig h={226} label="OA の上の 8 分の 5 と OB の上の 8 分の 3 でつくった平行四辺形の頂点が S。AB 上では A の側が 3、B の側が 5 に分かれる" caption="A の重み 5 は、遠い SB の側の 5">
      <Seg>
        <Weight k={3 / 8} name="S" />
        <T p={sh(on(A, s, 0.5), 2, -9)} s="3" c={HOT} size={16} bold />
        <T p={sh(on(s, B, 0.5), 2, -9)} s="5" c={HOT} size={16} bold />
        <T p={sh(on(O, A, 0.35), -9, 6)} s="5/8 OA" c={HOT} anchor="end" />
        <T p={sh(on(O, B, 3 / 8), 6, 15)} s="3/8 OB" c={HOT} anchor="start" />
      </Seg>
    </Fig>
  );
}

const B4: Pt = [232, 75];
const Q4 = on(A, B4, 7 / 5);
function S4() {
  return (
    <Fig h={226} label="線分 AB と、その外の点 O。AB を B の側に延ばした先に、AQ 対 QB が 7 対 2 の点 Q。O から A、B、Q へ矢印" caption="AB を 7：2 に外分する点 Q">
      <Seg b={B4}>
        <L a={B4} b={Q4} w={1.4} dash="5 3" />
        <Ar a={O} b={Q4} w={2.4} back={4} />
        <Nm p={Q4} s="Q" x={13} y={2} />
        <T p={sh(on(B4, Q4, 0.5), 2, 17)} s="2" />
        <L a={sh(A, 2, -20)} b={sh(Q4, 2, -20)} c={MUTED} w={1} />
        <L a={sh(A, 2, -25)} b={sh(A, 2, -15)} c={MUTED} w={1} />
        <L a={sh(Q4, 2, -25)} b={sh(Q4, 2, -15)} c={MUTED} w={1} />
        <T p={sh(on(A, Q4, 0.5), 4, -27)} s="7" />
      </Seg>
    </Fig>
  );
}
function H4() {
  return (
    <Fig h={226} label="O から A へ、A から B を通りこして Q までの赤い 2 本の矢印。A から Q は AB の 5 分の 7 倍" caption="AQ は AB の 7/5 倍。B を通りこす">
      <Seg b={B4} xc={HOT}>
        <Ar a={O} b={Q4} w={2.4} back={4} />
        <Ar a={A} b={Q4} c={HOT} w={3.2} back={4} />
        <Dot p={A} />
        <Dot p={B4} />
        <Nm p={Q4} s="Q" x={13} y={2} />
        <T p={sh(on(A, B4, 0.55), 2, 19)} s="5" />
        <T p={sh(on(B4, Q4, 0.5), 2, 17)} s="2" />
        <T p={[176, 34]} s="AQ＝7/5 AB" c={HOT} />
        <T p={[224, 170]} s="OQ＝" size={13} anchor="start" />
        <T p={[224, 189]} s="−2/5 OA＋7/5 OB" c={HOT} anchor="start" bold size={13} />
      </Seg>
    </Fig>
  );
}

/* ---------- step5：三角形 OAB ---------- */

const O5: Pt = [54, 178];
const A5: Pt = [146, 32];
const B5: Pt = [330, 188];
const M5 = on(A5, B5, 1 / 2);
const N5 = on(O5, B5, 1 / 5);
const R5 = on(M5, N5, 3 / 8);
function Tri5() {
  return (
    <g>
      <polygon points={poly(O5, A5, B5)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={M5} b={N5} w={1.4} />
      <Tick a={A5} b={M5} />
      <Tick a={M5} b={B5} />
      <T p={sh(O5, -12, 6)} s="O" />
      <T p={sh(A5, 0, -8)} s="A" />
      <T p={sh(B5, 12, 6)} s="B" />
      <T p={sh(on(O5, N5, 0.5), 0, 18)} s="1" />
      <T p={sh(on(N5, B5, 0.5), 0, 18)} s="4" />
    </g>
  );
}
function S5() {
  return (
    <Fig h={226} label="三角形 OAB。辺 AB の中点 M、辺 OB を 1 対 4 に内分する点 N、線分 MN を 3 対 5 に内分する点 R。O から R へ矢印" caption="O から R への矢印を OA、OB で書くと？">
      <Tri5 />
      <Ar a={O5} b={R5} w={2.4} back={4} />
      <Nm p={M5} s="M" x={11} y={-6} />
      <Nm p={N5} s="N" x={2} y={19} />
      <Nm p={R5} s="R" x={8} y={17} />
      <T p={sh(on(M5, R5, 0.5), 7, 14)} s="3" />
      <T p={sh(on(R5, N5, 0.5), 7, 14)} s="5" />
    </Fig>
  );
}
function H5() {
  const s = on(O5, A5, 5 / 16);
  return (
    <Fig h={226} label="O から M への矢印と O から N への矢印を青でかいた図。R から OB に平行な赤い点線を引くと、OA の上に 16 分の 5 の赤い矢印が現れる" caption="M と N を O から見てから、R を分ける">
      <Tri5 />
      <Ar a={O5} b={M5} c={ACC} w={2.4} back={4} />
      <Ar a={O5} b={N5} c={ACC} w={3} back={4} />
      <Ar a={O5} b={R5} w={2.2} back={4} />
      <L a={s} b={R5} c={HOT} w={1.6} dash="4 3" />
      <Ar a={O5} b={s} c={HOT} w={3.4} />
      <Nm p={M5} s="M" x={11} y={-6} />
      <Nm p={N5} s="N" x={2} y={19} />
      <Nm p={R5} s="R" x={8} y={17} />
      <T p={sh(on(M5, R5, 0.5), 7, 14)} s="3" />
      <T p={sh(on(R5, N5, 0.5), 7, 14)} s="5" />
      <T p={sh(s, -6, 0)} s="5/16 OA" c={HOT} anchor="end" bold />
      <T p={[226, 44]} s="OM＝1/2（OA＋OB）" c={ACC} size={12} anchor="start" />
      <T p={[226, 62]} s="ON＝1/5 OB" c={ACC} size={12} anchor="start" />
    </Fig>
  );
}

/* ---------- step6・7：三角形 ABC と、3 点 P・Q・R ---------- */

const A6: Pt = [32, 182];
const B6: Pt = [330, 182];
const C6: Pt = [124, 32];
const c6: Pt = [92, -150];
const P6 = on(A6, B6, 1 / 5);
const R6 = on(C6, A6, 2 / 9);
const Q6 = on(B6, C6, 3 / 8);
const Q7 = on(B6, C6, 9 / 20);
const mean = (p: Pt, q: Pt, r: Pt): Pt => [(p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3];
const G6 = mean(P6, Q6, R6);
const G7 = mean(P6, Q7, R6);

function Tri6({ q, dash = true }: { q: Pt; dash?: boolean }) {
  return (
    <g>
      <polygon points={poly(A6, B6, C6)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      {dash && <polygon points={poly(P6, q, R6)} fill="none" stroke={ACC} strokeWidth="1.4" strokeDasharray="5 4" />}
      <T p={sh(A6, -11, 10)} s="A" />
      <T p={sh(B6, 11, 10)} s="B" />
      <T p={sh(C6, 0, -8)} s="C" />
      <Nm p={P6} s="P" x={0} y={19} />
      <Nm p={R6} s="R" x={-14} y={2} />
      <Nm p={q} s="Q" x={13} y={-4} />
      <T p={sh(on(A6, P6, 0.5), 0, 18)} s="1" size={13} />
      <T p={sh(on(P6, B6, 0.5), 0, 18)} s="4" size={13} />
      <T p={sh(on(C6, R6, 0.5), -12, 2)} s="2" size={13} />
      <T p={sh(on(R6, A6, 0.5), -12, 2)} s="7" size={13} />
    </g>
  );
}
function S6() {
  return (
    <Fig h={222} label="三角形 ABC。辺 AB を 1 対 4 に分ける点 P、辺 BC を 3 対 5 に分ける点 Q、辺 CA を 2 対 7 に分ける点 R。点線の三角形 PQR の重心が G ダッシュ" caption="3 点 P、Q、R の重心 G′ を、A から見ると？">
      <Tri6 q={Q6} />
      <T p={sh(on(B6, Q6, 0.5), 11, -5)} s="3" size={13} />
      <T p={sh(on(Q6, C6, 0.5), 11, -5)} s="5" size={13} />
      <Nm p={G6} s="G′" x={14} y={-4} />
    </Fig>
  );
}
function H6() {
  const p = on(A6, P6, 1 / 3);
  const q = go(p, [Q6[0] - A6[0], Q6[1] - A6[1]], 1 / 3);
  return (
    <Fig h={246} label="A から P、Q、R への青い 3 本の矢印。それぞれを 3 分の 1 にした赤い矢印を順につなぐと、G ダッシュに着く" caption="3 本を 1/3 ずつつなぐと、重心に着く">
      <Tri6 q={Q6} dash={false} />
      <Ar a={A6} b={P6} c={ACC} w={2} back={4} />
      <Ar a={A6} b={Q6} c={ACC} w={2} back={4} />
      <Ar a={A6} b={R6} c={ACC} w={2} back={4} />
      <T p={sh(on(B6, Q6, 0.5), 11, -5)} s="3" size={13} />
      <T p={sh(on(Q6, C6, 0.36), 11, -5)} s="5" size={13} />
      <Ar a={A6} b={p} c={HOT} w={2.8} />
      <Ar a={p} b={q} c={HOT} w={2.8} />
      <Ar a={q} b={G6} c={HOT} w={2.8} back={4} />
      <Nm p={G6} s="G′" x={-2} y={-9} />
      <T p={[206, 32]} s="AP＝1/5 AB" c={ACC} size={12} anchor="start" />
      <T p={[206, 49]} s="AQ＝5/8 AB＋3/8 AC" c={ACC} size={12} anchor="start" />
      <T p={[206, 66]} s="AR＝7/9 AC" c={ACC} size={12} anchor="start" />
      <T p={[180, 221]} s="AG′＝11/40 AB＋83/216 AC" c={HOT} bold />
    </Fig>
  );
}
function S7() {
  return (
    <Fig h={222} label="三角形 ABC。辺 AB を 1 対 4 に分ける点 P と、辺 CA を 2 対 7 に分ける点 R は動かない。点 Q は辺 BC の上を動く。三角形 PQR の重心が G ダッシュ。BQ 対 QC は、たずねている比" caption="AB の係数が 1/4 になる Q は、どこ？">
      <Tri6 q={Q7} />
      <Q p={sh(on(B6, Q7, 0.5), 12, -5)} />
      <Q p={sh(on(Q7, C6, 0.5), 12, -5)} />
      <Nm p={G7} s="G′" x={16} y={-4} />
      <T p={[200, 34]} s="AG′＝1/4 AB＋□ AC" size={13} anchor="start" />
    </Fig>
  );
}
function H7() {
  const e = on(A6, B6, 1 / 4);
  const top = go(e, c6, 0.72);
  const from = mean(P6, B6, R6), to = mean(P6, C6, R6);
  return (
    <Fig h={246} label="Q が辺 BC の上を動くと、重心 G ダッシュは BC に平行な点線の上を動く。AB の係数が 4 分の 1 になるのは青い線の上なので、交わる所で止まる。そのとき BQ 対 QC は 9 対 11" caption="G′ が青い線に乗るのは、Q が 9：11 のとき">
      <Tri6 q={Q7} dash={false} />
      <L a={from} b={to} c={MUTED} w={1.4} dash="4 3" />
      <L a={e} b={top} c={ACC} w={2} />
      <L a={B6} b={Q7} c={HOT} w={3.4} />
      <Dot p={Q7} />
      <T p={sh(on(B6, Q7, 0.5), 12, -5)} s="9" c={HOT} size={16} bold />
      <T p={sh(on(Q7, C6, 0.5), 13, -5)} s="11" c={HOT} size={16} bold />
      <Nm p={G7} s="G′" x={16} y={2} c={HOT} />
      <Dot p={e} c={ACC} />
      <T p={[150, 219]} s="青い線：AB の係数が 1/4 の所" c={ACC} size={12} />
      <T p={[212, 32]} s="BQ は BC の q 倍" size={12} anchor="start" />
      <T p={[226, 52]} s="q＝9/20" c={HOT} anchor="start" />
    </Fig>
  );
}

/* ---------- step8〜10：平行四辺形 ABCD ---------- */

type Para = { a: Pt; b: Pt; d: Pt };
const make = (a: Pt, k: number): Para => ({ a, b: [112 * k, 0], d: [36 * k, -88 * k] });
const at = (p: Para, s: number, t: number): Pt => go(p.a, p.b, s, p.d, t);
function ParaBase({ p, dl = true }: { p: Para; dl?: boolean }) {
  return (
    <g>
      <polygon points={poly(at(p, 0, 0), at(p, 1, 0), at(p, 1, 1), at(p, 0, 1))} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <Ar a={at(p, 0, 0)} b={at(p, 1, 0)} c={ACC} w={2.2} />
      <Ar a={at(p, 0, 0)} b={at(p, 0, 1)} c={ACC} w={2.2} />
      <RT p={sh(at(p, 0.5, 0), 0, 19)} s="*b*" c={ACC} size={15} />
      {dl && <RT p={sh(at(p, 0, 0.5), -12, 4)} s="*d*" c={ACC} size={15} />}
      <T p={sh(at(p, 0, 0), -10, 12)} s="A" />
      <T p={sh(at(p, 1, 0), 10, 12)} s="B" />
      <T p={sh(at(p, 1, 1), 12, -3)} s="C" />
      <T p={sh(at(p, 0, 1), 0, -9)} s="D" />
    </g>
  );
}
const E8 = make([172, 154], 1);
const Q8 = at(E8, -1.5, 1);
/** CQ : QD = 5 : 3 の寸法。 */
function Ext({ p }: { p: Para }) {
  const c = at(p, 1, 1), q = at(p, -1.5, 1), d = at(p, 0, 1);
  return (
    <g>
      <L a={sh(q, 0, -27)} b={sh(c, 0, -27)} c={MUTED} w={1} />
      <L a={sh(q, 0, -32)} b={sh(q, 0, -22)} c={MUTED} w={1} />
      <L a={sh(c, 0, -32)} b={sh(c, 0, -22)} c={MUTED} w={1} />
      <T p={sh(on(q, c, 0.5), 0, -33)} s="5" />
      <T p={sh(on(q, d, 0.5), 0, -8)} s="3" />
    </g>
  );
}
function S8() {
  return (
    <Fig h={202} label="平行四辺形 ABCD。A から B が b、A から D が d。辺 CD を D の側に延ばした先に、CQ 対 QD が 5 対 3 の点 Q。A から Q へ矢印" caption="CD を 5：3 に外分する点 Q">
      <ParaBase p={E8} />
      <Ext p={E8} />
      <L a={Q8} b={at(E8, 0, 1)} w={1.4} dash="5 3" />
      <Ar a={at(E8, 0, 0)} b={Q8} w={2.4} back={4} />
      <Nm p={Q8} s="Q" x={-13} y={5} />
    </Fig>
  );
}
function H8() {
  return (
    <Fig h={202} label="A から D へ d だけ進み、D から b と逆向きに 2 分の 3 だけ進んで Q に着く、赤い 2 本の矢印。CD の長さが 2、DQ の長さが 3" caption="CD が 2、DQ が 3。b の 3/2 倍だけ逆へ">
      <ParaBase p={E8} dl={false} />
      <Ext p={E8} />
      <T p={sh(at(E8, 0.5, 1), 0, -8)} s="2" />
      <Ar a={at(E8, 0, 0)} b={Q8} w={2.4} back={4} />
      <Ar a={at(E8, 0, 0)} b={at(E8, 0, 1)} c={HOT} w={3} />
      <Ar a={at(E8, 0, 1)} b={Q8} c={HOT} w={3.2} back={4} />
      <RT p={sh(at(E8, 0, 0.5), 13, 4)} s="*d*" c={HOT} size={15} />
      <RT p={sh(on(Q8, at(E8, 0, 1), 0.58), 0, 19)} s="−3/2 *b*" c={HOT} size={15} bold />
      <Nm p={Q8} s="Q" x={-13} y={5} />
      <RT p={[14, 152]} s="AQ＝−3/2 *b*＋*d*" c={HOT} anchor="start" bold />
    </Fig>
  );
}

const E9 = make([40, 180], 1.65);
const G9 = at(E9, 2 / 3, 2 / 3);
const P9 = at(E9, 3 / 11, 8 / 11);
function Base9() {
  return (
    <g>
      <ParaBase p={E9} />
      <L a={at(E9, 1, 0)} b={at(E9, 0, 1)} w={1.3} />
      <T p={sh(on(at(E9, 1, 0), P9, 0.32), -11, 4)} s="8" size={13} />
      <T p={sh(on(P9, at(E9, 0, 1), 0.5), 9, 0)} s="3" size={13} />
    </g>
  );
}
function S9() {
  return (
    <Fig h={224} label="平行四辺形 ABCD。A から B が b、A から D が d。対角線 BD を 8 対 3 に内分する点 P と、三角形 BCD の重心 G。G から P へ矢印" caption="G から P への矢印を b、d で書くと？">
      <Base9 />
      <Ar a={G9} b={P9} w={2.4} back={4} />
      <Nm p={P9} s="P" x={-13} y={2} />
      <Nm p={G9} s="G" x={13} y={5} />
    </Fig>
  );
}
function H9() {
  return (
    <Fig h={272} label="A から P への矢印と A から G への矢印を青でかき、G から P への矢印を赤でかいた図。GP は AP 引く AG" caption="どちらも A から見て、AP − AG">
      <Base9 />
      <Ar a={at(E9, 0, 0)} b={P9} c={ACC} w={2.4} back={4} />
      <Ar a={at(E9, 0, 0)} b={G9} c={ACC} w={2.4} back={4} />
      <Ar a={G9} b={P9} c={HOT} w={3.2} back={4} />
      <Nm p={P9} s="P" x={-13} y={2} />
      <Nm p={G9} s="G" x={13} y={5} />
      <RT p={[34, 222]} s="AP＝3/11 *b*＋8/11 *d*" c={ACC} anchor="start" />
      <RT p={[198, 222]} s="AG＝2/3 *b*＋2/3 *d*" c={ACC} anchor="start" />
      <RT p={[180, 245]} s="GP＝−13/33 *b*＋2/33 *d*" c={HOT} size={15} bold />
    </Fig>
  );
}

const G10 = at(E8, 2 / 3, 2 / 3);
const P10 = at(E8, 3 / 11, 8 / 11);
function Base10() {
  return (
    <g>
      <ParaBase p={E8} />
      <Ext p={E8} />
      <L a={at(E8, 1, 0)} b={at(E8, 0, 1)} w={1.3} />
      <L a={Q8} b={at(E8, 0, 1)} w={1.4} dash="5 3" />
    </g>
  );
}
function S10() {
  return (
    <Fig h={202} label="平行四辺形 ABCD。対角線 BD を 8 対 3 に内分する点 P、三角形 BCD の重心 G、辺 CD を 5 対 3 に外分する点 Q。3 点は結んでいない" caption="G、P、Q は、同じ直線の上に並ぶ？">
      <Base10 />
      <T p={sh(on(at(E8, 1, 0), P10, 0.45), -8, 3)} s="8" size={13} />
      <T p={sh(on(P10, at(E8, 0, 1), 0.5), 10, 1)} s="3" size={12} />
      <Nm p={P10} s="P" x={-12} y={9} />
      <Nm p={G10} s="G" x={12} y={8} />
      <Nm p={Q8} s="Q" x={-13} y={5} />
    </Fig>
  );
}
function H10() {
  return (
    <Fig h={248} label="G から P への赤い矢印と、G から Q への赤い矢印が同じ直線の上に重なる図。GQ は GP の 2 分の 11 倍" caption="どちらの係数も 11/2 倍。同じ直線の上">
      <Base10 />
      <Ar a={G10} b={Q8} c={HOT} w={1.6} back={4} />
      <Ar a={G10} b={P10} c={HOT} w={3.6} back={4} />
      <T p={sh(on(at(E8, 1, 0), P10, 0.4), 9, 0)} s="8" size={13} />
      <T p={sh(on(P10, at(E8, 0, 1), 0.5), 10, 1)} s="3" size={12} />
      <Nm p={P10} s="P" x={-5} y={18} />
      <Nm p={G10} s="G" x={12} y={8} />
      <Nm p={Q8} s="Q" x={-13} y={5} />
      <RT p={[24, 196]} s="GP＝−13/33 *b*＋2/33 *d*" size={13} anchor="start" />
      <RT p={[24, 217]} s="GQ＝−13/6 *b*＋1/3 *d*" size={13} anchor="start" />
      <T p={[216, 208]} s="GQ＝11/2 GP" c={HOT} size={15} anchor="start" bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_math3_vec_division_01_1>>": S1,
  "<<HGS_math3_vec_division_01_2>>": S2,
  "<<HGS_math3_vec_division_01_3>>": S3,
  "<<HGS_math3_vec_division_01_4>>": S4,
  "<<HGS_math3_vec_division_01_5>>": S5,
  "<<HGS_math3_vec_division_01_6>>": S6,
  "<<HGS_math3_vec_division_01_7>>": S7,
  "<<HGS_math3_vec_division_01_8>>": S8,
  "<<HGS_math3_vec_division_01_9>>": S9,
  "<<HGS_math3_vec_division_01_10>>": S10,
  "<<HGH_math3_vec_division_01_1>>": H1,
  "<<HGH_math3_vec_division_01_2>>": H2,
  "<<HGH_math3_vec_division_01_3>>": H3,
  "<<HGH_math3_vec_division_01_4>>": H4,
  "<<HGH_math3_vec_division_01_5>>": H5,
  "<<HGH_math3_vec_division_01_6>>": H6,
  "<<HGH_math3_vec_division_01_7>>": H7,
  "<<HGH_math3_vec_division_01_8>>": H8,
  "<<HGH_math3_vec_division_01_9>>": H9,
  "<<HGH_math3_vec_division_01_10>>": H10,
};
