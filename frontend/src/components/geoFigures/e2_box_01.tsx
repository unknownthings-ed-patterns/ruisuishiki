/**
 * 2年「はこの形」：ヒント3の図 <<EGH_e2_box_01_n>>。
 * 見取図は問題の図 figuresElementary2Geo.tsx と同じ（奥行きは右上 45°・0.8 倍）。
 * 向きごとの色：たて＝赤、よこ＝青、高さ＝黒。図の字は2年までの漢字（面・辺はひらがな）。
 */

import type { ReactElement } from "react";
import { ACC, Fig, HOT, Head, INK, L, MUTED, T, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";
import { COOL, Num, PairBox, RED_FILL, WARM, WHITE, depth } from "./e1_shapes_01";

type Dir = "tate" | "yoko" | "taka";

/** 箱の8つの頂点。手前4つ（左上・右上・右下・左下）、奥4つの順。 */
function corners(x: number, y: number, w: number, h: number, d: number): Pt[] {
  const [dx, dy] = depth(d);
  const F: Pt[] = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  return [...F, ...F.map(([a, b]): Pt => [a + dx, b + dy])];
}
const EDGES: { dir: Dir; a: number; b: number }[] = [
  { dir: "yoko", a: 4, b: 5 }, { dir: "yoko", a: 7, b: 6 }, { dir: "taka", a: 4, b: 7 }, { dir: "taka", a: 5, b: 6 },
  { dir: "tate", a: 0, b: 4 }, { dir: "tate", a: 1, b: 5 }, { dir: "tate", a: 2, b: 6 }, { dir: "tate", a: 3, b: 7 },
  { dir: "yoko", a: 0, b: 1 }, { dir: "yoko", a: 3, b: 2 }, { dir: "taka", a: 0, b: 3 }, { dir: "taka", a: 1, b: 2 },
];

/** ひごの ほね組み。colors＝向きごとの色（なければ細い灰色）。balls＝ねんど玉の半径。 */
function Frame3({ x, y, w, h, d, colors, balls = 0, ballFill = WARM, width = 3.6 }: { x: number; y: number; w: number; h: number; d: number; colors: Partial<Record<Dir, string>>; balls?: number; ballFill?: string; width?: number }) {
  const c = corners(x, y, w, h, d);
  return (
    <g strokeLinecap="round">
      {EDGES.map(({ dir, a, b }, i) => (
        <L key={i} a={c[a]} b={c[b]} c={colors[dir] ?? MUTED} w={colors[dir] ? width : 1.6} />
      ))}
      {balls > 0 && c.map(([a, b], i) => (
        <g key={i}>
          <circle cx={a} cy={b} r={balls} fill={WHITE} />
          <circle cx={a} cy={b} r={balls} fill={ballFill} stroke={INK} strokeWidth="1.2" />
        </g>
      ))}
    </g>
  );
}

/* ---------- step1：むかい合う めん ---------- */

function H1() {
  const rows: { s: string; pair: "ud" | "fb" | "lr"; n: [number, number] }[] = [
    { s: "前と 後ろ", pair: "fb", n: [1, 2] },
    { s: "上と 下", pair: "ud", n: [3, 4] },
    { s: "右と 左", pair: "lr", n: [5, 6] },
  ];
  // 問題の図の 130×68×82 を 0.58 倍
  const k = 0.58;
  return (
    <Fig h={140} label="すきとおった はこが 3つ。前と 後ろの めんが 1と 2。上と 下の めんが 3と 4。右と 左の めんが 5と 6。それぞれ 赤い" caption="むかい合う 2つずつで、3組" capSize={14}>
      {rows.map(({ s, pair, n }, i) => (
        <g key={s}>
          <PairBox x={8 + i * 121} y={40} w={130 * k} h={68 * k} d={82 * k} pair={pair} n={n} />
          <T p={[59 + i * 121, 104]} s={s} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step2：同じ向きの へん ---------- */

function H2() {
  const rows: { s: string; dir: Dir }[] = [
    { s: "たて 4本", dir: "tate" },
    { s: "よこ 4本", dir: "yoko" },
    { s: "高さ 4本", dir: "taka" },
  ];
  return (
    <Fig h={146} label="同じ はこの ほね組みが 3つ。たての むきの 4本、よこの むきの 4本、高さの むきの 4本が、それぞれ 赤い" caption="同じ むきが 4本ずつ、3組" capSize={14}>
      {rows.map(({ s, dir }, i) => (
        <g key={s}>
          <Frame3 x={12 + i * 121} y={42} w={68} h={42} d={46} colors={{ [dir]: HOT }} />
          <T p={[59 + i * 121, 110]} s={s} c={HOT} size={15} bold />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step3：ちょう点 ---------- */

function H3() {
  const g = { x: 92, y: 62, w: 130, h: 68, d: 82 };
  const c = corners(g.x, g.y, g.w, g.h, g.d);
  // 上の4つを 1〜4、下の4つを 5〜8
  const order = [0, 1, 5, 4, 3, 2, 6, 7];
  return (
    <Fig h={176} label="はこの形の ほね組み。上の 4つの かどに 1から 4、下の 4つの かどに 5から 8までの 赤い 数字" caption="上に 4つ、下に 4つ" capSize={14}>
      <Frame3 {...g} colors={{ tate: INK, yoko: INK, taka: INK }} width={2.4} />
      {order.map((k, i) => (
        <Num key={k} p={c[k]} n={i + 1} />
      ))}
    </Fig>
  );
}

/* ---------- step4・5：12本の 長さ ---------- */

const COL: Record<Dir, string> = { tate: HOT, yoko: ACC, taka: INK };

function Lengths({ dims, u, x, y, lines, total, label, caption }: { dims: [number, number, number]; u: number; x: number; y: number; lines: [string, string, string]; total: string; label: string; caption: string }) {
  const [t, yo, ta] = dims.map((v) => v * u);
  const [dx, dy] = depth(t);
  return (
    <Fig h={176} label={label} caption={caption} capSize={14}>
      <Frame3 x={x} y={y} w={yo} h={ta} d={t} colors={COL} balls={5} />
      <T p={[x + yo / 2, y + ta + 21]} s={`${dims[1]}cm`} c={ACC} size={15} bold />
      <T p={[x - 9, y + ta / 2 + 5]} s={`${dims[2]}cm`} anchor="end" size={15} bold />
      <T p={[x + yo + dx / 2 + 7, y + ta + dy / 2 + 14]} s={`${dims[0]}cm`} c={HOT} size={15} bold anchor="start" />
      <T p={[350, 44]} s={lines[0]} c={HOT} size={15} anchor="end" />
      <T p={[350, 70]} s={lines[1]} c={ACC} size={15} anchor="end" />
      <T p={[350, 96]} s={lines[2]} size={15} anchor="end" />
      <L a={[238, 106]} b={[350, 106]} c={MUTED} w={1.2} />
      <T p={[350, 128]} s={total} c={HOT} size={18} bold anchor="end" />
    </Fig>
  );
}
const H4 = () => (
  <Lengths
    dims={[3, 5, 2]}
    u={24}
    x={50}
    y={62}
    lines={["3 × 4 ＝ 12cm", "5 × 4 ＝ 20cm", "2 × 4 ＝ 8cm"]}
    total="40cm"
    label="たて 3cm、よこ 5cm、高さ 2cmの はこの ほね組み。たての 4本は 赤、よこの 4本は 青、高さの 4本は 黒。12cmと 20cmと 8cmで、40cm"
    caption="同じ 色の ひごは、4本とも 同じ 長さ"
  />
);
const H5 = () => (
  <Lengths
    dims={[6, 6, 6]}
    u={12}
    x={52}
    y={48}
    lines={["6 × 4 ＝ 24cm", "6 × 4 ＝ 24cm", "6 × 4 ＝ 24cm"]}
    total="72cm"
    label="どの へんも 6cmの さいころの形の ほね組み。たての 4本は 赤、よこの 4本は 青、高さの 4本は 黒。24cmが 3つで、72cm"
    caption="どの むきも、6cmが 4本ずつ"
  />
);

/* ---------- step6：1こに 8つ ---------- */

function H6() {
  const boxes = [
    { x: 16, y: 44, w: 72, h: 40, d: 44 },
    { x: 146, y: 58, w: 50, h: 26, d: 28 },
    { x: 262, y: 40, w: 44, h: 44, d: 44 },
  ];
  return (
    <Fig h={174} label="大きさの ちがう はこの ほね組みが 3つ。どれも、赤い ねんど玉が 8こ。じゅんに たすと 8、16、24" caption="どの 大きさでも、1こに 8こ" capSize={14}>
      {boxes.map((b, i) => (
        <g key={i}>
          <Frame3 {...b} colors={{ tate: INK, yoko: INK, taka: INK }} width={1.8} balls={5.5} ballFill={HOT} />
          <T p={[b.x + (b.w + depth(b.d)[0]) / 2, 110]} s="8こ" />
          <T p={[b.x + (b.w + depth(b.d)[0]) / 2, 136]} s={`${8 * (i + 1)}`} c={HOT} size={18} bold />
          {i < 2 && (
            <g>
              <L a={[i ? 218 : 92, 130]} b={[i ? 242 : 116, 130]} c={MUTED} w={1.6} />
              <Head from={[0, 130]} to={[i ? 250 : 124, 130]} c={MUTED} s={10} />
            </g>
          )}
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step7：めんの 長さ ---------- */

const LEN: Record<number, string> = { 3: ACC, 5: INK, 2: HOT };

function Paper({ x, y, a, b, u, back = false }: { x: number; y: number; a: number; b: number; u: number; back?: boolean }) {
  const w = a * u, h = b * u;
  return (
    <g strokeLinecap="round">
      <rect x={x} y={y} width={w} height={h} fill={WHITE} />
      <rect x={x} y={y} width={w} height={h} fill={back ? COOL : WARM} />
      <L a={[x, y]} b={[x + w, y]} c={LEN[a]} w={3.4} />
      <L a={[x, y + h]} b={[x + w, y + h]} c={LEN[a]} w={3.4} />
      <L a={[x, y]} b={[x, y + h]} c={LEN[b]} w={3.4} />
      <L a={[x + w, y]} b={[x + w, y + h]} c={LEN[b]} w={3.4} />
    </g>
  );
}

function H7() {
  const u = 15;
  const g = { x: 122, y: 38, w: 5 * u, h: 2 * u, d: 3 * u };
  const [dx, dy] = depth(3 * u);
  const y = 120;
  const P: { x: number; a: number; b: number }[] = [
    { x: 42, a: 5, b: 3 },
    { x: 168, a: 5, b: 2 },
    { x: 302, a: 3, b: 2 },
  ];
  return (
    <Fig h={222} label="たて 3cm、よこ 5cm、高さ 2cmの はこの ほね組みと、うつした 紙。5cmと 3cmが 2まい、5cmと 2cmが 2まい、3cmと 2cmが 2まい。2cmの へんが 赤い" caption="はこの 長さは、3cmと 5cmと 2cm" capSize={14}>
      <Frame3 {...g} colors={{ tate: LEN[3], yoko: LEN[5], taka: LEN[2] }} width={3.4} />
      <T p={[g.x + g.w / 2, g.y + g.h + 18]} s="5cm" />
      <T p={[g.x - 8, g.y + g.h / 2 + 5]} s="2cm" c={HOT} bold anchor="end" />
      <T p={[g.x + g.w + dx / 2 + 6, g.y + g.h + dy / 2 + 12]} s="3cm" c={ACC} anchor="start" />
      {P.map(({ x, a, b }, i) => (
        <g key={i}>
          <Paper x={x + 7} y={y - 7} a={a} b={b} u={u} back />
          <Paper x={x} y={y} a={a} b={b} u={u} />
          <T p={[x - 6, y + (b * u) / 2 + 5]} s={`${b}cm`} c={LEN[b]} anchor="end" bold={i === 2} size={i === 2 ? 16 : 14} />
          <T p={[x + (a * u) / 2, y + b * u + 18]} s={`${a}cm`} c={LEN[a]} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step8：組み立てる ---------- */

function H8() {
  const u = 36, x = 12, y = 34;
  const cells: [number, number, string][] = [[1, 0, "2"], [0, 1, "3"], [1, 1, "1"], [2, 1, "6"], [3, 1, "5"], [1, 2, "4"]];
  const s = 66;
  const [dx, dy] = depth(s);
  const X = 232, Y = 88;
  const F: Pt[] = [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]];
  const B: Pt[] = F.map(([a, b]) => [a + dx, b + dy]);
  // ふた「5」は、右のかべ「6」の上のへんで つながる。とじる手前（40°ひらいた ところ）
  const t = (40 * Math.PI) / 180;
  const lid: Pt = [-s * Math.cos(t), -s * Math.sin(t)];
  const lidA: Pt = [F[1][0] + lid[0], F[1][1] + lid[1]], lidB: Pt = [B[1][0] + lid[0], B[1][1] + lid[1]];
  return (
    <Fig h={190} label="左は、さいころの形を ひらいた図。右は、1を そこにして 組み立てている ところ。3と 6は かべに なり、6に ついた 5は ふたに なる。1と 5が 赤い" caption="1が そこ、5が ふた" capSize={14}>
      {cells.map(([i, j, n]) => {
        const hot = n === "1" || n === "5";
        return (
          <g key={n}>
            <rect x={x + i * u} y={y + j * u} width={u} height={u} fill={hot ? RED_FILL : COOL} stroke={INK} strokeWidth="1.5" />
            <T p={[x + (i + 0.5) * u, y + (j + 0.5) * u + 6]} s={n} c={hot ? HOT : INK} size={17} bold={hot} />
          </g>
        );
      })}
      <L a={[174, y + 1.5 * u]} b={[192, y + 1.5 * u]} c={MUTED} w={1.6} />
      <Head from={[174, y + 1.5 * u]} to={[202, y + 1.5 * u]} c={MUTED} s={10} />
      <polygon points={poly(F[3], F[2], B[2], B[3])} fill={RED_FILL} stroke={INK} strokeWidth="1.2" strokeDasharray="4 3" />
      <polyline points={poly(B[3], B[0])} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 3" />
      <polygon points={poly(...F)} fill="none" stroke={INK} strokeWidth="1.5" />
      <polyline points={poly(F[0], B[0])} fill="none" stroke={INK} strokeWidth="1.5" />
      <polyline points={poly(F[1], B[1], B[2], F[2])} fill="none" stroke={INK} strokeWidth="1.5" />
      <polygon points={poly(F[1], B[1], lidB, lidA)} fill={WHITE} />
      <polygon points={poly(F[1], B[1], lidB, lidA)} fill={RED_FILL} stroke={HOT} strokeWidth="2" strokeLinejoin="round" />
      <T p={[(F[1][0] + lidB[0]) / 2, (F[1][1] + lidB[1]) / 2 + 6]} s="5" c={HOT} size={19} bold />
      <T p={[X + (s + dx) / 2, Y + s + dy / 2 + 6]} s="1" c={HOT} size={19} bold />
      <T p={[X + dx / 2, Y + s / 2 + dy / 2 + 5]} s="3" size={16} />
      <T p={[X + s + dx / 2, Y + s / 2 + dy / 2 + 5]} s="6" size={16} />
    </Fig>
  );
}

/* ---------- step9：たして 7 ---------- */

function H9() {
  const rows: { pair: "ud" | "fb" | "lr"; n: [number, number] }[] = [
    { pair: "ud", n: [1, 6] },
    { pair: "fb", n: [2, 5] },
    { pair: "lr", n: [3, 4] },
  ];
  return (
    <Fig h={164} label="すきとおった さいころが 3つ。むかい合う めんの 目は、1と 6、2と 5、3と 4。見えて いない 6、5、4が 赤い" caption="赤い 数を たすと、6＋5＋4＝15" capSize={14}>
      {rows.map(({ pair, n }, i) => (
        <g key={pair}>
          <PairBox x={18 + i * 120} y={42} w={58} h={58} d={58} pair={pair} n={n} c="#0a7fa8" />
          <T p={[63 + i * 120, 126]} s={`${n[0]} ＋ ${n[1]} ＝ 7`} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step10：リボン ---------- */

function H10() {
  const u = 9.5, x = 44, y = 62, w = 20 * u, h = 5 * u;
  const [dx, dy] = depth(10 * u);
  const c = corners(x, y, w, h, 10 * u);
  const m = x + w / 2;
  const edge = (a: number, b: number) => <L a={c[a]} b={c[b]} w={1.4} />;
  const back = (a: number, b: number) => <L a={c[a]} b={c[b]} c={MUTED} w={1.1} dash="4 3" />;
  return (
    <Fig h={234} label="たて 10cm、よこ 20cm、高さ 5cmの はこに かけた リボン。たての むきの 1まわりは 赤で 30cm。よこの むきの 1まわりは 青で 50cm。むすぶ ところは 30cm" caption="30 ＋ 50 ＋ 30 ＝ 110cm" capSize={15}>
      {back(7, 4)}
      {back(7, 6)}
      {back(7, 3)}
      {/* 見えない ところの リボン（後ろ・下・左） */}
      <polyline points={poly([m + dx, y + dy], [m + dx, y + h + dy], [m, y + h])} fill="none" stroke={HOT} strokeWidth="2.4" strokeDasharray="5 4" />
      <polyline points={poly([x + dx / 2, y + dy / 2], [x + dx / 2, y + h + dy / 2], [x + w + dx / 2, y + h + dy / 2])} fill="none" stroke={ACC} strokeWidth="2.4" strokeDasharray="5 4" />
      {edge(0, 1)}
      {edge(1, 2)}
      {edge(2, 3)}
      {edge(3, 0)}
      {edge(0, 4)}
      {edge(4, 5)}
      {edge(5, 1)}
      {edge(5, 6)}
      {edge(6, 2)}
      <polyline points={poly([x + dx / 2, y + dy / 2], [x + w + dx / 2, y + dy / 2], [x + w + dx / 2, y + h + dy / 2])} fill="none" stroke={ACC} strokeWidth="5" strokeLinejoin="round" />
      <polyline points={poly([m + dx, y + dy], [m, y], [m, y + h])} fill="none" stroke={HOT} strokeWidth="5" strokeLinejoin="round" />
      <T p={[x + w + dx / 2 + 8, y + h + dy / 2 + 15]} s="10cm" anchor="start" />
      <T p={[x + w / 4, y + h + 18]} s="20cm" />
      <T p={[x - 7, y + h / 2 + 5]} s="5cm" anchor="end" />
      <T p={[20, 152]} s="たての むき" c={HOT} anchor="start" />
      <T p={[340, 152]} s="10＋5＋10＋5 ＝ 30cm" c={HOT} size={15} bold anchor="end" />
      <T p={[20, 174]} s="よこの むき" c={ACC} anchor="start" />
      <T p={[340, 174]} s="20＋5＋20＋5 ＝ 50cm" c={ACC} size={15} bold anchor="end" />
      <T p={[20, 196]} s="むすぶ ところ" anchor="start" />
      <T p={[340, 196]} s="30cm" size={15} bold anchor="end" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e2_box_01_1>>": H1,
  "<<EGH_e2_box_01_2>>": H2,
  "<<EGH_e2_box_01_3>>": H3,
  "<<EGH_e2_box_01_4>>": H4,
  "<<EGH_e2_box_01_5>>": H5,
  "<<EGH_e2_box_01_6>>": H6,
  "<<EGH_e2_box_01_7>>": H7,
  "<<EGH_e2_box_01_8>>": H8,
  "<<EGH_e2_box_01_9>>": H9,
  "<<EGH_e2_box_01_10>>": H10,
};
