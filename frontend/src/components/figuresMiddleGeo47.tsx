/**
 * 中学幾何 系列47「三平方の定理と空間図形」の図（背骨 docs/middle_geo_taikei2_design.md 系列47）。
 * マーカー：<<MS47_CUBOID>>（step1）・<<MS47_PYRAMID>>（step4・derivation）・<<MS47_CUBE_PATH>>（step8・derivation）。
 *   derivation・辞書用：<<MS47_CUBOID_ABC>>（derivation・辞書「空間の対角線」）・<<MS47_NET>>（derivation・辞書「最短距離」）・
 *   <<MS47_TETRA>>（derivation）。
 * 立体は 3 次元座標（x 右・y 上・z 奥）から斜投影で計算して置く。step に置く図には、問うている値を書かない。
 */

const FG = "var(--foreground)";
const AC = "var(--accent)";
const MU = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";
const FILL2 = "color-mix(in oklch, var(--muted) 20%, transparent)";

type Pt = [number, number];

/** 斜投影：x 右・y 上・z 奥。奥行きは右上 30° に 0.5 倍。 */
function obl(ox: number, oy: number, u: number) {
  const c = Math.cos(Math.PI / 6) * 0.5;
  const s = Math.sin(Math.PI / 6) * 0.5;
  return (x: number, y: number, z: number): Pt => [ox + u * (x + c * z), oy - u * (y + s * z)];
}

const pts = (ps: Pt[]) => ps.map((p) => `${p[0]},${p[1]}`).join(" ");
const solid = { stroke: FG, strokeWidth: 1.4 };
const hidden = { stroke: FG, strokeWidth: 1, strokeDasharray: "4 3" };
const Ln = (a: Pt, b: Pt, props: Record<string, unknown>) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} {...props} />;
const Tx = (p: Pt, s: string, dx: number, dy: number, props: Record<string, unknown> = {}) => (
  <text x={p[0] + dx} y={p[1] + dy} fontSize="13" fill={FG} textAnchor="middle" {...props}>{s}</text>
);
const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/** 直方体 ABCD-EFGH（上の面 ABCD、A の真下が E、G は A からいちばん遠い頂点）。W=AB, D=AD, H=AE。 */
function cuboid(ox: number, oy: number, u: number, W: number, D: number, H: number) {
  const p = obl(ox, oy, u);
  return {
    A: p(0, H, 0), B: p(W, H, 0), C: p(W, H, D), D: p(0, H, D),
    E: p(0, 0, 0), F: p(W, 0, 0), G: p(W, 0, D), H: p(0, 0, D),
  };
}
type Cub = ReturnType<typeof cuboid>;

function CuboidEdges({ P }: { P: Cub }) {
  return (
    <g>
      {Ln(P.E, P.H, hidden)}
      {Ln(P.H, P.G, hidden)}
      {Ln(P.D, P.H, hidden)}
      {Ln(P.A, P.B, solid)}
      {Ln(P.B, P.C, solid)}
      {Ln(P.C, P.D, solid)}
      {Ln(P.D, P.A, solid)}
      {Ln(P.E, P.F, solid)}
      {Ln(P.F, P.G, solid)}
      {Ln(P.A, P.E, solid)}
      {Ln(P.B, P.F, solid)}
      {Ln(P.C, P.G, solid)}
    </g>
  );
}

function CuboidLabels({ P, thin = false }: { P: Cub; thin?: boolean }) {
  // thin：上の面が薄い（奥行きが小さい）直方体では、B を BF と CG のあいだへ、H を左へずらして辺との重なりを避ける
  return (
    <g>
      {Tx(P.A, "A", -10, -4)}
      {thin ? Tx(P.B, "B", 10, 16) : Tx(P.B, "B", 2, -8)}
      {Tx(P.C, "C", 9, -4)}
      {Tx(P.D, "D", -6, -8)}
      {Tx(P.E, "E", -10, 12)}
      {Tx(P.F, "F", 2, 16)}
      {Tx(P.G, "G", 11, 8)}
      {thin ? Tx(P.H, "H", -14, -4) : Tx(P.H, "H", -11, 4)}
    </g>
  );
}

/** 系列47 step1：たて 3・よこ 4・高さ 12 の直方体。対角線 AG に色、長さは「?」。 */
export function Ms47Cuboid() {
  const P = cuboid(140, 222, 15, 4, 3, 12);
  const m = mid(P.A, P.G);
  return (
    <svg viewBox="0 0 360 270" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="たて 3 センチメートル、よこ 4 センチメートル、高さ 12 センチメートルの細長い直方体 ABCD-EFGH。上の面が ABCD で、A の真下が E。頂点 A から、いちばん遠い頂点 G へ、直方体の中を通る線分 AG がひいてあり、長さははてなのまま">
      <CuboidEdges P={P} />
      {Ln(P.A, P.G, { stroke: AC, strokeWidth: 2.4 })}
      <CuboidLabels P={P} thin />
      {Tx(mid(P.E, P.F), "4 cm", 0, 18, { fontSize: "12" })}
      {Tx(mid(P.F, P.G), "3 cm", 30, 20, { fontSize: "12" })}
      {Tx(mid(P.A, P.E), "12 cm", -30, 4, { fontSize: "12" })}
      {Tx(m, "?", 14, 4, { fill: AC, fontSize: "16", fontWeight: "700" })}
      <text x={180} y={262} fontSize="11" fill={MU} textAnchor="middle">たて 3 cm・よこ 4 cm・高さ 12 cm。対角線 AG は何 cm？</text>
    </svg>
  );
}

/** derivation・辞書「空間の対角線」：辺 a・b・c の直方体。底面の直角三角形 EFG と縦の切り口の直角三角形 AEG。 */
export function Ms47CuboidAbc() {
  const P = cuboid(70, 190, 32, 6, 4, 3.4);
  return (
    <svg viewBox="0 0 360 240" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="辺の長さが a、b、c の直方体 ABCD-EFGH。底面の直角三角形 EFG と、A、E、G を通る切り口の直角三角形 AEG に色がついている。対角線 AG は 2 つの直角三角形をつないで測れる">
      <polygon points={pts([P.E, P.F, P.G])} fill={FILL2} />
      <polygon points={pts([P.A, P.E, P.G])} fill={FILL} />
      <CuboidEdges P={P} />
      {Ln(P.E, P.G, { stroke: MU, strokeWidth: 1.4 })}
      {Ln(P.A, P.G, { stroke: AC, strokeWidth: 2.4 })}
      <CuboidLabels P={P} />
      {Tx(mid(P.E, P.F), "a", 0, 18, { fontStyle: "italic" })}
      {Tx(mid(P.F, P.G), "b", 14, 10, { fontStyle: "italic" })}
      {Tx(mid(P.A, P.E), "c", -12, 4, { fontStyle: "italic" })}
      <text x={180} y={232} fontSize="11" fill={MU} textAnchor="middle">底面で 1 回、縦の切り口で 1 回——直角三角形を 2 回つなぐ</text>
    </svg>
  );
}

/** 系列47 step4：底面 1 辺 8・側辺 9 の正四角錐 O-ABCD。H は底面の中心。高さ OH は「?」。 */
export function Ms47Pyramid() {
  const p = obl(95, 215, 20);
  const A = p(0, 0, 0), B = p(8, 0, 0), C = p(8, 0, 8), D = p(0, 0, 8), O = p(4, 7, 4), H = p(4, 0, 4);
  return (
    <svg viewBox="0 0 360 260" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="正四角錐 O-ABCD の見取図。底面は 1 辺 8 センチメートルの正方形 ABCD で、側面の辺 OA、OB、OC、OD はどれも 9 センチメートル。頂点 O から底面に垂線がおりていて、底面との交点が H。高さ OH ははてなのまま">
      {Ln(D, A, hidden)}
      {Ln(D, C, hidden)}
      {Ln(O, D, hidden)}
      {Ln(A, B, solid)}
      {Ln(B, C, solid)}
      {Ln(O, A, solid)}
      {Ln(O, B, solid)}
      {Ln(O, C, solid)}
      {Ln(O, H, { stroke: AC, strokeWidth: 2, strokeDasharray: "5 3" })}
      <circle cx={H[0]} cy={H[1]} r="2.8" fill={AC} />
      {Tx(O, "O", 0, -8)}
      {Tx(A, "A", -10, 10)}
      {Tx(B, "B", 4, 16)}
      {Tx(C, "C", 10, 6)}
      {Tx(D, "D", -10, -4)}
      {Tx(H, "H", 4, 16, { fontSize: "12" })}
      {Tx(mid(A, B), "8 cm", 0, 18, { fontSize: "12" })}
      {Tx(mid(B, C), "8 cm", 24, 12, { fontSize: "12" })}
      {Tx(mid(O, A), "9 cm", -22, 0, { fontSize: "12" })}
      {Tx(mid(O, H), "?", 10, 0, { fill: AC, fontSize: "16", fontWeight: "700" })}
      <text x={180} y={252} fontSize="11" fill={MU} textAnchor="middle">底面は 1 辺 8 cm の正方形、側面の辺はどれも 9 cm。高さ OH は？</text>
    </svg>
  );
}

/** 系列47 step8：1 辺 6 の立方体。A と G に点。中を通る対角線は「通れない」として薄く示す。表面の道は描かない。 */
export function Ms47CubePath() {
  const P = cuboid(100, 226, 26, 6, 6, 6);
  return (
    <svg viewBox="0 0 360 282" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="1 辺 6 センチメートルの立方体 ABCD-EFGH。上の面が ABCD で、A の真下が E。頂点 A と、いちばん遠い頂点 G に点がある。立方体の中を通る線分 AG は薄い点線で、中は通れないと書いてある">
      <CuboidEdges P={P} />
      {Ln(P.A, P.G, { stroke: MU, strokeWidth: 1, strokeDasharray: "2 4" })}
      <circle cx={P.A[0]} cy={P.A[1]} r="4" fill={AC} />
      <circle cx={P.G[0]} cy={P.G[1]} r="4" fill={AC} />
      <CuboidLabels P={P} />
      {Tx(mid(P.E, P.F), "6 cm", 0, 18, { fontSize: "12" })}
      <text x={210} y={204} fontSize="11" fill={MU} textAnchor="middle">中は通れない</text>
      <text x={180} y={274} fontSize="11" fill={MU} textAnchor="middle">表面の上だけで A から G へ——いちばん短い道は？</text>
    </svg>
  );
}

/** derivation・辞書「最短距離」：前の面 ABFE と右の面 BCGF を辺 BF で 1 枚に広げた図。A と G を結ぶ線分。数値は書かない。 */
export function Ms47Net() {
  const x0 = 40, x1 = 170, x2 = 320, yT = 40, yB = 150;
  const A: Pt = [x0, yT], B: Pt = [x1, yT], C: Pt = [x2, yT], E: Pt = [x0, yB], F: Pt = [x1, yB], G: Pt = [x2, yB];
  const t = (yT + ((yB - yT) * (x1 - x0)) / (x2 - x0));
  const Pp: Pt = [x1, t];
  return (
    <svg viewBox="0 0 360 200" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="直方体の前の面 ABFE と右の面 BCGF を、辺 BF でつないで 1 枚の長方形に広げた図。A は左上、G は右下。A と G を結ぶまっすぐな線分が、辺 BF を横切っている">
      <rect x={x0} y={yT} width={x2 - x0} height={yB - yT} fill={FILL2} stroke={FG} strokeWidth="1.4" />
      {Ln(B, F, { stroke: FG, strokeWidth: 1, strokeDasharray: "4 3" })}
      {Ln(A, G, { stroke: AC, strokeWidth: 2.4 })}
      <circle cx={Pp[0]} cy={Pp[1]} r="3" fill={AC} />
      {Tx(A, "A", -8, -6)}
      {Tx(B, "B", 0, -8)}
      {Tx(C, "C", 8, -6)}
      {Tx(E, "E", -8, 16)}
      {Tx(F, "F", 0, 18)}
      {Tx(G, "G", 8, 16)}
      <text x={(x0 + x1) / 2} y={yB - 10} fontSize="11" fill={MU} textAnchor="middle">前の面</text>
      <text x={(x1 + x2) / 2 + 30} y={yT + 22} fontSize="11" fill={MU} textAnchor="middle">右の面</text>
      <text x={180} y={190} fontSize="11" fill={MU} textAnchor="middle">広げた平面の上では、まっすぐな線分がいちばん短い</text>
    </svg>
  );
}

/** derivation：1 辺 6 の正四面体 ABCD。H は底面 BCD の中心、M は辺 CD の中点。A・B・M を通る切り口に色。 */
export function Ms47Tetra() {
  const p = obl(80, 222, 30);
  const r3 = Math.sqrt(3);
  // D が手前、B・C が奥。H は底面の中心、M は CD の中点。
  const B = p(0, 0, 3 * r3), C = p(6, 0, 3 * r3), D = p(3, 0, 0), H = p(3, 0, 2 * r3), A = p(3, 2 * Math.sqrt(6), 2 * r3), M = p(4.5, 0, 1.5 * r3);
  return (
    <svg viewBox="0 0 360 260" className="w-full h-auto" style={{ maxWidth: 360 }} role="img"
      aria-label="1 辺 6 センチメートルの正四面体 ABCD。底面は正三角形 BCD。辺 CD の中点を M、底面の中心を H とする。A、B、M を通る切り口の三角形に色がつき、A から H への高さの線が点線でおりている">
      <polygon points={pts([A, B, M])} fill={FILL} />
      {Ln(B, C, hidden)}
      {Ln(B, M, { stroke: MU, strokeWidth: 1.2, strokeDasharray: "4 3" })}
      {Ln(A, M, { stroke: MU, strokeWidth: 1.2 })}
      {Ln(A, H, { stroke: AC, strokeWidth: 2, strokeDasharray: "5 3" })}
      {Ln(B, D, solid)}
      {Ln(C, D, solid)}
      {Ln(A, B, solid)}
      {Ln(A, C, solid)}
      {Ln(A, D, solid)}
      <circle cx={H[0]} cy={H[1]} r="2.8" fill={AC} />
      <circle cx={M[0]} cy={M[1]} r="2.8" fill={FG} />
      {Tx(A, "A", 0, -8)}
      {Tx(B, "B", -10, -2)}
      {Tx(C, "C", 10, -2)}
      {Tx(D, "D", 0, 18)}
      {Tx(H, "H", -10, 14, { fontSize: "12" })}
      {Tx(M, "M", 14, 6, { fontSize: "12" })}
      {Tx(mid(B, D), "6 cm", -18, 12, { fontSize: "12" })}
      <text x={180} y={252} fontSize="11" fill={MU} textAnchor="middle">底面の中心 H までの長さがわかれば、高さ AH が出る</text>
    </svg>
  );
}
