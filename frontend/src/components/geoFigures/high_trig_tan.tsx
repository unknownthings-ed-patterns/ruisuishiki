/**
 * 高校 三角比 系列1「タンジェントと比（測量の入口）」の図（2026-12-23）。
 * HGS＝問題の図（条件だけ・求める値は「?」）／HGH＝ヒント3の図（角 θ と、いま使う 2 辺を赤で）。
 * 直角三角形は、角 θ の頂点・となりの辺の向きと長さ・θ から計算する。
 * Tri・Ratio・Turn は系列2・3（high_trig_sincos・high_trig_special）でも使う。
 */

import type { ReactElement, ReactNode } from "react";
import { ACC, Arc, Dot, FILL, Fig, HOT, Head, INK, L, MUTED, Sq, T, pol, poly, rad } from "../figuresMiddleGeoKit";
import type { Pt } from "../figuresMiddleGeoKit";

/** 辺や角に付ける文字。c＝文字の色、line＝辺の色（省略すると文字と同じ。"?" は線を黒のまま）、b＝太字、d＝辺からさらに離す量。 */
export type Lab = { t: string; c?: string; line?: string; b?: boolean; d?: number };
/** 赤い辺（いま使う辺）と、赤い太字の辺（答え）。 */
export const hot = (t: string): Lab => ({ t, c: HOT });
export const ans = (t: string): Lab => ({ t, c: HOT, b: true });
export const ask = (t = "?"): Lab => ({ t, c: ACC, line: INK, b: true });

/** 直角三角形の 3 頂点。V＝角 θ、R＝直角、P＝残り。となりの辺は V から dir の向きに adj。s＝1 なら斜辺は dir から反時計回り。 */
export function tri(V: Pt, dir: number, adj: number, th: number, s: 1 | -1 = 1): { V: Pt; R: Pt; P: Pt } {
  return { V, R: pol(V, adj, dir), P: pol(V, adj / Math.cos(rad(th)), dir + s * th) };
}
/** 文字のおおよその幅。 */
const wid = (t: string, size: number) => [...t].reduce((n, ch) => n + (ch.charCodeAt(0) > 0x2fff ? 1 : 0.6), 0) * size;

/** 辺 ab の外側（点 o の反対側）に置く文字。 */
function Side({ a, b, o, lab }: { a: Pt; b: Pt; o: Pt; lab: Lab }) {
  const size = lab.b ? 16 : 14;
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n: Pt = [(b[1] - a[1]) / l, (a[0] - b[0]) / l];
  const g = (o[0] - m[0]) * n[0] + (o[1] - m[1]) * n[1] > 0 ? -1 : 1;
  const k = g * (6 + (lab.d ?? 0) + (Math.abs(n[0]) * wid(lab.t, size)) / 2 + Math.abs(n[1]) * size * 0.5);
  return <T p={[m[0] + n[0] * k, m[1] + n[1] * k + size * 0.36]} s={lab.t} c={lab.c} size={size} bold={lab.b} />;
}

export function Tri({ V, dir, adj, th, s = 1, angle, ar = 24, ad = 44, opp, near, hyp, children }: {
  V: Pt; dir: number; adj: number; th: number; s?: 1 | -1;
  /** 角の文字と、弧の半径・文字までの距離 */
  angle: Lab; ar?: number; ad?: number;
  opp?: Lab; near?: Lab; hyp?: Lab; children?: ReactNode;
}) {
  const { R, P } = tri(V, dir, adj, th, s);
  const at = pol(V, ad, dir + (s * th) / 2);
  const ac = angle.line ?? angle.c ?? INK;
  const edges: [string, Pt, Pt, Pt, Lab | undefined][] = [
    ["o", R, P, V, opp],
    ["n", V, R, P, near],
    ["h", V, P, R, hyp],
  ];
  return (
    <g>
      <polygon points={poly(V, R, P)} fill={FILL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Sq v={R} p={V} q={P} />
      {edges.map(([k, a, b, o, lab]) => {
        const c = lab ? (lab.line ?? lab.c ?? INK) : INK;
        return (
          <g key={k}>
            {c !== INK && <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth="3" strokeLinecap="round" />}
            {lab && <Side a={a} b={b} o={o} lab={lab} />}
          </g>
        );
      })}
      <Arc o={V} r={ar} a1={s > 0 ? dir : dir - th} a2={s > 0 ? dir + th : dir} c={ac} w={ac === INK ? 1.4 : 2.2} />
      <T p={[at[0], at[1] + 5]} s={angle.t} c={angle.c} size={angle.b ? 15 : 13} bold={angle.b} />
      {children}
    </g>
  );
}

/** 「sin 60° ＝ √3/2」を、分数を上下に組んで書く。p は左端・分数の線の高さ。 */
export function Ratio({ p, lhs, n, d, c = HOT }: { p: Pt; lhs: string; n: string; d: string; c?: string }) {
  const x = p[0] + wid(lhs, 14) + 8;
  const w = Math.max(wid(n, 17), wid(d, 17)) + 6;
  return (
    <g>
      <T p={[p[0], p[1] + 5]} s={lhs} size={14} anchor="start" />
      <T p={[x + 6, p[1] + 5]} s="＝" size={14} />
      <L a={[x + 18, p[1]]} b={[x + 18 + w, p[1]]} c={c} w={1.6} />
      <T p={[x + 18 + w / 2, p[1] - 6]} s={n} c={c} size={17} bold />
      <T p={[x + 18 + w / 2, p[1] + 18]} s={d} c={c} size={17} bold />
    </g>
  );
}

/** 辺から辺へ移る、曲がった矢印。s は「× tan 30°」など。 */
export function Turn({ a, b, via, s, p }: { a: Pt; b: Pt; via: Pt; s: string; p: Pt }) {
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} Q ${via[0]} ${via[1]} ${b[0]} ${b[1]}`} fill="none" stroke={HOT} strokeWidth="1.4" />
      <Head from={via} to={b} c={HOT} />
      <T p={p} s={s} c={HOT} size={13} />
    </g>
  );
}

/* ---------- 川幅（step1・2） ---------- */

/** 左＝現場、右＝ノート。歩いた長さ walk m・川幅 river m、ノートは a cm・b cm（walk：river ＝ a：b）。 */
function River({ walk, river, a, b, hint, label, caption }: { walk: number; river: number; a: number; b: number; hint: boolean; label: string; caption: string }) {
  const th = (Math.atan2(b, a) * 180) / Math.PI;
  const u = 132 / river;
  const v = 72 / b;
  const top = 50, bank = top + 132, bx = 84, nx = 276, ny = 158;
  const C: Pt = [bx + walk * u, bank];
  const c = hint ? HOT : INK;
  return (
    <Fig h={250} label={label} caption={caption}>
      <T p={[34, 42]} s="現場" c={MUTED} size={12} />
      <rect x={8} y={top} width={200} height={132} fill="color-mix(in oklch, var(--accent) 16%, transparent)" />
      <L a={[8, top]} b={[208, top]} c={MUTED} w={1} />
      <L a={[8, bank]} b={[208, bank]} c={MUTED} w={1} />
      <T p={[190, top + 70]} s="川" c={MUTED} size={12} />
      <rect x={bx - 3} y={top - 16} width={6} height={16} fill={MUTED} />
      <circle cx={bx} cy={top - 23} r={11} fill="color-mix(in oklch, var(--accent) 45%, var(--background))" />
      <T p={[bx + 17, top - 19]} s="目印" c={MUTED} size={12} anchor="start" />
      <Tri V={C} dir={180} adj={walk * u} th={th} s={-1} angle={{ t: "", c }} ar={16} />
      <T p={[C[0] + 12, bank - 6]} s="θ" c={c} size={15} />
      <L a={[bx, top]} b={[bx, bank]} c={c} w={hint ? 3 : 1.6} />
      <L a={[bx, bank]} b={C} c={c} w={hint ? 3 : 1.6} />
      <T p={[bx - 36, top + 34]} s="川幅" size={13} c={hint ? HOT : INK} />
      <T p={[bx - 36, top + 54]} s={hint ? `${river} m` : "? m"} size={16} bold c={hint ? HOT : ACC} />
      <T p={[bx + (hint ? 68 : 34), bank + 20]} s={`歩いた ${walk} m`} size={13} c={c} />

      <rect x={220} y={56} width={134} height={hint ? 158 : 130} rx={6} fill="none" stroke={MUTED} strokeDasharray="4 3" />
      <T p={[287, 48]} s="ノート" c={MUTED} size={12} />
      <Tri V={[nx + a * v, ny]} dir={180} adj={a * v} th={th} s={-1} angle={{ t: "", c }} ar={11} />
      <T p={[nx + a * v + 11, ny - 2]} s="θ" c={c} size={15} />
      <L a={[nx, ny - b * v]} b={[nx, ny]} c={c} w={hint ? 3 : 1.6} />
      <L a={[nx, ny]} b={[nx + a * v, ny]} c={c} w={hint ? 3 : 1.6} />
      <T p={[nx - 24, ny - b * v * 0.62]} s={`${b} cm`} size={13} c={c} />
      <T p={[nx + (a * v) / 2 + (hint ? 14 : 0), ny + 19]} s={`${a} cm`} size={13} c={c} />
      {hint && (
        <g>
          <Turn a={[bx + 18, bank + 16]} via={[bx - 44, bank + 26]} b={[bx - 34, top + 64]} s={`× ${b}/${a}`} p={[bx - 22, bank + 36]} />
          <Turn a={[nx + 8, ny + 15]} via={[nx - 30, ny + 22]} b={[nx - 24, ny - b * v * 0.62 + 9]} s={`× ${b}/${a}`} p={[nx - 14, ny + 38]} />
        </g>
      )}
    </Fig>
  );
}
const S2 = () => <River walk={6} river={15} a={2} b={5} hint={false} label="川の手前の岸を 6 メートル歩いた地点から、向こう岸の目印を見こむ角 シータ。ノートの小さな直角三角形にも同じ角 シータ があり、歩いた方向の辺が 2 センチメートル、川をわたる方向の辺が 5 センチメートル。川幅は はてな" caption="2 つの θ は同じ角。川幅は何 m？" />;
const H1 = () => <River walk={8} river={12} a={2} b={3} hint label="現場の直角三角形は、歩いた辺が 8 メートル、川幅が 12 メートル。ノートの三角形は 2 センチメートルと 3 センチメートル。どちらも 2 分の 3 倍" caption="同じ角なら、どちらも同じ 3/2 倍" />;
const H2 = () => <River walk={6} river={15} a={2} b={5} hint label="現場の直角三角形は、歩いた辺が 6 メートル、川幅が 15 メートル。ノートの三角形は 2 センチメートルと 5 センチメートル。どちらも 2 分の 5 倍" caption="同じ角なら、どちらも同じ 5/2 倍" />;

/* ---------- step3〜7 ---------- */

const r3 = Math.sqrt(3);

function H3() {
  const u = 78;
  const V: Pt = [34, 104];
  const { R, P } = tri(V, 0, r3 * u, 30);
  const P2: Pt = [P[0], R[1] + u];
  return (
    <Fig h={218} label="正三角形を半分にした直角三角形。30 度の向かいの辺が 1、となりの辺が ルート 3、斜辺が 2。タンジェント 30 度は ルート 3 分の 1" caption="正三角形の半分。30° から向かいととなりを読む">
      <polyline points={poly(V, P2, R)} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />
      <Tri V={V} dir={0} adj={r3 * u} th={30} angle={hot("30°")} opp={hot("向かい 1")} near={hot("となり √3")} hyp={{ t: "2" }} />
      <Ratio p={[214, 158]} lhs="tan 30°" n="1" d="√3" />
    </Fig>
  );
}

const S4 = () => (
  <Fig h={176} label="直角三角形。角 シータ は 30 度、となりの辺が 6、向かいの辺は はてな" caption="θ の向かいの辺は？">
    <Tri V={[60, 126]} dir={0} adj={186} th={30} angle={{ t: "θ＝30°" }} ad={58} opp={ask()} near={{ t: "6" }} />
  </Fig>
);
const H4 = () => (
  <Fig h={196} label="直角三角形。角 シータ は 30 度、となりの辺が 6、向かいの辺が 2 ルート 3" caption="向かい ＝ となり × tan 30°">
    <Tri V={[40, 126]} dir={0} adj={186} th={30} angle={hot("θ＝30°")} ad={58} opp={ans("向かい 2√3")} near={hot("となり 6")} />
    <Turn a={[172, 143]} via={[268, 158]} b={[272, 88]} s="× tan 30°" p={[262, 162]} />
  </Fig>
);

const H5 = () => (
  <Fig h={232} label="直角が左上の直角三角形。下の角 シータ は 30 度。縦に見える辺は となり で 4 ルート 3、上の横の辺が 向かい で 4" caption="縦に見えても、θ から見れば「となり」">
    <Tri V={[136, 196]} dir={90} adj={4 * r3 * 23} th={30} s={-1} angle={hot("30°")} ad={50} opp={ans("向かい 4")} near={hot("となり 4√3")}>
      <T p={[120, 200]} s="θ" c={HOT} size={15} />
    </Tri>
  </Fig>
);

const V6: Pt = [178, 196];
const S6 = () => (
  <Fig h={234} label="かたむいて置かれた直角三角形。角 シータ は 60 度、シータ のとなりの辺が 3、向かいの辺は はてな" caption="θ の向かいの辺は？">
    <Tri V={V6} dir={130} adj={84} th={60} s={-1} angle={{ t: "θ＝60°" }} ar={18} ad={50} opp={ask()} near={{ t: "3" }} />
  </Fig>
);
const H6 = () => (
  <Fig h={234} label="かたむいた直角三角形。角 シータ は 60 度、となりの辺が 3、向かいの辺が 3 ルート 3" caption="60° なら、向かいはとなりの √3 倍">
    <Tri V={V6} dir={130} adj={84} th={60} s={-1} angle={hot("θ＝60°")} ar={18} ad={50} opp={ans("向かい 3√3")} near={hot("となり 3")} />
  </Fig>
);

const S7 = () => (
  <Fig h={224} label="直角三角形。角 シータ は 60 度、向かいの辺が 4 ルート 3、となりの辺は はてな" caption="θ のとなりの辺は？">
    <Tri V={[130, 180]} dir={0} adj={92} th={60} angle={{ t: "60°" }} opp={{ t: "4√3" }} near={ask()}>
      <T p={[116, 184]} s="θ" size={15} />
    </Tri>
  </Fig>
);
const H7 = () => (
  <Fig h={240} label="直角三角形。角 シータ は 60 度、向かいの辺が 4 ルート 3、となりの辺が 4" caption="× √3 の逆向きだから、÷ √3">
    <Tri V={[110, 176]} dir={0} adj={92} th={60} angle={hot("60°")} opp={hot("向かい 4√3")} near={ans("となり 4")}>
      <T p={[96, 180]} s="θ" c={HOT} size={15} />
      <Turn a={[242, 108]} via={[252, 196]} b={[196, 193]} s="÷ tan 60°" p={[272, 194]} />
    </Tri>
  </Fig>
);

/* ---------- step8 木の高さ ---------- */

function Tree({ hint }: { hint: boolean }) {
  const u = 17;
  const V: Pt = [36, 178];
  const { R, P } = tri(V, 0, 12 * u, 30);
  return (
    <Fig
      h={226}
      label={hint ? "木の根元から 12 メートル離れた地点から、てっぺんを見上げる角が 30 度。高さは 4 ルート 3 メートル" : "木の根元から 12 メートル離れた地点から、てっぺんを見上げる角が 30 度。木の高さは はてな"}
      caption={hint ? "水平 12 m がとなり、高さが向かい" : "木の高さは何 m？"}
    >
      <ellipse cx={R[0]} cy={P[1] + 38} rx={27} ry={38} fill="color-mix(in oklch, var(--accent) 30%, transparent)" />
      <rect x={R[0] - 5} y={P[1] + 74} width={10} height={R[1] - P[1] - 74} fill="color-mix(in oklch, var(--foreground) 22%, transparent)" />
      <L a={[12, V[1]]} b={[348, V[1]]} c={MUTED} w={1.2} />
      <Tri V={V} dir={0} adj={12 * u} th={30} angle={hint ? hot("30°") : { t: "30°" }} near={hint ? hot("となり 12 m") : { t: "12 m" }} />
      {hint && <L a={R} b={P} c={HOT} w={3} />}
      <Dot p={V} />
      <T p={[R[0] + 34, P[1] + 62]} s={hint ? "向かい" : "高さ"} size={14} c={hint ? HOT : INK} anchor="start" />
      <T p={[R[0] + 34, P[1] + 84]} s={hint ? "4√3 m" : "? m"} size={16} bold c={hint ? HOT : ACC} anchor="start" />
    </Fig>
  );
}
const S8 = () => <Tree hint={false} />;
const H8 = () => <Tree hint />;

/* ---------- step9・10 ---------- */

const H9 = () => (
  <Fig h={206} label="直角が左上の直角三角形。左下の角 シータ は 60 度。縦に見える辺は となり で 5、上の横の辺が 向かい で 5 ルート 3" caption="縦の 5 は「となり」。向かいは上の横の辺">
    <Tri V={[92, 164]} dir={90} adj={120} th={60} s={-1} angle={hot("60°")} ad={42} opp={ans("向かい 5√3")} near={hot("となり 5")}>
      <T p={[78, 176]} s="θ" c={HOT} size={15} />
    </Tri>
  </Fig>
);

function Slope({ hint }: { hint: boolean }) {
  const O: Pt = [128, 178];
  const u = 72;
  return (
    <Fig
      h={236}
      label={hint ? "原点から 60 度の向きに進む直線。右へ 1 進むと、上へ ルート 3 上がる。傾きは ルート 3" : "原点を通る直線。x 軸の正の向きとなす角は 60 度。傾きは はてな"}
      caption={hint ? "右へ 1 で、上へ √3。その比が傾き" : "この直線の傾きは？"}
    >
      <L a={[40, O[1]]} b={[326, O[1]]} c={MUTED} w={1.2} />
      <Head from={[40, O[1]]} to={[330, O[1]]} c={MUTED} />
      <L a={[O[0], 210]} b={[O[0], 16]} c={MUTED} w={1.2} />
      <Head from={[O[0], 210]} to={[O[0], 12]} c={MUTED} />
      <T p={[338, O[1] + 5]} s="x" it />
      <T p={[O[0] - 12, 20]} s="y" it />
      <T p={[O[0] - 12, O[1] - 6]} s="O" />
      {hint && (
        <Tri V={O} dir={0} adj={u} th={60} angle={hot("60°")} opp={ans("向かい √3")} near={hot("となり 1")} />
      )}
      <L a={pol(O, 32, 240)} b={pol(O, 186, 60)} c={ACC} w={2.2} />
      {hint ? (
        <Ratio p={[238, 62]} lhs="傾き" n="√3" d="1" />
      ) : (
        <g>
          <Arc o={O} r={24} a1={0} a2={60} />
          <T p={[O[0] + 38, O[1] - 17]} s="60°" size={13} />
          <T p={[230, 70]} s="傾き ?" c={ACC} size={16} bold />
        </g>
      )}
    </Fig>
  );
}
const S10 = () => <Slope hint={false} />;
const H10 = () => <Slope hint />;

/* 既存の図が問題の値と合わない step1・5・9 の、値どおりの問題の図 */
const S1 = () => <River walk={8} river={12} a={2} b={3} hint={false} label="川の手前の岸を 8 メートル歩いた地点から、向こう岸の目印を見こむ角 シータ。ノートの小さな直角三角形にも同じ角 シータ があり、歩いた方向の辺が 2 センチメートル、川をわたる方向の辺が 3 センチメートル。川幅は はてな" caption="2 つの θ は同じ角。川幅は何 m？" />;
const S5 = () => (
  <Fig h={232} label="直角が左上の直角三角形。下の角 シータ は 30 度。縦に見える辺が 4 ルート 3。シータ の向かいの辺は はてな" caption="θ の向かいは、どの辺？ その長さは？">
    <Tri V={[136, 196]} dir={90} adj={4 * r3 * 23} th={30} s={-1} angle={{ t: "30°" }} ad={50} near={{ t: "4√3" }}>
      <T p={[120, 200]} s="θ" size={15} />
    </Tri>
  </Fig>
);
const S9 = () => (
  <Fig h={206} label="直角が左上の直角三角形。左下の角 シータ は 60 度。縦に長く見える、シータ のとなりの辺が 5。向かいの辺は はてな" caption="θ の向かいは、どの辺？ その長さは？">
    <Tri V={[92, 164]} dir={90} adj={120} th={60} s={-1} angle={{ t: "60°" }} ad={42} near={{ t: "5" }}>
      <T p={[78, 176]} s="θ" size={15} />
    </Tri>
  </Fig>
);

export const FIGURES: Record<string, () => ReactElement> = {
  "<<HGS_algebra1_trig_tan_01_1>>": S1,
  "<<HGS_algebra1_trig_tan_01_5>>": S5,
  "<<HGS_algebra1_trig_tan_01_9>>": S9,
  "<<HGS_algebra1_trig_tan_01_2>>": S2,
  "<<HGS_algebra1_trig_tan_01_4>>": S4,
  "<<HGS_algebra1_trig_tan_01_6>>": S6,
  "<<HGS_algebra1_trig_tan_01_7>>": S7,
  "<<HGS_algebra1_trig_tan_01_8>>": S8,
  "<<HGS_algebra1_trig_tan_01_10>>": S10,
  "<<HGH_algebra1_trig_tan_01_1>>": H1,
  "<<HGH_algebra1_trig_tan_01_2>>": H2,
  "<<HGH_algebra1_trig_tan_01_3>>": H3,
  "<<HGH_algebra1_trig_tan_01_4>>": H4,
  "<<HGH_algebra1_trig_tan_01_5>>": H5,
  "<<HGH_algebra1_trig_tan_01_6>>": H6,
  "<<HGH_algebra1_trig_tan_01_7>>": H7,
  "<<HGH_algebra1_trig_tan_01_8>>": H8,
  "<<HGH_algebra1_trig_tan_01_9>>": H9,
  "<<HGH_algebra1_trig_tan_01_10>>": H10,
};
