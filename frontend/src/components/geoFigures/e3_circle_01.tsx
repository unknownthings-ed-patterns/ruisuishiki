/**
 * 3年「円と球」：ヒント3の図 <<EGH_e3_circle_01_n>>。
 * 円の置き方・重ね方は問題の図 figuresElementary3Geo.tsx と同じ。長さはすべて問題の値の比どおり。
 * 赤＝見つけてほしい半径・直径。図の字は3年までの漢字（径は「けい」）。
 */

import type { ReactElement } from "react";
import { ACC, Dot, Fig, HOT, INK, L, MUTED, T, Tick, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { BLUE_FILL, COOL, Num, RED_FILL, WARM } from "./e1_shapes_01";

const Circle = ({ o, r, fill = BLUE_FILL, c = INK, w = 1.8 }: { o: Pt; r: number; fill?: string; c?: string; w?: number }) => (
  <circle cx={o[0]} cy={o[1]} r={r} fill={fill} stroke={c} strokeWidth={w} />
);

/** 長さを表す「かっこ」。dir＝1 なら下がわ、-1 なら上がわ。 */
function Span({ x1, x2, y, s, c = INK, dir = 1, size = 15, bold = false }: { x1: number; x2: number; y: number; s: string; c?: string; dir?: 1 | -1; size?: number; bold?: boolean }) {
  return (
    <g>
      <path d={`M ${x1} ${y} v ${6 * dir} H ${x2} v ${-6 * dir}`} fill="none" stroke={c} strokeWidth="1.5" />
      <T p={[(x1 + x2) / 2, dir > 0 ? y + 23 : y - 12]} s={s} c={c} size={size} bold={bold} />
    </g>
  );
}

/* ---------- step1〜3：半径2つ分が直径 ---------- */

function Two({ cm, r, inv = false, label, caption }: { cm: number; r: number; inv?: boolean; label: string; caption: string }) {
  const o: Pt = [180, r + 12];
  const A: Pt = [o[0] - r, o[1]], B: Pt = [o[0] + r, o[1]];
  const q = pol(o, r, 55);
  const y = o[1] + r + 6;
  return (
    <Fig h={y + 62} label={label} caption={caption} capSize={14}>
      <Circle o={o} r={r} />
      <L a={A} b={B} c={HOT} w={3.4} />
      <Tick a={A} b={o} c={HOT} />
      <Tick a={o} b={B} c={HOT} />
      {cm === 6 && (
        <g>
          <L a={o} b={q} c={ACC} w={2.2} />
          <T p={[o[0] + 14, o[1] - 42]} s="6cm" c={ACC} anchor="end" bold />
        </g>
      )}
      <Dot p={o} />
      <T p={[o[0], o[1] + 20]} s="中心" />
      <T p={[o[0] - r / 2, o[1] - 12]} s={`${cm}cm`} c={HOT} size={16} bold />
      <T p={[o[0] + r / 2 + (cm === 6 ? 12 : 0), o[1] - 12]} s={`${cm}cm`} c={HOT} size={16} bold />
      <Span x1={A[0]} x2={B[0]} y={y} s={`${cm * 2}cm`} c={inv ? INK : HOT} bold={!inv} size={16} />
    </Fig>
  );
}
const H1 = () => <Two cm={6} r={78} label="半けい 6cmの円。中心から左のはしまでと、右のはしまでが赤く、どちらも 6cm。はしからはしまでは 12cm" caption="直けいは、半けい 2つ分" />;
const H2 = () => <Two cm={9} r={84} label="半けい 9cmの円。中心から左のはしまでと、右のはしまでが赤く、どちらも 9cm。はしからはしまでは 18cm" caption="大きい円でも、半けい 2つ分" />;

function H3() {
  const r = 84;
  const o: Pt = [180, 112];
  const A: Pt = [o[0] - r, o[1]], B: Pt = [o[0] + r, o[1]];
  // コンパス：はりは中心、えんぴつは右のはし
  const top: Pt = [o[0] + r / 2, 16];
  return (
    <Fig h={262} label="直けい 26cmの円。コンパスのはりを中心にさし、えんぴつを円のまわりに合わせている。コンパスを開いた長さは、26cmの半分の 13cmで赤い" caption="コンパスを開いた長さは、26cmの半分" capSize={14}>
      <Circle o={o} r={r} />
      <L a={A} b={o} c={INK} w={2} />
      <L a={o} b={B} c={HOT} w={3.6} />
      <L a={top} b={o} c={MUTED} w={4} />
      <L a={top} b={B} c={MUTED} w={4} />
      <L a={[top[0], 4]} b={top} c={MUTED} w={5} />
      <circle cx={top[0]} cy={top[1]} r={5} fill={MUTED} />
      <Dot p={o} />
      <T p={[o[0] - 8, o[1] + 20]} s="中心" />
      <T p={[o[0] + r / 2 + 4, o[1] + 22]} s="13cm" c={HOT} size={17} bold />
      <Span x1={A[0]} x2={B[0]} y={o[1] + r + 6} s="26cm" size={16} />
    </Fig>
  );
}

/* ---------- step4：いちばん長い直線は直径 ---------- */

function H4() {
  const u = 12, r = 7 * u;
  const o: Pt = [44 + r, 96];
  const p: Pt = [44, 96];
  const end = (cm: number, side: 1 | -1) => pol(p, cm * u, (side * Math.acos(cm / 14) * 180) / Math.PI);
  const a = end(9, 1), b = end(13, -1), R: Pt = [44 + 14 * u, 96];
  const rows: [number, number][] = [[15, 208], [20, 236]];
  return (
    <Fig h={272} label="半けい 7cmの円。左のはしから 9cm、13cmの直線がひいてある。中心を通る直けい 14cmが赤く、いちばん長い。15cmと 20cmの直線は、円からはみ出す" caption="いちばん長いのは直けい。7 × 2 ＝ 14cm" capSize={14}>
      <Circle o={o} r={r} />
      <L a={p} b={a} c={ACC} w={2.2} />
      <L a={p} b={b} c={ACC} w={2.2} />
      <L a={p} b={R} c={HOT} w={3.4} />
      <Dot p={a} c={ACC} />
      <Dot p={b} c={ACC} />
      <Dot p={R} c={HOT} />
      <Dot p={p} />
      <Dot p={o} />
      <T p={[o[0], o[1] - 8]} s="中心" />
      <T p={[(p[0] + a[0]) / 2 + 30, (p[1] + a[1]) / 2 + 10]} s="9cm" c={ACC} bold />
      <T p={[(p[0] + b[0]) / 2 - 8, (p[1] + b[1]) / 2 + 24]} s="13cm" c={ACC} bold />
      <T p={[R[0] + 9, R[1] + 6]} s="14cm" c={HOT} size={17} bold anchor="start" />
      <L a={[p[0], p[1]]} b={[p[0], 244]} c={MUTED} w={1.1} dash="4 3" />
      <L a={[R[0], R[1]]} b={[R[0], 244]} c={MUTED} w={1.1} dash="4 3" />
      {rows.map(([cm, y]) => (
        <g key={cm}>
          <L a={[p[0], y]} b={[R[0], y]} w={2.4} />
          <L a={[R[0], y]} b={[p[0] + cm * u, y]} c={MUTED} w={2.4} dash="3 3" />
          <T p={[p[0] + cm * u + 7, y + 5]} s={`${cm}cm`} anchor="start" />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step5：つなの長さが半径 ---------- */

function H5() {
  const u = 11;
  const o: Pt = [150, 100];
  const g: { m: number; a: number }[] = [{ m: 3, a: 60 }, { m: 5, a: 205 }, { m: 7, a: 128 }, { m: 8, a: -40 }, { m: 9, a: 28 }, { m: 12, a: 0 }];
  return (
    <Fig h={226} label="くいを中心にした、半けい 8mの円。3m、5m、7mの草は円の中、8mの草は円のまわりにあり、1から 4までの数字。9mと 12mの草は円の外" caption="とどくのは、円の中と円のまわり" capSize={14}>
      <Circle o={o} r={8 * u} fill={RED_FILL} c={HOT} w={2.6} />
      <L a={o} b={pol(o, 8 * u, -40)} c={HOT} w={2.6} />
      {g.map(({ m, a }, i) => {
        const p = pol(o, m * u, a);
        const near = m <= 8;
        return (
          <g key={m}>
            {near ? <Num p={p} n={i + 1} /> : <circle cx={p[0]} cy={p[1]} r={6} fill={MUTED} />}
            <T p={[p[0] + 14, p[1] + (m === 8 ? 8 : 5)]} s={`${m}m`} anchor="start" />
          </g>
        );
      })}
      <Dot p={o} />
      <T p={[o[0] - 8, o[1] + 1]} s="くい" anchor="end" />
      <T p={[o[0] + 8, o[1] + 47]} s="つな 8m" c={HOT} bold />
    </Fig>
  );
}

/* ---------- step6〜8：ならべる ---------- */

function H6() {
  const r = 46, x = 180 - 3 * r, y = 14;
  return (
    <Fig h={172} label="長方形の中に、半けい 4cmの円が横に 3つ。それぞれの直けい 8cmが赤く、つながって、長方形の横の長さ 24cmになる" caption="8cmが 3つで、横の長さ" capSize={14}>
      <rect x={x} y={y} width={6 * r} height={2 * r} fill="none" stroke={INK} strokeWidth="2" />
      {[0, 1, 2].map((i) => {
        const o: Pt = [x + (2 * i + 1) * r, y + r];
        return (
          <g key={i}>
            <Circle o={o} r={r} />
            <L a={[o[0] - r, o[1]]} b={[o[0] + r, o[1]]} c={HOT} w={3.2} />
            <Dot p={o} />
            <T p={[o[0], o[1] - 11]} s="8cm" c={HOT} size={16} bold />
            <T p={[o[0] + r / 2, o[1] + 20]} s="4cm" />
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <Dot key={i} p={[x + 2 * i * r, y + r]} c={HOT} />
      ))}
      <Span x1={x} x2={x + 6 * r} y={y + 2 * r + 7} s="24cm" c={HOT} size={17} bold />
    </Fig>
  );
}

function H7() {
  const r = 22, x = 78, y = 12;
  return (
    <Fig h={214} label="箱をま上から見た図。ボールがたてに 3こ、横に 5こならぶ。いちばん下の 5この直けい 6cmが赤く、横の長さは 30cm" caption="横の長さは、横の 5こできまる" capSize={14}>
      <rect x={x} y={y} width={10 * r} height={6 * r} fill="none" stroke={INK} strokeWidth="2" />
      {[0, 1, 2].flatMap((j) =>
        [0, 1, 2, 3, 4].map((i) => {
          const o: Pt = [x + (2 * i + 1) * r, y + (2 * j + 1) * r];
          return (
            <g key={`${i}${j}`}>
              <Circle o={o} r={r} fill={j === 2 ? RED_FILL : COOL} w={1.5} />
              {j === 2 && <L a={[o[0] - r, o[1]]} b={[o[0] + r, o[1]]} c={HOT} w={3} />}
            </g>
          );
        }),
      )}
      {[0, 1, 2, 3, 4].map((i) => (
        <T key={i} p={[x + (2 * i + 1) * r, y + 5 * r - 6]} s="6cm" c={HOT} bold={i === 0} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Dot key={i} p={[x + 2 * i * r, y + 5 * r]} c={HOT} />
      ))}
      <T p={[x - 10, y + 3 * r + 5]} s="たて 3こ" anchor="end" />
      <Span x1={x} x2={x + 10 * r} y={y + 6 * r + 7} s="30cm" c={HOT} size={17} bold />
    </Fig>
  );
}

function H8() {
  const r = 23, x = 180 - 7 * r, y = 48;
  return (
    <Fig h={180} label="横 56cmの箱に、ボールが 7こならんだ図。1この直けいは 8cm。赤い半けいは 4cm" caption="56cmを 7つに分けて、その半分" capSize={14}>
      <Span x1={x} x2={x + 14 * r} y={y - 8} s="56cm" dir={-1} size={16} />
      <rect x={x} y={y} width={14 * r} height={2 * r} fill="none" stroke={INK} strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Circle key={i} o={[x + (2 * i + 1) * r, y + r]} r={r} fill={i === 3 ? RED_FILL : COOL} w={1.5} />
      ))}
      <L a={[180 - r, y + r]} b={[180, y + r]} w={2} />
      <L a={[180, y + r]} b={[180 + r, y + r]} c={HOT} w={4} />
      <Dot p={[180, y + r]} />
      <Span x1={180 - r} x2={180 + r} y={y + 2 * r + 7} s="8cm" size={16} />
      <L a={[180 + r / 2, y + r + 4]} b={[180 + r * 1.9, y + 2 * r + 22]} c={HOT} w={1.2} />
      <T p={[180 + r * 2, y + 2 * r + 34]} s="半けい 4cm" c={HOT} size={16} bold anchor="start" />
    </Fig>
  );
}

/* ---------- step9：中心をたどる ---------- */

function H9() {
  const r = 62, x = 180 - 2.5 * r, y = 72;
  const fills = [BLUE_FILL, WARM, BLUE_FILL, WARM];
  return (
    <Fig h={198} label="半けい 5cmの円が 4つ、となりの円の中心を通って重なる。左のはしから、4つの中心をたどって右のはしまで、赤い 5cmが 5つで 25cm" caption="中心をたどると、5cmが 5つ" capSize={14}>
      {fills.map((f, i) => (
        <Circle key={i} o={[x + (i + 1) * r, y]} r={r} fill={f} w={1.5} />
      ))}
      <L a={[x, y]} b={[x + 5 * r, y]} c={HOT} w={3.4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <T key={i} p={[x + (i + 0.5) * r, y - 11]} s="5cm" c={HOT} size={15} bold />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={x + i * r} cy={y} r={4} fill={i === 0 || i === 5 ? HOT : INK} />
      ))}
      <Span x1={x} x2={x + 5 * r} y={y + r + 7} s="25cm" c={HOT} size={17} bold />
    </Fig>
  );
}

/* ---------- step10：中心と円のまわりをむすぶ ---------- */

function H10() {
  const u = 11, r = 8 * u;
  const o: Pt = [180, 98];
  const half = (Math.asin(2.5 / 8) * 180) / Math.PI;
  const i = pol(o, r, 270 - half), w = pol(o, r, 270 + half);
  return (
    <Fig h={234} label="中心をア、円のまわりの点をイとウとする三角形。アからイまでと、アからウまでは半けいで 8cm、赤い。イからウまでは 5cm" caption="赤い 2本は半けい。8 ＋ 8 ＋ 5 ＝ 21cm" capSize={14}>
      <Circle o={o} r={r} />
      <polygon points={poly(o, i, w)} fill={WARM} />
      <L a={i} b={w} w={2.4} />
      <L a={o} b={i} c={HOT} w={3.4} />
      <L a={o} b={w} c={HOT} w={3.4} />
      <Tick a={o} b={i} c={HOT} />
      <Tick a={o} b={w} c={HOT} />
      <Dot p={o} />
      <Dot p={i} />
      <Dot p={w} />
      <T p={[o[0], o[1] - 11]} s="ア" size={16} />
      <T p={[i[0] - 12, i[1] + 14]} s="イ" size={16} />
      <T p={[w[0] + 12, w[1] + 14]} s="ウ" size={16} />
      <T p={[o[0] - 24, o[1] + 40]} s="8cm" c={HOT} size={16} bold anchor="end" />
      <T p={[o[0] + 24, o[1] + 40]} s="8cm" c={HOT} size={16} bold anchor="start" />
      <T p={[o[0], o[1] + r + 18]} s="5cm" size={15} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e3_circle_01_1>>": H1,
  "<<EGH_e3_circle_01_2>>": H2,
  "<<EGH_e3_circle_01_3>>": H3,
  "<<EGH_e3_circle_01_4>>": H4,
  "<<EGH_e3_circle_01_5>>": H5,
  "<<EGH_e3_circle_01_6>>": H6,
  "<<EGH_e3_circle_01_7>>": H7,
  "<<EGH_e3_circle_01_8>>": H8,
  "<<EGH_e3_circle_01_9>>": H9,
  "<<EGH_e3_circle_01_10>>": H10,
};
