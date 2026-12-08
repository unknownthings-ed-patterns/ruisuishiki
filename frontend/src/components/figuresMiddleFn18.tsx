/**
 * 中学代数 系列18「1次関数の利用」の図（背骨 docs/middle_functions_design.md 系列18）。
 * マーカー：<<MS18_TANK>>（step1）・<<MS18_WALK>>（step3）・<<MS18_TRAP>>（step5）。
 * <<MS18_AREA_GRAPH>> は derivation と辞書「動点」用（step には置かない）。
 * step の図には、問うている量（毎分の量・速さ・面積）を書かない。
 */

type Tick = { v: number; label: string };

/** 小さな座標平面（第 1 象限）。px(x)・py(y) と軸・目盛り・格子を返す。 */
function plane(opts: {
  w: number;
  h: number;
  left: number;
  bottom: number;
  xMax: number;
  yMax: number;
  xGrid: number;
  yGrid: number;
}) {
  const { w, h, left, bottom, xMax, yMax } = opts;
  const right = w - 40;
  const top = 26;
  const px = (x: number) => left + (x / xMax) * (right - left);
  const py = (y: number) => h - bottom - (y / yMax) * (h - bottom - top);
  return { px, py, right, top, ...opts };
}

function Axes(props: {
  p: ReturnType<typeof plane>;
  xLabel: string;
  yLabel: string;
  xTicks: Tick[];
  yTicks: Tick[];
}) {
  const { p, xLabel, yLabel, xTicks, yTicks } = props;
  const stroke = "var(--foreground)";
  const muted = "var(--muted)";
  const gx: number[] = [];
  for (let x = p.xGrid; x <= p.xMax; x += p.xGrid) gx.push(x);
  const gy: number[] = [];
  for (let y = p.yGrid; y <= p.yMax; y += p.yGrid) gy.push(y);
  return (
    <g>
      {gx.map((x) => (
        <line key={`gx${x}`} x1={p.px(x)} y1={p.py(0)} x2={p.px(x)} y2={p.py(p.yMax)} stroke={muted} strokeWidth="0.5" opacity="0.45" />
      ))}
      {gy.map((y) => (
        <line key={`gy${y}`} x1={p.px(0)} y1={p.py(y)} x2={p.px(p.xMax)} y2={p.py(y)} stroke={muted} strokeWidth="0.5" opacity="0.45" />
      ))}
      <line x1={p.px(0)} y1={p.py(0)} x2={p.px(p.xMax) + 14} y2={p.py(0)} stroke={stroke} strokeWidth="1.4" />
      <polygon points={`${p.px(p.xMax) + 20},${p.py(0)} ${p.px(p.xMax) + 12},${p.py(0) - 4} ${p.px(p.xMax) + 12},${p.py(0) + 4}`} fill={stroke} />
      <line x1={p.px(0)} y1={p.py(0)} x2={p.px(0)} y2={p.py(p.yMax) - 14} stroke={stroke} strokeWidth="1.4" />
      <polygon points={`${p.px(0)},${p.py(p.yMax) - 20} ${p.px(0) - 4},${p.py(p.yMax) - 12} ${p.px(0) + 4},${p.py(p.yMax) - 12}`} fill={stroke} />
      <text x={p.px(p.xMax) + 8} y={p.py(0) + 30} fontSize="12" fill={stroke} textAnchor="middle">{xLabel}</text>
      <text x={p.px(0) + 8} y={p.py(p.yMax) - 16} fontSize="12" fill={stroke}>{yLabel}</text>
      <text x={p.px(0) - 6} y={p.py(0) + 16} fontSize="12" fill={stroke} textAnchor="end">O</text>
      {xTicks.map((t) => (
        <text key={`xt${t.v}`} x={p.px(t.v)} y={p.py(0) + 16} fontSize="12" fill={stroke} textAnchor="middle">{t.label}</text>
      ))}
      {yTicks.map((t) => (
        <text key={`yt${t.v}`} x={p.px(0) - 6} y={p.py(t.v) + 4} fontSize="12" fill={stroke} textAnchor="end">{t.label}</text>
      ))}
    </g>
  );
}

/** 系列18 step1：水そうのグラフ。(0,20) から (12,80) への線分。傾き（毎分の量）は書かない。 */
export function Ms18Tank() {
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const p = plane({ w: 360, h: 260, left: 52, bottom: 34, xMax: 14, yMax: 90, xGrid: 2, yGrid: 10 });
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="横軸が水を入れ始めてからの時間 x 分、縦軸が水の量 y リットルのグラフ。線は y 軸上の 20 の点から始まり、右上へまっすぐのびて、x が 12、y が 80 の点で終わる。毎分の量は書かれていない"
    >
      <Axes
        p={p}
        xLabel="x（分）"
        yLabel="y（L）"
        xTicks={[{ v: 12, label: "12" }]}
        yTicks={[{ v: 20, label: "20" }, { v: 80, label: "80" }]}
      />
      <line x1={p.px(0)} y1={p.py(80)} x2={p.px(12)} y2={p.py(80)} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={p.px(12)} y1={p.py(0)} x2={p.px(12)} y2={p.py(80)} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={p.px(0)} y1={p.py(20)} x2={p.px(12)} y2={p.py(80)} stroke={accent} strokeWidth="2.6" />
      <circle cx={p.px(0)} cy={p.py(20)} r="4" fill={accent} />
      <circle cx={p.px(12)} cy={p.py(80)} r="4" fill={accent} />
      <text x={p.px(6)} y={p.py(66)} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">毎分 ? L</text>
    </svg>
  );
}

/** 系列18 step3：家から図書館までの道のり。歩く→休む→歩くの折れ線。速さは書かない。 */
export function Ms18Walk() {
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const stroke = "var(--foreground)";
  const p = plane({ w: 380, h: 270, left: 70, bottom: 34, xMax: 28, yMax: 2000, xGrid: 2, yGrid: 200 });
  const pts: [number, number][] = [[0, 0], [10, 700], [16, 700], [26, 1800]];
  return (
    <svg
      viewBox="0 0 380 270"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="横軸が家を出てからの時間 x 分、縦軸が家からの道のり y メートルのグラフ。線は原点から右上へのびて x が 10、y が 700 の点に着き、x が 16 まで横ばいになり、そこから右上へのびて x が 26、y が 1800 の点で終わる。y の 700 に公園、1800 に図書館と書かれている。速さは書かれていない"
    >
      <Axes
        p={p}
        xLabel="x（分）"
        yLabel="y（m）"
        xTicks={[{ v: 10, label: "10" }, { v: 16, label: "16" }, { v: 26, label: "26" }]}
        yTicks={[{ v: 700, label: "700" }, { v: 1800, label: "1800" }]}
      />
      <text x={p.px(0) - 6} y={p.py(700) + 18} fontSize="11" fill={muted} textAnchor="end">（公園）</text>
      <text x={p.px(0) - 6} y={p.py(1800) + 18} fontSize="11" fill={muted} textAnchor="end">（図書館）</text>
      <line x1={p.px(0)} y1={p.py(1800)} x2={p.px(26)} y2={p.py(1800)} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={p.px(0)} y1={p.py(700)} x2={p.px(10)} y2={p.py(700)} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      {[10, 16, 26].map((x) => {
        const y = x === 26 ? 1800 : 700;
        return <line key={x} x1={p.px(x)} y1={p.py(0)} x2={p.px(x)} y2={p.py(y)} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />;
      })}
      <polyline points={pts.map(([x, y]) => `${p.px(x)},${p.py(y)}`).join(" ")} fill="none" stroke={accent} strokeWidth="2.6" strokeLinejoin="round" />
      {pts.slice(1).map(([x, y]) => (
        <circle key={x} cx={p.px(x)} cy={p.py(y)} r="3.5" fill={accent} />
      ))}
      <text x={p.px(13)} y={p.py(700) - 10} fontSize="11" fill={stroke} textAnchor="middle">休む</text>
      <text x={p.px(23)} y={p.py(1100)} fontSize="12" fill={accent} textAnchor="start" fontWeight="700">分速 ? m</text>
    </svg>
  );
}

/** 系列18 step5：台形 ABCD（AD∥BC、∠C=∠D=90°）と、B→C→D→A を動く点 P。面積は書かない。 */
export function Ms18Trap() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const s = 30; // 1 cm = 30px
  const ox = 50;
  const oy = 190;
  const X = (x: number) => ox + x * s;
  const Y = (y: number) => oy - y * s;
  const A = [X(3), Y(4)];
  const B = [X(0), Y(0)];
  const C = [X(9), Y(0)];
  const D = [X(9), Y(4)];
  const P = [X(5.2), Y(0)]; // P は辺 BC の途中に描く（問う時刻の位置は描かない）
  return (
    <svg
      viewBox="0 0 380 290"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="台形 ABCD。下の辺 BC は 9 センチ、上の辺 AD は 6 センチで平行、右の辺 CD は 4 センチで、角 C と角 D は直角。左の辺 AB はななめ。点 P は B を出発し、矢印のように B から C、C から D、D から A へ辺の上を動く。いまは P が辺 BC の途中にあり、三角形 ABP に色がついている。面積は書かれていない"
    >
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${P[0]},${P[1]}`} fill={accent} opacity="0.18" />
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]} ${D[0]},${D[1]}`} fill="none" stroke={stroke} strokeWidth="1.8" />
      <line x1={A[0]} y1={A[1]} x2={P[0]} y2={P[1]} stroke={accent} strokeWidth="1.8" />
      {/* 直角の印 */}
      <polyline points={`${C[0] - 10},${C[1]} ${C[0] - 10},${C[1] - 10} ${C[0]},${C[1] - 10}`} fill="none" stroke={stroke} strokeWidth="1" />
      <polyline points={`${D[0] - 10},${D[1]} ${D[0] - 10},${D[1] + 10} ${D[0]},${D[1] + 10}`} fill="none" stroke={stroke} strokeWidth="1" />
      {/* 頂点名 */}
      <text x={A[0] - 4} y={A[1] - 8} fontSize="15" fill={stroke} textAnchor="middle" fontWeight="700">A</text>
      <text x={B[0] - 10} y={B[1] + 6} fontSize="15" fill={stroke} textAnchor="middle" fontWeight="700">B</text>
      <text x={C[0] + 12} y={C[1] + 6} fontSize="15" fill={stroke} textAnchor="middle" fontWeight="700">C</text>
      <text x={D[0] + 12} y={D[1] - 2} fontSize="15" fill={stroke} textAnchor="middle" fontWeight="700">D</text>
      <circle cx={P[0]} cy={P[1]} r="4.5" fill={accent} />
      <text x={P[0]} y={P[1] + 20} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">P</text>
      {/* 長さ */}
      <text x={(A[0] + D[0]) / 2} y={A[1] - 8} fontSize="12" fill={stroke} textAnchor="middle">6 cm</text>
      <text x={(B[0] + C[0]) / 2} y={B[1] + 58} fontSize="12" fill={stroke} textAnchor="middle">9 cm</text>
      <text x={C[0] + 14} y={(C[1] + D[1]) / 2 + 4} fontSize="12" fill={stroke}>4 cm</text>
      {/* 動く向き */}
      <path d={`M ${B[0] + 6} ${B[1] + 38} L ${C[0] - 6} ${C[1] + 38}`} fill="none" stroke={muted} strokeWidth="1.4" strokeDasharray="5 3" />
      <polygon points={`${C[0]},${C[1] + 38} ${C[0] - 9},${C[1] + 33} ${C[0] - 9},${C[1] + 43}`} fill={muted} />
      <path d={`M ${C[0] + 52} ${C[1] - 6} L ${D[0] + 52} ${D[1] + 6}`} fill="none" stroke={muted} strokeWidth="1.4" strokeDasharray="5 3" />
      <polygon points={`${D[0] + 52},${D[1]} ${D[0] + 47},${D[1] + 9} ${D[0] + 57},${D[1] + 9}`} fill={muted} />
      <path d={`M ${D[0] - 6} ${D[1] - 28} L ${A[0] + 6} ${A[1] - 28}`} fill="none" stroke={muted} strokeWidth="1.4" strokeDasharray="5 3" />
      <polygon points={`${A[0]},${A[1] - 28} ${A[0] + 9},${A[1] - 33} ${A[0] + 9},${A[1] - 23}`} fill={muted} />
      <text x={190} y={282} fontSize="11" fill={muted} textAnchor="middle">P は毎秒 1 cm で B → C → D → A。△ABP の面積は？</text>
    </svg>
  );
}

/** derivation・辞書「動点」用：△ABP の面積 y のグラフ（3 区間の折れ線）。系列を解いたあとに見る図。 */
export function Ms18AreaGraph() {
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const stroke = "var(--foreground)";
  const p = plane({ w: 380, h: 250, left: 48, bottom: 34, xMax: 20, yMax: 20, xGrid: 1, yGrid: 2 });
  const pts: [number, number][] = [[0, 0], [9, 18], [13, 12], [19, 0]];
  return (
    <svg
      viewBox="0 0 380 250"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="横軸が時間 x 秒、縦軸が三角形 ABP の面積 y 平方センチのグラフ。原点から x が 9、y が 18 の点まで上がり、x が 13、y が 12 の点までゆるやかに下がり、x が 19 で 0 まで下がる 3 つの区間の折れ線。区間の上に、P が辺 BC の上、辺 CD の上、辺 DA の上と書かれている"
    >
      <Axes
        p={p}
        xLabel="x（秒）"
        yLabel="y（cm²）"
        xTicks={[{ v: 9, label: "9" }, { v: 13, label: "13" }, { v: 19, label: "19" }]}
        yTicks={[{ v: 12, label: "12" }, { v: 18, label: "18" }]}
      />
      {[9, 13].map((x) => (
        <line key={x} x1={p.px(x)} y1={p.py(0)} x2={p.px(x)} y2={p.py(20)} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      ))}
      <line x1={p.px(0)} y1={p.py(18)} x2={p.px(9)} y2={p.py(18)} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={p.px(0)} y1={p.py(12)} x2={p.px(13)} y2={p.py(12)} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <polyline points={pts.map(([x, y]) => `${p.px(x)},${p.py(y)}`).join(" ")} fill="none" stroke={accent} strokeWidth="2.6" strokeLinejoin="round" />
      <text x={p.px(4.5)} y={p.py(19.5)} fontSize="11" fill={stroke} textAnchor="middle">辺 BC</text>
      <text x={p.px(11)} y={p.py(19.5)} fontSize="11" fill={stroke} textAnchor="middle">辺 CD</text>
      <text x={p.px(16.5)} y={p.py(19.5)} fontSize="11" fill={stroke} textAnchor="middle">辺 DA</text>
    </svg>
  );
}
