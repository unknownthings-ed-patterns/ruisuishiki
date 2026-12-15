/**
 * 中学幾何 系列33「立体の表面積と体積」の図（背骨 docs/middle_geo_taikei1_design.md 系列33）。
 *
 * step に置く図：<<MS33_PRISM>>（step1）・<<MS33_PYRAMID>>（step2）・<<MS33_CONE_NET>>（step5）・
 *   <<MS33_SPHERE>>（step7）・<<MS33_SPIN>>（step9）・<<MS33_CUT_CUBE>>（step10）。
 * derivation と辞書で使う図：<<MS33_STACK>>（辞書「体積」）・<<MS33_SPLIT>>（辞書「錐体」）・
 *   <<MS33_SLICE>>（辞書「球」）・<<MS33_CONE_PARTS>>（辞書「母線」「表面積」）。
 *   この 4 つは文字（S・h・r・ℓ）だけで、step の値を書かない。
 * step に置く図には、問うている値（体積・表面積・高さ・半径）を書かない。
 *
 * 立体は斜投影（奥行き y を右上へ 0.433・0.25 の割合でずらす）。座標は単位長で持ち、s 倍して置く。
 */

type P3 = [number, number, number];

/** 斜投影：(x, y, z) → SVG 座標。y は奥行き（右上へ）、z は高さ（上へ）。 */
function oblique(ox: number, oy: number, s: number) {
  return ([x, y, z]: P3): [number, number] => [ox + s * (x + 0.433 * y), oy - s * (z + 0.25 * y)];
}

function pts(list: [number, number][]) {
  return list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
}

/** 系列33 step1：底面 1 辺 5 cm の正方形、高さ 6 cm の正四角柱。体積は「?」。 */
export function Ms33Prism() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const P = oblique(105, 200, 22);
  const a = 5;
  const h = 6;
  const v = (x: number, y: number, z: number) => P([x, y, z]);
  const solid: [P3, P3][] = [
    [[0, 0, 0], [a, 0, 0]], [[a, 0, 0], [a, a, 0]],
    [[0, 0, h], [a, 0, h]], [[a, 0, h], [a, a, h]], [[a, a, h], [0, a, h]], [[0, a, h], [0, 0, h]],
    [[0, 0, 0], [0, 0, h]], [[a, 0, 0], [a, 0, h]], [[a, a, 0], [a, a, h]],
  ];
  const hidden: [P3, P3][] = [
    [[0, a, 0], [0, 0, 0]], [[0, a, 0], [a, a, 0]], [[0, a, 0], [0, a, h]],
  ];
  const [bx0, by0] = v(0, 0, 0);
  const [bx1] = v(a, 0, 0);
  const [rx, ry] = v(a, a / 2, 0);
  const [hx, hy] = v(a, 0, h / 2);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="正四角柱の見取図。底面は 1 辺 5 センチメートルの正方形で、高さは 6 センチメートル。底面には色がついていて、体積ははてなのまま"
    >
      <polygon points={pts([v(0, 0, 0), v(a, 0, 0), v(a, a, 0), v(0, a, 0)])} fill={fill} />
      {[1, 2, 3, 4, 5].map((k) => (
        <polyline
          key={k}
          points={pts([v(0, 0, k), v(a, 0, k), v(a, a, k)])}
          fill="none"
          stroke={muted}
          strokeWidth="0.6"
          strokeDasharray="2 3"
        />
      ))}
      {solid.map(([p, q], i) => {
        const [x1, y1] = P(p);
        const [x2, y2] = P(q);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1.6" />;
      })}
      {hidden.map(([p, q], i) => {
        const [x1, y1] = P(p);
        const [x2, y2] = P(q);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1" strokeDasharray="4 3" />;
      })}
      <text x={(bx0 + bx1) / 2} y={by0 + 18} fontSize="13" fill={stroke} textAnchor="middle">5 cm</text>
      <text x={rx + 22} y={ry + 6} fontSize="13" fill={stroke} textAnchor="start">5 cm</text>
      <text x={hx + 8} y={hy + 4} fontSize="13" fill={stroke} textAnchor="start">6 cm</text>
      <text x={300} y={60} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">体積は？</text>
      <text x={180} y={240} fontSize="11" fill={muted} textAnchor="middle">底面と同じ正方形を、高さの分だけ重ねると？</text>
    </svg>
  );
}

/** 系列33 step2：step1 の正四角柱（うすい点線）と、同じ底面・同じ高さの正四角錐。体積は「?」。 */
export function Ms33Pyramid() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const P = oblique(105, 200, 22);
  const a = 5;
  const h = 6;
  const v = (x: number, y: number, z: number) => P([x, y, z]);
  const top: P3 = [a / 2, a / 2, h];
  const prism: [P3, P3][] = [
    [[0, 0, h], [a, 0, h]], [[a, 0, h], [a, a, h]], [[a, a, h], [0, a, h]], [[0, a, h], [0, 0, h]],
    [[0, 0, 0], [0, 0, h]], [[a, 0, 0], [a, 0, h]], [[a, a, 0], [a, a, h]], [[0, a, 0], [0, a, h]],
  ];
  const solid: [P3, P3][] = [
    [[0, 0, 0], [a, 0, 0]], [[a, 0, 0], [a, a, 0]],
    [top, [0, 0, 0]], [top, [a, 0, 0]], [top, [a, a, 0]],
  ];
  const hidden: [P3, P3][] = [
    [[0, a, 0], [0, 0, 0]], [[0, a, 0], [a, a, 0]], [top, [0, a, 0]],
  ];
  const [bx0, by0] = v(0, 0, 0);
  const [bx1] = v(a, 0, 0);
  const [rx, ry] = v(a, a / 2, 0);
  const [tx, ty] = P(top);
  const [cx, cy] = v(a / 2, a / 2, 0);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="前の問題の正四角柱を点線でかき、その中に、同じ底面と同じ高さの正四角錐をかいた図。底面は 1 辺 5 センチメートルの正方形、頂点から底面までの高さは 6 センチメートル。四角錐の体積ははてなのまま"
    >
      <polygon points={pts([v(0, 0, 0), v(a, 0, 0), v(a, a, 0), v(0, a, 0)])} fill={fill} />
      {prism.map(([p, q], i) => {
        const [x1, y1] = P(p);
        const [x2, y2] = P(q);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={muted} strokeWidth="0.9" strokeDasharray="2 3" />;
      })}
      <line x1={tx} y1={ty} x2={cx} y2={cy} stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
      {solid.map(([p, q], i) => {
        const [x1, y1] = P(p);
        const [x2, y2] = P(q);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1.7" />;
      })}
      {hidden.map(([p, q], i) => {
        const [x1, y1] = P(p);
        const [x2, y2] = P(q);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth="1" strokeDasharray="4 3" />;
      })}
      <text x={(bx0 + bx1) / 2} y={by0 + 18} fontSize="13" fill={stroke} textAnchor="middle">5 cm</text>
      <text x={rx + 22} y={ry + 6} fontSize="13" fill={stroke} textAnchor="start">5 cm</text>
      <text x={cx + 6} y={(ty + cy) / 2 + 22} fontSize="13" fill={accent} textAnchor="start">6 cm</text>
      <text x={300} y={60} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">体積は？</text>
      <text x={180} y={240} fontSize="11" fill={muted} textAnchor="middle">同じ底面・同じ高さの柱の、何分のいくつ？</text>
    </svg>
  );
}

/** 系列33 step5：円錐の展開図。側面は半径 11（母線）のおうぎ形、底面は半径 3 の円。表面積は「?」。 */
export function Ms33ConeNet() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const s = 10.5;
  const R = 11;
  const r = 3;
  const cx = 180;
  const cy = 25;
  const theta = (360 * r) / R; // 中心角（弧 = 底面の円周 から決まる。図には書かない）
  const a0 = ((90 - theta / 2) * Math.PI) / 180;
  const a1 = ((90 + theta / 2) * Math.PI) / 180;
  const x0 = cx + R * s * Math.cos(a0);
  const y0 = cy + R * s * Math.sin(a0);
  const x1 = cx + R * s * Math.cos(a1);
  const y1 = cy + R * s * Math.sin(a1);
  const ccy = cy + R * s + r * s;
  return (
    <svg
      viewBox="0 0 360 240"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="円錐の展開図。上に、半径が母線 11 センチメートルのおうぎ形があり、その弧に、半径 3 センチメートルの円が下から接している。全体の面積ははてなのまま"
    >
      <path
        d={`M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R * s} ${R * s} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`}
        fill={fill}
        stroke={accent}
        strokeWidth="1.8"
      />
      <circle cx={cx} cy={ccy} r={r * s} fill={fill} stroke={accent} strokeWidth="1.8" />
      <line x1={cx} y1={ccy} x2={cx + r * s} y2={ccy} stroke={stroke} strokeWidth="1.2" />
      <circle cx={cx} cy={ccy} r="2" fill={stroke} />
      <text x={cx + (r * s) / 2} y={ccy - 5} fontSize="12" fill={stroke} textAnchor="middle">3 cm</text>
      <text x={(cx + x1) / 2 - 12} y={(cy + y1) / 2} fontSize="13" fill={stroke} textAnchor="end">11 cm</text>
      <text x={cx} y={cy + 70} fontSize="12" fill={muted} textAnchor="middle">側面</text>
      <text x={cx + 50} y={ccy + 20} fontSize="12" fill={muted} textAnchor="start">底面</text>
      <text x={300} y={40} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">表面積は？</text>
      <text x={180} y={234} fontSize="11" fill={muted} textAnchor="middle">おうぎ形の弧と、底面の円周の長さは？</text>
    </svg>
  );
}

/** 系列33 step7：半径 9 cm の球と、それがぴったり入る円柱（底面の半径 9・高さ 18）。球の体積は「?」。 */
export function Ms33Sphere() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 16%, transparent)";
  const cx = 170;
  const cy = 120;
  const R = 80;
  const e = 18; // 楕円のたての半径
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="円柱の中に、球がぴったり入っている図。球の半径は 9 センチメートル。円柱の底面の半径も 9 センチメートルで、高さは球の直径と同じ。球の体積ははてなのまま"
    >
      {/* 円柱 */}
      <ellipse cx={cx} cy={cy - R} rx={R} ry={e} fill="none" stroke={muted} strokeWidth="1.2" />
      <path d={`M ${cx - R} ${cy + R} A ${R} ${e} 0 0 0 ${cx + R} ${cy + R}`} fill="none" stroke={muted} strokeWidth="1.2" />
      <path d={`M ${cx - R} ${cy + R} A ${R} ${e} 0 0 1 ${cx + R} ${cy + R}`} fill="none" stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
      <line x1={cx - R} y1={cy - R} x2={cx - R} y2={cy + R} stroke={muted} strokeWidth="1.2" />
      <line x1={cx + R} y1={cy - R} x2={cx + R} y2={cy + R} stroke={muted} strokeWidth="1.2" />
      {/* 球 */}
      <circle cx={cx} cy={cy} r={R} fill={fill} stroke={accent} strokeWidth="2" />
      <path d={`M ${cx - R} ${cy} A ${R} ${e} 0 0 0 ${cx + R} ${cy}`} fill="none" stroke={accent} strokeWidth="1" />
      <path d={`M ${cx - R} ${cy} A ${R} ${e} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={accent} strokeWidth="0.8" strokeDasharray="4 3" />
      <circle cx={cx} cy={cy} r="2.5" fill={stroke} />
      <line x1={cx} y1={cy} x2={cx + R * Math.cos(-0.6)} y2={cy + R * Math.sin(-0.6)} stroke={stroke} strokeWidth="1.3" />
      <text x={cx + 36} y={cy - 32} fontSize="13" fill={stroke} textAnchor="start">9 cm</text>
      <text x={cx} y={cy + 40} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">体積は？</text>
      <text x={cx + R + 8} y={cy + R - 10} fontSize="11" fill={muted} textAnchor="start">円柱</text>
      <text x={180} y={244} fontSize="11" fill={muted} textAnchor="middle">球は、ぴったり入る円柱の 2/3</text>
    </svg>
  );
}

/** 系列33 step9：直角をはさむ 2 辺が 4 cm と 9 cm の直角三角形。長いほうの辺（9 cm）を軸に回す。体積は「?」。 */
export function Ms33Spin() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 18%, transparent)";
  const u = 18;
  const ax = 160; // 軸の x
  const top = 30;
  const bot = top + 9 * u; // 192
  const right = ax + 4 * u; // 232
  const left = ax - 4 * u;
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="直角三角形。直角をはさむ 2 辺は、たて 9 センチメートルと、よこ 4 センチメートル。たての辺を延ばした直線が回転の軸で、三角形がそのまわりを 1 回転する矢印がある。うすい点線で、回ってできる立体の輪郭がかいてある。体積ははてなのまま"
    >
      {/* 回ってできる立体の輪郭（うすい点線） */}
      <line x1={ax} y1={top} x2={left} y2={bot} stroke={muted} strokeWidth="0.9" strokeDasharray="3 3" />
      <ellipse cx={ax} cy={bot} rx={4 * u} ry={14} fill="none" stroke={muted} strokeWidth="0.9" strokeDasharray="3 3" />
      {/* 軸 */}
      <line x1={ax} y1={top - 18} x2={ax} y2={bot + 30} stroke={stroke} strokeWidth="1" strokeDasharray="8 3 2 3" />
      <text x={ax} y={top - 22} fontSize="11" fill={muted} textAnchor="middle">軸</text>
      {/* 三角形 */}
      <polygon points={`${ax},${top} ${ax},${bot} ${right},${bot}`} fill={fill} stroke={accent} strokeWidth="2" />
      <polyline points={`${ax},${bot - 10} ${ax + 10},${bot - 10} ${ax + 10},${bot}`} fill="none" stroke={stroke} strokeWidth="1" />
      <text x={ax - 8} y={(top + bot) / 2} fontSize="13" fill={stroke} textAnchor="end">9 cm</text>
      <text x={(ax + right) / 2} y={bot + 20} fontSize="13" fill={stroke} textAnchor="middle">4 cm</text>
      {/* 回転の矢印 */}
      <path d={`M ${ax - 26} ${top + 34} A 26 7 0 1 0 ${ax + 22} ${top + 30}`} fill="none" stroke={accent} strokeWidth="1.3" />
      <polygon points={`${ax + 22},${top + 30} ${ax + 14},${top + 26} ${ax + 16},${top + 35}`} fill={accent} />
      <text x={300} y={70} fontSize="15" fill={accent} textAnchor="middle" fontWeight="700">体積は？</text>
      <text x={180} y={244} fontSize="11" fill={muted} textAnchor="middle">底面の半径はどれ？ 高さはどれ？</text>
    </svg>
  );
}

/** 系列33 step10：1 辺 6 cm の立方体。各頂点で、そこに集まる 3 辺の中点を通る平面で切り落とす。残りの体積は「?」。 */
export function Ms33CutCube() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 22%, transparent)";
  const P = oblique(95, 205, 23);
  const a = 6;
  const m = a / 2;
  const corners: P3[] = [];
  for (const x of [0, a]) for (const y of [0, a]) for (const z of [0, a]) corners.push([x, y, z]);
  const hiddenCorner = (c: P3) => c[0] === 0 && c[1] === a && c[2] === 0;
  const edges: [P3, P3][] = [];
  for (let i = 0; i < corners.length; i++)
    for (let j = i + 1; j < corners.length; j++) {
      const [p, q] = [corners[i], corners[j]];
      const diff = Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]);
      if (diff === a) edges.push([p, q]);
    }
  // 見える 3 面（手前 y=0・右 x=a・上 z=a）に、辺の中点を結ぶ正方形と、4 すみの直角三角形（切り落とす部分の面）をかく
  const faces: ((u: number, w: number) => P3)[] = [
    (u, w) => [u, 0, w],
    (u, w) => [a, u, w],
    (u, w) => [u, w, a],
  ];
  const cornerTris: [number, number][][] = [];
  const diamonds: [number, number][][] = [];
  for (const F of faces) {
    diamonds.push([F(m, 0), F(a, m), F(m, a), F(0, m)].map((q) => P(q)));
    for (const [cu, cw] of [[0, 0], [a, 0], [a, a], [0, a]] as [number, number][]) {
      cornerTris.push([F(cu, cw), F(m, cw), F(cu, m)].map((q) => P(q)));
    }
  }
  const [bx0, by0] = P([0, 0, 0]);
  const [bx1] = P([a, 0, 0]);
  const [hx, hy] = P([a, a, a * 0.25]);
  return (
    <svg
      viewBox="0 0 360 250"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="1 辺 6 センチメートルの立方体。見えている 3 つの面それぞれに、辺の中点を結んだ正方形がかいてあり、面の 4 すみの直角三角形に色がついている。各頂点で、そこに集まる 3 本の辺の中点を通る平面で角を切り落とす。残りの立体の体積ははてなのまま"
    >
      {cornerTris.map((t, i) => (
        <polygon key={i} points={pts(t)} fill={fill} stroke="none" />
      ))}
      {edges.map(([p, q], i) => {
        const [x1, y1] = P(p);
        const [x2, y2] = P(q);
        const hid = hiddenCorner(p) || hiddenCorner(q);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={hid ? muted : stroke}
            strokeWidth={hid ? 0.9 : 1.4}
            strokeDasharray={hid ? "4 3" : undefined}
          />
        );
      })}
      {diamonds.map((d, i) => (
        <polygon key={i} points={pts(d)} fill="none" stroke={accent} strokeWidth="1.6" />
      ))}
      {edges
        .filter(([p, q]) => !hiddenCorner(p) && !hiddenCorner(q))
        .map(([p, q], i) => {
          const [x, y] = P([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]);
          return <circle key={i} cx={x} cy={y} r="2.2" fill={accent} />;
        })}
      <text x={(bx0 + bx1) / 2} y={by0 + 18} fontSize="13" fill={stroke} textAnchor="middle">6 cm</text>
      <text x={hx + 8} y={hy + 4} fontSize="13" fill={stroke} textAnchor="start">6 cm</text>
      <text x={50} y={36} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">残りの</text>
      <text x={50} y={54} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">体積は？</text>
      <text x={180} y={244} fontSize="11" fill={muted} textAnchor="middle">切り落とす角の 1 つは、どんな立体？</text>
    </svg>
  );
}

/** derivation・辞書「体積」：底面積 S の板を高さ h まで積み重ねた三角柱（文字だけ）。 */
export function Ms33Stack() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 18%, transparent)";
  const P = oblique(110, 195, 24);
  const base: P3[] = [[0, 0, 0], [5, 0, 0], [2, 4, 0]];
  const h = 5;
  const lift = (p: P3, z: number): P3 => [p[0], p[1], z];
  const layers = [1, 2, 3, 4];
  return (
    <svg
      viewBox="0 0 360 240"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="三角形の底面をもつ三角柱。底面と同じ三角形の板が、高さの方向に何枚も重なっている。底面積は S、高さは h"
    >
      <polygon points={pts(base.map((p) => P(p)))} fill={fill} stroke={accent} strokeWidth="1.6" />
      {layers.map((z) => (
        <polygon key={z} points={pts(base.map((p) => P(lift(p, z))))} fill="none" stroke={muted} strokeWidth="0.8" />
      ))}
      <polygon points={pts(base.map((p) => P(lift(p, h))))} fill="none" stroke={stroke} strokeWidth="1.6" />
      {base.map((p, i) => {
        const [x1, y1] = P(p);
        const [x2, y2] = P(lift(p, h));
        const hid = i === 2;
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={hid ? 1 : 1.6} strokeDasharray={hid ? "4 3" : undefined} />
        );
      })}
      <text x={P([2.3, 1.2, 0])[0]} y={P([2.3, 1.2, 0])[1] + 5} fontSize="14" fill={accent} textAnchor="middle" fontWeight="700">S</text>
      <text x={P([5, 0, h / 2])[0] + 10} y={P([5, 0, h / 2])[1] + 5} fontSize="14" fill={stroke} textAnchor="start">h</text>
      <text x={180} y={232} fontSize="11" fill={muted} textAnchor="middle">底面積 S の板を、高さ h まで重ねる</text>
    </svg>
  );
}

/** derivation・辞書「錐体」：三角柱 ABC-DEF を、体積の等しい 3 つの三角錐に分ける（分解図）。 */
export function Ms33Split() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fills = [
    "color-mix(in oklch, var(--accent) 22%, transparent)",
    "color-mix(in oklch, var(--accent) 12%, transparent)",
    "color-mix(in oklch, var(--muted) 22%, transparent)",
  ];
  const s = 17;
  const V: Record<string, P3> = {
    A: [0, 0, 0], B: [4, 0, 0], C: [1.5, 3, 0],
    D: [0, 0, 5], E: [4, 0, 5], F: [1.5, 3, 5],
  };
  const pieces: { names: string[]; ox: number }[] = [
    { names: ["A", "B", "C", "F"], ox: 160 },
    { names: ["A", "B", "E", "F"], ox: 280 },
    { names: ["A", "D", "E", "F"], ox: 400 },
  ];
  const prismP = oblique(30, 175, s);
  const prismEdges = ["AB", "BC", "CA", "DE", "EF", "FD", "AD", "BE", "CF"];
  const label = (Pf: (p: P3) => [number, number], n: string) => {
    const [x, y] = Pf(V[n]);
    const dx = n === "A" || n === "D" ? -10 : n === "C" || n === "F" ? 6 : 8;
    const dy = n === "D" || n === "F" || n === "E" ? -5 : 14;
    return (
      <text key={n} x={x + dx} y={y + dy} fontSize="11" fill={stroke} textAnchor="middle">{n}</text>
    );
  };
  return (
    <svg
      viewBox="0 0 520 220"
      className="w-full h-auto"
      style={{ maxWidth: 520 }}
      role="img"
      aria-label="左に三角柱 A B C D E F。右に、それを 3 つの三角錐に分けた図。1 つ目は A B C F、2 つ目は A B E F、3 つ目は A D E F"
    >
      {prismEdges.map((e, i) => {
        const [x1, y1] = prismP(V[e[0]]);
        const [x2, y2] = prismP(V[e[1]]);
        const hid = e === "CA" || e === "BC" || e === "CF";
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={hid ? 0.9 : 1.5} strokeDasharray={hid ? "4 3" : undefined} />;
      })}
      {["A", "B", "C", "D", "E", "F"].map((n) => label(prismP, n))}
      <text x={135} y={115} fontSize="20" fill={muted} textAnchor="middle">→</text>
      {pieces.map(({ names, ox }, k) => {
        const Pf = oblique(ox, 175, s);
        const faces: string[][] = [
          [names[0], names[1], names[2]],
          [names[0], names[1], names[3]],
          [names[0], names[2], names[3]],
          [names[1], names[2], names[3]],
        ];
        const es: [string, string][] = [];
        for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) es.push([names[i], names[j]]);
        return (
          <g key={k}>
            {faces.map((f, i) => (
              <polygon key={i} points={pts(f.map((n) => Pf(V[n])))} fill={fills[k]} stroke="none" />
            ))}
            {es.map(([p, q], i) => {
              const [x1, y1] = Pf(V[p]);
              const [x2, y2] = Pf(V[q]);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth="1.3" />;
            })}
            {names.map((n) => label(Pf, n))}
          </g>
        );
      })}
      <text x={260} y={212} fontSize="11" fill={muted} textAnchor="middle">三角柱は、体積の等しい 3 つの三角錐に分かれる</text>
    </svg>
  );
}

/** derivation・辞書「球」：半球と「円柱から円錐を除いた立体」の縦の断面（右半分）。高さ h の切り口をくらべる。 */
export function Ms33Slice() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  const R = 110;
  const by = 175; // 底の y
  const hh = 0.55; // 切る高さ（r に対する割合）
  const yh = by - R * hh;
  const L1 = 40; // 左の軸
  const L2 = 220; // 右の軸
  const half = R * Math.sqrt(1 - hh * hh);
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="左は半径 r の半球を、軸をふくむ平面で切った断面の右半分（四分円）。右は、底面の半径 r・高さ r の円柱から、底に頂点をもつ円錐をくり抜いた立体の断面の右半分。どちらも底から高さ h のところに水平な線が引いてあり、左の切り口の半径と、右の切り口の輪の内側の半径 h と外側の半径 r が示されている"
    >
      {/* 左：半球 */}
      <path d={`M ${L1} ${by} L ${L1 + R} ${by} A ${R} ${R} 0 0 0 ${L1} ${by - R} Z`} fill={fill} stroke={accent} strokeWidth="1.6" />
      <line x1={L1} y1={by + 8} x2={L1} y2={by - R - 10} stroke={stroke} strokeWidth="1" strokeDasharray="8 3 2 3" />
      <line x1={L1} y1={yh} x2={L1 + half} y2={yh} stroke={stroke} strokeWidth="2.2" />
      <line x1={L1} y1={by} x2={L1 + half} y2={yh} stroke={muted} strokeWidth="0.9" strokeDasharray="3 3" />
      <text x={L1 + half / 2 + 8} y={(by + yh) / 2 + 18} fontSize="12" fill={muted}>r</text>
      <text x={L1 - 6} y={(by + yh) / 2 + 4} fontSize="12" fill={stroke} textAnchor="end">h</text>
      <text x={L1 + R / 2} y={by + 20} fontSize="12" fill={stroke} textAnchor="middle">r</text>
      <text x={L1 + R / 2} y={by + 38} fontSize="11" fill={muted} textAnchor="middle">半球</text>
      {/* 右：円柱 − 円錐 */}
      <path d={`M ${L2} ${by} L ${L2 + R} ${by} L ${L2 + R} ${by - R} L ${L2} ${by - R} Z`} fill={fill} stroke={accent} strokeWidth="1.6" />
      <path d={`M ${L2} ${by} L ${L2 + R} ${by - R} L ${L2} ${by - R} Z`} fill="var(--background)" stroke={accent} strokeWidth="1.2" />
      <line x1={L2} y1={by + 8} x2={L2} y2={by - R - 10} stroke={stroke} strokeWidth="1" strokeDasharray="8 3 2 3" />
      <line x1={L2 + R * hh} y1={yh} x2={L2 + R} y2={yh} stroke={stroke} strokeWidth="2.2" />
      <line x1={L2} y1={yh} x2={L2 + R * hh} y2={yh} stroke={muted} strokeWidth="0.9" strokeDasharray="3 3" />
      <text x={L2 + (R * hh) / 2} y={yh - 6} fontSize="12" fill={muted} textAnchor="middle">h</text>
      <text x={L2 + R + 6} y={(by + by - R) / 2 + 4} fontSize="12" fill={stroke}>r</text>
      <text x={L2 + R / 2} y={by + 20} fontSize="12" fill={stroke} textAnchor="middle">r</text>
      <text x={L2 + R / 2} y={by + 38} fontSize="11" fill={muted} textAnchor="middle">円柱 − 円錐</text>
      <text x={180} y={20} fontSize="11" fill={muted} textAnchor="middle">高さ h で切った切り口の面積は、左右で等しい？</text>
    </svg>
  );
}

/** 辞書「母線」「表面積」：円錐（半径 r・母線 ℓ）と、その展開図（文字だけ）。 */
export function Ms33ConeParts() {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const fill = "color-mix(in oklch, var(--accent) 14%, transparent)";
  // 左：円錐
  const cx = 80;
  const ty = 40;
  const by = 170;
  const r = 50;
  // 右：展開図（ℓ : r = 5 : 2 として描く）
  const s = 17;
  const L = 5;
  const rr = 2;
  const theta = (360 * rr) / L;
  const nx = 262;
  const ny = 22;
  const a0 = ((90 - theta / 2) * Math.PI) / 180;
  const a1 = ((90 + theta / 2) * Math.PI) / 180;
  const x0 = nx + L * s * Math.cos(a0);
  const y0 = ny + L * s * Math.sin(a0);
  const x1 = nx + L * s * Math.cos(a1);
  const y1 = ny + L * s * Math.sin(a1);
  const ccy = ny + L * s + rr * s;
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="左に円錐の見取図。頂点から底面の円周まで引いた線分が母線 ℓ、底面の半径が r。右にその展開図。側面は半径 ℓ のおうぎ形、底面は半径 r の円。おうぎ形の弧と底面の円周は同じ長さ"
    >
      <path d={`M ${cx - r} ${by} A ${r} 12 0 0 0 ${cx + r} ${by}`} fill="none" stroke={stroke} strokeWidth="1.4" />
      <path d={`M ${cx - r} ${by} A ${r} 12 0 0 1 ${cx + r} ${by}`} fill="none" stroke={stroke} strokeWidth="0.9" strokeDasharray="4 3" />
      <line x1={cx} y1={ty} x2={cx - r} y2={by} stroke={stroke} strokeWidth="1.4" />
      <line x1={cx} y1={ty} x2={cx + r} y2={by} stroke={accent} strokeWidth="2.2" />
      <line x1={cx} y1={by} x2={cx + r} y2={by} stroke={stroke} strokeWidth="1.1" />
      <circle cx={cx} cy={by} r="2" fill={stroke} />
      <text x={cx + r / 2 + 10} y={(ty + by) / 2} fontSize="13" fill={accent} fontWeight="700">ℓ</text>
      <text x={cx + r / 2} y={by - 5} fontSize="12" fill={stroke} textAnchor="middle">r</text>
      <text x={cx} y={by + 32} fontSize="11" fill={muted} textAnchor="middle">母線 ℓ</text>
      <text x={152} y={118} fontSize="18" fill={muted} textAnchor="middle">→</text>
      <path
        d={`M ${nx} ${ny} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${L * s} ${L * s} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`}
        fill={fill}
        stroke={accent}
        strokeWidth="1.6"
      />
      <circle cx={nx} cy={ccy} r={rr * s} fill={fill} stroke={accent} strokeWidth="1.6" />
      <line x1={nx} y1={ccy} x2={nx + rr * s} y2={ccy} stroke={stroke} strokeWidth="1.1" />
      <text x={nx + (rr * s) / 2} y={ccy - 4} fontSize="12" fill={stroke} textAnchor="middle">r</text>
      <text x={(nx + x1) / 2 - 8} y={(ny + y1) / 2} fontSize="13" fill={accent} textAnchor="end" fontWeight="700">ℓ</text>
      <text x={180} y={224} fontSize="11" fill={muted} textAnchor="middle">おうぎ形の弧の長さ ＝ 底面の円周の長さ</text>
    </svg>
  );
}
