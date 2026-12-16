/**
 * 中学幾何 系列29「平面図形の基礎と移動」の図（背骨 docs/middle_geo_taikei1_design.md 系列29）。
 * マーカー：<<MS29_TRANSLATE>>（step1）・<<MS29_ROTATE>>（step3）・<<MS29_CROSS_AXES>>（step7）・
 *           <<MS29_OUTSIDE>>（step10・条件図）。
 * <<MS29_TWO_MIRRORS>> は derivation 用（平行な軸で 2 回裏返す一般の場合を文字で）。
 * <<MS29_TURN>> は辞書「回転移動」、<<MS29_FOLD>> は辞書「線対称」、<<MS29_DISTANCE>> は辞書「距離」用。
 * step に置く図には、問うている値（BQ・∠BOQ・回転角・PP″）を書かない。
 * 座標はすべてコンポーネント内で計算して置いている（回転・裏返しは式で求めた点）。
 */

type Pt = [number, number];

function arrowHead(from: Pt, to: Pt, color: string, size = 7) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const bx = to[0] - ux * size;
  const by = to[1] - uy * size;
  const px = -uy * (size * 0.55);
  const py = ux * (size * 0.55);
  return (
    <polygon
      points={`${to[0]},${to[1]} ${bx + px},${by + py} ${bx - px},${by - py}`}
      fill={color}
    />
  );
}

/** 中心 c、半径 r、角 a1→a2（度・数学の向き＝反時計回りが正、SVG では y を反転）の弧のパス。 */
function arcPath(c: Pt, r: number, a1: number, a2: number) {
  const p = (a: number): Pt => [c[0] + r * Math.cos((a * Math.PI) / 180), c[1] - r * Math.sin((a * Math.PI) / 180)];
  const [x1, y1] = p(a1);
  const [x2, y2] = p(a2);
  const large = Math.abs(a2 - a1) > 180 ? 1 : 0;
  const sweep = a2 > a1 ? 0 : 1;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} ${sweep} ${x2} ${y2}`;
}

/** 系列29 step1：△ABC を平行移動して △PQR。AP＝8 cm は問題文と同じ。BQ は「?」。 */
export function Ms29Translate() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const A: Pt = [40, 170];
  const B: Pt = [115, 192];
  const C: Pt = [78, 112];
  const v: Pt = [175, -62];
  const mv = (p: Pt): Pt => [p[0] + v[0], p[1] + v[1]];
  const P = mv(A);
  const Q = mv(B);
  const R = mv(C);
  const tri = (a: Pt, b: Pt, c: Pt) => `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]}`;
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="左下に三角形 ABC、右上に同じ形の三角形 PQR。A から P へ矢印があり、8 センチメートルと書いてある。B と Q は点線で結ばれ、長さははてなのまま"
    >
      <polygon points={tri(A, B, C)} fill="none" stroke={stroke} strokeWidth="1.6" />
      <polygon points={tri(P, Q, R)} fill={fill} stroke={accent} strokeWidth="1.8" />
      {/* A → P */}
      <line x1={A[0]} y1={A[1]} x2={P[0] - 6} y2={P[1] + 2} stroke={accent} strokeWidth="1.4" />
      {arrowHead(A, [P[0] - 4, P[1] + 1.5], accent)}
      <text x={(A[0] + P[0]) / 2 - 6} y={(A[1] + P[1]) / 2 - 8} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">8 cm</text>
      {/* B … Q */}
      <line x1={B[0]} y1={B[1]} x2={Q[0]} y2={Q[1]} stroke={muted} strokeWidth="1.3" strokeDasharray="5 4" />
      <text x={(B[0] + Q[0]) / 2 + 8} y={(B[1] + Q[1]) / 2 + 18} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      {/* ラベル */}
      <text x={A[0] - 12} y={A[1] + 4} fontSize="13" fill={stroke}>A</text>
      <text x={B[0] + 4} y={B[1] + 14} fontSize="13" fill={stroke}>B</text>
      <text x={C[0] - 4} y={C[1] - 7} fontSize="13" fill={stroke}>C</text>
      <text x={P[0] - 14} y={P[1] - 2} fontSize="13" fill={stroke}>P</text>
      <text x={Q[0] + 5} y={Q[1] + 12} fontSize="13" fill={stroke}>Q</text>
      <text x={R[0] - 4} y={R[1] - 7} fontSize="13" fill={stroke}>R</text>
      <text x={180} y={222} fontSize="11" fill={muted} textAnchor="middle">A は 8 cm 動いた。では B は？</text>
    </svg>
  );
}

/** 系列29 step3：点 O を中心に △ABC を時計回りに 70° 回転移動して △PQR。∠AOP に 70°、∠BOQ は「?」。 */
export function Ms29Rotate() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const O: Pt = [190, 150];
  // 極座標（数学の向き：反時計回りが正）で置き、時計回り 70° ＝ 角を −70°
  const pol = (r: number, a: number): Pt => [O[0] + r * Math.cos((a * Math.PI) / 180), O[1] - r * Math.sin((a * Math.PI) / 180)];
  const rA = 120, aA = 160;
  const rB = 70, aB = 150;
  const rC = 105, aC = 128;
  const A = pol(rA, aA), B = pol(rB, aB), C = pol(rC, aC);
  const P = pol(rA, aA - 70), Q = pol(rB, aB - 70), R = pol(rC, aC - 70);
  const tri = (a: Pt, b: Pt, c: Pt) => `${a[0]},${a[1]} ${b[0]},${b[1]} ${c[0]},${c[1]}`;
  const lab = (p: Pt, a: number, s: string) => {
    const q: Pt = [p[0] + 13 * Math.cos((a * Math.PI) / 180), p[1] - 13 * Math.sin((a * Math.PI) / 180)];
    return <text x={q[0]} y={q[1] + 4} fontSize="13" fill={stroke} textAnchor="middle">{s}</text>;
  };
  // 70° の文字は小さい弧（半径 22）と「?」の弧（半径 50）のあいだ、∠AOP の内側で線にかからない位置に置く
  const midA = pol(33, 120);
  const midB = pol(62, aB - 35);
  return (
    <svg
      viewBox="0 0 360 200"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 O を中心に、左の三角形 ABC を時計回りに回して、右上の三角形 PQR に重ねた図。O と A、O と P を結ぶ線のあいだの角に 70 度と書いてある。O と B、O と Q を結ぶ点線のあいだの角ははてなのまま"
    >
      <polygon points={tri(A, B, C)} fill="none" stroke={stroke} strokeWidth="1.6" />
      <polygon points={tri(P, Q, R)} fill={fill} stroke={accent} strokeWidth="1.8" />
      <line x1={O[0]} y1={O[1]} x2={A[0]} y2={A[1]} stroke={muted} strokeWidth="1.1" />
      <line x1={O[0]} y1={O[1]} x2={P[0]} y2={P[1]} stroke={muted} strokeWidth="1.1" />
      <line x1={O[0]} y1={O[1]} x2={B[0]} y2={B[1]} stroke={muted} strokeWidth="1.1" strokeDasharray="4 3" />
      <line x1={O[0]} y1={O[1]} x2={Q[0]} y2={Q[1]} stroke={muted} strokeWidth="1.1" strokeDasharray="4 3" />
      <path d={arcPath(O, 22, aA, aA - 70)} fill="none" stroke={stroke} strokeWidth="1.2" />
      <path d={arcPath(O, 50, aB, aB - 70)} fill="none" stroke={accent} strokeWidth="1.4" />
      <text x={midA[0]} y={midA[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">70°</text>
      <text x={midB[0]} y={midB[1] - 2} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <circle cx={O[0]} cy={O[1]} r="2.6" fill={stroke} />
      <text x={O[0] + 4} y={O[1] + 16} fontSize="13" fill={stroke}>O</text>
      {lab(A, aA, "A")}
      {lab(B, aB + 100, "B")}
      {lab(C, aC, "C")}
      {lab(P, aA - 70, "P")}
      {lab(Q, aB - 70 - 100, "Q")}
      {lab(R, aC - 70, "R")}
      <text x={180} y={194} fontSize="11" fill={muted} textAnchor="middle">B は A より O に近い。B が回った角は？</text>
    </svg>
  );
}

/** 系列29 step7：点 O で交わる 2 直線 ℓ・m（ℓ から m へ反時計回りに 35°）。P を ℓ、m の順に裏返す。∠POP″ は「?」。 */
export function Ms29CrossAxes() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const O: Pt = [120, 150];
  const pol = (r: number, a: number): Pt => [O[0] + r * Math.cos((a * Math.PI) / 180), O[1] - r * Math.sin((a * Math.PI) / 180)];
  const theta = 35;
  const r = 120;
  // P は ℓ と m の間（ℓ から 12°）。ℓ（0°）で裏返すと −12°、m（35°）で裏返すと 2·35 − (−12) = 82°
  const aP = 12;
  const aP1 = -aP;
  const aP2 = 2 * theta - aP1;
  const P = pol(r, aP), P1 = pol(r, aP1), P2 = pol(r, aP2);
  const l1 = pol(110, 180), l2 = pol(220, 0);
  const m1 = pol(70, 180 + theta), m2 = pol(200, theta);
  const dot = (p: Pt, c: string) => <circle cx={p[0]} cy={p[1]} r="3.2" fill={c} />;
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 O で交わる 2 本の直線 l と m。l は横、m は l から反時計回りに 35 度傾いている。l と m のあいだに点 P、l で裏返して l の下に移った点 P プライム、さらに m で裏返した点 P ツープライム。O と P、O と P ツープライムを結ぶ線のあいだの角ははてなのまま"
    >
      <line x1={l1[0]} y1={l1[1]} x2={l2[0]} y2={l2[1]} stroke={stroke} strokeWidth="1.5" />
      <line x1={m1[0]} y1={m1[1]} x2={m2[0]} y2={m2[1]} stroke={stroke} strokeWidth="1.5" />
      <text x={l2[0] + 4} y={l2[1] + 5} fontSize="14" fill={stroke} fontStyle="italic">ℓ</text>
      <text x={m2[0] + 4} y={m2[1] + 2} fontSize="14" fill={stroke} fontStyle="italic">m</text>
      <path d={arcPath(O, 30, 0, theta)} fill="none" stroke={stroke} strokeWidth="1.1" />
      <text x={pol(44, 17)[0]} y={pol(44, 17)[1] + 4} fontSize="11" fill={stroke} textAnchor="middle">35°</text>
      {/* O と各点 */}
      <line x1={O[0]} y1={O[1]} x2={P[0]} y2={P[1]} stroke={accent} strokeWidth="1.2" />
      <line x1={O[0]} y1={O[1]} x2={P1[0]} y2={P1[1]} stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <line x1={O[0]} y1={O[1]} x2={P2[0]} y2={P2[1]} stroke={accent} strokeWidth="1.2" />
      {/* 裏返しの対応（点線） */}
      <line x1={P[0]} y1={P[1]} x2={P1[0]} y2={P1[1]} stroke={muted} strokeWidth="1" strokeDasharray="2 3" />
      <line x1={P1[0]} y1={P1[1]} x2={P2[0]} y2={P2[1]} stroke={muted} strokeWidth="1" strokeDasharray="2 3" />
      <path d={arcPath(O, 62, aP, aP2)} fill="none" stroke={accent} strokeWidth="1.3" />
      <text x={pol(76, 66)[0]} y={pol(76, 66)[1] + 4} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      {dot(P, accent)}
      {dot(P1, muted)}
      {dot(P2, accent)}
      <circle cx={O[0]} cy={O[1]} r="2.6" fill={stroke} />
      <text x={O[0] - 6} y={O[1] + 17} fontSize="13" fill={stroke}>O</text>
      <text x={P[0] + 6} y={P[1] + 12} fontSize="13" fill={stroke}>P</text>
      <text x={P1[0] + 7} y={P1[1] + 4} fontSize="13" fill={stroke}>P′</text>
      <text x={P2[0] + 6} y={P2[1] - 4} fontSize="13" fill={stroke}>P″</text>
      <text x={180} y={222} fontSize="11" fill={muted} textAnchor="middle">2 回裏返すと、P は O のまわりに何度回った？</text>
    </svg>
  );
}

/** 系列29 step10：距離 6 cm の平行な ℓ・m。P は ℓ の外側 2 cm（条件図）。P′・P″ の位置は描かない。 */
export function Ms29Outside() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const u = 16; // 1 cm
  const yL = 170; // ℓ
  const yM = yL - 6 * u; // m
  const yP = yL + 2 * u; // P（ℓ の外側 2 cm）
  const xP = 120;
  const dim = (x: number, y1: number, y2: number, s: string) => (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={muted} strokeWidth="1" />
      {arrowHead([x, (y1 + y2) / 2], [x, y1], muted, 5)}
      {arrowHead([x, (y1 + y2) / 2], [x, y2], muted, 5)}
      <text x={x - 6} y={(y1 + y2) / 2 + 4} fontSize="12" fill={stroke} textAnchor="end">{s}</text>
    </g>
  );
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="横に平行な 2 本の直線。上が m、下が l で、あいだは 6 センチメートル。点 P は l の下、つまり m と反対の側に、l から 2 センチメートルのところにある"
    >
      <line x1={30} y1={yM} x2={330} y2={yM} stroke={stroke} strokeWidth="1.5" />
      <line x1={30} y1={yL} x2={330} y2={yL} stroke={stroke} strokeWidth="1.5" />
      <text x={334} y={yM + 5} fontSize="14" fill={stroke} fontStyle="italic">m</text>
      <text x={334} y={yL + 5} fontSize="14" fill={stroke} fontStyle="italic">ℓ</text>
      {dim(70, yM, yL, "6 cm")}
      {dim(xP - 30, yL, yP, "2 cm")}
      <line x1={xP} y1={yL} x2={xP} y2={yP} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx={xP} cy={yP} r="3.4" fill={accent} />
      <text x={xP + 8} y={yP + 5} fontSize="13" fill={stroke}>P</text>
      <text x={230} y={yM - 30} fontSize="12" fill={muted} textAnchor="middle">P″ はどこ？</text>
      <text x={180} y={242} fontSize="11" fill={muted} textAnchor="middle">ℓ で裏返し、次に m で裏返す。P は ℓ・m の間にない</text>
    </svg>
  );
}

/** 系列29 derivation：平行な軸 ℓ・m（距離 a＋b）の間の点 P を、ℓ、m の順に裏返す。PP″＝2a＋2b を文字で。 */
export function Ms29TwoMirrors() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const u = 13;
  const a = 2;
  const b = 3;
  const yL = 190;
  const yM = yL - (a + b) * u;
  const yP = yL - a * u;
  const yP1 = yL + a * u;
  const yP2 = yM - (2 * a + b) * u;
  const x = 200;
  const brace = (xx: number, y1: number, y2: number, s: string, c: string) => (
    <g>
      <line x1={xx} y1={y1} x2={xx} y2={y2} stroke={c} strokeWidth="1.2" />
      <line x1={xx - 4} y1={y1} x2={xx + 4} y2={y1} stroke={c} strokeWidth="1.2" />
      <line x1={xx - 4} y1={y2} x2={xx + 4} y2={y2} stroke={c} strokeWidth="1.2" />
      <text x={xx + 8} y={(y1 + y2) / 2 + 4} fontSize="12" fill={c} fontStyle="italic">{s}</text>
    </g>
  );
  return (
    <svg
      viewBox="0 0 360 260"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="横に平行な 2 本の直線 l と m。P は l から a、m から b のところにある。l で裏返した P プライムは l の下 a のところ。P プライムから m までは 2a たす b で、m で裏返した P ツープライムは m の上 2a たす b のところ。P から P ツープライムまでは 2a たす 2b"
    >
      <line x1={40} y1={yM} x2={320} y2={yM} stroke={stroke} strokeWidth="1.5" />
      <line x1={40} y1={yL} x2={320} y2={yL} stroke={stroke} strokeWidth="1.5" />
      <text x={324} y={yM + 5} fontSize="14" fill={stroke} fontStyle="italic">m</text>
      <text x={324} y={yL + 5} fontSize="14" fill={stroke} fontStyle="italic">ℓ</text>
      <line x1={x} y1={yP2} x2={x} y2={yP1} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      {[yP, yP1, yP2].map((y, i) => (
        <circle key={i} cx={x} cy={y} r="3.2" fill={i === 1 ? muted : accent} />
      ))}
      <text x={x - 10} y={yP + 4} fontSize="13" fill={stroke} textAnchor="end">P</text>
      <text x={x - 10} y={yP1 + 4} fontSize="13" fill={stroke} textAnchor="end">P′</text>
      <text x={x - 10} y={yP2 + 4} fontSize="13" fill={stroke} textAnchor="end">P″</text>
      {brace(x + 14, yP, yL, "a", stroke)}
      {brace(x + 14, yL, yP1, "a", stroke)}
      {brace(x + 14, yM, yP, "b", stroke)}
      {brace(x + 54, yP2, yM, "2a + b", stroke)}
      {brace(110, yP2, yP, "PP″", accent)}
      <text x={180} y={252} fontSize="11" fill={muted} textAnchor="middle">PP″ ＝ b ＋（2a ＋ b）。a と b の分け方は残る？</text>
    </svg>
  );
}

/** 辞書「回転移動」：点 O を中心に、点 A を反時計回りに 120° 回して A′。OA＝OA′。 */
export function Ms29Turn() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const O: Pt = [180, 120];
  const pol = (r: number, a: number): Pt => [O[0] + r * Math.cos((a * Math.PI) / 180), O[1] - r * Math.sin((a * Math.PI) / 180)];
  const A = pol(90, -20);
  const A1 = pol(90, 100);
  const m = pol(30, 40);
  return (
    <svg
      viewBox="0 0 360 200"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 O を中心に、点 A を反時計回りに 120 度回して A プライムに移した図。O から A と O から A プライムまでの長さは等しい"
    >
      <path d={arcPath(O, 90, -20, 100)} fill="none" stroke={muted} strokeWidth="1" strokeDasharray="4 4" />
      <line x1={O[0]} y1={O[1]} x2={A[0]} y2={A[1]} stroke={stroke} strokeWidth="1.4" />
      <line x1={O[0]} y1={O[1]} x2={A1[0]} y2={A1[1]} stroke={accent} strokeWidth="1.6" />
      <path d={arcPath(O, 22, -20, 100)} fill="none" stroke={accent} strokeWidth="1.3" />
      <text x={m[0] + 6} y={m[1] - 2} fontSize="12" fill={accent}>120°</text>
      <circle cx={O[0]} cy={O[1]} r="2.6" fill={stroke} />
      <circle cx={A[0]} cy={A[1]} r="3" fill={stroke} />
      <circle cx={A1[0]} cy={A1[1]} r="3" fill={accent} />
      <text x={O[0] - 16} y={O[1] + 14} fontSize="13" fill={stroke}>O</text>
      <text x={A[0] + 6} y={A[1] + 10} fontSize="13" fill={stroke}>A</text>
      <text x={A1[0] - 20} y={A1[1] - 2} fontSize="13" fill={stroke}>A′</text>
      <text x={180} y={194} fontSize="11" fill={muted} textAnchor="middle">OA ＝ OA′、回した角は 120°</text>
    </svg>
  );
}

/** 辞書「線対称」：対称の軸 ℓ と、対応する 2 点 A・A′。AA′ は ℓ で垂直に 2 等分される（A と ℓ の距離 2.5 cm）。 */
export function Ms29Fold() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const xl = 180;
  const u = 24; // 1 cm
  const L: Pt[] = [[xl, 30], [xl - 2.5 * u, 80], [xl - 1.5 * u, 160], [xl, 180]];
  const R: Pt[] = L.map(([x, y]) => [2 * xl - x, y]);
  const poly = [...L, ...R.slice(1, 3).reverse()].map((p) => p.join(",")).join(" ");
  const A = L[1];
  const A1 = R[1];
  return (
    <svg
      viewBox="0 0 360 210"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="縦の直線 l を対称の軸とする線対称な六角形。左の頂点 A と右の頂点 A プライムを結ぶ線分は l と垂直に交わり、交わる点の左右はどちらも 2.5 センチメートル"
    >
      <polygon points={poly} fill={fill} stroke={stroke} strokeWidth="1.5" />
      <line x1={xl} y1={14} x2={xl} y2={196} stroke={accent} strokeWidth="1.5" strokeDasharray="6 4" />
      <text x={xl + 6} y={20} fontSize="14" fill={accent} fontStyle="italic">ℓ</text>
      <line x1={A[0]} y1={A[1]} x2={A1[0]} y2={A1[1]} stroke={stroke} strokeWidth="1.2" />
      <polyline points={`${xl + 9},${A[1]} ${xl + 9},${A[1] + 9} ${xl},${A[1] + 9}`} fill="none" stroke={stroke} strokeWidth="1" />
      <text x={(A[0] + xl) / 2} y={A[1] + 17} fontSize="11" fill={stroke} textAnchor="middle">2.5 cm</text>
      <text x={(A1[0] + xl) / 2 + 4} y={A[1] + 17} fontSize="11" fill={stroke} textAnchor="middle">2.5 cm</text>
      <text x={A[0] - 14} y={A[1] + 4} fontSize="13" fill={stroke}>A</text>
      <text x={A1[0] + 5} y={A1[1] + 4} fontSize="13" fill={stroke}>A′</text>
      <text x={180} y={206} fontSize="11" fill={muted} textAnchor="middle">軸は AA′ を垂直に 2 等分する</text>
    </svg>
  );
}

/** 辞書「距離」：点 P と直線 ℓ。垂線 PH が最も短い（斜めの線と比べる）。 */
export function Ms29Distance() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const yl = 150;
  const P: Pt = [150, 50];
  const H: Pt = [150, yl];
  const S1: Pt = [260, yl];
  const S2: Pt = [70, yl];
  return (
    <svg
      viewBox="0 0 360 190"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="横の直線 l と、その上にある点 P。P から l に垂直に下ろした線分 PH と、P から l へ斜めに引いた線分が 2 本ある。垂直な PH がいちばん短い"
    >
      <line x1={30} y1={yl} x2={330} y2={yl} stroke={stroke} strokeWidth="1.5" />
      <text x={334} y={yl + 5} fontSize="14" fill={stroke} fontStyle="italic">ℓ</text>
      <line x1={P[0]} y1={P[1]} x2={S1[0]} y2={S1[1]} stroke={muted} strokeWidth="1.1" strokeDasharray="4 3" />
      <line x1={P[0]} y1={P[1]} x2={S2[0]} y2={S2[1]} stroke={muted} strokeWidth="1.1" strokeDasharray="4 3" />
      <line x1={P[0]} y1={P[1]} x2={H[0]} y2={H[1]} stroke={accent} strokeWidth="2" />
      <polyline points={`${H[0] + 10},${yl} ${H[0] + 10},${yl - 10} ${H[0]},${yl - 10}`} fill="none" stroke={stroke} strokeWidth="1" />
      <circle cx={P[0]} cy={P[1]} r="3.2" fill={accent} />
      <text x={P[0] - 4} y={P[1] - 8} fontSize="13" fill={stroke}>P</text>
      <text x={H[0] - 4} y={yl + 17} fontSize="13" fill={stroke}>H</text>
      <text x={180} y={184} fontSize="11" fill={muted} textAnchor="middle">P と ℓ の距離＝垂線 PH の長さ（いちばん短い）</text>
    </svg>
  );
}
