/**
 * 中学代数 第2章 系列6「多項式の加法と減法」の図。
 * 背骨：docs/middle_expressions_design.md 系列6・§2 図の一覧（6-1・6-2）。
 * 図には問うている量（係数の値・まとめた結果）を書かない。
 */

/** 系列6 step1：多項式 7x − 4y + 9 を「たし算でつながれた項」に区切って囲む。問う y の係数は「?」のまま。 */
export function Ms6Terms() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const v = { fontFamily: "serif", fontStyle: "italic" as const };
  return (
    <svg
      viewBox="0 0 380 170"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="多項式 7x ひく 4y たす 9 を、たし算でつながれた 3 つの項に分けて囲んだ図。x の項は 7x、定数項は 9。y の項の数の部分は「？」のまま"
    >
      <text x="190" y="30" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">
        7<tspan {...v}>x</tspan> − 4<tspan {...v}>y</tspan> + 9
      </text>
      <text x="190" y="54" fontSize="12" fill={muted} textAnchor="middle">↓ たし算でつながれた形に読みかえる</text>
      <rect x="22" y="70" width="70" height="40" rx="8" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="57" y="97" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">
        7<tspan {...v}>x</tspan>
      </text>
      <text x="110" y="97" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">+</text>
      <rect x="128" y="70" width="104" height="40" rx="8" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="180" y="97" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">
        (<tspan fill={accent} fontWeight="700"> ? </tspan>)<tspan {...v}>y</tspan>
      </text>
      <text x="250" y="97" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">+</text>
      <rect x="268" y="70" width="70" height="40" rx="8" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="303" y="97" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">9</text>
      <text x="57" y="130" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">
        <tspan {...v}>x</tspan> の項
      </text>
      <text x="180" y="130" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">
        <tspan {...v}>y</tspan> の項
      </text>
      <text x="303" y="130" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">定数項</text>
      <text x="180" y="156" fontSize="12" fill={muted} textAnchor="middle">
        どの項も「数の部分 × 文字の部分」。<tspan {...v}>y</tspan> の項の数の部分は？
      </text>
    </svg>
  );
}

/** 系列6 step2：長方形の面積で □x + ○x = (□ + ○)x。具体の値は書かない。 */
export function Ms6Area() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const v = { fontFamily: "serif", fontStyle: "italic" as const };
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="縦が x、横が 四角 と 丸 に分かれた長方形。左の面積 四角 x と右の面積 丸 x をあわせると、横が 四角 たす 丸 の長方形 1 つの面積になる"
    >
      <text x="125" y="30" fontSize="15" fill={stroke} textAnchor="middle">□</text>
      <text x="250" y="30" fontSize="15" fill={stroke} textAnchor="middle">○</text>
      <rect x="50" y="40" width="150" height="100" fill="none" stroke={stroke} strokeWidth="1.5" />
      <rect x="200" y="40" width="100" height="100" fill="none" stroke={stroke} strokeWidth="1.5" />
      <text x="34" y="96" fontSize="17" fill={stroke} textAnchor="middle" {...v}>x</text>
      <text x="125" y="96" fontSize="17" fill={accent} textAnchor="middle" fontWeight="700">
        □<tspan {...v}>x</tspan>
      </text>
      <text x="250" y="96" fontSize="17" fill={accent} textAnchor="middle" fontWeight="700">
        ○<tspan {...v}>x</tspan>
      </text>
      <line x1="50" y1="156" x2="300" y2="156" stroke={muted} strokeWidth="1" />
      <line x1="50" y1="150" x2="50" y2="162" stroke={muted} strokeWidth="1" />
      <line x1="300" y1="150" x2="300" y2="162" stroke={muted} strokeWidth="1" />
      <text x="175" y="178" fontSize="13" fill={muted} textAnchor="middle">全体の横 = □ + ○</text>
      <text x="175" y="196" fontSize="13" fill={muted} textAnchor="middle">
        全体の面積 = (□ + ○) × <tspan {...v}>x</tspan>
      </text>
    </svg>
  );
}
