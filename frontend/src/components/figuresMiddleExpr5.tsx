/**
 * 中学代数の鎖 第2章 系列5「文字式の表し方」の図（seriesMiddleExpr5.ts）。
 * マーカー：<<MS5_MATCHES>>（step1）・<<MS5_DISCOUNT>>（step8）。
 * どちらも問うている量（本数・代金の係数）は書かない。
 */

/** 系列5 step1：マッチ棒の正方形 1・2・3 個と、数え方のまとまりの囲み。本数は書かない。 */
export function Ms5Matches() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const s = 42; // 正方形の 1 辺
  const top = 44;
  const groups = [
    { n: 1, x0: 16 },
    { n: 2, x0: 104 },
    { n: 3, x0: 234 },
  ];
  const stick = (x1: number, y1: number, x2: number, y2: number, color: string, key: string) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const a = 3; // 端を少しあけて 1 本ずつ見えるように
    return (
      <g key={key}>
        <line x1={x1 + ux * a} y1={y1 + uy * a} x2={x2 - ux * a} y2={y2 - uy * a} stroke={color} strokeWidth="3" strokeLinecap="round" />
        <circle cx={x2 - ux * (a + 1)} cy={y2 - uy * (a + 1)} r="2.6" fill={color} />
      </g>
    );
  };
  return (
    <svg
      viewBox="0 0 400 140"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="マッチ棒で正方形を横一列に 1 個、2 個、3 個つなげた図。どの並びでも左はしの縦の 1 本に色がつき、そのあとの正方形ごとに、上・右・下の 3 本が点線で 1 つのまとまりとして囲まれている。本数は書かれていない"
    >
      {groups.map(({ n, x0 }) => (
        <g key={n}>
          <text x={x0 + (n * s) / 2} y="22" fontSize="14" fill={stroke} textAnchor="middle">{`［${n} 個］`}</text>
          {/* 左はしの 1 本（色） */}
          {stick(x0, top + s, x0, top, accent, `l${n}`)}
          {Array.from({ length: n }, (_, k) => {
            const xl = x0 + k * s;
            const xr = xl + s;
            return (
              <g key={k}>
                {stick(xl, top, xr, top, stroke, `t${n}-${k}`)}
                {stick(xr, top, xr, top + s, stroke, `r${n}-${k}`)}
                {stick(xr, top + s, xl, top + s, stroke, `b${n}-${k}`)}
                <rect x={xl + 7} y={top - 7} width={s - 1} height={s + 14} rx="6" fill="none" stroke={muted} strokeWidth="1.1" strokeDasharray="3 3" />
              </g>
            );
          })}
        </g>
      ))}
      <text x="200" y="126" fontSize="13" fill={muted} textAnchor="middle">
        <tspan fill={accent} fontWeight="700">色の 1 本</tspan>
        <tspan>と、点線で囲んだ 3 本のまとまり</tspan>
      </text>
    </svg>
  );
}

/** 系列5 step8：定価 a 円と 3 割引きの関係（帯と割合の目もり）。代金の係数は書かない。 */
export function Ms5Discount() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const x0 = 40;
  const w = 280;
  const cell = w / 10;
  const barY = 58;
  const barH = 34;
  const cut = x0 + cell * 7; // 割引き部分の左端
  const lineY = 128;
  return (
    <svg
      viewBox="0 0 360 170"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="帯の図。帯全体が定価 a 円で、もとにする量。帯を 10 等分したうち右の 3 つ分が割引きの量（3 割）で、残りが代金。代金の大きさは書かれていない。下の目もりは割合で、帯の左はしが 0、右はしが 1"
    >
      {/* 上の括弧：定価 */}
      <line x1={x0} y1="40" x2={x0 + w} y2="40" stroke={stroke} strokeWidth="1" />
      <line x1={x0} y1="34" x2={x0} y2="46" stroke={stroke} strokeWidth="1" />
      <line x1={x0 + w} y1="34" x2={x0 + w} y2="46" stroke={stroke} strokeWidth="1" />
      <text x={x0 + w / 2} y="28" fontSize="13" fill={stroke} textAnchor="middle">定価 a 円（もとにする量）</text>
      {/* 帯 */}
      <rect x={cut} y={barY} width={cell * 3} height={barH} fill={accent} fillOpacity="0.18" />
      {Array.from({ length: 10 }, (_, k) => (
        <rect key={k} x={x0 + k * cell} y={barY} width={cell} height={barH} fill="none" stroke={muted} strokeWidth="0.7" />
      ))}
      <rect x={x0} y={barY} width={w} height={barH} fill="none" stroke={stroke} strokeWidth="1.5" />
      <line x1={cut} y1={barY - 4} x2={cut} y2={barY + barH + 4} stroke={accent} strokeWidth="2" />
      <text x={(x0 + cut) / 2} y={barY + 22} fontSize="14" fill={stroke} textAnchor="middle" fontWeight="700">代金 ?</text>
      <text x={cut + (cell * 3) / 2} y={barY + 22} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">割引き</text>
      {/* 割合の目もり */}
      <line x1={x0} y1={lineY} x2={x0 + w} y2={lineY} stroke={muted} strokeWidth="1" />
      {Array.from({ length: 11 }, (_, k) => (
        <line key={k} x1={x0 + k * cell} y1={lineY - (k % 10 === 0 ? 6 : 3)} x2={x0 + k * cell} y2={lineY + (k % 10 === 0 ? 6 : 3)} stroke={muted} strokeWidth="1" />
      ))}
      <text x={x0} y={lineY + 20} fontSize="12" fill={stroke} textAnchor="middle">0</text>
      <text x={x0 + w} y={lineY + 20} fontSize="12" fill={stroke} textAnchor="middle">1</text>
      <text x={cut + (cell * 3) / 2} y={lineY + 20} fontSize="12" fill={accent} textAnchor="middle">3 割</text>
      <text x={x0 - 6} y={lineY + 4} fontSize="11" fill={muted} textAnchor="end">割合</text>
    </svg>
  );
}
