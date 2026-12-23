/**
 * 小学校4年「面積」（e4_area_01）のヒント3の図 <<EGH_e4_area_01_n>>。
 * ますは1ますが1cm²（step7 は1辺10cm、step9 は1辺10m の正方形）で、数は問題の値のまま。長さの比も問題の値のまま。
 * step1・5・6・7 は問題の図（figuresElementary4Geo.tsx）と同じ形・同じ向き。
 */

import type { ReactElement } from "react";
import { ACC, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, T } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 22%, transparent)";
const SAND = "color-mix(in oklch, var(--accent-warm) 38%, transparent)";

/** 左上 (x, y) から、横 w・たて h ます（1ます u px）の長方形。ます目つき。左はしの1列に色をつける。 */
function Grid({ x, y, w, h, u, line = 0.8, column = true }: { x: number; y: number; w: number; h: number; u: number; line?: number; column?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w * u} height={h * u} fill={FILL} />
      {column && <rect x={x} y={y} width={u} height={h * u} fill={RED_FILL} />}
      {Array.from({ length: w - 1 }, (_, k) => (
        <L key={`v${k}`} a={[x + (k + 1) * u, y]} b={[x + (k + 1) * u, y + h * u]} c={INK} w={line} />
      ))}
      {Array.from({ length: h - 1 }, (_, k) => (
        <L key={`h${k}`} a={[x, y + (k + 1) * u]} b={[x + w * u, y + (k + 1) * u]} c={INK} w={line} />
      ))}
      <rect x={x} y={y} width={w * u} height={h * u} fill="none" stroke={INK} strokeWidth="2" />
      {column && <rect x={x} y={y} width={u} height={h * u} fill="none" stroke={HOT} strokeWidth="2.4" />}
    </g>
  );
}

function H1() {
  const x = 50, y = 28, u = 40;
  return (
    <Fig h={196} capSize={14} label="たて3センチメートル、横5センチメートルの長方形を、1辺が1センチメートルの正方形でうめた図。赤い1列に3つ、それが5列ならんで15こ" caption="3こずつの列が、5列ならぶ">
      <Grid x={x} y={y} w={5} h={3} u={u} line={1.2} />
      {[1, 2, 3, 4, 5].map((k) => (
        <T key={k} p={[x + (k - 0.5) * u, y - 8]} s={k === 5 ? "5列" : `${k}`} c={HOT} bold={k === 5} />
      ))}
      <T p={[x + u / 2, y + u / 2 + 5]} s="1cm²" size={13} />
      <T p={[x - 8, y + 1.5 * u + 5]} s="3cm" anchor="end" />
      <T p={[x + 2.5 * u, y + 3 * u + 18]} s="5cm" />
      <T p={[306, 82]} s="3×5＝15" />
      <T p={[306, 110]} s="15cm²" c={HOT} size={18} bold />
    </Fig>
  );
}

function H2() {
  const x = 46, y = 28, u = 17;
  return (
    <Fig h={198} capSize={14} label="たて7センチメートル、横12センチメートルの長方形に、1平方センチメートルのますをかいた図。赤い1列に7つ、それが12列。横を10センチメートルと2センチメートルに分けると、70と14" caption="7こずつの列が、12列ならぶ">
      <Grid x={x} y={y} w={12} h={7} u={u} line={0.5} />
      <L a={[x + 10 * u, y - 14]} b={[x + 10 * u, y + 7 * u]} c={ACC} w={2.4} />
      <T p={[x + 5 * u, y - 7]} s="10cm" c={ACC} />
      <T p={[x + 11.3 * u, y - 7]} s="2cm" c={ACC} />
      <T p={[x - 8, y + 3.5 * u + 5]} s="7cm" anchor="end" />
      <T p={[x + 6 * u, y + 7 * u + 18]} s="12cm" />
      <T p={[306, 54]} s="7×10＝70" />
      <T p={[306, 78]} s="7×2＝14" />
      <T p={[306, 110]} s="合わせて" />
      <T p={[306, 134]} s="84cm²" c={HOT} size={18} bold />
    </Fig>
  );
}

function H3() {
  const x = 60, y = 14, u = 17;
  return (
    <Fig h={200} capSize={14} label="1辺が8センチメートルの正方形に、1平方センチメートルのますをかいた図。赤い1列に8つ、それが8列で64こ。まわりの長さは32センチメートル" caption="8こずつの列が、8列ならぶ">
      <Grid x={x} y={y} w={8} h={8} u={u} line={0.5} />
      <T p={[x - 8, y + 4 * u + 5]} s="8cm" anchor="end" />
      <T p={[x + 4 * u, y + 8 * u + 18]} s="8cm" />
      <T p={[282, 40]} s="中のますの数" />
      <T p={[282, 62]} s="8×8＝64" />
      <T p={[282, 86]} s="64cm²" c={HOT} size={18} bold />
      <T p={[282, 120]} s="まわりの線の長さ" c={ACC} />
      <T p={[282, 142]} s="8×4＝32cm" c={ACC} />
    </Fig>
  );
}

function H4() {
  const x = 46, y = 14, u = 17;
  return (
    <Fig h={190} capSize={14} label="たて7センチメートルで、面積が91平方センチメートルの長方形に、ますをかいた図。赤い1列に7つ。列は13列あるので、横は13センチメートル" caption="91こを7こずつの列にすると、13列">
      <Grid x={x} y={y} w={13} h={7} u={u} line={0.5} />
      <T p={[x - 8, y + 3.5 * u + 5]} s="7cm" anchor="end" />
      <T p={[x + 6.5 * u, y + 7 * u + 20]} s="13cm" c={HOT} size={17} bold />
      <T p={[314, 48]} s="全部で" />
      <T p={[314, 68]} s="91cm²" />
      <T p={[314, 98]} s="1列に7こ" c={HOT} />
    </Fig>
  );
}

function H5() {
  const u = 18;
  const one = (x: number, y: number, w: number, h: number, n: string) => (
    <g>
      <Grid x={x} y={y} w={w} h={h} u={u} line={0.7} column={false} />
      <rect x={x} y={y} width={w * u} height={h * u} fill="none" stroke={ACC} strokeWidth="3" />
      <T p={[x + (w * u) / 2, y - 8]} s={n} size={16} bold />
      <T p={[x - 6, y + (h * u) / 2 + 5]} s={`${h}cm`} anchor="end" />
      <T p={[x + (w * u) / 2, y + h * u + 18]} s={`${w}cm`} />
      <T p={[x + (w * u) / 2, 144]} s="まわり20cm" c={ACC} />
      <T p={[x + (w * u) / 2, 168]} s={`中に${w * h}こ`} c={HOT} />
    </g>
  );
  return (
    <Fig h={234} capSize={14} label="たて4センチメートル、横6センチメートルの長方形あと、たて2センチメートル、横8センチメートルの長方形い。まわりはどちらも20センチメートル。中に入る1平方センチメートルの正方形は、あが24こ、いが16こ。ちがいは8平方センチメートル" caption="ひもは同じ長さ。中のますの数がちがう">
      {one(44, 28, 6, 4, "あ")}
      {one(204, 46, 8, 2, "い")}
      <T p={[180, 196]} s="24－16＝8cm²" c={HOT} size={17} bold />
    </Fig>
  );
}

function H6() {
  const u = 18, x = 46, y = 26;
  const g = (a: number, b: number): Pt => [x + a * u, y + b * u];
  return (
    <Fig h={218} capSize={14} label="たて8センチメートル、横10センチメートルの長方形の右上から、たて3センチメートル、横4センチメートルの長方形を切り取った形。赤い線で左右の2つの長方形に分けると、左は48、右は20平方センチメートル。切り取ったところは12平方センチメートル" caption="ひいても、分けてたしても、同じ68">
      <rect x={x} y={y} width={6 * u} height={8 * u} fill={FILL} />
      <rect x={g(6, 3)[0]} y={g(6, 3)[1]} width={4 * u} height={5 * u} fill={RED_FILL} />
      <polyline points={[g(6, 0), g(10, 0), g(10, 3)].map((p) => p.join(",")).join(" ")} fill="none" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
      <polygon points={[g(0, 0), g(6, 0), g(6, 3), g(10, 3), g(10, 8), g(0, 8)].map((p) => p.join(",")).join(" ")} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <L a={g(6, 3)} b={g(6, 8)} c={HOT} w={2.6} dash="6 4" />
      <T p={[g(3, 0)[0], g(0, 4)[1] + 5]} s="8×6＝48" />
      <T p={[g(8, 0)[0], g(0, 5.5)[1] + 5]} s="5×4＝20" />
      <T p={[g(8, 0)[0], g(0, 1.5)[1] + 5]} s="3×4＝12" size={13} />
      <T p={[x - 8, g(0, 4)[1] + 5]} s="8cm" anchor="end" />
      <T p={[g(5, 0)[0], g(0, 8)[1] + 18]} s="10cm" />
      <T p={[g(3, 0)[0], y - 8]} s="6cm" c={HOT} />
      <T p={[g(8, 0)[0], y - 8]} s="4cm" />
      <T p={[g(10, 0)[0] + 7, g(0, 1.5)[1] + 5]} s="3cm" anchor="start" />
      <T p={[g(10, 0)[0] + 7, g(0, 5.5)[1] + 5]} s="5cm" c={HOT} anchor="start" />
      <T p={[312, 58]} s="80－12" />
      <T p={[312, 82]} s="48＋20" />
      <T p={[312, 108]} s="どちらも" />
      <T p={[312, 132]} s="68cm²" c={HOT} size={17} bold />
    </Fig>
  );
}

function H7() {
  const x = 56, y = 14, u = 17;
  return (
    <Fig h={234} capSize={14} label="1辺が1メートル、つまり100センチメートルの正方形を、1辺が10センチメートルの小さい正方形でうめた図。赤い1列に10こ、それが10列で100まい。小さい正方形1つは100平方センチメートル。全部で10000平方センチメートル" caption="100cm²の正方形が、100まい入る">
      <Grid x={x} y={y} w={10} h={10} u={u} line={0.6} />
      <rect x={x} y={y + 9 * u} width={u} height={u} fill={HOT} stroke={INK} strokeWidth="1" />
      <T p={[x - 6, y + 5 * u - 4]} s="1m" anchor="end" />
      <T p={[x - 6, y + 5 * u + 14]} s="100cm" anchor="end" size={13} />
      <T p={[x + 5 * u, y + 10 * u + 18]} s="1m＝100cm" />
      <T p={[292, 38]} s="小さい正方形は" />
      <T p={[292, 58]} s="1辺10cm" />
      <T p={[292, 78]} s="100cm²" c={HOT} bold />
      <T p={[292, 108]} s="10こずつ10列で" />
      <T p={[292, 128]} s="100まい" />
      <T p={[292, 160]} s="10000cm²" c={HOT} size={18} bold />
    </Fig>
  );
}

function H8() {
  const x = 60, y = 30, k = 1.2;
  const w = 200 * k, h = 80 * k;
  return (
    <Fig h={208} capSize={14} label="たて80センチメートル、横2メートルのマット。2メートルは200センチメートル。100センチメートルのところの赤い点線で分けると、8000平方センチメートルが2つ。合わせて16000平方センチメートル" caption="2mを200cmになおしてから、かける">
      <rect x={x} y={y} width={w} height={h} fill={FILL} stroke={INK} strokeWidth="2" />
      <L a={[x + w / 2, y - 16]} b={[x + w / 2, y + h]} c={HOT} w={2.2} dash="6 4" />
      <T p={[x + w / 4, y - 8]} s="100cm" />
      <T p={[x + (3 * w) / 4, y - 8]} s="100cm" />
      <T p={[x + w / 4, y + h / 2 + 5]} s="8000cm²" />
      <T p={[x + (3 * w) / 4, y + h / 2 + 5]} s="8000cm²" />
      <T p={[x - 8, y + h / 2 + 5]} s="80cm" anchor="end" />
      <T p={[x + w / 2, y + h + 20]} s="2m＝200cm" c={HOT} bold />
      <T p={[x + w / 2, y + h + 46]} s="80×200＝16000cm²" c={HOT} size={16} bold />
    </Fig>
  );
}

function H9() {
  const x = 50, y = 14, u = 49;
  return (
    <Fig h={194} capSize={14} label="たて25メートル、横40メートルの畑を、1辺が10メートルの正方形で区切った図。1アールの正方形が、横に4つ、たてに2だんで8こ。いちばん下に、その半分が4つ。全部で10アール" caption="1aの正方形の、10こ分">
      <rect x={x} y={y} width={4 * u} height={2 * u} fill={FILL} />
      <rect x={x} y={y + 2 * u} width={4 * u} height={u / 2} fill={RED_FILL} />
      {[1, 2, 3].map((k) => (
        <L key={k} a={[x + k * u, y]} b={[x + k * u, y + 2.5 * u]} w={1.1} />
      ))}
      {[1, 2].map((k) => (
        <L key={k} a={[x, y + k * u]} b={[x + 4 * u, y + k * u]} w={1.1} />
      ))}
      <rect x={x} y={y} width={4 * u} height={2.5 * u} fill="none" stroke={INK} strokeWidth="2" />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <T p={[x + (k + 0.5) * u, y + 0.5 * u + 5]} s="1a" />
          <T p={[x + (k + 0.5) * u, y + 1.5 * u + 5]} s="1a" />
          <T p={[x + (k + 0.5) * u, y + 2.25 * u + 5]} s="半分" size={13} c={HOT} />
        </g>
      ))}
      <T p={[x - 7, y + 1.25 * u + 5]} s="25m" anchor="end" />
      <T p={[x + 2 * u, y + 2.5 * u + 18]} s="40m" />
      <T p={[304, 40]} s="1aが8こ" />
      <T p={[304, 66]} s="半分が4つで" c={HOT} />
      <T p={[304, 86]} s="2こ分" c={HOT} />
      <T p={[304, 122]} s="10a" c={HOT} size={18} bold />
    </Fig>
  );
}

function H10() {
  const u = 5, y = 40, xl = 38, xr = 204;
  const W = 30 * u, H = 20 * u, r = 2 * u;
  // 道の場所は問題に書いていないので、たての道は左から12m、横の道は上から8mのところにかく
  const vx = xl + 12 * u, hy = y + 8 * u;
  return (
    <Fig h={214} capSize={14} label="たて20メートル、横30メートルの公園。左の図は、はば2メートルのたての道と横の道が交わり、重なった4平方メートルの正方形が赤い。右の図は、2本の道を公園のはしによせた図。のこりは、たて18メートル、横28メートルの1つの長方形で、504平方メートル" caption="道をはしによせても、のこりの広さは同じ">
      <rect x={xl} y={y} width={W} height={H} fill={FILL} />
      <rect x={vx} y={y} width={r} height={H} fill={SAND} stroke={INK} strokeWidth="1" />
      <rect x={xl} y={hy} width={W} height={r} fill={SAND} stroke={INK} strokeWidth="1" />
      <rect x={vx} y={hy} width={r} height={r} fill={HOT} stroke={INK} strokeWidth="1" />
      <rect x={xl} y={y} width={W} height={H} fill="none" stroke={INK} strokeWidth="2" />
      <L a={[vx + r / 2, hy + r / 2]} b={[vx + 34, 24]} c={HOT} w={1.2} />
      <Dot p={[vx + r / 2, hy + r / 2]} c={HOT} />
      <T p={[vx + 38, 19]} s="重なり4m²" c={HOT} />
      <T p={[xl - 5, y + H / 2 + 5]} s="20m" anchor="end" />
      <T p={[xl + W / 2, y + H + 18]} s="30m" />
      <T p={[xl + W / 2, y + H + 42]} s="600－（40＋60－4）" />
      <L a={[xl + W + 2, y + H / 2]} b={[xr - 2, y + H / 2]} c={INK} w={1.6} />
      <Head from={[xl + W, y + H / 2]} to={[xr - 2, y + H / 2]} c={INK} s={7} />
      <rect x={xr} y={y} width={r} height={H} fill={SAND} stroke={INK} strokeWidth="1" />
      <rect x={xr} y={y} width={W} height={r} fill={SAND} stroke={INK} strokeWidth="1" />
      <rect x={xr + r} y={y + r} width={W - r} height={H - r} fill={FILL} />
      <rect x={xr} y={y} width={W} height={H} fill="none" stroke={INK} strokeWidth="2" />
      <rect x={xr + r} y={y + r} width={W - r} height={H - r} fill="none" stroke={HOT} strokeWidth="2.4" />
      <T p={[xr + r + (W - r) / 2, y + r + 17]} s="28m" c={HOT} />
      <T p={[xr + r + 7, y + r + (H - r) / 2 + 8]} s="18m" c={HOT} anchor="start" />
      <T p={[xr + r + (W - r) / 2 + 18, y + r + (H - r) / 2 + 9]} s="504m²" c={HOT} size={17} bold />
      <T p={[xr + W / 2, y + H + 42]} s="18×28" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e4_area_01_1>>": H1,
  "<<EGH_e4_area_01_2>>": H2,
  "<<EGH_e4_area_01_3>>": H3,
  "<<EGH_e4_area_01_4>>": H4,
  "<<EGH_e4_area_01_5>>": H5,
  "<<EGH_e4_area_01_6>>": H6,
  "<<EGH_e4_area_01_7>>": H7,
  "<<EGH_e4_area_01_8>>": H8,
  "<<EGH_e4_area_01_9>>": H9,
  "<<EGH_e4_area_01_10>>": H10,
};
