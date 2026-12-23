/**
 * 中学幾何 系列46「三平方の定理と平面図形」の図（背骨 docs/middle_geo_taikei2_design.md 系列46）。
 * マーカー：<<MS46_EQUILATERAL>>（step1）・<<MS46_CHORD>>（step4）・<<MS46_HEIGHT>>（step10）。
 *           <<MS46_SPECIAL>>（derivation・辞書「特別な直角三角形」）・<<MS46_COORD>>（derivation・辞書「2点間の距離」）・
 *           <<MS46_COMMON_TANGENT>>（derivation だけ）。
 * step に置く図には、問うている値（高さ AH・弦 AB・高さ AH）を書かない。
 * 座標は条件から計算して置く（SVG では y を反転）：
 *   EQUILATERAL＝1 辺 6 を 1 単位 30 px。B(0,0)・C(6,0)・A(3, 3√3)。H は BC の中点。
 *   CHORD＝半径 13・中心からの距離 5 を 1 単位 7 px。H は O の真下 5、A・B は H から左右に 12。
 *   HEIGHT＝B(0,0)・C(21,0)・A(6,8) を 1 単位 12 px（AB＝10・AC＝17 は scratchpad/geo/check46.py で検算）。
 *   COMMON_TANGENT＝半径 7・2、中心間 13 を 1 単位 13 px。接点は中心から偏角 θ＝arccos(5/13) の向き。
 */

const STROKE = "var(--foreground)";
const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 12%, transparent)";

type Pt = [number, number];

function unitVec(a: Pt, b: Pt): Pt {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
}

/** 頂点 v に、v→p1 と v→p2 が直角であることを示す小さな正方形。 */
function RightMark({ v, p1, p2, s = 10 }: { v: Pt; p1: Pt; p2: Pt; s?: number }) {
  const a = unitVec(v, p1);
  const b = unitVec(v, p2);
  const q1: Pt = [v[0] + a[0] * s, v[1] + a[1] * s];
  const q2: Pt = [v[0] + (a[0] + b[0]) * s, v[1] + (a[1] + b[1]) * s];
  const q3: Pt = [v[0] + b[0] * s, v[1] + b[1] * s];
  return <polyline points={`${q1[0]},${q1[1]} ${q2[0]},${q2[1]} ${q3[0]},${q3[1]}`} fill="none" stroke={STROKE} strokeWidth="1.1" />;
}

/** 線分 a-b の中点から、法線方向に d だけずらした位置に文字を置く。 */
function EdgeLabel({ a, b, d, text, color = STROKE, bold = false, size = 13 }: { a: Pt; b: Pt; d: number; text: string; color?: string; bold?: boolean; size?: number }) {
  const u = unitVec(a, b);
  const n: Pt = [-u[1], u[0]];
  const x = (a[0] + b[0]) / 2 + n[0] * d;
  const y = (a[1] + b[1]) / 2 + n[1] * d + size * 0.35;
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor="middle" fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

function Dot({ p, label, dx = 0, dy = -8, color = STROKE }: { p: Pt; label: string; dx?: number; dy?: number; color?: string }) {
  return (
    <g>
      <circle cx={p[0]} cy={p[1]} r="2.6" fill={color} />
      <text x={p[0] + dx} y={p[1] + dy} fontSize="13" fill={color} textAnchor="middle" fontStyle="italic">
        {label}
      </text>
    </g>
  );
}

/** 系列46 step1：1 辺 6 cm の正三角形と垂線 AH。高さは「?」。 */
export function Ms46Equilateral() {
  const u = 30;
  const ox = 90;
  const oy = 210;
  const P = (x: number, y: number): Pt => [ox + u * x, oy - u * y];
  const B = P(0, 0);
  const C = P(6, 0);
  const A = P(3, 3 * Math.sqrt(3));
  const H = P(3, 0);
  return (
    <svg
      viewBox="0 0 360 284"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="1 辺 6 センチメートルの正三角形 ABC。頂点 A から辺 BC に垂線 AH がひいてあり、H で直角。高さ AH ははてなのまま"
    >
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill={FILL} stroke={STROKE} strokeWidth="1.6" />
      <line x1={A[0]} y1={A[1]} x2={H[0]} y2={H[1]} stroke={ACCENT} strokeWidth="1.8" strokeDasharray="6 4" />
      <RightMark v={H} p1={C} p2={A} />
      <Dot p={A} label="A" dy={-9} />
      <Dot p={B} label="B" dx={-10} dy={6} />
      <Dot p={C} label="C" dx={10} dy={6} />
      <Dot p={H} label="H" dy={20} />
      <EdgeLabel a={B} b={A} d={-16} text="6 cm" />
      <EdgeLabel a={A} b={C} d={-16} text="6 cm" />
      <line x1={B[0]} y1={oy + 28} x2={C[0]} y2={oy + 28} stroke={MUTED} strokeWidth="1" />
      <line x1={B[0]} y1={oy + 24} x2={B[0]} y2={oy + 32} stroke={MUTED} strokeWidth="1" />
      <line x1={C[0]} y1={oy + 24} x2={C[0]} y2={oy + 32} stroke={MUTED} strokeWidth="1" />
      <text x={H[0]} y={oy + 44} fontSize="13" fill={STROKE} textAnchor="middle">6 cm</text>
      <text x={A[0] + 14} y={(A[1] + H[1]) / 2 + 5} fontSize="16" fill={ACCENT} fontWeight="700">?</text>
      <text x={180} y={276} fontSize="11" fill={MUTED} textAnchor="middle">1 辺 6 cm の正三角形。高さ AH は何 cm？</text>
    </svg>
  );
}

/** 系列46 step4：半径 13 cm の円と、中心から 5 cm の弦 AB。弦の長さは「?」。 */
export function Ms46Chord() {
  const u = 7;
  const O: Pt = [180, 112];
  const r = 13 * u;
  const H: Pt = [O[0], O[1] + 5 * u];
  const A: Pt = [O[0] - 12 * u, H[1]];
  const B: Pt = [O[0] + 12 * u, H[1]];
  const RAD: Pt = [O[0] + r * Math.cos((140 * Math.PI) / 180), O[1] - r * Math.sin((140 * Math.PI) / 180)];
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="中心 O の円。弦 AB があり、O から AB に垂線 OH がひいてある。OH は 5 センチメートル、円の半径は 13 センチメートル。弦 AB の長さははてなのまま"
    >
      <circle cx={O[0]} cy={O[1]} r={r} fill="none" stroke={STROKE} strokeWidth="1.5" />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={STROKE} strokeWidth="1.8" />
      {/* 半径は OA の向きでなく、左上の別の向きに書く（OA を結ぶのは学習者の仕事） */}
      <line x1={O[0]} y1={O[1]} x2={RAD[0]} y2={RAD[1]} stroke={STROKE} strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1={O[0]} y1={O[1]} x2={H[0]} y2={H[1]} stroke={ACCENT} strokeWidth="1.6" strokeDasharray="5 3" />
      <RightMark v={H} p1={B} p2={O} s={8} />
      <Dot p={O} label="O" dy={-8} />
      <Dot p={A} label="A" dx={-10} dy={4} />
      <Dot p={B} label="B" dx={10} dy={4} />
      <Dot p={H} label="H" dx={8} dy={17} />
      <EdgeLabel a={RAD} b={O} d={14} text="13 cm" />
      <text x={O[0] + 6} y={(O[1] + H[1]) / 2 + 5} fontSize="13" fill={ACCENT}>5 cm</text>
      <text x={(A[0] + B[0]) / 2 - 40} y={H[1] + 22} fontSize="15" fill={ACCENT} textAnchor="middle" fontWeight="700">AB = ?</text>
      <text x={180} y={242} fontSize="11" fill={MUTED} textAnchor="middle">半径 13 cm、中心から弦までの距離 OH = 5 cm。弦 AB は？</text>
    </svg>
  );
}

/** 系列46 step10：3 辺 10・17・21 cm の三角形と高さ AH。H の位置と高さは「?」。 */
export function Ms46Height() {
  const u = 12;
  const ox = 46;
  const oy = 170;
  const P = (x: number, y: number): Pt => [ox + u * x, oy - u * y];
  const B = P(0, 0);
  const C = P(21, 0);
  const A = P(6, 8);
  const H = P(6, 0);
  return (
    <svg
      viewBox="0 0 360 240"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形 ABC。AB は 10 センチメートル、CA は 17 センチメートル、BC は 21 センチメートル。頂点 A から BC に垂線 AH がひいてあり、H で直角。高さ AH ははてなのまま"
    >
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill={FILL} stroke={STROKE} strokeWidth="1.6" />
      <line x1={A[0]} y1={A[1]} x2={H[0]} y2={H[1]} stroke={ACCENT} strokeWidth="1.8" strokeDasharray="6 4" />
      <RightMark v={H} p1={C} p2={A} />
      <Dot p={A} label="A" dy={-9} />
      <Dot p={B} label="B" dx={-10} dy={6} />
      <Dot p={C} label="C" dx={10} dy={6} />
      <Dot p={H} label="H" dy={20} />
      <EdgeLabel a={B} b={A} d={-18} text="10 cm" />
      <EdgeLabel a={A} b={C} d={-16} text="17 cm" />
      <text x={(H[0] + C[0]) / 2} y={oy + 36} fontSize="13" fill={STROKE} textAnchor="middle">21 cm</text>
      <line x1={B[0]} y1={oy + 26} x2={C[0]} y2={oy + 26} stroke={MUTED} strokeWidth="0.9" />
      <text x={A[0] + 8} y={(A[1] + H[1]) / 2 + 5} fontSize="16" fill={ACCENT} fontWeight="700">?</text>
      <text x={180} y={oy + 60} fontSize="11" fill={MUTED} textAnchor="middle">AB = 10 cm、CA = 17 cm、BC = 21 cm。高さ AH は？</text>
    </svg>
  );
}

/** derivation・辞書「特別な直角三角形」：30°・60°・90° と 45°・45°・90° の辺の比。 */
export function Ms46Special() {
  const u = 60;
  // 左：30-60-90（直角を右下に。底辺 √3、高さ 1、斜辺 2）
  const L0: Pt = [24, 170];
  const Lr: Pt = [L0[0] + u * Math.sqrt(3), 170];
  const Lt: Pt = [Lr[0], 170 - u];
  // 右：45-45-90（直角を左下に。2 辺 1、斜辺 √2）
  const v = 84;
  const R0: Pt = [226, 170];
  const Rr: Pt = [R0[0] + v, 170];
  const Rt: Pt = [R0[0], 170 - v];
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="2 つの直角三角形。左は角が 30 度、60 度、90 度で、辺の比は 1 対 2 対ルート 3。右は角が 45 度、45 度、90 度で、辺の比は 1 対 1 対ルート 2"
    >
      <polygon points={`${L0[0]},${L0[1]} ${Lr[0]},${Lr[1]} ${Lt[0]},${Lt[1]}`} fill={FILL} stroke={STROKE} strokeWidth="1.5" />
      <RightMark v={Lr} p1={L0} p2={Lt} s={9} />
      <text x={L0[0] + 40} y={L0[1] - 6} fontSize="11" fill={MUTED}>30°</text>
      <text x={Lt[0] - 22} y={Lt[1] + 22} fontSize="11" fill={MUTED}>60°</text>
      <EdgeLabel a={L0} b={Lr} d={16} text="√3" color={ACCENT} bold />
      <EdgeLabel a={Lr} b={Lt} d={12} text="1" color={ACCENT} bold />
      <EdgeLabel a={Lt} b={L0} d={14} text="2" color={ACCENT} bold />
      <polygon points={`${R0[0]},${R0[1]} ${Rr[0]},${Rr[1]} ${Rt[0]},${Rt[1]}`} fill={FILL} stroke={STROKE} strokeWidth="1.5" />
      <RightMark v={R0} p1={Rr} p2={Rt} s={9} />
      <text x={Rr[0] - 30} y={Rr[1] - 6} fontSize="11" fill={MUTED}>45°</text>
      <text x={Rt[0] + 5} y={Rt[1] + 28} fontSize="11" fill={MUTED}>45°</text>
      <EdgeLabel a={Rr} b={R0} d={-16} text="1" color={ACCENT} bold />
      <EdgeLabel a={R0} b={Rt} d={-12} text="1" color={ACCENT} bold />
      <EdgeLabel a={Rt} b={Rr} d={-14} text="√2" color={ACCENT} bold />
      <text x={100} y={30} fontSize="11" fill={MUTED} textAnchor="middle">正三角形の半分</text>
      <text x={268} y={30} fontSize="11" fill={MUTED} textAnchor="middle">正方形の半分</text>
      <text x={180} y={212} fontSize="11" fill={MUTED} textAnchor="middle">角が決まれば、大きさによらず辺の比が決まる</text>
    </svg>
  );
}

/** derivation・辞書「2点間の距離」：P(1, 1) と Q(4, 5)。軸に平行な 2 辺 3 と 4 で直角三角形。 */
export function Ms46Coord() {
  const u = 30;
  const ox = 70;
  const oy = 200;
  const X = (x: number) => ox + u * x;
  const Y = (y: number) => oy - u * y;
  const P: Pt = [X(1), Y(1)];
  const Q: Pt = [X(4), Y(5)];
  const R: Pt = [X(4), Y(1)];
  return (
    <svg
      viewBox="0 0 300 240"
      className="w-full h-auto"
      style={{ maxWidth: 300 }}
      role="img"
      aria-label="座標平面に 2 点 P 1 コンマ 1 と Q 4 コンマ 5。P から右へ 3、そこから上へ 4 の直角三角形をかき足すと、PQ が斜辺になる"
    >
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <g key={k}>
          <line x1={X(k)} y1={Y(0)} x2={X(k)} y2={Y(6)} stroke={MUTED} strokeWidth="0.4" />
          <line x1={X(0)} y1={Y(k)} x2={X(6)} y2={Y(k)} stroke={MUTED} strokeWidth="0.4" />
        </g>
      ))}
      <line x1={X(0)} y1={Y(0)} x2={X(6.4)} y2={Y(0)} stroke={STROKE} strokeWidth="1.2" />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(6.4)} stroke={STROKE} strokeWidth="1.2" />
      <text x={X(6.4) + 4} y={Y(0) + 4} fontSize="12" fill={STROKE} fontStyle="italic">x</text>
      <text x={X(0) - 4} y={Y(6.4) - 4} fontSize="12" fill={STROKE} fontStyle="italic">y</text>
      <text x={X(0) - 10} y={Y(0) + 14} fontSize="11" fill={STROKE}>O</text>
      <polygon points={`${P[0]},${P[1]} ${R[0]},${R[1]} ${Q[0]},${Q[1]}`} fill={FILL} stroke="none" />
      <line x1={P[0]} y1={P[1]} x2={R[0]} y2={R[1]} stroke={STROKE} strokeWidth="1.3" strokeDasharray="5 3" />
      <line x1={R[0]} y1={R[1]} x2={Q[0]} y2={Q[1]} stroke={STROKE} strokeWidth="1.3" strokeDasharray="5 3" />
      <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={ACCENT} strokeWidth="2" />
      <RightMark v={R} p1={P} p2={Q} s={8} />
      <Dot p={P} label="P(1, 1)" dx={-22} dy={-8} />
      <Dot p={Q} label="Q(4, 5)" dx={0} dy={-9} />
      <text x={(P[0] + R[0]) / 2} y={R[1] + 16} fontSize="12" fill={STROKE} textAnchor="middle">4 − 1 = 3</text>
      <text x={R[0] + 6} y={(R[1] + Q[1]) / 2 + 4} fontSize="12" fill={STROKE}>5 − 1 = 4</text>
      <text x={150} y={232} fontSize="11" fill={MUTED} textAnchor="middle">座標の差が、直角をはさむ 2 辺になる</text>
    </svg>
  );
}

/** derivation：半径 7・2、中心間 13 の 2 円の共通外接線。O′ から OA に垂線 O′H。接点間は「?」。 */
export function Ms46CommonTangent() {
  const u = 13;
  const O: Pt = [110, 150];
  const O2: Pt = [O[0] + 13 * u, O[1]];
  const r1 = 7 * u;
  const r2 = 2 * u;
  const th = Math.acos(5 / 13);
  const dir: Pt = [Math.cos(th), -Math.sin(th)];
  const A: Pt = [O[0] + r1 * dir[0], O[1] + r1 * dir[1]];
  const B: Pt = [O2[0] + r2 * dir[0], O2[1] + r2 * dir[1]];
  const H: Pt = [O[0] + (r1 - r2) * dir[0], O[1] + (r1 - r2) * dir[1]];
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="中心 O で半径 7 の円と、中心 O ダッシュで半径 2 の円。中心間は 13。2 つの円の上側に共通の接線があり、接点は A と B。O ダッシュから半径 OA に垂線 O ダッシュ H がひいてあり、四角形 H A B O ダッシュは長方形、三角形 O H O ダッシュは直角三角形。AB ははてなのまま"
    >
      <circle cx={O[0]} cy={O[1]} r={r1} fill="none" stroke={STROKE} strokeWidth="1.4" />
      <circle cx={O2[0]} cy={O2[1]} r={r2} fill="none" stroke={STROKE} strokeWidth="1.4" />
      <polygon points={`${O[0]},${O[1]} ${H[0]},${H[1]} ${O2[0]},${O2[1]}`} fill={FILL} stroke="none" />
      <line x1={A[0] - 40 * Math.sin(th)} y1={A[1] - 40 * Math.cos(th)} x2={B[0] + 30 * Math.sin(th)} y2={B[1] + 30 * Math.cos(th)} stroke={STROKE} strokeWidth="1.5" />
      <line x1={O[0]} y1={O[1]} x2={A[0]} y2={A[1]} stroke={STROKE} strokeWidth="1.2" />
      <line x1={O2[0]} y1={O2[1]} x2={B[0]} y2={B[1]} stroke={STROKE} strokeWidth="1.2" />
      <line x1={O[0]} y1={O[1]} x2={O2[0]} y2={O2[1]} stroke={STROKE} strokeWidth="1.2" />
      <line x1={O2[0]} y1={O2[1]} x2={H[0]} y2={H[1]} stroke={ACCENT} strokeWidth="1.6" strokeDasharray="5 3" />
      <RightMark v={A} p1={O} p2={B} s={8} />
      <RightMark v={B} p1={O2} p2={A} s={7} />
      <RightMark v={H} p1={O} p2={O2} s={8} />
      <Dot p={O} label="O" dx={-4} dy={16} />
      <Dot p={O2} label="O′" dx={6} dy={18} />
      <Dot p={A} label="A" dx={-6} dy={-9} />
      <Dot p={B} label="B" dx={4} dy={-9} />
      <Dot p={H} label="H" dx={-12} dy={4} />
      <text x={(O[0] + H[0]) / 2 - 14} y={(O[1] + H[1]) / 2 + 4} fontSize="12" fill={STROKE} textAnchor="middle">5</text>
      <text x={(H[0] + A[0]) / 2 - 12} y={(H[1] + A[1]) / 2 + 4} fontSize="12" fill={STROKE} textAnchor="middle">2</text>
      <text x={O2[0] + 12} y={(O2[1] + B[1]) / 2 + 4} fontSize="12" fill={STROKE}>2</text>
      <text x={O[0] + 130} y={O[1] + 18} fontSize="12" fill={STROKE} textAnchor="middle">13</text>
      <EdgeLabel a={A} b={B} d={-14} text="?" color={ACCENT} bold size={16} />
      <text x={180} y={252} fontSize="11" fill={MUTED} textAnchor="middle">O′ から垂線を 1 本——長方形と直角三角形に分かれる</text>
    </svg>
  );
}
