/**
 * 中学 系列27「相対度数」の図（背骨 docs/middle_taikei2_singles_design.md 系列27）。
 * マーカー：<<MS27_BAND>>（step1）・<<MS27_COMPARE>>（step4）・<<MS27_SETTLE>>（step8）。
 * <<MS27_CUMUL>> は derivation と辞書「累積度数」でだけ使う（step には置かない。値は辞書の例 3・8・5・4 人）。
 * どの図にも、問うている値（相対度数・差・落ち着く先の値）は書かない。
 */

/** 系列27 step1：A組 25 人を 25 マスの帯にし、全体を 1 とみる。6 マスに色。区切りの値は「?」。 */
export function Ms27Band() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 28%, transparent)";
  const n = 25;
  const k = 6;
  const cw = 13;
  const x0 = 28;
  const top = 58;
  const h = 34;
  const W = n * cw;
  return (
    <svg
      viewBox="0 0 380 190"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="A組 25 人を 25 マスの横長の帯で表した図。帯全体を 1 とみる。左はしの 6 マスに色がついていて、10 分未満の 6 人を表す。色の部分の右はしが帯全体のどこにあたるかは、はてなのまま"
    >
      <text x={x0 + W / 2} y={24} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">A組 25 人 全体を 1 とみる</text>
      <path
        d={`M ${x0} ${top - 8} L ${x0} ${top - 14} L ${x0 + W} ${top - 14} L ${x0 + W} ${top - 8}`}
        fill="none"
        stroke={muted}
        strokeWidth="1.2"
      />
      {Array.from({ length: n }, (_, i) => (
        <rect
          key={i}
          x={x0 + i * cw}
          y={top}
          width={cw}
          height={h}
          fill={i < k ? fill : "none"}
          stroke={i < k ? accent : stroke}
          strokeWidth={i < k ? 1.3 : 0.8}
        />
      ))}
      <text x={x0} y={top + h + 18} fontSize="12" fill={muted} textAnchor="middle">0</text>
      <text x={x0 + W} y={top + h + 18} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">1</text>
      <line x1={x0 + k * cw} y1={top - 4} x2={x0 + k * cw} y2={top + h + 8} stroke={accent} strokeWidth="1.6" />
      <text x={x0 + k * cw} y={top + h + 22} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <path
        d={`M ${x0} ${top + h + 30} L ${x0} ${top + h + 36} L ${x0 + k * cw} ${top + h + 36} L ${x0 + k * cw} ${top + h + 30}`}
        fill="none"
        stroke={accent}
        strokeWidth="1.4"
      />
      <text x={x0 + (k * cw) / 2} y={top + h + 52} fontSize="11" fill={accent} textAnchor="middle">10 分未満 6 人</text>
      <text x={190} y={180} fontSize="11" fill={muted} textAnchor="middle">全体を 1 とみると、色のついた部分はどれだけ？</text>
    </svg>
  );
}

/** 系列27 step4：左＝度数の棒（8 人・12 人）。右＝全体の人数を同じ長さ（1）にそろえた 2 本の帯。帯には色をぬらない。 */
export function Ms27Compare() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 22%, transparent)";
  const base = 150;
  const u = 8; // 1 人あたりの高さ
  const bars = [
    { label: "1年", v: 8, total: 25, x: 40 },
    { label: "2年", v: 12, total: 40, x: 100 },
  ];
  const bx = 190;
  const BW = 170;
  const rows = [
    { label: "1年", total: 25, y: 70 },
    { label: "2年", total: 40, y: 120 },
  ];
  return (
    <svg
      viewBox="0 0 380 220"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="左は度数の棒グラフで、1 年は 8 人、2 年は 12 人。棒は 2 年のほうが高い。右は、1 年 25 人と 2 年 40 人の全体を、どちらも同じ長さの帯にそろえた図。帯はそれぞれ 25 マスと 40 マスに区切られているが、色はぬられていない。どちらの帯の色の部分が長くなるかは、はてなのまま"
    >
      <text x={85} y={20} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">人数（度数）で比べると</text>
      <line x1={20} y1={base} x2={150} y2={base} stroke={stroke} strokeWidth="1.2" />
      {bars.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={base - b.v * u} width={34} height={b.v * u} fill={fill} stroke={accent} strokeWidth="1.3" />
          <text x={b.x + 17} y={base - b.v * u - 6} fontSize="12" fill={stroke} textAnchor="middle">{b.v} 人</text>
          <text x={b.x + 17} y={base + 16} fontSize="12" fill={stroke} textAnchor="middle">{b.label}</text>
          <text x={b.x + 17} y={base + 31} fontSize="10" fill={muted} textAnchor="middle">{b.total} 人中</text>
        </g>
      ))}
      <text x={bx + BW / 2} y={20} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">全体を 1 にそろえると</text>
      {rows.map((r) => (
        <g key={r.label}>
          <text x={bx} y={r.y - 8} fontSize="11" fill={stroke}>{r.label}（{r.total} 人 ＝ 1）</text>
          {Array.from({ length: r.total }, (_, i) => (
            <rect
              key={i}
              x={bx + (i * BW) / r.total}
              y={r.y}
              width={BW / r.total}
              height={20}
              fill="none"
              stroke={stroke}
              strokeWidth="0.6"
            />
          ))}
          <text x={bx + BW + 8} y={r.y + 15} fontSize="14" fill={accent} fontWeight="700">?</text>
        </g>
      ))}
      <text x={bx} y={164} fontSize="10" fill={muted}>0</text>
      <text x={bx + BW} y={164} fontSize="10" fill={muted} textAnchor="middle">1</text>
      <text x={190} y={196} fontSize="11" fill={muted} textAnchor="middle">棒が高いのは 2 年。では、帯に 8 マス・12 マスの色をぬると、</text>
      <text x={190} y={212} fontSize="11" fill={muted} textAnchor="middle">色の部分が長いのはどっち？</text>
    </svg>
  );
}

/** 系列27 step8：画びょうの上向きの相対度数の折れ線（50・100・200・400・1000 回）。縦軸に目盛りの値は書かない。 */
export function Ms27Settle() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const pts = [
    { n: "50", r: 0.68 },
    { n: "100", r: 0.59 },
    { n: "200", r: 0.62 },
    { n: "400", r: 0.63 },
    { n: "1000", r: 0.62 },
  ];
  const left = 50;
  const step = 62;
  const base = 170;
  const Y = (r: number) => base - (r - 0.5) * 900; // 0.5〜0.7 を拡大（値は書かない）
  const X = (i: number) => left + 20 + i * step;
  return (
    <svg
      viewBox="0 0 380 230"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="画びょうを投げた回数を横軸に、上向きの相対度数を縦軸にとった折れ線。50 回、100 回、200 回、400 回、1000 回の 5 つの点を結ぶ。はじめは上下に大きくゆれ、回数が増えるとゆれが小さくなっていく。縦軸に目盛りの値は書かれていない。右はしの先に点線があり、落ち着いていく先ははてなのまま"
    >
      <line x1={left} y1={base} x2={left + 330} y2={base} stroke={stroke} strokeWidth="1.2" />
      <line x1={left} y1={base} x2={left} y2={20} stroke={stroke} strokeWidth="1.2" />
      <text x={left + 4} y={16} fontSize="11" fill={stroke}>上向きの相対度数</text>
      <text x={left + 330} y={base + 32} fontSize="11" fill={stroke} textAnchor="end">投げた回数</text>
      {pts.map((p, i) => (
        <text key={p.n} x={X(i)} y={base + 16} fontSize="11" fill={muted} textAnchor="middle">{p.n}</text>
      ))}
      <polyline
        points={pts.map((p, i) => `${X(i)},${Y(p.r)}`).join(" ")}
        fill="none"
        stroke={accent}
        strokeWidth="2"
      />
      {pts.map((p, i) => (
        <circle key={p.n} cx={X(i)} cy={Y(p.r)} r="4" fill={accent} />
      ))}
      <line x1={X(4)} y1={Y(0.62)} x2={X(4) + 50} y2={Y(0.62)} stroke={accent} strokeWidth="1.3" strokeDasharray="4 3" />
      <text x={X(4) + 54} y={Y(0.62) + 5} fontSize="15" fill={accent} fontWeight="700">?</text>
      <text x={190} y={222} fontSize="11" fill={muted} textAnchor="middle">回数を増やすと、折れ線のゆれはどうなる？ どこに落ち着いていく？</text>
    </svg>
  );
}

/** derivation・辞書「累積度数」用：20 人の度数 3・8・5・4 と、累積度数 3・11・16・20 の階段。 */
export function Ms27Cumul() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const freq = [3, 8, 5, 4];
  const cum = [3, 11, 16, 20];
  const labels = ["10 分未満", "20 分未満", "30 分未満", "40 分未満"];
  const base = 180;
  const u = 7;
  const cw = 64;
  const x0 = 50;
  return (
    <svg
      viewBox="0 0 380 240"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="20 人の通学時間の累積度数のグラフ。階級は 0 分から 40 分まで 10 分ごと。柱は左から 3 人、11 人、16 人、20 人と、右へいくほど高くなる階段の形。それぞれの柱の中に、その階級だけの度数 3、8、5、4 が細い柱で重ねて描かれている。最後の柱の高さ 20 人は全体の人数と同じ"
    >
      <line x1={x0 - 10} y1={base} x2={x0 + 4 * cw + 10} y2={base} stroke={stroke} strokeWidth="1.2" />
      {cum.map((c, i) => (
        <g key={i}>
          <rect x={x0 + i * cw} y={base - c * u} width={cw} height={c * u} fill={fill} stroke={accent} strokeWidth="1.3" />
          <rect x={x0 + i * cw + cw / 2 - 9} y={base - freq[i] * u} width={18} height={freq[i] * u} fill="none" stroke={stroke} strokeWidth="1" strokeDasharray="3 2" />
          <text x={x0 + i * cw + cw / 2} y={base - c * u - 6} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">{c}</text>
          <text x={x0 + i * cw + cw / 2} y={base - freq[i] * u + 14} fontSize="10" fill={stroke} textAnchor="middle">{freq[i]}</text>
          <text x={x0 + i * cw + cw / 2} y={base + 15} fontSize="10" fill={muted} textAnchor="middle">{labels[i]}</text>
        </g>
      ))}
      <text x={190} y={214} fontSize="11" fill={muted} textAnchor="middle">点線はその階級だけの度数、色の柱はそこまでの合計</text>
      <text x={190} y={230} fontSize="11" fill={muted} textAnchor="middle">最後の柱が、全体の人数と同じ高さになるのはなぜ？</text>
    </svg>
  );
}
