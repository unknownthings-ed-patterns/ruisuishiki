/**
 * 中学代数 系列12「連立方程式」の図（背骨 docs/middle_equations_design.md §2）。
 * マーカー：<<MS12_TABLES>>（step1）・<<MS12_ELIM>>（step3）・<<MS12_PAIRS>>（step9）。
 * <<MS12_SUBST>> は derivation と辞書「代入法」用（step には置かない）。
 * どの図にも、問うている値（連立方程式の解）は書かない。
 */

/** 系列12 step1：x+y=7 と 3x+y=17 の解の表を並べる。y の欄は途中から空き。共通の組は「?」。 */
export function Ms12Tables() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const cw = 34;
  const ch = 26;
  const ox = 70;
  const table = (
    top: number,
    label: string,
    xs: number[],
    ys: (number | null)[],
  ) => (
    <g>
      <text x={10} y={top - 8} fontSize="13" fill={accent} fontWeight="700">{label}</text>
      {["x", "y"].map((h, r) => (
        <g key={h}>
          <rect x={ox - 40} y={top + r * ch} width={40} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={ox - 20} y={top + r * ch + 18} fontSize="15" fill={stroke} textAnchor="middle" fontStyle="italic" fontFamily="serif">{h}</text>
        </g>
      ))}
      {xs.map((v, k) => (
        <g key={k}>
          <rect x={ox + k * cw} y={top} width={cw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={ox + k * cw + cw / 2} y={top + 18} fontSize="14" fill={stroke} textAnchor="middle">{v}</text>
          <rect x={ox + k * cw} y={top + ch} width={cw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={ox + k * cw + cw / 2} y={top + ch + 18} fontSize="14" fill={ys[k] === null ? muted : stroke} textAnchor="middle">
            {ys[k] === null ? "" : ys[k]}
          </text>
        </g>
      ))}
    </g>
  );
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="2 つの表。上は x たす y が 7 になる組の表で、x は 0 から 7、y は 7、6、5 まで書かれ、残りは空いている。下は 3x たす y が 17 になる組の表で、x は 0 から 5、y は 17、14、11 まで書かれ、残りは空いている。両方の表に出てくる組は、はてなのまま"
    >
      {table(30, "① x + y = 7", [0, 1, 2, 3, 4, 5, 6, 7], [7, 6, 5, null, null, null, null, null])}
      {table(110, "② 3x + y = 17", [0, 1, 2, 3, 4, 5], [17, 14, 11, null, null, null])}
      <rect x={20} y={180} width={320} height={36} rx={8} fill="none" stroke={accent} strokeWidth="1.8" strokeDasharray="5 3" />
      <text x={180} y={203} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">両方の表にある組　( x , y ) = ( ? , ? )</text>
      <text x={180} y={236} fontSize="11" fill={muted} textAnchor="middle">空いた欄をうめて、同じ組をさがそう</text>
    </svg>
  );
}

/** 系列12 step3：5x−2y=19 から 2x−2y=4 を、左辺どうし・右辺どうしでひく。y の列が消える。結果の数は書かない。 */
export function Ms12Elim() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const xc = 130; // x の列
  const yc = 210; // y の列
  const rc = 300; // 右辺の列
  return (
    <svg
      viewBox="0 0 380 210"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="5x ひく 2y イコール 19 の下に、2x ひく 2y イコール 4 を、x の項、y の項、右辺がそろうように縦に並べ、ひき算をする図。y の列は差が 0 になって消える。x の列と右辺の結果ははてなのまま"
    >
      <text x={40} y={50} fontSize="13" fill={muted}>①</text>
      <text x={xc} y={50} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">5<tspan fontStyle="italic">x</tspan></text>
      <text x={yc} y={50} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">− 2<tspan fontStyle="italic">y</tspan></text>
      <text x={250} y={50} fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">=</text>
      <text x={rc} y={50} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">19</text>

      <text x={40} y={92} fontSize="13" fill={muted}>−) ②</text>
      <text x={xc} y={92} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">2<tspan fontStyle="italic">x</tspan></text>
      <text x={yc} y={92} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">− 2<tspan fontStyle="italic">y</tspan></text>
      <text x={250} y={92} fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">=</text>
      <text x={rc} y={92} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">4</text>

      <rect x={yc - 62} y={26} width={70} height={76} rx={8} fill="none" stroke={accent} strokeWidth="1.8" />
      <line x1={80} y1={108} x2={320} y2={108} stroke={stroke} strokeWidth="1.5" />

      <text x={xc} y={140} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">?<tspan fontStyle="italic">x</tspan></text>
      <text x={yc - 27} y={140} fontSize="20" fill={accent} textAnchor="middle" fontWeight="700">0</text>
      <text x={250} y={140} fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">=</text>
      <text x={rc} y={140} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">?</text>

      <text x={yc - 27} y={170} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">y が消える</text>
      <text x={190} y={198} fontSize="11" fill={muted} textAnchor="middle">左辺どうし・右辺どうしをひく（右辺もひく）</text>
    </svg>
  );
}

/** 系列12 step9：3x−y = x+2y = 7 を A・B・C に分け、2 つの等式の組み方を 3 通り並べる。解は書かない。 */
export function Ms12Pairs() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const pairs: [string, string][] = [
    ["A = B", "B = C"],
    ["A = B", "A = C"],
    ["A = C", "B = C"],
  ];
  return (
    <svg
      viewBox="0 0 380 230"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="1 行の方程式 3x ひく y イコール x たす 2y イコール 7 を、3x ひく y を A、x たす 2y を B、7 を C と名づけた図。等号は 2 つ。下に、A イコール B と B イコール C、A イコール B と A イコール C、A イコール C と B イコール C の 3 通りの組み方が並び、どの組でも解ははてなのまま"
    >
      <rect x={40} y={20} width={110} height={40} rx={8} fill="none" stroke={accent} strokeWidth="1.6" />
      <text x={95} y={48} fontSize="20" fill={stroke} textAnchor="middle" fontFamily="serif">3<tspan fontStyle="italic">x</tspan> − <tspan fontStyle="italic">y</tspan></text>
      <text x={165} y={48} fontSize="20" fill={accent} textAnchor="middle" fontWeight="700">=</text>
      <rect x={180} y={20} width={110} height={40} rx={8} fill="none" stroke={accent} strokeWidth="1.6" />
      <text x={235} y={48} fontSize="20" fill={stroke} textAnchor="middle" fontFamily="serif"><tspan fontStyle="italic">x</tspan> + 2<tspan fontStyle="italic">y</tspan></text>
      <text x={305} y={48} fontSize="20" fill={accent} textAnchor="middle" fontWeight="700">=</text>
      <rect x={318} y={20} width={44} height={40} rx={8} fill="none" stroke={accent} strokeWidth="1.6" />
      <text x={340} y={48} fontSize="20" fill={stroke} textAnchor="middle" fontFamily="serif">7</text>
      <text x={95} y={78} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">A</text>
      <text x={235} y={78} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">B</text>
      <text x={340} y={78} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">C</text>
      <text x={190} y={100} fontSize="12" fill={muted} textAnchor="middle">等号は 2 つ → 等式を 2 つ選んで組にする</text>
      {pairs.map(([p, q], k) => {
        const cx = 70 + k * 120;
        return (
          <g key={k}>
            <rect x={cx - 52} y={116} width={104} height={62} rx={8} fill="none" stroke={stroke} strokeWidth="1.2" />
            <text x={cx} y={140} fontSize="15" fill={stroke} textAnchor="middle" fontFamily="serif">{p}</text>
            <text x={cx} y={164} fontSize="15" fill={stroke} textAnchor="middle" fontFamily="serif">{q}</text>
            <text x={cx} y={200} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">解は？</text>
          </g>
        );
      })}
      <text x={190} y={222} fontSize="11" fill={muted} textAnchor="middle">3 通りの組み方で、解はくらべるとどうなる？</text>
    </svg>
  );
}

/** 代入法（derivation・辞書用）：y=2x−1 を、3x+2y=19 の y の場所にかっこごと入れる。解は書かない。 */
export function Ms12Subst() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 380 200"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="上に y イコール 2x ひく 1、その下に 3x たす 2y イコール 19。y の場所を入れ物で囲み、2x ひく 1 をかっこごと入れると、3x たす 2 かっこ 2x ひく 1 イコール 19 になり、y が消えて x だけの方程式になる。解は書かれていない"
    >
      <text x={30} y={36} fontSize="13" fill={muted}>①</text>
      <text x={70} y={36} fontSize="22" fill={stroke} fontFamily="serif"><tspan fontStyle="italic">y</tspan> =</text>
      <rect x={110} y={14} width={86} height={32} rx={6} fill="none" stroke={accent} strokeWidth="1.8" />
      <text x={153} y={37} fontSize="22" fill={accent} textAnchor="middle" fontFamily="serif">2<tspan fontStyle="italic">x</tspan> − 1</text>

      <text x={30} y={96} fontSize="13" fill={muted}>②</text>
      <text x={138} y={96} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">3<tspan fontStyle="italic">x</tspan> + 2</text>
      <rect x={142} y={74} width={30} height={30} rx={6} fill="none" stroke={accent} strokeWidth="1.8" strokeDasharray="4 3" />
      <text x={157} y={96} fontSize="22" fill={accent} textAnchor="middle" fontFamily="serif" fontStyle="italic">y</text>
      <text x={180} y={96} fontSize="22" fill={stroke} fontFamily="serif">= 19</text>
      <path d="M 160 48 Q 162 60 159 70" fill="none" stroke={accent} strokeWidth="1.5" />
      <polygon points="159,75 154,66 164,66" fill={accent} />
      <text x={208} y={40} fontSize="12" fill={accent} fontWeight="700">← かっこごと y の場所へ</text>

      <text x={30} y={156} fontSize="13" fill={muted}>入れたあと</text>
      <text x={168} y={156} fontSize="22" fill={stroke} textAnchor="end" fontFamily="serif">3<tspan fontStyle="italic">x</tspan> + 2</text>
      <rect x={172} y={134} width={96} height={32} rx={6} fill="none" stroke={accent} strokeWidth="1.8" />
      <text x={220} y={157} fontSize="22" fill={accent} textAnchor="middle" fontFamily="serif">(2<tspan fontStyle="italic">x</tspan> − 1)</text>
      <text x={276} y={156} fontSize="22" fill={stroke} fontFamily="serif">= 19</text>
      <text x={190} y={190} fontSize="12" fill={muted} textAnchor="middle">y がなくなり、文字は x だけ</text>
    </svg>
  );
}

/** 系列12 step3 の問い用：2 つの式を項ごとに縦にそろえ、同じ項に枠をつけるだけ。計算も結果も描かない（<<MS12_ELIM>> は解説・辞書用）。 */
export function Ms12ElimQ() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const rows: [string, string, string, number][] = [["①", "5", "19", 50], ["②", "2", "4", 92]];
  return (
    <svg
      viewBox="0 0 380 118"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="5x ひく 2y イコール 19 の下に、2x ひく 2y イコール 4 を、x の項、y の項、右辺がそろうように縦に並べた図。2 つの y の項が枠で囲んである"
    >
      {rows.map(([n, a, c, y]) => (
        <g key={n} fontSize="22" fontFamily="serif">
          <text x={40} y={y} fontSize="13" fill={muted}>{n}</text>
          <text x={130} y={y} fill={stroke} textAnchor="end">{a}<tspan fontStyle="italic">x</tspan></text>
          <text x={210} y={y} fill={stroke} textAnchor="end">− 2<tspan fontStyle="italic">y</tspan></text>
          <text x={250} y={y} fill={stroke} textAnchor="middle">=</text>
          <text x={300} y={y} fill={stroke} textAnchor="end">{c}</text>
        </g>
      ))}
      <rect x={148} y={26} width={70} height={76} rx={8} fill="none" stroke={accent} strokeWidth="1.8" />
    </svg>
  );
}
