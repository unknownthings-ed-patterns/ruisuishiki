/**
 * 小5「直方体の体積」：ヒント3の図 <<EGH_e5_volume_01_n>>。
 * 見取図のかき方（たては ななめ 45°・半分の長さ）と、辺の向きは、問題の図 figuresElementary5Solid.tsx と同じ。
 * 赤い1だんが「1だんに何こ」、左の数が「何だん」。長さの比は問題の値のとおり。
 */

import type { ReactElement } from "react";
import { Dim, FILL, Fig, HOT, INK, L, MUTED, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

const RED_FILL = "color-mix(in oklch, #d9534f 34%, transparent)";
const SIDE = "color-mix(in oklch, var(--accent) 26%, transparent)";
const K = 0.5 * Math.SQRT1_2;

type Q3 = (x: number, y: number, z: number) => Pt;
/** 横 x・たて（おく）y・高さ z を、手前の左下 o・1cm＝u で平面へ。 */
const solid = (o: Pt, u: number): Q3 => (x, y, z) => [o[0] + (x + y * K) * u, o[1] - (z + y * K) * u];
const mid = (a: Pt, b: Pt, dx = 0, dy = 0): Pt => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];
const upTo = (n: number) => Array.from({ length: Math.max(0, n - 1) }, (_, k) => k + 1);

type Size = { x?: number; y?: number; z?: number; w: number; d: number; h: number };
/** 直方体の見える3つの面。 */
function Block({ q, x = 0, y = 0, z = 0, w, d, h, fill = FILL, side = SIDE, c = INK, lw = 1.6, dash }: Size & { q: Q3; fill?: string; side?: string; c?: string; lw?: number; dash?: string }) {
  const [X, Y, Z] = [x + w, y + d, z + h];
  const st = { stroke: c, strokeWidth: lw, strokeDasharray: dash, strokeLinejoin: "round" as const };
  return (
    <g>
      <polygon points={poly(q(x, y, z), q(X, y, z), q(X, y, Z), q(x, y, Z))} fill={fill} {...st} />
      <polygon points={poly(q(x, y, Z), q(X, y, Z), q(X, Y, Z), q(x, Y, Z))} fill={fill} {...st} />
      <polygon points={poly(q(X, y, z), q(X, Y, z), q(X, Y, Z), q(X, y, Z))} fill={side} {...st} />
    </g>
  );
}
/** 1cm ごとの区切り（見える3つの面）。 */
function Grid({ q, w, d, h }: { q: Q3; w: number; d: number; h: number }) {
  const ls: [Pt, Pt][] = [
    ...upTo(w).flatMap((i): [Pt, Pt][] => [[q(i, 0, 0), q(i, 0, h)], [q(i, 0, h), q(i, d, h)]]),
    ...upTo(d).flatMap((j): [Pt, Pt][] => [[q(0, j, h), q(w, j, h)], [q(w, j, 0), q(w, j, h)]]),
    ...upTo(h).flatMap((k): [Pt, Pt][] => [[q(0, 0, k), q(w, 0, k)], [q(w, 0, k), q(w, d, k)]]),
  ];
  return (
    <g>
      {ls.map(([a, b], i) => (
        <L key={i} a={a} b={b} c={MUTED} w={0.8} />
      ))}
    </g>
  );
}
/** 1cm³ の立方体の積み木。いちばん下の1だんが赤い。 */
function Cubes({ q, w, d, h }: { q: Q3; w: number; d: number; h: number }) {
  return (
    <g>
      <Block q={q} w={w} d={d} h={h} />
      <polygon points={poly(q(0, 0, 0), q(w, 0, 0), q(w, 0, 1), q(0, 0, 1))} fill={RED_FILL} />
      <polygon points={poly(q(w, 0, 0), q(w, d, 0), q(w, d, 1), q(w, 0, 1))} fill={RED_FILL} />
      <Grid q={q} w={w} d={d} h={h} />
      <polygon points={poly(q(0, 0, 0), q(w, 0, 0), q(w, d, 0), q(w, d, 1), q(w, 0, 1), q(0, 0, 1))} fill="none" stroke={HOT} strokeWidth="2.2" strokeLinejoin="round" />
      <L a={q(w, 0, 0)} b={q(w, 0, 1)} c={HOT} w={2.2} />
    </g>
  );
}
/** だんごとの こ数（左がわ）。 */
function Rows({ q, h, n }: { q: Q3; h: number; n: number }) {
  return (
    <g>
      {Array.from({ length: h }, (_, k) => {
        const p = q(0, 0, k + 0.5);
        return <T key={k} p={[p[0] - 8, p[1] + 5]} s={`${n}こ`} anchor="end" c={k === 0 ? HOT : INK} bold={k === 0} />;
      })}
    </g>
  );
}
/** 横（下）・たて（右下）・高さ（右）の長さ。 */
function Sizes({ q, w, d, h, s, words = false }: { q: Q3; w: number; d: number; h: number; s: [string, string, string]; words?: boolean }) {
  const [a, b, c] = words ? [`横 ${s[0]}`, `たて ${s[1]}`, `高さ ${s[2]}`] : s;
  return (
    <g>
      <T p={mid(q(0, 0, 0), q(w, 0, 0), 0, 18)} s={a} />
      <T p={mid(q(w, 0, 0), q(w, d, 0), 8, 14)} s={b} anchor="start" />
      <T p={mid(q(w, d, 0), q(w, d, h), 8, 5)} s={c} anchor="start" />
    </g>
  );
}

/* step1：たて2・横3・高さ4 */
function H1() {
  const q = solid([112, 188], 36);
  return (
    <Fig h={256} capSize={14} label="たて2センチ、横3センチ、高さ4センチの直方体に、1辺が1センチの立方体がつめてある。いちばん下の1だんが赤く、1だんに6こ。同じだんが4だんで、24こ" caption="1だんに6こ。それが4だん">
      <Cubes q={q} w={3} d={2} h={4} />
      <Rows q={q} h={4} n={6} />
      <Sizes q={q} w={3} d={2} h={4} s={["3cm", "2cm", "4cm"]} words />
      <T p={[180, 226]} s="6×4＝24こ → 24cm³" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step2：たて4・横3・高さ5 と、たおした形（たて5・横3・高さ4） */
function H2() {
  const a = solid([46, 172], 20.5);
  const b = solid([222, 172], 20.5);
  return (
    <Fig h={242} capSize={14} label="左は、たて4センチ、横3センチ、高さ5センチの直方体。赤い1だんに12こで、5だん。右は、それをたおした形。赤い1だんに15こで、4だん。どちらも60こ" caption="たおしても、中の立方体は60こ">
      <Cubes q={a} w={3} d={4} h={5} />
      <Rows q={a} h={5} n={12} />
      <Sizes q={a} w={3} d={4} h={5} s={["3cm", "4cm", "5cm"]} />
      <Cubes q={b} w={3} d={5} h={4} />
      <Rows q={b} h={4} n={15} />
      <Sizes q={b} w={3} d={5} h={4} s={["3cm", "5cm", "4cm"]} />
      <T p={[88, 211]} s="12×5＝60" c={HOT} bold size={15} />
      <T p={[266, 211]} s="15×4＝60" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step3：1辺5 */
function H3() {
  const q = solid([104, 190], 26);
  return (
    <Fig h={258} capSize={14} label="1辺が5センチの立方体に、1辺が1センチの立方体がつめてある。いちばん下の1だんが赤く、1だんに25こ。同じだんが5だんで、125こ" caption="たても横も高さも5cm。25こが5だん">
      <Cubes q={q} w={5} d={5} h={5} />
      <Rows q={q} h={5} n={25} />
      <Sizes q={q} w={5} d={5} h={5} s={["5cm", "5cm", "5cm"]} />
      <T p={[180, 228]} s="25×5＝125こ → 125cm³" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step4：たて10・横6・高さ□（体積240） */
function H4() {
  const q = solid([70, 180], 21);
  return (
    <Fig h={248} capSize={14} label="たて10センチ、横6センチの直方体。いちばん下の1だんが赤く、1だんに60こ。全部で240こなので、4だん。高さは4センチ" caption="全部で240こ。1だんは60こ">
      <Cubes q={q} w={6} d={10} h={4} />
      <Rows q={q} h={4} n={60} />
      <Sizes q={q} w={6} d={10} h={4} s={["6cm", "10cm", ""]} />
      <T p={[q(6, 10, 2)[0] + 8, q(6, 10, 2)[1] + 5]} s="高さ 4cm" c={HOT} bold size={15} anchor="start" />
      <T p={[180, 218]} s="240÷60＝4だん" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step5：ア たて2・横5・高さ8／イ 1辺5 */
function H5() {
  const a = solid([46, 172], 16);
  const b = solid([212, 172], 16);
  return (
    <Fig h={264} capSize={14} label="アは、たて2センチ、横5センチ、高さ8センチの直方体。赤い1だんに10こで、8だん、80こ。イは、1辺が5センチの立方体。赤い1だんに25こで、5だん、125こ" caption="長さの合計は同じでも、入る数がちがう">
      <Cubes q={a} w={5} d={2} h={8} />
      <Cubes q={b} w={5} d={5} h={5} />
      <T p={[86, 20]} s="ア" bold size={16} />
      <T p={[266, 54]} s="イ" bold size={16} />
      <Sizes q={a} w={5} d={2} h={8} s={["5cm", "2cm", "8cm"]} />
      <Sizes q={b} w={5} d={5} h={5} s={["5cm", "5cm", "5cm"]} />
      <T p={[38, 169]} s="10こ" c={HOT} bold anchor="end" />
      <T p={[204, 169]} s="25こ" c={HOT} bold anchor="end" />
      <T p={[86, 211]} s="10×8＝80こ" bold />
      <T p={[258, 211]} s="25×5＝125こ" bold />
      <T p={[180, 233]} s="125−80＝45cm³" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step6：かどを切り取った立体 */
function H6() {
  const q = solid([56, 200], 21);
  return (
    <Fig h={272} capSize={14} label="たて6センチ、横10センチ、高さ5センチの直方体から、右上の、たて6センチ、横4センチ、高さ3センチの直方体を切り取った立体。切り取った72立方センチメートルが赤い。のこりは、左の180立方センチメートルと、右の48立方センチメートルに分けられる" caption="ひいても、分けてたしても、228cm³">
      <polygon points={poly(q(0, 0, 0), q(6, 0, 0), q(6, 0, 5), q(0, 0, 5))} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(q(0, 0, 5), q(6, 0, 5), q(6, 6, 5), q(0, 6, 5))} fill={FILL} stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(q(6, 0, 2), q(6, 6, 2), q(6, 6, 5), q(6, 0, 5))} fill={SIDE} stroke={INK} strokeWidth="1.6" />
      <Block q={q} x={6} w={4} d={6} h={2} />
      <Block q={q} x={6} z={2} w={4} d={6} h={3} fill="color-mix(in oklch, #d9534f 16%, transparent)" side="color-mix(in oklch, #d9534f 24%, transparent)" c={HOT} lw={1.8} dash="5 4" />
      <T p={mid(q(0, 0, 0), q(6, 0, 5), 0, 5)} s="180cm³" bold />
      <T p={mid(q(6, 0, 0), q(10, 0, 2), 0, 5)} s="48cm³" bold />
      <T p={mid(q(0, 0, 0), q(10, 0, 0), 0, 18)} s="10cm" />
      <T p={[48, 153]} s="5cm" anchor="end" />
      <T p={mid(q(10, 0, 0), q(10, 6, 0), 8, 14)} s="6cm" anchor="start" />
      <T p={mid(q(6, 6, 5), q(10, 6, 5), 0, -8)} s="4cm" />
      <T p={mid(q(10, 6, 2), q(10, 6, 5), 8, 5)} s="3cm" anchor="start" />
      <T p={mid(q(6, 6, 5), q(10, 6, 5), 0, -26)} s="ひく 72cm³" c={HOT} bold />
      <T p={[180, 242]} s="300−72＝228cm³" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step7：水そう（内側 たて50・横30・深さ20） */
function H7() {
  const q = solid([92, 154], 4);
  const [w, d, h] = [30, 50, 20];
  return (
    <Fig h={226} capSize={14} label="水そういっぱいの水の形。たて50センチ、横30センチ、高さ20センチの直方体。いちばん下の、あつさ1センチの1だんが赤く、1500こ。それが20だんで、30000立方センチメートル" caption="水は直方体の形。1500こが20だん">
      <Block q={q} w={w} d={d} h={h} />
      <polygon points={poly(q(0, 0, 0), q(w, 0, 0), q(w, d, 0), q(w, d, 1), q(w, 0, 1), q(0, 0, 1))} fill={HOT} />
      <T p={mid(q(0, 0, 0), q(w, 0, h), 0, 5)} s="水" size={16} />
      <T p={[84, 146]} s="1だん" c={HOT} bold anchor="end" />
      <T p={[84, 164]} s="1500こ" c={HOT} bold anchor="end" />
      <Sizes q={q} w={w} d={d} h={h} s={["30cm", "50cm", "20cm"]} />
      <T p={[180, 196]} s="1500×20＝30000cm³" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step8：1m³ */
function H8() {
  const u = 116;
  const o: Pt = [112, 172];
  const q = solid(o, u);
  return (
    <Fig h={246} capSize={14} label="1辺が1メートルの立方体。たて、横、高さの3つの辺が赤く、どの辺にも、1辺が1センチの立方体が100こならぶ" caption="3つの向きに、100こずつならぶ">
      <Block q={q} w={1} d={1} h={1} />
      <L a={q(0, 0, 0)} b={q(1, 0, 0)} c={HOT} w={3.4} />
      <L a={q(1, 0, 0)} b={q(1, 1, 0)} c={HOT} w={3.4} />
      <L a={q(1, 1, 0)} b={q(1, 1, 1)} c={HOT} w={3.4} />
      <T p={mid(q(0, 0, 0), q(1, 0, 0), 0, 19)} s="横に100こ" c={HOT} />
      <T p={mid(q(1, 0, 0), q(1, 1, 0), 9, 14)} s="たてに100こ" c={HOT} anchor="start" />
      <T p={mid(q(1, 1, 0), q(1, 1, 1), 9, 5)} s="100だん" c={HOT} anchor="start" />
      <T p={[104, 119]} s="1m＝100cm" anchor="end" />
      <T p={[180, 215]} s="100×100×100＝1000000cm³" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step9：水そう（底 たて20・横30）に石。水面が4cm上がる。はじめの深さは問題にないので、数は書かない */
function H9() {
  const q = solid([66, 158], 5);
  const [w, d, a] = [30, 20, 12];
  const stone: Pt[] = ([[8, 1.5], [6.5, 6], [10, 9.5], [15, 10.5], [20, 9], [23, 6], [21.5, 1.5]] as Pt[]).map(([x, z]) => q(x, 4, z - 1.4));
  return (
    <Fig h={230} capSize={14} label="底が、たて20センチ、横30センチの水そうに水が入り、中に石がしずんでいる。水面が上がった4センチの部分が赤い。その形は、たて20センチ、横30センチ、高さ4センチの直方体" caption="上がった分の体積＝石の体積">
      <Block q={q} w={w} d={d} h={a} />
      <Block q={q} z={a} w={w} d={d} h={4} fill={RED_FILL} side={RED_FILL} c={HOT} lw={1.8} />
      {([[0, 0], [w, 0], [w, d], [0, d]] as Pt[]).map(([x, y], i) => (
        <L key={i} a={q(x, y, 16)} b={q(x, y, 22)} />
      ))}
      <polygon points={poly(q(0, 0, 22), q(w, 0, 22), q(w, d, 22), q(0, d, 22))} fill="none" stroke={INK} strokeWidth="1.6" />
      <polygon points={poly(...stone)} fill={RED_FILL} stroke={HOT} strokeWidth="1.8" strokeLinejoin="round" />
      <T p={mid(stone[0], stone[4], -2, 6)} s="石" bold size={16} />
      <Sizes q={q} w={w} d={d} h={a} s={["30cm", "20cm", ""]} />
      <T p={mid(q(w, d, a), q(w, d, a + 4), 8, 5)} s="4cm 上がった" c={HOT} bold anchor="start" />
      <T p={[180, 200]} s="20×30×4＝2400cm³" c={HOT} bold size={15} />
    </Fig>
  );
}
/* step10：厚さ1cm の板の箱（外側 たて12・横22・高さ11） */
function H10() {
  const u = 8;
  const x = 62;
  const [y1, y2] = [32, 162];
  const board = { fill: SIDE, stroke: INK, strokeWidth: 1.5 };
  const inner = { fill: "none", stroke: HOT, strokeWidth: 2.2 };
  return (
    <Fig h={318} capSize={14} label="箱を真上から見た図と、真横から見た図。真上から見ると、板は4つの辺ぜんぶにあり、内側は、たて10センチ、横20センチ。真横から見ると、板は左右と下だけにあり、内側の高さは10センチ" caption="板があるところだけ、1cmずつひく">
      <T p={[x + 11 * u, 20]} s="横 22cm" />
      <path d={`M ${x} ${y1} h ${22 * u} v ${12 * u} h ${-22 * u} Z M ${x + u} ${y1 + u} v ${10 * u} h ${20 * u} v ${-10 * u} Z`} fillRule="evenodd" {...board} />
      <rect x={x + u} y={y1 + u} width={20 * u} height={10 * u} {...inner} />
      <path d={`M ${x} ${y2} h ${u} v ${10 * u} h ${20 * u} v ${-10 * u} h ${u} v ${11 * u} h ${-22 * u} Z`} {...board} />
      <path d={`M ${x + u} ${y2} v ${10 * u} h ${20 * u} v ${-10 * u}`} {...inner} />
      <T p={[x - 8, y1 + 6 * u - 4]} s="たて" anchor="end" />
      <T p={[x - 8, y1 + 6 * u + 14]} s="12cm" anchor="end" />
      <T p={[x - 8, y2 + 5.5 * u - 4]} s="高さ" anchor="end" />
      <T p={[x - 8, y2 + 5.5 * u + 14]} s="11cm" anchor="end" />
      {[y1 + 9 * u, y2 + 8 * u].map((y) => (
        <g key={y}>
          <Dim a={[x + u + 3, y]} b={[x + 21 * u - 3, y]} />
          <T p={[x + 11 * u + 14, y - 6]} s="20cm" c={HOT} bold />
        </g>
      ))}
      <Dim a={[x + 3.5 * u, y1 + u + 3]} b={[x + 3.5 * u, y1 + 11 * u - 3]} />
      <T p={[x + 3.5 * u + 7, y1 + 5 * u]} s="10cm" c={HOT} bold anchor="start" />
      <Dim a={[x + 3.5 * u, y2 + 2]} b={[x + 3.5 * u, y2 + 10 * u - 3]} />
      <T p={[x + 3.5 * u + 7, y2 + 4 * u]} s="10cm" c={HOT} bold anchor="start" />
      <T p={[x + 22 * u + 10, y1 + 6 * u + 5]} s="真上から見た図" anchor="start" size={13} />
      <T p={[x + 22 * u + 10, y2 + 4 * u]} s="真横から見た図" anchor="start" size={13} />
      <T p={[x + 22 * u + 10, y2 + 4 * u + 20]} s="（上に板はない）" anchor="start" size={13} />
      <T p={[180, 288]} s="10×20×10＝2000cm³" c={HOT} bold size={15} />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e5_volume_01_1>>": H1,
  "<<EGH_e5_volume_01_2>>": H2,
  "<<EGH_e5_volume_01_3>>": H3,
  "<<EGH_e5_volume_01_4>>": H4,
  "<<EGH_e5_volume_01_5>>": H5,
  "<<EGH_e5_volume_01_6>>": H6,
  "<<EGH_e5_volume_01_7>>": H7,
  "<<EGH_e5_volume_01_8>>": H8,
  "<<EGH_e5_volume_01_9>>": H9,
  "<<EGH_e5_volume_01_10>>": H10,
};
