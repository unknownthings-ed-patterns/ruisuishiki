/**
 * 中学幾何 系列35「三角形の合同と証明のしくみ」の図（背骨 docs/middle_geo_taikei1_design.md 系列35）。
 * マーカー：<<MS35_PAIR>>（step1）・<<MS35_AMBIGUOUS>>（step3・質的変化）・<<MS35_TRAPEZOID>>（step4・条件図）・
 *           <<MS35_HOURGLASS>>（step6・条件図）・<<MS35_TWO_EQUILATERAL>>（step7・条件図）・
 *           <<MS35_BISECTOR>>（step8・条件図）・<<MS35_CROSSING>>（step10）。
 * <<MS35_THREE_CONDITIONS>> は derivation と辞書「合同条件」、<<MS35_PROOF_FLOW>> は derivation と辞書「仮定」「結論」「証明」用。
 * step に置く図には、問うている値（∠D・何通りか・∠DCB・CD・AD・∠POR・∠BPD）を書かない。
 * 座標は数学の向き（y 上向き）で計算し、toS で SVG に移す。値の検算は scratchpad の check.py。
 */

type Pt = [number, number];

const DEG = Math.PI / 180;

/** 数学座標 (x, y) を SVG 座標へ。 */
function mk(ox: number, oy: number, u: number) {
  return (p: Pt): Pt => [ox + u * p[0], oy - u * p[1]];
}

/** SVG 座標の 2 点で、点 V から X・Y へ向かう 2 半直線の間の角の弧（180° 未満の側）。 */
function angleArc(V: Pt, X: Pt, Y: Pt, r: number) {
  // SVG の y を反転して数学の角に
  let a1 = Math.atan2(-(X[1] - V[1]), X[0] - V[0]) / DEG;
  let a2 = Math.atan2(-(Y[1] - V[1]), Y[0] - V[0]) / DEG;
  let diff = (((a2 - a1) % 360) + 360) % 360;
  if (diff > 180) {
    const t = a1;
    a1 = a2;
    a2 = t;
    diff = 360 - diff;
  }
  const p = (a: number): Pt => [V[0] + r * Math.cos(a * DEG), V[1] - r * Math.sin(a * DEG)];
  const [x1, y1] = p(a1);
  const [x2, y2] = p(a1 + diff);
  const mid = p(a1 + diff / 2);
  return { d: `M ${x1} ${y1} A ${r} ${r} 0 0 0 ${x2} ${y2}`, mid, midAngle: a1 + diff / 2 };
}

/** 弧の中ほど、半径 rl の位置。 */
function arcLabel(V: Pt, midAngle: number, rl: number): Pt {
  return [V[0] + rl * Math.cos(midAngle * DEG), V[1] - rl * Math.sin(midAngle * DEG)];
}

/** 線分 PQ の中点に n 本の短い印（等しい長さの印）。 */
function ticks(P: Pt, Q: Pt, n: number, color: string, key: string) {
  const mx = (P[0] + Q[0]) / 2;
  const my = (P[1] + Q[1]) / 2;
  const dx = Q[0] - P[0];
  const dy = Q[1] - P[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const out = [];
  for (let i = 0; i < n; i++) {
    const s = (i - (n - 1) / 2) * 4;
    const cx = mx + ux * s;
    const cy = my + uy * s;
    out.push(
      <line key={`${key}${i}`} x1={cx - nx * 6} y1={cy - ny * 6} x2={cx + nx * 6} y2={cy + ny * 6} stroke={color} strokeWidth="1.4" />,
    );
  }
  return out;
}

const tri = (a: Pt, b: Pt, c: Pt) => `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]}`;

/** 系列35 step1：△ABC と △DEF。AB＝DE（印 1 本）・BC＝EF（印 2 本）・∠B＝∠E＝37°・∠A＝82°。∠D は「?」。 */
export function Ms35Pair() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  // ∠B＝37°、∠A＝82°、∠C＝61°。BC＝7、AB＝7·sin61°/sin82°
  const bc = 7;
  const ab = (bc * Math.sin(61 * DEG)) / Math.sin(82 * DEG);
  const a: Pt = [ab * Math.cos(37 * DEG), ab * Math.sin(37 * DEG)];
  const L = mk(14, 175, 20);
  const R = mk(204, 175, 20);
  const A = L(a), B = L([0, 0]), C = L([bc, 0]);
  const D = R(a), E = R([0, 0]), F = R([bc, 0]);
  const arcB = angleArc(B, C, A, 24);
  const arcA = angleArc(A, B, C, 18);
  const arcE = angleArc(E, F, D, 24);
  const arcD = angleArc(D, E, F, 18);
  const lB = arcLabel(B, arcB.midAngle, 36);
  const lA = arcLabel(A, arcA.midAngle, 32);
  const lE = arcLabel(E, arcE.midAngle, 36);
  const lD = arcLabel(D, arcD.midAngle, 30);
  return (
    <svg
      viewBox="0 0 360 215"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="左に三角形 ABC、右に三角形 DEF。辺 AB と辺 DE に同じ印が 1 本ずつ、辺 BC と辺 EF に同じ印が 2 本ずつある。角 B と角 E に 37 度、角 A に 82 度と書いてある。角 D ははてなのまま"
    >
      <polygon points={tri(A, B, C)} fill="none" stroke={stroke} strokeWidth="1.6" />
      <polygon points={tri(D, E, F)} fill={fill} stroke={accent} strokeWidth="1.8" />
      {ticks(A, B, 1, stroke, "ab")}
      {ticks(B, C, 2, stroke, "bc")}
      {ticks(D, E, 1, accent, "de")}
      {ticks(E, F, 2, accent, "ef")}
      <path d={arcB.d} fill="none" stroke={stroke} strokeWidth="1.2" />
      <path d={arcA.d} fill="none" stroke={stroke} strokeWidth="1.2" />
      <path d={arcE.d} fill="none" stroke={accent} strokeWidth="1.3" />
      <path d={arcD.d} fill="none" stroke={accent} strokeWidth="1.3" />
      <text x={lB[0] + 4} y={lB[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">37°</text>
      <text x={lA[0]} y={lA[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">82°</text>
      <text x={lE[0] + 4} y={lE[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">37°</text>
      <text x={lD[0]} y={lD[1] + 5} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={A[0] - 4} y={A[1] - 7} fontSize="13" fill={stroke}>A</text>
      <text x={B[0] - 12} y={B[1] + 12} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] + 3} y={C[1] + 12} fontSize="13" fill={stroke}>C</text>
      <text x={D[0] - 4} y={D[1] - 7} fontSize="13" fill={stroke}>D</text>
      <text x={E[0] - 12} y={E[1] + 12} fontSize="13" fill={stroke}>E</text>
      <text x={F[0] + 3} y={F[1] + 12} fontSize="13" fill={stroke}>F</text>
      <text x={180} y={207} fontSize="11" fill={muted} textAnchor="middle">2 辺とその間の角がそろった。∠D は何度になる？</text>
    </svg>
  );
}

/** 系列35 step3：AB＝8、∠B＝34°、AC＝6 の三角形を 1 つだけ描く（BC≒10.63 の側）。A を中心とする半径 6 の弧は C のまわりだけ。 */
export function Ms35Ambiguous() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const u = 26;
  const T = mk(28, 170, u);
  const a: Pt = [8 * Math.cos(34 * DEG), 8 * Math.sin(34 * DEG)];
  // BC² − 16cos34°·BC + 28 = 0 の大きいほうの根
  const b = 16 * Math.cos(34 * DEG);
  const bcBig = (b + Math.sqrt(b * b - 112)) / 2;
  const A = T(a), B = T([0, 0]), C = T([bcBig, 0]);
  const end = T([12.3, 0]);
  // A 中心・半径 6 の弧（C の前後 ±14° だけ）
  const angC = Math.atan2(0 - a[1], bcBig - a[0]) / DEG; // 数学の角
  const r = 6 * u;
  const pa = (t: number): Pt => [A[0] + r * Math.cos(t * DEG), A[1] - r * Math.sin(t * DEG)];
  const [x1, y1] = pa(angC + 14);
  const [x2, y2] = pa(angC - 14);
  const arcB = angleArc(B, C, A, 30);
  const lB = arcLabel(B, arcB.midAngle, 44);
  return (
    <svg
      viewBox="0 0 360 215"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 B から右へまっすぐな線がのびている。B から斜め上に 8 センチメートルの辺 BA。角 B は 34 度。A から 6 センチメートルの辺 AC が右下へのび、C は B からの線の上にある。A を中心とする半径 6 センチメートルの弧が、C のあたりだけ点線でかいてある"
    >
      <line x1={B[0]} y1={B[1]} x2={end[0]} y2={end[1]} stroke={muted} strokeWidth="1.2" />
      <polygon points={tri(A, B, C)} fill={fill} stroke={accent} strokeWidth="1.8" />
      <path d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`} fill="none" stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <path d={arcB.d} fill="none" stroke={stroke} strokeWidth="1.2" />
      <text x={lB[0] + 6} y={lB[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">34°</text>
      <text x={(A[0] + B[0]) / 2 - 16} y={(A[1] + B[1]) / 2 - 4} fontSize="12" fill={stroke} textAnchor="middle">8 cm</text>
      <text x={(A[0] + C[0]) / 2 + 18} y={(A[1] + C[1]) / 2 - 4} fontSize="12" fill={stroke} textAnchor="middle">6 cm</text>
      <text x={A[0] - 4} y={A[1] - 8} fontSize="13" fill={stroke}>A</text>
      <text x={B[0] - 12} y={B[1] + 12} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] - 2} y={C[1] + 16} fontSize="13" fill={stroke}>C</text>
      <text x={180} y={207} fontSize="11" fill={muted} textAnchor="middle">同じ 3 つの条件で、形のちがう三角形は ほかにも描ける？</text>
    </svg>
  );
}

/** 系列35 step4：辺 BC を共有する △ABC と △DCB（A・D は BC の同じ側）。AB＝DC（印 1 本）・AC＝DB（印 2 本）・∠ABC＝64°。∠DCB は「?」。 */
export function Ms35Trapezoid() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const T = mk(68, 170, 28);
  const c = 8;
  const a: Pt = [5 * Math.cos(64 * DEG), 5 * Math.sin(64 * DEG)];
  const d: Pt = [c - a[0], a[1]];
  const A = T(a), B = T([0, 0]), C = T([c, 0]), D = T(d);
  const arcB = angleArc(B, C, A, 22);
  const arcC = angleArc(C, D, B, 22);
  const lB = arcLabel(B, arcB.midAngle, 36);
  const lC = arcLabel(C, arcC.midAngle, 34);
  return (
    <svg
      viewBox="0 0 360 215"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="下に辺 BC。その上の同じ側に点 A と点 D がある。辺 AB と辺 DC に同じ印が 1 本ずつ、線分 AC と線分 DB に同じ印が 2 本ずつある。AC と DB は交わっている。角 ABC に 64 度と書いてある。角 DCB ははてなのまま"
    >
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={stroke} strokeWidth="1.6" />
      <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={stroke} strokeWidth="1.6" />
      <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke={accent} strokeWidth="1.8" />
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={stroke} strokeWidth="1.3" />
      <line x1={D[0]} y1={D[1]} x2={B[0]} y2={B[1]} stroke={accent} strokeWidth="1.5" />
      {ticks(A, B, 1, stroke, "ab")}
      {ticks(D, C, 1, accent, "dc")}
      {ticks(A, [A[0] + (C[0] - A[0]) * 0.5, A[1] + (C[1] - A[1]) * 0.5], 2, stroke, "ac")}
      {ticks(D, [D[0] + (B[0] - D[0]) * 0.5, D[1] + (B[1] - D[1]) * 0.5], 2, accent, "db")}
      <path d={arcB.d} fill="none" stroke={stroke} strokeWidth="1.2" />
      <path d={arcC.d} fill="none" stroke={accent} strokeWidth="1.3" />
      <text x={lB[0] + 2} y={lB[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">64°</text>
      <text x={lC[0]} y={lC[1] + 5} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={A[0] - 6} y={A[1] - 8} fontSize="13" fill={stroke}>A</text>
      <text x={D[0] - 4} y={D[1] - 8} fontSize="13" fill={stroke}>D</text>
      <text x={B[0] - 12} y={B[1] + 12} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] + 3} y={C[1] + 12} fontSize="13" fill={stroke}>C</text>
      <text x={180} y={207} fontSize="11" fill={muted} textAnchor="middle">AB＝DC、AC＝DB、∠ABC＝64°。∠DCB は？</text>
    </svg>
  );
}

/** 系列35 step6：AB∥CD、AD と BC が M で交わり AM＝MD（印）。AB＝9 cm は問題文と同じ。CD は「?」。 */
export function Ms35Hourglass() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const T = mk(180, 105, 26);
  const A = T([-3, 2.4]), B = T([2, 2.4]), D = T([3, -2.4]), C = T([-2, -2.4]), M = T([0, 0]);
  const l1 = T([-5, 2.4]), l2 = T([5, 2.4]), m1 = T([-5, -2.4]), m2 = T([5, -2.4]);
  const chev = (x: number, y: number, k: string) => (
    <polyline key={k} points={`${x - 4},${y - 5} ${x + 2},${y} ${x - 4},${y + 5}`} fill="none" stroke={muted} strokeWidth="1.2" />
  );
  return (
    <svg
      viewBox="0 0 360 215"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="平行な 2 本の直線。上の直線に A と B、下の直線に C と D がある。線分 AD と線分 BC が点 M で交わる。AM と MD に同じ印がある。AB は 9 センチメートル。CD ははてなのまま"
    >
      <line x1={l1[0]} y1={l1[1]} x2={l2[0]} y2={l2[1]} stroke={muted} strokeWidth="1.1" />
      <line x1={m1[0]} y1={m1[1]} x2={m2[0]} y2={m2[1]} stroke={muted} strokeWidth="1.1" />
      {chev(l2[0] - 22, l2[1], "c1")}
      {chev(m2[0] - 22, m2[1], "c2")}
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={stroke} strokeWidth="1.8" />
      <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke={accent} strokeWidth="2" />
      <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={stroke} strokeWidth="1.5" />
      <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={stroke} strokeWidth="1.5" />
      {ticks(A, M, 1, stroke, "am")}
      {ticks(M, D, 1, stroke, "md")}
      <circle cx={M[0]} cy={M[1]} r="2.4" fill={stroke} />
      <text x={(A[0] + B[0]) / 2} y={A[1] - 8} fontSize="12" fill={stroke} textAnchor="middle">9 cm</text>
      <text x={(C[0] + D[0]) / 2} y={C[1] + 20} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={A[0] - 6} y={A[1] - 8} fontSize="13" fill={stroke}>A</text>
      <text x={B[0] - 2} y={B[1] - 8} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] - 6} y={C[1] + 17} fontSize="13" fill={stroke}>C</text>
      <text x={D[0] - 2} y={D[1] + 17} fontSize="13" fill={stroke}>D</text>
      <text x={M[0] + 9} y={M[1] + 5} fontSize="13" fill={stroke}>M</text>
      <text x={180} y={207} fontSize="11" fill={muted} textAnchor="middle">M は AD のまん中。下の辺 CD は？</text>
    </svg>
  );
}

/** 系列35 step7・step10 の共通の形：B・C・D が一直線（BC＝5、CD＝3 の比で描く）、同じ側に正三角形 ABC・ECD。 */
function twoEquilateral() {
  const T = mk(52, 178, 32);
  const a = 5;
  const b = 3;
  const s3 = Math.sqrt(3);
  const pa: Pt = [a / 2, (a * s3) / 2];
  const pe: Pt = [a + b / 2, (b * s3) / 2];
  const pd: Pt = [a + b, 0];
  // AD と BE の交点（数学座標）
  const den = (pa[0] - pd[0]) * (0 - pe[1]) - (pa[1] - pd[1]) * (0 - pe[0]);
  const t = ((pa[0] - 0) * (0 - pe[1]) - (pa[1] - 0) * (0 - pe[0])) / den;
  const pp: Pt = [pa[0] + t * (pd[0] - pa[0]), pa[1] + t * (pd[1] - pa[1])];
  return { A: T(pa), B: T([0, 0]), C: T([a, 0]), D: T(pd), E: T(pe), P: T(pp) };
}

/** 系列35 step7：正三角形 ABC・ECD。BE＝11 cm は問題文と同じ。AD は「?」。 */
export function Ms35TwoEquilateral() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const { A, B, C, D, E } = twoEquilateral();
  return (
    <svg
      viewBox="0 0 360 215"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="一直線の上に左から B、C、D。辺 BC の上に正三角形 ABC、辺 CD の上に小さい正三角形 ECD が同じ側にある。B と E を結ぶ線に 11 センチメートル、A と D を結ぶ線ははてなのまま"
    >
      <polygon points={tri(A, B, C)} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <polygon points={tri(E, C, D)} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={B[0]} y1={B[1]} x2={E[0]} y2={E[1]} stroke={stroke} strokeWidth="1.5" />
      <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={accent} strokeWidth="1.8" />
      <text x={B[0] + (E[0] - B[0]) * 0.4 + 4} y={B[1] + (E[1] - B[1]) * 0.4 + 20} fontSize="12" fill={stroke} textAnchor="middle">11 cm</text>
      <text x={A[0] + (D[0] - A[0]) * 0.3 + 10} y={A[1] + (D[1] - A[1]) * 0.3 - 8} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={A[0] - 4} y={A[1] - 8} fontSize="13" fill={stroke}>A</text>
      <text x={E[0] - 3} y={E[1] - 8} fontSize="13" fill={stroke}>E</text>
      <text x={B[0] - 12} y={B[1] + 14} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] - 4} y={C[1] + 16} fontSize="13" fill={stroke}>C</text>
      <text x={D[0] + 3} y={D[1] + 14} fontSize="13" fill={stroke}>D</text>
      <text x={180} y={207} fontSize="11" fill={muted} textAnchor="middle">正三角形が 2 つ。BE＝11 cm のとき、AD は？</text>
    </svg>
  );
}

/** 系列35 step10：step7 の形。AD と BE の交点 P。∠BPD に「?」（長さは書かない）。 */
export function Ms35Crossing() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const { A, B, C, D, E, P } = twoEquilateral();
  const arcP = angleArc(P, B, D, 16);
  const lP = arcLabel(P, arcP.midAngle, 28);
  return (
    <svg
      viewBox="0 0 360 215"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="一直線の上に左から B、C、D。同じ側に正三角形 ABC と正三角形 ECD。線分 AD と線分 BE が点 P で交わる。P で B と D をはさむ角に、はてなが書いてある"
    >
      <polygon points={tri(A, B, C)} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <polygon points={tri(E, C, D)} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={B[0]} y1={B[1]} x2={E[0]} y2={E[1]} stroke={accent} strokeWidth="1.6" />
      <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={accent} strokeWidth="1.6" />
      <path d={arcP.d} fill="none" stroke={accent} strokeWidth="1.4" />
      <text x={lP[0]} y={lP[1] + 5} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <circle cx={P[0]} cy={P[1]} r="2.4" fill={stroke} />
      <text x={P[0] - 4} y={P[1] - 9} fontSize="13" fill={stroke}>P</text>
      <text x={A[0] - 4} y={A[1] - 8} fontSize="13" fill={stroke}>A</text>
      <text x={E[0] - 3} y={E[1] - 8} fontSize="13" fill={stroke}>E</text>
      <text x={B[0] - 12} y={B[1] + 14} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] - 4} y={C[1] + 16} fontSize="13" fill={stroke}>C</text>
      <text x={D[0] + 3} y={D[1] + 14} fontSize="13" fill={stroke}>D</text>
      <text x={180} y={207} fontSize="11" fill={muted} textAnchor="middle">BC と CD の長さを変えても、∠BPD は変わる？</text>
    </svg>
  );
}

/** 系列35 step8：角の二等分線の作図。∠AOB＝58°、OP＝OQ（印 1 本）、PR＝QR（印 2 本）。∠POR は「?」。 */
export function Ms35Bisector() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const T = mk(40, 178, 26);
  const pol = (r: number, a: number): Pt => [r * Math.cos(a * DEG), r * Math.sin(a * DEG)];
  const O = T([0, 0]);
  const Aend = T(pol(11.5, 0)), Bend = T(pol(10.5, 58));
  const P = T(pol(4.5, 0)), Q = T(pol(4.5, 58));
  const R = T(pol(8.2, 29));
  const Rend = T(pol(10.4, 29));
  const u = 26;
  // O 中心・半径 4.5 の弧（OA から OB まで）
  const arcO = angleArc(O, Aend, Bend, 4.5 * u);
  // P・Q 中心で R を通る短い弧
  const rPR = Math.hypot(R[0] - P[0], R[1] - P[1]);
  const shortArc = (Cn: Pt, key: string) => {
    const t0 = Math.atan2(-(R[1] - Cn[1]), R[0] - Cn[0]);
    const p = (t: number): Pt => [Cn[0] + rPR * Math.cos(t), Cn[1] - rPR * Math.sin(t)];
    const [x1, y1] = p(t0 - 0.18);
    const [x2, y2] = p(t0 + 0.18);
    return <path key={key} d={`M ${x1} ${y1} A ${rPR} ${rPR} 0 0 0 ${x2} ${y2}`} fill="none" stroke={muted} strokeWidth="1.1" strokeDasharray="4 3" />;
  };
  const arcAOB = angleArc(O, Aend, Bend, 22);
  const arcPOR = angleArc(O, Aend, R, 52);
  const lAOB = arcLabel(O, arcAOB.midAngle + 14, 58);
  const lPOR = arcLabel(O, arcPOR.midAngle, 64);
  return (
    <svg
      viewBox="0 0 360 215"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 O から 2 本の半直線 OA と OB。角 AOB は 58 度。O を中心とする弧が OA と P、OB と Q で交わる。P と Q を中心とする同じ半径の弧が R で交わる。OP と OQ に同じ印、PR と QR に別の同じ印。半直線 OR が引いてあり、角 POR ははてなのまま"
    >
      <line x1={O[0]} y1={O[1]} x2={Aend[0]} y2={Aend[1]} stroke={stroke} strokeWidth="1.5" />
      <line x1={O[0]} y1={O[1]} x2={Bend[0]} y2={Bend[1]} stroke={stroke} strokeWidth="1.5" />
      <line x1={O[0]} y1={O[1]} x2={Rend[0]} y2={Rend[1]} stroke={accent} strokeWidth="1.6" />
      <path d={arcO.d} fill="none" stroke={muted} strokeWidth="1.1" strokeDasharray="4 3" />
      {shortArc(P, "ap")}
      {shortArc(Q, "aq")}
      <line x1={P[0]} y1={P[1]} x2={R[0]} y2={R[1]} stroke={stroke} strokeWidth="1.3" />
      <line x1={Q[0]} y1={Q[1]} x2={R[0]} y2={R[1]} stroke={stroke} strokeWidth="1.3" />
      {ticks(O, P, 1, stroke, "op")}
      {ticks(O, Q, 1, stroke, "oq")}
      {ticks(P, R, 2, stroke, "pr")}
      {ticks(Q, R, 2, stroke, "qr")}
      <path d={arcAOB.d} fill="none" stroke={stroke} strokeWidth="1.2" />
      <path d={arcPOR.d} fill="none" stroke={accent} strokeWidth="1.4" />
      <text x={lAOB[0]} y={lAOB[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">58°</text>
      <text x={lPOR[0] + 4} y={lPOR[1] + 5} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      {[O, P, Q, R].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="2.4" fill={stroke} />
      ))}
      <text x={O[0] - 12} y={O[1] + 14} fontSize="13" fill={stroke}>O</text>
      <text x={P[0] - 4} y={P[1] + 16} fontSize="13" fill={stroke}>P</text>
      <text x={Q[0] - 16} y={Q[1] - 2} fontSize="13" fill={stroke}>Q</text>
      <text x={R[0] + 6} y={R[1] - 6} fontSize="13" fill={stroke}>R</text>
      <text x={Aend[0] - 4} y={Aend[1] + 16} fontSize="13" fill={stroke}>A</text>
      <text x={Bend[0] + 6} y={Bend[1] + 4} fontSize="13" fill={stroke}>B</text>
      <text x={180} y={207} fontSize="11" fill={muted} textAnchor="middle">OP＝OQ、PR＝QR、∠AOB＝58°。∠POR は？</text>
    </svg>
  );
}

/** derivation・辞書「合同条件」：合同条件 ①②③ を、印のついた三角形 3 つで（数値なし）。 */
export function Ms35ThreeConditions() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const shape: Pt[] = [[1.6, 2.6], [0, 0], [3.8, 0]];
  const make = (ox: number) => {
    const T = mk(ox, 140, 24);
    return shape.map(T) as [Pt, Pt, Pt];
  };
  const [A1, B1, C1] = make(16);
  const [A2, B2, C2] = make(134);
  const [A3, B3, C3] = make(252);
  const arc = (V: Pt, X: Pt, Y: Pt, r: number) => <path d={angleArc(V, X, Y, r).d} fill="none" stroke={accent} strokeWidth="1.5" />;
  const arc2 = (V: Pt, X: Pt, Y: Pt, r: number) => (
    <g>
      <path d={angleArc(V, X, Y, r).d} fill="none" stroke={accent} strokeWidth="1.5" />
      <path d={angleArc(V, X, Y, r + 4).d} fill="none" stroke={accent} strokeWidth="1.5" />
    </g>
  );
  return (
    <svg
      viewBox="0 0 360 200"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="同じ形の三角形が 3 つ並ぶ。1 つ目は 3 本の辺すべてに印。2 つ目は 2 本の辺に印と、その 2 辺の間の角に印。3 つ目は 1 本の辺に印と、その辺の両端の 2 つの角に印。下に、それぞれ 1、2、3 の番号"
    >
      <polygon points={tri(A1, B1, C1)} fill={fill} stroke={stroke} strokeWidth="1.5" />
      {ticks(A1, B1, 1, accent, "1a")}
      {ticks(B1, C1, 2, accent, "1b")}
      {ticks(C1, A1, 3, accent, "1c")}
      <polygon points={tri(A2, B2, C2)} fill={fill} stroke={stroke} strokeWidth="1.5" />
      {ticks(A2, B2, 1, accent, "2a")}
      {ticks(B2, C2, 2, accent, "2b")}
      {arc(B2, C2, A2, 16)}
      <polygon points={tri(A3, B3, C3)} fill={fill} stroke={stroke} strokeWidth="1.5" />
      {ticks(B3, C3, 2, accent, "3b")}
      {arc(B3, C3, A3, 16)}
      {arc2(C3, A3, B3, 14)}
      <text x={62} y={168} fontSize="12" fill={stroke} textAnchor="middle">① 3 組の辺</text>
      <text x={180} y={168} fontSize="12" fill={stroke} textAnchor="middle">② 2 組の辺と</text>
      <text x={180} y={183} fontSize="12" fill={stroke} textAnchor="middle">その間の角</text>
      <text x={298} y={168} fontSize="12" fill={stroke} textAnchor="middle">③ 1 組の辺と</text>
      <text x={298} y={183} fontSize="12" fill={stroke} textAnchor="middle">その両端の角</text>
      <text x={180} y={24} fontSize="11" fill={muted} textAnchor="middle">どれか 1 つがそろえば、三角形は 1 つに決まる</text>
    </svg>
  );
}

/** derivation・辞書「仮定」「結論」「証明」：仮定 → 根拠 → 結論 の流れ（ことばだけ）。 */
export function Ms35ProofFlow() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 12%, transparent)";
  const box = (x: number, y: number, w: number, title: string, body: string, hi: boolean, key: string) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height={46} rx={8} fill={hi ? fill : "none"} stroke={hi ? accent : stroke} strokeWidth="1.4" />
      <text x={x + w / 2} y={y + 19} fontSize="12" fill={hi ? accent : stroke} textAnchor="middle" fontWeight="700">{title}</text>
      <text x={x + w / 2} y={y + 36} fontSize="10.5" fill={stroke} textAnchor="middle">{body}</text>
    </g>
  );
  const arrow = (x1: number, x2: number, y: number, label: string, key: string) => (
    <g key={key}>
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} stroke={muted} strokeWidth="1.3" />
      <polygon points={`${x2},${y} ${x2 - 7},${y - 4} ${x2 - 7},${y + 4}`} fill={muted} />
      <text x={(x1 + x2) / 2} y={y - 30} fontSize="9.5" fill={muted} textAnchor="middle">根拠</text>
      <text x={(x1 + x2) / 2} y={y + 34} fontSize="9.5" fill={muted} textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <svg
      viewBox="0 0 360 150"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="左から右へ 3 つの箱が矢印でつながる。左の箱は仮定、はじめからわかっていること。まん中の箱は 2 つの三角形が合同。右の箱は結論、言いたいこと。1 本目の矢印の根拠は合同条件、2 本目の矢印の根拠は合同な図形の性質"
    >
      {box(8, 52, 96, "仮定", "わかっていること", false, "b1")}
      {box(128, 52, 104, "△ ≡ △", "2 つの三角形が合同", true, "b2")}
      {box(256, 52, 96, "結論", "言いたいこと", false, "b3")}
      {arrow(104, 128, 75, "合同条件", "a1")}
      {arrow(232, 256, 75, "合同な図形の性質", "a2")}
      <text x={180} y={142} fontSize="11" fill={muted} textAnchor="middle">1 つ 1 つの矢印に、すでに正しいとわかった根拠をつける</text>
    </svg>
  );
}
