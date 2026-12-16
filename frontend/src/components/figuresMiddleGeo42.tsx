/**
 * 中学幾何 系列42「相似の利用」の図（背骨 docs/middle_geo_taikei2_design.md 系列42）。
 * マーカー：<<MS42_MAP>>（step1）・<<MS42_MIRROR>>（step4）・<<MS42_PINHOLE>>（step5）・
 *           <<MS42_RIVER>>（step10）。derivation でも同じ図を使う。
 * <<MS42_SCALE_COPY>> は辞書「縮尺」「縮図」用（step には置かない。値は 40 m・30 m・1/1000 で、系列の答えと重ならない）。
 * 座標は scratchpad/geo/check42.py で検算した点を置く。鏡と川の図は縦横同じ倍率（1 m を一定の画素）なので、
 * 鏡のところの 2 つの角が等しいこと・T、B、D が一直線に並ぶことが図の上でも成り立つ。
 * 小さな穴の図だけは、実際の割合（250 : 1）では描けないので縮めて描き、図にそう書く（光の線は直線のまま）。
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

/** 直角の印。(x, y) が頂点、(ux, uy)・(vx, vy) は 2 辺の向きの単位ベクトル（画面座標）。 */
const RightMark = ({ x, y, ux, uy, vx, vy, s = 9 }: { x: number; y: number; ux: number; uy: number; vx: number; vy: number; s?: number }) => (
  <polyline
    points={`${x + ux * s},${y + uy * s} ${x + (ux + vx) * s},${y + (uy + vy) * s} ${x + vx * s},${y + vy * s}`}
    fill="none"
    stroke={stroke}
    strokeWidth="1"
  />
);

/** 系列42 step1：縮尺 1/500 の地図。地図の上の 2 地点のあいだが 6 cm、実際の長さは「?」。 */
export function Ms42Map() {
  const P = { x: 90, y: 120 };
  const Q = { x: 270, y: 120 };
  return (
    <svg
      viewBox="0 0 360 230"
      className="w-full h-auto"
      style={{ maxWidth: 360 }}
      role="img"
      aria-label="縮尺 500 分の 1 の地図。地図の上の 2 つの地点 P と Q のあいだは 6 センチメートル。実際の長さははてなのまま"
    >
      <rect x={20} y={20} width={320} height={170} rx={6} fill={fill2} stroke={stroke} strokeWidth="1.2" />
      {/* 道 */}
      <line x1={20} y1={120} x2={340} y2={120} stroke="#fff" strokeWidth="10" opacity="0.9" />
      <line x1={180} y1={20} x2={180} y2={190} stroke="#fff" strokeWidth="8" opacity="0.9" />
      {/* 建物 */}
      <rect x={40} y={40} width={50} height={40} fill="none" stroke={muted} strokeWidth="1" />
      <rect x={220} y={45} width={70} height={35} fill="none" stroke={muted} strokeWidth="1" />
      <rect x={60} y={140} width={60} height={32} fill="none" stroke={muted} strokeWidth="1" />
      <rect x={230} y={140} width={40} height={36} fill="none" stroke={muted} strokeWidth="1" />
      {/* 測る線分 */}
      <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke={accent} strokeWidth="2.6" />
      <Pt x={P.x} y={P.y} label="P" dy={-10} />
      <Pt x={Q.x} y={Q.y} label="Q" dy={-10} />
      <text x={180} y={108} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">地図の上で 6 cm</text>
      <text x={330} y={36} fontSize="12" fill={stroke} textAnchor="end" fontWeight="700">縮尺 1/500</text>
      <text x={180} y={214} fontSize="11" fill={muted} textAnchor="middle">
        実際の P から Q までは何 m？
      </text>
    </svg>
  );
}

/** 系列42 step4：地面に置いた鏡。1 m＝10 画素。F(0,0) E(0,1.5) M(2,0) B(32,0) T(32,22.5)。 */
export function Ms42Mirror() {
  const u = 10;
  const X = (x: number) => 50 + u * x;
  const Y = (y: number) => 260 - u * y;
  const F = { x: X(0), y: Y(0) };
  const E = { x: X(0), y: Y(1.5) };
  const M = { x: X(2), y: Y(0) };
  const B = { x: X(32), y: Y(0) };
  const T = { x: X(32), y: Y(22.5) };
  return (
    <svg
      viewBox="0 0 420 300"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="平らな地面の左に人が立ち、目の高さは 1.5 メートル。目の真下から 2 メートルの所に鏡、鏡から 30 メートル先に塔のもとがある。塔のてっぺんから来た光が鏡ではね返って目に届く。鏡のところの 2 つの角は等しい。塔の高さははてなのまま。左上の点線の枠に、人と鏡のあたりを拡大した図がある"
    >
      {/* 地面 */}
      <line x1={20} y1={F.y} x2={405} y2={F.y} stroke={stroke} strokeWidth="1.4" />
      {/* 塔 */}
      <rect x={T.x - 7} y={T.y} width={14} height={B.y - T.y} fill={fill2} stroke={stroke} strokeWidth="1.2" />
      {/* 人 */}
      <line x1={F.x} y1={F.y} x2={E.x} y2={E.y} stroke={stroke} strokeWidth="2" />
      <circle cx={E.x} cy={E.y - 3} r="3" fill="none" stroke={stroke} strokeWidth="1.4" />
      {/* 鏡 */}
      <line x1={M.x - 5} y1={M.y} x2={M.x + 5} y2={M.y} stroke={accent} strokeWidth="4" />
      {/* 光の道 */}
      <line x1={T.x} y1={T.y} x2={M.x} y2={M.y} stroke={accent} strokeWidth="1.4" />
      <line x1={M.x} y1={M.y} x2={E.x} y2={E.y} stroke={accent} strokeWidth="1.4" />
      {/* 鏡のところの等しい角（左右に小さな弧） */}
      <path d={`M ${M.x - 14} ${M.y} A 14 14 0 0 1 ${M.x - 11.2} ${M.y - 8.4}`} fill="none" stroke={accent} strokeWidth="1.2" />
      <path d={`M ${M.x + 14} ${M.y} A 14 14 0 0 0 ${M.x + 11.2} ${M.y - 8.4}`} fill="none" stroke={accent} strokeWidth="1.2" />
      <RightMark x={F.x} y={F.y} ux={1} uy={0} vx={0} vy={-1} s={6} />
      <RightMark x={B.x - 7} y={B.y} ux={-1} uy={0} vx={0} vy={-1} s={8} />
      <Pt x={E.x} y={E.y} label="E" dx={-12} dy={4} />
      <Pt x={F.x} y={F.y} label="F" dx={-10} dy={16} />
      <Pt x={M.x} y={M.y} label="M" dx={2} dy={16} />
      <Pt x={B.x} y={B.y} label="B" dx={12} dy={16} />
      <Pt x={T.x} y={T.y} label="T" dx={12} dy={-4} />
      {/* 左はしの拡大（1 m＝22 画素。枠は塔への光の線にかからない位置）。f(0,0)・e(0,1.5)・m(2,0)、塔へ向かう光は傾き 22.5/30＝1.5/2 */}
      {(() => {
        const k = 22;
        const fx = 62;
        const fy = 140;
        const f = { x: fx, y: fy };
        const e = { x: fx, y: fy - 1.5 * k };
        const m = { x: fx + 2 * k, y: fy };
        const t = { x: m.x + 2 * k, y: fy - 1.5 * k };
        return (
          <g>
            <rect x={25} y={56} width={140} height={124} fill="none" stroke={muted} strokeWidth="1" strokeDasharray="4 3" />
            <text x={31} y={70} fontSize="10" fill={muted}>左はしの拡大</text>
            <line x1={35} y1={fy} x2={158} y2={fy} stroke={stroke} strokeWidth="1.2" />
            <line x1={f.x} y1={f.y} x2={e.x} y2={e.y} stroke={stroke} strokeWidth="2" />
            <circle cx={e.x} cy={e.y - 4} r="4" fill="none" stroke={stroke} strokeWidth="1.4" />
            <line x1={m.x - 7} y1={m.y} x2={m.x + 7} y2={m.y} stroke={accent} strokeWidth="4" />
            <line x1={e.x} y1={e.y} x2={m.x} y2={m.y} stroke={accent} strokeWidth="1.4" />
            <line x1={m.x} y1={m.y} x2={t.x} y2={t.y} stroke={accent} strokeWidth="1.4" />
            <path d={`M ${m.x - 18} ${m.y} A 18 18 0 0 1 ${m.x - 14.4} ${m.y - 10.8}`} fill="none" stroke={accent} strokeWidth="1.2" />
            <path d={`M ${m.x + 18} ${m.y} A 18 18 0 0 0 ${m.x + 14.4} ${m.y - 10.8}`} fill="none" stroke={accent} strokeWidth="1.2" />
            <RightMark x={f.x} y={f.y} ux={1} uy={0} vx={0} vy={-1} s={7} />
            <text x={e.x - 8} y={e.y + 4} fontSize="12" fill={stroke} textAnchor="end" fontWeight="700">E</text>
            <text x={f.x - 8} y={f.y + 16} fontSize="12" fill={stroke} textAnchor="end" fontWeight="700">F</text>
            <text x={m.x} y={m.y + 18} fontSize="12" fill={stroke} textAnchor="middle" fontWeight="700">M</text>
            <text x={f.x - 8} y={(f.y + e.y) / 2 + 4} fontSize="11" fill={stroke} textAnchor="end">1.5 m</text>
            <text x={(f.x + m.x) / 2} y={f.y + 30} fontSize="11" fill={stroke} textAnchor="middle">2 m</text>
          </g>
        );
      })()}
      <text x={(M.x + B.x) / 2} y={F.y + 16} fontSize="12" fill={stroke} textAnchor="middle">30 m</text>
      <text x={T.x - 20} y={(T.y + B.y) / 2} fontSize="16" fill={accent} textAnchor="end" fontWeight="700">?</text>
      <text x={210} y={22} fontSize="11" fill={muted} textAnchor="middle">
        鏡ではね返った塔のてっぺんの光が、目に届く。塔の高さは何 m？
      </text>
    </svg>
  );
}

/** 系列42 step5：小さな穴の箱。旗ざお（左）・穴（箱の前の面）・さかさまの像（奥の面）。
 *  図の長さの割合は実際とはちがう（実際は 25 m : 10 cm）。光の線は穴を通る直線。 */
export function Ms42Pinhole() {
  const top = { x: 50, y: 60 };
  const bot = { x: 50, y: 180 };
  const H = { x: 290, y: 120 };
  const back = 370;
  // 旗ざおの先・根もとから穴を通る直線を、奥の面 x = back まで延ばす（check42.py で検算）
  const imgOfTop = { x: back, y: H.y + ((H.y - top.y) * (back - H.x)) / (H.x - top.x) };
  const imgOfBot = { x: back, y: H.y + ((H.y - bot.y) * (back - H.x)) / (H.x - bot.x) };
  return (
    <svg
      viewBox="0 0 420 250"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="左に旗ざお、右に箱。箱の前の面の小さな穴を、旗ざおの先と根もとから来た光が通り、奥の面にさかさまの像が映る。旗ざおから穴まで 25 メートル、穴から奥の面まで 10 センチメートル、像の長さは 4 センチメートル。旗ざおの高さははてなのまま。図の長さの割合は実際とはちがう"
    >
      {/* 地面 */}
      <line x1={20} y1={bot.y} x2={260} y2={bot.y} stroke={muted} strokeWidth="1" />
      {/* 旗ざお */}
      <line x1={top.x} y1={top.y} x2={bot.x} y2={bot.y} stroke={stroke} strokeWidth="3" />
      <polygon points={`${top.x},${top.y} ${top.x + 28},${top.y + 9} ${top.x},${top.y + 18}`} fill={fill} stroke={accent} strokeWidth="1" />
      {/* 箱 */}
      <rect x={H.x} y={80} width={back - H.x} height={80} fill={fill2} stroke={stroke} strokeWidth="1.4" />
      <circle cx={H.x} cy={H.y} r="2.5" fill="#fff" stroke={stroke} strokeWidth="1" />
      {/* 光の線 */}
      <line x1={top.x} y1={top.y} x2={imgOfTop.x} y2={imgOfTop.y} stroke={accent} strokeWidth="1.2" />
      <line x1={bot.x} y1={bot.y} x2={imgOfBot.x} y2={imgOfBot.y} stroke={accent} strokeWidth="1.2" />
      {/* さかさまの像（旗が下にくる） */}
      <line x1={back} y1={imgOfBot.y} x2={back} y2={imgOfTop.y} stroke={stroke} strokeWidth="3" />
      <polygon
        points={`${back},${imgOfTop.y} ${back - 9},${imgOfTop.y - 3} ${back},${imgOfTop.y - 6}`}
        fill={fill}
        stroke={accent}
        strokeWidth="1"
      />
      <text x={H.x - 6} y={H.y - 8} fontSize="11" fill={stroke} textAnchor="end">穴</text>
      <text x={top.x - 12} y={(top.y + bot.y) / 2} fontSize="16" fill={accent} textAnchor="end" fontWeight="700">?</text>
      <text x={(top.x + H.x) / 2} y={bot.y + 16} fontSize="12" fill={stroke} textAnchor="middle">25 m</text>
      <text x={(H.x + back) / 2} y={176} fontSize="11" fill={stroke} textAnchor="middle">10 cm</text>
      <text x={back + 6} y={H.y + 4} fontSize="11" fill={stroke} textAnchor="start">4 cm</text>
      <text x={210} y={218} fontSize="10" fill={muted} textAnchor="middle">（図の長さの割合は、実際とはちがう）</text>
      <text x={210} y={238} fontSize="11" fill={muted} textAnchor="middle">
        奥の面に映った像の長さは 4 cm。旗ざおの高さは何 m？
      </text>
    </svg>
  );
}

/** 系列42 step10：川幅。1 m＝7 画素。A(0,0) T(0,24) B(30,0) C(40,0) D(40,−8)（T・B・D は傾き −0.8 の直線上）。 */
export function Ms42River() {
  const u = 7;
  const X = (x: number) => 60 + u * x;
  const Y = (y: number) => 198 - u * y;
  const A = { x: X(0), y: Y(0) };
  const T = { x: X(0), y: Y(24) };
  const B = { x: X(30), y: Y(0) };
  const C = { x: X(40), y: Y(0) };
  const D = { x: X(40), y: Y(-8) };
  return (
    <svg
      viewBox="0 0 420 290"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="上が向こう岸、下がこちら岸のまっすぐな川。向こう岸に木 T、こちら岸に点 A があり、T A は岸に垂直。A から岸に沿って 30 メートルの点 B に棒、さらに 10 メートル進んだ点 C から岸に垂直に陸のほうへ 8 メートル進んだ点 D で、T と B が一直線に重なって見える。川幅 T A ははてなのまま"
    >
      {/* 川 */}
      <rect x={20} y={T.y} width={385} height={A.y - T.y} fill={fill2} />
      <line x1={20} y1={T.y} x2={405} y2={T.y} stroke={stroke} strokeWidth="1.4" />
      <line x1={20} y1={A.y} x2={405} y2={A.y} stroke={stroke} strokeWidth="1.4" />
      <text x={400} y={T.y - 6} fontSize="11" fill={muted} textAnchor="end">向こう岸</text>
      <text x={400} y={A.y + 16} fontSize="11" fill={muted} textAnchor="end">こちら岸</text>
      {/* 木 */}
      <circle cx={T.x} cy={T.y - 13} r="9" fill={fill} stroke={accent} strokeWidth="1" />
      {/* 線 */}
      <line x1={T.x} y1={T.y} x2={A.x} y2={A.y} stroke={stroke} strokeWidth="1.2" strokeDasharray="5 4" />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke={stroke} strokeWidth="1.6" />
      <line x1={T.x} y1={T.y} x2={D.x} y2={D.y} stroke={accent} strokeWidth="1.4" />
      {/* 棒 */}
      <line x1={B.x} y1={B.y} x2={B.x} y2={B.y - 16} stroke={stroke} strokeWidth="2.4" />
      <RightMark x={A.x} y={A.y} ux={1} uy={0} vx={0} vy={-1} />
      <RightMark x={C.x} y={C.y} ux={-1} uy={0} vx={0} vy={1} />
      <Pt x={T.x} y={T.y} label="T" dx={-12} dy={4} />
      <Pt x={A.x} y={A.y} label="A" dx={-10} dy={16} />
      <Pt x={B.x} y={B.y} label="B" dx={4} dy={18} />
      <Pt x={C.x} y={C.y} label="C" dx={10} dy={-6} />
      <Pt x={D.x} y={D.y} label="D" dx={12} dy={6} />
      <text x={(A.x + B.x) / 2} y={A.y - 6} fontSize="12" fill={stroke} textAnchor="middle">30 m</text>
      <text x={(B.x + C.x) / 2 + 6} y={A.y - 6} fontSize="12" fill={stroke} textAnchor="middle">10 m</text>
      <text x={C.x + 10} y={(C.y + D.y) / 2 + 8} fontSize="12" fill={stroke} textAnchor="start">8 m</text>
      <text x={T.x - 14} y={(T.y + A.y) / 2} fontSize="16" fill={accent} textAnchor="end" fontWeight="700">?</text>
      <text x={210} y={282} fontSize="11" fill={muted} textAnchor="middle">
        向こう岸には行けない。川幅 TA は何 m？
      </text>
    </svg>
  );
}

/** 辞書「縮尺」「縮図」用：40 m × 30 m の土地と、縮尺 1/1000 の縮図（4 cm × 3 cm）。 */
export function Ms42ScaleCopy() {
  return (
    <svg
      viewBox="0 0 420 210"
      className="w-full h-auto"
      style={{ maxWidth: 420 }}
      role="img"
      aria-label="左に、横 40 メートル、縦 30 メートルの長方形の土地。右に、それを縮尺 1000 分の 1 でかいた、横 4 センチメートル、縦 3 センチメートルの縮図"
    >
      <rect x={50} y={30} width={200} height={150} fill={fill2} stroke={stroke} strokeWidth="1.4" />
      <text x={150} y={22} fontSize="12" fill={stroke} textAnchor="middle">40 m</text>
      <text x={44} y={109} fontSize="12" fill={stroke} textAnchor="end">30 m</text>
      <text x={150} y={200} fontSize="11" fill={muted} textAnchor="middle">実際の土地</text>
      <rect x={310} y={90} width={60} height={45} fill={fill} stroke={accent} strokeWidth="1.4" />
      <text x={340} y={82} fontSize="12" fill={stroke} textAnchor="middle">4 cm</text>
      <text x={376} y={117} fontSize="12" fill={stroke} textAnchor="start">3 cm</text>
      <text x={340} y={160} fontSize="11" fill={muted} textAnchor="middle">縮尺 1/1000 の縮図</text>
      <line x1={262} y1={112} x2={298} y2={112} stroke={muted} strokeWidth="1" />
      <polygon points="300,112 292,108 292,116" fill={muted} />
    </svg>
  );
}
