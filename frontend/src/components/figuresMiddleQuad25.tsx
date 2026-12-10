/**
 * 中学代数 系列25「y=ax² の値の変化」の図（背骨 docs/middle_quadfn_design.md 系列25）。
 * マーカー：<<MS25_DOMAIN>>（step1）・<<MS25_CROSS>>（step3）・<<MS25_CHORDS>>（step7）。
 * <<MS25_SPEED>> は derivation「もっと深く」と辞書「平均の速さ」用（step には置かない）。
 * step の図には、問うている値（最大値・最小値・変化の割合）も y の目盛りも書かない。
 * 縦と横の縮尺を変えてあるので、画面上の傾きから変化の割合は読めない（層8）。
 */

type Plane = {
  X: (x: number) => number;
  Y: (y: number) => number;
};

/** 放物線 y=k x² の折れ線パス（x0〜x1）。 */
function parabolaPath(p: Plane, k: number, x0: number, x1: number, n = 60) {
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    pts.push(`${i === 0 ? "M" : "L"} ${p.X(x).toFixed(1)} ${p.Y(k * x * x).toFixed(1)}`);
  }
  return pts.join(" ");
}

/** 定義域の区間 [lo, hi] を太線で示し、両端から y 軸へ点線を引いて「?」を置く放物線 y=x² の見取り図。 */
function DomainSketch({
  lo,
  hi,
  ariaLabel,
  caption1,
  caption2,
}: {
  lo: number;
  hi: number;
  ariaLabel: string;
  caption1: string;
  caption2: string;
}) {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const ux = 30;
  const uy = 7;
  const ox = 170;
  const oy = 215;
  const p: Plane = { X: (x) => ox + ux * x, Y: (y) => oy - uy * y };
  const f = (x: number) => x * x;
  const xMin = -5.4;
  const xMax = 5.4;
  return (
    <svg
      viewBox="0 0 340 290"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label={ariaLabel}
    >
      {/* 軸 */}
      <line x1={p.X(xMin)} y1={oy} x2={p.X(xMax) + 6} y2={oy} stroke={stroke} strokeWidth="1.2" />
      <line x1={ox} y1={oy + 10} x2={ox} y2={p.Y(30)} stroke={stroke} strokeWidth="1.2" />
      <text x={p.X(xMax) + 8} y={oy + 4} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 5} y={p.Y(30) + 4} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 5} y={oy + 13} fontSize="10" fill={muted} textAnchor="end">O</text>
      {/* 放物線：定義域の外は点線、中は実線 */}
      <path d={parabolaPath(p, 1, xMin, xMax)} fill="none" stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <path d={parabolaPath(p, 1, lo, hi)} fill="none" stroke={stroke} strokeWidth="2.4" />
      <text x={p.X(-4.9)} y={p.Y(f(-4.9)) - 6} fontSize="12" fill={stroke} fontFamily="serif">y = x²</text>
      {/* 定義域の帯 */}
      <line x1={p.X(lo)} y1={oy} x2={p.X(hi)} y2={oy} stroke={accent} strokeWidth="5" strokeLinecap="round" />
      {[lo, hi].map((x) => (
        <g key={x}>
          <line x1={p.X(x)} y1={p.Y(f(x))} x2={p.X(x)} y2={oy} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
          <line x1={p.X(x)} y1={p.Y(f(x))} x2={ox} y2={p.Y(f(x))} stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={p.X(x)} cy={p.Y(f(x))} r="4" fill={stroke} />
          <text x={p.X(x)} y={oy + 16} fontSize="11" fill={stroke} textAnchor="middle">{x < 0 ? `−${-x}` : x}</text>
          <text
            x={x < 0 ? ox + 7 : ox - 7}
            y={p.Y(f(x)) + 5}
            fontSize="14"
            fill={accent}
            textAnchor={x < 0 ? "start" : "end"}
            fontWeight="700"
          >
            ?
          </text>
        </g>
      ))}
      <text x={170} y={262} fontSize="11" fill={muted} textAnchor="middle">{caption1}</text>
      <text x={170} y={279} fontSize="11" fill={muted} textAnchor="middle">{caption2}</text>
    </svg>
  );
}

/** 系列25 step1：y=x² と定義域 2≦x≦5 の帯。端の y の値は「?」。 */
export function Ms25Domain() {
  return (
    <DomainSketch
      lo={2}
      hi={5}
      ariaLabel="放物線 y イコール x の 2 乗の見取り図。x が 2 から 5 までの部分だけが実線で、x 軸にその範囲の帯がある。両はしの点から y 軸へ横の点線が引かれ、y 軸上の 2 つの値はどちらもはてなのまま"
      caption1="定義域 2 ≦ x ≦ 5 で、y はどこからどこまで動く？"
      caption2="いちばん高いのは、どの x のところ？"
    />
  );
}

/** 系列25 step3：y=x² と、0 をまたぐ定義域 −2≦x≦3 の帯。端の y の値は「?」。頂点には印をつけない。 */
export function Ms25Cross() {
  return (
    <DomainSketch
      lo={-2}
      hi={3}
      ariaLabel="放物線 y イコール x の 2 乗の見取り図。x がマイナス 2 から 3 までの部分だけが実線で、この範囲は x イコール 0 をまたいでいる。両はしの点から y 軸へ横の点線が引かれ、y 軸上の 2 つの値はどちらもはてなのまま"
      caption1="定義域 −2 ≦ x ≦ 3 は、x = 0 をまたいでいる"
      caption2="実線の部分で、いちばん低いのはどこ？"
    />
  );
}

/** 系列25 step7：y=2x² の上の弦。幅 1 の点線の弦 2 本（0→1・3→4）と、実線の弦（1→4）。傾きの値は書かない。 */
export function Ms25Chords() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const ux = 52;
  const uy = 6.2;
  const ox = 40;
  const oy = 232;
  const p: Plane = { X: (x) => ox + ux * x, Y: (y) => oy - uy * y };
  const f = (x: number) => 2 * x * x;
  const pt = (x: number) => ({ x: p.X(x), y: p.Y(f(x)) });
  const chord = (a: number, b: number, color: string, w: number, dash?: string) => (
    <line
      x1={pt(a).x}
      y1={pt(a).y}
      x2={pt(b).x}
      y2={pt(b).y}
      stroke={color}
      strokeWidth={w}
      strokeDasharray={dash}
    />
  );
  return (
    <svg
      viewBox="0 0 330 300"
      className="w-full h-auto"
      style={{ maxWidth: 330 }}
      role="img"
      aria-label="放物線 y イコール 2x の 2 乗の、x が 0 から 4.4 までの部分の見取り図。x が 0、1、3、4 のところに点がある。0 から 1 まで、3 から 4 までの 2 本の点線の線分は、どちらも横幅が 1。1 から 4 までを結ぶ実線の線分もある。線分の傾きの値は書かれていない"
    >
      {/* 軸 */}
      <line x1={ox - 10} y1={oy} x2={p.X(4.6)} y2={oy} stroke={stroke} strokeWidth="1.2" />
      <line x1={ox} y1={oy + 8} x2={ox} y2={p.Y(35)} stroke={stroke} strokeWidth="1.2" />
      <text x={p.X(4.6) + 3} y={oy + 4} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">x</text>
      <text x={ox + 5} y={p.Y(35) + 4} fontSize="12" fill={stroke} fontStyle="italic" fontFamily="serif">y</text>
      <text x={ox - 5} y={oy + 13} fontSize="10" fill={muted} textAnchor="end">O</text>
      <path d={parabolaPath(p, 2, 0, 4.15)} fill="none" stroke={stroke} strokeWidth="1.8" />
      <text x={p.X(2.6)} y={p.Y(f(3.6)) - 2} fontSize="12" fill={stroke} fontFamily="serif">y = 2x²</text>
      {/* 幅 1 の弦 2 本（点線） */}
      {chord(0, 1, muted, 1.6, "5 3")}
      {chord(3, 4, muted, 1.6, "5 3")}
      {/* 1 から 4 の弦（実線） */}
      {chord(1, 4, accent, 2.2)}
      {[0, 1, 3, 4].map((x) => (
        <g key={x}>
          <line x1={p.X(x)} y1={pt(x).y} x2={p.X(x)} y2={oy} stroke={muted} strokeWidth="0.8" strokeDasharray="2 3" />
          <circle cx={pt(x).x} cy={pt(x).y} r="3.6" fill={stroke} />
          {x !== 0 && <text x={p.X(x)} y={oy + 15} fontSize="11" fill={stroke} textAnchor="middle">{x}</text>}
        </g>
      ))}
      <text x={165} y={272} fontSize="11" fill={muted} textAnchor="middle">点線の 2 本は、どちらも右へ 1 進む。傾きは同じ？</text>
      <text x={165} y={289} fontSize="11" fill={muted} textAnchor="middle">実線（x が 1 から 4）の傾きは、どう出す？</text>
    </svg>
  );
}

/** derivation・辞書「平均の速さ」用：y=5x²（落ちる距離）で、2 秒後から 4 秒後までの弦。値を書いてよい例示図。 */
export function Ms25Speed() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const ux = 56;
  const uy = 1.9;
  const ox = 50;
  const oy = 220;
  const p: Plane = { X: (x) => ox + ux * x, Y: (y) => oy - uy * y };
  const f = (x: number) => 5 * x * x;
  return (
    <svg
      viewBox="0 0 340 280"
      className="w-full h-auto"
      style={{ maxWidth: 340 }}
      role="img"
      aria-label="落ちはじめてからの時間 x 秒と、落ちた距離 y メートルのグラフ。y イコール 5x の 2 乗の曲線。x が 2 のとき 20 メートル、4 のとき 80 メートルの 2 点を線分で結び、その間で右へ 2 秒、上へ 60 メートル進む階段がそえてある"
    >
      <line x1={ox - 8} y1={oy} x2={p.X(4.6)} y2={oy} stroke={stroke} strokeWidth="1.2" />
      <line x1={ox} y1={oy + 8} x2={ox} y2={p.Y(100)} stroke={stroke} strokeWidth="1.2" />
      <text x={p.X(4.6) + 2} y={oy + 4} fontSize="11" fill={stroke}>x 秒</text>
      <text x={ox + 5} y={p.Y(100) + 4} fontSize="11" fill={stroke}>y m</text>
      <text x={ox - 5} y={oy + 13} fontSize="10" fill={muted} textAnchor="end">O</text>
      <path d={parabolaPath(p, 5, 0, 4.4)} fill="none" stroke={stroke} strokeWidth="1.8" />
      <line x1={p.X(2)} y1={p.Y(f(2))} x2={p.X(4)} y2={p.Y(f(4))} stroke={accent} strokeWidth="2.2" />
      <line x1={p.X(2)} y1={p.Y(f(2))} x2={p.X(4)} y2={p.Y(f(2))} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={p.X(4)} y1={p.Y(f(2))} x2={p.X(4)} y2={p.Y(f(4))} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
      <text x={p.X(3)} y={p.Y(f(2)) + 15} fontSize="11" fill={muted} textAnchor="middle">2 秒</text>
      <text x={p.X(4) + 6} y={p.Y(50) + 4} fontSize="11" fill={muted}>60 m</text>
      {[2, 4].map((x) => (
        <g key={x}>
          <circle cx={p.X(x)} cy={p.Y(f(x))} r="3.6" fill={stroke} />
          <line x1={ox} y1={p.Y(f(x))} x2={p.X(x)} y2={p.Y(f(x))} stroke={muted} strokeWidth="0.8" strokeDasharray="2 3" />
          <text x={ox - 5} y={p.Y(f(x)) + 4} fontSize="10" fill={muted} textAnchor="end">{f(x)}</text>
          <text x={p.X(x)} y={oy + 14} fontSize="10" fill={muted} textAnchor="middle">{x}</text>
        </g>
      ))}
      <text x={170} y={256} fontSize="11" fill={muted} textAnchor="middle">線分の傾き＝この 2 秒間の平均の速さ</text>
      <text x={170} y={272} fontSize="11" fill={muted} textAnchor="middle">そのあいだ、本当にずっと同じ速さだった？</text>
    </svg>
  );
}
