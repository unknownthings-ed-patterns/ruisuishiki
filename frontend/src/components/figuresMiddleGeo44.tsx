/**
 * 中学幾何 系列44「円の接線と2つの円」の図（背骨 docs/middle_geo_taikei2_design.md 系列44）。
 * マーカー：<<MS44_TWO_TANGENTS>>（step1・derivation・辞書「接点」）・<<MS44_INCIRCLE>>（step4・辞書「内接円」）・
 * <<MS44_INNER_TOUCH>>（step7・derivation）。
 * <<MS44_FIVE_POSITIONS>> は derivation と辞書「共通接線」用（step には置かない）。
 * step に置く図には、問うている値（∠AOB・AD・中心間の距離）を書かない。座標は check44.py で検算した値から置く。
 */

/** 系列44 step1：円 O と外の点 P からの 2 本の接線 PA・PB。∠APB＝50°。∠AOB は「?」。 */
export function Ms44TwoTangents() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const ox = 250;
  const oy = 115;
  const r = 72;
  const half = (25 * Math.PI) / 180; // ∠APB の半分
  const d = r / Math.sin(half); // OP
  const px = ox - d;
  const py = oy;
  const t = (115 * Math.PI) / 180; // ∠AOP＝65° なので A は中心から 115° の向き
  const ax = ox + r * Math.cos(t);
  const ay = oy - r * Math.sin(t);
  const bx = ax;
  const by = oy + r * Math.sin(t);
  // 接線を接点の先まで少しのばす
  const ext = 1.25;
  const aex = px + (ax - px) * ext;
  const aey = py + (ay - py) * ext;
  const bex = px + (bx - px) * ext;
  const bey = py + (by - py) * ext;
  // 直角の印（A・B）
  const sq = 9;
  const unit = (x1: number, y1: number, x2: number, y2: number) => {
    const l = Math.hypot(x2 - x1, y2 - y1);
    return [(x2 - x1) / l, (y2 - y1) / l];
  };
  const [uaPx, uaPy] = unit(ax, ay, px, py);
  const [uaOx, uaOy] = unit(ax, ay, ox, oy);
  const [ubPx, ubPy] = unit(bx, by, px, py);
  const [ubOx, ubOy] = unit(bx, by, ox, oy);
  const right = (x: number, y: number, u1x: number, u1y: number, u2x: number, u2y: number) =>
    `${x + sq * u1x},${y + sq * u1y} ${x + sq * (u1x + u2x)},${y + sq * (u1y + u2y)} ${x + sq * u2x},${y + sq * u2y}`;
  // ∠AOB の弧（P と反対側を回らず、P の側の角＝130°）
  const ra = 20;
  const aA = Math.atan2(-(ay - oy), ax - ox);
  const aB = Math.atan2(-(by - oy), bx - ox);
  const arcO = `M ${ox + ra * Math.cos(aA)} ${oy - ra * Math.sin(aA)} A ${ra} ${ra} 0 0 0 ${ox + ra * Math.cos(aB)} ${oy - ra * Math.sin(aB)}`;
  // ∠APB の弧
  const rp = 30;
  const arcP = `M ${px + rp * Math.cos(half)} ${py - rp * Math.sin(half)} A ${rp} ${rp} 0 0 1 ${px + rp * Math.cos(half)} ${py + rp * Math.sin(half)}`;
  return (
    <svg
      viewBox="0 0 360 240"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="円 O と、円の外の点 P。P から円に 2 本の接線がひかれ、接点は上が A、下が B。P のところの角は 50 度。中心 O と A、O と B が半径で結ばれ、角 A O B ははてなのまま"
    >
      <circle cx={ox} cy={oy} r={r} fill={fill} stroke={stroke} strokeWidth="1.5" />
      <line x1={px} y1={py} x2={aex} y2={aey} stroke={accent} strokeWidth="1.8" />
      <line x1={px} y1={py} x2={bex} y2={bey} stroke={accent} strokeWidth="1.8" />
      <line x1={ox} y1={oy} x2={ax} y2={ay} stroke={stroke} strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1={ox} y1={oy} x2={bx} y2={by} stroke={stroke} strokeWidth="1.3" strokeDasharray="4 3" />
      <polyline points={right(ax, ay, uaPx, uaPy, uaOx, uaOy)} fill="none" stroke={muted} strokeWidth="1" />
      <polyline points={right(bx, by, ubPx, ubPy, ubOx, ubOy)} fill="none" stroke={muted} strokeWidth="1" />
      <path d={arcP} fill="none" stroke={stroke} strokeWidth="1.1" />
      <text x={px + rp + 6} y={py + 5} fontSize="12" fill={stroke}>50°</text>
      <path d={arcO} fill="none" stroke={accent} strokeWidth="1.3" />
      <text x={ox - ra - 14} y={oy + 5} fontSize="14" fill={accent} fontWeight="700" textAnchor="middle">?</text>
      <circle cx={ox} cy={oy} r="2.5" fill={stroke} />
      <circle cx={px} cy={py} r="2.5" fill={stroke} />
      <text x={ox + 6} y={oy + 4} fontSize="13" fill={stroke}>O</text>
      <text x={px - 14} y={py + 5} fontSize="13" fill={stroke}>P</text>
      <text x={ax - 4} y={ay - 8} fontSize="13" fill={stroke}>A</text>
      <text x={bx - 4} y={by + 18} fontSize="13" fill={stroke}>B</text>
      <text x={180} y={232} fontSize="11" fill={muted} textAnchor="middle">接点 A・B で、半径と接線はどんな角？——∠AOB は何度？</text>
    </svg>
  );
}

/** 系列44 step4：AB＝12・BC＝10・CA＝8 の △ABC と内接円。接点 D（AB 上）・E（BC 上）・F（CA 上）。AD は「?」。 */
export function Ms44Incircle() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const s = 22;
  const X = (x: number) => 50 + s * x;
  const Y = (y: number) => 215 - s * y;
  // 座標（cm）：B(0,0)・C(10,0)・A(9,√63)。内心 I(7,√7)、半径 √7。
  const A = [9, Math.sqrt(63)];
  const B = [0, 0];
  const C = [10, 0];
  const I = [7, Math.sqrt(7)];
  const r = Math.sqrt(7);
  const D = [A[0] + (B[0] - A[0]) * (5 / 12), A[1] + (B[1] - A[1]) * (5 / 12)];
  const E = [7, 0];
  const F = [C[0] + (A[0] - C[0]) * (3 / 8), C[1] + (A[1] - C[1]) * (3 / 8)];
  const pt = (p: number[]) => `${X(p[0])},${Y(p[1])}`;
  return (
    <svg
      viewBox="0 0 330 270"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="三角形 A B C と、3 辺に接する内接円。辺 A B は 12 センチ、辺 B C は 10 センチ、辺 C A は 8 センチ。円は辺 A B に D、辺 B C に E、辺 C A に F で接している。A から D までの長さははてなのまま"
    >
      <polygon points={`${pt(A)} ${pt(B)} ${pt(C)}`} fill="none" stroke={stroke} strokeWidth="1.6" />
      <circle cx={X(I[0])} cy={Y(I[1])} r={s * r} fill={fill} stroke={accent} strokeWidth="1.6" />
      {[D, E, F].map((p, k) => (
        <circle key={k} cx={X(p[0])} cy={Y(p[1])} r="3" fill={accent} />
      ))}
      {/* AD を強調 */}
      <line x1={X(A[0])} y1={Y(A[1])} x2={X(D[0])} y2={Y(D[1])} stroke={accent} strokeWidth="3" />
      <text x={(X(A[0]) + X(D[0])) / 2 - 14} y={(Y(A[1]) + Y(D[1])) / 2 - 4} fontSize="15" fill={accent} fontWeight="700" textAnchor="middle">?</text>
      <text x={X(A[0]) + 4} y={Y(A[1]) - 6} fontSize="13" fill={stroke}>A</text>
      <text x={X(B[0]) - 14} y={Y(B[1]) + 5} fontSize="13" fill={stroke}>B</text>
      <text x={X(C[0]) + 5} y={Y(C[1]) + 5} fontSize="13" fill={stroke}>C</text>
      <text x={X(D[0]) - 14} y={Y(D[1]) - 2} fontSize="12" fill={stroke}>D</text>
      <text x={X(E[0]) - 4} y={Y(E[1]) + 16} fontSize="12" fill={stroke}>E</text>
      <text x={X(F[0]) + 6} y={Y(F[1]) + 4} fontSize="12" fill={stroke}>F</text>
      {/* 辺の長さ */}
      <text x={X(3.6)} y={Y(3.9)} fontSize="12" fill={muted} textAnchor="middle">12 cm</text>
      <text x={X(3.2)} y={Y(0) + 18} fontSize="12" fill={muted} textAnchor="middle">10 cm</text>
      <text x={X(10.2)} y={Y(4.6)} fontSize="12" fill={muted}>8 cm</text>
      <text x={165} y={258} fontSize="11" fill={muted} textAnchor="middle">頂点 A から出る 2 本の接線は？——AD は何 cm？</text>
    </svg>
  );
}

/** 系列44 step7：半径 9 の円 O の内側で、半径 4 の円 O′ が点 T で接する。中心間 OO′ は「?」。 */
export function Ms44InnerTouch() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 12%, transparent)";
  const u = 11; // 1 cm
  const ox = 140;
  const oy = 118;
  const R = 9 * u;
  const r = 4 * u;
  const o2x = ox + 5 * u; // 検算：9 − 4 = 5
  const tx = ox + R;
  const big = (135 * Math.PI) / 180;
  return (
    <svg
      viewBox="0 0 340 250"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="大きい円 O の内側に、小さい円 O プライムがあり、右はしの点 T で 1 点だけ接している。大きい円の半径は 9 センチ、小さい円の半径は 4 センチ。中心 O と O プライムのあいだの距離ははてなのまま"
    >
      <circle cx={ox} cy={oy} r={R} fill="none" stroke={stroke} strokeWidth="1.6" />
      <circle cx={o2x} cy={oy} r={r} fill={fill} stroke={accent} strokeWidth="1.6" />
      {/* 大きい円の半径（左上向き） */}
      <line x1={ox} y1={oy} x2={ox + R * Math.cos(big)} y2={oy - R * Math.sin(big)} stroke={stroke} strokeWidth="1.2" strokeDasharray="4 3" />
      <text x={ox + (R / 2) * Math.cos(big) + 22} y={oy - (R / 2) * Math.sin(big) - 2} fontSize="12" fill={stroke} textAnchor="middle">9 cm</text>
      {/* 小さい円の半径 O′T */}
      <line x1={o2x} y1={oy} x2={tx} y2={oy} stroke={accent} strokeWidth="1.2" strokeDasharray="4 3" />
      <text x={(o2x + tx) / 2} y={oy - 7} fontSize="12" fill={accent} textAnchor="middle">4 cm</text>
      {/* OO′ */}
      <line x1={ox} y1={oy} x2={o2x} y2={oy} stroke={accent} strokeWidth="2.4" />
      <text x={(ox + o2x) / 2} y={oy + 20} fontSize="15" fill={accent} fontWeight="700" textAnchor="middle">?</text>
      <circle cx={ox} cy={oy} r="2.5" fill={stroke} />
      <circle cx={o2x} cy={oy} r="2.5" fill={stroke} />
      <circle cx={tx} cy={oy} r="3" fill={accent} />
      <text x={ox - 6} y={oy + 18} fontSize="13" fill={stroke} textAnchor="middle">O</text>
      <text x={o2x + 2} y={oy + 18} fontSize="13" fill={stroke} textAnchor="middle">O′</text>
      <text x={tx + 6} y={oy + 4} fontSize="13" fill={stroke}>T</text>
      <text x={170} y={242} fontSize="11" fill={muted} textAnchor="middle">接点 T と 2 つの中心は、どう並ぶ？——OO′ は何 cm？</text>
    </svg>
  );
}

/** derivation・辞書「共通接線」：半径の異なる 2 つの円の 5 つの位置関係と、それぞれの共通接線。 */
export function Ms44FivePositions() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const r1 = 28;
  const r2 = 15;
  const w = 132;
  const cy = 78;
  const cases = [
    { d: 60, label: "① 外部", count: "4 本" },
    { d: r1 + r2, label: "② 外接", count: "3 本" },
    { d: 27, label: "③ 交わる", count: "2 本" },
    { d: r1 - r2, label: "④ 内接", count: "1 本" },
    { d: 5, label: "⑤ 内部", count: "0 本" },
  ];
  // 共通接線：単位法線 n、n·c1 − k = r1、n·c2 − k = ε r2（ε＝+1 で同じ側から、−1 ではさむ側から）
  const tangents = (x1: number, x2: number) => {
    const d = x2 - x1;
    const lines: { fx: number; fy: number; dx: number; dy: number }[] = [];
    const seen: string[] = [];
    for (const eps of [1, -1]) {
      const nx = -(r1 - eps * r2) / d;
      if (Math.abs(nx) > 1 + 1e-9) continue;
      const ny0 = Math.sqrt(Math.max(0, 1 - nx * nx));
      for (const sgn of [1, -1]) {
        const ny = ny0 * sgn;
        const key = `${nx.toFixed(4)},${ny.toFixed(4)}`;
        if (seen.includes(key)) continue;
        seen.push(key);
        lines.push({ fx: x1 - r1 * nx, fy: cy - r1 * ny, dx: -ny, dy: nx });
      }
    }
    return lines;
  };
  return (
    <svg
      viewBox="0 0 660 160"
      className="w-full h-auto"
      style={{ maxWidth: 660 }}
      role="img"
      aria-label="半径のちがう 2 つの円の、5 つの位置関係。左から、たがいに外部にあるとき共通接線は 4 本、外接するとき 3 本、2 点で交わるとき 2 本、内接するとき 1 本、一方が他方の内部にあるとき 0 本"
    >
      <defs>
        {cases.map((_, i) => (
          <clipPath key={i} id={`ms44-five-clip-${i}`}>
            <rect x={i * w + 2} y={30} width={w - 4} height={104} />
          </clipPath>
        ))}
      </defs>
      {cases.map((c, i) => {
        const mid = i * w + w / 2;
        const x1 = mid - c.d / 2;
        const x2 = x1 + c.d;
        return (
          <g key={i}>
            <g clipPath={`url(#ms44-five-clip-${i})`}>
              {tangents(x1, x2).map((t, k) => (
                <line key={k} x1={t.fx - 90 * t.dx} y1={t.fy - 90 * t.dy} x2={t.fx + 90 * t.dx} y2={t.fy + 90 * t.dy} stroke={accent} strokeWidth="1.2" />
              ))}
            </g>
            <circle cx={x1} cy={cy} r={r1} fill="none" stroke={stroke} strokeWidth="1.4" />
            <circle cx={x2} cy={cy} r={r2} fill="none" stroke={stroke} strokeWidth="1.4" />
            <text x={mid} y={148} fontSize="12" fill={stroke} textAnchor="middle">{c.label}</text>
            <text x={mid} y={22} fontSize="11" fill={muted} textAnchor="middle">共通接線 {c.count}</text>
          </g>
        );
      })}
    </svg>
  );
}
