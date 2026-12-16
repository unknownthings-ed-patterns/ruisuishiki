/**
 * 中学幾何 系列32「空間の位置関係と立体の見方」の図（背骨 docs/middle_geo_taikei1_design.md 系列32）。
 * マーカー：<<MS32_CUBOID>>（step1）・<<MS32_CUBOID_SKEW>>（step2）・<<MS32_HEX_PRISM>>（step3）・
 *   <<MS32_NET>>（step5）・<<MS32_CONE_CUT>>（step6）・<<MS32_TRUNC_OCT>>（step10）。
 *   辞書用：<<MS32_TRI_PRISM>>（ねじれの位置）・<<MS32_VERTEX_FAN>>（正多面体）・<<MS32_PROJECTION>>（投影図）。
 * 立体は 3 次元座標から斜投影で計算して置く。step に置く図には、問うている値（本数・番号・長さ）を書かない。
 */

import type { ReactElement } from "react";

const FG = "var(--foreground)";
const AC = "var(--accent)";
const MU = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";
const FILL2 = "color-mix(in oklch, var(--muted) 18%, transparent)";

/** 斜投影：x 右・y 上・z 奥。奥行きは右上 30° に 0.5 倍。 */
function obl(ox: number, oy: number, u: number) {
  const c = Math.cos(Math.PI / 6) * 0.5;
  const s = Math.sin(Math.PI / 6) * 0.5;
  return (x: number, y: number, z: number): [number, number] => [ox + u * (x + c * z), oy - u * (y + s * z)];
}

/** 直方体 ABCD-EFGH（上の面 ABCD、A の真下が E）。横 6・奥行き 4・高さ 3。 */
function cuboidPts(ox: number, oy: number, u: number) {
  const p = obl(ox, oy, u);
  const W = 6, D = 4, H = 3;
  return {
    A: p(0, H, 0), B: p(W, H, 0), C: p(W, H, D), D: p(0, H, D),
    E: p(0, 0, 0), F: p(W, 0, 0), G: p(W, 0, D), H: p(0, 0, D),
  };
}

type Pt = [number, number];
const L = (a: Pt, b: Pt, props: Record<string, unknown> = {}) => (
  <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} {...props} />
);

function CuboidBody({ P }: { P: ReturnType<typeof cuboidPts> }) {
  const solid = { stroke: FG, strokeWidth: 1.3 };
  const dash = { stroke: MU, strokeWidth: 1, strokeDasharray: "4 3" };
  return (
    <g>
      {/* 見えない辺（H に集まる 3 辺） */}
      {L(P.E, P.H, dash)}
      {L(P.H, P.G, dash)}
      {L(P.D, P.H, dash)}
      {/* 見える辺 */}
      {L(P.A, P.B, solid)}
      {L(P.B, P.C, solid)}
      {L(P.C, P.D, solid)}
      {L(P.D, P.A, solid)}
      {L(P.E, P.F, solid)}
      {L(P.F, P.G, solid)}
      {L(P.A, P.E, solid)}
      {L(P.B, P.F, solid)}
      {L(P.C, P.G, solid)}
    </g>
  );
}

function CuboidLabels({ P }: { P: ReturnType<typeof cuboidPts> }) {
  const t = (q: Pt, s: string, dx: number, dy: number) => (
    <text x={q[0] + dx} y={q[1] + dy} fontSize="13" fill={FG} textAnchor="middle">{s}</text>
  );
  return (
    <g>
      {t(P.A, "A", -10, -4)}
      {t(P.B, "B", 4, -8)}
      {t(P.C, "C", 8, -4)}
      {t(P.D, "D", -8, -6)}
      {t(P.E, "E", -10, 12)}
      {t(P.F, "F", 2, 16)}
      {t(P.G, "G", 10, 8)}
      {t(P.H, "H", -10, 4)}
    </g>
  );
}

/** 系列32 step1：直方体 ABCDEFGH。辺 AB を色で示す。平行な辺は示さない。 */
export function Ms32Cuboid() {
  const P = cuboidPts(60, 175, 34);
  return (
    <svg viewBox="0 0 360 230" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="直方体 ABCDEFGH の見取図。上の面が ABCD、下の面が EFGH で、A の真下が E。見えない辺は点線。辺 AB に色がついている">
      <CuboidBody P={P} />
      {L(P.A, P.B, { stroke: AC, strokeWidth: 3 })}
      <CuboidLabels P={P} />
      <text x={180} y={220} fontSize="11" fill={MU} textAnchor="middle">辺 AB と平行な辺は、何本？</text>
    </svg>
  );
}

/** 系列32 step2：直方体で直線 AB を延長して示す（ねじれの辺の例は描かない）。 */
export function Ms32CuboidSkew() {
  const P = cuboidPts(60, 175, 34);
  const ext = (a: Pt, b: Pt, k: number): [Pt, Pt] => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    return [[a[0] - dx * k, a[1] - dy * k], [b[0] + dx * k, b[1] + dy * k]];
  };
  const [ab1, ab2] = ext(P.A, P.B, 0.18);
  const lineDash = { stroke: AC, strokeWidth: 1.2, strokeDasharray: "2 3" };
  return (
    <svg viewBox="0 0 360 240" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="前の問題と同じ直方体。辺 AB に色がつき、両側に延ばした直線が点線でかいてある">
      <CuboidBody P={P} />
      {L(ab1, ab2, lineDash)}
      {L(P.A, P.B, { stroke: AC, strokeWidth: 3 })}
      <CuboidLabels P={P} />
      <text x={180} y={230} fontSize="11" fill={MU} textAnchor="middle">直線 AB と、平行でも交わりもしない辺は、何本？</text>
    </svg>
  );
}

/** 系列32 step3：正六角柱。下の底面 ABCDEF（AB が手前）、上の底面 GHIJKL。辺 AB を色で示す。 */
export function Ms32HexPrism() {
  const R = 2.2, Hh = 4;
  const u = 30, ox = 180, oy = 205;
  // 水平な六角形は、真上やや手前から見て奥行きを 0.38 倍につぶす
  const p = (x: number, y: number, z: number): Pt => [ox + u * (x + 0.28 * z), oy - u * (y + 0.36 * z)];
  const ang = [240, 300, 0, 60, 120, 180]; // A, B, C, D, E, F（A・B が手前）
  const bot = ang.map((a) => p(R * Math.cos((a * Math.PI) / 180), 0, R * Math.sin((a * Math.PI) / 180)));
  const top = ang.map((a) => p(R * Math.cos((a * Math.PI) / 180), Hh, R * Math.sin((a * Math.PI) / 180)));
  const solid = { stroke: FG, strokeWidth: 1.3 };
  const dash = { stroke: MU, strokeWidth: 1, strokeDasharray: "4 3" };
  // 下の底面：手前の辺 FA・AB・BC・(C は右端) は見える。CD・DE・EF は奥で見えない
  const botVisible = [true, true, false, false, false, true]; // 辺 i は 頂点 i → i+1
  // 側面の縦の辺：D・E（奥）は見えない
  const vertVisible = [true, true, true, false, false, true];
  const nb = ["A", "B", "C", "D", "E", "F"];
  const nt = ["G", "H", "I", "J", "K", "L"];
  const off: Pt[] = [[-6, 16], [6, 16], [12, 4], [8, 2], [-8, 2], [-12, 4]];
  const offT: Pt[] = [[10, 16], [6, 16], [12, 4], [8, -5], [-8, -5], [-12, 4]];
  return (
    <svg viewBox="0 20 360 255" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="正六角柱の見取図。下の底面は正六角形 ABCDEF で、辺 AB が手前。上の底面は GHIJKL で、A の真上が G、B の真上が H。見えない辺は点線。辺 AB に色がついている">
      {bot.map((q, i) => <g key={`b${i}`}>{L(q, bot[(i + 1) % 6], botVisible[i] ? solid : dash)}</g>)}
      {top.map((q, i) => <g key={`t${i}`}>{L(q, top[(i + 1) % 6], solid)}</g>)}
      {bot.map((q, i) => <g key={`v${i}`}>{L(q, top[i], vertVisible[i] ? solid : dash)}</g>)}
      {L(bot[0], bot[1], { stroke: AC, strokeWidth: 3 })}
      {bot.map((q, i) => (
        <text key={`nb${i}`} x={q[0] + off[i][0]} y={q[1] + off[i][1] - (i >= 2 && i <= 4 ? 4 : 0)} fontSize="12" fill={FG} textAnchor="middle">{nb[i]}</text>
      ))}
      {top.map((q, i) => (
        <text key={`nt${i}`} x={q[0] + offT[i][0]} y={q[1] + (i <= 1 ? -6 : offT[i][1])} fontSize="12" fill={FG} textAnchor="middle">{nt[i]}</text>
      ))}
      <text x={180} y={266} fontSize="11" fill={MU} textAnchor="middle">直線 AB とねじれの位置にある辺は、何本？</text>
    </svg>
  );
}

/** 系列32 step5：立方体の展開図（2-2-2 の階段型）。番号だけ。 */
export function Ms32Net() {
  const s = 52, ox = 76, oy = 22;
  const cells: [number, number, number][] = [
    [0, 0, 4], [0, 1, 1],
    [1, 1, 2], [1, 2, 6],
    [2, 2, 5], [2, 3, 3],
  ];
  return (
    <svg viewBox="0 0 360 210" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="立方体の展開図。正方形 6 つが階段のようにつながっている。上の段は左から 4、1。中の段は 1 の真下に 2、その右に 6。下の段は 6 の真下に 5、その右に 3">
      {cells.map(([r, c, n]) => (
        <g key={n}>
          <rect x={ox + c * s} y={oy + r * s} width={s} height={s} fill={n === 1 ? FILL : "none"} stroke={FG} strokeWidth="1.4" />
          <text x={ox + c * s + s / 2} y={oy + r * s + s / 2 + 6} fontSize="18" fill={n === 1 ? AC : FG} textAnchor="middle" fontWeight="700">{n}</text>
        </g>
      ))}
      <text x={180} y={200} fontSize="11" fill={MU} textAnchor="middle">組み立てると、面 1 と向かい合うのは？</text>
    </svg>
  );
}

/** 系列32 step6：円錐（半径 8・高さ 5）と、回転の軸をふくむ切り口の三角形。底辺は「?」。 */
export function Ms32ConeCut() {
  const u = 18, cx = 180, cy = 170;
  const rx = 8 * u, ry = 8 * u * 0.3;
  const apex: Pt = [cx, cy - 5 * u];
  const left: Pt = [cx - rx, cy];
  const right: Pt = [cx + rx, cy];
  // 半径の目もり用：底面の円周上、手前の右寄り（角 40°）の点
  const t = (40 * Math.PI) / 180;
  const rp: Pt = [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
  return (
    <svg viewBox="0 60 360 222" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="円錐の見取図。底面の円の中心から手前へ半径がひかれ 8 センチメートル、頂点から中心まで高さ 5 センチメートル。頂点と底面の直径の両はしを結ぶ三角形の切り口に色がついている。切り口の底辺の長さははてなのまま">
      {/* 底面：奥半分は点線 */}
      <path d={`M ${left[0]} ${left[1]} A ${rx} ${ry} 0 0 1 ${right[0]} ${right[1]}`} fill="none" stroke={MU} strokeWidth="1" strokeDasharray="4 3" />
      <path d={`M ${left[0]} ${left[1]} A ${rx} ${ry} 0 0 0 ${right[0]} ${right[1]}`} fill="none" stroke={FG} strokeWidth="1.3" />
      {/* 母線（輪郭） */}
      {L(apex, left, { stroke: FG, strokeWidth: 1.3 })}
      {L(apex, right, { stroke: FG, strokeWidth: 1.3 })}
      {/* 切り口 */}
      <polygon points={`${apex[0]},${apex[1]} ${left[0]},${left[1]} ${right[0]},${right[1]}`} fill={FILL} stroke={AC} strokeWidth="2" />
      {/* 軸（高さ） */}
      {L(apex, [cx, cy], { stroke: FG, strokeWidth: 1, strokeDasharray: "3 3" })}
      <text x={cx - 12} y={cy - 3 * u + 4} fontSize="12" fill={FG} textAnchor="end">5 cm</text>
      {/* 半径（奥向き） */}
      {L([cx, cy], rp, { stroke: FG, strokeWidth: 1 })}
      <text x={(cx + rp[0]) / 2 + 4} y={(cy + rp[1]) / 2 + 16} fontSize="12" fill={FG} textAnchor="start">8 cm</text>
      <circle cx={cx} cy={cy} r={2.2} fill={FG} />
      {/* 底辺の「?」 */}
      {L([left[0], cy + ry + 16], [right[0], cy + ry + 16], { stroke: AC, strokeWidth: 1.2 })}
      {L(left, [left[0], cy + ry + 22], { stroke: AC, strokeWidth: 0.8, strokeDasharray: "2 2" })}
      {L(right, [right[0], cy + ry + 22], { stroke: AC, strokeWidth: 0.8, strokeDasharray: "2 2" })}
      <text x={cx} y={cy + ry + 34} fontSize="14" fill={AC} textAnchor="middle" fontWeight="700">切り口の底辺 ? cm</text>
      <text x={180} y={272} fontSize="11" fill={MU} textAnchor="middle">軸をふくむ平面で切ると、どんな三角形が現れる？</text>
    </svg>
  );
}

/** 正八面体の頂点を切り落とした立体の見える辺（頂点 (0,±1,±2) の並べかえ 24 個・辺 36 本を投影。見える面にある 24 本）。 */
const TO_HEX: string[] = [
  "206.8,75.6 149.8,80.5 129.5,131.4 166.3,177.5 223.4,172.7 243.6,121.7",
  "166.3,177.5 129.5,211.7 149.8,241.1 206.8,236.2 243.6,202.0 223.4,172.7",
  "133.2,63.8 96.4,98.0 76.2,148.9 92.7,165.6 129.5,131.4 149.8,80.5",
  "92.7,165.6 76.2,148.9 96.4,178.3 133.2,224.4 149.8,241.1 129.5,211.7",
];
const TO_SQ: string[] = [
  "223.4,172.7 243.6,202.0 263.8,151.1 243.6,121.7",
  "190.2,58.9 133.2,63.8 149.8,80.5 206.8,75.6",
  "129.5,131.4 92.7,165.6 129.5,211.7 166.3,177.5",
];

/** 系列32 step10：正六角形 8 つと正方形 6 つの立体（見える面だけ）。辺の数は問いのまま。 */
export function Ms32TruncOct() {
  return (
    <svg viewBox="40 40 260 240" className="w-full h-auto" style={{ maxWidth: 320 }} role="img"
      aria-label="正六角形と正方形がすき間なく組み合わさった立体の見取図。手前に正六角形が 4 つ、正方形が 3 つ見えている。裏側は見えない">
      {TO_HEX.map((pts, i) => <polygon key={`h${i}`} points={pts} fill={FILL} stroke={FG} strokeWidth="1.3" strokeLinejoin="round" />)}
      {TO_SQ.map((pts, i) => <polygon key={`s${i}`} points={pts} fill={FILL2} stroke={FG} strokeWidth="1.3" strokeLinejoin="round" />)}
      <text x={170} y={268} fontSize="11" fill={MU} textAnchor="middle">正六角形 8 つと正方形 6 つ。辺の数は？</text>
    </svg>
  );
}

/** 辞書「ねじれの位置」：三角柱 ABC-DEF（D は A の真上）。辺 AB を色で示す。 */
export function Ms32TriPrism() {
  const p = obl(80, 175, 34);
  const A = p(0, 0, 0), B = p(5, 0, 0), C = p(2, 0, 4);
  const D = p(0, 3.5, 0), E = p(5, 3.5, 0), F = p(2, 3.5, 4);
  const solid = { stroke: FG, strokeWidth: 1.3 };
  const dash = { stroke: MU, strokeWidth: 1, strokeDasharray: "4 3" };
  const t = (q: Pt, s: string, dx: number, dy: number) => (
    <text x={q[0] + dx} y={q[1] + dy} fontSize="13" fill={FG} textAnchor="middle">{s}</text>
  );
  return (
    <svg viewBox="0 0 360 220" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="三角柱 ABCDEF の見取図。下の底面が三角形 ABC、上の底面が三角形 DEF で、A の真上が D。辺 AB に色がついている。見えない辺は点線">
      {L(A, C, dash)}
      {L(B, C, dash)}
      {L(C, F, dash)}
      {L(D, E, solid)}
      {L(E, F, solid)}
      {L(F, D, solid)}
      {L(A, D, solid)}
      {L(B, E, solid)}
      {L(A, B, { stroke: AC, strokeWidth: 3 })}
      {t(A, "A", -8, 14)}
      {t(B, "B", 8, 14)}
      {t(C, "C", 10, 6)}
      {t(D, "D", -10, -2)}
      {t(E, "E", 10, 2)}
      {t(F, "F", 0, -8)}
      <text x={180} y={212} fontSize="11" fill={MU} textAnchor="middle">直線 AB と同じ平面にのらない辺は？</text>
    </svg>
  );
}

/** 辞書「正多面体」：1 つの頂点に正三角形を 5 枚（すき間 60°）と 6 枚（平ら）集めた図。 */
export function Ms32VertexFan() {
  const r = 62;
  const fan = (cx: number, cy: number, n: number, start: number) => {
    const out: ReactElement[] = [];
    for (let k = 0; k < n; k++) {
      const a1 = ((start + 60 * k) * Math.PI) / 180;
      const a2 = ((start + 60 * (k + 1)) * Math.PI) / 180;
      out.push(
        <polygon key={k}
          points={`${cx},${cy} ${cx + r * Math.cos(a1)},${cy - r * Math.sin(a1)} ${cx + r * Math.cos(a2)},${cy - r * Math.sin(a2)}`}
          fill={FILL} stroke={FG} strokeWidth="1.2" />,
      );
    }
    return out;
  };
  return (
    <svg viewBox="0 0 360 210" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="左：1 つの点のまわりに正三角形を 5 枚並べた図。60 度のすき間が 1 つ残る。右：正三角形を 6 枚並べた図。すき間がなく平らな正六角形になる">
      {fan(95, 95, 5, 120)}
      {fan(265, 95, 6, 0)}
      <text x={95} y={185} fontSize="12" fill={FG} textAnchor="middle">5 枚：60° × 5 = 300°</text>
      <text x={95} y={201} fontSize="11" fill={MU} textAnchor="middle">すき間を閉じると、とがる</text>
      <text x={265} y={185} fontSize="12" fill={FG} textAnchor="middle">6 枚：60° × 6 = 360°</text>
      <text x={265} y={201} fontSize="11" fill={MU} textAnchor="middle">平らで、とがらない</text>
    </svg>
  );
}

/** 辞書「投影図」：底面の半径 2 cm・高さ 5 cm の円錐の立面図（二等辺三角形）と平面図（円）。 */
export function Ms32Projection() {
  const u = 22, cx = 180;
  const baseY = 128;
  return (
    <svg viewBox="0 0 360 262" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="上に立面図、下に平面図。立面図は底辺 4 センチメートル、高さ 5 センチメートルの二等辺三角形。平面図は半径 2 センチメートルの円で、中心に頂点を表す点がある。2 つの図のあいだに横線がある">
      <polygon points={`${cx},${baseY - 5 * u} ${cx - 2 * u},${baseY} ${cx + 2 * u},${baseY}`} fill={FILL} stroke={FG} strokeWidth="1.4" />
      {L([cx, baseY - 5 * u], [cx, baseY], { stroke: MU, strokeWidth: 1, strokeDasharray: "3 3" })}
      {L([cx + 2 * u + 14, baseY - 5 * u], [cx + 2 * u + 14, baseY], { stroke: FG, strokeWidth: 1 })}
      {L([cx + 2 * u + 9, baseY - 5 * u], [cx + 2 * u + 19, baseY - 5 * u], { stroke: FG, strokeWidth: 1 })}
      {L([cx + 2 * u + 9, baseY], [cx + 2 * u + 19, baseY], { stroke: FG, strokeWidth: 1 })}
      <text x={cx + 2 * u + 24} y={baseY - 2.5 * u + 4} fontSize="11" fill={FG} textAnchor="start">5 cm</text>
      <text x={cx} y={baseY + 15} fontSize="12" fill={FG} textAnchor="middle">4 cm</text>
      <text x={cx - 2 * u - 12} y={baseY - 2.5 * u} fontSize="11" fill={MU} textAnchor="end">立面図</text>
      {L([60, baseY + 24], [300, baseY + 24], { stroke: MU, strokeWidth: 1 })}
      <circle cx={cx} cy={baseY + 24 + 12 + 2 * u} r={2 * u} fill={FILL} stroke={FG} strokeWidth="1.4" />
      <circle cx={cx} cy={baseY + 24 + 12 + 2 * u} r={2.2} fill={FG} />
      {L([cx, baseY + 36 + 2 * u], [cx + 2 * u, baseY + 36 + 2 * u], { stroke: FG, strokeWidth: 1 })}
      <text x={cx + u} y={baseY + 36 + 2 * u - 5} fontSize="12" fill={FG} textAnchor="middle">2 cm</text>
      <text x={cx - 2 * u - 12} y={baseY + 36 + 2 * u + 4} fontSize="11" fill={MU} textAnchor="end">平面図</text>
    </svg>
  );
}
