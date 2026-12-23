/**
 * 小学校4年「角の大きさ」（e4_angle_01）のヒント3の図 <<EGH_e4_angle_01_n>>。
 * 角度はすべて問題の値のまま。step1・5 は問題の図（figuresElementary3Geo.tsx）と同じ向きに置く。
 * 三角じょうぎの2まいは、45°のほうの長い辺＝60°のほうの2番目に長い辺、という本物の比でかく。
 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, INK, L, MUTED, Sq, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 20%, transparent)";

/** 中心 o から角 a の向きに r。文字の高さぶん下げる。 */
const at = (o: Pt, r: number, a: number): Pt => {
  const p = pol(o, r, a);
  return [p[0], p[1] + 5];
};
/** 角 a1→a2（反時計回り）のおうぎ形。 */
const Wedge = ({ o, r, a1, a2, c = RED_FILL }: { o: Pt; r: number; a1: number; a2: number; c?: string }) => {
  const s = pol(o, r, a1), e = pol(o, r, a2);
  return <path d={`M ${o[0]} ${o[1]} L ${s[0]} ${s[1]} A ${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${e[0]} ${e[1]} Z`} fill={c} />;
};
/** 弧の先の矢じるし。ccw＝反時計回りに進む。 */
const Tip = ({ o, r, a, c = HOT, ccw = true }: { o: Pt; r: number; a: number; c?: string; ccw?: boolean }) => {
  const back = a + (ccw ? -1 : 1) * (9 / r) * 57.3;
  return <polyline points={poly(pol(o, r + 5, back), pol(o, r, a), pol(o, r - 5, back))} fill="none" stroke={c} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />;
};

function H1() {
  const o: Pt = [180, 124];
  return (
    <Fig h={164} capSize={14} label="半回転した角を、まん中の赤い線で2つに分けた図。どちらも直角で90度。合わせて180度" caption="半回転は、直角2つ分">
      <Wedge o={o} r={62} a1={0} a2={90} />
      <Wedge o={o} r={62} a1={90} a2={180} c={FILL} />
      <L a={o} b={pol(o, 120, 0)} w={2} />
      <L a={o} b={pol(o, 120, 180)} w={2} />
      <L a={o} b={pol(o, 62, 90)} c={HOT} w={2.2} />
      <Sq v={o} p={pol(o, 9, 0)} q={pol(o, 9, 90)} c={HOT} />
      <Sq v={o} p={pol(o, 9, 180)} q={pol(o, 9, 90)} c={HOT} />
      <T p={at(o, 38, 45)} s="90°" c={HOT} />
      <T p={at(o, 38, 135)} s="90°" c={HOT} />
      <Arc o={o} r={78} a1={0} a2={180} w={1.6} />
      <Tip o={o} r={78} a={180} c={INK} />
      <T p={[180, 36]} s="180°" c={HOT} size={17} bold />
      <Dot p={o} />
      <T p={[302, 114]} s="はじめ" size={13} />
      <T p={[58, 114]} s="おわり" size={13} />
    </Fig>
  );
}

function H2() {
  const o: Pt = [180, 104];
  return (
    <Fig h={226} capSize={14} label="右向きの辺が、直角3つ分だけ回って、下向きになった図。はじめの2つで180度。3つ目の直角が赤く、全部で270度" caption="180°から、直角もう1つ分">
      <Wedge o={o} r={58} a1={0} a2={180} c={FILL} />
      <Wedge o={o} r={58} a1={180} a2={270} />
      <L a={o} b={pol(o, 88, 90)} c={MUTED} w={1.4} dash="5 4" />
      <L a={o} b={pol(o, 88, 180)} c={MUTED} w={1.4} dash="5 4" />
      <L a={o} b={pol(o, 96, 0)} w={2} />
      <L a={o} b={pol(o, 80, 270)} w={2} />
      {[0, 90, 180].map((a) => (
        <g key={a}>
          <Sq v={o} p={pol(o, 9, a)} q={pol(o, 9, a + 90)} c={a === 180 ? HOT : INK} />
          <T p={at(o, 38, a + 45)} s="90°" c={a === 180 ? HOT : INK} />
        </g>
      ))}
      <Arc o={o} r={72} a1={0} a2={270} c={HOT} w={2} />
      <Tip o={o} r={72} a={270} />
      <T p={[232, 158]} s="270°" c={HOT} size={17} bold />
      <Dot p={o} />
      <T p={[304, 108]} s="はじめ" size={13} />
      <T p={[152, 194]} s="おわり" size={13} />
    </Fig>
  );
}

/** 三角じょうぎの辺：45°のほうの等しい辺 leg と、60°のほうの短い辺 leg×√2÷√3。 */
const shortOf = (leg: number) => (leg * Math.SQRT2) / Math.sqrt(3);

function H3() {
  const o: Pt = [120, 172];
  const leg = 120, s = shortOf(leg);
  return (
    <Fig h={216} capSize={14} label="三角じょうぎの45度の角と60度の角を、1つの辺をそろえてならべた図。はしからはしまでの角が赤く、105度" caption="45°回って、つづけて60°回る">
      <polygon points={poly(o, pol(o, leg, 0), pol(o, leg * Math.SQRT2, 45))} fill={FILL} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points={poly(o, pol(o, 2 * s, 45), pol(o, s, 105))} fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <L a={o} b={pol(o, 2 * s, 45)} c={ACC} w={2.4} />
      <Arc o={o} r={26} a1={0} a2={45} w={1.6} />
      <Arc o={o} r={26} a1={45} a2={105} w={1.6} />
      <T p={at(o, 45, 21)} s="45°" />
      <T p={at(o, 41, 77)} s="60°" />
      <Arc o={o} r={64} a1={0} a2={105} c={HOT} w={2.2} />
      <Tip o={o} r={64} a={105} />
      <T p={at(o, 82, 76)} s="105°" c={HOT} size={16} bold />
      <T p={[266, 46]} s="そろえた辺" c={ACC} size={13} anchor="start" />
      <Dot p={o} />
    </Fig>
  );
}

function H4() {
  const o: Pt = [180, 140];
  return (
    <Fig h={180} capSize={14} label="一直線の上の点から、ななめの線を1本引いた図。左の角は65度。右の角は赤く、115度。合わせて一直線の180度" caption="左と右を合わせると一直線、180°">
      <Wedge o={o} r={40} a1={0} a2={115} />
      <L a={[40, 140]} b={[320, 140]} w={2} />
      <L a={o} b={pol(o, 118, 115)} w={2} />
      <Arc o={o} r={40} a1={0} a2={115} c={HOT} w={2.2} />
      <Arc o={o} r={30} a1={115} a2={180} w={1.6} />
      <T p={at(o, 50, 150)} s="65°" />
      <T p={at(o, 64, 50)} s="115°" c={HOT} size={17} bold />
      <Arc o={o} r={94} a1={0} a2={180} c={ACC} w={1.6} />
      <T p={at(o, 110, 62)} s="180°" c={ACC} />
      <Dot p={o} />
    </Fig>
  );
}

function H5() {
  const o: Pt = [170, 90];
  return (
    <Fig h={222} capSize={14} label="せまいほうの角が130度の、2本の辺の図。右の辺を左へまっすぐのばした赤い点線で、印の角が50度と180度に分かれている。合わせて230度" caption="印の角は、50°と180°に分かれる">
      <Wedge o={o} r={40} a1={130} a2={180} />
      <Wedge o={o} r={40} a1={180} a2={360} c={FILL} />
      <L a={o} b={pol(o, 120, 0)} w={2} />
      <L a={o} b={pol(o, 94, 130)} w={2} />
      <L a={o} b={pol(o, 112, 180)} c={HOT} w={2.2} dash="6 4" />
      <Arc o={o} r={18} a1={0} a2={130} w={1.4} />
      <T p={[200, 72]} s="130°" />
      <T p={at(o, 58, 156)} s="50°" c={HOT} bold />
      <T p={[170, 116]} s="180°" />
      <Arc o={o} r={76} a1={130} a2={360} c={HOT} w={2.2} />
      <Tip o={o} r={76} a={360} />
      <T p={[170, 186]} s="印の角 230°" c={HOT} size={17} bold />
      <Dot p={o} />
    </Fig>
  );
}

function H6() {
  const o: Pt = [180, 94];
  return (
    <Fig h={208} capSize={14} label="1つの点から2本の辺が出ている図。大きく開いたほうの角は220度。せまいほうの角は赤く、140度。合わせて1回転" caption="2つ合わせて1回転、360°">
      <Wedge o={o} r={44} a1={0} a2={140} />
      <L a={o} b={pol(o, 120, 0)} w={2} />
      <L a={o} b={pol(o, 110, 140)} w={2} />
      <Arc o={o} r={44} a1={0} a2={140} c={HOT} w={2.2} />
      <Arc o={o} r={44} a1={140} a2={360} w={1.6} />
      <T p={at(o, 64, 66)} s="140°" c={HOT} size={17} bold />
      <T p={at(o, 62, 250)} s="220°" />
      <Dot p={o} />
    </Fig>
  );
}

/* ---------- 時計。12 の向きから時計回りに v° の向きを、数学の向きに直す ---------- */

const cw = (v: number) => 90 - v;
const C: Pt = [120, 106];

function Clock({ children }: { children: ReactNode }) {
  return (
    <g>
      {children}
      <circle cx={C[0]} cy={C[1]} r={98} fill="none" stroke={INK} strokeWidth="1.8" />
      {Array.from({ length: 60 }, (_, k) => (
        <L key={k} a={pol(C, 98, cw(6 * k))} b={pol(C, k % 5 ? 94 : 91, cw(6 * k))} c={k % 5 ? MUTED : INK} w={k % 5 ? 0.8 : 1.4} />
      ))}
      {Array.from({ length: 12 }, (_, k) => (
        <T key={k} p={at(C, 81, cw(30 * (k + 1)))} s={`${k + 1}`} size={13} />
      ))}
      <Dot p={C} />
    </g>
  );
}

function H7() {
  return (
    <Fig h={238} capSize={14} label="時計の長いはりが、12から5まで回った図。数字1つ分は30度で、その5つ分が赤い。全部で150度" caption="25分は、数字5つ分">
      <Clock>
        <Wedge o={C} r={66} a1={cw(150)} a2={cw(0)} />
        {[30, 60, 90, 120].map((v) => (
          <L key={v} a={C} b={pol(C, 66, cw(v))} c={HOT} w={1.2} />
        ))}
        {[15, 45, 75, 105, 135].map((v) => (
          <T key={v} p={at(C, 50, cw(v))} s="30°" size={13} />
        ))}
        <Arc o={C} r={66} a1={cw(150)} a2={cw(0)} c={HOT} w={2} />
        <Tip o={C} r={66} a={cw(150)} ccw={false} />
        <L a={C} b={pol(C, 68, 90)} w={2} dash="6 4" />
        <L a={C} b={pol(C, 68, cw(150))} w={3.4} />
      </Clock>
      <T p={[290, 64]} s="1分で6°" />
      <T p={[290, 90]} s="5分で30°" />
      <T p={[290, 124]} s="25分で" />
      <T p={[290, 148]} s="150°" c={HOT} size={18} bold />
    </Fig>
  );
}

function H8() {
  return (
    <Fig h={238} capSize={14} label="時計の長いはりが、12から7まで210度回った図。はじめの180度で30分。のこりの30度が赤く、5分。全部で35分" caption="180°で30分、のこりの30°で5分">
      <Clock>
        <Wedge o={C} r={66} a1={cw(180)} a2={cw(0)} c={FILL} />
        <Wedge o={C} r={66} a1={cw(210)} a2={cw(180)} />
        <Arc o={C} r={66} a1={cw(180)} a2={cw(0)} w={1.6} />
        <Arc o={C} r={66} a1={cw(210)} a2={cw(180)} c={HOT} w={2.4} />
        <Tip o={C} r={66} a={cw(210)} ccw={false} />
        <L a={C} b={pol(C, 66, cw(180))} c={HOT} w={1.6} dash="5 4" />
        <T p={at(C, 34, 0)} s="180°" />
        <T p={at(C, 52, cw(195))} s="30°" c={HOT} size={13} />
        <L a={C} b={pol(C, 68, 90)} w={2} dash="6 4" />
        <L a={C} b={pol(C, 68, cw(210))} w={3.4} />
      </Clock>
      <T p={[290, 64]} s="1分で6°" />
      <T p={[290, 90]} s="180°で30分" />
      <T p={[290, 116]} s="30°で5分" c={HOT} />
      <T p={[290, 148]} s="210°で" />
      <T p={[290, 172]} s="35分" c={HOT} size={18} bold />
    </Fig>
  );
}

function H9() {
  const o: Pt = [110, 184];
  const leg = 120, s = shortOf(leg);
  return (
    <Fig h={230} capSize={14} label="三角じょうぎの60度の角の上に、45度の角を重ねた図。下の辺がそろっている。重なっていない部分が赤く、15度" caption="60°と45°のちがいが、赤い部分">
      <Wedge o={o} r={100} a1={45} a2={60} />
      <polygon points={poly(o, pol(o, leg, 0), pol(o, leg * Math.SQRT2, 45))} fill={FILL} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points={poly(o, pol(o, s, 0), pol(o, 2 * s, 60))} fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <L a={o} b={pol(o, leg, 0)} c={ACC} w={2.6} />
      <Arc o={o} r={34} a1={0} a2={45} w={1.6} />
      <T p={at(o, 51, 20)} s="45°" />
      <Arc o={o} r={72} a1={0} a2={60} w={1.6} />
      <T p={[o[0] + 81, o[1] - 34]} s="60°" />
      <Arc o={o} r={100} a1={45} a2={60} c={HOT} w={2.4} />
      <T p={[o[0] + 44, o[1] - 88]} s="15°" c={HOT} size={17} bold anchor="end" />
      <T p={[238, 189]} s="そろえた辺" c={ACC} size={13} anchor="start" />
      <Dot p={o} />
    </Fig>
  );
}

function H10() {
  return (
    <Fig h={238} capSize={14} label="1時30分の時計。長いはりは6をさし、12の向きから180度。短いはりは1と2のまん中で、12の向きから45度。間の角が赤く、135度" caption="短いはりは、1と2のまん中まで進む">
      <Clock>
        <Wedge o={C} r={52} a1={cw(180)} a2={cw(45)} />
        <L a={C} b={pol(C, 68, 90)} c={MUTED} w={1.4} dash="5 4" />
        <L a={C} b={pol(C, 68, cw(30))} c={MUTED} w={1.4} dash="5 4" />
        <Arc o={C} r={62} a1={cw(45)} a2={cw(0)} c={ACC} w={2} />
        <Arc o={C} r={52} a1={cw(180)} a2={cw(45)} c={HOT} w={2.2} />
        <T p={[C[0] + 26, C[1] + 16]} s="135°" c={HOT} size={15} bold />
        <L a={C} b={pol(C, 68, cw(180))} w={3} />
        <L a={C} b={pol(C, 54, cw(45))} w={4.4} />
      </Clock>
      <T p={[290, 40]} s="短いはり" c={ACC} />
      <T p={[290, 62]} s="30＋15＝45°" c={ACC} />
      <T p={[290, 96]} s="長いはり" />
      <T p={[290, 118]} s="180°" />
      <T p={[290, 152]} s="間の角" c={HOT} />
      <T p={[290, 174]} s="180－45＝135°" c={HOT} bold />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e4_angle_01_1>>": H1,
  "<<EGH_e4_angle_01_2>>": H2,
  "<<EGH_e4_angle_01_3>>": H3,
  "<<EGH_e4_angle_01_4>>": H4,
  "<<EGH_e4_angle_01_5>>": H5,
  "<<EGH_e4_angle_01_6>>": H6,
  "<<EGH_e4_angle_01_7>>": H7,
  "<<EGH_e4_angle_01_8>>": H8,
  "<<EGH_e4_angle_01_9>>": H9,
  "<<EGH_e4_angle_01_10>>": H10,
};
