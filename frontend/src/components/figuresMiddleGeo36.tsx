/**
 * 中学幾何 系列36「二等辺三角形と直角三角形」の図（背骨 docs/middle_geo_taikei1_design.md 系列36）。
 * マーカー：<<MS36_APEX>>（step1）・<<MS36_TWO_ANGLES>>（step4）・<<MS36_PERP_PAIR>>（step7・derivation・辞書「斜辺」）・
 *           <<MS36_GOLDEN>>（step10・derivation）。<<MS36_BISECTOR>> は derivation と辞書「二等辺三角形」。
 * step に置く図には、問うている値（底角・AC・BQ・∠A）を書かない。
 * 座標は条件から計算して置く：
 *   APEX＝頂角 46°・等辺 160 の二等辺三角形。TWO_ANGLES＝∠A 70°・∠B 55°・AB 9（16 px/cm）、BC＝9·sin70°/sin55°。
 *   PERP_PAIR＝ℓ を横に置き M 原点、A(−3, 6)・B(3, −6)（15 px/cm）→ AP＝6・MP＝3・BQ＝6・MQ＝3。
 *   GOLDEN＝頂角 36°・等辺 190、D は AC 上で AD＝BC（＝等辺 × 0.618…）。AD＝DB＝BC は数値で確認済み。
 */

const STROKE = "var(--foreground)";
const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";

type Pt = [number, number];

/** 線分の中央に、等しい長さの印を n 本置く。 */
function Tick({ a, b, n = 1, color = STROKE }: { a: Pt; b: Pt; n?: number; color?: string }) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const out = [];
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    const cx = mx + ux * off;
    const cy = my + uy * off;
    out.push(
      <line key={i} x1={cx - nx * 6} y1={cy - ny * 6} x2={cx + nx * 6} y2={cy + ny * 6} stroke={color} strokeWidth="1.4" />,
    );
  }
  return <g>{out}</g>;
}

/** 頂点 v で、v→p1 から v→p2 へ向かう角の弧。 */
function Arc({ v, p1, p2, r = 22, color = ACCENT }: { v: Pt; p1: Pt; p2: Pt; r?: number; color?: string }) {
  const u = (p: Pt): Pt => {
    const l = Math.hypot(p[0] - v[0], p[1] - v[1]);
    return [(p[0] - v[0]) / l, (p[1] - v[1]) / l];
  };
  const a = u(p1);
  const b = u(p2);
  const cross = a[0] * b[1] - a[1] * b[0];
  const sweep = cross > 0 ? 1 : 0;
  return (
    <path
      d={`M ${v[0] + a[0] * r} ${v[1] + a[1] * r} A ${r} ${r} 0 0 ${sweep} ${v[0] + b[0] * r} ${v[1] + b[1] * r}`}
      fill="none"
      stroke={color}
      strokeWidth="1.4"
    />
  );
}

/** 直角の印（頂点 f、向き p1・p2）。 */
function RightMark({ f, p1, p2, s = 10 }: { f: Pt; p1: Pt; p2: Pt; s?: number }) {
  const u = (p: Pt): Pt => {
    const l = Math.hypot(p[0] - f[0], p[1] - f[1]);
    return [(p[0] - f[0]) / l, (p[1] - f[1]) / l];
  };
  const a = u(p1);
  const b = u(p2);
  const q1: Pt = [f[0] + a[0] * s, f[1] + a[1] * s];
  const q3: Pt = [f[0] + b[0] * s, f[1] + b[1] * s];
  const q2: Pt = [q1[0] + b[0] * s, q1[1] + b[1] * s];
  return <polyline points={`${q1[0]},${q1[1]} ${q2[0]},${q2[1]} ${q3[0]},${q3[1]}`} fill="none" stroke={STROKE} strokeWidth="1.1" />;
}

const pts = (...ps: Pt[]) => ps.map((p) => `${p[0]},${p[1]}`).join(" ");

/** 系列36 step1：AB＝AC、頂角 46° の二等辺三角形。底角は「?」。 */
export function Ms36Apex() {
  const r = 160;
  const h = (23 * Math.PI) / 180;
  const A: Pt = [180, 26];
  const B: Pt = [180 - r * Math.sin(h), 26 + r * Math.cos(h)];
  const C: Pt = [180 + r * Math.sin(h), 26 + r * Math.cos(h)];
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="AB と AC が等しい二等辺三角形 ABC。頂点 A の角は 46 度。頂点 B の角ははてなのまま。頂点 A から底辺へ、折り目の点線が引いてある"
    >
      <polygon points={pts(A, B, C)} fill={FILL} stroke={STROKE} strokeWidth="1.6" />
      <line x1={A[0]} y1={A[1]} x2={180} y2={B[1]} stroke={MUTED} strokeWidth="1.1" strokeDasharray="4 4" />
      <Tick a={A} b={B} n={2} />
      <Tick a={A} b={C} n={2} />
      <Arc v={A} p1={B} p2={C} r={26} />
      <Arc v={B} p1={C} p2={A} r={24} />
      <text x={180} y={A[1] + 44} fontSize="13" fill={ACCENT} textAnchor="middle" fontWeight="700">46°</text>
      <text x={B[0] + 36} y={B[1] - 8} fontSize="14" fill={ACCENT} textAnchor="middle" fontWeight="700">?</text>
      <text x={A[0]} y={A[1] - 8} fontSize="14" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] - 10} y={B[1] + 6} fontSize="14" fill={STROKE} textAnchor="end">B</text>
      <text x={C[0] + 10} y={C[1] + 6} fontSize="14" fill={STROKE}>C</text>
      <text x={180} y={222} fontSize="11" fill={MUTED} textAnchor="middle">点線で折ると、∠B と ∠C はどうなる？</text>
    </svg>
  );
}

/** 系列36 step4：∠A＝70°、∠B＝55°、AB＝9 cm の三角形。∠C と AC は書かない。 */
export function Ms36TwoAngles() {
  const k = 16;
  const ab = 9 * k;
  const bc = (9 * Math.sin((70 * Math.PI) / 180)) / Math.sin((55 * Math.PI) / 180) * k;
  const B: Pt = [80, 190];
  const C: Pt = [80 + bc, 190];
  const A: Pt = [80 + ab * Math.cos((55 * Math.PI) / 180), 190 - ab * Math.sin((55 * Math.PI) / 180)];
  return (
    <svg
      viewBox="0 0 360 240"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形 ABC。頂点 A の角は 70 度、頂点 B の角は 55 度。辺 AB は 9 センチメートル。頂点 C の角には何も書かれていない。辺 AC の長さははてなのまま"
    >
      <polygon points={pts(A, B, C)} fill={FILL} stroke={STROKE} strokeWidth="1.6" />
      <Arc v={A} p1={B} p2={C} r={24} />
      <Arc v={B} p1={C} p2={A} r={24} />
      <text x={A[0]} y={A[1] + 40} fontSize="13" fill={ACCENT} textAnchor="middle" fontWeight="700">70°</text>
      <text x={B[0] + 40} y={B[1] - 8} fontSize="13" fill={ACCENT} textAnchor="middle" fontWeight="700">55°</text>
      <text x={(A[0] + B[0]) / 2 - 14} y={(A[1] + B[1]) / 2} fontSize="13" fill={STROKE} textAnchor="end">9 cm</text>
      <text x={(A[0] + C[0]) / 2 + 14} y={(A[1] + C[1]) / 2} fontSize="14" fill={ACCENT} fontWeight="700">? cm</text>
      <text x={A[0]} y={A[1] - 8} fontSize="14" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] - 10} y={B[1] + 6} fontSize="14" fill={STROKE} textAnchor="end">B</text>
      <text x={C[0] + 10} y={C[1] + 6} fontSize="14" fill={STROKE}>C</text>
      <text x={180} y={230} fontSize="11" fill={MUTED} textAnchor="middle">∠C は書かれていない。そこから辺について何が言える？</text>
    </svg>
  );
}

/** 系列36 step7：AB の中点 M を通る直線 ℓ に、A・B から垂線 AP・BQ。AP＝6 cm、BQ は「?」。 */
export function Ms36PerpPair() {
  const k = 15;
  const M: Pt = [180, 128];
  const A: Pt = [M[0] - 3 * k, M[1] - 6 * k];
  const B: Pt = [M[0] + 3 * k, M[1] + 6 * k];
  const P: Pt = [A[0], M[1]];
  const Q: Pt = [B[0], M[1]];
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="横に引いた直線 エル の上に点 M。線分 AB は M を通り、M は AB の中点。A は直線の上側、B は下側。A から直線へ垂線 AP、B から直線へ垂線 BQ。AP は 6 センチメートル、BQ の長さははてなのまま"
    >
      <line x1={30} y1={M[1]} x2={330} y2={M[1]} stroke={STROKE} strokeWidth="1.4" />
      <text x={334} y={M[1] + 4} fontSize="14" fill={STROKE} fontStyle="italic">ℓ</text>
      <polygon points={pts(A, M, P)} fill={FILL} stroke="none" />
      <polygon points={pts(B, M, Q)} fill={FILL} stroke="none" />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={STROKE} strokeWidth="1.6" />
      <line x1={A[0]} y1={A[1]} x2={P[0]} y2={P[1]} stroke={ACCENT} strokeWidth="1.6" />
      <line x1={B[0]} y1={B[1]} x2={Q[0]} y2={Q[1]} stroke={ACCENT} strokeWidth="1.6" />
      <RightMark f={P} p1={A} p2={M} />
      <RightMark f={Q} p1={B} p2={M} />
      <Tick a={A} b={M} n={2} />
      <Tick a={M} b={B} n={2} />
      <text x={A[0] - 8} y={(A[1] + P[1]) / 2 + 4} fontSize="13" fill={ACCENT} textAnchor="end" fontWeight="700">6 cm</text>
      <text x={B[0] + 8} y={(B[1] + Q[1]) / 2 + 4} fontSize="14" fill={ACCENT} fontWeight="700">? cm</text>
      <text x={A[0]} y={A[1] - 8} fontSize="14" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] + 10} y={B[1] + 6} fontSize="14" fill={STROKE}>B</text>
      <text x={P[0] - 4} y={P[1] + 18} fontSize="14" fill={STROKE} textAnchor="end">P</text>
      <text x={Q[0] + 4} y={Q[1] - 8} fontSize="14" fill={STROKE}>Q</text>
      <text x={M[0] + 8} y={M[1] + 18} fontSize="14" fill={STROKE}>M</text>
      <text x={180} y={244} fontSize="11" fill={MUTED} textAnchor="middle">色のついた 2 つの直角三角形は、合同と言える？</text>
    </svg>
  );
}

/** 系列36 step10：AB＝AC、AC 上の D で AD＝DB＝BC。角の値は書かない。∠A は「?」。 */
export function Ms36Golden() {
  const r = 190;
  const h = (18 * Math.PI) / 180;
  const A: Pt = [180, 22];
  const B: Pt = [180 + r * Math.sin(h), 22 + r * Math.cos(h)];
  const C: Pt = [180 - r * Math.sin(h), 22 + r * Math.cos(h)];
  const t = Math.hypot(B[0] - C[0], B[1] - C[1]) / r; // AD／AC
  const D: Pt = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t];
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="AB と AC が等しい、とがった二等辺三角形 ABC。辺 AC の上に点 D があり、D と B が結ばれている。AD と DB と BC の 3 本が等しい印。角の大きさは 1 つも書かれていない。頂点 A の角ははてなのまま"
    >
      <polygon points={pts(A, B, C)} fill={FILL} stroke={STROKE} strokeWidth="1.6" />
      <line x1={D[0]} y1={D[1]} x2={B[0]} y2={B[1]} stroke={STROKE} strokeWidth="1.6" />
      <Tick a={A} b={B} n={2} color={MUTED} />
      <Tick a={A} b={D} n={1} color={ACCENT} />
      <Tick a={D} b={B} n={1} color={ACCENT} />
      <Tick a={B} b={C} n={1} color={ACCENT} />
      <Arc v={A} p1={C} p2={B} r={30} />
      <text x={180} y={A[1] + 50} fontSize="14" fill={ACCENT} textAnchor="middle" fontWeight="700">?</text>
      <text x={A[0]} y={A[1] - 6} fontSize="14" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] + 10} y={B[1] + 6} fontSize="14" fill={STROKE}>B</text>
      <text x={C[0] - 10} y={C[1] + 6} fontSize="14" fill={STROKE} textAnchor="end">C</text>
      <text x={D[0] - 10} y={D[1] + 4} fontSize="14" fill={STROKE} textAnchor="end">D</text>
      <text x={250} y={70} fontSize="11" fill={MUTED}>AB ＝ AC</text>
      <text x={250} y={86} fontSize="11" fill={ACCENT}>AD ＝ DB ＝ BC</text>
      <text x={180} y={244} fontSize="11" fill={MUTED} textAnchor="middle">角の値は 1 つもない。それでも ∠A は決まる？</text>
    </svg>
  );
}

/** derivation・辞書「二等辺三角形」：AB＝AC の三角形に頂角の二等分線 AD。左右の 2 つの三角形。 */
export function Ms36Bisector() {
  const A: Pt = [180, 26];
  const B: Pt = [96, 190];
  const C: Pt = [264, 190];
  const D: Pt = [180, 190];
  return (
    <svg
      viewBox="0 0 360 236"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="AB と AC が等しい二等辺三角形 ABC。頂点 A の角を 2 等分する線が、底辺 BC と点 D で交わる。左の三角形 ABD と右の三角形 ACD に分かれている"
    >
      <polygon points={pts(A, B, D)} fill={FILL} stroke="none" />
      <polygon points={pts(A, B, C)} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke={ACCENT} strokeWidth="1.6" />
      <Tick a={A} b={B} n={2} />
      <Tick a={A} b={C} n={2} />
      <Arc v={A} p1={B} p2={D} r={30} />
      <Arc v={A} p1={D} p2={C} r={36} />
      <text x={A[0]} y={A[1] - 8} fontSize="14" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] - 10} y={B[1] + 6} fontSize="14" fill={STROKE} textAnchor="end">B</text>
      <text x={C[0] + 10} y={C[1] + 6} fontSize="14" fill={STROKE}>C</text>
      <text x={D[0]} y={D[1] + 18} fontSize="14" fill={STROKE} textAnchor="middle">D</text>
      <text x={180} y={230} fontSize="11" fill={MUTED} textAnchor="middle">左の △ABD と右の △ACD——どの 3 つが等しい？</text>
    </svg>
  );
}
