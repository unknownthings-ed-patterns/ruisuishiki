/**
 * 高校数学（確率・整数の性質・式と証明）の図のうち、2026-12-27 に描き直したもの。
 *
 * - 末尾が _ASK のもの … step の問い専用（同じ場面の解説・辞書用の図とは分けてある）。
 * - それ以外 … もとからあるマーカーの図（step だけ、または解説・辞書と共用）。
 *
 * step の図には、答え・途中の値・発見を描かず、キャプションは問いで終える。aria-label も同じ。
 */

import type { ReactElement } from "react";
import { ACC, Arrow, BG, Curve, Fig, INK, L, MID, MUTED, PALE, SOFT, T, curve } from "./figuresHighSchool";

const GRAY = "color-mix(in oklch, var(--foreground) 9%, transparent)";
/** 上の説明（1行）。 */
const Cap = ({ w = 360, y = 20, children }: { w?: number; y?: number; children: string }) => (
  <T x={w / 2} y={y} c={MUTED}>{children}</T>
);
/** 下の問い（1行か2行）。 */
const Ask = ({ w = 360, y, lines }: { w?: number; y: number; lines: string[] }) => (
  <>
    {lines.map((s, i) => (
      <T key={s} x={w / 2} y={y + 17 * i} c={ACC}>{s}</T>
    ))}
  </>
);
function Box({ x, y, w, h, fill = PALE, c = INK, dash, rx = 5, text, s = 13, tc = INK }: { x: number; y: number; w: number; h: number; fill?: string; c?: string; dash?: boolean; rx?: number; text?: string; s?: number; tc?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={dash ? "none" : fill} stroke={c} strokeWidth="1.2" strokeDasharray={dash ? "4 3" : undefined} />
      {text && <T x={x + w / 2} y={y + h / 2 + s * 0.36} s={s} c={tc}>{text}</T>}
    </g>
  );
}
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// ------------------------------------------------------------ 確率

/** 事象を同じ重さの粒に割る（解説・辞書）。 */
function ProbGrain() {
  const on = [1, 4, 6, 9, 10];
  return (
    <Fig w={360} h={214} label="一般の例。起こりやすさを測りたい事象を、同じ重さの12個の粒に割った図。5個に色がついている。粒の数は例">
      <Cap>一般の例（粒の数も、色のついた数も例）</Cap>
      <path d="M 44 70 C 60 50 92 52 104 60 C 132 54 156 74 148 96 C 160 120 136 146 112 140 C 92 154 60 150 50 134 C 26 128 24 88 44 70 Z" fill={PALE} stroke={INK} strokeWidth="1.3" />
      <T x={92} y={95}>起こりやすさを</T>
      <T x={92} y={112}>測りたい事象</T>
      <Arrow x1={160} y1={102} x2={188} y2={102} c={ACC} />
      <T x={264} y={48} c={MUTED}>同じ重さの粒に割る</T>
      {range(12).map((i) => (
        <rect key={i} x={198 + 34 * (i % 4)} y={58 + 34 * Math.floor(i / 4)} width="30" height="30" rx="5" fill={on.includes(i) ? MID : BG} stroke={on.includes(i) ? ACC : MUTED} strokeWidth="1.2" />
      ))}
      <Ask y={196} lines={["同じ重さの粒に割れたら、あとは何を数えればいい？"]} />
    </Fig>
  );
}
const PIPS: [number, number][][] = [
  [[0, 0]],
  [[-1, -1], [1, 1]],
  [[-1, -1], [0, 0], [1, 1]],
  [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
];
/** 確率 step1：サイコロの6つの目。色はつけない。 */
function ProbGrainAsk() {
  return (
    <Fig w={360} h={116} label="サイコロの6つの目を、同じ大きさの6個の粒として並べた図。どの目があてはまるかの印は付けない">
      <Cap>起こりうる目を、1 つずつ粒にすると</Cap>
      {PIPS.map((p, i) => (
        <g key={i}>
          <Box x={27 + 52 * i} y={36} w={44} h={44} rx={8} />
          {p.map(([a, b]) => (
            <circle key={`${a},${b}`} cx={49 + 52 * i + 11 * a} cy={58 + 11 * b} r="3.6" fill={INK} />
          ))}
        </g>
      ))}
      <Ask y={105} lines={["6 つの粒は、どれも同じ重さ？"]} />
    </Fig>
  );
}
function ProbDiceGrid() {
  return (
    <Fig w={360} h={252} label="サイコロAとBの目の組を並べた6×6の表。36のマスはどれも同じ起こりやすさ。和が同じマスがどう並ぶかをたずねる">
      <T x={190} y={16} c={MUTED}>B の目 →</T>
      <T x={62} y={56} c={MUTED}>A の目</T>
      <T x={62} y={72} c={MUTED}>↓</T>
      {range(6).map((i) => (
        <g key={i}>
          <T x={120 + 29 * i} y={36}>{i + 1}</T>
          <T x={95} y={57 + 27 * i}>{i + 1}</T>
          {range(6).map((j) => (
            <rect key={j} x={107 + 29 * i} y={42 + 27 * j} width="26" height="23" rx="3" fill={PALE} stroke={MUTED} strokeWidth="1" />
          ))}
        </g>
      ))}
      <Ask y={224} lines={["36 のマスは、みんな同じ重さ。", "和が同じマスは、どの向きに並ぶ？"]} />
    </Fig>
  );
}
/** 1ずつやせる木（3冊を並べる例）：解説・辞書。 */
function CountTreeShrink() {
  const X = [40, 120, 210, 300];
  const Y3 = range(6).map((i) => 52 + 26 * i);
  return (
    <Fig w={360} h={222} label="3冊の本を左・中・右に並べる例の樹形図。枝は3本、2本、1本と、置くたびに1本ずつ減っていく">
      <Cap y={16}>3 冊の本を並べる例</Cap>
      {["左", "中", "右"].map((s, i) => <T key={s} x={X[i + 1]} y={36} c={MUTED}>{s}</T>)}
      {range(3).map((i) => {
        const y = (Y3[2 * i] + Y3[2 * i + 1]) / 2;
        return (
          <g key={i}>
            <L x1={X[0]} y1={117} x2={X[1]} y2={y} />
            {[0, 1].map((j) => (
              <g key={j}>
                <L x1={X[1]} y1={y} x2={X[2]} y2={Y3[2 * i + j]} />
                <L x1={X[2]} y1={Y3[2 * i + j]} x2={X[3]} y2={Y3[2 * i + j]} />
                <circle cx={X[2]} cy={Y3[2 * i + j]} r="7" fill={BG} stroke={INK} strokeWidth="1.2" />
                <circle cx={X[3]} cy={Y3[2 * i + j]} r="7" fill={BG} stroke={INK} strokeWidth="1.2" />
              </g>
            ))}
            <circle cx={X[1]} cy={y} r="7" fill={BG} stroke={INK} strokeWidth="1.2" />
          </g>
        );
      })}
      <circle cx={X[0]} cy={117} r="4" fill={INK} />
      <Ask y={212} lines={["枝が 1 本ずつやせていく——なぜ？"]} />
    </Fig>
  );
}
/** 枝を扇にひらき、上から2本と下の1本だけ描いて、間は「…」で省く。 */
function FanCut({ x0, y0, x1, ys }: { x0: number; y0: number; x1: number; ys: number[] }) {
  const n = ys.length;
  const m = (ys[n - 2] + ys[n - 1]) / 2;
  return (
    <>
      {ys.map((y) => <L key={y} x1={x0} y1={y0} x2={x1} y2={y} />)}
      {[-6, 0, 6].map((d) => <circle key={d} cx={x1} cy={m + d} r="1.5" fill={MUTED} />)}
      {ys.map((y) => <circle key={y} cx={x1} cy={y} r="7" fill={BG} stroke={INK} strokeWidth="1.2" />)}
    </>
  );
}
/** 順列の解説：7冊を左・中・右に置く。 */
function CountTreeSeven() {
  return (
    <Fig w={360} h={206} label="7冊の本を左・中・右に置く樹形図。左の枝は7本、中の枝は残りの6本、右の枝は残りの5本。間の枝は省略してある">
      <T x={130} y={18} c={MUTED}>左</T>
      <T x={222} y={18} c={MUTED}>中</T>
      <T x={314} y={18} c={MUTED}>右</T>
      <circle cx={40} cy={90} r="4" fill={INK} />
      <FanCut x0={40} y0={90} x1={130} ys={[38, 66, 142]} />
      <FanCut x0={137} y0={66} x1={222} ys={[38, 66, 142]} />
      <FanCut x0={229} y0={66} x1={314} ys={[38, 66, 142]} />
      <T x={130} y={168}>7 本</T>
      <T x={222} y={168}>6 本</T>
      <T x={314} y={168}>5 本</T>
      <Ask y={196} lines={["1 冊置くたびに、枝が 1 本ずつやせていく"]} />
    </Fig>
  );
}
/** 確率 step1・解説：4人が一列にならぶ。枝は途中を省く。 */
function ProbQueueTreeAsk() {
  const X = [78, 160, 242, 324];
  return (
    <Fig w={360} h={214} label="4人が1番目から4番目までの場所にならぶ樹形図の一部。最初の枝は4本。残りの枝は途中まで描いて省略してある。並び方の総数は書かない">
      {["1 番目", "2 番目", "3 番目", "4 番目"].map((s, i) => <T key={s} x={X[i]} y={18} c={MUTED}>{s}</T>)}
      {[44, 82, 120, 158].map((y) => <L key={y} x1={18} y1={101} x2={X[0]} y2={y} />)}
      <circle cx={18} cy={101} r="4" fill={INK} />
      {[44, 82, 120].map((y) => <L key={y} x1={X[0]} y1={82} x2={X[1]} y2={y} />)}
      {[62, 102].map((y) => <L key={y} x1={X[1]} y1={82} x2={X[2]} y2={y} />)}
      {[62, 102].map((y) => <L key={y} x1={X[2]} y1={y} x2={X[3]} y2={y} />)}
      {[44, 120, 158].map((y) => <T key={y} x={X[0] + 18} y={y + 4} c={MUTED}>…</T>)}
      {[44, 120].map((y) => <T key={y} x={X[1] + 18} y={y + 4} c={MUTED}>…</T>)}
      {([[0, 44], [0, 82], [0, 120], [0, 158], [1, 44], [1, 82], [1, 120], [2, 62], [2, 102], [3, 62], [3, 102]] as [number, number][]).map(([i, y]) => (
        <circle key={`${i}-${y}`} cx={X[i]} cy={y} r="7" fill={BG} stroke={INK} strokeWidth="1.2" />
      ))}
      <Ask y={186} lines={["4 人の並び方は、どれも同じ起こりやすさ？", "そのうち、背の順になるのは？"]} />
    </Fig>
  );
}
function ProbDisjoint() {
  return (
    <Fig w={360} h={206} label="面積1の箱の中に、重ならない2つの部分AとBがある。AかBが起こる面積をどう作るかをたずねる">
      <Box x={24} y={14} w={312} h={134} rx={10} />
      <T x={40} y={36} c={MUTED} a="start">全体の面積 ＝ 1</T>
      <Box x={44} y={50} w={104} h={76} fill={MID} c={ACC} text="A" s={15} />
      <Box x={176} y={50} w={80} h={76} fill={MID} c={ACC} text="B" s={15} />
      <T x={296} y={92} c={MUTED}>すきま</T>
      <Ask y={172} lines={["2 つが同時に起こらないとき、", "「A か B が起こる」の面積は、どう作れる？"]} />
    </Fig>
  );
}
/** 和と余事象 step4・解説：区分けだけ。 */
function ProbWantOrNotAsk() {
  return (
    <Fig w={360} h={166} label="全体の箱を、ほしい方と、そうでない方の2つに区分けした図。どちらから数えるかはたずねるだけにする">
      <Box x={24} y={14} w={312} h={114} rx={10} />
      <T x={40} y={36} c={MUTED} a="start">起こりうるすべて</T>
      <L x1={210} y1={46} x2={210} y2={128} c={INK} dash="5 4" />
      <T x={117} y={90} s={14}>ほしい方</T>
      <T x={273} y={90} s={14}>そうでない方</T>
      <Ask y={154} lines={["それぞれに入るのは、どんな出方？"]} />
    </Fig>
  );
}
/** 2段の枝分かれの骨組み。 */
function TwoStep({ up, down, second }: { up: string; down: string; second: [string, string, string, string] }) {
  const y1 = [66, 162];
  const y2 = [38, 94, 134, 190];
  return (
    <>
      <L x1={46} y1={114} x2={150} y2={y1[0]} c={INK} w={1.4} />
      <L x1={46} y1={114} x2={150} y2={y1[1]} c={INK} w={1.4} />
      <T x={92} y={76} c={ACC} a="end">{up}</T>
      <T x={92} y={160} c={ACC} a="end">{down}</T>
      {y2.map((y, i) => {
        const a = y1[i < 2 ? 0 : 1];
        return (
          <g key={y}>
            <L x1={150} y1={a} x2={304} y2={y} c={INK} />
            <circle cx={304} cy={y} r="3.6" fill={BG} stroke={ACC} strokeWidth="1.4" />
            <T x={236} y={(a + (y - a) * 0.56) + (i % 2 ? 17 : -8)} c={MUTED}>{second[i]}</T>
          </g>
        );
      })}
      {[[46, 114], [150, 66], [150, 162]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={ACC} />)}
      <T x={40} y={134} s={11} c={MUTED}>スタート</T>
    </>
  );
}
const ProbTreeWeighted = () => (
  <Fig w={360} h={246} label="独立な2つの試行の樹形図。1段目は起こるがp、起こらないは「？」。2段目は上の枝からも下の枝からも、qと1−qの2本に分かれる">
    <TwoStep up="起こる p" down="起こらない ？" second={["q", "1−q", "q", "1−q"]} />
    <Ask y={222} lines={["かけながら道をたどると、その道の起こりやすさになる。", "ほしいのは、どの道？"]} />
  </Fig>
);
const ProbTreeNoReturn = () => (
  <Fig w={360} h={246} label="くじを戻さずに2人が順に引く樹形図。1番目は当たりとはずれに分かれ、2番目もそれぞれ当たりとはずれに分かれる。確率の値は書かず、上の枝と下の枝で同じかどうかをたずねる">
    <T x={98} y={20} s={11} c={MUTED}>1 番目</T>
    <T x={236} y={20} s={11} c={MUTED}>2 番目</T>
    <TwoStep up="当たり" down="はずれ" second={["当たり ？", "はずれ ？", "当たり ？", "はずれ ？"]} />
    <T x={330} y={70} s={11} c={MUTED}>当たりが</T>
    <T x={330} y={84} s={11} c={MUTED}>出たあと</T>
    <T x={330} y={160} s={11} c={MUTED}>はずれが</T>
    <T x={330} y={174} s={11} c={MUTED}>出たあと</T>
    <Ask y={222} lines={["1 番目が引いたあと、残りのくじは", "上の道と下の道で同じ？"]} />
  </Fig>
);
function ProbPathsLast() {
  return (
    <Fig w={360} h={140} label="1回めから5回めまでの、空の5つのマス。結果が決まっているのはどのマスかをたずねる">
      <Cap>ちょうど 5 回めで決まるとき</Cap>
      {range(5).map((i) => (
        <g key={i}>
          <Box x={42 + 57 * i} y={36} w={46} h={42} dash c={MUTED} />
          <T x={65 + 57 * i} y={97} c={MUTED}>{`${i + 1} 回め`}</T>
        </g>
      ))}
      <Ask y={127} lines={["決まっているのは、どのマス？"]} />
    </Fig>
  );
}
function ProbShrink() {
  return (
    <Fig w={360} h={216} label="左はもとの全体1で、上の帯がA。Aが起こったと知ると、右のようにAの帯だけが新しい全体になり、その中でBの部分を測り直す">
      <T x={96} y={18} c={MUTED}>まだ何も知らない</T>
      <T x={276} y={18} c={ACC}>A が起こった世界</T>
      <Box x={24} y={28} w={144} h={124} rx={8} />
      <rect x={24.6} y={28.6} width="142.8" height="46" rx="7" fill={SOFT} />
      <rect x={24.6} y={28.6} width="90" height="46" rx="7" fill={MID} />
      <L x1={24} y1={75} x2={168} y2={75} c={ACC} w={1.4} />
      <L x1={114} y1={28} x2={114} y2={75} c={ACC} dash="4 3" />
      <T x={69} y={57} s={13}>A で B</T>
      <T x={141} y={57} s={12}>A だけ</T>
      <T x={96} y={118} c={MUTED}>もとの全体 ＝ 1</T>
      <L x1={168} y1={28} x2={216} y2={28} dash="4 3" />
      <L x1={168} y1={75} x2={216} y2={152} dash="4 3" />
      <Arrow x1={178} y1={60} x2={208} y2={60} c={ACC} w={1.8} />
      <T x={193} y={50} s={11} c={ACC}>知る</T>
      <Box x={216} y={28} w={120} h={124} rx={8} fill={SOFT} c={ACC} />
      <rect x={216.6} y={28.6} width="75" height="122.8" rx="7" fill={MID} />
      <L x1={291} y1={28} x2={291} y2={152} c={ACC} dash="4 3" />
      <T x={253} y={92} s={15}>B</T>
      <T x={276} y={168} s={11} c={ACC}>新しい全体 ＝ A</T>
      <Ask y={190} lines={["A が起こったと知ったとき、", "あなたの立っている「全体」は、左と右のどちら？"]} />
    </Fig>
  );
}
function ProbPosterior() {
  const R = [70, 112];
  return (
    <Fig w={360} h={232} label="左はもとの全体で、上の行が原因A、下の行が原因B。各行の左の濃い部分が、その原因を通って結果が起こった道。右は、結果が起こった部分だけを積み上げた新しい全体。大きさは例で、割合は書かない">
      <T x={100} y={18} c={MUTED}>起こりうるすべて</T>
      <T x={288} y={18} c={ACC}>新しい全体</T>
      <Box x={16} y={28} w={164} h={124} rx={6} fill={BG} />
      {R.map((w, i) => (
        <g key={w}>
          <rect x={16.6} y={28.6 + 62 * i} width={w} height="61" fill={i ? SOFT : MID} stroke={ACC} strokeWidth="1.2" />
          <T x={16 + w / 2} y={56 + 62 * i} s={11}>{i ? "B を通って" : "A を通って"}</T>
          <T x={16 + w / 2} y={70 + 62 * i} s={11}>{i ? "結果が起こる" : "結果が起こる"}</T>
        </g>
      ))}
      <T x={176} y={43} s={11} c={MUTED} a="end">原因 A</T>
      <T x={176} y={105} s={11} c={MUTED} a="end">原因 B</T>
      <L x1={16} y1={90} x2={180} y2={90} c={INK} />
      <Arrow x1={192} y1={90} x2={232} y2={90} c={ACC} w={1.8} />
      <T x={212} y={80} s={10} c={ACC}>結果を知る</T>
      <rect x={240} y={28} width="96" height="48" fill={MID} stroke={ACC} strokeWidth="1.2" />
      <rect x={240} y={76} width="96" height="76" fill={SOFT} stroke={ACC} strokeWidth="1.2" />
      <T x={288} y={57}>A を通った分</T>
      <T x={288} y={118}>B を通った分</T>
      <T x={180} y={174} s={11} c={MUTED}>（大きさは例）</T>
      <Ask y={198} lines={["結果が起こったと知ったとき、", "新しい「全体」は、左のどの部分？"]} />
    </Fig>
  );
}
/** 期待値：数直線に乗った重り。r は重さ（起こりやすさ）に合わせた半径。 */
function Weights({ xs, label, ask, zero }: { xs: [number, number, string][]; label: string; ask: string[]; zero: number }) {
  return (
    <Fig w={360} h={162 + 17 * (ask.length - 1)} label={label}>
      <Cap>重りの大きさは、起こりやすさ</Cap>
      <Arrow x1={20} y1={104} x2={342} y2={104} c={INK} w={1.4} />
      <L x1={zero} y1={99} x2={zero} y2={109} c={INK} />
      <T x={zero} y={124} c={MUTED}>0</T>
      {xs.map(([x, r, s]) => (
        <g key={s}>
          <circle cx={x} cy={104 - r} r={r} fill={MID} stroke={ACC} strokeWidth="1.3" />
          <T x={x} y={124}>{s}</T>
        </g>
      ))}
      <Ask y={150} lines={ask} />
    </Fig>
  );
}
const ProbExpectWeightsAsk = () => (
  <Weights zero={40} xs={[[86, 23, "100"], [132, 19.9, "200"], [316, 11.5, "600"]]} label="数直線の100、200、600の所に重りが乗っている。起こりやすい金額ほど重りが大きい。つり合う場所は描かない" ask={["この 3 つの金額を、同じ重さで平均してよい？"]} />
);
const ProbExpectMinusAsk = () => (
  <Weights zero={140} xs={[[56, 28, "−4"], [161, 22.9, "1"], [308, 16.2, "8"]]} label="数直線の−4、1、8の所に重りが乗っている。いちばん大きい重りは−4の所。つり合う場所は描かない" ask={["左の重りも、同じ式で混ぜてよい？"]} />
);

// ------------------------------------------------------------ 整数の性質

/** 位の重み step4：何と何に分けるかは空欄。 */
function DigitWeightAsk() {
  return (
    <Fig w={360} h={156} label="位の重み1000、100、10を、それぞれ2つの数の和に分ける空欄。分ける数は書かない">
      <Cap>切り離す場所が見つからないときは、位の重みをほどく</Cap>
      {["1000", "100", "10"].map((s, i) => {
        const y = 48 + 30 * i;
        return (
          <g key={s}>
            <T x={92} y={y + 5} s={14} a="end">{s}</T>
            <T x={108} y={y + 5} s={14}>=</T>
            <Box x={124} y={y - 11} w={106} h={23} dash c={MUTED} />
            <T x={245} y={y + 5} s={14}>+</T>
            <Box x={260} y={y - 11} w={40} h={23} dash c={ACC} />
          </g>
        );
      })}
      <Ask y={145} lines={["ぴったり分けられる分と、はみ出す分は？"]} />
    </Fig>
  );
}
/** 2進法と8進法の位の重み。 */
function BaseRegroupAsk() {
  const a = ["64", "32", "16", "8", "4", "2", "1"];
  const b = ["64", "8", "1"];
  return (
    <Fig w={360} h={158} label="2進法の位の重み64、32、16、8、4、2、1の列と、8進法の位の重み64、8、1の列。区切りの線は入れず、重なる所をたずねる">
      <Cap>右の位から順に、位の重みを書き出すと</Cap>
      <T x={62} y={57} c={MUTED} a="end">2 進法</T>
      <T x={62} y={107} c={MUTED} a="end">8 進法</T>
      <T x={78} y={56} c={MUTED}>…</T>
      <T x={78} y={106} c={MUTED}>…</T>
      {a.map((s, i) => <Box key={s} x={92 + 36 * i} y={38} w={32} h={28} text={s} />)}
      {b.map((s, i) => <Box key={s} x={236 + 36 * i} y={88} w={32} h={28} fill={MID} c={ACC} text={s} />)}
      <Ask y={145} lines={["2 つの列で、重なるところはどこ？"]} />
    </Fig>
  );
}
/** 1 から N までの数直線と、大小の対をつなぐ弧。√N の所で折り返す（位置は対数の目盛り）。 */
function SqrtFoldBase({ y, full }: { y: number; full: boolean }) {
  const c = 190;
  return (
    <>
      <Arrow x1={36} y1={y} x2={350} y2={y} c={INK} w={1.4} />
      {[118, 62].map((d) => (
        <g key={d}>
          <path d={`M ${c - d} ${y - 5} Q ${c} ${y - 5 - d * 0.9} ${c + d} ${y - 5}`} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx={c - d} cy={y} r="4" fill={d > 100 ? INK : MUTED} />
          <circle cx={c + d} cy={y} r="4" fill={d > 100 ? INK : MUTED} />
        </g>
      ))}
      <T x={c - 118} y={y + 20} s={13} italic>a</T>
      <T x={c + 118} y={y + 20} s={13} italic>b</T>
      <L x1={46} y1={y - 5} x2={46} y2={y + 5} c={INK} />
      <T x={46} y={y + 20} c={MUTED}>1</T>
      <L x1={334} y1={y - 5} x2={334} y2={y + 5} c={INK} />
      <T x={334} y={y + 20} c={MUTED} italic>N</T>
      {full && (
        <>
          <L x1={c} y1={y - 72} x2={c} y2={y + 4} c={ACC} w={1.6} dash="4 3" />
          <circle cx={c} cy={y} r="5" fill={ACC} />
        </>
      )}
    </>
  );
}
const SqrtFold = () => (
  <Fig w={380} h={206} label="N = a×b のaとbを弧でつないだ数直線。同じ数どうしのかけ算がちょうどNになる所で折り返し、小さい方の部品はその左側にある">
    <Cap w={380}>N = a × b のとき、a と b は必ず対で現れる</Cap>
    <T x={190} y={42} c={ACC}>同じ数どうしのかけ算が N になる場所</T>
    <SqrtFoldBase y={122} full />
    <L x1={46} y1={154} x2={190} y2={154} />
    <L x1={46} y1={149} x2={46} y2={159} />
    <L x1={190} y1={149} x2={190} y2={159} />
    <T x={118} y={171} c={MUTED}>小さい方の部品はこちら側</T>
    <Ask w={380} y={196} lines={["小さい方の部品は、この折り返しより右へ行ける？"]} />
  </Fig>
);
const SqrtFoldAsk = () => (
  <Fig w={380} h={152} label="N = a×b のaとbを弧でつないだ数直線。大小の対が2組ある。折り返す場所は描かない">
    <Cap w={380}>N = a × b のとき、a と b は必ず対で現れる</Cap>
    <SqrtFoldBase y={96} full={false} />
    <Ask w={380} y={142} lines={["小さい方は、いちばん大きくてどこまで行ける？"]} />
  </Fig>
);
function MinmaxSumAsk() {
  const rows: [string, number, number, number][] = [["a の棚", 3, 40, 40], ["b の棚", 2, 40, 74], ["少ないほう", 2, 208, 40], ["多いほう", 3, 208, 74]];
  return (
    <Fig w={380} h={142} label="ある1つの素数について、aの棚は3個、bの棚は2個。少ないほうは2個、多いほうは3個。棚の図だけを並べ、合計の話は書かない">
      <Cap w={380}>ある 1 つの素数だけを、棚から取り出して見ると</Cap>
      {rows.map(([s, n, x, y]) => (
        <g key={s}>
          <T x={x + 50} y={y + 16} a="end">{s}</T>
          {range(n).map((i) => <Box key={i} x={x + 58 + 26 * i} y={y} w={22} h={22} fill={x > 100 ? MID : GRAY} c={x > 100 ? ACC : INK} rx={4} />)}
        </g>
      ))}
      <Ask w={380} y={130} lines={["もとの 2 つの棚と、右の 2 つの棚は、どんな関係？"]} />
    </Fig>
  );
}
/** 0 より左へも続く目もり。 */
function NegRuler({ full }: { full: boolean }) {
  const X = (k: number) => 224 + 62 * k;
  const a = X(-1.45);
  return (
    <>
      <L x1={18} y1={72} x2={344} y2={72} c={INK} w={1.4} />
      <Arrow x1={300} y1={72} x2={348} y2={72} c={INK} w={1.4} />
      {[-3, -2, -1, 0, 1].map((k) => (
        <g key={k}>
          <L x1={X(k)} y1={65} x2={X(k)} y2={79} c={INK} />
          <T x={X(k)} y={96} c={MUTED}>{k === 0 ? "0" : k === 1 ? "b" : k === -1 ? "−b" : `−${-k}b`}</T>
        </g>
      ))}
      <circle cx={a} cy={72} r="5" fill={ACC} />
      <T x={a} y={56} s={14} c={ACC} italic bold>a</T>
      {full && (
        <>
          <L x1={X(-2)} y1={107} x2={X(-2)} y2={117} c={ACC} />
          <Arrow x1={X(-2)} y1={112} x2={a} y2={112} c={ACC} />
          <T x={(X(-2) + a) / 2} y={131} s={13} c={ACC}>？</T>
        </>
      )}
    </>
  );
}
const RemainderNeg = () => (
  <Fig w={360} h={162} label="0より左にも同じはばで続く目もり。aは−2bと−bの間にあり、左の目もり−2bから右向きにはしたを測る">
    <Cap>目もりは、0 より左にも同じはばで続いている</Cap>
    <NegRuler full />
    <Ask y={152} lines={["はしたは、どちらの目もりから、どちら向きに測る？"]} />
  </Fig>
);
const RemainderNegAsk = () => (
  <Fig w={360} h={130} label="0より左にも同じはばで続く目もり。点aは−2bと−bの間にある。測る向きは描かない">
    <Cap>目もりは、0 より左にも同じはばで続いている</Cap>
    <NegRuler full={false} />
    <Ask y={120} lines={["はしたは、どちらの目もりから、どちら向きに測る？"]} />
  </Fig>
);
function PeriodTranslateAsk() {
  return (
    <Fig w={360} h={190} label="はばのちがう2つの並び。重なりは遠くて見えない。探すのをやめて言いかえる、という矢印の先の枠は空">
      <Cap>重なりが遠すぎて、書き出しでは届かないとき</Cap>
      {[[42, 34, 8, ACC], [70, 46, 6, INK]].map(([y, d, n, c]) => (
        <g key={y}>
          <L x1={20} y1={Number(y)} x2={300} y2={Number(y)} c={INK} />
          {range(Number(n)).map((i) => <circle key={i} cx={28 + Number(d) * i + (y === 70 ? 6 : 0)} cy={Number(y)} r="4" fill={String(c)} />)}
          <T x={314} y={Number(y) + 3} c={MUTED}>…</T>
        </g>
      ))}
      <T x={340} y={62} s={15} c={ACC}>？</T>
      <Arrow x1={150} y1={84} x2={150} y2={110} />
      <T x={162} y={101} c={MUTED} a="start">探すのをやめて、言いかえる</T>
      <Box x={40} y={118} w={280} h={36} dash c={ACC} rx={7} />
      <Ask y={178} lines={["「2 つの並びが出会う」を、1 行で言える？"]} />
    </Fig>
  );
}
function PairRows({ rows, y0 }: { rows: [string, string, boolean][]; y0: number }) {
  return (
    <>
      <T x={118} y={y0 - 8} s={11} c={MUTED}>左のかっこの中身</T>
      <T x={260} y={y0 - 8} s={11} c={MUTED}>右のかっこの中身</T>
      {rows.map(([p, q, neg], i) => {
        const y = y0 + 27 * i;
        const e = p === "";
        return (
          <g key={i}>
            <Box x={56} y={y} w={124} h={23} dash={e} c={e ? MUTED : INK} fill={neg ? MID : GRAY} text={p} s={12} />
            <T x={189} y={y + 16} c={MUTED}>×</T>
            <Box x={198} y={y} w={124} h={23} dash={e} c={e ? MUTED : INK} fill={neg ? MID : GRAY} text={q} s={12} />
          </g>
        );
      })}
    </>
  );
}
const DivisorPairs = () => (
  <Fig w={360} h={222} label="2つのかっこの積が決まった数になるとき、かっこの中身の組。素数なら、正の側に2行、負の側に2行">
    <Cap>（　　）×（　　）＝ 決まった数</Cap>
    <PairRows y0={54} rows={[["1", "その数", false], ["その数", "1", false], ["−1", "−（その数）", true], ["−（その数）", "−1", true]]} />
    <path d="M 48 54 H 40 V 104 H 48" fill="none" stroke={MUTED} />
    <path d="M 48 108 H 40 V 158 H 48" fill="none" stroke={ACC} />
    <T x={28} y={83} s={11} c={MUTED}>正</T>
    <T x={28} y={137} s={11} c={ACC}>負</T>
    <T x={180} y={182} s={11} c={MUTED}>右の数が素数でなければ、行はもっと増える</T>
    <Ask y={206} lines={["並べられる行は、いくつまで？ 負の側を忘れていない？"]} />
  </Fig>
);
const DivisorPairsAsk = () => (
  <Fig w={360} h={186} label="2つのかっこの積が決まった数になるとき、かっこの中身の組を並べる表。1行目だけ「1」と「その数」が入り、残りの行は空">
    <Cap>（　　）×（　　）＝ 決まった数</Cap>
    <PairRows y0={54} rows={[["1", "その数", false], ["", "", false], ["", "", false]]} />
    <T x={189} y={148} c={MUTED}>…</T>
    <Ask y={174} lines={["並べられる行は、いくつまで？"]} />
  </Fig>
);
function BaseDivstairs() {
  return (
    <Fig w={360} h={186} label="もとの数を割って商とあまりに分け、商をまた割る、をくり返す図。あまりを並べる向きは書かない">
      <Cap>束にできなかった「はした」を、そのつど右に出していく</Cap>
      {["もとの数", "商", "その商"].map((s, i) => {
        const y = 38 + 34 * i;
        return (
          <g key={s}>
            {i < 2 && <L x1={104} y1={y + 25} x2={104} y2={y + 34} />}
            <Box x={48} y={y} w={112} h={25} fill={GRAY} text={s} s={12} />
            <L x1={160} y1={y + 13} x2={252} y2={y + 13} dash="4 3" />
            <T x={206} y={y + 8} s={11} c={MUTED}>割る</T>
            <Box x={252} y={y} w={62} h={25} fill={MID} c={ACC} text="あまり" s={12} />
          </g>
        );
      })}
      <T x={104} y={150} s={11} c={MUTED}>…（商が 0 になるまで）</T>
      <Ask y={174} lines={["いちばん先に出たあまりは、どの位の数字になる？"]} />
    </Fig>
  );
}
function PrimeShelf() {
  return (
    <Fig w={360} h={184} label="ある数の素数の在庫の棚。素数pの段に5個、qの段に2個、rの段に1個。個数は例">
      <Cap>1 つの数を分け切ると、素数が段ごとに積み上がる（個数は例）</Cap>
      {([["p", 5], ["q", 2], ["r", 1]] as [string, number][]).map(([s, n], i) => {
        const y = 38 + 38 * i;
        return (
          <g key={s}>
            <T x={96} y={y + 17} a="end">素数 {s} の段</T>
            <L x1={106} y1={y + 24} x2={310} y2={y + 24} c={INK} w={1.4} />
            {range(n).map((k) => <Box key={k} x={114 + 29 * k} y={y} w={23} h={23} fill={MID} c={ACC} rx={4} />)}
          </g>
        );
      })}
      <path d="M 316 36 H 325 V 140 H 316" fill="none" stroke={MUTED} strokeWidth="1.2" />
      <T x={340} y={85} c={MUTED}>在</T>
      <T x={340} y={101} c={MUTED}>庫</T>
      <Ask y={170} lines={["分ける順番を変えたら、段の「何個ずつ」は変わる？"]} />
    </Fig>
  );
}
function GridHead({ y }: { y: number }) {
  const h = ["1", "q", "q²"];
  const v = ["1", "p", "p²"];
  return (
    <>
      <T x={216} y={y - 26} s={11} c={MUTED}>q の段</T>
      <T x={62} y={y + 54} s={11} c={MUTED}>p の段</T>
      {h.map((s, i) => <T key={s} x={154 + 62 * i} y={y - 8} s={13}>{s}</T>)}
      {v.map((s, i) => <T key={s} x={104} y={y + 22 + 33 * i} s={13}>{s}</T>)}
      {v.map((p, i) => h.map((_, j) => <rect key={`${p}${j}`} x={123 + 62 * j} y={y + 33 * i} width="62" height="33" fill={PALE} stroke={MUTED} strokeWidth="1" />))}
    </>
  );
}
const DivisorGrid = () => {
  const c = [["1", "q", "q²"], ["p", "pq", "pq²"], ["p²", "p²q", "p²q²"]];
  return (
    <Fig w={360} h={202} label="pの段から1、p、p²、qの段から1、q、q²を取り出して、かけ合わせた9つのますの表">
      <Cap>段ごとに「取り出せる分」を並べて、かけ合わせてみると</Cap>
      <GridHead y={70} />
      {c.map((r, i) => r.map((s, j) => <T key={s} x={154 + 62 * j} y={91 + 33 * i} s={13}>{s}</T>))}
      <Ask y={192} lines={["ますに入る数は、この数の約数をちょうど 1 回ずつ並べている？"]} />
    </Fig>
  );
};
const DivisorGridAsk = () => (
  <Fig w={360} h={202} label="pの段から取り出せる1、p、p²と、qの段から取り出せる1、q、q²を、縦と横に並べた表。ますの中は空">
    <Cap>段ごとに取り出せる分を、たてと横に並べた表</Cap>
    <GridHead y={70} />
    <Ask y={192} lines={["約数をぜんぶ集めるには、段ごとの何を使う？"]} />
  </Fig>
);
function FactorTreeStop() {
  return (
    <Fig w={380} h={226} label="もとの数を2つの部品に分け、まだ分けられる部品をもう一度分ける図。もう分けられない部品で止まる。下へ行くほど部品は小さくなる">
      <Cap w={380}>分けられたら、その部品をもう一度分ける</Cap>
      <Arrow x1={26} y1={50} x2={26} y2={176} />
      <T x={36} y={56} s={11} c={MUTED} a="start">下へ行くほど</T>
      <T x={36} y={71} s={11} c={MUTED} a="start">部品は小さくなる</T>
      <L x1={196} y1={58} x2={126} y2={96} />
      <L x1={204} y1={58} x2={264} y2={96} />
      <L x1={258} y1={121} x2={216} y2={156} />
      <L x1={270} y1={121} x2={314} y2={156} />
      <Box x={160} y={34} w={80} h={25} fill={GRAY} text="もとの数" s={12} />
      <Box x={84} y={96} w={80} h={25} fill={MID} c={ACC} text="部品" s={12} />
      <Box x={224} y={96} w={80} h={25} fill={GRAY} text="部品" s={12} />
      <Box x={174} y={156} w={80} h={25} fill={MID} c={ACC} text="部品" s={12} />
      <Box x={274} y={156} w={80} h={25} fill={MID} c={ACC} text="部品" s={12} />
      <T x={124} y={137} s={11} c={ACC}>もう分けられない</T>
      <T x={214} y={196} s={11} c={ACC}>もう分けられない</T>
      <T x={314} y={196} s={11} c={ACC}>もう分けられない</T>
      <Ask w={380} y={217} lines={["この枝分かれは、いつまでも続けられる？"]} />
    </Fig>
  );
}
function GcdShelf() {
  const tri = (x: number, y: number) => `${x},${y - 9} ${x - 9},${y + 7} ${x + 9},${y + 7}`;
  return (
    <Fig w={360} h={196} label="2つの数の在庫の棚を上下に並べた図。素数●はaの棚に3個、bの棚に2個。素数▲はaの棚に2個、bの棚に3個">
      <Cap>2 つの数の在庫の棚を、上下に並べてみる</Cap>
      <rect x={76} y={32} width={112} height={112} rx="6" fill={GRAY} />
      <rect x={204} y={32} width={112} height={112} rx="6" fill={GRAY} />
      <T x={132} y={48} s={11} c={MUTED}>素数 ●</T>
      <T x={260} y={48} s={11} c={MUTED}>素数 ▲</T>
      {([["a の棚", 3, 2, 72], ["b の棚", 2, 3, 120]] as [string, number, number, number][]).map(([s, m, n, y], r) => (
        <g key={s}>
          <T x={66} y={y + 5} a="end">{s}</T>
          {range(m).map((i) => <circle key={i} cx={102 + 28 * i} cy={y} r="9" fill={r ? MID : BG} stroke={r ? ACC : INK} strokeWidth="1.2" />)}
          {range(n).map((i) => <polygon key={i} points={tri(230 + 28 * i, y)} fill={r ? MID : BG} stroke={r ? ACC : INK} strokeWidth="1.2" />)}
          <L x1={74} y1={y + 14} x2={318} y2={y + 14} c={INK} w={1.3} />
        </g>
      ))}
      <Ask y={166} lines={["両方の棚から同時に取り出せるのは、素数ごとに何個まで？", "どちらの棚もまかなうには、素数ごとに何個要る？"]} />
    </Fig>
  );
}
function RemainderRuler() {
  const X = (k: number) => 40 + 70 * k;
  const a = X(3.6);
  return (
    <Fig w={360} h={158} label="数直線をbごとに区切った目もり0、b、2b、3b、4b。aは3bと4bの間にあり、左の目もりからのはしたがr">
      <Cap>数直線を、割る数 b ごとに区切ってみると</Cap>
      <Arrow x1={22} y1={66} x2={348} y2={66} c={INK} w={1.4} />
      {range(5).map((k) => (
        <g key={k}>
          <L x1={X(k)} y1={59} x2={X(k)} y2={73} c={INK} />
          <T x={X(k)} y={90} c={MUTED}>{k === 0 ? "0" : k === 1 ? "b" : `${k}b`}</T>
        </g>
      ))}
      <circle cx={a} cy={66} r="5" fill={ACC} />
      <T x={a} y={50} s={14} c={ACC} italic bold>a</T>
      <L x1={X(3)} y1={105} x2={a} y2={105} c={ACC} w={1.5} />
      <L x1={X(3)} y1={100} x2={X(3)} y2={110} c={ACC} w={1.5} />
      <L x1={a} y1={100} x2={a} y2={110} c={ACC} w={1.5} />
      <T x={(X(3) + a) / 2} y={123} s={14} c={ACC} italic bold>r</T>
      <Ask y={147} lines={["このはした r は、どこまで大きくなれる？"]} />
    </Fig>
  );
}
function EuclidBack() {
  const col = (x: number, s: string, c: string) => [...s].map((ch, i) => <T key={i} x={x} y={52 + 13 * i} s={11} c={c}>{ch}</T>);
  return (
    <Fig w={380} h={204} label="互除法で書いた3つの式。上から順に割ってあまりを取っていき、いちばん下で1ができる。その1を、下から上へ書きかえながら戻していく">
      <Cap w={380}>降りるときに書いた行を、こんどは昇りながら読み返す</Cap>
      {["大きい数 ＝ □ × 小さい数 ＋ あまり ①", "小さい数 ＝ □ × あまり ① ＋ あまり ②", "あまり ① ＝ □ × あまり ② ＋ 1"].map((s, i) => (
        <g key={s}>
          <Box x={56} y={38 + 38 * i} w={264} h={28} />
          <T x={68} y={56 + 38 * i} a="start">{s}</T>
        </g>
      ))}
      <Arrow x1={42} y1={40} x2={42} y2={142} />
      {col(26, "あまりを取る", MUTED)}
      <Arrow x1={334} y1={142} x2={334} y2={40} c={ACC} />
      {col(352, "書きかえる", ACC)}
      <Ask w={380} y={174} lines={["いちばん下でできた 1 を上へ戻していくと、", "最後は、何の何倍どうしの和になる？"]} />
    </Fig>
  );
}
function LatticeLine() {
  const X = (i: number) => 58 + 40 * i;
  const Y = (j: number) => 176 - 30 * j;
  return (
    <Fig w={380} h={254} label="たてもよこも整数になる点が並ぶ格子と、同じ傾きの2本の直線。実線アは格子の点を通り、点線イは格子の点の間を通りぬける">
      <T x={190} y={18} c={MUTED}>たても横も整数になる点（格子の点）の上に、</T>
      <T x={190} y={35} c={MUTED}>同じ傾きの直線を 2 本</T>
      {range(7).map((i) => range(5).map((j) => <circle key={`${i}${j}`} cx={X(i)} cy={Y(j)} r="3" fill={MUTED} />))}
      <L x1={X(-0.35)} y1={Y(-0.35)} x2={X(4.2)} y2={Y(4.2)} c={ACC} w={1.9} />
      <L x1={X(0.15)} y1={Y(-0.35)} x2={X(4.7)} y2={Y(4.2)} c={INK} w={1.7} dash="6 4" />
      <T x={X(-0.35) - 9} y={Y(-0.35) + 10} s={13} c={ACC} bold>ア</T>
      <T x={X(0.15) + 5} y={Y(-0.35) + 16} s={13} bold>イ</T>
      <Ask w={380} y={228} lines={["格子の点をつかまえているのは、どちら？", "その違いを決めているのは何？"]} />
    </Fig>
  );
}
function PeriodOverlap() {
  const row = (y: number, x0: number, d: number, n: number, c: string, s: string, h: string) => (
    <g>
      <T x={22} y={y - 14} s={11} c={MUTED} a="start">{s}</T>
      <Arrow x1={20} y1={y} x2={336} y2={y} c={INK} w={1.3} />
      {range(n).map((i) => <circle key={i} cx={x0 + d * i} cy={y} r="4.5" fill={c} />)}
      <path d={`M ${x0} ${y + 9} V ${y + 14} H ${x0 + d} V ${y + 9}`} fill="none" stroke={MUTED} strokeWidth="1.2" />
      <T x={x0 + d / 2} y={y + 27} s={11} c={MUTED}>{h}</T>
    </g>
  );
  return (
    <Fig w={360} h={198} label="一方の条件を満たす数と、もう一方の条件を満たす数を、上下の数直線に印した図。どちらも決まったはばで並ぶ。重なる所は書かない">
      <Cap>それぞれの条件を満たす数を、数直線に印してみると</Cap>
      {row(58, 34, 36, 8, ACC, "一方の条件を満たす数（同じはばで並ぶ）", "はば")}
      {row(124, 46, 52, 5, INK, "もう一方の条件を満たす数（別のはばで並ぶ）", "別のはば")}
      <T x={350} y={96} s={14} c={ACC}>？</T>
      <Ask y={172} lines={["2 つの印が初めて重なるのはどこ？", "そのあとの重なりは、どんな間かく？"]} />
    </Fig>
  );
}
const NarrowCandidates = () => (
  <Fig w={360} h={230} label="整数の候補は数え切れない。条件で挟むと範囲が決まり、候補は有限個になる。最後に1つずつ当てはめて確かめる">
    <T x={16} y={18} c={MUTED} a="start">① 整数ならどこまでも</T>
    <Box x={16} y={26} w={328} h={26} fill={GRAY} />
    <T x={180} y={43}>候補は数え切れない</T>
    <Arrow x1={60} y1={39} x2={26} y2={39} />
    <Arrow x1={300} y1={39} x2={334} y2={39} />
    <Arrow x1={180} y1={58} x2={180} y2={78} c={ACC} />
    <T x={192} y={72} s={11} c={ACC} a="start">条件で挟む</T>
    <T x={16} y={105} c={MUTED} a="start">② 範囲が決まる</T>
    <Box x={122} y={88} w={116} h={26} fill={MID} c={ACC} text="候補は有限個" s={12} />
    <L x1={122} y1={82} x2={122} y2={120} c={ACC} w={2} />
    <L x1={238} y1={82} x2={238} y2={120} c={ACC} w={2} />
    <Arrow x1={180} y1={126} x2={180} y2={146} c={ACC} />
    <T x={192} y={140} s={11} c={ACC} a="start">1 つずつ</T>
    <T x={16} y={174} c={MUTED} a="start">③ 当てはめて確かめる</T>
    {range(5).map((i) => <Box key={i} x={160 + 30 * i} y={156} w={25} h={25} fill={BG} text="？" s={12} />)}
    <Ask y={212} lines={["② まで来たら、そこで答えを言い切ってよい？"]} />
  </Fig>
);
const NarrowCandidatesAsk = () => (
  <Fig w={360} h={136} label="整数の候補が、0から左右どちらへも続いている数直線。候補がどこかで途切れるかをたずねる">
    <Cap>x に入れてみる整数</Cap>
    <L x1={30} y1={62} x2={330} y2={62} c={INK} w={1.4} />
    <Arrow x1={300} y1={62} x2={344} y2={62} c={INK} w={1.4} />
    <Arrow x1={60} y1={62} x2={16} y2={62} c={INK} w={1.4} />
    {range(9).map((i) => (
      <g key={i}>
        <circle cx={52 + 32 * i} cy={62} r="4" fill={i === 4 ? INK : ACC} />
        {Math.abs(i - 4) < 4 && <T x={52 + 32 * i} y={85} c={MUTED}>{i < 4 ? `−${4 - i}` : i - 4}</T>}
      </g>
    ))}
    <T x={52} y={84} c={MUTED}>…</T>
    <T x={308} y={84} c={MUTED}>…</T>
    <Ask y={121} lines={["候補は、どこまでも続く？"]} />
  </Fig>
);

// ------------------------------------------------------------ 式と証明

/** 相加・相乗 step1・解説：2種類のならし方。 */
function TwoAveragesAsk() {
  const u = 12;
  return (
    <Fig w={360} h={262} label="長さ2と8の2本の棒を同じ長さの2本にならす図と、たて2横8の長方形を面積の等しい正方形に変える図。ならした長さ、正方形の1辺、その差は「？」">
      <T x={16} y={18} c={MUTED} a="start">① 2 本の棒を、同じ長さの 2 本にならす</T>
      <Box x={24} y={38} w={2 * u} h={14} fill={MID} c={ACC} rx={3} />
      <Box x={24} y={66} w={8 * u} h={14} fill={MID} c={ACC} rx={3} />
      <T x={24 + 2 * u + 8} y={50} a="start">2 m</T>
      <T x={24 + 8 * u + 8} y={78} a="start">8 m</T>
      <Arrow x1={164} y1={59} x2={196} y2={59} c={ACC} />
      <Box x={220} y={38} w={5 * u} h={14} dash c={ACC} rx={3} />
      <Box x={220} y={66} w={5 * u} h={14} dash c={ACC} rx={3} />
      <T x={220 + 5 * u + 12} y={50} c={ACC} a="start">？ m</T>
      <T x={220 + 5 * u + 12} y={78} c={ACC} a="start">？ m</T>
      <L x1={16} y1={98} x2={344} y2={98} dash="2 4" />
      <T x={16} y={120} c={MUTED} a="start">② 長方形と、面積の等しい正方形</T>
      <Box x={44} y={150} w={8 * u} h={2 * u} fill={MID} c={ACC} rx={0} />
      <T x={36} y={166} a="end">2 m</T>
      <T x={44 + 4 * u} y={192}>8 m</T>
      <Arrow x1={164} y1={162} x2={196} y2={162} c={ACC} />
      <Box x={220} y={138} w={4 * u} h={4 * u} dash c={ACC} rx={0} />
      <T x={220 + 2 * u} y={204} c={ACC}>？ m</T>
      <Ask y={232} lines={["①の長さと②の 1 辺は、同じ？", "ちがうなら、差はいくつ？"]} />
    </Fig>
  );
}
/** ひもを「たて」と「横」に切って長方形を作る（解説・辞書）。 */
function AmgmBalance() {
  const W = 84;
  return (
    <Fig w={360} h={224} label="同じ長さのひもを1回切って、たてと横にする。合わせて周の半分。切る場所を変えると、できる長方形の形が変わる。広さの大小は書かない">
      <Cap>同じ長さのひもを 1 回切って、長方形のたてと横にする</Cap>
      {[0.16, 0.3, 0.42].map((t, i) => {
        const x = 24 + 112 * i;
        const a = W * t;
        return (
          <g key={t}>
            <Box x={x} y={50} w={W} h={10} fill={MID} c={ACC} rx={4} />
            <L x1={x + a} y1={43} x2={x + a} y2={67} c={ACC} w={2} />
            <T x={x + a / 2 - (i ? 0 : 2)} y={40} s={11}>たて</T>
            <T x={x + a + (W - a) / 2} y={40} s={11}>横</T>
            <Box x={x + (W - (W - a)) / 2} y={134 - a / 2 - 14} w={W - a} h={a} fill={GRAY} rx={0} />
            <T x={x + W / 2} y={124} s={12}>？</T>
            <T x={x + W / 2} y={160} s={11} c={MUTED}>切り方 {["①", "②", "③"][i]}</T>
          </g>
        );
      })}
      <T x={180} y={184} s={11} c={MUTED}>たて ＋ 横 ＝ 周の半分（どの切り方でも同じ）</T>
      <Ask y={210} lines={["切る場所を動かすと、囲える広さはどこでいちばん大きくなる？"]} />
    </Fig>
  );
}
/** 分数（上・横線・下）。 */
const Frac = ({ x, w, n, d }: { x: number; w: number; n: string; d: string }) => (
  <g>
    <T x={x} y={46} s={15} italic>{n}</T>
    <L x1={x - w / 2} y1={54} x2={x + w / 2} y2={54} c={INK} w={1.4} />
    <T x={x} y={73} s={15} italic>{d}</T>
  </g>
);
/** 分数式 step6：下をそろえて、1つにまとめる。 */
function FracCombineAsk() {
  return (
    <Fig w={360} h={136} label="6/(x−3) から (4x+24)/(x²−9) を引く。下をそろえて1つの分数にまとめる。まとめた上と下は空欄で、同じかたまりがあるかをたずねる">
      <T x={90} y={18} s={11} c={MUTED}>下をそろえて</T>
      <T x={284} y={18} s={11} c={MUTED}>1 つにまとめる</T>
      <Frac x={44} w={52} n="6" d="x − 3" />
      <T x={84} y={59} s={16}>−</T>
      <Frac x={138} w={76} n="4x + 24" d="x² − 9" />
      <T x={200} y={59} s={16}>=</T>
      <Box x={222} y={27} w={124} h={21} dash c={ACC} text="まとめた上" s={11} tc={MUTED} />
      <L x1={218} y1={54} x2={350} y2={54} c={INK} w={1.4} />
      <Box x={222} y={60} w={124} h={21} dash c={ACC} text="そろえた下" s={11} tc={MUTED} />
      <Ask y={118} lines={["上と下に、同じかたまりはある？"]} />
    </Fig>
  );
}
function PolyDegreeRuler() {
  const X = (k: number) => 40 + 50 * k;
  return (
    <Fig w={360} h={226} label="次数0から5までの目もりの上に、1つの式の項①②③を置いた図。文字が分母、根号の中、肩、関数の中にいる式が、この目もりに乗るかをたずねる。項の位置は例">
      <Cap>1 つの式の、項ごとの背の高さをならべてみる（位置は例）</Cap>
      <Arrow x1={24} y1={86} x2={318} y2={86} c={INK} w={1.4} />
      {range(6).map((k) => (
        <g key={k}>
          <L x1={X(k)} y1={80} x2={X(k)} y2={92} c={INK} />
          <T x={X(k)} y={108} c={MUTED}>{k}</T>
        </g>
      ))}
      <T x={336} y={90} s={11} c={MUTED}>次数</T>
      {([[0, "項③"], [2, "項②"], [3, "項①"]] as [number, string][]).map(([k, s]) => (
        <g key={s}>
          <Box x={X(k) - 21} y={34} w={42} h={24} fill={GRAY} text={s} s={12} />
          <L x1={X(k)} y1={58} x2={X(k)} y2={80} dash="3 3" />
        </g>
      ))}
      <Box x={122} y={120} w={116} h={26} fill={MID} c={ACC} text="式全体の次数 ＝ ？" s={12} />
      <Box x={44} y={156} w={272} h={40} dash c={MUTED} />
      <T x={180} y={172} s={11}>文字が分母・根号の中・肩・関数の中にいる式も、</T>
      <T x={180} y={188} s={11}>この目もりに乗る？</T>
      <Ask y={216} lines={["いちばん高い目もりにいるのは、どの項？"]} />
    </Fig>
  );
}
function PolyDivisionStairs() {
  const X = [158, 206, 254, 302];
  const row = (y: number, cols: number[], dash: boolean, c = INK) => cols.map((k) => <Box key={k} x={X[k]} y={y} w={42} h={23} dash={dash} c={c} fill={GRAY} />);
  return (
    <Fig w={360} h={256} label="式の割り算の筆算。同じ次数の項を縦にそろえてある。割る式は3項。1段目で3項ぶんを引き、残った3項からもう一度、3項ぶんを引く。商と残りの値は書かない">
      <Cap>いちばん高いところをそろえて、引く</Cap>
      <T x={179} y={40} s={11} c={MUTED}>高い</T>
      <T x={323} y={40} s={11} c={MUTED}>低い</T>
      <L x1={198} y1={36} x2={300} y2={36} dash="2 4" />
      <T x={138} y={64} s={11} c={MUTED} a="end">上に立つもの</T>
      {row(48, [2, 3], true, ACC)}
      <path d="M 148 104 V 78 H 350" fill="none" stroke={INK} strokeWidth="1.5" />
      <Box x={14} y={82} w={126} h={23} fill={GRAY} text="割る式（3 項）" s={12} />
      {row(82, [0, 1, 2, 3], false)}
      <T x={138} y={128} c={ACC} a="end">① そろえて引く</T>
      {row(112, [0, 1, 2], true, MUTED)}
      <L x1={154} y1={141} x2={350} y2={141} c={INK} />
      <T x={138} y={163} s={11} c={MUTED} a="end">残り</T>
      {row(147, [1, 2, 3], false)}
      <T x={138} y={193} c={ACC} a="end">② もう一度？</T>
      {row(177, [1, 2, 3], true, MUTED)}
      <L x1={202} y1={206} x2={350} y2={206} c={INK} />
      <T x={302} y={223} s={13} c={ACC}>？</T>
      <Ask y={244} lines={["残ったものは、どこまで低くなれば、もう引けない？"]} />
    </Fig>
  );
}
function PolyRemainderDegree() {
  return (
    <Fig w={360} h={214} label="式の次数を段に見立てた図。割る式の高さに線がある。余りの置き場所は空けてあり、どの高さまで許されるかをたずねる">
      <Cap>次数を、段の高さに見立てると</Cap>
      <Arrow x1={50} y1={166} x2={50} y2={36} />
      <T x={34} y={48} s={11} c={MUTED}>高い</T>
      <T x={34} y={164} s={11} c={MUTED}>低い</T>
      {range(5).map((i) => <L key={i} x1={66} y1={46 + 28 * i} x2={344} y2={46 + 28 * i} dash="3 4" />)}
      <Box x={82} y={34} w={96} h={24} fill={GRAY} text="割られる式" s={12} />
      <L x1={66} y1={102} x2={344} y2={102} c={INK} w={2.2} />
      <rect x={82} y={90} width="96" height="24" rx="5" fill={BG} />
      <Box x={82} y={90} w={96} h={24} fill={MID} c={ACC} text="割る式" s={12} />
      <Box x={234} y={34} w={80} h={132} dash c={ACC} />
      <T x={274} y={67} c={ACC}>余りは</T>
      <T x={274} y={90} c={ACC}>どこに</T>
      <T x={274} y={121} c={ACC}>置ける？</T>
      <Ask y={200} lines={["余りの高さは、どこまで許される？"]} />
    </Fig>
  );
}
function PolyBoxPick() {
  return (
    <Fig w={360} h={198} label="同じかっこが3つ。それぞれにxとyが入っていて、どのかっこからも一方だけを取り出す。取り出した3つをかけると、どんな項ができるかをたずねる">
      <Cap y={16}>どのかっこからも、取り出せるのは一方だけ</Cap>
      {range(3).map((i) => {
        const x = 24 + 108 * i;
        return (
          <g key={i}>
            <T x={x + 48} y={38} s={11} c={MUTED}>{`${i + 1} つ目`}</T>
            <Box x={x} y={44} w={96} h={62} rx={7} />
            <Box x={x + 11} y={54} w={32} h={24} fill={GRAY} text="x" />
            <Box x={x + 53} y={54} w={32} h={24} fill={MID} c={ACC} text="y" />
            <T x={x + 48} y={97} s={11} c={MUTED}>どちらか一方</T>
            <Arrow x1={x + 48} y1={110} x2={x + 48} y2={128} c={ACC} />
          </g>
        );
      })}
      <Box x={64} y={134} w={232} h={30} dash c={INK} text="（　）×（　）×（　）" />
      <Ask y={186} lines={["どれを取ると、どんな項ができる？"]} />
    </Fig>
  );
}
function IneqSquareFloor() {
  const X = (x: number) => 180 + 36 * x;
  const Y = (y: number) => 134 - 15 * y;
  return (
    <Fig w={360} h={206} label="平方のグラフ。高さ0の線が床で、曲線は床に1点だけでふれ、床より下へは行かない。ふれる場所の値は書かない">
      <Cap>中身が何であっても、平方は床より下へ行けない</Cap>
      <rect x={40} y={134} width="280" height="28" fill={GRAY} />
      <T x={110} y={153} s={11} c={MUTED}>ここには入れない</T>
      <L x1={40} y1={134} x2={320} y2={134} c={INK} w={1.6} />
      <T x={30} y={138}>0</T>
      <Curve d={curve((x) => x * x, -2.5, 2.5, X, Y)} />
      <circle cx={X(0)} cy={Y(0)} r="4.5" fill={ACC} />
      <T x={X(0)} y={154} s={14} c={ACC} bold>？</T>
      <Ask y={190} lines={["床にぴったり触れるのは、平方の中身がどんな値のとき？"]} />
    </Fig>
  );
}
function AmgmPairing() {
  return (
    <Fig w={360} h={192} label="1つの式を2つのかたまりに切り分ける、2通りの切り方。かたまりの中身と積、余りは空欄。余るものが無いのはどちらかをたずねる">
      <Cap>同じ式でも、2 つのかたまりへの切り分け方は 1 通りではない</Cap>
      {["切り方 ①", "切り方 ②"].map((s, i) => {
        const y = 52 + 54 * i;
        return (
          <g key={s}>
            <T x={14} y={y + 21} c={MUTED} a="start">{s}</T>
            <Box x={76} y={y} w={74} h={32} fill={GRAY} text="（　　）" />
            <T x={162} y={y + 21} c={ACC}>と</T>
            <Box x={174} y={y} w={74} h={32} fill={GRAY} text="（　　）" />
            <Box x={278} y={y} w={62} h={32} dash c={ACC} text="？" tc={ACC} />
          </g>
        );
      })}
      <T x={162} y={42} s={11} c={MUTED}>積が定数になる 2 つ</T>
      <T x={309} y={42} s={11} c={MUTED}>余り</T>
      <Ask y={180} lines={["切り分けたあとに、余るものが無いのはどちら？"]} />
    </Fig>
  );
}
function AmgmEqualityFail() {
  const X = (x: number) => 40 + 20 * x;
  const Y = (y: number) => 172 - 3.1 * y;
  return (
    <Fig w={360} h={214} label="x＞0 での y = 2x + 32/x のグラフと、いちばん低い所の高さの床の線。値と、xの範囲は書かない">
      <L x1={X(0)} y1={Y(0)} x2={346} y2={Y(0)} w={1} />
      <L x1={X(0)} y1={20} x2={X(0)} y2={Y(0)} w={1} />
      <T x={353} y={Y(0) + 4} s={11} c={MUTED} italic>x</T>
      <T x={X(0)} y={14} s={11} c={MUTED} italic>y</T>
      <T x={X(0) - 9} y={Y(0) + 10} s={11} c={MUTED}>O</T>
      <L x1={X(0)} y1={Y(16)} x2={340} y2={Y(16)} c={ACC} dash="6 4" w={1.4} />
      <T x={340} y={Y(16) + 17} s={11} c={ACC} a="end">これより下には行けない床</T>
      <Curve d={curve((x) => 2 * x + 32 / x, 0.72, 14.6, X, Y)} c={INK} />
      <T x={150} y={40} s={13} italic>y = 2x + 32/x</T>
      <Ask y={203} lines={["範囲 x ≧ 8 は、この曲線のどのあたり？"]} />
    </Fig>
  );
}

export const HS_FIGURES_3: Record<string, () => ReactElement> = {
  "<<PROB_GRAIN>>": ProbGrain,
  "<<PROB_GRAIN_ASK>>": ProbGrainAsk,
  "<<PROB_DICE_GRID>>": ProbDiceGrid,
  "<<COUNT_TREE_SHRINK>>": CountTreeShrink,
  "<<COUNT_TREE_SEVEN>>": CountTreeSeven,
  "<<PROB_QUEUE_TREE_ASK>>": ProbQueueTreeAsk,
  "<<PROB_DISJOINT>>": ProbDisjoint,
  "<<PROB_WANT_OR_NOT_ASK>>": ProbWantOrNotAsk,
  "<<PROB_TREE_WEIGHTED>>": ProbTreeWeighted,
  "<<PROB_TREE_NORETURN>>": ProbTreeNoReturn,
  "<<PROB_PATHS_LAST>>": ProbPathsLast,
  "<<PROB_SHRINK>>": ProbShrink,
  "<<PROB_POSTERIOR>>": ProbPosterior,
  "<<PROB_EXPECT_WEIGHTS_ASK>>": ProbExpectWeightsAsk,
  "<<PROB_EXPECT_MINUS_ASK>>": ProbExpectMinusAsk,
  "<<INT_DIGIT_WEIGHT_ASK>>": DigitWeightAsk,
  "<<INT_BASE_REGROUP_ASK>>": BaseRegroupAsk,
  "<<INT_SQRT_FOLD>>": SqrtFold,
  "<<INT_SQRT_FOLD_ASK>>": SqrtFoldAsk,
  "<<INT_MINMAX_SUM_ASK>>": MinmaxSumAsk,
  "<<INT_REMAINDER_NEG>>": RemainderNeg,
  "<<INT_REMAINDER_NEG_ASK>>": RemainderNegAsk,
  "<<INT_PERIOD_TRANSLATE_ASK>>": PeriodTranslateAsk,
  "<<INT_DIVISOR_PAIRS>>": DivisorPairs,
  "<<INT_DIVISOR_PAIRS_ASK>>": DivisorPairsAsk,
  "<<INT_BASE_DIVSTAIRS>>": BaseDivstairs,
  "<<INT_PRIME_SHELF>>": PrimeShelf,
  "<<INT_DIVISOR_GRID>>": DivisorGrid,
  "<<INT_DIVISOR_GRID_ASK>>": DivisorGridAsk,
  "<<INT_FACTOR_TREE_STOP>>": FactorTreeStop,
  "<<INT_GCD_SHELF>>": GcdShelf,
  "<<INT_REMAINDER_RULER>>": RemainderRuler,
  "<<INT_EUCLID_BACK>>": EuclidBack,
  "<<INT_LATTICE_LINE>>": LatticeLine,
  "<<INT_PERIOD_OVERLAP>>": PeriodOverlap,
  "<<INT_NARROW_CANDIDATES>>": NarrowCandidates,
  "<<INT_NARROW_CANDIDATES_ASK>>": NarrowCandidatesAsk,
  "<<AMGM_TWO_AVERAGES_ASK>>": TwoAveragesAsk,
  "<<AMGM_BALANCE>>": AmgmBalance,
  "<<FRAC_COMBINE_ASK>>": FracCombineAsk,
  "<<POLY_DEGREE_RULER>>": PolyDegreeRuler,
  "<<POLY_DIVISION_STAIRS>>": PolyDivisionStairs,
  "<<POLY_REMAINDER_DEGREE>>": PolyRemainderDegree,
  "<<POLY_BOX_PICK>>": PolyBoxPick,
  "<<INEQ_SQUARE_FLOOR>>": IneqSquareFloor,
  "<<AMGM_PAIRING>>": AmgmPairing,
  "<<AMGM_EQUALITY_FAIL>>": AmgmEqualityFail,
};
