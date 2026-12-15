/**
 * 中学幾何 系列38「平行線と面積（等積変形）」の図（背骨 docs/middle_geo_taikei1_design.md 系列38）。
 * マーカー：<<MS38_SLIDE>>（step1）・<<MS38_TRAPEZOID>>（step4）・<<MS38_QUAD>>（step7）・
 *           <<MS38_QUAD_TWO>>（step9）・<<MS38_INNER>>（step10）。derivation でも同じ図を使う。
 * <<MS38_BASE_HEIGHT>> は辞書「三角形の面積」用（step には置かない。値は 底辺 7・高さ 4 で、系列の答えと重ならない）。
 * 座標は scratchpad/geo/check38.py で検算した点（cm 単位）を、1 cm を一定の画素に写して置く。
 * 縦と横で倍率を変えた図（台形）は、平行と面積の比が保たれるので条件はくずれない。
 * step に置く図には、問うている値を書かない（「?」のまま）。
 */

const stroke = "var(--foreground)";
const accent = "var(--accent)";
const muted = "var(--muted)";
const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
const fill2 = "color-mix(in oklch, var(--muted) 22%, transparent)";

/** 点の名前（小さな黒丸＋文字）。 */
const Pt = ({ x, y, label, dx = 0, dy = -8 }: { x: number; y: number; label: string; dx?: number; dy?: number }) => (
  <g>
    <circle cx={x} cy={y} r="2.6" fill={stroke} />
    <text x={x + dx} y={y + dy} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">
      {label}
    </text>
  </g>
);

/** 平行の印（小さな矢じり）。(x, y) に、向き deg（画面の向き・右が 0°・時計回り）で置く。 */
const ParallelMark = ({ x, y, deg }: { x: number; y: number; deg: number }) => (
  <polyline
    points={`${x - 5},${y - 5} ${x + 1},${y} ${x - 5},${y + 5}`}
    fill="none"
    stroke={accent}
    strokeWidth="1.4"
    transform={`rotate(${deg} ${x} ${y})`}
  />
);

/** 系列38 step1：平行な ℓ と m。AB は m 上、P・Q は ℓ 上。△PAB は 18 cm²、△QAB は「?」。 */
export function Ms38Slide() {
  const A = { x: 90, y: 170 };
  const B = { x: 220, y: 170 };
  const P = { x: 120, y: 60 };
  const Q = { x: 300, y: 60 };
  return (
    <svg
      viewBox="0 0 380 240"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="平行な 2 本の直線 エル と エム。下の直線 エム の上に線分 A B、上の直線 エル の上に点 P と点 Q がある。三角形 P A B には 18 平方センチメートルと書いてあり、三角形 Q A B の面積ははてなのまま"
    >
      {/* ℓ と m */}
      <line x1={20} y1={P.y} x2={360} y2={P.y} stroke={stroke} strokeWidth="1.2" />
      <line x1={20} y1={A.y} x2={360} y2={A.y} stroke={stroke} strokeWidth="1.2" />
      <ParallelMark x={340} y={P.y} deg={0} />
      <ParallelMark x={340} y={A.y} deg={0} />
      <text x={362} y={P.y - 6} fontSize="13" fill={stroke} fontStyle="italic" textAnchor="end">ℓ</text>
      <text x={362} y={A.y - 6} fontSize="13" fill={stroke} fontStyle="italic" textAnchor="end">m</text>
      {/* △PAB（塗り）と △QAB（破線） */}
      <polygon points={`${P.x},${P.y} ${A.x},${A.y} ${B.x},${B.y}`} fill={fill} stroke={accent} strokeWidth="1.8" />
      <polygon
        points={`${Q.x},${Q.y} ${A.x},${A.y} ${B.x},${B.y}`}
        fill="none"
        stroke={accent}
        strokeWidth="1.6"
        strokeDasharray="6 4"
      />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={stroke} strokeWidth="2.4" />
      <text x={140} y={140} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">18 cm²</text>
      <text x={222} y={130} fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      {/* P → Q の矢印 */}
      <line x1={P.x + 10} y1={P.y - 16} x2={Q.x - 12} y2={Q.y - 16} stroke={muted} strokeWidth="1.2" />
      <polygon points={`${Q.x - 10},${Q.y - 16} ${Q.x - 18},${Q.y - 20} ${Q.x - 18},${Q.y - 12}`} fill={muted} />
      <Pt x={P.x} y={P.y} label="P" dx={-10} dy={-6} />
      <Pt x={Q.x} y={Q.y} label="Q" dx={10} dy={-6} />
      <Pt x={A.x} y={A.y} label="A" dy={18} />
      <Pt x={B.x} y={B.y} label="B" dy={18} />
      <text x={190} y={228} fontSize="11" fill={muted} textAnchor="middle">
        P を ℓ の上で Q へすべらせると、何が変わって、何が変わらない？
      </text>
    </svg>
  );
}

/** 系列38 step4：台形 ABCD（AD∥BC）と対角線の交点 O。点は B(0,0) C(15,0) A(2,4) D(12,4)、O(7.2, 2.4)。 */
export function Ms38Trapezoid() {
  const sx = 18;
  const sy = 28;
  const X = (x: number) => 40 + sx * x;
  const Y = (y: number) => 190 - sy * y;
  const A = { x: X(2), y: Y(4) };
  const B = { x: X(0), y: Y(0) };
  const C = { x: X(15), y: Y(0) };
  const D = { x: X(12), y: Y(4) };
  const O = { x: X(7.2), y: Y(2.4) };
  return (
    <svg
      viewBox="0 0 350 245"
      className="w-full h-auto"
      style={{ maxWidth: 350 }}
      role="img"
      aria-label="上の辺 A D と下の辺 B C が平行な台形。対角線 A C と B D が点 O で交わる。三角形 A B C は 30 平方センチメートル、三角形 O B C には 18 平方センチメートルと書いてある。三角形 D O C の面積ははてなのまま"
    >
      <polygon points={`${O.x},${O.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={fill2} />
      <polygon points={`${D.x},${D.y} ${O.x},${O.y} ${C.x},${C.y}`} fill={fill} />
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
      />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={stroke} strokeWidth="1.2" />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={stroke} strokeWidth="1.2" />
      <ParallelMark x={(A.x + D.x) / 2} y={A.y} deg={0} />
      <ParallelMark x={(B.x + C.x) / 2 + 40} y={B.y} deg={0} />
      <text x={173} y={176} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">18 cm²</text>
      <text x={248} y={134} fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <Pt x={A.x} y={A.y} label="A" dx={-4} dy={-8} />
      <Pt x={D.x} y={D.y} label="D" dx={4} dy={-8} />
      <Pt x={B.x} y={B.y} label="B" dx={-6} dy={16} />
      <Pt x={C.x} y={C.y} label="C" dx={6} dy={16} />
      <Pt x={O.x} y={O.y} label="O" dx={0} dy={-9} />
      <text x={175} y={30} fontSize="12" fill={stroke} textAnchor="middle">△ABC ＝ 30 cm²</text>
      <text x={175} y={232} fontSize="11" fill={muted} textAnchor="middle">
        △DOC だけを見ても測れない。どの三角形と比べる？
      </text>
    </svg>
  );
}

/** 系列38 step7：四角形 ABCD と、D を通り AC に平行な直線が BC の延長と交わる点 E。
 *  点は A(2,6) B(0,0) C(8,0) D(7,5) E(12,0)（D と E はともに x+y=12 の上＝AC に平行）。 */
export function Ms38Quad() {
  const u = 22;
  const X = (x: number) => 40 + u * x;
  const Y = (y: number) => 200 - u * y;
  const A = { x: X(2), y: Y(6) };
  const B = { x: X(0), y: Y(0) };
  const C = { x: X(8), y: Y(0) };
  const D = { x: X(7), y: Y(5) };
  const E = { x: X(12), y: Y(0) };
  const H = { x: X(2), y: Y(0) };
  return (
    <svg
      viewBox="0 0 350 260"
      className="w-full h-auto"
      style={{ maxWidth: 350 }}
      role="img"
      aria-label="四角形 A B C D。対角線 A C に平行で点 D を通る直線が、辺 B C を C の先へ延ばした直線と点 E で交わる。B C は 8 センチメートル、C E は 4 センチメートル、A から直線 B C までの距離は 6 センチメートル。四角形 A B C D の面積ははてなのまま"
    >
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
      />
      <line x1={C.x} y1={C.y} x2={E.x + 16} y2={E.y} stroke={stroke} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={muted} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={D.x - 22} y1={D.y - 22} x2={E.x} y2={E.y} stroke={accent} strokeWidth="1.4" strokeDasharray="5 4" />
      <ParallelMark x={(A.x + C.x) / 2} y={(A.y + C.y) / 2} deg={45} />
      <ParallelMark x={(D.x + E.x) / 2} y={(D.y + E.y) / 2} deg={45} />
      {/* 高さ */}
      <line x1={A.x} y1={A.y} x2={H.x} y2={H.y} stroke={muted} strokeWidth="1" strokeDasharray="2 3" />
      <polyline points={`${H.x},${H.y - 8} ${H.x + 8},${H.y - 8} ${H.x + 8},${H.y}`} fill="none" stroke={muted} strokeWidth="1" />
      <text x={A.x + 5} y={(A.y + H.y) / 2} fontSize="11" fill={muted} textAnchor="start">6 cm</text>
      <text x={(B.x + C.x) / 2} y={B.y + 30} fontSize="11" fill={muted} textAnchor="middle">8 cm</text>
      <text x={(C.x + E.x) / 2} y={B.y + 30} fontSize="11" fill={muted} textAnchor="middle">4 cm</text>
      <text x={140} y={150} fontSize="16" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <Pt x={A.x} y={A.y} label="A" dx={-4} dy={-8} />
      <Pt x={B.x} y={B.y} label="B" dx={-8} dy={16} />
      <Pt x={C.x} y={C.y} label="C" dx={0} dy={17} />
      <Pt x={D.x} y={D.y} label="D" dx={6} dy={-8} />
      <Pt x={E.x} y={E.y} label="E" dx={0} dy={17} />
      <text x={175} y={250} fontSize="11" fill={muted} textAnchor="middle">
        四角形 ABCD と面積の等しい三角形は、どこにある？
      </text>
    </svg>
  );
}

/** 系列38 step9：別の四角形 ABCD。点は A(2,8) B(0,0) C(10,0) D(9,6) E(15,0)（D と E はともに x+y=15 の上）。
 *  与えるのは BC 10・高さ 8・△ACD 20 cm²。CE は書かず、BE を「?」にする。 */
export function Ms38QuadTwo() {
  const u = 18;
  const X = (x: number) => 40 + u * x;
  const Y = (y: number) => 196 - u * y;
  const A = { x: X(2), y: Y(8) };
  const B = { x: X(0), y: Y(0) };
  const C = { x: X(10), y: Y(0) };
  const D = { x: X(9), y: Y(6) };
  const E = { x: X(15), y: Y(0) };
  const H = { x: X(2), y: Y(0) };
  return (
    <svg
      viewBox="0 0 350 260"
      className="w-full h-auto"
      style={{ maxWidth: 350 }}
      role="img"
      aria-label="四角形 A B C D。三角形 A C D に 20 平方センチメートルと書いてある。B C は 10 センチメートル、A から直線 B C までの距離は 8 センチメートル。点 D を通り A C に平行な直線が、B C を C の先へ延ばした直線と点 E で交わる。B から E までの長さははてなのまま"
    >
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={fill2} stroke={stroke} strokeWidth="1.6" />
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={C.x} y1={C.y} x2={E.x + 14} y2={E.y} stroke={stroke} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={D.x - 18} y1={D.y - 18} x2={E.x} y2={E.y} stroke={accent} strokeWidth="1.4" strokeDasharray="5 4" />
      <ParallelMark x={(A.x + C.x) / 2} y={(A.y + C.y) / 2} deg={45} />
      <ParallelMark x={(D.x + E.x) / 2} y={(D.y + E.y) / 2} deg={45} />
      <line x1={A.x} y1={A.y} x2={H.x} y2={H.y} stroke={muted} strokeWidth="1" strokeDasharray="2 3" />
      <polyline points={`${H.x},${H.y - 8} ${H.x + 8},${H.y - 8} ${H.x + 8},${H.y}`} fill="none" stroke={muted} strokeWidth="1" />
      <text x={A.x + 5} y={(A.y + H.y) / 2} fontSize="11" fill={muted} textAnchor="start">8 cm</text>
      <text x={(B.x + C.x) / 2} y={B.y + 15} fontSize="11" fill={muted} textAnchor="middle">10 cm</text>
      <text x={170} y={110} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">20 cm²</text>
      {/* BE の「?」 */}
      <line x1={B.x} y1={B.y + 34} x2={E.x} y2={E.y + 34} stroke={accent} strokeWidth="1.2" />
      <line x1={B.x} y1={B.y + 28} x2={B.x} y2={B.y + 40} stroke={accent} strokeWidth="1.2" />
      <line x1={E.x} y1={E.y + 28} x2={E.x} y2={E.y + 40} stroke={accent} strokeWidth="1.2" />
      <text x={(B.x + E.x) / 2} y={B.y + 52} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">? cm</text>
      <Pt x={A.x} y={A.y} label="A" dx={-4} dy={-8} />
      <Pt x={B.x} y={B.y} label="B" dx={-8} dy={14} />
      <Pt x={C.x} y={C.y} label="C" dx={0} dy={15} />
      <Pt x={D.x} y={D.y} label="D" dx={8} dy={-6} />
      <Pt x={E.x} y={E.y} label="E" dx={0} dy={15} />
    </svg>
  );
}

/** 系列38 step10：面積 56 cm² の平行四辺形 ABCD の内部の点 P。点は A(3,7) B(0,0) C(8,0) D(11,7) P(5,3)。 */
export function Ms38Inner() {
  const u = 22;
  const X = (x: number) => 40 + u * x;
  const Y = (y: number) => 196 - u * y;
  const A = { x: X(3), y: Y(7) };
  const B = { x: X(0), y: Y(0) };
  const C = { x: X(8), y: Y(0) };
  const D = { x: X(11), y: Y(7) };
  const P = { x: X(5), y: Y(3) };
  return (
    <svg
      viewBox="0 0 360 262"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="面積 56 平方センチメートルの平行四辺形 A B C D の内部に点 P がある。三角形 P A B と三角形 P C D に色がついていて、2 つの面積の和ははてなのまま"
    >
      <polygon points={`${P.x},${P.y} ${A.x},${A.y} ${B.x},${B.y}`} fill={fill} />
      <polygon points={`${P.x},${P.y} ${C.x},${C.y} ${D.x},${D.y}`} fill={fill} />
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="none"
        stroke={stroke}
        strokeWidth="1.8"
      />
      {[A, B, C, D].map((V, i) => (
        <line key={i} x1={P.x} y1={P.y} x2={V.x} y2={V.y} stroke={accent} strokeWidth="1.2" />
      ))}
      <text x={X(2.6)} y={Y(3.4)} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={X(8.3)} y={Y(3.4)} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <Pt x={A.x} y={A.y} label="A" dx={-6} dy={-7} />
      <Pt x={B.x} y={B.y} label="B" dx={-8} dy={14} />
      <Pt x={C.x} y={C.y} label="C" dx={6} dy={15} />
      <Pt x={D.x} y={D.y} label="D" dx={6} dy={-7} />
      <Pt x={P.x} y={P.y} label="P" dx={0} dy={-9} />
      <text x={180} y={232} fontSize="12" fill={stroke} textAnchor="middle">平行四辺形 ABCD ＝ 56 cm²</text>
      <text x={180} y={252} fontSize="11" fill={muted} textAnchor="middle">
        P を動かすと、2 つの三角形の面積の和は変わる？
      </text>
    </svg>
  );
}

/** 辞書「三角形の面積」：底辺 7 cm・高さ 4 cm の三角形を 2 つ（右は高さが三角形の外に出る）。 */
export function Ms38BaseHeight() {
  const u = 20;
  const L = (x: number, y: number) => ({ x: 20 + u * x, y: 170 - u * y });
  const R = (x: number, y: number) => ({ x: 190 + u * x, y: 170 - u * y });
  const lb = L(0, 0), lc = L(7, 0), la = L(2, 4), lh = L(2, 0);
  const rb = R(0, 0), rc = R(7, 0), ra = R(8.5, 4), rh = R(8.5, 0);
  return (
    <svg
      viewBox="0 70 400 150"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="底辺 7 センチメートル、高さ 4 センチメートルの三角形が 2 つ。左は頂点の真下が底辺の上にある。右は頂点が底辺の外側に出ていて、高さは底辺を延ばした直線までの垂線になる。どちらも面積は 14 平方センチメートル"
    >
      <polygon points={`${la.x},${la.y} ${lb.x},${lb.y} ${lc.x},${lc.y}`} fill={fill} stroke={accent} strokeWidth="1.6" />
      <line x1={la.x} y1={la.y} x2={lh.x} y2={lh.y} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <polyline points={`${lh.x},${lh.y - 7} ${lh.x + 7},${lh.y - 7} ${lh.x + 7},${lh.y}`} fill="none" stroke={muted} strokeWidth="1" />
      <text x={la.x + 5} y={(la.y + lh.y) / 2 + 10} fontSize="11" fill={muted} textAnchor="start">4 cm</text>
      <text x={(lb.x + lc.x) / 2} y={lb.y + 16} fontSize="11" fill={muted} textAnchor="middle">7 cm</text>
      <polygon points={`${ra.x},${ra.y} ${rb.x},${rb.y} ${rc.x},${rc.y}`} fill={fill} stroke={accent} strokeWidth="1.6" />
      <line x1={rc.x} y1={rc.y} x2={rh.x + 10} y2={rh.y} stroke={stroke} strokeWidth="1" strokeDasharray="4 3" />
      <line x1={ra.x} y1={ra.y} x2={rh.x} y2={rh.y} stroke={muted} strokeWidth="1" strokeDasharray="3 3" />
      <polyline points={`${rh.x},${rh.y - 7} ${rh.x - 7},${rh.y - 7} ${rh.x - 7},${rh.y}`} fill="none" stroke={muted} strokeWidth="1" />
      <text x={ra.x + 5} y={(ra.y + rh.y) / 2} fontSize="11" fill={muted} textAnchor="start">4 cm</text>
      <text x={(rb.x + rc.x) / 2} y={rb.y + 16} fontSize="11" fill={muted} textAnchor="middle">7 cm</text>
      <text x={200} y={208} fontSize="11" fill={muted} textAnchor="middle">
        どちらも 7 × 4 ÷ 2 ＝ 14 cm²。高さは、頂点から底辺の直線までの距離
      </text>
    </svg>
  );
}
