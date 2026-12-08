/**
 * 中学代数 系列17「方程式のグラフ」の図（背骨 docs/middle_functions_design.md 系列17）。
 * マーカー：<<MS17_POINTS>>（step1）・<<MS17_CROSS>>（step5）・<<MS17_OFFGRID>>（step6）。
 * <<MS17_MEET>> は辞書「交点」用（step には置かない）。
 * どの図にも、問うている値（点の y 座標・交点の座標）は書かない。
 */

type Box = { x0: number; x1: number; y0: number; y1: number; u: number; left: number; top: number };

const px = (b: Box, x: number) => b.left + (x - b.x0) * b.u;
const py = (b: Box, y: number) => b.top + (b.y1 - y) * b.u;

/** 方眼・座標軸・目もりの数。labelEvery おきに数を書く。 */
function Plane({ b, labelEvery = 1 }: { b: Box; labelEvery?: number }) {
  const stroke = "var(--foreground)";
  const muted = "var(--muted)";
  const xs: number[] = [];
  for (let x = b.x0; x <= b.x1; x++) xs.push(x);
  const ys: number[] = [];
  for (let y = b.y0; y <= b.y1; y++) ys.push(y);
  const fmt = (n: number) => (n < 0 ? `−${-n}` : `${n}`);
  return (
    <g>
      {xs.map((x) => (
        <line key={`gx${x}`} x1={px(b, x)} y1={py(b, b.y0)} x2={px(b, x)} y2={py(b, b.y1)} stroke={muted} strokeWidth="0.5" opacity="0.6" />
      ))}
      {ys.map((y) => (
        <line key={`gy${y}`} x1={px(b, b.x0)} y1={py(b, y)} x2={px(b, b.x1)} y2={py(b, y)} stroke={muted} strokeWidth="0.5" opacity="0.6" />
      ))}
      <line x1={px(b, b.x0)} y1={py(b, 0)} x2={px(b, b.x1) + 10} y2={py(b, 0)} stroke={stroke} strokeWidth="1.3" />
      <line x1={px(b, 0)} y1={py(b, b.y0)} x2={px(b, 0)} y2={py(b, b.y1) - 10} stroke={stroke} strokeWidth="1.3" />
      <polygon points={`${px(b, b.x1) + 14},${py(b, 0)} ${px(b, b.x1) + 6},${py(b, 0) - 4} ${px(b, b.x1) + 6},${py(b, 0) + 4}`} fill={stroke} />
      <polygon points={`${px(b, 0)},${py(b, b.y1) - 14} ${px(b, 0) - 4},${py(b, b.y1) - 6} ${px(b, 0) + 4},${py(b, b.y1) - 6}`} fill={stroke} />
      <text x={px(b, b.x1) + 12} y={py(b, 0) + 16} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={px(b, 0) + 6} y={py(b, b.y1) - 6} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={px(b, 0) - 4} y={py(b, 0) + 13} fontSize="10" fill={stroke} textAnchor="end">O</text>
      {xs
        .filter((x) => x !== 0 && x % labelEvery === 0)
        .map((x) => (
          <text key={`lx${x}`} x={px(b, x)} y={py(b, 0) + 13} fontSize="10" fill={muted} textAnchor="middle">{fmt(x)}</text>
        ))}
      {ys
        .filter((y) => y !== 0 && y % labelEvery === 0)
        .map((y) => (
          <text key={`ly${y}`} x={px(b, 0) - 4} y={py(b, y) + 3.5} fontSize="10" fill={muted} textAnchor="end">{fmt(y)}</text>
        ))}
    </g>
  );
}

/** y = m x + c を、方眼の枠の中だけかく。 */
function Line({ b, m, c, color, width = 2 }: { b: Box; m: number; c: number; color: string; width?: number }) {
  let lo = b.x0;
  let hi = b.x1;
  if (m !== 0) {
    const xa = (b.y0 - c) / m;
    const xb = (b.y1 - c) / m;
    lo = Math.max(lo, Math.min(xa, xb));
    hi = Math.min(hi, Math.max(xa, xb));
  }
  return <line x1={px(b, lo)} y1={py(b, m * lo + c)} x2={px(b, hi)} y2={py(b, m * hi + c)} stroke={color} strokeWidth={width} />;
}

/** 系列17 step1：x+y=7 の 0 以上の整数の解 8 組を点として打つ。x=−2 の縦の点線と「？」。直線はかかない。 */
export function Ms17Points() {
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -3, x1: 8, y0: -1, y1: 10, u: 24, left: 24, top: 40 };
  const pts = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <svg
      viewBox="0 0 330 364"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="座標平面に、x たす y が 7 になる 0 以上の整数の組 8 つを点として打った図。点は x が 0 から 7 まで、右下がりに並んでいる。x がマイナス 2 のところに縦の点線があり、その上の点の位置ははてなのまま"
    >
      <Plane b={b} labelEvery={2} />
      {pts.map((x) => (
        <circle key={x} cx={px(b, x)} cy={py(b, 7 - x)} r={4.5} fill={accent} />
      ))}
      <line x1={px(b, -2)} y1={py(b, b.y0)} x2={px(b, -2)} y2={py(b, b.y1)} stroke={accent} strokeWidth="1.5" strokeDasharray="5 4" />
      <rect x={px(b, -2) - 20} y={6} width={92} height={20} rx={5} fill="var(--background)" stroke={accent} strokeWidth="1.2" />
      <text x={px(b, -2) + 26} y={20} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">x = −2 の点は？</text>
      <text x={165} y={356} fontSize="11" fill={muted} textAnchor="middle">表の組を点にすると、どう並ぶ？</text>
    </svg>
  );
}

/** 系列17 step5：x+y=2（ℓ）と 3x−y=−6（m）のグラフ。交点は白丸だけで、座標は書かない。 */
export function Ms17Cross() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -5, x1: 4, y0: -4, y1: 6, u: 28, left: 22, top: 24 };
  return (
    <svg
      viewBox="0 0 310 350"
      className="w-full h-auto"
      style={{ maxWidth: 310 }}
      role="img"
      aria-label="方眼の座標平面に、x たす y イコール 2 のグラフ、直線エルと、3x ひく y イコール マイナス 6 のグラフ、直線エムがかかれている。2 本は 1 点で交わり、交点には白い丸だけがついていて、座標は書かれていない"
    >
      <Plane b={b} />
      <Line b={b} m={-1} c={2} color={stroke} />
      <Line b={b} m={3} c={6} color={accent} />
      <circle cx={px(b, -1)} cy={py(b, 3)} r={5} fill="var(--background)" stroke={accent} strokeWidth="2" />
      <text x={px(b, 3.1)} y={py(b, -1.4)} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">ℓ</text>
      <text x={px(b, 1.3)} y={py(b, 0.75)} fontSize="11" fill={stroke}>x + y = 2</text>
      <text x={px(b, -3.6)} y={py(b, -4.3)} fontSize="13" fill={accent} fontStyle="italic" fontFamily="serif">m</text>
      <text x={px(b, -4.9)} y={py(b, -2.4)} fontSize="11" fill={accent}>3x − y = −6</text>
      <text x={155} y={342} fontSize="11" fill={muted} textAnchor="middle">交わる点は、①・②のどちらを満たす？</text>
    </svg>
  );
}

/** 系列17 step6：(0,−3)・(1,0) を通る ℓ と、(0,2)・(2,1) を通る m。交点は格子点に乗らない。座標は「？」。 */
export function Ms17Offgrid() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -2, x1: 4, y0: -4, y1: 4, u: 36, left: 26, top: 24 };
  const xi = 10 / 7;
  const yi = 9 / 7;
  const given: [number, number, string, string][] = [
    [0, -3, "(0, −3)", stroke],
    [1, 0, "(1, 0)", stroke],
    [0, 2, "(0, 2)", accent],
    [2, 1, "(2, 1)", accent],
  ];
  return (
    <svg
      viewBox="0 0 300 350"
      className="w-full h-auto"
      style={{ maxWidth: 300 }}
      role="img"
      aria-label="方眼の座標平面に、点 0 マイナス 3 と点 1 0 を通る直線エルと、点 0 2 と点 2 1 を通る直線エムがかかれている。2 本の交点は方眼の目もりの交わる点からずれていて、はてなと書かれている"
    >
      <Plane b={b} />
      <Line b={b} m={3} c={-3} color={stroke} />
      <Line b={b} m={-0.5} c={2} color={accent} />
      {given.map(([x, y, s, col]) => (
        <g key={s}>
          <circle cx={px(b, x)} cy={py(b, y)} r={4} fill={col} />
          <text x={px(b, x) + (y === 2 ? -6 : x === 1 ? 8 : 6)} y={py(b, y) + (x === 2 ? 16 : x === 1 ? -6 : y > 0 ? -7 : 4)} fontSize="10" fill={col} textAnchor={y === 2 ? "end" : "start"}>{s}</text>
        </g>
      ))}
      <circle cx={px(b, xi)} cy={py(b, yi)} r={6} fill="none" stroke={accent} strokeWidth="2" strokeDasharray="3 2" />
      <text x={px(b, xi) - 20} y={py(b, yi) + 22} fontSize="15" fill={accent} fontWeight="700">?</text>
      <text x={px(b, 2.35)} y={py(b, 3.55)} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">ℓ</text>
      <text x={px(b, 3.5)} y={py(b, 0.6)} fontSize="13" fill={accent} fontStyle="italic" fontFamily="serif">m</text>
      <text x={150} y={342} fontSize="11" fill={muted} textAnchor="middle">交点は、目もりの交わる点に乗っている？</text>
    </svg>
  );
}

/** 辞書「交点」：y=x+1 と y=−x+5 は (2, 3) で交わる。辞書の数値例そのものなので座標を書く（系列の問いではない）。 */
export function Ms17Meet() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const b: Box = { x0: -1, x1: 6, y0: -1, y1: 6, u: 32, left: 24, top: 24 };
  return (
    <svg
      viewBox="0 0 300 300"
      className="w-full h-auto"
      style={{ maxWidth: 300 }}
      role="img"
      aria-label="座標平面に、y イコール x たす 1 と、y イコール マイナス x たす 5 の 2 本の直線。2 本は点 2 3 で交わり、そこに交点と書かれている"
    >
      <Plane b={b} />
      <Line b={b} m={1} c={1} color={stroke} />
      <Line b={b} m={-1} c={5} color={accent} />
      <line x1={px(b, 2)} y1={py(b, 3)} x2={px(b, 2)} y2={py(b, 0)} stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <line x1={px(b, 2)} y1={py(b, 3)} x2={px(b, 0)} y2={py(b, 3)} stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <circle cx={px(b, 2)} cy={py(b, 3)} r={5} fill={accent} />
      <text x={px(b, 2) + 12} y={py(b, 3) + 5} fontSize="12" fill={accent} fontWeight="700">交点 (2, 3)</text>
      <text x={px(b, 4.3)} y={py(b, 4.4)} fontSize="11" fill={stroke}>y = x + 1</text>
      <text x={px(b, 4.2)} y={py(b, 2.2)} fontSize="11" fill={accent}>y = −x + 5</text>
      <text x={150} y={292} fontSize="11" fill={muted} textAnchor="middle">2 本の両方に乗っている点</text>
    </svg>
  );
}
