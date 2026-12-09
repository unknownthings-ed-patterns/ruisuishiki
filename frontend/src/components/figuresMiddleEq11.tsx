/**
 * 中学代数の鎖 第3章 系列11「1次方程式の利用」の図（seriesMiddleEq11.ts）。
 * マーカー：<<MS11_SHARES>>（step3）・<<MS11_CHASE>>（step5）・<<MS11_SALT>>（derivation の Step 7 節・辞書「濃度」）。
 * step の図は、問うている量（色紙の枚数・人数・追いつく時間）を書かない。
 * MS11_SALT は解いたあとに読む derivation と辞書でだけ使う（step7 には置かない）。
 */

/** 系列11 step3：2 通りの配り方を並べた帯。総数と人数は書かない。 */
export function Ms11Shares() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const x0 = 24;
  const n = 6; // 描く区切りの数（人数そのものではない。途中は「…」で省く）
  const unit6 = 40; // 6 枚ぶんの長さ（模式図。長さの比は正確でない）
  const total = n * unit6 + 48; // 色紙の枚数にあたる位置（x0 からの長さ）
  const unit7 = (total + 40) / n; // 7 枚ずつだと、色紙の枚数より少し先まで要る
  const rowA = 70;
  const rowB = 140;
  const h = 26;
  const cells = (y: number, u: number, label: string, key: string) =>
    Array.from({ length: n }, (_, k) => {
      const x = x0 + k * u;
      const skip = k === 3; // 4 つ目を「…」にする
      return (
        <g key={`${key}${k}`}>
          <rect x={x} y={y} width={u} height={h} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={x + u / 2} y={y + 18} fontSize="13" fill={stroke} textAnchor="middle">
            {skip ? "…" : label}
          </text>
        </g>
      );
    });
  const endA = x0 + n * unit6;
  const endB = x0 + n * unit7;
  return (
    <svg
      viewBox="0 0 400 210"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="色紙の配り方を 2 本の帯で比べた図。上の帯は 1 人に 6 枚ずつのまとまりが人数分並び、そのあとに余りの 8 枚がつく。下の帯は 1 人に 7 枚ずつのまとまりが人数分並ぶが、最後の 5 枚ぶんが点線で、足りない。2 本の帯は、色紙の枚数を示す同じ縦の点線で止まっている。色紙の枚数と人数は書かれていない"
    >
      {/* 色紙の枚数（同じ位置） */}
      <line x1={x0} y1="34" x2={x0 + total} y2="34" stroke={accent} strokeWidth="1.5" />
      <line x1={x0} y1="28" x2={x0} y2="40" stroke={accent} strokeWidth="1.5" />
      <line x1={x0 + total} y1="28" x2={x0 + total} y2="40" stroke={accent} strokeWidth="1.5" />
      <text x={x0 + total / 2} y="22" fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">色紙の枚数 ?</text>
      <line x1={x0 + total} y1="40" x2={x0 + total} y2={rowB + h + 8} stroke={accent} strokeWidth="1.2" strokeDasharray="4 3" />

      {/* 上：6 枚ずつ＋余り 8 */}
      <text x={x0} y={rowA - 8} fontSize="12" fill={muted}>1 人に 6 枚ずつ</text>
      {cells(rowA, unit6, "6", "a")}
      <rect x={endA} y={rowA} width={x0 + total - endA} height={h} fill={accent} fillOpacity="0.15" stroke={stroke} strokeWidth="1.2" />
      <text x={(endA + x0 + total) / 2} y={rowA + 18} fontSize="12" fill={stroke} textAnchor="middle">余り 8</text>

      {/* 下：7 枚ずつ、最後が 5 枚足りない */}
      <text x={x0} y={rowB - 8} fontSize="12" fill={muted}>1 人に 7 枚ずつ</text>
      {cells(rowB, unit7, "7", "b")}
      <rect x={x0 + total} y={rowB} width={endB - x0 - total} height={h} fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="4 3" />
      <text x={(x0 + total + endB) / 2} y={rowB + h + 18} fontSize="12" fill={accent} textAnchor="middle">足りない 5</text>

      <text x={x0} y="202" fontSize="12" fill={muted}>まとまりの数は、どちらの帯も人数と同じ</text>
    </svg>
  );
}

/** 系列11 step5：兄と弟の進む線分図。追いつく時間と、その地点までの道のりは書かない。 */
export function Ms11Chase() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const x0 = 40;
  const xPark = 370;
  const xHead = 238; // 弟が 10 分で進んだ地点（600 m・1 km＝330px の縮尺）
  const xMeet = 337; // 追いついた地点（900 m・同じ縮尺）
  const yB = 80; // 兄
  const yY = 150; // 弟
  const arrow = (x1: number, y: number, x2: number, color: string) => (
    <g>
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} stroke={color} strokeWidth="2.2" />
      <polygon points={`${x2},${y} ${x2 - 9},${y - 5} ${x2 - 9},${y + 5}`} fill={color} />
    </g>
  );
  return (
    <svg
      viewBox="0 0 410 200"
      className="w-full h-auto"
      style={{ maxWidth: 410 }}
      role="img"
      aria-label="家から公園までの道を 2 本の線で表した図。上の線は兄で、分速 180 メートルの自転車で家から追いついた地点まで進み、かかった時間は ? 分。下の線は弟で、分速 60 メートルで先に 10 分歩き、そのあと ? 分歩いて同じ地点に着く。追いつく時間と、その地点までの道のりは書かれていない"
    >
      {/* 家・公園 */}
      <text x={x0} y="22" fontSize="13" fill={stroke} textAnchor="middle">家</text>
      <text x={xPark} y="22" fontSize="13" fill={stroke} textAnchor="middle">公園</text>
      <line x1={x0} y1="30" x2={x0} y2={yY + 10} stroke={muted} strokeWidth="1" />
      <line x1={xPark} y1="30" x2={xPark} y2={yY + 10} stroke={muted} strokeWidth="1" />
      <line x1={x0} y1="40" x2={xPark} y2="40" stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <text x={(x0 + xPark) / 2} y="36" fontSize="11" fill={muted} textAnchor="middle">1 km</text>

      {/* 追いついた地点 */}
      <line x1={xMeet} y1="50" x2={xMeet} y2={yY + 10} stroke={accent} strokeWidth="1.4" strokeDasharray="4 3" />
      <text x={xMeet} y="60" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">追いついた地点</text>

      {/* 兄 */}
      <text x={x0 - 8} y={yB + 4} fontSize="13" fill={stroke} textAnchor="end">兄</text>
      {arrow(x0, yB, xMeet, accent)}
      <text x={(x0 + xMeet) / 2} y={yB - 8} fontSize="12" fill={stroke} textAnchor="middle">分速 180 m</text>
      <text x={(x0 + xMeet) / 2} y={yB + 20} fontSize="12" fill={accent} textAnchor="middle">? 分間</text>

      {/* 弟 */}
      <text x={x0 - 8} y={yY + 4} fontSize="13" fill={stroke} textAnchor="end">弟</text>
      <line x1={x0} y1={yY} x2={xHead} y2={yY} stroke={stroke} strokeWidth="2.2" />
      <line x1={xHead} y1={yY - 6} x2={xHead} y2={yY + 6} stroke={stroke} strokeWidth="1.4" />
      {arrow(xHead, yY, xMeet, stroke)}
      <text x={(x0 + xMeet) / 2} y={yY - 10} fontSize="12" fill={stroke} textAnchor="middle">分速 60 m</text>
      <text x={(x0 + xHead) / 2} y={yY + 22} fontSize="12" fill={stroke} textAnchor="middle">先に 10 分間</text>
      <text x={(xHead + xMeet) / 2} y={yY + 22} fontSize="12" fill={accent} textAnchor="middle">? 分間</text>

      <text x="205" y="194" fontSize="12" fill={muted} textAnchor="middle">追いついたとき、2 人の家からの道のりは？</text>
    </svg>
  );
}

/** 系列11 derivation（Step 7 節）・辞書「濃度」：水を加える前とあとのビーカー。食塩の重さは変わらない。 */
export function Ms11Salt() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const beaker = (x: number, w: number, liquidTop: number, key: string) => {
    const bottom = 150;
    return (
      <g key={key}>
        <rect x={x} y={liquidTop} width={w} height={bottom - liquidTop} fill={accent} fillOpacity="0.12" />
        <polyline points={`${x},40 ${x},${bottom} ${x + w},${bottom} ${x + w},40`} fill="none" stroke={stroke} strokeWidth="1.8" />
        {/* 食塩の粒（どちらも同じ数） */}
        {Array.from({ length: 10 }, (_, k) => (
          <circle key={k} cx={x + 12 + (k % 5) * ((w - 24) / 4)} cy={bottom - 12 - Math.floor(k / 5) * 12} r="3.2" fill={accent} />
        ))}
      </g>
    );
  };
  return (
    <svg
      viewBox="0 0 400 230"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="水を加える前とあとのビーカーの図。左は濃度 8 パーセントの食塩水 250 グラム、右は水を加えたあとの濃度 5 パーセントの食塩水 400 グラム。どちらのビーカーにも同じ数の食塩の粒が描かれ、食塩はどちらも 20 グラムで変わらない"
    >
      {beaker(40, 100, 100, "before")}
      {beaker(240, 120, 60, "after")}
      <text x="200" y="98" fontSize="13" fill={stroke} textAnchor="middle">水を加える</text>
      <line x1="160" y1="108" x2="226" y2="108" stroke={stroke} strokeWidth="1.6" />
      <polygon points="232,108 223,103 223,113" fill={stroke} />

      <text x="90" y="174" fontSize="13" fill={stroke} textAnchor="middle">250 g・8 %</text>
      <text x="300" y="174" fontSize="13" fill={stroke} textAnchor="middle">400 g・5 %</text>
      <text x="90" y="196" fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">食塩 20 g</text>
      <text x="300" y="196" fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">食塩 20 g</text>
      <text x="200" y="222" fontSize="12" fill={muted} textAnchor="middle">濃度は変わっても、食塩の重さは変わらない</text>
    </svg>
  );
}
