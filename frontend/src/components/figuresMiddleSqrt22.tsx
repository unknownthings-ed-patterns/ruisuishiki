/**
 * 中学代数 系列22「根号を含む式の加法と減法」の図（背骨 docs/middle_sqrt_design.md 系列22）。
 * マーカー：<<MS22_SQUARES>>（step1）・<<MS22_RODS>>（step2）・<<MS22_AREA>>（step6）。
 * <<MS22_PARTS>> は derivation と辞書「整数部分」「小数部分」用（step には置かない）。
 * どの図にも、問うている値（長さ・本数・面積）は書かない。
 */

/** 系列22 step1：面積 9 と 16 の正方形を横に並べた底辺の長さと、面積 25 の正方形の 1 辺。長さはどれも「?」。 */
export function Ms22Squares() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 12%, transparent)";
  const u = 22; // 1 目盛りの長さ
  const base = 150; // 底辺の y
  const x0 = 20;
  const xBig = 230;
  return (
    <svg
      viewBox="0 0 380 230"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="左に、面積 9 の正方形と面積 16 の正方形が横に並んでいる。2 つの底辺をつないだ長さははてな。右に、面積 25 の正方形が 1 つあり、その 1 辺の長さもはてな。2 つの長さは同じかを問う図"
    >
      {/* 左：面積 9 と 16 を並べる */}
      <rect x={x0} y={base - 3 * u} width={3 * u} height={3 * u} fill={fill} stroke={stroke} strokeWidth="1.4" />
      <text x={x0 + 1.5 * u} y={base - 1.5 * u + 5} fontSize="13" fill={stroke} textAnchor="middle">面積 9</text>
      <rect x={x0 + 3 * u} y={base - 4 * u} width={4 * u} height={4 * u} fill={fill} stroke={stroke} strokeWidth="1.4" />
      <text x={x0 + 5 * u} y={base - 2 * u + 5} fontSize="13" fill={stroke} textAnchor="middle">面積 16</text>
      <path
        d={`M ${x0} ${base + 8} L ${x0} ${base + 16} L ${x0 + 7 * u} ${base + 16} L ${x0 + 7 * u} ${base + 8}`}
        fill="none"
        stroke={accent}
        strokeWidth="1.5"
      />
      <text x={x0 + 3.5 * u} y={base + 34} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">並べた長さ ?</text>
      {/* 右：面積 25 */}
      <rect x={xBig} y={base - 5 * u} width={5 * u} height={5 * u} fill="none" stroke={stroke} strokeWidth="1.4" />
      <text x={xBig + 2.5 * u} y={base - 2.5 * u + 5} fontSize="13" fill={stroke} textAnchor="middle">面積 25</text>
      <path
        d={`M ${xBig} ${base + 8} L ${xBig} ${base + 16} L ${xBig + 5 * u} ${base + 16} L ${xBig + 5 * u} ${base + 8}`}
        fill="none"
        stroke={accent}
        strokeWidth="1.5"
      />
      <text x={xBig + 2.5 * u} y={base + 34} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">1 辺 ?</text>
      <text x={190} y={212} fontSize="11" fill={muted} textAnchor="middle">9 と 16 をたすと 25。では、この 2 つの長さは同じ？</text>
    </svg>
  );
}

/** 系列22 step2：√5 を 1 本の棒として、4 本・3 本を置き、1 本を取りのぞく。残りの本数は「?」。 */
export function Ms22Rods() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const w = 22;
  const h = 70;
  const gap = 8;
  const top = 40;
  const rod = (x: number, key: string, removed = false) => (
    <g key={key}>
      <rect
        x={x}
        y={top}
        width={w}
        height={h}
        rx={4}
        fill={removed ? "none" : fill}
        stroke={removed ? muted : accent}
        strokeWidth="1.4"
        strokeDasharray={removed ? "4 3" : undefined}
      />
      <text x={x + w / 2} y={top + h / 2 + 4} fontSize="10" fill={removed ? muted : stroke} textAnchor="middle">√5</text>
    </g>
  );
  const g1 = 20;
  const g2 = g1 + 4 * (w + gap) + 30;
  const g3 = g2 + 3 * (w + gap) + 40;
  return (
    <svg
      viewBox="0 0 380 190"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="ルート 5 と書かれた同じ長さの棒が、左に 4 本、まん中に 3 本ならんでいる。右には点線の棒が 1 本あり、取りのぞく棒を表す。全部でルート 5 の棒が何本残るかは、はてなのまま"
    >
      {[0, 1, 2, 3].map((k) => rod(g1 + k * (w + gap), `a${k}`))}
      <text x={g1 + 2 * (w + gap) - gap / 2} y={top + h + 22} fontSize="12" fill={stroke} textAnchor="middle">4 本</text>
      <text x={g2 - 16} y={top + h / 2 + 6} fontSize="18" fill={stroke} textAnchor="middle">+</text>
      {[0, 1, 2].map((k) => rod(g2 + k * (w + gap), `b${k}`))}
      <text x={g2 + 1.5 * (w + gap) - gap / 2} y={top + h + 22} fontSize="12" fill={stroke} textAnchor="middle">3 本</text>
      <text x={g3 - 20} y={top + h / 2 + 6} fontSize="18" fill={stroke} textAnchor="middle">−</text>
      {rod(g3, "c0", true)}
      <text x={g3 + w / 2} y={top + h + 22} fontSize="12" fill={muted} textAnchor="middle">1 本</text>
      <text x={190} y={22} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">√5 の棒は、全部で何本？</text>
      <text x={190} y={176} fontSize="11" fill={muted} textAnchor="middle">√5 の値を知らなくても、本数なら数えられる？</text>
    </svg>
  );
}

/** 系列22 step6：1 辺 √5+2 の正方形を 4 つの長方形に分けた面積図。4 つの面積は書かない。 */
export function Ms22Area() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fillA = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const fillB = "color-mix(in oklch, var(--accent) 6%, transparent)";
  const s = 2.236 * 46; // √5 の長さ（見取り図）
  const t = 2 * 46; // 2 の長さ
  const ox = 70;
  const oy = 30;
  return (
    <svg
      viewBox="0 0 330 300"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="1 辺がルート 5 たす 2 の正方形を、縦横それぞれルート 5 と 2 の位置で切って 4 つの長方形に分けた図。上の辺と左の辺に、ルート 5 と 2 の長さが書いてある。4 つの部分の面積はどれも書かれていない"
    >
      <rect x={ox} y={oy} width={s} height={s} fill={fillA} stroke={stroke} strokeWidth="1.3" />
      <rect x={ox + s} y={oy} width={t} height={s} fill={fillB} stroke={stroke} strokeWidth="1.3" />
      <rect x={ox} y={oy + s} width={s} height={t} fill={fillB} stroke={stroke} strokeWidth="1.3" />
      <rect x={ox + s} y={oy + s} width={t} height={t} fill="none" stroke={stroke} strokeWidth="1.3" />
      {/* 上の辺の目盛り */}
      <text x={ox + s / 2} y={oy - 8} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">√5</text>
      <text x={ox + s + t / 2} y={oy - 8} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">2</text>
      {/* 左の辺の目盛り */}
      <text x={ox - 8} y={oy + s / 2 + 5} fontSize="13" fill={accent} textAnchor="end" fontWeight="700">√5</text>
      <text x={ox - 8} y={oy + s + t / 2 + 5} fontSize="13" fill={accent} textAnchor="end" fontWeight="700">2</text>
      {/* 各部分に「?」 */}
      {[
        [ox + s / 2, oy + s / 2],
        [ox + s + t / 2, oy + s / 2],
        [ox + s / 2, oy + s + t / 2],
        [ox + s + t / 2, oy + s + t / 2],
      ].map(([x, y], k) => (
        <text key={k} x={x} y={y + 6} fontSize="17" fill={stroke} textAnchor="middle">?</text>
      ))}
      <text x={165} y={272} fontSize="11" fill={muted} textAnchor="middle">4 つの部分のうち、根号が残るのはどれ？ 消えるのはどれ？</text>
      <text x={165} y={288} fontSize="11" fill={muted} textAnchor="middle">（a + 2）² の面積図と、何が同じ？</text>
    </svg>
  );
}

/** derivation・辞書「整数部分」「小数部分」用：数直線の 9 と 10 のあいだにある √90。整数部分と小数部分をかっこで示す。 */
export function Ms22Parts() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const ox = 20;
  const u = 32; // 1 目盛り
  const y = 90;
  const X = (v: number) => ox + u * v;
  const v = Math.sqrt(90);
  return (
    <svg
      viewBox="0 0 380 170"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="0 から 10 をこえるところまでの数直線。9 と 10 のあいだにルート 90 の点がある。0 から 9 までのかっこに整数部分 9、9 からルート 90 までの短いかっこに小数部分と書いてある"
    >
      <line x1={X(-0.2)} y1={y} x2={X(10.6)} y2={y} stroke={stroke} strokeWidth="1.3" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => (
        <g key={k}>
          <line x1={X(k)} y1={y - 6} x2={X(k)} y2={y + 6} stroke={stroke} strokeWidth="1.2" />
          <text x={X(k)} y={y + 22} fontSize="12" fill={stroke} textAnchor="middle">{k}</text>
        </g>
      ))}
      <circle cx={X(v)} cy={y} r="4.5" fill={accent} />
      <text x={X(v)} y={y - 14} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">√90</text>
      {/* 整数部分 */}
      <path d={`M ${X(0)} ${y + 32} L ${X(0)} ${y + 40} L ${X(9)} ${y + 40} L ${X(9)} ${y + 32}`} fill="none" stroke={muted} strokeWidth="1.4" />
      <text x={X(4.5)} y={y + 58} fontSize="12" fill={stroke} textAnchor="middle">整数部分 9</text>
      {/* 小数部分 */}
      <path d={`M ${X(9)} ${y - 30} L ${X(9)} ${y - 38} L ${X(v)} ${y - 38} L ${X(v)} ${y - 30}`} fill="none" stroke={accent} strokeWidth="1.4" />
      <text x={X(9) - 6} y={y - 44} fontSize="12" fill={accent} textAnchor="end">小数部分</text>
      <text x={190} y={18} fontSize="11" fill={muted} textAnchor="middle">81 &lt; 90 &lt; 100 だから、√90 は 9 と 10 のあいだ</text>
    </svg>
  );
}
