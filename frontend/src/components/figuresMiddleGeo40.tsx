/**
 * 中学幾何 系列40「平行線と線分の比・中点連結定理」の図（背骨 docs/middle_geo_taikei2_design.md 系列40）。
 * マーカー：<<MS40_TRIANGLE>>（step1）・<<MS40_THREE_LINES>>（step4）・<<MS40_MIDPOINTS>>（step6）・
 *           <<MS40_PARALLELOGRAM>>（step9）・<<MS40_TRAPEZOID>>（step10）。いずれも derivation でも使う。
 *           <<MS40_MID_RULE>> は derivation と辞書「中点連結定理」（BC＝10・MN＝5 の数値例。step の答えと重ならない）。
 * step に置く図には、問うている値（DE・x・MN・PO・EF）を書かない。
 * 座標は条件から計算して置く（関数の中で比から点を求める）：
 *   TRIANGLE＝AB 10・BC 15・AC 15（18 px/cm、step2 の AE＝6 → AC＝15 と矛盾しない形）、D・E は A から 4/10。
 *   THREE_LINES＝p は傾き sin 0.9、q は sin 0.45 で、p の 3・5 cm と q の 6・10 cm が同じ平行線のあいだに収まる。
 *     p・q は図の中では交わらない（交点は n の下の図の外）＝三角形が描かれていない図。
 *   PARALLELOGRAM＝P は AM と BD の交点を計算（BP:PD＝1:2 になることを確認済み）。
 *   TRAPEZOID＝AD 6・BC 12（22 px/cm）、O は AC と BD の交点、E・F は O の高さで AB・DC 上。
 */

const STROKE = "var(--foreground)";
const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";

type Pt = [number, number];

const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
const pts = (...ps: Pt[]) => ps.map((p) => `${p[0]},${p[1]}`).join(" ");

function inter(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const [x3, y3] = p3;
  const [x4, y4] = p4;
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
  return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
}

/** 線分の中央に、等しい長さの印を n 本置く。 */
function Tick({ a, b, n = 1, color = STROKE }: { a: Pt; b: Pt; n?: number; color?: string }) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / len;
  const uy = (b[1] - a[1]) / len;
  const out = [];
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    const cx = mx + ux * off;
    const cy = my + uy * off;
    out.push(<line key={i} x1={cx + uy * 6} y1={cy - ux * 6} x2={cx - uy * 6} y2={cy + ux * 6} stroke={color} strokeWidth="1.4" />);
  }
  return <g>{out}</g>;
}

/** 線分の中央に、平行の印（小さな矢じり）を n 個置く。 */
function ParMark({ a, b, n = 1, color = STROKE }: { a: Pt; b: Pt; n?: number; color?: string }) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / len;
  const uy = (b[1] - a[1]) / len;
  const m = lerp(a, b, 0.5);
  const out = [];
  for (let i = 0; i < n; i++) {
    const c: Pt = [m[0] + ux * i * 6, m[1] + uy * i * 6];
    const t1: Pt = [c[0] - ux * 6 + uy * 4, c[1] - uy * 6 - ux * 4];
    const t2: Pt = [c[0] - ux * 6 - uy * 4, c[1] - uy * 6 + ux * 4];
    out.push(<polyline key={i} points={pts(t1, c, t2)} fill="none" stroke={color} strokeWidth="1.3" />);
  }
  return <g>{out}</g>;
}

/** 線分 a-b の外側（法線方向 side=±1）にラベル。 */
function SideLabel({ a, b, text, side = 1, off = 13, color = STROKE, bold = false }: { a: Pt; b: Pt; text: string; side?: number; off?: number; color?: string; bold?: boolean }) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const nx = (-(b[1] - a[1]) / len) * side;
  const ny = ((b[0] - a[0]) / len) * side;
  const m = lerp(a, b, 0.5);
  return (
    <text x={m[0] + nx * off} y={m[1] + ny * off + 4} fontSize="13" fill={color} textAnchor="middle" fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

function Pname({ p, text, dx = 0, dy = 0 }: { p: Pt; text: string; dx?: number; dy?: number }) {
  return (
    <text x={p[0] + dx} y={p[1] + dy} fontSize="13" fill={STROKE} textAnchor="middle" fontStyle="italic">
      {text}
    </text>
  );
}

/** 系列40 step1：△ABC、DE∥BC。AD 4・DB 6・BC 15。DE は「?」。 */
export function Ms40Triangle() {
  const u = 18;
  const B: Pt = [40, 210];
  const C: Pt = [40 + 15 * u, 210];
  // AB＝10u、AC＝15u から A を求める
  const ax = (10 * u) ** 2 / (2 * 15 * u);
  const A: Pt = [B[0] + ax, B[1] - Math.sqrt((10 * u) ** 2 - ax ** 2)];
  const D = lerp(A, B, 0.4);
  const E = lerp(A, C, 0.4);
  return (
    <svg viewBox="0 0 350 260" className="w-full h-auto" style={{ maxWidth: 350 }} role="img"
      aria-label="三角形 ABC。辺 AB 上に点 D、辺 AC 上に点 E があり、DE と BC は平行。AD は 4 センチ、DB は 6 センチ、BC は 15 センチ。DE の長さははてなのまま">
      <polygon points={pts(A, B, C)} fill={FILL} stroke={STROKE} strokeWidth="1.5" />
      <line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke={ACCENT} strokeWidth="2" />
      <ParMark a={D} b={E} color={ACCENT} />
      <ParMark a={B} b={C} color={ACCENT} />
      <SideLabel a={A} b={D} text="4" side={1} />
      <SideLabel a={D} b={B} text="6" side={1} />
      <SideLabel a={B} b={C} text="15" side={1} off={16} />
      <SideLabel a={D} b={E} text="?" side={-1} off={12} color={ACCENT} bold />
      <Pname p={A} text="A" dy={-7} />
      <Pname p={B} text="B" dx={-9} dy={6} />
      <Pname p={C} text="C" dx={9} dy={6} />
      <Pname p={D} text="D" dx={-10} />
      <Pname p={E} text="E" dx={10} />
      <text x={175} y={252} fontSize="11" fill={MUTED} textAnchor="middle">単位は cm。DE と BC は平行。DE は何 cm？</text>
    </svg>
  );
}

/** 系列40 step4：平行な 3 直線 ℓ・m・n と、交わる 2 直線 p・q。p 上 3・5、q 上 6・x。 */
export function Ms40ThreeLines() {
  const u = 18;
  const sp = 0.9;
  const cp = Math.sqrt(1 - sp * sp);
  const sq = 0.45;
  const cq = Math.sqrt(1 - sq * sq);
  const y1 = 40;
  const y2 = y1 + 3 * u * sp;
  const y3 = y2 + 5 * u * sp;
  const P1: Pt = [290, y1];
  const P2: Pt = [P1[0] + (3 * u) * cp, y2];
  const P3: Pt = [P2[0] + (5 * u) * cp, y3];
  const Q1: Pt = [30, y1];
  const Q2: Pt = [Q1[0] + 6 * u * cq, y2];
  const Q3: Pt = [Q2[0] + 10 * u * cq, y3];
  const ext = (a: Pt, b: Pt, t: number): Pt => lerp(a, b, t);
  return (
    <svg viewBox="0 0 400 240" className="w-full h-auto" style={{ maxWidth: 400 }} role="img"
      aria-label="横に平行な 3 本の直線、上から l、m、n。2 本の直線 p と q が、3 本を斜めに横切っている。p の上では、l と m のあいだが 3 センチ、m と n のあいだが 5 センチ。q の上では、l と m のあいだが 6 センチ、m と n のあいだは x">
      {[y1, y2, y3].map((y, i) => (
        <g key={i}>
          <line x1={20} y1={y} x2={368} y2={y} stroke={STROKE} strokeWidth="1.3" />
          <text x={376} y={y + 5} fontSize="13" fill={STROKE} fontStyle="italic">{["ℓ", "m", "n"][i]}</text>
        </g>
      ))}
      {(() => {
        const a = ext(P1, P3, -0.15);
        const b = ext(P1, P3, 1.08);
        const c = ext(Q1, Q3, -0.06);
        const d = ext(Q1, Q3, 1.03);
        return (
          <g>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={ACCENT} strokeWidth="1.6" />
            <line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={ACCENT} strokeWidth="1.6" />
            <text x={a[0] - 4} y={a[1] - 2} fontSize="13" fill={ACCENT} textAnchor="end" fontStyle="italic">p</text>
            <text x={c[0] - 2} y={c[1] - 4} fontSize="13" fill={ACCENT} textAnchor="end" fontStyle="italic">q</text>
          </g>
        );
      })()}
      {[P1, P2, P3, Q1, Q2, Q3].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="2.6" fill={STROKE} />
      ))}
      <SideLabel a={P1} b={P2} text="3" side={-1} off={12} />
      <SideLabel a={P2} b={P3} text="5" side={-1} off={12} />
      <SideLabel a={Q1} b={Q2} text="6" side={1} off={12} />
      <SideLabel a={Q2} b={Q3} text="x" side={1} off={12} color={ACCENT} bold />
      <text x={200} y={232} fontSize="11" fill={MUTED} textAnchor="middle">単位は cm。ℓ・m・n は平行。x は何 cm？</text>
    </svg>
  );
}

/** 系列40 step6：△ABC、M・N は AB・AC の中点。BC 18。MN は「?」（平行の印はつけない）。 */
export function Ms40Midpoints() {
  const A: Pt = [150, 30];
  const B: Pt = [40, 200];
  const C: Pt = [320, 200];
  const M = lerp(A, B, 0.5);
  const N = lerp(A, C, 0.5);
  return (
    <svg viewBox="0 0 360 250" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="三角形 ABC。辺 AB の中点が M、辺 AC の中点が N で、等しい長さの印がついている。M と N が結ばれている。BC は 18 センチ。MN の長さははてなのまま">
      <polygon points={pts(A, B, C)} fill={FILL} stroke={STROKE} strokeWidth="1.5" />
      <line x1={M[0]} y1={M[1]} x2={N[0]} y2={N[1]} stroke={ACCENT} strokeWidth="2" />
      <Tick a={A} b={M} n={1} />
      <Tick a={M} b={B} n={1} />
      <Tick a={A} b={N} n={2} />
      <Tick a={N} b={C} n={2} />
      <SideLabel a={B} b={C} text="18" side={1} off={16} />
      <SideLabel a={M} b={N} text="?" side={-1} off={12} color={ACCENT} bold />
      <Pname p={A} text="A" dy={-7} />
      <Pname p={B} text="B" dx={-9} dy={6} />
      <Pname p={C} text="C" dx={9} dy={6} />
      <Pname p={M} text="M" dx={-12} />
      <Pname p={N} text="N" dx={12} />
      <text x={180} y={242} fontSize="11" fill={MUTED} textAnchor="middle">単位は cm。M・N は中点。MN は何 cm？</text>
    </svg>
  );
}

/** derivation・辞書「中点連結定理」：BC 10 の三角形で MN 5（数値例。step の答えと重ならない値）。 */
export function Ms40MidRule() {
  const A: Pt = [120, 28];
  const B: Pt = [40, 170];
  const C: Pt = [300, 170];
  const M = lerp(A, B, 0.5);
  const N = lerp(A, C, 0.5);
  return (
    <svg viewBox="0 0 340 215" className="w-full h-auto" style={{ maxWidth: 340 }} role="img"
      aria-label="三角形 ABC。AB の中点 M と AC の中点 N を結んだ線分 MN は、BC と平行。BC が 10 センチのとき、MN は 5 センチ">
      <polygon points={pts(A, B, C)} fill={FILL} stroke={STROKE} strokeWidth="1.5" />
      <line x1={M[0]} y1={M[1]} x2={N[0]} y2={N[1]} stroke={ACCENT} strokeWidth="2" />
      <Tick a={A} b={M} n={1} />
      <Tick a={M} b={B} n={1} />
      <Tick a={A} b={N} n={2} />
      <Tick a={N} b={C} n={2} />
      <ParMark a={M} b={N} color={ACCENT} />
      <ParMark a={B} b={C} color={ACCENT} />
      <SideLabel a={B} b={C} text="10 cm" side={1} off={16} />
      <SideLabel a={M} b={N} text="5 cm" side={-1} off={12} color={ACCENT} bold />
      <Pname p={A} text="A" dy={-7} />
      <Pname p={B} text="B" dx={-9} dy={6} />
      <Pname p={C} text="C" dx={9} dy={6} />
      <Pname p={M} text="M" dx={-12} />
      <Pname p={N} text="N" dx={12} />
      <text x={170} y={208} fontSize="11" fill={MUTED} textAnchor="middle">中点どうしを結ぶと、平行で、長さは半分</text>
    </svg>
  );
}

/** 系列40 step9：平行四辺形 ABCD、対角線の交点 O、BC の中点 M、AM と BD の交点 P。BD 18。PO は「?」。 */
export function Ms40Parallelogram() {
  const B: Pt = [40, 190];
  const C: Pt = [270, 190];
  const A: Pt = [110, 50];
  const D: Pt = [A[0] + (C[0] - B[0]), A[1]];
  const O = lerp(B, D, 0.5);
  const M = lerp(B, C, 0.5);
  const P = inter(A, M, B, D);
  return (
    <svg viewBox="0 0 380 240" className="w-full h-auto" style={{ maxWidth: 380 }} role="img"
      aria-label="平行四辺形 ABCD。対角線 AC と BD が点 O で交わる。辺 BC の中点が M で、A と M が結ばれ、対角線 BD と点 P で交わる。BD は 18 センチ。P と O のあいだの長さははてなのまま">
      <polygon points={pts(A, B, C, D)} fill={FILL} stroke={STROKE} strokeWidth="1.5" />
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={MUTED} strokeWidth="1.1" />
      <line x1={B[0]} y1={B[1]} x2={D[0]} y2={D[1]} stroke={STROKE} strokeWidth="1.4" />
      <line x1={A[0]} y1={A[1]} x2={M[0]} y2={M[1]} stroke={ACCENT} strokeWidth="1.8" />
      <line x1={P[0]} y1={P[1]} x2={O[0]} y2={O[1]} stroke={ACCENT} strokeWidth="3" />
      <Tick a={B} b={M} n={1} />
      <Tick a={M} b={C} n={1} />
      {[O, P].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="2.8" fill={STROKE} />
      ))}
      <Pname p={A} text="A" dx={-6} dy={-7} />
      <Pname p={B} text="B" dx={-9} dy={6} />
      <Pname p={C} text="C" dx={8} dy={14} />
      <Pname p={D} text="D" dx={8} dy={-6} />
      <Pname p={M} text="M" dy={18} />
      <Pname p={O} text="O" dx={2} dy={-9} />
      <Pname p={P} text="P" dx={-4} dy={20} />
      <text x={(P[0] + O[0]) / 2 + 4} y={(P[1] + O[1]) / 2 - 12} fontSize="14" fill={ACCENT} textAnchor="middle" fontWeight="700">?</text>
      <text x={D[0]} y={D[1] - 22} fontSize="12" fill={STROKE} textAnchor="end">BD＝18 cm</text>
      <text x={190} y={232} fontSize="11" fill={MUTED} textAnchor="middle">O は対角線の交点、M は BC の中点。PO は何 cm？</text>
    </svg>
  );
}

/** 系列40 step10：台形 ABCD（AD 6・BC 12）、対角線の交点 O を通る平行線 EF。EF は「?」。 */
export function Ms40Trapezoid() {
  const u = 22;
  const B: Pt = [36, 210];
  const C: Pt = [36 + 12 * u, 210];
  const A: Pt = [100, 60];
  const D: Pt = [100 + 6 * u, 60];
  const O = inter(A, C, B, D);
  const tE = (O[1] - A[1]) / (B[1] - A[1]);
  const E = lerp(A, B, tE);
  const F = lerp(D, C, (O[1] - D[1]) / (C[1] - D[1]));
  return (
    <svg viewBox="0 0 340 260" className="w-full h-auto" style={{ maxWidth: 340 }} role="img"
      aria-label="台形 ABCD。上の辺 AD は 6 センチ、下の辺 BC は 12 センチで平行。対角線 AC と BD が点 O で交わる。O を通り AD に平行な直線が、辺 AB と E で、辺 DC と F で交わる。EF の長さははてなのまま">
      <polygon points={pts(A, B, C, D)} fill={FILL} stroke={STROKE} strokeWidth="1.5" />
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={MUTED} strokeWidth="1.1" />
      <line x1={B[0]} y1={B[1]} x2={D[0]} y2={D[1]} stroke={MUTED} strokeWidth="1.1" />
      <line x1={E[0]} y1={E[1]} x2={F[0]} y2={F[1]} stroke={ACCENT} strokeWidth="2" />
      <ParMark a={A} b={D} />
      <ParMark a={B} b={C} />
      <circle cx={O[0]} cy={O[1]} r="2.8" fill={STROKE} />
      <SideLabel a={A} b={D} text="6" side={-1} off={12} />
      <SideLabel a={B} b={C} text="12" side={1} off={16} />
      <text x={F[0] - 24} y={F[1] - 7} fontSize="14" fill={ACCENT} textAnchor="middle" fontWeight="700">?</text>
      <Pname p={A} text="A" dx={-6} dy={-7} />
      <Pname p={B} text="B" dx={-9} dy={6} />
      <Pname p={C} text="C" dx={9} dy={6} />
      <Pname p={D} text="D" dx={6} dy={-7} />
      <Pname p={E} text="E" dx={-11} dy={4} />
      <Pname p={F} text="F" dx={11} dy={4} />
      <Pname p={O} text="O" dy={20} />
      <text x={170} y={252} fontSize="11" fill={MUTED} textAnchor="middle">単位は cm。EF は O を通り、AD と平行。EF は何 cm？</text>
    </svg>
  );
}
