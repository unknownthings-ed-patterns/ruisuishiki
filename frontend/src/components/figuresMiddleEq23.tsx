/**
 * 中学代数 系列23「2次方程式の利用」の図（背骨 docs/middle_taikei2_singles_design.md 系列23）。
 * マーカー：<<MS23_SIEVE>>（step1・辞書「解の吟味」）・<<MS23_BOX>>（step4）・<<MS23_MOVING>>（step7）。
 * 問うている値（解・紙の 1 辺・時刻・面積）は書かない。キャプションは問いで終える。
 */

/** 系列23 step1：方程式が返した 2 つの解を、場面の条件のふるいにかける図。値は書かない。 */
export function Ms23Sieve() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 8%, transparent)";
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="上に方程式の箱があり、そこから矢印が 2 本出て、解 1 と解 2 の 2 つの箱に分かれる。2 つの解はどちらも中身が書かれていない。その下に、場面の条件と書かれた横長のふるいがあり、ふるいの下は空いている。どちらの解がふるいを通るかは書かれていない"
    >
      <rect x="110" y="14" width="140" height="36" rx="8" fill={fill} stroke={stroke} strokeWidth="1.3" />
      <text x="180" y="37" fontSize="14" fill={stroke} textAnchor="middle">2次方程式</text>

      <path d="M 150 52 L 100 88" fill="none" stroke={accent} strokeWidth="1.5" />
      <polygon points="96,91 101,81 107,88" fill={accent} />
      <path d="M 210 52 L 260 88" fill="none" stroke={accent} strokeWidth="1.5" />
      <polygon points="264,91 253,88 259,81" fill={accent} />

      <rect x="50" y="94" width="100" height="36" rx="8" fill="none" stroke={stroke} strokeWidth="1.3" />
      <text x="100" y="117" fontSize="13" fill={stroke} textAnchor="middle">解 ① = ?</text>
      <rect x="210" y="94" width="100" height="36" rx="8" fill="none" stroke={stroke} strokeWidth="1.3" />
      <text x="260" y="117" fontSize="13" fill={stroke} textAnchor="middle">解 ② = ?</text>

      <line x1="100" y1="132" x2="100" y2="160" stroke={muted} strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1="260" y1="132" x2="260" y2="160" stroke={muted} strokeWidth="1.3" strokeDasharray="4 3" />

      {/* ふるい */}
      <rect x="30" y="162" width="300" height="26" rx="4" fill="none" stroke={stroke} strokeWidth="1.6" />
      {Array.from({ length: 14 }, (_, k) => (
        <line key={k} x1={50 + k * 20} y1="162" x2={50 + k * 20} y2="188" stroke={muted} strokeWidth="0.8" />
      ))}
      <rect x="120" y="166" width="120" height="18" rx="3" fill="var(--background)" />
      <text x="180" y="180" fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">場面の条件</text>

      <text x="100" y="212" fontSize="13" fill={muted} textAnchor="middle">通る？</text>
      <text x="260" y="212" fontSize="13" fill={muted} textAnchor="middle">通る？</text>

      <text x="180" y="246" fontSize="11" fill={muted} textAnchor="middle">
        式が返した 2 つの解は、どちらも場面の条件を通り抜けられる？
      </text>
    </svg>
  );
}

/** 系列23 step4：正方形の紙の展開図（四すみの 3 cm の正方形と折り目）。紙の 1 辺は x のまま。 */
export function Ms23Box() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const cut = "color-mix(in oklch, var(--foreground) 10%, transparent)";
  const base = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const L = 200; // 紙の 1 辺（模式）
  const c = 48; // 切り取る正方形の 1 辺（模式）
  const ox = 70;
  const oy = 30;
  return (
    <svg
      viewBox="0 0 360 290"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="正方形の紙の図。紙の 1 辺は x センチと書かれている。四すみに 1 辺 3 センチの小さな正方形があり、切り取る部分として灰色になっている。小さな正方形の内側の辺をつないだ点線が折り目で、中央の正方形が箱の底面になる。底面の 1 辺の長さは書かれていない。長さの比は模式で、実際の長さとは合わせていない"
    >
      <rect x={ox} y={oy} width={L} height={L} fill="none" stroke={stroke} strokeWidth="1.6" />
      {[
        [ox, oy],
        [ox + L - c, oy],
        [ox, oy + L - c],
        [ox + L - c, oy + L - c],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={c} height={c} fill={cut} stroke={stroke} strokeWidth="1" />
      ))}
      <rect x={ox + c} y={oy + c} width={L - 2 * c} height={L - 2 * c} fill={base} stroke="none" />
      {/* 折り目 */}
      <line x1={ox + c} y1={oy} x2={ox + c} y2={oy + L} stroke={accent} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={ox + L - c} y1={oy} x2={ox + L - c} y2={oy + L} stroke={accent} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={ox} y1={oy + c} x2={ox + L} y2={oy + c} stroke={accent} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={ox} y1={oy + L - c} x2={ox + L} y2={oy + L - c} stroke={accent} strokeWidth="1.2" strokeDasharray="5 4" />
      {/* 長さ */}
      <text x={ox + c / 2} y={oy - 6} fontSize="12" fill={stroke} textAnchor="middle">3 cm</text>
      <text x={ox - 6} y={oy + c / 2 + 4} fontSize="12" fill={stroke} textAnchor="end">3 cm</text>
      <line x1={ox} y1={oy + L + 14} x2={ox + L} y2={oy + L + 14} stroke={muted} strokeWidth="1" />
      <line x1={ox} y1={oy + L + 9} x2={ox} y2={oy + L + 19} stroke={muted} strokeWidth="1" />
      <line x1={ox + L} y1={oy + L + 9} x2={ox + L} y2={oy + L + 19} stroke={muted} strokeWidth="1" />
      <text x={ox + L / 2} y={oy + L + 32} fontSize="13" fill={stroke} textAnchor="middle" fontStyle="italic">x cm</text>
      <text x={ox + L / 2} y={oy + L / 2 - 4} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">底面</text>
      <text x={ox + L / 2} y={oy + L / 2 + 14} fontSize="12" fill={accent} textAnchor="middle">1 辺 ? cm</text>
      <text x={ox + L + 12} y={oy + L / 2} fontSize="11" fill={muted}>点線で</text>
      <text x={ox + L + 12} y={oy + L / 2 + 15} fontSize="11" fill={muted}>折る</text>
      <text x="180" y="284" fontSize="11" fill={muted} textAnchor="middle">
        紙の 1 辺がもっと短かったら、それでも箱はつくれる？
      </text>
    </svg>
  );
}

/** 系列23 step7：直角三角形 ABC（∠B=90°）と、A→B を動く P・B→C を動く Q。時刻と面積は書かない。 */
export function Ms23Moving() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const s = 12; // 1 cm = 12px
  const ox = 170;
  const oy = 228;
  const X = (x: number) => ox + x * s;
  const Y = (y: number) => oy - y * s;
  const A = [X(0), Y(16)];
  const B = [X(0), Y(0)];
  const C = [X(6), Y(0)];
  // 描く位置は問う時刻とは別（出発して 2 秒後の位置：AP = 4、BQ = 2）。
  const P = [X(0), Y(12)];
  const Q = [X(2), Y(0)];
  return (
    <svg
      viewBox="0 0 360 330"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="直角三角形 ABC。角 B が直角で、縦の辺 AB は 16 センチ、横の辺 BC は 6 センチ。点 P は A から B へ辺 AB の上を毎秒 2 センチで、点 Q は B から C へ辺 BC の上を毎秒 1 センチで動く。いまは P が AB の途中、Q が BC の途中にあり、三角形 PBQ に色がついている。時刻と面積は書かれていない"
    >
      <polygon points={`${P[0]},${P[1]} ${B[0]},${B[1]} ${Q[0]},${Q[1]}`} fill={accent} opacity="0.2" />
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="none" stroke={stroke} strokeWidth="1.8" />
      <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={accent} strokeWidth="1.8" />
      <polyline points={`${B[0] + 10},${B[1]} ${B[0] + 10},${B[1] - 10} ${B[0]},${B[1] - 10}`} fill="none" stroke={stroke} strokeWidth="1" />
      <text x={A[0]} y={A[1] - 8} fontSize="15" fill={stroke} textAnchor="middle" fontWeight="700">A</text>
      <text x={B[0] - 12} y={B[1] + 6} fontSize="15" fill={stroke} textAnchor="middle" fontWeight="700">B</text>
      <text x={C[0] + 12} y={C[1] + 6} fontSize="15" fill={stroke} textAnchor="middle" fontWeight="700">C</text>
      <circle cx={P[0]} cy={P[1]} r="4.5" fill={accent} />
      <text x={P[0] - 10} y={P[1] + 5} fontSize="15" fill={accent} fontWeight="700" textAnchor="end">P</text>
      <circle cx={Q[0]} cy={Q[1]} r="4.5" fill={accent} />
      <text x={Q[0] + 7} y={Q[1] - 7} fontSize="15" fill={accent} fontWeight="700">Q</text>
      {/* 辺 AB の長さ（左）と、P の動く向き（左のさらに外） */}
      <text x={A[0] - 14} y={Y(5)} fontSize="12" fill={stroke} textAnchor="end">AB = 16 cm</text>
      <path d={`M ${A[0] - 44} ${A[1] + 6} L ${A[0] - 44} ${A[1] + 62}`} fill="none" stroke={muted} strokeWidth="1.4" strokeDasharray="5 3" />
      <polygon points={`${A[0] - 44},${A[1] + 70} ${A[0] - 49},${A[1] + 61} ${A[0] - 39},${A[1] + 61}`} fill={muted} />
      <text x={A[0] - 52} y={A[1] + 38} fontSize="11" fill={muted} textAnchor="end">P は毎秒 2 cm</text>
      {/* 辺 BC の長さ（下）と、Q の動く向き（下のさらに外） */}
      <text x={(B[0] + C[0]) / 2} y={B[1] + 20} fontSize="12" fill={stroke} textAnchor="middle">BC = 6 cm</text>
      <path d={`M ${B[0] + 2} ${B[1] + 40} L ${C[0]} ${B[1] + 40}`} fill="none" stroke={muted} strokeWidth="1.4" strokeDasharray="5 3" />
      <polygon points={`${C[0] + 8},${B[1] + 40} ${C[0] - 1},${B[1] + 35} ${C[0] - 1},${B[1] + 45}`} fill={muted} />
      <text x={C[0] + 14} y={B[1] + 44} fontSize="11" fill={muted}>Q は毎秒 1 cm</text>
      <text x="180" y="316" fontSize="11" fill={muted} textAnchor="middle">
        P と Q が両方とも辺の上を動いていられるのは、いつまで？
      </text>
    </svg>
  );
}
