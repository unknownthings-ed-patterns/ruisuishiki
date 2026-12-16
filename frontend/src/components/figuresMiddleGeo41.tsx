/**
 * 中学幾何 系列41「相似な図形の面積比と体積比」の図（背骨 docs/middle_geo_taikei2_design.md 系列41）。
 * マーカー：<<MS41_PAIR>>（step1）・<<MS41_CONES>>（step5）・<<MS41_STRIPS>>（step9・derivation）。
 * <<MS41_GRID>> は derivation と辞書「面積比」、<<MS41_CUBES>> は derivation と辞書「体積比」用（step には置かない）。
 * step に置く図には、問うている値（面積・体積）を書かない。
 */

/** 系列41 step1：相似比 3:5 の 2 つの三角形。もとの形 B(0,0) C(5,0) A(1.5,3) を 24px／40px で描く。小さいほう 27 cm²、大きいほうは「?」。 */
export function Ms41Pair() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const base = "color-mix(in oklch, var(--muted) 18%, transparent)";
  const by = 180;
  // 小：1 単位 24px、B を x=24 に
  const s1 = 24;
  const bx1 = 24;
  const sm = [
    [bx1, by],
    [bx1 + 5 * s1, by],
    [bx1 + 1.5 * s1, by - 3 * s1],
  ];
  // 大：1 単位 40px、B を x=180 に
  const s2 = 40;
  const bx2 = 180;
  const lg = [
    [bx2, by],
    [bx2 + 5 * s2, by],
    [bx2 + 1.5 * s2, by - 3 * s2],
  ];
  const pts = (p: number[][]) => p.map((q) => q.join(",")).join(" ");
  return (
    <svg
      viewBox="0 0 400 230"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="形が同じで大きさのちがう三角形が 2 つ。相似比は 3 対 5。小さいほうの中に面積 27 平方センチメートル、大きいほうの中ははてなのまま"
    >
      <polygon points={pts(sm)} fill={base} stroke={stroke} strokeWidth="1.6" />
      <polygon points={pts(lg)} fill={fill} stroke={accent} strokeWidth="2" />
      <text x={bx1 + 2.2 * s1} y={by - 0.9 * s1} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">27 cm²</text>
      <text x={bx2 + 2.2 * s2} y={by - 0.9 * s2} fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">? cm²</text>
      <text x={200} y={24} fontSize="14" fill={stroke} textAnchor="middle" fontWeight="700">相似比 3 : 5</text>
      <text x={bx1 + 2.5 * s1} y={by + 16} fontSize="11" fill={muted} textAnchor="middle">小さいほう</text>
      <text x={bx2 + 2.5 * s2} y={by + 16} fontSize="11" fill={muted} textAnchor="middle">大きいほう</text>
      <text x={200} y={222} fontSize="11" fill={muted} textAnchor="middle">小さいほうの面積は 27 cm²。大きいほうは何 cm²？</text>
    </svg>
  );
}

/** 円錐 1 つ（底面の楕円の奥側は点線）。 */
function Cone({ cx, cy, r, h, color, fill }: { cx: number; cy: number; r: number; h: number; color: string; fill: string }) {
  const ry = r / 4;
  const apexY = cy - h;
  return (
    <g>
      <path
        d={`M ${cx - r},${cy} L ${cx},${apexY} L ${cx + r},${cy} A ${r} ${ry} 0 0 1 ${cx - r},${cy} Z`}
        fill={fill}
        stroke="none"
      />
      <line x1={cx - r} y1={cy} x2={cx} y2={apexY} stroke={color} strokeWidth="1.8" />
      <line x1={cx + r} y1={cy} x2={cx} y2={apexY} stroke={color} strokeWidth="1.8" />
      <path d={`M ${cx - r},${cy} A ${r} ${ry} 0 0 0 ${cx + r},${cy}`} fill="none" stroke={color} strokeWidth="1.8" />
      <path d={`M ${cx + r},${cy} A ${r} ${ry} 0 0 0 ${cx - r},${cy}`} fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={cx} y2={apexY} stroke={color} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={color} strokeWidth="1" strokeDasharray="3 3" />
    </g>
  );
}

/** 系列41 step5：相似比 2:3 の 2 つの円錐（半径 2・高さ 3 と 半径 3・高さ 4.5、1 単位 20px）。小さいほう 16 cm³、大きいほうは「?」。 */
export function Ms41Cones() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const base = "color-mix(in oklch, var(--muted) 18%, transparent)";
  const u = 20;
  const cy = 190;
  return (
    <svg
      viewBox="0 0 380 240"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="形が同じで大きさのちがう円錐が 2 つ。相似比は 2 対 3。小さいほうの体積は 16 立方センチメートル、大きいほうの体積ははてなのまま"
    >
      <Cone cx={100} cy={cy} r={2 * u} h={3 * u} color={stroke} fill={base} />
      <Cone cx={265} cy={cy} r={3 * u} h={4.5 * u} color={accent} fill={fill} />
      <text x={100} y={cy - 3 * u - 12} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">16 cm³</text>
      <text x={265} y={cy - 4.5 * u - 12} fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">? cm³</text>
      <text x={190} y={24} fontSize="14" fill={stroke} textAnchor="middle" fontWeight="700">相似比 2 : 3</text>
      <text x={190} y={232} fontSize="11" fill={muted} textAnchor="middle">小さいほうの体積は 16 cm³。大きいほうは何 cm³？</text>
    </svg>
  );
}

/** 系列41 step9：△ABC の辺 AB を 4 等分し、BC に平行な 3 本の直線で 4 つの部分に分ける。A から 3 番目の部分に「?」。 */
export function Ms41Strips() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 18%, transparent)";
  const A = [170, 24];
  const B = [40, 224];
  const C = [320, 224];
  const lerp = (P: number[], Q: number[], t: number) => [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])];
  const P = [1, 2, 3].map((k) => lerp(A, B, k / 4));
  const Q = [1, 2, 3].map((k) => lerp(A, C, k / 4));
  // AB に垂直な単位ベクトル（等分の印）
  const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const nx = (B[1] - A[1]) / len;
  const ny = -(B[0] - A[0]) / len;
  const ticks = [1, 3, 5, 7].map((k) => lerp(A, B, k / 8));
  const band = [P[1], Q[1], Q[2], P[2]].map((p) => p.join(",")).join(" ");
  const qc = lerp(lerp(P[1], Q[1], 0.5), lerp(P[2], Q[2], 0.5), 0.5);
  return (
    <svg
      viewBox="0 0 360 270"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形 ABC。辺 AB が 4 つの等しい長さに分けられ、その 3 つの点を通って辺 BC に平行な直線が 3 本ひいてある。三角形は 4 つの部分に分かれ、頂点 A の側から 3 番目の部分に色がついて、はてなと書いてある"
    >
      <polygon points={band} fill={fill} />
      <polygon points={[A, B, C].map((p) => p.join(",")).join(" ")} fill="none" stroke={stroke} strokeWidth="1.6" />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={P[i][0]} y1={P[i][1]} x2={Q[i][0]} y2={Q[i][1]} stroke={i === 0 ? stroke : accent} strokeWidth="1.4" />
      ))}
      {ticks.map((t, i) => (
        <line key={i} x1={t[0] - 5 * nx} y1={t[1] - 5 * ny} x2={t[0] + 5 * nx} y2={t[1] + 5 * ny} stroke={muted} strokeWidth="1.4" />
      ))}
      <text x={qc[0]} y={qc[1] + 6} fontSize="17" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={A[0]} y={A[1] - 6} fontSize="13" fill={stroke} textAnchor="middle">A</text>
      <text x={B[0] - 8} y={B[1] + 14} fontSize="13" fill={stroke} textAnchor="middle">B</text>
      <text x={C[0] + 8} y={C[1] + 14} fontSize="13" fill={stroke} textAnchor="middle">C</text>
      <text x={180} y={258} fontSize="11" fill={muted} textAnchor="middle">△ABC は 96 cm²。AB を 4 等分——3 番目の部分は？</text>
    </svg>
  );
}

/** derivation・辞書「面積比」：1 辺 1 の正方形と、縦も横も 3 倍にした正方形（中に 3×3 の目）。枚数は書かない。 */
export function Ms41Grid() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const base = "color-mix(in oklch, var(--muted) 22%, transparent)";
  const u = 34;
  const x1 = 40;
  const y1 = 40 + 2 * u;
  const x2 = 170;
  const y2 = 40;
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="左に 1 辺 1 の小さな正方形。右に、縦も横も 3 倍にした大きな正方形があり、中は小さな正方形と同じ大きさの目に区切られている"
    >
      <rect x={x1} y={y1} width={u} height={u} fill={base} stroke={stroke} strokeWidth="1.6" />
      <text x={x1 + u / 2} y={y1 + u + 16} fontSize="11" fill={muted} textAnchor="middle">1</text>
      <rect x={x2} y={y2} width={3 * u} height={3 * u} fill={fill} stroke={accent} strokeWidth="2" />
      {[1, 2].map((k) => (
        <g key={k}>
          <line x1={x2 + k * u} y1={y2} x2={x2 + k * u} y2={y2 + 3 * u} stroke={accent} strokeWidth="0.8" />
          <line x1={x2} y1={y2 + k * u} x2={x2 + 3 * u} y2={y2 + k * u} stroke={accent} strokeWidth="0.8" />
        </g>
      ))}
      <text x={x2 + 1.5 * u} y={y2 + 3 * u + 16} fontSize="11" fill={muted} textAnchor="middle">3</text>
      <text x={x2 + 3 * u + 10} y={y2 + 1.5 * u + 4} fontSize="11" fill={muted}>3</text>
      <line x1={x1 + u + 10} y1={y1 + u / 2} x2={x2 - 12} y2={y1 + u / 2} stroke={muted} strokeWidth="1.2" />
      <polygon points={`${x2 - 12},${y1 + u / 2} ${x2 - 19},${y1 + u / 2 - 4} ${x2 - 19},${y1 + u / 2 + 4}`} fill={muted} />
      <text x={170} y={192} fontSize="11" fill={muted} textAnchor="middle">縦も横も 3 倍——もとの正方形は何枚入る？</text>
    </svg>
  );
}

/** derivation・辞書「体積比」：1 辺 1 の立方体と、縦・横・高さとも 2 倍にした立方体（見える 3 面に 2×2 の目）。個数は書かない。 */
export function Ms41Cubes() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const base = "color-mix(in oklch, var(--muted) 22%, transparent)";
  const s = 36;
  const c = Math.cos(Math.PI / 6);
  // 等角投影：(x, y, z) → 画面。x は右下、y は左下、z は上
  const proj = (ox: number, oy: number) => (x: number, y: number, z: number) => [ox + (x - y) * c * s, oy + (x + y) * 0.5 * s - z * s];
  const cube = (ox: number, oy: number, n: number, color: string, f: string) => {
    const p = proj(ox, oy);
    const pt = (q: number[]) => q.join(",");
    const top = [p(0, 0, n), p(n, 0, n), p(n, n, n), p(0, n, n)];
    const right = [p(n, 0, n), p(n, n, n), p(n, n, 0), p(n, 0, 0)];
    const left = [p(0, n, n), p(n, n, n), p(n, n, 0), p(0, n, 0)];
    const lines: number[][][] = [];
    for (let k = 1; k < n; k++) {
      lines.push([p(k, 0, n), p(k, n, n)], [p(0, k, n), p(n, k, n)]);
      lines.push([p(n, k, n), p(n, k, 0)], [p(n, 0, k), p(n, n, k)]);
      lines.push([p(k, n, n), p(k, n, 0)], [p(0, n, k), p(n, n, k)]);
    }
    return (
      <g>
        {[top, right, left].map((face, i) => (
          <polygon key={i} points={face.map(pt).join(" ")} fill={f} stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
        ))}
        {lines.map((l, i) => (
          <line key={i} x1={l[0][0]} y1={l[0][1]} x2={l[1][0]} y2={l[1][1]} stroke={color} strokeWidth="0.8" />
        ))}
      </g>
    );
  };
  return (
    <svg
      viewBox="0 0 340 220"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="左に 1 辺 1 の小さな立方体。右に、縦・横・高さとも 2 倍にした大きな立方体があり、見えている 3 つの面が小さな立方体と同じ大きさの目に区切られている"
    >
      {/* 大きいほうの上面のてっぺん p(0,0,2) は y＝92−72＝20、底の p(2,2,0) は y＝92＋72＝164。小さいほうも底を 164 にそろえる */}
      {cube(70, 128, 1, stroke, base)}
      {cube(225, 92, 2, accent, fill)}
      <line x1={112} y1={140} x2={150} y2={140} stroke={muted} strokeWidth="1.2" />
      <polygon points="150,140 143,136 143,144" fill={muted} />
      <text x={170} y={212} fontSize="11" fill={muted} textAnchor="middle">縦・横・高さとも 2 倍——もとの立方体は何個入る？</text>
    </svg>
  );
}
