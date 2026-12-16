/**
 * 中学幾何 系列37「平行四辺形と特別な四角形」の図（背骨 docs/middle_geo_taikei1_design.md 系列37）。
 * マーカー：<<MS37_ANGLE>>（step1）・<<MS37_SIDES>>（step4）・<<MS37_TRAPEZOID>>（step5）・
 * <<MS37_BISECTORS>>（step10・derivation）。
 * <<MS37_PARTS>> は derivation と辞書「平行四辺形」「対辺」「対角」、<<MS37_FAMILY>> は derivation と
 * 辞書「長方形」「ひし形」「等脚台形」で使う（step には置かない）。
 * step に置く図には、問うている値（∠B・∠C・対角線の長さ）を書かない。座標は角度と長さから計算して置く。
 */

const STROKE = "var(--foreground)";
const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";

type Pt = [number, number];
const deg = (d: number) => (d * Math.PI) / 180;
/** 画面座標（y は下向き）で、角度 d（反時計回り・x 軸から）の方向へ長さ L 進んだ点。 */
const go = (p: Pt, d: number, L: number): Pt => [p[0] + L * Math.cos(deg(d)), p[1] - L * Math.sin(deg(d))];
const pts = (...ps: Pt[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

/** 頂点 V で、方向 d1 から d2（反時計回り）へ開く角の弧。 */
function arcPath(V: Pt, r: number, d1: number, d2: number) {
  const a = go(V, d1, r);
  const b = go(V, d2, r);
  const large = d2 - d1 > 180 ? 1 : 0;
  return `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} A ${r} ${r} 0 ${large} 0 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
}

/** 線分 PQ の中央に、向きのそろった矢じり（平行の印）を n 個。 */
function ParallelMark({ P, Q, n = 1 }: { P: Pt; Q: Pt; n?: number }) {
  const mx = (P[0] + Q[0]) / 2;
  const my = (P[1] + Q[1]) / 2;
  const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
  const ux = (Q[0] - P[0]) / L;
  const uy = (Q[1] - P[1]) / L;
  const out = [];
  for (let k = 0; k < n; k++) {
    const cx = mx + ux * (k * 7 - (n - 1) * 3.5);
    const cy = my + uy * (k * 7 - (n - 1) * 3.5);
    const tip: Pt = [cx + ux * 5, cy + uy * 5];
    const b1: Pt = [cx - ux * 3 - uy * 5, cy - uy * 3 + ux * 5];
    const b2: Pt = [cx - ux * 3 + uy * 5, cy - uy * 3 - ux * 5];
    out.push(<polyline key={k} points={pts(b1, tip, b2)} fill="none" stroke={STROKE} strokeWidth="1.3" />);
  }
  return <g>{out}</g>;
}

/** 線分 PQ の中央に、等しい長さの印（短い横棒）を n 本。 */
function TickMark({ P, Q, n = 1 }: { P: Pt; Q: Pt; n?: number }) {
  const mx = (P[0] + Q[0]) / 2;
  const my = (P[1] + Q[1]) / 2;
  const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
  const ux = (Q[0] - P[0]) / L;
  const uy = (Q[1] - P[1]) / L;
  const out = [];
  for (let k = 0; k < n; k++) {
    const cx = mx + ux * (k * 5 - (n - 1) * 2.5);
    const cy = my + uy * (k * 5 - (n - 1) * 2.5);
    out.push(
      <line key={k} x1={cx - uy * 6} y1={cy + ux * 6} x2={cx + uy * 6} y2={cy - ux * 6} stroke={ACCENT} strokeWidth="1.5" />,
    );
  }
  return <g>{out}</g>;
}

function Label({ p, t, dx = 0, dy = 0, color = STROKE, size = 14, bold = true }: { p: Pt; t: string; dx?: number; dy?: number; color?: string; size?: number; bold?: boolean }) {
  return (
    <text x={p[0] + dx} y={p[1] + dy} fontSize={size} fill={color} textAnchor="middle" fontWeight={bold ? 700 : 400}>
      {t}
    </text>
  );
}

/** 系列37 step1：平行四辺形 ABCD（∠B＝62° で作図）。∠A に 118°、∠B は「?」。 */
export function Ms37Angle() {
  const B: Pt = [70, 175];
  const C: Pt = go(B, 0, 220);
  const A: Pt = go(B, 62, 115);
  const D: Pt = go(A, 0, 220);
  return (
    <svg viewBox="0 0 360 230" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="平行四辺形 ABCD。辺 AD と辺 BC に平行の印。角 A に 118 度と書いてあり、角 B ははてなのまま">
      <polygon points={pts(A, B, C, D)} fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
      <ParallelMark P={A} Q={D} />
      <ParallelMark P={B} Q={C} />
      <ParallelMark P={B} Q={A} n={2} />
      <ParallelMark P={C} Q={D} n={2} />
      <path d={arcPath(A, 22, 0 + 180 + 62, 360)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(B, 24, 0, 62)} fill="none" stroke={ACCENT} strokeWidth="1.5" />
      <Label p={A} t="A" dx={-8} dy={-8} />
      <Label p={B} t="B" dx={-10} dy={14} />
      <Label p={C} t="C" dx={10} dy={14} />
      <Label p={D} t="D" dx={10} dy={-6} />
      <Label p={A} t="118°" dx={30} dy={30} size={13} bold={false} />
      <Label p={B} t="?" dx={40} dy={-8} color={ACCENT} size={16} />
      <text x={180} y={220} fontSize="11" fill={MUTED} textAnchor="middle">AD∥BC、AB∥DC、∠A＝118°。∠B は？</text>
    </svg>
  );
}

/** 系列37 step4：四角形 ABCD（AB＝CD＝6、AD＝BC＝9、∠A＝70°）。平行の印はつけない。∠B は「?」。 */
export function Ms37Sides() {
  const u = 22;
  const B: Pt = [95, 175];
  const C: Pt = go(B, 0, 9 * u);
  const A: Pt = go(B, 110, 6 * u);
  const D: Pt = go(A, 0, 9 * u);
  return (
    <svg viewBox="0 0 360 230" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="四角形 ABCD。平行の印はない。辺 AB と辺 CD に同じ印で 6 センチメートル、辺 AD と辺 BC に同じ印で 9 センチメートル。角 A は 70 度、角 B ははてなのまま">
      <polygon points={pts(A, B, C, D)} fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
      <TickMark P={A} Q={B} />
      <TickMark P={C} Q={D} />
      <TickMark P={A} Q={D} n={2} />
      <TickMark P={B} Q={C} n={2} />
      <path d={arcPath(A, 22, 290, 360)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(B, 22, 0, 110)} fill="none" stroke={ACCENT} strokeWidth="1.5" />
      <Label p={A} t="A" dx={-8} dy={-8} />
      <Label p={B} t="B" dx={-8} dy={16} />
      <Label p={C} t="C" dx={10} dy={14} />
      <Label p={D} t="D" dx={10} dy={-6} />
      <Label p={A} t="70°" dx={26} dy={30} size={13} bold={false} />
      <Label p={B} t="?" dx={14} dy={-26} color={ACCENT} size={16} />
      <Label p={[(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]} t="6 cm" dx={-26} dy={4} size={12} bold={false} />
      <Label p={[(B[0] + C[0]) / 2, B[1]]} t="9 cm" dy={20} size={12} bold={false} />
      <text x={180} y={222} fontSize="11" fill={MUTED} textAnchor="middle">AB＝CD＝6 cm、AD＝BC＝9 cm、∠A＝70°。∠B は？</text>
    </svg>
  );
}

/** 系列37 step5：AD∥BC、AB＝DC、∠B＝73° で、平行四辺形でない四角形（等脚台形）。∠C は「?」。 */
export function Ms37Trapezoid() {
  const u = 22;
  const B: Pt = [60, 170];
  const C: Pt = go(B, 0, 11 * u);
  const A: Pt = go(B, 73, 5 * u);
  const D: Pt = go(C, 107, 5 * u);
  return (
    <svg viewBox="0 0 360 225" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="四角形 ABCD。辺 AD と辺 BC に平行の印、辺 AB と辺 DC に等しい長さの印。平行四辺形ではない形。角 B は 73 度、角 C ははてなのまま">
      <polygon points={pts(A, B, C, D)} fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
      <ParallelMark P={A} Q={D} />
      <ParallelMark P={B} Q={C} />
      <TickMark P={A} Q={B} />
      <TickMark P={D} Q={C} />
      <path d={arcPath(B, 22, 0, 73)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(C, 22, 107, 180)} fill="none" stroke={ACCENT} strokeWidth="1.5" />
      <Label p={A} t="A" dx={-8} dy={-8} />
      <Label p={B} t="B" dx={-10} dy={14} />
      <Label p={C} t="C" dx={10} dy={14} />
      <Label p={D} t="D" dx={8} dy={-8} />
      <Label p={B} t="73°" dx={42} dy={-8} size={13} bold={false} />
      <Label p={C} t="?" dx={-38} dy={-8} color={ACCENT} size={16} />
      <text x={180} y={212} fontSize="11" fill={MUTED} textAnchor="middle">AD∥BC、AB＝DC、∠B＝73°。平行四辺形でないとき ∠C は？</text>
    </svg>
  );
}

/** 2 直線 P + s·u と Q + t·v の交点。 */
function meet(P: Pt, u: Pt, Q: Pt, v: Pt): Pt {
  const det = u[0] * -v[1] - u[1] * -v[0];
  const s = ((Q[0] - P[0]) * -v[1] - (Q[1] - P[1]) * -v[0]) / det;
  return [P[0] + s * u[0], P[1] + s * u[1]];
}
/** 頂点 V で、V→P と V→Q の角を二等分する向き。 */
function bisDir(V: Pt, P: Pt, Q: Pt): Pt {
  const a = Math.hypot(P[0] - V[0], P[1] - V[1]);
  const b = Math.hypot(Q[0] - V[0], Q[1] - V[1]);
  return [(P[0] - V[0]) / a + (Q[0] - V[0]) / b, (P[1] - V[1]) / a + (Q[1] - V[1]) / b];
}

/** 系列37 step10：平行四辺形 ABCD（AB＝6、BC＝10、∠B＝60° で作図）と 4 本の角の二等分線。囲まれた長方形の対角線は「?」。 */
export function Ms37Bisectors() {
  const u = 22;
  const B: Pt = [40, 185];
  const C: Pt = go(B, 0, 10 * u);
  const A: Pt = go(B, 60, 6 * u);
  const D: Pt = go(A, 0, 10 * u);
  const bA = bisDir(A, B, D);
  const bB = bisDir(B, A, C);
  const bC = bisDir(C, B, D);
  const bD = bisDir(D, C, A);
  const P = meet(A, bA, B, bB);
  const Q = meet(B, bB, C, bC);
  const R = meet(C, bC, D, bD);
  const S = meet(D, bD, A, bA);
  return (
    <svg viewBox="0 0 360 230" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="平行四辺形 ABCD。辺 AB は 6 センチメートル、辺 BC は 10 センチメートル。4 つの角から二等分線がのび、内側に長方形 PQRS ができている。長方形の対角線 PR の長さははてなのまま">
      <polygon points={pts(A, B, C, D)} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <polyline points={pts(A, S)} stroke={MUTED} strokeWidth="1.1" />
      <polyline points={pts(B, Q)} stroke={MUTED} strokeWidth="1.1" />
      <polyline points={pts(C, Q)} stroke={MUTED} strokeWidth="1.1" />
      <polyline points={pts(D, S)} stroke={MUTED} strokeWidth="1.1" />
      <polygon points={pts(P, Q, R, S)} fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
      <line x1={P[0]} y1={P[1]} x2={R[0]} y2={R[1]} stroke={ACCENT} strokeWidth="1.6" strokeDasharray="5 3" />
      <Label p={A} t="A" dx={-8} dy={-8} />
      <Label p={B} t="B" dx={-10} dy={14} />
      <Label p={C} t="C" dx={10} dy={14} />
      <Label p={D} t="D" dx={10} dy={-6} />
      <Label p={P} t="P" dx={-12} dy={4} size={12} />
      <Label p={Q} t="Q" dy={16} size={12} />
      <Label p={R} t="R" dx={12} dy={4} size={12} />
      <Label p={S} t="S" dy={-7} size={12} />
      <Label p={[(P[0] + R[0]) / 2, (P[1] + R[1]) / 2]} t="?" dy={-6} color={ACCENT} size={15} />
      <Label p={[(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]} t="6 cm" dx={-24} size={12} bold={false} />
      <Label p={[(B[0] + C[0]) / 2, B[1]]} t="10 cm" dy={18} size={12} bold={false} />
      <text x={180} y={226} fontSize="11" fill={MUTED} textAnchor="middle">∠B が何度でも、PR の長さは同じ？</text>
    </svg>
  );
}

/** derivation・辞書：平行四辺形の対辺（色で 2 組）と対角（弧で 2 組）。数値は書かない。 */
export function Ms37Parts() {
  const B: Pt = [70, 160];
  const C: Pt = go(B, 0, 200);
  const A: Pt = go(B, 60, 110);
  const D: Pt = go(A, 0, 200);
  const blue = STROKE;
  return (
    <svg viewBox="0 0 360 215" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="平行四辺形 ABCD。向かい合う辺 AB と DC が同じ色、AD と BC が別の同じ色。向かい合う角 A と C に同じ印、B と D に別の同じ印">
      <polygon points={pts(A, B, C, D)} fill={FILL} stroke="none" />
      <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={ACCENT} strokeWidth="2.4" />
      <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={ACCENT} strokeWidth="2.4" />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={blue} strokeWidth="2.4" strokeDasharray="7 3" />
      <line x1={D[0]} y1={D[1]} x2={C[0]} y2={C[1]} stroke={blue} strokeWidth="2.4" strokeDasharray="7 3" />
      <path d={arcPath(A, 18, 240, 360)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(C, 18, 60, 180)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(B, 18, 0, 60)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(B, 23, 0, 60)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(D, 18, 180, 240)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d={arcPath(D, 23, 180, 240)} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <Label p={A} t="A" dx={-8} dy={-8} />
      <Label p={B} t="B" dx={-10} dy={14} />
      <Label p={C} t="C" dx={10} dy={14} />
      <Label p={D} t="D" dx={10} dy={-6} />
      <text x={180} y={190} fontSize="11" fill={MUTED} textAnchor="middle">同じ線の 2 辺が対辺、同じ弧の 2 角が対角</text>
      <text x={180} y={206} fontSize="11" fill={MUTED} textAnchor="middle">定義は「2 組の対辺がそれぞれ平行」だけ</text>
    </svg>
  );
}

/** derivation・辞書：四角形の家系図。台形の中に平行四辺形と等脚台形、その重なりが長方形、平行四辺形の中のひし形と長方形の重なりが正方形。 */
export function Ms37Family() {
  return (
    <svg viewBox="0 0 400 250" className="w-full h-auto" style={{ maxWidth: 400 }} role="img"
      aria-label="四角形の家系図。大きな枠が台形。その中に、平行四辺形の楕円と等脚台形の楕円が重なっている。2 つの重なりが長方形。平行四辺形の中にひし形の円があり、ひし形が長方形の部分と重なるところが正方形">
      <rect x={10} y={10} width={380} height={210} rx={14} fill="none" stroke={STROKE} strokeWidth="1.3" />
      <text x={26} y={32} fontSize="13" fill={STROKE} fontWeight="700">台形（1 組の対辺が平行）</text>
      <ellipse cx={160} cy={128} rx={125} ry={78} fill="color-mix(in oklch, var(--accent) 10%, transparent)" stroke={ACCENT} strokeWidth="1.6" />
      <ellipse cx={285} cy={128} rx={85} ry={70} fill="none" stroke={MUTED} strokeWidth="1.6" strokeDasharray="6 3" />
      <circle cx={195} cy={128} r={42} fill="none" stroke={STROKE} strokeWidth="1.4" />
      <text x={80} y={110} fontSize="13" fill={ACCENT} fontWeight="700" textAnchor="middle">平行四辺形</text>
      <text x={330} y={110} fontSize="12" fill={MUTED} fontWeight="700" textAnchor="middle">等脚台形</text>
      <text x={262} y={133} fontSize="11" fill={STROKE} fontWeight="700" textAnchor="middle">長方形</text>
      <text x={174} y={133} fontSize="11" fill={STROKE} fontWeight="700" textAnchor="middle">ひし形</text>
      <text x={219} y={132} fontSize="10" fill={STROKE} fontWeight="700" textAnchor="middle">正方形</text>
      <text x={200} y={240} fontSize="11" fill={MUTED} textAnchor="middle">長方形＝平行四辺形と等脚台形の重なり、正方形＝長方形とひし形の重なり</text>
    </svg>
  );
}
