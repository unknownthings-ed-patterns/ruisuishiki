/**
 * 中学幾何 系列34「平行線と角・多角形の角」の図（背骨 docs/middle_geo_taikei1_design.md 系列34）。
 * マーカー：<<MS34_CROSS>>（step1）・<<MS34_PARALLEL>>（step2）・<<MS34_ZIGZAG>>（step3）・
 *           <<MS34_TRIANGLE>>（step5）・<<MS34_WALK>>（step8）・<<MS34_HEX_SQUARE>>（step9）。
 * <<MS34_PROOF>>・<<MS34_SPLIT>> は derivation 用（<<MS34_PROOF>> は辞書「内角」「外角」でも使う）。
 * <<MS34_ANGLES8>> は辞書「対頂角」「同位角」「錯角」と derivation 用（数値なし・文字だけ）。
 * 座標は角度から計算して置く（SVG は y 下向きなので、数学の角 θ は (cos θ, −sin θ) へ）。
 * step に置く図には、問うている値を書かない（「?」「x」のまま）。
 */

const rad = (d: number) => (d * Math.PI) / 180;
/** 中心 (cx, cy) から、数学の向き deg（反時計回り・右が 0°）に r 進んだ点。 */
const pt = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  cx + r * Math.cos(rad(deg)),
  cy - r * Math.sin(rad(deg)),
];
/** 中心 (cx, cy)・半径 r で、数学の向き a1 から a2 へ反時計回りに描く弧（a2 > a1）。 */
const arc = (cx: number, cy: number, r: number, a1: number, a2: number) => {
  const [x1, y1] = pt(cx, cy, r, a1);
  const [x2, y2] = pt(cx, cy, r, a2);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2}`;
};
/** 平行の印（小さな矢じり）を (x, y) に置く。 */
const ParallelMark = ({ x, y, color }: { x: number; y: number; color: string }) => (
  <polyline points={`${x - 5},${y - 5} ${x + 1},${y} ${x - 5},${y + 5}`} fill="none" stroke={color} strokeWidth="1.4" />
);

/** 系列34 step1：2 直線が点 O で交わる。1 つの角 63°、その向かい合う角は「?」。 */
export function Ms34Cross() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const O: [number, number] = [180, 108];
  const t1 = 15;
  const t2 = 78; // t2 − t1 = 63
  const L = 150;
  const [a1x, a1y] = pt(O[0], O[1], L, t1);
  const [b1x, b1y] = pt(O[0], O[1], L, t1 + 180);
  const [a2x, a2y] = pt(O[0], O[1], 100, t2);
  const [b2x, b2y] = pt(O[0], O[1], 84, t2 + 180);
  const [l1x, l1y] = pt(O[0], O[1], 48, (t1 + t2) / 2);
  const [l2x, l2y] = pt(O[0], O[1], 48, (t1 + t2) / 2 + 180);
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="2 本の直線が点 O で交わり、角が 4 つできている。右上の角に 63 度と書いてある。それと向かい合う左下の角は、はてなのまま"
    >
      <line x1={a1x} y1={a1y} x2={b1x} y2={b1y} stroke={stroke} strokeWidth="1.6" />
      <line x1={a2x} y1={a2y} x2={b2x} y2={b2y} stroke={stroke} strokeWidth="1.6" />
      <path d={arc(O[0], O[1], 26, t1, t2)} fill="none" stroke={stroke} strokeWidth="1.3" />
      <path d={arc(O[0], O[1], 26, t1 + 180, t2 + 180)} fill="none" stroke={accent} strokeWidth="1.8" />
      <circle cx={O[0]} cy={O[1]} r="2.5" fill={stroke} />
      <text x={O[0] - 6} y={O[1] - 10} fontSize="13" fill={stroke} textAnchor="end">O</text>
      <text x={l1x} y={l1y + 5} fontSize="14" fill={stroke} textAnchor="middle" fontWeight="700">63°</text>
      <text x={l2x} y={l2y + 5} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={180} y={222} fontSize="11" fill={muted} textAnchor="middle">63° の角と向かい合う角 ? は、何度？</text>
    </svg>
  );
}

/** 系列34 step2：ℓ∥m に直線 n が交わる。ℓ 上の点 P の右上の角 72°。m 上の点 Q の左上の角が x。 */
export function Ms34Parallel() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const yl = 62;
  const ym = 162;
  const th = 72;
  const P: [number, number] = [200, yl];
  const Q: [number, number] = [P[0] - (ym - yl) / Math.tan(rad(th)), ym];
  const [n1x, n1y] = pt(P[0], P[1], 50, th);
  const [n2x, n2y] = pt(Q[0], Q[1], 30, th + 180);
  const [lpx, lpy] = pt(P[0], P[1], 40, th / 2);
  const [lqx, lqy] = pt(Q[0], Q[1], 38, (th + 180) / 2);
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="平行な 2 直線 エル と エム に、直線 エヌ が交わっている。エル との交点 P の右上の角が 72 度。エム との交点 Q の左上の角が x で、値は書いていない"
    >
      <line x1={30} y1={yl} x2={330} y2={yl} stroke={stroke} strokeWidth="1.6" />
      <line x1={30} y1={ym} x2={330} y2={ym} stroke={stroke} strokeWidth="1.6" />
      <ParallelMark x={300} y={yl} color={stroke} />
      <ParallelMark x={300} y={ym} color={stroke} />
      <text x={20} y={yl + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">ℓ</text>
      <text x={20} y={ym + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">m</text>
      <line x1={n1x} y1={n1y} x2={n2x} y2={n2y} stroke={stroke} strokeWidth="1.6" />
      <text x={n1x + 8} y={n1y + 4} fontSize="14" fill={stroke} fontStyle="italic">n</text>
      <path d={arc(P[0], P[1], 22, 0, th)} fill="none" stroke={stroke} strokeWidth="1.3" />
      <path d={arc(Q[0], Q[1], 22, th, 180)} fill="none" stroke={accent} strokeWidth="1.8" />
      <text x={P[0] + 3} y={P[1] + 17} fontSize="12" fill={stroke}>P</text>
      <text x={Q[0] + 6} y={Q[1] + 17} fontSize="12" fill={stroke}>Q</text>
      <text x={lpx + 4} y={lpy + 4} fontSize="13" fill={stroke} fontWeight="700">72°</text>
      <text x={lqx - 4} y={lqy + 4} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700" fontStyle="italic">x</text>
      <text x={180} y={215} fontSize="11" fill={muted} textAnchor="middle">ℓ∥m。P の 72° から、Q の x は決まる？</text>
    </svg>
  );
}

/** 系列34 step3：ℓ∥m の間の折れ線 A–C–B。A での角 34°、B での角 41°、折れ目 C の角が x。 */
export function Ms34Zigzag() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const yl = 40;
  const ym = 190;
  const aA = 34;
  const aB = 41;
  const A: [number, number] = [80, yl];
  const B: [number, number] = [80, ym];
  // A から −34° 方向、B から +41° 方向に進んで出会う点 C（横の進みが等しい）
  const ratio = Math.cos(rad(aB)) / Math.cos(rad(aA));
  const s = (ym - yl) / (ratio * Math.sin(rad(aA)) + Math.sin(rad(aB)));
  const t = s * ratio;
  const C: [number, number] = [A[0] + t * Math.cos(rad(aA)), A[1] + t * Math.sin(rad(aA))];
  const [lax, lay] = pt(A[0], A[1], 46, -aA / 2);
  const [lbx, lby] = pt(B[0], B[1], 44, aB / 2);
  const [lcx, lcy] = pt(C[0], C[1], 32, 180 + (aA - aB) / 2);
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="平行な 2 直線 エル と エム。エル 上の点 A から右下へ、エム 上の点 B から右上へ線分がのびて、点 C で折れ線になっている。A で エル とつくる角が 34 度、B で エム とつくる角が 41 度。折れ目 C の角が x で、値は書いていない"
    >
      <line x1={30} y1={yl} x2={330} y2={yl} stroke={stroke} strokeWidth="1.6" />
      <line x1={30} y1={ym} x2={330} y2={ym} stroke={stroke} strokeWidth="1.6" />
      <ParallelMark x={305} y={yl} color={stroke} />
      <ParallelMark x={305} y={ym} color={stroke} />
      <text x={20} y={yl + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">ℓ</text>
      <text x={20} y={ym + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">m</text>
      <polyline points={`${A[0]},${A[1]} ${C[0]},${C[1]} ${B[0]},${B[1]}`} fill="none" stroke={accent} strokeWidth="2" />
      <path d={arc(A[0], A[1], 30, -aA, 0)} fill="none" stroke={stroke} strokeWidth="1.3" />
      <path d={arc(B[0], B[1], 30, 0, aB)} fill="none" stroke={stroke} strokeWidth="1.3" />
      <path d={arc(C[0], C[1], 20, 180 - aA, 180 + aB)} fill="none" stroke={accent} strokeWidth="1.8" />
      <text x={A[0] - 4} y={A[1] - 8} fontSize="12" fill={stroke} textAnchor="middle">A</text>
      <text x={B[0] - 4} y={B[1] + 17} fontSize="12" fill={stroke} textAnchor="middle">B</text>
      <text x={C[0] + 10} y={C[1] + 5} fontSize="12" fill={stroke}>C</text>
      <text x={lax + 6} y={lay + 5} fontSize="13" fill={stroke} fontWeight="700">34°</text>
      <text x={lbx + 6} y={lby + 4} fontSize="13" fill={stroke} fontWeight="700">41°</text>
      <text x={lcx} y={lcy + 5} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700" fontStyle="italic">x</text>
      <text x={200} y={222} fontSize="11" fill={muted} textAnchor="middle">わかっているのは A と B の角だけ。折れ目の x は？</text>
    </svg>
  );
}

/** 系列34 step5：△ABC で ∠A＝47°、∠B＝68°。辺 BC を D まで延ばした外角 ∠ACD は「?」。 */
export function Ms34Triangle() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const angA = 47;
  const angB = 68;
  const angC = 180 - angA - angB;
  const B: [number, number] = [60, 186];
  const C: [number, number] = [190, 186];
  const D: [number, number] = [320, 186];
  const ab = ((C[0] - B[0]) * Math.sin(rad(angC))) / Math.sin(rad(angA)); // 正弦の比で AB の長さ
  const A = pt(B[0], B[1], ab, angB);
  const [lax, lay] = pt(A[0], A[1], 38, 270 - (angB - angC) / 2);
  const [lbx, lby] = pt(B[0], B[1], 34, angB / 2);
  const [lcx, lcy] = pt(C[0], C[1], 36, (180 - angC) / 2);
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形 ABC。頂点 A の角が 47 度、頂点 B の角が 68 度。辺 BC を C の先の D まで延ばしてあり、C で辺 CA と CD がつくる外側の角は、はてなのまま"
    >
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke={stroke} strokeWidth="1.6" strokeDasharray="5 4" />
      <path d={arc(A[0], A[1], 22, 180 + angB, 360 - angC)} fill="none" stroke={stroke} strokeWidth="1.3" />
      <path d={arc(B[0], B[1], 22, 0, angB)} fill="none" stroke={stroke} strokeWidth="1.3" />
      <path d={arc(C[0], C[1], 22, 0, 180 - angC)} fill="none" stroke={accent} strokeWidth="1.8" />
      <text x={A[0]} y={A[1] - 8} fontSize="13" fill={stroke} textAnchor="middle">A</text>
      <text x={B[0] - 10} y={B[1] + 5} fontSize="13" fill={stroke} textAnchor="middle">B</text>
      <text x={C[0]} y={C[1] + 18} fontSize="13" fill={stroke} textAnchor="middle">C</text>
      <text x={D[0]} y={D[1] + 18} fontSize="13" fill={stroke} textAnchor="middle">D</text>
      <text x={lax} y={lay + 5} fontSize="13" fill={stroke} textAnchor="middle" fontWeight="700">47°</text>
      <text x={lbx + 4} y={lby + 5} fontSize="13" fill={stroke} fontWeight="700">68°</text>
      <text x={lcx + 6} y={lcy + 4} fontSize="15" fill={accent} fontWeight="700">?</text>
      <text x={180} y={222} fontSize="11" fill={muted} textAnchor="middle">わかっているのは ∠A と ∠B。外側の角 ? は何度？</text>
    </svg>
  );
}

/** 系列34 step8：正多角形のまわりを歩く。各頂点で 24° ずつ曲がる。4 辺だけ描き、先は「…」。 */
export function Ms34Walk() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const turn = 24;
  const side = 80;
  const pts: [number, number][] = [[30, 196]];
  for (let k = 0; k < 4; k++) {
    const [x, y] = pts[k];
    pts.push(pt(x, y, side, turn * k));
  }
  const ext = 46;
  return (
    <svg
      viewBox="0 0 380 230"
      className="w-full h-auto"
      style={{ maxWidth: 380 }}
      role="img"
      aria-label="正多角形の辺の一部が 4 本、折れ線になって左下から右上へ曲がっていく。各頂点で辺を延ばした点線と次の辺のあいだの外角に、24 度と書いてある。先は点線で、何角形かは書いていない"
    >
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={stroke} strokeWidth="2" />
      {pts.slice(1, 4).map((p, i) => {
        const k = i + 1;
        const dir = turn * (k - 1);
        const [ex, ey] = pt(p[0], p[1], ext, dir);
        const [lx, ly] = pt(p[0], p[1], 42, dir + turn / 2 - 6);
        return (
          <g key={k}>
            <line x1={p[0]} y1={p[1]} x2={ex} y2={ey} stroke={muted} strokeWidth="1.2" strokeDasharray="4 3" />
            <path d={arc(p[0], p[1], 28, dir, dir + turn)} fill="none" stroke={accent} strokeWidth="1.6" />
            <text x={lx + 4} y={ly + 4} fontSize="12" fill={accent} fontWeight="700">24°</text>
            <circle cx={p[0]} cy={p[1]} r="2.2" fill={stroke} />
          </g>
        );
      })}
      {(() => {
        const p = pts[4];
        const [qx, qy] = pt(p[0], p[1], 40, turn * 4);
        return <line x1={p[0]} y1={p[1]} x2={qx} y2={qy} stroke={stroke} strokeWidth="1.6" strokeDasharray="2 4" />;
      })()}
      <circle cx={pts[0][0]} cy={pts[0][1]} r="2.2" fill={stroke} />
      <text x={pts[0][0]} y={pts[0][1] - 10} fontSize="11" fill={muted} textAnchor="middle">出発</text>
      <text x={190} y={222} fontSize="11" fill={muted} textAnchor="middle">どの頂点でも、曲がる角（外角）は 24°。何角形？</text>
    </svg>
  );
}

/** 系列34 step9：正六角形と正方形が 1 辺 AB を共有して外側に並ぶ。A のまわりのすき間の角が「?」。 */
export function Ms34HexSquare() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fillH = "color-mix(in oklch, var(--accent) 12%, transparent)";
  const fillS = "color-mix(in oklch, var(--muted) 20%, transparent)";
  const a = 64;
  const A: [number, number] = [150, 120];
  const B: [number, number] = [A[0] + a, A[1]];
  // 正六角形：A→B から、各頂点で 60° ずつ左（反時計回り）へ曲がる
  const hex: [number, number][] = [A, B];
  for (let k = 1; k < 5; k++) {
    const [x, y] = hex[k];
    hex.push(pt(x, y, a, 60 * k));
  }
  const sq: [number, number][] = [A, B, [B[0], B[1] + a], [A[0], A[1] + a]];
  const [lx, ly] = pt(A[0], A[1], 44, (120 + 270) / 2);
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="正六角形と正方形が、1 本の辺 AB を共有して、六角形は上側、正方形は下側に並んでいる。頂点 A のまわりで、六角形の辺と正方形の辺のあいだの、どちらにも入っていない左側の角は、はてなのまま"
    >
      <polygon points={hex.map((p) => p.join(",")).join(" ")} fill={fillH} stroke={stroke} strokeWidth="1.6" />
      <polygon points={sq.map((p) => p.join(",")).join(" ")} fill={fillS} stroke={stroke} strokeWidth="1.6" />
      <path d={arc(A[0], A[1], 24, 120, 270)} fill="none" stroke={accent} strokeWidth="1.8" />
      <text x={A[0] + 5} y={A[1] + 15} fontSize="12" fill={stroke}>A</text>
      <text x={B[0] + 6} y={B[1] + 15} fontSize="12" fill={stroke}>B</text>
      <text x={lx} y={ly + 5} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">?</text>
      <text x={B[0] - a / 2} y={A[1] - 40} fontSize="11" fill={muted} textAnchor="middle">正六角形</text>
      <text x={B[0] - a / 2} y={A[1] + 37} fontSize="11" fill={muted} textAnchor="middle">正方形</text>
      <text x={180} y={222} fontSize="11" fill={muted} textAnchor="middle">A のまわりで、どちらの図形にも入らない角 ? は？</text>
    </svg>
  );
}

/** 辞書・derivation：ℓ と m に直線 n が交わってできる 8 つの角 a〜h（数値なし）。 */
export function Ms34Angles8() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const yl = 62;
  const ym = 162;
  const th = 64;
  const P: [number, number] = [200, yl];
  const Q: [number, number] = [P[0] - (ym - yl) / Math.tan(rad(th)), ym];
  const [n1x, n1y] = pt(P[0], P[1], 48, th);
  const [n2x, n2y] = pt(Q[0], Q[1], 26, th + 180);
  // 各交点の 4 つの角の向き（角の真ん中）：左上（th〜180）・右上（0〜th）・右下（th+180〜360）・左下（180〜th+180）
  const dirs = [(th + 180) / 2, th / 2, (th + 180 + 360) / 2, (180 + th + 180) / 2];
  const labP = ["a", "b", "c", "d"];
  const labQ = ["e", "f", "g", "h"];
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="2 直線 エル と エム に直線 エヌ が交わり、交点 P と Q のまわりに角が 4 つずつ、合わせて 8 つできている。P のまわりは左上から時計回りに a、b、c、d、Q のまわりは同じ順に e、f、g、h"
    >
      <line x1={30} y1={yl} x2={330} y2={yl} stroke={stroke} strokeWidth="1.6" />
      <line x1={30} y1={ym} x2={330} y2={ym} stroke={stroke} strokeWidth="1.6" />
      <text x={20} y={yl + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">ℓ</text>
      <text x={20} y={ym + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">m</text>
      <line x1={n1x} y1={n1y} x2={n2x} y2={n2y} stroke={stroke} strokeWidth="1.6" />
      <text x={n1x + 8} y={n1y + 4} fontSize="14" fill={stroke} fontStyle="italic">n</text>
      {dirs.map((d, i) => {
        const [px, py] = pt(P[0], P[1], 24, d);
        const [qx, qy] = pt(Q[0], Q[1], 24, d);
        return (
          <g key={i}>
            <text x={px} y={py + 5} fontSize="14" fill={accent} textAnchor="middle" fontStyle="italic">{labP[i]}</text>
            <text x={qx} y={qy + 5} fontSize="14" fill={accent} textAnchor="middle" fontStyle="italic">{labQ[i]}</text>
          </g>
        );
      })}
      <text x={P[0] + 34} y={P[1] - 6} fontSize="12" fill={stroke}>P</text>
      <text x={Q[0] + 34} y={Q[1] - 6} fontSize="12" fill={stroke}>Q</text>
      <text x={180} y={210} fontSize="11" fill={muted} textAnchor="middle">同じ位置にあるのはどれとどれ？ 互い違いにあるのは？</text>
    </svg>
  );
}

/** derivation・辞書：三角形の内角の和を平行線で導く図。BC を D まで延ばし、C を通って BA に平行な CE。 */
export function Ms34Proof() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const angB = 62;
  const angC = 70;
  const angA = 180 - angB - angC;
  const B: [number, number] = [50, 180];
  const C: [number, number] = [190, 180];
  const D: [number, number] = [320, 180];
  const ab = ((C[0] - B[0]) * Math.sin(rad(angC))) / Math.sin(rad(angA));
  const A = pt(B[0], B[1], ab, angB);
  const E = pt(C[0], C[1], ab * 0.85, angB); // C から BA と同じ向き
  const [lax, lay] = pt(A[0], A[1], 34, 270 - (angB - angC) / 2);
  const [lbx, lby] = pt(B[0], B[1], 32, angB / 2);
  const [lcx, lcy] = pt(C[0], C[1], 30, 180 - angC / 2);
  const [ldx, ldy] = pt(C[0], C[1], 40, (angB + 180 - angC) / 2);
  const [lex, ley] = pt(C[0], C[1], 40, angB / 2);
  const [mbx, mby] = pt(B[0], B[1], ab * 0.5, angB);
  const [mcx, mcy] = pt(C[0], C[1], ab * 0.5, angB);
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形 ABC。辺 BC を D まで延ばし、C を通って辺 BA に平行な半直線 CE を引いてある。A の角を a、B の角を b、C の角を c とする。C の外側の角は CE で 2 つに分かれ、上の角が d、下の角が e"
    >
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={C[0]} y1={C[1]} x2={D[0]} y2={D[1]} stroke={stroke} strokeWidth="1.6" />
      <line x1={C[0]} y1={C[1]} x2={E[0]} y2={E[1]} stroke={accent} strokeWidth="1.8" strokeDasharray="6 4" />
      <g transform={`rotate(${-angB} ${mbx} ${mby})`}><ParallelMark x={mbx} y={mby} color={stroke} /></g>
      <g transform={`rotate(${-angB} ${mcx} ${mcy})`}><ParallelMark x={mcx} y={mcy} color={accent} /></g>
      <text x={A[0]} y={A[1] - 8} fontSize="13" fill={stroke} textAnchor="middle">A</text>
      <text x={B[0] - 10} y={B[1] + 5} fontSize="13" fill={stroke} textAnchor="middle">B</text>
      <text x={C[0]} y={C[1] + 18} fontSize="13" fill={stroke} textAnchor="middle">C</text>
      <text x={D[0]} y={D[1] + 18} fontSize="13" fill={stroke} textAnchor="middle">D</text>
      <text x={E[0] + 8} y={E[1]} fontSize="13" fill={accent}>E</text>
      <text x={lax} y={lay + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">a</text>
      <text x={lbx} y={lby + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">b</text>
      <text x={lcx} y={lcy + 5} fontSize="14" fill={stroke} textAnchor="middle" fontStyle="italic">c</text>
      <text x={ldx} y={ldy + 5} fontSize="14" fill={accent} textAnchor="middle" fontStyle="italic">d</text>
      <text x={lex} y={ley + 5} fontSize="14" fill={accent} textAnchor="middle" fontStyle="italic">e</text>
      <text x={180} y={212} fontSize="11" fill={muted} textAnchor="middle">a は d へ（錯角）、b は e へ（同位角）。c・d・e は一直線にならぶ</text>
    </svg>
  );
}

/** derivation：五角形を三角形に分ける 2 つの道（1 つの頂点から／内部の 1 点から）。 */
export function Ms34Split() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 10%, transparent)";
  const penta = (cx: number, cy: number, r: number): [number, number][] =>
    [0, 1, 2, 3, 4].map((k) => pt(cx, cy, r, 90 + 72 * k));
  const L = penta(95, 108, 72);
  const R = penta(268, 108, 72);
  const O: [number, number] = [268, 112];
  const poly = (ps: [number, number][]) => ps.map((p) => p.join(",")).join(" ");
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="左右に五角形が 2 つ。左は 1 つの頂点から対角線を 2 本引いて、三角形 3 つに分けてある。右は内部の 1 点から 5 つの頂点へ線を引いて、三角形 5 つに分けてあり、真ん中の点のまわりの角に印がある"
    >
      <polygon points={poly(L)} fill={fill} stroke={stroke} strokeWidth="1.6" />
      <line x1={L[0][0]} y1={L[0][1]} x2={L[2][0]} y2={L[2][1]} stroke={accent} strokeWidth="1.4" />
      <line x1={L[0][0]} y1={L[0][1]} x2={L[3][0]} y2={L[3][1]} stroke={accent} strokeWidth="1.4" />
      <polygon points={poly(R)} fill={fill} stroke={stroke} strokeWidth="1.6" />
      {R.map((p, i) => (
        <line key={i} x1={O[0]} y1={O[1]} x2={p[0]} y2={p[1]} stroke={accent} strokeWidth="1.4" />
      ))}
      <circle cx={O[0]} cy={O[1]} r="15" fill="none" stroke={muted} strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx={O[0]} cy={O[1]} r="2.5" fill={stroke} />
      <text x={95} y={200} fontSize="12" fill={stroke} textAnchor="middle">180° × 3</text>
      <text x={268} y={200} fontSize="12" fill={stroke} textAnchor="middle">180° × 5 − 360°</text>
      <text x={180} y={222} fontSize="11" fill={muted} textAnchor="middle">分け方がちがっても、内角の和は同じになる？</text>
    </svg>
  );
}
