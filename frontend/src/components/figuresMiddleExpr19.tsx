/**
 * 中学代数 系列19「式の計算の利用」の図（背骨 docs/middle_taikei2_singles_design.md 系列19）。
 * マーカー：<<MS19_STRIP>>（step1）・<<MS19_DIGITS>>（step5）・<<MS19_SQUARE>>（step7。derivation と辞書「対称式」でも使う）。
 * どの図にも、問うている値（積・式の値）は書かない。長さの比は見せるための模式（数えさせない）。
 */

/** 系列19 step1：横 51・縦 49 の長方形。右はしの幅 1 の帯を上へ移す矢印。50×50 の正方形の枠を点線で重ねる。 */
export function Ms19Strip() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const x0 = 50;
  const yb = 220; // 下の辺
  const s = 150; // 50 の長さ（模式）
  const d = 16; // 1 の長さ（見せるために誇張）
  return (
    <svg
      viewBox="0 0 340 280"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="横 51、縦 49 の長方形の模式図。右はしに幅 1 の細い帯があり、矢印でその帯を長方形の上へ移すようすが描かれている。1 辺 50 の正方形の枠が点線で重ねてある。長さの比は見せるための模式"
    >
      {/* 50×50 の正方形の枠（点線） */}
      <rect x={x0} y={yb - s} width={s} height={s} fill="none" stroke={muted} strokeWidth="1.2" strokeDasharray="5 4" />
      {/* 長方形 51×49 の本体（幅 50 の部分） */}
      <rect x={x0} y={yb - (s - d)} width={s} height={s - d} fill="none" stroke={stroke} strokeWidth="1.6" />
      {/* 右はしの帯（幅 1・高さ 49） */}
      <rect x={x0 + s} y={yb - (s - d)} width={d} height={s - d} fill={fill} stroke={accent} strokeWidth="1.6" />
      {/* 移した先（上の帯・幅 49・高さ 1）を点線で */}
      <rect x={x0} y={yb - s} width={s - d} height={d} fill={fill} stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" />
      {/* 矢印 */}
      <path
        d={`M ${x0 + s + d / 2} ${yb - (s - d) - 6} Q ${x0 + s + 30} ${yb - s - 40} ${x0 + s - d - 30} ${yb - s - 14}`}
        fill="none"
        stroke={accent}
        strokeWidth="1.5"
      />
      <polygon
        points={`${x0 + s - d - 30},${yb - s - 14} ${x0 + s - d - 20},${yb - s - 20} ${x0 + s - d - 21},${yb - s - 8}`}
        fill={accent}
      />
      {/* 長さのラベル */}
      <text x={x0 + (s + d) / 2} y={yb + 18} fontSize="12" fill={stroke} textAnchor="middle">51</text>
      <text x={x0 - 8} y={yb - (s - d) / 2 + 4} fontSize="12" fill={stroke} textAnchor="end">49</text>
      <text x={x0 + s + d + 6} y={yb - (s - d) / 2 + 4} fontSize="11" fill={accent}>1</text>
      <text x={x0 + s / 2} y={yb - s / 2 + 4} fontSize="12" fill={muted} textAnchor="middle">50 × 50 の正方形の枠</text>
      <text x={170} y={252} fontSize="11" fill={muted} textAnchor="middle">右はしの帯を上へ移すと、どんな形になる？</text>
      <text x={170} y={268} fontSize="11" fill={muted} textAnchor="middle">点線の正方形と比べると、何が足りない？</text>
    </svg>
  );
}

/** 系列19 step5：(10a+b)(10a+c) の面積図。4 つの長方形に分け、帯の幅 b・c と「b+c=10」だけを書く。 */
export function Ms19Digits() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const x0 = 60;
  const y0 = 30;
  const A = 150; // 10a
  const b = 22;
  const c = 38;
  return (
    <svg
      viewBox="0 0 330 300"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="十の位が同じ 2 つの 2 けたの数のかけ算を、長方形の面積で表した図。横は 10a と c、縦は 10a と b に分かれ、全体が 4 つの長方形になっている。右の細い帯の幅は c、下の細い帯の幅は b で、b と c の和は 10。どちらの帯も、長いほうの辺は 10a"
    >
      <rect x={x0} y={y0} width={A} height={A} fill="none" stroke={stroke} strokeWidth="1.6" />
      <rect x={x0 + A} y={y0} width={c} height={A} fill={fill} stroke={accent} strokeWidth="1.6" />
      <rect x={x0} y={y0 + A} width={A} height={b} fill={fill} stroke={accent} strokeWidth="1.6" />
      <rect x={x0 + A} y={y0 + A} width={c} height={b} fill="none" stroke={stroke} strokeWidth="1.6" />
      {/* 上の辺のラベル */}
      <text x={x0 + A / 2} y={y0 - 8} fontSize="13" fill={stroke} textAnchor="middle" fontStyle="italic" fontFamily="serif">10a</text>
      <text x={x0 + A + c / 2} y={y0 - 8} fontSize="13" fill={accent} textAnchor="middle" fontStyle="italic" fontFamily="serif">c</text>
      {/* 左の辺のラベル */}
      <text x={x0 - 8} y={y0 + A / 2 + 4} fontSize="13" fill={stroke} textAnchor="end" fontStyle="italic" fontFamily="serif">10a</text>
      <text x={x0 - 8} y={y0 + A + b / 2 + 5} fontSize="13" fill={accent} textAnchor="end" fontStyle="italic" fontFamily="serif">b</text>
      <text x={x0 + A + c + 8} y={y0 + A + b + 4} fontSize="12" fill={accent}>b + c = 10</text>
      <text x={165} y={y0 + A + b + 50} fontSize="11" fill={muted} textAnchor="middle">一の位の和が 10 であることは、</text>
      <text x={165} y={y0 + A + b + 66} fontSize="11" fill={muted} textAnchor="middle">図のどこに効いている？</text>
    </svg>
  );
}

/** 系列19 step7：1 辺 x+y の正方形を x²・y² と 2 枚の長方形に分けた図。x² と y² に色、長方形には何も書かない。 */
export function Ms19Square() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 18%, transparent)";
  const x0 = 60;
  const y0 = 30;
  const X = 130;
  const Y = 70;
  return (
    <svg
      viewBox="0 0 320 300"
      className="w-full h-auto"
      style={{ maxWidth: 320 }}
      role="img"
      aria-label="1 辺が x たす y の正方形。横も縦も x と y に分かれ、4 つの部分になっている。左上の 1 辺 x の正方形と、右下の 1 辺 y の正方形に色がついている。残りの 2 つの長方形には何も書かれていない"
    >
      <rect x={x0} y={y0} width={X} height={X} fill={fill} stroke={accent} strokeWidth="1.6" />
      <rect x={x0 + X} y={y0 + X} width={Y} height={Y} fill={fill} stroke={accent} strokeWidth="1.6" />
      <rect x={x0 + X} y={y0} width={Y} height={X} fill="none" stroke={stroke} strokeWidth="1.4" />
      <rect x={x0} y={y0 + X} width={X} height={Y} fill="none" stroke={stroke} strokeWidth="1.4" />
      <text x={x0 + X / 2} y={y0 + X / 2 + 5} fontSize="15" fill={accent} textAnchor="middle" fontStyle="italic" fontFamily="serif">x²</text>
      <text x={x0 + X + Y / 2} y={y0 + X + Y / 2 + 5} fontSize="15" fill={accent} textAnchor="middle" fontStyle="italic" fontFamily="serif">y²</text>
      <text x={x0 + X / 2} y={y0 - 8} fontSize="13" fill={stroke} textAnchor="middle" fontStyle="italic" fontFamily="serif">x</text>
      <text x={x0 + X + Y / 2} y={y0 - 8} fontSize="13" fill={stroke} textAnchor="middle" fontStyle="italic" fontFamily="serif">y</text>
      <text x={x0 - 8} y={y0 + X / 2 + 4} fontSize="13" fill={stroke} textAnchor="end" fontStyle="italic" fontFamily="serif">x</text>
      <text x={x0 - 8} y={y0 + X + Y / 2 + 4} fontSize="13" fill={stroke} textAnchor="end" fontStyle="italic" fontFamily="serif">y</text>
      <text x={160} y={y0 + X + Y + 32} fontSize="11" fill={muted} textAnchor="middle">大きな正方形の面積は、x + y がわかれば決まる。</text>
      <text x={160} y={y0 + X + Y + 48} fontSize="11" fill={muted} textAnchor="middle">色のついた 2 つの正方形の面積の和は、どう言える？</text>
    </svg>
  );
}
