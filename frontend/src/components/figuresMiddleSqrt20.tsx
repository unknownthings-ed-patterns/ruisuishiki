/**
 * 中学代数 系列20「平方根」の図（背骨 docs/middle_sqrt_design.md 系列20）。
 * マーカー：<<MS20_SQUARE>>（step1）・<<MS20_TILT>>（step4）。
 * <<MS20_MENO>>・<<MS20_SQUEEZE>> は derivation 用（<<MS20_SQUEEZE>> は辞書「近似値」でも使う）。
 * <<MS20_PLUSMINUS>> は辞書「平方根」、<<MS20_ROOTSIDE>> は辞書「根号」用（step には置かない）。
 * step に置く図には、問うている値（1 辺の長さ・小数の数字）を書かない。
 */

/** 系列20 step1：面積 49 cm² の正方形。1 辺は「?」。 */
export function Ms20Square() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const x0 = 110;
  const y0 = 24;
  const s = 130;
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="正方形がひとつ。中に、面積 49 平方センチメートルと書いてある。下の辺に長さの矢印があり、1 辺の長さははてなのまま"
    >
      <rect x={x0} y={y0} width={s} height={s} fill={fill} stroke={accent} strokeWidth="1.8" />
      <text x={x0 + s / 2} y={y0 + s / 2 - 4} fontSize="13" fill={muted} textAnchor="middle">面積</text>
      <text x={x0 + s / 2} y={y0 + s / 2 + 16} fontSize="16" fill={stroke} textAnchor="middle" fontWeight="700">49 cm²</text>
      {/* 1 辺の矢印 */}
      <line x1={x0} y1={y0 + s + 14} x2={x0 + s} y2={y0 + s + 14} stroke={accent} strokeWidth="1.4" />
      <polygon points={`${x0},${y0 + s + 14} ${x0 + 7},${y0 + s + 10} ${x0 + 7},${y0 + s + 18}`} fill={accent} />
      <polygon points={`${x0 + s},${y0 + s + 14} ${x0 + s - 7},${y0 + s + 10} ${x0 + s - 7},${y0 + s + 18}`} fill={accent} />
      <text x={x0 + s / 2} y={y0 + s + 32} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">? cm</text>
      <text x={180} y={212} fontSize="11" fill={muted} textAnchor="middle">面積から、1 辺の長さへ戻れる？</text>
    </svg>
  );
}

/** 系列20 step4：1 辺 4 の方眼の中の傾いた正方形（頂点 (1,0)(4,1)(3,4)(0,3)）。面積 10 は問題文と同じ。1 辺は「?」。 */
export function Ms20Tilt() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const tri = "color-mix(in oklch, var(--muted) 18%, transparent)";
  const u = 44;
  const ox = 70;
  const oy = 200; // 方眼の左下
  const P = (x: number, y: number) => `${ox + u * x},${oy - u * y}`;
  const grid = [0, 1, 2, 3, 4];
  return (
    <svg
      viewBox="0 0 320 250"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="たて 4 目もり、よこ 4 目もりの方眼。その中に、4 つの頂点が方眼の交点にある傾いた正方形がある。まわりの 4 すみには直角三角形が 4 つ。傾いた正方形の中に面積 10 平方センチメートルと書いてあり、1 辺の長さははてなのまま"
    >
      {grid.map((k) => (
        <g key={k}>
          <line x1={ox + u * k} y1={oy} x2={ox + u * k} y2={oy - u * 4} stroke={muted} strokeWidth="0.6" />
          <line x1={ox} y1={oy - u * k} x2={ox + u * 4} y2={oy - u * k} stroke={muted} strokeWidth="0.6" />
        </g>
      ))}
      {/* 4 すみの直角三角形 */}
      <polygon points={`${P(0, 0)} ${P(1, 0)} ${P(0, 3)}`} fill={tri} />
      <polygon points={`${P(1, 0)} ${P(4, 0)} ${P(4, 1)}`} fill={tri} />
      <polygon points={`${P(4, 1)} ${P(4, 4)} ${P(3, 4)}`} fill={tri} />
      <polygon points={`${P(3, 4)} ${P(0, 4)} ${P(0, 3)}`} fill={tri} />
      <rect x={ox} y={oy - u * 4} width={u * 4} height={u * 4} fill="none" stroke={stroke} strokeWidth="1.2" />
      {/* 傾いた正方形 */}
      <polygon points={`${P(1, 0)} ${P(4, 1)} ${P(3, 4)} ${P(0, 3)}`} fill={fill} stroke={accent} strokeWidth="2" />
      <text x={ox + u * 2} y={oy - u * 2 + 5} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">面積 10 cm²</text>
      {/* 1 辺の「?」（(1,0)-(4,1) の辺の外側） */}
      <text x={ox + u * 2.8} y={oy - u * 0.5 + 24} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={ox + u * 4} y={oy - u * 4 - 7} fontSize="10" fill={muted} textAnchor="end">1 目もり 1 cm</text>
      <text x={160} y={232} fontSize="11" fill={muted} textAnchor="middle">1 辺を 2 乗すると 10。3 と 4 のあいだの、どのあたり？</text>
    </svg>
  );
}

/** derivation：メノンの 2 倍の正方形。1 辺 2 の正方形 4 枚で 4×4、その中に対角線でできる正方形。面積は「?」。 */
export function Ms20Meno() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const base = "color-mix(in oklch, var(--muted) 22%, transparent)";
  const u = 40; // 1 単位
  const ox = 80;
  const oy = 200;
  const P = (x: number, y: number) => `${ox + u * x},${oy - u * y}`;
  return (
    <svg
      viewBox="0 0 340 250"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="1 辺 2 の正方形が 4 枚、田の字に並んでいる。左下の 1 枚がもとの正方形として色がついている。4 枚それぞれの対角線をつなぐと、傾いた正方形ができる。傾いた正方形の面積ははてなのまま"
    >
      <rect x={ox} y={oy - u * 2} width={u * 2} height={u * 2} fill={base} />
      {[0, 2, 4].map((k) => (
        <g key={k}>
          <line x1={ox + u * k} y1={oy} x2={ox + u * k} y2={oy - u * 4} stroke={stroke} strokeWidth="1" />
          <line x1={ox} y1={oy - u * k} x2={ox + u * 4} y2={oy - u * k} stroke={stroke} strokeWidth="1" />
        </g>
      ))}
      <polygon points={`${P(2, 0)} ${P(4, 2)} ${P(2, 4)} ${P(0, 2)}`} fill={fill} stroke={accent} strokeWidth="2.2" />
      <text x={ox + u * 0.55} y={oy - u * 0.35} fontSize="10" fill={stroke} textAnchor="middle">もとの</text>
      <text x={ox + u * 1} y={oy + 14} fontSize="11" fill={muted} textAnchor="middle">2</text>
      <text x={ox - 8} y={oy - u + 4} fontSize="11" fill={muted} textAnchor="end">2</text>
      <text x={ox + u * 2} y={oy - u * 2 + 5} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">面積は？</text>
      <text x={170} y={234} fontSize="11" fill={muted} textAnchor="middle">もとの対角線を 1 辺にした正方形——もとの何倍の面積？</text>
    </svg>
  );
}

/** derivation・辞書「近似値」：数直線上で √3 を 1.7 と 1.8 ではさむ（1.7² = 2.89、1.8² = 3.24）。 */
export function Ms20Squeeze() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const L = 40;
  const R = 320;
  const lo = 1.6;
  const hi = 1.9;
  const X = (v: number) => L + ((v - lo) / (hi - lo)) * (R - L);
  const y = 90;
  const root3 = Math.sqrt(3);
  return (
    <svg
      viewBox="0 0 360 170"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="1.6 から 1.9 までの数直線。1.7 の上に、1.7 の 2 乗は 2.89。1.8 の上に、1.8 の 2 乗は 3.24。そのあいだに、ルート 3 の点がある"
    >
      <line x1={L - 10} y1={y} x2={R + 10} y2={y} stroke={stroke} strokeWidth="1.3" />
      {[1.6, 1.7, 1.8, 1.9].map((v) => (
        <g key={v}>
          <line x1={X(v)} y1={y - 6} x2={X(v)} y2={y + 6} stroke={stroke} strokeWidth="1.2" />
          <text x={X(v)} y={y + 22} fontSize="12" fill={stroke} textAnchor="middle">{v.toFixed(1)}</text>
        </g>
      ))}
      <rect x={X(1.7)} y={y - 5} width={X(1.8) - X(1.7)} height={10} fill="color-mix(in oklch, var(--accent) 22%, transparent)" />
      <text x={X(1.7)} y={y - 18} fontSize="11" fill={muted} textAnchor="middle">1.7² = 2.89</text>
      <text x={X(1.8)} y={y - 18} fontSize="11" fill={muted} textAnchor="middle">1.8² = 3.24</text>
      <circle cx={X(root3)} cy={y} r="4.5" fill={accent} />
      <text x={X(root3)} y={y + 42} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">√3</text>
      <text x={180} y={158} fontSize="11" fill={muted} textAnchor="middle">2 乗が 3 をはさむ 2 数のあいだに、√3 がある</text>
    </svg>
  );
}

/** 辞書「平方根」：数直線上の 5 と −5。どちらも 2 乗すると 25。 */
export function Ms20PlusMinus() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const L = 30;
  const R = 330;
  const X = (v: number) => L + ((v + 6) / 12) * (R - L);
  const y = 120;
  return (
    <svg
      viewBox="0 0 360 170"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="マイナス 6 から 6 までの数直線。5 とマイナス 5 に点があり、どちらの点からも上の箱、2 乗すると 25、へ矢印がのびている"
    >
      <line x1={L - 8} y1={y} x2={R + 8} y2={y} stroke={stroke} strokeWidth="1.3" />
      {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((v) => (
        <g key={v}>
          <line x1={X(v)} y1={y - 4} x2={X(v)} y2={y + 4} stroke={stroke} strokeWidth="1" />
          {(v === 0 || Math.abs(v) === 5) && (
            <text x={X(v)} y={y + 20} fontSize="12" fill={v === 0 ? muted : stroke} textAnchor="middle">{v < 0 ? `−${-v}` : v}</text>
          )}
        </g>
      ))}
      <rect x={130} y={18} width={100} height={28} rx={6} fill="none" stroke={accent} strokeWidth="1.4" />
      <text x={180} y={37} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">2 乗すると 25</text>
      {[-5, 5].map((v) => (
        <g key={v}>
          <circle cx={X(v)} cy={y} r="4.5" fill={accent} />
          <line x1={X(v)} y1={y - 8} x2={v < 0 ? 150 : 210} y2={50} stroke={accent} strokeWidth="1.2" />
        </g>
      ))}
      <text x={180} y={162} fontSize="11" fill={muted} textAnchor="middle">25 の平方根は 2 つ：5 と −5</text>
    </svg>
  );
}

/** 辞書「根号」：面積 4 の正方形（1 辺 2）と面積 3 の正方形（1 辺 √3）。 */
export function Ms20RootSide() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const u = 50;
  const s3 = u * Math.sqrt(3);
  const yb = 140;
  return (
    <svg
      viewBox="0 0 360 200"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="2 つの正方形。左は面積 4 で 1 辺が 2。右は面積 3 で、1 辺がルート 3 と書いてある"
    >
      <rect x={50} y={yb - 2 * u} width={2 * u} height={2 * u} fill="none" stroke={stroke} strokeWidth="1.5" />
      <text x={50 + u} y={yb - u + 5} fontSize="13" fill={stroke} textAnchor="middle">面積 4</text>
      <text x={50 + u} y={yb + 18} fontSize="13" fill={stroke} textAnchor="middle">2</text>
      <rect x={210} y={yb - s3} width={s3} height={s3} fill={fill} stroke={accent} strokeWidth="1.8" />
      <text x={210 + s3 / 2} y={yb - s3 / 2 + 5} fontSize="13" fill={stroke} textAnchor="middle">面積 3</text>
      <text x={210 + s3 / 2} y={yb + 18} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">√3</text>
      <text x={180} y={188} fontSize="11" fill={muted} textAnchor="middle">2 乗すると 3 になる正の数を √3 と書く</text>
    </svg>
  );
}
