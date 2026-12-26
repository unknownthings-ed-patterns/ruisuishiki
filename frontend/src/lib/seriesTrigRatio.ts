/**
 * 「三角比」ユニット（高校数学Ⅰ・A 第3章）の系列。
 *
 * 背骨設計：docs/trig_ratio_series_design.md（2026-07-26）。
 * お手本 mirror：seriesTrig.ts（質・√ 入力）／seriesFunctionsGraphs.ts（直前章の文体）。
 *
 * ハブ胚細胞：「直角三角形の辺の比は、大きさによらない形の情報であり、
 * 座標（単位円）に移すと鈍角まで同じ言葉で読める」。数Ⅱ一般角の下側。
 * 系列1〜8（相A比→相B拡張→相C応用）。系列1は第1相＝タンジェントと測量。
 *
 * 出典: 池田洋介『数学Ⅰ・A 入門問題精講 改訂版』旺文社 第3章の節構成を参考。
 * 問題の値はすべてオリジナル（原典の川幅10m・68°／木15m・42°等との衝突なし）。
 */

import type { LearnerSeries } from "./types";

/** TR1: タンジェントと比（測量の入口）— 比は大きさによらない形の情報。 */
export const TR_TAN_RATIO_SERIES: LearnerSeries = {
  id: "algebra1_trig_tan_01",
  showComparedFigure: true,
  title: "タンジェントと比（測量の入口）",
  subtitle:
    "数Ⅰ・A 三角比より — 相似な直角三角形の比から $\\tan$ に名前を付け、向きが変わっても辺を読むまで $10$ 問。",
  patternId: "TR1",
  unit: "algebra_1",
  revelationLabel:
    "同じ角なら三角形の大きさが変わっても辺の比は変わらない——かたむきは形だけの情報であり、それがタンジェント",
  drivingQuestion:
    "測れない長さを、なぜ『歩いた分』と『角』だけで言い当てられる？——同じ角なら三角形の大きさが変わっても比が変わらないとしたら、かたむきは何の情報か？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "川幅を知りたい。向こう岸に、目印の木がある。その真正面から、手前の岸にそって $8\\,\\mathrm{m}$ 歩いた地点で、目印の木を見こむ角は、ノートに描いた小さな直角三角形の角と同じだった。小さな三角形では、歩いた方向の辺が $2\\,\\mathrm{cm}$・川をわたる方向の辺が $3\\,\\mathrm{cm}$ だった。現場の川幅は何 $\\mathrm{m}$ でしょう？",
      answer: 12,
      unit: "m",
      unknownLabel: "川幅",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "小学校の [割合] や中学の相似を思い出してみよう。大きさが違うのに角が同じ直角三角形——辺のどんな量が、大きい三角形と小さな三角形で同じになる？",
        },
        {
          layer: 2,
          text: "同じなのは「辺そのものの長さ」ではなく、対応する辺どうしの**比**。ノートの $2$ 辺から、どの比を作るか。現場の歩いた長さに、その比をどう移すか。",
        },
        {
          layer: 3,
          text: "図の左が現場、右がノート。赤い $2$ 辺の比は、どちらの三角形でも $\\dfrac{3}{2}$。現場で歩いた辺は $8\\,\\mathrm{m}$ なので、川幅 $= 8 \\times \\dfrac{3}{2} = 12$。**角が同じなら比は大きさによらない**——測れない川幅を、測れる「歩いた分」と比だけで言い当てた。ここが [三角比] の出発点。（木のてっぺんを見上げて高さを出すのは、あとで別の場面として出る。）",
          figure: "<<HGH_algebra1_trig_tan_01_1>>",
        },
      ],
      formulaPreview: "8 × (3/2) = 12（相似な直角三角形の比）",
      figureMarker: "<<HGS_algebra1_trig_tan_01_1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "川幅を知りたい。図のように、向こう岸の目印の真正面から、手前の岸にそって $6\\,\\mathrm{m}$ 歩いた地点で、目印を見こむ角は、ノートに描いた小さな直角三角形の角と同じだった。小さな三角形では、歩いた方向の辺が $2\\,\\mathrm{cm}$・川をわたる方向の辺が $5\\,\\mathrm{cm}$ だった。川幅は何 $\\mathrm{m}$ でしょう？",
      answer: 15,
      unit: "m",
      unknownLabel: "川幅",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。やることは同じ「小さな三角形の比を、現場で歩いた長さにうつす」。変わったのは数だけ。",
        },
        {
          layer: 2,
          text: "前題と変わったのは、歩いた長さと、ノートの $2$ 辺。ノートの $2$ 辺から作る比は、前題と同じ値になる？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺の比は、ノートでも現場でも $\\dfrac{5}{2}$。川幅 $= 6 \\times \\dfrac{5}{2} = 15$。前題と同じ手つき——**比を一度作れば、現場で歩いた長さを掛けて川幅が出る**。",
          figure: "<<HGH_algebra1_trig_tan_01_2>>",
        },
      ],
      formulaPreview: "6 × (5/2) = 15",
      figureMarker: "<<HGS_algebra1_trig_tan_01_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "鋭角 $\\theta = 30°$ のとき、$\\tan\\theta$ の正確な値はいくつでしょう？",
      answer: 1 / Math.sqrt(3),
      answerDisplay: "1/√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "tan 30°",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題までは「高さ÷底辺」という比そのものを使ってきた。今度はその比に名前が付く——[タンジェント]。$30°$ の直角三角形を思い浮かべると、向かいの辺ととなりの辺の比はどうなる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが現場の長さから「角だけで決まる比の値」になったこと。$30°$ を含む読みやすい直角三角形は、どの辺が $1$ か。向かいはどれか。",
        },
        {
          layer: 3,
          text: "図は、$1$ 辺 $2$ の正三角形を半分にした直角三角形（斜辺 $2$）。$30°$ から見ると、赤い $2$ 辺は向かい $1$・となり $\\sqrt{3}$。よって $\\tan 30° = \\dfrac{1}{\\sqrt{3}}$。**$\\tan\\theta$ は「tan × θ」という積ではなく、角 $\\theta$ だけで決まる1つの数**——比に名前を付けただけ。",
          figure: "<<HGH_algebra1_trig_tan_01_3>>",
        },
      ],
      formulaPreview: "tan 30° = 1/√3",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "直角三角形で、角 $\\theta = 30°$ のとなりの辺が $6$ のとき、向かいの辺の長さはいくつでしょう？",
      answer: 2 * Math.sqrt(3),
      answerDisplay: "2√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "向かいの辺",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。$\\tan$ の値はもう知っている。変わったのは、比の値そのものではなく、比を使って辺の長さを出すこと。",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが $\\tan$ の値から「向かいの辺の長さ」になったこと。「となりをものさしにすると、向かいはどれだけか」という $\\tan$ の約束の中で、いま分かっているのはどれ？ 知りたいのはどれ？",
        },
        {
          layer: 3,
          text: "$\\tan\\theta = \\dfrac{\\text{向かい}}{\\text{となり}}$ だから、図の矢印のように、赤いとなりの辺に $\\tan 30°$ を掛けると向かいの辺になる。向かい $= 6 \\times \\tan 30° = 6 \\times \\dfrac{1}{\\sqrt{3}} = 2\\sqrt{3}$。現場では「底辺 × tan＝高さ」の形で使うことが多い——step1 の比のかけ算に、名前が付いただけ。",
          figure: "<<HGH_algebra1_trig_tan_01_4>>",
        },
      ],
      formulaPreview: "6 × tan 30° = 6/√3 = 2√3",
      figureMarker: "<<HGS_algebra1_trig_tan_01_4>>",
      figureFolded: true,
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "直角が左上にある直角三角形で、下の角 $\\theta = 30°$ です。図では縦に見える辺の長さが $4\\sqrt{3}$ のとき、$\\theta$ の**向かいの辺**の長さはいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "向かいの辺",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。使う道具は同じ $\\tan$。変わったのは、三角形の向き——「縦＝向かい」「横＝となり」と決めつけていないか？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、図の向きと、与えられた辺の長さ。角は同じ $30°$。向かい／となりは**角 $\\theta$ から見て**決まる。縦に見える辺は、$\\theta$ から見て向かい？ となり？",
        },
        {
          layer: 3,
          text: "図で、$\\theta$ にくっついている赤い縦の辺がとなり $4\\sqrt{3}$、$\\theta$ と向き合う上の辺が向かい。向かい $= (4\\sqrt{3}) \\times \\tan 30° = 4\\sqrt{3} \\times \\dfrac{1}{\\sqrt{3}} = 4$。縦に見える辺を「高さ＝向かい」と決めつけると外れる——**辺の役割は角から読む**。ここが向きが変わった質的な転換点。",
          figure: "<<HGH_algebra1_trig_tan_01_5>>",
        },
      ],
      formulaPreview: "隣 4√3 × tan 30° = 4（縦≠いつも向かい）",
      figureMarker: "<<HGS_algebra1_trig_tan_01_5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "図のように向きが標準でない直角三角形で、角 $\\theta = 60°$ のとなりの辺が $3$ のとき、向かいの辺の長さはいくつでしょう？",
      answer: 3 * Math.sqrt(3),
      answerDisplay: "3√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "向かいの辺",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。やることは同じ「角からとなり／向かいを決めて $\\tan$ を使う」。変わったのは角と長さだけ。",
        },
        {
          layer: 2,
          text: "前題と変わったのは、$\\theta$ が $60°$ になったことと、長さ。$\\tan 60°$ の値は、$30°$ のときと同じ？ 求めたい辺は、$\\theta$ から見てどこにある？",
        },
        {
          layer: 3,
          text: "図で、$\\theta$ と直角をつなぐ赤い辺がとなり $3$、$\\theta$ と向き合う赤い辺が向かい。$\\tan 60° = \\sqrt{3}$ なので、向かい $= 3 \\times \\sqrt{3} = 3\\sqrt{3}$。向きがどうであれ、**角 → となり／向かい → 比**の順は変わらない。",
          figure: "<<HGH_algebra1_trig_tan_01_6>>",
        },
      ],
      formulaPreview: "3 × tan 60° = 3√3",
      figureMarker: "<<HGS_algebra1_trig_tan_01_6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "直角三角形で、角 $\\theta = 60°$ の向かいの辺が $4\\sqrt{3}$ のとき、となりの辺の長さはいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "となりの辺",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題まではとなりが先にあって向かいを求めた。今度は向きが逆——向かいが分かっていて、となりを知りたい。",
        },
        {
          layer: 2,
          text: "前題と変わったのは、分かっている辺と求める辺が入れ替わったことと、長さの数。前題のかけ算のままで、となりは出せる？",
        },
        {
          layer: 3,
          text: "となり $\\times \\tan\\theta =$ 向かい だった。図の矢印は、向かいからとなりへ戻る向き。掛け算の逆なので $\\tan 60°$ で割る。となり $= \\dfrac{\\text{向かい}}{\\tan 60°} = \\dfrac{4\\sqrt{3}}{\\sqrt{3}} = 4$。高さから距離を逆算する——測量で「木の高さは分かっているが、根元までの距離を知りたい」ときと同じ逆向きの読み。",
          figure: "<<HGH_algebra1_trig_tan_01_7>>",
        },
      ],
      formulaPreview: "隣 = 4√3 / tan 60° = 4",
      figureMarker: "<<HGS_algebra1_trig_tan_01_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "木の根元から水平に $12\\,\\mathrm{m}$ 離れた地点で、てっぺんを見上げる角が $30°$ だった。木の高さは何 $\\mathrm{m}$ でしょう？（木は地面に垂直とする）",
      answer: 4 * Math.sqrt(3),
      answerDisplay: "4√3",
      inputAffordances: ["sqrt"],
      unit: "m",
      unknownLabel: "木の高さ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。使う式は同じ $\\tan$。まず目につくのは、辺に「水平距離」「高さ」という場面の名前が付いたこと。変わったのは、それだけだろうか？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、場面が付いたこと、角が $30°$ になったこと、そして分かっている辺。前題で分かっていたのは、角の向かいだった。$12\\,\\mathrm{m}$ は、$30°$ から見てどの辺？ step4 でも、よく似た並びに出会わなかった？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺を $30°$ から見ると、地面の $12\\,\\mathrm{m}$ がとなり、木の高さが向かい。高さ $= 12 \\times \\tan 30° = 12 \\times \\dfrac{1}{\\sqrt{3}} = 4\\sqrt{3}$。仰角の測量——step1 の川幅と同じ形が、木の高さでもう一度現れる。",
          figure: "<<HGH_algebra1_trig_tan_01_8>>",
        },
      ],
      formulaPreview: "12 × tan 30° = 4√3",
      figureMarker: "<<HGS_algebra1_trig_tan_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "直角が左上にある直角三角形で、左下の角 $\\theta = 60°$ です。図で**縦に見える辺**の長さが $5$ のとき、$\\theta$ の向かいの辺の長さはいくつでしょう？",
      answer: 5 * Math.sqrt(3),
      answerDisplay: "5√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "向かいの辺",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。「縦に見える辺＝いつも向かい（高さ）」と思っていないか？ 素朴な見た目だけで辺を決めると、この問題は必ず外れる。",
        },
        {
          layer: 2,
          text: "前題と変わったのは、図の向きと、角（$60°$）と、長さ。木のような場面の言葉もなくなった。縦に見える辺は、$\\theta$ から見て向かい？ となり？——見た目の縦横は使わない。",
        },
        {
          layer: 3,
          text: "図の赤い縦の辺は $\\theta$ にくっついているので、となり $= 5$。$\\theta$ と向き合うのは上の横の辺。$\\tan 60° = \\sqrt{3}$ なので向かい $= 5\\sqrt{3}$。もし縦＝向かいと決めつけて $\\tan$ を逆に使うと $5/\\sqrt{3}$ になり外れる。**角から見た向かい／となりでしか立てられない**——見た目の縦横が通じない図こそ、「比は角から読む」が本当に身についたかを試してくる。",
          figure: "<<HGH_algebra1_trig_tan_01_9>>",
        },
      ],
      formulaPreview: "隣 5 × tan 60° = 5√3（縦≠向かい）",
      figureMarker: "<<HGS_algebra1_trig_tan_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "座標平面で、原点を通る直線が $x$ 軸の正の向きとなす角が $60°$ のとき、この直線の**傾き**はいくつでしょう？",
      answer: Math.sqrt(3),
      answerDisplay: "√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "傾き",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は直角三角形の辺ではなく、[関数] のグラフで出会った**傾き**という言葉に戻る。傾きは「右に進んだ分のうち、どれだけ上がるか」——どこかで聞いた比と同じでは？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、場面が、向きを変えた直角三角形から座標平面の直線になったこと。原点から角 $60°$ で進む直線では、$x$ の増分がとなり、$y$ の増分が向かい——その比が傾き。",
        },
        {
          layer: 3,
          text: "図の赤い直角三角形で、右へ $1$ 進む分がとなり、上へ $\\sqrt{3}$ 上がる分が向かい。傾き $= \\dfrac{\\Delta y}{\\Delta x} = \\tan 60° = \\sqrt{3}$。[タンジェント] とかたむき（傾き）は同じ比——数Ⅰ「関数と関数のグラフ」のつまみ言語と、三角比の入口がここで合流する。",
          figure: "<<HGH_algebra1_trig_tan_01_10>>",
        },
      ],
      formulaPreview: "傾き = tan 60° = √3",
      figureMarker: "<<HGS_algebra1_trig_tan_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 測れない長さを、なぜ『歩いた分』と『角』だけで言い当てられる？——同じ角なら三角形の大きさが変わっても比が変わらないとしたら、かたむきは何の情報か？

────────

**比は大きさによらない形の情報——それがタンジェント。**

川幅も山の高さも、ものさしを当てられない。でも**角は遠くから測れる**。同じ角の小さな直角三角形をノートに描けば、辺の比だけは現場の大きな三角形と一致する。小学校の [割合]・中学の相似が、そのまま測量のエンジンになる。

<<TRIG_SIMILAR_MEASURE>>

**Step 1〜2：相似で比を運ぶ**

小さな三角形の高さ÷底辺を、大きな底辺にかける。角が同じなら比は不変——大きさは消えて、**形だけが残る**。

**Step 3〜4：比に名前を付ける**

その比を $\\tan\\theta$ と呼ぶ。$\\tan\\theta$ は「tan × θ」という積ではなく、角だけで決まる1つの数。運用形は

$$\\text{向かいの辺} = （となりの辺）\\times \\tan\\theta$$

$30°$ なら $\\tan 30° = \\dfrac{1}{\\sqrt{3}}$。有名角の値は、次の系列以降で図形からその場で生やせるようになる。

**Step 5〜6・9：向きが変わっても、役割は角から読む**

図が回転していると、「縦＝高さ＝向かい」と目が勝手に決めてしまう。向かい／となりは**角 $\\theta$ から見て**決める。縦に見えてもとなりなら、となりとして $\\tan$ をかける。Step 9 は、見た目だけで辺を決めると必ず外れる——この系列の核でしか解けない1問。

<<TRIG_TAN_REORIENT>>

**Step 7：逆向き——高さから距離**

向かいが分かっているとき、となり $= \\dfrac{\\text{向かい}}{\\tan\\theta}$。測量の「答→問題」の読み。

**Step 8：仰角の場面**

水平距離がとなり、木の高さが向かい。言葉が場面に載るだけで、式は Step 4 と同じ。

**Step 10：傾きとの合流**

座標平面で原点を通る直線が $x$ 軸となす角 $\\theta$ なら、傾き $= \\tan\\theta$。数Ⅰ「関数と関数のグラフ」で読んだつまみが、三角比の入口と同じ比だった——縦の鎖が問題の中で結ばれる。

────────

**もっと深く** — 次に来るもの

次の系列では、ものさしを**斜辺**に据えた比——[サイン] と [コサイン]——が加わる。同じ直角三角形を3通りの比で読む言葉が揃うと、斜辺が既知のときにも辺が読める。その先で有名角を図形から生やし、垂線1本で一般の三角形へ、さらに単位円で鈍角へと定義が広がる（数Ⅱの [一般角]・[単位円] へ続く下側）。

**誤概念**：「$\\tan\\theta$ は tan という文字と $\\theta$ の積」（Step 3）——角の関数（角だけで決まる値）である。「縦に見える辺はいつも向かい」（Step 5・9）——役割は角から読む。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（比で測量・タンジェントの意味・向きの書き直し）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

測れない長さは、同じ角の比（大きさによらない形の情報）と、測れる一辺だけで言い当てられる。その比の名前が [タンジェント] であり、かたむきそのものである。`,
};


/** TR2: サイン・コサインと辺の読み——ものさしを斜辺に据える。 */
export const TR_SINCOS_SERIES: LearnerSeries = {
  id: "algebra1_trig_sincos_01",
  showComparedFigure: true,
  title: "サイン・コサインと辺の読み",
  subtitle:
    "数Ⅰ・A 三角比より — ものさしを斜辺に据えると、縦と横が別々の比で切り出せる。斜辺が未知のとき・$\\tan$ では一度に届かない辺まで $10$ 問。",
  patternId: "TR2",
  unit: "algebra_1",
  revelationLabel:
    "同じ直角三角形を、ものさしを斜辺に据えると $\\sin$ と $\\cos$ の $2$ つの顔で読める——斜辺に直接届くのは $\\sin$・$\\cos$ で、$\\tan$ からは三平方をはさんで $2$ 段になる",
  drivingQuestion:
    "斜辺が分かっているとき、なぜ『縦』と『横』を別々の比で切り出せる？——同じ角の情報を、分母を斜辺に据えた $2$ つの顔で読むとしたら、$\\tan$ との違いは何か？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "「タンジェントと比」では「歩いた分」と角で測れない長さを言い当てた。でも坂道やはしごでは、測れるのは**斜面そのものの長さ**——斜辺です。直角三角形で、斜辺が $8$、$\\theta = 30°$ のとき、$\\theta$ の向かいの辺（のぼった高さ）はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "向かいの辺",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "「タンジェントと比」の [タンジェント] は、**となり**をものさしにした比だった。今度は分かっているのが斜辺——ならば、ものさしを**斜辺**に据えた比が作れないだろうか。斜辺 $1$ につき、向かいはどれだけ？と考えると、$30°$ ではその割合はいくつになりそう？",
        },
        {
          layer: 2,
          text: "その「向かい ÷ 斜辺」の比が [サイン]。斜辺を $1$ にしたときの向かいの割合は、どの有名三角形から読めるか。その割合を、斜辺 $8$ にどう移すか。",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺は、斜辺 $8$ と、$\\theta$ の向かい。向かい $= 8 \\times \\sin 30° = 8 \\times \\dfrac{1}{2} = 4$。「タンジェントと比」と手つきは同じ「比 × ものさしの辺」——変わったのは**どの辺をものさしにするか**だけ。斜辺をものさしにすると、$\\tan$ では一度に出せなかった「斜辺から縦を切り出す」が一発でできる。これが $2$ つ目の顔・[サイン] の仕事。",
          figure: "<<HGH_algebra1_trig_sincos_01_1>>",
        },
      ],
      formulaPreview: "8 × sin 30° = 4",
      figureMarker: "<<HGS_algebra1_trig_sincos_01_1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "図のように、直角三角形で斜辺が $8$、$\\theta = 30°$ のとき、今度は $\\theta$ の**となりの辺**（水平に進んだ分）はいくつでしょう？",
      answer: 4 * Math.sqrt(3),
      answerDisplay: "4√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "となりの辺",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ斜辺・同じ角。変わったのは、切り出したい辺が縦から横になったこと。ものさしは斜辺のまま——今度は「となり ÷ 斜辺」の比が要りそうだね。それは何と呼ばれていた？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、読む比が [サイン] から [コサイン]（となり ÷ 斜辺）になった $1$ 点だけ。$\\cos 30°$ の値を有名な三角形から読むと？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺は、斜辺 $8$ と、$\\theta$ のとなり。となり $= 8 \\times \\cos 30° = 8 \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}$。**同じ斜辺から、縦は $\\sin$ で・横は $\\cos$ で、別々に切り出せる**——斜辺を分母に据えた $2$ つの顔が、これで出そろった。",
          figure: "<<HGH_algebra1_trig_sincos_01_2>>",
        },
      ],
      formulaPreview: "8 × cos 30° = 4√3",
      figureMarker: "<<HGS_algebra1_trig_sincos_01_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "辺の長さから、比そのものへ目を移します。$\\sin 60°$ の正確な値はいくつでしょう？（小数の近似ではなく、根号のままの値で）",
      answer: Math.sqrt(3) / 2,
      answerDisplay: "√3/2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "sin 60°",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題までは「比 × 斜辺」で辺を出した。今度は掛け算の前の**比そのもの**が主役。$60°$ の直角三角形を $1$ つ思い浮かべて——大きさはどうせ比に効かないのだから、いちばん読みやすい大きさで——向かいと斜辺を見比べると？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、角が $60°$ になったことと、求めるものが長さから「角だけで決まる比の値」になったこと。$1$ 辺 $2$ の正三角形を半分にすると、$60°$ の**向かい**になるのはどの辺？ その長さは？",
        },
        {
          layer: 3,
          text: "図は、$1$ 辺 $2$ の正三角形の半分。短い脚は $2$ の半分の $1$、長い脚は三平方で $\\sqrt{2^2-1^2}=\\sqrt{3}$。$60°$ の向かいはこの長い脚 $\\sqrt{3}$、斜辺は $2$（赤い $2$ 辺）。よって $\\sin 60° = \\dfrac{\\sqrt{3}}{2}$。**比は角だけで決まる**——だからこの値は、どんな大きさの $60°$ の三角形でも使い回せる。$1$ 度計算した比が一生モノの部品になる、というのが三角比の経済学。",
          figure: "<<HGH_algebra1_trig_sincos_01_3>>",
        },
      ],
      formulaPreview: "sin 60° = √3/2",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "$\\cos 45°$ の正確な値はいくつでしょう？",
      answer: 1 / Math.sqrt(2),
      answerDisplay: "1/√2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "cos 45°",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。やることは同じ「角だけで決まる比を、読みやすい三角形から読む」。変わったのは角が $45°$ で、読む比が [コサイン] になったこと。$45°$ の直角三角形は、どんな図形を半分にすると現れる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは形——正方形を対角線で半分にした、脚 $1$・$1$ の三角形。斜辺の長さを三平方で出してから、となり ÷ 斜辺を読むと？",
        },
        {
          layer: 3,
          text: "図は、$1$ 辺 $1$ の正方形の半分。脚 $1, 1$・斜辺 $\\sqrt{2}$ で、赤い $2$ 辺がとなりと斜辺なので $\\cos 45° = \\dfrac{1}{\\sqrt{2}}$。$45°$ ではとなり＝向かいだから、実は $\\sin 45°$ も同じ値。**きれいな図形（正方形・正三角形）が、きれいな比の生まれる母体**——値の出どころを図形で持っておけば、忘れても描き直すだけでいい。",
          figure: "<<HGH_algebra1_trig_sincos_01_4>>",
        },
      ],
      formulaPreview: "cos 45° = 1/√2",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "今度は分かっている辺が入れ替わります。直角三角形で、$\\theta = 60°$ の**となりの辺**が $3$ のとき、**斜辺**の長さはいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "斜辺",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題までと比べてみよう。ずっと「斜辺が分かっていて、掛けて切り出す」だった。今度は斜辺のほうが未知——同じ比の式で、分かっている場所と知りたい場所が入れ替わったら、掛け算のままでいける？",
        },
        {
          layer: 2,
          text: "前題は、比の値そのものを読む問題だった。今度は、比を使って辺の長さを出す問題。斜辺からとなりを切り出した step2 とくらべると、分かっている辺と知りたい辺はどうなった？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺は、$\\theta$ のとなり $3$ と斜辺。この $2$ つを結ぶ比は $\\cos$（となり ÷ 斜辺）なので、斜辺について解き直すと、斜辺 $= \\dfrac{\\text{となり}}{\\cos 60°} = \\dfrac{3}{1/2} = 6$。ここでの定番の誤りは、反射的に $3 \\times \\cos 60°$ と**掛けてしまう**こと——それだと斜辺が となり より短くなってしまい、図と矛盾する（斜辺は直角三角形でいちばん長い辺）。**斜辺が未知なら、比で「割って」戻す**。掛けるか割るかは暗記でなく、絵の大小関係が教えてくれる。",
          figure: "<<HGH_algebra1_trig_sincos_01_5>>",
        },
      ],
      formulaPreview: "斜辺 = 3 / cos 60° = 6",
      figureMarker: "<<HGS_algebra1_trig_sincos_01_5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "図のように、直角三角形で $\\theta = 30°$ の**向かいの辺**が $5$ のとき、斜辺の長さはいくつでしょう？",
      answer: 10,
      unit: "",
      unknownLabel: "斜辺",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ「斜辺が未知だから、比で割って戻す」。変わったのは、分かっているのがとなりでなく向かいなこと——なら、割るのに使う比はどちらの顔？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、分かっている辺がとなりから向かいになったことと、角と、長さ。向かいと斜辺、この $2$ つをどちらも含む比は？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺は、$\\theta$ の向かい $5$ と斜辺。この $2$ つを結ぶ比は $\\sin$ なので、斜辺 $= \\dfrac{\\text{向かい}}{\\sin 30°} = \\dfrac{5}{1/2} = 10$。検算：斜辺 $10$ はたしかに向かい $5$ より長い——図と合っている。**縦が分かれば $\\sin$ で、横が分かれば $\\cos$ で、どちらからでも斜辺に戻れる**。$2$ つの顔を持つことの強みが、割り算の側でも効いている。",
          figure: "<<HGH_algebra1_trig_sincos_01_6>>",
        },
      ],
      formulaPreview: "斜辺 = 5 / sin 30° = 10",
      figureMarker: "<<HGS_algebra1_trig_sincos_01_6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "矢印を逆に向けます。鋭角 $\\theta$ について $\\cos\\theta = \\dfrac{1}{2}$ のとき、$\\theta$ は何度でしょう？（$0° < \\theta < 90°$）",
      answer: 60,
      unit: "",
      unknownLabel: "θ（度）",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題までは「角から値へ」の向きで読んできた。今度はその逆——値から角へ戻る。「となりが斜辺の半分」という比の言葉を三角形の絵に翻訳すると、そんな形になる直角三角形を、どこかで見なかった？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが辺の長さでなく角になったこと。分かっているのは比の値。ここまでに使った $\\cos$ の値（$30°$・$45°$・$60°$）の中に、$\\dfrac{1}{2}$ はある？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺のように、となり $1$・斜辺 $2$ の直角三角形をかくと、正三角形のちょうど半分になる。だから $\\theta$ は正三角形の角で、$\\cos 60° = \\dfrac{1}{2}$ なので $\\theta = 60°$。「角 → 値」の対応を**逆から引く**——鋭角の範囲では答えは $1$ つに決まる。この「値から角へ」の読みは、「鈍角への拡張」で鈍角の世界に入ると「候補が $2$ つに増える」というドラマを迎える。",
          figure: "<<HGH_algebra1_trig_sincos_01_7>>",
        },
      ],
      formulaPreview: "cos θ = 1/2 → θ = 60°",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "図の向きを崩します。向きが標準でない（回転して置かれた）直角三角形で、斜辺 $4$、$\\theta = 45°$ のとき、$\\theta$ の向かいの辺はいくつでしょう？",
      answer: 2 * Math.sqrt(2),
      answerDisplay: "2√2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "向かいの辺",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。「タンジェントと比」の step5・9 で、向きの崩れた図をどう読んだか——あのとき効いた方針は、$\\sin$ でもそのまま効く？",
        },
        {
          layer: 2,
          text: "前題は、比の値から角を求めた。今度は、角と斜辺から辺の長さを出す。同じように長さを出した step1 とくらべると、変わったのは、図の向きと、斜辺の長さと、角。見た目の縦横でなく**角 $\\theta$ から見る**と、向かい・となり・斜辺はそれぞれどこ？",
        },
        {
          layer: 3,
          text: "使う比は step1 と同じ $\\sin$。図で、直角と向き合う赤い辺が斜辺 $4$、$\\theta$ と向き合う赤い辺が向かい。向かい $= 4 \\times \\sin 45° = 4 \\times \\dfrac{1}{\\sqrt{2}} = 2\\sqrt{2}$。「タンジェントと比」で身につけた「**辺の役割は角から読む**」は、$\\tan$ 専用の注意ではなく、$3$ つの比すべてに共通の作法——向きがどうであれ、角さえ見つければ $2$ つの顔は正しく働く。",
          figure: "<<HGH_algebra1_trig_sincos_01_8>>",
        },
      ],
      formulaPreview: "4 × sin 45° = 2√2",
      figureMarker: "<<HGS_algebra1_trig_sincos_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "ここで一度、「タンジェントと比」の道具箱だけで挑んでみてほしい問題です。直角三角形で、$\\theta = 30°$ のとなりの辺が $6$ のとき、**斜辺**はいくつでしょう？——$\\tan 30°$ だけで、斜辺まで一度に届くでしょうか？",
      answer: 4 * Math.sqrt(3),
      answerDisplay: "4√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "斜辺",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。「タンジェントと比」の [タンジェント] は「向かいととなり」の比だった——その分数のどこにも、斜辺は入っていない。斜辺に直接届く比を持っているのは、この系列のどちらの顔？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、角と長さ、そして斜辺が「知りたい側」に回ったこと。となりと斜辺、この $2$ つをどちらも含む比は？ 斜辺が未知のとき、step5 ではどうした？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺は、$\\theta$ のとなり $6$ と斜辺。この $2$ つを結ぶのは $\\cos$ なので、斜辺 $= \\dfrac{6}{\\cos 30°} = \\dfrac{6}{\\sqrt{3}/2} = \\dfrac{12}{\\sqrt{3}} = 4\\sqrt{3}$。$\\tan$ から行く道もある。向かい $= 6 \\times \\tan 30° = 2\\sqrt{3}$ を先に出し、三平方の定理で斜辺 $= \\sqrt{6^2 + (2\\sqrt{3})^2} = \\sqrt{48} = 4\\sqrt{3}$。同じ値に着くけれど、$\\tan$ は「向かい ÷ となり」で、**斜辺が分数に出てこないから、三平方をはさんで $2$ 段になる**。$\\cos$ なら $1$ 回で届く。ものさしを斜辺に据えた $\\sin$・$\\cos$ は、$\\tan$ の言い換えではなく、斜辺と直接むすばれた**新しい顔**だった——それがこの系列の答えの核心。",
          figure: "<<HGH_algebra1_trig_sincos_01_9>>",
        },
      ],
      formulaPreview: "斜辺 = 6 / cos 30° = 4√3（tan からは三平方をはさんで2段）",
      figureMarker: "<<HGS_algebra1_trig_sincos_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "仕上げに、$3$ 兄弟の血のつながりを確かめます。$\\theta = 60°$ のとき、$\\dfrac{\\sin\\theta}{\\cos\\theta}$ の値はいくつでしょう？——出てきた値を、「タンジェントと比」で出会った $\\tan 60°$ と見比べてみよう。",
      answer: Math.sqrt(3),
      answerDisplay: "√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "sin/cos の値",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は $2$ つの顔を**重ねて**使う。$\\sin$ は向かい ÷ 斜辺、$\\cos$ はとなり ÷ 斜辺——この $2$ つを割り算したら、分母の斜辺はどうなりそう？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、$1$ つの比でなく比どうしの割り算になったこと。$\\dfrac{\\text{向かい}/\\text{斜辺}}{\\text{となり}/\\text{斜辺}}$——斜辺が約分で消えたあとに残る比は、どこかで見た顔では？",
        },
        {
          layer: 3,
          text: "$\\dfrac{\\sin 60°}{\\cos 60°} = \\dfrac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$。図で見ると、分母にあった斜辺 $2$ が約分で消えて、赤い $2$ 辺の比 $\\dfrac{\\sqrt{3}}{1}$ だけが残っている。そして「タンジェントと比」の $\\tan 60° = \\sqrt{3}$——一致した。偶然ではなく、斜辺が約分で消えて $\\dfrac{\\text{向かい}}{\\text{となり}}$ が残るから、**いつでも** $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$。$3$ つの比は独立な暗記項目ではなく、**同じ三角形を $3$ 通りのものさしで読んだ $3$ つの顔**——この縛りの正体は、「三角比の相互関係」で主役になる。",
          figure: "<<HGH_algebra1_trig_sincos_01_10>>",
        },
      ],
      formulaPreview: "sin60°/cos60° = √3 = tan60°（「タンジェントと比」と合流）",
    },
  ],
  derivation: `**中心の問い** ｜ 斜辺が分かっているとき、なぜ『縦』と『横』を別々の比で切り出せる？——同じ角の情報を、分母を斜辺に据えた $2$ つの顔で読むとしたら、$\\tan$ との違いは何か？

────────

**同じ形を、どの辺をものさしにするかで $3$ 通りに読む。**

「タンジェントと比」の [タンジェント] は、**となり**をものさしにした比でした——「歩いた分」が測れる測量の場面にぴったりの顔。でも世の中には、坂道・はしご・ロープのように、**測れるのが斜辺**という場面がいくらでもあります。そこで、ものさし（分母）を斜辺に据え替えた比を $2$ つ用意する：

<<UNIT_TRIANGLE>>

$$\\sin\\theta = \\dfrac{\\text{向かい}}{\\text{斜辺}}, \\qquad \\cos\\theta = \\dfrac{\\text{となり}}{\\text{斜辺}}$$

**ここが胚細胞**：$3$ つの比は $3$ つの別々の公式ではありません。**同じ直角三角形を、どの辺をものさしにするかで読み替えた $3$ つの顔**です。角が同じなら比は大きさによらない（系列1の核）——その不変の比を、場面に合わせて「分母をどれにするか」で選ぶ。だから道具の選択は暗記でなく、「**いま何が測れていて、何が知りたいか**」から決まる。

**Step 1〜2：斜辺から、縦と横を別々に切り出す**

斜辺 $8$・$30°$ から、縦は $8\\sin 30° = 4$、横は $8\\cos 30° = 4\\sqrt{3}$。掛け算の形（比 × ものさしの辺）は「タンジェントと比」とまったく同じ——変わったのはものさしだけ。

**Step 3〜4：比そのものを、きれいな図形から生やす**

$\\sin 60° = \\dfrac{\\sqrt{3}}{2}$ は正三角形の半分（斜辺 $2$・脚 $1$・$\\sqrt{3}$）から、$\\cos 45° = \\dfrac{1}{\\sqrt{2}}$ は正方形の半分（脚 $1, 1$・斜辺 $\\sqrt{2}$）から。値の出どころを図形で持っておけば、忘れても描き直すだけで再現できる——有名角のフルセットは次の「1つから残りと有名角」で。

**Step 5〜6：斜辺が未知なら、割って戻す（質的変化）**

ずっと「斜辺 × 比」で切り出してきたのに、今度は斜辺のほうが未知。$\\cos\\theta = \\dfrac{\\text{となり}}{\\text{斜辺}}$ の約束のまま解き直すと、斜辺 $= \\dfrac{\\text{となり}}{\\cos\\theta}$——**割り算に回る**。定番の誤りは反射的に掛けてしまうこと。でも掛けると斜辺が となり より短くなって、絵と矛盾する（斜辺はいちばん長い辺）。**掛けるか割るかは、暗記でなく絵の大小関係が教えてくれる**。

**Step 7：値から角へ（逆読み）**

$\\cos\\theta = \\dfrac{1}{2}$ から $\\theta = 60°$。鋭角の範囲では答えは $1$ つ——「鈍角への拡張」で鈍角に世界が広がると、この逆読みに「候補が $2$ つ」のドラマが加わります。

**Step 8：向きが崩れても、役割は角から読む**

「タンジェントと比」で身につけた作法は $\\tan$ 専用ではありません。回転した図でも、角 $\\theta$ から向かい・となり・斜辺を割り当て直せば、$2$ つの顔は正しく働く。

**Step 9：$\\tan$ では一度に届かない問い（この系列の山場）**

となり $6$・$30°$ から斜辺——$\\tan$ は「向かい ÷ となり」で、**分数のどこにも斜辺が登場しない**。だから $\\tan$ で行くなら、まず向かいを出し、三平方の定理をはさんで $2$ 段。$\\cos$ なら $1$ 回で届きます。$\\sin$・$\\cos$ は $\\tan$ の言い換えではなく、斜辺と直接むすばれた**新しい顔**——ものさしを増やすと、まっすぐ行ける道が増える。

**Step 10：$3$ 兄弟の血のつながり（合流）**

$$\\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{\\text{向かい}/\\text{斜辺}}{\\text{となり}/\\text{斜辺}} = \\dfrac{\\text{向かい}}{\\text{となり}} = \\tan\\theta$$

斜辺が約分で消える——だから**いつでも** $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$。$60°$ で確かめると $\\dfrac{\\sqrt{3}/2}{1/2} = \\sqrt{3} = \\tan 60°$、「タンジェントと比」の値と一致（同じ事実への $2$ つ目の道）。$3$ つの比を縛るこの関係の全貌は、「三角比の相互関係」で主役になります。

────────

**もっと深く** — ものさしの選択という考え方

「$\\sin$・$\\cos$・$\\tan$、$3$ つも覚えられない」という声のいちばんの処方箋は、**覚える対象を「$3$ つの公式」から「$1$ つの原理 ＋ ものさしの選択」に組み替える**ことです。原理は「タンジェントと比」の $1$ つだけ——同じ角なら比は大きさによらない。あとは分母をどの辺にするか：となりなら $\\tan$、斜辺なら $\\sin$（縦）と $\\cos$（横）。忘れたら、直角三角形を $1$ つ描いて「何が測れていて、何が知りたいか」から分数を組み立て直せばいい。

そして、この「ものさしを斜辺に」には続きがあります。「鈍角への拡張」で**斜辺を $1$ に固定**すると、$\\sin$ と $\\cos$ は割り算する必要すらなくなって、点の座標そのものになる——単位円の入口は、実はこの系列の分母にもう埋まっています。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（サイン・コサインの導入・辺の読み方）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「なぜ縦と横を別々の比で切り出せる？」——分母を斜辺に据えた比が $2$ つ（縦を切る $\\sin$・横を切る $\\cos$）用意されているから。$\\tan$ との違いは公式の形ではなく**ものさしの選択**であり、斜辺に直接届くのは $\\sin$・$\\cos$（$\\tan$ からは、三平方をはさんで $2$ 段で届く）。$3$ つの比は同じ三角形の $3$ つの顔——割り算 $1$ つ（$\\sin/\\cos = \\tan$）でつながり合っている。`,
};

/** TR3: 1つから残り＋有名角——1つの比と三平方で三角形が決まる。 */
export const TR_SPECIAL_SERIES: LearnerSeries = {
  id: "algebra1_trig_special_01",
  showComparedFigure: true,
  title: "1つから残りと有名角",
  subtitle:
    "数Ⅰ・A 三角比より — $1$ つの比と [三平方の定理] で残りの比が全部決まる。$30°$・$45°$・$60°$ の値を図形からその場で生やすまで $10$ 問。",
  patternId: "TR3",
  unit: "algebra_1",
  revelationLabel:
    "$1$ つの比＋三平方で直角三角形の形は決まり、残りの比もすべて決まる——有名角の値は暗記でなく、正方形と正三角形からその場で生える",
  drivingQuestion:
    "三角比が $1$ つ分かれば、なぜ残りまで決まる？——そして $30°$・$45°$・$60°$ のきれいな値は、暗記でなく、どの図形からその場で生やせるか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "角度計がなくても、比が $1$ つ分かっているとします。鋭角 $\\theta$ について $\\sin\\theta = \\dfrac{3}{5}$——このたった $1$ つの手がかりから、$\\cos\\theta$ はいくつと決まるでしょう？（正の値）",
      answer: 4 / 5,
      answerDisplay: "4/5",
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "$\\sin\\theta = \\dfrac{3}{5}$ を絵に翻訳してみよう——向かい $3$・斜辺 $5$ の直角三角形が描ける（比だから、この大きさで代表させてよい）。描いてみると、まだ長さの分かっていない辺は $1$ 本だけ。その辺を決める定理を、中学で使わなかった？",
        },
        {
          layer: 2,
          text: "$3$ 辺のうち、まだ長さの分からない $1$ 辺は、$\\theta$ から見てどの辺？ その長さが分かると、$\\cos\\theta$ を読むのに要る $2$ 辺はそろう？",
        },
        {
          layer: 3,
          text: "図は、向かい $3$・斜辺 $5$ の直角三角形。となり $= \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$ が [三平方の定理] で決まる。赤い $2$ 辺を読んで $\\cos\\theta = \\dfrac{4}{5}$。**比が $1$ つ決まると、三平方が残りの辺を埋めて、三角形の形が完全に決まる**——形が決まれば、残りの比も自動的に決まる。$1$ つの手がかりから全部へ、これがこの系列の背骨。",
          figure: "<<HGH_algebra1_trig_special_01_1>>",
        },
      ],
      formulaPreview: "sin=3/5 → 隣=√(25-9)=4 → cos=4/5",
      figureMarker: "<<HGS_algebra1_trig_special_01_1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "鋭角 $\\theta$ について $\\sin\\theta = \\dfrac{3}{5}$ のとき、$\\tan\\theta$ はいくつでしょう？",
      answer: 3 / 4,
      answerDisplay: "3/4",
      unit: "",
      unknownLabel: "tan θ",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。三角形は前題で完成している（$3$・$4$・$5$）。変わったのは、読みたい比が $\\cos$ から $\\tan$ になっただけ——新しい計算は要る？ それとも読むだけ？",
        },
        {
          layer: 2,
          text: "前題と変わったのは読む分数だけ。$\\tan$ は 向かい ÷ となり——前題で埋めた $3$ 辺のうち、どれとどれ？",
        },
        {
          layer: 3,
          text: "図は前題と同じ $3$・$4$・$5$ の三角形。赤い $2$ 辺を読んで $\\tan\\theta = \\dfrac{\\text{向かい}}{\\text{となり}} = \\dfrac{3}{4}$。三平方は $1$ 回で十分——**三角形の形が一度決まれば、あとはどの比も「読むだけ」**。$1$ つ分かれば残り全部、の「全部」がこれで見えた。",
          figure: "<<HGH_algebra1_trig_special_01_2>>",
        },
      ],
      formulaPreview: "3-4-5 の三角形を読むだけ → tan = 3/4",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "出発点を変えます。$\\tan\\theta = 2$ のとき、$\\sin\\theta$ はいくつでしょう？（鋭角・正の値）",
      answer: 2 / Math.sqrt(5),
      answerDisplay: "2/√5",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "sin θ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。手がかりが $\\sin$ でなく $\\tan$ に変わった。$\\tan\\theta = 2 = \\dfrac{2}{1}$ を絵に翻訳すると、今度はどの $2$ 辺が先に決まる？ 三平方で埋めるのはどの辺？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、手がかりの比と、読みたい比。前題の $\\sin$ は、斜辺をふくむ比だった。今度の $\\tan$ は、$\\theta$ から見てどの $2$ 辺の比？ 残るのはどの辺？",
        },
        {
          layer: 3,
          text: "図は、向かい $2$・となり $1$ の直角三角形。斜辺 $= \\sqrt{2^2 + 1^2} = \\sqrt{5}$。赤い $2$ 辺を読んで $\\sin\\theta = \\dfrac{2}{\\sqrt{5}}$。出発点がどの比でも、道は同じ「**絵に翻訳 $\\rightarrow$ 三平方で埋める $\\rightarrow$ 読みたい比を読む**」——手がかりの種類は問わない。きれいに開かない $\\sqrt{5}$ も、堂々と根号のまま。",
          figure: "<<HGH_algebra1_trig_special_01_3>>",
        },
      ],
      formulaPreview: "tan=2 → 斜辺=√5 → sin=2/√5",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "今度は、比の手がかりすら要らない角の話です。$\\sin 45°$ の正確な値はいくつでしょう？（正方形の対角線から導いてみよう）",
      answer: 1 / Math.sqrt(2),
      answerDisplay: "1/√2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "sin 45°",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。道は同じ「絵に翻訳して、三平方で埋めて、読む」。変わったのは、比の手がかりの代わりに**角そのもの**が特別なこと。$45°$ の直角三角形を生む図形——正方形を対角線で切ると、切り口の角は何度？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、出発点が「図形」になったこと。$1$ 辺 $1$ の正方形を対角線で半分にすると、脚 $1$・$1$ の直角二等辺三角形。斜辺を三平方で埋めると？",
        },
        {
          layer: 3,
          text: "図のように、$1$ 辺 $1$ の正方形を対角線で切ると、斜辺 $= \\sqrt{1^2 + 1^2} = \\sqrt{2}$。赤い $2$ 辺を読んで $\\sin 45° = \\dfrac{1}{\\sqrt{2}}$。$45°$ の値は表で覚えるものではなく、**正方形を半分に切れば、その場で生えてくる**——手がかりが比から図形に変わっただけで、道はずっと同じ。",
          figure: "<<HGH_algebra1_trig_special_01_4>>",
        },
      ],
      formulaPreview: "正方形の半分 → 1,1,√2 → sin 45° = 1/√2",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$45°$ は正方形から生えた。では $30°$ と $60°$ は、どの図形から生える？——正三角形を半分に切って、$\\sin 30°$ の正確な値を求めましょう。",
      answer: 0.5,
      answerDisplay: "1/2",
      unit: "",
      unknownLabel: "sin 30°",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ「図形から生やす」。変わったのは母体の図形——$1$ 辺 $2$ の正三角形を、頂点から真下に切って半分にすると、切り口にできる直角三角形の $3$ つの角は何度になる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、半分にする図形が正三角形になったこと。半分にした直角三角形の $3$ 辺は、元の正三角形のどの長さか。$30°$ の向かいはどちらの脚か。",
        },
        {
          layer: 3,
          text: "図の切り口の三角形は $30°$-$60°$-$90°$、辺は $1$・$\\sqrt{3}$・$2$。$30°$ の向かいは、底辺 $2$ を半分にした短い脚 $1$ なので $\\sin 30° = \\dfrac{1}{2}$。これで $45°$ は正方形から、$30°$・$60°$ は正三角形から——**[有名角] のきれいな値は、ぜんぶ $2$ つの図形の半分から生える**。暗記が消えて、図形が残る。ここがこの系列の質的な転換点。",
          figure: "<<HGH_algebra1_trig_special_01_5>>",
        },
      ],
      formulaPreview: "正三角形の半分 → 1,√3,2 → sin 30° = 1/2",
      figureMarker: "<<HGS_algebra1_trig_special_01_5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "正三角形を頂点から半分に切ってできる直角三角形で、$\\cos 30°$ の正確な値はいくつでしょう？",
      answer: Math.sqrt(3) / 2,
      answerDisplay: "√3/2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "cos 30°",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。三角形は前題で切り出したまま、辺の長さもそのまま使い回せる。変わったのは読む比が $\\cos$ になっただけ——$30°$ から見た**となり**は、どちらの脚？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、分子に来る辺だけ。前題で使った短い脚は、$30°$ の向かいだった。では、もう $1$ 本の脚は、$30°$ から見て何にあたる？ その長さは？",
        },
        {
          layer: 3,
          text: "図の $30°$ から見ると、となりは縦の長い脚 $\\sqrt{3}$、斜辺は $2$（赤い $2$ 辺）。$\\cos 30° = \\dfrac{\\sqrt{3}}{2}$。同じ三角形から $\\sin 60° = \\dfrac{\\sqrt{3}}{2}$・$\\cos 60° = \\dfrac{1}{2}$ も読める——$30°$ と $60°$ は同じ三角形を反対の角から見ただけ。**切るのは $1$ 回、生える値は $4$ つ**（$\\tan$ まで入れれば $6$ つ）。図形 $1$ つの威力。",
          figure: "<<HGH_algebra1_trig_special_01_6>>",
        },
      ],
      formulaPreview: "同じ 1,√3,2 を読む → cos 30° = √3/2",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "矢印を逆に向けます。$\\tan\\theta = \\sqrt{3}$ のとき、鋭角 $\\theta$ は何度でしょう？",
      answer: 60,
      unit: "",
      unknownLabel: "θ（度）",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題までは「角から値へ」生やしてきた。今度はその逆——値から角を言い当てる。「向かいがとなりの何倍か」という今回の $\\tan$ の値——前題で切り出した三角形の中に、同じ倍率の辺の組はなかった？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、矢印の向きと、読む比（$\\cos$ から $\\tan$ へ）。前題の三角形で、向かいがとなりの $\\sqrt{3}$ 倍になるのは、どの角から見たとき？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺が、向かい $\\sqrt{3}$・となり $1$ に見えるのは、右下の $60°$ の角から。$\\tan 60° = \\dfrac{\\sqrt{3}}{1} = \\sqrt{3}$ なので $\\theta = 60°$。値から角への逆引きも、表でなく**図形を思い出して照合する**——生やした値は、逆からも辿れる。",
          figure: "<<HGH_algebra1_trig_special_01_7>>",
        },
      ],
      formulaPreview: "tan θ = √3 → 1,√3,2 の 60° 側 → θ = 60°",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "生やした値を、外の世界で使ってみます。三角形 $ABC$ で $AB = 6$、$\\angle A = 60°$。頂点 $B$ から辺 $AC$ 上に垂線を下ろし、その足を $H$ とします。$AH$ の長さはいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "AH",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。これまでは直角三角形そのものの中で比を読んだ。今度は**一般の三角形**の中に、垂線がふと直角三角形を作る——直角三角形 $ABH$ に注目すると、$AH$ は角 $A$ から見てどの辺？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、比を「読む」場面が一般三角形に広がったこと。$AH$ は角 $A$ から見てどの辺か。斜辺 $AB$ とつなぐ比はどれか。",
        },
        {
          layer: 3,
          text: "図の色を付けた直角三角形 $ABH$ で、赤い $2$ 辺は、角 $A$ の斜辺 $AB = 6$ と、となり $AH$。$AH = 6 \\times \\cos 60° = 6 \\times \\dfrac{1}{2} = 3$。正三角形の半分から生やした値が、**外の一般三角形の計算でそのまま使える部品になった**——垂線 $1$ 本で一般三角形を直角三角形に橋渡しするこの手つきは、次の「垂線で面積と余弦定理」で面積・余弦定理の主役になる。",
          figure: "<<HGH_algebra1_trig_special_01_8>>",
        },
      ],
      formulaPreview: "AH = 6 × cos 60° = 3",
      figureMarker: "<<HGS_algebra1_trig_special_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "系列の出発点（step1）へ戻ります。$\\sin\\theta = \\dfrac{5}{13}$ のとき、$\\cos\\theta$ はいくつでしょう？（鋭角）——有名角の値を思い出そうとしても、表のどこにも $\\dfrac{5}{13}$ は載っていません。",
      answer: 12 / 13,
      answerDisplay: "12/13",
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題までは特別な図形（正方形・正三角形）から値を**生やす**話だった。この $\\dfrac{5}{13}$ は、そのどちらの図形からも出てこない——では、この問いを解く道具は、この系列のどこに残っている？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、角の度数が与えられず、比だけが手がかりになったこと。この系列のいちばん最初（step1）とくらべると、変わったのは何で、変わらないのは何？",
        },
        {
          layer: 3,
          text: "図は、向かい $5$・斜辺 $13$ の直角三角形。となり $= \\sqrt{13^2 - 5^2} = 12$。赤い $2$ 辺を読んで $\\cos\\theta = \\dfrac{12}{13}$。**有名角のきれいな値は、特別な図形（正方形・正三角形）から生まれたもの**。表に無い比が出てきたら、有名角の暗記には頼れない——そのときは**三平方に戻ればいい**。この系列がぐるりと step1 の原理に帰ってきた。",
          figure: "<<HGH_algebra1_trig_special_01_9>>",
        },
      ],
      formulaPreview: "sin=5/13 → 隣=√(169-25)=12 → cos=12/13",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "最後は視点を変えます。直角三角形の $3$ 辺が $8$・$15$・$17$ とすでに全部分かっているとき、$2$ つの鋭角のうち、向かいの辺が $8$ のほうの角の $\\sin$ はいくつでしょう？",
      answer: 8 / 17,
      answerDisplay: "8/17",
      unit: "",
      unknownLabel: "sin",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題までは、比を先にもらって三平方で残りを埋める順だった。今度は $3$ 辺が最初から全部そろっている——これは中学で出会った、ある有名な数の組では？",
        },
        {
          layer: 2,
          text: "前題までと変わったのは、三平方を**使う**手前で終わっていること。$3$ 辺がもうそろっているなら、あとは向かい・斜辺を選んで比を**読むだけ**。",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 辺は、$\\theta$ の向かい $8$ と斜辺 $17$。よって $\\sin\\theta = \\dfrac{8}{17}$。中学で「$8^2+15^2=17^2$」という数の関係として出会った $8$-$15$-$17$ が、ここでは**三角比の入口を持つ $1$ つの直角三角形**として姿を現した——[三平方の定理] の数の世界と、この系列の図形の世界が、同じ三角形の上で合流する。",
          figure: "<<HGH_algebra1_trig_special_01_10>>",
        },
      ],
      formulaPreview: "8-15-17 → sin = 8/17（三平方との合流）",
      figureMarker: "<<HGS_algebra1_trig_special_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 三角比が $1$ つ分かれば、なぜ残りまで決まる？——そして $30°$・$45°$・$60°$ のきれいな値は、暗記でなく、どの図形からその場で生やせるか？

────────

**$1$ つの比＋三平方で、直角三角形の形は決まる。**

直角三角形は、$2$ 辺の長さの比が $1$ つ決まった時点で、形（つまり内角）がただ $1$ つに決まります。だから比が $1$ つ分かれば——たとえば $\\sin\\theta = \\dfrac{3}{5}$——絵に翻訳して三平方でもう $1$ 辺を埋めれば、三角形の形は完全に確定し、残りの比はすべて**読むだけ**で手に入ります：

<<RIGHT_TRIANGLE_ANATOMY>>

**ここが胚細胞**：三角比を求める作業は、実は $2$ つの別の仕事に分かれています。①三平方で三角形の形を**確定させる**（$1$ 回だけ）、②確定した三角形から欲しい比を**読む**（何度でも）。多くの人は毎回三平方から計算し直しますが、**形が決まればあとは読むだけ**——step2 で $\\tan$ を求めるときに新しい計算が要らなかったのが、その証拠です。

**Step 1〜3：手がかりの種類を変えても、道は同じ**

$\\sin$ から出発しても（Step 1〜2）、$\\tan$ から出発しても（Step 3）、道はいつも「絵に翻訳 → 三平方で埋める → 読みたい比を読む」。出発点がどの比かは道の形を変えません。

**Step 4〜7：暗記でなく、$2$ つの図形から生やす（質的変化）**

$30°$・$45°$・$60°$ では、比の手がかりすら要りません。図形を半分に切って、三平方で残りの $1$ 辺を埋めるだけです。正方形を対角線で半分にすると $45°$（脚 $1,1$・斜辺 $\\sqrt{2}$）、正三角形を頂点から半分にすると $30°$・$60°$（辺 $1,\\sqrt{3},2$）——**切るのは $2$ 回、生える値は $\\sin$・$\\cos$・$\\tan$ ぶん全部**。忘れたら、正方形と正三角形を描いて切り直せばいい。Step 7 の逆読み（値 $\\rightarrow$ 角）も、表でなく同じ絵を思い出して照合します。

<<TRIG_EQUILATERAL_HALF>>

**Step 8：生やした値を、外の世界で使う**

一般の三角形に垂線を $1$ 本下ろすと、その中に直角三角形が現れ、有名角の値がそのまま部品として使えます（$AH = AB\\cos 60°$）。この「垂線で一般三角形を直角三角形に橋渡しする」手つきは、次の「垂線で面積と余弦定理」で面積・余弦定理の主役になります。

**Step 9：表に無い比では、暗記に頼る道が無い（この系列の核）**

$\\sin\\theta = \\dfrac{5}{13}$ は、正方形にも正三角形にも現れない比。有名角の表を探しても見つからない——**暗記に頼る道が最初から無い**。頼れるのは step1 の原理だけ：三平方で残りの辺を埋める。系列がぐるりと出発点に帰ってきます。

**Step 10：中学の三平方との合流**

$8$-$15$-$17$ は中学で「$8^2+15^2=17^2$」という**数の関係**として出会った組。ここでは同じ三角形が「**三角比の入口を持つ図形**」として姿を現す——数の世界と図形の世界が、$1$ つの三角形の上で合流します。

────────

**もっと深く** — 「$1$ つ決まれば全部決まる」の正体

直角三角形の自由度は、実は角 $1$ つぶんしかありません（直角は固定、あとは相似で大きさが消える）。だから三角比を $1$ つ知ることは、その自由度を使い切ること——残りは全部、三平方という $1$ 本の橋を渡るだけで手に入ります。この「$1$ つの手がかりが自由度を使い切り、残りを縛る」という構造は、この先ずっと形を変えて現れます：この単元の「三角比の相互関係」（$\\sin^2\\theta+\\cos^2\\theta=1$ が $3$ つの値を縛る）は、この系列の三平方をそのまま式に書いただけのものです。

そして有名角についても、覚えるべきは「表」ではなく「**正方形と正三角形、$2$ つの切り方**」。この $2$ つの絵さえ持ち歩けば、$\\sin$・$\\cos$・$\\tan$ の有名角は、テストの本番でもその場で全部生やせます。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（$1$ つの比から残りを求める・有名角の導出）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「$1$ つ分かれば、なぜ残りまで決まる？」——直角三角形は比が $1$ つ決まれば三平方で形が完全に確定し、残りの比はすべて読むだけになるから。$30°$・$45°$・$60°$ のきれいな値も丸暗記するものではなく、正方形と正三角形という **$2$ つの図形からその場で生える**もの——忘れても、描き直せば $1$ 分で戻ってくる。`,
};

/** TR4: 垂線で面積・余弦（鋭角）——一般三角形は垂線で直角三角形に帰着する。 */
export const TR_AREA_COSINE_SERIES: LearnerSeries = {
  id: "algebra1_trig_area_cosine_01",
  showComparedFigure: true,
  title: "垂線で面積と余弦定理",
  subtitle:
    "数Ⅰ・A 三角比より — 垂線 $1$ 本で一般三角形を直角三角形に帰着させ、面積と対辺の公式まで $10$ 問。",
  patternId: "TR4",
  unit: "algebra_1",
  revelationLabel:
    "一般三角形は垂線 $1$ 本で直角三角形に帰着する——$\\sin$ は高さのブースター、$\\cos$ は三平方の補正項",
  drivingQuestion:
    "直角でない三角形で、高さが書かれていなくても、なぜ面積や残りの辺が出せる？——垂線 $1$ 本で直角三角形に帰着したとき、$\\sin$ と $\\cos$ は何のブースターになるか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "直角でない三角形で $2$ 辺が $4$ と $6$、その挟む角が $30°$ とします。「底辺 × 高さ ÷ $2$」を使いたいのに、高さがどこにも書いていない——この三角形の面積はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "「サイン・コサインと辺の読み」から「1つから残りと有名角」までで身につけた道具を思い出そう。高さが分かれば「底辺 × 高さ ÷ $2$」が使える。その高さは、図のどこに引ける？ 引いてみると、中にどんな三角形ができる？",
        },
        {
          layer: 2,
          text: "高さを引いてできた直角三角形で、高さは $30°$ から見てどの辺か。その長さは、面積の公式のどこに入るか。",
        },
        {
          layer: 3,
          text: "高さは、頂点から底辺へ下ろした**垂線**。図の垂線は、辺 $4$ を斜辺とする直角三角形（赤い $2$ 辺と $30°$）をつくる。高さは $30°$ の向かいの辺だから、高さ $= 4\\sin 30° = 2$。$S = \\dfrac{1}{2} \\times 6 \\times 2 = 6$。**垂線 $1$ 本で、書かれていなかった高さが見つかり、「底辺 × 高さ ÷ $2$」が使えるようになった**——高さの部分に $\\sin$ が入っただけ。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_1>>",
        },
      ],
      formulaPreview: "高さ = 4×sin30° = 2 → S = (1/2)×6×2 = 6",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "同じ考え方で、$2$ 辺が $5$ と $8$、挟む角 $60°$ の三角形の面積はいくつでしょう？",
      answer: 17.32050807568877,
      answerDisplay: "10√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。垂線を下ろして帰着させる手つきは同じ。変わったのは辺の長さと角だけ。",
        },
        {
          layer: 2,
          text: "前題と変わったのは、$2$ 辺の長さと角。今度の高さは、どの辺を斜辺とする直角三角形から読める？ その辺の何倍になる？",
        },
        {
          layer: 3,
          text: "図の赤い垂線が高さで、$5\\sin 60°$。底辺は $8$ だから、$S = \\dfrac{1}{2} \\times 5 \\times 8 \\times \\sin 60° = 20 \\times \\dfrac{\\sqrt{3}}{2} = 10\\sqrt{3}$。式の中の $5 \\times \\sin 60°$ が、図の高さそのもの。垂線を毎回描かなくても、**$S = \\dfrac{1}{2} \\times (\\text{辺}) \\times (\\text{辺}) \\times \\sin(\\text{挟む角})$** という形を、一発公式として使い回せる。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_2>>",
        },
      ],
      formulaPreview: "S = 20 × sin60° = 10√3",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_2>>",
      figureFolded: true,
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "面積の次は、対辺そのものを狙います。$2$ 辺 $b = 4$、$a = 7$、挟む角 $\\theta = 60°$ の三角形で、垂線の足が底辺 $a$ を $2$ つに切り分けます。角 $\\theta$ 側の片の長さはいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "片の長さ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ垂線の直角三角形。読みたいのは高さでなく、底辺に沿った**もう $1$ 本の脚**——高さのときと同じ比で読める？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが、面積から底辺の一部の長さになったこと。$60°$ から見て、この片はどの辺にあたる？",
        },
        {
          layer: 3,
          text: "図の底辺の赤い片は、斜辺 $4$ の直角三角形で $60°$ のとなりの辺だから、斜辺に [コサイン] をかける。$b\\cos\\theta = 4 \\times \\cos 60° = 4 \\times \\dfrac{1}{2} = 2$。この長さは、次の step で対辺 $c$ を三平方で組み立てるための**部品**——垂線が高さ（$\\sin$）だけでなく、底辺の切れ端（$\\cos$）も同時に教えてくれる。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_3>>",
        },
      ],
      formulaPreview: "4 × cos60° = 2",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_3>>",
      figureFolded: true,
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "部品がそろいました。今度は $2$ 辺 $a = 3$、$b = 4$、挟む角 $60°$ の三角形で、対辺 $c$ の長さはいくつでしょう？（垂線の直角三角形で三平方を使おう）",
      answer: 3.605551275463989,
      answerDisplay: "√13",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "対辺 c",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では、垂線の左の直角三角形を見た。対辺 $c$ は、垂線の反対側にある。前題で出した「底辺の切れ端」は、そこでも役に立つだろうか？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが、片の長さから対辺 $c$ になったことと、$a$ の長さ。$c$ を斜辺とする直角三角形の、あと $2$ 辺はどこ？ 前題の片は、そのどちらに関係する？",
        },
        {
          layer: 3,
          text: "図の赤い直角三角形を見る。縦は高さ $= b\\sin\\theta = 4\\sin 60° = 2\\sqrt{3}$。横は、底辺全体 $a=3$ から切れ端 $b\\cos\\theta = 4\\cos 60° = 2$ をひいて $a - b\\cos\\theta = 3 - 2 = 1$。斜辺が対辺 $c$ だから、三平方より $c^2 = (2\\sqrt{3})^2 + 1^2 = 12 + 1 = 13$、$c = \\sqrt{13}$。**この三平方を文字のまま展開すると、$c^2 = a^2+b^2-2ab\\cos\\theta$ という $1$ 本の公式（[余弦定理]）に固まる**——次の step からはこの完成形を使う。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_4>>",
        },
      ],
      formulaPreview: "高さ=2√3・遠い側=1 → c²=12+1=13 → c=√13",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_4>>",
      figureFolded: true,
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "垂線を毎回描かず、完成した公式 $c^2 = a^2+b^2-2ab\\cos\\theta$ を直接使います。$a = 5$、$b = 5$、$\\theta = 60°$ のとき $c$ はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "c",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題は垂線を描いて手作りで組み立てた。今度はその結果である**公式そのもの**を一発で使う——直角のときの三平方の形と比べて、この式には何が付け加わっている？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、部品を $2$ 段階で出すのでなく、$-2ab\\cos\\theta$ の項ごと一気に使うこと。$a=b=5$・$\\theta=60°$ を代入するだけ。",
        },
        {
          layer: 3,
          text: "図の青い $2$ 辺 $a$・$b$ が $60°$ をはさみ、その向かいの赤い辺が $c$。$c^2 = 25+25-2\\times5\\times5\\times\\cos 60° = 50-25 = 25$、$c=5$（正三角形になる）。点線は、はさむ角が $90°$ のときの三角形で、そのときの $c^2$ は $25+25=50$。$60°$ まで閉じた分だけ、$c^2$ は $25$ 小さい。**直角の三平方 $c^2=a^2+b^2$ に、$90°$ からのずれを補正する項 $-2ab\\cos\\theta$ が付いた形**——これが手作りの垂線から生まれた完成品。ここが「垂線の手作業」から「公式の運用」への質的な転換点。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_5>>",
        },
      ],
      formulaPreview: "c² = 50 − 2·5·5·cos60° = 25 → c=5",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "図のように、$2$ 辺が $a = 3$、$b = 5$、挟む角が $\\theta = 60°$ の三角形があります。公式 $c^2 = a^2+b^2-2ab\\cos\\theta$ を使うと、対辺 $c$ はいくつでしょう？",
      answer: 4.358898943540674,
      answerDisplay: "√19",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "c",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。使う式は同じ余弦定理。変わったのは辺の長さだけ。",
        },
        {
          layer: 2,
          text: "前題と変わったのは数値だけ——同じ形に代入するだけでよい。",
        },
        {
          layer: 3,
          text: "図の青い $2$ 辺 $3$・$5$ と、はさむ角 $60°$ を公式に入れると、向かいの赤い辺 $c$ が出る。$c^2 = 9+25-2\\times3\\times5\\times\\dfrac{1}{2} = 34-15 = 19$、$c = \\sqrt{19}$。公式が身についたかは、この「同」の繰り返しで確かめられる。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_6>>",
        },
      ],
      formulaPreview: "c² = 34−15 = 19 → c=√19",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "矢印を逆に向けます。三角形の $3$ 辺が $3$、$5$、$\\sqrt{19}$ とすでに全部分かっているとき、辺 $3$ と $5$ の挟む角の $\\cos$ はいくつでしょう？",
      answer: 0.5,
      answerDisplay: "1/2",
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題までは角から辺へ進んだ。今度はその逆——$3$ 辺から角の $\\cos$ を割り出す。前題までの式を、$\\cos\\theta$ について解き直すとどうなる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは向きだけ。余弦定理を、$\\cos\\theta$ について読むとどの辺が分子に残るか。",
        },
        {
          layer: 3,
          text: "図の矢印は、前題と逆に、赤い辺 $\\sqrt{19}$ から $\\theta$ へ向かう。$\\theta$ をはさむのは青い $3$ と $5$、向かいの辺は $\\sqrt{19}$ だから、$\\cos\\theta = \\dfrac{3^2+5^2-19}{2\\times3\\times5} = \\dfrac{15}{30} = \\dfrac{1}{2}$。同じ式を「辺 → 角」の向きに使うだけで、分度器なしに角の情報が取れる——**$3$ 辺さえ測れれば、角は計算で分かる**。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_7>>",
        },
      ],
      formulaPreview: "cos θ = (9+25−19)/30 = 1/2",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "面積と余弦、$2$ つの道具がそろいました。どちらを使うかを選ぶ場面です。$2$ 辺 $7$、$4$、挟む角 $30°$ の三角形の面積はいくつでしょう？（対辺を経由する必要は、本当にあるだろうか？）",
      answer: 7,
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は面積が主役——遠回りして対辺 $c$ を余弦定理で出してから面積公式に進む道と、いきなり面積公式に入れる道、どちらが近道？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが角から面積になったこと。面積の公式に入れるものは何と何？ それは、もうそろっている？",
        },
        {
          layer: 3,
          text: "図の赤い垂線が高さで、$4\\sin 30° = 2$。底辺は $7$ だから、$S = \\dfrac{1}{2} \\times 7 \\times 4 \\times \\sin 30° = 14 \\times \\dfrac{1}{2} = 7$。面積の公式に要るのは $2$ 辺と挟む角で、どちらも最初からそろっていた。右の対辺には、一度も触れていない。対辺を経由しなくても面積は閉じる——**道具は多いほど強いのではなく、いま要る道具だけを選べることが強い**。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_8>>",
        },
      ],
      formulaPreview: "S = 14 × sin30° = 7（対辺を経由せず一発）",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$3$ 辺 $a = 5$、$b = 5$、$c = 6$ の三角形で、対辺 $c$ に向かい合う角の $\\cos$ はいくつでしょう？——中学の三平方 $25+25=36$ をそのまま当てはめると、答えは外れます。",
      answer: 7 / 25,
      answerDisplay: "7/25",
      unit: "",
      unknownLabel: "cos C",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題は面積だった。今度は step7 と同じ「$3$ 辺から角」なので、step7 と比べてみよう。$2$ 辺の平方の和と、残る $1$ 辺の平方を素朴に見比べると、この三角形は直角三角形だと言えそうだろうか？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが面積から角の $\\cos$ になったこと。同じ向きの step7 と比べると、変わったのは辺の長さ。$25+25$ と $36$ のくいちがいは、角 $C$ について何を教えてくれる？",
        },
        {
          layer: 3,
          text: "図の点線は、角 $C$ が $90°$ のときの三角形で、そのときの $c^2$ は $25+25=50$。いまは $c^2=6^2=36$ で $50$ に足りないから、$C$ は $90°$ より小さい。足りない分を量るのが余弦定理で、$\\cos C = \\dfrac{5^2+5^2-6^2}{2\\times5\\times5} = \\dfrac{14}{50} = \\dfrac{7}{25}$。もし「三平方が成り立つはず」と思い込んで $25+25=36$ を強引に使うと、この三角形が直角三角形だという誤った結論に飛びついてしまう——**直角の三平方は、余弦定理の補正項が消える、特別な場合にすぎない**（次の step で確かめる）。直角でない角には、補正項 $-2ab\\cos\\theta$ が要る。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_9>>",
        },
      ],
      formulaPreview: "cos C = (25+25−36)/50 = 7/25（三平方だけでは外れる）",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "仕上げに、この系列の公式が、見慣れた公式とどうつながっているかを確かめます。$a = 6$、$b = 5$ の $2$ 辺を開いていって、挟む角をちょうど $\\theta = 90°$ にします。図で、高さと底辺の切れ端は、それぞれどんな長さになる？ このときの面積はいくつでしょう？",
      answer: 15,
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は、挟む角が直角という**特別な角**になった。$90°$ の $\\sin$・$\\cos$ は、まだ習っていない。そこで図を見る——頂点から底辺へ下ろした垂線は、どこに来る？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、挟む角がちょうど $90°$ になったことと、求めるものが面積になったこと。このとき、高さはどの辺と重なる？ 底辺の切れ端には、長さが残る？",
        },
        {
          layer: 3,
          text: "図では、頂点から下ろした垂線が、赤い辺 $b$ にぴったり重なる。だから高さは $5$、底辺の切れ端は $0$。面積は $S = \\dfrac{1}{2}\\times6\\times5 = 15$。ここで $\\sin 90° = 1$、$\\cos 90° = 0$ と決めると、高さは $5\\sin 90° = 5$、切れ端は $5\\cos 90° = 0$ となって、この系列の式がそのままつながる。面積公式は「底辺 × 高さ ÷ $2$」そのもの。余弦定理も $c^2=a^2+b^2-2ab\\times0=a^2+b^2$ で、中学の三平方そのもの。**この系列の余弦定理は、三平方を「直角でない角でも働くように」広げたものであり、直角に戻せば元の三平方に一致する**。拡張は過去を否定せず、過去を特別な $1$ 点として内側に含む——数学の拡張がいつも守るこの作法が、ここでも成り立っている。では、挟む角が $90°$ を超えた角では？——それは、次の系列への宿題。",
          figure: "<<HGH_algebra1_trig_area_cosine_01_10>>",
        },
      ],
      formulaPreview: "θ=90° → 高さ5・切れ端0 → S=6×5÷2=15（余弦定理は c²=a²+b² に）",
      figureMarker: "<<HGS_algebra1_trig_area_cosine_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 直角でない三角形で、高さが書かれていなくても、なぜ面積や残りの辺が出せる？——垂線 $1$ 本で直角三角形に帰着したとき、$\\sin$ と $\\cos$ は何のブースターになるか？

────────

**一般三角形は、垂線 $1$ 本で直角三角形に帰着する。**

「底辺 × 高さ ÷ $2$」は、どんな三角形でも使えます。ただし、高さが分からないと使えません。三平方の定理のほうは、直角三角形でしか使えません。でも、頂点から底辺へ垂線を $1$ 本下ろせば、高さと直角三角形が、両方いっぺんに手に入ります：

<<TRIG_ACUTE_ALTITUDE>>

**ここが胚細胞**：垂線という $1$ 本の補助線が、一般三角形の問題を直角三角形の問題に**帰着**させる。系列2・3で仕込んだ $\\sin$・$\\cos$ は、この帰着で生まれる部品（高さ・底辺の切れ端）を、角度だけから計算する**ブースター**として働きます。

**Step 1〜2：$\\sin$ が高さのブースターになる**

垂線の足がつくる直角三角形で、高さ $=$ 斜辺 $\\times \\sin\\theta$。これを底辺にかけて $2$ で割れば、直角でない三角形の面積が公式 $S = \\dfrac{1}{2}ab\\sin\\theta$ として一発で出せます。

**Step 3〜4：$\\cos$ が三平方の補正項になる**

垂線は高さだけでなく、底辺を $2$ つに切り分けます。角側の片は $b\\cos\\theta$（Step 3）。この片と高さで三平方を組み立てると、文字のまま展開して

$$c^2 = a^2+b^2-2ab\\cos\\theta$$

という $1$ 本の公式（余弦定理）に固まります（Step 4）。

**Step 5〜6：手作業から公式の運用へ（質的変化）**

垂線を毎回描かなくても、この完成形に直接代入すればよい。直角三角形の三平方 $c^2=a^2+b^2$ に、$90°$ からのずれを吸収する補正項 $-2ab\\cos\\theta$ が付いただけ——ここが「作る」から「使う」への転換点です。

**Step 7：逆読み——$3$ 辺から角へ**

$\\cos\\theta = \\dfrac{a^2+b^2-c^2}{2ab}$。分度器なしに、$3$ 辺の長さだけから角の情報が取れます。

**Step 8：道具を選ぶ**

面積が欲しいだけなら、余弦定理で対辺を経由する必要はない——面積公式は $2$ 辺と挟む角だけで閉じています。道具が多いことより、要る道具だけを選べることが強さです。

**Step 9：三平方だけでは届かない（この系列の山場）**

$a=b=5$、$c=6$ で「$25+25 \\ne 36$」——直角三角形の三平方をそのまま当てはめると外れます。**直角の三平方は、余弦定理の補正項が消える、特別な場合にすぎない**。直角でない三角形には補正項が要る、というこの系列の核心がここに現れます。

**Step 10：直角へ戻ると、見慣れた公式に一致する（合流）**

$\\theta=90°$ では、垂線が辺 $b$ に重なって、高さは $b$、底辺の切れ端は $0$ になります。そこで $\\sin 90°=1$、$\\cos 90°=0$ と決めると、面積公式は「底辺 × 高さ ÷ $2$」に、余弦定理は三平方の定理 $c^2=a^2+b^2$ に、ぴたりとつながります。

────────

**もっと深く** — 拡張は、過去を特別な $1$ 点として内側に含む

この系列で起きたことは、「鈍角への拡張」でも繰り返されます：直角でしか使えなかった三平方を、垂線という補助線を使って、直角でない角でも働くように**拡張**した。拡張は過去のやり方を否定しません——直角という特別な角に戻せば、拡張後の公式は元の三平方に一致する。この「特別な場合として元の形を含む」という約束は、数学の拡張がいつも守る作法です。もし忘れても、垂線を $1$ 本描いて三平方を組み立て直せば、$1$ 分でどちらの公式も再現できます——これは丸暗記ではなく、いつでも自分の手で生やせる道具です。

ただし、ここまでの道具を確かめたのは、挟む角が $90°$ までのときでした。$90°$ を超えた角では、どうなるでしょう？——これが、次の系列への宿題です。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（垂線による帰着・面積公式・余弦定理の導出）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「直角でない三角形で、高さが書かれていなくても、なぜ面積や残りの辺が出せる？」——垂線 $1$ 本で、一般三角形が直角三角形に帰着するから。$\\sin$ は高さを作るブースター、$\\cos$ は三平方に足りない補正項を埋めるブースター。直角に戻せば、$2$ つの公式は「底辺 × 高さ ÷ $2$」と三平方にそのまま一致する——拡張は過去を壊さず、内側に抱え込む。`,
};

/** TR5: 鈍角への拡張（単位円）— 定義を座標に移すと届く角が広がる。単元の質的転換の本丸。 */
export const TR_OBTUSE_SERIES: LearnerSeries = {
  id: "algebra1_trig_obtuse_01",
  showComparedFigure: true,
  title: "鈍角への拡張（単位円）",
  subtitle:
    "数Ⅰ・A 三角比より — 直角三角形が描けない $120°$ に、半径 $1$ の円の上の点が値を与える。負の三角比・$180°-\\theta$ の鏡写し・面積への還流まで $10$ 問。",
  patternId: "TR5",
  unit: "algebra_1",
  revelationLabel:
    "定義を「辺の比」から「単位円上の点の座標」に張り替えると、直角三角形が描けない鈍角でも同じ言葉で読める——鋭角では元の値と一致し、何も壊れない",
  drivingQuestion:
    "直角三角形が描けない $120°$ でも、なぜ同じ $\\sin$・$\\cos$・$\\tan$ が使える？——定義を『辺の比』から『半径 $1$ の円の上の点の座標』に読み替えたとき、角の言葉はどこまで届くか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "「垂線で面積と余弦定理」の最後に宿題が残っていた——$90°$ を超えた角でも、同じ規則を使えないか。その舞台づくりから始めます。原点 $O$ を中心とする半径 $1$ の円（[単位円]）の上に、$x$ 軸の正の向きから角 $\\theta = 60°$ だけ回った点 $P$ を取ります。$P$ の **$y$ 座標**はいくつでしょう？",
      answer: Math.sqrt(3) / 2,
      answerDisplay: "√3/2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "y 座標",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "「サイン・コサインと辺の読み」で、[サイン] は「斜辺をものさしにした比」だった——向かい ÷ 斜辺。もし斜辺をいつも $1$ にしてしまったら、$\\sin\\theta$ は何の長さそのものになる？ $P$ から $x$ 軸に垂線を下ろして、斜辺 $1$ の直角三角形を探してみよう。",
        },
        {
          layer: 2,
          text: "$O$・$P$・垂線の足の $3$ 点で、斜辺（半径）が $1$ の直角三角形ができる。$P$ の $y$ 座標は、この三角形のどの辺の長さ？",
        },
        {
          layer: 3,
          text: "図の青い三角形は、斜辺が半径の $1$、角が $60°$ の直角三角形。赤い縦の辺が $P$ の高さで、$y = 1 \\times \\sin 60° = \\dfrac{\\sqrt{3}}{2}$。斜辺を $1$ に固定すると、$\\sin\\theta$ は「比」ではなく**点 $P$ の高さそのもの**になる。同じく $\\cos\\theta$ は横の位置。**定義が「辺の比」から「点の座標」に言い換えられた**——値は何も変わっていないのに、この言い換えこそが、直角三角形の描けない角まで届く入口になる。",
          figure: "<<HGH_algebra1_trig_obtuse_01_1>>",
        },
      ],
      formulaPreview: "斜辺1 → sin 60° = y = √3/2",
      figureMarker: "<<HGS_algebra1_trig_obtuse_01_1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "図のように、原点 $O$ を中心とする半径 $1$ の円（[単位円]）の上に、$x$ 軸の正の向きから角 $\\theta = 60°$ だけ回った点 $P$ があります。$P$ の **$x$ 座標**はいくつでしょう？",
      answer: 1 / 2,
      answerDisplay: "1/2",
      unit: "",
      unknownLabel: "x 座標",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ点 $P$・同じ直角三角形。変わったのは、読むのが高さでなく横の位置になっただけ。斜辺 $1$ のとき、となりの辺の長さは、何と呼ばれていた比の値そのものになる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、読むのが $y$ 座標から $x$ 座標になったこと。$x$ 座標は、同じ三角形のどの辺の長さ？",
        },
        {
          layer: 3,
          text: "図の赤い横の辺が $P$ の横の位置。$x = 1 \\times \\cos 60° = \\dfrac{1}{2}$。まとめると $P$ の座標は $(\\cos\\theta, \\sin\\theta)$——**$1$ つの点が $\\cos$ と $\\sin$ を同時に運ぶ**。三角比を座標の言葉で読む準備が、これで整った。",
          figure: "<<HGH_algebra1_trig_obtuse_01_2>>",
        },
      ],
      formulaPreview: "cos 60° = x = 1/2",
      figureMarker: "<<HGS_algebra1_trig_obtuse_01_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "角をどんどん小さくして $\\theta = 0°$ にします。直角三角形はぺしゃんこにつぶれて消えてしまう——でも点 $P$ は円の上に残っている。$\\sin 0°$ はいくつでしょう？",
      answer: 0,
      unit: "",
      unknownLabel: "sin 0°",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ「$P$ の座標を読む」。変わったのは、角が三角形の作れない境界まで来たこと。$\\theta = 0°$ の点 $P$ は、円のどこにいる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、三角形が消えたこと——でも読み方は座標のまま。回らない角の点 $P$ は円のどこか。$\\sin$ は高さか横か。",
        },
        {
          layer: 3,
          text: "角を $60°$・$40°$・$20°$ と小さくすると、図の赤い点線（高さ）は縮んでいき、$0°$ で消える。このとき $P = (1, 0)$ なので $\\sin 0° = 0$（ついでに $\\cos 0° = 1$）。**三角形は消えても、点は消えない**。「辺の比」の定義では立ち入れなかった角に、座標の定義が最初の一歩を踏み込んだ——この調子なら、$90°$ の先へも進めそうだ。",
          figure: "<<HGH_algebra1_trig_obtuse_01_3>>",
        },
      ],
      formulaPreview: "P(1,0) → sin 0° = 0",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "いよいよ $90°$ の壁を越えます。$\\theta = 120°$——直角のほかに $90°$ 以上の角を持つ直角三角形は描けないので、「向かい ÷ 斜辺」の定義はここで沈黙する。でも単位円の上には、$120°$ の点 $P$ がちゃんと置ける。$\\sin 120°$ はいくつでしょう？",
      answer: Math.sqrt(3) / 2,
      answerDisplay: "√3/2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "sin 120°",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "step1 と比べてみよう。同じ円・同じ「高さを読む」。変わったのは、点 $P$ が $y$ 軸の左側（第 $2$ 象限）へ回り込んだこと。左側にいても、$P$ の高さは読める？",
        },
        {
          layer: 2,
          text: "step1 と変わったのは $P$ の場所だけ。$P$ から $x$ 軸へ垂線を下ろすと、今度は円の左半分に直角三角形ができる——その三角形が $x$ 軸となす角は $180° - 120°$ で何度？ その角の点と $120°$ の点の高さは、どう見比べられる？",
        },
        {
          layer: 3,
          text: "$180° - 120° = 60°$。図のように、$120°$ の点 $P$ は $60°$ の点を $y$ 軸で鏡写しにした位置にあり、赤い縦の $2$ 本、つまり**高さは同じ**。よって $\\sin 120° = \\sin 60° = \\dfrac{\\sqrt{3}}{2}$（正のまま）。直角三角形が描けなくなった角に、初めて値が付いた——**描けない三角形の代わりに、円の上の点が値を続けてくれる**。定義の張り替えが実を結んだ瞬間。",
          figure: "<<HGH_algebra1_trig_obtuse_01_4>>",
        },
      ],
      formulaPreview: "120° は 60° の鏡写し → sin 120° = √3/2",
      figureMarker: "<<TRIG_UNIT_SEMI>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "図のように、単位円の上に、$x$ 軸の正の向きから $\\theta = 120°$ だけ回った点 $P$ があります。$P$ の $x$ 座標、つまり $\\cos 120°$ はいくつでしょう？",
      answer: -1 / 2,
      answerDisplay: "-1/2",
      unit: "",
      unknownLabel: "cos 120°",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ点 $P$。変わったのは、読むのが高さから横の位置になったこと。$y$ 軸の左側にいる点の $x$ 座標は、正・負のどちら？",
        },
        {
          layer: 2,
          text: "前題と変わったのは読む座標だけ——でも今度は**符号**が新しい仕事をする。左半分の点の $x$ は、右半分の同じ高さの点と、大きさは？ 符号は？",
        },
        {
          layer: 3,
          text: "図の赤い横の $2$ 本は、同じ長さ $\\dfrac{1}{2}$ で向きが反対。$P$ は左半分にいるので、$\\cos 120° = -\\cos 60° = -\\dfrac{1}{2}$。**負の三角比の誕生**である。「辺の長さは負になれないのだから、三角比も正のはず」と思うと、ここでつまずく——「辺の比」の定義ではそのとおりだったが、いまの定義は**座標**であり、座標は負になれる。負の $\\cos$ は「点が左半分にいる」という**向きの情報**。座標の定義でしか出せない値が、ここから始まる。",
          figure: "<<HGH_algebra1_trig_obtuse_01_5>>",
        },
      ],
      formulaPreview: "第2象限の x は負 → cos 120° = -1/2",
      figureMarker: "<<HGS_algebra1_trig_obtuse_01_5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$3$ 兄弟の最後、[タンジェント] も鈍角へ連れて行きます。単位円の言葉では、$\\tan\\theta$ は直線 $OP$ の**傾き**（「タンジェントと比」の最後で出会った、あの読み方）。$\\theta = 135°$ のとき $\\tan 135°$ はいくつでしょう？",
      answer: -1,
      answerDisplay: "-1",
      unit: "",
      unknownLabel: "tan 135°",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。$\\sin$ と $\\cos$ は鈍角へ渡れた。残る $\\tan$ は、「タンジェントと比」で「かたむき」だった——原点から $135°$ の方向へ引いた直線 $OP$ は、右上がり？ 右下がり？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、読むものが座標から傾きになったこと。$135°$ は何度の鏡写しで、左右どちらの半分か。傾きの符号は、絵では上りか下りか。",
        },
        {
          layer: 3,
          text: "$\\tan 135° = \\dfrac{\\sin 135°}{\\cos 135°} = \\dfrac{1/\\sqrt{2}}{-1/\\sqrt{2}} = -1$。図の青い $2$ 本が $P$ の高さ $\\dfrac{1}{\\sqrt{2}}$ と横の位置 $-\\dfrac{1}{\\sqrt{2}}$、赤い直線が $OP$。左上へ向かう直線は右下がり——傾きが負になるのは、図を見ればそのとおり。$\\sin$ は高さ・$\\cos$ は横・$\\tan$ は傾き。**$3$ つの読み方がそろって $0°$〜$180°$ の世界へ引っ越した**。ただし $90°$ のときだけは、直線 $OP$ が真上を向いて傾きがないので、$\\tan 90°$ は決まらない。",
          figure: "<<HGH_algebra1_trig_obtuse_01_6>>",
        },
      ],
      formulaPreview: "tan 135° = (1/√2)/(-1/√2) = -1",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "逆向きに読みます。直線 $OP$ の傾き（$\\tan\\theta$）が $-\\sqrt{3}$ で、$0° < \\theta < 180°$ のとき、$\\theta$ は何度でしょう？",
      answer: 120,
      unit: "",
      unknownLabel: "θ（度）",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題までは角から値へ進んだ。今度はその逆——値から角へ戻る。傾きが**負**という情報は、点 $P$ が半円のどちら側にいるかを、計算より先に教えてくれないかな？",
        },
        {
          layer: 2,
          text: "前題と変わったのは矢印の向きだけ。傾きの大きさは、鋭角なら何度の $\\tan$ か。負なら点は半円のどちら側か。",
        },
        {
          layer: 3,
          text: "図の右の点線は、傾き $\\tan 60° = \\sqrt{3}$ の直線。$y$ 軸で鏡写しにした赤い直線は、横が $-1$、高さが $\\sqrt{3}$ で、傾きが $-\\sqrt{3}$ になる。だから $\\theta = 180° - 60° = 120°$。値から角への逆読みは「**大きさで候補を出し、符号で場所を選ぶ**」の $2$ 段構え。この手つきは、数Ⅱの三角方程式（値から角をすべて拾う）でそのまま主役になる——半円で身につけた読みが、円 $1$ 周の世界へ広がっていく。",
          figure: "<<HGH_algebra1_trig_obtuse_01_7>>",
        },
      ],
      formulaPreview: "大きさ√3 → 60°、負 → 左半分 → θ = 120°",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "ここまで何度も使った鏡写しの関係を、そろそろ道具として持ち歩けるようにしましょう。$150° = 180° - 30°$ です。$\\sin 150°$ はいくつでしょう？",
      answer: 1 / 2,
      answerDisplay: "1/2",
      unit: "",
      unknownLabel: "sin 150°",
      variationFromPrevious: "same",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ鏡写しの読み。$180° - \\theta$ の点と $\\theta$ の点は、単位円のどこで向かい合っている？ $2$ つの点の高さは、どう見比べられる？",
        },
        {
          layer: 2,
          text: "前題は、傾きから角へ戻る読みだった。今度は、角から高さへ。使う鏡写しは同じ。$150°$ の点は $30°$ の点の $y$ 軸鏡写し——高さ（$y$ 座標）は変わる？ 変わらない？",
        },
        {
          layer: 3,
          text: "図の赤い縦の $2$ 本は、鏡写しなので同じ高さ。$\\sin 150° = \\sin 30° = \\dfrac{1}{2}$。一般に $\\sin(180° - \\theta) = \\sin\\theta$、$\\cos(180° - \\theta) = -\\cos\\theta$。検算に単位円で直読みしても、$150°$ の点の高さはたしかに $\\dfrac{1}{2}$——**公式の道と絵の道が、同じ値で合流する**。この式は暗記の対象ではなく、半円の鏡写しの絵をそのまま式にしただけ。忘れても絵から $1$ 分で再現できる。",
          figure: "<<HGH_algebra1_trig_obtuse_01_8>>",
        },
      ],
      formulaPreview: "sin(180°-θ) = sin θ → sin 150° = 1/2",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "ここで罠をひとつ。有名角の表を覚えている人ほど、$\\cos 150°$ を「$30°$ の仲間だから $\\cos 30°$ と同じ」と書きたくなる——本当にそれでいい？ $\\cos 150°$ はいくつでしょう？",
      answer: -Math.sqrt(3) / 2,
      answerDisplay: "-√3/2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "cos 150°",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ $150°$・同じ鏡写し。変わったのは、読むのが高さから横の位置へ。鏡写しで**変わらない**のは高さだった——では、横の位置はどうなる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは $\\cos$ 側になったことだけ。$y$ 軸で鏡写しにすると、点は右半分から左半分へ移る——大きさは $\\cos 30°$ のまま、符号は？",
        },
        {
          layer: 3,
          text: "図の赤い横の $2$ 本は、同じ長さ $\\dfrac{\\sqrt{3}}{2}$ で向きが反対。$P$ は左半分にいるので、$\\cos 150° = -\\cos 30° = -\\dfrac{\\sqrt{3}}{2}$。鋭角の表をそのまま貼ると $+\\dfrac{\\sqrt{3}}{2}$ になって外れる——**表の暗記は「大きさ」までしか運ばず、符号は点の場所（座標）だけが知っている**。鋭角の表だけでは、鈍角の値の符号は決まらない。座標で読む——それが、この系列で手に入れた、鈍角に届く言葉。",
          figure: "<<HGH_algebra1_trig_obtuse_01_9>>",
        },
      ],
      formulaPreview: "cos 150° = -cos 30° = -√3/2（符号は座標が選ぶ）",
      figureMarker: "<<HGS_algebra1_trig_obtuse_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "拡張の成果を回収します。「垂線で面積と余弦定理」の面積の道具は、あのときは $90°$ までしか使えなかった。いま、$2$ 辺が $4$ と $6$、挟む角が $120°$ の三角形の面積はいくつでしょう？",
      answer: 6 * Math.sqrt(3),
      answerDisplay: "6√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。鈍角の三角比が読めるようになった今、「垂線で面積と余弦定理」の面積の道具に入れられない角は、まだ残っているだろうか？ $\\sin 120°$ の符号を思い出すと？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、鈍角の値を**使う**側に回ったこと。「垂線で面積と余弦定理」の面積の道具に入れるのは、角のどの値？ その値は正？ 負？",
        },
        {
          layer: 3,
          text: "面積公式 $S = \\dfrac{1}{2}ab\\sin\\theta$ に入れるのは $\\sin 120°$ で、step4 で出したとおり正の値 $\\dfrac{\\sqrt{3}}{2}$。だから式はそのまま働く。$S = \\dfrac{1}{2} \\cdot 4 \\cdot 6 \\cdot \\sin 120° = 12 \\times \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3}$。図で確かめると、底辺を $6$ と見たときの高さは、三角形の外に出た赤い点線で $4 \\times \\sin 120° = 2\\sqrt{3}$、面積は $\\dfrac{1}{2} \\cdot 6 \\cdot 2\\sqrt{3} = 6\\sqrt{3}$ で同じ。$0° < \\theta < 180°$ で $\\sin\\theta$ はつねに正——だから面積公式は、鈍角三角形にも**一文字も書き換えずに**届くようになった。**公式は変えず、定義を広げる。それだけで前の道具が全部強くなる**——これが拡張という仕事の成果。",
          figure: "<<HGH_algebra1_trig_obtuse_01_10>>",
        },
      ],
      formulaPreview: "S = (1/2)·4·6·sin 120° = 6√3",
      figureMarker: "<<HGS_algebra1_trig_obtuse_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 直角三角形が描けない $120°$ でも、なぜ同じ $\\sin$・$\\cos$・$\\tan$ が使える？——定義を『辺の比』から『半径 $1$ の円の上の点の座標』に読み替えたとき、角の言葉はどこまで届くか？

────────

**定義を座標に移すと、届く角が広がる。**

「垂線で面積と余弦定理」の最後に、宿題が残っていました。$2$ 辺と挟む角で面積が出る・$3$ 辺の関係が結べる——せっかく手に入れた道具なのに、挟む角が $120°$ の三角形には使えない。$\\sin 120°$ を作ろうにも、「向かい ÷ 斜辺」の定義は**直角三角形**の中でしか意味を持たず、直角三角形は直角のほかに $90°$ 以上の角を持てないからです。道具が足りないのではない。**定義が狭い**のです。

そこで定義を張り替えます。種は「サイン・コサインと辺の読み」にありました。$\\sin$・$\\cos$ は「斜辺をものさしにした比」——なら、**斜辺をいつも $1$ に固定**してしまえば、$\\sin\\theta$ は向かいの辺の長さそのもの、$\\cos\\theta$ はとなりの辺の長さそのもの。この斜辺 $1$ の三角形を、原点中心・半径 $1$ の円（[単位円]）に住まわせると：

<<TRIG_UNIT_SEMI>>

$$\\cos\\theta = P \\text{ の } x \\text{ 座標}, \\quad \\sin\\theta = P \\text{ の } y \\text{ 座標}, \\quad \\tan\\theta = \\text{直線 } OP \\text{ の傾き}$$

**ここが胚細胞**：新しい定義は、鋭角では古い定義と**同じ値**を返します（何も壊れない）。それでいて、点 $P$ は $120°$ でも $150°$ でも $180°$ でも円の上に置ける。**三角形は描けなくなっても、点は円の上を進み続ける**——定義を座標に移した瞬間、角の言葉の届く範囲が $0°$〜$180°$ まで一気に広がるのです。

**Step 1〜3：張り替えて、何も壊れないことを確かめる**

$\\sin 60° = \\dfrac{\\sqrt{3}}{2}$ は、座標で読んでも同じ値（Step 1〜2）。境界の $0°$ では三角形がぺしゃんこにつぶれるのに、$P(1, 0)$ は健在で $\\sin 0° = 0$ と読める（Step 3）——座標の読みは、三角形が消えても生きる。

**Step 4〜6：鈍角の値が生まれる（質的変化）**

$120°$ の点は $60°$ の点の $y$ 軸鏡写し。高さは同じだから $\\sin 120° = \\dfrac{\\sqrt{3}}{2}$（正のまま）。ところが $x$ 座標は左半分へ移って $\\cos 120° = -\\dfrac{1}{2}$——**負の三角比の誕生**です。辺の長さは負になれないが、座標は負になれる。負の $\\cos$ は「点が左半分にいる」という**向きの情報**。$\\tan$ も傾きのまま連れて行けて、$\\tan 135° = -1$（左上へ向かう直線は右下がり）。ただし $90°$ のときだけは、直線 $OP$ が真上を向くので傾きがなく、$\\tan 90°$ は決まりません。

| 角の範囲 | $\\sin\\theta$（高さ） | $\\cos\\theta$（横） | $\\tan\\theta$（傾き） |
|---|---|---|---|
| $0° < \\theta < 90°$ | $+$ | $+$ | $+$ |
| $\\theta = 90°$ | $+$（$1$） | $0$ | 決まらない |
| $90° < \\theta < 180°$ | $+$ | $-$ | $-$ |

$0°$ と $180°$ の間（両端はのぞく）では、**高さ（$\\sin$）だけがつねに正**——これが Step 10 で効いてきます。

**Step 7：逆読み——値から角へ**

傾き $-\\sqrt{3}$ から $\\theta = 120°$。「**大きさで候補を出し（$\\sqrt{3}$ なら $60°$）、符号で場所を選ぶ（負なら左半分）**」の $2$ 段構え。この手つきは数Ⅱの三角方程式でそのまま主役になります。

**Step 8〜9：$180° - \\theta$ の鏡写し**

$$\\sin(180° - \\theta) = \\sin\\theta, \\qquad \\cos(180° - \\theta) = -\\cos\\theta$$

これは覚える公式ではなく、**半円の鏡写しの絵をそのまま式にしたもの**。高さは変わらず、横は符号ごと裏返る。Step 9 の $\\cos 150°$ は、鋭角の表をそのまま貼ると $+\\dfrac{\\sqrt{3}}{2}$ で外れる——**表の暗記は大きさまでしか運ばない。符号は点の場所だけが知っている**。鈍角の世界で「座標で読む」ことが要になる理由が、ここにあります。

**Step 10：拡張の成果——前の道具が全部強くなる（合流）**

「垂線で面積と余弦定理」の面積公式 $S = \\dfrac{1}{2}ab\\sin\\theta$ に $\\sin 120°$（正）を入れて $6\\sqrt{3}$。$0°$ と $180°$ の間で $\\sin$ がつねに正だから、面積公式は**一文字も書き換えずに**鈍角三角形へ届く。次の系列（相互関係）でも、「面積と余弦の図形応用」の「$3$ 辺から面積」でも、この鈍角対応が土台として働き続けます。

────────

**もっと深く** — 「法則を保って定義を広げる」という作法

今回の張り替えには、守られた約束が $1$ つあります。**鋭角では古い定義と同じ値を返す**こと。新しい定義が古い世界を壊さない——だから安心して広い世界へ乗り換えられる。実はこの作法、指数法則を保ったまま $a^0 = 1$ や負の指数へ広げるときの手つきとまったく同じです。数学の「拡張」は気まぐれな発明ではなく、**古い法則を保つように新しい定義を選ぶ**、いつも同じ職人仕事なのです。

そして——$180°$ で止まる理由は、実はもうありません。点 $P$ は円の上をさらに回り続けられる。$1$ 周を越えても、逆向きに回っても、「角に点を対応させて座標を読む」はそのまま働く。そこから先が数Ⅱの [一般角] と三角関数の世界です（この半円は、あのぐるぐる回る世界の、ちょうど最初の半周）。$180° - \\theta$ の鏡写しの類いも、忘れたら半円の絵を描けば $1$ 分で再現できる——**丸暗記ではなく、絵から生やす手つき**を持って進めば、数Ⅱの折り返し公式たちも同じ絵の延長で読めます。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（$0°$〜$180°$ への拡張・単位円による定義・$180° - \\theta$ の関係）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「直角三角形が描けない $120°$ でも、なぜ同じ三角比が使える？」——定義を「辺の比」から「[単位円] 上の点の座標」に張り替えたから。張り替えは鋭角の値を $1$ つも変えず（何も壊さず）、そのうえで三角形の描けない角にまで点を進める。高さが $\\sin$・横が $\\cos$・傾きが $\\tan$——角の言葉は半円の端 $180°$ まで届き、しかも、そこで止まる理由はもう無い。その先の一周・二周を読むのが、数Ⅱの [一般角] の仕事です。`,
};

/** TR6: 三角比の相互関係——恒等式が自由度を縛る（度数・0°〜180°）。 */
export const TR_IDENTITY_RATIO_SERIES: LearnerSeries = {
  id: "algebra1_trig_identity_01",
  showComparedFigure: true,
  title: "三角比の相互関係",
  subtitle:
    "数Ⅰ・A 三角比より — $\\sin^2\\theta+\\cos^2\\theta=1$ が $3$ つの値を縛る。象限の符号推理・対称式まで $0°$〜$180°$ で $10$ 問。",
  patternId: "TR6",
  unit: "algebra_1",
  revelationLabel:
    "sin・cos・tan は別々の量ではなく、単位円上の同じ点を $3$ 通りに読んだもの——恒等式が自由度を縛るから、$1$ つ分かれば残りが決まる",
  drivingQuestion:
    "$\\sin$・$\\cos$・$\\tan$ のうち $1$ つ（と鋭角か鈍角か）を知っただけで、なぜ残り $2$ つまで決まる？——$3$ つは別々の量ではなく、同じ点を $3$ 通りに読んだものだとしたら？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "「鈍角への拡張」で、三角比は単位円上の点の座標だと分かりました。鋭角 $\\theta$ について $\\sin\\theta = \\dfrac{3}{5}$ とすると、$\\cos\\theta$ はいくつでしょう？（正の値）",
      answer: 4 / 5,
      answerDisplay: "4/5",
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "「鈍角への拡張」で、点 $P$ は原点中心・半径 $1$ の [単位円] の上にいた。$\\cos\\theta$ が $x$ 座標・$\\sin\\theta$ が $y$ 座標——円周上にいる、というこの $1$ 点の条件を、$x$ と $y$ の式に書けないだろうか？",
        },
        {
          layer: 2,
          text: "円の半径が $1$ だから、原点から $P$ までの距離もつねに $1$。距離の式（三平方の定理の形）に $x=\\cos\\theta$、$y=\\sin\\theta$ を入れると、どんな約束が生まれる？",
        },
        {
          layer: 3,
          text: "図の直角三角形は、斜辺が半径の $1$、赤い $2$ 辺が横 $\\cos\\theta$ と高さ $\\sin\\theta$。三平方の定理から $\\cos^2\\theta + \\sin^2\\theta = 1$（円の方程式に座標を入れただけ）。$\\sin\\theta = \\dfrac{3}{5}$ を入れると $\\cos^2\\theta = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}$、鋭角だから正の根で $\\cos\\theta = \\dfrac{4}{5}$。**$\\sin$ が決まると、円の上にいるという $1$ つの縛りだけで $\\cos$ が自動的に決まる**——これが [相互関係] の第 $1$ の式。",
          figure: "<<HGH_algebra1_trig_identity_01_1>>",
        },
      ],
      formulaPreview: "cos²θ = 1−9/25 = 16/25 → cosθ = 4/5",
      figureMarker: "<<UNIT_CIRCLE_IDENTITY>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "鋭角で $\\cos\\theta = \\dfrac{5}{13}$ のとき、$\\sin\\theta$ はいくつでしょう？",
      answer: 12 / 13,
      answerDisplay: "12/13",
      unit: "",
      unknownLabel: "sin θ",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。使う縛りは同じ。変わったのは、分かっているのが $\\sin$ でなく $\\cos$ になっただけ——前題の式は、どちらが分かっていても同じように使い回せそう？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、分かっているほうが入れ替わったことと、数。前題で使った円の約束の中で、今度まだ分からないのはどちら？",
        },
        {
          layer: 3,
          text: "図では、赤い横の辺 $\\dfrac{5}{13}$ が分かっていて、赤い高さを求める。$\\sin^2\\theta = 1 - \\cos^2\\theta = 1 - \\dfrac{25}{169} = \\dfrac{144}{169}$、鋭角なので $\\sin\\theta = \\dfrac{12}{13}$。前題と同じ縛りを、逆向きに使っただけ。",
          figure: "<<HGH_algebra1_trig_identity_01_2>>",
        },
      ],
      formulaPreview: "sin²θ = 1−25/169 = 144/169 → sinθ = 12/13",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "続けて、鋭角で $\\sin\\theta = \\dfrac{3}{5}$、$\\cos\\theta = \\dfrac{4}{5}$（前題までの値と同型）のとき、$\\tan\\theta$ はいくつでしょう？",
      answer: 3 / 4,
      answerDisplay: "3/4",
      unit: "",
      unknownLabel: "tan θ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。$\\sin$ と $\\cos$ はもう手に入っている。あと $1$ 歩で $\\tan$ に届く——「サイン・コサインと辺の読み」で $\\tan\\theta$ は $\\sin\\theta$ と $\\cos\\theta$ の、どんな関係だった？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、$\\sin$ と $\\cos$ が両方とも与えられ、求めるのが $\\tan$ になったこと。高さと横が両方分かっているとき、傾きは、この $2$ つからどう読む？",
        },
        {
          layer: 3,
          text: "$\\tan\\theta$ は、図の赤い直線 $OP$ の傾き。青い $2$ 辺の「高さ ÷ 横」で、$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{3/5}{4/5} = \\dfrac{3}{4}$。「サイン・コサインと辺の読み」の合流点で確かめた $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$ が、相互関係の第 $2$ の式。円の上にいるという縛り（第 $1$ の式）と、傾きの定義（第 $2$ の式）——**$2$ 本の縛りだけで、$1$ つの値から $3$ つとも決まった**。",
          figure: "<<HGH_algebra1_trig_identity_01_3>>",
        },
      ],
      formulaPreview: "tanθ = sinθ/cosθ = (3/5)/(4/5) = 3/4",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "今度は象限が変わります。鈍角 $\\theta$ で $\\sin\\theta = \\dfrac{3}{5}$ のとき、$\\cos\\theta$ はいくつでしょう？（符号に注意）",
      answer: -4 / 5,
      answerDisplay: "-4/5",
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "step1 と比べてみよう。計算の型はまったく同じ。でも今回の点は半円の左側（鈍角側）にいる。左側にいる点の $x$ 座標——$\\cos\\theta$ の符号は、鋭角のときと同じでいい？",
        },
        {
          layer: 2,
          text: "step1 と変わったのは鋭角・鈍角の指定だけ。$\\cos^2\\theta$ を出すところまでは同じ計算。最後の「正負どちらを選ぶか」だけが新しい仕事で、それを決めるのは式でなく、「鈍角への拡張」で身につけた**座標の符号**。",
        },
        {
          layer: 3,
          text: "step1 と同じく $\\cos^2\\theta = 1-\\dfrac{9}{25}=\\dfrac{16}{25}$。ここで $\\cos\\theta=\\pm\\dfrac{4}{5}$ の二択になる。図のように、高さが $\\dfrac{3}{5}$ の点は左右に $1$ つずつあるからだ。鈍角側（左半分）の点 $P$ は $x$ 座標が負。よって $\\cos\\theta = -\\dfrac{4}{5}$。**式が決めるのは大きさまで。正負の最後の一択は、鋭角か鈍角かが選ぶ**——ここが相互関係の質的な転換点。",
          figure: "<<HGH_algebra1_trig_identity_01_4>>",
        },
      ],
      formulaPreview: "cos²θ = 16/25 → 鈍角で cosθ = −4/5",
      figureMarker: "<<HGS_algebra1_trig_identity_01_4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "鈍角で $\\sin\\theta = \\dfrac{5}{13}$ のとき、$\\tan\\theta$ はいくつでしょう？",
      answer: -5 / 12,
      answerDisplay: "-5/12",
      unit: "",
      unknownLabel: "tan θ",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ「大きさは式・符号は鋭鈍」。今度は最後に $\\tan$ まで進む——そこへ行く前に、決めておくものは何だろう？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、数と、最後に求めるもの。$\\tan$ の符号は、何の符号で決まる？",
        },
        {
          layer: 3,
          text: "$\\cos^2\\theta = 1-\\dfrac{25}{169}=\\dfrac{144}{169}$、鈍角なので $\\cos\\theta=-\\dfrac{12}{13}$。$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{5/13}{-12/13}=-\\dfrac{5}{12}$。図の赤い直線 $OP$ も右下がりで、傾きが負なのと合っている。前題と同じ手順を、そのまま $1$ 歩延ばしただけ。",
          figure: "<<HGH_algebra1_trig_identity_01_5>>",
        },
      ],
      formulaPreview: "cosθ=−12/13 → tanθ = −5/12",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "向きを逆にします。鋭角で $\\tan\\theta = 2$ のとき、$\\cos\\theta$ はいくつでしょう？（$\\sin$ を経由しない近道があります）",
      answer: 1 / Math.sqrt(5),
      answerDisplay: "1/√5",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "step3 と比べてみよう。step3 は $\\sin$ と $\\cos$ から $\\tan$ へ進んだ。今度はその**逆向き**——$\\tan$ から $\\cos$ へ戻る。$\\sin$ を経由してもいいけれど、$\\tan$ と $\\cos$ を直接つなぐ縛りが、第 $1$ の式から作れないかな？",
        },
        {
          layer: 2,
          text: "step3 と変わったのは、出発点が $\\tan$ になったこと。円の上にいるという第 $1$ の式を、$\\tan$ が現れる形に変えるには、両辺をどうする？",
        },
        {
          layer: 3,
          text: "第 $1$ の式 $\\sin^2\\theta+\\cos^2\\theta=1$ の両辺を $\\cos^2\\theta$ で割ると、$\\tan$ と $\\cos$ を直接結ぶ第 $3$ の式 $1+\\tan^2\\theta = \\dfrac{1}{\\cos^2\\theta}$ が生まれる。図の赤い三角形は、$OP$ をのばして横を $1$ にそろえたもの。横が $\\cos\\theta$ から $1$ へ $\\dfrac{1}{\\cos\\theta}$ 倍になるので、高さは $\\dfrac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta$、斜辺は $\\dfrac{1}{\\cos\\theta}$。この三角形の三平方が、第 $3$ の式そのもの。この式に $\\tan\\theta=2$ を入れると、左辺は $1+4=5$。よって $\\cos^2\\theta = \\dfrac{1}{5}$、鋭角なので $\\cos\\theta = \\dfrac{1}{\\sqrt{5}}$。**$\\tan$ から出発しても、$\\sin$ を経由せず直接 $\\cos$ に届く近道が、恒等式の中にもう $1$ 本隠れていた**。",
          figure: "<<HGH_algebra1_trig_identity_01_6>>",
        },
      ],
      formulaPreview: "1+tan²θ = 1/cos²θ → 1+4=5 → cosθ = 1/√5",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "鋭角で $\\tan\\theta = \\dfrac{3}{4}$ のとき、$\\sin\\theta$ はいくつでしょう？",
      answer: 3 / 5,
      answerDisplay: "3/5",
      unit: "",
      unknownLabel: "sin θ",
      variationFromPrevious: "same",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ「$\\tan$ から出発して戻る」向き。変わったのは、最後にたどり着きたいのが $\\cos$ でなく $\\sin$ なこと。前題の道を通ったあと、もう $1$ 歩でどう $\\sin$ に届く？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、$\\tan$ の値と、行き先。$\\cos$ まで来たあと、$\\sin$・$\\cos$・$\\tan$ を結ぶ約束の中で、まだ分からないのはどれ？",
        },
        {
          layer: 3,
          text: "前題と同じく $1+\\tan^2\\theta = 1+\\dfrac{9}{16} = \\dfrac{25}{16}$ なので $\\cos^2\\theta = \\dfrac{1}{1+\\tan^2\\theta} = \\dfrac{16}{25}$、鋭角で $\\cos\\theta=\\dfrac{4}{5}$。これが図の赤い横の辺。赤い高さが求める $\\sin\\theta$ で、傾き $\\tan\\theta$ に横 $\\cos\\theta$ をかけると、$\\sin\\theta = \\tan\\theta\\times\\cos\\theta = \\dfrac{3}{4}\\times\\dfrac{4}{5}=\\dfrac{3}{5}$。前題の道を通ってから、もう $1$ 本の式に乗り換えるだけで目的地が変わる。",
          figure: "<<HGH_algebra1_trig_identity_01_7>>",
        },
      ],
      formulaPreview: "cosθ=4/5 → sinθ = tanθ×cosθ = 3/5",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "使い方が変わります。鋭角で $\\sin\\theta + \\cos\\theta = \\dfrac{7}{5}$ のとき、$\\sin\\theta\\cos\\theta$ の値はいくつでしょう？（$\\sin\\theta$ と $\\cos\\theta$ を別々に求めない近道があります）",
      answer: 12 / 25,
      answerDisplay: "12/25",
      unit: "",
      unknownLabel: "sin cos の積",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "ここまで使ってきた縛りは、いつも「値を入れて使う式」だった。今度は与えられたのが**和**、求めたいのは**積**。和の式から、いつもの縛りが顔を出す形へ持ち込むには、両辺にどんな操作をしたらよさそう？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、与えられたのが $1$ つの値でなく和で、求めるのが積であること。和の式から、積が現れる計算は？",
        },
        {
          layer: 3,
          text: "新しい手は、与えられた式の両辺を**平方**すること。右辺は $\\left(\\dfrac{7}{5}\\right)^2 = \\dfrac{49}{25}$。左辺は $\\sin^2\\theta+\\cos^2\\theta+2\\sin\\theta\\cos\\theta = 1+2\\sin\\theta\\cos\\theta$。よって $1+2\\sin\\theta\\cos\\theta=\\dfrac{49}{25}$、$\\sin\\theta\\cos\\theta = \\dfrac{1}{2}\\left(\\dfrac{49}{25}-1\\right)=\\dfrac{12}{25}$。**恒等式は代入先ではなく、式の中に「見つけて」$1$ に置き換える道具にもなる**。",
        },
      ],
      formulaPreview: "(sinθ+cosθ)² = 1+2sinθcosθ = 49/25 → sinθcosθ=12/25",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$\\sin\\theta = \\dfrac{2}{3}$ で、$\\theta$ が鈍角のとき、$\\cos\\theta$ はいくつでしょう？——符号を落とすと、鋭角の答えをそのまま書いてしまいます。",
      answer: -Math.sqrt(5) / 3,
      answerDisplay: "-√5/3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "step4 と比べてみよう。計算の骨格はそっくり同じ。でも今度の図には、点がかかれていない。素朴に正の根だけ取ってしまうと、答えはどの角の値になってしまうだろう？",
        },
        {
          layer: 2,
          text: "step4 と変わったのは、$\\sin\\theta$ の値と、点 $P$ の場所を自分で決めること。同じ高さの点は左右に $1$ つずつある。鈍角の点は、どちら側？",
        },
        {
          layer: 3,
          text: "$\\cos^2\\theta = 1-\\dfrac{4}{9} = \\dfrac{5}{9}$ なので絶対値は $\\dfrac{\\sqrt{5}}{3}$ だが、鈍角なので、図の左の点 $P$ を読んで $\\cos\\theta = -\\dfrac{\\sqrt{5}}{3}$。もし象限指定を読み落として正の根だけ取ると、それは図の右の点、つまり**別の角（鋭角）の答え**を書いてしまったことになる——恒等式は大きさしか決めない。象限指定を見落とすと、答えそのものが変わる。この系列の核心はここにある。",
          figure: "<<HGH_algebra1_trig_identity_01_9>>",
        },
      ],
      formulaPreview: "鈍角 → cosθ = −√5/3（符号を落とすと鋭角の答えになる）",
      figureMarker: "<<HGS_algebra1_trig_identity_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "仕上げは交差検算です。$\\sin\\theta = \\dfrac{1}{3}$（鋭角）のとき、「1つから残りと有名角」のように図で三平方を使って出す $\\cos\\theta$ と、この系列の相互関係の式で出す $\\cos\\theta$ は、本当に同じ値になるでしょうか？その共通の値はいくつでしょう？",
      answer: (2 * Math.sqrt(2)) / 3,
      answerDisplay: "2√2/3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "cos θ",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。「1つから残りと有名角」では、直角三角形を絵に描いて三平方でこの値を出した。この系列では、円の方程式に座標を入れて同じ値を出した——道具は違うのに、同じ問いに向かっている。",
        },
        {
          layer: 2,
          text: "前題と変わったのは、鋭角に戻して**$2$ つの道を重ねる**こと。「1つから残りと有名角」の三平方は、直角三角形の $3$ 辺（斜辺 $1$）の関係。この系列の恒等式は、単位円の座標の関係。同じ三角形を見ているのだから？",
        },
        {
          layer: 3,
          text: "図の左は「1つから残りと有名角」の道。向かい $1$・斜辺 $3$ の三角形で、となり $=\\sqrt{3^2-1^2}=\\sqrt{8}=2\\sqrt{2}$ だから $\\cos\\theta=\\dfrac{2\\sqrt{2}}{3}$。右はこの系列の道。単位円の中で $\\cos^2\\theta = 1-\\dfrac{1}{9}=\\dfrac{8}{9}$ だから $\\cos\\theta=\\dfrac{2\\sqrt{2}}{3}$。左の $3$ 辺を $3$ で割ると、右の三角形にぴったり重なる。どちらの道でも $\\cos\\theta = \\dfrac{2\\sqrt{2}}{3}$。**「1つから残りと有名角」の「図で三平方」と、この系列の「式で相互関係」は、同じ直角三角形を見ている $2$ つの言葉にすぎない**——単位円の半径 $1$ の斜辺に三平方を当てはめれば、そのまま $\\sin^2\\theta+\\cos^2\\theta=1$ になる。図と式が、同じ事実の上で合流した。",
          figure: "<<HGH_algebra1_trig_identity_01_10>>",
        },
      ],
      formulaPreview: "図の三平方でも式の相互関係でも cosθ = 2√2/3",
    },
  ],
  derivation: `**中心の問い** ｜ $\\sin$・$\\cos$・$\\tan$ のうち $1$ つ（と鋭角か鈍角か）を知っただけで、なぜ残り $2$ つまで決まる？——$3$ つは別々の量ではなく、同じ点を $3$ 通りに読んだものだとしたら？

────────

**$3$ つの関数は、$1$ つの点の $3$ つの読み方。**

「鈍角への拡張」で見たとおり、角 $\\theta$ に対応する [単位円] 上の点 $P$ の座標は $(\\cos\\theta, \\sin\\theta)$、直線 $OP$ の傾きが $\\tan\\theta$ でした。つまり $\\sin$・$\\cos$・$\\tan$ は独立な $3$ つの量ではなく、**たった $1$ 点 $P$ を「高さ」「横」「傾き」の $3$ 通りに読んだもの**。$1$ 点しか自由がないのだから、$3$ つの値は勝手には動けません。その「縛り」を式にしたのが相互関係です。

<<UNIT_CIRCLE_IDENTITY>>

**第 $1$ の式**——$P$ は半径 $1$ の円の上にいる。この条件を座標の式にすると

$$\\sin^2\\theta + \\cos^2\\theta = 1$$

（円の方程式 $x^2+y^2=1$ に $x=\\cos\\theta$、$y=\\sin\\theta$ を入れたもの。「1つから残りと有名角」の三平方——直角三角形の斜辺 $1$ に三平方を当てはめた式——と、実は同じ内容です。）

**第 $2$ の式**——傾きは 縦 ÷ 横：

$$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$$

**第 $3$ の式**——第 $1$ の式の両辺を $\\cos^2\\theta$ で割ると、$\\tan$ と $\\cos$ を直接つなぐ形が生まれます：

$$1 + \\tan^2\\theta = \\dfrac{1}{\\cos^2\\theta}$$

**ここが胚細胞**：恒等式とは「いつでも成り立つ式」（$\\theta=90°$ のときは $\\tan\\theta$ がないので、第 $2$・第 $3$ の式は $90°$ をのぞく）。いつでも成り立つからこそ、**自由度を縛る**。$1$ つの値が決まった瞬間、残りは（正負の二択を除いて）自動的に決まる——$3$ つの式は「公式」というより、単位円上の $1$ 点という事実の $3$ つの言い換えです。

**Step 1〜3：鋭角側で、縛りの使い方を身につける**

$\\sin\\theta = \\dfrac{3}{5}$ から $\\cos\\theta = \\dfrac{4}{5}$（第 $1$ の式）、逆に $\\cos\\theta$ から $\\sin\\theta$ へも同じ式で戻れる（Step 2）。さらに $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$（第 $2$ の式）を継ぎ足せば、$3$ つとも手に入る（Step 3）。

**Step 4〜5：式は大きさまで、鋭角か鈍角かが符号を選ぶ（質的変化）**

平方をほどくと必ず正負の二択が残ります。それを決めるのは式ではなく、「鈍角への拡張」で身につけた**点がどちら側にいるか**。鈍角で $\\sin\\theta=\\dfrac{3}{5}$ なら $\\cos\\theta=-\\dfrac{4}{5}$——「$1$ つの値**と鋭角・鈍角の指定**」が揃って、はじめて残りが一意に決まる。中心の問いの「（と鋭角か鈍角か）」はここで効いています。

**Step 6〜7：逆走には第 $3$ の式（逆）**

$\\tan\\theta=2$ から $\\cos\\theta$ へ戻るときは、$1+\\tan^2\\theta=\\dfrac{1}{\\cos^2\\theta}$ が近道（$\\sin$ を経由しない）。そこから $\\sin\\theta=\\tan\\theta\\times\\cos\\theta$ で $\\sin$ にも届く。$3$ 本の縛りは、どの向きにも歩ける道路網です。

**Step 8：恒等式を「見つけて置き換える」（質的変化）**

$\\sin\\theta+\\cos\\theta=\\dfrac{7}{5}$ を**両辺平方**すると、展開の中に $\\sin^2\\theta+\\cos^2\\theta$ が現れ、$1$ に置き換えられます。恒等式は「代入する式」から「式の中に見つける式」へ——使い方の質が変わる瞬間です。

**Step 9：符号を落とすと、別の角の答えになる（この系列の山場）**

象限（鋭角・鈍角）の指定を読み落として正の根だけ取ると、それは**別の角の答え**を書いてしまったことになります。恒等式が決めるのは大きさまで——鋭角か鈍角かという $1$ 点の情報が、答えそのものを分けます。

**Step 10：図と式の交差検算（合流）**

「1つから残りと有名角」の「図で三平方」と、この系列の「式で相互関係」は、単位円の半径 $1$ の直角三角形という**同じ対象**を見た $2$ つの言葉。$\\sin\\theta=\\dfrac{1}{3}$ なら、どちらの道でも $\\cos\\theta=\\dfrac{2\\sqrt{2}}{3}$ に合流します。

────────

**もっと深く** — 「忘れても導ける」ということ

$3$ 本の式は暗記リストではありません。第 $1$ の式は「$P$ が円の上にいる」こと、第 $2$ の式は「傾き＝縦÷横」、第 $3$ の式は「第 $1$ を $\\cos^2\\theta$ で割った」だけ。**忘れても、単位円の絵を描けば $1$ 分で再現できる**——これが「公式を覚える」ことの本当の姿です。

そしてこの「恒等式が自由度を縛る」という見方は、数Ⅱでそのまま名前を変えて再登場します。この系列は $0°$〜$180°$・度数の世界での相互関係——数Ⅱでは同じ式が一般角・ラジアンの世界で、$2$ 倍角や合成の土台として働き続けます。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（相互関係・象限と符号）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「$1$ つの値（と鋭角か鈍角か）で残り $2$ つまで決まるのはなぜ？」——$\\sin$・$\\cos$・$\\tan$ が [単位円] 上の**たった $1$ 点を $3$ 通りに読んだもの**だから。点 $P$ の自由度は角 $\\theta$ の $1$ つぶんしかなく、$\\sin^2\\theta+\\cos^2\\theta=1$（円の上にいる）・$\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}$（傾き＝縦÷横）という縛りが $3$ つの値を貫いている。式が決めるのは大きさまで、正負の最後の二択は鋭角か鈍角かが選ぶ——それが相互関係です。`,
};

/** TR7: 面積と余弦の図形応用——必要なのは sinθ であって θ そのものではない。 */
export const TR_COSINE_APP_SERIES: LearnerSeries = {
  id: "algebra1_trig_cosine_app_01",
  showComparedFigure: true,
  title: "面積と余弦の図形応用",
  subtitle:
    "数Ⅰ・A 三角比より — $\\cos \\rightarrow \\sin \\rightarrow$ 面積の一本道で、$3$ 辺だけの三角形の面積へ。測量の複合まで $10$ 問。",
  patternId: "TR7",
  unit: "algebra_1",
  revelationLabel:
    "面積公式に必要なのは $\\sin\\theta$ であって $\\theta$ そのものではない——だから角の度数が分からなくても、$3$ 辺さえあれば面積は必ず出せる",
  drivingQuestion:
    "$3$ 辺だけ与えられた三角形の面積は、なぜ必ず求められる？——角の具体値が分からなくても、$\\cos \\rightarrow \\sin \\rightarrow$ 面積とつなぐ一本道があるとしたら、三角比の『成果』とは何か？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "「鈍角への拡張」「三角比の相互関係」の拡張を、面積の場面で総仕上げします。$2$ 辺が $8$ と $4$、挟む角 $120°$ の三角形の面積はいくつでしょう？",
      answer: 8 * Math.sqrt(3),
      answerDisplay: "8√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "「鈍角への拡張」で鈍角の $\\sin$ は正のまま使えることを見た。「垂線で面積と余弦定理」の面積公式 $S=\\dfrac{1}{2}ab\\sin\\theta$ に、そのまま入れてよさそうな値は？",
        },
        {
          layer: 2,
          text: "挟む角が鈍角になっている。面積の公式の中で、角に関わるのはどこ？ その値を、「鈍角への拡張」ではどう読んだ？",
        },
        {
          layer: 3,
          text: "図の垂線の足は、底辺 $8$ の延長の上、三角形の外に出る。外側の角は $180°-120°=60°$ だから、赤い高さは $4\\sin 60° = 2\\sqrt{3}$。これは $4\\sin 120°$ と同じ値。だから $S = \\dfrac{1}{2}\\times8\\times4\\times\\sin 120° = 16\\times\\dfrac{\\sqrt{3}}{2} = 8\\sqrt{3}$。鈍角でも面積公式は一文字も変えずに働く——「鈍角への拡張」の成果がここでもう一度効いている。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_1>>",
        },
      ],
      formulaPreview: "S = 16 × sin120° = 8√3",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "同じ考え方で、$2$ 辺 $6$、$6$、挟む角 $60°$ の面積はいくつでしょう？",
      answer: 9 * Math.sqrt(3),
      answerDisplay: "9√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。やることは同じ公式。変わったのは角が鋭角に戻っただけ——鋭角でも鈍角でも、この公式の形は同じだったね。",
        },
        {
          layer: 2,
          text: "前題と変わったのは数値と角だけ。$\\sin 60°$ を求めて同じ公式に入れる。",
        },
        {
          layer: 3,
          text: "図では、垂線の足が底辺の中にもどった。赤い高さは $6\\sin 60° = 3\\sqrt{3}$。$S = \\dfrac{1}{2}\\times6\\times6\\times\\sin 60° = 18\\times\\dfrac{\\sqrt{3}}{2} = 9\\sqrt{3}$。足が中でも外でも、高さは「辺 × $\\sin$」。公式は鋭角・鈍角を区別しない、$1$ つの同じ形。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_2>>",
        },
      ],
      formulaPreview: "S = 18 × sin60° = 9√3",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_2>>",
      figureFolded: true,
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "面積の次は、対辺そのものを狙います。$2$ 辺 $3$、$5$、挟む角 $120°$ のとき、対辺はいくつでしょう？（「垂線で面積と余弦定理」の余弦定理を鈍角で使ってみよう）",
      answer: 7,
      answerDisplay: "7",
      unit: "",
      unknownLabel: "対辺",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は面積でなく対辺——「垂線で面積と余弦定理」の余弦定理を鈍角で使う場面。$\\cos 120°$ は負だったね。マイナス × マイナスで、補正項の符号はどうなる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが辺になったこと。鈍角の $\\cos$ の符号は。補正項 $-2ab\\cos\\theta$ は足す側に回るか。",
        },
        {
          layer: 3,
          text: "図の青い $2$ 辺 $3$・$5$ が $120°$ をはさみ、向かいの赤い辺が $c$。$c^2 = 9+25-2\\times3\\times5\\times\\left(-\\dfrac{1}{2}\\right) = 34+15 = 49$、$c=7$。垂線の足は、$3\\cos 60° = 1.5$ だけ底辺の外へ出ている（赤い点線）。足した $15$ は、この $1.5$ を使った $2\\times5\\times1.5$ のこと。負の $\\cos$ が補正項の符号を裏返し、**鈍角側では対辺が鋭角側より長く伸びる**——余弦定理も「鈍角への拡張」の拡張の恩恵をそのまま受けている。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_3>>",
        },
      ],
      formulaPreview: "c² = 34+15 = 49 → c=7",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_3>>",
      figureFolded: true,
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "矢印を逆に向けます。$3$ 辺が $3$、$5$、$7$ とすでに全部分かっているとき、辺 $3$ と $5$ の挟む角の $\\cos$ はいくつでしょう？",
      answer: -1 / 2,
      answerDisplay: "-1/2",
      unit: "",
      unknownLabel: "cos",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。「垂線で面積と余弦定理」の step7 でやった「$3$ 辺から角」と同じ向き。あのときの読み方は、今度の $3$ 辺でもそのまま使える？",
        },
        {
          layer: 2,
          text: "前題と変わったのは向きだけ。前題で使った式の中で、今度分からないのはどの文字？",
        },
        {
          layer: 3,
          text: "図の矢印は、赤い辺 $7$ から $\\theta$ へもどる向き。余弦定理を $\\cos\\theta$ について解くと $\\cos\\theta = \\dfrac{a^2+b^2-c^2}{2ab}$。$\\theta$ をはさむのは $3$ と $5$ だから、$\\cos\\theta = \\dfrac{9+25-49}{30} = \\dfrac{-15}{30} = -\\dfrac{1}{2}$。図でも、辺 $3$ は $90°$ の点線より向こう側へたおれている。**負の $\\cos$ が出てきたら、それは鈍角のサイン**——分度器なしに、$\\cos$ の符号だけで鋭角・鈍角の判定までできる。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_4>>",
        },
      ],
      formulaPreview: "cos = (9+25−49)/30 = −1/2（負→鈍角）",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_4>>",
      figureFolded: true,
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "いよいよ本題です。$3$ 辺が $7$、$8$、$9$ とだけ分かっている三角形の面積はいくつでしょう？——角の度数はどこにも書かれていません。",
      answer: 12 * Math.sqrt(5),
      answerDisplay: "12√5",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。面積公式は $\\sin\\theta$ を要求する。角の度数は分からないままで、$\\sin\\theta$ だけを手に入れる道はないだろうか——前題で $\\cos\\theta$ は出せたことを思い出そう。",
        },
        {
          layer: 2,
          text: "前題は $\\cos$ を出したところで終わった。今度は、新しい $3$ 辺で、面積まで進む。面積の公式に要るのは $\\cos$？ それとも別の値？",
        },
        {
          layer: 3,
          text: "図のように $7$ と $8$ のはさむ角を $\\theta$ とすると、向かいの辺は $9$。$\\cos\\theta = \\dfrac{49+64-81}{112} = \\dfrac{2}{7}$。ここから相互関係（「三角比の相互関係」）で $\\sin\\theta$ へ渡ると、$\\sin\\theta = \\sqrt{1-\\dfrac{4}{49}} = \\dfrac{3\\sqrt{5}}{7}$。$7$ を底辺と見ると、赤い垂線が高さで $8\\sin\\theta$。だから $S = \\dfrac{1}{2}\\times7\\times8\\times\\dfrac{3\\sqrt{5}}{7} = 12\\sqrt{5}$。角の度数は最後まで登場しない——**面積公式が本当に必要としているのは $\\sin\\theta$ という数値であって、$\\theta$ という角そのものではない**。この気づきが、この系列の核心。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_5>>",
        },
      ],
      formulaPreview: "cos→sin→S = 12√5（θの度数は不要）",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "同じ道で、$3$ 辺が $5$、$5$、$6$ の三角形の面積はいくつでしょう？",
      answer: 12,
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。やることは同じ一本道（$\\cos \\rightarrow \\sin \\rightarrow$ 面積）。変わったのは辺の組だけ。",
        },
        {
          layer: 2,
          text: "前題と変わったのは数値だけ——同じ手順をもう一度なぞる。",
        },
        {
          layer: 3,
          text: "図のように $5$ と $5$ のはさむ角を $\\theta$ とすると、向かいの辺は $6$。$\\cos\\theta = \\dfrac{25+25-36}{50} = \\dfrac{7}{25}$、$\\sin\\theta = \\sqrt{1-\\dfrac{49}{625}} = \\dfrac{24}{25}$。右の $5$ を底辺と見ると、赤い高さは $5\\sin\\theta$ だから、$S = \\dfrac{1}{2}\\times5\\times5\\times\\dfrac{24}{25} = 12$。一本道を繰り返すたびに、この手順が体に馴染んでいく。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_6>>",
        },
      ],
      formulaPreview: "cos=7/25 → sin=24/25 → S=12",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_6>>",
      figureFolded: true,
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "面積のほうから逆読みします。面積が $6$、$2$ 辺が $4$ と $3$ のとき、その挟む角の $\\sin$ はいくつでしょう？",
      answer: 1,
      answerDisplay: "1",
      unit: "",
      unknownLabel: "sin θ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題までは辺と角から面積へ進んだ。今度は、与えられているものと聞かれているものが入れかわっていない？",
        },
        {
          layer: 2,
          text: "前題と変わったのは向きだけ。前題で面積を出したときの式の中で、今度わかっていないのはどの文字？",
        },
        {
          layer: 3,
          text: "前題までの式 $S=\\dfrac{1}{2}ab\\sin\\theta$ を $\\sin\\theta$ について解くと $\\sin\\theta = \\dfrac{2S}{ab}$。$\\sin\\theta = \\dfrac{2\\times6}{4\\times3} = 1$。図で見ると、底辺 $4$ で面積 $6$ になる高さは $3$。長さ $3$ の辺は、かたむくと高さ $3$ に届かず、まっすぐ立ったとき（赤い辺）だけ届く。$\\sin\\theta=1$ になるのは $\\theta=90°$ のときだけ——面積の値そのものが、実は直角三角形だったことをこっそり教えてくれた。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_7>>",
        },
      ],
      formulaPreview: "sinθ = 2S/(ab) = 1 → θ=90°",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "道具を組み合わせます。四角形を対角線で $2$ つの三角形に分けると、一方は $2$ 辺 $5$、$12$、挟む角 $90°$、他方は $2$ 辺 $9$、$12$、挟む角 $90°$ になりました。四角形の面積はいくつでしょう？",
      answer: 84,
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は図形が四角形になった。$1$ つの三角形で使ってきた道具は、どう使えそう？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、三角形が $2$ つになったことと、求めるものが面積にもどったこと。それぞれの三角形で、挟む角はどこ？",
        },
        {
          layer: 3,
          text: "図の赤い $12$ が対角線で、両はしに $90°$ が $1$ つずつある。左の三角形も右の三角形も、この $12$ と、それに垂直な辺（$5$ と $9$）が $90°$ をはさむ。$\\sin 90°=1$ を使って、面積公式を $2$ 回当ててたすと、$S = \\dfrac{1}{2}\\times5\\times12\\times1 + \\dfrac{1}{2}\\times9\\times12\\times1 = 30+54=84$。この系列の道具は、複雑な図形でも「三角形に割って、それぞれに公式を当てる」だけで広がっていく。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_8>>",
        },
      ],
      formulaPreview: "S = 30 + 54 = 84（三角形2つに分割）",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "この系列の核をもう一度確かめます。$3$ 辺が $6$、$7$、$8$ の三角形の面積はいくつでしょう？——角の度数を求めようとして立ち止まらないこと。",
      answer: (21 * Math.sqrt(15)) / 4,
      answerDisplay: "21√15/4",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。もし「まず角を $\\theta=\\dots°$ と求めてから」と考え始めたら、それは回り道——この系列が最初から教えてきたことを思い出そう。",
        },
        {
          layer: 2,
          text: "前題までと変わったのは、また $3$ 辺だけからの面積に戻ったこと。$\\cos \\rightarrow \\sin \\rightarrow$ 面積の一本道をそのまま歩けばよい。",
        },
        {
          layer: 3,
          text: "図のように $6$ と $7$ のはさむ角を $\\theta$ とすると、向かいの辺は $8$。$\\cos\\theta = \\dfrac{36+49-64}{84} = \\dfrac{1}{4}$、$\\sin\\theta = \\sqrt{1-\\dfrac{1}{16}} = \\dfrac{\\sqrt{15}}{4}$。$6$ を底辺と見ると、赤い高さは $7\\sin\\theta$ だから、$S = \\dfrac{1}{2}\\times6\\times7\\times\\dfrac{\\sqrt{15}}{4} = \\dfrac{21\\sqrt{15}}{4}$。**$\\theta$ を求めようとして立ち止まる必要は最初から無かった**——必要なのは $\\sin\\theta$ という数値だけ。中心の問いの答えが、いま体で分かった。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_9>>",
        },
      ],
      formulaPreview: "cos=1/4 → sin=√15/4 → S=21√15/4",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "仕上げは測量への合流です。地上の $2$ 点 $A$、$B$ の距離が $6$ で、$\\angle ABH = 60°$（$H$ は塔の真下）とします。塔の高さを $h$ とすると、$A$ から見た仰角が $30°$ より $AH = h\\sqrt{3}$、$B$ から見た仰角が $45°$ より $BH = h$ です。$h$ はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "高さ h",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。地面の三角形 $ABH$ に注目すると、$3$ 辺（$AB=6$ と $AH$・$BH$）が数か $h$ の式で表せていて、$AB$ と $BH$ の挟む角が $60°$ と分かっている——これは、この系列でずっと使ってきたどの道具に持ち込める形？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、辺の長さが数値でなく $h$ の式になっていること。$\\triangle ABH$ に余弦定理を立てると、$h$ についての方程式が作れる。",
        },
        {
          layer: 3,
          text: "図の赤い三角形 $ABH$ が地面で、角 $\\angle ABH=60°$ の対辺は太い $AH$。余弦定理 $AH^2 = AB^2+BH^2-2\\cdot AB\\cdot BH\\cos 60°$ に代入すると $3h^2 = 36+h^2-2\\times6\\times h\\times\\dfrac{1}{2} = 36+h^2-6h$。整理して $2h^2+6h-36=0$、$h^2+3h-18=0$、$(h+6)(h-3)=0$ より $h=3$（正）。検算：$AH=3\\sqrt{3}$・$BH=3$ を余弦定理に戻すと $AB=6$ と一致する。**平面の測量では「タンジェントと比」の $\\tan$（仰角）が高さの式を作り、立体を平面に落とした三角形ではこの系列の余弦定理が距離をつなぐ**——ユニット全体の道具が、この $1$ 問に集まった。",
          figure: "<<HGH_algebra1_trig_cosine_app_01_10>>",
        },
      ],
      formulaPreview: "余弦定理 + 仰角の tan → h = 3",
      figureMarker: "<<HGS_algebra1_trig_cosine_app_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ $3$ 辺だけ与えられた三角形の面積は、なぜ必ず求められる？——角の具体値が分からなくても、$\\cos \\rightarrow \\sin \\rightarrow$ 面積とつなぐ一本道があるとしたら、三角比の『成果』とは何か？

────────

**面積公式が本当に必要とするのは、$\\theta$ という角ではなく $\\sin\\theta$ という数値。**

「垂線で面積と余弦定理」の面積公式 $S=\\dfrac{1}{2}ab\\sin\\theta$ をよく見ると、そこに書かれているのは角 $\\theta$ ではなく $\\sin\\theta$——**角そのものではなく、角が生む $1$ つの数値**です。だとすれば、$\\theta$ が何度かを知らなくても、$\\sin\\theta$ さえ手に入れば面積は出せるはず。

<<TRIG_SSS_TRIANGLE>>

**ここが胚細胞**：$3$ 辺だけの三角形では、角の度数を直接測る手段がありません。でも系列4の余弦定理を逆向きに使えば $\\cos\\theta$ が出て、系列6の相互関係を使えば $\\cos\\theta$ から $\\sin\\theta$ が出る。度数という**回り道**を経由せずに、$3$ 辺から面積までの**一本道**（$\\cos \\rightarrow \\sin \\rightarrow$ 面積）が最初から用意されているのです。

**Step 1〜2：拡張の成果を面積の場面で再確認**

鈍角でも鋭角でも、面積公式は同じ形のまま働く（「鈍角への拡張」「三角比の相互関係」の拡張がここでも効いている）。

**Step 3〜4：余弦定理を鈍角で、両方の向きに使う**

$2$ 辺と挟む角 $120°$ から対辺へ（Step 3）、そして逆に、$3$ 辺から角へ（Step 4）。負の $\\cos$ が出れば、それだけで「鈍角である」と分度器なしに判定できる（Step 4）——角の情報を、辺の数値だけから読み出す第一歩です。

**Step 5〜6：一本道の完成（質的変化）**

$3$ 辺だけの三角形で、$\\cos\\theta \\rightarrow \\sin\\theta \\rightarrow$ 面積と進むと、**角の度数はどこにも登場しません**。ここがこの系列の質的な転換点——「角を知らなくても、角が生む数値だけで十分」という発見です。

**Step 7：面積から逆読み**

$\\sin\\theta = \\dfrac{2S}{ab}$。面積の値そのものが、実は角の情報を隠し持っていたことが分かります。

**Step 8：道具を組み合わせて広げる**

複雑な図形も「三角形に割って、それぞれに公式を当てる」だけで面積が求まる——公式の射程が図形の複雑さに縛られません。

**Step 9：中心の問いへの答えを、もう一度体で確かめる**

$3$ 辺だけの三角形の面積を、角の度数を経由せず一本道で出す。回り道をしない、というこの系列の答えが、ここで完全な形になります。

**Step 10：ユニット全体の合流**

「タンジェントと比」の $\\tan$（測量の仰角）とこの系列の余弦定理が、$1$ つの測量問題の中で手をつなぎます。平面の場面では $\\tan$ が高さを作り、立体を平面に落とした三角形の中ではこの系列の余弦定理が距離をつなぐ——三角比ユニットの道具箱が、最後にひとつに集まる場所です。

────────

**もっと深く** — 「必要なのは、その先の数値」という考え方

この系列の発見は、実は数学のいたるところで繰り返されるパターンです。方程式を解くとき「$x$ が何か」より先に「$x^2$ の値」だけが要ることがある。統計で「元のデータ」より「平均や分散という要約値」だけが要ることがある。**問題が本当に必要としているのは、しばしば元の対象そのものではなく、そこから作られる $1$ つの数値**——$\\theta$ でなく $\\sin\\theta$ を見る目は、この考え方の三角比における最初の実例です。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（$3$ 辺から面積・余弦定理の図形応用・測量の複合問題）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「$3$ 辺だけの三角形の面積は、なぜ必ず求められる？」——面積公式が本当に必要としているのは、角 $\\theta$ そのものではなく $\\sin\\theta$ という数値だから。$3$ 辺から余弦定理で $\\cos\\theta$、相互関係で $\\sin\\theta$、面積公式で面積——角の度数という回り道を経由しない一本道が、最初から用意されている。これが三角比という道具の、いちばん実用的な成果です。`,
};

/** TR8: 正弦定理と外接円——向かい合う辺と角は外接円を介して比例する。 */
export const TR_SINE_LAW_SERIES: LearnerSeries = {
  id: "algebra1_trig_sine_law_01",
  showComparedFigure: true,
  title: "正弦定理と外接円",
  subtitle:
    "数Ⅰ・A 三角比より — 向かい合う辺と角のペアを、外接円の直径という同じものさしで結ぶ $10$ 問。",
  patternId: "TR8",
  unit: "algebra_1",
  revelationLabel:
    "向かい合う辺と角は、外接円という同じものさしを介して比例する——面積・余弦は三角形の中だけで閉じるが、正弦定理は三角形の外の円を要求する",
  drivingQuestion:
    "辺と対角のペアが、なぜ外接円の直径と同じものさしで揃う？——三角比が『三角形の中だけ』の話だと思っていたら、いつ円が必要になったか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "この単元最後の道具です。三角形で $b = 4$、$B = 120°$、$A = 30°$ のとき、辺 $a$ はいくつでしょう？",
      answer: (4 * Math.sqrt(3)) / 3,
      answerDisplay: "4√3/3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "辺 a",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "「垂線で面積と余弦定理」「面積と余弦の図形応用」の面積や余弦は、$2$ 辺と挟む角があれば三角形の中だけで閉じた。でも今回与えられているのは、辺 $b$ とその**向かい合う角** $B$、そして別の角 $A$——挟む角の情報がない。$b$ と $B$、$a$ と $A$ を同じ比で結ぶ道具は、要らないだろうか？",
        },
        {
          layer: 2,
          text: "[正弦定理] は、辺とその対角の比がどのペアでも一定になる、というもの。辺と対角のペアが $2$ 組ある。同じ比で結ぶと、$a$ はどの辺・どの $\\sin$ から出るか。",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 組は、向かい合う辺と角のペア。辺 $b$ と $B$、辺 $a$ と $A$ が同じ比 $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}$ になるので、$a = b \\times \\dfrac{\\sin A}{\\sin B} = 4 \\times \\dfrac{\\sin 30°}{\\sin 120°} = 4 \\times \\dfrac{1/2}{\\sqrt{3}/2} = \\dfrac{4}{\\sqrt{3}} = \\dfrac{4\\sqrt{3}}{3}$。$2$ 辺と挟角がなくても、**辺と対角のペアが $2$ 組**あれば辺が求まる——面積・余弦とは違う入口が開いた。",
          figure: "<<HGH_algebra1_trig_sine_law_01_1>>",
        },
      ],
      formulaPreview: "a = 4 × sin30°/sin120° = 4√3/3",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "図のように、$b = 4$、$A = 30°$、$B = 120°$、$C = 30°$ の三角形があります。辺 $c$ はいくつでしょう？",
      answer: (4 * Math.sqrt(3)) / 3,
      answerDisplay: "4√3/3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "辺 c",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ手つき「辺と対角のペア $2$ 組から、もう $1$ つの辺へ」。今回のペアは $b,B$ と $c,C$。それから、$A=C=30°$ なら、辺 $a$ と $c$ の関係は？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求める辺が $a$ から $c$ になったこと。辺 $c$ の対角はどれ？",
        },
        {
          layer: 3,
          text: "今度の赤いペアは、辺 $b$ と $B$、辺 $c$ と $C$。$\\dfrac{c}{\\sin C}=\\dfrac{b}{\\sin B}$ より $c = 4 \\times \\dfrac{\\sin 30°}{\\sin 120°} = \\dfrac{4\\sqrt{3}}{3}$。図の $A$ と $C$ はどちらも $30°$ で、$A=C$ なら $a=c$（二等辺三角形）——角が等しければ対辺も等しいという、当たり前の事実がこの比の中に含まれている。",
          figure: "<<HGH_algebra1_trig_sine_law_01_2>>",
        },
      ],
      formulaPreview: "c = 4 × sin30°/sin120° = 4√3/3",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "図のように、$b = 4$、$A = 30°$、$B = 120°$、$C = 30°$ の三角形と、その外接円があります。外接円の半径 $R$ はいくつでしょう？",
      answer: 4 / Math.sqrt(3),
      answerDisplay: "4/√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "R",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。正弦定理には、実はもう $1$ つの顔がある——比の値そのものが、外接円の何かと一致するらしい。$\\dfrac{b}{\\sin B}$ の値を、前題までに何度も計算していなかった？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが辺でなく $R$ になったこと。正弦定理の完全な形は $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}=2R$。",
        },
        {
          layer: 3,
          text: "$2R = \\dfrac{b}{\\sin B} = \\dfrac{4}{\\sin 120°} = \\dfrac{4}{\\sqrt{3}/2} = \\dfrac{8}{\\sqrt{3}}$、$R = \\dfrac{4}{\\sqrt{3}}$。この $2R$ が図の赤い直径 $AD$。直径に対する円周角だから $\\angle ACD=90°$、円に内接する四角形 $ABCD$ の向かい合う角だから $\\angle D=180°-120°=60°$。直角三角形 $ACD$ で $AD\\times\\sin 60°=4$、$\\sin 60°=\\sin 120°$ なので、$AD=\\dfrac{4}{\\sin 120°}$ となって比の値と一致する。**前題までずっと計算していた「比の値」は、実は外接円の直径だった**——それが正弦定理の全貌。",
          figure: "<<HGH_algebra1_trig_sine_law_01_3>>",
        },
      ],
      formulaPreview: "2R = b/sinB = 8/√3 → R = 4/√3",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_3>>",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "直角を含む三角形で試します。$b = 2\\sqrt{3}$、$B = 60°$、$A = 90°$ のとき、辺 $a$（直角の対辺＝斜辺）はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "斜辺 a",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ正弦定理。でも今回は $A=90°$——直角の対辺が斜辺だということは、$\\sin 90°$ の値を思い出すと、$a$ と $2R$ の関係はどうなりそう？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、直角を含むことと、求めるものが辺に戻ったこと。$A=90°$ のとき、$\\sin A$ はいくつ？ すると、比の値と辺 $a$ の関係は？",
        },
        {
          layer: 3,
          text: "$2R = \\dfrac{b}{\\sin B} = \\dfrac{2\\sqrt{3}}{\\sqrt{3}/2}=4$。$A=90°$ で $\\sin 90°=1$ だから、$a = 2R\\sin 90° = 2R = 4$。図の赤い斜辺 $a$ は、円の中心 $O$ を通っている。**直角三角形では、斜辺がそのまま外接円の直径**——直角の対辺は、円周上で見ると必ず直径になる。円が三角形の外にあることが、この一瞬だけ目に見える形で現れる。",
          figure: "<<HGH_algebra1_trig_sine_law_01_4>>",
        },
      ],
      formulaPreview: "sin90°=1 → 斜辺a = 2R = 4",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "同じ直角の特別化を、逆向きに使います。直角三角形で斜辺（外接円の直径）が $10$ のとき、$R$ はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "R",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ「直角なら斜辺＝直径」の特別化。今度は直径から半径を読むだけ——正弦定理をもう一度立てる必要はある？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、直径の値がそのまま与えられていること。直径 $=2R$ の関係だけで足りる。",
        },
        {
          layer: 3,
          text: "図のように、斜辺の真ん中が円の中心 $O$ で、$O$ から両はしまでがどちらも半径 $R$。$2R=10$、$R=5$。前題の内容を「知っていれば、正弦定理の計算すら要らない」——特別な場合を知ることは、公式を毎回使うより速い近道になる。",
          figure: "<<HGH_algebra1_trig_sine_law_01_5>>",
        },
      ],
      formulaPreview: "斜辺=直径=10 → R=5",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_5>>",
      figureFolded: true,
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "矢印を逆に向けます。$\\dfrac{a}{\\sin A} = 4$ で $a = 2$ のとき、鋭角 $A$ は何度でしょう？",
      answer: 30,
      unit: "",
      unknownLabel: "A（度）",
      variationFromPrevious: "inverse",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題までは、比の値や辺の長さを求める向きだった。今度はその逆——比の値と辺から、角そのものを言い当てる。$\\sin A$ について、この式を解き直すとどうなる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが角になったこと。直径にあたる比の値は、今度も分かっている。与えられた式の中で、まだ分からないのはどれ？",
        },
        {
          layer: 3,
          text: "$\\dfrac{a}{\\sin A}=4$ を $\\sin A$ について解くと、$\\sin A = \\dfrac{a}{4} = \\dfrac{2}{4} = \\dfrac{1}{2}$ より $A=30°$（鋭角の指定より）。図では、比の値 $4$ が赤い直径 $BD$。直角三角形 $BCD$ で $\\sin D=\\dfrac{2}{4}$、同じ弧 $BC$ に対する円周角だから $A=D$ で、確かに $\\sin A=\\dfrac{2}{4}$ になっている。外接円の情報（$2R=4$）が分かっていれば、辺 $1$ つから角が言い当てられる。",
          figure: "<<HGH_algebra1_trig_sine_law_01_6>>",
        },
      ],
      formulaPreview: "sinA = 2/4 = 1/2 → A = 30°",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "辺そのものでなく、辺の**比**が与えられる場面です。$a : b = 1 : 2$ で $B = 90°$ のとき、鋭角 $A$ は何度でしょう？",
      answer: 30,
      unit: "",
      unknownLabel: "A（度）",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は、辺の長さは $1$ つも書かれていない。あるのは比だけ。角を知るには $\\sin$ の値がほしい——向かい合う辺の比は、$\\sin$ について何かを教えてくれないだろうか？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、数でなく、辺の比が与えられたこと。$\\sin$ の値がはっきり分かるのは、$A$ と $B$ のどちら？",
        },
        {
          layer: 3,
          text: "正弦定理 $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}$ から、辺の比はそのまま $\\sin$ の比になる。図の赤い $2$ 辺の比 $a:b$ が $1:2$（図の①と②）だから、$\\sin A:\\sin B$ も $1:2$。$\\sin A = \\dfrac{1}{2}\\sin B = \\dfrac{1}{2}\\times1 = \\dfrac{1}{2}$ より $A=30°$。**辺の長さを $1$ つも知らなくても、比だけで角が決まる**——正弦定理が結んでいるのは、辺の絶対量でなく比の構造だという証拠。",
          figure: "<<HGH_algebra1_trig_sine_law_01_7>>",
        },
      ],
      formulaPreview: "a:b=1:2 → sinA = (1/2)×sin90° = 1/2 → A = 30°",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$a = 2$、$A = 30°$、$b = 2\\sqrt{3}$ のとき、$B$ は何度でしょう？（鋭角とする）",
      answer: 60,
      unit: "",
      unknownLabel: "B（度）",
      variationFromPrevious: "same",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。同じ「比から角」。今度は具体的な辺の数値から出発する——前題のように、辺のことを $\\sin$ のことへ移せるだろうか？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、比でなく辺の数値が与えられたことと、分かっている角が $A$ になったこと。辺と対角のペアは、どれとどれ？",
        },
        {
          layer: 3,
          text: "図の赤い $2$ 組、辺 $a$ と $A$、辺 $b$ と $B$ は同じ比になる。$\\dfrac{2\\sqrt{3}}{\\sin B}=\\dfrac{2}{\\sin 30°}$ より $\\sin B = 2\\sqrt{3}\\times\\dfrac{\\sin 30°}{2} = \\sqrt{3}\\times\\dfrac{1}{2}=\\dfrac{\\sqrt{3}}{2}$。鋭角の指定より $B=60°$。$2$ 辺と $1$ 角から、もう $1$ つの角が正弦定理だけで求まった。",
          figure: "<<HGH_algebra1_trig_sine_law_01_8>>",
        },
      ],
      formulaPreview: "sinB = 2√3 × sin30°/2 = √3/2 → B = 60°",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "道具を選ぶ問題です。$a = 6$、$A = 45°$ のとき、外接円の半径 $R$ はいくつでしょう？——面積公式にも余弦定理にも、$R$ を表す文字はどこにも書かれていません。$R$ を直接ふくむ式は、どれだったでしょう？",
      answer: 3 * Math.sqrt(2),
      answerDisplay: "3√2",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "R",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。「垂線で面積と余弦定理」の余弦定理・面積公式を思い出そう——それらの式のどこにも $R$ という文字は登場しない。$R$ と直接むすばれている式は、どれだっただろう？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、求めるものが角から $R$ になったことと、数。分かっているのは、辺と対角のペアが $1$ 組。このペアの比の値は、円の何と同じだった？",
        },
        {
          layer: 3,
          text: "$R$ を直接ふくむのは、正弦定理 $\\dfrac{a}{\\sin A}=2R$。$2R = \\dfrac{6}{\\sin 45°} = 6\\sqrt{2}$、$R=3\\sqrt{2}$。図の赤い直径 $BD$ が、この $6\\sqrt{2}$。直角三角形 $BCD$ で、$\\angle D=\\angle A=45°$（同じ弧 $BC$ に対する円周角）の向かいが $6$ だから、$BD\\times\\sin 45°=6$ となる。遠回りの道もある。中心角は円周角の $2$ 倍なので $\\angle BOC=90°$。三角形 $OBC$ に余弦定理を使うと $6^2=R^2+R^2-2R^2\\cos 90°=2R^2$ で、やはり $R=3\\sqrt{2}$ に届く。ただしこの道では、円の中心 $O$ を自分でかき足し、中心角に直す手間がかかる。**面積公式や余弦定理の式に $R$ は出てこない。辺と対角のペアを、円の $R$ に $1$ 本の式で直接むすぶのが正弦定理**。三角比が『三角形の中の話』にとどまらないことを、この式がはっきり見せてくれる。",
          figure: "<<HGH_algebra1_trig_sine_law_01_9>>",
        },
      ],
      formulaPreview: "2R = a/sinA = 6√2 → R = 3√2（R を直接ふくむ式を選ぶ）",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "仕上げは総合問題です。$\\sin A : \\sin B : \\sin C = \\sqrt{3} : 1 : 1$ の三角形で、外接円の半径 $R = 2$ のとき、面積はいくつでしょう？",
      answer: Math.sqrt(3),
      answerDisplay: "√3",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "面積",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。今度は正弦の比・外接円・面積の $3$ つを一列につなぐ。正弦の比は、何の比に読みかえられる？ それは、「垂線で面積と余弦定理」「面積と余弦の図形応用」で身につけた道具に橋渡しできないだろうか？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、角や辺の値でなく、$\\sin$ の比が与えられたこと。辺の比は何になる？ $3$ 辺の比だけで決まるものは？",
        },
        {
          layer: 3,
          text: "正弦の比は、そのまま辺の比になる。$a:b:c=\\sqrt{3}:1:1$ なので、$b=c=k$、$a=\\sqrt{3}k$ とおく。余弦定理で $\\cos A=\\dfrac{k^2+k^2-3k^2}{2k^2}=-\\dfrac{1}{2}$、だから $A=120°$。次に正弦定理で大きさを決めると、$a=2R\\sin A=4\\times\\dfrac{\\sqrt{3}}{2}=2\\sqrt{3}$、よって $k=2$、$b=c=2$。図の赤い $2$ 辺 $b=c=2$ と、挟む角 $A=120°$ から、面積は $S=\\dfrac{1}{2}\\times2\\times2\\times\\sin 120°=\\sqrt{3}$。**正弦（比→辺）・余弦（辺→角）・面積——単元全体の道具が、外接円という $1$ つの中心を軸に $1$ 問の中で連なった**。",
          figure: "<<HGH_algebra1_trig_sine_law_01_10>>",
        },
      ],
      formulaPreview: "正弦→辺の比(√3:1:1)→余弦でA=120°→辺(2√3,2,2)→S=√3",
      figureMarker: "<<HGS_algebra1_trig_sine_law_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 辺と対角のペアが、なぜ外接円の直径と同じものさしで揃う？——三角比が『三角形の中だけ』の話だと思っていたら、いつ円が必要になったか？

────────

**向かい合う辺と角は、外接円を介して比例する。**

「垂線で面積と余弦定理」「面積と余弦の図形応用」の面積公式と余弦定理は、どちらも三角形の**中だけ**で完結していました。辺と挟角があれば面積が出て、$3$ 辺があれば角が出る——三角形の外に出る必要は $1$ 度もありません。ところが、辺とその**向かい合う角**だけが分かっていて挟角が分からない場面（Step 1）では、これらの道具だけでは遠回りになります。辺と対角のペアを、直接むすぶ道具がほしい。ここで初めて、三角形の**外**にある図形——外接円——が登場します：

<<TRIG_CIRCUM_TRIANGLE>>

**ここが胚細胞**：三角形の各頂点を通る円（外接円）を描くと、辺 $a$ とその対角 $A$ の関係は、円周角の定理を経由して

$$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$$

という $1$ つの比に収まります。**$3$ つの辺・角のペアがバラバラの独立した関係ではなく、外接円の直径 $2R$ という共通のものさしで結ばれている**——これが正弦定理です。三角形が「中だけで閉じない」ことを、この単元で初めて教える定理でもあります。

**Step 1〜2：ペア $2$ 組から、もう $1$ つの辺へ**

挟角がなくても、辺と対角のペアが $2$ 組あれば正弦定理だけで辺が求まります。角が等しければ対辺も等しい、という当たり前の事実もこの比に含まれています。

**Step 3：比の正体は外接円の直径だった**

Step 1〜2 で繰り返し計算していた「比の値」は、実は $2R$ そのもの。正弦定理の完全な姿がここで見えます。

**Step 4〜5：直角の特別化（質的変化）**

$A=90°$ なら $\\sin A=1$ で、$a=2R$——**直角三角形の斜辺は、そのまま外接円の直径**。直角の対辺は円周上で必ず直径になる、という円周角の定理の帰結が、正弦定理の中に自然に埋め込まれています。

**Step 6〜8：逆読みと、比だけの世界**

値から角へ（Step 6）、辺の**比**だけから角へ（Step 7）——正弦定理が結んでいるのは辺の絶対量でなく、辺と角の**比の構造**そのものだと分かります。

**Step 9：円と直接むすばれた式を選ぶ（この系列の山場）**

面積公式にも余弦定理にも $R$ という文字は登場しません。$R$ を直接ふくむ式は、この単元では正弦定理だけです（円の中心をかき足して、中心角と余弦定理をつないでも $R$ は出せますが、遠回りです）。三角比が「三角形の中の話」にとどまらないことの、いちばん明確な証拠です。

**Step 10：単元全体の道具が $1$ 問に集まる（合流）**

正弦（比 → 辺）・余弦（辺 → 角の確認）・面積公式——この単元で積み上げてきた道具が、外接円という中心を軸に $1$ つの問題の中で連なります。

────────

**もっと深く** — なぜ正弦定理が最後に置かれているか

池田本のこの章は、正弦定理をあえて最後に置いています。理由はシンプルです——**面積と余弦定理は三角形の中だけで完結するが、正弦定理だけは円という外の存在を要求する**からです。測量・比・面積・角、この章で積み上げてきたすべての道具が「三角形の中」の話だったのに対し、正弦定理は初めて「三角形は円の中に住んでいる」という視点を開きます。これは数A「図形の性質」の円周角の定理と地続きであり、数Ⅱでは三角形を離れて円そのものの性質へと発展していきます。

**出典**

- 池田洋介（2023）『数学Ⅰ・A 入門問題精講 改訂版』旺文社
  — 第3章「三角比」の節構成（正弦定理・外接円との関係。正弦定理を章の最後に置く構成）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「辺と対角のペアが、なぜ外接円の直径と同じものさしで揃う？」——三角形の頂点を通る外接円を描くと、円周角の定理を通じて、どの辺・対角のペアも $2R$ という同じ比に収まるから。面積・余弦定理は三角形の中だけで閉じていたが、正弦定理だけは三角形の**外**にある円を必要とする——三角比は三角形の中だけの話ではなかった、という発見が、この単元の最後の答えです。`,
};

export const TRIG_RATIO_SERIES_LIST: LearnerSeries[] = [
  TR_TAN_RATIO_SERIES,
  TR_SINCOS_SERIES,
  TR_SPECIAL_SERIES,
  TR_AREA_COSINE_SERIES,
  TR_OBTUSE_SERIES,
  TR_IDENTITY_RATIO_SERIES,
  TR_COSINE_APP_SERIES,
  TR_SINE_LAW_SERIES,
];

