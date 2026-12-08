/**
 * 中学代数 系列14「関数と比例」の図（背骨 docs/middle_functions_design.md 系列14）。
 * マーカー：<<MS14_TANK>>（step1）・<<MS14_BIKE>>（step4）・<<MS14_PLANE>>（step6）。
 * <<MS14_LINES>> は derivation と辞書「比例定数」用（step には置かない）。
 * step の図には、問うている値（7 分後の深さ・2 時間前の位置・対称な点 R）を書かない。
 */

/** 系列14 step1：水を入れる時間 x 分と深さ y cm の表。y は x=3 まで、x=7 の欄は「?」。 */
export function Ms14Tank() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const xs = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const ys: (number | null)[] = [0, 5, 10, 15, null, null, null, null, null];
  const hx = 14; // 見出し列の左
  const hw = 66; // 見出し列の幅
  const cw = 32;
  const ch = 30;
  const top = 46;
  const ox = hx + hw;
  return (
    <svg
      viewBox="0 0 380 190"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="水を入れ始めてからの時間 x 分と、水の深さ y センチの表。x は 0 から 8 まで。y は x が 0、1、2、3 のとき 0、5、10、15 と書かれ、その先は空いている。x が 7 の欄ははてな。x が 1 ふえるごとに y がいくつふえるかも、はてなのまま"
    >
      {/* x が 1 ふえる印 */}
      {[0, 1, 2].map((k) => (
        <text key={`dx${k}`} x={ox + k * cw + cw} y={top - 10} fontSize="11" fill={muted} textAnchor="middle">+1</text>
      ))}
      {["x（分）", "y（cm）"].map((h, r) => (
        <g key={h}>
          <rect x={hx} y={top + r * ch} width={hw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={hx + hw / 2} y={top + r * ch + 20} fontSize="13" fill={stroke} textAnchor="middle">{h}</text>
        </g>
      ))}
      {xs.map((v, k) => {
        const ask = v === 7;
        return (
          <g key={k}>
            <rect x={ox + k * cw} y={top} width={cw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
            <text x={ox + k * cw + cw / 2} y={top + 20} fontSize="14" fill={stroke} textAnchor="middle">{v}</text>
            <rect
              x={ox + k * cw}
              y={top + ch}
              width={cw}
              height={ch}
              fill="none"
              stroke={ask ? accent : stroke}
              strokeWidth={ask ? 2 : 1.2}
            />
            <text
              x={ox + k * cw + cw / 2}
              y={top + ch + 20}
              fontSize="14"
              fill={ask ? accent : stroke}
              fontWeight={ask ? 700 : 400}
              textAnchor="middle"
            >
              {ask ? "?" : ys[k] === null ? "" : ys[k]}
            </text>
          </g>
        );
      })}
      {/* y のふえ方は「+?」 */}
      {[0, 1, 2].map((k) => (
        <text key={`dy${k}`} x={ox + k * cw + cw} y={top + 2 * ch + 18} fontSize="11" fill={accent} textAnchor="middle" fontWeight="700">+?</text>
      ))}
      <text x={190} y={160} fontSize="12" fill={muted} textAnchor="middle">深さ 45 cm の水そう。いっぱいになるまで、同じ割合で入れる</text>
      <text x={190} y={180} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">1 分ごとに、深さはどれだけふえる？</text>
    </svg>
  );
}

/** 系列14 step4：東西の道と地点 O。東へ時速 12 km の自転車。2 時間前の位置は「?」。 */
export function Ms14Bike() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const o = 190; // 地点 O
  const u = 48; // 1 時間ぶん
  const lineY = 110;
  const hours = [-3, -2, -1, 0, 1, 2, 3];
  return (
    <svg
      viewBox="0 0 380 210"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="西から東へのびるまっすぐな道。中央が地点 O で、東が正の向き。自転車が東へ時速 12 キロで O を通過している。目もりは、O を通過する 3 時間前から 3 時間後まで、1 時間ごと。1 時間後の位置はプラス 12 キロ。2 時間前の位置ははてなのまま"
    >
      <text x={16} y={lineY + 5} fontSize="14" fill={stroke} fontWeight="700">西</text>
      <text x={352} y={lineY + 5} fontSize="14" fill={stroke} fontWeight="700">東</text>
      <line x1={36} y1={lineY} x2={344} y2={lineY} stroke={stroke} strokeWidth="1.6" />
      <polygon points={`348,${lineY} 340,${lineY - 4} 340,${lineY + 4}`} fill={stroke} />
      {hours.map((h) => {
        const x = o + h * u;
        return (
          <g key={h}>
            <line x1={x} y1={lineY - 6} x2={x} y2={lineY + 6} stroke={stroke} strokeWidth="1.3" />
            <text x={x} y={lineY + 24} fontSize="12" fill={muted} textAnchor="middle">
              {h === 0 ? "0" : h < 0 ? `−${-h}` : `${h}`}
            </text>
          </g>
        );
      })}
      <text x={o} y={lineY + 42} fontSize="11" fill={muted} textAnchor="middle">x（時間）</text>
      {/* 地点 O の km */}
      <text x={o} y={lineY - 14} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">O</text>
      {/* 1 時間後 +12 km（与えられた速さ） */}
      <text x={o + u} y={lineY - 14} fontSize="12" fill={stroke} textAnchor="middle">+12 km</text>
      {/* 2 時間前 ? */}
      <circle cx={o - 2 * u} cy={lineY} r={6} fill="none" stroke={accent} strokeWidth="2" />
      <text x={o - 2 * u} y={lineY - 14} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      {/* 自転車 */}
      <g transform={`translate(${o - 18}, 42)`}>
        <circle cx={6} cy={22} r={9} fill="none" stroke={accent} strokeWidth="1.8" />
        <circle cx={32} cy={22} r={9} fill="none" stroke={accent} strokeWidth="1.8" />
        <polyline points="6,22 15,8 28,8 32,22" fill="none" stroke={accent} strokeWidth="1.8" />
        <line x1={15} y1={8} x2={19} y2={22} stroke={accent} strokeWidth="1.8" />
        <line x1={28} y1={8} x2={30} y2={2} stroke={accent} strokeWidth="1.8" />
      </g>
      <line x1={o + 26} y1={56} x2={o + 70} y2={56} stroke={accent} strokeWidth="1.8" />
      <polygon points={`${o + 76},56 ${o + 68},52 ${o + 68},60`} fill={accent} />
      <text x={o + 80} y={60} fontSize="12" fill={accent} fontWeight="700">東へ時速 12 km</text>
      <text x={190} y={196} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">O を通過する 2 時間前、自転車はどこにいた？</text>
    </svg>
  );
}

/** 系列14 step6：座標平面と点 P(−5, 2)。原点に関して対称な点 R は描かない。 */
export function Ms14Plane() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const c = 20; // 1 目もり
  const n = 6;
  const ox = 160;
  const oy = 150;
  const X = (v: number) => ox + v * c;
  const Y = (v: number) => oy - v * c;
  const ticks = Array.from({ length: 2 * n + 1 }, (_, k) => k - n);
  return (
    <svg
      viewBox="0 0 320 320"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="方眼の上に、横の x 軸と縦の y 軸が原点 O で垂直に交わる座標平面。目もりはどちらもマイナス 6 から 6。原点より左上に点 P があり、P から x 軸と y 軸へ点線が下りている。原点に関して P と対称な点は描かれていない"
    >
      {ticks.map((t) => (
        <g key={`g${t}`}>
          <line x1={X(t)} y1={Y(-n)} x2={X(t)} y2={Y(n)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
          <line x1={X(-n)} y1={Y(t)} x2={X(n)} y2={Y(t)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
        </g>
      ))}
      <line x1={X(-n) - 8} y1={oy} x2={X(n) + 10} y2={oy} stroke={stroke} strokeWidth="1.5" />
      <polygon points={`${X(n) + 14},${oy} ${X(n) + 6},${oy - 4} ${X(n) + 6},${oy + 4}`} fill={stroke} />
      <line x1={ox} y1={Y(-n) + 8} x2={ox} y2={Y(n) - 10} stroke={stroke} strokeWidth="1.5" />
      <polygon points={`${ox},${Y(n) - 14} ${ox - 4},${Y(n) - 6} ${ox + 4},${Y(n) - 6}`} fill={stroke} />
      <text x={X(n) + 12} y={oy + 16} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 8} y={Y(n) - 6} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 12} y={oy + 14} fontSize="12" fill={stroke}>O</text>
      {ticks
        .filter((t) => t !== 0 && t % 2 === 0)
        .map((t) => (
          <g key={`l${t}`}>
            <text x={X(t)} y={oy + 14} fontSize="10" fill={muted} textAnchor="middle">{t < 0 ? `−${-t}` : t}</text>
            <text x={ox + 5} y={Y(t) + 4} fontSize="10" fill={muted} textAnchor="start">{t < 0 ? `−${-t}` : t}</text>
          </g>
        ))}
      {/* 点 P(−5, 2) と、軸へ下ろした点線 */}
      <line x1={X(-5)} y1={Y(2)} x2={X(-5)} y2={oy} stroke={accent} strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1={X(-5)} y1={Y(2)} x2={ox} y2={Y(2)} stroke={accent} strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx={X(-5)} cy={Y(2)} r={4.5} fill={accent} />
      <text x={X(-5) - 4} y={Y(2) - 9} fontSize="15" fill={accent} fontWeight="700" textAnchor="middle">P</text>
      <text x={160} y={306} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">原点 O をはさんで、P のちょうど反対側にある点は？</text>
    </svg>
  );
}

/** derivation・辞書「比例定数」用：比例 y=(3/2)x と y=−(1/2)x のグラフ。どちらも原点を通る。 */
export function Ms14Lines() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const c = 26;
  const n = 4;
  const ox = 170;
  const oy = 140;
  const X = (v: number) => ox + v * c;
  const Y = (v: number) => oy - v * c;
  const ticks = Array.from({ length: 2 * n + 1 }, (_, k) => k - n);
  // y = 1.5x は x = −8/3 〜 8/3 で枠内
  const a1 = 1.5;
  const a2 = -0.5;
  const x1 = n / a1;
  return (
    <svg
      viewBox="0 0 340 300"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="座標平面に、原点を通る 2 本の直線。1 本は比例定数が 2 分の 3 の比例のグラフで右上がり。x が 1 ふえると y は 2 分の 3 ふえる。もう 1 本は比例定数がマイナス 2 分の 1 の比例のグラフで右下がり。x が 1 ふえると y は 2 分の 1 へる"
    >
      {ticks.map((t) => (
        <g key={`g${t}`}>
          <line x1={X(t)} y1={Y(-n)} x2={X(t)} y2={Y(n)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
          <line x1={X(-n)} y1={Y(t)} x2={X(n)} y2={Y(t)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
        </g>
      ))}
      <line x1={X(-n) - 6} y1={oy} x2={X(n) + 8} y2={oy} stroke={stroke} strokeWidth="1.4" />
      <line x1={ox} y1={Y(-n) + 6} x2={ox} y2={Y(n) - 8} stroke={stroke} strokeWidth="1.4" />
      <text x={X(n) + 10} y={oy + 14} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 6} y={Y(n) - 4} fontSize="13" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 13} y={oy + 13} fontSize="11" fill={stroke}>O</text>
      {[-4, -2, 2, 4].map((t) => (
        <g key={`l${t}`}>
          <text x={X(t)} y={oy + 14} fontSize="10" fill={muted} textAnchor="middle">{t < 0 ? `−${-t}` : t}</text>
          <text x={ox - 5} y={Y(t) + 4} fontSize="10" fill={muted} textAnchor="end">{t < 0 ? `−${-t}` : t}</text>
        </g>
      ))}
      {/* y = (3/2)x */}
      <line x1={X(-x1)} y1={Y(-n)} x2={X(x1)} y2={Y(n)} stroke={accent} strokeWidth="2" />
      <line x1={X(1)} y1={Y(1.5)} x2={X(2)} y2={Y(1.5)} stroke={accent} strokeWidth="1.3" strokeDasharray="3 2" />
      <line x1={X(2)} y1={Y(1.5)} x2={X(2)} y2={Y(3)} stroke={accent} strokeWidth="1.3" strokeDasharray="3 2" />
      <text x={X(1.5)} y={Y(1.5) + 13} fontSize="10" fill={accent} textAnchor="middle">+1</text>
      <text x={X(2) + 5} y={Y(2.25) + 4} fontSize="10" fill={accent}>+3/2</text>
      <text x={X(2.6) + 4} y={Y(4) + 4} fontSize="12" fill={accent} fontWeight="700">y = (3/2)x</text>
      {/* y = −(1/2)x */}
      <line x1={X(-n)} y1={Y(-a2 * n)} x2={X(n)} y2={Y(a2 * n)} stroke={stroke} strokeWidth="2" />
      <line x1={X(2)} y1={Y(-1)} x2={X(3)} y2={Y(-1)} stroke={stroke} strokeWidth="1.3" strokeDasharray="3 2" />
      <line x1={X(3)} y1={Y(-1)} x2={X(3)} y2={Y(-1.5)} stroke={stroke} strokeWidth="1.3" strokeDasharray="3 2" />
      <text x={X(2.5)} y={Y(-1) - 5} fontSize="10" fill={stroke} textAnchor="middle">+1</text>
      <text x={X(3) + 5} y={Y(-1.25) + 4} fontSize="10" fill={stroke}>−1/2</text>
      <text x={X(1.2)} y={Y(-2.6)} fontSize="12" fill={stroke} fontWeight="700">y = −(1/2)x</text>
      <text x={170} y={272} fontSize="12" fill={muted} textAnchor="middle">比例定数が正なら右上がり、負なら右下がり。</text>
      <text x={170} y={290} fontSize="12" fill={muted} textAnchor="middle">どちらも原点を通る</text>
    </svg>
  );
}
