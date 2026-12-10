/**
 * 中学代数 系列21「根号を含む式の乗法と除法」の図（背骨 docs/middle_sqrt_design.md 系列21）。
 * マーカー：<<MS21_AREA>>（step1）・<<MS21_TILE>>（step4）・<<MS21_RATIONALIZE>>（step8）。
 * <<MS21_RATIONALIZE_GLOSS>> は辞書「分母の有理化」用（step には置かない。系列の値を使わない）。
 * どの図にも、問うている値（積・外に出る数・有理化の結果）は書かない。
 */

/** 系列21 step1：面積 3 の正方形と面積 12 の正方形のあいだに、たて √3・よこ √12 の長方形。長方形の面積は「?」。 */
export function Ms21Area() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const u = 40; // 1 あたりの長さ
  const a = Math.sqrt(3) * u; // ≈ 69
  const b = Math.sqrt(12) * u; // ≈ 139
  const x0 = 40;
  const y0 = 20;
  return (
    <svg
      viewBox="0 0 300 300"
      className="w-full h-auto"
      style={{ maxWidth: 300 }}
      role="img"
      aria-label="左上に面積 3 の小さな正方形、その右どなりに長方形、長方形の下に面積 12 の大きな正方形。長方形のたては小さな正方形の 1 辺と同じルート 3、よこは大きな正方形の 1 辺と同じルート 12。長方形の面積ははてなのまま"
    >
      {/* 小さな正方形（面積 3） */}
      <rect x={x0} y={y0} width={a} height={a} fill="none" stroke={stroke} strokeWidth="1.4" />
      <text x={x0 + a / 2} y={y0 + a / 2 + 5} fontSize="13" fill={stroke} textAnchor="middle">面積 3</text>
      <text x={x0 - 6} y={y0 + a / 2 + 4} fontSize="12" fill={muted} textAnchor="end">√3</text>
      {/* 長方形（たて √3、よこ √12） */}
      <rect x={x0 + a} y={y0} width={b} height={a} fill={fill} stroke={accent} strokeWidth="1.8" />
      <text x={x0 + a + b / 2} y={y0 + a / 2 + 5} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">面積 ?</text>
      <text x={x0 + a + b / 2} y={y0 - 6} fontSize="12" fill={muted} textAnchor="middle">√12</text>
      {/* 大きな正方形（面積 12） */}
      <rect x={x0 + a} y={y0 + a} width={b} height={b} fill="none" stroke={stroke} strokeWidth="1.4" />
      <text x={x0 + a + b / 2} y={y0 + a + b / 2 + 5} fontSize="13" fill={stroke} textAnchor="middle">面積 12</text>
      <text x={x0 + a + b + 6} y={y0 + a + b / 2 + 4} fontSize="12" fill={muted}>√12</text>
      <text x={150} y={265} fontSize="11" fill={muted} textAnchor="middle">2 つの正方形の面積はわかっている。</text>
      <text x={150} y={282} fontSize="11" fill={muted} textAnchor="middle">あいだの長方形の面積は？</text>
    </svg>
  );
}

/**
 * 系列21 step4：面積 98 の正方形の左上に、面積 2（1 辺 √2）の小さな正方形を数個だけ並べる。
 * 全部は描かない（1 辺に何個並ぶかが答えになるため）。大きさの比も正確でない。
 */
export function Ms21Tile() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const x0 = 50;
  const y0 = 20;
  const S = 200;
  const c = 34; // 小さな正方形（比は正確でない）
  const cells: [number, number][] = [
    [0, 0],
    [1, 0],
    [2, 0],
    [0, 1],
    [0, 2],
  ];
  return (
    <svg
      viewBox="0 0 300 290"
      className="w-full h-auto"
      style={{ maxWidth: 300 }}
      role="img"
      aria-label="面積 98 の大きな正方形。その左上のすみに、面積 2 の小さな正方形が横に 3 個、たてに 2 個だけ並べてあり、その先は点々。小さな正方形の 1 辺はルート 2。1 辺に小さな正方形が何個並ぶかははてなのまま"
    >
      <rect x={x0} y={y0} width={S} height={S} fill="none" stroke={stroke} strokeWidth="1.6" />
      {cells.map(([i, j]) => (
        <rect key={`${i}-${j}`} x={x0 + i * c} y={y0 + j * c} width={c} height={c} fill={fill} stroke={accent} strokeWidth="1.2" />
      ))}
      <text x={x0 + c / 2} y={y0 + c / 2 + 4} fontSize="11" fill={accent} textAnchor="middle" fontWeight="700">2</text>
      <text x={x0 + c / 2} y={y0 - 5} fontSize="11" fill={muted} textAnchor="middle">√2</text>
      <text x={x0 + 3 * c + 22} y={y0 + c / 2 + 4} fontSize="14" fill={accent} textAnchor="middle">…</text>
      <text x={x0 + c / 2} y={y0 + 3 * c + 20} fontSize="14" fill={accent} textAnchor="middle">⋮</text>
      <text x={x0 + S / 2 + 20} y={y0 + S / 2 + 30} fontSize="15" fill={stroke} textAnchor="middle">面積 98</text>
      <text x={x0 + S + 6} y={y0 + S / 2 + 4} fontSize="12" fill={muted}>√98</text>
      <text x={150} y={250} fontSize="11" fill={muted} textAnchor="middle">面積 2 の正方形でしきつめると、</text>
      <text x={150} y={267} fontSize="11" fill={muted} textAnchor="middle">1 辺に何個並ぶ？（図の大きさは正確ではありません）</text>
    </svg>
  );
}

/** 分数の図の部品（辞書用）。left の分数 = 分母と分子に同じ数 mul をかけた分数。 */
function FractionMul(props: { num: string; den: string; mul: string; caption: [string, string]; aria: string }) {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const { num, den, mul, caption, aria } = props;
  return (
    <svg viewBox="0 0 320 170" className="w-full h-auto" style={{ maxWidth: 320 }} role="img" aria-label={aria}>
      {/* 左の分数 */}
      <text x={60} y={58} fontSize="20" fill={stroke} textAnchor="middle">{num}</text>
      <line x1={35} y1={68} x2={85} y2={68} stroke={stroke} strokeWidth="1.6" />
      <text x={60} y={94} fontSize="20" fill={stroke} textAnchor="middle">{den}</text>
      <text x={112} y={75} fontSize="20" fill={stroke} textAnchor="middle">=</text>
      {/* 右の分数：分母と分子に同じ数 */}
      <text x={200} y={58} fontSize="20" fill={stroke} textAnchor="middle">
        {num} × <tspan fill={accent} fontWeight="700">{mul}</tspan>
      </text>
      <line x1={145} y1={68} x2={255} y2={68} stroke={stroke} strokeWidth="1.6" />
      <text x={200} y={94} fontSize="20" fill={stroke} textAnchor="middle">
        {den} × <tspan fill={accent} fontWeight="700">{mul}</tspan>
      </text>
      <text x={150} y={140} fontSize="11" fill={muted} textAnchor="middle">{caption[0]}</text>
      <text x={150} y={157} fontSize="11" fill={muted} textAnchor="middle">{caption[1]}</text>
    </svg>
  );
}

/**
 * 系列21 step8：10/√5 = a√5 という問題の形だけを描く。分母と分子に何かをかける手は描かない
 * （その手を見つけるのが step8 の発見）。a の値も書かない。
 */
export function Ms21Rationalize() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 320 170"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="分数 ルート 5 分の 10 が、a かけるルート 5 に等しい、という式。分子には根号がなく、分母にだけ根号がある。a の値は書かれていない"
    >
      <text x={110} y={58} fontSize="20" fill={stroke} textAnchor="middle">10</text>
      <line x1={85} y1={68} x2={135} y2={68} stroke={stroke} strokeWidth="1.6" />
      <text x={110} y={94} fontSize="20" fill={accent} textAnchor="middle" fontWeight="700">√5</text>
      <text x={160} y={75} fontSize="20" fill={stroke} textAnchor="middle">=</text>
      <text x={205} y={75} fontSize="20" fill={stroke} textAnchor="middle">a√5</text>
      <text x={160} y={140} fontSize="11" fill={muted} textAnchor="middle">分母に根号のある分数を、a√5 の形にしたい。</text>
      <text x={160} y={157} fontSize="11" fill={muted} textAnchor="middle">分母から根号をなくすには？</text>
    </svg>
  );
}

/** 辞書「分母の有理化」：5/√11 の分母と分子に √11 をかける（系列の値は使わない）。 */
export function Ms21RationalizeGloss() {
  return (
    <FractionMul
      num="5"
      den="√11"
      mul="√11"
      caption={["分母と分子に同じ √11 をかける。大きさは変わらない。", "分母の根号は、なぜ消える？"]}
      aria="分数 ルート 11 分の 5 が、分母と分子の両方にルート 11 をかけた分数と等しい、という式"
    />
  );
}
