/**
 * 中学幾何 系列43「円周角の定理」の図（背骨 docs/middle_geo_taikei2_design.md 系列43）。
 * マーカー：<<MS43_DIAMETER>>（step1）・<<MS43_CENTER_INSIDE>>（step4）・<<MS43_CONVERSE>>（step9）・
 *           <<MS43_CIRCUM>>（step10）・<<MS43_THREE_CASES>>（derivation）・<<MS43_CONVERSE_IDEA>>（辞書「円周角の定理の逆」）。
 * step に置く図には、問うている値（∠BOA・∠AOB・∠BDC・∠OBC）を書かない。
 * 座標は条件から計算して置く（円周上の点は中心からの偏角 θ で置き、SVG では y を反転）：
 *   DIAMETER＝P 180°・A 0°・B 42°（∠OPB＝21° になる）。
 *   CENTER_INSIDE＝P −90°・A 138°・B 28°（∠OAP＝24°・∠OBP＝31°・∠AOB＝110°）。
 *   CONVERSE＝A 124°・B 224°・C 328°・D 56°（弧 AD 68°・弧 BC 104°。∠ABD＝∠ACD＝34°・∠BAC＝52°）。円はかかない。
 *   CIRCUM＝A 98°・B 206°・C 334°（∠A＝64°・∠B＝62°・∠C＝54°）。
 *   CONVERSE_IDEA＝A 207°・B 333°（弧 AB 126°）・C 110°・P 60°（どちらも 63°）。
 *   すべての角は scratchpad/geo/check43.py で座標から検算済み。
 */

const STROKE = "var(--foreground)";
const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";

type Pt = [number, number];

/** 中心 c・半径 r の円周上で、偏角 deg（数学の向き）の点。 */
function on(c: Pt, r: number, deg: number): Pt {
  const t = (deg * Math.PI) / 180;
  return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)];
}

function unit(v: Pt, p: Pt): Pt {
  const l = Math.hypot(p[0] - v[0], p[1] - v[1]);
  return [(p[0] - v[0]) / l, (p[1] - v[1]) / l];
}

/** 角 p1-v-p2 の二等分線の向きに d だけ離れた点（角の値の文字を置く）。 */
function inside(v: Pt, p1: Pt, p2: Pt, d: number): Pt {
  const a = unit(v, p1);
  const b = unit(v, p2);
  const m: Pt = [a[0] + b[0], a[1] + b[1]];
  const l = Math.hypot(m[0], m[1]);
  return [v[0] + (m[0] / l) * d, v[1] + (m[1] / l) * d];
}

/** 線分の中央に、等しい長さの印を n 本置く。 */
function Tick({ a, b, n = 1 }: { a: Pt; b: Pt; n?: number }) {
  const [ux, uy] = unit(a, b);
  const nx = -uy;
  const ny = ux;
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const out = [];
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 5;
    const cx = mx + ux * off;
    const cy = my + uy * off;
    out.push(<line key={i} x1={cx - nx * 5} y1={cy - ny * 5} x2={cx + nx * 5} y2={cy + ny * 5} stroke={STROKE} strokeWidth="1.3" />);
  }
  return <g>{out}</g>;
}

/** 頂点 v で、v→p1 と v→p2 のあいだの角の弧（180° 未満）。 */
function Arc({ v, p1, p2, r = 20, color = ACCENT }: { v: Pt; p1: Pt; p2: Pt; r?: number; color?: string }) {
  const a = unit(v, p1);
  const b = unit(v, p2);
  const cross = a[0] * b[1] - a[1] * b[0];
  const sweep = cross > 0 ? 1 : 0;
  return (
    <path
      d={`M ${v[0] + a[0] * r} ${v[1] + a[1] * r} A ${r} ${r} 0 0 ${sweep} ${v[0] + b[0] * r} ${v[1] + b[1] * r}`}
      fill="none"
      stroke={color}
      strokeWidth="1.4"
    />
  );
}

function Seg({ a, b, color = STROKE, w = 1.5, dash }: { a: Pt; b: Pt; color?: string; w?: number; dash?: string }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeDasharray={dash} />;
}

function Dot({ p }: { p: Pt }) {
  return <circle cx={p[0]} cy={p[1]} r={2.6} fill={STROKE} />;
}

/** 点の名前。中心 c から外向き（c を省くと右上）に少し離して置く。 */
function Name({ p, t, c, d = 13 }: { p: Pt; t: string; c?: Pt; d?: number }) {
  const u = c ? unit(c, p) : ([0.7, -0.7] as Pt);
  return (
    <text x={p[0] + u[0] * d} y={p[1] + u[1] * d + 5} fontSize="14" fill={STROKE} textAnchor="middle">
      {t}
    </text>
  );
}

function Val({ p, t }: { p: Pt; t: string }) {
  return (
    <text x={p[0]} y={p[1] + 5} fontSize="13" fill={ACCENT} textAnchor="middle" fontWeight="700">
      {t}
    </text>
  );
}

/** 系列43 step1：直径 PA と円周上の点 B。∠OPB＝21°、∠BOA は「?」。 */
export function Ms43Diameter() {
  const O: Pt = [180, 118];
  const r = 92;
  const P = on(O, r, 180);
  const A = on(O, r, 0);
  const B = on(O, r, 42);
  return (
    <svg
      viewBox="0 0 360 240"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="円 O と直径 PA。円周上の点 B と P、O を結ぶ。OP と OB に同じ長さの印。角 OPB は 21 度。角 BOA ははてなのまま"
    >
      <circle cx={O[0]} cy={O[1]} r={r} fill="none" stroke={STROKE} strokeWidth="1.5" />
      <Seg a={P} b={A} />
      <Seg a={P} b={B} />
      <Seg a={O} b={B} />
      <Tick a={O} b={P} />
      <Tick a={O} b={B} />
      <Arc v={P} p1={A} p2={B} r={30} />
      <Arc v={O} p1={A} p2={B} r={22} />
      <Val p={inside(P, A, B, 46)} t="21°" />
      <Val p={inside(O, A, B, 36)} t="?" />
      <Dot p={O} />
      <Name p={O} t="O" c={[O[0], O[1] - 1]} d={14} />
      <Name p={P} t="P" c={O} />
      <Name p={A} t="A" c={O} />
      <Name p={B} t="B" c={O} />
      <text x={180} y={232} fontSize="11" fill={MUTED} textAnchor="middle">OP と OB は同じ長さ。∠BOA は △OPB のどこの角？</text>
    </svg>
  );
}

/** 系列43 step4：中心 O が ∠APB の内側。∠OAP＝24°・∠OBP＝31°、∠AOB は「?」。 */
export function Ms43CenterInside() {
  const O: Pt = [180, 116];
  const r = 95;
  const P = on(O, r, -90);
  const A = on(O, r, 138);
  const B = on(O, r, 28);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="円 O の周上に点 A、B、P。P は下、A は左上、B は右上。中心 O は角 APB の内側にある。O と A、B、P を結ぶ。角 OAP は 24 度、角 OBP は 31 度。角 AOB ははてなのまま"
    >
      <circle cx={O[0]} cy={O[1]} r={r} fill="none" stroke={STROKE} strokeWidth="1.5" />
      <Seg a={P} b={A} />
      <Seg a={P} b={B} />
      <Seg a={O} b={A} color={MUTED} w={1.3} />
      <Seg a={O} b={B} color={MUTED} w={1.3} />
      <Seg a={O} b={P} color={MUTED} w={1.3} dash="4 3" />
      <Tick a={O} b={A} />
      <Tick a={O} b={B} />
      <Tick a={O} b={P} />
      <Arc v={A} p1={O} p2={P} r={26} />
      <Arc v={B} p1={O} p2={P} r={26} />
      <Arc v={O} p1={A} p2={B} r={18} />
      <Val p={inside(A, O, P, 44)} t="24°" />
      <Val p={inside(B, O, P, 44)} t="31°" />
      <Val p={inside(O, A, B, 30)} t="?" />
      <Dot p={O} />
      <Name p={O} t="O" c={[O[0] + 1, O[1] - 1]} d={16} />
      <Name p={P} t="P" c={O} />
      <Name p={A} t="A" c={O} />
      <Name p={B} t="B" c={O} />
      <text x={180} y={243} fontSize="11" fill={MUTED} textAnchor="middle">直径がない。Step 1 の形をどこかに作れる？ ∠AOB は？</text>
    </svg>
  );
}

/** 系列43 step9：四角形 ABCD と対角線。円はかかない。∠ABD＝∠ACD＝34°・∠BAC＝52°、∠BDC は「?」。 */
export function Ms43Converse() {
  const c: Pt = [180, 116];
  const r = 100;
  const A = on(c, r, 124);
  const B = on(c, r, 224);
  const C = on(c, r, 328);
  const D = on(c, r, 56);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="四角形 ABCD と対角線 AC、BD。円はかかれていない。角 ABD と角 ACD はどちらも 34 度。角 BAC は 52 度。角 BDC ははてなのまま"
    >
      <polygon points={[A, B, C, D].map((p) => `${p[0]},${p[1]}`).join(" ")} fill="none" stroke={STROKE} strokeWidth="1.5" />
      <Seg a={A} b={C} w={1.3} />
      <Seg a={B} b={D} w={1.3} />
      <Arc v={B} p1={A} p2={D} r={30} />
      <Arc v={C} p1={A} p2={D} r={30} />
      <Arc v={A} p1={B} p2={C} r={26} />
      <Arc v={D} p1={B} p2={C} r={26} />
      <Val p={inside(B, A, D, 48)} t="34°" />
      <Val p={inside(C, A, D, 48)} t="34°" />
      <Val p={inside(A, B, C, 44)} t="52°" />
      <Val p={inside(D, B, C, 42)} t="?" />
      <Name p={A} t="A" c={c} />
      <Name p={B} t="B" c={c} />
      <Name p={C} t="C" c={c} />
      <Name p={D} t="D" c={c} />
      <text x={180} y={243} fontSize="11" fill={MUTED} textAnchor="middle">円はかかれていない。等しい 2 つの角は何を教える？ ∠BDC は？</text>
    </svg>
  );
}

/** 系列43 step10：円 O に内接する △ABC。∠BAC＝64°、∠OBC は「?」。 */
export function Ms43Circum() {
  const O: Pt = [180, 116];
  const r = 95;
  const A = on(O, r, 98);
  const B = on(O, r, 206);
  const C = on(O, r, 334);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="円 O に内接する三角形 ABC。O と B、O と C を結ぶ。角 BAC は 64 度。角 OBC ははてなのまま"
    >
      <circle cx={O[0]} cy={O[1]} r={r} fill="none" stroke={STROKE} strokeWidth="1.5" />
      <polygon points={[A, B, C].map((p) => `${p[0]},${p[1]}`).join(" ")} fill="none" stroke={STROKE} strokeWidth="1.5" />
      <Seg a={O} b={B} color={MUTED} w={1.3} />
      <Seg a={O} b={C} color={MUTED} w={1.3} />
      <Arc v={A} p1={B} p2={C} r={26} />
      <Arc v={B} p1={O} p2={C} r={30} />
      <Val p={inside(A, B, C, 42)} t="64°" />
      <Val p={inside(B, O, C, 46)} t="?" />
      <Dot p={O} />
      <Name p={O} t="O" c={[O[0], O[1] + 1]} d={14} />
      <Name p={A} t="A" c={O} />
      <Name p={B} t="B" c={O} />
      <Name p={C} t="C" c={O} />
      <text x={180} y={243} fontSize="11" fill={MUTED} textAnchor="middle">角の値は 1 つだけ。∠OBC は？</text>
    </svg>
  );
}

/** 系列43 derivation：中心が円周角の辺の上・内側・外側の 3 つの場合（直径 PQ を点線で）。 */
export function Ms43ThreeCases() {
  const r = 58;
  const cy = 100;
  const cases: { c: Pt; p: number; a: number; b: number; label: string; diam: boolean }[] = [
    { c: [95, cy], p: 180, a: 0, b: 70, label: "中心が辺の上", diam: false },
    { c: [270, cy], p: -90, a: 140, b: 30, label: "中心が内側", diam: true },
    { c: [445, cy], p: -90, a: 62, b: 18, label: "中心が外側", diam: true },
  ];
  return (
    <svg
      viewBox="0 0 540 200"
      className="w-full h-auto"
      style={{ maxWidth: 540 }}
      role="img"
      aria-label="3 つの円。左は円周角 APB の辺 PA が直径で、中心 O がその辺の上にある場合。中は中心 O が角 APB の内側にある場合。右は中心 O が角 APB の外側にある場合。中と右には、P から中心を通る直径 PQ が点線でひいてある"
    >
      {cases.map(({ c, p, a, b, label, diam }) => {
        const P = on(c, r, p);
        const A = on(c, r, a);
        const B = on(c, r, b);
        const Q = on(c, r, p + 180);
        return (
          <g key={label}>
            <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={STROKE} strokeWidth="1.4" />
            <Seg a={P} b={A} w={1.4} />
            <Seg a={P} b={B} w={1.4} />
            <Seg a={c} b={A} color={ACCENT} w={1.3} />
            <Seg a={c} b={B} color={ACCENT} w={1.3} />
            {diam && <Seg a={P} b={Q} color={MUTED} w={1.2} dash="4 3" />}
            <Dot p={c} />
            <Name p={P} t="P" c={c} d={11} />
            <Name p={A} t="A" c={c} d={11} />
            <Name p={B} t="B" c={c} d={11} />
            {diam && <Name p={Q} t="Q" c={c} d={11} />}
            <text x={c[0]} y={190} fontSize="12" fill={MUTED} textAnchor="middle">{label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** 辞書「円周角の定理の逆」：線分 AB を同じ側から 63° で見込む 2 点 C、P は、A、B と同じ円の上（円は点線）。 */
export function Ms43ConverseIdea() {
  const c: Pt = [180, 112];
  const r = 92;
  const A = on(c, r, 207);
  const B = on(c, r, 333);
  const C = on(c, r, 110);
  const P = on(c, r, 60);
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="線分 AB の同じ側に点 C と点 P。角 ACB と角 APB はどちらも 63 度。4 点 A、B、C、P を通る円が点線でかいてある"
    >
      <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="5 4" />
      <Seg a={A} b={B} />
      <Seg a={C} b={A} w={1.3} />
      <Seg a={C} b={B} w={1.3} />
      <Seg a={P} b={A} w={1.3} />
      <Seg a={P} b={B} w={1.3} />
      <Arc v={C} p1={A} p2={B} r={24} />
      <Arc v={P} p1={A} p2={B} r={24} />
      <Val p={inside(C, A, B, 40)} t="63°" />
      <Val p={inside(P, A, B, 40)} t="63°" />
      <Name p={A} t="A" c={c} />
      <Name p={B} t="B" c={c} />
      <Name p={C} t="C" c={c} />
      <Name p={P} t="P" c={c} />
      <text x={180} y={224} fontSize="11" fill={MUTED} textAnchor="middle">同じ側から等しい角で見込む 2 点は、A、B と同じ円の上</text>
    </svg>
  );
}

