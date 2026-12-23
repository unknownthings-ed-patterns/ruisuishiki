/**
 * 小学校算数 1年「なんばんめと けいさん」の図（e1_add_sub_words_01）。step1・質的変化だけ。答えは図にも aria-label にも書かない。
 * SVG の中の字は ひらがなと数字だけ。Math.tsx は E1O_FIGURES[marker] を引く。
 */

import type { ReactElement } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const FACE = "color-mix(in oklch, var(--accent-warm) 30%, var(--background))";

function Txt({ x, y, t, c = INK, s = 14 }: { x: number; y: number; t: string; c?: string; s?: number }) {
  return (
    <text x={x} y={y} fontSize={s} fill={c} textAnchor="middle">
      {t}
    </text>
  );
}

/** こども1人（あたまと からだ。hat があれば ぼうし）。 */
function Kid({ x, y, hat }: { x: number; y: number; hat?: string }) {
  return (
    <g stroke={INK} strokeWidth="1.4">
      <path d={`M ${x - 11} ${y + 36} Q ${x - 11} ${y + 13} ${x} ${y + 13} Q ${x + 11} ${y + 13} ${x + 11} ${y + 36} Z`} fill={FACE} />
      <circle cx={x} cy={y} r="11" fill={FACE} />
      {hat && <path d={`M ${x - 14} ${y - 4} H ${x + 14} M ${x - 11} ${y - 4} A 11 11 0 0 1 ${x + 11} ${y - 4} Z`} fill={hat} />}
    </g>
  );
}

function Row({ n, red, label, caption }: { n: number; red?: number; label: string; caption: string }) {
  const u = 40;
  const x0 = 62;
  const w = x0 + (n - 1) * u + 62;
  return (
    <svg viewBox={`0 0 ${w} 104`} className="w-full h-auto" style={{ maxWidth: w }} role="img" aria-label={label}>
      <Txt x={24} y={48} t="まえ" c={BLUE} />
      <Txt x={w - 26} y={48} t="うしろ" c={BLUE} />
      {Array.from({ length: n }, (_, k) => (
        <Kid key={k} x={x0 + k * u} y={28} hat={k + 1 === red ? RED : undefined} />
      ))}
      <Txt x={w / 2} y={94} t={caption} />
    </svg>
  );
}

function OrderLine() {
  return <Row n={7} red={5} label="こどもが 1れつに ならび、1人だけ あかい ぼうしを かぶっている" caption="あかい ぼうしの こは、どこに いる？" />;
}

function OrderFlag() {
  return <Row n={9} label="こどもが 9にん 1れつに ならんでいる" caption="はたを もらうのは、どの こ？" />;
}

/** 人数だけを書いた わく。 */
function Box({ x, w, t }: { x: number; w: number; t: string }) {
  return (
    <g>
      <rect x={x} y="16" width={w} height="44" rx="8" fill={FACE} stroke={MUTED} strokeWidth="1.4" strokeDasharray="5 4" />
      <Txt x={x + w / 2} y={43} t={t} />
    </g>
  );
}

function OrderSelf() {
  return (
    <svg viewBox="0 0 400 112" className="w-full h-auto" style={{ maxWidth: 400 }} role="img" aria-label="ひなさんの まえに 5にんの わく、うしろに 6にんの わく">
      <Box x={16} w={140} t="まえに 5にん" />
      <Kid x={184} y={26} hat={RED} />
      <Txt x={184} y={78} t="ひなさん" c={RED} s={13} />
      <Box x={212} w={168} t="うしろに 6にん" />
      <Txt x={200} y={102} t="みんなを かぞえるには、だれと だれを あわせる？" />
    </svg>
  );
}

export const E1O_FIGURES: Record<string, () => ReactElement> = {
  "<<E1O_LINE>>": OrderLine,
  "<<E1O_FLAG>>": OrderFlag,
  "<<E1O_SELF>>": OrderSelf,
};
