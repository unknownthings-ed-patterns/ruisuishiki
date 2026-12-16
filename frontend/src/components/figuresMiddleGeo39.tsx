/**
 * 中学幾何 系列39「相似な図形と相似条件」の図（背骨 docs/middle_geo_taikei2_design.md 系列39）。
 * マーカー：<<MS39_PAIR>>（step1・derivation）・<<MS39_RIGHT_FOOT>>（step4）・<<MS39_ALTITUDE>>（step10・derivation）。
 * <<MS39_SWAP>> は derivation と辞書「相似条件」、<<MS39_CENTER>> は derivation と辞書「相似の位置」で使う。
 * step に置く図には、問うている値（DE・BH・CH）を書かない。辞書で使う図（SWAP・CENTER）には、step の答えを書かない。
 * 座標は条件から計算して置く：
 *   PAIR＝AB 6・∠B 48°・BC 8（cm）の三角形と、その 5/2 倍。11 px/cm。
 *   RIGHT_FOOT＝B(0,0)・C(10,0)・A(3.6,4.8)（AB 6・AC 8・BC 10・∠A 90°・H(3.6,0)）。26 px/cm。
 *   ALTITUDE＝A(0,0)・H(4,0)・B(13,0)・C(4,6)（CA·CB＝0 で ∠C 90°、AH 4・HB 9）。24 px/cm。
 *   SWAP＝A(0,0)・B(10,0)・C＝8(cos A, sin A)、cos A＝(10²+8²−12²)/(2·10·8)＝1/8（BC 12）。D(4,0)、E＝C·5/8。22 px/cm。
 *   CENTER＝O を中心に △ABC を 2 倍した △A′B′C′（数値なし）。
 */

const STROKE = "var(--foreground)";
const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";

type Pt = [number, number];

const pts = (...ps: Pt[]) => ps.map((p) => `${p[0]},${p[1]}`).join(" ");

/** 頂点 v で、v→p1 から v→p2 へ向かう角の弧。 */
function Arc({ v, p1, p2, r = 18, color = ACCENT }: { v: Pt; p1: Pt; p2: Pt; r?: number; color?: string }) {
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
function RightMark({ f, p1, p2, s = 9 }: { f: Pt; p1: Pt; p2: Pt; s?: number }) {
  const u = (p: Pt): Pt => {
    const l = Math.hypot(p[0] - f[0], p[1] - f[1]);
    return [(p[0] - f[0]) / l, (p[1] - f[1]) / l];
  };
  const a = u(p1);
  const b = u(p2);
  const q1: Pt = [f[0] + a[0] * s, f[1] + a[1] * s];
  const q3: Pt = [f[0] + b[0] * s, f[1] + b[1] * s];
  const q2: Pt = [q1[0] + b[0] * s, q1[1] + b[1] * s];
  return <polyline points={pts(q1, q2, q3)} fill="none" stroke={STROKE} strokeWidth="1.1" />;
}

/** 線分 a-b の外側（中点から法線方向 off px）に文字を置く。off の符号で側を選ぶ。 */
function EdgeLabel({ a, b, off, text, color = STROKE, bold = false }: { a: Pt; b: Pt; off: number; text: string; color?: string; bold?: boolean }) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy);
  const nx = -dy / l;
  const ny = dx / l;
  const x = (a[0] + b[0]) / 2 + nx * off;
  const y = (a[1] + b[1]) / 2 + ny * off + 4;
  return (
    <text x={x} y={y} fontSize="13" fill={color} textAnchor="middle" fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

/** 系列39 step1：△ABC と、それを 5/2 倍した △DEF。AB＝6 cm、DE は「?」。 */
export function Ms39Pair() {
  const u = 11;
  const ang = (48 * Math.PI) / 180;
  // 小さい三角形（cm）：B(0,0)、C(8,0)、A(6cos48°, 6sin48°)
  const small = (k: number, ox: number, oy: number) => {
    const B: Pt = [ox, oy];
    const C: Pt = [ox + 8 * k * u, oy];
    const A: Pt = [ox + 6 * k * u * Math.cos(ang), oy - 6 * k * u * Math.sin(ang)];
    return { A, B, C };
  };
  const s = small(1, 24, 150);
  const b = small(2.5, 150, 150);
  return (
    <svg
      viewBox="0 0 400 200"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="左に小さい三角形 ABC、右に同じ形の大きい三角形 DEF。A と D、B と E、C と F が対応する。小さい三角形の辺 AB に 6 センチメートル、大きい三角形の辺 DE にはてな。相似比は 2 対 5"
    >
      <polygon points={pts(s.A, s.B, s.C)} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <polygon points={pts(b.A, b.B, b.C)} fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
      <line x1={s.A[0]} y1={s.A[1]} x2={s.B[0]} y2={s.B[1]} stroke={STROKE} strokeWidth="2.6" />
      <line x1={b.A[0]} y1={b.A[1]} x2={b.B[0]} y2={b.B[1]} stroke={ACCENT} strokeWidth="3" />
      <text x={s.A[0]} y={s.A[1] - 6} fontSize="13" fill={STROKE} textAnchor="middle">A</text>
      <text x={s.B[0] - 8} y={s.B[1] + 14} fontSize="13" fill={STROKE} textAnchor="middle">B</text>
      <text x={s.C[0] + 8} y={s.C[1] + 14} fontSize="13" fill={STROKE} textAnchor="middle">C</text>
      <text x={b.A[0]} y={b.A[1] - 6} fontSize="13" fill={STROKE} textAnchor="middle">D</text>
      <text x={b.B[0] - 8} y={b.B[1] + 14} fontSize="13" fill={STROKE} textAnchor="middle">E</text>
      <text x={b.C[0] + 8} y={b.C[1] + 14} fontSize="13" fill={STROKE} textAnchor="middle">F</text>
      <EdgeLabel a={s.B} b={s.A} off={-16} text="6 cm" />
      <EdgeLabel a={b.B} b={b.A} off={-18} text="? cm" color={ACCENT} bold />
      <text x={200} y={188} fontSize="11" fill={MUTED} textAnchor="middle">△ABC と △DEF は相似で、相似比は 2 : 5。DE は何 cm？</text>
    </svg>
  );
}

/** 系列39 step4：∠A＝90° の △ABC と垂線 AH。AB 6・BC 10、BH は「?」。 */
export function Ms39RightFoot() {
  const u = 26;
  const ox = 50;
  const oy = 180;
  const P = (x: number, y: number): Pt => [ox + u * x, oy - u * y];
  const B = P(0, 0);
  const C = P(10, 0);
  const A = P(3.6, 4.8);
  const H = P(3.6, 0);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="直角三角形 ABC。角 A が直角で、A から辺 BC に垂線 AH がひいてある。AB は 6 センチメートル、BC は 10 センチメートル。B から H までの長さははてな"
    >
      <polygon points={pts(A, B, C)} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <line x1={A[0]} y1={A[1]} x2={H[0]} y2={H[1]} stroke={ACCENT} strokeWidth="1.6" />
      <RightMark f={A} p1={B} p2={C} />
      <RightMark f={H} p1={C} p2={A} />
      <text x={A[0]} y={A[1] - 8} fontSize="13" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] - 10} y={B[1] + 4} fontSize="13" fill={STROKE} textAnchor="middle">B</text>
      <text x={C[0] + 10} y={C[1] + 4} fontSize="13" fill={STROKE} textAnchor="middle">C</text>
      <text x={H[0] + 8} y={H[1] + 15} fontSize="13" fill={STROKE} textAnchor="middle">H</text>
      <EdgeLabel a={B} b={A} off={-14} text="6 cm" />
      {/* BH の「?」 */}
      <line x1={B[0]} y1={B[1] + 22} x2={H[0]} y2={H[1] + 22} stroke={ACCENT} strokeWidth="1.2" />
      <line x1={B[0]} y1={B[1] + 17} x2={B[0]} y2={B[1] + 27} stroke={ACCENT} strokeWidth="1.2" />
      <line x1={H[0]} y1={H[1] + 17} x2={H[0]} y2={H[1] + 27} stroke={ACCENT} strokeWidth="1.2" />
      <text x={(B[0] + H[0]) / 2} y={B[1] + 38} fontSize="14" fill={ACCENT} textAnchor="middle" fontWeight="700">?</text>
      {/* BC の 10 cm */}
      <line x1={B[0]} y1={B[1] + 50} x2={C[0]} y2={C[1] + 50} stroke={MUTED} strokeWidth="1" />
      <line x1={B[0]} y1={B[1] + 45} x2={B[0]} y2={B[1] + 55} stroke={MUTED} strokeWidth="1" />
      <line x1={C[0]} y1={C[1] + 45} x2={C[0]} y2={C[1] + 55} stroke={MUTED} strokeWidth="1" />
      <rect x={(B[0] + C[0]) / 2 - 24} y={B[1] + 42} width={48} height={16} fill="var(--background)" />
      <text x={(B[0] + C[0]) / 2} y={B[1] + 54} fontSize="13" fill={STROKE} textAnchor="middle">10 cm</text>
      <text x={180} y={18} fontSize="11" fill={MUTED} textAnchor="middle">∠A＝90°、AH と BC は垂直。BH は何 cm？</text>
    </svg>
  );
}

/** 系列39 step10：∠C＝90° の △ABC と垂線 CH。AH 4・HB 9、CH は「?」。 */
export function Ms39Altitude() {
  const u = 24;
  const ox = 24;
  const oy = 200;
  const P = (x: number, y: number): Pt => [ox + u * x, oy - u * y];
  const A = P(0, 0);
  const H = P(4, 0);
  const B = P(13, 0);
  const C = P(4, 6);
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="直角三角形 ABC。角 C が直角で、C から辺 AB に垂線 CH がひいてある。AH は 4 センチメートル、HB は 9 センチメートル。高さ CH ははてな"
    >
      <polygon points={pts(A, H, C)} fill={FILL} stroke="none" />
      <polygon points={pts(A, B, C)} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <line x1={C[0]} y1={C[1]} x2={H[0]} y2={H[1]} stroke={ACCENT} strokeWidth="2" />
      <RightMark f={C} p1={A} p2={B} />
      <RightMark f={H} p1={B} p2={C} />
      <text x={C[0]} y={C[1] - 8} fontSize="13" fill={STROKE} textAnchor="middle">C</text>
      <text x={A[0] - 4} y={A[1] + 16} fontSize="13" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] + 4} y={B[1] + 16} fontSize="13" fill={STROKE} textAnchor="middle">B</text>
      <text x={H[0]} y={H[1] + 16} fontSize="13" fill={STROKE} textAnchor="middle">H</text>
      <text x={(A[0] + H[0]) / 2} y={A[1] + 34} fontSize="13" fill={STROKE} textAnchor="middle">4 cm</text>
      <text x={(H[0] + B[0]) / 2} y={A[1] + 34} fontSize="13" fill={STROKE} textAnchor="middle">9 cm</text>
      <text x={H[0] + 14} y={(H[1] + C[1]) / 2 + 5} fontSize="15" fill={ACCENT} textAnchor="start" fontWeight="700">?</text>
      <text x={180} y={252} fontSize="11" fill={MUTED} textAnchor="middle">∠C＝90°、CH と AB は垂直。CH は何 cm？</text>
    </svg>
  );
}

/** derivation・辞書「相似条件」：AB 上の D、AC 上の E。△ADE と △ACB は裏返った対応で相似。DE の長さは書かない。 */
export function Ms39Swap() {
  const u = 22;
  const ox = 70;
  const oy = 210;
  const cosA = 1 / 8;
  const sinA = Math.sqrt(1 - cosA * cosA);
  const P = (x: number, y: number): Pt => [ox + u * x, oy - u * y];
  const A = P(0, 0);
  const B = P(10, 0);
  const C = P(8 * cosA, 8 * sinA);
  const D = P(4, 0);
  const E = P(5 * cosA, 5 * sinA);
  return (
    <svg
      viewBox="0 0 360 270"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形 ABC。辺 AB の上に点 D があり、AD は 4、AB は 10。辺 AC の上に点 E があり、AE は 5、AC は 8。BC は 12。D と E が結ばれ、小さい三角形 ADE に色がついている"
    >
      <polygon points={pts(A, D, E)} fill={FILL} stroke="none" />
      <polygon points={pts(A, B, C)} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke={ACCENT} strokeWidth="1.8" />
      <Arc v={A} p1={B} p2={C} r={16} />
      <text x={A[0] - 10} y={A[1] + 6} fontSize="13" fill={STROKE} textAnchor="middle">A</text>
      <text x={B[0] + 10} y={B[1] + 6} fontSize="13" fill={STROKE} textAnchor="middle">B</text>
      <text x={C[0]} y={C[1] - 8} fontSize="13" fill={STROKE} textAnchor="middle">C</text>
      <text x={D[0]} y={D[1] + 16} fontSize="13" fill={ACCENT} textAnchor="middle">D</text>
      <text x={E[0] - 10} y={E[1] + 2} fontSize="13" fill={ACCENT} textAnchor="middle">E</text>
      <text x={(A[0] + D[0]) / 2} y={A[1] + 16} fontSize="12" fill={STROKE} textAnchor="middle">4</text>
      <text x={(A[0] + B[0]) / 2 + 20} y={A[1] + 32} fontSize="12" fill={MUTED} textAnchor="middle">AB = 10</text>
      <EdgeLabel a={A} b={E} off={14} text="5" />
      <text x={C[0] - 44} y={(A[1] + C[1]) / 2 - 30} fontSize="12" fill={MUTED} textAnchor="middle">AC = 8</text>
      <EdgeLabel a={C} b={B} off={-14} text="12" />
      <text x={180} y={262} fontSize="11" fill={MUTED} textAnchor="middle">AD : AC と AE : AB——対応するのは、どの辺とどの辺？</text>
    </svg>
  );
}

/** derivation・辞書「相似の位置」：点 O を相似の中心として △ABC を 2 倍した △A′B′C′。数値なし。 */
export function Ms39Center() {
  const O: Pt = [30, 170];
  const rel: Pt[] = [
    [55, -60],
    [50, 10],
    [100, -25],
  ];
  const k = 2;
  const small = rel.map((r) => [O[0] + r[0], O[1] + r[1]] as Pt);
  const big = rel.map((r) => [O[0] + k * r[0], O[1] + k * r[1]] as Pt);
  const names = ["A", "B", "C"];
  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="点 O から 3 本の直線がのびている。それぞれの直線の上に、O に近い順に A と A プライム、B と B プライム、C と C プライムがある。小さい三角形 ABC と大きい三角形 A プライム B プライム C プライムは同じ形"
    >
      {big.map((p, i) => (
        <line key={i} x1={O[0]} y1={O[1]} x2={p[0]} y2={p[1]} stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
      ))}
      <polygon points={pts(...big)} fill={FILL} stroke={ACCENT} strokeWidth="1.8" />
      <polygon points={pts(...small)} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <circle cx={O[0]} cy={O[1]} r="3" fill={STROKE} />
      <text x={O[0] - 10} y={O[1] + 5} fontSize="13" fill={STROKE} textAnchor="middle">O</text>
      {small.map((p, i) => (
        <text key={`s${i}`} x={p[0] + (i === 1 ? 2 : -4)} y={p[1] + (i === 1 ? 16 : -6)} fontSize="12" fill={STROKE} textAnchor="middle">
          {names[i]}
        </text>
      ))}
      {big.map((p, i) => (
        <text key={`b${i}`} x={p[0] + 10} y={p[1] + (i === 1 ? 14 : -4)} fontSize="12" fill={ACCENT} textAnchor="middle">
          {names[i]}′
        </text>
      ))}
      <text x={170} y={222} fontSize="11" fill={MUTED} textAnchor="middle">OA : OA′ = OB : OB′ = OC : OC′——この比は何の比？</text>
    </svg>
  );
}
