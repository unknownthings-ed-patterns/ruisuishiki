/**
 * 中学幾何 系列45「三平方の定理」の図（背骨 docs/middle_geo_taikei2_design.md 系列45）。
 * マーカー：<<MS45_GRID>>（step1・derivation）・<<MS45_IRRATIONAL>>（step5）・<<MS45_SQUARE_PROOF>>（step10・derivation）。
 * <<MS45_SIMILAR_PROOF>> は derivation 用、<<MS45_CONVERSE>> は辞書「三平方の定理の逆」用（step には置かない）。
 * step に置く図には、問うている値（面積・斜辺の長さ）を書かない。
 * 座標の検算：/private/tmp/claude-501/s/352976325873/scratchpad/geo/check45.py
 */

/** 直角の印（頂点 v、2 辺の向き u1・u2 は単位ベクトル）。 */
function RightMark({ v, u1, u2, s = 11 }: { v: [number, number]; u1: [number, number]; u2: [number, number]; s?: number }) {
  const p1 = [v[0] + u1[0] * s, v[1] + u1[1] * s];
  const p2 = [v[0] + (u1[0] + u2[0]) * s, v[1] + (u1[1] + u2[1]) * s];
  const p3 = [v[0] + u2[0] * s, v[1] + u2[1] * s];
  return <polyline points={`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`} fill="none" stroke="var(--foreground)" strokeWidth="1" />;
}

/**
 * 系列45 step1：方眼（1 目もり 1 cm）。直角をはさむ辺 4 と 1 の直角三角形 (1,0)(5,0)(5,1) と、斜めの辺の上の正方形
 * (1,0)(5,1)(4,5)(0,4)（辺のベクトル (4,1) と (−1,4)：長さの 2 乗はどちらも 17、内積 0）。面積は「?」。
 * Round 4（2026-12-16）：系列「平方根」の面積 10（辺 1・3）と同じ図だったので辺 1・4 に変えた。
 */
export function Ms45Grid() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const tri = "color-mix(in oklch, var(--foreground) 22%, transparent)";
  const u = 40;
  const ox = 60;
  const oy = 220; // 方眼 (0,0) の位置
  const X = (x: number) => ox + u * x;
  const Y = (y: number) => oy - u * y;
  const P = (x: number, y: number) => `${X(x)},${Y(y)}`;
  const ks = [0, 1, 2, 3, 4, 5];
  return (
    <svg
      viewBox="0 0 320 280"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="1 目もり 1 センチメートルの方眼。直角をはさむ 2 辺が 4 目もりと 1 目もりの直角三角形があり、その斜めの辺を 1 辺とする傾いた正方形がかいてある。正方形の面積ははてなのまま"
    >
      {ks.map((k) => (
        <g key={k}>
          <line x1={X(k)} y1={Y(0)} x2={X(k)} y2={Y(5)} stroke={muted} strokeWidth="0.6" />
          <line x1={X(0)} y1={Y(k)} x2={X(5)} y2={Y(k)} stroke={muted} strokeWidth="0.6" />
        </g>
      ))}
      <polygon points={`${P(1, 0)} ${P(5, 1)} ${P(4, 5)} ${P(0, 4)}`} fill={fill} stroke={accent} strokeWidth="2" />
      <polygon points={`${P(1, 0)} ${P(5, 0)} ${P(5, 1)}`} fill={tri} stroke={stroke} strokeWidth="1.6" />
      <RightMark v={[X(5), Y(0)]} u1={[-1, 0]} u2={[0, -1]} s={9} />
      <text x={X(3)} y={Y(0) + 16} fontSize="12" fill={stroke} textAnchor="middle">4 cm</text>
      <text x={X(5) + 6} y={Y(0.5) + 4} fontSize="12" fill={stroke}>1 cm</text>
      <text x={X(2.5)} y={Y(2.5) + 6} fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">面積 ?</text>
      <text x={X(5)} y={Y(5) - 6} fontSize="12" fill={muted} textAnchor="end">1 目もり 1 cm</text>
      <text x={160} y={270} fontSize="11" fill={muted} textAnchor="middle">直角をはさむ辺は 4 cm と 1 cm。傾いた正方形の面積は？</text>
    </svg>
  );
}

/** 系列45 step5：直角をはさむ辺 5 cm（横）と 2 cm（たて）の直角三角形。斜辺は「? cm」。 */
export function Ms45Irrational() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const u = 50;
  const C: [number, number] = [300, 125]; // 直角
  const B: [number, number] = [C[0] - 5 * u, C[1]];
  const A: [number, number] = [C[0], C[1] - 2 * u];
  // 斜辺の外側（左上）へ出す法線
  const dx = A[0] - B[0];
  const dy = A[1] - B[1];
  const len = Math.hypot(dx, dy);
  const nx = dy / len; // (dy, -dx)/len は左上向き
  const ny = -dx / len;
  const mx = (A[0] + B[0]) / 2 + nx * 18;
  const my = (A[1] + B[1]) / 2 + ny * 18;
  return (
    <svg
      viewBox="0 0 340 180"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="直角三角形。直角をはさむ横の辺が 5 センチメートル、たての辺が 2 センチメートル。斜辺の長さははてなのまま"
    >
      <polygon points={`${B[0]},${B[1]} ${C[0]},${C[1]} ${A[0]},${A[1]}`} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={B[0]} y1={B[1]} x2={A[0]} y2={A[1]} stroke={accent} strokeWidth="2.4" />
      <RightMark v={C} u1={[-1, 0]} u2={[0, -1]} />
      <text x={(B[0] + C[0]) / 2} y={C[1] + 18} fontSize="13" fill={stroke} textAnchor="middle">5 cm</text>
      <text x={C[0] + 8} y={(A[1] + C[1]) / 2 + 5} fontSize="13" fill={stroke}>2 cm</text>
      <text x={mx} y={my} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">? cm</text>
      <text x={170} y={170} fontSize="11" fill={muted} textAnchor="middle">直角をはさむ辺は 5 cm と 2 cm。斜辺の長さは？</text>
    </svg>
  );
}

/** 系列45 step10・derivation：1 辺 7 cm の正方形 ABCD（A 左上・B 右上・C 右下・D 左下）。AP=BQ=CR=DS=3。傾いた正方形 PQRS の面積は「?」。 */
export function Ms45SquareProof() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const tri = "color-mix(in oklch, var(--foreground) 12%, transparent)";
  const u = 30;
  const ox = 60;
  const oy = 30; // A の位置（左上）
  // 数学座標 (x 右, y 下) で A(0,0) B(7,0) C(7,7) D(0,7)
  const Q = (x: number, y: number): [number, number] => [ox + u * x, oy + u * y];
  const A = Q(0, 0);
  const B = Q(7, 0);
  const C = Q(7, 7);
  const D = Q(0, 7);
  const P = Q(3, 0);
  const Qp = Q(7, 3);
  const R = Q(4, 7);
  const S = Q(0, 4);
  const pt = (p: [number, number]) => `${p[0]},${p[1]}`;
  return (
    <svg
      viewBox="0 0 330 290"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="1 辺 7 センチメートルの正方形 ABCD。各辺の上の点 P、Q、R、S が、頂点から 3 センチメートルと 4 センチメートルに辺を分けている。P、Q、R、S を結ぶと中に傾いた正方形ができ、まわりの四すみに直角三角形が 4 つある。傾いた正方形の面積ははてなのまま"
    >
      <polygon points={`${pt(A)} ${pt(P)} ${pt(S)}`} fill={tri} />
      <polygon points={`${pt(B)} ${pt(Qp)} ${pt(P)}`} fill={tri} />
      <polygon points={`${pt(C)} ${pt(R)} ${pt(Qp)}`} fill={tri} />
      <polygon points={`${pt(D)} ${pt(S)} ${pt(R)}`} fill={tri} />
      <rect x={A[0]} y={A[1]} width={7 * u} height={7 * u} fill="none" stroke={stroke} strokeWidth="1.6" />
      <polygon points={`${pt(P)} ${pt(Qp)} ${pt(R)} ${pt(S)}`} fill={fill} stroke={accent} strokeWidth="2.2" />
      {/* 頂点名 */}
      <text x={A[0] - 8} y={A[1] - 4} fontSize="13" fill={stroke} textAnchor="end">A</text>
      <text x={B[0] + 8} y={B[1] - 4} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] + 8} y={C[1] + 14} fontSize="13" fill={stroke}>C</text>
      <text x={D[0] - 8} y={D[1] + 14} fontSize="13" fill={stroke} textAnchor="end">D</text>
      <text x={P[0]} y={P[1] - 7} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">P</text>
      <text x={Qp[0] + 8} y={Qp[1] + 5} fontSize="13" fill={accent} fontWeight="700">Q</text>
      <text x={R[0]} y={R[1] + 17} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">R</text>
      <text x={S[0] - 8} y={S[1] + 5} fontSize="13" fill={accent} textAnchor="end" fontWeight="700">S</text>
      {/* 辺の長さ（外側） */}
      <text x={(A[0] + P[0]) / 2} y={A[1] - 7} fontSize="11" fill={muted} textAnchor="middle">3</text>
      <text x={(P[0] + B[0]) / 2} y={A[1] - 7} fontSize="11" fill={muted} textAnchor="middle">4</text>
      <text x={B[0] + 8} y={(B[1] + Qp[1]) / 2 + 4} fontSize="11" fill={muted}>3</text>
      <text x={B[0] + 8} y={(Qp[1] + C[1]) / 2 + 4} fontSize="11" fill={muted}>4</text>
      <text x={(C[0] + R[0]) / 2} y={C[1] + 16} fontSize="11" fill={muted} textAnchor="middle">3</text>
      <text x={(R[0] + D[0]) / 2} y={C[1] + 16} fontSize="11" fill={muted} textAnchor="middle">4</text>
      <text x={D[0] - 8} y={(D[1] + S[1]) / 2 + 4} fontSize="11" fill={muted} textAnchor="end">3</text>
      <text x={D[0] - 8} y={(S[1] + A[1]) / 2 + 4} fontSize="11" fill={muted} textAnchor="end">4</text>
      <text x={ox + 3.5 * u} y={oy + 3.5 * u + 6} fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">面積 ?</text>
      <text x={165} y={283} fontSize="11" fill={muted} textAnchor="middle">大きな正方形から、四すみの三角形を除くと？（単位は cm）</text>
    </svg>
  );
}

/** derivation：∠C=90° の直角三角形 ABC と、C から斜辺 AB への垂線 CD。BC=a・CA=b・AB=c・BD=x・DA=y。 */
export function Ms45SimilarProof() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 12%, transparent)";
  // 直角三角形：C(290,190)、B(50,190)、A(290,10)。BC=240、CA=180、AB=300。
  const C: [number, number] = [290, 190];
  const B: [number, number] = [50, 190];
  const A: [number, number] = [290, 10];
  // 垂線の足 D：B + t(A−B)、t = BC²/AB² = 240²/300² = 0.64
  const t = (240 * 240) / (300 * 300);
  const D: [number, number] = [B[0] + t * (A[0] - B[0]), B[1] + t * (A[1] - B[1])];
  const ab: [number, number] = [(A[0] - B[0]) / 300, (A[1] - B[1]) / 300];
  const dc0 = [C[0] - D[0], C[1] - D[1]];
  const dcl = Math.hypot(dc0[0], dc0[1]);
  const dc: [number, number] = [dc0[0] / dcl, dc0[1] / dcl];
  return (
    <svg
      viewBox="0 0 340 240"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="角 C が直角の直角三角形 ABC。C から斜辺 AB に垂線 CD をひいている。BC は a、CA は b、AB は c。斜辺は D で、B 側の x と A 側の y に分かれている"
    >
      <polygon points={`${B[0]},${B[1]} ${C[0]},${C[1]} ${A[0]},${A[1]}`} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke={accent} strokeWidth="1.8" />
      <RightMark v={C} u1={[-1, 0]} u2={[0, -1]} />
      <RightMark v={D} u1={[-ab[0], -ab[1]]} u2={dc} s={9} />
      <text x={B[0] - 6} y={B[1] + 14} fontSize="13" fill={stroke} textAnchor="end">B</text>
      <text x={C[0] + 6} y={C[1] + 14} fontSize="13" fill={stroke}>C</text>
      <text x={A[0] + 6} y={A[1] + 4} fontSize="13" fill={stroke}>A</text>
      <text x={D[0] - 8} y={D[1] - 6} fontSize="13" fill={accent} textAnchor="end" fontWeight="700">D</text>
      <text x={(B[0] + C[0]) / 2} y={C[1] + 18} fontSize="13" fill={stroke} textAnchor="middle" fontStyle="italic">a</text>
      <text x={C[0] + 10} y={(A[1] + C[1]) / 2 + 5} fontSize="13" fill={stroke} fontStyle="italic">b</text>
      <text x={(B[0] + D[0]) / 2 - 10} y={(B[1] + D[1]) / 2 - 8} fontSize="13" fill={muted} fontStyle="italic">x</text>
      <text x={(D[0] + A[0]) / 2 - 10} y={(D[1] + A[1]) / 2 - 8} fontSize="13" fill={muted} fontStyle="italic">y</text>
      <text x={170} y={232} fontSize="11" fill={muted} textAnchor="middle">斜辺 AB の長さは c ＝ x ＋ y。隠れた相似な三角形はどれ？</text>
    </svg>
  );
}

/** 辞書「三平方の定理の逆」：3 辺 5 cm・12 cm・13 cm の三角形。13 cm の辺に向かい合う角は「?」。 */
export function Ms45Converse() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 12%, transparent)";
  const u = 20;
  const C: [number, number] = [290, 125]; // 13 の辺に向かい合う頂点
  const B: [number, number] = [C[0] - 12 * u, C[1]];
  const A: [number, number] = [C[0], C[1] - 5 * u];
  return (
    <svg
      viewBox="0 0 340 165"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="3 辺が 5 センチメートル、12 センチメートル、13 センチメートルの三角形。13 センチメートルの辺に向かい合う角に、はてなの印がある"
    >
      <polygon points={`${B[0]},${B[1]} ${C[0]},${C[1]} ${A[0]},${A[1]}`} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <path d={`M ${C[0] - 16} ${C[1]} A 16 16 0 0 1 ${C[0]} ${C[1] - 16}`} fill="none" stroke={accent} strokeWidth="1.6" />
      <text x={C[0] - 22} y={C[1] - 14} fontSize="14" fill={accent} textAnchor="end" fontWeight="700">?</text>
      <text x={(B[0] + C[0]) / 2} y={C[1] + 18} fontSize="13" fill={stroke} textAnchor="middle">12 cm</text>
      <text x={C[0] + 8} y={(A[1] + C[1]) / 2 + 5} fontSize="13" fill={stroke}>5 cm</text>
      <text x={(A[0] + B[0]) / 2 - 10} y={(A[1] + B[1]) / 2 - 10} fontSize="13" fill={stroke} textAnchor="middle">13 cm</text>
      <text x={170} y={158} fontSize="11" fill={muted} textAnchor="middle">分度器を使わずに、この角の大きさが言える？</text>
    </svg>
  );
}
