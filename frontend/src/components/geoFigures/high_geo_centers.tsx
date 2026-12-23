/**
 * 数Ⅰ・A 図形の性質 系列4「三角形の五心」（geo_centers_01）の図。
 * HGS＝問題の図（与えた条件だけ・求める値は「?」）、HGH＝ヒント3の図（見つけたことを赤でかき足す）。
 * 見分け：外心＝外接円と頂点への 3 本の半径、内心＝内接円と半分ずつの角（○・×）、重心＝中線と中点の印・2:1。
 * 座標は問題の角・長さから計算する。
 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dim, Dot, FILL, Fig, HOT, INK, L, MUTED, Q, Sq, T, Tick, foot, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const add = (p: Pt, dx: number, dy: number): Pt => [p[0] + dx, p[1] + dy];
/** 線分 ab を m:n に内分する点。 */
const div = (a: Pt, b: Pt, m: number, n: number): Pt => [a[0] + ((b[0] - a[0]) * m) / (m + n), a[1] + ((b[1] - a[1]) * m) / (m + n)];
/** a から b を見た向き（度・反時計回り、0〜360）。 */
const dir = (a: Pt, b: Pt) => ((Math.atan2(a[1] - b[1], b[0] - a[0]) * 180) / Math.PI + 360) % 360;
/** 角の弧と、その中ほどの文字。p から q へ反時計回り。 */
function Ang({ v, p, q, r, s, c = INK, size = 13, bold = false, d = 13, w = 1.4 }: { v: Pt; p: Pt; q: Pt; r: number; s?: string; c?: string; size?: number; bold?: boolean; d?: number; w?: number }) {
  const a1 = dir(v, p);
  const a2 = a1 + ((dir(v, q) - a1 + 360) % 360);
  return (
    <g>
      <Arc o={v} r={r} a1={a1} a2={a2} c={c} w={w} />
      {s && <T p={add(pol(v, r + d, (a1 + a2) / 2), 0, size * 0.36)} s={s} c={c} size={size} bold={bold} />}
    </g>
  );
}
/** 線分 ab のまん中から (dx, dy) ずらした文字。 */
const Mid = ({ a, b, dx, dy, s, c = INK, bold = false, size = 14 }: { a: Pt; b: Pt; dx: number; dy: number; s: string; c?: string; bold?: boolean; size?: number }) => (
  <T p={add(div(a, b, 1, 1), dx, dy)} s={s} c={c} bold={bold} size={size} />
);
function Names({ list }: { list: [string, Pt, number, number][] }) {
  return (
    <g>
      {list.map(([s, p, dx, dy]) => (
        <T key={s} p={add(p, dx, dy)} s={s} />
      ))}
    </g>
  );
}

/* ---------- 外心 ---------- */

type Cir = { O: Pt; R: number; A: Pt; B: Pt; C: Pt };
/** ∠A＝a の三角形と外心。BC は水平、A は中心から見て at 度の向き。 */
function circum(a: number, at: number, O: Pt, R: number): Cir {
  return { O, R, A: pol(O, R, at), B: pol(O, R, 270 - a), C: pol(O, R, 270 + a) };
}
const C1 = circum(56, 93, [180, 134], 104); // ∠OBC＝34° → ∠BOC＝112°
const C2 = circum(44, 98, [180, 134], 104);
const C3 = circum(52, 84, [180, 134], 104);

function Circum({ g, h = 288, label, caption, children }: { g: Cir; h?: number; label: string; caption: string; children: ReactNode }) {
  const { O, R, A, B, C } = g;
  return (
    <Fig h={h} label={label} caption={caption}>
      <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      {children}
      <Dot p={O} c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -11, 12], ["C", C, 11, 12]]} />
    </Fig>
  );
}
function CircumS({ g, a }: { g: Cir; a: string }) {
  const { O, A, B, C } = g;
  return (
    <Circum g={g} label={`三角形 ABC と外心 O、O を中心とする外接円。角 A は ${a} 度。角 BOC は はてな`} caption="O は外心。中心角 ∠BOC は何度？">
      <L a={O} b={B} c={ACC} />
      <L a={O} b={C} c={ACC} />
      <Ang v={A} p={B} q={C} r={24} s={`${a}°`} d={14} />
      <Ang v={O} p={B} q={C} r={16} c={ACC} />
      <Q p={add(O, 0, 38)} />
      <T p={add(O, 0, -9)} s="O" c={ACC} />
    </Circum>
  );
}
function S1() {
  const { O, B, C } = C1;
  return (
    <Circum g={C1} label="三角形 ABC と外心 O、O を中心とする外接円。角 OBC は 34 度。角 OCB は はてな" caption="O は外心。∠OCB は何度？">
      <L a={O} b={B} c={ACC} />
      <L a={O} b={C} c={ACC} />
      <Ang v={B} p={C} q={O} r={24} s="34°" size={12} d={22} />
      <Ang v={C} p={O} q={B} r={24} c={ACC} />
      <Q p={add(pol(C, 40, 163), 0, 6)} />
      <T p={add(O, 0, -9)} s="O" c={ACC} />
    </Circum>
  );
}
const S2 = () => <CircumS g={C2} a="44" />;
const S3 = () => <CircumS g={C3} a="52" />;

function H1() {
  const { O, A, B, C } = C1;
  return (
    <Circum g={C1} label="外心 O から頂点 B と C への線は同じ長さで、三角形 OBC は二等辺三角形。角 OBC も角 OCB も 34 度" caption="OB＝OC だから、底角どうしが等しい">
      <polygon points={poly(O, B, C)} fill={FILL} />
      <L a={B} b={C} w={1.6} />
      <L a={O} b={A} c={MUTED} dash="5 4" />
      <L a={O} b={B} c={HOT} w={2.4} />
      <L a={O} b={C} c={HOT} w={2.4} />
      <Tick a={O} b={B} c={HOT} />
      <Tick a={O} b={C} c={HOT} />
      <Ang v={B} p={C} q={O} r={24} s="34°" size={12} d={22} />
      <Ang v={C} p={O} q={B} r={24} s="34°" c={HOT} size={15} bold d={23} w={1.9} />
      <T p={add(O, 13, -5)} s="O" c={ACC} />
    </Circum>
  );
}
function H2() {
  const { O, R, A, B, C } = C2;
  const X = pol(O, R, 98 + 180);
  return (
    <Circum g={C2} label="外心 O から 3 つの頂点への線は同じ長さ。A から O を通る線で角 A を a と b に分けると、O のところの角は 2a と 2b になる。a たす b は 44 度、2a たす 2b は 88 度" caption="a＋b＝44° なら、2a＋2b＝88°">
      <L a={O} b={X} c={MUTED} w={1.3} dash="5 4" />
      <L a={O} b={A} c={HOT} w={2} />
      <L a={O} b={B} c={HOT} w={2} />
      <L a={O} b={C} c={HOT} w={2} />
      <Tick a={O} b={A} c={HOT} />
      <Tick a={O} b={B} c={HOT} />
      <Tick a={O} b={C} c={HOT} />
      <Ang v={A} p={B} q={O} r={30} s="a" size={14} d={11} />
      <Ang v={A} p={O} q={C} r={36} s="b" size={14} d={11} />
      <Ang v={B} p={O} q={A} r={30} s="a" size={14} d={11} />
      <Ang v={C} p={A} q={O} r={34} s="b" size={14} d={11} />
      <Ang v={O} p={B} q={X} r={20} s="2a" c={HOT} size={15} bold d={14} w={1.9} />
      <Ang v={O} p={X} q={C} r={26} s="2b" c={HOT} size={15} bold d={14} w={1.9} />
      <T p={add(O, 14, -4)} s="O" c={ACC} />
      <T p={[352, 24]} s="∠A＝44°" size={14} anchor="end" />
      <T p={[352, 46]} s="∠BOC＝88°" size={15} c={HOT} bold anchor="end" />
    </Circum>
  );
}
function H3() {
  const { O, A, B, C } = C3;
  return (
    <Circum g={C3} label="外心 O から 3 つの頂点への線は同じ長さ。角 A は 52 度、中心の角 BOC はその 2 倍の 104 度" caption="中心の角は、頂点の角の 2 倍">
      <L a={O} b={A} c={HOT} w={1.6} />
      <L a={O} b={B} c={HOT} w={2.2} />
      <L a={O} b={C} c={HOT} w={2.2} />
      <Tick a={O} b={A} c={HOT} />
      <Tick a={O} b={B} c={HOT} />
      <Tick a={O} b={C} c={HOT} />
      <Ang v={A} p={B} q={C} r={24} />
      <T p={[8, 24]} s="∠A＝52°" size={14} anchor="start" />
      <Ang v={O} p={B} q={C} r={18} s="104°" c={HOT} size={16} bold d={14} w={1.9} />
      <T p={add(O, 15, -3)} s="O" c={ACC} />
      <T p={[352, 24]} s="52°×2＝104°" size={14} c={HOT} bold anchor="end" />
    </Circum>
  );
}

/* ---------- 内心 ---------- */

type Inc = { A: Pt; B: Pt; C: Pt; I: Pt; r: number };
/** ∠B・∠C と底辺の長さから、A と内心 I を求める。 */
function incen(b: number, c: number, B: Pt, w: number): Inc {
  const sin = (d: number) => Math.sin((d * Math.PI) / 180);
  const at = (p: number, q: number): Pt => pol(B, (w * sin(q)) / sin(p + q), p);
  const I = at(b / 2, c / 2);
  return { A: at(b, c), B, C: [B[0] + w, B[1]], I, r: B[1] - I[1] };
}
const I4 = incen(56, 48, [40, 222], 280);
const I5 = incen(44, 36, [24, 176], 312);

function IncS({ g, h, a }: { g: Inc; h: number; a: string }) {
  const { A, B, C, I, r } = g;
  return (
    <Fig h={h} label={`三角形 ABC と内心 I、I を中心とする内接円。角 A は ${a} 度。角 BIC は はてな`} caption="I は内心。∠BIC は何度？">
      <circle cx={I[0]} cy={I[1]} r={r} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={B} b={I} c={ACC} />
      <L a={C} b={I} c={ACC} />
      <Ang v={A} p={B} q={C} r={16} s={`${a}°`} d={13} />
      <Ang v={I} p={B} q={C} r={14} c={ACC} />
      <Q p={add(I, 0, 35)} />
      <Dot p={I} c={ACC} />
      <T p={add(I, 13, -4)} s="I" c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -10, 12], ["C", C, 10, 12]]} />
    </Fig>
  );
}
const S4 = () => <IncS g={I4} h={262} a="76" />;
const S5 = () => <IncS g={I5} h={218} a="100" />;
/** ○＝∠B の半分、×＝∠C の半分。三角形 IBC の残りが ∠BIC。 */
function IncH({ g, h, a, half, ans, label, caption, touch = false, tx }: { g: Inc; h: number; a: string; half: string; ans: string; label: string; caption: string; touch?: boolean; tx: number }) {
  const { A, B, C, I, r } = g;
  const X = foot(I, B, C), Y = foot(I, A, B), Z = foot(I, C, A);
  return (
    <Fig h={h} label={label} caption={caption}>
      <polygon points={poly(I, B, C)} fill={FILL} />
      <circle cx={I[0]} cy={I[1]} r={r} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <polygon points={poly(A, B, C)} fill="none" stroke={INK} strokeWidth="1.6" />
      {touch && (
        <g>
          {([[X, B], [Y, A], [Z, C]] as [Pt, Pt][]).map(([p, q]) => (
            <g key={p.join()}>
              <L a={I} b={p} c={MUTED} w={1.2} dash="4 3" />
              <Sq v={p} p={I} q={q} c={MUTED} />
            </g>
          ))}
        </g>
      )}
      <L a={B} b={I} c={HOT} w={2.2} />
      <L a={C} b={I} c={HOT} w={2.2} />
      <Ang v={B} p={C} q={I} r={34} s="○" c={HOT} size={12} d={9} />
      <Ang v={B} p={I} q={A} r={34} s="○" c={HOT} size={12} d={9} />
      <Ang v={C} p={I} q={B} r={34} s="×" c={HOT} size={15} d={9} />
      <Ang v={C} p={A} q={I} r={34} s="×" c={HOT} size={15} d={9} />
      <Ang v={A} p={B} q={C} r={16} s={a} d={touch ? 14 : 12} />
      <Ang v={I} p={B} q={C} r={12} c={HOT} w={1.9} />
      <T p={add(I, touch ? 29 : 0, touch ? 42 : 30)} s={ans} c={HOT} bold size={16} />
      <Dot p={I} c={ACC} />
      <T p={add(I, touch ? 6 : 13, touch ? -9 : -4)} s="I" c={ACC} />
      <Names list={[["A", A, 0, -8], ["B", B, -10, 12], ["C", C, 10, 12]]} />
      <T p={[tx, 24]} s={half} c={HOT} size={14} bold anchor="end" />
    </Fig>
  );
}
const H4 = () => (
  <IncH g={I4} h={262} a="76°" half="○＋×＝52°" ans="128°" touch tx={354} label="内心 I から 3 つの辺への垂線は同じ長さ。角 B は丸が 2 つ、角 C はばつが 2 つに分かれる。丸たすばつは 52 度、角 BIC は 128 度" caption="○○＋××＝104° の半分が 52°、残りが 128°" />
);
const H5 = () => (
  <IncH g={I5} h={218} a="100°" half="○＋×＝40°" ans="140°" tx={354} label="角 A が 100 度の三角形と内心 I。角 B は丸が 2 つ、角 C はばつが 2 つに分かれる。丸たすばつは 40 度、角 BIC は 140 度" caption="○○＋××＝80° の半分が 40°、残りが 140°" />
);

/* 辺が AB＝8・AC＝4・BC＝9 の三角形（step6・7） */
const U = 34;
const TB: Pt = [27, 172];
const TC: Pt = [TB[0] + 9 * U, TB[1]];
const TA: Pt = [TB[0] + ((64 - 16 + 81) / 18) * U, TB[1] - Math.sqrt(64 - (129 / 18) ** 2) * U];
const TD: Pt = [TB[0] + 6 * U, TB[1]];
const TI = div(TA, TD, 4, 3);
function Side({ children, h, label, caption }: { children: ReactNode; h: number; label: string; caption: string }) {
  return (
    <Fig h={h} label={label} caption={caption}>
      <polygon points={poly(TA, TB, TC)} fill="none" stroke={INK} strokeWidth="1.6" />
      {children}
      <Dot p={TI} c={ACC} />
      <Names list={[["A", TA, 0, -8], ["B", TB, -11, 6], ["C", TC, 11, 6], ["D", TD, 0, 18]]} />
    </Fig>
  );
}
const S6 = () => (
  <Side h={234} label="三角形 ABC。角 A の二等分線が辺 BC と D で交わり、内心 I は AD の上にある。AC は 4、BD は 6、DC は 3。AB は はてな" caption="AD は ∠A の二等分線。AB の長さは？">
    <L a={TA} b={TD} c={ACC} w={1.8} />
    <Ang v={TA} p={TB} q={TD} r={18} c={ACC} />
    <Ang v={TA} p={TD} q={TC} r={22} c={ACC} />
    <Mid a={TA} b={TC} dx={14} dy={0} s="4" />
    <Mid a={TB} b={TD} dx={0} dy={18} s="6" />
    <Mid a={TD} b={TC} dx={0} dy={18} s="3" />
    <Q p={add(div(TA, TB, 1, 1), -8, -8)} />
    <T p={add(TI, -11, 3)} s="I" c={ACC} />
  </Side>
);
const S7 = () => (
  <Side h={248} label="三角形 ABC で AB は 8、AC は 4、BC は 9。角 A の二等分線と辺 BC の交点が D、内心 I は AD の上。AI 対 ID は はてな" caption="内心 I は AD を、どんな比に分ける？">
    <L a={TA} b={TD} c={ACC} w={1.8} />
    <Ang v={TA} p={TB} q={TD} r={18} c={ACC} />
    <Ang v={TA} p={TD} q={TC} r={22} c={ACC} />
    <Mid a={TA} b={TC} dx={14} dy={0} s="4" />
    <Mid a={TA} b={TB} dx={-8} dy={-8} s="8" />
    <Dim a={add(TB, 0, 28)} b={add(TC, 0, 28)} />
    <Mid a={TB} b={TC} dx={0} dy={45} s="9" />
    <T p={add(TI, -11, 3)} s="I" c={ACC} />
    <Q p={[78, 44]} s="AI : ID ＝ ?" />
  </Side>
);
const H6 = () => (
  <Side h={234} label="角 A の二等分線 AD。BD が 6、DC が 3 で 2 対 1 なので、AB と AC も 2 対 1。AC が 4 だから AB は 8" caption="BD : DC ＝ 2 : 1 なら、AB : AC も 2 : 1">
    <L a={TA} b={TD} c={ACC} w={1.8} />
    <Ang v={TA} p={TB} q={TD} r={18} c={ACC} />
    <Ang v={TA} p={TD} q={TC} r={22} c={ACC} />
    <L a={TB} b={TD} c={HOT} w={3} />
    <L a={TB} b={TA} c={HOT} w={3} />
    <Mid a={TA} b={TC} dx={14} dy={0} s="4" />
    <Mid a={TB} b={TD} dx={0} dy={18} s="6" c={HOT} bold />
    <Mid a={TD} b={TC} dx={0} dy={18} s="3" />
    <Mid a={TA} b={TB} dx={-30} dy={-12} s="4×2＝8" c={HOT} bold size={16} />
    <T p={add(TI, -11, 3)} s="I" c={ACC} />
  </Side>
);
const H7 = () => (
  <Side h={248} label="三角形 ABD に色をつけた図。BI は角 B の二等分線で、BA は 8、BD は 6。AI 対 ID は 4 対 3。BC は 9、DC は 3、AC は 4" caption="△ABD で、BI は ∠B の二等分線">
    <polygon points={poly(TA, TB, TD)} fill={FILL} />
    <L a={TA} b={TB} w={1.6} />
    <L a={TB} b={TD} w={1.6} />
    <L a={TA} b={TI} c={HOT} w={3} />
    <L a={TI} b={TD} c={ACC} w={3} />
    <L a={TB} b={TI} c={HOT} w={2} />
    <Ang v={TB} p={TD} q={TI} r={48} c={HOT} />
    <Ang v={TB} p={TI} q={TA} r={54} c={HOT} />
    <Mid a={TA} b={TC} dx={14} dy={0} s="4" />
    <Mid a={TA} b={TB} dx={-8} dy={-8} s="8" bold />
    <Mid a={TB} b={TD} dx={0} dy={18} s="6" bold />
    <Mid a={TD} b={TC} dx={0} dy={18} s="3" />
    <Dim a={add(TB, 0, 28)} b={add(TC, 0, 28)} />
    <Mid a={TB} b={TC} dx={0} dy={45} s="9" />
    <Mid a={TA} b={TI} dx={11} dy={8} s="④" c={HOT} bold />
    <Mid a={TI} b={TD} dx={13} dy={8} s="③" c={ACC} bold />
    <T p={add(TI, -8, -8)} s="I" c={ACC} />
    <T p={[82, 44]} s="AI : ID ＝ 8 : 6" c={HOT} bold size={14} />
    <T p={[106, 64]} s="＝ 4 : 3" c={HOT} bold size={14} />
  </Side>
);

/* ---------- 重心 ---------- */

/** 3 本の中線の図（step8〜9 で共通）。 */
const GA: Pt = [170, 34], GB: Pt = [60, 208], GC: Pt = [302, 196];
const GM = div(GB, GC, 1, 1), GN = div(GA, GC, 1, 1), GL = div(GA, GB, 1, 1), GG = div(GA, GM, 2, 1);
function Medians({ children, label, caption }: { children: ReactNode; label: string; caption: string }) {
  return (
    <Fig h={256} label={label} caption={caption}>
      <polygon points={poly(GA, GB, GC)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={GB} b={GN} c={MUTED} w={1.3} />
      <L a={GC} b={GL} c={MUTED} w={1.3} />
      <Tick a={GB} b={GM} />
      <Tick a={GM} b={GC} />
      {children}
      <Dot p={GG} c={ACC} />
      <Dot p={GM} c={ACC} />
      <Names list={[["A", GA, 0, -8], ["B", GB, -12, 6], ["C", GC, 12, 6], ["M", GM, 2, 19], ["G", GG, 14, -9]]} />
    </Fig>
  );
}
const S8 = () => (
  <Medians label="三角形 ABC と 3 本の中線。M は BC の中点、G は重心。GM は GA の何倍かは はてな" caption="G は重心。GM は GA の何倍？">
    <L a={GA} b={GM} c={ACC} w={2.2} />
  </Medians>
);
const S9 = () => (
  <Medians label="三角形 ABC と 3 本の中線。M は BC の中点、G は重心。中線 AM の長さは 15。AG は はてな" caption="G は重心。AM＝15 のとき、AG は？">
    <L a={GA} b={GM} c={ACC} w={2.2} />
    <T p={[62, 60]} s="AM ＝ 15" size={15} />
    <Q p={add(div(GA, GG, 1, 1), 12, 0)} />
  </Medians>
);
const H8 = () => (
  <Medians label="三角形 ABC と 3 本の中線。重心 G は中線 AM を、頂点の側 AG が 2、中点の側 GM が 1 に分ける" caption="頂点の側が 2、中点の側が 1">
    <L a={GA} b={GG} c={HOT} w={3.4} />
    <L a={GG} b={GM} c={ACC} w={3.4} />
    <T p={add(div(GA, GG, 1, 1), 15, 2)} s="②" c={HOT} size={17} bold />
    <T p={add(div(GG, GM, 1, 1), 15, 10)} s="①" c={ACC} size={17} bold />
    <T p={[64, 52]} s="GM は GA の" c={HOT} bold size={14} />
    <T p={[60, 76]} s="1/2 倍" c={HOT} bold size={16} />
  </Medians>
);
function H9() {
  const K = div(GA, GG, 1, 1);
  const w = 6;
  return (
    <Medians label="中線 AM の長さ 15 を 3 等分した図。1 つ分は 5。AG は 2 つ分で 10、GM は 1 つ分で 5" caption="15 を 3 等分した、2 つ分が AG">
      <L a={GA} b={GG} c={HOT} w={3.4} />
      <L a={GG} b={GM} c={ACC} w={3.4} />
      <L a={add(K, -w, 0)} b={add(K, w, 0)} c={HOT} w={2} />
      <T p={add(div(GA, K, 1, 1), 12, 10)} s="5" c={HOT} bold />
      <T p={add(div(K, GG, 1, 1), 12, 2)} s="5" c={HOT} bold />
      <T p={add(div(GG, GM, 1, 1), 12, 10)} s="5" c={ACC} bold />
      <T p={[62, 52]} s="AM ＝ 15" size={15} />
      <T p={[62, 76]} s="AG ＝ 10" size={16} c={HOT} bold />
    </Medians>
  );
}

/* ---------- step10：外心と内心を重ねる（∠A＝38°・∠B＝74°・∠C＝68°） ---------- */

const T10 = circum(38, 232 - 136, [180, 146], 118);
const I10 = incen(74, 68, T10.B, T10.C[0] - T10.B[0]).I;
const S10 = () => {
  const { O, B, C } = T10;
  return (
    <Circum g={T10} h={304} label="三角形 ABC の内部に外心 O と内心 I がある。角 BOC は 76 度。角 BIC は はてな" caption="O は外心、I は内心。∠BIC は何度？">
      <L a={O} b={B} c={MUTED} w={1.6} />
      <L a={O} b={C} c={MUTED} w={1.6} />
      <L a={I10} b={B} c={ACC} w={1.8} />
      <L a={I10} b={C} c={ACC} w={1.8} />
      <Ang v={O} p={B} q={C} r={11} />
      <T p={add(O, 0, 27)} s="76°" size={12} />
      <Ang v={I10} p={B} q={C} r={11} c={ACC} />
      <Q p={add(I10, 0, 31)} />
      <Dot p={I10} c={ACC} />
      <T p={add(O, 0, -9)} s="O" />
      <T p={add(I10, 12, -1)} s="I" c={ACC} />
    </Circum>
  );
};
const H10 = () => {
  const { O, A, B, C } = T10;
  return (
    <Circum g={T10} h={304} label="外心 O の角 BOC が 76 度なので、角 A はその半分の 38 度。内心 I の角 BIC は 90 度に 38 度の半分 19 度をたして 109 度" caption="76° → 半分の 38° → 90°＋19°＝109°">
      <L a={O} b={B} c={MUTED} w={1.6} />
      <L a={O} b={C} c={MUTED} w={1.6} />
      <L a={I10} b={B} c={ACC} w={1.8} />
      <L a={I10} b={C} c={ACC} w={1.8} />
      <Ang v={O} p={B} q={C} r={11} />
      <T p={add(O, 0, 27)} s="76°" size={12} />
      <Ang v={A} p={B} q={C} r={34} s="38°" c={HOT} size={15} bold d={24} w={2} />
      <Ang v={I10} p={B} q={C} r={11} c={HOT} w={2} />
      <T p={add(I10, 2, 31)} s="109°" c={HOT} size={16} bold />
      <Dot p={I10} c={ACC} />
      <T p={add(O, 0, -9)} s="O" />
      <T p={add(I10, 12, -1)} s="I" c={ACC} />
      <T p={[8, 24]} s="① ∠A＝76°÷2" c={HOT} size={13} anchor="start" />
      <T p={[352, 24]} s="② 90°＋38°÷2" c={HOT} size={13} anchor="end" />
    </Circum>
  );
};

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_geo_centers_01_1>>": S1,
  "<<HGS_geo_centers_01_2>>": S2,
  "<<HGS_geo_centers_01_3>>": S3,
  "<<HGS_geo_centers_01_4>>": S4,
  "<<HGS_geo_centers_01_5>>": S5,
  "<<HGS_geo_centers_01_6>>": S6,
  "<<HGS_geo_centers_01_7>>": S7,
  "<<HGS_geo_centers_01_8>>": S8,
  "<<HGS_geo_centers_01_9>>": S9,
  "<<HGS_geo_centers_01_10>>": S10,
  "<<HGH_geo_centers_01_1>>": H1,
  "<<HGH_geo_centers_01_2>>": H2,
  "<<HGH_geo_centers_01_3>>": H3,
  "<<HGH_geo_centers_01_4>>": H4,
  "<<HGH_geo_centers_01_5>>": H5,
  "<<HGH_geo_centers_01_6>>": H6,
  "<<HGH_geo_centers_01_7>>": H7,
  "<<HGH_geo_centers_01_8>>": H8,
  "<<HGH_geo_centers_01_9>>": H9,
  "<<HGH_geo_centers_01_10>>": H10,
};
