/**
 * 中学代数 系列16「1次関数と変化の割合」の図（背骨 docs/middle_functions_design.md 系列16）。
 * マーカー：<<MS16_START>>（step1）・<<MS16_STAIR>>（step5）・<<MS16_RANGE>>（step10）。
 * <<MS16_TABLE>> は derivation と辞書「増加量」用（step には置かない）。
 * どの図にも、問うている値（金額・y 座標・値域の端）は書かない。
 */

/** 系列16 step1：はじめの 300 円の箱と、毎週 200 円の箱 6 つを横に並べた棒。合計は「?」。 */
export function Ms16Start() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const top = 50;
  const h = 40;
  const baseX = 20;
  const baseW = 72;
  const wk = 44;
  return (
    <svg
      viewBox="0 0 380 170"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="横に長い棒。左はしに、はじめから入っている 300 円の部分。その右に、毎週入れる 200 円の部分が 1 週目から 6 週目まで 6 つ並ぶ。棒全体の金額ははてなのまま"
    >
      <rect x={baseX} y={top} width={baseW} height={h} fill={fill} stroke={accent} strokeWidth="1.6" />
      <text x={baseX + baseW / 2} y={top + 18} fontSize="11" fill={accent} textAnchor="middle" fontWeight="700">はじめ</text>
      <text x={baseX + baseW / 2} y={top + 33} fontSize="13" fill={stroke} textAnchor="middle">300 円</text>
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const x = baseX + baseW + k * wk;
        return (
          <g key={k}>
            <rect x={x} y={top} width={wk} height={h} fill="none" stroke={stroke} strokeWidth="1.2" />
            <text x={x + wk / 2} y={top + 25} fontSize="12" fill={stroke} textAnchor="middle">200</text>
            <text x={x + wk / 2} y={top - 8} fontSize="10" fill={muted} textAnchor="middle">{k + 1}週</text>
          </g>
        );
      })}
      {/* 合計のかっこ */}
      <path
        d={`M ${baseX} ${top + h + 8} L ${baseX} ${top + h + 16} L ${baseX + baseW + 6 * wk} ${top + h + 16} L ${baseX + baseW + 6 * wk} ${top + h + 8}`}
        fill="none"
        stroke={accent}
        strokeWidth="1.5"
      />
      <text x={(baseX * 2 + baseW + 6 * wk) / 2} y={top + h + 38} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">6 週後の金額は ? 円</text>
      <text x={190} y={160} fontSize="11" fill={muted} textAnchor="middle">はじめからある分と、あとから入れた分に分けると？</text>
    </svg>
  );
}

/** 系列16 step5：y=3x−4 の切片 (0, −4) から「右へ 1、上へ 3」の階段を 1 段だけ描く。直線は引かず、x=2 の点は「?」。 */
export function Ms16Stair() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const u = 28;
  const ox = 52; // x=0
  const oy = 140; // y=0
  const X = (x: number) => ox + u * x;
  const Y = (y: number) => oy - u * y;
  const xs = [-1, 0, 1, 2, 3, 4];
  const ys = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4];
  return (
    <svg
      viewBox="-12 0 242 330"
      className="w-full h-auto"
      style={{ maxWidth: 260 }}
      role="img"
      aria-label="方眼の座標平面。y 軸上の点 0 コンマ マイナス 4 に印がある。そこから右へ 1、上へ 3 進む階段が 1 段だけ描かれている。x が 2 のところに縦の点線があり、そこにあるグラフ上の点の y 座標ははてなのまま。直線そのものは描かれていない"
    >
      {xs.map((x) => (
        <line key={`gx${x}`} x1={X(x)} y1={Y(4.4)} x2={X(x)} y2={Y(-5.4)} stroke={muted} strokeWidth="0.4" />
      ))}
      {ys.map((y) => (
        <line key={`gy${y}`} x1={X(-1.4)} y1={Y(y)} x2={X(4.4)} y2={Y(y)} stroke={muted} strokeWidth="0.4" />
      ))}
      {/* 軸 */}
      <line x1={X(-1.4)} y1={oy} x2={X(4.6)} y2={oy} stroke={stroke} strokeWidth="1.2" />
      <line x1={ox} y1={Y(-5.5)} x2={ox} y2={Y(4.6)} stroke={stroke} strokeWidth="1.2" />
      <text x={X(4.6) + 2} y={oy + 4} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 4} y={Y(4.6)} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 4} y={oy + 13} fontSize="10" fill={muted} textAnchor="end">O</text>
      {[1, 2, 3, 4].map((x) => (
        <text key={`tx${x}`} x={x === 2 ? X(x) + 7 : X(x)} y={oy + 13} fontSize="10" fill={muted} textAnchor="middle">{x}</text>
      ))}
      {[-2, 2, 4].map((y) => (
        <text key={`ty${y}`} x={ox - 5} y={Y(y) + 4} fontSize="10" fill={muted} textAnchor="end">{y < 0 ? `−${-y}` : y}</text>
      ))}
      {/* 階段：右へ 1、上へ 3 */}
      <line x1={X(0)} y1={Y(-4)} x2={X(1)} y2={Y(-4)} stroke={accent} strokeWidth="2" />
      <line x1={X(1)} y1={Y(-4)} x2={X(1)} y2={Y(-1)} stroke={accent} strokeWidth="2" />
      <polygon points={`${X(1)},${Y(-1)} ${X(1) - 4},${Y(-1) + 8} ${X(1) + 4},${Y(-1) + 8}`} fill={accent} />
      <text x={X(0.5)} y={Y(-4) + 14} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">1</text>
      <text x={X(1) + 6} y={Y(-2.5) + 4} fontSize="12" fill={accent} fontWeight="700">3</text>
      <circle cx={X(0)} cy={Y(-4)} r="4" fill={accent} />
      <text x={X(0) - 7} y={Y(-4) + 4} fontSize="11" fill={stroke} textAnchor="end">(0, −4)</text>
      <circle cx={X(1)} cy={Y(-1)} r="3" fill={stroke} />
      {/* x = 2 の点線と「?」 */}
      <line x1={X(2)} y1={Y(-5.2)} x2={X(2)} y2={Y(4.2)} stroke={accent} strokeWidth="1.3" strokeDasharray="4 3" />
      <rect x={X(2) + 6} y={Y(4.2) - 2} width={86} height={22} rx={5} fill="var(--background, #fff)" stroke={accent} strokeWidth="1.2" />
      <text x={X(2) + 49} y={Y(4.2) + 13} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">ここの y は？</text>
      <text x={115} y={306} fontSize="11" fill={muted} textAnchor="middle">y = 3x − 4：右へ 1 進むと、上へ 3</text>
      <text x={115} y={322} fontSize="11" fill={muted} textAnchor="middle">右へ 2 進んだら、どこに着く？</text>
    </svg>
  );
}

/** 系列16 step10：y=−3x+4 のグラフ（目盛りなしの見取り図）。定義域 −1≦x≦2 の部分を実線、両端から y 軸への点線の先は「?」。 */
export function Ms16Range() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const ux = 34;
  const uy = 15;
  const ox = 120;
  const oy = 160;
  const X = (x: number) => ox + ux * x;
  const Y = (y: number) => oy - uy * y;
  const f = (x: number) => -3 * x + 4;
  return (
    <svg
      viewBox="0 0 320 270"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="右下がりの直線 y イコール マイナス 3x たす 4 の見取り図。x がマイナス 1 から 2 までの部分だけが実線で、両はしに点がある。両はしの点から y 軸へ横の点線が引かれ、y 軸上の 2 つの値はどちらもはてなのまま"
    >
      {/* 軸 */}
      <line x1={X(-3)} y1={oy} x2={X(5)} y2={oy} stroke={stroke} strokeWidth="1.2" />
      <line x1={ox} y1={Y(-5)} x2={ox} y2={Y(10)} stroke={stroke} strokeWidth="1.2" />
      <text x={X(5) + 2} y={oy + 4} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 4} y={Y(10)} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox + 4} y={oy + 13} fontSize="10" fill={muted}>O</text>
      {/* 定義域の外：点線 */}
      <line x1={X(-1.6)} y1={Y(f(-1.6))} x2={X(-1)} y2={Y(f(-1))} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={X(2)} y1={Y(f(2))} x2={X(2.9)} y2={Y(f(2.9))} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      {/* 定義域の中：実線 */}
      <line x1={X(-1)} y1={Y(f(-1))} x2={X(2)} y2={Y(f(2))} stroke={stroke} strokeWidth="2.2" />
      <text x={X(0.9)} y={Y(f(0.4)) - 4} fontSize="12" fill={stroke} fontFamily="serif">y = −3x + 4</text>
      {/* 定義域を x 軸に */}
      <line x1={X(-1)} y1={oy} x2={X(2)} y2={oy} stroke={accent} strokeWidth="4" strokeLinecap="round" />
      {/* 端からの点線 */}
      {[-1, 2].map((x) => (
        <g key={x}>
          <line x1={X(x)} y1={Y(f(x))} x2={X(x)} y2={oy} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
          <line x1={X(x)} y1={Y(f(x))} x2={ox} y2={Y(f(x))} stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={X(x)} cy={Y(f(x))} r="4" fill={stroke} />
          <text x={X(x)} y={x < 0 ? oy + 14 : oy - 6} fontSize="11" fill={stroke} textAnchor="middle">{x < 0 ? "−1" : "2"}</text>
          <text x={x < 0 ? ox + 8 : ox - 8} y={Y(f(x)) + 5} fontSize="14" fill={accent} textAnchor={x < 0 ? "start" : "end"} fontWeight="700">?</text>
        </g>
      ))}
      <text x={160} y={248} fontSize="11" fill={muted} textAnchor="middle">x の変域 −1 ≦ x ≦ 2 で、y はどこからどこまで？</text>
      <text x={160} y={264} fontSize="11" fill={muted} textAnchor="middle">小さいほうの端は、どちらの端から出てくる？</text>
    </svg>
  );
}

/** derivation・辞書「増加量」用：y=3x−2 の表。x が 1 ずつ増えるたびに y は 3 ずつ増える。 */
export function Ms16Table() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const xs = [0, 1, 2, 3, 4];
  const ys = xs.map((x) => 3 * x - 2);
  const cw = 46;
  const ch = 30;
  const ox = 90;
  const top = 50;
  const fmt = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
  return (
    <svg
      viewBox="0 0 360 190"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="y イコール 3x ひく 2 の表。x が 0、1、2、3、4 のとき、y は マイナス 2、1、4、7、10。上には x が 1 ずつ増える矢印、下には y が 3 ずつ増える矢印が並ぶ"
    >
      <text x={180} y={18} fontSize="13" fill={stroke} textAnchor="middle" fontFamily="serif">y = 3x − 2</text>
      {["x", "y"].map((h, r) => (
        <g key={h}>
          <rect x={ox - 44} y={top + r * ch} width={44} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={ox - 22} y={top + r * ch + 20} fontSize="15" fill={stroke} textAnchor="middle" fontStyle="italic" fontFamily="serif">{h}</text>
        </g>
      ))}
      {xs.map((x, k) => (
        <g key={k}>
          <rect x={ox + k * cw} y={top} width={cw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={ox + k * cw + cw / 2} y={top + 20} fontSize="14" fill={stroke} textAnchor="middle">{x}</text>
          <rect x={ox + k * cw} y={top + ch} width={cw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={ox + k * cw + cw / 2} y={top + ch + 20} fontSize="14" fill={stroke} textAnchor="middle">{fmt(ys[k])}</text>
        </g>
      ))}
      {xs.slice(0, -1).map((_, k) => {
        const a = ox + k * cw + cw / 2;
        const b = a + cw;
        return (
          <g key={`arc${k}`}>
            <path d={`M ${a} ${top - 4} Q ${(a + b) / 2} ${top - 22} ${b} ${top - 4}`} fill="none" stroke={muted} strokeWidth="1.2" />
            <text x={(a + b) / 2} y={top - 20} fontSize="11" fill={muted} textAnchor="middle">+1</text>
            <path d={`M ${a} ${top + 2 * ch + 4} Q ${(a + b) / 2} ${top + 2 * ch + 22} ${b} ${top + 2 * ch + 4}`} fill="none" stroke={accent} strokeWidth="1.4" />
            <text x={(a + b) / 2} y={top + 2 * ch + 32} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">+3</text>
          </g>
        );
      })}
      <text x={180} y={180} fontSize="11" fill={muted} textAnchor="middle">x が 1 増えるごとに、y はいつも同じだけ増える</text>
    </svg>
  );
}
