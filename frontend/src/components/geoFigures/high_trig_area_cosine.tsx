/**
 * 高校「三角比」系列4（垂線で面積と余弦定理 algebra1_trig_area_cosine_01）の図。HGS＝問題の図、HGH＝ヒント3の図。
 * 向きは既存の <<TRIG_ACUTE_ALTITUDE>> と同じ：はさむ角 θ が左下、底辺が a、左の斜めの辺が b。
 * 面積・垂線の問題は「θ・斜辺・使う辺」を赤に、余弦定理の問題は「はさむ 2 辺」を青、「θ と対辺」を赤にする。
 */
import type { ReactElement } from "react";
import { ACC, Arc, Dim, FILL, Fig, HOT, Head, INK, L, MUTED, Q, Sq, T, foot, pol, poly, unit } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** 角の頂点 V から右へ a、角 deg の向きに b。E は a の端、P は b の端、F は P から底辺（の延長）への垂線の足。 */
export function sas(V: Pt, u: number, a: number, b: number, deg: number) {
  const E: Pt = [V[0] + a * u, V[1]];
  const P = pol(V, b * u, deg);
  return { V, E, P, F: [P[0], V[1]] as Pt };
}

/** 線分 ab のそばの文字。点 away の反対側へ d だけ離す。t は a からの割合。 */
export function Lab({ a, b, away, s, d = 13, t = 0.5, c = INK, size = 14, bold = false }: { a: Pt; b: Pt; away: Pt; s: string; d?: number; t?: number; c?: string; size?: number; bold?: boolean }) {
  const w = unit(a, b);
  const n: Pt = [-w[1], w[0]];
  const k = (away[0] - a[0]) * n[0] + (away[1] - a[1]) * n[1] > 0 ? -d : d;
  return <T p={[a[0] + (b[0] - a[0]) * t + n[0] * k, a[1] + (b[1] - a[1]) * t + n[1] * k + 5]} s={s} c={c} size={size} bold={bold} />;
}
/** 角の印と、その文字（角の真ん中の向き r2）。 */
export function Ang({ o, a1, a2, s, r = 22, r2 = 38, dir, c = INK, w = 1.4, bold = false, size = 13 }: { o: Pt; a1: number; a2: number; s: string; r?: number; r2?: number; dir?: number; c?: string; w?: number; bold?: boolean; size?: number }) {
  const m = pol(o, r2, dir ?? (a1 + a2) / 2);
  return (
    <g>
      <Arc o={o} r={r} a1={a1} a2={a2} c={c} w={w} />
      <T p={[m[0], m[1] + 4.5]} s={s} c={c} size={size} bold={bold} />
    </g>
  );
}
export function Arrow({ a, b, c = HOT }: { a: Pt; b: Pt; c?: string }) {
  return (
    <g>
      <L a={a} b={b} c={c} w={1.2} dash="4 3" />
      <Head from={a} to={b} c={c} s={8} />
    </g>
  );
}
export const mid = (a: Pt, b: Pt, t = 0.5): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** 問題の図：2 辺とはさむ角（または 3 辺）の三角形だけ。 */
export function Given({ V, u, a, b, deg, h, la, lb, lc, ang, r2, label, caption, right = false }: { V: Pt; u: number; a: number; b: number; deg: number; h: number; la: string; lb: string; lc?: string; ang: string; r2?: number; label: string; caption: string; right?: boolean }) {
  const { E, P } = sas(V, u, a, b, deg);
  return (
    <Fig h={h} label={label} caption={caption}>
      <polygon points={poly(V, E, P)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      {right ? <Sq v={V} p={E} q={P} c={ACC} /> : <Ang o={V} a1={0} a2={deg} s={ang} r2={r2} c={ACC} />}
      {right && <T p={[V[0] + 28, V[1] - 13]} s={ang} c={ACC} size={13} />}
      <Lab a={V} b={E} away={P} s={la} />
      <Lab a={V} b={P} away={E} s={lb} d={lb.length > 1 ? 24 : 13} />
      {lc && <Lab a={E} b={P} away={V} s={lc} d={lc.length > 1 ? 21 : 13} c={lc.includes("?") ? ACC : INK} bold={lc.includes("?")} />}
    </Fig>
  );
}

/** ヒント3：垂線を下ろし、左の直角三角形（斜辺 b・角 θ）から高さを読む。 */
export function Height({ V, u, a, b, deg, h, la, lb, lh, dh = 24, th = 0.5, r2, note, noteAt, label, caption, children }: { V: Pt; u: number; a: number; b: number; deg: number; h: number; la: string; lb: string; lh: string; dh?: number; th?: number; r2?: number; note: string; noteAt: Pt; label: string; caption: string; children?: ReactElement }) {
  const { E, P, F } = sas(V, u, a, b, deg);
  return (
    <Fig h={h} label={label} caption={caption}>
      <polygon points={poly(V, F, P)} fill={FILL} />
      <polygon points={poly(V, E, P)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={V} b={P} c={HOT} w={2.4} />
      <L a={P} b={F} c={HOT} w={2.4} />
      <Sq v={F} p={V} q={P} c={HOT} />
      <Ang o={V} a1={0} a2={deg} s={`${deg}°`} r2={r2} c={HOT} w={1.8} bold />
      <Lab a={V} b={E} away={P} s={la} />
      <Lab a={V} b={P} away={E} s={lb} c={HOT} />
      <Lab a={F} b={P} away={V} s={lh} c={HOT} d={dh} t={th} size={13} bold />
      <T p={noteAt} s={note} c={HOT} size={14} bold />
      {children}
    </Fig>
  );
}

/** ヒント3：はさむ 2 辺（青）と、θ から見た対辺（赤）。back なら対辺から θ へもどる向き。ghost は θ＝90° にしたとき。 */
export function Clasp({ V, u, a, b, deg, h, la, lb, lc, dc = 24, db, tb = 0.5, dir, ang, r2, notes, notesAt, label, caption, back = false, boldC = true, ghost, children }: { V: Pt; u: number; a: number; b: number; deg: number; h: number; la: string; lb: string; lc: string; dc?: number; db?: number; tb?: number; dir?: number; ang: string; r2?: number; notes: [string, boolean][]; notesAt: Pt; label: string; caption: string; back?: boolean; boldC?: boolean; ghost?: string; children?: ReactElement }) {
  const { E, P } = sas(V, u, a, b, deg);
  const G = pol(V, b * u, 90);
  const m = foot(V, E, P);
  // dir（鈍角のとき）：角の文字を dir の向きへよけ、矢印は対辺へまっすぐ
  const s = dir ? mid(V, m, 0.42) : pol(V, (r2 ?? 38) + 16, deg / 2);
  const w = unit(m, V);
  const e: Pt = [m[0] + w[0] * 5, m[1] + w[1] * 5];
  return (
    <Fig h={h} label={label} caption={caption}>
      <polygon points={poly(V, E, P)} fill={FILL} />
      {ghost && (
        <g>
          <L a={V} b={G} c={MUTED} w={1.2} dash="4 3" />
          <L a={G} b={E} c={MUTED} w={1.2} dash="4 3" />
          <T p={[G[0] + 4, G[1] - 8]} s={ghost} c={MUTED} size={12} anchor="start" />
        </g>
      )}
      {children}
      <L a={V} b={E} c={ACC} w={2.6} />
      <L a={V} b={P} c={ACC} w={2.6} />
      <L a={E} b={P} c={HOT} w={2.6} />
      <Ang o={V} a1={0} a2={deg} s={ang} r2={r2} dir={dir} c={HOT} w={1.8} bold />
      {back ? <Arrow a={e} b={s} /> : <Arrow a={s} b={e} />}
      <Lab a={V} b={E} away={P} s={la} c={ACC} bold />
      <Lab a={V} b={P} away={E} s={lb} c={ACC} bold d={db ?? (lb.length > 1 ? 24 : 13)} t={tb} />
      <Lab a={E} b={P} away={V} s={lc} c={HOT} bold={boldC} d={dc} />
      {notes.map(([n, k], i) => (
        <T key={n} p={[notesAt[0], notesAt[1] + 20 * i]} s={n} size={13} c={k ? HOT : INK} bold={k} />
      ))}
    </Fig>
  );
}

/* ---------- 問題の図 ---------- */

const S1 = () => <Given V={[54, 142]} u={42} a={6} b={4} deg={30} h={186} la="6" lb="4" ang="30°" r2={51} label="2 辺が 4 と 6、はさむ角が 30 度の三角形。高さはかかれていない" caption="高さは、どこにも書いていない。面積は？" />;
const S5 = () => <Given V={[90, 194]} u={31} a={5} b={5} deg={60} h={238} la="a＝5" lb="b＝5" lc="c＝?" ang="60°" label="2 辺が a＝5、b＝5、はさむ角 θ が 60 度の三角形。対辺 c の長さは？" caption="θ＝60° の向かいの辺 c は？" />;
const S2 = () => <Given V={[60, 162]} u={30} a={8} b={5} deg={60} h={206} la="8" lb="5" ang="60°" label="2 辺が 5 と 8、はさむ角が 60 度の三角形" caption="2 辺と、はさむ角。面積は？" />;

function S3() {
  const { V, E, P, F } = sas([56, 162], 36, 7, 4, 60);
  return (
    <Fig h={226} label="2 辺が b＝4、a＝7、はさむ角が 60 度の三角形。頂点から底辺 a に垂線を下ろした。角 θ の側の片の長さは？" caption="垂線の足で、底辺 a が 2 つに分かれる">
      <polygon points={poly(V, E, P)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={P} b={F} dash="4 3" />
      <Sq v={F} p={E} q={P} />
      <Ang o={V} a1={0} a2={60} s="60°" c={ACC} />
      <Lab a={V} b={P} away={E} s="b＝4" d={26} />
      <L a={V} b={F} c={ACC} w={2.6} />
      <Q p={[(V[0] + F[0]) / 2, V[1] + 18]} />
      <Dim a={[V[0], V[1] + 27]} b={[E[0], V[1] + 27]} />
      <T p={[(V[0] + E[0]) / 2 + 40, V[1] + 21]} s="a＝7" />
    </Fig>
  );
}

const S4 = () => <Given V={[112, 184]} u={42} a={3} b={4} deg={60} h={228} la="a＝3" lb="b＝4" lc="c＝?" ang="60°" label="2 辺が a＝3、b＝4、はさむ角が 60 度の三角形。対辺 c の長さは？" caption="60° の向かいの辺 c は？" />;
const S6 = () => <Given V={[112, 184]} u={35} a={3} b={5} deg={60} h={228} la="a＝3" lb="b＝5" lc="c＝?" ang="60°" label="2 辺が a＝3、b＝5、はさむ角 θ が 60 度の三角形。対辺 c の長さは？" caption="θ＝60° の向かいの辺 c は？" />;
const S7 = () => <Given V={[112, 184]} u={35} a={3} b={5} deg={60} h={228} la="3" lb="5" lc="√19" ang="θ" r2={34} label="3 辺が 3、5、ルート 19 の三角形。辺 3 と 5 のはさむ角 θ のコサインは？" caption="3 と 5 がはさむ角 θ の cos は？" />;
const S8 = () => <Given V={[40, 118]} u={40} a={7} b={4} deg={30} h={162} la="7" lb="4" ang="30°" r2={51} label="2 辺が 7 と 4、はさむ角が 30 度の三角形" caption="2 辺と、はさむ角。面積は？" />;
const S10 = () => <Given V={[92, 174]} u={29} a={6} b={5} deg={90} h={218} la="a＝6" lb="b＝5" ang="90°" right label="2 辺が a＝6、b＝5、はさむ角が 90 度の三角形" caption="はさむ角が 90° のとき、面積は？" />;

/* ---------- ヒント3の図 ---------- */

const H1 = () => <Height V={[54, 142]} u={42} a={6} b={4} deg={30} h={186} la="6" lb="4" lh="高さ 2" r2={51} dh={25} th={0.34} note="S＝6×2÷2＝6" noteAt={[272, 50]} label="2 辺が 4 と 6、はさむ角 30 度の三角形。垂線を下ろすと、斜辺 4・角 30 度の直角三角形ができ、高さは 4 sin 30 度で 2。面積は 6" caption="垂線 1 本で、高さ＝4 sin30°＝2" />;
const H2 = () => <Height V={[60, 172]} u={30} a={8} b={5} deg={60} h={216} la="8" lb="5" lh="5 sin60°" dh={41} th={0.42} note="S＝10√3" noteAt={[260, 60]} label="2 辺が 5 と 8、はさむ角 60 度の三角形。高さは 5 sin 60 度。面積は 10 ルート 3" caption="5 に sin60° をかけると、高さになる" />;

function H3() {
  const { V, E, P, F } = sas([56, 162], 36, 7, 4, 60);
  return (
    <Fig h={238} label="b＝4、a＝7、はさむ角 60 度の三角形。垂線の左の直角三角形で、斜辺 4 に cos 60 度をかけた 2 が、角 θ の側の片の長さ" caption="斜辺 4 に cos60° で、底辺の切れ端">
      <polygon points={poly(V, F, P)} fill={FILL} />
      <polygon points={poly(V, E, P)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={P} b={F} dash="4 3" />
      <Sq v={F} p={V} q={P} />
      <L a={V} b={P} c={HOT} w={2.4} />
      <L a={V} b={F} c={HOT} w={3} />
      <Ang o={V} a1={0} a2={60} s="60°" c={HOT} w={1.8} bold />
      <Lab a={V} b={P} away={E} s="b＝4" d={26} c={HOT} />
      <T p={[(V[0] + F[0]) / 2, V[1] + 19]} s="4 cos60°＝2" c={HOT} bold />
      <Dim a={[V[0], V[1] + 33]} b={[E[0], V[1] + 33]} />
      <T p={[(V[0] + E[0]) / 2 + 50, V[1] + 27]} s="a＝7" />
    </Fig>
  );
}

function H4() {
  const { V, E, P, F } = sas([112, 184], 42, 3, 4, 60);
  return (
    <Fig h={262} label="a＝3、b＝4、はさむ角 60 度の三角形。垂線の右にできる直角三角形は、縦が 2 ルート 3、横が 3−2＝1、斜辺が c。c はルート 13" caption="右の直角三角形で、縦 2√3・横 1 の三平方">
      <polygon points={poly(F, E, P)} fill={FILL} />
      <polygon points={poly(V, E, P)} fill="none" stroke={INK} strokeWidth="1.6" />
      <L a={P} b={F} c={HOT} w={2.4} />
      <L a={F} b={E} c={HOT} w={3} />
      <L a={E} b={P} c={HOT} w={2.4} />
      <Sq v={F} p={E} q={P} c={HOT} />
      <Ang o={V} a1={0} a2={60} s="60°" r2={37} />
      <Lab a={V} b={P} away={E} s="b＝4" d={26} />
      <Lab a={F} b={P} away={E} s="2√3" d={17} t={0.45} c={HOT} size={13} />
      <Lab a={E} b={P} away={V} s="c＝√13" d={34} c={HOT} bold />
      <T p={[(V[0] + F[0]) / 2, V[1] + 18]} s="2" />
      <T p={[(F[0] + E[0]) / 2, V[1] + 18]} s="1" c={HOT} />
      <Dim a={[V[0], V[1] + 30]} b={[E[0], V[1] + 30]} />
      <T p={[(V[0] + E[0]) / 2, V[1] + 48]} s="a＝3" />
    </Fig>
  );
}

const H5 = () => <Clasp V={[90, 194]} u={31} a={5} b={5} deg={60} h={238} la="a＝5" lb="b＝5" lc="c＝5" tb={0.66} ang="60°" ghost="90° なら c²＝50" notes={[["c²＝50−25＝25", false]]} notesAt={[286, 76]} label="a＝5、b＝5、はさむ角 60 度の三角形。角の向かいの辺 c は 5。はさむ角が 90 度なら c の 2 乗は 50 で、60 度では 25 だけ小さい" caption="90° より閉じた分、c² が 25 小さい" />;
const H6 = () => <Clasp V={[112, 184]} u={35} a={3} b={5} deg={60} h={228} la="a＝3" lb="b＝5" lc="c＝√19" dc={34} ang="60°" notes={[["c²＝34−15", false], ["＝19", false]]} notesAt={[286, 50]} label="a＝3、b＝5、はさむ角 60 度の三角形。角の向かいの辺 c はルート 19" caption="青い 2 辺と、はさむ角から、向かいの辺へ" />;
const H7 = () => <Clasp V={[112, 184]} u={35} a={3} b={5} deg={60} h={228} la="3" lb="5" lc="√19" boldC={false} dc={21} ang="θ" r2={34} back notes={[["cosθ＝1/2", true]]} notesAt={[286, 60]} label="3 辺が 3、5、ルート 19 の三角形。向かいの辺ルート 19 から、はさむ角 θ へもどる。cos θ は 2 分の 1" caption="矢印が逆。3 辺から、はさむ角の cos へ" />;

function H8() {
  const { E, P } = sas([40, 126], 40, 7, 4, 30);
  return (
    <Height V={[40, 126]} u={40} a={7} b={4} deg={30} h={170} la="7" lb="4" lh="高さ 2" r2={51} dh={25} th={0.36} note="S＝7×2÷2＝7" noteAt={[92, 26]} label="2 辺が 7 と 4、はさむ角 30 度の三角形。高さは 4 sin 30 度で 2。面積は 7。対辺は使わない" caption="高さは 4 sin30°＝2。対辺の出番はない">
      <T p={[mid(P, E)[0] + 46, mid(P, E)[1] - 12]} s="対辺は使わない" c={MUTED} size={12} />
    </Height>
  );
}

const D9 = (Math.acos(7 / 25) * 180) / Math.PI;
const S9 = () => <Given V={[92, 194]} u={31} a={5} b={5} deg={D9} h={238} la="a＝5" lb="b＝5" lc="c＝6" ang="C" r2={36} label="3 辺が a＝5、b＝5、c＝6 の三角形。辺 c に向かい合う角 C のコサインは？" caption="辺 c に向かい合う角 C の cos は？" />;
const H9 = () => <Clasp V={[92, 194]} u={31} a={5} b={5} deg={D9} h={238} la="a＝5" lb="b＝5" lc="c＝6" db={49} ang="C" r2={36} back boldC={false} ghost="90° なら c²＝50" notes={[["c²＝36＜50", false], ["cos C＝7/25", true]]} notesAt={[296, 66]} label="a＝5、b＝5、c＝6 の三角形。角 C が 90 度なら c の 2 乗は 50 だが、いまは 36 なので、角 C は 90 度より小さい。cos C は 25 分の 7" caption="c² は 50 に足りない。だから C は 90° より小さい" />;

function H10() {
  const { V, E, P } = sas([92, 174], 29, 6, 5, 90);
  return (
    <Fig h={218} label="a＝6、b＝5、はさむ角 90 度の三角形。高さは 5 sin 90 度で 5、辺 b そのもの。面積は 15" caption="垂線が辺 b に重なる（切れ端は 5 cos90°＝0）">
      <polygon points={poly(V, E, P)} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <L a={V} b={P} c={HOT} w={3} />
      <Sq v={V} p={E} q={P} c={HOT} />
      <T p={[V[0] + 28, V[1] - 13]} s="90°" c={HOT} size={13} bold />
      <Lab a={V} b={E} away={P} s="a＝6" />
      <Lab a={V} b={P} away={E} s="b＝5" d={24} c={HOT} />
      <T p={[V[0] + 16, V[1] - 160]} s="高さ＝5 sin90°＝5" c={HOT} size={13} anchor="start" />
      <T p={[258, 66]} s="S＝6×5÷2＝15" c={HOT} bold />
    </Fig>
  );
}

const K = "algebra1_trig_area_cosine_01";
export const FIGURES: Record<string, () => ReactElement> = {
  [`<<HGS_${K}_1>>`]: S1,
  [`<<HGS_${K}_2>>`]: S2,
  [`<<HGS_${K}_3>>`]: S3,
  [`<<HGS_${K}_4>>`]: S4,
  [`<<HGS_${K}_5>>`]: S5,
  [`<<HGS_${K}_6>>`]: S6,
  [`<<HGS_${K}_7>>`]: S7,
  [`<<HGS_${K}_8>>`]: S8,
  [`<<HGS_${K}_9>>`]: S9,
  [`<<HGS_${K}_10>>`]: S10,
  [`<<HGH_${K}_1>>`]: H1,
  [`<<HGH_${K}_2>>`]: H2,
  [`<<HGH_${K}_3>>`]: H3,
  [`<<HGH_${K}_4>>`]: H4,
  [`<<HGH_${K}_5>>`]: H5,
  [`<<HGH_${K}_6>>`]: H6,
  [`<<HGH_${K}_7>>`]: H7,
  [`<<HGH_${K}_8>>`]: H8,
  [`<<HGH_${K}_9>>`]: H9,
  [`<<HGH_${K}_10>>`]: H10,
};
