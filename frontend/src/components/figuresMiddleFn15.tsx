/**
 * 中学代数 系列15「反比例」の図（背骨 docs/middle_functions_design.md「系列15」）。
 * マーカー：<<MS15_RECT>>（step1）・<<MS15_NEG>>（step5）・<<MS15_RATE>>（step9）。
 * どの図にも、問うている値（step1 の縦・step5 の y の増加量・step9 の変化の割合）は書かない。
 */

/** 系列15 step1：面積の同じ 2 つの長方形。横 3 cm・縦 10 cm と、横 6 cm・縦 ? cm。 */
export function Ms15Rect() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 400 240"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="面積がどちらも 30 平方センチメートルの長方形が 2 つ並んでいる。左は横 3 センチメートル、縦 10 センチメートル。右は横が 2 倍の 6 センチメートルで、縦ははてなのまま"
    >
      {/* 左の長方形：横 3・縦 10（1 cm = 20px 横、15px 縦） */}
      <rect x={80} y={30} width={60} height={150} fill="none" stroke={stroke} strokeWidth="1.6" />
      <text x={110} y={110} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">30 cm²</text>
      <text x={110} y={200} fontSize="13" fill={stroke} textAnchor="middle">横 3 cm</text>
      <text x={72} y={110} fontSize="13" fill={stroke} textAnchor="end">縦 10 cm</text>

      {/* 右の長方形：横 6・縦 ?（縮尺どおり） */}
      <rect x={210} y={105} width={120} height={75} fill="none" stroke={stroke} strokeWidth="1.6" />
      <text x={270} y={148} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">30 cm²</text>
      <text x={270} y={200} fontSize="13" fill={stroke} textAnchor="middle">横 6 cm</text>
      <text x={338} y={148} fontSize="13" fill={accent} fontWeight="700">縦 ? cm</text>

      {/* 横 2 倍の矢印 */}
      <path d="M 150 70 Q 175 50 200 70" fill="none" stroke={muted} strokeWidth="1.4" />
      <path d="M 192 64 L 200 70 L 191 73" fill="none" stroke={muted} strokeWidth="1.4" />
      <text x={175} y={48} fontSize="12" fill={muted} textAnchor="middle">横は 2 倍</text>

      <text x={200} y={228} fontSize="11" fill={muted} textAnchor="middle">面積が同じまま横が 2 倍。縦はどうなる？</text>
    </svg>
  );
}

/** 系列15 step5：比例定数が負の反比例 y = −20/x のグラフ。x が 2 から 5 へ増えるとき y はどちらへ動く？ y の値は書かない。 */
export function Ms15Neg() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const ox = 180;
  const oy = 130;
  const ux = 15; // x の 1 目もり
  const uy = 8; // y の 1 目もり
  const branch = (sign: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i += 1) {
      const X = 1.6 + (i * (10 - 1.6)) / 60;
      const Y = -20 / X;
      pts.push(`${(ox + sign * X * ux).toFixed(1)},${(oy - sign * Y * uy).toFixed(1)}`);
    }
    return `M ${pts.join(" L ")}`;
  };
  const px = ox + 2 * ux;
  const py = oy + (20 / 2) * uy;
  const qx = ox + 5 * ux;
  const qy = oy + (20 / 5) * uy;
  return (
    <svg
      viewBox="0 0 360 300"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="反比例 y イコール マイナス x 分の 20 のグラフ。左上と右下に 2 本の曲線がある。右下の曲線の上に、x が 2 の点と x が 5 の点が打たれ、x が 2 から 5 へ増える矢印と、そのとき y がどちらへ動くかを問うはてなの矢印がある。y の値は書かれていない"
    >
      {/* 座標軸 */}
      <path d={`M 20 ${oy} L 340 ${oy}`} fill="none" stroke={muted} strokeWidth="1" />
      <path d={`M 332 ${oy - 5} L 340 ${oy} L 332 ${oy + 5}`} fill="none" stroke={muted} strokeWidth="1" />
      <path d={`M ${ox} 270 L ${ox} 14`} fill="none" stroke={muted} strokeWidth="1" />
      <path d={`M ${ox - 5} 22 L ${ox} 14 L ${ox + 5} 22`} fill="none" stroke={muted} strokeWidth="1" />
      <text x={344} y={oy + 4} fontSize="13" fill={muted} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 8} y={20} fontSize="13" fill={muted} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 6} y={oy + 14} fontSize="11" fill={muted} textAnchor="end">O</text>

      <path d={branch(1)} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d={branch(-1)} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <text x={40} y={230} fontSize="13" fill={stroke} fontFamily="serif">
        <tspan fontStyle="italic">y</tspan> = −20 / <tspan fontStyle="italic">x</tspan>
      </text>

      {/* x = 2, 5 の目もりと点 */}
      <text x={px} y={oy - 6} fontSize="12" fill={stroke} textAnchor="middle">2</text>
      <text x={qx} y={oy - 6} fontSize="12" fill={stroke} textAnchor="middle">5</text>
      <path d={`M ${px} ${oy} L ${px} ${py}`} fill="none" stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <path d={`M ${qx} ${oy} L ${qx} ${qy}`} fill="none" stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx={px} cy={py} r={3.5} fill={accent} />
      <circle cx={qx} cy={qy} r={3.5} fill={accent} />

      {/* x の増加の矢印 */}
      <path d={`M ${px} 262 L ${qx} 262`} fill="none" stroke={accent} strokeWidth="1.8" />
      <path d={`M ${qx - 7} 257 L ${qx} 262 L ${qx - 7} 267`} fill="none" stroke={accent} strokeWidth="1.8" />
      <text x={(px + qx) / 2} y={284} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">x が増加</text>

      {/* y の動きを問う矢印（向きは書かない） */}
      <path d={`M ${qx + 26} ${py} L ${qx + 26} ${qy}`} fill="none" stroke={accent} strokeWidth="1.8" strokeDasharray="4 3" />
      <text x={qx + 34} y={(py + qy) / 2 + 4} fontSize="13" fill={accent} fontWeight="700">y は ?</text>
    </svg>
  );
}

/** 系列15 step9：反比例 y = 36/x のグラフに、x = 1〜3 と x = 3〜9 の 2 本の線分。2 本目の変化の割合は書かない。 */
export function Ms15Rate() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const ox = 40;
  const oy = 270;
  const ux = 30;
  const uy = 6;
  const sx = (x: number) => ox + x * ux;
  const sy = (y: number) => oy - y * uy;
  const pts: string[] = [];
  for (let i = 0; i <= 80; i += 1) {
    const X = 0.9 + (i * (10.5 - 0.9)) / 80;
    pts.push(`${sx(X).toFixed(1)},${sy(36 / X).toFixed(1)}`);
  }
  const A = [sx(1), sy(36)];
  const B = [sx(3), sy(12)];
  const C = [sx(9), sy(4)];
  return (
    <svg
      viewBox="0 0 380 310"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="反比例 y イコール x 分の 36 のグラフの、x が正の部分。曲線上の x が 1、3、9 の点を線分で結んでいる。x が 1 から 3 の線分には変化の割合マイナス 12、x が 3 から 9 の線分には、はてなと書かれている"
    >
      {/* 座標軸 */}
      <path d={`M ${ox} ${oy} L 370 ${oy}`} fill="none" stroke={muted} strokeWidth="1" />
      <path d={`M 362 ${oy - 5} L 370 ${oy} L 362 ${oy + 5}`} fill="none" stroke={muted} strokeWidth="1" />
      <path d={`M ${ox} ${oy} L ${ox} 14`} fill="none" stroke={muted} strokeWidth="1" />
      <path d={`M ${ox - 5} 22 L ${ox} 14 L ${ox + 5} 22`} fill="none" stroke={muted} strokeWidth="1" />
      <text x={372} y={oy - 6} fontSize="13" fill={muted} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 8} y={20} fontSize="13" fill={muted} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 6} y={oy + 14} fontSize="11" fill={muted} textAnchor="end">O</text>

      <path d={`M ${pts.join(" L ")}`} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <text x={300} y={225} fontSize="13" fill={stroke} fontFamily="serif">
        <tspan fontStyle="italic">y</tspan> = 36 / <tspan fontStyle="italic">x</tspan>
      </text>

      {/* x の目もり 1・3・9 */}
      {[1, 3, 9].map((v) => (
        <g key={v}>
          <path d={`M ${sx(v)} ${oy - 4} L ${sx(v)} ${oy + 4}`} stroke={muted} strokeWidth="1" />
          <text x={sx(v)} y={oy + 18} fontSize="12" fill={stroke} textAnchor="middle">{v}</text>
        </g>
      ))}

      {/* 2 本の線分 */}
      <path d={`M ${A[0]} ${A[1]} L ${B[0]} ${B[1]}`} fill="none" stroke={accent} strokeWidth="2" />
      <path d={`M ${B[0]} ${B[1]} L ${C[0]} ${C[1]}`} fill="none" stroke={accent} strokeWidth="2" strokeDasharray="6 4" />
      {[A, B, C].map((p, k) => (
        <circle key={k} cx={p[0]} cy={p[1]} r={3.5} fill={accent} />
      ))}
      <text x={A[0] + 30} y={(A[1] + B[1]) / 2 - 6} fontSize="12" fill={accent} fontWeight="700">変化の割合 −12</text>
      <text x={(B[0] + C[0]) / 2} y={(B[1] + C[1]) / 2 - 12} fontSize="12" fill={accent} fontWeight="700" textAnchor="middle">変化の割合 ?</text>

      <text x={200} y={304} fontSize="11" fill={muted} textAnchor="middle">2 本の線分の傾き方は、同じ？</text>
    </svg>
  );
}
