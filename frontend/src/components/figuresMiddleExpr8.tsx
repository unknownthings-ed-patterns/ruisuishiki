import React from "react";

/*
 * 中学代数 系列8「文字式で説明する」の図（middle_expr_explain_01）。
 * マーカー：<<MS8_CENTER>>（step2）・<<MS8_DIGITS>>（step7）・<<MS8_PATH>>（step9）。
 * どの図にも、問うている量（和・倍数・長さの差）は書かない。
 */

/** 系列8 step2：連続する 5 つの整数を、真ん中の n から左右に見る数直線。和は書かない。 */
export function Ms8Center() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const xs = [50, 115, 180, 245, 310];
  const labels = ["n−2", "n−1", "n", "n+1", "n+2"];
  const y = 110;
  return (
    <svg viewBox="0 0 360 170" className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label="数直線に、連続する 5 つの整数 n−2、n−1、n、n+1、n+2 が並ぶ。真ん中の n から左へ 1 と 2、右へ 1 と 2 離れた数が、左右で組になっている。和は書かれていない">
      <line x1="20" y1={y} x2="340" y2={y} stroke={stroke} strokeWidth="1.5" />
      <polygon points={`340,${y} 332,${y - 4} 332,${y + 4}`} fill={stroke} />
      {xs.map((x, i) => (
        <g key={i}>
          <line x1={x} y1={y - 6} x2={x} y2={y + 6} stroke={stroke} strokeWidth="1.5" />
          <circle cx={x} cy={y} r="4.5" fill={i === 2 ? accent : stroke} />
          <text x={x} y={y + 28} fontSize="15" fill={i === 2 ? accent : stroke} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight={i === 2 ? 700 : 400}>{labels[i]}</text>
        </g>
      ))}
      {/* 真ん中から左右へ同じだけ離れる弧（内側：1、外側：2） */}
      <path d={`M180,${y - 8} Q147,${y - 40} 115,${y - 8}`} fill="none" stroke={accent} strokeWidth="1.4" />
      <path d={`M180,${y - 8} Q213,${y - 40} 245,${y - 8}`} fill="none" stroke={accent} strokeWidth="1.4" />
      <path d={`M180,${y - 8} Q115,${y - 80} 50,${y - 8}`} fill="none" stroke={muted} strokeWidth="1.4" strokeDasharray="4 3" />
      <path d={`M180,${y - 8} Q245,${y - 80} 310,${y - 8}`} fill="none" stroke={muted} strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="147" y={y - 10} fontSize="11" fill={accent} textAnchor="middle">−1</text>
      <text x="213" y={y - 10} fontSize="11" fill={accent} textAnchor="middle">+1</text>
      <text x="100" y={y - 52} fontSize="12" fill={muted} textAnchor="middle">−2</text>
      <text x="260" y={y - 52} fontSize="12" fill={muted} textAnchor="middle">+2</text>
      <text x="180" y="160" fontSize="11" fill={muted} textAnchor="middle">真ん中から左右へ、同じだけ離れた数が組になる</text>
    </svg>
  );
}

/** 系列8 step7：2 けたの数を十の位・一の位の箱で表し、入れかえた数と並べる。和は書かない。 */
export function Ms8Digits() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const box = (x: number, y: number, letter: string, tone: string) => (
    <g>
      <rect x={x} y={y} width="46" height="46" rx="6" fill="none" stroke={tone} strokeWidth="1.8" />
      <text x={x + 23} y={y + 31} fontSize="22" fill={tone} textAnchor="middle" fontFamily="serif" fontStyle="italic">{letter}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 200" className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label="2 けたの数を、十の位の箱 a と一の位の箱 b で表した図。もとの数は十が a こと一が b こ。入れかえた数は十の位に b、一の位に a が入り、十が b こと一が a こ。2 つの数の和は書かれていない">
      <text x="88" y="22" fontSize="12" fill={muted} textAnchor="middle">十の位</text>
      <text x="138" y="22" fontSize="12" fill={muted} textAnchor="middle">一の位</text>
      <text x="10" y="62" fontSize="11" fill={stroke}>もと</text>
      {box(65, 34, "a", accent)}
      {box(115, 34, "b", stroke)}
      <text x="180" y="64" fontSize="14" fill={stroke}>十が a こ、一が b こ</text>
      <text x="10" y="136" fontSize="11" fill={stroke}>入れかえ</text>
      {box(65, 108, "b", stroke)}
      {box(115, 108, "a", accent)}
      <text x="180" y="138" fontSize="14" fill={stroke}>十が b こ、一が a こ</text>
      <text x="180" y="188" fontSize="11" fill={muted} textAnchor="middle">2 つの数をたすと、a と b はそれぞれ何こずつ集まる？</text>
    </svg>
  );
}

/** 系列8 step9：長方形の花だんのまわりに幅 3 m の道。外側と内側のまわりの長さの差は書かない。 */
export function Ms8Path() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg viewBox="0 0 360 230" className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label="縦 x メートル、横 y メートルの長方形の花だんのまわりに、幅 3 メートルの道がある。道の外側も長方形。外側と花だんのまわりの長さの差は書かれていない">
      <rect x="60" y="30" width="240" height="150" fill="none" stroke={stroke} strokeWidth="1.6" />
      <rect x="95" y="65" width="170" height="80" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="180" y="110" fontSize="14" fill={accent} textAnchor="middle">花だん</text>
      {/* 内側の辺の名前 */}
      <text x="180" y="82" fontSize="15" fill={accent} textAnchor="middle" fontFamily="serif" fontStyle="italic">y m</text>
      <text x="112" y="110" fontSize="15" fill={accent} textAnchor="middle" fontFamily="serif" fontStyle="italic">x m</text>
      {/* 道の幅（上と右） */}
      <line x1="230" y1="30" x2="230" y2="65" stroke={muted} strokeWidth="1" />
      <polygon points="230,30 226,38 234,38" fill={muted} />
      <polygon points="230,65 226,57 234,57" fill={muted} />
      <text x="238" y="52" fontSize="12" fill={muted}>3 m</text>
      <line x1="265" y1="160" x2="300" y2="160" stroke={muted} strokeWidth="1" />
      <polygon points="265,160 273,156 273,164" fill={muted} />
      <polygon points="300,160 292,156 292,164" fill={muted} />
      <text x="282" y="175" fontSize="12" fill={muted} textAnchor="middle">3 m</text>
      <text x="180" y="210" fontSize="12" fill={muted} textAnchor="middle">道の幅は、どこも 3 m</text>
    </svg>
  );
}
