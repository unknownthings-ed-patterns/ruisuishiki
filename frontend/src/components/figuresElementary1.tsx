/**
 * 小学校算数 1年「数と計算」6 系列の図（背骨 docs/elementary_e1_number_design.md §2）。
 *
 * 1年は数える対象が見えないと解けないので、step1・質的変化に加えて「数える必要がある step」
 * にも図を置く（裁定3・1年だけの例外）。図に答え（合計・差・余り）は書かない。
 * 答えの数を数えれば分かる図は「数えること自体が問題」の step だけ。
 * 素材は丸・星・おはじき・10 マスの枠（2×5）・いす・とり・ふうせんなど一般的なもの。
 *
 * 図の中の文字（キャプション）は 1年の言葉（ひらがな）で書き、問いの形で終える（Q5）。
 * aria-label は読み上げ用のプレーンな日本語。
 *
 * Math.tsx の MathBody は E1_FIGURES[marker] を引いて描画する（マーカーを足したらここに登録）。
 */

import type { ReactElement, ReactNode } from "react";

const INK = "var(--foreground)";
const MUTED = "var(--muted)";
const ACCENT = "var(--accent)";
const RED = "#d9534f";
const BLUE = "#3b78c9";
const WHITE = "var(--background)";

type Pt = [number, number];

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

function Dot({ c, r = 9, fill, stroke = INK }: { c: Pt; r?: number; fill: string; stroke?: string }) {
  return <circle cx={c[0]} cy={c[1]} r={r} fill={fill} stroke={stroke} strokeWidth="1.4" />;
}

function Row({ n, x0, y, gap, r = 9, fill }: { n: number; x0: number; y: number; gap: number; r?: number; fill: string }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Dot key={i} c={[x0 + i * gap, y]} r={r} fill={fill} />
      ))}
    </>
  );
}

function Label({ x, y, text, color = INK, anchor = "end" }: { x: number; y: number; text: string; color?: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y + 5} fontSize="14" fill={color} textAnchor={anchor}>
      {text}
    </text>
  );
}

/** 10 マスの枠（2 だん × 5）。filled 個を左上から埋める。 */
function TenFrame({ x, y, filled, cell = 26, fill = RED }: { x: number; y: number; filled: number; cell?: number; fill?: string }) {
  const cells = [];
  for (let k = 0; k < 10; k++) {
    const cx = x + (k % 5) * cell;
    const cy = y + Math.floor(k / 5) * cell;
    cells.push(<rect key={`c${k}`} x={cx} y={cy} width={cell} height={cell} fill="none" stroke={INK} strokeWidth="1.3" />);
    if (k < filled) cells.push(<Dot key={`d${k}`} c={[cx + cell / 2, cy + cell / 2]} r={cell * 0.34} fill={fill} />);
  }
  return <>{cells}</>;
}

function Chair({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeWidth="1.6" fill="none">
      <rect x={x - 10} y={y - 16} width={20} height={12} rx={2} fill="color-mix(in oklch, var(--accent) 18%, transparent)" />
      <line x1={x - 10} y1={y - 4} x2={x + 10} y2={y - 4} />
      <line x1={x - 8} y1={y - 4} x2={x - 8} y2={y + 10} />
      <line x1={x + 8} y1={y - 4} x2={x + 8} y2={y + 10} />
    </g>
  );
}

function Child({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeWidth="1.5">
      <circle cx={x} cy={y - 12} r={7} fill="color-mix(in oklch, var(--accent-warm) 40%, transparent)" />
      <path d={`M ${x - 9} ${y + 12} Q ${x} ${y - 6} ${x + 9} ${y + 12} Z`} fill="color-mix(in oklch, var(--accent-warm) 25%, transparent)" />
    </g>
  );
}

function Star({ c, r = 9, fill = RED }: { c: Pt; r?: number; fill?: string }) {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 === 0 ? r : r * 0.45;
    pts.push(`${c[0] + rr * Math.cos(a)},${c[1] + rr * Math.sin(a)}`);
  }
  return <polygon points={pts.join(" ")} fill={fill} stroke={INK} strokeWidth="1" />;
}

function Bird({ x, y, fill = "color-mix(in oklch, var(--accent) 35%, transparent)" }: { x: number; y: number; fill?: string }) {
  return (
    <g stroke={INK} strokeWidth="1.3">
      <ellipse cx={x} cy={y} rx={11} ry={8} fill={fill} />
      <circle cx={x + 9} cy={y - 6} r={5} fill={fill} />
      <polygon points={`${x + 14},${y - 7} ${x + 19},${y - 5} ${x + 14},${y - 4}`} fill="#e0a030" />
    </g>
  );
}

function Balloon({ x, y, fill, faded = false }: { x: number; y: number; fill: string; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.55 : 1} stroke={INK} strokeWidth="1.3">
      <ellipse cx={x} cy={y} rx={11} ry={14} fill={fill} />
      <path d={`M ${x} ${y + 14} q -4 10 0 20`} fill="none" />
    </g>
  );
}

function Arrow({ from, to, color = ACCENT }: { from: Pt; to: Pt; color?: string }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const s = 8;
  const bx = to[0] - ux * s;
  const by = to[1] - uy * s;
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={bx} y2={by} stroke={color} strokeWidth="2" />
      <polygon points={`${to[0]},${to[1]} ${bx - uy * 4.5},${by + ux * 4.5} ${bx + uy * 4.5},${by - ux * 4.5}`} fill={color} />
    </g>
  );
}

/* ===================== e1_count_01 ===================== */

/** count step1・辞書「1たい1」：こども 7 にん・いす 5 こ（左そろえ、むすぶ線は描かない）。 */
export function E1CountChairs() {
  return (
    <Frame w={360} h={130} label="上の段にこどもが7人、下の段にいすが5こ、左をそろえて並んでいる" caption="すわれない こどもは なんにん？">
      {Array.from({ length: 7 }, (_, i) => <Child key={i} x={50 + i * 42} y={40} />)}
      {Array.from({ length: 5 }, (_, i) => <Chair key={i} x={50 + i * 42} y={100} />)}
    </Frame>
  );
}

/** count step2・derivation：あか 9・しろ 6 の 2 列（左そろえ・同じ間かく）。 */
export function E1CountRows() {
  return (
    <Frame w={360} h={100} label="上の列に赤いおはじきが9こ、下の列に白いおはじきが6こ、左をそろえて同じ間かくで並んでいる" caption="むすべないで のこるのは なんこ？">
      <Label x={40} y={30} text="あか" color={RED} />
      <Row n={9} x0={62} y={30} gap={32} fill={RED} />
      <Label x={40} y={72} text="しろ" />
      <Row n={6} x0={62} y={72} gap={32} fill={WHITE} />
    </Frame>
  );
}

/** count step3：おおきい まる 6 こを広く、ちいさい まる 8 こを詰めて（見た目の長さは おおきい方が長い）。 */
export function E1CountSpread() {
  return (
    <Frame w={380} h={110} label="上の列は大きい丸が6こ、広い間かくで長く並ぶ。下の列は小さい丸が8こ、つまって短く並ぶ" caption="のこるのは どちらの まる？">
      <Row n={6} x0={40} y={32} gap={60} r={15} fill="color-mix(in oklch, var(--accent) 30%, transparent)" />
      <Row n={8} x0={40} y={84} gap={20} r={6} fill="color-mix(in oklch, var(--accent-warm) 60%, transparent)" />
    </Frame>
  );
}

/** count step4：横 1 列の 6 こ と 2×3 のかたまり 6 こ。 */
export function E1CountSame() {
  const block: Pt[] = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) block.push([268 + c * 26, 38 + r * 26]);
  return (
    <Frame w={360} h={100} label="左に星が横1列に6こ、右に星が2だん3れつのかたまりで6こ" caption="むすぶと、のこるのは なんこ？">
      {Array.from({ length: 6 }, (_, i) => <Star key={i} c={[24 + i * 36, 50]} r={11} fill="#e0b030" />)}
      {block.map((c, i) => <Star key={`b${i}`} c={c} r={11} fill="#e0b030" />)}
    </Frame>
  );
}

/** count step5：いす 6 こ（すわっている こどもは描かない）。 */
export function E1CountSeats() {
  return (
    <Frame w={320} h={80} label="いすが6こ並んでいる。こどもは描かれていない" caption="2こ あまった。こどもは なんにん？">
      {Array.from({ length: 6 }, (_, i) => <Chair key={i} x={50 + i * 44} y={40} />)}
    </Frame>
  );
}

/** count step7：あかの はこ → いしの列 → あおの はこ（ふた・？）。 */
export function E1CountStones() {
  const stone = "color-mix(in oklch, var(--muted) 45%, transparent)";
  return (
    <Frame w={400} h={150} label="左に赤い箱があり赤いおはじきが6こ入っている。その下に、赤いおはじきと1こずつ結んだ石が6こ並ぶ。右には、ふたのしまった青い箱があり、中の数ははてな" caption="あおの おはじきは なんこ？">
      <rect x={14} y={14} width={150} height={44} rx={6} fill="none" stroke={RED} strokeWidth="2" />
      <Row n={6} x0={34} y={36} gap={22} r={7} fill={RED} />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={34 + i * 22} y1={44} x2={34 + i * 22} y2={86} stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 3" />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={`s${i}`} cx={34 + i * 22} cy={96} rx={9} ry={7} fill={stone} stroke={INK} strokeWidth="1.2" />
      ))}
      <Label x={89} y={124} text="いし" anchor="middle" />
      <Arrow from={[180, 96]} to={[250, 70]} />
      <rect x={260} y={30} width={120} height={70} rx={6} fill="color-mix(in oklch, #3b78c9 15%, transparent)" stroke={BLUE} strokeWidth="2" />
      <rect x={254} y={22} width={132} height={12} rx={3} fill={BLUE} />
      <text x={320} y={76} fontSize="26" fill={BLUE} textAnchor="middle" fontWeight="700">?</text>
    </Frame>
  );
}

/** count step9：いし 7 こ と ア〜オ（ア 横 7・イ 2 だん 4＋3・ウ 広く 6・エ 輪 7・オ 詰めて 8）。 */
export function E1CountGroups() {
  const stone = "color-mix(in oklch, var(--muted) 45%, transparent)";
  const f = "color-mix(in oklch, var(--accent-warm) 55%, transparent)";
  const ring: Pt[] = Array.from({ length: 7 }, (_, k) => {
    const a = -Math.PI / 2 + (2 * Math.PI * k) / 7;
    return [300 + 24 * Math.cos(a), 128 + 24 * Math.sin(a)];
  });
  return (
    <Frame w={420} h={250} label="上に石が7こ。その下に、アからオの5つのなかま。アは横1列、イは2だん、ウは広い間かくの1列、エは輪の形、オはつまった1列に並んでいる" caption="いしと のこりなく むすべる なかまは いくつ？">
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse key={i} cx={130 + i * 26} cy={22} rx={9} ry={7} fill={stone} stroke={INK} strokeWidth="1.2" />
      ))}
      <Label x={116} y={22} text="いし" />
      {/* ア */}
      <Label x={24} y={70} text="ア" />
      <Row n={7} x0={40} y={70} gap={20} r={7} fill={f} />
      {/* イ */}
      <Label x={24} y={124} text="イ" />
      <Row n={4} x0={40} y={112} gap={20} r={7} fill={f} />
      <Row n={3} x0={40} y={136} gap={20} r={7} fill={f} />
      {/* ウ */}
      <Label x={24} y={190} text="ウ" />
      <Row n={6} x0={40} y={190} gap={34} r={7} fill={f} />
      {/* エ */}
      <Label x={262} y={128} text="エ" />
      {ring.map((c, i) => <Dot key={`r${i}`} c={c} r={7} fill={f} />)}
      {/* オ */}
      <Label x={262} y={70} text="オ" />
      <Row n={8} x0={280} y={70} gap={16} r={6} fill={f} />
    </Frame>
  );
}

/* ===================== e1_teen_01 ===================== */

/** teen step1・derivation・辞書「10のまとまり」：枠いっぱい（10）＋ばら 4。 */
export function E1TeenFrame() {
  return (
    <Frame w={300} h={90} label="10マスのわくに丸が10こ入っていっぱい。わくのそとに丸が4こ" caption="ぜんぶで なんこ？">
      <TenFrame x={20} y={18} filled={10} />
      <Row n={4} x0={186} y={44} gap={26} r={9} fill={RED} />
    </Frame>
  );
}

const SCATTER16: Pt[] = [
  [30, 28], [78, 50], [120, 22], [168, 46], [214, 20], [262, 52], [300, 26],
  [46, 92], [96, 108], [140, 80], [190, 104], [236, 84], [286, 106],
  [64, 150], [150, 142], [250, 146],
];

/** teen step4：ばらばらの ほし 16 こ（かこみは描かない）。 */
export function E1TeenScatter() {
  return (
    <Frame w={330} h={170} label="星がばらばらに散らばっている。まとまりのかこみはない" caption="ほしは ぜんぶで なんこ？">
      {SCATTER16.map((c, i) => <Star key={i} c={c} r={10} fill="#e0b030" />)}
    </Frame>
  );
}

/** teen step6：あか＝枠＋ばら 3、あお＝ばら 9（長く並ぶ）。 */
export function E1TeenCompare() {
  return (
    <Frame w={400} h={130} label="上は赤い丸。10マスのわくがいっぱいで、そとにばらが3こ。下は青い丸がばらで9こ、長く並んでいる" caption="むすぶと、のこるのは なんこ？">
      <Label x={40} y={38} text="あか" color={RED} />
      <TenFrame x={50} y={12} filled={10} cell={24} />
      <Row n={3} x0={192} y={36} gap={24} r={8} fill={RED} />
      <Label x={40} y={100} text="あお" color={BLUE} />
      <Row n={9} x0={64} y={100} gap={38} r={9} fill={BLUE} />
    </Frame>
  );
}

/** teen step7：あか＝枠＋ばら 2、あお＝ばら 7。 */
export function E1TeenCompare2() {
  return (
    <Frame w={360} h={130} label="上は赤い丸。10マスのわくがいっぱいで、そとにばらが2こ。下は青い丸がばらで7こ" caption="むすぶと、のこるのは なんこ？">
      <Label x={40} y={38} text="あか" color={RED} />
      <TenFrame x={50} y={12} filled={10} cell={24} />
      <Row n={2} x0={192} y={36} gap={24} r={8} fill={RED} />
      <Label x={40} y={100} text="あお" color={BLUE} />
      <Row n={7} x0={64} y={100} gap={30} r={9} fill={BLUE} />
    </Frame>
  );
}

const SCATTER14: Pt[] = [
  [24, 24], [70, 44], [112, 18], [156, 40], [200, 22], [246, 46],
  [40, 86], [92, 98], [138, 74], [184, 96], [230, 80],
  [60, 136], [146, 130], [222, 134],
];

/** teen step10：あか＝ばらばらの ほし 14、あお＝枠＋ばら 1。 */
export function E1TeenScatterCompare() {
  return (
    <Frame w={420} h={170} label="左に赤い星がばらばらに散らばっている。右に青い丸、10マスのわくがいっぱいで、そとにばらが1こ" caption="むすぶと、のこるのは なんこ？">
      <Label x={8} y={160} text="あか" color={RED} anchor="start" />
      {SCATTER14.map((c, i) => <Star key={i} c={[c[0] + 6, c[1] + 6]} r={10} fill={RED} />)}
      <Label x={300} y={30} text="あお" color={BLUE} anchor="start" />
      <TenFrame x={280} y={56} filled={10} cell={22} fill={BLUE} />
      <Dot c={[300, 128]} r={8} fill={BLUE} />
    </Frame>
  );
}

/* ===================== e1_addition_01 ===================== */

function Flower({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g stroke={INK} strokeWidth="1.1">
      {Array.from({ length: 5 }, (_, k) => {
        const a = (2 * Math.PI * k) / 5;
        return <circle key={k} cx={x + 8 * Math.cos(a)} cy={y + 8 * Math.sin(a)} r={6} fill={fill} />;
      })}
      <circle cx={x} cy={y} r={4} fill="#e0b030" />
    </g>
  );
}

/** add step1・derivation・辞書「たしざん」：あか 3・しろ 4（離して）。 */
export function E1AddJoin() {
  return (
    <Frame w={340} h={80} label="左に赤い花が3こ、少しはなれて右に白い花が4こ" caption="あわせて なんこ？">
      {Array.from({ length: 3 }, (_, i) => <Flower key={i} x={34 + i * 40} y={40} fill={RED} />)}
      {Array.from({ length: 4 }, (_, i) => <Flower key={`w${i}`} x={186 + i * 40} y={40} fill={WHITE} />)}
    </Frame>
  );
}

/** add step3：とり 5 わ ＋ とんでくる 4 わ（矢印）。 */
export function E1AddGrow() {
  return (
    <Frame w={380} h={130} label="下の木のえだに鳥が5わとまっている。右上から鳥が4わ、矢印の向きにとんでくる" caption="ぜんぶで なんわ？">
      <line x1={10} y1={104} x2={240} y2={104} stroke="#8a6a40" strokeWidth="5" strokeLinecap="round" />
      {Array.from({ length: 5 }, (_, i) => <Bird key={i} x={34 + i * 42} y={92} />)}
      {Array.from({ length: 4 }, (_, i) => <Bird key={`f${i}`} x={270 + (i % 2) * 44} y={24 + Math.floor(i / 2) * 30} fill="color-mix(in oklch, var(--accent-warm) 45%, transparent)" />)}
      <Arrow from={[262, 70]} to={[226, 86]} />
    </Frame>
  );
}

/* ===================== e1_subtraction_01 ===================== */

/** sub step1・辞書「ひきざん」：ふうせん 5 こが てもとに、3 こが とんで いく（はじめの 8 こ）。 */
export function E1SubAway() {
  const cols = ["#d9534f", "#e0b030", "#3b78c9", "#5aa469", "#c86fb0"];
  return (
    <Frame w={360} h={150} label="はじめに風船が8こ。そのうち5こは下に残り、3こはうすい色で右上にとんでいく" caption="のこりは なんこ？">
      {Array.from({ length: 5 }, (_, i) => <Balloon key={i} x={34 + i * 34} y={100} fill={cols[i]} />)}
      {Array.from({ length: 3 }, (_, i) => <Balloon key={`a${i}`} x={250 + i * 34} y={40 + (i % 2) * 14} fill={cols[(i + 2) % 5]} faded />)}
      <Arrow from={[200, 96]} to={[240, 66]} />
    </Frame>
  );
}

/** sub step6・derivation：あか 8・しろ 5 の 2 列（左そろえ）。 */
export function E1SubDiff() {
  return (
    <Frame w={340} h={100} label="上の列に赤いおはじきが8こ、下の列に白いおはじきが5こ、左をそろえて並んでいる" caption="あかは しろより なんこ おおい？">
      <Label x={40} y={30} text="あか" color={RED} />
      <Row n={8} x0={62} y={30} gap={32} fill={RED} />
      <Label x={40} y={72} text="しろ" />
      <Row n={5} x0={62} y={72} gap={32} fill={WHITE} />
    </Frame>
  );
}

/* ===================== e1_carry_01 ===================== */

/** carry step1・derivation・辞書「くりあがり」：枠に 9（1 マスあき）＋ばら 5。 */
export function E1CarryNine() {
  return (
    <Frame w={320} h={90} label="10マスのわくに丸が9こ入っていて、1マスあいている。わくのそとに丸が5こ" caption="あわせて なんこ？">
      <TenFrame x={20} y={18} filled={9} />
      <Row n={5} x0={182} y={44} gap={26} r={9} fill={BLUE} />
    </Frame>
  );
}

/** carry step6：ばら 2 ＋ 枠に 9。 */
export function E1CarrySmallBig() {
  return (
    <Frame w={300} h={90} label="左に丸が2こ。右に10マスのわくがあり、丸が9こ入っていて1マスあいている" caption="あわせて なんこ？">
      <Row n={2} x0={30} y={44} gap={26} r={9} fill={BLUE} />
      <TenFrame x={120} y={18} filled={9} />
    </Frame>
  );
}

/* ===================== e1_borrow_01 ===================== */

/** borrow step1・辞書「くりさがり」：枠 10＋ばら 5。 */
export function E1BorrowFifteen() {
  return (
    <Frame w={320} h={90} label="10マスのわくがいっぱいで丸が10こ。わくのそとに丸が5こ" caption="ここから 9こ とると？">
      <TenFrame x={20} y={18} filled={10} />
      <Row n={5} x0={182} y={44} gap={26} r={9} fill={RED} />
    </Frame>
  );
}

/** borrow step6・derivation：枠 10＋ばら 1。 */
export function E1BorrowEleven() {
  return (
    <Frame w={260} h={90} label="10マスのわくがいっぱいで丸が10こ。わくのそとに丸が1こ" caption="ここから 2こ とると？">
      <TenFrame x={20} y={18} filled={10} />
      <Dot c={[190, 44]} r={9} fill={RED} />
    </Frame>
  );
}

/* ===================== e1_compose_01 ===================== */

/** compose step1：ぜんぶで 6こ。みえて いる 2こ と、てで かくした ところ（かくれた かずは かかない）。 */
export function E1ComposeHide() {
  return (
    <Frame w={340} h={110} label="おはじきが全部で6こ。左に2こ見えていて、右側は手でかくされている" caption="かくれて いるのは なんこ？">
      <Label x={170} y={14} text="ぜんぶで 6こ" anchor="middle" />
      <Row n={2} x0={60} y={62} gap={34} r={12} fill={RED} />
      <path
        d="M 130 92 C 120 60 132 34 160 30 C 176 22 196 24 206 34 C 222 26 244 30 250 44 C 270 44 282 60 278 78 C 284 92 270 100 256 98 L 140 100 Z"
        fill="color-mix(in oklch, var(--accent-warm) 45%, transparent)"
        stroke={INK}
        strokeWidth="1.5"
      />
      <Label x={205} y={66} text="て" anchor="middle" />
    </Frame>
  );
}

/** compose step5・derivation：10 この わけかたを ならべる（あか 1・2・3 と しろ 9・8・7、さいごの だんは あか 6・しろ ？）。 */
export function E1ComposeLadder() {
  const rows = [1, 2, 3];
  const g = 24;
  return (
    <Frame w={380} h={170} label="10このおはじきの分け方を4だん並べている。1だんめは赤1こと白9こ、2だんめは赤2こと白8こ、3だんめは赤3こと白7こ。4だんめは赤6こで、白ははてな" caption="あかが 6この とき、しろは なんこ？">
      {rows.map((a, k) => (
        <g key={k}>
          <Row n={a} x0={40} y={22 + k * 32} gap={g} r={8} fill={RED} />
          <Row n={10 - a} x0={40 + a * g} y={22 + k * 32} gap={g} r={8} fill={WHITE} />
        </g>
      ))}
      <Row n={6} x0={40} y={22 + 3 * 32} gap={g} r={8} fill={RED} />
      <text x={40 + 6 * g + 10} y={22 + 3 * 32 + 7} fontSize="20" fill={INK} fontWeight="700">?</text>
    </Frame>
  );
}

/** compose step7：10 こを あか 4・しろ 6 に わけた ところ（かえた あとの しろは かかない）。 */
export function E1ComposeMove() {
  return (
    <Frame w={340} h={70} label="おはじきが10こ横に並んでいる。左の4こが赤、右の6こが白" caption="あかを 7こに すると、しろは なんこ？">
      <Row n={4} x0={30} y={30} gap={31} r={11} fill={RED} />
      <Row n={6} x0={30 + 4 * 31} y={30} gap={31} r={11} fill={WHITE} />
    </Frame>
  );
}

/* ===================== e1_hundred_01 ===================== */

/** 10 この まとまり（たてに 10 こ ならべて わくで かこむ）。 */
function TenBar({ x, y, fill = RED, r = 5 }: { x: number; y: number; fill?: string; r?: number }) {
  const gap = r * 2 + 2;
  return (
    <g>
      <rect x={x - r - 3} y={y - r - 3} width={2 * r + 6} height={gap * 10 + 4} rx={4} fill="none" stroke={INK} strokeWidth="1.4" />
      {Array.from({ length: 10 }, (_, i) => (
        <Dot key={i} c={[x, y + i * gap]} r={r} fill={fill} />
      ))}
    </g>
  );
}

/** hundred step1：10 の まとまり 4 つ ＋ ばら 6 こ。 */
export function E1HundredBundles() {
  return (
    <Frame w={360} h={150} label="10こずつかこんだまとまりが4つと、ばらのおはじきが6こ" caption="ぜんぶで なんこ？">
      {Array.from({ length: 4 }, (_, i) => <TenBar key={i} x={30 + i * 28} y={14} />)}
      {Array.from({ length: 6 }, (_, i) => (
        <Dot key={`b${i}`} c={[180 + (i % 3) * 30, 50 + Math.floor(i / 3) * 34]} r={9} fill={RED} />
      ))}
    </Frame>
  );
}

/** hundred step4・derivation・辞書「くらい」：じゅうの くらい／いちの くらい の ひょうに 47 と 74。 */
export function E1HundredSwap() {
  const cw = 92;
  const table = (x: number, tens: string, ones: string) => (
    <g>
      <rect x={x} y={14} width={cw * 2} height={28} fill="color-mix(in oklch, var(--accent) 12%, transparent)" stroke={INK} strokeWidth="1.3" />
      <rect x={x} y={42} width={cw * 2} height={46} fill="none" stroke={INK} strokeWidth="1.3" />
      <line x1={x + cw} y1={14} x2={x + cw} y2={88} stroke={INK} strokeWidth="1.3" />
      <text x={x + cw / 2} y={33} fontSize="12" fill={INK} textAnchor="middle">じゅうの くらい</text>
      <text x={x + cw * 1.5} y={33} fontSize="12" fill={INK} textAnchor="middle">いちの くらい</text>
      <text x={x + cw / 2} y={76} fontSize="28" fill={INK} textAnchor="middle" fontWeight="700">{tens}</text>
      <text x={x + cw * 1.5} y={76} fontSize="28" fill={INK} textAnchor="middle" fontWeight="700">{ones}</text>
    </g>
  );
  return (
    <Frame w={420} h={100} label="左の表は、じゅうのくらいが4、いちのくらいが7。右の表は、じゅうのくらいが7、いちのくらいが4" caption="10の まとまりは なんこ ちがう？">
      {table(14, "4", "7")}
      {table(222, "7", "4")}
    </Frame>
  );
}

/** hundred step6：10 の まとまり 9 つ ＋ ばら 9 こ ＋ ふえる 1 こ（？）。 */
export function E1HundredNinetyNine() {
  return (
    <Frame w={420} h={150} label="10こずつかこんだまとまりが9つと、ばらのおはじきが9こ。その横に、点線の丸で、もう1こふえるおはじき" caption="もう 1こ ふえると、ぜんぶで いくつ？">
      {Array.from({ length: 9 }, (_, i) => <TenBar key={i} x={22 + i * 24} y={14} />)}
      {Array.from({ length: 9 }, (_, i) => (
        <Dot key={`b${i}`} c={[262 + (i % 3) * 26, 34 + Math.floor(i / 3) * 30]} r={9} fill={RED} />
      ))}
      <circle cx={370} cy={64} r={11} fill="none" stroke={ACCENT} strokeWidth="2" strokeDasharray="4 3" />
      <text x={370} y={69} fontSize="12" fill={ACCENT} textAnchor="middle" fontWeight="700">+1</text>
    </Frame>
  );
}

/** マーカー → 図。Math.tsx の MathBody がこの表を引く。 */
export const E1_FIGURES: Record<string, () => ReactElement> = {
  "<<E1_COUNT_CHAIRS>>": E1CountChairs,
  "<<E1_COUNT_ROWS>>": E1CountRows,
  "<<E1_COUNT_SPREAD>>": E1CountSpread,
  "<<E1_COUNT_SAME>>": E1CountSame,
  "<<E1_COUNT_SEATS>>": E1CountSeats,
  "<<E1_COUNT_STONES>>": E1CountStones,
  "<<E1_COUNT_GROUPS>>": E1CountGroups,
  "<<E1_TEEN_FRAME>>": E1TeenFrame,
  "<<E1_TEEN_SCATTER>>": E1TeenScatter,
  "<<E1_TEEN_COMPARE>>": E1TeenCompare,
  "<<E1_TEEN_COMPARE2>>": E1TeenCompare2,
  "<<E1_TEEN_SCATTER_COMPARE>>": E1TeenScatterCompare,
  "<<E1_ADD_JOIN>>": E1AddJoin,
  "<<E1_ADD_GROW>>": E1AddGrow,
  "<<E1_SUB_AWAY>>": E1SubAway,
  "<<E1_SUB_DIFF>>": E1SubDiff,
  "<<E1_CARRY_NINE>>": E1CarryNine,
  "<<E1_CARRY_SMALL_BIG>>": E1CarrySmallBig,
  "<<E1_BORROW_FIFTEEN>>": E1BorrowFifteen,
  "<<E1_BORROW_ELEVEN>>": E1BorrowEleven,
  "<<E1_COMPOSE_HIDE>>": E1ComposeHide,
  "<<E1_COMPOSE_LADDER>>": E1ComposeLadder,
  "<<E1_COMPOSE_MOVE>>": E1ComposeMove,
  "<<E1_HUNDRED_BUNDLES>>": E1HundredBundles,
  "<<E1_HUNDRED_SWAP>>": E1HundredSwap,
  "<<E1_HUNDRED_NINETYNINE>>": E1HundredNinetyNine,
};
