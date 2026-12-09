/**
 * 中学代数 系列7「単項式の乗除と式の値」の図（背骨 docs/middle_expressions_design.md §2）。
 * マーカー：<<MS7_SLOT>>（step1）・<<MS7_REGROUP>>（step4）・<<MS7_TWO_ROADS>>（step9）。
 * どの図にも、問うている値（式の値・係数）は書かない。
 */

/** 系列7 step1：文字 x の場所は数の「入れ物」。−4 をかっこごと入れる。式の値は「?」。 */
export function Ms7Slot() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 380 200"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="式 7 − 2x の x の場所を入れ物として囲んだ図。x = −4 を、かっこごとその場所に入れると 7 − 2 × (−4) になる。式の値は書かれていない"
    >
      {/* 上段：もとの式。x の場所を入れ物で囲む */}
      <text x="40" y="30" fontSize="12" fill={muted}>もとの式</text>
      <text x="150" y="62" fontSize="26" fill={stroke} textAnchor="end" fontFamily="serif">7 − 2</text>
      <rect x="156" y="36" width="36" height="36" rx="6" fill="none" stroke={accent} strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="174" y="62" fontSize="26" fill={accent} textAnchor="middle" fontFamily="serif" fontStyle="italic">x</text>
      <text x="206" y="58" fontSize="12" fill={accent} fontWeight="700">← x の場所（入れ物）</text>

      {/* 入れる数 */}
      <text x="306" y="104" fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">x = −4</text>
      <path d="M 280 110 Q 230 128 196 140" fill="none" stroke={accent} strokeWidth="1.5" />
      <polygon points="192,142 202,134 203,144" fill={accent} />
      <line x1="174" y1="78" x2="174" y2="128" stroke={muted} strokeWidth="1" strokeDasharray="3 3" />

      {/* 下段：かっこごと入れた式 */}
      <text x="40" y="128" fontSize="12" fill={muted}>入れたあと</text>
      <text x="118" y="168" fontSize="26" fill={stroke} textAnchor="end" fontFamily="serif">7 − 2 ×</text>
      <rect x="124" y="140" width="88" height="38" rx="6" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="168" y="168" fontSize="26" fill={accent} textAnchor="middle" fontFamily="serif">(−4)</text>
      <text x="246" y="168" fontSize="26" fill={stroke} textAnchor="middle" fontFamily="serif">= ?</text>
      <text x="168" y="194" fontSize="11" fill={muted} textAnchor="middle">かっこごと入れる</text>
    </svg>
  );
}

/** 系列7 step4：(−6a)×4b を、係数どうし・文字どうしに組みかえる。積の係数は書かない。 */
export function Ms7Regroup() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 380 210"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="(−6a) × 4b を、−6、a、4、b の 4 つの積と見て、数の −6 と 4 を左に、文字の a と b を右に集めた図。数どうしの積の値は書かれていない"
    >
      {/* 上段：もとの積。数を accent、文字を foreground で */}
      <text x="190" y="30" fontSize="12" fill={muted} textAnchor="middle">もとの式</text>
      <text x="80" y="66" fontSize="26" fill={stroke} textAnchor="middle" fontFamily="serif">(</text>
      <text x="108" y="66" fontSize="26" fill={accent} textAnchor="middle" fontFamily="serif" fontWeight="700">−6</text>
      <text x="138" y="66" fontSize="26" fill={stroke} textAnchor="middle" fontFamily="serif" fontStyle="italic">a</text>
      <text x="156" y="66" fontSize="26" fill={stroke} textAnchor="middle" fontFamily="serif">)</text>
      <text x="190" y="66" fontSize="26" fill={stroke} textAnchor="middle" fontFamily="serif">×</text>
      <text x="226" y="66" fontSize="26" fill={accent} textAnchor="middle" fontFamily="serif" fontWeight="700">4</text>
      <text x="250" y="66" fontSize="26" fill={stroke} textAnchor="middle" fontFamily="serif" fontStyle="italic">b</text>

      {/* 組みかえの矢印 */}
      <line x1="108" y1="76" x2="96" y2="128" stroke={accent} strokeWidth="1.4" />
      <line x1="226" y1="76" x2="150" y2="128" stroke={accent} strokeWidth="1.4" />
      <line x1="138" y1="76" x2="240" y2="128" stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="250" y1="76" x2="290" y2="128" stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />

      {/* 下段：係数どうし・文字どうし */}
      <rect x="62" y="134" width="120" height="40" rx="8" fill="none" stroke={accent} strokeWidth="1.8" />
      <text x="122" y="162" fontSize="22" fill={accent} textAnchor="middle" fontFamily="serif">(−6) × 4</text>
      <text x="200" y="162" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif">×</text>
      <rect x="218" y="134" width="100" height="40" rx="8" fill="none" stroke={stroke} strokeWidth="1.4" />
      <text x="268" y="162" fontSize="22" fill={stroke} textAnchor="middle" fontFamily="serif" fontStyle="italic">a × b</text>
      <text x="122" y="194" fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">数どうし</text>
      <text x="268" y="194" fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">文字どうし</text>
    </svg>
  );
}

/** 系列7 step9：同じ式の値への 2 つの道。どちらも行き先は「?」で、問いの形で終える。 */
export function Ms7TwoRoads() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 400 240"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="式 4(2x − 3y) − 2(4x − 5y) から、式の値へ向かう 2 つの道。左の道 A はそのまま数を入れてから計算する。右の道 B は式を簡単にしてから数を入れる。2 つの道の行き先はどちらも書かれておらず、同じになるか、どちらが軽いかを問いかけている"
    >
      {/* 出発点 */}
      <rect x="90" y="14" width="220" height="40" rx="8" fill="none" stroke={stroke} strokeWidth="1.5" />
      <text x="200" y="40" fontSize="18" fill={stroke} textAnchor="middle" fontFamily="serif">4(2x − 3y) − 2(4x − 5y)</text>
      <text x="200" y="72" fontSize="11" fill={muted} textAnchor="middle">x = 13/17、y = −7/2</text>

      {/* 道A（左・muted） */}
      <path d="M 160 80 C 122 110 112 150 136 196" fill="none" stroke={muted} strokeWidth="2" strokeDasharray="6 4" />
      <polygon points="140,202 128,192 140,188" fill={muted} />
      <text x="12" y="118" fontSize="13" fill={stroke} fontWeight="700">道 A</text>
      <text x="12" y="136" fontSize="11" fill={muted}>そのまま</text>
      <text x="12" y="151" fontSize="11" fill={muted}>数を入れてから</text>
      <text x="12" y="166" fontSize="11" fill={muted}>計算する</text>

      {/* 道B（右・accent） */}
      <path d="M 240 80 C 278 110 288 150 264 196" fill="none" stroke={accent} strokeWidth="2.2" />
      <polygon points="260,202 272,192 260,188" fill={accent} />
      <text x="388" y="118" fontSize="13" fill={accent} fontWeight="700" textAnchor="end">道 B</text>
      <text x="388" y="136" fontSize="11" fill={accent} textAnchor="end">式を簡単に</text>
      <text x="388" y="151" fontSize="11" fill={accent} textAnchor="end">してから</text>
      <text x="388" y="166" fontSize="11" fill={accent} textAnchor="end">数を入れる</text>

      {/* 行き先 */}
      <circle cx="200" cy="208" r="18" fill="none" stroke={stroke} strokeWidth="1.5" />
      <text x="200" y="215" fontSize="20" fill={stroke} textAnchor="middle" fontWeight="700">?</text>
      <text x="200" y="128" fontSize="12" fill={stroke} textAnchor="middle">行き先は同じ？</text>
      <text x="200" y="146" fontSize="12" fill={stroke} textAnchor="middle">どちらが軽い？</text>
    </svg>
  );
}

/** 系列7 step9：重い値の入った式だけを置く。道の名前と「軽いほう」は図に書かない（解いたあとの derivation で Ms7TwoRoads を見せる）。 */
export function Ms7Heavy() {
  const stroke = "var(--foreground)";
  const muted = "var(--muted)";
  return (
    <svg
      viewBox="0 0 400 130"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="式 4(2x − 3y) − 2(4x − 5y) と、入れる値 x = 13/17、y = −7/2。式の値は書かれていない"
    >
      <rect x="90" y="14" width="220" height="40" rx="8" fill="none" stroke={stroke} strokeWidth="1.5" />
      <text x="200" y="40" fontSize="18" fill={stroke} textAnchor="middle" fontFamily="serif">4(2x − 3y) − 2(4x − 5y)</text>
      <text x="200" y="76" fontSize="13" fill={muted} textAnchor="middle">x = 13/17、y = −7/2</text>
      <text x="200" y="112" fontSize="12" fill={muted} textAnchor="middle">この値を入れて計算するのは、重い？</text>
    </svg>
  );
}
