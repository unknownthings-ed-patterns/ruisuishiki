/**
 * 1年「かたち」：ヒント3の図 <<EGH_e1_shapes_01_n>>。
 * つみきの形・置き方・色は、問題の図 figuresElementary2Geo.tsx にそろえる。
 * 赤＝見つけてほしいところ、赤い丸の数字＝数えた順番。文字はひらがなだけ。
 * 立体の部品（Box・PairBox・Num など）は e2_box_01.tsx・e3_circle_01.tsx でも使う。
 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Fig, HOT, Head, INK, L, MUTED, T, pol, poly } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

export const WHITE = "var(--background)";
export const COOL = "color-mix(in oklch, var(--accent) 30%, transparent)";
export const WARM = "color-mix(in oklch, var(--accent-warm) 45%, transparent)";
export const RED_FILL = "color-mix(in oklch, #d9534f 32%, transparent)";
export const BLUE_FILL = "color-mix(in oklch, #3b78c9 28%, transparent)";

/** 数えた順番：赤い丸に白い数字。 */
export function Num({ p, n, c = HOT }: { p: Pt; n: number; c?: string }) {
  return (
    <g>
      <circle cx={p[0]} cy={p[1]} r={9.5} fill={c} />
      <T p={[p[0], p[1] + 5]} s={`${n}`} c="#ffffff" bold />
    </g>
  );
}

/** 多角形。うしろが透けないように、地の色をぬってから色を重ねる。 */
export function Poly({ pts, fill = "none", c = INK, w = 1.5 }: { pts: Pt[]; fill?: string; c?: string; w?: number }) {
  return (
    <g strokeLinejoin="round">
      <polygon points={poly(...pts)} fill={WHITE} />
      <polygon points={poly(...pts)} fill={fill} stroke={c} strokeWidth={w} />
    </g>
  );
}

/** 奥行き d の、画面でのずれ（右上へ。問題の図と同じ 45°・0.8 倍）。 */
export const depth = (d: number): Pt => [d * 0.8 * Math.SQRT1_2, -d * 0.8 * Math.SQRT1_2];

/** はこの形。(x, y) は正面の左上。top を渡すと上のところだけ別の色。 */
export function Box({ x, y, w, h, d, fill, top }: { x: number; y: number; w: number; h: number; d: number; fill: string; top?: string }) {
  const [dx, dy] = depth(d);
  return (
    <g>
      <Poly pts={[[x, y], [x + w, y], [x + w, y + h], [x, y + h]]} fill={fill} />
      <Poly pts={[[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]]} fill={fill} />
      <Poly pts={[[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]]} fill={top ?? fill} />
    </g>
  );
}

/** すきとおった箱で、むかい合う1組だけを赤くぬり、数字を付ける。c＝1つ目の数字の丸の色。 */
export function PairBox({ x, y, w, h, d, pair, n, c = HOT }: { x: number; y: number; w: number; h: number; d: number; pair: "ud" | "fb" | "lr"; n: [number, number]; c?: string }) {
  const [dx, dy] = depth(d);
  const F: Pt[] = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const B: Pt[] = F.map(([a, b]) => [a + dx, b + dy]);
  const faces: Record<string, [Pt[], Pt[]]> = {
    ud: [[F[0], F[1], B[1], B[0]], [F[3], F[2], B[2], B[3]]],
    fb: [F, B],
    lr: [[F[1], B[1], B[2], F[2]], [F[0], B[0], B[3], F[3]]],
  };
  const at: Record<string, [Pt, Pt]> = {
    ud: [[x + (w + dx) / 2, y + dy / 2], [x + (w + dx) / 2, y + h + dy / 2]],
    fb: [[x + (w + dx) / 2, y + h + dy / 2], [x + (w + dx) / 2, y + dy / 2]],
    lr: [[x + w + dx / 2, y + (h + dy) / 2], [x + dx / 2, y + (h + dy) / 2]],
  };
  return (
    <g strokeLinejoin="round">
      {[...faces[pair]].reverse().map((q, i) => (
        <polygon key={i} points={poly(...q)} fill={RED_FILL} />
      ))}
      <L a={B[3]} b={B[0]} c={MUTED} w={1.2} dash="4 3" />
      <L a={B[3]} b={B[2]} c={MUTED} w={1.2} dash="4 3" />
      <L a={B[3]} b={F[3]} c={MUTED} w={1.2} dash="4 3" />
      <polygon points={poly(...F)} fill="none" stroke={INK} strokeWidth="1.5" />
      <polyline points={poly(F[0], B[0], B[1], B[2], F[2])} fill="none" stroke={INK} strokeWidth="1.5" />
      <L a={F[1]} b={B[1]} />
      <Num p={at[pair][0]} n={n[0]} c={c} />
      <Num p={at[pair][1]} n={n[1]} />
    </g>
  );
}

/** つつの形（立てた向き）。(cx, y) は上の丸のまん中。 */
export function Can({ cx, y, r, h, fill, top }: { cx: number; y: number; r: number; h: number; fill: string; top?: string }) {
  const ry = r * 0.32;
  const body = `M ${cx - r} ${y} V ${y + h} A ${r} ${ry} 0 0 0 ${cx + r} ${y + h} V ${y} Z`;
  return (
    <g>
      <path d={body} fill={WHITE} />
      <path d={body} fill={fill} stroke={INK} strokeWidth="1.5" />
      <ellipse cx={cx} cy={y} rx={r} ry={ry} fill={WHITE} />
      <ellipse cx={cx} cy={y} rx={r} ry={ry} fill={top ?? fill} stroke={INK} strokeWidth="1.5" />
    </g>
  );
}

/** ボールの形。 */
export function Ball({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={WHITE} />
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="1.5" />
      <path d={`M ${cx - r * 0.55} ${cy + r * 0.62} A ${r * 0.85} ${r * 0.85} 0 0 0 ${cx + r * 0.72} ${cy + r * 0.38}`} fill="none" stroke={MUTED} strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx={cx - r * 0.38} cy={cy - r * 0.42} rx={r * 0.24} ry={r * 0.14} fill="#ffffff" opacity="0.75" transform={`rotate(-40 ${cx - r * 0.38} ${cy - r * 0.42})`} />
    </g>
  );
}

/* ---------- step1・2：ゆるい さかに おく ---------- */

/** よこに ねかせた つつ。まるい ところが さかに つく向き（正面が丸）。原点＝さかに つくところ。 */
function Roller({ r, len, fill }: { r: number; len: number; fill: string }) {
  const [dx, dy] = depth(len);
  const k = r * Math.SQRT1_2;
  const hull: Pt[] = [[-k, -r - k], [-k + dx, -r - k + dy], [k + dx, -r + k + dy], [k, -r + k]];
  return (
    <g>
      <circle cx={dx} cy={-r + dy} r={r} fill={WHITE} />
      <circle cx={dx} cy={-r + dy} r={r} fill={fill} stroke={INK} strokeWidth="1.5" />
      <polygon points={poly(...hull)} fill={WHITE} />
      <polygon points={poly(...hull)} fill={fill} />
      <L a={hull[0]} b={hull[1]} />
      <L a={hull[3]} b={hull[2]} />
      <circle cx={0} cy={-r} r={r} fill={WHITE} />
      <circle cx={0} cy={-r} r={r} fill={fill} stroke={INK} strokeWidth="1.5" />
    </g>
  );
}

/** さかの 1ます。rolls＝ころがる ものの 半径（赤い矢印を付ける）、flat＝さかに つく たいらな ところの幅（青い線）。 */
function Slope({ p, name, rolls, n, flat, children }: { p: Pt; name: string; rolls?: number; n?: number; flat?: number; children: ReactNode }) {
  const deg = 11;
  const s = Math.tan((deg * Math.PI) / 180) * 50;
  const o: Pt = [0, -(rolls ?? 0)];
  const r = (rolls ?? 0) + 7;
  return (
    <g transform={`translate(${p[0]} ${p[1]})`}>
      <polygon points={poly([-50, -s], [50, s], [-50, s])} fill="color-mix(in oklch, var(--muted) 22%, transparent)" stroke={MUTED} strokeWidth="1.2" />
      <g transform={`translate(-8 ${(-8 * s) / 50}) rotate(${deg})`}>
        {children}
        {flat && <L a={[-flat / 2, 0]} b={[flat / 2, 0]} c={ACC} w={4.5} />}
        {rolls && (
          <g>
            <Arc o={o} r={r} a1={-4} a2={78} c={HOT} w={2.6} />
            <Head from={pol(o, r, 12)} to={pol(o, r, -14)} c={HOT} s={11} />
          </g>
        )}
      </g>
      <T p={[0, s + 18]} s={name} />
      {n && <Num p={[-40, -s - 14]} n={n} />}
    </g>
  );
}

const CX = [62, 180, 298];

function H1() {
  return (
    <Fig h={254} label="つみき 6こを、ゆるい さかに おいた ず。あと おの ボールの かたち、えの よこに ねかせた つつの かたちに、ころがる あかい やじるしと 1から 3までの かず。い、う、かは、たいらな ところが さかに ついて いる" caption="まるい ところが つくと、ころがる" capSize={14}>
      <Slope p={[CX[0], 82]} name="あ" rolls={25} n={1}><Ball cx={0} cy={-25} r={25} fill={RED_FILL} /></Slope>
      <Slope p={[CX[1], 82]} name="い" flat={62}><Box x={-31} y={-17} w={62} h={17} d={28} fill={BLUE_FILL} /></Slope>
      <Slope p={[CX[2], 82]} name="う" flat={33}><Box x={-16.5} y={-33} w={33} h={33} d={33} fill={WARM} /></Slope>
      <Slope p={[CX[0], 190]} name="え" rolls={18} n={2}><Roller r={18} len={46} fill={COOL} /></Slope>
      <Slope p={[CX[1], 190]} name="お" rolls={13} n={3}><Ball cx={0} cy={-13} r={13} fill={BLUE_FILL} /></Slope>
      <Slope p={[CX[2], 190]} name="か" flat={18}><Box x={-9} y={-38} w={18} h={38} d={18} fill={RED_FILL} /></Slope>
    </Fig>
  );
}

function H2() {
  const c = 30;
  const [dx, dy] = depth(c);
  return (
    <Fig h={254} label="みかん、ビーだま、ほん、かんづめ、ボール、さいころを、ゆるい さかに おいた ず。みかん、ビーだま、よこに ねかせた かんづめ、ボールに、ころがる あかい やじるしと 1から 4までの かず。ほんと さいころは、たいらな ところが さかに ついて いる" caption="まるい ところが あるのは、4こ" capSize={14}>
      <Slope p={[CX[0], 82]} name="みかん" rolls={18} n={1}>
        <Ball cx={0} cy={-18} r={18} fill={WARM} />
        <path d="M 0 -35 q 5 -9 13 -6 q -3 8 -13 6 Z" fill="#6a9a4a" stroke={INK} strokeWidth="1" />
      </Slope>
      <Slope p={[CX[1], 82]} name="ビーだま" rolls={10} n={2}><Ball cx={0} cy={-10} r={10} fill={BLUE_FILL} /></Slope>
      <Slope p={[CX[2], 82]} name="ほん" flat={56}>
        <Box x={-28} y={-12} w={56} h={12} d={42} fill={COOL} />
        <L a={[-26, -8]} b={[26, -8]} c={MUTED} w={1} />
        <L a={[-26, -4.5]} b={[26, -4.5]} c={MUTED} w={1} />
      </Slope>
      <Slope p={[CX[0], 190]} name="かんづめ" rolls={18} n={3}>
        <Roller r={18} len={36} fill={COOL} />
        <circle cx={0} cy={-18} r={13} fill="none" stroke={MUTED} strokeWidth="1.2" />
      </Slope>
      <Slope p={[CX[1], 190]} name="ボール" rolls={24} n={4}><Ball cx={0} cy={-24} r={24} fill={RED_FILL} /></Slope>
      <Slope p={[CX[2], 190]} name="さいころ" flat={c}>
        <Box x={-c / 2} y={-c} w={c} h={c} d={c} fill={WHITE} />
        <circle cx={0} cy={-c / 2} r={4.5} fill={HOT} />
        {[0.3, 0.7].map((t) => (
          <circle key={t} cx={-c / 2 + c * t + dx * t} cy={-c + dy * t} r={2.2} fill={INK} />
        ))}
        {[0.25, 0.5, 0.75].map((t) => (
          <circle key={t} cx={c / 2 + dx * t} cy={-c * t + dy * t} r={2.2} fill={INK} />
        ))}
      </Slope>
    </Fig>
  );
}

/* ---------- step3：うえに つめるのは ---------- */

function H3() {
  return (
    <Fig h={206} label="はこの かたちが 3こ、たてた つつの かたちが 2こ、ボールの かたちが 4こ。はこと つつの うえの たいらな ところが あかく、うえに つみきが のって いる。1から 5までの かず" caption="あかい ところは たいら。だから、つめる" capSize={14}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={16 + i * 70} y={64} w={40} h={26} d={26} fill={BLUE_FILL} top={HOT} />
          <Box x={31 + i * 70} y={36} w={20} h={20} d={16} fill={WARM} />
          <Num p={[36 + i * 70, 106]} n={i + 1} />
        </g>
      ))}
      {[0, 1].map((i) => (
        <g key={i}>
          <Can cx={250 + i * 66} y={62} r={21} h={24} fill={COOL} top={HOT} />
          <Box x={236 + i * 66} y={42} w={20} h={20} d={16} fill={WARM} />
          <Num p={[250 + i * 66, 106]} n={i + 4} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Ball key={i} cx={63 + i * 78} cy={152} r={21} fill={RED_FILL} />
      ))}
    </Fig>
  );
}

/* ---------- step4：なぞった かたち ---------- */

function H4() {
  const X = [34, 104, 182, 258, 325];
  return (
    <Fig h={236} label="つみき 5この したに、なぞって かける かたちを かいた ず。あと いは あかい まる。うは ながしかく。えは ましかく。おは てんだけ" caption="まるが かけるのは、「あ」と「い」" capSize={14}>
      <Can cx={X[0]} y={18} r={14} h={62} fill={COOL} />
      <Can cx={X[1]} y={64} r={28} h={15} fill={WARM} />
      <Box x={X[2] - 30} y={54} w={48} h={30} d={21} fill={BLUE_FILL} />
      <Box x={X[3] - 25} y={52} w={32} h={32} d={32} fill={RED_FILL} />
      <Ball cx={X[4]} cy={60} r={24} fill={COOL} />
      {["あ", "い", "う", "え", "お"].map((s, i) => (
        <g key={s}>
          <T p={[X[i], 106]} s={s} />
          <L a={[X[i], 113]} b={[X[i], 126]} c={MUTED} w={1.6} />
          <Head from={[X[i], 113]} to={[X[i], 134]} c={MUTED} s={9} />
        </g>
      ))}
      <circle cx={X[0]} cy={170} r={14} fill="none" stroke={HOT} strokeWidth="3" />
      <circle cx={X[1]} cy={170} r={28} fill="none" stroke={HOT} strokeWidth="3" />
      <rect x={X[2] - 24} y={170 - 10.5} width={48} height={21} fill="none" stroke={INK} strokeWidth="1.8" />
      <rect x={X[3] - 16} y={154} width={32} height={32} fill="none" stroke={INK} strokeWidth="1.8" />
      <circle cx={X[4]} cy={170} r={2.5} fill={INK} />
    </Fig>
  );
}

/* ---------- step5：むきあって いる 2つを くみに ---------- */

function H5() {
  const rows: { s: string; pair: "ud" | "fb" | "lr"; n: [number, number] }[] = [
    { s: "うえと した", pair: "ud", n: [1, 2] },
    { s: "まえと うしろ", pair: "fb", n: [3, 4] },
    { s: "みぎと ひだり", pair: "lr", n: [5, 6] },
  ];
  return (
    <Fig h={164} label="すきとおった さいころの かたちが 3つ。うえと したが 1と 2。まえと うしろが 3と 4。みぎと ひだりが 5と 6。それぞれ あかい" caption="むきあう 2つずつで、2、4、6" capSize={14}>
      {rows.map(({ s, pair, n }, i) => (
        <g key={s}>
          <PairBox x={18 + i * 120} y={46} w={58} h={58} d={58} pair={pair} n={n} />
          <T p={[63 + i * 117, 128]} s={s} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- step6：いろいたを ならべる ---------- */

function H6() {
  const x = 104, y = 12, u = 76;
  // ひだりした → みぎした → ひだりうえ → みぎうえ。もとの 1まいと おなじ むきに ななめの 線
  const cells: Pt[] = [[0, 1], [1, 1], [0, 0], [1, 0]];
  return (
    <Fig h={196} label="おおきい ましかくの なかに、ちいさい さんかくの いろいたを すきまなく ならべた ず。いろいたに 1から 8までの かず" caption="ちいさい ましかく 1つに、2まい" capSize={14}>
      {cells.map(([i, j], k) => {
        const a: Pt = [x + i * u, y + j * u];
        const m = (p: number, q: number): Pt => [a[0] + p * u, a[1] + q * u];
        return (
          <g key={k}>
            <polygon points={poly(m(0, 0), m(0, 1), m(1, 1))} fill={WARM} />
            <polygon points={poly(m(0, 0), m(1, 0), m(1, 1))} fill={BLUE_FILL} />
            <L a={m(0, 0)} b={m(1, 1)} c={HOT} w={2} />
            <Num p={m(0.28, 0.72)} n={2 * k + 1} />
            <Num p={m(0.72, 0.28)} n={2 * k + 2} />
          </g>
        );
      })}
      <L a={[x + u, y]} b={[x + u, y + 2 * u]} c={HOT} w={2} />
      <L a={[x, y + u]} b={[x + 2 * u, y + u]} c={HOT} w={2} />
      <rect x={x} y={y} width={2 * u} height={2 * u} fill="none" stroke={INK} strokeWidth="1.8" />
      {[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={x + i * u} cy={y + j * u} r={3.4} fill={INK} />))}
    </Fig>
  );
}

/* ---------- step7・8：ぼう ---------- */

function Stick({ a, b, c = INK, w = 6 }: { a: Pt; b: Pt; c?: string; w?: number }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
}

function H7() {
  const x = 80, y = 34, u = 100, g = 9;
  return (
    <Fig h={186} label="くっついた 2つの ましかくを ぼうで つくった ず。ひだりの ましかくの ぼうは くろで 1から 4。みぎの ましかくに たした うえ、みぎ、したの ぼうは あかで 5、6、7。さかいめの ぼうは 1ぽんだけ" caption="4ほんに、あかい 3ぼんを たす" capSize={14}>
      <Stick a={[x + g, y]} b={[x + u - g, y]} />
      <Stick a={[x, y + g]} b={[x, y + u - g]} />
      <Stick a={[x + g, y + u]} b={[x + u - g, y + u]} />
      <Stick a={[x + u, y + g]} b={[x + u, y + u - g]} />
      <Stick a={[x + u + g, y]} b={[x + 2 * u - g, y]} c={HOT} />
      <Stick a={[x + 2 * u, y + g]} b={[x + 2 * u, y + u - g]} c={HOT} />
      <Stick a={[x + u + g, y + u]} b={[x + 2 * u - g, y + u]} c={HOT} />
      <T p={[x + u / 2, y - 10]} s="1" size={16} />
      <T p={[x - 15, y + u / 2 + 6]} s="2" size={16} />
      <T p={[x + u / 2, y + u + 22]} s="3" size={16} />
      <T p={[x + u - 15, y + u / 2 + 6]} s="4" size={16} />
      <T p={[x + 1.5 * u, y - 10]} s="5" size={16} c={HOT} bold />
      <T p={[x + 2 * u + 15, y + u / 2 + 6]} s="6" size={16} c={HOT} bold />
      <T p={[x + 1.5 * u, y + u + 22]} s="7" size={16} c={HOT} bold />
    </Fig>
  );
}

function H8() {
  const s = 58, h = (s * Math.sqrt(3)) / 2;
  return (
    <Fig h={204} label="12ほんの ぼうを、3ぼんずつ あかい せんで かこんだ ず。3ぼんずつから、はなれた さんかくが 1つずつ できて、1から 4までの かず" caption="3、6、9、12 で、さんかくは 4つ" capSize={14}>
      {[0, 1, 2, 3].map((i) => {
        const c = 48 + i * 88;
        const A: Pt = [c, 104], B: Pt = [c - s / 2, 104 + h], C: Pt = [c + s / 2, 104 + h];
        const cut = (p: Pt, q: Pt): [Pt, Pt] => [[p[0] + (q[0] - p[0]) * 0.1, p[1] + (q[1] - p[1]) * 0.1], [p[0] + (q[0] - p[0]) * 0.9, p[1] + (q[1] - p[1]) * 0.9]];
        return (
          <g key={i}>
            {[-18, 0, 18].map((d) => (
              <Stick key={d} a={[c + d, 16]} b={[c + d, 16 + s * 0.8]} w={5} />
            ))}
            <rect x={c - 31} y={5} width={62} height={68} rx={12} fill="none" stroke={HOT} strokeWidth="2" />
            <L a={[c, 77]} b={[c, 88]} c={HOT} w={2} />
            <Head from={[c, 77]} to={[c, 96]} c={HOT} s={10} />
            {([[A, B], [B, C], [C, A]] as [Pt, Pt][]).map(([p, q], k) => {
              const [m, n] = cut(p, q);
              return <Stick key={k} a={m} b={n} w={5} />;
            })}
            <Num p={[c, 104 + (h * 2) / 3]} n={i + 1} />
          </g>
        );
      })}
    </Fig>
  );
}

/* ---------- step9：3つ まっすぐ ＋ 1つ ---------- */

function Four({ x, y, cells, one, u = 22 }: { x: number; y: number; cells: Pt[]; one?: number; u?: number }) {
  return (
    <g>
      {cells.map(([i, j], k) => (
        <rect key={k} x={x + i * u} y={y + j * u} width={u} height={u} fill={k === one ? HOT : COOL} stroke={INK} strokeWidth="1.5" />
      ))}
    </g>
  );
}

function H9() {
  const X = [60, 180, 300];
  return (
    <Fig h={266} label="ましかくを 4つ つなげた かたちが 6つ。3つ まっすぐ ならんだ ところに ついて いる 1つが あかい。いと おは、あを まわすと かさなる。うは、うらがえすと かさなる。えは 3つ ならばない。かは、あかい 1つが まんなかに ついて いる" caption="3つ まっすぐの はしっこに 1つ" capSize={14}>
      <Four x={X[0] - 22} y={10} cells={[[0, 0], [0, 1], [0, 2], [1, 2]]} one={3} />
      <Four x={X[1] - 33} y={32} cells={[[0, 0], [1, 0], [2, 0], [0, 1]]} one={3} />
      <Four x={X[2] - 22} y={10} cells={[[1, 0], [1, 1], [1, 2], [0, 2]]} one={3} />
      <Four x={X[0] - 22} y={138} cells={[[0, 0], [1, 0], [0, 1], [1, 1]]} />
      <Four x={X[1] - 22} y={126} cells={[[1, 0], [1, 1], [1, 2], [0, 0]]} one={3} />
      <Four x={X[2] - 33} y={138} cells={[[0, 0], [1, 0], [2, 0], [1, 1]]} one={3} />
      <T p={[X[0], 94]} s="あ" />
      <T p={[X[1], 94]} s="い" />
      <T p={[X[2], 94]} s="う" />
      <T p={[X[0], 210]} s="え" />
      <T p={[X[1], 210]} s="お" />
      <T p={[X[2], 210]} s="か" />
      <T p={[X[1], 113]} s="まわす" c={HOT} bold />
      <T p={[X[2], 113]} s="うらがえす" c={HOT} bold />
      <T p={[X[1], 229]} s="まわす" c={HOT} bold />
      <Num p={[X[1] - 48, 43]} n={1} />
      <Num p={[X[2] - 48, 43]} n={2} />
      <Num p={[X[1] - 48, 159]} n={3} />
    </Fig>
  );
}

/* ---------- step10：つつ 2こと さいころ ---------- */

function H10() {
  const r = 32, ry = r * 0.32, y = 32, h = 62;
  const [dx, dy] = depth(60);
  const x = 246, by = 48, w = 60;
  return (
    <Fig h={172} label="すきとおった つつの かたちが 2こと、さいころの かたちが 1こ。つつは うえと したの まるが あかく、2つずつ。さいころは たいらな ところが 6つ" caption="2 ＋ 2 ＋ 6 ＝ 10" capSize={15}>
      {[54, 156].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={y + h} rx={r} ry={ry} fill={HOT} />
          <path d={`M ${cx - r} ${y + h} A ${r} ${ry} 0 0 1 ${cx + r} ${y + h}`} fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d={`M ${cx - r} ${y} V ${y + h} A ${r} ${ry} 0 0 0 ${cx + r} ${y + h} V ${y}`} fill="none" stroke={INK} strokeWidth="1.5" />
          <ellipse cx={cx} cy={y} rx={r} ry={ry} fill={HOT} stroke={INK} strokeWidth="1.5" />
          <T p={[cx, 132]} s="2つ" c={HOT} size={16} bold />
        </g>
      ))}
      <Box x={x} y={by} w={w} h={w} d={60} fill={HOT} />
      <T p={[x + (w + dx) / 2, 132]} s="6つ" c={HOT} size={16} bold />
      <L a={[x, by + w]} b={[x + dx, by + w + dy]} c={INK} w={1.2} dash="4 3" />
      <L a={[x + dx, by + w + dy]} b={[x + dx, by + dy]} c={INK} w={1.2} dash="4 3" />
      <L a={[x + dx, by + w + dy]} b={[x + w + dx, by + w + dy]} c={INK} w={1.2} dash="4 3" />
    </Fig>
  );
}

export const FIGURES: Record<string, () => ReactElement> = {
  "<<EGH_e1_shapes_01_1>>": H1,
  "<<EGH_e1_shapes_01_2>>": H2,
  "<<EGH_e1_shapes_01_3>>": H3,
  "<<EGH_e1_shapes_01_4>>": H4,
  "<<EGH_e1_shapes_01_5>>": H5,
  "<<EGH_e1_shapes_01_6>>": H6,
  "<<EGH_e1_shapes_01_7>>": H7,
  "<<EGH_e1_shapes_01_8>>": H8,
  "<<EGH_e1_shapes_01_9>>": H9,
  "<<EGH_e1_shapes_01_10>>": H10,
};
