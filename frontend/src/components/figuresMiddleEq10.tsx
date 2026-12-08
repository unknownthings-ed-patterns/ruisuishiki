/**
 * 中学代数 第3章 系列10「1次方程式の解き方」の図。
 * 背骨：docs/middle_equations_design.md 系列10・§2 図の一覧（10-1）。
 * 図には解（x の値）を書かない。式の形と「両辺に同じことをする」関係だけを示す。
 */

const SERIF = "serif";
const ITALIC = { fontStyle: "italic" as const };

/** SVG の中に縦書きの分数を置く小部品（中心 cx・分数線の高さ y）。 */
function Frac({
  cx,
  y,
  num,
  den,
  size = 17,
  fill,
  numItalic = false,
}: {
  cx: number;
  y: number;
  num: string;
  den: string;
  size?: number;
  fill: string;
  numItalic?: boolean;
}) {
  const w = Math.max(num.length, den.length) * size * 0.62 + 6;
  return (
    <g>
      <text x={cx} y={y - 5} fontSize={size} fill={fill} textAnchor="middle" fontFamily={SERIF} {...(numItalic ? ITALIC : {})}>
        {num}
      </text>
      <line x1={cx - w / 2} y1={y} x2={cx + w / 2} y2={y} stroke={fill} strokeWidth="1.2" />
      <text x={cx} y={y + size + 1} fontSize={size} fill={fill} textAnchor="middle" fontFamily={SERIF}>
        {den}
      </text>
    </g>
  );
}

/**
 * 系列10 step1：4x − 9 = 23 の両辺に 9 をたした前後を 3 段に並べ、
 * 左辺の −9 が符号を変えて右辺の +9 に移ったように見えることを矢印で示す。解は書かない。
 */
export function Ms10MoveTerm() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 400 230"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="方程式 4x ひく 9 は 23 と、両辺に 9 をたした式、その結果の 4x は 23 たす 9 を上下に並べた図。左辺のマイナス 9 が、右辺ではプラス 9 になって移ったように見えることを矢印で示している。x の値は書かれていない"
    >
      {/* 1 段目：はじめの式 */}
      <text x="40" y="44" fontSize="22" fill={stroke} fontFamily={SERIF}>
        4<tspan {...ITALIC}>x</tspan>
      </text>
      <rect x="82" y="22" width="44" height="30" rx="6" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="104" y="44" fontSize="22" fill={accent} textAnchor="middle" fontFamily={SERIF}>
        − 9
      </text>
      <text x="150" y="44" fontSize="22" fill={stroke} fontFamily={SERIF}>
        =
      </text>
      <text x="184" y="44" fontSize="22" fill={stroke} fontFamily={SERIF}>
        23
      </text>

      {/* 2 段目：両辺に 9 をたす（等式の性質） */}
      <text x="40" y="104" fontSize="20" fill={muted} fontFamily={SERIF}>
        4<tspan {...ITALIC}>x</tspan> − 9 + 9 = 23 + 9
      </text>
      <text x="250" y="104" fontSize="12" fill={muted}>
        ← 両辺に同じ数をたす
      </text>
      <line x1="80" y1="98" x2="144" y2="98" stroke={muted} strokeWidth="1" />
      <text x="112" y="124" fontSize="11" fill={muted} textAnchor="middle">
        打ち消し合って 0
      </text>

      {/* 3 段目：縮めて書いた結果 */}
      <text x="40" y="184" fontSize="22" fill={stroke} fontFamily={SERIF}>
        4<tspan {...ITALIC}>x</tspan>
      </text>
      <text x="150" y="184" fontSize="22" fill={stroke} fontFamily={SERIF}>
        =
      </text>
      <text x="184" y="184" fontSize="22" fill={stroke} fontFamily={SERIF}>
        23
      </text>
      <rect x="214" y="162" width="44" height="30" rx="6" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="236" y="184" fontSize="22" fill={accent} textAnchor="middle" fontFamily={SERIF}>
        + 9
      </text>

      {/* −9 から +9 へ：辺をまたいで移る矢印 */}
      <path d="M 104 22 Q 104 8 124 8 L 366 8 Q 386 8 386 28 L 386 157 Q 386 177 366 177 L 268 177" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="5 4" />
      <polygon points="260,177 270,172 270,182" fill={accent} />
      <text x="318" y="52" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">
        符号を変えて
      </text>
      <text x="318" y="68" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">
        反対の辺へ？
      </text>
      <text x="200" y="218" fontSize="12" fill={muted} textAnchor="middle">
        このあと、x だけを残すには？
      </text>
    </svg>
  );
}

/**
 * 系列10 step5：x/4 + 2/3 = x/6 + 1 の 4 つの項すべてに、同じ数をかける矢印。
 * かける数は「?」のまま（4 でも 3 でも 6 でもわり切れる数）。解は書かない。
 */
export function Ms10ClearDenom() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const terms = [64, 152, 262, 350];
  return (
    <svg
      viewBox="0 0 400 200"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="方程式、4 分の x たす 3 分の 2 は、6 分の x たす 1。4 つの項のすべてに、同じ数をかける矢印がついている。かける数は、はてなのまま。x の値は書かれていない"
    >
      <Frac cx={terms[0]} y={44} num="x" den="4" fill={stroke} numItalic />
      <text x="108" y="52" fontSize="20" fill={stroke} textAnchor="middle" fontFamily={SERIF}>+</text>
      <Frac cx={terms[1]} y={44} num="2" den="3" fill={stroke} />
      <text x="207" y="52" fontSize="20" fill={stroke} textAnchor="middle" fontFamily={SERIF}>=</text>
      <Frac cx={terms[2]} y={44} num="x" den="6" fill={stroke} numItalic />
      <text x="306" y="52" fontSize="20" fill={stroke} textAnchor="middle" fontFamily={SERIF}>+</text>
      <text x={terms[3]} y="52" fontSize="20" fill={stroke} textAnchor="middle" fontFamily={SERIF}>1</text>
      {terms.map((t) => (
        <g key={t}>
          <line x1={t} y1="78" x2={t} y2="112" stroke={accent} strokeWidth="2" />
          <polygon points={`${t - 5},110 ${t + 5},110 ${t},120`} fill={accent} />
          <text x={t} y="140" fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">
            × ?
          </text>
        </g>
      ))}
      <line x1="207" y1="70" x2="207" y2="150" stroke={muted} strokeWidth="0.8" strokeDasharray="3 3" />
      <text x="200" y="172" fontSize="12" fill={muted} textAnchor="middle">
        どの項にも同じ数を。分母 4・3・6 のどれでもわり切れる数は？
      </text>
      <text x="200" y="190" fontSize="12" fill={muted} textAnchor="middle">
        （右辺の 1 も忘れずに）
      </text>
    </svg>
  );
}

/**
 * 系列10 step6：同じ 3/4 x − 2/5 x を、左に方程式（等号の相手がいる）、
 * 右に等号のない式として並べる。方程式は両辺を同じ数倍できるが、式のほうは「?」。
 * 式の計算の結果（係数）も方程式の解も書かない。
 */
export function Ms10ExprVsEq() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="左に方程式、4 分の 3 x ひく 5 分の 2 x は 10 分の 7。両辺の両方に同じ数をかける矢印がある。右に等号のない式、4 分の 3 x ひく 5 分の 2 x。こちらには相手の辺がなく、同じ数をかけてよいかが、はてなになっている。計算の結果は書かれていない"
    >
      <text x="105" y="20" fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">方程式</text>
      <text x="320" y="20" fontSize="13" fill={muted} textAnchor="middle" fontWeight="700">等号のない式</text>
      <line x1="214" y1="8" x2="214" y2="220" stroke={muted} strokeWidth="0.8" strokeDasharray="3 3" />

      {/* 左：方程式 */}
      <Frac cx={24} y={70} num="3" den="4" size={15} fill={stroke} />
      <text x="42" y="76" fontSize="16" fill={stroke} fontFamily={SERIF} {...ITALIC}>x</text>
      <text x="60" y="76" fontSize="16" fill={stroke} fontFamily={SERIF}>−</text>
      <Frac cx={82} y={70} num="2" den="5" size={15} fill={stroke} />
      <text x="98" y="76" fontSize="16" fill={stroke} fontFamily={SERIF} {...ITALIC}>x</text>
      <text x="124" y="76" fontSize="16" fill={stroke} fontFamily={SERIF}>=</text>
      <Frac cx={164} y={70} num="7" den="10" size={15} fill={stroke} />
      <rect x="8" y="42" width="106" height="58" rx="8" fill="none" stroke={accent} strokeWidth="1.4" />
      <rect x="140" y="42" width="48" height="58" rx="8" fill="none" stroke={accent} strokeWidth="1.4" />
      {[61, 164].map((t) => (
        <g key={t}>
          <line x1={t} y1="106" x2={t} y2="134" stroke={accent} strokeWidth="2" />
          <polygon points={`${t - 5},132 ${t + 5},132 ${t},142`} fill={accent} />
          <text x={t} y="160" fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">× 同じ数</text>
        </g>
      ))}
      <text x="110" y="190" fontSize="12" fill={stroke} textAnchor="middle">左辺と右辺が、いっしょに</text>
      <text x="110" y="206" fontSize="12" fill={stroke} textAnchor="middle">同じ倍になる</text>

      {/* 右：等号のない式 */}
      <Frac cx={262} y={70} num="3" den="4" size={15} fill={stroke} />
      <text x="280" y="76" fontSize="16" fill={stroke} fontFamily={SERIF} {...ITALIC}>x</text>
      <text x="298" y="76" fontSize="16" fill={stroke} fontFamily={SERIF}>−</text>
      <Frac cx={320} y={70} num="2" den="5" size={15} fill={stroke} />
      <text x="336" y="76" fontSize="16" fill={stroke} fontFamily={SERIF} {...ITALIC}>x</text>
      <rect x="246" y="42" width="106" height="58" rx="8" fill="none" stroke={muted} strokeWidth="1.4" />
      <text x="388" y="76" fontSize="13" fill={muted} textAnchor="middle">相手は</text>
      <text x="388" y="92" fontSize="13" fill={muted} textAnchor="middle">いない</text>
      <line x1="299" y1="106" x2="299" y2="134" stroke={muted} strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="294,132 304,132 299,142" fill={muted} />
      <text x="299" y="160" fontSize="14" fill={muted} textAnchor="middle" fontWeight="700">× 同じ数 ?</text>
      <text x="318" y="190" fontSize="12" fill={stroke} textAnchor="middle">かけてよい？ かけたら、</text>
      <text x="318" y="206" fontSize="12" fill={stroke} textAnchor="middle">元と同じ式のまま？</text>
    </svg>
  );
}

/**
 * 辞書「比例式」用：比例式 3 : 4 = 6 : 8 の外側どうし・内側どうしを弧で結ぶ。
 * 系列の問題には使わない（step 図ではない）。積の値は書かない。
 */
export function Ms10RatioCross() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const xs = [70, 150, 250, 330];
  const labels = ["3", "4", "6", "8"];
  return (
    <svg
      viewBox="0 0 400 170"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="比例式 3 対 4 は 6 対 8。外側の 3 と 8 を上の弧で、内側の 4 と 6 を下の弧で結んでいる"
    >
      <path d={`M ${xs[0]} 62 Q 200 -6 ${xs[3]} 62`} fill="none" stroke={accent} strokeWidth="2" />
      <text x="200" y="22" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">外側どうしの積</text>
      <path d={`M ${xs[1]} 100 Q 200 150 ${xs[2]} 100`} fill="none" stroke={muted} strokeWidth="2" />
      <text x="200" y="152" fontSize="12" fill={muted} textAnchor="middle" fontWeight="700">内側どうしの積</text>
      {labels.map((t, i) => (
        <text key={t} x={xs[i]} y="90" fontSize="24" fill={stroke} textAnchor="middle" fontFamily={SERIF}>{t}</text>
      ))}
      <text x="110" y="90" fontSize="24" fill={stroke} textAnchor="middle" fontFamily={SERIF}>:</text>
      <text x="200" y="90" fontSize="24" fill={stroke} textAnchor="middle" fontFamily={SERIF}>=</text>
      <text x="290" y="90" fontSize="24" fill={stroke} textAnchor="middle" fontFamily={SERIF}>:</text>
    </svg>
  );
}
