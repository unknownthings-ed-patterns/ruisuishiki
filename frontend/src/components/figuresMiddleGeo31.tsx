/**
 * 中学幾何 系列31「おうぎ形の弧と面積」の図（背骨 docs/middle_geo_taikei1_design.md 系列31）。
 * マーカー：<<MS31_SECTOR>>（step1）・<<MS31_STRIPS>>（step5・質的変化）・<<MS31_CUT>>（step8・条件図）・
 *           <<MS31_ROLL>>（step10・条件図）。
 * <<MS31_UNROLL>> は derivation と辞書「円周率」、<<MS31_PARTS>> は辞書「おうぎ形」「弧」用（step には置かない）。
 * step に置く図には、問うている値（弧の長さ・面積・周の長さ・中心の道のり）を書かない。
 */

const DEG = Math.PI / 180;

/** 系列31 step1：半径 6 cm・中心角 60° のおうぎ形。円全体を点線で添え、弧は「?」。 */
export function Ms31Sector() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const cx = 150;
  const cy = 128;
  const R = 90; // 6 cm
  const a = 60 * DEG;
  const Ax = cx + R;
  const Ay = cy;
  const Bx = cx + R * Math.cos(a);
  const By = cy - R * Math.sin(a);
  const mid = 30 * DEG;
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="円が点線でかいてあり、その一部に色がついたおうぎ形がある。半径は 6 センチメートル、中心の角は 60 度。おうぎ形の曲がった辺（弧）の長さははてなのまま"
    >
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={muted} strokeWidth="1" strokeDasharray="4 4" />
      <path
        d={`M ${cx} ${cy} L ${Ax} ${Ay} A ${R} ${R} 0 0 0 ${Bx.toFixed(2)} ${By.toFixed(2)} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
      />
      {/* 弧を強調 */}
      <path
        d={`M ${Ax} ${Ay} A ${R} ${R} 0 0 0 ${Bx.toFixed(2)} ${By.toFixed(2)}`}
        fill="none"
        stroke={accent}
        strokeWidth="3"
      />
      <circle cx={cx} cy={cy} r="2.5" fill={stroke} />
      <text x={cx - 12} y={cy + 4} fontSize="12" fill={stroke} textAnchor="end">O</text>
      {/* 中心角の印 */}
      <path
        d={`M ${cx + 20} ${cy} A 20 20 0 0 0 ${(cx + 20 * Math.cos(a)).toFixed(2)} ${(cy - 20 * Math.sin(a)).toFixed(2)}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1"
      />
      <text x={cx + 34 * Math.cos(mid)} y={cy - 34 * Math.sin(mid) + 5} fontSize="12" fill={stroke} textAnchor="middle">60°</text>
      <text x={cx + R / 2} y={cy + 18} fontSize="12" fill={stroke} textAnchor="middle">6 cm</text>
      <text
        x={cx + (R + 22) * Math.cos(mid)}
        y={cy - (R + 22) * Math.sin(mid) + 5}
        fontSize="15"
        fill={accent}
        textAnchor="middle"
        fontWeight="700"
      >
        ? cm
      </text>
      <text x={180} y={242} fontSize="11" fill={muted} textAnchor="middle">半径 6 cm、中心角 60° のおうぎ形。弧の長さは？</text>
    </svg>
  );
}

/** 系列31 step5：半径 7 cm・弧 6π cm のおうぎ形（中心角は書かない）を 8 つに切り、互い違いに並べかえる。横の長さは「?」。 */
export function Ms31Strips() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const fill2 = "color-mix(in oklch, var(--muted) 22%, transparent)";
  const r = 70; // 7 cm（1 cm = 10）
  const theta = (6 * Math.PI) / 7; // 弧 6π・半径 7 → 中心角 6π/7 ラジアン（図の形を正しく描くためだけに使う）
  const n = 8;
  const h = theta / n / 2; // 1 切れの半角
  // 左：もとのおうぎ形（中心を下に、上へ開く）
  const cx = 100;
  const cy = 168;
  const start = Math.PI / 2 - theta / 2;
  const pt = (ang: number) => [cx + r * Math.cos(ang), cy - r * Math.sin(ang)] as const;
  const wedgesLeft = Array.from({ length: n }, (_, i) => {
    const a0 = start + (theta / n) * i;
    const a1 = a0 + theta / n;
    const [x0, y0] = pt(a0);
    const [x1, y1] = pt(a1);
    return `M ${cx} ${cy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
  });
  // 右：互い違いに並べる。下向きの切れ（弧が上）と上向きの切れ（弧が下）が辺を共有する
  const sx = r * Math.sin(h);
  const cyv = r * Math.cos(h);
  const Yb = 172; // 下向きの切れの頂点の高さ
  const X0 = 268;
  const wedgesRight = Array.from({ length: n }, (_, i) => {
    const px = X0 + sx * i;
    if (i % 2 === 0) {
      // 頂点が下、弧が上
      const L = [px - sx, Yb - cyv];
      const Rr = [px + sx, Yb - cyv];
      return `M ${px.toFixed(2)} ${Yb} L ${L[0].toFixed(2)} ${L[1].toFixed(2)} A ${r} ${r} 0 0 1 ${Rr[0].toFixed(2)} ${Rr[1].toFixed(2)} Z`;
    }
    // 頂点が上、弧が下
    const ay = Yb - cyv;
    const L = [px - sx, Yb];
    const Rr = [px + sx, Yb];
    return `M ${px.toFixed(2)} ${ay.toFixed(2)} L ${L[0].toFixed(2)} ${L[1].toFixed(2)} A ${r} ${r} 0 0 0 ${Rr[0].toFixed(2)} ${Rr[1].toFixed(2)} Z`;
  });
  const leftEdge = X0 - sx;
  const rightEdge = X0 + sx * n;
  const topY = Yb - r;
  const [ax, ay] = pt(start);
  return (
    <svg
      viewBox="0 0 420 250"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="左に、半径 7 センチメートル、弧の長さ 6 パイ センチメートルのおうぎ形があり、8 つの細い切れに分けてある。右に、その切れを上向きと下向きに互い違いに並べた図があり、長方形に近い形になっている。たての長さは半径の 7 センチメートル、よこの長さははてなのまま"
    >
      {wedgesLeft.map((d, i) => (
        <path key={`l${i}`} d={d} fill={i % 2 === 0 ? fill : fill2} stroke={stroke} strokeWidth="1" />
      ))}
      <text x={(cx + ax) / 2 + 10} y={(cy + ay) / 2 + 16} fontSize="11" fill={stroke} textAnchor="middle">7 cm</text>
      <text x={cx} y={cy - r - 10} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">弧 6π cm</text>
      {/* 矢印 */}
      <line x1={178} y1={100} x2={212} y2={100} stroke={muted} strokeWidth="1.4" />
      <polygon points="212,100 205,96 205,104" fill={muted} />
      <text x={195} y={90} fontSize="10" fill={muted} textAnchor="middle">並べかえ</text>
      {wedgesRight.map((d, i) => (
        <path key={`r${i}`} d={d} fill={i % 2 === 0 ? fill : fill2} stroke={stroke} strokeWidth="1" />
      ))}
      {/* たて＝半径 */}
      <line x1={leftEdge - 12} y1={topY} x2={leftEdge - 12} y2={Yb} stroke={muted} strokeWidth="1" />
      <text x={leftEdge - 16} y={(topY + Yb) / 2 + 4} fontSize="11" fill={stroke} textAnchor="end">7 cm</text>
      {/* よこ＝? */}
      <line x1={leftEdge} y1={Yb + 16} x2={rightEdge} y2={Yb + 16} stroke={accent} strokeWidth="1.2" />
      <text x={(leftEdge + rightEdge) / 2} y={Yb + 32} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={210} y={240} fontSize="11" fill={muted} textAnchor="middle">細かく切って、互い違いに並べかえた。よこの長さは？</text>
    </svg>
  );
}

/** 系列31 step8：半径 4 cm の円から中心角 90° のおうぎ形を除いた図形。まわりの長さは書かない。 */
export function Ms31Cut() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const cx = 170;
  const cy = 122;
  const R = 84; // 4 cm
  return (
    <svg
      viewBox="0 0 340 240"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="半径 4 センチメートルの円から、右上の中心角 90 度のおうぎ形を切り取った図形。切り取った部分は点線で示してある。残った図形のまわりの長さは書いていない"
    >
      {/* 除いた部分（点線） */}
      <path
        d={`M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 0 0 ${cx} ${cy - R} Z`}
        fill="none"
        stroke={muted}
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      {/* 残った図形 */}
      <path
        d={`M ${cx} ${cy} L ${cx} ${cy - R} A ${R} ${R} 0 1 0 ${cx + R} ${cy} Z`}
        fill={fill}
        stroke={accent}
        strokeWidth="2.2"
      />
      <circle cx={cx} cy={cy} r="2.5" fill={stroke} />
      {/* 直角の印 */}
      <polyline points={`${cx + 12},${cy} ${cx + 12},${cy - 12} ${cx},${cy - 12}`} fill="none" stroke={stroke} strokeWidth="1" />
      <text x={cx + 28} y={cy - 22} fontSize="11" fill={muted} textAnchor="middle">90°</text>
      <text x={cx + R / 2} y={cy + 16} fontSize="12" fill={stroke} textAnchor="middle">4 cm</text>
      <text x={170} y={230} fontSize="11" fill={muted} textAnchor="middle">円から 90° のおうぎ形を切り取った。残りのまわりの長さは？</text>
    </svg>
  );
}

/** 系列31 step10：1 辺 10 cm の正方形の外側を、半径 3 cm の円が辺に接しながら回る。辺の上と角の上の 2 つの位置。中心の道のりは書かない。 */
export function Ms31Roll() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--muted) 18%, transparent)";
  const u = 12; // 1 cm
  const sx = 110;
  const sy = 90;
  const s = 10 * u;
  const r = 3 * u;
  const c1 = [sx + s / 2, sy - r]; // 上の辺に接する位置
  const corner = [sx + s, sy];
  const c2 = [corner[0] + r * Math.cos(45 * DEG), corner[1] - r * Math.sin(45 * DEG)]; // 右上の角に触れる位置
  return (
    <svg
      viewBox="0 0 340 262"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="1 辺 10 センチメートルの正方形。その外側に、半径 3 センチメートルの円が上の辺に接している。同じ円が右上の角に触れている位置も点線でかいてある。円の中心が描く線の長さは書いていない"
    >
      <rect x={sx} y={sy} width={s} height={s} fill={fill} stroke={stroke} strokeWidth="1.4" />
      <text x={sx + s / 2} y={sy + s + 18} fontSize="12" fill={stroke} textAnchor="middle">10 cm</text>
      <text x={sx - 8} y={sy + s / 2 + 4} fontSize="12" fill={stroke} textAnchor="end">10 cm</text>
      {/* 円 1（辺に接する） */}
      <circle cx={c1[0]} cy={c1[1]} r={r} fill="none" stroke={accent} strokeWidth="1.8" />
      <circle cx={c1[0]} cy={c1[1]} r="2.5" fill={accent} />
      <line x1={c1[0]} y1={c1[1]} x2={c1[0] - r} y2={c1[1]} stroke={accent} strokeWidth="1" />
      <text x={c1[0] - r / 2} y={c1[1] - 5} fontSize="10" fill={accent} textAnchor="middle">3 cm</text>
      {/* 円 2（角に触れる） */}
      <circle cx={c2[0]} cy={c2[1]} r={r} fill="none" stroke={accent} strokeWidth="1.2" strokeDasharray="4 3" />
      <circle cx={c2[0]} cy={c2[1]} r="2.5" fill={accent} />
      {/* 進む向き */}
      <line x1={c1[0] + 8} y1={c1[1] - r - 10} x2={c1[0] + 40} y2={c1[1] - r - 10} stroke={muted} strokeWidth="1.2" />
      <polygon
        points={`${c1[0] + 40},${c1[1] - r - 10} ${c1[0] + 33},${c1[1] - r - 14} ${c1[0] + 33},${c1[1] - r - 6}`}
        fill={muted}
      />
      <text x={170} y={252} fontSize="11" fill={muted} textAnchor="middle">円が正方形のまわりを 1 周する。中心が描く線の長さは？</text>
    </svg>
  );
}

/** derivation・辞書「円周率」：直径 1 つ分ずつ、円周をのばした線に目もりをつける。3 つ分と少し。 */
export function Ms31Unroll() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const d = 60;
  const cx = 50;
  const cy = 70;
  const x0 = 20;
  const yL = 140;
  const L = Math.PI * d;
  return (
    <svg
      viewBox="0 0 260 180"
      className="w-full h-auto"
      style={{ maxWidth: 260 }}
      role="img"
      aria-label="直径のひかれた円と、その円周をまっすぐのばした線。のばした線には直径 1 つ分ずつ目もりがあり、直径 3 つ分と少しの長さになっている"
    >
      <circle cx={cx} cy={cy} r={d / 2} fill="none" stroke={accent} strokeWidth="1.8" />
      <line x1={cx - d / 2} y1={cy} x2={cx + d / 2} y2={cy} stroke={stroke} strokeWidth="1.2" />
      <text x={cx} y={cy - 6} fontSize="10" fill={stroke} textAnchor="middle">直径</text>
      <line x1={x0} y1={yL} x2={x0 + L} y2={yL} stroke={accent} strokeWidth="2.4" />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <line x1={x0 + d * k} y1={yL - 6} x2={x0 + d * k} y2={yL + 6} stroke={stroke} strokeWidth="1" />
          {k > 0 && (
            <text x={x0 + d * k} y={yL + 18} fontSize="10" fill={stroke} textAnchor="middle">{k}</text>
          )}
        </g>
      ))}
      <text x={x0 + L + 4} y={yL - 8} fontSize="10" fill={muted} textAnchor="end">少し</text>
      <text x={x0 + L / 2} y={yL - 12} fontSize="10" fill={muted} textAnchor="middle">円周をのばすと</text>
      <text x={130} y={174} fontSize="11" fill={muted} textAnchor="middle">円周は、直径の 3 つ分と少し</text>
    </svg>
  );
}

/** 辞書「おうぎ形」「弧」：おうぎ形の部分の名前（半径・弧・中心角・弦）。数は書かない。 */
export function Ms31Parts() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const cx = 110;
  const cy = 150;
  const R = 110;
  const a0 = 35 * DEG;
  const a1 = 115 * DEG;
  const A = [cx + R * Math.cos(a0), cy - R * Math.sin(a0)];
  const B = [cx + R * Math.cos(a1), cy - R * Math.sin(a1)];
  const mid = 75 * DEG;
  return (
    <svg
      viewBox="0 0 300 200"
      className="w-full h-auto"
      style={{ maxWidth: 300 }}
      role="img"
      aria-label="おうぎ形の各部分の名前。中心 O から出る 2 本の半径、そのあいだの中心角、曲がった辺が弧。弧の両端を結ぶ点線が弦"
    >
      <path
        d={`M ${cx} ${cy} L ${A[0].toFixed(2)} ${A[1].toFixed(2)} A ${R} ${R} 0 0 0 ${B[0].toFixed(2)} ${B[1].toFixed(2)} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
      />
      <path
        d={`M ${A[0].toFixed(2)} ${A[1].toFixed(2)} A ${R} ${R} 0 0 0 ${B[0].toFixed(2)} ${B[1].toFixed(2)}`}
        fill="none"
        stroke={accent}
        strokeWidth="3"
      />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <circle cx={cx} cy={cy} r="2.5" fill={stroke} />
      <text x={cx} y={cy + 16} fontSize="12" fill={stroke} textAnchor="middle">O</text>
      <path
        d={`M ${(cx + 22 * Math.cos(a0)).toFixed(2)} ${(cy - 22 * Math.sin(a0)).toFixed(2)} A 22 22 0 0 0 ${(cx + 22 * Math.cos(a1)).toFixed(2)} ${(cy - 22 * Math.sin(a1)).toFixed(2)}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1"
      />
      <text x={cx + 40 * Math.cos(mid)} y={cy - 40 * Math.sin(mid) + 4} fontSize="11" fill={stroke} textAnchor="middle">中心角</text>
      <text x={cx + (R * 0.55) * Math.cos(a0) + 14} y={cy - (R * 0.55) * Math.sin(a0) + 10} fontSize="11" fill={stroke} textAnchor="start">半径</text>
      <text x={cx + (R + 16) * Math.cos(mid)} y={cy - (R + 16) * Math.sin(mid) + 4} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">弧</text>
      <text x={cx + R * 0.86 * Math.cos(mid) + 4} y={cy - R * 0.86 * Math.sin(mid) + 18} fontSize="12" fill={stroke} textAnchor="middle">弦</text>
    </svg>
  );
}
