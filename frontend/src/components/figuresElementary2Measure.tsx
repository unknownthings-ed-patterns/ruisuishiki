/**
 * 小学校算数「測定」2年（長さのたんい・水のかさ・長いものの長さ）と
 * 3年（重さと長い道のり・時間の計算）の図（背骨 docs/elementary_data_measure_design.md 系列3・4・5・7・8）。
 *
 * step1・質的変化と、図がないと問題が読めない step（条件図）にだけ置く。図に答えの数は書かない。
 * 目もり・はりの角度・長さの比は、問題文の値から計算で出す。
 * ものさしの数字は 5cm ごと、はかりの数字は 100g ごと。あいだの目もりは読み手が数える。
 * 図の中の字は、その学年までの漢字（SVG ではふりがなが描けない）。キャプションは問いの形で終える。
 * aria-label は読み上げ用のプレーンな日本語（答えは言わない）。
 *
 * Math.tsx の MathBody は E2T_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
const WARM = "color-mix(in oklch, var(--accent-warm) 50%, transparent)";
const SAND = "color-mix(in oklch, var(--accent-warm) 20%, transparent)";
const BLUE_FILL = "color-mix(in oklch, #3b78c9 32%, transparent)";
const RED_FILL = "color-mix(in oklch, #d9534f 34%, transparent)";

const r2 = (v: number) => +v.toFixed(2);
const range = (n: number) => Array.from({ length: n }, (_, k) => k);

function Frame({ children, w, h, label, caption }: { children: ReactNode; w: number; h: number; label: string; caption?: string }) {
  const H = caption ? h + 26 : h;
  return (
    <svg viewBox={`0 0 ${w} ${H}`} className="w-full h-auto" style={{ maxWidth: w }} role="img" aria-label={label}>
      {children}
      {caption && (
        <text x={w / 2} y={H - 8} fontSize="14" fill={INK} textAnchor="middle">
          {caption}
        </text>
      )}
    </svg>
  );
}

function T({ x, y, text, anchor = "middle", color = INK, size = 13, bold = false }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number; bold?: boolean }) {
  return (
    <text x={r2(x)} y={r2(y)} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 400}>
      {text}
    </text>
  );
}

/** 横向きの寸法線（両はしに短い縦線）＋ラベル。 */
function Dim({ x1, x2, y, text }: { x1: number; x2: number; y: number; text: string }) {
  return (
    <g stroke={MUTED} strokeWidth="1.2">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <text x={(x1 + x2) / 2} y={y - 8} fontSize="13" fill={INK} stroke="none" textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

/* ===================== e2_length_01 ===================== */

const CM = 26; // ものさしの図の 1cm

/** 0〜15cm のものさしと、from〜to cm の場所に置いたテープ。数字は 5cm ごと。 */
function RulerTape({ from, to, label, caption }: { from: number; to: number; label: string; caption: string }) {
  const x0 = 25;
  const top = 58;
  const X = (c: number) => x0 + c * CM;
  return (
    <Frame w={440} h={112} label={label} caption={caption}>
      <rect x={X(0) - 12} y={top} width={15 * CM + 24} height={46} rx={3} fill={SAND} stroke={INK} strokeWidth="1.3" />
      {range(16).map((c) => (
        <line key={c} x1={X(c)} y1={top} x2={X(c)} y2={top + (c % 5 === 0 ? 20 : 12)} stroke={INK} strokeWidth={c % 5 === 0 ? 1.8 : 1.2} />
      ))}
      {[0, 5, 10, 15].map((c) => (
        <T key={c} x={X(c)} y={top + 37} text={`${c}`} size={14} />
      ))}
      <rect x={X(from)} y={24} width={(to - from) * CM} height={24} fill={RED_FILL} stroke={RED} strokeWidth="1.6" />
      {[from, to].map((c) => (
        <line key={`d${c}`} x1={X(c)} y1={48} x2={X(c)} y2={top} stroke={RED} strokeWidth="1.2" strokeDasharray="3 2" />
      ))}
    </Frame>
  );
}

/** length step1：テープの左はしは 0、右はしは 7。 */
export function E2TLengthTape() {
  return (
    <RulerTape from={0} to={7} label="1センチメートルごとに目もりのある、ものさし。数字は0、5、10、15だけ書いてある。その上に赤いテープがあり、左のはしは0の目もり、右のはしは5と10のあいだの目もりに合っている" caption="テープは、1cmの いくつ分？" />
  );
}

/** length step2・derivation：テープは 3 から 12 まで。 */
export function E2TLengthShift() {
  return (
    <RulerTape from={3} to={12} label="1センチメートルごとに目もりのある、ものさし。数字は0、5、10、15だけ書いてある。その上の赤いテープは、左のはしが0ではなく、0と5のあいだの目もりに合っている。右のはしは10と15のあいだの目もり" caption="テープが あるのは、どこから どこまで？" />
  );
}

/** length step8：2人の 1つ分（3cm と 4cm）。はこの長さも、いくつ分かも書かない。 */
export function E2TLengthHands() {
  const u = 34;
  const x0 = 150;
  const row = (y: number, name: string, cm: number, fill: string, color: string) => (
    <g>
      <T x={x0 - 18} y={y + 20} text={`${name}の 1つ分`} anchor="end" />
      <rect x={x0} y={y} width={cm * u} height={30} fill={fill} stroke={color} strokeWidth="1.6" />
      {range(cm - 1).map((k) => (
        <line key={k} x1={x0 + (k + 1) * u} y1={y} x2={x0 + (k + 1) * u} y2={y + 30} stroke={color} strokeWidth="1" strokeDasharray="3 3" />
      ))}
      <T x={x0 + cm * u + 14} y={y + 20} text={`${cm}cm`} anchor="start" />
    </g>
  );
  return (
    <Frame w={380} h={100} label="まみさんの1つ分は3センチメートル、けんさんの1つ分は4センチメートル。左のはしをそろえてならべた図" caption="2人の 1つ分は、同じ 大きさ？">
      {row(10, "まみさん", 3, RED_FILL, RED)}
      {row(56, "けんさん", 4, BLUE_FILL, BLUE)}
    </Frame>
  );
}

/* ===================== e2_volume_unit_01 ===================== */

/** 正面から見た入れもの。水の高さは level（0〜1）。 */
function Cup({ x, y, w, h, level, mark = false }: { x: number; y: number; w: number; h: number; level: number; mark?: boolean }) {
  return (
    <g>
      <rect x={x} y={r2(y + h * (1 - level))} width={w} height={r2(h * level)} fill={BLUE_FILL} />
      {level > 0 && <line x1={x} y1={r2(y + h * (1 - level))} x2={x + w} y2={r2(y + h * (1 - level))} stroke={BLUE} strokeWidth="1.6" />}
      <path d={`M ${x} ${y - 6} V ${y + h} H ${x + w} V ${y - 6}`} fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {mark && <line x1={x + w - 10} y1={y} x2={x + w} y2={y} stroke={INK} strokeWidth="1.4" />}
    </g>
  );
}

/** volume step1・derivation：1dL ますに いっぱいの水が 6 つ。 */
export function E2TVolumeDl() {
  return (
    <Frame w={440} h={92} label="水がちょうど1デシリットル入ったますが、よこに1れつにならんでいる。ますの大きさはどれも同じ" caption="1つの ますは 1dL。ぜんぶで どれだけ？">
      {range(6).map((k) => (
        <g key={k}>
          <Cup x={24 + k * 68} y={18} w={50} h={50} level={1} />
          <T x={49 + k * 68} y={86} text="1dL" size={12} color={MUTED} />
        </g>
      ))}
    </Frame>
  );
}

/** volume step5：2dL と 5dL のコップ（太さは同じ、水の高さの比が 2:5）。何ばいかは書かない。 */
export function E2TVolumeCups() {
  const u = 20;
  const base = 124;
  return (
    <Frame w={360} h={150} label="太さが同じ2しゅるいのコップ。左は、あをはかった2デシリットルのコップ。右は、いをはかった5デシリットルのコップで、水の高さは左のコップより高い" caption="1ぱい分は、どちらも 同じ？">
      <Cup x={80} y={base - 2 * u} w={56} h={2 * u} level={1} />
      <Cup x={224} y={base - 5 * u} w={56} h={5 * u} level={1} />
      <T x={108} y={base + 19} text="あの コップ 2dL" />
      <T x={252} y={base + 19} text="いの コップ 5dL" />
    </Frame>
  );
}

/** volume step7：中の見えない同じ形の入れもの 2 つ（数とたんいだけ）と、100mL ＝ 1dL のます。 */
export function E2TVolumePacks() {
  const pack = (x: number, name: string, amount: string, fill: string) => (
    <g stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
      <polygon points={`${x},36 ${x + 14},14 ${x + 62},14 ${x + 76},36`} fill={fill} />
      <rect x={x} y={36} width={76} height={76} fill={fill} />
      <g stroke="none">
        <T x={x + 38} y={66} text={name} />
        <T x={x + 38} y={92} text={amount} size={17} bold />
      </g>
    </g>
  );
  return (
    <Frame w={440} h={134} label="中が見えない同じ形の入れものが2つ。1つは牛にゅう500ミリリットル、もう1つはお茶7デシリットル。右に、1デシリットルのますがあり、100ミリリットルとも書いてある" caption="たんいの ちがう 数を、そのまま くらべて いい？">
      {pack(28, "牛にゅう", "500mL", SAND)}
      {pack(140, "お茶", "7dL", WARM)}
      <Cup x={316} y={54} w={50} h={50} level={1} />
      <T x={341} y={38} text="1dL ます" />
      <T x={341} y={124} text="1dL は 100mL" />
    </Frame>
  );
}

/* ===================== e2_meter_01 ===================== */

/** meter step1：30cm のものさしが 4 本。合計は書かない。 */
export function E2TMeterRulers() {
  const x0 = 20;
  const u = 100 / 30;
  return (
    <Frame w={440} h={74} label="30センチメートルのものさしが4本、はしとはしをぴったりつけて、まっすぐにならんでいる" caption="はしから はしまで、何cm？">
      {range(4).map((k) => (
        <g key={k}>
          <rect x={x0 + k * 100} y={26} width={100} height={34} fill={k % 2 ? SAND : WARM} stroke={INK} strokeWidth="1.4" />
          {range(29).map((c) => (
            <line key={c} x1={r2(x0 + k * 100 + (c + 1) * u)} y1={26} x2={r2(x0 + k * 100 + (c + 1) * u)} y2={(c + 1) % 10 === 0 ? 40 : (c + 1) % 5 === 0 ? 36 : 32} stroke={INK} strokeWidth="0.7" />
          ))}
          <T x={x0 + k * 100 + 50} y={56} text="30cm" />
        </g>
      ))}
    </Frame>
  );
}

/** meter step4・derivation：1m が 3 つと 5cm（長さの比は 100:5）。 */
export function E2TMeterBars() {
  const m = 124;
  const x0 = 22;
  const cm5 = (m * 5) / 100;
  return (
    <Frame w={440} h={82} label="1メートルのぼうが3本つながり、その右のはしに、とてもみじかい5センチメートルのぼうがつながっている" caption="5cmは、1mと くらべて どのくらいの 長さ？">
      {range(3).map((k) => (
        <g key={k}>
          <rect x={x0 + k * m} y={36} width={m} height={26} fill={k % 2 ? SAND : WARM} stroke={INK} strokeWidth="1.3" />
          <T x={x0 + k * m + m / 2} y={54} text="1m" size={14} />
        </g>
      ))}
      <rect x={x0 + 3 * m} y={36} width={r2(cm5)} height={26} fill={RED_FILL} stroke={RED} strokeWidth="1.3" />
      <T x={x0 + 3 * m + cm5 / 2 + 4} y={26} text="5cm" color={RED} />
    </Frame>
  );
}

/** meter step8：1m（1cm ごとの目もりつき）と 1cm を、同じちぢめ方でならべる。 */
export function E2TMeterCompare() {
  const x0 = 20;
  const u = 4;
  return (
    <Frame w={440} h={114} label="1メートルのぼうと、1センチメートルのぼうを、同じわりあいで小さくしてかいた図。左のはしをそろえて上下にならべてある。1センチメートルのぼうは、とてもみじかい" caption="みの まわりの ものは、どちらで はかる？">
      <T x={x0} y={16} text="1m" anchor="start" size={14} />
      <rect x={x0} y={24} width={100 * u} height={22} fill={WARM} stroke={INK} strokeWidth="1.3" />
      {range(99).map((c) => (
        <line key={c} x1={x0 + (c + 1) * u} y1={24} x2={x0 + (c + 1) * u} y2={(c + 1) % 10 === 0 ? 36 : 29} stroke={INK} strokeWidth="0.6" />
      ))}
      <T x={x0} y={72} text="1cm" anchor="start" size={14} />
      <rect x={x0} y={80} width={u} height={22} fill={RED} />
    </Frame>
  );
}

/* ===================== e3_km_weight_01 ===================== */

/** km_weight step1：つり合った天びん。左にはさみ、右に 1 円玉 24 こ（こ数は書かない）。 */
export function E2TKgBalance() {
  const L = 110;
  const R = 330;
  const y = 40;
  const pan = 118;
  const plate = (x: number, w: number) => (
    <g stroke={INK} strokeWidth="1.4" fill="none">
      <path d={`M ${x - w} ${pan} L ${x} ${y} L ${x + w} ${pan}`} stroke={MUTED} strokeWidth="1.2" />
      <path d={`M ${x - w - 6} ${pan} H ${x + w + 6} L ${x + w - 10} ${pan + 12} H ${x - w + 10} Z`} fill={SAND} />
    </g>
  );
  return (
    <Frame w={440} h={172} label="左右がつり合って、まっすぐになっている天びん。左の皿に、はさみが1つ。右の皿に、1円玉がつみ重なっている。1円玉1この重さは1グラム" caption="はさみの重さは、1円玉の重さのいくつ分？">
      <line x1={220} y1={28} x2={220} y2={156} stroke={INK} strokeWidth="5" />
      <rect x={176} y={154} width={88} height={9} fill={WARM} stroke={INK} strokeWidth="1.3" />
      <line x1={L} y1={y} x2={R} y2={y} stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx={220} cy={y} r={5} fill={WHITE} stroke={INK} strokeWidth="1.5" />
      {plate(L, 58)}
      {plate(R, 58)}
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
        <circle cx={80} cy={108} r={7} stroke={RED} />
        <circle cx={80} cy={91} r={7} stroke={RED} />
        <line x1={87} y1={105} x2={142} y2={90} />
        <line x1={87} y1={94} x2={142} y2={109} />
      </g>
      {range(24).map((k) => {
        const c = k % 4;
        const r = Math.floor(k / 4);
        return <rect key={k} x={291 + c * 20} y={r2(112 - r * 6)} width={18} height={5} rx={1.5} fill={WHITE} stroke={INK} strokeWidth="1" />;
      })}
      <T x={424} y={18} text="1円玉1こは1g" anchor="end" size={12} color={MUTED} />
    </Frame>
  );
}

/** km_weight step3：1kg までのはかり（1 まわり 1000g・小さい目もり 10g）。はりは 360g の角度。 */
export function E2TKgDial() {
  const cx = 150;
  const cy = 142;
  const R = 122;
  const at = (g: number, r: number) => {
    const a = (g / 1000) * 2 * Math.PI;
    return [r2(cx + r * Math.sin(a)), r2(cy - r * Math.cos(a))] as const;
  };
  const [hx, hy] = at(360, 113);
  return (
    <Frame w={300} h={276} label="1キログラムまではかれる、まるいはかり。いちばん上が0で、右まわりに100グラムごとに数字がある。数字と数字の間は、小さい目もりで10に分かれている。はりは、300グラムの数字と400グラムの数字の間をさしている" caption="はりは、小さい目もりのどこをさしている？">
      <circle cx={cx} cy={cy} r={R + 8} fill={SAND} stroke={INK} strokeWidth="1.8" />
      {range(100).map((k) => {
        const g = k * 10;
        const [x1, y1] = at(g, R);
        const [x2, y2] = at(g, g % 100 === 0 ? R - 17 : g % 50 === 0 ? R - 12 : R - 7);
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={g % 100 === 0 ? 1.9 : 1} />;
      })}
      {range(10).map((k) => {
        const [x, y] = at(k * 100, R - 31);
        return <T key={k} x={x} y={y + 5} text={k === 0 ? "0" : `${k * 100}`} size={13} />;
      })}
      <T x={cx} y={cy - 56} text="1kg" size={14} bold />
      <T x={cx} y={cy - 40} text="まで" size={11} color={MUTED} />
      <T x={cx} y={cy + 52} text="g" size={15} bold />
      <line x1={cx} y1={cy} x2={hx} y2={hy} stroke={RED} strokeWidth="2.6" strokeLinecap="round" data-hand="360" />
      <circle cx={cx} cy={cy} r={6} fill={RED} />
    </Frame>
  );
}

/** km_weight step4：600g のかたまり → 同じ重さの 4 つ → そのうち 3 つが細長い（絵の広さも同じ）。 */
export function E2TKgClay() {
  const r = 17;
  const area = Math.PI * r * r;
  const h = 13; // 細長い形の太さ
  const len = (area - (Math.PI * h * h) / 4) / h + h;
  const big = r * 2; // 4 つ分の広さ
  const clay = { fill: WARM, stroke: INK, strokeWidth: 1.4 };
  return (
    <Frame w={440} h={150} label="左に、600グラムのねん土のかたまりが1つ。まん中に、それを同じ重さに分けた4つの丸いねん土。右に、そのうち3つを細長くのばしたものと、丸いままの1つ" caption="形がかわると、何がかわって、何がかわらない？">
      <circle cx={52} cy={76} r={big} {...clay} />
      <T x={52} y={81} text="600g" size={14} />
      <T x={52} y={136} text="はじめ" size={12} color={MUTED} />
      <T x={114} y={82} text="→" size={20} />
      {[[156, 54], [200, 54], [156, 98], [200, 98]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} {...clay} />
      ))}
      <T x={178} y={136} text="同じ重さに分ける" size={12} color={MUTED} />
      <T x={246} y={82} text="→" size={20} />
      {[30, 54, 78].map((y) => (
        <rect key={y} x={r2(338 - len / 2)} y={y} width={r2(len)} height={h} rx={h / 2} {...clay} />
      ))}
      <circle cx={404} cy={98} r={r} {...clay} />
      <T x={345} y={136} text="3つをのばす" size={12} color={MUTED} />
    </Frame>
  );
}

/** km_weight step7・derivation：家—店 800m、店—学校 700m、まっすぐ 1200m の三角形（比は正しい）。 */
export function E2TKgRoad() {
  const s = 0.29;
  const [a, b, c] = [800, 700, 1200];
  const px = (a * a - b * b + c * c) / (2 * c);
  const py = Math.sqrt(a * a - px * px);
  const H = { x: 46, y: 162 };
  const S = { x: H.x + c * s, y: H.y };
  const M = { x: r2(H.x + px * s), y: r2(H.y - py * s) };
  const dot = (p: { x: number; y: number }) => <circle cx={p.x} cy={p.y} r={6} fill={WHITE} stroke={INK} strokeWidth="2" />;
  return (
    <Frame w={440} h={196} label="左に家、右に学校、上に店がある地図。家から店までの道は800メートル、店から学校までの道は700メートル。家と学校をまっすぐむすぶ点線は1200メートル" caption="道にそってはかると？ まっすぐはかると？">
      <polyline points={`${H.x},${H.y} ${M.x},${M.y} ${S.x},${S.y}`} fill="none" stroke={RED} strokeWidth="5" strokeLinejoin="round" data-road="1" />
      <line x1={H.x} y1={H.y} x2={S.x} y2={S.y} stroke={BLUE} strokeWidth="2.4" strokeDasharray="7 5" />
      {dot(H)}
      {dot(S)}
      {dot(M)}
      <T x={H.x} y={H.y + 25} text="家" size={15} bold />
      <T x={S.x} y={S.y + 25} text="学校" size={15} bold />
      <T x={M.x} y={M.y - 13} text="店" size={15} bold />
      <T x={(H.x + M.x) / 2 - 12} y={(H.y + M.y) / 2 - 6} text="800m" anchor="end" color={RED} />
      <T x={(S.x + M.x) / 2 + 12} y={(S.y + M.y) / 2 - 6} text="700m" anchor="start" color={RED} />
      <T x={(H.x + S.x) / 2} y={H.y + 20} text="1200m" color={BLUE} />
    </Frame>
  );
}

/* ===================== e3_time_01 ===================== */

/** 時間の直線。from 時から hours 時間分。step 分ごとに小さい目もり、30 分に中くらいの目もり。 */
function TimeLine({ x0, y, px, from, hours, step }: { x0: number; y: number; px: number; from: number; hours: number; step: number }) {
  return (
    <g stroke={INK}>
      <line x1={x0 - 8} y1={y} x2={x0 + hours * 60 * px + 8} y2={y} strokeWidth="1.8" />
      {range((hours * 60) / step + 1).map((k) => {
        const m = k * step;
        const l = m % 60 === 0 ? 11 : m % 30 === 0 ? 8 : 5;
        return <line key={k} x1={r2(x0 + m * px)} y1={y - l} x2={r2(x0 + m * px)} y2={y + l} strokeWidth={m % 60 === 0 ? 2 : 1} />;
      })}
      {range(hours + 1).map((k) => (
        <text key={k} x={x0 + k * 60 * px} y={y + 28} fontSize="14" fill={INK} stroke="none" textAnchor="middle">
          {`${from + k}時`}
        </text>
      ))}
    </g>
  );
}

function Pin({ x, y, text, color }: { x: number; y: number; text: string; color: string }) {
  return (
    <g>
      <path d={`M ${r2(x)} ${y - 13} l -6 -11 h 12 z`} fill={color} />
      <T x={x} y={y - 30} text={text} color={color} bold />
    </g>
  );
}

/** time step1：8時〜10時の直線（10分目もり）。8時50分の印だけ。つく時こくは書かない。 */
export function E2TTimeStart() {
  const x0 = 40;
  const px = 3;
  return (
    <Frame w={440} h={92} label="8時から10時までの時間の直線。小さい目もり1つは10分。8時50分のところに、出発のしるしがある" caption="ここから40分すすむと、どこ？">
      <TimeLine x0={x0} y={56} px={px} from={8} hours={2} step={10} />
      <Pin x={x0 + 50 * px} y={56} text="8時50分" color={RED} />
    </Frame>
  );
}

/** time step4・derivation：1時間50分（60分＋50分）のテープと、35分のテープ。上に1時間ごとの目もり。 */
export function E2TTimeHour() {
  const x0 = 40;
  const px = 2;
  return (
    <Frame w={440} h={146} label="0分から3時間までの、1時間ごとに区切った目もり。その下に、1時間と50分をつないだテープ。さらに下に、35分のテープが、左のはしにそろえておいてある" caption="35分をつぎ足すと、どこまでのびる？">
      <g stroke={INK}>
        <line x1={x0} y1={30} x2={x0 + 180 * px} y2={30} strokeWidth="1.6" />
        {range(19).map((k) => (
          <line key={k} x1={x0 + k * 10 * px} y1={k % 6 === 0 ? 20 : 26} x2={x0 + k * 10 * px} y2={k % 6 === 0 ? 40 : 34} strokeWidth={k % 6 === 0 ? 1.9 : 1} />
        ))}
      </g>
      {["0", "1時間", "2時間", "3時間"].map((t, k) => (
        <T key={t} x={x0 + k * 60 * px} y={14} text={t} />
      ))}
      {[1, 2].map((k) => (
        <line key={k} x1={x0 + k * 60 * px} y1={40} x2={x0 + k * 60 * px} y2={136} stroke={MUTED} strokeWidth="1.1" strokeDasharray="4 3" />
      ))}
      <rect x={x0} y={52} width={60 * px} height={30} fill={BLUE_FILL} stroke={INK} strokeWidth="1.3" />
      <rect x={x0 + 60 * px} y={52} width={50 * px} height={30} fill={BLUE_FILL} stroke={INK} strokeWidth="1.3" />
      <T x={x0 + 30 * px} y={72} text="1時間（60分）" />
      <T x={x0 + 85 * px} y={72} text="50分" />
      <rect x={x0} y={98} width={35 * px} height={30} fill={RED_FILL} stroke={INK} strokeWidth="1.3" />
      <T x={x0 + 17.5 * px} y={118} text="35分" />
    </Frame>
  );
}

/** time step7：7時〜10時の直線（5分目もり）。7時45分と9時20分の印。間の長さは書かない。 */
export function E2TTimeSpan() {
  const x0 = 40;
  const px = 2;
  return (
    <Frame w={440} h={92} label="7時から10時までの時間の直線。小さい目もり1つは5分。7時45分と9時20分のところに、しるしがある" caption="2つのしるしの間を、どこで区切ると数えやすい？">
      <TimeLine x0={x0} y={56} px={px} from={7} hours={3} step={5} />
      <Pin x={x0 + 45 * px} y={56} text="7時45分" color={RED} />
      <Pin x={x0 + 140 * px} y={56} text="9時20分" color={BLUE} />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E2T_FIGURES: Record<string, () => ReactElement> = {
  "<<E2T_LENGTH_TAPE>>": E2TLengthTape,
  "<<E2T_LENGTH_SHIFT>>": E2TLengthShift,
  "<<E2T_LENGTH_HANDS>>": E2TLengthHands,
  "<<E2T_VOLUME_DL>>": E2TVolumeDl,
  "<<E2T_VOLUME_CUPS>>": E2TVolumeCups,
  "<<E2T_VOLUME_PACKS>>": E2TVolumePacks,
  "<<E2T_METER_RULERS>>": E2TMeterRulers,
  "<<E2T_METER_BARS>>": E2TMeterBars,
  "<<E2T_METER_COMPARE>>": E2TMeterCompare,
  "<<E2T_KG_BALANCE>>": E2TKgBalance,
  "<<E2T_KG_DIAL>>": E2TKgDial,
  "<<E2T_KG_CLAY>>": E2TKgClay,
  "<<E2T_KG_ROAD>>": E2TKgRoad,
  "<<E2T_TIME_START>>": E2TTimeStart,
  "<<E2T_TIME_HOUR>>": E2TTimeHour,
  "<<E2T_TIME_SPAN>>": E2TTimeSpan,
};
