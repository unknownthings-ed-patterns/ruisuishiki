/**
 * 中学代数 系列28「標本調査」の図（背骨 docs/middle_taikei2_singles_design.md 系列28）。
 * マーカー：<<MS28_BAG>>（step1）・<<MS28_POND>>（step4）・<<MS28_BIAS>>（step8）。
 * どの図にも、問うている値（白玉の数・魚の総数・全校の平均）は書かない。
 * 割合の棒は区切りを入れず「?」のまま（高さ・長さで答えを持たせない）。
 * step1 のひとつかみは問題文の値どおり白 7・黒 13 で描く（与えられた値なので答えの漏れではない）。袋の中は見えない（色の割合を描かない）。
 */

/** 系列28 step1：中の見えない 400 個の袋と、取り出したひとつかみ（白 7・黒 13）。2 つの「白の割合」はどちらも「?」。 */
export function Ms28Bag() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  // ひとつかみの 20 個：白 7・黒 13（問題文の値）。白の位置は散らす
  const whiteIdx = new Set([1, 4, 7, 10, 13, 15, 18]);
  return (
    <svg
      viewBox="0 0 400 250"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="左に、白玉と黒玉が合わせて 400 個入った袋。よくまぜてあり、中は見えない。右に、袋から取り出した 20 個のひとつかみ。白玉が 7 個、黒玉が 13 個。下に 2 本の帯があり、上はひとつかみの中の白の割合、下は袋全体の白の割合で、どちらもはてなのまま"
    >
      {/* 袋 */}
      <path
        d="M 60 56 Q 40 60 36 110 Q 34 170 100 172 Q 166 170 164 110 Q 160 60 140 56 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path d="M 60 56 Q 100 44 140 56" fill="none" stroke={stroke} strokeWidth="1.5" />
      <text x={100} y={124} fontSize="28" fill={muted} textAnchor="middle" fontWeight="700">?</text>
      <text x={100} y={148} fontSize="11" fill={muted} textAnchor="middle">中は見えない</text>
      <text x={100} y={30} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">袋（全体）400 個</text>
      <text x={100} y={190} fontSize="11" fill={muted} textAnchor="middle">よくまぜてある</text>
      {/* 取り出す矢印 */}
      <path d="M 172 110 L 232 110" stroke={accent} strokeWidth="1.8" fill="none" />
      <polygon points="232,105 242,110 232,115" fill={accent} />
      <text x={207} y={100} fontSize="11" fill={accent} textAnchor="middle">取り出す</text>
      {/* ひとつかみ */}
      <circle cx={300} cy={110} r={46} fill="none" stroke={accent} strokeWidth="1.8" strokeDasharray="5 3" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <circle key={`${r}-${c}`} cx={272 + c * 14} cy={89 + r * 14} r="4.5" fill={whiteIdx.has(r * 5 + c) ? "var(--background, #fff)" : stroke} stroke={stroke} strokeWidth="1" />
        )),
      )}
      <text x={300} y={30} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">ひとつかみ 20 個</text>
      <text x={300} y={172} fontSize="11" fill={muted} textAnchor="middle">白 7 個・黒 13 個</text>
      {/* 2 本の割合の帯（区切りなし） */}
      {[
        { y: 200, label: "ひとつかみの白の割合" },
        { y: 224, label: "袋全体の白の割合" },
      ].map((b) => (
        <g key={b.label}>
          <text x={150} y={b.y + 12} fontSize="11" fill={stroke} textAnchor="end">{b.label}</text>
          <rect x={160} y={b.y} width={180} height={16} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={250} y={b.y + 12} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">?</text>
        </g>
      ))}
      <text x={360} y={224} fontSize="11" fill={accent} textAnchor="middle">同じ？</text>
    </svg>
  );
}

/** 系列28 step4：池全体（印つきの魚がまざっている）と、あとでとった網の中。2 つの「印つきの割合」はどちらも「?」。数は書かない。 */
export function Ms28Pond() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const water = "color-mix(in oklch, var(--accent) 8%, transparent)";
  const fish = (x: number, y: number, marked: boolean, key: string) => (
    <g key={key}>
      <ellipse cx={x} cy={y} rx="8" ry="4" fill="none" stroke={stroke} strokeWidth="1" />
      <path d={`M ${x + 8} ${y} L ${x + 13} ${y - 4} L ${x + 13} ${y + 4} Z`} fill="none" stroke={stroke} strokeWidth="1" />
      {marked && <circle cx={x - 2} cy={y} r="2.4" fill={accent} />}
    </g>
  );
  const pondFish: [number, number][] = [
    [50, 80], [90, 66], [130, 84], [170, 70], [70, 108], [112, 116], [154, 106], [196, 98],
    [60, 140], [100, 148], [142, 138], [184, 132], [86, 172], [130, 168], [174, 162], [40, 112],
  ];
  return (
    <svg
      viewBox="0 0 420 276"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="左に池全体。魚が泳いでいて、そのうち何匹かに印がついている。池全体の魚の数ははてな。右に、あとで網でとった魚。網の中にも印のついた魚がまざっている。下に、池全体での印つきの割合と、網の中での印つきの割合の 2 本の帯があり、どちらもはてなのまま"
    >
      {/* 池 */}
      <ellipse cx={122} cy={118} rx={108} ry={78} fill={water} stroke={stroke} strokeWidth="1.5" />
      {pondFish.map(([x, y], k) => fish(x, y, k % 5 === 1, `p${k}`))}
      <text x={122} y={24} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">池全体（何匹かは ?）</text>
      {/* 網 */}
      <path d="M 254 118 L 300 118" stroke={accent} strokeWidth="1.8" />
      <polygon points="300,113 310,118 300,123" fill={accent} />
      <text x={282} y={108} fontSize="11" fill={accent} textAnchor="middle">あとで</text>
      <path d="M 320 80 Q 330 160 360 160 Q 390 160 400 80 Z" fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" />
      {[[338, 98], [368, 96], [352, 120], [382, 118], [364, 142]].map(([x, y], k) => fish(x, y, k === 2, `n${k}`))}
      <text x={360} y={60} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">網の中</text>
      {/* 凡例 */}
      <circle cx={262} cy={186} r="3" fill={accent} />
      <text x={270} y={190} fontSize="11" fill={muted}>＝ 印のついた魚</text>
      {/* 2 本の割合の帯 */}
      {[
        { y: 206, label: "池全体の印つきの割合" },
        { y: 230, label: "網の中の印つきの割合" },
      ].map((b) => (
        <g key={b.label}>
          <text x={168} y={b.y + 12} fontSize="11" fill={stroke} textAnchor="end">{b.label}</text>
          <rect x={178} y={b.y} width={170} height={16} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={263} y={b.y + 12} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">?</text>
        </g>
      ))}
      <text x={386} y={230} fontSize="11" fill={accent} textAnchor="middle">同じ？</text>
      <text x={210} y={268} fontSize="11" fill={muted} textAnchor="middle">わからないのが全体の数のとき、どちらの割合から何が言える？</text>
    </svg>
  );
}

/** 系列28 step8：全校を運動部と文化部に分けた帯（幅は人数の比 2：3）。それぞれの部の中に標本の輪と、問題文の標本平均 50 分・30 分。全校の平均は「?」。 */
export function Ms28Bias() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fillA = "color-mix(in oklch, var(--accent) 18%, transparent)";
  const fillB = "color-mix(in oklch, var(--muted) 14%, transparent)";
  const x0 = 30;
  const w = 360;
  const wA = (w * 2) / 5; // 運動部：文化部 ＝ 120：180 ＝ 2：3（問題文の人数の比）
  const top = 60;
  const h = 70;
  const cA = x0 + wA / 2;
  const cB = x0 + wA + (w - wA) / 2;
  return (
    <svg
      viewBox="0 0 420 240"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="全校生徒を表す横長の帯。左の部分が運動部 120 人、右の部分が文化部 180 人で、帯の幅は人数の比になっていて文化部のほうが広い。それぞれの部分の中に標本を表す点線の輪があり、運動部の標本の平均は 50 分、文化部の標本の平均は 30 分。下に、全校の平均ははてな分。2 つの平均から全校の平均をどう出すか、帯の幅がちがうことに目を向ける問い"
    >
      <text x={x0 + w / 2} y={24} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">全校生徒 300 人</text>
      <rect x={x0} y={top} width={wA} height={h} fill={fillA} stroke={stroke} strokeWidth="1.4" />
      <rect x={x0 + wA} y={top} width={w - wA} height={h} fill={fillB} stroke={stroke} strokeWidth="1.4" />
      <text x={cA} y={top - 8} fontSize="12" fill={stroke} textAnchor="middle">運動部 120 人</text>
      <text x={cB} y={top - 8} fontSize="12" fill={stroke} textAnchor="middle">文化部 180 人</text>
      {/* それぞれの部の中の標本 */}
      {[
        { cx: cA, label: "標本 50 分" },
        { cx: cB, label: "標本 30 分" },
      ].map((b) => (
        <g key={b.label}>
          <ellipse cx={b.cx} cy={top + h / 2} rx={46} ry={22} fill="none" stroke={accent} strokeWidth="1.8" strokeDasharray="5 3" />
          <text x={b.cx} y={top + h / 2 + 4} fontSize="11" fill={accent} textAnchor="middle" fontWeight="700">{b.label}</text>
        </g>
      ))}
      {/* 全体のかっこ */}
      <path d={`M ${x0} ${top + h + 8} L ${x0} ${top + h + 16} L ${x0 + w} ${top + h + 16} L ${x0 + w} ${top + h + 8}`} fill="none" stroke={muted} strokeWidth="1.2" />
      <text x={x0 + w / 2} y={top + h + 34} fontSize="12" fill={muted} textAnchor="middle">全校の平均は ? 分</text>
      <text x={210} y={206} fontSize="11" fill={muted} textAnchor="middle">帯の幅は、人数の比</text>
      <text x={210} y={224} fontSize="11" fill={muted} textAnchor="middle">50 分と 30 分から、全校の平均はどう見積もる？</text>
    </svg>
  );
}
