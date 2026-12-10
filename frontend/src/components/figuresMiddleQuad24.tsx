/**
 * 中学代数 系列24「関数 y=ax²」の図（背骨 docs/middle_quadfn_design.md 系列24）。
 * マーカー：<<MS24_ROLL>>（step1）・<<MS24_HALF>>（step5）・<<MS24_FLIP>>（step7）。
 * <<MS24_TILES>>（辞書「2乗に比例」・derivation）・<<MS24_OPEN>>（辞書「下に凸」「上に凸」・derivation）は step には置かない。
 * step の図には、問うている値（x=4 の距離・y=9 の負の側の点・x=3 の y 座標）を書かない。
 * 座標平面は並行実装のため、このファイルの中で自前に描く（共通化しない）。
 */

const fmt = (t: number) => (t < 0 ? `−${-t}` : `${t}`);

/** 系列24 step1：斜面と球、時間 x 秒と距離 y m の表。x の倍率（2 倍・3 倍）だけを矢印で示し、y の倍率と x=4 の欄は「?」。 */
export function Ms24Roll() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const xs = [0, 1, 2, 3, 4];
  const ys: (number | null)[] = [0, 3, 12, 27, null];
  const hx = 30;
  const hw = 72;
  const cw = 50;
  const ch = 30;
  const top = 140;
  const ox = hx + hw;
  const cx = (k: number) => ox + k * cw + cw / 2;
  return (
    <svg
      viewBox="0 0 380 284"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="なめらかな斜面の上の球。その下に、転がり始めてからの時間 x 秒と、転がった距離 y メートルの表。x が 0、1、2、3、4 に対して、y は 0、3、12、27 で、x が 4 の欄ははてな。x の行の上には、1 から 2 へ 2 倍、1 から 3 へ 3 倍の矢印。y の行の下の矢印は、何倍かがはてなのまま"
    >
      {/* 斜面と球 */}
      <polygon points="40,80 300,80 40,24" fill="none" stroke={muted} strokeWidth="1.4" />
      <circle cx={62} cy={20} r={9} fill="none" stroke={accent} strokeWidth="2" />
      <line x1={82} y1={22} x2={150} y2={37} stroke={accent} strokeWidth="1.4" strokeDasharray="4 3" />
      <polygon points="156,38 147,40 149,33" fill={accent} />
      {/* x の倍率（与えられた側だけ） */}
      <path d={`M ${cx(1)} ${top - 4} Q ${(cx(1) + cx(2)) / 2} ${top - 24} ${cx(2)} ${top - 4}`} fill="none" stroke={stroke} strokeWidth="1.2" />
      <text x={(cx(1) + cx(2)) / 2} y={top - 18} fontSize="11" fill={stroke} textAnchor="middle">2 倍</text>
      <path d={`M ${cx(1)} ${top - 4} Q ${(cx(1) + cx(3)) / 2} ${top - 80} ${cx(3)} ${top - 4}`} fill="none" stroke={stroke} strokeWidth="1.2" />
      <text x={(cx(1) + cx(3)) / 2} y={top - 46} fontSize="11" fill={stroke} textAnchor="middle">3 倍</text>
      {["x（秒）", "y（m）"].map((h, r) => (
        <g key={h}>
          <rect x={hx} y={top + r * ch} width={hw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
          <text x={hx + hw / 2} y={top + r * ch + 20} fontSize="13" fill={stroke} textAnchor="middle">{h}</text>
        </g>
      ))}
      {xs.map((v, k) => {
        const ask = v === 4;
        return (
          <g key={k}>
            <rect x={ox + k * cw} y={top} width={cw} height={ch} fill="none" stroke={stroke} strokeWidth="1.2" />
            <text x={cx(k)} y={top + 20} fontSize="14" fill={stroke} textAnchor="middle">{v}</text>
            <rect x={ox + k * cw} y={top + ch} width={cw} height={ch} fill="none" stroke={ask ? accent : stroke} strokeWidth={ask ? 2 : 1.2} />
            <text x={cx(k)} y={top + ch + 20} fontSize="14" fill={ask ? accent : stroke} fontWeight={ask ? 700 : 400} textAnchor="middle">
              {ask ? "?" : ys[k]}
            </text>
          </g>
        );
      })}
      {/* y の倍率は「?」 */}
      <path d={`M ${cx(1)} ${top + 2 * ch + 4} Q ${(cx(1) + cx(2)) / 2} ${top + 2 * ch + 24} ${cx(2)} ${top + 2 * ch + 4}`} fill="none" stroke={accent} strokeWidth="1.2" />
      <text x={(cx(1) + cx(2)) / 2} y={top + 2 * ch + 32} fontSize="11" fill={accent} textAnchor="middle" fontWeight="700">? 倍</text>
      <path d={`M ${cx(1)} ${top + 2 * ch + 4} Q ${(cx(1) + cx(3)) / 2} ${top + 2 * ch + 46} ${cx(3)} ${top + 2 * ch + 4}`} fill="none" stroke={accent} strokeWidth="1.2" />
      <text x={(cx(1) + cx(3)) / 2} y={top + 2 * ch + 44} fontSize="11" fill={accent} textAnchor="middle" fontWeight="700">? 倍</text>
      <text x={190} y={276} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">x が 2 倍、3 倍になると、y は何倍になっている？</text>
    </svg>
  );
}

/** 系列24 step5：y=x² の点を x≧0 の側だけ（x=0〜2.5）打った方眼。負の側は空白で「?」。y=9 の点は描かない。 */
export function Ms24Half() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const cx = 30; // x の 1 目もり
  const cy = 22; // y の 1 目もり
  const ox = 170;
  const oy = 250;
  const X = (v: number) => ox + v * cx;
  const Y = (v: number) => oy - v * cy;
  const xt = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const yt = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const pts = [0, 0.5, 1, 1.5, 2, 2.5];
  return (
    <svg
      viewBox="0 0 340 310"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="方眼の座標平面。x 軸の目もりはマイナス 4 から 4、y 軸の目もりは 0 から 10。関数 y イコール x の 2 乗の点が、x が 0 から 2.5 まで 0.5 おきに、y 軸の右側だけに打ってある。y 軸の左側、x が負の側は空白で、はてなが書かれている"
    >
      {xt.map((t) => (
        <line key={`gx${t}`} x1={X(t)} y1={Y(0)} x2={X(t)} y2={Y(10)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
      ))}
      {yt.map((t) => (
        <line key={`gy${t}`} x1={X(-4)} y1={Y(t)} x2={X(4)} y2={Y(t)} stroke={muted} strokeWidth="0.5" opacity="0.5" />
      ))}
      <line x1={X(-4) - 8} y1={oy} x2={X(4) + 10} y2={oy} stroke={stroke} strokeWidth="1.5" />
      <polygon points={`${X(4) + 14},${oy} ${X(4) + 6},${oy - 4} ${X(4) + 6},${oy + 4}`} fill={stroke} />
      <line x1={ox} y1={oy + 6} x2={ox} y2={Y(10) - 10} stroke={stroke} strokeWidth="1.5" />
      <polygon points={`${ox},${Y(10) - 14} ${ox - 4},${Y(10) - 6} ${ox + 4},${Y(10) - 6}`} fill={stroke} />
      <text x={X(4) + 12} y={oy + 16} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox - 16} y={Y(10) - 8} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 12} y={oy + 14} fontSize="12" fill={stroke}>O</text>
      {xt.filter((t) => t !== 0).map((t) => (
        <text key={`lx${t}`} x={X(t)} y={oy + 14} fontSize="10" fill={muted} textAnchor="middle">{fmt(t)}</text>
      ))}
      {yt.filter((t) => t !== 0 && t % 2 === 0).map((t) => (
        <text key={`ly${t}`} x={ox + 5} y={Y(t) + 4} fontSize="10" fill={muted} textAnchor="start">{t}</text>
      ))}
      {/* x ≧ 0 の側の点だけ */}
      {pts.map((p) => (
        <circle key={`p${p}`} cx={X(p)} cy={Y(p * p)} r={3.6} fill={accent} />
      ))}
      {/* 負の側は空白 */}
      <rect x={X(-4)} y={Y(10)} width={4 * cx - 2} height={10 * cy} fill="color-mix(in oklch, var(--accent) 6%, transparent)" />
      <text x={X(-2)} y={Y(5)} fontSize="26" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={170} y={300} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">x が負の側には、点はどう並ぶ？</text>
    </svg>
  );
}

/** 系列24 step7：y=2x² と y=−2x² の 2 本の放物線（x=−2.1〜2.1）。2 本目の式は「?」（L2「y=−2x² はどちら？」を図が先に答えないため）。目もりの数値は書かず、x=3 は枠の外。 */
export function Ms24Flip() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const cx = 34;
  const cy = 12;
  const ox = 170;
  const oy = 150;
  const X = (v: number) => ox + v * cx;
  const Y = (v: number) => oy - v * cy;
  const curve = (a: number) => {
    const n = 60;
    const pts: string[] = [];
    for (let i = 0; i <= n; i++) {
      const x = -2.1 + (4.2 * i) / n;
      pts.push(`${X(x).toFixed(1)},${Y(a * x * x).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  return (
    <svg
      viewBox="0 0 340 320"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="座標平面に 2 本の放物線。1 本は y イコール 2 x の 2 乗のグラフで、原点から上に開いている。もう 1 本は原点から下に開いていて、式ははてなになっている。目もりの数は書かれていない"
    >
      <line x1={X(-4)} y1={oy} x2={X(4) + 8} y2={oy} stroke={stroke} strokeWidth="1.4" />
      <polygon points={`${X(4) + 12},${oy} ${X(4) + 4},${oy - 4} ${X(4) + 4},${oy + 4}`} fill={stroke} />
      <line x1={ox} y1={Y(-10.5)} x2={ox} y2={Y(10.5) - 8} stroke={stroke} strokeWidth="1.4" />
      <polygon points={`${ox},${Y(10.5) - 12} ${ox - 4},${Y(10.5) - 4} ${ox + 4},${Y(10.5) - 4}`} fill={stroke} />
      <text x={X(4) + 10} y={oy + 16} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 8} y={Y(10.5) - 4} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 13} y={oy + 14} fontSize="12" fill={stroke}>O</text>
      {[-3, -2, -1, 1, 2, 3].map((t) => (
        <line key={`t${t}`} x1={X(t)} y1={oy - 3} x2={X(t)} y2={oy + 3} stroke={muted} strokeWidth="1" />
      ))}
      <polyline points={curve(2)} fill="none" stroke={stroke} strokeWidth="2" />
      <polyline points={curve(-2)} fill="none" stroke={accent} strokeWidth="2" />
      <text x={X(1.25)} y={Y(9)} fontSize="13" fill={stroke} fontWeight="700">y = 2x²</text>
      <text x={X(1.25)} y={Y(-9) + 6} fontSize="13" fill={accent} fontWeight="700">y = ?</text>
      <text x={170} y={310} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">2 本のグラフは、どんな位置にある？</text>
    </svg>
  );
}

/** 辞書「2乗に比例」・derivation：縦 x、横 2x の長方形をタイルで。x=1 は 2 枚、x=2 は 8 枚。倍率は問いの形。 */
export function Ms24Tiles() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const u = 24;
  const rect = (x0: number, y0: number, s: number, key: string) => {
    const cells = [];
    for (let r = 0; r < s; r++) {
      for (let c = 0; c < 2 * s; c++) {
        cells.push(
          <rect key={`${key}${r}-${c}`} x={x0 + c * u} y={y0 + r * u} width={u} height={u} fill={fill} stroke={accent} strokeWidth="1.2" />,
        );
      }
    }
    return cells;
  };
  return (
    <svg
      viewBox="0 0 340 190"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="縦 x センチ、横 2 x センチの長方形を、1 センチ四方のタイルで表した図が 2 つ。左は x が 1 のときで、タイルは 2 枚。右は x が 2 のときで、タイルは 8 枚。縦と横を 2 倍にすると、タイルは何倍になるかを問うている"
    >
      {rect(30, 76, 1, "a")}
      <text x={30 + u} y={66} fontSize="12" fill={stroke} textAnchor="middle">x = 1</text>
      <text x={30 + u} y={128} fontSize="11" fill={muted} textAnchor="middle">2 枚</text>
      <line x1={110} y1={88} x2={150} y2={88} stroke={stroke} strokeWidth="1.4" />
      <polygon points="156,88 148,84 148,92" fill={stroke} />
      <text x={133} y={80} fontSize="11" fill={stroke} textAnchor="middle">辺を 2 倍</text>
      {rect(170, 52, 2, "b")}
      <text x={170 + 2 * u} y={42} fontSize="12" fill={stroke} textAnchor="middle">x = 2</text>
      <text x={170 + 2 * u} y={120} fontSize="11" fill={muted} textAnchor="middle">8 枚</text>
      <text x={170} y={160} fontSize="12" fill={muted} textAnchor="middle">縦 x cm、横 2x cm の長方形の面積は y = 2x²</text>
      <text x={170} y={180} fontSize="12" fill={accent} textAnchor="middle" fontWeight="700">辺を 2 倍にすると、タイルは何倍になった？</text>
    </svg>
  );
}

/** 辞書「下に凸」「上に凸」・derivation：y=4x²・y=x²・y=(1/4)x²（下に凸）と y=−x²（上に凸）。開きぐあいと向き。 */
export function Ms24Open() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const cx = 30;
  const cy = 22;
  const ox = 170;
  const oy = 150;
  const X = (v: number) => ox + v * cx;
  const Y = (v: number) => oy - v * cy;
  const curve = (a: number) => {
    const lim = Math.min(4.6, Math.sqrt(5.6 / Math.abs(a)));
    const n = 60;
    const pts: string[] = [];
    for (let i = 0; i <= n; i++) {
      const x = -lim + (2 * lim * i) / n;
      pts.push(`${X(x).toFixed(1)},${Y(a * x * x).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  return (
    <svg
      viewBox="0 0 340 320"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="座標平面に 4 本の放物線。上に開いた 3 本は、細い順に y イコール 4 x の 2 乗、y イコール x の 2 乗、y イコール 4 分の 1 x の 2 乗で、どれも下に凸。下に開いた 1 本は y イコール マイナス x の 2 乗で、上に凸。どれも原点を頂点とし、y 軸について対称"
    >
      <line x1={X(-5)} y1={oy} x2={X(5) + 8} y2={oy} stroke={stroke} strokeWidth="1.4" />
      <line x1={ox} y1={Y(-5.8)} x2={ox} y2={Y(5.8) - 8} stroke={stroke} strokeWidth="1.4" />
      <text x={X(5) + 6} y={oy + 16} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 8} y={Y(5.8) - 2} fontSize="14" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 13} y={oy + 14} fontSize="12" fill={stroke}>O</text>
      <polyline points={curve(4)} fill="none" stroke={accent} strokeWidth="2" />
      <polyline points={curve(1)} fill="none" stroke={accent} strokeWidth="2" opacity="0.75" />
      <polyline points={curve(0.25)} fill="none" stroke={accent} strokeWidth="2" opacity="0.5" />
      <polyline points={curve(-1)} fill="none" stroke={stroke} strokeWidth="2" />
      <text x={X(1.3)} y={Y(5.4)} fontSize="11" fill={accent} fontWeight="700">4x²</text>
      <text x={X(1.85)} y={Y(4.6)} fontSize="11" fill={accent} fontWeight="700">x²</text>
      <text x={X(3.9)} y={Y(3.4)} fontSize="11" fill={accent} fontWeight="700">(1/4)x²</text>
      <text x={X(0.4)} y={Y(-4.6)} fontSize="11" fill={stroke} fontWeight="700">−x²</text>
      <text x={X(-4.6)} y={Y(4.8)} fontSize="12" fill={accent} fontWeight="700">下に凸</text>
      <text x={X(-4.6)} y={Y(-4.2)} fontSize="12" fill={stroke} fontWeight="700">上に凸</text>
      <text x={170} y={292} fontSize="12" fill={muted} textAnchor="middle">比例定数の符号が開く向きを、</text>
      <text x={170} y={310} fontSize="12" fill={muted} textAnchor="middle">絶対値が開きぐあいを決める</text>
    </svg>
  );
}
