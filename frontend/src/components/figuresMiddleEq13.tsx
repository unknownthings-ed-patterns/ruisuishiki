import React from "react";

/*
 * 中学代数 系列13「連立方程式の利用」の図（middle_eq_simul_apply_01）。
 * マーカー：<<MS13_SLOPE>>（step3）・<<MS13_MIX>>（step5）・<<MS13_YEARS>>（step6）。
 * どの図にも、問うている量（坂の道のり・混ぜる量・今年の人数）は書かない。
 */

/** 系列13 step3：平らな道と上り坂の線分図。区間の道のりは文字のまま（値は書かない）。 */
export function Ms13Slope() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const x0 = 30;
  const x1 = 210;
  const x2 = 330;
  const y = 70;
  return (
    <svg viewBox="0 0 360 180" className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label="家から展望台までの線分図。前半は平らな道で時速 12 キロメートル、後半は上り坂で時速 6 キロメートル。道のりの合計は 9 キロメートル、かかった時間の合計は 1 時間。平らな道と上り坂、それぞれの道のりは書かれていない">
      {/* 平らな道 */}
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={stroke} strokeWidth="2" />
      {/* 上り坂 */}
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={accent} strokeWidth="3" />
      {[x0, x1, x2].map((x, i) => (
        <line key={i} x1={x} y1={y - 7} x2={x} y2={y + 7} stroke={stroke} strokeWidth="1.5" />
      ))}
      <text x={x0} y={y + 26} fontSize="12" fill={stroke} textAnchor="middle">家</text>
      <text x={x2} y={y + 26} fontSize="12" fill={stroke} textAnchor="middle">展望台</text>
      <text x={(x0 + x1) / 2} y={y - 32} fontSize="12" fill={stroke} textAnchor="middle">平らな道</text>
      <text x={(x0 + x1) / 2} y={y - 14} fontSize="13" fill={stroke} textAnchor="middle" fontFamily="serif" fontStyle="italic">x km</text>
      <text x={(x1 + x2) / 2} y={y - 32} fontSize="12" fill={accent} textAnchor="middle">上り坂</text>
      <text x={(x1 + x2) / 2} y={y - 14} fontSize="13" fill={accent} textAnchor="middle" fontFamily="serif" fontStyle="italic">y km</text>
      <text x={(x0 + x1) / 2} y={y + 26} fontSize="11" fill={muted} textAnchor="middle">時速 12 km</text>
      <text x={(x1 + x2) / 2} y={y + 26} fontSize="11" fill={accent} textAnchor="middle">時速 6 km</text>
      {/* 全体の道のり */}
      <path d={`M${x0},${y + 40} L${x0},${y + 48} L${x2},${y + 48} L${x2},${y + 40}`} fill="none" stroke={muted} strokeWidth="1.2" />
      <text x={(x0 + x2) / 2} y={y + 66} fontSize="12" fill={stroke} textAnchor="middle">道のりの合計 9 km　かかった時間の合計 1 時間</text>
      <text x="180" y="170" fontSize="11" fill={muted} textAnchor="middle">道のりで 1 つ、時間で 1 つ——等しい関係はいくつ書ける？</text>
    </svg>
  );
}

/** 系列13 step5：濃さのちがう 2 つの食塩水を混ぜる。混ぜる前のそれぞれの重さは書かない。 */
export function Ms13Mix() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const beaker = (cx: number, w: number, h: number, label: string, sub: string, tone: string) => {
    const top = 130 - h;
    return (
      <g>
        <path d={`M${cx - w / 2},${top} L${cx - w / 2},130 L${cx + w / 2},130 L${cx + w / 2},${top}`} fill="none" stroke={tone} strokeWidth="1.8" />
        <rect x={cx - w / 2 + 2} y={top + 14} width={w - 4} height={h - 16} fill={tone} opacity="0.12" />
        <text x={cx} y={top + h / 2 + 10} fontSize="15" fill={tone} textAnchor="middle" fontWeight={700}>{label}</text>
        <text x={cx} y="152" fontSize="12" fill={tone} textAnchor="middle">{sub}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 360 200" className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label="濃さ 8 パーセントの食塩水と、濃さ 3 パーセントの食塩水を混ぜて、濃さ 5 パーセントの食塩水を 400 グラム作る図。混ぜる前のそれぞれの重さは書かれていない">
      {beaker(55, 62, 70, "8%", "？ g", stroke)}
      <text x="113" y="100" fontSize="22" fill={stroke} textAnchor="middle">＋</text>
      {beaker(170, 62, 70, "3%", "？ g", stroke)}
      <text x="228" y="100" fontSize="22" fill={stroke} textAnchor="middle">→</text>
      {beaker(300, 80, 95, "5%", "400 g", accent)}
      <text x="180" y="178" fontSize="11" fill={muted} textAnchor="middle">食塩水の重さと、とけている食塩の重さ。</text>
      <text x="180" y="194" fontSize="11" fill={muted} textAnchor="middle">混ぜる前と後で、それぞれどうなる？</text>
    </svg>
  );
}

/** 系列13 step6：昨年と今年の表。どちらの行に文字を置くかは決めず、今年の人数は書かない。 */
export function Ms13Years() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const cols = [85, 175, 265, 345];
  const rows = [20, 56, 100, 144];
  const cx = (i: number) => (cols[i] + cols[i + 1]) / 2;
  const head = ["おとな", "子ども", "合計"];
  return (
    <svg viewBox="0 0 360 200" className="w-full h-auto" style={{ maxWidth: 360 }} role="img" aria-label="昨年と今年の参加者の表。昨年はおとなと子どもの人数がわからず、合計 320 人。今年は、おとなが 20 パーセント増え、子どもが 10 パーセント減り、合計は 10 人増えた。今年の人数は書かれていない">
      {rows.map((r, i) => (
        <line key={`r${i}`} x1="25" y1={r} x2={cols[3]} y2={r} stroke={stroke} strokeWidth={i === 1 ? 1.6 : 1} />
      ))}
      <line x1="25" y1={rows[0]} x2="25" y2={rows[3]} stroke={stroke} strokeWidth="1" />
      {cols.map((c, i) => (
        <line key={`c${i}`} x1={c} y1={rows[0]} x2={c} y2={rows[3]} stroke={stroke} strokeWidth="1" />
      ))}
      {head.map((h, i) => (
        <text key={h} x={cx(i)} y="43" fontSize="13" fill={stroke} textAnchor="middle">{h}</text>
      ))}
      <text x="55" y="83" fontSize="13" fill={stroke} textAnchor="middle">昨年</text>
      <text x="55" y="127" fontSize="13" fill={stroke} textAnchor="middle">今年</text>
      <text x={cx(0)} y="84" fontSize="16" fill={muted} textAnchor="middle">？</text>
      <text x={cx(1)} y="84" fontSize="16" fill={muted} textAnchor="middle">？</text>
      <text x={cx(2)} y="83" fontSize="13" fill={stroke} textAnchor="middle">320 人</text>
      <text x={cx(0)} y="127" fontSize="12" fill={accent} textAnchor="middle">20% 増</text>
      <text x={cx(1)} y="127" fontSize="12" fill={accent} textAnchor="middle">10% 減</text>
      <text x={cx(2)} y="127" fontSize="12" fill={accent} textAnchor="middle">10 人増</text>
      <text x="180" y="176" fontSize="11" fill={muted} textAnchor="middle">文字を置くのは、昨年の行？ 今年の行？</text>
      <text x="180" y="193" fontSize="11" fill={muted} textAnchor="middle">「何 % 増」は、どちらの年をもとにした割合？</text>
    </svg>
  );
}
