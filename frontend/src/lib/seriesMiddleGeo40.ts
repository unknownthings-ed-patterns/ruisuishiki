/**
 * 中学幾何の鎖 後半（体系数学2 幾何編）系列40：平行線と線分の比・中点連結定理。
 *
 * 背骨設計：docs/middle_geo_taikei2_design.md「系列40」（共通事項 D1〜D8 は docs/middle_geo_taikei1_design.md §0）。
 * お手本 mirror：seriesMiddleSqrt20.ts（中学の鎖の書き方・ヘッダ・出典）。
 *
 * 後半のハブ胚細胞：「合同の『等しい』を『比が等しい』にゆるめると相似になり、相似は平行線・円・直角三角形の
 * なかに隠れている」。系列40 はその平行線版＝平行線があれば相似な三角形が隠れていて、比がそのまま運ばれる。
 * 三角形の外（3 本の平行線・台形）にも運ばれ、中点連結定理は比 1:2 の特別な場合。山場は台形の対角線の交点を
 * 通る平行線（素朴な平均 9 が外れて 8）。
 *
 * 図：<<MS40_TRIANGLE>>（step1）・<<MS40_THREE_LINES>>（step4）・<<MS40_MIDPOINTS>>（step6）・
 *     <<MS40_PARALLELOGRAM>>（step9）・<<MS40_TRAPEZOID>>（step10・derivation）。
 *     <<MS40_MID_RULE>> は derivation と辞書「中点連結定理」で使う（step には置かない）。
 *
 * 背骨から変えた点（目録 inventory_ch1_2.md 第1章 3.・4.・演習問題との照合）：
 *   step9  問う線分を BP（答え 6）→ PO（答え 3）に変え、対角線の交点 O を条件に足した。
 *          「平行四辺形の頂点から辺上の点へ引いた線と対角線の交点・対角線の長さから一部分」は本の例題4
 *          （p.21・CE:ED＝1:2・BD＝10・DF を求める）と同じ型だったため。PO は BP を出したあと BO との差を
 *          とる＋α になり、P が △ABC の重心であること（高校「三角形の五心」）への入口にもなる
 *   step8  本の例題6（四角形 ABCD の 4 辺の中点 E・F・G・H を結ぶと平行四辺形）と設定・頂点名が同じ。本は証明、
          こちらは対角線 10・14 から周の長さを問う値の step なので型は別（Round 4 監査 m9 で照合）
   step3  答え 4 は本の練習15(1) と同じだが、与える値（AE 5・EC 10・AB 12）と向き（AB 全体から一部分）は別
   step10 は値を変えていない。本の演習問題A2（p.40）が「AB∥EF∥CD・AC と BD の交点 E・EF」という近い設定
 *          （8 cm・12 cm、E から辺 BD までの片側だけ）なので注記しておく。こちらは台形の両脚のあいだの線分全体を
 *          問い、6 cm・12 cm と値も違う
 *   検算：/private/tmp/…/geo/check40.py で全 step を座標で確認（step1 は三角形の形を 3 通り、step5・9・10 は
 *         台形・平行四辺形の傾きを 2〜3 通り変えて、答えが形によらないこと＝条件が値を一意に決めることも確認）
 *
 * 出典: 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学2 幾何編［中学2,3年生用］』数研出版 第1章3節・4節の節構成を参考。
 * 問題の値と図の設定はすべてオリジナル。
 */

import type { LearnerSeries } from "./types";

/** MA40: 平行線と線分の比・中点連結定理。 */
export const MG_PARALLEL_RATIO_SERIES: LearnerSeries = {
  id: "middle_geo_parallel_ratio_01",
  showComparedFigure: true,
  title: "平行線と線分の比・中点連結定理",
  subtitle:
    "三角形の $1$ 辺に平行な線は、$2$ 辺を同じ比に分ける。三角形がなくても、平行な $3$ 本の線は比を運ぶ。台形の中の平行線、中点どうしを結ぶ線、平行四辺形の対角線、そして台形の対角線の交点を通る平行線まで $10$ 問。",
  patternId: "MA40",
  unit: "middle",
  revelationLabel:
    "平行線があれば、そこには相似な三角形が隠れている。だから比は、相似を描かなくても平行線がそのまま運ぶ。中点連結定理は、その比が 1:2 の特別な場合",
  drivingQuestion:
    "平行線は、相似を描かなくても比をそのまま運ぶ。三角形の中でも台形の中でも比が写るのはなぜか？——中点連結定理は、その比が $1:2$ の特別な場合にすぎないのでは？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "図のように、$\\triangle\\mathrm{ABC}$ の辺 AB 上に点 D、辺 AC 上に点 E があり、$\\mathrm{DE}\\parallel\\mathrm{BC}$ です。$\\mathrm{AD}=4$ cm、$\\mathrm{DB}=6$ cm、$\\mathrm{BC}=15$ cm のとき、DE の長さは何 cm でしょう？",
      answer: 6,
      unit: "cm",
      unknownLabel: "DE の長さ",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "DE と BC が平行なら、上の小さい三角形 ADE と、もとの大きい三角形 ABC は、どんな関係の三角形だろう？ 系列「相似な図形と相似条件」で使った [相似] の目で見ると？",
        },
        {
          layer: 2,
          text: "$2$ つの三角形で、同じ大きさの角を $2$ 組さがしてみよう。$1$ 組は $2$ つの三角形が共有している角。もう $1$ 組は、平行な DE と BC に、直線 AB が交わってできる角。",
        },
        {
          layer: 3,
          text: "$\\triangle\\mathrm{ADE}$ と $\\triangle\\mathrm{ABC}$ で、$\\angle\\mathrm{A}$ は共通。$\\mathrm{DE}\\parallel\\mathrm{BC}$ なので同位角が等しく $\\angle\\mathrm{ADE}=\\angle\\mathrm{ABC}$。$2$ 組の角が等しいので $\\triangle\\mathrm{ADE}\\backsim\\triangle\\mathrm{ABC}$。相似比は $\\mathrm{AD}:\\mathrm{AB}=4:(4+6)=4:10=2:5$——図の赤いくぎりで、AB は $5$ つ分、AD はその $2$ つ分。BC も $5$ つ分に分けると DE は $2$ つ分。だから $\\mathrm{DE}:\\mathrm{BC}=2:5$ で、$\\mathrm{DE}=15\\times\\dfrac{2}{5}=6$。答えは $6$ cm。注意：比べる相手は DB（$6$ cm）ではなく AB 全体（$10$ cm）。DE は小さい三角形の辺、BC は大きい三角形の辺だから。平行線が $1$ 本引かれただけで、相似な三角形が $1$ 組、図の中に隠れていた。では、相似をいちいち描かなくても、平行線だけで比が運ばれるのでは？——それがこの系列のテーマ。",
          figure: "<<MGH_40_1>>",
        },
      ],
      formulaPreview: "△ADE ∽ △ABC、AD : AB = 4 : 10 → DE = 15 × 4/10 = 6",
      figureMarker: "<<MS40_TRIANGLE>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "図のように、$\\triangle\\mathrm{ABC}$ の辺 AB 上に点 D、辺 AC 上に点 E があり、$\\mathrm{DE}\\parallel\\mathrm{BC}$ です。$\\mathrm{AD}=4$ cm、$\\mathrm{DB}=6$ cm、$\\mathrm{AE}=6$ cm のとき、EC の長さは何 cm でしょう？",
      answer: 9,
      unit: "cm",
      unknownLabel: "EC の長さ",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で使った $2$ つの三角形の関係は、今もそのまま使える？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが、三角形の辺まるごとではなく、辺 AC の「下の一部分」EC になったこと。",
        },
        {
          layer: 3,
          text: "前題と同じく $\\triangle\\mathrm{ADE}\\backsim\\triangle\\mathrm{ABC}$ で、$\\mathrm{AE}:\\mathrm{AC}=\\mathrm{AD}:\\mathrm{AB}=4:10$。$\\mathrm{AC}=6\\times\\dfrac{10}{4}=15$ なので $\\mathrm{EC}=15-6=9$。答えは $9$ cm。まとめると $\\mathrm{AD}:\\mathrm{DB}=4:6$、$\\mathrm{AE}:\\mathrm{EC}=6:9=4:6$。図のくぎり（AB は $2$ cm ずつ、AC は $3$ cm ずつ）で見ると、どちらも上が $2$ つ分、下が $3$ つ分——平行線 DE は、$2$ 辺 AB・AC を**同じ比**に分けている。この形なら、いちいち AC を出さずに $\\mathrm{AD}:\\mathrm{DB}=\\mathrm{AE}:\\mathrm{EC}$ の比例式 $4:6=6:x$ から $x=9$ と出せる。平行線は、辺の比をとなりの辺へそのまま運んだ。",
          figure: "<<MGH_40_2>>",
        },
      ],
      formulaPreview: "AD : DB = AE : EC → 4 : 6 = 6 : EC → EC = 9",
      figureMarker: "<<MGS_40_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$\\triangle\\mathrm{ABC}$ の辺 AB 上に点 D、辺 AC 上に点 E があり、$\\mathrm{DE}\\parallel\\mathrm{BC}$ です。$\\mathrm{AE}=5$ cm、$\\mathrm{EC}=10$ cm、$\\mathrm{AB}=12$ cm のとき、AD の長さは何 cm でしょう？",
      answer: 4,
      unit: "cm",
      unknownLabel: "AD の長さ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では、どちらの辺の分け方がわかっていて、どちらの辺の一部分を求めた？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "前題と変わったのは向き。AC の分け方（$5$ と $10$）がわかっていて、AB のほうは、分ける前の全体 $12$ cm しかわかっていない。",
        },
        {
          layer: 3,
          text: "平行線は $2$ 辺を同じ比に分けるので、$\\mathrm{AD}:\\mathrm{DB}=\\mathrm{AE}:\\mathrm{EC}=5:10=1:2$。AB $12$ cm を $1:2$ に分けると、AD は図の $3$ つ分のうち $1$ つ分で $\\mathrm{AD}=12\\times\\dfrac{1}{1+2}=4$。答えは $4$ cm（$\\mathrm{DB}=8$ cm）。$\\mathrm{AD}:\\mathrm{AB}=\\mathrm{AE}:\\mathrm{AC}=5:15$ から $\\mathrm{AD}=12\\times\\dfrac{5}{15}=4$ としても同じ。比の行き先が AC→AB に逆になっても、運ばれる比は同じだった。",
          figure: "<<MGH_40_3>>",
        },
      ],
      formulaPreview: "AD : DB = 5 : 10 = 1 : 2 → AD = 12 × 1/3 = 4",
      figureMarker: "<<MGS_40_3>>",
      figureFolded: true,
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "図のように、平行な $3$ 本の直線 $\\ell$・$m$・$n$ に、$2$ 本の直線 $p$・$q$ が交わっています。直線 $p$ では、$\\ell$ と $m$ のあいだが $3$ cm、$m$ と $n$ のあいだが $5$ cm です。直線 $q$ では、$\\ell$ と $m$ のあいだが $6$ cm です。直線 $q$ の、$m$ と $n$ のあいだの長さ $x$ は何 cm でしょう？",
      answer: 10,
      unit: "cm",
      unknownLabel: "x の長さ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "Step 2 までと比べてみよう。これまで比を運んでくれたものは、今の図にも見つかる？",
        },
        {
          layer: 2,
          text: "Step 2 までと変わったのは、三角形がどこにも描かれていないこと。",
        },
        {
          layer: 3,
          text: "直線 $q$ が $\\ell$ と交わる点を通り、$p$ に平行な直線をひく（図の赤い線）。$p$ とこの直線は平行で、$\\ell$・$m$・$n$ も平行なので、あいだにできる四角形は平行四辺形。向かい合う辺が等しいので、新しい直線の上でも $\\ell$〜$m$ が $3$ cm、$m$〜$n$ が $5$ cm（$p$ をずらしただけ）。今度は新しい直線と $q$ が $1$ 点で交わり、そこから $m$・$n$ の平行線で切られる——Step 2 の三角形の形になった（色のついた三角形）。だから $3:5=6:x$、$x=10$。答えは $10$ cm。三角形が描かれていなくても、平行線は比を運ぶ：$\\ell\\parallel m\\parallel n$ なら、どの直線で測っても、あいだの長さの比は同じ（$3:5=6:10$）。",
          figure: "<<MGH_40_4>>",
        },
      ],
      formulaPreview: "3 : 5 = 6 : x → x = 10",
      figureMarker: "<<MS40_THREE_LINES>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "台形 ABCD で、$\\mathrm{AD}\\parallel\\mathrm{BC}$、$\\mathrm{AD}=6$ cm、$\\mathrm{BC}=14$ cm です。辺 AB 上に $\\mathrm{AE}:\\mathrm{EB}=1:3$ となる点 E をとり、E を通り BC に平行な直線が辺 DC と交わる点を F とします。EF の長さは何 cm でしょう？",
      answer: 8,
      unit: "cm",
      unknownLabel: "EF の長さ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で比を運んだ $3$ 本の平行線は、今の図ではどれ？",
        },
        {
          layer: 2,
          text: "前題に加わったのは、求めるものが平行線の「あいだの長さ」ではなく、平行線の**上**の長さ EF になったこと。EF の両はしは、台形の別々の辺の上にある。",
        },
        {
          layer: 3,
          text: "AD・EF・BC は平行な $3$ 本。前題のとおり、AB でも DC でも比は同じで $\\mathrm{DF}:\\mathrm{FC}=\\mathrm{AE}:\\mathrm{EB}=1:3$。対角線 AC（図の赤い点線）をひき、EF との交点を G とする。$\\triangle\\mathrm{ABC}$ で $\\mathrm{EG}\\parallel\\mathrm{BC}$、$\\mathrm{AE}:\\mathrm{AB}=1:4$ なので $\\mathrm{EG}=14\\times\\dfrac{1}{4}=\\dfrac{7}{2}=3.5$。$\\triangle\\mathrm{CDA}$ で $\\mathrm{GF}\\parallel\\mathrm{AD}$、$\\mathrm{CF}:\\mathrm{CD}=3:4$ なので $\\mathrm{GF}=6\\times\\dfrac{3}{4}=\\dfrac{9}{2}=4.5$。$\\mathrm{EF}=\\dfrac{7}{2}+\\dfrac{9}{2}=8$。答えは $8$ cm。対角線 $1$ 本で、台形が三角形 $2$ つに分かれ、それぞれで Step 1 の比が使えた。もう $1$ つの道：D を通り AB に平行な線をひくと、EF は「AD と同じ $6$ cm」に「$14-6=8$ cm の $\\dfrac{1}{4}$」を足した長さ $6+2=8$ cm。どちらの道でも、比を運んだのは平行線。",
          figure: "<<MGH_40_5>>",
        },
      ],
      formulaPreview: "EG = 14 × 1/4 = 7/2、GF = 6 × 3/4 = 9/2 → EF = 7/2 + 9/2 = 8",
      figureMarker: "<<MGS_40_5>>",
      figureFolded: true,
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$\\triangle\\mathrm{ABC}$ で、辺 AB の中点を M、辺 AC の中点を N とします。$\\mathrm{BC}=18$ cm のとき、MN の長さは何 cm でしょう？（MN と BC が平行かどうかは、問題には書いていません）",
      answer: 9,
      unit: "cm",
      unknownLabel: "MN の長さ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。Step 1 で比を運んでくれた条件は、今も問題文にある？",
        },
        {
          layer: 2,
          text: "Step 1 と変わったのは、「平行」が与えられていないこと。わかっているのは、M・N が [中点] であることだけ。",
        },
        {
          layer: 3,
          text: "$\\triangle\\mathrm{AMN}$ と $\\triangle\\mathrm{ABC}$ で、$\\mathrm{AM}:\\mathrm{AB}=\\mathrm{AN}:\\mathrm{AC}=1:2$、$\\angle\\mathrm{A}$ は共通。$2$ 組の辺の比とその間の角が等しいので $\\triangle\\mathrm{AMN}\\backsim\\triangle\\mathrm{ABC}$（相似比 $1:2$）。だから $\\angle\\mathrm{AMN}=\\angle\\mathrm{ABC}$（図の赤い角）で、同位角が等しいから $\\mathrm{MN}\\parallel\\mathrm{BC}$。そして $\\mathrm{MN}=\\dfrac{1}{2}\\mathrm{BC}=9$。答えは $9$ cm。$2$ 辺を同じ比に分ける点を結ぶと、平行が「出てくる」——Step 1〜3 の向きを逆にたどった。とくに比が $1:1$（中点）のとき、$\\mathrm{MN}\\parallel\\mathrm{BC}$、$\\mathrm{MN}=\\dfrac{1}{2}\\mathrm{BC}$。これを [中点連結定理] という。名前は新しいが、中身は「相似比 $1:2$」の場合にすぎない。",
          figure: "<<MGH_40_6>>",
        },
      ],
      formulaPreview: "AM : AB = AN : AC = 1 : 2 → MN ∥ BC、MN = 18 × 1/2 = 9",
      figureMarker: "<<MS40_MIDPOINTS>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$\\triangle\\mathrm{ABC}$ の $3$ 辺の中点を結んで、小さい三角形をつくりました。小さい三角形の周の長さが $13$ cm のとき、$\\triangle\\mathrm{ABC}$ の周の長さは何 cm でしょう？",
      answer: 26,
      unit: "cm",
      unknownLabel: "△ABC の周の長さ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では、どちらの長さがわかっていて、どちらを求めた？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "前題と変わったのは向き。中点を結んだ線のほう（それも $3$ 本の合計）がわかっていて、もとの三角形のほうを聞いている。",
        },
        {
          layer: 3,
          text: "中点を結んだ $3$ 本の線分は、それぞれ、向かい合う辺の $\\dfrac{1}{2}$（前題の中点連結定理を $3$ 回）。図の同じ印は同じ長さで、もとの辺はどれも赤い辺の $2$ つ分。$3$ 本を足すと、小さい三角形の周は $\\triangle\\mathrm{ABC}$ の周の $\\dfrac{1}{2}$。だから $\\triangle\\mathrm{ABC}$ の周は $13\\times 2=26$。答えは $26$ cm。$1$ 本ずつの長さがわからなくても、どの $1$ 本でも比が $1:2$ なので、合計にも同じ比が運ばれた。",
          figure: "<<MGH_40_7>>",
        },
      ],
      formulaPreview: "小さい三角形の周 = △ABC の周 × 1/2 → 13 × 2 = 26",
      figureMarker: "<<MGS_40_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "四角形 ABCD の $4$ 辺 AB・BC・CD・DA の中点を、順に E・F・G・H とします。対角線が $\\mathrm{AC}=10$ cm、$\\mathrm{BD}=14$ cm のとき、四角形 EFGH の周の長さは何 cm でしょう？",
      answer: 24,
      unit: "cm",
      unknownLabel: "四角形 EFGH の周の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では中点が三角形の辺の上にあった。今の図の中にも、同じ形は隠れている？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、もとの図形が四角形になり、中点を結んだ内側の図形の周のほうを聞いていること。わかっている長さは、四角形の辺ではなく $2$ 本の対角線。",
        },
        {
          layer: 3,
          text: "対角線 AC（図の赤い点線）をひく。$\\triangle\\mathrm{ABC}$ で E・F は AB・BC の中点なので、中点連結定理で $\\mathrm{EF}\\parallel\\mathrm{AC}$、$\\mathrm{EF}=\\dfrac{1}{2}\\mathrm{AC}=5$。$\\triangle\\mathrm{ACD}$ でも同じく $\\mathrm{HG}=5$。対角線 BD（青い点線）をひくと、$\\triangle\\mathrm{ABD}$ で $\\mathrm{EH}=\\dfrac{1}{2}\\mathrm{BD}=7$、$\\triangle\\mathrm{CBD}$ で $\\mathrm{FG}=7$。周は $5+7+5+7=24$。答えは $24$ cm（$=\\mathrm{AC}+\\mathrm{BD}$）。四角形の形がどうであっても、中点を結べば三角形 $4$ つ分の中点連結定理が働き、向かい合う辺が平行で等しい——四角形 EFGH はいつも平行四辺形になる。",
          figure: "<<MGH_40_8>>",
        },
      ],
      formulaPreview: "EF = HG = 10 × 1/2 = 5、EH = FG = 14 × 1/2 = 7 → 5 + 7 + 5 + 7 = 24",
      figureMarker: "<<MGS_40_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "図のように、平行四辺形 ABCD の対角線の交点を O、辺 BC の中点を M とし、線分 AM と対角線 BD の交点を P とします。$\\mathrm{BD}=18$ cm のとき、PO の長さは何 cm でしょう？",
      answer: 3,
      unit: "cm",
      unknownLabel: "PO の長さ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。Step 1 で比を運んだ「平行な $2$ 本」は、この図のどこにある？",
        },
        {
          layer: 2,
          text: "Step 1 では、小さい三角形が大きい三角形の中に重なっていた。Step 1 と変わったのは、重なった $2$ つの三角形が見あたらないことと、求める PO が、P と O という $2$ つの点のあいだの長さであること。",
        },
        {
          layer: 3,
          text: "$\\mathrm{AD}\\parallel\\mathrm{BC}$ なので、$\\triangle\\mathrm{PBM}$ と $\\triangle\\mathrm{PDA}$ で錯角が等しく（$\\angle\\mathrm{PBM}=\\angle\\mathrm{PDA}$、$\\angle\\mathrm{PMB}=\\angle\\mathrm{PAD}$）、$\\triangle\\mathrm{PBM}\\backsim\\triangle\\mathrm{PDA}$。$\\mathrm{BM}=\\dfrac{1}{2}\\mathrm{BC}=\\dfrac{1}{2}\\mathrm{AD}$ なので相似比は $1:2$（図の色のついた $2$ つの三角形）、$\\mathrm{BP}:\\mathrm{PD}=1:2$。BP は、図のくぎりで BD の $3$ つ分のうち $1$ つ分なので、$\\mathrm{BP}=18\\times\\dfrac{1}{3}=6$。平行四辺形の対角線はたがいに他を $2$ 等分するので $\\mathrm{BO}=9$。図の赤いところは $\\mathrm{PO}=9-6=3$。答えは $3$ cm。平行な $2$ 本が交点の反対側にある「砂時計」の形でも、平行線は比を運ぶ。$\\mathrm{BP}:\\mathrm{PO}=6:3=2:1$——$\\triangle\\mathrm{ABC}$ で見ると AM も BO も頂点から向かいの辺の中点へ引いた線で、P はその交点。この $2:1$ は、高校で出会う「重心」の性質。",
          figure: "<<MGH_40_9>>",
        },
      ],
      formulaPreview: "BP : PD = BM : DA = 1 : 2 → BP = 6、BO = 9 → PO = 9 − 6 = 3",
      figureMarker: "<<MS40_PARALLELOGRAM>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "図のように、台形 ABCD で $\\mathrm{AD}\\parallel\\mathrm{BC}$、$\\mathrm{AD}=6$ cm、$\\mathrm{BC}=12$ cm です。対角線 AC と BD の交点を O とし、O を通り AD に平行な直線が、辺 AB と交わる点を E、辺 DC と交わる点を F とします。EF の長さは何 cm でしょう？",
      answer: 8,
      unit: "cm",
      unknownLabel: "EF の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "Step 5 と比べてみよう。何が同じで、何が違う？ Step 5 で使えたものは、今は何が足りない？",
        },
        {
          layer: 2,
          text: "Step 5 と変わったのは、E の位置が「AB を $1:3$ に分ける点」のように比で与えられず、「対角線の交点 O を通る」としか言われていないこと。",
        },
        {
          layer: 3,
          text: "まず O の位置を比で言う。$\\mathrm{AD}\\parallel\\mathrm{BC}$ なので、Step 9 と同じ砂時計の形で $\\triangle\\mathrm{OAD}\\backsim\\triangle\\mathrm{OCB}$、相似比 $6:12=1:2$（図の色のついた $2$ つの三角形）。だから $\\mathrm{AO}:\\mathrm{OC}=1:2$、$\\mathrm{DO}:\\mathrm{OB}=1:2$。$\\triangle\\mathrm{ABC}$ で $\\mathrm{EO}\\parallel\\mathrm{BC}$、$\\mathrm{AO}:\\mathrm{AC}=1:3$ なので $\\mathrm{EO}=12\\times\\dfrac{1}{3}=4$。$\\triangle\\mathrm{DBC}$ で $\\mathrm{OF}\\parallel\\mathrm{BC}$、$\\mathrm{DO}:\\mathrm{DB}=1:3$ なので $\\mathrm{OF}=4$。図の赤い線は $\\mathrm{EF}=4+4=8$。答えは $8$ cm。$6$ と $12$ のまん中の $9$ cm と答えたくなるが、$9$ cm になるのは AB・DC の中点を結ぶ線のほう（図の点線。$\\mathrm{AE}:\\mathrm{EB}=1:1$ の高さ）。O は上下を $1:2$ に分ける高さにあり、中点の高さではない。Step 5 の道でも確かめられる：$\\mathrm{AE}:\\mathrm{EB}=\\mathrm{AO}:\\mathrm{OC}=1:2$ なので、$6+(12-6)\\times\\dfrac{1}{3}=8$。$2$ つの道が同じ $8$ cm に着いた。平行線が O の比 $1:2$ を辺 AB へ運び、その比で EF が決まった。",
          figure: "<<MGH_40_10>>",
        },
      ],
      formulaPreview: "AO : OC = 6 : 12 = 1 : 2 → EO = OF = 12 × 1/3 = 4 → EF = 8",
      figureMarker: "<<MS40_TRAPEZOID>>",
    },
  ],
  derivation: `**中心の問い** ｜ 平行線は、相似を描かなくても比をそのまま運ぶ。三角形の中でも台形の中でも比が写るのはなぜか？——中点連結定理は、その比が $1:2$ の特別な場合にすぎないのでは？

────────

**三角形と平行線——隠れている相似**

<<MS40_TRIANGLE>>

$\\triangle\\mathrm{ABC}$ の辺 AB 上に D、AC 上に E をとり、$\\mathrm{DE}\\parallel\\mathrm{BC}$ とします。$\\triangle\\mathrm{ADE}$ と $\\triangle\\mathrm{ABC}$ で、$\\angle\\mathrm{A}$ は共通、平行線の同位角で $\\angle\\mathrm{ADE}=\\angle\\mathrm{ABC}$。$2$ 組の角が等しいので [相似] です。相似な三角形の対応する辺の比は等しいので

$$\\mathrm{AD}:\\mathrm{AB}=\\mathrm{AE}:\\mathrm{AC}=\\mathrm{DE}:\\mathrm{BC}$$

さらに、$\\mathrm{AD}:\\mathrm{AB}=\\mathrm{AE}:\\mathrm{AC}$ を「全体から一部分を引く」に組みかえると

$$\\mathrm{AD}:\\mathrm{DB}=\\mathrm{AE}:\\mathrm{EC}$$

も言えます（$\\mathrm{AD}:\\mathrm{AB}=a:b$ なら $\\mathrm{AD}:\\mathrm{DB}=a:(b-a)$。AE と EC も同じ）。$\\mathrm{AD}=4$、$\\mathrm{DB}=6$、$\\mathrm{BC}=15$ なら $\\mathrm{DE}=15\\times\\dfrac{4}{10}=6$。比べる相手は DB ではなく AB 全体——DE は小さい三角形の辺、BC は大きい三角形の辺だからです。

D・E が辺の延長上にあって、平行な $2$ 本が A をはさんで反対側にある「砂時計」の形（Step 9・10）でも、同じことが成り立ちます。このときは錯角（または対頂角）で相似が言えます。

**ここが胚細胞**：平行線があれば、そこには相似な三角形が隠れている。だから、相似を描かなくても、**平行線が比をそのまま運ぶ**。

**三角形がなくても——平行な $3$ 本の直線**

<<MS40_THREE_LINES>>

平行な $3$ 本の直線 $\\ell$・$m$・$n$ に、$2$ 本の直線 $p$・$q$ が交わるとき

$$p\\ \\text{上のあいだの比}=q\\ \\text{上のあいだの比}$$

です。$q$ と $\\ell$ の交点を通り、$p$ に平行な直線をひくと、$p$ とのあいだに平行四辺形が $2$ つでき、$p$ の上の長さ（$3$ cm、$5$ cm）が向かい合う辺としてそのまま写ります（平行な線を、平行に保ったまま [平行移動] した）。すると新しい直線と $q$ は $1$ 点で交わり、三角形と平行線の形に戻ります。だから $3:5=6:x$、$x=10$。三角形が描かれていない図でも、平行線を $1$ 本足せば、隠れた三角形が現れるのです。

**台形の中の平行線**

台形 ABCD（$\\mathrm{AD}\\parallel\\mathrm{BC}$、$\\mathrm{AD}=6$、$\\mathrm{BC}=14$）で、AB を $1:3$ に分ける点 E を通る平行線 EF は、対角線 AC で $2$ つに切ると

$$\\mathrm{EF}=14\\times\\frac{1}{4}+6\\times\\frac{3}{4}=8$$

AB での比 $1:3$ が、平行線によって DC にも運ばれ（$\\mathrm{DF}:\\mathrm{FC}=1:3$）、$2$ つの三角形のそれぞれで使えたからです。

**中点連結定理——比が $1:2$ の特別な場合**

<<MS40_MIDPOINTS>>

向きを逆にします。$\\triangle\\mathrm{ABC}$ の辺 AB・AC の [中点] を M・N とすると、$\\mathrm{AM}:\\mathrm{AB}=\\mathrm{AN}:\\mathrm{AC}=1:2$ で $\\angle\\mathrm{A}$ は共通。$2$ 組の辺の比とその間の角が等しいので $\\triangle\\mathrm{AMN}\\backsim\\triangle\\mathrm{ABC}$（相似比 $1:2$）。対応する角 $\\angle\\mathrm{AMN}=\\angle\\mathrm{ABC}$ は同位角なので、平行が「出てきます」。

<<MS40_MID_RULE>>

$$\\mathrm{MN}\\parallel\\mathrm{BC},\\qquad \\mathrm{MN}=\\frac{1}{2}\\mathrm{BC}$$

これが [中点連結定理] です。新しい道具に見えますが、中身は「平行線と線分の比」の、比が $1:2$（中点）の場合にすぎません。

- $3$ 辺の中点を結んだ三角形の周は、もとの周の $\\dfrac{1}{2}$（Step 7）
- 四角形の $4$ 辺の中点を結ぶと、対角線で切った $4$ つの三角形で中点連結定理が働き、周は $\\mathrm{AC}+\\mathrm{BD}$、形はいつも平行四辺形（Step 8）

**Step 9：平行四辺形の中の砂時計**

<<MS40_PARALLELOGRAM>>

平行四辺形 ABCD で、BC の中点 M と A を結ぶ線が対角線 BD と交わる点 P。AD と BM は平行で、P をはさんで反対側にあります。$\\triangle\\mathrm{PBM}\\backsim\\triangle\\mathrm{PDA}$（相似比 $1:2$）なので $\\mathrm{BP}:\\mathrm{PD}=1:2$、$\\mathrm{BP}=6$。対角線の交点 O で $\\mathrm{BO}=9$ なので $\\mathrm{PO}=3$。

**Step 10：台形の対角線の交点を通る平行線（山場）**

<<MS40_TRAPEZOID>>

$\\mathrm{AD}=6$、$\\mathrm{BC}=12$ の台形で、対角線の交点 O を通る平行線 EF。まん中の $\\dfrac{6+12}{2}=9$ と答えたくなりますが、それは AB・DC の**中点**を通る線の長さです。O の高さは中点ではありません。

- **道 1（O で左右に切る）**：$\\triangle\\mathrm{OAD}\\backsim\\triangle\\mathrm{OCB}$ で $\\mathrm{AO}:\\mathrm{OC}=1:2$。$\\triangle\\mathrm{ABC}$ で $\\mathrm{EO}=12\\times\\dfrac{1}{3}=4$、$\\triangle\\mathrm{DBC}$ で $\\mathrm{OF}=12\\times\\dfrac{1}{3}=4$。$\\mathrm{EF}=8$
- **道 2（Step 5 の道）**：平行線 EO が比 $\\mathrm{AO}:\\mathrm{OC}=1:2$ を AB へ運ぶので $\\mathrm{AE}:\\mathrm{EB}=1:2$。$\\mathrm{EF}=6+(12-6)\\times\\dfrac{1}{3}=8$

$2$ つの道が同じ $8$ に着きます。

────────

**もっと深く**

**逆も言える——ただし、どの比でもよいわけではない**

$\\mathrm{AD}:\\mathrm{DB}=\\mathrm{AE}:\\mathrm{EC}$（または $\\mathrm{AD}:\\mathrm{AB}=\\mathrm{AE}:\\mathrm{AC}$）なら $\\mathrm{DE}\\parallel\\mathrm{BC}$ です。中点連結定理で平行が「出てきた」のは、この逆の、比が $1:1$ の場合でした。ところが、$\\mathrm{AD}:\\mathrm{AB}=\\mathrm{DE}:\\mathrm{BC}$ だけでは、DE と BC が平行とは限りません。$2$ 組の辺の比が等しくても、その「間の角」が共通の $\\angle\\mathrm{A}$ ではないからです（「$2$ 組の辺の比とその間の角」で相似を言うには、比の等しい $2$ 辺にはさまれた角が等しくなければならない）。

**紙に書くときの型（$1$ 例）**

> $\\triangle\\mathrm{ADE}$ と $\\triangle\\mathrm{ABC}$ において、
> 共通な角だから $\\angle\\mathrm{DAE}=\\angle\\mathrm{BAC}$ …①
> $\\mathrm{DE}\\parallel\\mathrm{BC}$ より、同位角は等しいから $\\angle\\mathrm{ADE}=\\angle\\mathrm{ABC}$ …②
> ①、②より、$2$ 組の角がそれぞれ等しいから $\\triangle\\mathrm{ADE}\\backsim\\triangle\\mathrm{ABC}$
> 相似な三角形の対応する辺の比は等しいから $\\mathrm{AD}:\\mathrm{AB}=\\mathrm{AE}:\\mathrm{AC}=\\mathrm{DE}:\\mathrm{BC}$

**台形の $2$ つの「まん中」**

上底 $a$、下底 $b$ の台形で、脚の中点を結ぶ線の長さは $\\dfrac{a+b}{2}$、対角線の交点を通る平行線の長さは $\\dfrac{2ab}{a+b}$ です（道 1 を文字でやると、$\\mathrm{EO}=\\mathrm{OF}=b\\times\\dfrac{a}{a+b}$）。$a=6$、$b=12$ なら $9$ と $8$。$a\\ne b$ なら後のほうがいつも短く、$a=b$（平行四辺形）のときだけ一致します。どちらも「まん中」に見えるのに、運んでいる比がちがうのです。

**中点を結ぶと平行四辺形**

Step 8 の「どんな四角形でも、$4$ 辺の中点を結ぶと平行四辺形」は、ヴァリニョンの定理と呼ばれることがあります。へこんだ四角形でも成り立ちます。証明に使うのは、対角線で切った三角形での中点連結定理だけです。

**忘れても導ける**

公式を忘れたら、平行線から隠れた三角形を探します。

1. 平行な $2$ 本が $1$ 点から出る $2$ 本の直線に切られていれば、そこに相似な三角形が $1$ 組ある（同位角か錯角で $2$ 組の角が等しい）
2. 三角形が見えなければ、平行線を $1$ 本足すか、対角線を $1$ 本ひいて、三角形をつくる
3. 比べる辺は「小さい三角形の辺」と「大きい三角形の辺」。一部分（DB）と全体（AB）を取りちがえない
4. 中点なら比は $1:2$。それが中点連結定理

**この先の景色**

- 前の系列「相似な図形と相似条件」——この系列の比は、すべてそこでの相似から出ている
- 次の系列「相似な図形の面積比と体積比」——相似比が $1:2$ なら面積比は $1:4$。Step 7 の中点三角形が、もとの三角形の面積の何分のいくつになるかは、その系列の「面積比は相似比の $2$ 乗」から自分で確かめられる
- 高校「角の二等分線と比」——三角形の頂角の二等分線が底辺を分ける比。証明は、頂点を通る平行線を $1$ 本足して二等辺三角形をつくる（この系列の「平行線を $1$ 本足す」の使い方）
- 高校「三角形の五心」——Step 9 の $2:1$ は重心の性質。$3$ 本の中線が $1$ 点で交わることも、中点連結定理から導ける

**出典**

- 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学2 幾何編［中学2,3年生用］』数研出版
  — 第1章「図形と相似」3節「平行線と線分の比」（三角形と平行線・平行線と線分の比・平行四辺形と相似）と 4節「中点連結定理」の構成を参考。この系列では、どの性質も「平行線があれば相似が隠れている」の $1$ 本から導き、台形の対角線の交点を通る平行線を山場に置いた。問題の値・場面はすべてオリジナル。

────────

**問いに戻ると**

「平行線は、相似を描かなくても比をそのまま運ぶ。三角形の中でも台形の中でも比が写るのはなぜか？」——平行線があれば、同位角や錯角で $2$ 組の角が等しくなり、相似な三角形が必ず隠れているからでした。三角形が描かれていない $3$ 本の平行線でも（Step 4）、台形でも（Step 5・10）、平行線か対角線を $1$ 本足せば、隠れた三角形が現れ、比が写りました。そして中点連結定理は、その比が $1:2$ の特別な場合にすぎませんでした（Step 6〜8）。ただし「まん中に見える線」が、いつも比 $1:1$ を運んでいるとは限りません——台形の対角線の交点を通る線が運んでいたのは $1:2$ でした（Step 10）。次の系列では、比が長さだけでなく、面積や体積にどう運ばれるかを見ていきます。`,
};
