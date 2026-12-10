/**
 * 中学代数 系列26「放物線と直線」の図（背骨 docs/middle_quadfn_design.md 系列26）。
 * マーカー：<<MS26_LEVEL>>（step1）・<<MS26_SLANT>>（step2）・<<MS26_TOUCH>>（step6）。
 * <<MS26_SHARE>>（辞書「共有点」）・<<MS26_TANGENT_EX>>（辞書「接する」）・<<MS26_SLIDE>>（辞書「等積変形」）は step には置かない。
 * step の図には、問うている値（交点の座標・m の値）を書かない。目もりの数も書かない（読み取りで答えが出ないように）。
 * 座標平面は並行実装のため、このファイルの中だけの小さな関数で持つ（背骨 D3）。
 */

type Box = { x0: number; x1: number; y0: number; y1: number; ux: number; uy: number; left: number; top: number };

const px = (b: Box, x: number) => b.left + (x - b.x0) * b.ux;
const py = (b: Box, y: number) => b.top + (b.y1 - y) * b.uy;

const fmt = (n: number) => (n < 0 ? `−${-n}` : `${n}`);

/** 座標軸（矢印・x・y・O）。grid を渡すと方眼、labels を渡すとその目もりに数を書く。 */
function Axes({
  b,
  grid = false,
  xLabels = [],
  yLabels = [],
}: {
  b: Box;
  grid?: boolean;
  xLabels?: number[];
  yLabels?: number[];
}) {
  const stroke = "var(--foreground)";
  const muted = "var(--muted)";
  const xs: number[] = [];
  for (let x = Math.ceil(b.x0); x <= b.x1; x++) xs.push(x);
  const ys: number[] = [];
  for (let y = Math.ceil(b.y0); y <= b.y1; y++) ys.push(y);
  return (
    <g>
      {grid &&
        xs.map((x) => (
          <line key={`gx${x}`} x1={px(b, x)} y1={py(b, b.y0)} x2={px(b, x)} y2={py(b, b.y1)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
        ))}
      {grid &&
        ys.map((y) => (
          <line key={`gy${y}`} x1={px(b, b.x0)} y1={py(b, y)} x2={px(b, b.x1)} y2={py(b, y)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
        ))}
      <line x1={px(b, b.x0)} y1={py(b, 0)} x2={px(b, b.x1) + 10} y2={py(b, 0)} stroke={stroke} strokeWidth="1.3" />
      <line x1={px(b, 0)} y1={py(b, b.y0)} x2={px(b, 0)} y2={py(b, b.y1) - 10} stroke={stroke} strokeWidth="1.3" />
      <polygon points={`${px(b, b.x1) + 14},${py(b, 0)} ${px(b, b.x1) + 6},${py(b, 0) - 4} ${px(b, b.x1) + 6},${py(b, 0) + 4}`} fill={stroke} />
      <polygon points={`${px(b, 0)},${py(b, b.y1) - 14} ${px(b, 0) - 4},${py(b, b.y1) - 6} ${px(b, 0) + 4},${py(b, b.y1) - 6}`} fill={stroke} />
      <text x={px(b, b.x1) + 12} y={py(b, 0) + 16} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={px(b, 0) + 6} y={py(b, b.y1) - 6} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={px(b, 0) - 4} y={py(b, 0) + 13} fontSize="10" fill={stroke} textAnchor="end">O</text>
      {xLabels.map((x) => (
        <g key={`lx${x}`}>
          <line x1={px(b, x)} y1={py(b, 0) - 3} x2={px(b, x)} y2={py(b, 0) + 3} stroke={stroke} strokeWidth="1" />
          <text x={px(b, x)} y={py(b, 0) + 14} fontSize="10" fill={muted} textAnchor="middle">{fmt(x)}</text>
        </g>
      ))}
      {yLabels.map((y) => (
        <g key={`ly${y}`}>
          <line x1={px(b, 0) - 3} y1={py(b, y)} x2={px(b, 0) + 3} y2={py(b, y)} stroke={stroke} strokeWidth="1" />
          <text x={px(b, 0) - 6} y={py(b, y) + 3.5} fontSize="10" fill={muted} textAnchor="end">{fmt(y)}</text>
        </g>
      ))}
    </g>
  );
}

/** y = a x² を、枠の中だけ折れ線でかく。 */
function Parabola({ b, a = 1, color, width = 2 }: { b: Box; a?: number; color: string; width?: number }) {
  const pts: string[] = [];
  const n = 160;
  for (let i = 0; i <= n; i++) {
    const x = b.x0 + ((b.x1 - b.x0) * i) / n;
    const y = a * x * x;
    if (y < b.y0 || y > b.y1) continue;
    pts.push(`${px(b, x).toFixed(1)},${py(b, y).toFixed(1)}`);
  }
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={width} />;
}

/** y = m x + c を、枠の中だけかく。 */
function Line({ b, m, c, color, width = 2, dash }: { b: Box; m: number; c: number; color: string; width?: number; dash?: string }) {
  let lo = b.x0;
  let hi = b.x1;
  if (m !== 0) {
    const xa = (b.y0 - c) / m;
    const xb = (b.y1 - c) / m;
    lo = Math.max(lo, Math.min(xa, xb));
    hi = Math.min(hi, Math.max(xa, xb));
  }
  return (
    <line x1={px(b, lo)} y1={py(b, m * lo + c)} x2={px(b, hi)} y2={py(b, m * hi + c)} stroke={color} strokeWidth={width} strokeDasharray={dash} />
  );
}

/** 白抜きの丸と「?」。座標は書かない。 */
function Unknown({ b, x, y, dx = 8, dy = -8 }: { b: Box; x: number; y: number; dx?: number; dy?: number }) {
  const accent = "var(--accent)";
  return (
    <g>
      <circle cx={px(b, x)} cy={py(b, y)} r={5.5} fill="var(--background)" stroke={accent} strokeWidth="2" />
      <text x={px(b, x) + dx} y={py(b, y) + dy} fontSize="15" fill={accent} fontWeight="700" textAnchor="middle">?</text>
    </g>
  );
}

/** 系列26 step1：y = x² と水平な直線 y = 4。2 つの交点は白丸と「?」だけ（x の目もりの数は書かない）。 */
export function Ms26Level() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -3.2, x1: 3.2, y0: -1, y1: 8, ux: 44, uy: 30, left: 18, top: 26 };
  return (
    <svg
      viewBox="0 0 320 340"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="座標平面に、原点を通り上に開いた放物線 y イコール x の 2 乗と、y 座標が 4 の水平な直線がかかれている。2 つのグラフは左右に 1 つずつ、2 点で交わり、交点には白い丸とはてなだけがついていて、座標は書かれていない"
    >
      <Axes b={b} />
      {/* y = 4 の目もりは、水平な直線と重ならないよう線の上に書く */}
      <line x1={px(b, 0) - 3} y1={py(b, 4)} x2={px(b, 0) + 3} y2={py(b, 4)} stroke={stroke} strokeWidth="1" />
      <text x={px(b, 0) - 6} y={py(b, 4) - 5} fontSize="10" fill={muted} textAnchor="end">4</text>
      <Parabola b={b} color={stroke} />
      <Line b={b} m={0} c={4} color={accent} />
      <Unknown b={b} x={-2} y={4} dx={-10} dy={-10} />
      <Unknown b={b} x={2} y={4} dx={10} dy={-10} />
      <text x={px(b, 1.45)} y={py(b, 7)} fontSize="12" fill={stroke}>y = x²</text>
      <text x={px(b, -3.1)} y={py(b, 4) + 16} fontSize="12" fill={accent}>y = 4</text>
      <text x={160} y={332} fontSize="11" fill={muted} textAnchor="middle">放物線の上にも、直線の上にもある点は？</text>
    </svg>
  );
}

/** 系列26 step2：y = x² と斜めの直線 y = 2x + 8。交点は白丸と「?」だけ。目もりの数は書かない。 */
export function Ms26Slant() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -4, x1: 5, y0: -2, y1: 20, ux: 30, uy: 13, left: 22, top: 24 };
  return (
    <svg
      viewBox="0 0 320 350"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="座標平面に、放物線 y イコール x の 2 乗と、右上がりの直線 y イコール 2x たす 8 がかかれている。2 つのグラフは、y 軸の左側と右側で 1 点ずつ交わる。交点には白い丸とはてなだけがついていて、座標も目もりの数も書かれていない"
    >
      <Axes b={b} />
      <Parabola b={b} color={stroke} />
      <Line b={b} m={2} c={8} color={accent} />
      <Unknown b={b} x={-2} y={4} dx={-12} dy={-6} />
      <Unknown b={b} x={4} y={16} dx={-14} dy={-4} />
      <text x={px(b, -3.9)} y={py(b, 17.5)} fontSize="12" fill={stroke}>y = x²</text>
      <text x={px(b, 1.6)} y={py(b, 19.3)} fontSize="12" fill={accent}>y = 2x + 8</text>
      <text x={160} y={342} fontSize="11" fill={muted} textAnchor="middle">交点の x は、どんな方程式を満たす？</text>
    </svg>
  );
}

/** 系列26 step6：y = x² と、傾き 6 の 2 本の直線 y = 6x（2 点で交わる）と y = 6x − 14（交わらない）。
 *  接する直線（答え m = −9）はかかない。目もりの数も書かない。 */
export function Ms26Touch() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -2, x1: 7, y0: -16, y1: 40, ux: 30, uy: 5, left: 30, top: 24 };
  return (
    <svg
      viewBox="0 0 330 350"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="座標平面に、放物線 y イコール x の 2 乗と、傾きが 6 の平行な 2 本の直線がかかれている。上の直線 y イコール 6x は放物線と 2 点で交わり、下の直線 y イコール 6x ひく 14 は放物線と交わらない。その間に、放物線にちょうど 1 点で触れる直線があるかを問う文がそえられている"
    >
      <Axes b={b} />
      <Parabola b={b} color={stroke} />
      <Line b={b} m={6} c={0} color={accent} />
      <Line b={b} m={6} c={-14} color={accent} dash="6 4" />
      <circle cx={px(b, 0)} cy={py(b, 0)} r={4} fill={accent} />
      <circle cx={px(b, 6)} cy={py(b, 36)} r={4} fill={accent} />
      <text x={px(b, 6.15)} y={py(b, 31)} fontSize="12" fill={accent}>y = 6x</text>
      <text x={px(b, 4.0)} y={py(b, 3)} fontSize="12" fill={accent}>y = 6x − 14</text>
      <text x={px(b, -1.9)} y={py(b, 34)} fontSize="12" fill={stroke}>y = x²</text>
      <text x={px(b, 3.4)} y={py(b, -12)} fontSize="11" fill={muted}>2 本の間を動かすと？</text>
      <text x={165} y={342} fontSize="11" fill={muted} textAnchor="middle">ちょうど 1 点だけで触れる直線は、どこにある？</text>
    </svg>
  );
}

/** 辞書「共有点」：y = x² と y = x は (0, 0) と (1, 1) で交わる。辞書の数値例なので座標を書く。 */
export function Ms26Share() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -1.5, x1: 2, y0: -1, y1: 3, ux: 76, uy: 66, left: 24, top: 24 };
  return (
    <svg
      viewBox="0 0 320 320"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="方眼の座標平面に、放物線 y イコール x の 2 乗と、原点を通る右上がりの直線 y イコール x がかかれている。2 つのグラフは、原点 0 0 と、点 1 1 の 2 点を共有している"
    >
      <Axes b={b} grid xLabels={[-1, 1, 2]} yLabels={[1, 2, 3]} />
      <Parabola b={b} color={stroke} />
      <Line b={b} m={1} c={0} color={accent} />
      <circle cx={px(b, 0)} cy={py(b, 0)} r={5} fill={accent} />
      <circle cx={px(b, 1)} cy={py(b, 1)} r={5} fill={accent} />
      <text x={px(b, 0) + 9} y={py(b, 0) + 16} fontSize="11" fill={accent} fontWeight="700">(0, 0)</text>
      <text x={px(b, 1) + 9} y={py(b, 1) + 14} fontSize="11" fill={accent} fontWeight="700">(1, 1)</text>
      <text x={px(b, 1.25)} y={py(b, 2.8)} fontSize="11" fill={stroke}>y = x²</text>
      <text x={px(b, -1.4)} y={py(b, -0.6)} fontSize="11" fill={accent}>y = x</text>
      <text x={160} y={312} fontSize="11" fill={muted} textAnchor="middle">2 つのグラフの両方に乗っている点</text>
    </svg>
  );
}

/** 辞書「接する」：y = x² と y = −2x − 1 は (−1, 1) の 1 点だけを共有する。辞書の数値例なので座標を書く。 */
export function Ms26TangentEx() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -3, x1: 1.5, y0: -3, y1: 6, ux: 56, uy: 30, left: 30, top: 24 };
  return (
    <svg
      viewBox="0 0 330 330"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="座標平面に、放物線 y イコール x の 2 乗と、右下がりの直線 y イコール マイナス 2x ひく 1 がかかれている。直線は放物線を横切らず、点 マイナス 1 1 の 1 点だけで触れている。その点に接点と書かれている"
    >
      <Axes b={b} xLabels={[-2, -1, 1]} yLabels={[-1, 1, 4]} />
      <Parabola b={b} color={stroke} />
      <Line b={b} m={-2} c={-1} color={accent} />
      <line x1={px(b, -1)} y1={py(b, 1)} x2={px(b, -1)} y2={py(b, 0)} stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <line x1={px(b, -1)} y1={py(b, 1)} x2={px(b, 0)} y2={py(b, 1)} stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <circle cx={px(b, -1)} cy={py(b, 1)} r={5} fill={accent} />
      <text x={px(b, -1) - 10} y={py(b, 1) + 18} fontSize="11" fill={accent} fontWeight="700" textAnchor="end">接点 (−1, 1)</text>
      <text x={px(b, 0.6)} y={py(b, 5.4)} fontSize="11" fill={stroke}>y = x²</text>
      <text x={px(b, 1.0)} y={py(b, -2.6)} fontSize="11" fill={accent}>y = −2x − 1</text>
      <text x={165} y={322} fontSize="11" fill={muted} textAnchor="middle">横切らずに、1 点で触れる</text>
    </svg>
  );
}

/** 辞書「等積変形」：底辺 AB（(0,0)〜(4,0)）が共通で、頂点 P(1, 2) と Q(3, 2) が AB に平行な直線 y = 2 の上にある。 */
export function Ms26Slide() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -1, x1: 5, y0: -1, y1: 3.5, ux: 48, uy: 48, left: 20, top: 24 };
  const A: [number, number] = [0, 0];
  const B: [number, number] = [4, 0];
  const P: [number, number] = [1, 2];
  const Q: [number, number] = [3, 2];
  const tri = (v: [number, number]) => `${px(b, A[0])},${py(b, A[1])} ${px(b, B[0])},${py(b, B[1])} ${px(b, v[0])},${py(b, v[1])}`;
  return (
    <svg
      viewBox="0 0 330 270"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="方眼の座標平面で、x 軸上の点 A 0 0 と点 B 4 0 を結ぶ辺を共通の底辺とする 2 つの三角形 A B P と A B Q がかかれている。P は 1 2、Q は 3 2 で、どちらも AB に平行な直線 y イコール 2 の上にあり、高さが等しい"
    >
      <Axes b={b} grid xLabels={[1, 2, 3, 4]} yLabels={[1, 2, 3]} />
      <Line b={b} m={0} c={2} color={muted} width={1.3} dash="6 4" />
      <polygon points={tri(P)} fill={stroke} fillOpacity="0.08" stroke={stroke} strokeWidth="1.8" />
      <polygon points={tri(Q)} fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.8" />
      {([
        [A, "A", -6, -7],
        [B, "B", 6, 16],
        [P, "P (1, 2)", -4, -8],
        [Q, "Q (3, 2)", 4, -8],
      ] as [[number, number], string, number, number][]).map(([v, s, dx, dy]) => (
        <g key={s}>
          <circle cx={px(b, v[0])} cy={py(b, v[1])} r={3.5} fill={s.startsWith("Q") ? accent : stroke} />
          <text x={px(b, v[0]) + dx} y={py(b, v[1]) + dy} fontSize="11" fill={s.startsWith("Q") ? accent : stroke} textAnchor={dx < 0 ? "end" : "start"}>{s}</text>
        </g>
      ))}
      <text x={px(b, 4.3)} y={py(b, 2) - 6} fontSize="11" fill={muted}>y = 2</text>
      <text x={165} y={262} fontSize="11" fill={muted} textAnchor="middle">底辺は同じ・高さも同じ → 面積は同じ</text>
    </svg>
  );
}
