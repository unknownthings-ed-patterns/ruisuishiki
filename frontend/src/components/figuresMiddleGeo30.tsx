/**
 * 中学幾何 系列30「作図（等しい距離の集まり）」の図（背骨 docs/middle_geo_taikei1_design.md 系列30）。
 * マーカー：<<MS30_PERP_BISECTOR>>（step1）・<<MS30_FOLD_TRIANGLE>>（step3）・<<MS30_ANGLE_BISECTOR>>（step4）・
 *           <<MS30_DROP_PERP>>（step9・辞書「垂線」）・<<MS30_TWO_LINES>>（step10）。
 * <<MS30_RHOMBUS>>（derivation・辞書「作図」）と <<MS30_KITE>>（derivation）は作図の手順が「なぜ」正しいかの図。
 * step に置く図には、問うている値（PB・△ABD の周・距離・AH・2 本のなす角）を書かない。
 * 座標は条件から計算して置く（step3 は AB=6・AC=11・BC=10 の三角形で、D は BC の垂直二等分線と AC の交点）。
 */

const STROKE = "var(--foreground)";
const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";
const FILL = "color-mix(in oklch, var(--accent) 14%, transparent)";

type Pt = [number, number];

/** 線分の中央に、線分と垂直な短い印（等しい長さの印）を 1 本置く。 */
function Tick({ a, b, n = 1 }: { a: Pt; b: Pt; n?: number }) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const out = [];
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 4;
    const cx = mx + ux * off;
    const cy = my + uy * off;
    out.push(
      <line key={i} x1={cx - nx * 6} y1={cy - ny * 6} x2={cx + nx * 6} y2={cy + ny * 6} stroke={ACCENT} strokeWidth="1.6" />,
    );
  }
  return <g>{out}</g>;
}

/** 頂点 v で、方向 d1・d2（単位ベクトル）の間に直角の印を置く。 */
function RightMark({ v, d1, d2, s = 9 }: { v: Pt; d1: Pt; d2: Pt; s?: number }) {
  const p1: Pt = [v[0] + d1[0] * s, v[1] + d1[1] * s];
  const p3: Pt = [v[0] + d2[0] * s, v[1] + d2[1] * s];
  const p2: Pt = [p1[0] + d2[0] * s, p1[1] + d2[1] * s];
  return <polyline points={`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`} fill="none" stroke={STROKE} strokeWidth="1" />;
}

const dot = (p: Pt, key?: string) => <circle key={key} cx={p[0]} cy={p[1]} r="3" fill={STROKE} />;

/** 系列30 step1：AB = 10 cm の垂直二等分線上の点 P（AB の中点から高さ 12 の位置）。PA = 13 cm、PB は「?」。 */
export function Ms30PerpBisector() {
  const u = 12; // 1 cm
  const cx = 180;
  const by = 214;
  const A: Pt = [cx - 5 * u, by];
  const B: Pt = [cx + 5 * u, by];
  const M: Pt = [cx, by];
  const P: Pt = [cx, by - 12 * u];
  return (
    <svg
      viewBox="0 0 360 270"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="線分 AB は 10 センチメートル。AB の真ん中で直角に交わる点線が垂直二等分線。その上の点 P と A を結ぶ線分は 13 センチメートル。P と B を結ぶ線分の長さははてなのまま"
    >
      <line x1={cx} y1={by + 22} x2={cx} y2={P[1] - 34} stroke={ACCENT} strokeWidth="1.4" strokeDasharray="5 4" />
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${P[0]},${P[1]}`} fill={FILL} stroke="none" />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={STROKE} strokeWidth="1.8" />
      <line x1={P[0]} y1={P[1]} x2={A[0]} y2={A[1]} stroke={STROKE} strokeWidth="1.4" />
      <line x1={P[0]} y1={P[1]} x2={B[0]} y2={B[1]} stroke={STROKE} strokeWidth="1.4" />
      <Tick a={A} b={M} />
      <Tick a={M} b={B} />
      <RightMark v={M} d1={[1, 0]} d2={[0, -1]} />
      {[A, B, P].map((p, i) => dot(p, `d${i}`))}
      <text x={A[0] - 8} y={A[1] + 5} fontSize="14" fill={STROKE} textAnchor="end" fontWeight="700">A</text>
      <text x={B[0] + 8} y={B[1] + 5} fontSize="14" fill={STROKE} fontWeight="700">B</text>
      <text x={P[0] + 9} y={P[1] - 4} fontSize="14" fill={STROKE} fontWeight="700">P</text>
      <text x={cx - 30} y={by + 18} fontSize="12" fill={MUTED} textAnchor="middle">10 cm</text>
      <text x={(A[0] + P[0]) / 2 - 14} y={(A[1] + P[1]) / 2} fontSize="13" fill={STROKE} textAnchor="end">13 cm</text>
      <text x={(B[0] + P[0]) / 2 + 14} y={(B[1] + P[1]) / 2} fontSize="15" fill={ACCENT} fontWeight="700">? cm</text>
      <text x={180} y={258} fontSize="11" fill={MUTED} textAnchor="middle">点線の上の P から、A までと B までをくらべると？</text>
    </svg>
  );
}

/** 系列30 step3：△ABC（AB = 6、AC = 11、BC = 10）。BC の垂直二等分線が AC と D で交わる。△ABD の周は問わず「?」。 */
export function Ms30FoldTriangle() {
  const u = 26;
  const ox = 40;
  const oy = 214;
  const ax = 0.75;
  const ay = Math.sqrt(36 - ax * ax); // AB = 6、AC = 11 になる A の高さ
  const t = (5 - ax) / (10 - ax);
  const dy = ay * (1 - t); // D は x = 5 の上
  const P = (x: number, y: number): Pt => [ox + u * x, oy - u * y];
  const A = P(ax, ay);
  const B = P(0, 0);
  const C = P(10, 0);
  const D = P(5, dy);
  const M = P(5, 0);
  return (
    <svg
      viewBox="0 0 360 262"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形 ABC。A が上、B が左下、C が右下。辺 BC の真ん中で直角に交わる点線が、辺 AC と点 D で交わる。三角形 ABD に色がついている。AB は 6 センチメートル、AC は 11 センチメートル"
    >
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${D[0]},${D[1]}`} fill={FILL} stroke="none" />
      <polygon points={`${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <line x1={B[0]} y1={B[1]} x2={D[0]} y2={D[1]} stroke={ACCENT} strokeWidth="1.6" />
      <line x1={M[0]} y1={M[1] + 16} x2={D[0]} y2={D[1] - 40} stroke={ACCENT} strokeWidth="1.3" strokeDasharray="5 4" />
      <Tick a={B} b={M} />
      <Tick a={M} b={C} />
      <RightMark v={M} d1={[1, 0]} d2={[0, -1]} />
      {[A, B, C, D].map((p, i) => dot(p, `d${i}`))}
      <text x={A[0] - 4} y={A[1] - 10} fontSize="14" fill={STROKE} fontWeight="700">A</text>
      <text x={B[0] - 8} y={B[1] + 6} fontSize="14" fill={STROKE} textAnchor="end" fontWeight="700">B</text>
      <text x={C[0] + 8} y={C[1] + 6} fontSize="14" fill={STROKE} fontWeight="700">C</text>
      <text x={D[0] + 10} y={D[1] - 4} fontSize="14" fill={STROKE} fontWeight="700">D</text>
      <text x={(A[0] + B[0]) / 2 - 8} y={(A[1] + B[1]) / 2} fontSize="12" fill={STROKE} textAnchor="end">6 cm</text>
      <text x={250} y={58} fontSize="12" fill={STROKE}>AC = 11 cm</text>
      <text x={180} y={250} fontSize="11" fill={MUTED} textAnchor="middle">色の三角形 ABD のまわりの長さは？</text>
    </svg>
  );
}

/** 系列30 step4：∠AOB の二等分線上の点 P と、2 辺への垂線。OA 側の距離 5 cm、OB 側は「?」。 */
export function Ms30AngleBisector() {
  const O: Pt = [40, 226];
  const ang = (64 * Math.PI) / 180; // 図の角（問題では与えない）
  const half = ang / 2;
  const L = 300;
  const dirA: Pt = [1, 0];
  const dirB: Pt = [Math.cos(ang), -Math.sin(ang)];
  const dirP: Pt = [Math.cos(half), -Math.sin(half)];
  const rP = 220;
  const Pp: Pt = [O[0] + dirP[0] * rP, O[1] + dirP[1] * rP];
  const proj = rP * Math.cos(half);
  const H: Pt = [O[0] + dirA[0] * proj, O[1] + dirA[1] * proj];
  const K: Pt = [O[0] + dirB[0] * proj, O[1] + dirB[1] * proj];
  const Aend: Pt = [O[0] + L, O[1]];
  const Bend: Pt = [O[0] + dirB[0] * 245, O[1] + dirB[1] * 245];
  const Pend: Pt = [O[0] + dirP[0] * 290, O[1] + dirP[1] * 290];
  const toP = (q: Pt): Pt => {
    const dx = Pp[0] - q[0];
    const dy = Pp[1] - q[1];
    const l = Math.hypot(dx, dy);
    return [dx / l, dy / l];
  };
  const arc = (r: number, a0: number, a1: number) =>
    `M ${O[0] + r * Math.cos(a0)} ${O[1] - r * Math.sin(a0)} A ${r} ${r} 0 0 0 ${O[0] + r * Math.cos(a1)} ${O[1] - r * Math.sin(a1)}`;
  return (
    <svg
      viewBox="0 0 360 262"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 O から 2 本の半直線 OA と OB がのびている。その間の角を 2 等分する点線の上に点 P。P から辺 OA に下ろした垂線は 5 センチメートル。P から辺 OB に下ろした垂線の長さははてなのまま"
    >
      <line x1={O[0]} y1={O[1]} x2={Aend[0]} y2={Aend[1]} stroke={STROKE} strokeWidth="1.6" />
      <line x1={O[0]} y1={O[1]} x2={Bend[0]} y2={Bend[1]} stroke={STROKE} strokeWidth="1.6" />
      <line x1={O[0]} y1={O[1]} x2={Pend[0]} y2={Pend[1]} stroke={ACCENT} strokeWidth="1.3" strokeDasharray="5 4" />
      <path d={arc(34, 0, half)} fill="none" stroke={ACCENT} strokeWidth="1.3" />
      <path d={arc(40, half, ang)} fill="none" stroke={ACCENT} strokeWidth="1.3" />
      <path d={arc(44, half, ang)} fill="none" stroke={ACCENT} strokeWidth="1.3" />
      <path d={arc(38, 0, half)} fill="none" stroke={ACCENT} strokeWidth="1.3" />
      <line x1={Pp[0]} y1={Pp[1]} x2={H[0]} y2={H[1]} stroke={STROKE} strokeWidth="1.4" />
      <line x1={Pp[0]} y1={Pp[1]} x2={K[0]} y2={K[1]} stroke={STROKE} strokeWidth="1.4" />
      <RightMark v={H} d1={[-1, 0]} d2={toP(H)} />
      <RightMark v={K} d1={[-dirB[0], -dirB[1]]} d2={toP(K)} />
      {[O, Pp].map((p, i) => dot(p, `d${i}`))}
      <text x={O[0] - 6} y={O[1] + 16} fontSize="14" fill={STROKE} fontWeight="700">O</text>
      <text x={Aend[0] - 4} y={Aend[1] - 8} fontSize="14" fill={STROKE} fontWeight="700">A</text>
      <text x={Bend[0] - 16} y={Bend[1] + 4} fontSize="14" fill={STROKE} fontWeight="700">B</text>
      <text x={Pp[0] + 10} y={Pp[1] + 18} fontSize="14" fill={STROKE} fontWeight="700">P</text>
      <text x={H[0] + 8} y={(H[1] + Pp[1]) / 2 + 4} fontSize="13" fill={STROKE}>5 cm</text>
      <text x={(K[0] + Pp[0]) / 2 - 2} y={(K[1] + Pp[1]) / 2 - 8} fontSize="15" fill={ACCENT} fontWeight="700">? cm</text>
      <text x={180} y={254} fontSize="11" fill={MUTED} textAnchor="middle">点線は角を 2 等分する。P から OB までの距離は？</text>
    </svg>
  );
}

/** 系列30 step9：点 P から直線 ℓ への垂線の作図。P を中心とする円が ℓ と A・B で交わる（AB = 12 cm）。AH は「?」。 */
export function Ms30DropPerp() {
  const u = 15;
  const ly = 186;
  const P: Pt = [180, 56];
  const h = ly - P[1];
  const ah = 6 * u;
  const R = Math.hypot(ah, h);
  const A: Pt = [P[0] - ah, ly];
  const B: Pt = [P[0] + ah, ly];
  const H: Pt = [P[0], ly];
  // ℓ の近くだけ円の弧を描く（A・B の少し外まで）
  const a0 = Math.atan2(h, -ah) + 0.18;
  const a1 = Math.atan2(h, ah) - 0.18;
  const arcPt = (a: number): Pt => [P[0] + R * Math.cos(a), P[1] + R * Math.sin(a)];
  const s = arcPt(a0);
  const e = arcPt(a1);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="直線 l の上に点 P。P を中心とする円の弧が、l と 2 点 A、B で交わる。AB は 12 センチメートル。P から l に下ろした垂線の足が H。A から H までの長さははてなのまま"
    >
      <line x1={20} y1={ly} x2={340} y2={ly} stroke={STROKE} strokeWidth="1.6" />
      <path d={`M ${s[0]} ${s[1]} A ${R} ${R} 0 0 1 ${e[0]} ${e[1]}`} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <line x1={P[0]} y1={P[1]} x2={A[0]} y2={A[1]} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={P[0]} y1={P[1]} x2={B[0]} y2={B[1]} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      <line x1={P[0]} y1={P[1] - 18} x2={H[0]} y2={H[1] + 18} stroke={ACCENT} strokeWidth="1.5" />
      <RightMark v={H} d1={[1, 0]} d2={[0, -1]} />
      {[P, A, B, H].map((p, i) => dot(p, `d${i}`))}
      <text x={P[0] + 9} y={P[1] - 2} fontSize="14" fill={STROKE} fontWeight="700">P</text>
      <text x={A[0] - 6} y={A[1] - 8} fontSize="14" fill={STROKE} textAnchor="end" fontWeight="700">A</text>
      <text x={B[0] + 6} y={B[1] - 8} fontSize="14" fill={STROKE} fontWeight="700">B</text>
      <text x={H[0] + 6} y={H[1] + 16} fontSize="14" fill={STROKE} fontWeight="700">H</text>
      <text x={330} y={ly - 8} fontSize="14" fill={STROKE} textAnchor="end" fontStyle="italic">ℓ</text>
      <text x={(A[0] + H[0]) / 2} y={ly + 18} fontSize="14" fill={ACCENT} textAnchor="middle" fontWeight="700">?</text>
      <text x={180} y={ly + 40} fontSize="12" fill={STROKE} textAnchor="middle">AB = 12 cm</text>
      <text x={180} y={244} fontSize="11" fill={MUTED} textAnchor="middle">垂線の足 H は、A と B のあいだのどこにある？</text>
    </svg>
  );
}

/** 系列30 step10：点 O で 50° に交わる 2 直線 ℓ・m。50° の角の二等分線（1 本目）と、その上の点 P。もう 1 本は描かない。 */
export function Ms30TwoLines() {
  const O: Pt = [180, 140];
  const ang = (50 * Math.PI) / 180;
  const L = 165;
  const dm: Pt = [Math.cos(ang), -Math.sin(ang)];
  const db: Pt = [Math.cos(ang / 2), -Math.sin(ang / 2)];
  const rP = 120;
  const Pp: Pt = [O[0] + db[0] * rP, O[1] + db[1] * rP];
  const proj = rP * Math.cos(ang / 2);
  const H: Pt = [O[0] + proj, O[1]];
  const K: Pt = [O[0] + dm[0] * proj, O[1] + dm[1] * proj];
  const toP = (q: Pt): Pt => {
    const dx = Pp[0] - q[0];
    const dy = Pp[1] - q[1];
    const l = Math.hypot(dx, dy);
    return [dx / l, dy / l];
  };
  const r = 30;
  return (
    <svg
      viewBox="0 0 360 272"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 O で 2 本の直線 l と m が交わり、その角の 1 つは 50 度。50 度の角を 2 等分する点線が 1 本引いてあり、その上の点 P から l と m に下ろした垂線は同じ長さ。l と m から等しい距離の点の集まりのもう 1 本は、描かれていない"
    >
      <line x1={O[0] - L} y1={O[1]} x2={O[0] + L} y2={O[1]} stroke={STROKE} strokeWidth="1.6" />
      <line x1={O[0] - dm[0] * L * 0.55} y1={O[1] - dm[1] * L * 0.55} x2={O[0] + dm[0] * L * 0.75} y2={O[1] + dm[1] * L * 0.75} stroke={STROKE} strokeWidth="1.6" />
      <line x1={O[0] - db[0] * 120} y1={O[1] - db[1] * 120} x2={O[0] + db[0] * 175} y2={O[1] + db[1] * 175} stroke={ACCENT} strokeWidth="1.3" strokeDasharray="5 4" />
      <path d={`M ${O[0] + r} ${O[1]} A ${r} ${r} 0 0 0 ${O[0] + r * dm[0]} ${O[1] + r * dm[1]}`} fill="none" stroke={STROKE} strokeWidth="1.2" />
      <line x1={Pp[0]} y1={Pp[1]} x2={H[0]} y2={H[1]} stroke={STROKE} strokeWidth="1.3" />
      <line x1={Pp[0]} y1={Pp[1]} x2={K[0]} y2={K[1]} stroke={STROKE} strokeWidth="1.3" />
      <Tick a={Pp} b={H} />
      <Tick a={Pp} b={K} />
      <RightMark v={H} d1={[-1, 0]} d2={toP(H)} s={7} />
      <RightMark v={K} d1={[-dm[0], -dm[1]]} d2={toP(K)} s={7} />
      {[O, Pp].map((p, i) => dot(p, `d${i}`))}
      <text x={O[0] + 6} y={O[1] + 20} fontSize="14" fill={STROKE} fontWeight="700">O</text>
      <text x={Pp[0] + 10} y={Pp[1] + 18} fontSize="14" fill={STROKE} fontWeight="700">P</text>
      <text x={O[0] + r + 6} y={O[1] - 6} fontSize="12" fill={STROKE}>50°</text>
      <text x={O[0] + L - 4} y={O[1] + 18} fontSize="14" fill={STROKE} textAnchor="end" fontStyle="italic">ℓ</text>
      <text x={O[0] + dm[0] * L * 0.75 + 8} y={O[1] + dm[1] * L * 0.75 + 4} fontSize="14" fill={STROKE} fontStyle="italic">m</text>
      <text x={180} y={248} fontSize="11" fill={MUTED} textAnchor="middle">点線の上の点は ℓ と m から等しい距離。</text>
      <text x={180} y={264} fontSize="11" fill={ACCENT} textAnchor="middle" fontWeight="700">もう 1 本の集まりは、どこを通る？</text>
    </svg>
  );
}

/** derivation・辞書「作図」：垂直二等分線の作図。A・B を中心に同じ半径の円をかき、交点 P・Q を結ぶ。 */
export function Ms30Rhombus() {
  const A: Pt = [120, 130];
  const B: Pt = [240, 130];
  const R = 84;
  const h = Math.sqrt(R * R - 60 * 60);
  const P: Pt = [180, 130 - h];
  const Q: Pt = [180, 130 + h];
  return (
    <svg
      viewBox="0 0 360 270"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 A と点 B を中心に、同じ半径の円が 2 つかいてある。2 つの円は点 P と点 Q で交わる。A、P、B、Q を結ぶと 4 辺がすべて半径に等しい四角形になる。直線 PQ が引いてある"
    >
      <circle cx={A[0]} cy={A[1]} r={R} fill="none" stroke={MUTED} strokeWidth="1" />
      <circle cx={B[0]} cy={B[1]} r={R} fill="none" stroke={MUTED} strokeWidth="1" />
      <polygon points={`${A[0]},${A[1]} ${P[0]},${P[1]} ${B[0]},${B[1]} ${Q[0]},${Q[1]}`} fill={FILL} stroke={STROKE} strokeWidth="1.2" />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={STROKE} strokeWidth="1.8" />
      <line x1={P[0]} y1={P[1] - 24} x2={Q[0]} y2={Q[1] + 24} stroke={ACCENT} strokeWidth="1.6" />
      <Tick a={A} b={P} />
      <Tick a={P} b={B} />
      <Tick a={B} b={Q} />
      <Tick a={Q} b={A} />
      {[A, B, P, Q].map((p, i) => dot(p, `d${i}`))}
      <text x={A[0] - 8} y={A[1] + 5} fontSize="14" fill={STROKE} textAnchor="end" fontWeight="700">A</text>
      <text x={B[0] + 8} y={B[1] + 5} fontSize="14" fill={STROKE} fontWeight="700">B</text>
      <text x={P[0] + 8} y={P[1] - 6} fontSize="14" fill={STROKE} fontWeight="700">P</text>
      <text x={Q[0] + 8} y={Q[1] + 16} fontSize="14" fill={STROKE} fontWeight="700">Q</text>
      <text x={180} y={262} fontSize="11" fill={MUTED} textAnchor="middle">P も Q も、A と B から同じ距離（どちらも半径）</text>
    </svg>
  );
}

/** derivation：角の二等分線の作図。OP = OQ、PR = QR の「たこ形」OPRQ は、OR で折ると重なる。 */
export function Ms30Kite() {
  const O: Pt = [44, 210];
  const ang = (70 * Math.PI) / 180;
  const r1 = 120;
  const dA: Pt = [1, 0];
  const dB: Pt = [Math.cos(ang), -Math.sin(ang)];
  const P: Pt = [O[0] + dA[0] * r1, O[1] + dA[1] * r1];
  const Q: Pt = [O[0] + dB[0] * r1, O[1] + dB[1] * r1];
  // R は P・Q から等しい距離 r2 の点のうち、O から遠いほう（角の二等分線上）
  const r2 = 150;
  const mid: Pt = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const pq = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
  const off = Math.sqrt(r2 * r2 - (pq / 2) * (pq / 2));
  const db: Pt = [Math.cos(ang / 2), -Math.sin(ang / 2)];
  const R: Pt = [mid[0] + db[0] * off, mid[1] + db[1] * off];
  const arc1 = `M ${O[0] + r1} ${O[1]} A ${r1} ${r1} 0 0 0 ${Q[0]} ${Q[1]}`;
  return (
    <svg
      viewBox="0 0 360 262"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="点 O から 2 本の半直線。O を中心とする円の弧が 2 辺と P、Q で交わる。P と Q を中心に同じ半径の円をかいた交点が R。四角形 OPRQ はたこ形で、半直線 OR が角を 2 等分する"
    >
      <line x1={O[0]} y1={O[1]} x2={O[0] + 300} y2={O[1]} stroke={STROKE} strokeWidth="1.6" />
      <line x1={O[0]} y1={O[1]} x2={O[0] + dB[0] * 215} y2={O[1] + dB[1] * 215} stroke={STROKE} strokeWidth="1.6" />
      <path d={arc1} fill="none" stroke={MUTED} strokeWidth="1" />
      <polygon points={`${O[0]},${O[1]} ${P[0]},${P[1]} ${R[0]},${R[1]} ${Q[0]},${Q[1]}`} fill={FILL} stroke={STROKE} strokeWidth="1.1" />
      <line x1={O[0]} y1={O[1]} x2={O[0] + db[0] * 300} y2={O[1] + db[1] * 300} stroke={ACCENT} strokeWidth="1.5" />
      <Tick a={O} b={P} />
      <Tick a={O} b={Q} />
      <Tick a={P} b={R} n={2} />
      <Tick a={Q} b={R} n={2} />
      {[O, P, Q, R].map((p, i) => dot(p, `d${i}`))}
      <text x={O[0] - 6} y={O[1] + 18} fontSize="14" fill={STROKE} fontWeight="700">O</text>
      <text x={P[0] - 2} y={P[1] + 18} fontSize="14" fill={STROKE} fontWeight="700">P</text>
      <text x={Q[0] - 16} y={Q[1] + 2} fontSize="14" fill={STROKE} fontWeight="700">Q</text>
      <text x={R[0] + 8} y={R[1] - 4} fontSize="14" fill={STROKE} fontWeight="700">R</text>
      <text x={180} y={252} fontSize="11" fill={MUTED} textAnchor="middle">OR で折ると、P は Q に重なる——なぜ？</text>
    </svg>
  );
}
