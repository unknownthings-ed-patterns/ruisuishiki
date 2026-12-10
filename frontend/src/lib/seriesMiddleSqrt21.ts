/**
 * 中学代数の鎖 第2章（体系数学2）「平方根」系列21：根号を含む式の乗法と除法。
 *
 * 背骨設計：docs/middle_sqrt_design.md §0・§1・「系列21」（Opus 5.5・2026-12-10）。
 * お手本 mirror：seriesMiddleFn16.ts（MA_FN_LINEAR_SERIES）・seriesMiddleEq12.ts。
 *
 * 章のハブ胚細胞：「√a は『2 乗すると a になる正の数』という約束ひとつ。値を書き切れない数でも、
 * その約束だけで大きさも計算も決まる」。系列21 はその一相＝かけ算・わり算は、2 乗して確かめると
 * 根号の中でまとめてよいとわかる。平方数を外に出す・中に入れる・分母から追い出す。
 *
 * 図：<<MS21_AREA>>（step1）・<<MS21_TILE>>（step4）・<<MS21_RATIONALIZE>>（step8）。
 *     <<MS21_RATIONALIZE_GLOSS>> は辞書「分母の有理化」でだけ使う（step には置かない）。
 *
 * 出典: 『改訂版 体系数学2 代数編』数研出版 第2章2節の節構成を参考。
 * 問題の値はすべてオリジナル（目録 inventory_ch1_2.md の例・練習・例題との衝突なしを確認）。
 */

import type { LearnerSeries } from "./types";

/** MA21: 根号を含む式の乗法と除法（2 乗して確かめる）。 */
export const MA_SQRT_MULDIV_SERIES: LearnerSeries = {
  id: "middle_sqrt_muldiv_01",
  title: "根号を含む式の乗法と除法（2 乗して確かめる）",
  subtitle:
    "$\\sqrt3$ も $\\sqrt{12}$ も小数では書き切れないのに、かけるとちょうどの数になる。$2$ 乗して確かめれば、根号どうしのかけ算・わり算は根号の中でまとめても分けてもよい。平方数を外へ出し、中へ入れ、分母から根号を追い出して、$\\sqrt{1512n}$ が自然数になる $n$ まで $10$ 問。",
  patternId: "MA21",
  unit: "middle",
  revelationLabel:
    "書き切れない数どうしでも、2 乗すれば「2 乗すると中の数になる」という約束だけで確かめられる。だから根号のかけ算・わり算は根号の中でまとめても分けてもよく、平方数は外へ出せ、分母の根号は消せる",
  drivingQuestion:
    "$\\sqrt2\\times\\sqrt8$ の値は書き切れない数どうしのかけ算なのに、ちょうど $4$ になる。**$2$ 乗してみれば**、根号どうしのかけ算・わり算はすべて確かめられるのでは？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "$\\sqrt3$ も $\\sqrt{12}$ も、整数や終わる小数では書き切れない数です。では、$\\sqrt3\\times\\sqrt{12}$ はどんな数でしょう？ 小数で近づけるのではなく、ちょうどの値を答えましょう。",
      answer: 6,
      unit: "",
      unknownLabel: "√3 × √12 の値",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "かけられる数も、かける数も、[平方根] の約束でしか決まっていない数。その約束を、かけ算の答えのほうにも使えないだろうか？",
        },
        {
          layer: 2,
          text: "答えを □ とおいてみよう。□ そのものはわからなくても、□ を $2$ 乗した数なら、[平方根] の約束（$2$ 乗すると根号の中の数になる）で計算できないだろうか？ □ は正の数？ 負の数？",
        },
        {
          layer: 3,
          text: "$(\\sqrt3\\times\\sqrt{12})^2=\\sqrt3\\times\\sqrt{12}\\times\\sqrt3\\times\\sqrt{12}=(\\sqrt3)^2\\times(\\sqrt{12})^2=3\\times12=36$。$2$ 乗して $36$ になる数は $6$ と $-6$。$\\sqrt3$ も $\\sqrt{12}$ も正の数なので、その積も正。だから $\\sqrt3\\times\\sqrt{12}=6$。答えは $6$。確かめ：$\\sqrt3=1.732\\ldots$、$\\sqrt{12}=3.464\\ldots$ で、積は $6.00\\ldots$。図の長方形（たて $\\sqrt3$、よこ $\\sqrt{12}$）の面積が $6$ だった。値を書き切れない数どうしでも、$2$ 乗すれば約束だけでかけ算の値が決まる——これがこの系列のテーマ。",
        },
      ],
      formulaPreview: "(√3 × √12)² = 3 × 12 = 36 → √3 × √12 = 6",
      figureMarker: "<<MS21_AREA>>",
    },
    {
      id: "step2",
      position: 2,
      questionText: "$\\sqrt5\\times\\sqrt{20}$ の値を答えましょう。",
      answer: 10,
      unit: "",
      unknownLabel: "√5 × √20 の値",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、根号の中の $2$ つの数だけ。前題で答えを $2$ 乗したとき、根号の中の数どうしはどうなった？",
        },
        {
          layer: 3,
          text: "$(\\sqrt5\\times\\sqrt{20})^2=(\\sqrt5)^2\\times(\\sqrt{20})^2=5\\times20=100$。積は正なので $\\sqrt5\\times\\sqrt{20}=10$。答えは $10$。前題と並べると、$\\sqrt3\\times\\sqrt{12}=6=\\sqrt{36}$、$\\sqrt5\\times\\sqrt{20}=10=\\sqrt{100}$。どちらも、根号の中の数をかけた $3\\times12$、$5\\times20$ の根号になっている。$a$、$b$ が正の数なら $(\\sqrt a\\times\\sqrt b)^2=ab$ で、$\\sqrt a\\times\\sqrt b$ は正なので $\\sqrt a\\times\\sqrt b=\\sqrt{ab}$。かけ算は根号の中でまとめてよい——$2$ 乗して確かめた事実。",
        },
      ],
      formulaPreview: "(√5 × √20)² = 5 × 20 = 100 → √5 × √20 = 10",
    },
    {
      id: "step3",
      position: 3,
      questionText: "$\\sqrt{48}\\div\\sqrt3$ の値を答えましょう。",
      answer: 4,
      unit: "",
      unknownLabel: "√48 ÷ √3 の値",
      variationFromPrevious: "inverse",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？ 前題で効いた方針は、今も使える？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、かけ算がわり算になったこと。わり算の答えにも、前題と同じ確かめ方は届く？",
        },
        {
          layer: 3,
          text: "$(\\sqrt{48}\\div\\sqrt3)^2=(\\sqrt{48})^2\\div(\\sqrt3)^2=48\\div3=16$。わり算の答えは正なので $\\sqrt{48}\\div\\sqrt3=4$。答えは $4$。つまり $\\sqrt{48}\\div\\sqrt3=\\sqrt{48\\div3}=\\sqrt{16}$。確かめ：$\\sqrt{48}=6.928\\ldots$、$\\sqrt3=1.732\\ldots$ で、$6.928\\div1.732=4.00\\ldots$。前題のかけ算と同じく、わり算も根号の中でまとめてよい：$a$、$b$ が正の数なら $\\sqrt a\\div\\sqrt b=\\sqrt{\\dfrac ab}$。かけ算を逆にたどったわり算も、$2$ 乗すれば約束だけで確かめられる。",
        },
      ],
      formulaPreview: "(√48 ÷ √3)² = 48 ÷ 3 = 16 → √48 ÷ √3 = 4",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "$\\sqrt{98}$ は、自然数 $a$ を使って $a\\sqrt2$（$a\\times\\sqrt2$）の形に書きかえられます。$a$ はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "a",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "Step 2 と比べてみよう。Step 2 では $2$ つの根号を $1$ つにまとめた。今は何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "Step 2 と変わったのは、計算の向き。$2$ つを $1$ つにまとめるのではなく、$1$ つの根号を、$\\sqrt2$ とのかけ算に分けて見る。分けたもう一方は、どんな数になっている？",
        },
        {
          layer: 3,
          text: "$98=49\\times2$。Step 2 の「まとめてよい」を右から左へ読むと $\\sqrt{98}=\\sqrt{49\\times2}=\\sqrt{49}\\times\\sqrt2=7\\times\\sqrt2=7\\sqrt2$。答えは $7$。確かめ：$(7\\sqrt2)^2=49\\times2=98$。図で言えば、面積 $98$ の正方形を面積 $2$ の小さな正方形でしきつめると $49$ 個、$1$ 辺に $7$ 個並ぶ。$49=7\\times7$ のように同じ数を $2$ つかけた数（[平方数]）が根号の中にあれば、その分は根号の外に出せる。まとめてよいなら、分けてもよい——同じ事実を逆向きに読んだだけ。",
        },
      ],
      formulaPreview: "√98 = √(49 × 2) = √49 × √2 = 7√2",
      figureMarker: "<<MS21_TILE>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$\\sqrt{252}=a\\sqrt7$（$a$ は自然数）となります。$a$ はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "a",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題に加わったのは、根号の中の数が大きくて、前題のように一目では分け方が見えないこと。$252$ をどこまで細かく分ければ、見えてくる？",
        },
        {
          layer: 3,
          text: "$252$ を小さい素数から順にわっていく（[素因数分解]）と、$252=2\\times2\\times3\\times3\\times7=2^2\\times3^2\\times7$。$2$ つずつそろった $2^2$ と $3^2$ が根号の外へ出る：$\\sqrt{252}=\\sqrt{2^2\\times3^2\\times7}=2\\times3\\times\\sqrt7=6\\sqrt7$。答えは $6$。確かめ：$(6\\sqrt7)^2=36\\times7=252$。前題の $49$ は一目で見えたが、$252$ の中の平方数 $36$ は、素数までばらすと「$2$ つずつそろった組」として見えてくる。どんなに大きな数でも、素因数分解すれば外へ出せる分が決まる。",
        },
      ],
      formulaPreview: "√252 = √(2² × 3² × 7) = 2 × 3 × √7 = 6√7",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$3\\sqrt6$ を $\\sqrt n$ の形（根号の外に数がない形）に書きかえます。$n$ はいくつでしょう？",
      answer: 54,
      unit: "",
      unknownLabel: "n",
      variationFromPrevious: "inverse",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "Step 4 と比べてみよう。わかっているものと、求めたいものが、どう入れかわった？",
        },
        {
          layer: 2,
          text: "Step 4 と変わったのは向きだけ。Step 4 では根号の外の数がわからなかった。今は外の数がわかっていて、根号の中の数がわからない。",
        },
        {
          layer: 3,
          text: "$3=\\sqrt9$ だから、$3\\sqrt6=\\sqrt9\\times\\sqrt6=\\sqrt{9\\times6}=\\sqrt{54}$。答えは $54$。確かめ：$(3\\sqrt6)^2=9\\times6=54$。外の数は、$2$ 乗してから根号の中へ入れる。Step 4 の $\\sqrt{98}=7\\sqrt2$ を右から左へ読んだのと同じ手つき。外へ出すのも中へ入れるのも、$2$ 乗して確かめれば同じ $1$ つの事実。",
        },
      ],
      formulaPreview: "3√6 = √9 × √6 = √54",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$\\sqrt{18}\\times\\sqrt{20}=a\\sqrt{10}$（$a$ は自然数）となります。$a$ はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "a",
      variationFromPrevious: "composite",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "Step 5 と比べてみよう。何が同じで、何が違う？ Step 2 で身につけた手順は、どこで使える？",
        },
        {
          layer: 2,
          text: "Step 5 と変わったのは、根号が $1$ つではなく、$2$ つの根号のかけ算になっていること。",
        },
        {
          layer: 3,
          text: "**道 1（まとめてから外へ）**：$\\sqrt{18}\\times\\sqrt{20}=\\sqrt{360}$。$360=2^3\\times3^2\\times5=6^2\\times10$ なので $\\sqrt{360}=6\\sqrt{10}$。**道 2（外へ出してからかける）**：$\\sqrt{18}=\\sqrt{3^2\\times2}=3\\sqrt2$、$\\sqrt{20}=\\sqrt{2^2\\times5}=2\\sqrt5$ だから $3\\sqrt2\\times2\\sqrt5=(3\\times2)\\times\\sqrt{2\\times5}=6\\sqrt{10}$。どちらの道でも $6\\sqrt{10}$。答えは $6$。道 2 は根号の中の数が小さいまま進めるので、数が大きいときに楽になる。まとめる・分ける・外へ出すを、どの順で組み合わせても同じ値に着くのは、どれも $2$ 乗して確かめた同じ事実だから。",
        },
      ],
      formulaPreview: "√18 × √20 = 3√2 × 2√5 = 6√10",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$\\dfrac{10}{\\sqrt5}$ は、自然数 $a$ を使って $a\\sqrt5$ の形に書きかえられます。$a$ はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "a",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "Step 3 も、根号でわる計算だった。今の問題と比べて、何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "Step 3 と変わったのは、わられる数 $10$ に根号がついていないこと。だから根号どうしを $1$ つにまとめられず、分母に根号が残っている。分母の根号を消すことはできないだろうか？",
        },
        {
          layer: 3,
          text: "分数は、分母と分子に同じ数をかけても大きさが変わらない。そこで $\\sqrt5$ をかけると、分母は $\\sqrt5\\times\\sqrt5=5$ になって根号が消える：$\\dfrac{10}{\\sqrt5}=\\dfrac{10\\times\\sqrt5}{\\sqrt5\\times\\sqrt5}=\\dfrac{10\\sqrt5}{5}=2\\sqrt5$。答えは $2$。このように、分母に根号を含まない形に変えることを [分母の有理化] という。**別の道（Step 3 の道）**：$10=\\sqrt{100}$ だから $\\dfrac{10}{\\sqrt5}=\\dfrac{\\sqrt{100}}{\\sqrt5}=\\sqrt{20}=\\sqrt{2^2\\times5}=2\\sqrt5$。同じ $2\\sqrt5$ に着く。分母の根号を消したのは、$(\\sqrt5)^2=5$ という約束そのもの。",
        },
      ],
      formulaPreview: "10/√5 = (10 × √5)/(√5 × √5) = 10√5/5 = 2√5",
      figureMarker: "<<MS21_RATIONALIZE>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$\\dfrac{9}{2\\sqrt3}=k\\sqrt3$ となる数 $k$ はいくつでしょう？（分数で答えてかまいません）",
      answer: 3 / 2,
      answerDisplay: "3/2",
      unit: "",
      unknownLabel: "k",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題に加わったのは、分母の根号の前に係数 $2$ がついていること。",
        },
        {
          layer: 3,
          text: "前題と同じく、分母と分子に $\\sqrt3$ をかける：$\\dfrac{9}{2\\sqrt3}=\\dfrac{9\\times\\sqrt3}{2\\sqrt3\\times\\sqrt3}=\\dfrac{9\\sqrt3}{2\\times3}=\\dfrac{9\\sqrt3}{6}=\\dfrac{3\\sqrt3}{2}$。$k=\\dfrac32$。答えは $\\dfrac32$。分母の係数 $2$ はそのまま残り、根号の部分だけが消える。最後に $\\dfrac96$ を $\\dfrac32$ に約分する。分母と分子に $2\\sqrt3$ をかけても $\\dfrac{18\\sqrt3}{12}=\\dfrac{3\\sqrt3}{2}$ で同じ。確かめ：$9\\div(2\\times1.732)=2.598\\ldots$、$1.5\\times1.732=2.598$。係数がついても、根号を消すのは $(\\sqrt3)^2=3$ の約束だけ。",
        },
      ],
      formulaPreview: "9/(2√3) = 9√3/(2 × 3) = 9√3/6 = (3/2)√3",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "$\\sqrt{1512n}$ が自然数になるような自然数 $n$ のうち、最も小さいものはいくつでしょう？",
      answer: 42,
      unit: "",
      unknownLabel: "最も小さい n",
      variationFromPrevious: "composite",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "Step 5 と比べてみよう。Step 5 では、根号の外へ出せたのはどんな部分だった？ 今は何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "Step 5 と変わったのは、根号の中に、まだ決まっていない数 $n$ をかけられること。根号が全部外れて自然数になるのは、根号の中がどんな数のとき？",
        },
        {
          layer: 3,
          text: "[素因数分解] すると $1512=2^3\\times3^3\\times7$。根号が全部外れるのは、根号の中が [平方数]——どの素数も偶数個そろっている数——のとき。$2$ は $3$ 個、$3$ は $3$ 個、$7$ は $1$ 個で、どれも $1$ 個ずつ足りない。足りない分 $2\\times3\\times7=42$ をかけると $1512\\times42=2^4\\times3^4\\times7^2=(2^2\\times3^2\\times7)^2=252^2$ で、$\\sqrt{1512\\times42}=252$。$42$ より小さい $n$ では、どれかの素数が奇数個のまま残る。答えは $42$。**2 つ目の道**：$1512=6^2\\times42$ なので $\\sqrt{1512n}=6\\sqrt{42n}$。$\\sqrt{42n}$ が自然数になる最小の $n$ は $42$。$n=1$ から順に試すと $42$ 回目まで当たらないが、素因数分解なら $1$ 回で決まる。根号が外れるかどうかは、$2$ 乗の組がそろうかどうか——$2$ 乗の約束が、ここでも答えを決めた。",
        },
      ],
      formulaPreview: "1512 = 2³ × 3³ × 7 → n = 2 × 3 × 7 = 42、√(1512 × 42) = 252",
    },
  ],
  derivation: `**中心の問い** ｜ $\\sqrt2\\times\\sqrt8$ の値は書き切れない数どうしのかけ算なのに、ちょうど $4$ になる。**$2$ 乗してみれば**、根号どうしのかけ算・わり算はすべて確かめられるのでは？

────────

**書き切れない数どうしのかけ算**

$\\sqrt3=1.7320\\ldots$、$\\sqrt{12}=3.4641\\ldots$ はどちらも小数で書き切れません。それでも、$\\sqrt3\\times\\sqrt{12}$ を $2$ 乗すると
$$(\\sqrt3\\times\\sqrt{12})^2=(\\sqrt3)^2\\times(\\sqrt{12})^2=3\\times12=36$$
で、積は正なので $\\sqrt3\\times\\sqrt{12}=6$。使ったのは、前の系列「平方根」の約束 $(\\sqrt a)^2=a$ だけです。

<<MS21_AREA>>

**ここが胚細胞**：**値がわからなくても、$2$ 乗すれば約束だけで確かめられる。** [根号] のついた数の正体は「$2$ 乗すると中の数になる正の数」という約束ひとつ。かけ算・わり算の答えを $2$ 乗すると、根号どうしの $2$ 乗が並び、約束どおり中の数に戻ります。

**Step 1〜3：まとめてよい**

$a$、$b$ が正の数のとき、$(\\sqrt a\\times\\sqrt b)^2=ab$ で、$\\sqrt a\\times\\sqrt b$ は正。だから
$$\\sqrt a\\times\\sqrt b=\\sqrt{ab},\\qquad \\sqrt a\\div\\sqrt b=\\sqrt{\\dfrac ab}$$
わり算も、$(\\sqrt a\\div\\sqrt b)^2=a\\div b$ から同じように出ます。

**Step 4〜7：外へ出す・中へ入れる**

まとめてよいなら、右から左へ読んで分けてもよい。根号の中に [平方数] があれば、その分は外へ出せます。

<<MS21_TILE>>

$$\\sqrt{98}=\\sqrt{7^2\\times2}=7\\sqrt2,\\qquad \\sqrt{252}=\\sqrt{2^2\\times3^2\\times7}=6\\sqrt7$$

平方数が一目で見えないときは [素因数分解] して、$2$ つずつそろった素数の組を探します。逆に、外の数は $2$ 乗して中へ入れられます：$3\\sqrt6=\\sqrt{9\\times6}=\\sqrt{54}$。

**同じ事実の $2$ つ目の道**：$\\sqrt{18}\\times\\sqrt{20}$ は、まとめてから外へ出しても（$\\sqrt{360}=6\\sqrt{10}$）、外へ出してからかけても（$3\\sqrt2\\times2\\sqrt5=6\\sqrt{10}$）同じ値に着きました。順番を選べるのは、どれも同じ $1$ つの事実の読み方だからです。

**Step 8〜9：分母から根号を追い出す**

<<MS21_RATIONALIZE>>

分母と分子に同じ数をかけても、分数の大きさは変わりません。分母の $\\sqrt5$ に $\\sqrt5$ をかけると $(\\sqrt5)^2=5$ で根号が消えます。
$$\\dfrac{10}{\\sqrt5}=\\dfrac{10\\sqrt5}{5}=2\\sqrt5,\\qquad \\dfrac{9}{2\\sqrt3}=\\dfrac{9\\sqrt3}{6}=\\dfrac{3\\sqrt3}{2}$$
これが [分母の有理化] です。分母に係数があっても、消すのは根号の部分だけです。

**Step 10：根号が全部外れる条件（山場）**

$\\sqrt{1512n}$ が自然数になる最小の $n$ を、$n=1,2,3,\\ldots$ と順に試すと、$42$ 回目まで当たりません。$1512=2^3\\times3^3\\times7$ と素因数分解すれば、どの素数も $1$ 個ずつ足りないことが一目でわかり、$n=2\\times3\\times7=42$ が $1$ 回で決まります。根号が全部外れるのは、中の数のどの素数も偶数個そろったとき——$2$ 乗の組がそろったときです。

────────

**もっと深く**

**忘れても導ける**

$\\sqrt a\\times\\sqrt b=\\sqrt{ab}$ を忘れたら、次の $3$ 行で作り直せます。

1. 左辺を $2$ 乗する：$(\\sqrt a\\times\\sqrt b)^2=(\\sqrt a)^2\\times(\\sqrt b)^2=ab$
2. だから $\\sqrt a\\times\\sqrt b$ は「$2$ 乗すると $ab$ になる数」。それは $\\sqrt{ab}$ か $-\\sqrt{ab}$
3. $\\sqrt a$ も $\\sqrt b$ も正なので、積も正。よって $\\sqrt a\\times\\sqrt b=\\sqrt{ab}$

外へ出す変形 $\\sqrt{k^2b}=k\\sqrt b$（$k>0$）も、右辺を $2$ 乗すると $k^2b$ になることから同じように確かめられます。迷ったら、答えを $2$ 乗して元に戻るかを見ればよいのです。

**なぜ有理化するのか**

$\\sqrt3=1.732$ として $\\dfrac1{\\sqrt3}$ のおよその値を出すには、$1\\div1.732$ という面倒なわり算が要ります。有理化した $\\dfrac{\\sqrt3}3$ なら $1.732\\div3=0.577\\ldots$ で、ずっと楽です。もう一つの理由は、**形がそろう**こと。$\\dfrac1{\\sqrt3}$、$\\dfrac{\\sqrt2}{\\sqrt6}$、$\\dfrac{\\sqrt3}3$ は見かけが違いますが、有理化して根号の中をできるだけ小さくすると、どれも $\\dfrac{\\sqrt3}3$ になります。同じ数かどうかが、形を見るだけでわかります。

**$a$、$b$ が正の数という条件**

$\\sqrt a\\times\\sqrt b=\\sqrt{ab}$ は、$a$、$b$ が正の数のときに確かめた式です。中学では負の数の平方根は考えません。高校の先で、$2$ 乗すると負になる数（虚数）を考えるようになると、$\\sqrt{-2}\\times\\sqrt{-8}$ は $\\sqrt{(-2)\\times(-8)}=\\sqrt{16}=4$ にはならず、$-4$ になります。「積が正」という手順 3 が崩れるからです。同じように、$\\sqrt{k^2b}=k\\sqrt b$ も $k$ が正のときの式です（$\\sqrt{(-3)^2}$ は $-3$ ではなく $3$）。

**この先の景色**

- 次の系列「根号を含む式の加法と減法」——たし算は根号の中でまとめられない（$\\sqrt9+\\sqrt{16}$ は $\\sqrt{25}$ にならない）。そこで $\\sqrt3$ を $1$ つの文字のように扱い、同類項・展開をそのまま使う。分母が $2$ つの項でできているときの有理化もそこで
- 高校「平方完成と解の公式」——$2$ 次方程式の解は $3\\pm2\\sqrt3$ のように根号を含むことが多い。根号の中をできるだけ小さくし、分母を有理化して答える手つきが、そのまま使われる
- 高校「数の拡張と小数」——$\\sqrt2$ のように分数で書けない数（[無理数]）。有理化は、分母を [有理数] にそろえる変形でもある

**出典**

- 『改訂版 体系数学2 代数編［中学2,3年生用］』（n.d.）数研出版
  — 第2章「平方根」2節「根号を含む式の計算」の前半の構成（積を $2$ 乗して $\\sqrt a\\sqrt b=\\sqrt{ab}$ を導く導入・根号の外の数を中へ入れる変形と、中の平方数を外へ出す変形・素因数分解を使う積の計算・分母の有理化・コラム「分母を有理化するのはどうして？」）と、「いろいろな問題」の $\\sqrt{na}$ が自然数になる条件を参考。この系列では、どの変形も「$2$ 乗して確かめる」ひとつに帰着させ、素朴に試すと $42$ 回かかる問題を山場に置いた。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「書き切れない数どうしのかけ算が、ちょうど $4$ になる。$2$ 乗してみれば、すべて確かめられるのでは？」——確かめられました。$\\sqrt2\\times\\sqrt8$ を $2$ 乗すると $2\\times8=16$、正なので $4$。この「$2$ 乗して約束 $(\\sqrt a)^2=a$ に戻す」ひとつから、根号どうしをまとめてよいこと、平方数を外へ出せること、外の数を中へ入れられること、分母の根号を消せることが、すべて出てきました。山場の $\\sqrt{1512n}$ も、根号が外れるのは $2$ 乗の組がそろうときでした。値を書き切れない数でも、約束ひとつで計算が決まる——次の系列では、その約束が**たし算**では何を許さないのかを確かめます。`,
};
