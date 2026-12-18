/**
 * 小学校算数 3年「九九を広げる／わり算／あまりのあるわり算／かけ算の筆算」の図
 * （背骨 docs/elementary_e3_mult_design.md §2）。
 *
 * 3年は step1・質的変化 step にだけ図を置く（裁定3の例外は1年だけ）。
 * 図に答え（積・商・あまり・台数）は書かない。数えられるもの（点・たば・人）の個数は問題文と一致させる（層5）。
 * キャプションは 3年までの漢字で、問いの形で終える（Q5）。SVG の中ではふりがなが描けないので、
 * 4年以上の字（位など）はキャプションに使わない。
 * aria-label は読み上げ用のプレーンな日本語（数式を書かない）。
 *
 * Math.tsx の MathBody は E3M_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";
const SHADE = "color-mix(in oklch, var(--accent) 40%, transparent)";
const WARM = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";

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

function Dot({ x, y, r = 7, fill }: { x: number; y: number; r?: number; fill: string }) {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={INK} strokeWidth="1.2" />;
}

function T({ x, y, text, anchor = "middle", color = INK, size = 13 }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end"; color?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor}>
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
      <text x={(x1 + x2) / 2} y={y - 7} fontSize="13" fill={INK} stroke="none" textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

/** 10のたば（細長い棒に10の目もり）。 */
function TenBar({ x, y, w = 12, h = 60, fill = SHADE }: { x: number; y: number; w?: number; h?: number; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={2} fill={fill} stroke={INK} strokeWidth="1.2" />
      {Array.from({ length: 9 }, (_, k) => (
        <line key={k} x1={x} y1={y + ((k + 1) * h) / 10} x2={x + w} y2={y + ((k + 1) * h) / 10} stroke={INK} strokeWidth="0.5" />
      ))}
    </g>
  );
}

/** ばらの1（小さな正方形）。 */
function One({ x, y, s = 10, fill = WARM }: { x: number; y: number; s?: number; fill?: string }) {
  return <rect x={x} y={y} width={s} height={s} fill={fill} stroke={INK} strokeWidth="1.1" />;
}

/* ===================== e3_times_extend_01 ===================== */

/** tx step1・derivation：6この列が7だん（6×7＝42）と、ふえた1だん（8だん目）。 */
export function E3MTxStep() {
  const gap = 22;
  return (
    <Frame w={330} h={200} label="6この点の列が7だんあり、6かける7は42と書いてある。その下に、色のちがう6この点の列が1だんふえている" caption="6×8 は、6×7 より何がふえた？">
      {Array.from({ length: 8 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => (
          <Dot key={`${r}-${c}`} x={30 + c * gap} y={18 + r * gap} fill={r < 7 ? SHADE : RED} />
        )),
      )}
      <g stroke={MUTED} strokeWidth="1.4" fill="none">
        <path d={`M 160 10 H 168 V ${18 + 6 * gap + 8} H 160`} />
      </g>
      <T x={178} y={18 + 3 * gap + 5} text="6×7＝42" anchor="start" />
      <T x={162} y={18 + 7 * gap + 5} text="← 6が1つ分 ふえた" anchor="start" color={RED} />
    </Frame>
  );
}

/** tx step3：7この列が9だん。5だんと4だんの間に点線（7×5 と 7×4）。答えは書かない。 */
export function E3MTxSplit() {
  const gap = 20;
  const y0 = 16;
  const lineY = y0 + 4.5 * gap;
  return (
    <Frame w={330} h={200} label="7この点の列が9だんある。上の5だんと下の4だんの間に点線が引いてあり、上は7かける5、下は7かける4と書いてある" caption="7×9 は、2つに分けると？">
      {Array.from({ length: 9 }, (_, r) =>
        Array.from({ length: 7 }, (_, c) => (
          <Dot key={`${r}-${c}`} x={28 + c * gap} y={y0 + r * gap} r={6.5} fill={r < 5 ? SHADE : "color-mix(in oklch, #3b78c9 35%, transparent)"} />
        )),
      )}
      <line x1={12} y1={lineY} x2={176} y2={lineY} stroke={INK} strokeDasharray="5 4" strokeWidth="1.4" />
      <g stroke={MUTED} strokeWidth="1.4" fill="none">
        <path d={`M 172 ${y0 - 8} H 180 V ${lineY - 4} H 172`} />
        <path d={`M 172 ${lineY + 4} H 180 V ${y0 + 8 * gap + 8} H 172`} />
      </g>
      <T x={190} y={y0 + 2 * gap + 5} text="7×5" anchor="start" />
      <T x={190} y={y0 + 6.5 * gap + 5} text="7×4" anchor="start" color={BLUE} />
    </Frame>
  );
}

/** tx step9：わなげ。10点に0こ、5点に3こ、0点に4こ（合計は書かない）。 */
export function E3MTxRings() {
  const zones = [
    { label: "10点", n: 0 },
    { label: "5点", n: 3 },
    { label: "0点", n: 4 },
  ];
  return (
    <Frame w={420} h={120} label="わなげのまとが3つ。10点のところにはわが0こ、5点のところに3こ、0点のところに4こ入っている" caption="とく点は全部で何点？">
      {zones.map((z, i) => {
        const x0 = 12 + i * 136;
        return (
          <g key={i}>
            <rect x={x0} y={10} width={124} height={86} rx={8} fill={WHITE} stroke={INK} strokeWidth="1.5" />
            <T x={x0 + 62} y={30} text={z.label} size={15} />
            {z.n === 0 && <T x={x0 + 62} y={70} text="（入っていない）" color={MUTED} size={12} />}
            {Array.from({ length: z.n }, (_, k) => (
              <ellipse key={k} cx={x0 + 62 + (k - (z.n - 1) / 2) * 26} cy={66} rx={10} ry={6} fill="none" stroke={RED} strokeWidth="3" />
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

/* ===================== e3_division_01 ===================== */

/** div step1・derivation：あめ15こと、からのおさら3まい。 */
export function E3MDivShare() {
  return (
    <Frame w={420} h={150} label="あめが15こならんでいる。その下に、からのおさらが3まいある" caption="同じ数ずつ分けると、1人分は何こ？">
      {Array.from({ length: 15 }, (_, k) => (
        <Dot key={k} x={36 + (k % 15) * 25} y={24} r={8} fill={WARM} />
      ))}
      {[0, 1, 2].map((i) => {
        const cx = 80 + i * 130;
        return (
          <g key={i}>
            <ellipse cx={cx} cy={90} rx={48} ry={20} fill={WHITE} stroke={INK} strokeWidth="1.5" />
            <T x={cx} y={130} text={`${i + 1}人目`} color={MUTED} size={12} />
          </g>
        );
      })}
    </Frame>
  );
}

/** div step3：あめ21こ。はじめの3こだけを点線でかこむ（何人分かは書かない）。 */
export function E3MDivGroups() {
  const gap = 18;
  return (
    <Frame w={420} h={70} label="あめが21こならんでいる。はじめの3こだけが点線でかこまれていて、1人分と書いてある" caption="3こずつ取ると、何人に分けられる？">
      <rect x={14} y={14} width={3 * gap + 6} height={28} rx={10} fill="none" stroke={RED} strokeDasharray="4 3" strokeWidth="1.6" />
      {Array.from({ length: 21 }, (_, k) => (
        <Dot key={k} x={26 + k * gap} y={28} r={7} fill={WARM} />
      ))}
      <T x={14 + (3 * gap + 6) / 2} y={60} text="1人分" color={RED} size={12} />
    </Frame>
  );
}

/** div step7：32cm のテープを同じ長さに4つに分けた（1つ分は？cm）。 */
export function E3MDivQuarter() {
  const u = 10; // 1cm
  const x0 = 30;
  return (
    <Frame w={380} h={110} label="32センチのテープが、点線で同じ長さに4つに分けてある。1つ分の長さは、はてな" caption="1つ分は、もとのテープの何分の一？ 何cm？">
      <Dim x1={x0} x2={x0 + 32 * u} y={20} text="32cm" />
      <rect x={x0} y={34} width={32 * u} height={24} rx={3} fill="color-mix(in oklch, #3b78c9 30%, transparent)" stroke={INK} strokeWidth="1.4" />
      <rect x={x0} y={34} width={8 * u} height={24} rx={3} fill="color-mix(in oklch, #d9534f 35%, transparent)" stroke={INK} strokeWidth="1.4" />
      {[1, 2, 3].map((k) => (
        <line key={k} x1={x0 + k * 8 * u} y1={34} x2={x0 + k * 8 * u} y2={58} stroke={INK} strokeDasharray="3 3" />
      ))}
      <Dim x1={x0} x2={x0 + 8 * u} y={78} text="？cm" />
    </Frame>
  );
}

/* ===================== e3_remainder_01 ===================== */

/** rem step1・derivation：あめ17こ。はじめの5こだけを点線でかこむ。 */
export function E3MRemSeventeen() {
  const gap = 22;
  return (
    <Frame w={420} h={70} label="あめが17こならんでいる。はじめの5こだけが点線でかこまれていて、1人分と書いてある" caption="5こずつ取ると、何人分？ のこりは？">
      <rect x={13} y={14} width={5 * gap + 2} height={28} rx={10} fill="none" stroke={RED} strokeDasharray="4 3" strokeWidth="1.6" />
      {Array.from({ length: 17 }, (_, k) => (
        <Dot key={k} x={24 + k * gap} y={28} r={8} fill={WARM} />
      ))}
      <T x={13 + (5 * gap + 2) / 2} y={60} text="1人分" color={RED} size={12} />
    </Frame>
  );
}

/** rem step3：26こを4こずつ5つかこんで、6こがのこっている（まちがった分け方）。 */
export function E3MRemWrong() {
  const gap = 15;
  const groupW = 4 * gap + 8;
  return (
    <Frame w={500} h={78} label="26このおはじき。4こずつのかこみが5つあり、かこまれていないおはじきが6こある" caption="のこりの6こから、まだ4こずつ取れない？">
      {Array.from({ length: 5 }, (_, g) => {
        const x0 = 10 + g * (groupW + 6);
        return (
          <g key={g}>
            <rect x={x0} y={14} width={groupW} height={28} rx={10} fill="none" stroke={MUTED} strokeWidth="1.4" />
            {Array.from({ length: 4 }, (_, k) => (
              <Dot key={k} x={x0 + 11 + k * gap} y={28} r={6} fill={SHADE} />
            ))}
          </g>
        );
      })}
      {Array.from({ length: 6 }, (_, k) => (
        <Dot key={k} x={10 + 5 * (groupW + 6) + 8 + k * gap} y={28} r={6} fill={RED} />
      ))}
      <T x={10 + 5 * (groupW + 6) + 8 + 2.5 * gap} y={64} text="のこり" color={RED} size={12} />
    </Frame>
  );
}

/** rem step7：子ども30人（点）と、4人乗りの車1台。何台いるかは書かない。 */
export function E3MRemCars() {
  const gap = 20;
  return (
    <Frame w={420} h={150} label="子どもが30人、10人ずつ3れつにならんでいる。右に、4人乗りの車が1台かいてある" caption="全員が乗るには、車は何台いる？">
      {Array.from({ length: 30 }, (_, k) => (
        <Dot key={k} x={24 + (k % 10) * gap} y={24 + Math.floor(k / 10) * gap} r={7} fill={WARM} />
      ))}
      <T x={24 + 4.5 * gap} y={104} text="子ども 30人" color={MUTED} size={12} />
      <g>
        <rect x={262} y={40} width={136} height={50} rx={12} fill="color-mix(in oklch, #3b78c9 25%, transparent)" stroke={INK} strokeWidth="1.5" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={274 + k * 30} y={52} width={22} height={24} rx={4} fill={WHITE} stroke={INK} strokeWidth="1.1" />
        ))}
        <circle cx={292} cy={94} r={9} fill={INK} />
        <circle cx={368} cy={94} r={9} fill={INK} />
        <T x={330} y={122} text="1台に4人" color={MUTED} size={12} />
      </g>
    </Frame>
  );
}

/* ===================== e3_mult_column_01 ===================== */

/** col step1・derivation：箱3つ。どの箱にも10まいのたばが3つ。 */
export function E3MColTens() {
  return (
    <Frame w={420} h={124} label="箱が3つあり、どの箱にも10まいのたばが3つずつ入っている" caption="10まいのたばは、全部でいくつ？">
      {[0, 1, 2].map((b) => {
        const x0 = 14 + b * 136;
        return (
          <g key={b}>
            <rect x={x0} y={10} width={124} height={86} rx={6} fill={WHITE} stroke={INK} strokeWidth="1.5" />
            {[0, 1, 2].map((k) => (
              <TenBar key={k} x={x0 + 24 + k * 30} y={22} w={14} h={62} />
            ))}
          </g>
        );
      })}
      <T x={210} y={116} text="1たば＝10まい" color={MUTED} size={12} />
    </Frame>
  );
}

/** col step4・derivation：32 の3つ分。10のたば3つ＋ばら2こ が3だん、たばとばらの間に点線。 */
export function E3MColSplit() {
  const rowH = 30;
  return (
    <Frame w={360} h={136} label="10のたば3つと、ばらの2こが、3だんならんでいる。たばとばらの間に点線が引いてある" caption="10のたばと、ばらに分けると？">
      {[0, 1, 2].map((r) => {
        const y = 12 + r * (rowH + 6);
        return (
          <g key={r}>
            {[0, 1, 2].map((k) => (
              <rect key={k} x={30 + k * 62} y={y + 8} width={56} height={14} rx={2} fill={SHADE} stroke={INK} strokeWidth="1.2" />
            ))}
            {[0, 1].map((k) => (
              <One key={k} x={240 + k * 16} y={y + 10} />
            ))}
          </g>
        );
      })}
      <line x1={222} y1={8} x2={222} y2={116} stroke={INK} strokeDasharray="5 4" strokeWidth="1.4" />
      <T x={30 + 87} y={12 + 3 * (rowH + 6) + 4} text="10のたば" color={MUTED} size={12} />
      <T x={256} y={12 + 3 * (rowH + 6) + 4} text="ばら" color={MUTED} size={12} />
    </Frame>
  );
}

/** col step9：58 の3つ分。10のたば5つ＋ばら8こ が3だん。 */
export function E3MColWrong() {
  const rowH = 26;
  return (
    <Frame w={420} h={112} label="10のたば5つと、ばらの8こが、3だんならんでいる。たばとばらの間に点線が引いてある" caption="たばを3つ分すると、15こは10が15こ？ 1が15こ？">
      {[0, 1, 2].map((r) => {
        const y = 10 + r * (rowH + 6);
        return (
          <g key={r}>
            {[0, 1, 2, 3, 4].map((k) => (
              <rect key={k} x={14 + k * 46} y={y + 6} width={40} height={13} rx={2} fill={SHADE} stroke={INK} strokeWidth="1.2" />
            ))}
            {Array.from({ length: 8 }, (_, k) => (
              <One key={k} x={262 + k * 18} y={y + 7} s={11} />
            ))}
          </g>
        );
      })}
      <line x1={250} y1={6} x2={250} y2={104} stroke={INK} strokeDasharray="5 4" strokeWidth="1.4" />
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E3M_FIGURES: Record<string, () => ReactElement> = {
  "<<E3M_TX_STEP>>": E3MTxStep,
  "<<E3M_TX_SPLIT>>": E3MTxSplit,
  "<<E3M_TX_RINGS>>": E3MTxRings,
  "<<E3M_DIV_SHARE>>": E3MDivShare,
  "<<E3M_DIV_GROUPS>>": E3MDivGroups,
  "<<E3M_DIV_QUARTER>>": E3MDivQuarter,
  "<<E3M_REM_SEVENTEEN>>": E3MRemSeventeen,
  "<<E3M_REM_WRONG>>": E3MRemWrong,
  "<<E3M_REM_CARS>>": E3MRemCars,
  "<<E3M_COL_TENS>>": E3MColTens,
  "<<E3M_COL_SPLIT>>": E3MColSplit,
  "<<E3M_COL_WRONG>>": E3MColWrong,
};
