/**
 * ★チャレンジ系列（発展）。
 *
 * ローフロア・ハイシーリングのビジョンを体現する「天井」側。
 * 既存の単元の応用・複合・抽象化で、岩井さんの自己教育と
 * 上を目指す学習者のために用意する。
 *
 * MVP では「2次関数の最大最小」だけ試作。感触を見て増やす。
 */

import type { LearnerSeries } from "./types";

/**
 * VV1: f(x) = x² + bx + c の最小値。平方完成で頂点の y 座標を求める。
 * a = 1, b は偶数で答えが整数になる範囲で厳選。
 */
export const ADV_QUAD_MIN_SERIES: LearnerSeries = {
  id: "adv_quad_min_01",
  title: "2次関数の最小値",
  subtitle:
    "$f(x) = x^2 + bx + c$ の最小値を求める10問。平方完成・頂点の y 座標。",
  patternId: "VV1",
  unit: "advanced",
  revelationLabel: "最小値 = c − b²/4（頂点の y 座標）",
  drivingQuestion: "ばらけた 2 次式から、最小値はどう読む？",
  derivation: `**放物線という「お椀」の底——その高さが最小値。**

$f(x) = x^2 + bx + c$ をグラフに描くと、口が上向きに開いた **お椀のような曲線**（数学では「**下に凸（とつ）な放物線**」）になります。

<<PARABOLA_UP>>

このお椀の **底の高さ（$y$ 座標）** が、$f(x)$ の **最小値**。

「**お椀の底を、式から直接読み取れるようにしたい**」——これがこの単元の核となる問いです。

**式の形を変えれば、底が見える**

もし式が次のような形だったら、話はすぐ済みます：

$$f(x) = (x - p)^2 + q$$

$(x - p)^2$ は 2 乗だから、$x$ がどんな数でも **必ず $0$ 以上**。だから $f(x)$ は **必ず $q$ 以上**。そして $(x - p)^2 = 0$（つまり $x = p$）のとき、いちばん小さい値 $q$ になります。

**底の $y$ 座標 $= q$**——式を見るだけで答えが見える形です。

だから、私たちの $x^2 + bx + c$ を、この $(x - p)^2 + q$ の形に **書き直したい**。この書き直しを **平方完成** と呼びます。

**「平方を完成させる」とは、文字通り正方形を完成させること**

なぜ「平方を完成させる」と呼ぶのか？図で見ると一発で分かります。

<<COMPLETE_SQUARE>>

$x^2 + bx$ という式を、$x \\times x$ の **正方形** と、$x \\times b$ の **長方形** と思って描いてみます。長方形 $bx$ を **半分に切って 2 つの $x \\times (b/2)$ の長方形** にして、正方形の隣に貼り付けると——L 字形の図形になり、右下に **$(b/2) \\times (b/2)$ の正方形 1 つぶんの隙間** が残ります。

その隙間を埋めれば、辺の長さが $x + (b/2)$ の **大きな正方形** が完成する——これが「**平方完成**」という名前の由来です。

式で書くと、隙間ぶん $(b/2)^2$ を **加えて、すぐ引き戻す**：

$$x^2 + bx = \\underbrace{\\left(x + \\dfrac{b}{2}\\right)^2}_{\\text{完成した正方形}} - \\underbrace{\\left(\\dfrac{b}{2}\\right)^2}_{\\text{補ったぶんを引く}}$$

**核心の手順**

$f(x) = x^2 + bx + c$ を平方完成すると：

$$f(x) = \\left(x + \\dfrac{b}{2}\\right)^2 - \\dfrac{b^2}{4} + c = \\left(x + \\dfrac{b}{2}\\right)^2 + \\left(c - \\dfrac{b^2}{4}\\right)$$

**底の高さを読む**

$(x + b/2)^2$ はどんな $x$ でも $0$ 以上。最小はちょうど $0$ になるとき——つまり $x = -b/2$ のとき。そのときの $f(x)$ の値は、後ろの「残り」だけ：

$$\\min f(x) = c - \\dfrac{b^2}{4}$$

これが、**下に凸な放物線の底の高さ = 最小値**。

**Step 1〜9：同じ手を 9 回くり返す**

この系列の Step 1〜9 では、$x^2 + bx + c$ の $b$ と $c$ を変えながら、毎回 $c - b^2/4$ を計算しました。「**底の高さ $= c - b^2/4$**」——この公式に手が馴染んでくる繰り返しです。

ちなみに、この系列の $b$ は **すべて偶数** にしてあります。$b$ が偶数だと $b^2/4$ がきれいに割り切れて、答えが整数になるから——奇数だと分数の答えが出てしまって、計算の手応えがぼやけてしまうので、慣れる前は偶数で揃えるのがしかけです。

**Step 10：変数の記号を変えてみる——質を変える**

Step 10 だけ、変数が $x$ から $y$ に、関数名が $f$ から $g$ になっています：

$$g(y) = y^2 - 10y + 28$$

でも **仕組みはまったく同じ**。$y^2 + by + c$ の形なら、最小値は $c - b^2/4 = 28 - 25 = 3$。

**式の中身（変数の名前）にとらわれず、構造を見る**——これが数学の見方の一段深いところ。「$x$ の話」から「式の構造の話」へ視点が上がる瞬間です。

────────

**もっと深く** — 平方完成は同じ手口で、別の場所でも効く

**1 つの平方完成で、グラフの 3 つの読みどころ**

平方完成した式 $f(x) = (x + b/2)^2 + (c - b^2/4)$ からは、3 つの情報が **一度に** 読み取れます：

- **頂点（お椀の底）**：$\\left(-\\dfrac{b}{2},\\ c - \\dfrac{b^2}{4}\\right)$
- **軸の方程式**（グラフの対称軸）：$x = -\\dfrac{b}{2}$
- **$y$ 切片**：もとの式に $x = 0$ を代入して $c$

今回聞いた「最小値」は、3 つのうち **頂点の $y$ 座標**。平方完成は、放物線の **3 つの読みどころを一気に取り出す** 道具です。

**円の方程式でも、同じ平方完成**

別の単元 [円の方程式] でも、一般形 $x^2 + y^2 + lx + my + n = 0$ を **平方完成** して中心と半径を読み取ります。

**$x$ の項を $(x - a)^2$ に押し込む**——この手口は、放物線でも円でも、まったく同じ。「**ばらけた 2 次の式を、ひとかたまりの 2 乗の形に押し込む**」というのが、平方完成の **考え方の核** です。

これから何度も顔を出します——2 次関数だけでなく、円・楕円・双曲線（**2 次曲線** のすべて）、さらには微分・積分でも。

**実生活で「最小値」が問われる場面**

- **物理：放物線運動**——投げ上げた物の最高点（上向きなら最大値）、落下時刻、衝突エネルギーの最小
- **経済：利益関数**——売値と利益の関係が放物線になるとき、利益が最大／コストが最小になる点を見つける
- **設計：レンズ・橋・パラボラアンテナ**——放物線の特別な反射性質を使う
- **データの当てはめ**（**最小二乗法**）——誤差の 2 乗の和を最小にする直線・曲線を見つける

「2 次関数の最小値」は、**自然と工学のあちこちで顔を出す**、基本中の基本の道具です。`,
  steps: [
    {
      id: "step1", position: 1,
      questionText: "$f(x) = x^2 + 4x + 5$ の最小値はいくつでしょう？",
      answer: 1, unit: "", unknownLabel: "最小値",
      variationFromPrevious: null, compareWithStepId: null,
      hints: [
        { layer: 1, text: "平方完成 $f(x) = (x+2)^2 + 1$。" },
        { layer: 2, text: "最小値 = $c - b^2/4 = 5 - 4$。" },
        { layer: 3, text: "最小値は 1（$x = -2$ のとき）。" },
      ],
      formulaPreview: "5 − 16/4 = 1",
      figureMarker: "<<PARABOLA_MIN_STEP>>",
    },
    {
      id: "step2", position: 2,
      questionText: "$f(x) = x^2 + 6x + 10$ の最小値はいくつでしょう？",
      answer: 1, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前と同じ。$c - b^2/4$。" },
        { layer: 2, text: "$10 - 36/4 = 10 - 9$。" },
        { layer: 3, text: "1。" },
      ],
      formulaPreview: "10 − 36/4 = 1",
    },
    {
      id: "step3", position: 3,
      questionText: "$f(x) = x^2 - 4x + 7$ の最小値はいくつでしょう？",
      answer: 3, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "$b = -4$。$b^2 = 16$。" },
        { layer: 2, text: "$7 - 16/4$。" },
        { layer: 3, text: "3。" },
      ],
      formulaPreview: "7 − 16/4 = 3",
    },
    {
      id: "step4", position: 4,
      questionText: "$f(x) = x^2 + 8x + 20$ の最小値はいくつでしょう？",
      answer: 4, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step3",
      hints: [
        { layer: 1, text: "$20 - 64/4$。" },
        { layer: 2, text: "$20 - 16$。" },
        { layer: 3, text: "4。" },
      ],
      formulaPreview: "20 − 64/4 = 4",
    },
    {
      id: "step5", position: 5,
      questionText: "$f(x) = x^2 - 2x + 5$ の最小値はいくつでしょう？",
      answer: 4, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "$5 - 4/4$。" },
        { layer: 2, text: "$5 - 1$。" },
        { layer: 3, text: "最小値は 4（$x = 1$ のとき）。" },
      ],
      formulaPreview: "5 − 4/4 = 4",
    },
    {
      id: "step6", position: 6,
      questionText: "$f(x) = x^2 + 10x + 30$ の最小値はいくつでしょう？",
      answer: 5, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "$30 - 100/4$。" },
        { layer: 2, text: "$30 - 25$。" },
        { layer: 3, text: "5。" },
      ],
      formulaPreview: "30 − 100/4 = 5",
    },
    {
      id: "step7", position: 7,
      questionText: "$f(x) = x^2 - 6x + 11$ の最小値はいくつでしょう？",
      answer: 2, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "$11 - 36/4$。" },
        { layer: 2, text: "$11 - 9$。" },
        { layer: 3, text: "2。" },
      ],
      formulaPreview: "11 − 36/4 = 2",
    },
    {
      id: "step8", position: 8,
      questionText: "$f(x) = x^2 - 12x + 40$ の最小値はいくつでしょう？",
      answer: 4, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step7",
      hints: [
        { layer: 1, text: "$40 - 144/4$。" },
        { layer: 2, text: "$40 - 36$。" },
        { layer: 3, text: "4。" },
      ],
      formulaPreview: "40 − 144/4 = 4",
    },
    {
      id: "step9", position: 9,
      questionText: "$f(x) = x^2 + 14x + 50$ の最小値はいくつでしょう？",
      answer: 1, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "same", compareWithStepId: "step8",
      hints: [
        { layer: 1, text: "$50 - 196/4$。" },
        { layer: 2, text: "$50 - 49$。" },
        { layer: 3, text: "1。" },
      ],
      formulaPreview: "50 − 196/4 = 1",
    },
    {
      id: "step10", position: 10,
      questionText: "$g(y) = y^2 - 10y + 28$ の最小値はいくつでしょう？",
      answer: 3, unit: "", unknownLabel: "最小値",
      variationFromPrevious: "qualitative", compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "変数 y、関数名 g。仕組みは同じ。" },
        { layer: 2, text: "$28 - 100/4 = 28 - 25$。" },
        { layer: 3, text: "最小値は 3（$y = 5$ のとき）。" },
      ],
      formulaPreview: "28 − 100/4 = 3",
    },
  ],
};

/**
 * 「★ 2次関数のグラフを読む」発展系列。
 *
 * 平方完成から読み取れる3つの情報（頂点・軸・y切片）を、
 * 推理式の「同→+α→逆」変化オペレータで段階的に体感する。
 *
 * - step1-3: 頂点の x 座標 = -b/2
 * - step4-5: 頂点の y 座標 = c - b²/4
 * - step6:   軸の方程式 = x = -b/2（頂点 x 座標と同じだが「軸」として問う：+α）
 * - step7:   y 切片 = c そのもの（+α）
 * - step8:   質的変化：別の変数記号で頂点 x 座標
 * - step9-10: 逆オペレータ：頂点 (p, q) から元の式の c を逆算
 */
export const ADV_QUAD_GRAPH_SERIES: LearnerSeries = {
  id: "adv_quad_graph_01",
  title: "2次関数のグラフを読む",
  subtitle:
    "$f(x) = x^2 + bx + c$ の頂点・軸・y 切片を読み取る10問。平方完成の本領発揮。",
  patternId: "GR1",
  unit: "advanced",
  revelationLabel: "平方完成から頂点（−b/2, c−b²/4）・軸・y 切片が一度に読める",
  drivingQuestion: "6 文字の式に隠れたグラフの地図を、どう開く？",
  steps: [
    {
      id: "step1", position: 1,
      questionText: "$f(x) = x^2 + 4x + 5$ の頂点の **x 座標** はいくつでしょう？",
      answer: -2, unit: "", unknownLabel: "頂点の x 座標",
      variationFromPrevious: null, compareWithStepId: null,
      hints: [
        { layer: 1, text: "頂点の x 座標は $-b/2$。" },
        { layer: 2, text: "$b = 4$ なので $-4/2$。" },
        { layer: 3, text: "$-2$。" },
      ],
      formulaPreview: "−4/2 = −2",
      figureMarker: "<<PARABOLA_SYMMETRY>>",
    },
    {
      id: "step2", position: 2,
      questionText: "$f(x) = x^2 - 6x + 11$ の頂点の **x 座標** はいくつでしょう？",
      answer: 3, unit: "", unknownLabel: "頂点の x 座標",
      variationFromPrevious: "same", compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前と同じ。$-b/2$。" },
        { layer: 2, text: "$b = -6$ なので $-(-6)/2$。" },
        { layer: 3, text: "$3$。" },
      ],
      formulaPreview: "−(−6)/2 = 3",
    },
    {
      id: "step3", position: 3,
      questionText: "$f(x) = x^2 + 10x + 30$ の頂点の **x 座標** はいくつでしょう？",
      answer: -5, unit: "", unknownLabel: "頂点の x 座標",
      variationFromPrevious: "same", compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "$-b/2$。" },
        { layer: 2, text: "$-10/2$。" },
        { layer: 3, text: "$-5$。" },
      ],
      formulaPreview: "−10/2 = −5",
    },
    {
      id: "step4", position: 4,
      questionText: "$f(x) = x^2 + 4x + 5$ の頂点の **y 座標** はいくつでしょう？（step 1 と同じ関数で、今度は y 座標）",
      answer: 1, unit: "", unknownLabel: "頂点の y 座標",
      variationFromPrevious: "plus_alpha", compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "頂点の y 座標は $c - b^2/4$。" },
        { layer: 2, text: "$5 - 16/4 = 5 - 4$。" },
        { layer: 3, text: "$1$。" },
      ],
      formulaPreview: "5 − 4 = 1",
    },
    {
      id: "step5", position: 5,
      questionText: "$f(x) = x^2 - 6x + 11$ の頂点の **y 座標** はいくつでしょう？（step 2 と同じ関数）",
      answer: 2, unit: "", unknownLabel: "頂点の y 座標",
      variationFromPrevious: "same", compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "$c - b^2/4$。" },
        { layer: 2, text: "$11 - 36/4 = 11 - 9$。" },
        { layer: 3, text: "$2$。" },
      ],
      formulaPreview: "11 − 9 = 2",
    },
    {
      id: "step6", position: 6,
      questionText: "$f(x) = x^2 - 8x + 20$ の **軸の方程式 $x = c$** の $c$ はいくつでしょう？",
      answer: 4, unit: "", unknownLabel: "軸の x 座標",
      variationFromPrevious: "plus_alpha", compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "軸の方程式は $x = -b/2$。頂点の x 座標と同じ。" },
        { layer: 2, text: "$-(-8)/2$。" },
        { layer: 3, text: "$4$。" },
      ],
      formulaPreview: "−(−8)/2 = 4",
    },
    {
      id: "step7", position: 7,
      questionText: "$f(x) = x^2 + 6x + 7$ の **y 切片**（グラフが y 軸と交わる点の y 座標）はいくつでしょう？",
      answer: 7, unit: "", unknownLabel: "y 切片",
      variationFromPrevious: "plus_alpha", compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "y 切片は $x = 0$ を代入したときの $f$ の値。" },
        { layer: 2, text: "$f(0) = 0 + 0 + 7$。つまり定数項 $c$ そのもの。" },
        { layer: 3, text: "$7$。" },
      ],
      formulaPreview: "c = 7",
    },
    {
      id: "step8", position: 8,
      questionText: "$g(y) = y^2 + 8y + 20$ の頂点の **y 座標** はいくつでしょう？（変数も関数名も違う）",
      answer: 4, unit: "", unknownLabel: "頂点の y 座標",
      variationFromPrevious: "qualitative", compareWithStepId: "step7",
      hints: [
        { layer: 1, text: "変数記号が違うだけ。$c - b^2/4$。" },
        { layer: 2, text: "$20 - 64/4 = 20 - 16$。" },
        { layer: 3, text: "$4$。" },
      ],
      formulaPreview: "20 − 16 = 4",
    },
    {
      id: "step9", position: 9,
      questionText: "頂点 $(3, 5)$ をもつ $f(x) = x^2 + bx + c$ の **定数項 $c$** はいくつでしょう？",
      answer: 14, unit: "", unknownLabel: "定数項 c",
      variationFromPrevious: "inverse", compareWithStepId: "step8",
      hints: [
        { layer: 1, text: "頂点 $(p, q)$ なら $f(x) = (x - p)^2 + q$。展開して $c$ を読む。" },
        { layer: 2, text: "$(x - 3)^2 + 5 = x^2 - 6x + 9 + 5$。" },
        { layer: 3, text: "$c = 14$。" },
      ],
      formulaPreview: "3² + 5 = 14",
      figureMarker: "<<PARABOLA_VERTEX_3_5>>",
    },
    {
      id: "step10", position: 10,
      questionText: "頂点 $(-2, 3)$ をもつ $f(x) = x^2 + bx + c$ の **定数項 $c$** はいくつでしょう？",
      answer: 7, unit: "", unknownLabel: "定数項 c",
      variationFromPrevious: "same", compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "公式は $c = p^2 + q$。" },
        { layer: 2, text: "$(-2)^2 + 3 = 4 + 3$。" },
        { layer: 3, text: "$7$。" },
      ],
      formulaPreview: "(−2)² + 3 = 7",
    },
  ],
  derivation: `**$x^2 + bx + c$ という 6 文字の式に、グラフ全体の地図が隠れている。**

前の系列で見つけた **平方完成** という道具を使うと、その地図が一度にぱっと開きます。

<<PARABOLA_WITH_LABELS>>

$f(x) = x^2 + bx + c$ を平方完成すると：

$$f(x) = \\left(x + \\dfrac{b}{2}\\right)^2 + \\left(c - \\dfrac{b^2}{4}\\right)$$

この形を眺めると、グラフの **3 つの読みどころ** が一度に見えます：

| 読みたいもの | 答え | どうして？ |
|---|---|---|
| **頂点（お椀の底）** | $\\left(-\\dfrac{b}{2},\\ c - \\dfrac{b^2}{4}\\right)$ | $(x+b/2)^2 = 0$ となる点が底 |
| **軸の方程式**（縦の対称軸） | $x = -\\dfrac{b}{2}$ | 頂点を通る縦の直線 |
| **$y$ 切片**（$y$ 軸との交点） | $c$ | $x = 0$ を代入すれば残るのは $c$ |

**1 つの平方完成で、グラフの「形」も「位置」もすべて確定する**——これが平方完成の本領です。

**Step 1〜3：頂点の $x$ 座標を 3 連発**

最初の 3 問は、同じ $-b/2$ の計算を繰り返しました。$b = 4 \\Rightarrow -2$、$b = -6 \\Rightarrow 3$、$b = 10 \\Rightarrow -5$。**符号に気をつける** だけで答えが出る——手に馴染ませる繰り返しです。

**Step 4〜5：頂点の $y$ 座標——もう一つの読みどころ**

Step 4・5 では、**同じ関数** に対して今度は $y$ 座標を聞きました。同じ平方完成から **別の数** が読める——これは「+α」の変化。新しい計算ではなく、**同じ景色の別の場所** を見ているだけ。

**Step 6：軸の方程式**

軸は **頂点を通る縦の直線**。だから頂点の $x$ 座標 $-b/2$ がそのまま「軸の $x$」になります。Step 1〜3 と答えの導き方は同じだけど、**「軸」という新しい名前** で同じ場所を見ている——もう一段の「+α」。

**Step 7：$y$ 切片**

「$y$ 軸と交わる点の $y$ 座標」は、$x = 0$ を代入した値。$f(0) = 0 + 0 + c = c$——**定数項 $c$ そのもの**。

平方完成しなくても見える、シンプルな読み。でも「3 つの読みどころ」の 1 つとして、ここに並べる意味があります。

**Step 8：別の文字で書かれていても、構造は同じ**

$g(y) = y^2 + 8y + 20$。変数名が違っても、$y^2 + by + c$ の形なら、頂点の $y$ 座標は同じく $c - b^2/4 = 20 - 16 = 4$。

**式の構造を見る——変数名にとらわれない数学の眼差し**。前の系列（最小値）の Step 10 と同じ問いかけです。

**Step 9〜10：逆向きに歩く——頂点から式を作る**

ここが大きな質的変化。問いの向きを **逆** にします：**頂点 $(p, q)$ から、元の式 $x^2 + bx + c$ の $b, c$ を逆算する**。

頂点が $(p, q)$ なら、平方完成された形は：

$$f(x) = (x - p)^2 + q$$

これを展開すると：

$$f(x) = x^2 - 2px + (p^2 + q)$$

つまり：

$$b = -2p, \\quad c = p^2 + q$$

頂点さえ知っていれば、$b$ と $c$ が両方とも逆算できる。**グラフから式が読み取れる** ということです。

**「グラフを読む」とは何か——この系列の景色**

ふつう「グラフを描く」は **式 → 図** の方向ですが、平方完成の力を借りると：

- **式 → 頂点・軸・$y$ 切片**：頭の中にグラフの輪郭が描ける
- **頂点 → 式**：グラフから式を逆算できる

両方向を歩けるようになる——これが、$x^2 + bx + c$ という 6 文字の式に隠されていた、**グラフ全体の地図** です。

**「式とグラフは、同じものの 2 つの顔」**——平方完成は、その 2 つの顔を行き来する翻訳機です。

────────

**もっと深く** — グラフ読み取りの先

**$x^2$ の係数が $1$ でない場合**：$f(x) = ax^2 + bx + c$ なら、頂点の $y$ 座標は

$$c - \\dfrac{b^2}{4a}$$

になり、お椀の **開き具合** も $a$ で決まります（$a > 0$ なら下に凸、$a < 0$ なら上に凸、$|a|$ が大きいほど狭いお椀）。

**$2$ 次方程式の解との関係**：$x^2 + bx + c = 0$ の解は、グラフが $x$ 軸と交わる点の $x$ 座標——**判別式** $b^2 - 4c$ が、頂点の $y$ 座標と直接結びついています（$b^2/4 - c < 0$ なら底が $x$ 軸より上 → 解なし）。

**最大・最小問題への応用**：実生活の最適化問題（利益・面積・速度など）の多くは、$2$ 次関数の最大／最小として定式化されます。平方完成で頂点を読めるなら、それがそのまま答えになる場面が多い。

**微分との出会い**：高校 3 年で出会う **微分** では、$f'(x) = 0$ となる $x$ が極値の候補。$f(x) = x^2 + bx + c$ なら $f'(x) = 2x + b = 0$ より $x = -b/2$——平方完成で見つけた頂点と **完全に一致**。

**$2$ つの違う道具が、同じ答えを返す**——数学の美しい一致のひとつです。`,
};

/**
 * 「★ 直線の方程式を読む」発展系列。
 * 数Ⅱ・B「図形と方程式」第3章の中核 — 傾き・切片・中点・垂直。
 *
 * - step1-3: 2点を通る直線の傾き（基本原形・同）
 * - step4:   同じ2点の直線の y 切片（+α）
 * - step5:   点 (a, b) と傾き m から y 切片（同パターン）
 * - step6:   ある直線と平行で点を通る直線の y 切片（+α）
 * - step7:   2点の中点の x 座標（+α）
 * - step8:   同じ2点の中点の y 座標（同）
 * - step9:   傾き m に垂直な直線の傾き（逆／小数 0.5 等を許容）
 * - step10:  質的変化：別変数名 or 別場面
 */
export const ADV_LINE_EQUATION_SERIES: LearnerSeries = {
  id: "adv_line_equation_01",
  title: "直線の方程式を読む",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 傾き・切片・中点・垂直、垂直×切片の複合まで 11 問。",
  patternId: "LN1",
  unit: "advanced",
  revelationLabel: "傾き＝yの差／xの差。中点＝平均。垂直＝傾きの積が −1",
  drivingQuestion:
    "たった 1 本の式 $y=mx+n$ が平面の直線を完全に決めてしまうのはなぜ？ 図形と式は、どこまで翻訳しあえる？",
  steps: [
    {
      id: "step1", position: 1,
      questionText: "2点 $(1, 2)$ と $(3, 8)$ を通る直線の **傾き** はいくつでしょう？",
      answer: 3, unit: "", unknownLabel: "傾き",
      variationFromPrevious: null, compareWithStepId: null,
      hints: [
        { layer: 1, text: "2 点を結ぶ直線の「かたむき」を数にするには、何を見ればいい？ $x$ が進むあいだに $y$ がどれだけ上がるか——その [割合] を考えてみよう（小5で習った割合だね）。" },
        { layer: 2, text: "$x$ は $1$ から $3$ へ、$y$ は $2$ から $8$ へ。$x$ の増えぶんと $y$ の増えぶん、それぞれいくつ？ その比がかたむき。" },
        {
          layer: 3,
          text:
            "図の赤い階段は、横が $x$ の差 $3 - 1 = 2$、縦が $y$ の差 $8 - 2 = 6$。かたむき＝$y$ の差 ÷ $x$ の差 ＝ $\\dfrac{y_2 - y_1}{x_2 - x_1}$ だから、$\\dfrac{8 - 2}{3 - 1} = \\dfrac{6}{2} = 3$。$x$ が $1$ 進むごとに $y$ が $3$ 上がるという意味。",
          figure: "<<HGH_adv_line_equation_01_1>>",
        },
      ],
      formulaPreview: "(8−2)/(3−1) = 3",
      figureMarker: "<<HGS_adv_line_equation_01_1>>",
    },
    {
      id: "step2", position: 2,
      questionText: "2点 $(2, 5)$ と $(5, 11)$ を通る直線の **傾き** はいくつでしょう？",
      answer: 2, unit: "", unknownLabel: "傾き",
      variationFromPrevious: "same", compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前題（傾きを出す）と比べてみよう。やることは同じ「$y$ の差 ÷ $x$ の差」。変わったのは？" },
        { layer: 2, text: "前題と同じく差の比。座標だけ $(2,5),(5,11)$ に変わった。$y$ の増えぶん・$x$ の増えぶんは？" },
        {
          layer: 3,
          text:
            "前題と同じ。図の赤い階段は、横が $5 - 2 = 3$、縦が $11 - 5 = 6$。$\\dfrac{11 - 5}{5 - 2} = \\dfrac{6}{3} = 2$。",
          figure: "<<HGH_adv_line_equation_01_2>>",
        },
      ],
      formulaPreview: "(11−5)/(5−2) = 2",
    },
    {
      id: "step3", position: 3,
      questionText: "2点 $(0, 4)$ と $(3, -2)$ を通る直線の **傾き** はいくつでしょう？",
      answer: -2, unit: "", unknownLabel: "傾き",
      variationFromPrevious: "same", compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "前題と比べてみよう。同じく傾き。今回は $y$ が $4$ から $-2$ へ下がっている——傾きの符号はどうなりそう？" },
        { layer: 2, text: "$y$ が減って $x$ が増えると、差の比はプラス？マイナス？ 右下がりの直線をイメージして。" },
        {
          layer: 3,
          text:
            "図の赤い階段は、横に $3$ 進むあいだに $6$ 下がる。$\\dfrac{-2 - 4}{3 - 0} = \\dfrac{-6}{3} = -2$。$y$ が下がる分、傾きは負——右下がりの直線。",
          figure: "<<HGH_adv_line_equation_01_3>>",
        },
      ],
      formulaPreview: "(−2−4)/(3−0) = −2",
    },
    {
      id: "step4", position: 4,
      questionText: "2点 $(1, 2)$ と $(3, 8)$ を通る直線の **y 切片** はいくつでしょう？（step 1 と同じ2点で、今度は切片）",
      answer: -1, unit: "", unknownLabel: "y 切片",
      variationFromPrevious: "plus_alpha", compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "座標は step1（$(1,2),(3,8)$）と同じ。でも今度は「傾き」でなく「$y$ 切片」を聞いている。切片は直線のどこ？" },
        { layer: 2, text: "$y$ 切片は直線が $y$ 軸（$x=0$）と交わる高さ。step1 で傾き $3$ は分かっている。これと通る点を、直線の式にどう使う？" },
        {
          layer: 3,
          text:
            "傾き $m=3$（step1）だから、図の赤い階段のように、点 $(1,2)$ から左へ $1$ 戻ると $3$ 下がって、$y$ 軸の $2 - 3 = -1$ に着く。式では、$y = 3x + n$ に通る点 $(1,2)$ を代入して $2 = 3 \\cdot 1 + n$、$n = -1$。点と傾きが分かれば切片は出る。",
          figure: "<<HGH_adv_line_equation_01_4>>",
        },
      ],
      formulaPreview: "2 = 3·1 + n → n = −1",
    },
    {
      id: "step5", position: 5,
      questionText: "点 $(2, 5)$ を通り、傾き $3$ の直線の **y 切片** はいくつでしょう？",
      answer: -1, unit: "", unknownLabel: "y 切片",
      variationFromPrevious: "same", compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "前題（切片を出す）と比べてみよう。やり方は同じ。今回は最初から傾き $3$ が与えられている——前題で step1 から傾きを持ってきた手間が省けるね。" },
        { layer: 2, text: "変わったのは、傾きのもらい方と、通る点の座標。通る点が $(1, 2)$ から $(2, 5)$ へ動いても、$y$ 軸に着く高さを知るための考え方は、前題のまま使える？" },
        {
          layer: 3,
          text:
            "図の赤い階段のように、点 $(2,5)$ から左へ $2$ 戻ると $3 \\cdot 2 = 6$ 下がって、$y$ 軸の $-1$ に着く。式では $5 = 3 \\cdot 2 + n$ より $n = -1$。前題と同じく点を代入して切片を出すだけ。傾きも切片も前題と同じなので、じつは前題と同じ直線。",
          figure: "<<HGH_adv_line_equation_01_5>>",
        },
      ],
      formulaPreview: "5 = 6 + n → n = −1",
    },
    {
      id: "step6", position: 6,
      questionText: "$y = 2x + 7$ に **平行** で、点 $(1, 5)$ を通る直線の **y 切片** はいくつでしょう？",
      answer: 3, unit: "", unknownLabel: "y 切片",
      variationFromPrevious: "plus_alpha", compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "前題と比べてみよう。今回は「$y = 2x + 7$ に平行」という条件が増えた。平行な直線どうしで、変わらないものは何だろう？" },
        { layer: 2, text: "平行＝同じ向き。だと傾きはどうなる？ 傾きが分かれば、あとは前題と同じ「点を代入して切片」。" },
        {
          layer: 3,
          text:
            "図の $2$ つの赤い階段は、どちらも横 $1$・縦 $2$。平行なら傾きは同じで $m = 2$。$y = 2x + n$ に $(1,5)$ を代入して $5 = 2 \\cdot 1 + n$、$n = 3$。",
          figure: "<<HGH_adv_line_equation_01_6>>",
        },
      ],
      formulaPreview: "5 − 2·1 = 3",
      figureMarker: "<<HGS_adv_line_equation_01_6>>",
      figureFolded: true,
    },
    {
      id: "step7", position: 7,
      questionText: "2点 $(1, 5)$ と $(7, -1)$ の **中点の x 座標** はいくつでしょう？",
      answer: 4, unit: "", unknownLabel: "中点の x 座標",
      variationFromPrevious: "plus_alpha", compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "ここまでは傾き・切片の話だった。今度は「中点」——[中点] は数直線でやった『2 数の [平均]』そのもの。平面では $x$ 座標だけ取り出して、どう出せそう？" },
        { layer: 2, text: "真ん中＝平均。$x$ 座標 $1$ と $7$ の真ん中は？（数直線の中点と同じ発想）" },
        {
          layer: 3,
          text:
            "図のように中点 $M$ を $x$ 軸に下ろすと、$1$ と $7$ の真ん中、どちらからも $3$ の所に着く。中点は両端の平均。$\\dfrac{1 + 7}{2} = 4$。",
          figure: "<<HGH_adv_line_equation_01_7>>",
        },
      ],
      formulaPreview: "(1+7)/2 = 4",
      figureMarker: "<<MIDPOINT_STEP7>>",
    },
    {
      id: "step8", position: 8,
      questionText: "2点 $(1, 5)$ と $(7, -1)$ の **中点の y 座標** はいくつでしょう？（step 7 と同じ2点）",
      answer: 2, unit: "", unknownLabel: "中点の y 座標",
      variationFromPrevious: "same", compareWithStepId: "step7",
      hints: [
        { layer: 1, text: "前題（中点の $x$）と比べてみよう。今度は $y$ 座標。やり方は変わる？" },
        { layer: 2, text: "前題と同じく平均。今度は $y$ 座標 $5$ と $-1$ で。$x$ と $y$ は別々に真ん中を取るだけ。" },
        {
          layer: 3,
          text:
            "今度は図のように $y$ 軸にうつすと、$5$ と $-1$ の真ん中、どちらからも $3$ の所に着く。$\\dfrac{5 + (-1)}{2} = 2$。中点は $x$・$y$ をそれぞれ平均するだけ。",
          figure: "<<HGH_adv_line_equation_01_8>>",
        },
      ],
      formulaPreview: "(5+(−1))/2 = 2",
    },
    {
      id: "step9", position: 9,
      questionText: "傾き $2$ の直線に **垂直** な直線の傾きはいくつでしょう？（分数または小数で）",
      answer: -0.5, unit: "", unknownLabel: "垂直な直線の傾き",
      variationFromPrevious: "inverse", compareWithStepId: "step8",
      hints: [
        { layer: 1, text: "ここで「垂直」が出てきた。これまでは1本の直線の中の話。今度は2本の直線の関係——垂直な2直線の傾きには、どんな関係がありそう？" },
        { layer: 2, text: "垂直だと、片方が急なほどもう片方はゆるい、と向きが逆になる。傾き $2$ に対して、符号と大小はどう変わりそう？" },
        {
          layer: 3,
          text:
            "図の青い階段（右へ $1$・上へ $2$）を $90°$ まわすと、赤い階段（上へ $1$・左へ $2$）になる。だから垂直な直線の傾きは $\\dfrac{1}{-2} = -\\dfrac{1}{2}$（$-0.5$）。つまり、横と縦が入れかわり、向きが $1$ つ反対になる——「ひっくり返して符号を変える」。式で言えば、垂直な2直線は傾きの積が $-1$：$m \\cdot m' = -1$。$2 \\cdot m' = -1$ より $m' = -\\dfrac{1}{2}$。",
          figure: "<<HGH_adv_line_equation_01_9>>",
        },
      ],
      formulaPreview: "−1 / 2 = −1/2",
      figureMarker: "<<HGS_adv_line_equation_01_9>>",
    },
    {
      id: "step10", position: 10,
      questionText: "傾き $-4$ の直線に **垂直** な直線の傾きはいくつでしょう？（分数または小数で）",
      answer: 0.25, unit: "", unknownLabel: "垂直な直線の傾き",
      variationFromPrevious: "qualitative", compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "前題（垂直の傾き）と比べてみよう。やり方は同じ。今回は元の傾きが $-4$ と負。垂直の傾きの符号はどうなる？" },
        { layer: 2, text: "変わったのは、もとの直線が右下がりになったことと、かたむきの急さ。前題で直線を $90°$ まわしたとき、右上がりの線はどちら向きになった？ 右下がりの線をまわしたら、どうなりそう？" },
        {
          layer: 3,
          text:
            "図の青い階段（右へ $1$・下へ $4$）を $90°$ まわすと、赤い階段（上へ $1$・右へ $4$）になる。式では $-4 \\cdot m' = -1$ より $m' = \\dfrac{1}{4}$（$0.25$）。元が負なら垂直は正。前題と同じ『ひっくり返して符号を変える』。",
          figure: "<<HGH_adv_line_equation_01_10>>",
        },
      ],
      formulaPreview: "−1 / (−4) = 1/4",
    },
    {
      id: "step11", position: 11,
      questionText:
        "$y = 2x + 7$ に **垂直** で、点 $(2, 5)$ を通る直線の **y 切片** はいくつでしょう？",
      answer: 6, unit: "", unknownLabel: "y 切片",
      variationFromPrevious: "composite", compareWithStepId: "step10",
      hints: [
        { layer: 1, text: "step 9・10（垂直の傾き）と step 5・6（切片の出し方）を思い出そう。今回はその合わせ技——垂直な直線の切片を求める。" },
        {
          layer: 2,
          text:
            "前題は傾きを答えて終わりだった。今回は、もとの直線が式で与えられ、通る点も加わって、聞かれるのは切片。step6 も「もとの直線の式」と「通る点」から切片を出した——そのときと、傾きの決まり方はどう違う？",
        },
        {
          layer: 3,
          text:
            "$y=2x+7$ に垂直なら傾きは $-\\dfrac{1}{2}$（積が $-1$）。だから図の赤い階段のように、点 $(2,5)$ から左へ $2$ 戻ると $1$ 上がって、$y$ 軸の $6$ に着く。式では $y=-\\dfrac{1}{2}x+n$ に $(2,5)$ を代入して $5 = -1 + n$、$n = 6$。「垂直（質的変化）」＋「点代入で切片（＋α）」の複合。",
          figure: "<<HGH_adv_line_equation_01_11>>",
        },
      ],
      formulaPreview: "m'=−1/2; 5 = −1/2·2 + n → n = 6",
      figureMarker: "<<HGS_adv_line_equation_01_11>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ たった 1 本の式 $y=mx+n$ が平面の直線を完全に決めてしまうのはなぜ？ 図形と式は、どこまで翻訳しあえる？

────────

**地図に 2 つの目印があれば、その 2 点を結ぶ「道」がぴったり 1 本に決まる。**

平面上の直線も同じ。**通る 2 点** が決まれば、直線は 1 本に確定します。あるいは **1 点と方向（かたむき）** が分かっても、同じく 1 本に決まります。

「**2 点で決まる**」あるいは「**1 点とかたむきで決まる**」——直線とは、そういう **少ない情報で完全に決まる図形** です。

**直線の方程式の [標準形]** $y = mx + n$

ここで $m$ が **傾き**、$n$ が **$y$ 切片**（直線が $y$ 軸と交わる点の $y$ 座標）。$x = 0$ を代入すれば $y = n$——式から直接読めます。

**傾きの正体——「$x$ が $1$ 増えたら $y$ がどれだけ増えるか」**

「傾き $m$」って具体的に何でしょう？$y = mx + n$ で $x$ を $1$ 増やすと、$y$ は $m$ 増えます。つまり $m$ は **「$x$ の単位変化 $1$ に対する $y$ の変化量」**。

$2$ 点が分かれば、傾きはこう計算できます：

<<LINE_SLOPE>>

$$m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{y \\text{ の差}}{x \\text{ の差}}$$

「$x$ がいくつ進むあいだに、$y$ がいくつ上がる（下がる）か」という **比** を見ているだけ。

**Step 1〜3：傾きを 3 連発**

最初の $3$ 問は、毎回同じ「$y$ の差 $\\div$ $x$ の差」を計算しました。Step 3 では片方の $y$ が大きい数字から小さい数字へ → **傾きが負** になる、を確かめました。

「直線が右下がりなら傾きが負」——これは式と図の対応の **第 $1$ の翻訳** です。

**Step 4〜5：傾きが分かったら、切片を読む**

傾き $m$ が決まったあと、$y = mx + n$ の $n$（切片）を求めるには、**直線が通る $1$ 点** の座標を代入すればいい。

たとえば点 $(a, b)$ を通るなら：

$$b = ma + n \\quad\\Longrightarrow\\quad n = b - ma$$

直線が通る $1$ 点と傾きが決まれば、切片は必ず出ます。

**Step 6：平行な直線——傾きが同じ**

ある直線と **平行** な直線は、**傾きが同じ**。「同じ方向を向いた線」だから、当然といえば当然。

だから「$y = 2x + 7$ と平行で点 $(1, 5)$ を通る直線」を作るには、$m = 2$ を固定して、$5 = 2 \\cdot 1 + n$ から $n = 3$。

**Step 7〜8：中点は『平均』**

線分 $AB$ の中点 $M$ の座標は、**両端の平均**：

$$M = \\left(\\dfrac{x_1 + x_2}{2},\\ \\dfrac{y_1 + y_2}{2}\\right)$$

$x$ も $y$ も別々に「真ん中」を取るだけ。これは数直線で「両端の真ん中」を考える発想を、$x$ 軸と $y$ 軸に **独立に** 適用したもの。

**平面の話を、数直線の話 $2$ つに分解する**——これも座標幾何の便利さです。

**Step 9〜10：垂直な直線——傾きの積が $-1$**

ここが質的変化。**$2$ 直線が垂直なら、傾きの積が $-1$**：

$$m \\cdot m' = -1$$

つまり片方の傾きを $m$ とすると、もう片方は $m' = -\\dfrac{1}{m}$。

覚えやすい言葉だと **「片方の傾きを『ひっくり返して符号を変える』」**：

- $m = 2$ → 垂直の傾きは $-\\dfrac{1}{2}$
- $m = -4$ → 垂直の傾きは $\\dfrac{1}{4}$

**整数の傾きでも、垂直な直線の傾きはほとんど分数（小数）になる** ことに注目してください。

中点と垂直の $2$ つを合わせると、線分の中点を通り、その線分に垂直な直線——[垂直二等分線] が引けます。

**この系列で歩いた『直線の読み方』地図**

| 読み方 | 公式 |
|---|---|
| 2 点から傾き | $m = (y_2 - y_1) / (x_2 - x_1)$ |
| 点と傾きから $y$ 切片 | $n = b - ma$ |
| 平行な直線 | 傾きが同じ |
| 線分の中点 | 両端の平均 |
| 垂直な直線 | $m \\cdot m' = -1$ |

直線の方程式は、たった $5$ つの読み方で **「点・傾き・切片・中点・垂直」** の関係を全て記述できます。

**この系列の景色**：$y = mx + n$ という $6$ 文字の式が、平面上で $1$ 本の直線を完全に決める仕組み——これが **「図形と方程式」** という単元の名前の本当の意味です。

────────

**もっと深く** — 直線を表す式のいろいろな顔

**一般形と標準形**：直線は $y = mx + n$ のほかにも、$ax + by + c = 0$ の **一般形** で書けます。これは 「点と直線の距離」 や [円の方程式] で使った形と同じ。式の見た目が違っても、表しているのは同じ直線です。

**傾きが定義できない直線**：$y$ 軸に平行な直線 $x = k$ は、$x$ の変化が $0$ なので「傾き $=$ $y$ の差 $\\div 0$」となって計算できません。こういう直線は $y = mx + n$ では書けないので、一般形 $x + 0 \\cdot y - k = 0$（$y$ の係数 $0$）で書きます。

**$3$ 点が一直線上にあるか**：$3$ 点 $A, B, C$ が一直線上にあるかは、「$AB$ の傾きと $AC$ の傾きが等しいか」で判定できます。**目で確かめなくても、座標から計算で出る**——これが座標幾何の力。

**直線と直線の交点**：$2$ 本の直線の方程式を **連立** して解けば、交点の座標が出ます。$2$ 直線が平行（傾きが同じ）だと連立に解がなく、垂直なら必ず $1$ 点で交わる。

**ベクトルと直線**：方向（傾き）の話を **ベクトル** で書き直すと、$3$ 次元の空間にもそのまま拡張できます。「方向ベクトル」と「通る点」で直線が決まる——形は変わっても、考え方の核は同じ **「$1$ 点と $1$ 方向で道が決まる」** です。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $3$ 章「図形と方程式」の直線の単元構成（$2$ 点から傾き $\\to$ 点と傾きから $y$ 切片 $\\to$ 平行 $\\to$ 線分の中点 $\\to$ 垂直＝傾きの積が $-1$）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「たった 1 本の式 $y=mx+n$ が平面の直線を完全に決めてしまうのはなぜ？」——$m$（[傾き]）が直線の「向き」を、$n$（[切片]）が「位置」を、それぞれ 1 つに固定するから。そして傾き・切片・[中点]・[垂直]・平行は、すべて **座標の計算だけ**で——定規もコンパスも使わずに——読める。**図形と式は翻訳しあえる**。これが「図形と方程式」という単元名の意味であり、円も軌跡も領域も、この翻訳の上に建つ。`,
};

/**
 * 「★ 点と直線の距離」発展系列。
 * 数Ⅱ・B「図形と方程式」の中核公式：d = |ax₀+by₀+c| / √(a²+b²)。
 *
 * 整数答えに収まるよう、分母が整数になるピタゴラス数の組
 * （3,4,5）（5,12,13）（8,15,17）（6,8,10）を利用。
 *
 * - step1-3: 基本原形と同（材料置換）
 * - step4-6: 同（別のピタゴラス数の組）
 * - step7:   負数や原点以外の点を含む組合せ
 * - step8:   さらに大きい数（8,15,17 の組）
 * - step9:   質的変化：水平直線への距離（直感的解釈）
 * - step10:  応用：三角形 ABC の面積（点と直線の距離の応用）
 */
export const ADV_POINT_LINE_DISTANCE_SERIES: LearnerSeries = {
  id: "adv_point_line_distance_01",
  title: "点と直線の距離",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 公式 $d = |ax_0+by_0+c|/\\sqrt{a^2+b^2}$ を10問。",
  patternId: "LN8",
  unit: "advanced",
  revelationLabel: "d = |ax₀ + by₀ + c| ÷ √(a² + b²)",
  drivingQuestion: "垂線の足の座標を計算せずに、距離は出せないか？",
  steps: [
    {
      id: "step1", position: 1,
      questionText: "直線 $3x - 4y - 9 = 0$ と点 $(1, 6)$ の距離はいくつでしょう？",
      answer: 6, unit: "", unknownLabel: "距離 d",
      variationFromPrevious: null, compareWithStepId: null,
      hints: [
        { layer: 1, text: "点から直線までの距離って、どこを測る？ 直線にまっすぐ（垂直に）降りた一番近い長さだよね。それを、垂線の足を求めずに出せないかな？" },
        { layer: 2, text: "点の座標を直線の式の左辺に入れると、その点が直線からどれだけ「ずれて」いるかが値に出る。それが使えそう？" },
        {
          layer: 3,
          text:
            "図の赤い垂線の長さが距離 $d$。公式：$d = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$（座標を左辺に代入→絶対値→$\\sqrt{a^2+b^2}$ で割る）。$\\dfrac{|3 \\cdot 1 + (-4) \\cdot 6 - 9|}{\\sqrt{9 + 16}} = \\dfrac{|-30|}{5} = 6$。図の直角の所（垂線の足）の座標を計算しなくていいのがミソ。",
          figure: "<<HGH_adv_point_line_distance_01_1>>",
        },
      ],
      formulaPreview: "|−30| / 5 = 6",
      figureMarker: "<<LINE_DIST_STEP1>>",
    },
    {
      id: "step2", position: 2,
      questionText: "直線 $3x + 4y - 25 = 0$ と原点 $(0, 0)$ の距離はいくつでしょう？",
      answer: 5, unit: "", unknownLabel: "距離 d",
      variationFromPrevious: "same", compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前題（点と直線の距離）と比べてみよう。やることは同じ公式。今回の点は原点 $(0,0)$——分子はどう簡単になりそう？" },
        { layer: 2, text: "原点を代入すると $ax_0 + by_0$ が消えて、分子は $|c|$ だけ。あとは前題と同じ手順。" },
        {
          layer: 3,
          text:
            "$\\dfrac{|-25|}{\\sqrt{9 + 16}} = \\dfrac{25}{5} = 5$。原点なら分子は $|c|$ に簡略化。図で確かめると、垂線の足は $(3, 4)$ で、原点からの距離は $\\sqrt{3^2 + 4^2} = 5$——公式の答えと合っている。",
          figure: "<<HGH_adv_point_line_distance_01_2>>",
        },
      ],
      formulaPreview: "|−25| / 5 = 5",
    },
    {
      id: "step3", position: 3,
      questionText: "直線 $4x - 3y + 5 = 0$ と点 $(2, 1)$ の距離はいくつでしょう？",
      answer: 2, unit: "", unknownLabel: "距離 d",
      variationFromPrevious: "same", compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "前題と比べてみよう。何が同じで、何が違う？ 点が原点から、また普通の点に戻った——前題で楽ができていたところは、今回もそのまま楽できる？" },
        { layer: 2, text: "直線の係数も定数も、点も変わった。公式にあてはめる流れは同じ。前題では原点だったおかげで消えていた部分が、今回は残る——それは分子のどこ？" },
        {
          layer: 3,
          text:
            "図の赤い垂線の長さを、公式で出す。$\\dfrac{|4 \\cdot 2 - 3 \\cdot 1 + 5|}{\\sqrt{16 + 9}} = \\dfrac{|10|}{5} = 2$。",
          figure: "<<HGH_adv_point_line_distance_01_3>>",
        },
      ],
      formulaPreview: "|10| / 5 = 2",
    },
    {
      id: "step4", position: 4,
      questionText: "直線 $5x + 12y - 30 = 0$ と点 $(1, 1)$ の距離はいくつでしょう？",
      answer: 1, unit: "", unknownLabel: "距離 d",
      variationFromPrevious: "same", compareWithStepId: "step3",
      hints: [
        { layer: 1, text: "前題と比べてみよう。何が同じで、何が違う？ 直線の係数の顔ぶれが今までと変わった。前題まで分母がきれいな数になっていたのは、たまたまだったのかな？" },
        { layer: 2, text: "直線の式も点も変わった。なかでも、係数の組がこれまでと違う。$5, 12$ という組を見て、何か思い出さない？" },
        {
          layer: 3,
          text:
            "図の赤い垂線の長さを、公式で出す。$\\dfrac{|5 + 12 - 30|}{\\sqrt{25+144}} = \\dfrac{|-13|}{13} = 1$。係数 $5, 12$ なら分母は $13$（$5, 12, 13$ は [ピタゴラス数] の組）。",
          figure: "<<HGH_adv_point_line_distance_01_4>>",
        },
      ],
      formulaPreview: "|−13| / 13 = 1",
    },
    {
      id: "step5", position: 5,
      questionText: "直線 $5x - 12y + 39 = 0$ と原点 $(0, 0)$ の距離はいくつでしょう？",
      answer: 3, unit: "", unknownLabel: "距離 d",
      variationFromPrevious: "same", compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "前題と比べてみよう。点が原点に戻った。分子はどうなる？ 係数はまた $5, 12$。" },
        { layer: 2, text: "変わったのは、点が原点に戻ったことと、$y$ の係数の符号、そして定数。分子のうち、原点を入れると消えるのはどこ？ 分母のほうは、係数の符号が変わると変わる？" },
        {
          layer: 3,
          text:
            "図の赤い垂線は、原点から直線へ下ろしたもの。原点なので分子は $|c| = 39$、分母は係数を $2$ 乗するので符号によらず $13$。$\\dfrac{39}{\\sqrt{25 + 144}} = \\dfrac{39}{13} = 3$。",
          figure: "<<HGH_adv_point_line_distance_01_5>>",
        },
      ],
      formulaPreview: "39 / 13 = 3",
    },
    {
      id: "step6", position: 6,
      questionText: "直線 $4x + 3y + 15 = 0$ と原点 $(0, 0)$ の距離はいくつでしょう？",
      answer: 3, unit: "", unknownLabel: "距離 d",
      variationFromPrevious: "same", compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "前題と比べてみよう。同じ手順。係数が $4, 3$ に戻った——分母は？" },
        { layer: 2, text: "点は前題と同じ原点。変わったのは直線の係数と定数。分子と分母は、それぞれ直線のどの数で決まっていた？" },
        {
          layer: 3,
          text:
            "図の赤い垂線は、原点から直線へ下ろしたもの。原点なので分子は $|15|$、係数が $4, 3$ なら分母は $5$（$3, 4, 5$ の組）。$\\dfrac{|15|}{\\sqrt{16 + 9}} = \\dfrac{15}{5} = 3$。",
          figure: "<<HGH_adv_point_line_distance_01_6>>",
        },
      ],
      formulaPreview: "|15| / 5 = 3",
    },
    {
      id: "step7", position: 7,
      questionText:
        "直線 $4x + 3y + c = 0$ と原点 $(0, 0)$ の距離が $2$ でした。$c$ の値はいくつでしょう？（ただし $c > 0$ とします）",
      answer: 10, unit: "", unknownLabel: "定数 c",
      variationFromPrevious: "inverse", compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "前題と比べてみよう。直線の係数も点も、顔ぶれはそのまま。でも、わかっているものと聞かれているものが入れかわっている。前題で使った関係は、逆向きにも読めるかな？" },
        { layer: 2, text: "前題と変わったのは、空いている場所だけ。前題では距離が空いていて、今回は直線の式の中の $c$ が空いている。" },
        {
          layer: 3,
          text:
            "前題は $4x + 3y + 15 = 0$ と原点の距離を求めて $\\dfrac{|15|}{5} = 3$ だった。今回は距離のほうが $2$ とわかっていて $c$ が未知。同じ関係を $c$ について読むと $\\dfrac{|c|}{\\sqrt{16+9}} = \\dfrac{|c|}{5} = 2$、つまり $|c| = 10$。絶対値なので $c = 10$ と $c = -10$ の $2$ つが出る——図のように、原点をはさんで反対側に、同じだけ離れた平行な直線がもう $1$ 本（点線）ある。問題文の「$c > 0$」がそのうち赤い直線のほうを選んでいるので、$c = 10$。",
          figure: "<<HGH_adv_point_line_distance_01_7>>",
        },
      ],
      formulaPreview: "|c| / 5 = 2 → c = 10",
      figureMarker: "<<HGS_adv_point_line_distance_01_7>>",
      figureFolded: true,
    },
    {
      id: "step8", position: 8,
      questionText:
        "点 $P$ は直線 $y = x$ 上にあり、**第 1 象限**（$x > 0$ かつ $y > 0$）にあります。$P$ と直線 $3x - 4y + 10 = 0$ の距離が $3$ のとき、$P$ の $x$ 座標はいくつでしょう？",
      answer: 25, unit: "", unknownLabel: "P の x 座標",
      variationFromPrevious: "plus_alpha", compareWithStepId: "step7",
      hints: [
        { layer: 1, text: "前題と比べてみよう。距離のほうが先にわかっていて、逆向きに求めるところは同じ。でも、探しているものに注文がひとつ付いている。前題で効いた読み方は、そのまま使える？" },
        { layer: 2, text: "直線の式と距離の値も変わったが、前題との大きな違いは $1$ つ——空いている場所が「直線の中の数」から「点」に移ったぶん、その点の居場所を縛る条件が付け足されている。" },
        {
          layer: 3,
          text:
            "前題では未知が $c$ ひとつだったので、そのまま関係式に入れられた。今回の未知は点の座標で $2$ つある——そこで「直線 $y = x$ 上」という条件を使って $P(t, t)$ と書くと、未知は $t$ ひとつになる。$\\dfrac{|3t - 4t + 10|}{\\sqrt{9+16}} = \\dfrac{|10 - t|}{5} = 3$ より $|10 - t| = 15$、つまり $t = 25$ か $t = -5$。図の赤い垂線が $2$ 本あるように、前題と同じく $2$ つ出るが、$t = -5$ は点 $(-5, -5)$ で第 $3$ 象限。第 $1$ 象限という条件が $t = 25$ を選ぶ。",
          figure: "<<HGH_adv_point_line_distance_01_8>>",
        },
      ],
      formulaPreview: "|10 − t| / 5 = 3 → t = 25",
      figureMarker: "<<HGS_adv_point_line_distance_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9", position: 9,
      questionText: "直線 $y = 3$ と点 $(2, 7)$ の距離はいくつでしょう？",
      answer: 4, unit: "", unknownLabel: "距離 d",
      variationFromPrevious: "qualitative", compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "Step 6 のように、また距離そのものを聞かれている。でも直線の書かれ方が今までと違う。何が同じで、何が違う？ そもそも横に寝た線と点のへだたりは、目で見るとどう測れそう？" },
        { layer: 2, text: "点が原点でなくなり、直線の書かれ方も変わった。今までの直線は $ax + by + c = 0$ の形だったが、今回はその形になっていない。それでも、同じ仲間の直線と言える？" },
        {
          layer: 3,
          text:
            "$y = 3$ は $0\\cdot x + 1\\cdot y - 3 = 0$。$\\dfrac{|0 + 7 - 3|}{\\sqrt{0+1}} = 4$。図では、垂線が真下に向くので、長さは $y$ 座標の差 $|7 - 3|$ そのもの。公式の答えと一致——特別な場合も同じ公式に含まれている。",
          figure: "<<HGH_adv_point_line_distance_01_9>>",
        },
      ],
      formulaPreview: "|7−3| = 4",
    },
    {
      id: "step10", position: 10,
      questionText:
        "3 点 $A(0, 0)$, $B(4, 0)$, $C(0, 3)$ で作る三角形 $ABC$ の面積はいくつでしょう？（直線 $BC$ は与えられていません）",
      answer: 6, unit: "", unknownLabel: "面積",
      variationFromPrevious: "composite", compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "Step 1〜9 で使ってきた距離と、前の系列で作った「$2$ 点を通る直線の式」——今回はその合わせ技。しかも聞かれているものが距離ですらない。これまでの道具は、どこに化けそう？" },
        { layer: 2, text: "前題から変わったのは $2$ つ。聞かれているものが距離から面積になったことと、直線が与えられず自分で用意するところ。" },
        {
          layer: 3,
          text:
            "面積 $=$ 底辺 $\\times$ 高さ $\\div 2$。図のように底辺を $BC$ とすると、高さは点 $A$ から直線 $BC$ までの距離（赤い垂線）——ここで今までの公式がそのまま効く。直線 $BC$ は $3x + 4y - 12 = 0$、$A$ との距離（高さ）は $\\dfrac{|-12|}{5} = \\dfrac{12}{5}$。$BC = \\sqrt{16+9} = 5$。面積 $= \\dfrac{1}{2}\\cdot5\\cdot\\dfrac{12}{5} = 6$。今回はたまたま直角三角形なので $\\dfrac{1}{2}\\cdot4\\cdot3$ でも同じ $6$ になる——$2$ つの道が同じ答えに着くのは、やり方が正しいことの確かめになる。",
          figure: "<<HGH_adv_point_line_distance_01_10>>",
        },
      ],
      formulaPreview: "½ · 5 · 12/5 = 6",
      figureMarker: "<<HGS_adv_point_line_distance_01_10>>",
    },
  ],
  derivation: `**野原に立っているとき、目の前の道までの距離はどう測る？**

道にまっすぐ垂直に降りて、いちばん近づける場所まで。その長さが **点と直線の距離** です。

<<POINT_LINE_DIST>>

平面上に点 $A(x_0, y_0)$ と直線 $\\ell$ があるとき、$A$ から $\\ell$ に **垂直に降ろした線分の長さ** が、$A$ と $\\ell$ の距離 $d$。

「**最短距離**」と言ってもいい——$A$ から $\\ell$ 上のどの点に行くにも、垂直に降ろした足までが一番近い道です。

**強力な公式——3 ステップで距離が出る**

直線が $ax + by + c = 0$ という形（**[一般形]**）で、点が $(x_0, y_0)$ のとき：

$$d = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$

「**点の座標を直線の式の左辺に代入する → 絶対値を取る → $\\sqrt{a^2+b^2}$ で割る**」。

たった 3 ステップで距離が出ます。**垂線の足 $H$ の座標を計算しなくていい**——これがこの公式のすばらしさです。

**なぜこの公式が効くのか——考え方の核**

公式は「**分子 $\\div$ 分母**」の形。それぞれが意味を持っています。**分子は「ずれ」、分母は「測り方の補正」**——この 2 つが組になって、はじめて正しい距離が出てきます。

**分子 $|ax_0 + by_0 + c|$ は「直線からのずれ」**

直線 $ax + by + c = 0$ とは、「$(x, y)$ を式に代入したとき、結果が $0$ になる点の集まり」のこと。

点 $(x_0, y_0)$ を式の左辺に代入してみます：

- 結果が **$0$** なら、点は **直線上にある**（距離 $0$）
- 結果が $0$ でないなら、**直線からどれだけずれているか** が、その値の大きさに現れる

<<POINT_LINE_DEVIATION>>

図の例で、直線 $\\ell: x + 2y - 10 = 0$ に対して：

- $P_1 (2, 4)$：式に代入すると $2 + 8 - 10 = 0$ → 直線上
- $P_2 (4, 6)$：式に代入すると $4 + 12 - 10 = +6$ → 直線の上側にずれている
- $P_3 (2, 2)$：式に代入すると $2 + 4 - 10 = -4$ → 直線の下側にずれている

「**式に代入した結果の大きさ**」が、点と直線の **ずれ具合** を表しています。$P_2$ の方が $P_3$ より絶対値が大きいので、$P_2$ の方が直線から遠い。絶対値 $|\\cdot|$ は「ずれは符号によらず正の量で測る」というだけのこと。

**分母 $\\sqrt{a^2+b^2}$ は「測り方の補正（正規化）」**

ここがこの公式の面白いところです。実は、直線 $ax + by + c = 0$ の両辺を $2$ 倍して $2ax + 2by + 2c = 0$ と書いても、**表している直線は同じ**——線の場所は変わらず、式の見た目だけが変わる。

でも、もし分子だけ使って $|2a x_0 + 2b y_0 + 2c|$ を計算したら、結果は **$2$ 倍** になってしまう。「直線の書き方の違い」で距離が変わってしまうのはおかしい。距離は **線の場所だけで決まる、書き方によらない量** のはずだから。

これを直すのが **正規化**：係数の大きさ $\\sqrt{a^2+b^2}$ で割って、書き方の影響を打ち消す。両辺を $2$ 倍した式で確かめてみると：

$$\\dfrac{|2a x_0 + 2b y_0 + 2c|}{\\sqrt{(2a)^2 + (2b)^2}} = \\dfrac{2 \\cdot |ax_0+by_0+c|}{2 \\cdot \\sqrt{a^2+b^2}} = \\dfrac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$$

ちゃんと **同じ値** が出る。「**直線をどう書いても、距離は同じ**」を保証しているのが、分母の役目です。

**この公式の「考え方」をまとめると**：分子で「ずれ」を測り、分母で「式の書き方の影響」を打ち消す。両方が揃って、はじめて正しい距離になる——これが釣り方そのもの。

（少し先の話：係数を並べた $(a, b)$ は、この直線に垂直な向きを指す矢印になっています。これを [法線ベクトル] といい、分母の $\\sqrt{a^2+b^2}$ はちょうどその矢印の長さです。）

**6 問同じ計算を繰り返したら見えてくる——ピタゴラス数の魔法**

Step 1〜6 では、同じ公式を **6 回繰り返し** ました。気づきましたか？毎回、距離が **きれいな整数** で出てきます。これ、偶然ではありません。

出題の係数 $(a, b)$ を [ピタゴラス数] の組（直角三角形の 3 辺がすべて整数になる組）から選んでいるからです：

| $(a, b)$ | $\\sqrt{a^2 + b^2}$ |
|---|---|
| $(3, 4)$ や $(4, 3)$ | $5$ |
| $(5, 12)$ や $(12, 5)$ | $13$ |
| $(8, 15)$ や $(15, 8)$ | $17$ |
| $(6, 8)$ | $10$ |

これらの組では **分母にルートが残らない**——だから答えがきれいな整数になる。本来の問題では分母にルートが残るのが普通ですが、まず **公式そのものに慣れる** ためにピタゴラス数を選んだのが、この系列の出題のしかけです。

**Step 7・8：公式を逆から読む——距離のほうが先にわかっているとき**

Step 1〜6 は「点と直線が与えられて、距離を出す」向きでした。でも公式は **等式** なので、**逆からも読めます**。

Step 7 は、直線 $4x + 3y + c = 0$ の $c$ だけが空いていて、原点との距離が $2$ とわかっている場面：

$$\\dfrac{|c|}{\\sqrt{4^2 + 3^2}} = \\dfrac{|c|}{5} = 2 \\quad \\Longrightarrow \\quad |c| = 10$$

ここで **絶対値が効いてきます**。$|c| = 10$ から出るのは $c = 10$ と $c = -10$ の **2 つ**。原点をはさんで反対側に、同じだけ離れた平行な直線がもう 1 本あるからです。だから逆向きに問うときは、**「どちら側か」を断らないと答えが 1 つに決まりません**（問題文の「ただし $c > 0$」はそのための断りです）。

Step 8 では、空いている場所が「直線の中の数」から「点」に移ります。点の座標は $x$ と $y$ の **2 つ** が未知——このままでは決まりません。そこで **条件を 1 つ足します**：「その点は直線 $y = x$ 上にある」。すると点は $(t, t)$ と書けて、未知は $t$ ひとつ：

$$\\dfrac{|3t - 4t + 10|}{5} = \\dfrac{|10 - t|}{5} = 3 \\quad \\Longrightarrow \\quad |10 - t| = 15 \\quad \\Longrightarrow \\quad t = 25,\\ -5$$

やはり $2$ つ出ます。$t = 25$ は点 $(25, 25)$、$t = -5$ は点 $(-5, -5)$——直線をはさんで両側に 1 つずつ。「第 1 象限にある」という条件が、そのうち 1 つを選び出しています。

**逆から読むと、絶対値が「2 つの答え」として顔を出す**——これは公式の欠陥ではなく、「直線の両側に同じだけ離れた場所がある」という図形の事実が、そのまま式に現れているだけです。距離は **向きを捨てて大きさだけ** を見る量——捨てたものは、逆に読んだときに戻ってきます。

**Step 9：水平な直線で確かめる——直感と公式は一致するか？**

ここで一段、問いの質を変えます。水平な直線 $y = 3$ と点 $(2, 7)$ の距離は、直感的には **$y$ 座標の差**、つまり $|7 - 3| = 4$ のはず。

公式で確かめましょう。$y = 3$ を一般形で書くと $0 \\cdot x + 1 \\cdot y - 3 = 0$ ——つまり $a = 0, b = 1, c = -3$：

$$d = \\dfrac{|0 \\cdot 2 + 1 \\cdot 7 - 3|}{\\sqrt{0^2 + 1^2}} = \\dfrac{|4|}{1} = 4$$

ちゃんと一致！垂直な直線 $x = k$ と点の距離も同じく $|x_0 - k|$（$a = 1, b = 0$ を代入）。

**特別な場合も、一般の公式の中に含まれている**——これは公式が「正しく作られている」ことの確認でもあります。

**Step 10：合わせ技——3 つの点だけから、三角形の面積が出る**

最後に、問いの質と道具の数を同時に変えます。**「3 つの座標だけから、三角形の面積を計算で出す」**——できるでしょうか？

<<TRIANGLE_AREA_DIST>>

3 点 $A(0, 0), B(4, 0), C(0, 3)$ の三角形の面積を、「**底辺 $\\times$ 高さ $\\div 2$**」で求める手順：

1. **底辺 $BC$** の長さは $\\sqrt{4^2 + 3^2} = 5$（2 点間の距離公式から）
2. **直線 $BC$ の方程式** は $3x + 4y - 12 = 0$（一般形に直す）
3. その直線と **点 $A$ の距離** が、そのまま **高さ** $d$：

$$d = \\dfrac{|3 \\cdot 0 + 4 \\cdot 0 - 12|}{\\sqrt{9 + 16}} = \\dfrac{12}{5}$$

4. 面積 $= \\dfrac{1}{2} \\cdot BC \\cdot d = \\dfrac{1}{2} \\cdot 5 \\cdot \\dfrac{12}{5} = 6$

ここでは **2 つのことが同時に起きています**——聞かれているものが「距離」から「面積」に変わり、しかも肝心の直線 $BC$ が与えられず、$2$ 点から自分で立てなければならない。前の系列で作った「$2$ 点を通る直線の式」と、この系列の「点と直線の距離」が、ここで合流します。

座標 3 つから、計算だけで面積が出てくる——これが **座標幾何の威力**。点と直線の距離は、ここでは「**高さ**」の役を演じています。

（この三角形はたまたま直角三角形なので $\\dfrac{1}{2} \\cdot 4 \\cdot 3 = 6$ でも出ます。**同じ答えに $2$ つの道から着く** のは、やり方が正しいことの確かめ。直角でない三角形になったとたん、近道は消えて、上の手順だけが残ります。）

────────

**もっと深く** — この公式が住む広い景色

「点と直線の距離」は、**「図形と方程式」の中心の道具** です。これからこの単元では：

- **円と直線の位置関係**——直線が円の中心からどれだけ離れているかで、接する／交わる／離れる が決まる
- **軌跡の問題**——「距離についての条件を満たす点の集まり」（円、放物線など）を式で表す
- **任意の三角形の面積**——上で見たやり方を一般化

どの場面でも、この公式が **計算の核** として顔を出します。

**さらに深い理由**（あとで戻ってきてもよい話）

「**なぜ係数 $(a, b)$ が直線の傾きと結びつくのか**」「**なぜ $\\sqrt{a^2+b^2}$ がちょうど正規化の係数になるのか**」を厳密に説明するには、[ベクトル] や [三角関数] の言葉が必要になります（高校でこれから出会う道具）。

でも安心してください——その背景がまだなくても、公式は **「式に代入する → 絶対値 → 係数の大きさで割る」** の 3 ステップで、何度使ってもきれいに距離が出てくる、強力な道具です。考え方の核（**分子で「ずれ」、分母で「補正」**）を握っておけば、あとから背景の理屈が降ってきても、すんなり受け取れます。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 3 章「図形と方程式」の単元構成（点と直線の距離 → 三角形の面積への応用）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「垂線の足の座標を計算せずに、距離は出せないか？」——出せます。しかも、垂線の足を通らないからこそ、**逆にも読める** 道具になりました。

- **順に読む**（Step 1〜6・9）：点と直線を入れると、距離が出てくる
- **逆に読む**（Step 7）：距離が先にわかっていれば、直線の位置（$c$）が決まる
- **条件を足して読む**（Step 8）：距離＋「どこに乗っているか」で、点そのものが決まる
- **高さとして読む**（Step 10）：距離は、面積を出すための「高さ」に化ける

垂線の足を求める道を選んでいたら、この $4$ つの読み方はどれも重くなっていたはずです。**足を通らずに、式ひとつで「へだたり」を測る**——それがこの公式の正体でした。`,
};

/* ===== CR1: 円の方程式（標準形・一般形・直径両端・平方完成） ===== */
export const ADV_CIRCLE_EQUATION_SERIES: LearnerSeries = {
  id: "adv_circle_equation_01",
  title: "円の方程式",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 標準形 $(x-a)^2+(y-b)^2=r^2$ と一般形、平方完成を10問。",
  patternId: "CR1",
  unit: "advanced",
  revelationLabel: "(x − a)² + (y − b)² = r²",
  drivingQuestion: "中心からの距離が一定の点の集まりを、1 つの式で書けないか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "原点を中心とする半径 $3$ の円の方程式 $x^2 + y^2 = N$ の $N$ はいくつでしょう？",
      answer: 9,
      unit: "",
      unknownLabel: "$N$（右辺）",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        { layer: 1, text: "円ってどんな点の集まり？ 中心から「同じ距離（半径）」にある点が全部集まったもの——その「距離が一定」を式にできないかな？" },
        { layer: 2, text: "原点から点 $(x,y)$ までのへだたりは、直角をはさむ $2$ 辺が $x$ と $y$ の直角三角形の斜辺。そのへだたりが半径にちょうど等しい、と書けたら？" },
        {
          layer: 3,
          text:
            "図の赤い線は、どれも原点から円の上の点までで、長さは $3$。点 $P(x,y)$ の直角三角形で書くと $\\sqrt{x^2+y^2} = 3$。両辺を2乗して $x^2 + y^2 = 9$。だから $N = 9$。円＝中心からの距離が一定、を式にしたもの。",
          figure: "<<HGH_adv_circle_equation_01_1>>",
        },
      ],
      formulaPreview: "x² + y² = 9",
      figureMarker: "<<CIRCLE_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "原点を中心とする半径 $5$ の円の方程式 $x^2 + y^2 = N$ の $N$ はいくつでしょう？",
      answer: 25,
      unit: "",
      unknownLabel: "$N$",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前題と比べてみよう。中心の置かれ方も、式の形も、そのまま。変わったのは 1 か所だけ——それはどこ？ 前題で効いた見方は、そのまま使える？" },
        { layer: 2, text: "前題と変わったのは半径だけ。前題では半径 $3$ で $N = 9$ だった——$N$ は半径の何だった？" },
        {
          layer: 3,
          text:
            "$N = 5^2 = 25$。$N$ は半径の2乗。図の点 $(3, 4)$ で確かめると、$3^2 + 4^2 = 25$ でたしかに $5^2$ になっている。",
          figure: "<<HGH_adv_circle_equation_01_2>>",
        },
      ],
      formulaPreview: "x² + y² = 25",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "中心 $(2, 0)$、半径 $3$ の円の方程式 $(x-2)^2 + y^2 = N$ の $N$ はいくつでしょう？",
      answer: 9,
      unit: "",
      unknownLabel: "$N$",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "前題と比べてみよう。何が同じで、何が違う？ 前題で効いた「中心からのへだたりが一定」という見方は、今もそのまま使える？" },
        { layer: 2, text: "前題と変わったのは、半径と、中心が原点から動いたこと。へだたりを測る相手が変われば、式のどこが変わる？" },
        {
          layer: 3,
          text:
            "図の青い横の辺は、中心から測るので $x - 2$。$\\sqrt{(x-2)^2 + y^2} = 3$ を2乗して $(x-2)^2 + y^2 = 9$。$N = 9$。中心のずれは $(x-a)$ で吸収。",
          figure: "<<HGH_adv_circle_equation_01_3>>",
        },
      ],
      formulaPreview: "(x-2)² + y² = 9",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "中心 $(1, -2)$、半径 $4$ の円の方程式 $(x-1)^2 + (y+2)^2 = N$ の $N$ はいくつでしょう？",
      answer: 16,
      unit: "",
      unknownLabel: "$N$",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        { layer: 1, text: "前題と比べてみよう。中心の置かれ方に、前題までとは違うところがある。何が同じで、何が違う？" },
        { layer: 2, text: "前題とは中心も半径も違う。なかでも、中心の $y$ 座標が負になったのは初めて。負の位置からのへだたりを書くと、かっこの中の見た目はどうなる？" },
        {
          layer: 3,
          text:
            "図の青い縦の辺は、中心の高さ $-2$ から測るので $y - (-2) = y + 2$。$(x-1)^2 + (y+2)^2 = 16$。$N = 4^2 = 16$。負の中心は符号が反転して $(y+2)$。",
          figure: "<<HGH_adv_circle_equation_01_4>>",
        },
      ],
      formulaPreview: "(x-1)² + (y+2)² = 16",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "円の方程式 $(x+3)^2 + (y-5)^2 = 10$ で表される円の半径はいくつでしょう？",
      answer: Math.sqrt(10),
      answerDisplay: "√10",
      inputAffordances: ["sqrt"],
      unit: "",
      unknownLabel: "半径",
      variationFromPrevious: "inverse",
      compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "前題と比べてみよう。与えられているものと、聞かれているものが入れかわっていない？ 前題で効いた見方は、向きを変えても同じように効く？" },
        { layer: 2, text: "前題との大きな違いは、式のほうが先に手元にあること。前題で右辺に置いたものは、何だった？" },
        {
          layer: 3,
          text:
            "前題までは「中心と半径 → 式」の向きだった。今回はその逆で「式 → 半径」。右辺は半径の2乗なので $r^2 = 10$、よって $r = \\sqrt{10}$。中心 $(-3, 5)$ も式からそのまま読める。図で確かめると、中心から右へ $3$・上へ $1$ の点 $(0, 6)$ は $3^2 + 1^2 = 10$ で円の上にあり、赤い半径が $\\sqrt{10}$。半径がきれいな整数でなくても、$r^2$ を通せば式はきれいなまま。",
          figure: "<<HGH_adv_circle_equation_01_5>>",
        },
      ],
      formulaPreview: "r² = 10, r = √10",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "2 点 $A(1, 2)$, $B(7, 10)$ を直径の両端とする円の半径はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "半径",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "ここで場面が変わった。前題までと比べて、与えられているものが違う。前題まで手がかりにしていたものは、今回はどこにも書かれていない——それでも円は 1 つに決まる？" },
        { layer: 2, text: "前題までと変わったのは、円が「$2$ 点の与えられ方」で決まっていること。この $2$ 点の間に横たわっているのは、円のどの部分？" },
        {
          layer: 3,
          text:
            "図の赤い線 $AB$ が直径。横 $6$・縦 $8$ の直角三角形の斜辺だから、$AB = \\sqrt{(7-1)^2 + (10-2)^2} = \\sqrt{36+64} = 10$。半径 $= AB \\div 2 = 5$。中心は $AB$ の中点（図の $M$）。",
          figure: "<<HGH_adv_circle_equation_01_6>>",
        },
      ],
      formulaPreview: "AB = 10, r = 5",
      figureMarker: "<<CIRCLE_STEP6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "方程式 $x^2 + y^2 - 4x + 6y - 12 = 0$ で表される円の半径はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "半径",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "ここでまた場面が変わった。前題までと比べて、式の書かれ方が違う。これまで一目で読めていたものが、この書き方では隠れている——でも、まったくの別物だろうか？" },
        { layer: 2, text: "前題は $2$ 点から、step5 はかっこの形の式から半径を出した。今回も手がかりは式だが、そのかっこが開かれている。開かれたものは、もう一度かたまりに戻せない？" },
        {
          layer: 3,
          text:
            "$x^2-4x=(x-2)^2-4$、$y^2+6y=(y+3)^2-9$。代入すると $(x-2)^2-4+(y+3)^2-9-12=0$、整理すると $(x-2)^2+(y+3)^2=25$。図の赤い点が中心 $(2, -3)$、赤い線が半径で $\\sqrt{25}=5$。一般形→平方完成→標準形。",
          figure: "<<HGH_adv_circle_equation_01_7>>",
        },
      ],
      formulaPreview: "(x-2)²+(y+3)² = 25, r=5",
      figureMarker: "<<CIRCLE_STEP7>>",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "方程式 $x^2 + y^2 - 6x + 8y + 9 = 0$ で表される円の半径はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "半径",
      variationFromPrevious: "same",
      compareWithStepId: "step7",
      hints: [
        { layer: 1, text: "前題と比べてみよう。式の書かれ方は同じ仲間で、並んでいる数だけが違う。前題で効いた見方は、そのまま使える？" },
        { layer: 2, text: "前題と変わったのは、並んでいる数だけ。前題でたどった道を、そのままなぞれる？ 動かした分の出入りだけ気をつけて。" },
        {
          layer: 3,
          text:
            "$(x-3)^2-9+(y+4)^2-16+9=0$ より $(x-3)^2+(y+4)^2=16$。図の赤い点が中心 $(3, -4)$、赤い線が半径で $\\sqrt{16}=4$。",
          figure: "<<HGH_adv_circle_equation_01_8>>",
        },
      ],
      formulaPreview: "(x-3)²+(y+4)² = 16, r=4",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "方程式 $x^2 + y^2 - 6x + my - 12 = 0$ が表す円の中心が直線 $y = 2$ の上にあるとき、この円の半径はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "半径",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step8",
      hints: [
        { layer: 1, text: "前題と比べてみよう。何が同じで、何が違う？ 前題には無かった一言が、うしろに付いている——その一言は、何を決めてくれそう？" },
        { layer: 2, text: "前題と変わったのは、数のひとつが文字のままで、そのかわりに条件がひとつ増えていること。その条件は、円のどこの位置についての話？" },
        {
          layer: 3,
          text:
            "前題までと同じように整えると $(x-3)^2 + \\left(y + \\dfrac{m}{2}\\right)^2 = 21 + \\dfrac{m^2}{4}$。中心は $\\left(3, -\\dfrac{m}{2}\\right)$ で、図の青い点線の上のどこかにある。「中心が直線 $y = 2$ の上にある」は「中心の $y$ 座標が $2$」だから、図の赤い点 $(3, 2)$ に決まる。$-\\dfrac{m}{2} = 2$、すなわち $m = -4$。すると右辺は $21 + 4 = 25$、式は $(x-3)^2 + (y-2)^2 = 25$ となり、半径 $= 5$。",
          figure: "<<HGH_adv_circle_equation_01_9>>",
        },
      ],
      formulaPreview: "m = −4, (x-3)² + (y-2)² = 25, r = 5",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "方程式 $x^2 + y^2 - 6x - 8y + k = 0$ が円を表すのは、$k$ がある値より小さいときだけです。その境目の値はいくつでしょう？",
      answer: 25,
      unit: "",
      unknownLabel: "境目の $k$",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "前題と比べてみよう。文字がひとつ混じっているのは同じ。でも今回は、与えられているものと聞かれているものが入れかわっていて、しかも「円を表すかどうか」まで話題になっている。前題までの見方は、そのまま届く？" },
        { layer: 2, text: "前題と変わったのは、円になるかどうかそのものが問われていること。これまで最後にいつも出てきた「右辺の値」は、どんな値でないと円にならない？" },
        {
          layer: 3,
          text:
            "前題までと同じように整えると $(x-3)^2 + (y-4)^2 = 25 - k$。図のように、$k$ が大きくなるほど円は縮んでいく。右辺は半径の2乗にあたる値だから、正のときだけ円になる（$0$ なら図の赤い点 $(3,4)$ ただ 1 つ、負なら満たす点は無い）。$25 - k > 0$ すなわち $k < 25$。だから境目は $k = 25$。",
          figure: "<<HGH_adv_circle_equation_01_10>>",
        },
      ],
      formulaPreview: "(x-3)² + (y-4)² = 25 − k, 境目は k = 25",
    },
  ],
  derivation: `**杭にロープを結びつけて、ぐるりと回ったときに先がえがく曲線——それが円。**

野原に杭を打って、ロープの端を結びつけてピンと張ったまま回ってみます。ロープの先がえがく曲線が **円**。

「**中心から決まった距離（半径）にある点の集まり**」——これが円の正体です。

<<CIRCLE_AROUND_ORIGIN>>

平面の上に置いて、座標で表してみましょう。**原点中心、半径 $r$** の円から始めます。

円の上の点 $P(x, y)$ をどこに取っても、$P$ から原点 $O$ までの距離は必ず $r$ になっているはず。前の単元のピタゴラスの定理から：

$$OP = \\sqrt{x^2 + y^2} = r$$

両辺を 2 乗してルートを外すと：

$$x^2 + y^2 = r^2$$

これが **原点中心の円の方程式**。

**「中心からの距離 $=$ 半径」を式にしただけ**——この一言が、この式の意味の核です。

**中心を動かしてみる——標準形**

中心が原点でなく、点 $A(a, b)$ にあるとどうなるか？

<<CIRCLE_AROUND_CENTER>>

考え方は同じ：円の上の点 $P(x, y)$ は、**中心 $A$ から距離 $r$**。中心 $A(a, b)$ から $P(x, y)$ までの距離は、$2$ 点間の距離公式から：

$$AP = \\sqrt{(x - a)^2 + (y - b)^2} = r$$

両辺を 2 乗：

$$(x - a)^2 + (y - b)^2 = r^2$$

これが **円の方程式の標準形**。

**中心 $(a, b)$ と半径 $r$ が、式の中にそのまま顔を出している**——これが標準形の便利さです。式を見るだけで、中心と半径がすぐ読み取れる。

**Step 1〜4：標準形を作る練習**

最初の $4$ 問は、与えられた中心と半径から **標準形を書く** 練習でした。気をつけるポイントだけ：

- 中心 $(a, b)$ の符号——たとえば $b = -2$ なら $(y - (-2))^2 = (y + 2)^2$
- 右辺は半径の **2 乗**——半径 $4$ なら $r^2 = 16$

**Step 5：同じ式を、逆から読む**

Step 5 は向きを裏返した問題でした。式 $(x+3)^2 + (y-5)^2 = 10$ が先に手元にあるとき、右辺の $10$ は $r^2$ なので、半径は $\\sqrt{10}$。中心 $(-3, 5)$ もそのまま読めます。

**作る向き（中心と半径 → 式）と、読む向き（式 → 中心と半径）は、同じ 1 本の翻訳の行き帰り**——これが標準形のもう半分の便利さ。半径がきれいな整数でなくても、$r^2$ を通せば式のほうはきれいなまま書ける、というおまけもついてきます。

**Step 6：直径の両端から——問いの質を変える**

ここで問いの形を変えます。「**$2$ 点 $A, B$ を直径の両端とする円**」が与えられたとき、円は決まるでしょうか？

<<DIAMETER_CIRCLE>>

決まります。直径の両端 $A, B$ が分かれば：

- **中心** $=$ $AB$ の **中点** $M$
- **半径** $=$ 直径 $AB$ の **半分**

たとえば $A(1, 2), B(7, 10)$ なら：

- $M = \\left(\\dfrac{1+7}{2}, \\dfrac{2+10}{2}\\right) = (4, 6)$（中心）
- $AB = \\sqrt{(7-1)^2 + (10-2)^2} = \\sqrt{100} = 10$
- 半径 $= 10 \\div 2 = 5$

中心 $(4, 6)$、半径 $5$ → 方程式は $(x-4)^2 + (y-6)^2 = 25$。

**「中心と半径」が直接与えられなくても、それを取り出せば円は決まる**——これは円の方程式の柔軟さの始まりです。

**標準形を展開してみる——一般形**

標準形 $(x-a)^2 + (y-b)^2 = r^2$ を展開すると：

$$x^2 - 2ax + a^2 + y^2 - 2by + b^2 - r^2 = 0$$

整理して、$-2a, -2b, a^2 + b^2 - r^2$ という定数が並ぶと、次の形になります：

$$x^2 + y^2 + lx + my + n = 0$$

これが **一般形**。標準形と一般形は、**同じ円を書き方を変えただけ** の関係です。

**Step 7・8：一般形から中心と半径を取り出す——平方完成**

問題が「一般形」で与えられたら、中心と半径を読むには **標準形に戻す** 必要があります。その道具が **平方完成**。

たとえば $x^2 + y^2 - 4x + 6y - 12 = 0$ を平方完成すると：

$$x^2 - 4x = (x - 2)^2 - 4$$
$$y^2 + 6y = (y + 3)^2 - 9$$

元の式に代入して整理：

$$(x - 2)^2 - 4 + (y + 3)^2 - 9 - 12 = 0$$
$$(x - 2)^2 + (y + 3)^2 = 25$$

中心 $(2, -3)$、半径 $5$ が読み取れます。

**平方完成の考え方の核**：$x$ の項と $y$ の項を **「ひとかたまりの 2 乗」に押し込む**。$x^2 - 4x$ には $4$ を足せば $(x-2)^2$ になる（足した分は引いておく）、というシンプルな操作の繰り返し。

**Step 9：条件が 1 つ増えると——文字の混じった一般形**

係数の $1$ つが文字のままでも、条件が $1$ つあれば円は決まります。$x^2 + y^2 - 6x + my - 12 = 0$ を平方完成すると：

$$(x - 3)^2 + \\left(y + \\dfrac{m}{2}\\right)^2 = 21 + \\dfrac{m^2}{4}$$

中心は $\\left(3, -\\dfrac{m}{2}\\right)$。「**中心が直線 $y = 2$ の上にある**」は「中心の $y$ 座標が $2$」ということなので $m = -4$。すると $(x-3)^2 + (y-2)^2 = 25$ で、半径は $5$ と決まります。

円は **中心 $(a, b)$ と半径 $r$ の $3$ つ** で決まる図形。だから **条件を $1$ つ足すたびに、自由度が $1$ つ減る**——同じ直線上に無い $3$ 点を通る円がただ $1$ つに決まるのも、同じ勘定です。

**Step 10：一般形は、いつでも円を表すとは限らない**

ここがこの単元でいちばん転びやすいところ。一般形 $x^2 + y^2 + lx + my + n = 0$ は **必ず円になるわけではありません**。平方完成したあとの右辺——$r^2$ にあたる値——が **正でなければ円にならない** からです。

$x^2 + y^2 - 6x - 8y + k = 0$ なら：

$$(x - 3)^2 + (y - 4)^2 = 25 - k$$

- $25 - k > 0$（$k < 25$）……半径 $\\sqrt{25-k}$ の **円**
- $25 - k = 0$（$k = 25$）……左辺が $0$ になるのは $1$ 点 $(3, 4)$ だけ（**点円**）
- $25 - k < 0$（$k > 25$）……左辺は $0$ 以上なので、満たす点は **1 つも無い**

だから境目は $k = 25$。**式が書けることと、その式が図形を表すことは別**——この区別は、この先の $2$ 次曲線でもずっと効いてきます。

**この系列が見せてくれた「考え方の核」**

円の方程式は、結局すべて **「中心からの距離 $=$ 半径」を式にしただけ**。書き方が標準形か一般形かによらず、根っこは同じ。だから：

- 中心と半径が分かれば → 標準形がすぐ書ける
- 標準形が与えられたら → 中心と半径をそのまま読む（作る向きの裏返し）
- 直径の両端のような変則的な情報でも → 中心と半径を取り出してから書く
- 一般形が与えられたら → 平方完成で標準形に戻して中心と半径を読む
- 文字が混じっていても → 条件を $1$ つ使えば決まる。ただし **$r^2$ にあたる値が正か** は最後に必ず確かめる

**問いの質を変えても、釣り方は同じ**——「中心と半径を見つけにいく」。これがこの単元の景色です。

────────

**もっと深く** — 円の方程式が住む広い景色

**円と直線の位置関係**：前の単元で学んだ 「点と直線の距離」 の公式が、ここで効きます。

直線と円の中心の距離 $d$ と、円の半径 $r$ を比べると：

- $d < r$：直線が円の内部を通る → **$2$ 点で交わる**
- $d = r$：直線が円に **接する**（$1$ 点）
- $d > r$：直線は円から離れている（**共有点なし**）

「距離を計算するだけで、図形どうしの位置関係が分かる」——これが座標幾何の威力です。

**軌跡としての円**：「ある条件を満たす点の集まり」を求めると、円が出てくる場面がたくさんあります：

- ある $2$ 点からの距離の比が一定（$1 : 1$ 以外）→ 円（**アポロニウスの円**）。$1 : 1$ のときは直線（垂直二等分線）
- ある $2$ 点を見込む角が一定 → 円弧

**$3$ 次元への一般化**：空間で「中心からの距離が一定の点の集まり」は **球**。式の形は：

$$(x-a)^2 + (y-b)^2 + (z-c)^2 = r^2$$

ピタゴラスが $3$ 次元に拡張されたのと同じ拡張です。

**さらに深い理由**：円・楕円・放物線・双曲線をまとめて **$2$ 次曲線** といって、これらの方程式は一般に

$$Ax^2 + By^2 + Cxy + Dx + Ey + F = 0$$

の形を持ちます。$C = 0$ で $A = B \\neq 0$、しかも半径の $2$ 乗にあたる値が正なら円。**係数の組合せが、図形の種類を決める** ——これは座標幾何の大きなテーマです。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第3章「図形と方程式」の単元構成（標準形 → 直径の両端 → 一般形と平方完成 → 円を表す条件）を参考。問題の値はすべてオリジナル。

────────

**問いに戻ると**

「中心からの距離が一定の点の集まりを、$1$ つの式で書けないか？」——書けます。しかも **たった $1$ 本**：

$$(x - a)^2 + (y - b)^2 = r^2$$

この式は「中心 $(a, b)$ からのへだたりが $r$」をそのまま書き写しただけ。だから、中心と半径が分かれば式が書けるし（Step 1〜4）、式があれば中心と半径が読める（Step 5）。直径の両端しか無くても（Step 6）、かっこを開いた形で渡されても（Step 7・8）、文字が混じっていても（Step 9）、やることは $1$ つ——**中心と半径を見つけにいく**。

そして最後にひとつ。その $r^2$ にあたる値が正でなければ、円は **無い**（Step 10）。**式は図形を書き写す道具であって、式が書けたことは図形があることの保証ではない**——ここまでが、この単元の景色です。`,
};

/* ===== NL1: 数直線上の点（距離・中点・内分・外分） ===== */
export const ADV_NUMBER_LINE_SERIES: LearnerSeries = {
  id: "adv_number_line_01",
  showComparedFigure: true,
  title: "数直線上の点",
  subtitle: "数Ⅱ・B「図形と方程式」の入口 — 距離・中点・内分・外分を 10 問。",
  patternId: "NL1",
  unit: "advanced",
  revelationLabel: "内分 = 重み付き平均、外分は n を −n に置き換える",
  drivingQuestion:
    "直線上の点の位置は、座標の『差』と『重み付き平均』だけで——定規を当てずに——どこまで言い当てられる？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText: "数直線上の 2 点 $A(2)$, $B(8)$ の距離はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "距離 AB",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        { layer: 1, text: "数直線の上で、$2$ と $8$ はどれだけ離れている？「へだたり」を数で言うとしたら、何と何を見ればいい？" },
        { layer: 2, text: "$8$ から $2$ まで何ぶんすすむ？ 大きい方から小さい方を引くと、へだたりが見えてくる。" },
        {
          layer: 3,
          text:
            "図の赤い線の長さが距離。大きい方から小さい方を引けば出る。$8$ と $2$、大きいのは $8$。$|8 - 2| = 6$——向きは関係ないので差を正の量（絶対値）で見るのがコツ。",
          figure: "<<HGH_adv_number_line_01_1>>",
        },
      ],
      formulaPreview: "|8 − 2| = 6",
      figureMarker: "<<NUMLINE_DIST_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText: "数直線上の 2 点 $A(-3)$, $B(5)$ の距離はいくつでしょう？",
      answer: 8,
      unit: "",
      unknownLabel: "距離 AB",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前題（$A(2), B(8)$ の距離）と比べてみよう。問いは同じ「へだたり」。何が変わった？" },
        { layer: 2, text: "変わったのは座標だけ。前題と同じく「大きい方 − 小さい方」を考える。今、大きいのはどっち？" },
        {
          layer: 3,
          text:
            "前題と同じく差をとる。大きいのは $5$、小さいのは $-3$ だから、$5 - (-3) = 8$。図では、$0$ までの $3$ と $0$ からの $5$ を合わせた長さ。負の数が混じっても「大きい方 − 小さい方」は変わらない。",
          figure: "<<HGH_adv_number_line_01_2>>",
        },
      ],
      formulaPreview: "|5 − (−3)| = 8",
    },
    {
      id: "step3",
      position: 3,
      questionText: "数直線上の 2 点 $A(2)$, $B(8)$ の中点の座標はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "中点の座標",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "座標は前々題（$A(2), B(8)$）と同じ。でも問いが「距離」から「真ん中」に変わった。真ん中はどこにある？" },
        { layer: 2, text: "$2$ と $8$ のちょうど中央。2 つの数の「まんなかの数」は、どうやって出せそう？" },
        {
          layer: 3,
          text:
            "図のように、$A$ からも $B$ からも $3$ の所がまんなか。まんなか＝[平均]だから、$2$ と $8$ を足して $2$ で割って $\\dfrac{2 + 8}{2} = 5$。距離は「差」、中点は「和を半分」——同じ 2 数から別の問いが立つ。",
          figure: "<<HGH_adv_number_line_01_3>>",
        },
      ],
      formulaPreview: "(2+8)/2 = 5",
    },
    {
      id: "step4",
      position: 4,
      questionText: "数直線上の 2 点 $A(-3)$, $B(7)$ の中点の座標はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "中点の座標",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        { layer: 1, text: "前題（中点）と比べてみよう。やることは同じ「まんなか」。違うのは何？" },
        { layer: 2, text: "前題は $2$ 数とも正だった。今回は $A$ が負で、$2$ 点が $0$ をはさんでいる。前題で「まんなか」を出した考え方は、そのまま使える？" },
        {
          layer: 3,
          text:
            "前題と同じく 2 数を足して半分にするだけ。$\\dfrac{-3 + 7}{2} = \\dfrac{4}{2} = 2$。図でも、$A$ からも $B$ からも $5$ の所になっている。手順は前題のまま、数が変わっただけ。",
          figure: "<<HGH_adv_number_line_01_4>>",
        },
      ],
      formulaPreview: "(−3+7)/2 = 2",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "数直線上の 2 点 $A(3)$, $B(7)$ を $1 : 1$ に内分する点の座標はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "内分点の座標",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "前題は「まんなか」だった。今は「$1:1$ に内分」という新しい言葉。$1:1$ に分けると、中点とどこが違いそう？",
        },
        {
          layer: 2,
          text:
            "$1:1$ に分けるとは、ちょうど真ん中で分けること。前題の中点と同じ場所になりそう？ 確かめてみよう。",
        },
        {
          layer: 3,
          text:
            "図のように、$1:1$ の内分は中点と一致——前題と同じ「和を半分」で $\\dfrac{3 + 7}{2} = 5$。内分は「真ん中」を一般の比に広げた考え方で、その入口がこの $1:1$。",
          figure: "<<HGH_adv_number_line_01_5>>",
        },
      ],
      formulaPreview: "(3+7)/2 = 5",
      figureMarker: "<<HGS_adv_number_line_01_5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "数直線上の 2 点 $A(2)$, $B(7)$ を $2 : 3$ に内分する点の座標はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "内分点の座標",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "前題（$1:1$ の内分）と比べてみよう。比が $1:1$ から $2:3$ に変わった。真ん中ではなくなる——$A$ と $B$、どちら寄りになる？" },
        {
          layer: 2,
          text:
            "$2:3$ なら $P$ は $A$ から $2$、$B$ から $3$ の側。単純な平均では出ない——もし「重み」をつけるなら、どの座標にどの比を掛ける？",
        },
        {
          layer: 3,
          text:
            "図のように、$AB = 5$ を $2 + 3 = 5$ つに分けて、$A$ から $2$ つ分進んだ所が $P$。だから $2 + \\dfrac{2}{5}(7 - 2) = 4$。この式を整理すると $\\dfrac{3 \\cdot 2 + 2 \\cdot 7}{2 + 3} = 4$——内分は「遠い方の比」を重みにする加重平均になる。文字で書くと、$A(x_1), B(x_2)$ を $m:n$ に分ける点は $\\dfrac{n x_1 + m x_2}{m + n}$——遠い方の比をクロスして掛けて足す。",
          figure: "<<HGH_adv_number_line_01_6>>",
        },
      ],
      formulaPreview: "(3·2+2·7)/5 = 4",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "数直線上で、$A(1)$ と $B$ を結ぶ線分 $AB$ を $2 : 3$ に内分する点が $5$ でした。端 $B$ の座標はいくつでしょう？",
      answer: 11,
      unit: "",
      unknownLabel: "端 B の座標",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "ここで問いが「逆向き」になった。前題までは端から内分点を出した。今回は内分点 $5$ が分かっていて、端 $B$ を逆に求める。同じ式をどう使えばいい？" },
        {
          layer: 2,
          text:
            "$A$ の座標も変わったが、大きな違いは空いている場所。前題で立てた内分の式では、$A$ も $B$ も数が入っていて、答えのところが空いていた。今回は、同じ形の式のどこが空く？",
        },
        {
          layer: 3,
          text:
            "内分の式 $\\dfrac{n x_1 + m x_2}{m + n}$ で、今度は $B$ のところが空いている。$\\dfrac{3 \\cdot 1 + 2B}{2+3} = 5$ → $3 + 2B = 25$ → $B = 11$。図で見ると、$AP = 4$ が $2$ つ分だから $1$ つ分は $2$ で、$P(5)$ から $3$ つ分の $6$ 進んだ所が $B$——式の答えと合っている。同じ内分の式を、未知の位置を変えて逆向きに使うだけ。「答→問題」の逆。",
          figure: "<<HGH_adv_number_line_01_7>>",
        },
      ],
      formulaPreview: "(3·1 + 2B)/5 = 5 → B = 11",
      figureMarker: "<<HGS_adv_number_line_01_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "数直線上の 2 点 $A(-3)$, $B(11)$ を $3 : 4$ に内分する点の座標はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "内分点の座標",
      variationFromPrevious: "same",
      compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "step6（順方向の内分）と同じやり方に戻る。step7 で見た逆向きではなく、また端から内分点を出す。比が $3:4$、座標に負の数。何に気をつける？" },
        {
          layer: 2,
          text:
            "step6 と変わったのは、比と両端の座標。step6 では、$A$ と $B$ に、それぞれ比のどちらの数を掛けた？ その点に近い側の比？ 遠い側の比？",
        },
        {
          layer: 3,
          text:
            "step6 と同じ加重平均。$A(-3)$ に $4$、$B(11)$ に $3$ を掛けて足し、$7$ で割る。$\\dfrac{4 \\cdot (-3) + 3 \\cdot 11}{3 + 4} = \\dfrac{-12 + 33}{7} = \\dfrac{21}{7} = 3$。負の数 $-3$ の掛け算だけ符号に注意。図で確かめると、$AB = 14$ の $1$ つ分は $2$ で、$A(-3)$ から $3$ つ分の $6$ 進んだ所が $3$。",
          figure: "<<HGH_adv_number_line_01_8>>",
        },
      ],
      formulaPreview: "(4·(−3)+3·11)/7 = 3",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "数直線上の 2 点 $A(2)$, $B(8)$ を $3 : 1$ に外分する点の座標はいくつでしょう？",
      answer: 11,
      unit: "",
      unknownLabel: "外分点の座標",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "ここで「内分」が「外分」に変わった。場面が変わる質的な一歩。内分は線分の内側で分けた——外分の点はどこにありそう？",
        },
        {
          layer: 2,
          text:
            "外分の点は線分の外。内分の出し方をそっくり使えないかな——比の使い方の「どこか一箇所」を変えると、内側が外側になりそう。どこを変える？",
        },
        {
          layer: 3,
          text:
            "図のように、外分の点は $B$ の先にある。$AB = 6$ が $3 - 1 = 2$ つ分だから $1$ つ分は $3$ で、$B$ から $3$ 進んだ $11$。式では、内分は $\\dfrac{n x_1 + m x_2}{m + n}$ だった。外分はこの式の片方の比を「負」にするだけ：$\\dfrac{-n x_1 + m x_2}{m - n}$。$3:1$ なら $\\dfrac{-1 \\cdot 2 + 3 \\cdot 8}{3 - 1} = 11$。内分と外分は別物でなく、符号ひとつ違いの兄弟。",
          figure: "<<HGH_adv_number_line_01_9>>",
        },
      ],
      formulaPreview: "(−1·2+3·8)/2 = 11",
      figureMarker: "<<NUMLINE_EXT_STEP9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "数直線上で、$A(1)$ と $B$ を結ぶ線分 $AB$ を $3 : 1$ に外分する点が $10$ でした。端 $B$ の座標はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "端 B の座標",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "前題（外分・step9）と、step7（内分の逆算）を思い出そう。今回はその合わせ技——「外分」した点が分かっていて、端 $B$ を「逆算」する。" },
        {
          layer: 2,
          text:
            "前題から変わったのは、$A$ の座標と、空いている場所。step7 では、内分の式の空いた場所が $B$ に移った。外分の式でも、同じことが起きている？",
        },
        {
          layer: 3,
          text:
            "外分の式 $\\dfrac{-n x_1 + m x_2}{m - n}$ で、今度は $B$ のところが空いている。$\\dfrac{-1 \\cdot 1 + 3B}{3-1} = 10$ → $-1 + 3B = 20$ → $B = 7$。図で見ると、$AP = 9$ が $3$ つ分だから $1$ つ分は $3$ で、$P(10)$ から $1$ つ分戻った所が $B$——式の答えと合っている。「外分（質的変化）」＋「逆算（逆）」の複合。二つの変化を重ねても、使う式は同じ。",
          figure: "<<HGH_adv_number_line_01_10>>",
        },
      ],
      formulaPreview: "(−1·1 + 3B)/2 = 10 → B = 7",
      figureMarker: "<<HGS_adv_number_line_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 直線上の点の位置は、座標の『差』と『重み付き平均』だけで——定規を当てずに——どこまで言い当てられる？

────────

**直線の上の点は、たった 1 つの座標で居場所が決まる。**

数直線——それは「数を並べて作った線」。直線の上の点の位置は、その点の **座標 $x$ という 1 つの数** で完全に決まります。

この単純さの上に、図形と方程式という大きな単元のすべてが乗っています。今回は、**$2$ 点について「距離」「真ん中」「分ける」の 3 種類の問いに、すべて計算だけで答えを出す** ——その入口です。

**1. 2 点の距離——座標の差の絶対値**

<<NUMLINE_DIST>>

数直線上に 2 点 $A(x_1)$, $B(x_2)$ があるとき、AB の距離は：

$$AB = |x_2 - x_1|$$

「**座標の差の絶対値**」。なぜ絶対値が要るか——$x_2 < x_1$ の場合（$B$ が $A$ より左にある場合）でも、距離は **正の量** で表したいから。「向き」の情報を捨て、「長さ」だけを取り出す道具が絶対値です。

例：$A(2), B(8)$ なら $|8 - 2| = 6$。$A(5), B(-3)$ なら $|-3 - 5| = 8$。

**2. 中点——2 つの座標の平均**

<<NUMLINE_MID>>

「中点」は、$A$ と $B$ の **ちょうど真ん中** の点。これは **$2$ つの座標の平均** で出ます：

$$\\text{中点} = \\dfrac{x_1 + x_2}{2}$$

例：$A(3), B(7)$ なら $(3+7)/2 = 5$。

シンプルな式ですが、これは「**真ん中＝平均**」という $1$ つの直感を式にしただけ。次の内分・外分は、この「平均」の発想を一段広げたものです。

**3. 内分——「重み付きの平均」**

中点は「ちょうど真ん中」。じゃあ「$A$ から $2$ ぶん、$B$ から $3$ ぶんの距離で分ける点は？」——これが **内分** の問い。

<<NUMLINE_INTERNAL>>

線分 $AB$ を **$m : n$ に内分する** 点 $P$ とは、$AP : PB = m : n$ となる点のこと。式は：

$$x_P = \\dfrac{n x_1 + m x_2}{m + n}$$

**覚え方の核**：$A$ の座標 $x_1$ に $n$（**反対側**の比）を掛け、$B$ の座標 $x_2$ に $m$（反対側の比）を掛け、合計を $(m+n)$ で割る——「**クロスして掛けて足す**」。

**なぜクロスするのか**：$m : n$ に分けると、$P$ は $B$ の方に **$m/(m+n)$** だけ寄っています。だから $B$ の重みは $m/(m+n)$、$A$ の重みは $n/(m+n)$——**遠い方の比が、その点の重みになる**。

これは「**重み付き平均**」そのもの。中点は $m = n = 1$ の特殊な場合：

$$\\dfrac{1 \\cdot x_1 + 1 \\cdot x_2}{1 + 1} = \\dfrac{x_1 + x_2}{2}$$

——中点の公式が内分の公式から自然に出てきます。

**4. 外分——線分の外で分ける**

ここで一段、概念を広げます。**外分** は、AB を「同じ比」で分けるけれど、点 $P$ が **線分の外側** にあるケース。

<<NUMLINE_EXTERNAL>>

線分 $AB$ を **$m : n$ に外分する** 点 $P$ とは、$P$ が線分 $AB$ の外にあって、$AP : BP = m : n$ となる点。式は：

$$x_P = \\dfrac{-n x_1 + m x_2}{m - n}$$

**覚え方の核**：これは **内分の公式の $n$ を $-n$ に置き換えただけ**。内分と外分で別々の公式を覚える必要がない——$1$ つの公式の中で、符号を変えるだけ。

**$m - n$（分母）の意味**：$m = n$ だと分母が $0$ になって計算できない。これは「$1:1$ で外分する点は存在しない」（無限遠にあるとも言える）ことを表しています。

────────

**もっと深く** — 内分と外分の統一視点

内分も外分も、**$P$ の座標を「$A$ と $B$ の加重平均」として表す** 視点で統一できます：

- 内分 ($m:n$)：$A$ の重み $\\dfrac{n}{m+n}$、$B$ の重み $\\dfrac{m}{m+n}$、合計 $1$
- 外分 ($m:n$)：$A$ の重み $\\dfrac{-n}{m-n}$、$B$ の重み $\\dfrac{m}{m-n}$、合計 $1$

**外分では片方の重みが負になり、合計はまだ $1$**——これが「線分の外」を意味します。重みが負になる、という感覚が外分の本質。

**$2$ 次元への自然な拡張**

平面上の 2 点 $A(x_1, y_1)$, $B(x_2, y_2)$ でも、内分・外分の公式は **$x$ と $y$ それぞれに独立に同じ形** で適用できます：

$$x_P = \\dfrac{n x_1 + m x_2}{m + n}, \\quad y_P = \\dfrac{n y_1 + m y_2}{m + n}$$

**平面の話を、数直線の話 $2$ つに分解できる**——これも座標幾何の便利さです。次の単元「平面上の点」では、この拡張がそのまま使えます。

**応用：三角形の重心**

三角形の **重心**（$3$ つの中線が交わる点）は、$3$ つの頂点の **平均**：

$$\\text{重心} = \\left(\\dfrac{x_1 + x_2 + x_3}{3},\\ \\dfrac{y_1 + y_2 + y_3}{3}\\right)$$

これも「平均」の発想の延長。$3$ 点に重み $1:1:1$ をつけた重心が、$3$ 中線の交点になる。中点・内分・重心はすべて、**「重み付き平均」という $1$ つの考え方** の家族です。

────────

**問いに戻ると**

「直線上の点の位置は、座標の『差』と『重み付き平均』だけで——どこまで言い当てられる？」——その答えはすべて **座標の差と重み付き平均** から出る。

- 距離 $= |x_2 - x_1|$（座標の差の絶対値）
- [中点] $= (x_1 + x_2)/2$（座標の平均）
- [内分] $= (nx_1 + mx_2)/(m+n)$（[重み付き平均]、遠い方の比が重み）
- [外分] $= (-nx_1 + mx_2)/(m-n)$（[内分]の $n$ を $-n$ に置き換え、重みが負になる）

$4$ つの公式に見えるが、根は **$1$ つの考え方——「重み付き平均」**。重みを $1:1$ にすれば [中点]、一般の $m:n$ にすれば [内分]、片方を負にすれば [外分]。これからの「平面上の点」も同じ発想で広がる。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 単元構成（距離・中点・内分・外分）を参考。問題の値はオリジナル。`,
};

/* ===== CR2: 円と直線の位置関係 ===== */
export const ADV_CIRCLE_LINE_SERIES: LearnerSeries = {
  id: "adv_circle_line_01",
  title: "円と直線の位置関係",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 共有点の個数を距離 $d$ と半径 $r$ で判定し、逆に「接する」「共有点をもつ」から直線を決める 10 問。",
  patternId: "CR2",
  unit: "advanced",
  revelationLabel: "d と r の大小で位置関係が決まる（d > r → 0、d = r → 1、d < r → 2）",
  drivingQuestion: "円と直線の位置関係を、絵を描かずに見抜けないか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "円 $x^2 + y^2 = 9$ と直線 $4x + 3y - 20 = 0$ の共有点の個数はいくつでしょう？",
      answer: 0,
      unit: "",
      unknownLabel: "共有点の個数",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        { layer: 1, text: "円と直線が「離れている／接する／交わる」を、絵を描かずに見分けるには何と何を比べればいい？ 円の中心と直線の関係に注目してみよう。" },
        { layer: 2, text: "中心から直線までの距離 $d$ と、半径 $r$ を比べたらどうだろう？ $d$ が $r$ より大きい・等しい・小さいで、位置はどう変わりそう？" },
        {
          layer: 3,
          text: "中心 $(0,0)$ から直線への距離は $d = \\dfrac{|0+0-20|}{\\sqrt{16+9}} = \\dfrac{20}{5} = 4$（図の赤い垂線）、半径は $r = 3$（図の青い線）。$d > r$ で、赤い垂線は円の外まで伸びてやっと直線に着く。直線は円に届かず、共有点は $0$ 個。",
          figure: "<<HGH_adv_circle_line_01_1>>",
        },
      ],
      formulaPreview: "d = 4 > r = 3 → 0 個",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "円 $x^2 + y^2 = 16$ と直線 $3x - 4y + 10 = 0$ の共有点の個数はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "共有点の個数",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前題と比べてみよう。やることは同じ「$d$ と $r$ を比べる」。今回はどちらが大きい？" },
        { layer: 2, text: "前題は $d > r$ で $0$ 個だった。今回 $d$ と $r$ を計算して大小を見ると？" },
        {
          layer: 3,
          text: "$d = \\dfrac{|10|}{\\sqrt{9+16}} = \\dfrac{10}{5} = 2$（図の赤い垂線）、$r = 4$（図の青い線）。$d < r$ で、垂線の足は円の内側にある。だから直線は円を突き抜けて交わり、共有点は $2$ 個。",
          figure: "<<HGH_adv_circle_line_01_2>>",
        },
      ],
      formulaPreview: "d = 2 < r = 4 → 2 個",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "円 $x^2 + y^2 = 5$ と直線 $x + 2y - 5 = 0$ の共有点の個数はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "共有点の個数",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "前題と比べてみよう。同じく $d$ と $r$ を比べる。円も直線も変わった今回、大小は前題と同じになりそう？" },
        { layer: 2, text: "前題は $d < r$ で $2$ 個、step1 は $d > r$ で $0$ 個だった。今回の $d$ と $r$ は、そのどちらかに入る？" },
        {
          layer: 3,
          text: "$d = \\dfrac{|-5|}{\\sqrt{1+4}} = \\dfrac{5}{\\sqrt{5}} = \\sqrt{5}$、$r = \\sqrt{5}$。$d = r$ なので、図の赤い垂線がそのまま半径になっている。垂線の足 $(1, 2)$ がちょうど円の上にのって接し、共有点は $1$ 個。",
          figure: "<<HGH_adv_circle_line_01_3>>",
        },
      ],
      formulaPreview: "d = √5 = r → 1 個",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "円 $x^2 + y^2 = 25$ と直線 $3x + 4y - 30 = 0$ の共有点の個数はいくつでしょう？",
      answer: 0,
      unit: "",
      unknownLabel: "共有点の個数",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        { layer: 1, text: "前題と比べてみよう。同じ手順。今回の $d$ と $r$、どちらが大きい？" },
        { layer: 2, text: "前題は $d=r$ で接していた。今回は計算するとどうなる？" },
        {
          layer: 3,
          text: "$d = \\dfrac{|-30|}{\\sqrt{9+16}} = \\dfrac{30}{5} = 6$（図の赤い垂線）、$r = 5$（図の青い線）。$d > r$ なので直線は円に届かず、$0$ 個。",
          figure: "<<HGH_adv_circle_line_01_4>>",
        },
      ],
      formulaPreview: "d = 6 > r = 5 → 0 個",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "円 $x^2 + y^2 = 9$ と直線 $4x + 3y + k = 0$ が接するとき、$k$ の正の値はいくつでしょう？",
      answer: 15,
      unit: "",
      unknownLabel: "$k$ の正の値",
      variationFromPrevious: "inverse",
      compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "前題と比べてみよう。ここまでは直線が全部決まっていて、共有点の個数を答えてきた。今回はその関係が裏返っている——何が分かっていて、何を探す？" },
        { layer: 2, text: "円の大きさも直線の係数も変わったが、大きな違いは 1 つ——前題は直線の側に分からない数が無く、個数のほうを答えた。今回は「接する」という位置関係のほうが先に分かっていて、直線の側に分からない数がある。" },
        {
          layer: 3,
          text: "使う道具は前題までと同じ——中心から直線までの距離 $d$ と半径 $r$。中心 $(0,0)$ から直線 $4x + 3y + k = 0$ までの距離は $d = \\dfrac{|k|}{\\sqrt{16+9}} = \\dfrac{|k|}{5}$、半径は $r = 3$。接するのは $d = r$ のときだから $\\dfrac{|k|}{5} = 3$、$|k| = 15$。図の赤い $2$ 本が接する直線で、$k = 15$ と $k = -15$（円をはさんで反対側に $1$ 本ずつ）。正のほうは左下の太い線で、$k = 15$。",
          figure: "<<HGH_adv_circle_line_01_5>>",
        },
      ],
      formulaPreview: "|k|/5 = 3 → k = ±15 → 正のほうは 15",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "円 $x^2 + y^2 = 9$ と直線 $4x + 3y + k = 0$ が共有点をもつような整数 $k$ は、全部で何個あるでしょう？",
      answer: 31,
      unit: "",
      unknownLabel: "整数 $k$ の個数",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "前題と比べてみよう。円も直線も前題のまま。違うのは、探すものに条件が 1 つ足されていること——何が足された？" },
        { layer: 2, text: "変わったのは 1 つ——前題は $k$ をぴたりと決める条件だった。今回は $k$ に幅があり、その幅の中で整数のものを数える。" },
        {
          layer: 3,
          text: "$d = \\dfrac{|k|}{5}$、$r = 3$ は前題と同じ。共有点をもつのは「接する」か「交わる」、つまり $d \\le r$ のとき。$\\dfrac{|k|}{5} \\le 3$ より $|k| \\le 15$、すなわち $-15 \\le k \\le 15$。図では、太い赤の $2$ 本（接線）と、その間の帯に入る直線がこれにあたる。**接する $k = \\pm 15$ も共有点を $1$ 個もつので、両端を含める**（ここを外すと $2$ 個足りなくなる）。整数は $-15$ から $15$ までで $15 + 15 + 1 = 31$ 個。Step 1 の直線（$k = -20$、図の点線）はこの帯の外にあった——だから共有点が無かった。",
          figure: "<<HGH_adv_circle_line_01_6>>",
        },
      ],
      formulaPreview: "|k| ≤ 15 → −15 ≤ k ≤ 15 → 整数は 31 個",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "円 $(x - 1)^2 + y^2 = 4$ と直線 $3x + 4y - 10 = 0$ の共有点の個数はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "共有点の個数",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "Step 4 までの「個数を答える」問題と比べてみよう。今回は円の中心が原点にない。距離を測るとき、何が変わる？" },
        { layer: 2, text: "円の半径と直線の定数も変わったが、大きな違いは 1 つ——円の中心が原点から動いたこと。半径の読み方も、比べる相手も、Step 4 までと同じ。" },
        {
          layer: 3,
          text: "図の赤い垂線は、原点からではなく円の中心 $(1, 0)$ から下ろす。$d = \\dfrac{|3\\cdot1 + 4\\cdot0 - 10|}{\\sqrt{9+16}} = \\dfrac{7}{5} = 1.4$、$r = 2$（図の青い線）。$d<r$ なので交わって $2$ 個。",
          figure: "<<HGH_adv_circle_line_01_7>>",
        },
      ],
      formulaPreview: "d = 7/5 < r = 2 → 2 個",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "円 $(x - 2)^2 + (y - 1)^2 = 9$ と直線 $4x - 3y - 20 = 0$ の共有点の個数はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "共有点の個数",
      variationFromPrevious: "same",
      compareWithStepId: "step7",
      hints: [
        { layer: 1, text: "前題と比べてみよう。中心が $(2,1)$ に。やり方は同じ——$d$ を出して $r$ と比べる。" },
        { layer: 2, text: "中心と半径、直線の式が変わった。距離を測りはじめる点が動いたぶん、前題の計算のどこが変わる？ 比べる相手になる半径は、今回の円の式のどこから読める？" },
        {
          layer: 3,
          text: "図の赤い垂線を、中心 $(2, 1)$ から下ろす。$d = \\dfrac{|4\\cdot2 - 3\\cdot1 - 20|}{\\sqrt{16+9}} = \\dfrac{15}{5} = 3$、$r = \\sqrt{9} = 3$。$d = r$ なので垂線の足がちょうど円の上にのり、接して $1$ 個。",
          figure: "<<HGH_adv_circle_line_01_8>>",
        },
      ],
      formulaPreview: "d = 3 = r → 1 個",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "円 $x^2 + y^2 = 5$ と直線 $y = 2x - 5$ の共有点の個数を、代入して 2 次方程式を作り判別式 $D$ で判定するといくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "共有点の個数",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        { layer: 1, text: "前題と比べてみよう。聞かれているもの（共有点の個数）は同じ。違うのは、通る道が問題文で指定されていること——その道は、Step 8 までの道と何が違う？" },
        { layer: 2, text: "円と直線も変わったが、大きな違いは 1 つ——判定の相手が「中心から直線までの距離」から「共有点の $x$ 座標そのものを解にもつ方程式」に移ったこと。" },
        {
          layer: 3,
          text: "$x^2 + (2x-5)^2 = 5$ を整理すると $5x^2 - 20x + 20 = 0$、両辺を $5$ で割って $x^2 - 4x + 4 = 0$。$D/4 = (-2)^2 - 4 = 0$ なので実数解は $1$ 個（重解 $x=2$）。この解が共有点の $x$ 座標（図の赤い $x = 2$）なので、共有点も $(2, -1)$ の $1$ 個で接する。距離の道でも $d = \\dfrac{|-5|}{\\sqrt{5}} = \\sqrt{5} = r$ で接する——$2$ つの道が同じ答えに着く。",
          figure: "<<HGH_adv_circle_line_01_9>>",
        },
      ],
      formulaPreview: "D = 0 → 1 個",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "直線 $y = 2x + k$ が円 $x^2 + y^2 = 5$ と異なる $2$ 点で交わるような整数 $k$ は、全部で何個あるでしょう？（判別式 $D$ で考えてみよう）",
      answer: 9,
      unit: "",
      unknownLabel: "整数 $k$ の個数",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "前題と比べてみよう。円も直線も前題と同じ顔ぶれ。でも問われ方は 2 つ変わっている——何と何が入れ替わった？" },
        { layer: 2, text: "変わったのは 2 つ——Step 5 でやった「向きの入れ替え」と、Step 6 でやった「整数を数える」が、今度は判別式の道の上で同時に起きている。" },
        {
          layer: 3,
          text: "前題と同じ道で始める。$x^2 + (2x+k)^2 = 5$ を整理すると $5x^2 + 4kx + k^2 - 5 = 0$。異なる $2$ 点で交わるのは、この $2$ 次方程式が異なる $2$ 実数解をもつとき、つまり $D>0$。$D/4 = (2k)^2 - 5(k^2-5) = 25 - k^2 > 0$ より $k^2 < 25$、$-5 < k < 5$。$k$ は $y$ 切片なので、図では $y$ 軸の上の $-5$ と $5$ の間にあたる。**接する $k = \\pm 5$（図の点線）は共有点 $1$ 個なので、ここでは端を含めない**（前題の $k=-5$ がちょうどその境目だった）。整数は $-4, -3, \\ldots, 4$ の $9$ 個で、図の $y$ 軸に並ぶ赤い点の数。距離の道でも同じ：直線を $2x - y + k = 0$ と書くと $d = \\dfrac{|k|}{\\sqrt{5}}$、$r = \\sqrt{5}$、$d < r$ から $|k| < 5$ ——同じ幅に着く。",
          figure: "<<HGH_adv_circle_line_01_10>>",
        },
      ],
      formulaPreview: "D/4 = 25 − k² > 0 → −5 < k < 5 → 整数は 9 個",
    },
  ],
  derivation: `**中心の問い** ｜ 円と直線の位置関係を、絵を描かずに見抜けないか？

────────

**円と直線の関係は、たった 3 通り。**

直線を少しずつ動かして円に近づけていく——どこかで円に **触れ**、もう少し動かすと **貫き**、さらに動かすと反対側で **離れていく**。連続的に変わるけれど、ある瞬間の関係は **3 通りだけ**：

- **離れている**：共有点 $0$ 個
- **接する**：共有点 $1$ 個
- **交わる**：共有点 $2$ 個

<<CIRCLE_LINE_POSITIONS>>

この 3 つを、**絵を描かずに、計算だけで見抜きたい**——これがこの単元の問いです。

**方法 1：距離 $d$ と半径 $r$ を比べる（最短ルート）**

円の中心から直線までの距離 $d$ と、円の半径 $r$ を比べるだけで、位置関係は決まります：

| $d$ と $r$ | 位置関係 | 共有点 |
|---|---|---|
| $d > r$ | 離れている | $0$ 個 |
| $d = r$ | 接する | $1$ 個 |
| $d < r$ | 交わる | $2$ 個 |

直感的にも明らかです——中心から直線まで「半径より遠い」なら直線は円に届かない、「半径と同じ」ならぎりぎり $1$ 点で触れる、「半径より近い」なら直線が円を貫く。

「点と直線の距離」 で学んだ公式

$$d = \\dfrac{|a x_0 + b y_0 + c|}{\\sqrt{a^2 + b^2}}$$

を、円の中心 $(x_0, y_0)$ と直線 $ax + by + c = 0$ に当てるだけ。**距離公式 $1$ 回で判定が終わる**。

**方法 2：連立して判別式 $D$ を見る**

別のルートもあります。**円と直線の方程式を連立** し、$y$ を消去すると $x$ の $2$ 次方程式が出ます。その解の個数 = 共有点の個数なので、[判別式] $D$ で判定できます：

| $D$ | 共有点 |
|---|---|
| $D > 0$ | $2$ 個（交わる） |
| $D = 0$ | $1$ 個（接する） |
| $D < 0$ | $0$ 個（離れている） |

これは、$2$ 次方程式の単元で [判別式] を使って「解の個数を $D$ で判定」したのと同じ発想。

**どちらが簡単？**

**方法 1（$d$ と $r$ を比べる）** が圧倒的に簡単です。連立して展開して整理する必要がなく、距離公式 $1$ 回で答えが出る。

ただし方法 2 は「**接点の座標を実際に求めたい**」「**パラメータの範囲を求めたい**」とき必要になります。両方使える状態にしておくのが理想。

**Step 1〜4・7〜8：距離 $d$ で判定する練習**

これらの問題では、いろいろな円と直線について、距離 $d$ を計算して位置関係を判定しました。Step 1〜4 は **原点中心の円**、Step 7〜8 は **中心が原点でない円**。$d$ と $r$ の大小を比べるだけで、$0/1/2$ の答えが出てくる——同じ手順を繰り返すうちに、計算が手に馴染んできます。

**Step 5〜6：逆に読む——「接する」は境目**

Step 5 では、与えるものと求めるものが **入れ替わり** ました。直線 $4x + 3y + k = 0$ の $k$ が分からない代わりに、「**接する**」という位置関係のほうが先に与えられている。使う関係式は同じ $d = r$ ですが、こんどは $k$ について解く——**判定の式は、そのまま条件の式として読める**。

これが効くのは、$d = r$（接する）が **境目** だからです。$k$ を動かすと直線は平行に動き、$d$ は連続に変わる。だから「離れている／接する／交わる」の切り替わる瞬間＝境目さえ押さえれば、その両側がまるごと決まります。Step 6 はその読みで、**共有点をもつ $k$ の幅** を出し、そこに「整数だけ」という条件を $1$ つ足して数えました。境目の $k$ 自身も共有点を $1$ 個もつので、**端を含める**——ここが落とし穴です。

**Step 9〜10：もう $1$ つの道——質的変化と複合**

Step 9〜10 では、同じ問いを **別の方法（連立して判別式 $D$）** で解きました。

Step 9 は、円 $x^2 + y^2 = 5$ と直線 $y = 2x - 5$ について、$y$ を消去して $5x^2 - 20x + 20 = 0$ → $x^2 - 4x + 4 = 0$ → $D/4 = 0$ → 接する（$1$ 個）。方法 1 で計算しても、$d = \\dfrac{|-5|}{\\sqrt{5}} = \\sqrt{5} = r$ → 接する。**$2$ つの道が同じ答えに到達する**——「**$1$ つの真実に $2$ つの道**」を体感する場面です。

Step 10 は、その新しい道の上で Step 5 の **逆読み** と Step 6 の **整数を数える** を同時にやる問題でした。$D>0$ から $-5 < k < 5$。距離の道で解いても $d < r$ から $|k| < 5$ で、**同じ幅**。道が $2$ 本あるということは、**片方でもう片方を検算できる** ということでもあります。

────────

**もっと深く** — 接点・接線・パラメータ範囲

**接点・交点の座標を求めるには**：方法 2 が使える。連立して出た $2$ 次方程式の解 $x$ が、接点・交点の $x$ 座標。これを直線の式に代入すれば $y$ も出る。「位置関係だけ知りたい」なら方法 1 で十分だが、「**点の座標まで押さえたい**」なら方法 2 に進む。接点だけなら、中心から直線に下ろした垂線の足としても求まる。

**円外の点から接線を引く**：点 $(x_0, y_0)$ から円に引いた接線の式を求める典型問題。「接線の傾きを $m$ とおいて、$d = r$ の条件から $m$ を決める」流儀と、「接点を $(s, t)$ とおいて関係式を立てる」流儀がある。前の流儀は $d = r$ が起点、後の流儀は「接点が円の上にある」ことと「接線が $(x_0, y_0)$ を通る」ことが起点になる。

**パラメータの範囲**：Step 6・Step 10 で扱ったのは、直線の **定数項** が動く場合（平行に動く直線）でした。**傾き $m$ のほうが動く**場合——「点 $(0, 5)$ を通る直線が円と $2$ 点で交わるような $m$ の範囲は？」——も、やることは同じ。$d < r$ または $D > 0$ の **不等式を $m$ について解く** だけ。方法 1 なら $d$ を $m$ で表す、方法 2 なら $D$ を $m$ で表す。ただし傾きが動くときは直線が円のまわりを回るので、$d$ の式が $m$ の分数式になり、扱いは少し重くなります。

**円と円の位置関係への拡張**：$2$ つの円の位置関係も、**中心間の距離** と **半径の和・差** を比べると決まります。考え方は同じ——「**距離で位置関係を判定する**」発想は、図形と方程式の中心的な道具です。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 単元構成（距離 $d$ による判定と判別式 $D$ による判定の $2$ つの方法を並列に扱う）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「円と直線の位置関係を、絵を描かずに見抜けないか？」——その答えは、

**中心から直線までの距離 $d$ と、円の半径 $r$ を比べるだけ。**

$d > r$ なら離れている（$0$ 個）、$d = r$ なら接する（$1$ 個）、$d < r$ なら交わる（$2$ 個）。
連立＋判別式 $D$ という別の道もあり、同じ答えに到達する——でも **距離 $d$ ひとつ** で「絵を描かずに見抜く」ことができる。

そしてこの $3$ つの関係式は、**読む向きを変えれば、そのまま直線を決める条件になる**。$d = r$ は「接するかどうか」の判定であると同時に、「接するような直線はどれか」の条件式でもある——絵を描かずに見抜けるということは、絵を描かずに **作れる** ということでもあります。これがこの単元の到達点。`,
};

/* ===== CR3: 円の接線の公式 ===== */
export const ADV_CIRCLE_TANGENT_SERIES: LearnerSeries = {
  id: "adv_circle_tangent_01",
  title: "円の接線の公式",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 円 $x^2 + y^2 = r^2$ 上の点 $(a, b)$ における接線 $ax + by = r^2$ を $10$ 問で身につける。",
  patternId: "CR3",
  unit: "advanced",
  revelationLabel: "円の接線は ax + by = r²（接点が (a, b)）——xx + yy = r² の片方を a, b に置き換えるだけ",
  drivingQuestion: "円の接線を、接点が分かれば $1$ 行で書けないか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "円 $x^2 + y^2 = 10$ 上の点 $P(3, 1)$ における接線は $3x + y = N$。$N$ はいくつでしょう？",
      answer: 10,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        { layer: 1, text: "円の上に点 $P$ をとって、そこで円にちょうど触れる直線を思いうかべてみよう。$P$ の座標だけが分かっているとき、その直線の式は一行で書けないかな？ 円の式を、接点の座標で「読み替える」としたら、どんな形になりそう？" },
        { layer: 2, text: "接線の右辺は、円の式の右辺とどんな関係になりそう？ $P(3,1)$ を使って $3x + y = ?$ の右辺を予想してみよう。" },
        {
          layer: 3,
          text: "公式：円 $x^2+y^2=r^2$ 上の点 $(a,b)$ の接線は $ax + by = r^2$（$xx+yy=r^2$ の片方を $a,b$ に置き換える）。図の赤い $2$ 本のように、左辺の係数 $3$ と $1$ は半径 $OP$ の横と縦で、接線はこの $OP$ に垂直。右辺は円の右辺そのままで $N = 10$。$P(3, 1)$ を左辺に入れても $3 \\cdot 3 + 1 \\cdot 1 = 10$ になり、確かに $P$ を通る。",
          figure: "<<HGH_adv_circle_tangent_01_1>>",
        },
      ],
      formulaPreview: "3x + y = 10",
      figureMarker: "<<CIRCLE_TANGENT_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "円 $x^2 + y^2 = 13$ 上の点 $P(2, 3)$ における接線は $2x + 3y = N$。$N$ はいくつでしょう？",
      answer: 13,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "前題（接線の公式）と比べてみよう。やることは同じ。右辺はいつも何だった？" },
        { layer: 2, text: "円と接点が変わった。前題の接線の右辺は、円の式のどこにある数と同じだった？" },
        {
          layer: 3,
          text: "$N = 13$。右辺はいつも $r^2$ で、図の $OP$ の $2$ 乗 $2^2 + 3^2 = 13$ と同じ数。接点 $(2,3)$ は左辺の係数になるだけ（図の赤い横 $2$ と縦 $3$）。",
          figure: "<<HGH_adv_circle_tangent_01_2>>",
        },
      ],
      formulaPreview: "2x + 3y = 13",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "円 $x^2 + y^2 = 25$ 上の点 $P(4, 3)$ における接線は $4x + 3y = N$。$N$ はいくつでしょう？",
      answer: 25,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "前題と比べてみよう。同じ公式。今回は接点が円上にあるか検算もしてみよう——どう確かめる？" },
        { layer: 2, text: "変わったのは円と接点の値。接点 $(a,b)$ が円の上なら $a^2+b^2=r^2$ が成り立つ。前題の接点でもそうだった？ 今回の接点ではどう？" },
        {
          layer: 3,
          text: "図の直角三角形は横 $4$・縦 $3$・半径 $5$。$4^2+3^2 = 25$ ✓ で接点は円上。$N = 25$。",
          figure: "<<HGH_adv_circle_tangent_01_3>>",
        },
      ],
      formulaPreview: "4x + 3y = 25",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "円 $x^2 + y^2 = 17$ 上の点 $P(-1, 4)$ における接線は $-x + 4y = N$。$N$ はいくつでしょう？",
      answer: 17,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step3",
      hints: [
        { layer: 1, text: "前題と比べてみよう。今回は接点の $x$ 座標が負の $-1$。公式はそのまま使えるかな？" },
        { layer: 2, text: "前題の接点は原点から見て右上、今回は左上にある。接点が左へ移ると、接線の式のうち、変わるのはどこで、変わらないのはどこ？" },
        {
          layer: 3,
          text: "図の赤い線のとおり、$P$ は原点から左へ $1$、上へ $4$。左向きだから係数も $-1$ で、$(-1)x + 4y = 17$ より $-x + 4y = 17$。$N = 17$。負の座標も公式はそのまま。",
          figure: "<<HGH_adv_circle_tangent_01_4>>",
        },
      ],
      formulaPreview: "-x + 4y = 17",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "円 $x^2 + y^2 = 29$ 上の点 $P(-2, 5)$ における接線は $-2x + 5y = N$。$N$ はいくつでしょう？",
      answer: 29,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        { layer: 1, text: "前題と比べてみよう。同じく接点の $x$ が負。$a=-2, b=5$ を入れるだけ。" },
        { layer: 2, text: "前題と変わったのは円と接点の値。接点は同じ左上にある。前題の右辺は、何で決まっていた？" },
        {
          layer: 3,
          text: "図の赤い線のとおり、左へ $2$、上へ $5$ だから係数は $-2$ と $5$。右辺は $r^2$ のままで $-2x + 5y = 29$。$N = 29$。検算 $(-2)^2 + 5^2 = 29$ ✓ で接点は円上。",
          figure: "<<HGH_adv_circle_tangent_01_5>>",
        },
      ],
      formulaPreview: "-2x + 5y = 29",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "円 $x^2 + y^2 = 20$ 上の点 $P(2, -4)$ における接線は $2x - 4y = N$。$N$ はいくつでしょう？",
      answer: 20,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        { layer: 1, text: "前題と比べてみよう。今度は $y$ 座標が負。$a=2, b=-4$。公式は変わる？" },
        { layer: 2, text: "前題の接点は左上、今回は右下で、円の大きさも変わった。前題で接点の座標が負だったとき、マイナスがついたのは接線の式の左辺と右辺のどちら？" },
        {
          layer: 3,
          text: "図の赤い線のとおり、右へ $2$、下へ $4$ だから係数は $2$ と $-4$。右辺は $r^2$ のままで $N = 20$。検算 $2^2 + (-4)^2 = 20$ ✓。$y$ が負でも公式はそのまま、符号だけ注意。",
          figure: "<<HGH_adv_circle_tangent_01_6>>",
        },
      ],
      formulaPreview: "2x − 4y = 20",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "円 $x^2 + y^2 = 25$ 上のある点 $P(a, b)$ における接線が、$6x + 8y = 50$ と書かれていました。接点の $x$ 座標 $a$ はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "接点の x 座標 a",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        { layer: 1, text: "ここで問いが逆向きになった。前題までは接点をもらって接線の式を書いた。今回は接線の式のほうが先に分かっていて、接点を当てる。前題までに見てきた形と、この式の見た目を比べてみよう——そのまま重ねられる？" },
        { layer: 2, text: "円の大きさも変わったが、大きな違いは向きで、使う形は同じ。ただし公式の形なら、右辺は円の右辺と同じ数になっているはず。この式の右辺は、円の右辺と同じ数かな？" },
        {
          layer: 3,
          text: "公式の形は $ax + by = r^2$ で、右辺は $r^2 = 25$ のはず。ところが与えられた式の右辺は $50$。係数をそのまま読んだ点 $(6, 8)$ は、図のとおり円の外にあって接点ではない。両辺を $2$ で割ると $3x + 4y = 25$ となって公式の形にそろう。係数を読むと $a = 3$、$b = 4$（図の赤い点 $P$）。検算 $3^2 + 4^2 = 25$ ✓ で接点は円上にある。接点から接線を書いてきた前題までを、そのまま逆向きに読んだだけ。",
          figure: "<<HGH_adv_circle_tangent_01_7>>",
        },
      ],
      formulaPreview: "6x + 8y = 50 → 3x + 4y = 25 → a = 3",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "円 $x^2 + y^2 = 5$ の **外側の点 $(3, 1)$** から接線を $2$ 本引く。接点を $(a, b)$ とおくと $a$ の値は $2$ つ得られる。**大きいほうの $a$** はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "大きいほうの a",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        { layer: 1, text: "ここで問いがガラッと変わった。今度は円の「外」の点から接線を2本引く。接点 $(a,b)$ はまだ分からない——でも接点について、どんな条件が2つ立てられそう？" },
        { layer: 2, text: "接点は円の上にあり、接線は外の点を通る。その $2$ 本を連立したとき、$a$ は何個出るか。" },
        {
          layer: 3,
          text: "接点 $(a, b)$ での接線は $ax + by = 5$。これが点 $(3, 1)$ を通るから $3a + b = 5$。つまり接点は、図の赤い直線 $3x + y = 5$ の上にある。もう $1$ つの条件は、接点が円の上にあること：$a^2 + b^2 = 5$。$b=5-3a$ を代入して $a^2 + (5-3a)^2 = 5$、整理して $10a^2 - 30a + 20 = 0$、両辺を $10$ で割って $a^2-3a+2=0$、$(a-1)(a-2)=0$。$a=1$ または $a=2$（図の赤い $2$ 点）、大きいほうは $a=2$。接線の公式＋「接点は円上」を連立する応用。",
          figure: "<<HGH_adv_circle_tangent_01_8>>",
        },
      ],
      formulaPreview: "a = 1, 2（接点: (1,2), (2,-1)）",
      figureMarker: "<<HGS_adv_circle_tangent_01_8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "円 $x^2 + y^2 = 10$ の外側の点 $(4, 2)$ から接線を $2$ 本引く。接点を $(a, b)$ とおくとき、**大きいほうの $a$** はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "大きいほうの a",
      variationFromPrevious: "same",
      compareWithStepId: "step8",
      hints: [
        { layer: 1, text: "前題と比べてみよう。同じ「外の点から2本の接線」。立てる2条件は何だった？" },
        { layer: 2, text: "前題と同じく、$2$ 条件を連立する。接点は円の上にあり、接線は外の点を通る。その $2$ 本から $a$ が何個出るか。" },
        {
          layer: 3,
          text: "接線 $ax + by = 10$ が点 $(4, 2)$ を通るから $4a + 2b = 10$、つまり $b = 5 - 2a$。接点は、図の赤い直線 $4x + 2y = 10$ と円の交点。$a^2+b^2=10$ に代入して $a^2 + (5-2a)^2 = 10$、整理して $5a^2 - 20a + 15 = 0$、両辺を $5$ で割って $a^2-4a+3=0$、$(a-1)(a-3)=0$。$a=1$ または $a=3$（図の赤い $2$ 点）、大きいほうは $a=3$。",
          figure: "<<HGH_adv_circle_tangent_01_9>>",
        },
      ],
      formulaPreview: "a = 1, 3（接点: (1,3), (3,-1)）",
      figureMarker: "<<HGS_adv_circle_tangent_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "円 $x^2 + y^2 = 25$ の外側にある点 $Q$ から接線を $2$ 本引いたら、接点がちょうど $(3, 4)$ と $(4, -3)$ になりました。$Q$ の $x$ 座標はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "Q の x 座標",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        { layer: 1, text: "step8・step9 と比べてみよう。あちらは外の点をもらって接点を探した。今回は分かっているものと求めるものが入れかわっている——step7 でやった逆向きの読み方が、この場面でも効かないかな？" },
        { layer: 2, text: "円の大きさも変わったが、大きな違いは向き。$2$ つの接点はどちらも分かっているのだから、そこから書けるものが $2$ つある。その $2$ つと点 $Q$ は、どんな関係にある？" },
        {
          layer: 3,
          text: "接点 $(3,4)$ での接線は $3x + 4y = 25$、接点 $(4,-3)$ での接線は $4x - 3y = 25$（どちらも接点の座標を係数にするだけ）。$Q$ は図の赤い $2$ 直線がともに通る点、つまり交点。連立して、第 $1$ 式 $\\times 3$ ＋ 第 $2$ 式 $\\times 4$ で $25x = 175$、$x = 7$（このとき $y = 1$）。検算：$Q(7,1)$ は $7^2+1^2=50 > 25$ なので確かに円の外。「外の点から $2$ 本」の場面（質的変化）を、接点から出発して逆向きにたどった複合の問題。",
          figure: "<<HGH_adv_circle_tangent_01_10>>",
        },
      ],
      formulaPreview: "3x+4y=25 と 4x−3y=25 の交点 → Q(7, 1)",
      figureMarker: "<<HGS_adv_circle_tangent_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 円の接線を、接点が分かれば $1$ 行で書けないか？

────────

**円の接線：覚え方は $xx + yy = r^2$ → $ax + by = r^2$**

円 $x^2 + y^2 = r^2$ 上の点 $P(a, b)$ における接線は、

$$ax + by = r^2$$

これだけ。覚え方は——「**$xx + yy = r^2$ の $x$ の片方を $a$ に、$y$ の片方を $b$ に置き換える**」。

| | 左辺 | 右辺 |
|---|---|---|
| 円の方程式 | $x \\cdot x + y \\cdot y$ | $r^2$ |
| 接線の方程式 | $a \\cdot x + b \\cdot y$ | $r^2$ |

<<CIRCLE_TANGENT_AT_POINT>>

なぜこんな単純な式が成り立つのか——導出を $1$ 度だけ追ってみましょう。

**導出**

まず、$a, b$ がどちらも $0$ でないとき。接点 $P(a, b)$ と原点 $O$ を結ぶ直線 $OP$ の傾きは $\\dfrac{b}{a}$。**接線は半径 $OP$ と直交する**（円の接線は接点を通る半径と垂直）ので、接線の傾きは $-\\dfrac{a}{b}$。

$P(a, b)$ を通る傾き $-\\dfrac{a}{b}$ の直線：

$$y - b = -\\dfrac{a}{b}(x - a)$$

両辺に $b$ をかけて整理：

$$by - b^2 = -ax + a^2$$

$$ax + by = a^2 + b^2$$

ここで $P(a, b)$ は円上の点だから $a^2 + b^2 = r^2$。よって、

$$ax + by = r^2$$

これが接線の公式。

接点が軸の上にあるとき（$a = 0$ または $b = 0$）は、接線は $x = \\pm r$ か $y = \\pm r$ です。たとえば接点 $(r, 0)$ を公式に入れると $rx = r^2$、つまり $x = r$——この場合も、公式はそのまま成り立ちます。

**Step 1〜6：公式を当てるだけ**

最初の $6$ 問では、円と接点を渡されて公式に代入するだけ：

- 円 $x^2+y^2 = 10$、接点 $(3, 1)$ → 接線 $3x + y = 10$
- 円 $x^2+y^2 = 17$、接点 $(-1, 4)$ → 接線 $-x + 4y = 17$
- 円 $x^2+y^2 = 20$、接点 $(2, -4)$ → 接線 $2x - 4y = 20$

接点の座標が負でも、公式はそのまま。**接点の $x$ 座標 = $x$ の係数、$y$ 座標 = $y$ の係数、右辺 = $r^2$**——機械的にあてはめれば終わる。検算は「$a^2 + b^2 = r^2$ になっているか」を見るだけ。

**Step 7：同じ公式を逆から読む**

Step 7 では向きが反転します。接線の式のほうが与えられて、接点を当てる。公式が「接点 → 接線」の一方通行ではなく、**両方向に読める等式**であることを確かめる $1$ 問です。

ただし落とし穴がひとつ。$6x + 8y = 50$ という式は、確かに円 $x^2+y^2=25$ の接線ですが、**係数をそのまま読んで接点 $(6, 8)$ とするのは誤り**です（$6^2 + 8^2 = 100 \\neq 25$）。公式の形 $ax + by = r^2$ は、**右辺が $r^2$ ちょうどのとき**にだけ「左辺の係数＝接点」が成り立つ。両辺を $2$ で割って $3x + 4y = 25$ にそろえてはじめて、接点 $(3, 4)$ が読める。**直線は係数を何倍しても同じ直線だが、接点が読めるのは $1$ つの倍率だけ**——検算 $a^2+b^2=r^2$ は、その倍率を選び直したかどうかを教えてくれます。

**Step 8〜10：質的変化——円外の点から接線を引く**

Step 8 以降は、状況が変わります。接点 $(a, b)$ は **与えられていない**——代わりに、**円の外側の点** $(x_0, y_0)$ が渡され、そこから引いた接線を求める。

円の外側の点から円には、接線が **$2$ 本** 引けます。$2$ つの接点 $(a, b)$ をどう見つけるか——ここで接線の公式が活躍します。

接点が $(a, b)$ なら、接線の式は $ax + by = r^2$。**この直線が外側の点 $(x_0, y_0)$ を通る** ので、

$$a \\cdot x_0 + b \\cdot y_0 = r^2 \\quad \\cdots ①$$

また、$(a, b)$ は円上の点だから、

$$a^2 + b^2 = r^2 \\quad \\cdots ②$$

①は $a, b$ の $1$ 次式、②は $a, b$ の $2$ 次式。**この $2$ つを連立** して $(a, b)$ を求めると、解が $2$ 組出てくる——それが $2$ つの接点。

たとえば Step 8 では、円 $x^2+y^2=5$ と外側の点 $(3, 1)$ から、$3a + b = 5$ と $a^2+b^2=5$ を連立。$b = 5 - 3a$ を代入すると $a^2 - 3a + 2 = 0$ → $(a-1)(a-2) = 0$ → $a = 1, 2$。$2$ つの接点は $(1, 2)$ と $(2, -1)$、対応する接線は $x + 2y = 5$ と $2x - y = 5$。

<<CIRCLE_TANGENT_FROM_EXTERNAL>>

**Step 10：外の場面を、逆からたどる**

最後の $1$ 問は、この道を反対向きに歩きます。与えられるのは $2$ つの接点のほうで、求めるのは **外の点そのもの**。接点が分かっていれば接線は Step 1〜6 の公式で $1$ 行ずつ書けるので、あとは $2$ 直線の交点を出すだけ——円の問題が、$2$ 元 $1$ 次連立に落ちます。①は「外の点が接線上にある」という条件でしたが、それを $a, b$ について解けば接点が、$x_0, y_0$ について解けば外の点が出る。**同じ $1$ つの式を、どちらの文字について解くかだけの違い**です。

**$1$ つの公式が、$2$ つの場面で働く**——接点が与えられているときも、接点を探すときも、起点はいつも「$ax + by = r^2$」。接点を変数として扱えば、外側の点から引く接線も $1$ 行の公式から導けます。

────────

**もっと深く** — 「接線の式は、円の式の片方の $x, y$ を $a, b$ に置き換えた形」

なぜ円の接線の公式は、円の方程式と **そっくり** なのか。これは偶然ではありません。

**接する** とは「$2$ つの図形が $1$ 点を共有し、その点で同じ方向を持つ」こと。接点 $(a, b)$ では、円と接線は「$1$ 点で出会い、そこで同じ向きに伸びる」。だから接線の方程式は、円の方程式から「**その $1$ 点だけを通る条件**」を取り出した形になる——$xx + yy = r^2$ の $x$ の片方を $a$ に、$y$ の片方を $b$ に固定するイメージ。

この「**もとの図形と接線の式が似る**」現象は、円以外にも広がります。

| 図形 | 方程式 | 接点 $(a, b)$ における接線 |
|---|---|---|
| 円 | $x^2 + y^2 = r^2$ | $ax + by = r^2$ |
| 円（中心 $(p, q)$） | $(x-p)^2 + (y-q)^2 = r^2$ | $(a-p)(x-p) + (b-q)(y-q) = r^2$ |
| 放物線 | $y^2 = 4px$ | $by = 2p(x + a)$ |
| 楕円 | $\\dfrac{x^2}{p^2} + \\dfrac{y^2}{q^2} = 1$ | $\\dfrac{ax}{p^2} + \\dfrac{by}{q^2} = 1$ |

$2$ 乗の項は、どれも「$xx$ を $ax$ に、$yy$ を $by$ に置き換える」パターン。ただし放物線のように $1$ 次の項 $x$ があるときは、その $x$ を $x$ と $a$ の平均 $\\dfrac{x + a}{2}$ に置き換える（$4px \\to 4p \\cdot \\dfrac{x + a}{2} = 2p(x + a)$）。**「接線の式は、もとの式の $x$ と $y$ を $1$ つずつ接点の値に取りかえた形」**——この発想は数Ⅲ「微分による接線」に直結します。

**接線の長さ**：円外の点 $Q(x_0, y_0)$ から円 $x^2+y^2=r^2$ に引いた接線の **接点までの長さ** $\\ell$ は、三平方の定理で計算できる：

$$\\ell = \\sqrt{x_0^2 + y_0^2 - r^2}$$

中心 $O$、接点、$Q$ で直角三角形ができる（接点で $90°$）ので、$|OQ|^2 = r^2 + \\ell^2$ から $\\ell$ が出る。Step 10 の $Q(7, 1)$ と円 $x^2+y^2=25$ なら $\\ell = \\sqrt{49 + 1 - 25} = 5$——接点までの長さが半径とちょうど同じ、という気持ちのよい配置でした。

**$r^2 = 1$ のとき**：単位円 $x^2 + y^2 = 1$ 上の点 $(a, b)$ における接線は $ax + by = 1$——[三角関数] の議論でしばしば登場する形。$\\sin, \\cos$ の [単位円] との橋渡しになります。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 単元構成と「$xx + yy = r^2$ の片方を $a, b$ に置き換える」覚え方を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「円の接線を、接点が分かれば $1$ 行で書けないか？」——その答えは、

**接点 $(a, b)$ なら接線は $ax + by = r^2$。$xx + yy = r^2$ の片方を $a, b$ に変えるだけ。**

$1$ つの公式は、接点が与えられたときに即座に接線を書く道具にも、接線から接点を読み取る道具にも、円外の点から接線を引くときの起点（$ax + by = r^2$ が通過する条件）にもなる。**「接線」という幾何の問いが、$2$ 元 $1$ 次・$2$ 次の連立に帰着する**——図形と方程式の真骨頂が、ここに現れています。`,
};

/* ===== BD1: 束の考え方（線束・円束） ===== */
export const ADV_BUNDLE_SERIES: LearnerSeries = {
  id: "adv_bundle_01",
  showComparedFigure: true,
  title: "束の考え方",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — $2$ 直線（や $2$ 円）の交点を求めずに、その交点を通る直線・円を作る $L_1 + k L_2 = 0$ の発想を $10$ 問で身につける。根軸と定点問題まで。",
  patternId: "BD1",
  unit: "advanced",
  revelationLabel:
    "$L_1 + k L_2 = 0$ は $k$ をどう選んでも $L_1, L_2$ の交点を通る——直線でも円でも同じ手順で $k$ が決まる",
  drivingQuestion: "$2$ 直線の交点を、いちいち座標で求めずに、その交点を通る直線をどう書ける？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "$2$ 直線 $L_1: x + y - 3 = 0$ と $L_2: 2x - y = 0$ の交点と、点 $P(0, 1)$ を通る直線を、束 $L_1 + k L_2 = 0$ の形で表したい。$k$ はいくつでしょう？",
      answer: -2,
      unit: "",
      unknownLabel: "束の係数 k",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "交点の座標は、まだ求めていない。それでも束の式は、$k$ をどう選んでも交点を通ってくれる。では、手もとに残っている自由（$k$）を、点 $P$ のためにどう使う？",
        },
        {
          layer: 2,
          text:
            "$P$ を代入すると、$L_1$ と $L_2$ にそれぞれ「具体的な数」が入る。その数から $k$ について解けないか？",
        },
        {
          layer: 3,
          text:
            "$L_1(0, 1) = 0 + 1 - 3 = -2$、$L_2(0, 1) = 2 \\cdot 0 - 1 = -1$。束も $P$ で $0$ になるはず：$-2 + k \\cdot (-1) = 0$ → $k = -2$。図のように、$k$ を変えると直線は交点 $Q$ のまわりを回り、$k = -2$ の赤い直線が $P$ に当たる。**$L_1, L_2$ の交点を一度も計算せずに $k$ が出た**——これが束の核。",
          figure: "<<HGH_adv_bundle_01_1>>",
        },
      ],
      formulaPreview: "(x+y-3) + k(2x-y) = 0, P(0,1) → k = -2",
      figureMarker: "<<BUNDLE_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "$2$ 直線 $L_1: x + 2y - 5 = 0$ と $L_2: 3x - y - 1 = 0$ の交点と、点 $P(1, 1)$ を通る直線。束 $L_1 + k L_2 = 0$ の $k$ はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "束の係数 k",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text:
            "$L_1, L_2$ の係数も $P$ の値も変わった。でも **手順** はどうだろう。Step 1 で何をした？",
        },
        {
          layer: 3,
          text:
            "Step 1 と同じレシピ：$P$ を代入して $L_1(P) + k L_2(P) = 0$。今は $L_1(1, 1) = -2$、$L_2(1, 1) = 1$。$-2 + k = 0$ → $k = 2$。束に戻すと $7x - 7 = 0$、つまり $x = 1$ で、図の赤い直線のとおり $Q$ と $P$ を通る。**式は違うが、操作は同じ**。",
          figure: "<<HGH_adv_bundle_01_2>>",
        },
      ],
      formulaPreview: "(x+2y-5) + k(3x-y-1) = 0, P(1,1) → k = 2",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$2$ 直線 $L_1: x + y - 2 = 0$ と $L_2: 2x - 3y + 2 = 0$ の交点と、原点 $O(0, 0)$ を通る直線。束 $L_1 + k L_2 = 0$ の $k$ はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "束の係数 k",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。$P$ の座標がどう変わった？",
        },
        {
          layer: 2,
          text:
            "$(1, 1)$ から $(0, 0)$ へ。**原点を代入する** と、$L_1, L_2$ にはそれぞれ何が残る？",
        },
        {
          layer: 3,
          text:
            "原点代入なら **定数項だけ** 残る：$L_1(0, 0) = -2$、$L_2(0, 0) = 2$。Step 2 と同じく $L_1(P) + k L_2(P) = 0$：$-2 + 2k = 0$ → $k = 1$。束に戻すと定数項が消えて $3x - 2y = 0$、図の赤い直線のとおり原点を通る。",
          figure: "<<HGH_adv_bundle_01_3>>",
        },
      ],
      formulaPreview: "(x+y-2) + k(2x-3y+2) = 0, O(0,0) → k = 1",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "$2$ 直線 $L_1: 3x + y - 5 = 0$ と $L_2: x - 2y + 5 = 0$ の交点と、点 $P(2, 2)$ を通る直線。束 $L_1 + k L_2 = 0$ の $k$ はいくつでしょう？",
      answer: -1,
      unit: "",
      unknownLabel: "束の係数 k",
      variationFromPrevious: "same",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。$P$ がさらに変わった。手順は同じか？",
        },
        {
          layer: 2,
          text:
            "$P(2, 2)$ を $L_1, L_2$ に代入してみよう。**両方の値が同じ符号** になったら、$k$ はどう出る？",
        },
        {
          layer: 3,
          text:
            "$L_1(2, 2) = 3$、$L_2(2, 2) = 3$。前題までと同じ手順で $3 + 3k = 0$ → $k = -1$。これが図の赤い直線（$2x + 3y - 10 = 0$）。**$L_1(P)$ と $L_2(P)$ が同符号** の場合、$k$ が負になる——これも同じレシピから自然に出る。",
          figure: "<<HGH_adv_bundle_01_4>>",
        },
      ],
      formulaPreview: "L₁(P)=3, L₂(P)=3 → 3+3k=0 → k = -1",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$2$ 円 $C_1: x^2 + y^2 - 4 = 0$ と $C_2: x^2 + y^2 - 2x - 4y + 4 = 0$ は $2$ 点で交わっている。その $2$ 交点と、点 $P(1, 0)$ を通る円を、束 $C_1 + k C_2 = 0$ で表したい。$k$ はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "束の係数 k",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**ここまで $4$ 問は直線の束。今は $2$ 円の束。式の形は違うけど、手順はどう？**",
        },
        {
          layer: 2,
          text:
            "$L_1, L_2$ → $C_1, C_2$ に変わっただけ。$P$ を代入して値を出す操作・$k$ について解く操作は、同じか？それとも違うか？",
        },
        {
          layer: 3,
          text:
            "Step 4 では $L_1(P) + k L_2(P) = 0$ から $k$ を解いた。今も全く同じレシピ：$C_1(1, 0) = -3$、$C_2(1, 0) = 3$、$-3 + 3k = 0$ → $k = 1$。図の赤い円がこの $k = 1$ の円で、$2$ 交点と $P$ の $3$ 点を通っている。**変わったのは「直線→円」の見た目だけ、操作は不変**——これが束の発想の威力。",
          figure: "<<HGH_adv_bundle_01_5>>",
        },
      ],
      formulaPreview: "C₁(P)=-3, C₂(P)=3 → -3+3k=0 → k = 1（直線も円も同じ）",
      figureMarker: "<<BUNDLE_STEP5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$2$ 円 $C_1: x^2 + y^2 - 9 = 0$ と $C_2: x^2 + y^2 + 2x - 6y + 1 = 0$ の $2$ 交点と、点 $P(0, 1)$ を通る円。束 $C_1 + k C_2 = 0$ の $k$ はいくつでしょう？",
      answer: -2,
      unit: "",
      unknownLabel: "束の係数 k",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。両方とも円束。何が変わった？",
        },
        {
          layer: 2,
          text:
            "$C_1, C_2$ と $P$ の値だけ違う。Step 5 で身につけた手順をそのまま当てたら、どうなる？",
        },
        {
          layer: 3,
          text:
            "Step 5 と同じレシピ：$C_1(0, 1) = -8$、$C_2(0, 1) = -4$、$-8 + k(-4) = 0$ → $k = -2$。図の赤い円のとおり、$2$ 交点と $P$ を通る円は $C_1, C_2$ のどちらよりも大きい。",
          figure: "<<HGH_adv_bundle_01_6>>",
        },
      ],
      formulaPreview: "C₁(P)=-8, C₂(P)=-4 → -8-4k=0 → k = -2",
      figureMarker: "<<HGS_adv_bundle_01_6>>",
      figureFolded: true,
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$2$ 円 $C_1: x^2 + y^2 - 8 = 0$ と $C_2: x^2 + y^2 - 4x - 2y + 4 = 0$ の $2$ 交点と、原点 $O(0, 0)$ を通る円。今回は束を、係数を $1$ つ増やした対称形 $\\alpha C_1 + \\beta C_2 = 0$ で書く。このままだと $\\alpha, \\beta$ の組は $1$ 通りに決まらないので、**$\\alpha = 3$ と決めておく**。このとき $\\beta$ はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "対称形の係数 $\\beta$",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。通したい図形の条件は、前題とどう違う？ そして、束の書き方のほうには何が増えた？",
        },
        {
          layer: 2,
          text:
            "増えたのは **束の係数の個数**——前題はひとつ、今はふたつ。ふたつあると組が決まらないので、$\\alpha$ の値を決める断りが $1$ つ足されている。足された断りは、答えを $1$ つに絞るためにどう効く？",
        },
        {
          layer: 3,
          text:
            "原点なら定数項だけ残る（Step 3 と同じ）：$C_1(0, 0) = -8$、$C_2(0, 0) = 4$。対称形も原点で $0$ になるはず：$3 \\cdot (-8) + \\beta \\cdot 4 = 0$ → $\\beta = 6$。これが図の赤い円。前題までの形に直すと $k = \\beta / \\alpha = 2$——**係数を $1$ つ増やしても、図形を決めているのは比だけ**。では増やした甲斐はどこにあるか：$\\alpha = 0$ と置けば $C_2$ 自身が表せる。$C_1 + k C_2 = 0$ の形では、$k$ をどう動かしても $C_2$ には届かなかった。",
          figure: "<<HGH_adv_bundle_01_7>>",
        },
      ],
      formulaPreview: "3·C₁(O) + β·C₂(O) = 0 → 3(−8) + 4β = 0 → β = 6（k = β/α = 2）",
      figureMarker: "<<HGS_adv_bundle_01_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$2$ 円 $C_1: x^2 + y^2 - 25 = 0$ と $C_2: x^2 + y^2 - 6x - 8y = 0$ は $2$ 点で交わる。その **$2$ 交点を通る直線（根軸）** を、束 $C_1 + k C_2 = 0$ から作りたい。$x^2, y^2$ の項を消して **直線が現れる** $k$ はいくつ？",
      answer: -1,
      unit: "",
      unknownLabel: "束の係数 k",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**前題までと比べてみよう**。ここまでは「通したい点」が毎回そえられていた。今回はそれが無い——では、係数を決める手がかりはどこにありそう？",
        },
        {
          layer: 2,
          text:
            "変わったのは **課された条件** ——「点を通ること」ではなく「$2$ 乗の項が残らないこと」。この条件は、束の式のどの部分だけを見れば確かめられる？",
        },
        {
          layer: 3,
          text:
            "$(1 + k) x^2 + (1 + k) y^2 + \\cdots$。$2$ 乗の項が消えるには $1 + k = 0$、つまり $k = -1$。図の点線のように、$k$ が $-0.5$、$-0.75$ と $-1$ に近づくほど円は大きく、弧は平らになり、$k = -1$ でまっすぐな赤い直線になる。**$P$ の代入なしで $k$ が決まる**——これが「根軸」が現れる特別な瞬間。Step 5–7 と異なり、$k$ は具体的な $C_1, C_2$ にもよらず常に $-1$。",
          figure: "<<HGH_adv_bundle_01_8>>",
        },
      ],
      formulaPreview: "(1+k)·(x²+y²) を消す → k = -1（根軸の特別な値）",
      figureMarker: "<<BUNDLE_STEP8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "前題の $C_1: x^2 + y^2 - 25 = 0$、$C_2: x^2 + y^2 - 6x - 8y = 0$ で、$k = -1$ として根軸を取り出すと、その方程式は $6x + 8y = N$ の形になる。$N$ はいくつでしょう？",
      answer: 25,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "inverse",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。前題は係数のほうを探していた。今回はその係数がもう手もとにある——では、探すものはどちらへ移った？",
        },
        {
          layer: 2,
          text:
            "変わったのは **求めるもの** ——係数から、その係数を入れて現れる図形そのものへ。係数が決まった束の式は、もうただ $1$ 本に定まっている。その $1$ 本を、実際に書き出すとどうなる？",
        },
        {
          layer: 3,
          text:
            "$(x^2 + y^2 - 25) - (x^2 + y^2 - 6x - 8y) = 6x + 8y - 25 = 0$、すなわち $6x + 8y = 25$。$N = 25$。これが図の赤い直線。半径はどちらも $5$ なので、$2$ つの中心 $(0, 0)$ と $(3, 4)$ の中点 $\\left(\\dfrac{3}{2}, 2\\right)$ も通るはずで、$6 \\cdot \\dfrac{3}{2} + 8 \\cdot 2 = 25$ ✓。**$2$ 円の交点を一度も計算せずに、その $2$ 点を結ぶ直線が $1$ 行で出た**——前題で発見した $k = -1$ の威力。前題は「条件 → 係数」、今は「係数 → 図形」。**問いの向きが入れ替わっただけで、使っている束の式は同じ**。",
          figure: "<<HGH_adv_bundle_01_9>>",
        },
      ],
      formulaPreview: "C₁ - C₂ = 6x + 8y - 25 = 0 → N = 25",
      figureMarker: "<<HGS_adv_bundle_01_9>>",
      figureFolded: true,
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "$a$ を任意の実数とするとき、直線 $(a + 1) x + (a - 1) y - 2 a = 0$ は、$a$ の値によらず ある **定点** を通る。その定点の $x$ 座標はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "定点の x 座標",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**前題までと比べてみよう**。ここまでは骨組みの $2$ 本が、はじめから並べて渡されていた。今回そえられているのは式が $1$ つだけ、しかも探すものも変わっている。それでも、これまでの見方はどこかに効きそう？",
        },
        {
          layer: 2,
          text:
            "変わり方が **$2$ つ重なっている**：ひとつは、束を組み立てる側から、渡された式の中に束を見抜く側へ移ったこと。もうひとつは、探すものが係数でも図形でもなく **点** になったこと。まず前のほうから——この式の中で、$a$ はどんな役をしている？",
        },
        {
          layer: 3,
          text:
            "$a$ をふくむ項をまとめると、$a (x + y - 2) + (x - y) = 0$ という形。これは **束 $L_1 + a L_2 = 0$ そのもの**（$L_1: x - y = 0$、$L_2: x + y - 2 = 0$、係数が $a$）。この $2$ 本が図の赤い直線。Step 1–4 で「束は $L_1, L_2$ の交点を必ず通る」と学んだのを **逆向きに** 使うと、$a$ によらず通る点 = この $2$ 直線の交点 $(1, 1)$（図の点線は $a = -1, 1, 2$ の直線で、どれもここを通る）。$x$ 座標は $1$。**「束を見抜く」と「向きを逆にする」が同時に起きている**——それでも要るのは、Step 1 で使った $1$ つの事実だけ。",
          figure: "<<HGH_adv_bundle_01_10>>",
        },
      ],
      formulaPreview: "a(x+y-2) + (x-y) = 0 → 定点 (1, 1) → x = 1",
      figureMarker: "<<BUNDLE_STEP10>>",
    },
  ],
  derivation: `**中心の問い** ｜ $2$ 直線の交点を、いちいち座標で求めずに、その交点を通る直線をどう書ける？

────────

**「$2$ 直線が交わる点」を、座標を出さずに、別の直線で通す。**

$2$ つの直線 $L_1: ax+by+c=0$ と $L_2: a'x+b'y+c'=0$ が交わっていて、その交点を $Q$ とする。$Q$ を通る **別の** 直線を書きたい——ふつうなら、まず $L_1, L_2$ を連立して $Q$ の座標を求めてから、新しい直線を組み立てる。でも計算が $2$ 段重なる。

**束の発想**：次の式を作る。

$$L_1 + k L_2 = 0 \\quad \\Longleftrightarrow \\quad (ax+by+c) + k(a'x+b'y+c') = 0$$

ここで $k$ は任意の実数。**この式は、$k$ をどう選んでも、必ず $Q$ を通る**。なぜなら、$Q$ の座標を代入すると $L_1 = 0$ も $L_2 = 0$ も成り立つので、左辺は $0 + k \\cdot 0 = 0$ となって、つねに方程式を満たすから。

つまり **$k$ を $1$ つ動かすだけで、$Q$ を通る直線が、$L_2$ 自身を除いてすべて取り出せる**——これが束の考え方。$Q$ を通る直線をぜんぶ集めた家族を [線束] といいます。

**$k$ はどう決まる？**

通したい別の点 $P(x_0, y_0)$ が与えられているとき、$P$ を束の式に代入すれば $k$ が決まる：

$$L_1(x_0, y_0) + k \\cdot L_2(x_0, y_0) = 0 \\quad \\Longrightarrow \\quad k = -\\dfrac{L_1(x_0, y_0)}{L_2(x_0, y_0)}$$

これだけ。**交点 $Q$ の座標を一度も求めずに、$Q$ と $P$ を通る直線が書けた** ことになる。

**例**：$L_1: x+y-3=0$、$L_2: 2x-y=0$、$P(0, 1)$（Step 1 と同じ）。

$L_1(0,1) = -2$、$L_2(0,1) = -1$ なので、$-2 + k(-1) = 0$、つまり $k = -2$。束の式に戻すと、

$$(x+y-3) - 2(2x-y) = -3x + 3y - 3 = 0 \\quad \\Longrightarrow \\quad x - y + 1 = 0$$

これが、$L_1, L_2$ の交点と $(0, 1)$ を通る直線。**交点 $(1, 2)$ を計算せずに**、答えに辿り着いた。

────────

**もっと深く** — 円束、根軸、束で表せないもの

**円束**：同じ考え方は **円** にもそのまま効く。$2$ つの円 $C_1, C_2$ が $2$ 点で交わるとき、

$$C_1 + k C_2 = 0$$

は、$k$ にかかわらず $2$ つの交点を通る。$P$ を代入して同じように $k$ を解けば、$P$ と $2$ 交点を通る **円** が書ける（Step 5 がまさにそれ）。直線束と **手順が完全に同じ** であることに注目。

**$k = -1$ で何が起きるか**：円束で特別な $k = -1$ をとると、$x^2$ と $y^2$ の項どうしが打ち消し合い、**円ではなく直線が現れる**。

たとえば $C_1: x^2 + y^2 - 4 = 0$、$C_2: x^2 + y^2 - 2x - 4y + 4 = 0$ の場合、

$$C_1 - C_2 = 2x + 4y - 8 = 0 \\quad \\Longrightarrow \\quad x + 2y - 4 = 0$$

これが $2$ 円の **根軸（こんじく）**——$2$ 円の共有点を結ぶ直線そのもの。**$2$ 交点の座標を求めずに、その $2$ 点を結ぶ直線が $1$ 行で書ける** という、束の最も鮮やかな効果。

**束で表せないもの**：式 $L_1 + k L_2 = 0$ には、$L_2$ そのものは **入っていない**。$k = 0$ にすれば $L_1$ は取り出せるが、$L_2$ を取り出すには $k$ を無限大に飛ばす必要があり、そういう代入はできない。$L_2$ も含めたければ、対称な形 $\\alpha L_1 + \\beta L_2 = 0$（$\\alpha, \\beta$ は同時に $0$ でない実数）を使う。

この対称形が Step 7。係数を $1$ つ増やしても、**図形を決めているのは比 $\\beta / \\alpha$ だけ**で、取り出せる図形の数はほとんど変わらない。増やした甲斐はただ $1$ 点、$\\alpha = 0$ という「$k$ では届かなかった端」が手に入ることにある。**道具を広げるとき、何が本当に増えたのかを数えてみる**——束はその練習にもなっている。

**束の発想を逆向きに使う：定点問題**：パラメータ $a$ を含む直線の族 ——たとえば $(a+1) x + (a-1) y - 2a = 0$ ——が、$a$ の値によらず通る **定点** を求める問題（Step 10）。

これは束の発想の **逆向きの応用**。式を $a$ について整理すると、

$$(a+1) x + (a-1) y - 2a = a (x + y - 2) + (x - y) = 0$$

——これはまさに $2$ 直線 $L_1: x - y = 0$ と $L_2: x + y - 2 = 0$ の **束** $L_1 + a L_2 = 0$ の形。だから $a$ をどう動かしてもこの直線は $L_1, L_2$ の交点を必ず通る。あとは $L_1, L_2$ を連立して交点を $(1, 1)$ と出せば、それが定点。

「**$a$ がパラメータの直線族 = 束**」と見抜けば、$a$ ごとの直線を場合分けせずに、束の骨組み $2$ 本の交点 $1$ 点で済む。**束は前向き（交点を通る直線を作る）にも、逆向き（族の定点を見つける）にも使える** ——同じ発想が両方向に効く。

**なぜ強力か**：束の本質は「**交点という具体的な数を経由せずに、図形どうしの関係だけで新しい図形を作れる**」こと。座標計算を $1$ 段すっ飛ばして結論まで進める——代数的なエレガンスを最初に味わえる道具。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $3$ 章「図形と方程式」の「束の考え方」節構成（直線束 → 円束への展開）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「$2$ 直線の交点を、いちいち座標で求めずに、その交点を通る直線をどう書ける？」——その答えが、

**$L_1 + k L_2 = 0$。$P$ を代入して $k = -L_1(P) / L_2(P)$ と決めるだけ。**

$1$ 本の式の中に、交点 $Q$ を通る直線が、$L_2$ を除いてすべて住んでいる。$k$ を動かせば、別の直線が次々と取り出せる。この発想は **円束（根軸）** にも、もっと一般の図形にも広がっていく。「**交点を求めない**」「**式の組み合わせだけで答えに辿り着く**」——代数で図形を扱う力の、原点のひとつ。`,
};

/* ===== CN1: 新しい数を作る（複素数の四則演算） ===== */
export const ADV_COMPLEX_NEW_NUMBER_SERIES: LearnerSeries = {
  id: "adv_complex_new_number_01",
  title: "新しい数を作る",
  subtitle:
    "数Ⅱ・B「複素数と方程式」より — $x^2 = -1$ を解くために新しい数 $i$ を作り、複素数 $a + bi$ の四則演算と等式・共役を $10$ 問で身につける。",
  patternId: "CN1",
  unit: "advanced",
  revelationLabel:
    "$i^2 = -1$ を約束すれば、$x^2 = -1$ は $i, -i$ を解にもち、複素数 $a + bi$ で四則演算がすべて成立する",
  drivingQuestion: "$x^2 = -1$ という、実数の世界では解けない方程式に解を持たせるには、どんな新しい数を作ればいい？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "中学で学んだ「実数の世界」では、$x^2 = -1$ には解がありません。新しい数 $i$ を「$2$ 乗すると $-1$ になる数」と決めると、$i$ は $x^2 = -1$ の解の $1$ つになります。では、$i$ の符号を変えた $-i$ について、$(-i)^2$ はいくつでしょう？",
      answer: -1,
      unit: "",
      unknownLabel: "(-i)²",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "$i$ は「$2$ 乗すると $-1$ になる数」と決めた。$-i$ も同じ性質を持つだろうか？",
        },
        {
          layer: 2,
          text:
            "$(-i)^2$ を素直に展開すると、$(-1)^2 \\cdot i^2$。それぞれの値はいくつ？",
        },
        {
          layer: 3,
          text:
            "$(-1)^2 = 1$、$i^2 = -1$ なので、$(-i)^2 = 1 \\cdot (-1) = -1$。**$i$ も $-i$ も $x^2 = -1$ の解**——$x^2 = 4$ の解が $\\pm 2$ で対になるのと同じ。",
        },
      ],
      formulaPreview: "(-i)² = i² = -1（i と -i の両方が解）",
      figureMarker: "<<COMPLEX_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "複素数 $(2 + 3i) + (1 - i)$ を計算したときの **実部**（実数の部分）はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "実部",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。前題は $i^2$ の計算だった。今は複素数の **足し算**。$i$ をどう扱えばいい？",
        },
        {
          layer: 2,
          text:
            "$i$ をふつうの文字として扱い、実数部分と $i$ の係数を別々に足したらどうなる？",
        },
        {
          layer: 3,
          text:
            "$(2 + 3i) + (1 - i) = (2 + 1) + (3 - 1)i = 3 + 2i$、実部 $= 3$。**足し算では $i^2$ は出てこない**——実数 + 実数 と同じ感覚で、別々に扱える。",
        },
      ],
      formulaPreview: "(2+3i) + (1−i) = 3 + 2i → 実部 = 3",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "複素数 $(5 - 2i) - (3 - 4i)$ を計算したときの **虚部**（$i$ の係数）はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "虚部",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。足し算 → 引き算。手順は同じ？",
        },
        {
          layer: 2,
          text:
            "$(5 - 2i) - (3 - 4i)$。実部どうし、虚部どうしを別々に引いたらどうなる？ 符号に注意。",
        },
        {
          layer: 3,
          text:
            "$(5 - 3) + (-2 - (-4))i = 2 + 2i$、虚部 $= 2$。**符号さえ間違えなければ、足し算と全く同じレシピ**。",
        },
      ],
      formulaPreview: "(5−2i) − (3−4i) = 2 + 2i → 虚部 = 2",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "複素数のかけ算は、ふつうの文字計算と同じように展開して、最後に $i^2 = -1$ に置き換える。$(1 + i)(1 - i)$ を計算した結果はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "(1+i)(1−i) の値",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**Step 2-3 は実部と虚部を別々に扱う線形操作だった。今はかけ算——$i$ どうしの積が出てくる**。$i^2$ はどう扱う？",
        },
        {
          layer: 2,
          text:
            "足し算・引き算がかけ算に変わった。しかも今回の $2$ つの数は、$i$ の符号だけが反対の組になっている。展開したとき、$i$ の項と $i^2$ の項は、それぞれどうなる？",
        },
        {
          layer: 3,
          text:
            "「$(a+b)(a-b) = a^2 - b^2$」で展開すると $1 - i^2$。$i^2 = -1$ なので $1 - i^2 = 1 - (-1) = 2$。**$i$ が完全に消えて実数になる**——これが共役どうしの積の特徴。Step 2-3 と違って $i^2 = -1$ を使う新しい操作。",
        },
      ],
      formulaPreview: "(1+i)(1−i) = 1 − i² = 1 − (−1) = 2",
      figureMarker: "<<COMPLEX_STEP4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$(2 + i)(3 + 2i)$ を計算したときの **実部** はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "実部",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。同じくかけ算。今度は共役対ではなく一般のかけ算——手順は同じ？",
        },
        {
          layer: 2,
          text:
            "Step 4 で身につけた「ふつうに展開 → $i^2 = -1$ で置き換え」を $(2+i)(3+2i)$ にそのまま当てる。",
        },
        {
          layer: 3,
          text:
            "$(2+i)(3+2i) = 6 + 4i + 3i + 2i^2 = 6 + 7i - 2 = 4 + 7i$、実部 $= 4$。**Step 4 と同じレシピ**——共役対では $i$ が消えたが、一般のかけ算では $i$ が残る。",
        },
      ],
      formulaPreview: "(2+i)(3+2i) = 4 + 7i → 実部 = 4",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "今度は複素数の割り算。$\\dfrac{1 + i}{1 - i}$ を計算したときの **虚部** はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "虚部",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**Step 4-5 はかけ算で $i^2 = -1$ を使った。今は割り算——分母に $i$ があるとき、どう実数化する？**",
        },
        {
          layer: 2,
          text:
            "前題まではかけ算、今回は割り算で、分母に $i$ がある。Step 4 では $(1+i)(1-i)$ が実数になった——その事実を、分母の $i$ を消すのに使えない？",
        },
        {
          layer: 3,
          text:
            "分母 $1 - i$ の $i$ の符号を変えた数 $1 + i$（分母の **共役**）を、分母・分子の両方に掛けて、分母を実数にする：$\\dfrac{(1+i)(1+i)}{(1-i)(1+i)} = \\dfrac{2i}{2} = i$。実部 $= 0$、**虚部 $= 1$**。**Step 4 の「共役どうしは実数」が割り算の道具になる**——同じ事実が違う場面で効く。",
          figure: "<<COMPLEX_HINT6>>",
        },
      ],
      formulaPreview: "(1+i)/(1−i) = 2i/2 = i → 虚部 = 1",
      figureMarker: "<<COMPLEX_STEP6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$\\dfrac{3 + i}{1 + i}$ を計算したときの **実部** はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "実部",
      variationFromPrevious: "same",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。割り算は同じ。分子の数と、分母の符号が変わった——共役は何？",
        },
        {
          layer: 2,
          text:
            "分母 $1 + i$ の共役は $1 - i$。Step 6 と同じ手順で分母・分子に掛けると？",
        },
        {
          layer: 3,
          text:
            "$\\dfrac{(3+i)(1-i)}{(1+i)(1-i)} = \\dfrac{4 - 2i}{2} = 2 - i$、実部 $= 2$。**分子の数や分母の符号が変わっても、Step 6 と同じレシピ**。",
        },
      ],
      formulaPreview: "(3+i)/(1+i) = 2 − i → 実部 = 2",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$a$ が正の実数のとき $\\sqrt{-a} = \\sqrt{a}\\,i$ と書く約束です。**ただし負のルートどうしのかけ算では落とし穴がある**。$\\sqrt{-3} \\times \\sqrt{-12}$ はいくつでしょう？",
      answer: -6,
      unit: "",
      unknownLabel: "√(−3) × √(−12) の値",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 4-7 は $a + bi$ の四則演算だった。今は $\\sqrt{-3} \\times \\sqrt{-12}$——ルートに負の数が入る**。ふつうの $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ は使える？",
        },
        {
          layer: 2,
          text:
            "「$\\sqrt{(-3)(-12)} = \\sqrt{36} = 6$」と書くと正の $6$。一方で **まず $i$ を取り出してから** 掛けるとどうなる？",
        },
        {
          layer: 3,
          text:
            "$\\sqrt{-3} = \\sqrt{3}\\,i$、$\\sqrt{-12} = 2\\sqrt{3}\\,i$。掛けると $\\sqrt{3} \\cdot 2\\sqrt{3} \\cdot i^2 = 6 \\cdot (-1) = -6$。**$\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ は、$a, b$ がともに負だと成り立たない**——必ず $i$ を取り出してから計算するのが安全なレシピ。",
          figure: "<<COMPLEX_HINT8>>",
        },
      ],
      formulaPreview: "√(−3)·√(−12) = √3·i · 2√3·i = 6i² = −6",
      figureMarker: "<<COMPLEX_STEP8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "**$2$ つの複素数 $a + bi$ と $a' + b'i$ が等しい** とは、**実部どうしも、虚部どうしも、それぞれ等しい** こと。$x, y$ を実数として $(2 + i)(x + yi) = 11 + 8i$ が成り立つとき、$x$ の値はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "x",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**Step 4-8 は計算問題だった。今は方程式：$(2 + i)(x + yi) = 11 + 8i$ から実数 $x$ を求める**。$x$ をどう取り出す？",
        },
        {
          layer: 2,
          text:
            "Step 4-5 で身につけた「複素数のかけ算」で左辺を展開すると、実部と虚部はそれぞれ何になる？ 右辺と比べると？",
        },
        {
          layer: 3,
          text:
            "$(2+i)(x+yi) = (2x - y) + (x + 2y)i = 11 + 8i$。**実部 $=$ 実部、虚部 $=$ 虚部** で連立：$2x - y = 11$、$x + 2y = 8$。これを解いて $x = 6, y = 1$。**複素数の等式 $1$ 本 $=$ 実数の連立方程式 $2$ 本**——複素数の世界の新しい解法。",
        },
      ],
      formulaPreview: "2x − y = 11, x + 2y = 8 → x = 6 (y = 1)",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "複素数 $z = 3 + 4i$ について、$i$ の符号を反転させた $\\bar{z} = 3 - 4i$ を **共役複素数** という。**共役どうしの積は必ず実数になる**。$z \\cdot \\bar{z}$ の値はいくつでしょう？",
      answer: 25,
      unit: "",
      unknownLabel: "z · z̄ の値",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。今度は $z = 3 + 4i$ と共役 $\\bar{z} = 3 - 4i$ の積。Step 4 で出会った形と同じ？",
        },
        {
          layer: 2,
          text:
            "$z \\cdot \\bar{z} = (3 + 4i)(3 - 4i)$。Step 4 で $(1+i)(1-i) = 2$ のとき使った「和と差の積 $(a + b)(a - b) = a^2 - b^2$」を当てると？",
        },
        {
          layer: 3,
          text:
            "$(3+4i)(3-4i) = 9 - (4i)^2 = 9 - 16 i^2 = 9 + 16 = 25$。**一般に $z = a + bi$ なら $z\\bar{z} = a^2 + b^2$**——[三平方の定理] の形が顔を出す。Step 4 で発見した「共役どうしは実数」が、絶対値の $2$ 乗という美しい結論に至る。",
        },
      ],
      formulaPreview: "z·z̄ = 3² + 4² = 25（一般に a² + b²）",
    },
  ],
  derivation: `**中心の問い** ｜ $x^2 = -1$ という、実数の世界では解けない方程式に解を持たせるには、どんな新しい数を作ればいい？

────────

**「ないのなら、作ってみる」——新しい数 $i$ の導入**

中学までで学んだ「実数の世界」では、すべての実数は $2$ 乗すると $0$ 以上になります。だから、

$$x^2 = -1$$

という方程式には **実数解がありません**。「ない」のだから諦める——のではなく、**ないのなら作ってみる** のが歴史の答えでした。「$2$ 乗すると $-1$ になる」新しい数 $i$ を導入する：

$$i^2 = -1$$

これを認めると、$x^2 = -1$ は

$$(x + i)(x - i) = 0$$

と因数分解できて、$x = i, -i$ という $2$ つの解を持つ。$i$ を [虚数単位]、$i$ と実数の組み合わせ $a + bi$（$a, b$ は実数）を [複素数] と呼びます。$a$ を [実部]、$b$ を [虚部]。$b = 0$ のときはふつうの実数。$b \\ne 0$ のとき「虚数」、特に $a = 0$ のとき「純虚数」。

**$\\sqrt{-a}$ の表し方**：$a$ が正の実数のとき、

$$\\sqrt{-a} = \\sqrt{a}\\,i$$

と書く約束。たとえば $\\sqrt{-3} = \\sqrt{3}\\,i$、$\\sqrt{-1} = i$。

**四則演算がすべて成り立つ**：複素数どうしを足す・引く・掛ける・割る、いずれの結果も必ず複素数になります。これが「数の世界」としての性質——実数の世界をこわすことなく、$1$ 段拡張した。

- **足し算・引き算**：実部どうし・虚部どうしを別々に：$(2 + 3i) + (1 - 5i) = 3 - 2i$
- **かけ算**：ふつうの文字計算 + 最後に $i^2 = -1$：$(2 + 3i)(1 - 5i) = 2 - 10i + 3i - 15i^2 = 17 - 7i$
- **割り算**：**分母の共役を分母・分子に掛けて、分母を実数化**：$\\dfrac{5 + 4i}{1 + 2i} = \\dfrac{(5+4i)(1-2i)}{(1+2i)(1-2i)} = \\dfrac{13 - 6i}{5}$

────────

**もっと深く** — ルートの落とし穴、共役複素数、複素数が広げる世界

**ルートの計算規則は要注意**：$\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ や $\\dfrac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\dfrac{a}{b}}$ は、**$a, b$ がともに非負なら必ず** 成り立ちます（割り算のほうは $b \\ne 0$）。負の数が入ると、成り立つとは限りません。たとえば、負どうしの積では壊れます：

$$\\sqrt{-3} \\times \\sqrt{-2} = \\sqrt{3}\\,i \\times \\sqrt{2}\\,i = \\sqrt{6}\\,i^2 = -\\sqrt{6}$$

——もし「$\\sqrt{-3}\\sqrt{-2} = \\sqrt{6}$」と書くと **間違い**。負のルートに出会ったら、まず $\\sqrt{-a} = \\sqrt{a}\\,i$ で $i$ を取り出し、ふつうの数の計算に戻すのが安全。

[共役複素数]：$z = a + bi$ に対して、虚部の符号を反転させた $\\bar{z} = a - bi$ を [共役複素数] といいます。共役どうしの和と積はいつも実数：

- **和**：$z + \\bar{z} = (a + bi) + (a - bi) = 2a$（実部の $2$ 倍）
- **積**：$z \\cdot \\bar{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 + b^2$（実部の $2$ 乗 + 虚部の $2$ 乗）

積の式 $a^2 + b^2$ は [三平方の定理] に出てくる形。複素数を点 $(a, b)$ として **複素平面** にプロットすると、$|z|^2 = z\\bar{z} = a^2 + b^2$ が **原点からの距離の $2$ 乗** を表します——「数の世界」と「幾何の世界」がここで橋を架ける。

**複素数が広げる世界**：複素数は数学だけの遊びではなく、**実世界の問題を解く力** を持ちます。

- **電気工学・信号処理**：交流回路の電圧・電流は複素数で表す（フェーザ表示）。**フーリエ変換** で音や画像を「周波数の世界」に翻訳するのも複素数の力
- **量子力学**：粒子の状態は複素数値の「波動関数」で記述される。実部・虚部の両方が物理的意味を持つ
- **流体力学・電磁気学**：複素関数が空気の流れや電場の形を解く道具になる
- **コンピュータグラフィクス**：複素数の掛け算は **平面上の回転と拡大** を表す。$z \\mapsto i \\cdot z$ は $90°$ 回転、$z \\mapsto (1 + i) z$ は $45°$ 回転 + $\\sqrt{2}$ 倍

「数の世界を $1$ つ広げる」という小さな約束が、こんなに大きな世界に通じている。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $2$ 章「複素数と方程式」§$1$「新しい数を作る」の節構成（「ないのなら作ってみる」の発想 → $i$ の定義 → 四則演算 → 共役）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「$x^2 = -1$ という、実数の世界では解けない方程式に解を持たせるには、どんな新しい数を作ればいい？」——その答えが、

**$i^2 = -1$ を約束する新しい数 $i$。**

$i$ と実数を組み合わせた $a + bi$ という「複素数」の世界では、四則演算がすべて成り立ち、$x^2 = -1$ は $i, -i$ という $2$ つの解を持つ。**「ない」のなら「作る」**——この大胆な発想が、量子力学や信号処理まで広がる豊かな数学の扉を開いた。`,
};

/* ===== CN2: 2 次方程式の実数解（と虚数解） ===== */
export const ADV_COMPLEX_QUADRATIC_SOLUTIONS_SERIES: LearnerSeries = {
  id: "adv_complex_quadratic_solutions_01",
  title: "2 次方程式の実数解",
  subtitle:
    "数Ⅱ・B「複素数と方程式」より — 解の公式を複素数の世界に拡張し、判別式 $D = b^2 - 4ac$ の符号で「異なる $2$ 実数解 / 重解 / 異なる $2$ 虚数解」の $3$ 場合を見抜く力を $10$ 問で身につける。",
  patternId: "CN2",
  unit: "advanced",
  revelationLabel:
    "判別式 $D = b^2 - 4ac$ の符号で、$2$ 次方程式の解は「異なる $2$ 実数解（$D>0$）」「重解（$D=0$）」「異なる $2$ 虚数解（$D<0$）」のいずれかに決まる",
  drivingQuestion:
    "解の公式に出てくる $\\sqrt{b^2 - 4ac}$ が負になる $2$ 次方程式は、複素数の世界では どう解ける？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "$2$ 次方程式 $x^2 - 5x + 6 = 0$ は実数解を $2$ つもちます。**大きい方** の解はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "大きい方の解",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "$2$ 次方程式を解く道は $2$ つ——**因数分解** か **解の公式**。$x^2 - 5x + 6$ ならどっちが早そう？",
        },
        {
          layer: 2,
          text:
            "「足して $-5$、掛けて $6$」になる $2$ 数は見つかりそう？ すぐに見つからないとき、頼れるもう $1$ つの道はどちらだった？",
        },
        {
          layer: 3,
          text:
            "$(x - 2)(x - 3) = 0$ で解 $2, 3$、または解の公式で $x = \\dfrac{5 \\pm \\sqrt{25 - 24}}{2} = \\dfrac{5 \\pm 1}{2}$ から $2, 3$。**大きい方は $3$**。中学で学んだ解法を、この単元で「複素数の世界」へ更新していく。",
        },
      ],
      formulaPreview: "(x − 2)(x − 3) = 0 → 解 2, 3 → 大: 3",
      figureMarker: "<<QUADRATIC_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "$2$ 次方程式 $x^2 - 7x + 10 = 0$ の **大きい方** の解はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "大きい方の解",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。係数が違うだけ。同じ手順で解けるか？",
        },
        {
          layer: 2,
          text:
            "変わったのは、$x$ の係数と定数項の値。$\\sqrt{}$ の中身は、前題と同じように正になる？ それによって、解の個数はどうなりそう？",
        },
        {
          layer: 3,
          text:
            "$(x - 2)(x - 5) = 0$ で解 $2, 5$、大きい方は $5$。または解の公式で $x = \\dfrac{7 \\pm \\sqrt{49 - 40}}{2} = \\dfrac{7 \\pm 3}{2}$。**Step 1 と全く同じレシピ**——$\\sqrt{}$ の中身が正なら異なる $2$ 実数解。",
        },
      ],
      formulaPreview: "(x − 2)(x − 5) = 0 → 解 2, 5 → 大: 5",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$2$ 次方程式 $x^2 - 9x + 14 = 0$ の **大きい方** の解はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "大きい方の解",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。今回も同じ手順？",
        },
        {
          layer: 2,
          text:
            "$x^2 - 9x + 14$ を因数分解、または解の公式。$\\sqrt{}$ の中身はいくつ？",
        },
        {
          layer: 3,
          text:
            "$(x - 2)(x - 7) = 0$ で解 $2, 7$、大きい方は $7$。**Step 1–3 はすべて $\\sqrt{}$ の中身（後で「判別式 $D$」と呼ぶもの）が正で、異なる $2$ 実数解**——同じレシピで $3$ 連発。",
        },
      ],
      formulaPreview: "(x − 2)(x − 7) = 0 → 解 2, 7 → 大: 7",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "$2$ 次方程式 $x^2 - 12x + 36 = 0$ を解くと、$2$ つの解が **同じ値** になります（**重解**）。その値はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "重解の値",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–3 では「解が $2$ つ違う値」だった。今は「$2$ 解が同じ値」になる**——解の公式のどこに変化がある？",
        },
        {
          layer: 2,
          text:
            "前題まで、$\\pm$ のあとの $\\sqrt{}$ の中身は正だった。$2$ つの解が同じ値になるには、その中身がどうなればいい？",
        },
        {
          layer: 3,
          text:
            "解の公式にあてはめると $x = \\dfrac{12 \\pm \\sqrt{144 - 144}}{2}$。$\\sqrt{0} = 0$ なので $\\pm$ が消えて、$x = 6$ ただ $1$ 値（重解）。または $(x - 6)^2 = 0$ と因数分解。**$\\sqrt{}$ の中身 $= 0$ が「$2$ 解が同じ値に重なる」境界**——後で「判別式 $D = 0$」と呼ぶ特別な値の伏線。",
        },
      ],
      formulaPreview: "(x − 6)² = 0 → 重解 x = 6（D = 0）",
      figureMarker: "<<QUADRATIC_STEP4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$2$ 次方程式 $x^2 + 2x + 5 = 0$ は **実数解をもちません**（解の公式のルートの中身が負）。複素数の世界では解は $-1 \\pm b i$ の形になります。$b > 0$ のときの $b$ はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "虚部 b（> 0）",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–4 では $\\sqrt{}$ の中身が $\\geq 0$ だった。今は負になる**——前単元（新しい数を作る）で学んだ $i$ を使って解けないか？",
        },
        {
          layer: 2,
          text:
            "前題では、$\\sqrt{}$ の中身が $0$ だったから $\\pm$ が消えた。今回の中身は負の数。前単元では、負の数の $\\sqrt{}$ をどう書く約束だった？",
        },
        {
          layer: 3,
          text:
            "解の公式にあてはめると $x = \\dfrac{-2 \\pm \\sqrt{4 - 20}}{2} = \\dfrac{-2 \\pm \\sqrt{-16}}{2}$。前単元の約束 $\\sqrt{-a} = \\sqrt{a}\\,i$ から $\\sqrt{-16} = 4 i$。だから $x = \\dfrac{-2 \\pm 4 i}{2} = -1 \\pm 2 i$、**$b = 2$**。**実数解がない方程式も、複素数の世界では解ける**——これが「複素数を導入したご褒美」。Step 1–4 と解の公式は同じ、$i$ を取り出すレシピが加わっただけ。",
        },
      ],
      formulaPreview: "x = (−2 ± 4i)/2 = −1 ± 2i → b = 2",
      figureMarker: "<<QUADRATIC_STEP5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$2$ 次方程式 $x^2 - 4x + 13 = 0$ の解は $2 \\pm b i$ の形。$b > 0$ のときの $b$ はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "虚部 b（> 0）",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。係数だけ違う。同じ手順で $b$ を出せる？",
        },
        {
          layer: 2,
          text:
            "Step 5 と同じく解の公式に当てて、$\\sqrt{}$ から $i$ を取り出す。$\\sqrt{}$ の中身はいくつ？",
        },
        {
          layer: 3,
          text:
            "$x = \\dfrac{4 \\pm \\sqrt{16 - 52}}{2} = \\dfrac{4 \\pm 6 i}{2} = 2 \\pm 3 i$、$b = 3$。**Step 5 と同じレシピ**——係数だけ違う同操作。",
        },
      ],
      formulaPreview: "x = (4 ± 6i)/2 = 2 ± 3i → b = 3",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$2$ 次方程式 $x^2 + 6x + 25 = 0$ の解は $-3 \\pm b i$ の形。$b > 0$ のときの $b$ はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "虚部 b（> 0）",
      variationFromPrevious: "same",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。やはり虚数解。同じ手順？",
        },
        {
          layer: 2,
          text:
            "解の公式 → $\\sqrt{}$ の中身を確認 → $i$ を取り出す。$\\sqrt{}$ の中身は？",
        },
        {
          layer: 3,
          text:
            "$x = \\dfrac{-6 \\pm \\sqrt{-64}}{2} = \\dfrac{-6 \\pm 8 i}{2} = -3 \\pm 4 i$、$b = 4$。**Step 5–7 はすべて $\\sqrt{}$ の中身が負の虚数解、レシピは同じ**——$3$ 連発で慣らした。",
        },
      ],
      formulaPreview: "x = (−6 ± 8i)/2 = −3 ± 4i → b = 4",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "解の公式のルートの中身 $b^2 - 4ac$ を **判別式** $D$ といいます。$D$ の符号で、$D > 0$ なら異なる $2$ 実数解、$D = 0$ なら重解、$D < 0$ なら異なる $2$ 虚数解と即座に判別できる。$2$ 次方程式 $2x^2 + x + 1 = 0$ の判別式 $D$ はいくつでしょう？",
      answer: -7,
      unit: "",
      unknownLabel: "判別式 D",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–7 で毎回計算していた「$\\sqrt{}$ の中身 $b^2 - 4ac$」に、$D$ という名前をつける**。今は解かずに $D$ だけ計算してみる",
        },
        {
          layer: 2,
          text:
            "$D = b^2 - 4ac$ に、この方程式の $a, b, c$ を代入すると？",
        },
        {
          layer: 3,
          text:
            "$D = 1^2 - 4 \\cdot 2 \\cdot 1 = -7$。**負なので異なる $2$ 虚数解**——Step 1–7 では $\\sqrt{}$ の中身を毎回計算していたが、$D$ という名前をつけると **解かずに種類が判別できる** ようになる。",
        },
      ],
      formulaPreview: "D = 1 − 8 = −7（D < 0 → 異なる 2 虚数解）",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$2$ 次方程式 $x^2 + 4x + k = 0$ が **重解** をもつとき、$k$ の値はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "k",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**Step 8 で $D$ を計算した。今は逆——$D$ をある値にするような係数を求める**。重解 ⟺ $D$ がいくつ？",
        },
        {
          layer: 2,
          text:
            "前題は係数が全部分かっていて、そこから $D$ を出した。今回は係数の $1$ つが空いていて、そのかわり解の種類が先に決まっている。Step 4 で重解になったとき、$\\sqrt{}$ の中身はどんな値だった？",
        },
        {
          layer: 3,
          text:
            "Step 4 で見たとおり、重解になるのは $\\sqrt{}$ の中身 $D$ が $0$ のとき。$D = 4^2 - 4k = 16 - 4k = 0$ → $k = 4$。**$D$ を「読む」（Step 8）から「設定する」（今）に視点が切り替わった**——係数 $k$ を動かして $D$ を制御し、解の種類を狙う。",
        },
      ],
      formulaPreview: "D = 16 − 4k = 0 → k = 4",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "$2$ 次方程式 $x^2 + 6x + k = 0$ が **異なる $2$ つの実数解** をもつのは $k < N$ のとき。**境界** $N$ はいくつでしょう？",
      answer: 9,
      unit: "",
      unknownLabel: "境界 N",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。前題は「重解 ⟺ $D = 0$」を $1$ 点で解いた。今は「異なる $2$ 実数解 ⟺ $D > 0$」を **範囲で** 見る",
        },
        {
          layer: 2,
          text:
            "前題の条件は、$D$ がちょうど $1$ つの値になることだった。今回は $D$ の符号の条件。$k$ を動かしていって $D$ の符号が切り替わる境目では、$D$ はどんな値になっている？",
        },
        {
          layer: 3,
          text:
            "$D = 6^2 - 4k = 36 - 4k$ だから、$D > 0$ ⟺ $36 - 4k > 0$ ⟺ $k < 9$、境界 $N = 9$。**$D$ の符号で $3$ 場面（$D > 0$ 実数解 / $D = 0$ 重解 / $D < 0$ 虚数解）が連続的に切り替わる**——$k = 9$ がその転換点。Step 1–10 の総まとめ：$D$ という $1$ つの量で $2$ 次方程式のすべてが見える。",
        },
      ],
      formulaPreview: "D = 36 − 4k > 0 ⟺ k < 9 → 境界 N = 9",
    },
  ],
  derivation: `**中心の問い** ｜ 解の公式に出てくる $\\sqrt{b^2 - 4ac}$ が負になる $2$ 次方程式は、複素数の世界では どう解ける？

────────

**解の公式は、複素数の世界でなら「すべての $2$ 次方程式」を解ける。**

$2$ 次方程式 $ax^2 + bx + c = 0$（$a, b, c$ は実数）の **解の公式**：

$$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

中学までの実数の世界では、$b^2 - 4ac < 0$ になると **ルートの中身が負** になって「解なし」でした。

ところが——[虚数単位] $i$ を導入した [複素数] の世界ならば、$\\sqrt{-a} = \\sqrt{a}\\,i$（$a > 0$）で $\\sqrt{\\text{負}}$ も書ける。**解の公式はそのまま通用する**。

**例**：$2x^2 + x + 1 = 0$ を解の公式で：

$$x = \\dfrac{-1 \\pm \\sqrt{1^2 - 4 \\cdot 2 \\cdot 1}}{2 \\cdot 2} = \\dfrac{-1 \\pm \\sqrt{-7}}{4} = \\dfrac{-1 \\pm \\sqrt{7}\\,i}{4}$$

中学までは「解なし」と切り捨てていた方程式が、複素数の世界で $2$ つの解を取り戻す。

**判別式 $D = b^2 - 4ac$** ——解の公式のルートの中身に名前をつけ、その **符号** で解の種類を判別する：

| $D$ の符号 | ルートの中身 | 解の種類 |
|---|---|---|
| $D > 0$ | 正 → ふつうのルート | **異なる $2$ つの実数解** |
| $D = 0$ | $0$ → ルートが消える | **実数の重解**（同じ値 $1$ つ） |
| $D < 0$ | 負 → $i$ が顔を出す | **異なる $2$ つの虚数解** |

「**解かなくても、解の種類が分かる**」——これが [判別式] の威力。

────────

**もっと深く** — 偶数の $b$ のとき、放物線とのつながり、解と係数の関係

**$b$ が偶数のとき**：$b = 2 b'$ と置くと、解の公式は次の **バリエーション** で計算量が減る：

$$x = \\dfrac{-b' \\pm \\sqrt{b'^2 - ac}}{a}$$

たとえば $3x^2 - 4x + 3 = 0$ は $b' = -2$ として、$x = \\dfrac{2 \\pm \\sqrt{4 - 9}}{3} = \\dfrac{2 \\pm \\sqrt{5}\\,i}{3}$。$D/4 = b'^2 - ac$ を使うと数字が小さくなる。

**放物線とのつながり**：$D$ の符号は、放物線 $y = ax^2 + bx + c$ と $x$ 軸の関係そのもの：

| $D$ | グラフ |
|---|---|
| $D > 0$ | $x$ 軸と **$2$ 点** で交わる |
| $D = 0$ | $x$ 軸に **接する**（$1$ 点で触れる） |
| $D < 0$ | $x$ 軸とは **離れている**（共有点なし） |

これは「$2$ 次方程式の解 $=$ 放物線が $x$ 軸と交わる点の $x$ 座標」だから自然です。$D < 0$ で「離れている」とき、実数解は無い——でも複素数の世界では **$x$ 軸の外側に「もう $1$ つの世界」がある** と考えればよい。

**解と係数の関係**：$ax^2 + bx + c = 0$ の $2$ 解 $\\alpha, \\beta$ について：

- 解の和：$\\alpha + \\beta = -\\dfrac{b}{a}$
- 解の積：$\\alpha \\beta = \\dfrac{c}{a}$

**虚数解の場合も同じ式が成り立ちます**。実は $\\alpha, \\beta$ が虚数解なら、それらは [共役複素数] のペア $\\alpha = p + q i,\\ \\beta = p - q i$。和 $\\alpha + \\beta = 2p$、積 $\\alpha \\beta = p^2 + q^2$ がともに実数になる——これも実数係数 $2$ 次方程式の **対称性** の現れ。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $2$ 章「複素数と方程式」§ $2$「$2$ 次方程式の実数解」の節構成（解の公式の複素数への拡張 → 判別式 $D$ → $3$ 場面の判別 → パラメータ問題）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「解の公式に出てくる $\\sqrt{b^2 - 4ac}$ が負になる $2$ 次方程式は、複素数の世界では どう解ける？」——その答えが、

**解の公式そのままで解ける。$\\sqrt{-a} = \\sqrt{a}\\,i$ で $i$ を取り出すだけ。**

そして [判別式] $D = b^2 - 4ac$ の符号を見れば、解かなくても **異なる $2$ 実数解 / 重解 / 異なる $2$ 虚数解** の $3$ 場面が見抜ける。複素数の世界で初めて、$2$ 次方程式は「解の個数が場合分けで変わる」のではなく、**つねに $2$ つの解を持つ**（重解は「同じ値の $2$ 解」と数える）——これが [複素数] が広げた新しい景色。`,
};

/* ===== CN3: 2 次方程式の解と因数分解 ===== */
export const ADV_COMPLEX_FACTORIZATION_SERIES: LearnerSeries = {
  id: "adv_complex_factorization_01",
  title: "2 次方程式の解と因数分解",
  subtitle:
    "数Ⅱ・B「複素数と方程式」より — 解を求めれば $a x^2 + b x + c = a(x - \\alpha)(x - \\beta)$ で確実に因数分解できる。複素数の世界では「因数分解できない式」は存在しない、を $10$ 問で身につける。",
  patternId: "CN3",
  unit: "advanced",
  revelationLabel:
    "解 $\\alpha, \\beta$ を求めれば $a x^2 + b x + c = a(x - \\alpha)(x - \\beta)$。複素数の世界では **すべての $2$ 次式が確実に因数分解できる**。$\\alpha \\beta = c/a$、$\\alpha + \\beta = -b/a$",
  drivingQuestion:
    "すべての $2$ 次式を、例外なく因数分解する方法はある？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "$2$ 次方程式 $x^2 - 5x + 6 = 0$ の $2$ 解を $\\alpha, \\beta$ とすると、$x^2 - 5x + 6 = (x - \\alpha)(x - \\beta)$ と因数分解できる。**解の積** $\\alpha \\beta$ はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "$x^2 - 5x + 6 = (x - \\alpha)(x - \\beta)$ の **右辺を展開** すると、係数はどう $\\alpha, \\beta$ と関係する？",
        },
        {
          layer: 2,
          text:
            "$(x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta) x + \\alpha \\beta$ を展開して、左辺 $x^2 - 5x + 6$ の **定数項** と比較すると、$\\alpha \\beta$ は何と一致する？",
        },
        {
          layer: 3,
          text:
            "定数項を比較して $\\alpha \\beta = 6$。または因数分解 $(x - 2)(x - 3)$ で $\\alpha = 2, \\beta = 3$、積も $6$ で同じ。**解を出さなくても、$\\alpha \\beta$ は係数から読める**——これがこの単元の出発点。",
        },
      ],
      formulaPreview: "x² − 5x + 6 = (x − 2)(x − 3) → α β = 6",
      figureMarker: "<<FACTOR_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "$2$ 次方程式 $x^2 + 3x - 10 = 0$ の $2$ 解 $\\alpha, \\beta$ について、**積** $\\alpha \\beta$ はいくつでしょう？",
      answer: -10,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。係数が違うだけ。$\\alpha \\beta$ をどこから読む？",
        },
        {
          layer: 2,
          text:
            "係数の値と符号が変わった。前題では、展開した式と左辺を見くらべて $\\alpha \\beta$ を読んだ。符号が変わった今回、見る場所は変わる？",
        },
        {
          layer: 3,
          text:
            "定数項 $= -10$、即答で $\\alpha \\beta = -10$。または $(x + 5)(x - 2)$ で $\\alpha = -5, \\beta = 2$、積も $-10$。**Step 1 と同じ手順、係数だけ違う**。",
        },
      ],
      formulaPreview: "x² + 3x − 10 = (x + 5)(x − 2) → α β = −10",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$x^2 - 7x + 12 = 0$ の $2$ 解 $\\alpha, \\beta$ について、$\\alpha \\beta$ はいくつでしょう？",
      answer: 12,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。今度は $x^2 - 7x + 12$。$\\alpha \\beta$ は？",
        },
        {
          layer: 2,
          text:
            "変わったのは係数の値と符号。前題の $\\alpha \\beta$ は負の数だった。今回は正と負のどちらになりそう？ それは式のどこを見れば分かる？",
        },
        {
          layer: 3,
          text:
            "$\\alpha \\beta = 12$。または $(x - 3)(x - 4)$ で $\\alpha = 3, \\beta = 4$、積も同じ。**Step 1–3 はすべて $a = 1$ で「定数項 $=$ 積」のパターン**。",
        },
      ],
      formulaPreview: "x² − 7x + 12 = (x − 3)(x − 4) → α β = 12",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "$2 x^2 + 3 x - 2 = 0$ の解を $\\alpha, \\beta$ とすると、**先頭の $a = 2$** が前に出て $2 x^2 + 3 x - 2 = 2(x - \\alpha)(x - \\beta)$ の形になる。$\\alpha \\beta$ はいくつでしょう？",
      answer: -1,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–3 では $a = 1$（$x^2$ の係数が $1$）だった。今は $a = 2$**——$\\alpha \\beta$ は定数項そのまま？",
        },
        {
          layer: 2,
          text:
            "前題までは先頭が $1$ だった。今回は $(x - \\alpha)(x - \\beta)$ の全体に $2$ が掛かっている。展開したとき、定数項はどんな形になる？",
        },
        {
          layer: 3,
          text:
            "右辺を展開すると $a (x - \\alpha)(x - \\beta) = a x^2 - a (\\alpha + \\beta) x + a \\alpha \\beta$。定数項を比較すると $a \\alpha \\beta = c$ だから、$\\alpha \\beta = c / a = -2 / 2 = -1$。または解の公式で解 $1/2, -2$ → 積 $-1$。**$a \\ne 1$ のときは「定数項 $\\div a$」**——Step 1–3 の式 $\\alpha\\beta = c$ が、一段拡張されて $\\alpha\\beta = c/a$ になる瞬間。",
        },
      ],
      formulaPreview: "2x² + 3x − 2 = 2(x − 1/2)(x + 2) → α β = −1 = c/a",
      figureMarker: "<<FACTOR_STEP4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$x^2 + 4x + 8 = 0$ の解は **異なる $2$ つの虚数解**（共役の複素数ペア）になる。それでも因数分解はできる：$x^2 + 4x + 8 = (x - \\alpha)(x - \\beta)$ の $\\alpha \\beta$ はいくつでしょう？",
      answer: 8,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–4 では解が実数だった。今は虚数解**——共役ペア $\\alpha = -2 + 2i, \\beta = -2 - 2i$。それでも $\\alpha \\beta$ は計算できる？",
        },
        {
          layer: 2,
          text:
            "先頭の係数も $1$ に戻ったが、大きな違いは解が虚数になったこと。前題までは、展開して係数をくらべた——そのとき、解が実数であることをどこかで使った？",
        },
        {
          layer: 3,
          text:
            "$\\alpha \\beta = c / a = 8$。または直接掛けて $(-2 + 2i)(-2 - 2i) = 4 - (2i)^2 = 4 + 4 = 8$（[共役複素数] の積はいつも実数）。**複素数解でも公式 $\\alpha \\beta = c/a$ は不変**——係数比較の威力。",
        },
      ],
      formulaPreview: "(−2+2i)(−2−2i) = 4 + 4 = 8 = c/a",
      figureMarker: "<<FACTOR_STEP5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$x^2 + 2x + 5 = 0$ の解 $\\alpha, \\beta$（共役な虚数解）について、$\\alpha \\beta$ はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。やはり虚数解、$a = 1$。同じ手順？",
        },
        {
          layer: 2,
          text:
            "変わったのは係数の値。前題で $\\alpha \\beta$ を読んだ場所は、値が変わっても同じ？",
        },
        {
          layer: 3,
          text:
            "$\\alpha \\beta = c / a = 5$。または解 $-1 \\pm 2 i$ から $(-1)^2 - (2i)^2 = 1 + 4 = 5$。Step 5 と同じレシピ。",
        },
      ],
      formulaPreview: "(−1+2i)(−1−2i) = 1 + 4 = 5",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$x^2 - 6x + 13 = 0$ の解 $\\alpha, \\beta$（共役な虚数解）について、$\\alpha \\beta$ はいくつでしょう？",
      answer: 13,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "same",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。やはり虚数解、$a = 1$。同じ即答？",
        },
        {
          layer: 2,
          text:
            "変わったのは係数の値と、$x$ の係数の符号。その符号は、$\\alpha \\beta$ を読む場所に関係する？",
        },
        {
          layer: 3,
          text:
            "先頭が $1$ なので定数項をそのまま読んで、$\\alpha \\beta = 13$。または解 $3 \\pm 2 i$ から $9 + 4 = 13$。**Step 5–7 はすべて「虚数解でも $\\alpha \\beta = c/a$」の確認**——共役対の積はいつも実数 $a^2 + b^2$（$2$ 乗の和の形）。",
        },
      ],
      formulaPreview: "(3+2i)(3−2i) = 9 + 4 = 13",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$3 x^2 + 2 x + 3 = 0$ を解と因数分解で $3(x - \\alpha)(x - \\beta)$ の形に書きたい（**先頭 $a = 3$、解は複素数**の合わせ技）。$\\alpha \\beta$ はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 4 は非モニック × 実数解、Step 5–7 は $a = 1$ × 複素数解。今は両方の合わせ技**——非モニック × 複素数解。$\\alpha \\beta$ の式は変わる？",
        },
        {
          layer: 2,
          text:
            "前題と変わったのは、先頭が $1$ でなくなったこと。先頭が $1$ でなかった Step 4 とくらべると、今度は解の種類が違う。Step 4 の読み方は、虚数解でも使える？",
        },
        {
          layer: 3,
          text:
            "$\\alpha \\beta = c / a = 3 / 3 = 1$。実際の解は $(-1 \\pm 2\\sqrt{2}\\,i) / 3$ で積 $(1 + 8) / 9 = 1$ も一致。**$\\alpha \\beta = c/a$ は「非モニック」と「複素数解」両方の拡張を同時に通す**——係数比較の汎用性。",
        },
      ],
      formulaPreview: "α β = c/a = 3/3 = 1（a ≠ 1、複素数解でも）",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$2$ 次方程式 $x^2 + 5 x + 7 = 0$ の解 $\\alpha, \\beta$ について、今度は **和** $\\alpha + \\beta$ はいくつでしょう？",
      answer: -5,
      unit: "",
      unknownLabel: "α + β",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–8 では $\\alpha \\beta$（積）を聞いた。今は $\\alpha + \\beta$（和）**。$x$ の係数を比較すると何が見える？",
        },
        {
          layer: 2,
          text:
            "$(x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta) x + \\alpha \\beta$ を展開した式の $x$ の係数を、左辺 $x^2 + 5 x + 7$ の $x$ の係数 $5$ と比較すると？",
        },
        {
          layer: 3,
          text:
            "$x$ の係数は $-(\\alpha + \\beta) = 5$ なので $\\alpha + \\beta = -5$。**これと積 $\\alpha \\beta = c/a$ を合わせて「解と係数の関係」**——解そのものを出さずに、和と積が見える強力な道具。",
        },
      ],
      formulaPreview: "α + β = −b/a = −5",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "$2 x^2 + 6 x + 3 = 0$ の解 $\\alpha, \\beta$ について、**和** $\\alpha + \\beta$ はいくつでしょう？（先頭 $a = 2$ に注意）",
      answer: -3,
      unit: "",
      unknownLabel: "α + β",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。和を聞かれているのは同じ。今度は $a = 2$——式はどう変わる？",
        },
        {
          layer: 2,
          text:
            "係数の値も変わったが、大きな違いは先頭が $1$ でなくなったこと。積を読んだ Step 4 では、先頭が $1$ でないときに何をした？ 和を読むときも、同じことが要る？",
        },
        {
          layer: 3,
          text:
            "$a (x - \\alpha)(x - \\beta)$ を展開すると、$x$ の係数は $-a(\\alpha + \\beta)$。これが $b$ に等しいから、$\\alpha + \\beta = -b / a = -6 / 2 = -3$。Step 9 が $a = 1$ で「和 $= -b$」だったが、$a \\ne 1$ では「$-b / a$」と一段拡張。**和 $\\alpha + \\beta = -b/a$、積 $\\alpha \\beta = c/a$**——この単元の総まとめ。解を計算せずに、係数を見るだけで和と積が読める。",
        },
      ],
      formulaPreview: "α + β = −b/a = −6/2 = −3",
    },
  ],
  derivation: `**中心の問い** ｜ すべての $2$ 次式を、例外なく因数分解する方法はある？

────────

**「解が分かれば、因数分解は自動で書ける」**

中学・高校で「因数分解」を学んだとき、$x^2 - 5 x + 6 = (x - 2)(x - 3)$ のように、**整数の組み合わせを見つけて** 分解しました。でも $x^2 + 3 x - 2$ のような式は、ぱっと見ては因数分解できない——「これは因数分解できない式だ」と切り捨ててきた経験があるはず。

ところが、視点を変えると：

> **$2$ 次方程式の解 $\\alpha, \\beta$ を求めれば、因数分解は自動で書ける。**

$$x^2 + p x + q = (x - \\alpha)(x - \\beta)$$

なぜなら、左辺 $= 0$ とおいた方程式の解が $\\alpha, \\beta$ なら、右辺 $(x - \\alpha)(x - \\beta) = 0$ も同じ解を持つ。$2$ 次式は係数と最高次が決まれば一意なので、両者は等しい。

[解の公式] $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4 a c}}{2 a}$ は、**[複素数] の世界では必ず $2$ つの解を返す**（[判別式] $D$ の符号によらず）。だから **すべての $2$ 次式は確実に因数分解できる**——これが複素数の世界が広げた新しい景色。

**$a \\ne 1$ のときは先頭の $a$ が前に出る**：

一般に、$2$ 次方程式 $a x^2 + b x + c = 0$ の $2$ 解を $\\alpha, \\beta$ とすると、

$$a x^2 + b x + c = a (x - \\alpha)(x - \\beta)$$

——**先頭に $a$ が必要**。なぜなら $(x - \\alpha)(x - \\beta)$ の $x^2$ の係数は $1$ なので、左辺の $a$ と合わせるため。

**例**：$2 x^2 + 3 x - 2 = 0$。解の公式から $\\alpha = 1/2, \\beta = -2$。だから

$$2 x^2 + 3 x - 2 = 2 \\left(x - \\tfrac{1}{2}\\right)(x + 2)$$

**複素数解でも同じ**：$x^2 + 4 x + 8 = 0$ の解は $-2 \\pm 2 i$。だから

$$x^2 + 4 x + 8 = (x - (-2 + 2 i))(x - (-2 - 2 i)) = (x + 2 - 2 i)(x + 2 + 2 i)$$

「[複素数] の範囲では、すべての $2$ 次式は確実に因数分解できる」——昔切り捨ててきた式も、$i$ を使えば全部書ける。

────────

**もっと深く** — 解と係数の関係、$n$ 次式への拡張

**解と係数の関係（Vieta の公式）**：$a x^2 + b x + c = a (x - \\alpha)(x - \\beta)$ の右辺を展開すると：

$$a (x - \\alpha)(x - \\beta) = a x^2 - a (\\alpha + \\beta) x + a \\alpha \\beta$$

これと $a x^2 + b x + c$ の係数を比較すると：

$$\\boxed{\\alpha + \\beta = -\\dfrac{b}{a}, \\quad \\alpha \\beta = \\dfrac{c}{a}}$$

——**解そのものを出さなくても、係数を見るだけで和と積が分かる**。これが解と係数の関係。たとえば $x^2 + 5 x + 7 = 0$ の和 $\\alpha + \\beta = -5$、積 $\\alpha \\beta = 7$。

**[共役複素数] のペアの形が現れる**：実数係数の $2$ 次方程式が複素数解を持つとき、$\\alpha, \\beta$ は必ず共役のペア $p + q i, p - q i$。和は $2 p$（実数）、積は $p^2 + q^2$（$2$ 乗の和の形！）になります——どちらも実数。だから「実数の係数 $b, c$ が」「実数の解の和・積」になる。

**$n$ 次式への拡張（代数学の基本定理）**：実は **複素数の世界では、$n$ 次方程式は必ず $n$ 個の解を持つ**（重解を重複して数えれば）。これを **代数学の基本定理** といいます。その結果、$n$ 次式は必ず $n$ 個の一次式の積に因数分解できる：

$$a_n x^n + \\cdots + a_0 = a_n (x - \\alpha_1)(x - \\alpha_2) \\cdots (x - \\alpha_n)$$

「複素数を導入したご褒美」として、整数の世界では分解できなかった式が、すべて確実に分解できるようになる——これが [複素数] の世界がもたらす最大の利益のひとつ。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $2$ 章「複素数と方程式」§ $3$「$2$ 次方程式の解と因数分解」の節構成（解 → 因数分解の自動化、$a \\ne 1$ の注意、複素数係数の因数分解）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「すべての $2$ 次式を、例外なく因数分解する方法はある？」——その答えが、

**解の公式で解 $\\alpha, \\beta$ を出して、$a x^2 + b x + c = a (x - \\alpha)(x - \\beta)$ と書く。**

複素数の世界では [解の公式] が必ず $2$ 解を返すから、**例外はない**。さらに係数を比較するだけで、解を出さずに和 $\\alpha + \\beta = -b / a$ と積 $\\alpha \\beta = c / a$ が読める（解と係数の関係）——「**解と因数分解は同じ事柄の表と裏**」、その対応が複素数によって完成する。`,
};

/* ===== CN4: 解と係数の関係 ===== */
export const ADV_COMPLEX_ROOT_COEFFICIENT_SERIES: LearnerSeries = {
  id: "adv_complex_root_coefficient_01",
  title: "解と係数の関係",
  subtitle:
    "数Ⅱ・B「複素数と方程式」より — $a x^2 + b x + c = 0$ の $2$ 解 $\\alpha, \\beta$ について $\\alpha + \\beta = -b/a$、$\\alpha \\beta = c/a$。解を出さずに対称式を読み、解 → 係数の逆向き・解の平行移動・パラメータ問題まで $10$ 問で身につける。",
  patternId: "CN4",
  unit: "advanced",
  revelationLabel:
    "解の対称な情報は、すべて $\\alpha + \\beta = -b/a$、$\\alpha \\beta = c/a$ の組み合わせで書ける——解を出さずに、係数を読むだけで分かる",
  drivingQuestion:
    "$2$ 解を求めずに、解にまつわる情報はどこまで読める？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "$2$ 次方程式 $x^2 - 7 x + 12 = 0$ の $2$ 解を $\\alpha, \\beta$ とするとき、**$\\alpha + \\beta$** はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "α + β",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "$x^2 - 7 x + 12 = (x - \\alpha)(x - \\beta)$ と因数分解できると考えると、**右辺を展開** したときの $x$ の係数は、$\\alpha, \\beta$ とどう結びつく？",
        },
        {
          layer: 2,
          text:
            "$(x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta) x + \\alpha \\beta$ を展開して、左辺の **$x$ の係数 $-7$** と比較すると、$\\alpha + \\beta$ は何と一致する？",
        },
        {
          layer: 3,
          text:
            "$x$ の係数を比較して $-(\\alpha + \\beta) = -7$、つまり $\\alpha + \\beta = 7$。**解を出さずに、$x$ の係数を読むだけで和が見える**——これがこの単元の出発点。検算は因数分解 $(x - 3)(x - 4)$ で $3 + 4 = 7$ も同じ。",
        },
      ],
      formulaPreview: "α + β = −(−7) = 7",
      figureMarker: "<<VIETA_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "$2$ 次方程式 $x^2 + 5 x + 6 = 0$ の $2$ 解 $\\alpha, \\beta$ について、**$\\alpha + \\beta$** はいくつでしょう？",
      answer: -5,
      unit: "",
      unknownLabel: "α + β",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。係数が違うだけ。$\\alpha + \\beta$ はどこから読む？",
        },
        {
          layer: 2,
          text:
            "前題の $x$ の係数は負、今回は正。前題で、$x$ の係数と $\\alpha + \\beta$ はどんな関係だった？",
        },
        {
          layer: 3,
          text:
            "$a = 1$ のとき、$x$ の係数の符号を変えたものが $\\alpha + \\beta$。今の $x$ の係数は $5$ なので $\\alpha + \\beta = -5$。検算は $(x + 2)(x + 3)$ で $(-2) + (-3) = -5$。**Step 1 と全く同じレシピ**——係数だけ違う。",
        },
      ],
      formulaPreview: "α + β = −5",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$2$ 次方程式 $x^2 + 3 x - 10 = 0$ の $2$ 解 $\\alpha, \\beta$ について、**$\\alpha \\beta$**（積）はいくつでしょう？",
      answer: -10,
      unit: "",
      unknownLabel: "α β",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1, 2 では「和」を聞いた。今度は「積」**。$(x - \\alpha)(x - \\beta)$ を展開した式の **どの項** に $\\alpha \\beta$ が現れる？",
        },
        {
          layer: 2,
          text:
            "$(x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta) x + \\alpha \\beta$ の **定数項** を、左辺 $x^2 + 3 x - 10$ の定数項と比較すると、$\\alpha \\beta$ は何と一致する？",
        },
        {
          layer: 3,
          text:
            "定数項を比較して $\\alpha \\beta = -10$。検算は $(x + 5)(x - 2)$ で $5 \\cdot (-2) = -10$。**和は $x$ の係数の符号反転、積は定数項そのまま**（$a = 1$ のとき）——$2$ つの量が並んで読める。",
        },
      ],
      formulaPreview: "α β = −10",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "$2$ 次方程式 $2 x^2 - 8 x + 3 = 0$（**$a = 2$**）の $2$ 解 $\\alpha, \\beta$ について、**$\\alpha + \\beta$** はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "α + β",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–3 では $a = 1$（$x^2$ の係数が $1$）だった。今は $a = 2$**——$\\alpha + \\beta$ は $x$ の係数そのまま？ それとも一手間入る？",
        },
        {
          layer: 2,
          text:
            "$a x^2 + b x + c = a (x - \\alpha)(x - \\beta)$ の **右辺を展開** すると、$x$ の係数は $-a(\\alpha + \\beta)$。左辺の $b$ と比較すると、$\\alpha + \\beta$ は？",
        },
        {
          layer: 3,
          text:
            "$\\alpha + \\beta = -b / a = -(-8) / 2 = 4$。**$a \\ne 1$ のときは「$x$ の係数を $a$ で割って符号反転」**——Step 1–3 の $\\alpha + \\beta = -b$ が、一段拡張されて $\\alpha + \\beta = -b/a$ になる瞬間。同様に積も $\\alpha \\beta = c / a$。",
          figure: "<<VIETA_HINT4>>",
        },
      ],
      formulaPreview: "α + β = −b/a = −(−8)/2 = 4",
      figureMarker: "<<VIETA_STEP4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$2$ 次方程式 $x^2 + 5 x + 2 = 0$ の $2$ 解 $\\alpha, \\beta$ について、**$\\alpha^2 + \\beta^2$** はいくつでしょう？",
      answer: 21,
      unit: "",
      unknownLabel: "α² + β²",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–4 では $\\alpha + \\beta$ と $\\alpha \\beta$ を直接聞いた。今は $\\alpha^2 + \\beta^2$**——解 $\\alpha, \\beta$ を出さずに計算できないか？ $\\alpha^2 + \\beta^2$ を **和 $\\alpha + \\beta$ と積 $\\alpha \\beta$ で書き換える** 道はある？",
        },
        {
          layer: 2,
          text:
            "$(\\alpha + \\beta)^2$ を展開してみる：$\\alpha^2 + 2 \\alpha \\beta + \\beta^2$。これと $\\alpha^2 + \\beta^2$ を見比べると、**ある量を引けば** $\\alpha^2 + \\beta^2$ になる。何を引く？",
        },
        {
          layer: 3,
          text:
            "$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2 \\alpha \\beta$。$\\alpha + \\beta = -5, \\alpha \\beta = 2$ を代入して $25 - 4 = 21$。**解 $\\alpha, \\beta$ そのものは要らない——和と積さえあれば計算できる**。これが「対称式は和と積で書ける」という大原則。$\\alpha, \\beta$ を入れ替えても変わらない式（対称式）はすべて、この方法で出せる。",
        },
      ],
      formulaPreview: "α² + β² = (α+β)² − 2αβ = 25 − 4 = 21",
      figureMarker: "<<VIETA_STEP5>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$2$ 次方程式 $x^2 - 3 x + 4 = 0$ の $2$ 解 $\\alpha, \\beta$ について、**$\\alpha^2 + \\beta^2$** はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "α² + β²",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。係数が違うだけ。同じレシピで $\\alpha^2 + \\beta^2$ を出せる？",
        },
        {
          layer: 2,
          text:
            "変わったのは係数の値。前題では、和を $2$ 乗しただけでは $\\alpha^2 + \\beta^2$ にならなかった。余分に出てきたものは何で、それをどうした？",
        },
        {
          layer: 3,
          text:
            "$\\alpha + \\beta = 3, \\alpha \\beta = 4$ なので $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2 \\alpha \\beta = 9 - 8 = 1$。**Step 5 と同じレシピ、係数だけ違う同操作**。ちなみに $D = 9 - 16 = -7 < 0$ なので $\\alpha, \\beta$ は虚数解だが——**対称式の公式は虚数解でも実数値として成立**。$(\\alpha + \\beta)^2 - 2 \\alpha \\beta$ は係数だけで決まるから当然。",
        },
      ],
      formulaPreview: "α² + β² = 9 − 8 = 1（虚数解でも公式は同じ）",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$2$ 次方程式 $x^2 - 6 x + 4 = 0$ の $2$ 解 $\\alpha, \\beta$ について、**$(\\alpha - \\beta)^2$**（差の $2$ 乗）はいくつでしょう？",
      answer: 20,
      unit: "",
      unknownLabel: "(α − β)²",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**Step 5, 6 は「和の対称式 $\\alpha^2 + \\beta^2$」だった。今は「差の対称式 $(\\alpha - \\beta)^2$」**——差は対称式？ $\\alpha, \\beta$ を入れ替えても値が変わらない？ ${}^2$ にしてしまえば？",
        },
        {
          layer: 2,
          text:
            "$(\\alpha - \\beta)^2$ も、和の $2$ 乗と同じく $\\alpha$ と $\\beta$ の入れ替えで値が変わらない。展開したとき、$\\alpha^2 + \\beta^2$ のほかに残る項の符号は、和の $2$ 乗と同じだろうか？",
        },
        {
          layer: 3,
          text:
            "$(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4 \\alpha \\beta$。$\\alpha + \\beta = 6, \\alpha \\beta = 4$ で $36 - 16 = 20$。**和の対称式と同じく、差の $2$ 乗も和・積で書ける**——「対称式は和と積で書ける」の射程がさらに広がる。検算：$\\alpha - \\beta = \\pm \\sqrt{20} = \\pm 2 \\sqrt{5}$、解の公式でも一致。",
        },
      ],
      formulaPreview: "(α − β)² = (α+β)² − 4αβ = 36 − 16 = 20",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$2$ つの解が $3$ と $5$ である $2$ 次方程式は $x^2 + b x + c = 0$ の形（$a = 1$）に書ける。このときの **$c$** はいくつでしょう？",
      answer: 15,
      unit: "",
      unknownLabel: "定数項 c",
      variationFromPrevious: "inverse",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–7 は「係数 → 解の情報」の向きだった。今は逆——「解 → 係数」**。$3, 5$ を解とする $2$ 次方程式は、**$\\alpha + \\beta$ と $\\alpha \\beta$ がそれぞれいくつ** になる方程式？",
        },
        {
          layer: 2,
          text:
            "Step 1–3 で見つけた式を逆向きに読む。解が分かっているとき、和と積のうち **定数項に対応するのはどっち**？",
        },
        {
          layer: 3,
          text:
            "$\\alpha + \\beta = 8 = -b$ なので $b = -8$。$\\alpha \\beta = 15 = c$、**$c = 15$**。方程式は $x^2 - 8 x + 15 = 0$。展開すると $(x - 3)(x - 5)$ で確認できる。**解を与えて方程式を作る——これが「解と係数の関係」を逆向きに使う場面**。整数係数の問題作りや、$2$ 解の情報から方程式を復元する技に直結。",
          figure: "<<VIETA_HINT8>>",
        },
      ],
      formulaPreview: "(x − 3)(x − 5) = x² − 8x + 15 → c = 15",
      figureMarker: "<<VIETA_STEP8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$2$ 次方程式 $x^2 - 4 x + 1 = 0$ の $2$ 解を $\\alpha, \\beta$ とする。**$\\alpha + 2, \\beta + 2$** を $2$ 解とする $2$ 次方程式 $x^2 + p x + q = 0$ の **$q$** はいくつでしょう？",
      answer: 13,
      unit: "",
      unknownLabel: "新方程式の q",
      variationFromPrevious: "composite",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**Step 8 と Step 5–7 を合わせ技にする**。新しい解の **和と積** が分かれば、Step 8 と同じく方程式が作れる。新しい解の和 $(\\alpha + 2) + (\\beta + 2)$ と積 $(\\alpha + 2)(\\beta + 2)$ を、もとの $\\alpha + \\beta$ と $\\alpha \\beta$ で書き換えられない？",
        },
        {
          layer: 2,
          text:
            "もとの方程式から $\\alpha + \\beta$ と $\\alpha \\beta$ は係数で読める。新しい解の積 $(\\alpha + 2)(\\beta + 2)$ を、その $2$ つで書き換えたとき、何が残る？",
        },
        {
          layer: 3,
          text:
            "新しい和 $= 4 + 4 = 8$、新しい積 $= 1 + 8 + 4 = 13$。$q$ は新しい解の積なので **$q = 13$**（方程式は $x^2 - 8 x + 13 = 0$）。**もとの解を出さずに、$\\alpha + \\beta$ と $\\alpha \\beta$ だけで新しい方程式が作れる**——「対称式は和と積で書ける」の威力がここでも効く。実際の解は $2 \\pm \\sqrt{3}$ だが、それを使わなくてよい。",
        },
      ],
      formulaPreview: "新 αβ = αβ + 2(α+β) + 4 = 1 + 8 + 4 = 13 = q",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "$2$ 次方程式 $x^2 - 5 x + k = 0$ の $2$ 解の **差** $|\\alpha - \\beta|$ が $3$ となるような $k$ の値はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "k",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**Step 7 で $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4 \\alpha \\beta$ を使った。今は逆向き——「差がある値になる」条件から $k$ を求める**。「$|\\alpha - \\beta| = 3$」を $(\\alpha - \\beta)^2$ の言葉に翻訳できる？",
        },
        {
          layer: 2,
          text:
            "$|\\alpha - \\beta| = 3$ を $2$ 乗の言葉にすると、左辺は数になる。Step 7 の式の右辺に、係数から読める和と、文字のままの積を置いたとき、何についての方程式が立つ？",
        },
        {
          layer: 3,
          text:
            "$25 - 4 k = 9$ なので **$k = 4$**。方程式は $x^2 - 5 x + 4 = (x - 1)(x - 4) = 0$、解 $1, 4$ で差は $3$。**$k$（係数）を動かして、$(\\alpha - \\beta)^2$（解の対称な情報）を狙い撃ちする**——係数と対称式の対応を双方向に使う、この単元の総まとめ。同じ手で「$2$ 解の $2$ 乗の和が $\\alpha^2 + \\beta^2 = N$ になる $k$」のような問題も解ける。",
        },
      ],
      formulaPreview: "(α−β)² = 25 − 4k = 9 → k = 4",
    },
  ],
  derivation: `**中心の問い** ｜ $2$ 解を求めずに、解にまつわる情報はどこまで読める？

────────

**解の対称な情報は、すべて $\\alpha + \\beta$ と $\\alpha \\beta$ で書ける——そして $\\alpha + \\beta, \\alpha \\beta$ は係数で読める。**

$2$ 次方程式 $a x^2 + b x + c = 0$ の $2$ 解 $\\alpha, \\beta$ について：

$$\\alpha + \\beta = -\\dfrac{b}{a}, \\quad \\alpha \\beta = \\dfrac{c}{a}$$

**和は $-b/a$、積は $c/a$**——係数を読んで割るだけ。$a = 1$ なら $\\alpha + \\beta = -b, \\alpha \\beta = c$（定数項そのまま）。これが [解と係数の関係]。

**なぜ成り立つか**：解が $\\alpha, \\beta$ なら、[因数分解] して

$$a x^2 + b x + c = a (x - \\alpha)(x - \\beta)$$

右辺を展開して整理すると

$$a x^2 - a (\\alpha + \\beta) x + a \\alpha \\beta$$

これと左辺 $a x^2 + b x + c$ の係数を比較すれば、$- a (\\alpha + \\beta) = b$、$a \\alpha \\beta = c$ ——つまり $\\alpha + \\beta = -b/a$、$\\alpha \\beta = c/a$。**「因数分解 → 展開 → 係数比較」が証明そのもの**。

**[複素数] 解でも公式は同じ**：実数係数の $2$ 次方程式が虚数解（[共役複素数] のペア $p \\pm q i$）を持っても、和 $2 p$ と積 $p^2 + q^2$ は実数になる。だから「実数係数 → 実数の和・積」は破れない（Step 6 の $x^2 - 3 x + 4 = 0$ が実例）。

────────

**$\\alpha + \\beta, \\alpha \\beta$ で書き直せる「対称式」たち**

**対称式**——$\\alpha$ と $\\beta$ を入れ替えても変わらない式——は、**すべて $\\alpha + \\beta$ と $\\alpha \\beta$ だけで書ける**（対称式の基本定理）。だから「対称式の値」は **解そのものを出さずに係数から読める**。

| 対称式 | 和 $\\alpha + \\beta$ と積 $\\alpha \\beta$ で表すと |
|---|---|
| $\\alpha^2 + \\beta^2$ | $(\\alpha + \\beta)^2 - 2 \\alpha \\beta$ |
| $(\\alpha - \\beta)^2$ | $(\\alpha + \\beta)^2 - 4 \\alpha \\beta$ |
| $\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}$ | $\\dfrac{\\alpha + \\beta}{\\alpha \\beta}$ |
| $\\alpha^3 + \\beta^3$ | $(\\alpha + \\beta)^3 - 3 \\alpha \\beta (\\alpha + \\beta)$ |
| $\\alpha^2 \\beta + \\alpha \\beta^2$ | $\\alpha \\beta (\\alpha + \\beta)$ |

**例**：$x^2 + 5 x + 2 = 0$（Step 5）の $\\alpha^2 + \\beta^2 = (-5)^2 - 2 \\cdot 2 = 21$。$x^2 - 6 x + 4 = 0$（Step 7）の $(\\alpha - \\beta)^2 = 6^2 - 4 \\cdot 4 = 20$。**解そのものは要らない——係数だけで答えが出る**。

────────

**逆向き：解から方程式を作る**

[解と係数の関係] は **両向きに使える**：

- **係数 → 解の情報**（Step 1–7）：方程式が与えられ、$\\alpha + \\beta, \\alpha \\beta$ や対称式を係数から読む
- **解 → 係数**（Step 8）：$2$ 解 $p, q$ が与えられ、それを解とする $2$ 次方程式 $x^2 + b x + c = 0$ を作る

逆向きはとても素直：$\\alpha = p, \\beta = q$ なら $\\alpha + \\beta = p + q$、$\\alpha \\beta = p q$。だから方程式は

$$x^2 - (p + q) x + p q = 0$$

——係数を直接置くだけ。**例**：解が $3, 5$ なら $x^2 - 8 x + 15 = 0$。

この逆向きは、**解の情報を加工して新しい方程式を作る**ときにも効きます（Step 9）。$\\alpha, \\beta$ を解とする方程式が与えられたとき、$\\alpha + 2, \\beta + 2$（解を平行移動）や $\\alpha^2, \\beta^2$（解の $2$ 乗）を解とする方程式を作るには、**新しい解の和と積を、もとの $\\alpha + \\beta, \\alpha \\beta$ で書き換える** だけ。

**Step 9 の例**：もとの $x^2 - 4 x + 1 = 0$ の解 $\\alpha, \\beta$（$= 2 \\pm \\sqrt{3}$）から、$\\alpha + 2, \\beta + 2$ を解とする方程式。新しい和 $= (\\alpha + \\beta) + 4 = 8$、新しい積 $= \\alpha \\beta + 2(\\alpha + \\beta) + 4 = 13$。だから $x^2 - 8 x + 13 = 0$。**もとの解そのものは一度も使わない**。

────────

**パラメータ問題：係数を動かして対称式を狙う**

応用の頂点は **パラメータ問題**：「方程式に文字 $k$ が含まれ、解 $\\alpha, \\beta$ がある条件を満たすような $k$ を求める」。

**Step 10 の例**：$x^2 - 5 x + k = 0$ の $2$ 解の **差が $3$** となる $k$ は？

「差が $3$」は $|\\alpha - \\beta| = 3$、つまり $(\\alpha - \\beta)^2 = 9$。$\\alpha + \\beta = 5, \\alpha \\beta = k$ で $(\\alpha + \\beta)^2 - 4 \\alpha \\beta = 25 - 4 k = 9$、よって $k = 4$。

**ポイント**：「解の条件」を「対称式の方程式」に翻訳できれば、係数 $k$ について解けばよい。$k$ を動かして、対称式の値を狙い撃ちする——**係数と対称式の対応を双方向に往復する**のがこの単元の真骨頂。

────────

**もっと深く** — $n$ 次への拡張（Vieta の公式）、応用の広がり

**$n$ 次方程式への一般化（Vieta の公式）**：$a x^n + a_{n-1} x^{n-1} + \\cdots + a_0 = 0$ の解 $\\alpha_1, \\alpha_2, \\dots, \\alpha_n$ について、**基本対称式** たちが係数比で書ける：

$$\\alpha_1 + \\alpha_2 + \\cdots + \\alpha_n = -\\dfrac{a_{n-1}}{a}$$

$$\\alpha_1 \\alpha_2 \\cdots \\alpha_n = (-1)^n \\dfrac{a_0}{a}$$

——間の「$k$ 次の対称式」（$k$ 個ずつ掛けたものの和）もすべて係数比から計算できる。$2$ 次の「和と積」はその最も基本的な例。$3$ 次方程式 $x^3 + p x^2 + q x + r = 0$ の解 $\\alpha, \\beta, \\gamma$ なら $\\alpha + \\beta + \\gamma = -p$、$\\alpha \\beta + \\beta \\gamma + \\gamma \\alpha = q$、$\\alpha \\beta \\gamma = -r$。

**「対称式の基本定理」**：$n$ 変数のあらゆる対称式は、$n$ 個の基本対称式の多項式で**一意に**書ける。だから「対称式の値」は係数だけで決まる。これは **群論・ガロア理論** の出発点でもある重要な定理——「解の置換で不変な式は、係数の式」という洞察が、後に「方程式が解けるとはどういうことか」を問う Galois 理論の核になる。

**応用の広がり**：

- **整数問題**：「和が $S$、積が $P$ の整数解を持つ $2$ 次方程式」のような問題で頻出
- **物理・工学**：$2$ 次の特性方程式（バネ・LCR 回路など）の解の和・積から、減衰率・固有周波数・時定数を読む
- **数値計算**：高次方程式の数値解を出す前に、解の和・積で「解の大体の位置」を見積もる
- **多項式の対称性**：対称関数論・表現論への入口

**[判別式] との関係**：$D = b^2 - 4 a c$ は、実は対称式の言葉で書ける——$D / a^2 = (\\alpha - \\beta)^2$ そのもの（Step 7 の式 $(\\alpha + \\beta)^2 - 4 \\alpha \\beta = b^2/a^2 - 4 c/a$ を変形）。**判別式 $\\geq 0$ ⟺ $(\\alpha - \\beta)^2 \\geq 0$ ⟺ 異なる実数解 or 重解**——判別式と解と係数の関係は、$(\\alpha - \\beta)^2$ という $1$ つの対称式で結ばれている。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $2$ 章「複素数と方程式」§ $4$「解と係数の関係」の節構成（和と積の公式 → 対称式 → 解 → 係数の逆向き → パラメータ問題）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「$2$ 解を求めずに、解にまつわる情報はどこまで読める？」——その答えが、

**解の対称な情報は、すべて $\\alpha + \\beta = -b/a$、$\\alpha \\beta = c/a$ の組み合わせで書ける——だから係数だけで読める。**

$\\alpha^2 + \\beta^2$ も $(\\alpha - \\beta)^2$ も $\\alpha^3 + \\beta^3$ も、解 $\\alpha, \\beta$ そのものを出さずに係数から計算できる。さらに逆向きに使えば、解から方程式を復元したり、解を加工した新しい方程式を作ったり、パラメータを調整して解の対称式を狙い撃ちしたり——**係数と対称式の対応を双方向に往復する力**が、この単元で身につきます。$n$ 次への拡張（Vieta の公式）と「対称式の基本定理」を経由して、最終的にはガロア理論にまで続く深い射程の入口。`,
};

/* ===== CN5: 剰余の定理・因数定理 ===== */
export const ADV_REMAINDER_THEOREM_SERIES: LearnerSeries = {
  id: "adv_remainder_theorem_01",
  title: "剰余の定理・因数定理",
  subtitle:
    "数Ⅱ・B「複素数と方程式」より — 整式 $P(x)$ を $x - a$ で割った余りは $P(a)$。割り算を実行せずに $1$ 点での代入で余りや因数を見抜く道具を $10$ 問で身につける。",
  patternId: "CN5",
  unit: "advanced",
  revelationLabel:
    "整式の余りは、ある $1$ 点で $x = a$ を代入した値そのもの——割り算を実行する必要はない",
  drivingQuestion:
    "割り算をせずに、整式の「余り」や「因数」を見抜くには？",
  steps: [
    // ---- Step 1 ここから ----
    {
      id: "step1",
      position: 1,
      questionText:
        "整式 $P(x) = x^3 - 2 x + 5$ を **$x - 1$** で割ったときの **余り** はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "余り R",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "整式を実際に割り算する代わりに、**$P(x) = (x - 1) Q(x) + R$** と書いてみよう。両辺の $x$ に **ある値** を代入すると、$Q(x)$ の部分を **消して** $R$ だけを残せないかな？",
        },
        {
          layer: 2,
          text:
            "$(x - 1) Q(x)$ を $0$ にしたい。**$x - 1 = 0$ になる $x$ の値** は何？ その値を両辺に代入すると、右辺は $R$ だけになり、左辺は $P(x)$ の **その値での値** になる。",
        },
        {
          layer: 3,
          text:
            "$x = 1$ を代入すると、$(1 - 1) Q(1) = 0$ で消える。左辺は $P(1) = 1 - 2 + 5 = 4$。両辺を等しいとすると **$R = 4$**。**$P(x)$ を $x - a$ で割った余りは、$x = a$ を代入した値 $P(a)$ そのもの**——これが [剰余の定理]。割り算を実行せずに、$1$ 点での値だけで余りが取り出せる。",
          figure: "<<REMAINDER_HINT1>>",
        },
      ],
      formulaPreview: "R = P(1) = 1 − 2 + 5 = 4",
      figureMarker: "<<REMAINDER_STEP1>>",
    },
    // ---- Step 2 ----
    {
      id: "step2",
      position: 2,
      questionText:
        "整式 $P(x) = 3 x^3 - 2 x^2 + x - 7$ を **$x - 2$** で割ったときの余りはいくつでしょう？",
      answer: 11,
      unit: "",
      unknownLabel: "余り R",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。整式の中身と、割る式 $x - a$ の $a$ が変わっただけ。同じレシピで余りが出せる？",
        },
        {
          layer: 2,
          text:
            "Step 1 では $x - 1 = 0$ から $x = 1$ を代入した。**今は $x - 2$ で割る**——どの値を代入すれば $(x - 2) Q(x)$ が消える？",
        },
        {
          layer: 3,
          text:
            "$x = 2$ を代入する。$P(2) = 3 \\cdot 8 - 2 \\cdot 4 + 2 - 7 = 11$、よって余り **$R = 11$**。$x - a$ の $a$ が変わっただけで、Step 1 と全く同じレシピ——**割り算は実行せず、代入で済む**。",
        },
      ],
      formulaPreview: "R = P(2) = 24 − 8 + 2 − 7 = 11",
    },
    // ---- Step 3 ----
    {
      id: "step3",
      position: 3,
      questionText:
        "整式 $P(x) = x^4 - 3 x^3 + 5$ を **$x + 1$** で割ったときの余りはいくつでしょう？",
      answer: 9,
      unit: "",
      unknownLabel: "余り R",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。今度は割る式が $x + 1$。同じレシピで余りを出すには、**何を代入する** のがちょうど合う？",
        },
        {
          layer: 2,
          text:
            "剰余の定理は「$P(x)$ を $x - a$ で割った余り $= P(a)$」だった。**$x + 1 = x - (-1)$** と読み直すと、ここでの $a$ はいくつ？",
        },
        {
          layer: 3,
          text:
            "$a = -1$ なので $P(-1) = (-1)^4 - 3 (-1)^3 + 5 = 1 + 3 + 5 = 9$、余り **$R = 9$**。**割る式が $x + 1$ でも $x + 7$ でも、$x - a$ の $a$ を符号反転して読めばよい**——剰余の定理は $a$ の符号に関係なく使える。",
        },
      ],
      formulaPreview: "R = P(−1) = 1 + 3 + 5 = 9",
    },
    // ---- Step 4 ----
    {
      id: "step4",
      position: 4,
      questionText:
        "整式 $P(x) = x^3 + 2 x^2 - 5 x - 6$ を **$x - 2$** で割ったときの余りはいくつでしょう？",
      answer: 0,
      unit: "",
      unknownLabel: "余り R",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**前題までと同じレシピ** で余りを計算してみよう。ただ、結果に **特別な意味** が出るかも——よく見てみて。",
        },
        {
          layer: 2,
          text:
            "$P(2)$ を計算した結果は、$0$ かどうか。$0$ なら余りはどうなり、それは $x - 2$ が $P(x)$ の何であることを意味する？",
        },
        {
          layer: 3,
          text:
            "$P(2) = 8 + 8 - 10 - 6 = 0$、余り **$R = 0$**。これは **$P(x)$ が $x - 2$ で割り切れる** という意味——つまり $x - 2$ は $P(x)$ の **因数**。さらに $P(2) = 0$ は **$x = 2$ が $P(x) = 0$ の解** ということ。**「$P(a) = 0$ ⟺ $x - a$ が因数 ⟺ $x = a$ が解」**——これが [因数定理]。剰余の定理の特殊化で、$1$ 点での値が、整式の大域構造（因数分解・解）を見抜く。",
          figure: "<<REMAINDER_HINT4>>",
        },
      ],
      formulaPreview: "P(2) = 8 + 8 − 10 − 6 = 0 → x − 2 は因数",
    },
    // ---- Step 5 ----
    {
      id: "step5",
      position: 5,
      questionText:
        "整式 $P(x) = x^3 - 7 x + 6$ を **$x - 1$** で割ったときの余りはいくつでしょう？",
      answer: 0,
      unit: "",
      unknownLabel: "余り R",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**前題と同じレシピ**——$x - 1 = 0$ になる値を代入するだけ。結果は何になる？",
        },
        {
          layer: 2,
          text:
            "整式の中身と、割る式の数が変わった。代入する値も、それにつれてどう変わる？ 前題では、余りの値から因数かどうかまで読み取れた——今回の余りは、何を教えてくれる？",
        },
        {
          layer: 3,
          text:
            "$P(1) = 1 - 7 + 6 = 0$、余り **$R = 0$**。$x - 1$ は $P(x)$ の因数で、$x = 1$ は $P(x) = 0$ の解。実際 $P(x) = (x - 1)(x^2 + x - 6) = (x - 1)(x + 3)(x - 2)$ と因数分解できて、解は $1, -3, 2$。**Step 4 と同じレシピ——$1$ 点での値が $0$ なら、その点で式が割り切れる**。",
        },
      ],
      formulaPreview: "P(1) = 1 − 7 + 6 = 0",
    },
    // ---- Step 6 ----
    {
      id: "step6",
      position: 6,
      questionText:
        "整式 $P(x) = 2 x^3 + x^2 - x + 1$ を **$2 x - 1$** で割ったときの余りはいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "余り R",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1〜5 では割る式が $x - a$（$x$ の係数が $1$）の形だった**。今は $2 x - 1$——同じレシピで余りを出すには、**何を代入すれば** $(2 x - 1) Q(x)$ が消える？",
        },
        {
          layer: 2,
          text:
            "$2 x - 1 = 0$ となる $x$ はいくつ？ その値を $P(x)$ に代入すれば、$(2 x - 1) Q(x)$ の部分は消えて、左辺は $P$ のその値での値、右辺は余り $R$ だけになる。",
        },
        {
          layer: 3,
          text:
            "$2 x - 1 = 0$ から $x = 1/2$。$P(1/2) = 2 \\cdot \\dfrac{1}{8} + \\dfrac{1}{4} - \\dfrac{1}{2} + 1 = \\dfrac{1}{4} + \\dfrac{1}{4} - \\dfrac{1}{2} + 1 = 1$、余り **$R = 1$**。**割る式の「ゼロ点」を代入すれば、余りはそこでの値そのまま**——$x - a$ でも $2 x - 1$ でも $3 x + 5$ でも同じ。剰余の定理は $1$ 次式 $a x + b$ で割るときに広く効く。",
          figure: "<<REMAINDER_HINT6>>",
        },
      ],
      formulaPreview: "R = P(1/2) = 1/4 + 1/4 − 1/2 + 1 = 1",
      figureMarker: "<<REMAINDER_STEP6>>",
    },
    // ---- Step 7 ----
    {
      id: "step7",
      position: 7,
      questionText:
        "整式 $P(x) = x^3 + a x^2 - 3 x + 5$ を **$x - 1$** で割ったときの余りが **$4$** であるとき、$a$ の値はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "係数 a",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1〜6 は「整式 → 余り」の向きだった**。今は逆——「余り → 係数」。余りが $4$ という条件は、**剰余の定理を逆向きに読む** と何を意味する？",
        },
        {
          layer: 2,
          text:
            "Step 1〜6 で「余りは $P(a)$」と分かった。今は **余りが $4$** と分かっている——だから $P(1)$ はいくつ？ そして $P(1)$ を **$a$ を使った式** で書くと？",
        },
        {
          layer: 3,
          text:
            "$P(1) = 1 + a - 3 + 5 = a + 3$ で、これが $4$ に等しい：$a + 3 = 4$、よって **$a = 1$**。**剰余の定理は両向きに使える——余りが分かれば $1$ 点での値が分かり、未知の係数が決定できる**。「既知の点での値から係数を逆算する」フィッティングの最も素直な形。",
        },
      ],
      formulaPreview: "P(1) = a + 3 = 4 → a = 1",
    },
    // ---- Step 8 ----
    {
      id: "step8",
      position: 8,
      questionText:
        "整式 $P(x) = x^3 + a x^2 + b x + 6$ が **$x - 1$** で割り切れ、かつ **$x + 2$** でも割り切れる。このとき $a$ の値はいくつでしょう？",
      answer: -2,
      unit: "",
      unknownLabel: "係数 a",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 7 では「余りの条件 $1$ つ」で $a$ を決めた**。今は条件が **$2$ つ** に増えていて、未知の文字も $a, b$ の $2$ つ。**因数定理を $2$ 回使う** とどうなる？",
        },
        {
          layer: 2,
          text:
            "前題は条件が $1$ つ、文字も $1$ つだった。今回は条件も文字も $2$ つ。しかも、余りの値のかわりに『割り切れる』と書いてある——これを余りの言葉で言うと何？",
        },
        {
          layer: 3,
          text:
            "『割り切れる』は『余りが $0$』だから、$P(1) = 1 + a + b + 6 = a + b + 7 = 0$、$P(-2) = -8 + 4 a - 2 b + 6 = 4 a - 2 b - 2 = 0$。連立すると $a + b = -7$、$2 a - b = 1$。辺々加えて $3 a = -6$、**$a = -2$**（このとき $b = -5$）。**情報が増えると因数定理を複数回使って連立**——$1$ 点での代入を「複数の点で同時に要求」する形。",
        },
      ],
      formulaPreview: "P(1) = a + b + 7 = 0, P(−2) = 4a − 2b − 2 = 0 → a = −2",
    },
    // ---- Step 9 ----
    {
      id: "step9",
      position: 9,
      questionText:
        "整式 $P(x) = x^3 + 2 x^2 + 3 x + 4$ を **$(x - 1)(x + 2)$** で割ったときの余り $r(x)$ の **定数項** はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "余りの定数項",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1〜8 では割る式が $1$ 次だったから、余りは「ただの数」だった**。今度は割る式が $2$ 次——**余りは何次までの式** になる？ その形を文字で置いてみよう。",
        },
        {
          layer: 2,
          text:
            "前題は『割り切れる』だったので、余りは $0$ と分かっていた。今回は割る式が $2$ 次で、余りに $x$ が残っていてもおかしくない。$(x - 1)(x + 2)$ を $0$ にしてくれる $x$ は、いくつある？",
        },
        {
          layer: 3,
          text:
            "割る式が $2$ 次なら余りは $1$ 次までなので、余りを $r(x) = p x + q$ とおいて $P(x) = (x - 1)(x + 2) Q(x) + (p x + q)$ と書く。$(x - 1)(x + 2)$ は $x = 1$ でも $x = -2$ でも $0$。だから $P(1) = p + q$、$P(-2) = -2 p + q$。実際の値は $P(1) = 1 + 2 + 3 + 4 = 10$、$P(-2) = -8 + 8 - 6 + 4 = -2$。連立 $p + q = 10$、$-2 p + q = -2$ を解いて $p = 4, q = 6$、つまり余りは **$4 x + 6$**、定数項は **$6$**。**除数が $2$ 次でも、ゼロ点が異なる $2$ つなら、剰余の定理をゼロ点ごとに $1$ 回ずつ使えばよい**——「割り算 → 代入」の翻訳が、より高次の除数にも拡張できる。",
          figure: "<<REMAINDER_HINT9>>",
        },
      ],
      formulaPreview: "r(x) = 4x + 6 → 定数項 = 6",
      figureMarker: "<<REMAINDER_STEP9>>",
    },
    // ---- Step 10 ----
    {
      id: "step10",
      position: 10,
      questionText:
        "整式 $P(x) = x^3 + a x^2 + b x + 1$ を **$(x - 1)(x + 1)$** で割ったときの余りが **$2 x + 3$** となるような $a$ の値はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "係数 a",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**Step 9 では「割り算 → 余りの式」の向き、Step 7 では「余り → 係数」の向きだった**。今はその **合わせ技**——余りの式 $2 x + 3$ から、$P(x)$ の係数 $a, b$ を逆向きに決める。Step 9 の式を **そのまま逆向きに** 読むとどうなる？",
        },
        {
          layer: 2,
          text:
            "割る式も変わったが、大きな違いは空いている場所。前題で立てた式では、余りの $p, q$ が空いていた。今回は、同じ形の式のどこが空いている？",
        },
        {
          layer: 3,
          text:
            "$P(x) = (x - 1)(x + 1) Q(x) + (2 x + 3)$ に $x = 1$ と $x = -1$ を代入すると、右辺は余りに値を入れた $5$ と $1$ になる。だから $P(1) = 1 + a + b + 1 = a + b + 2 = 5$、$P(-1) = -1 + a - b + 1 = a - b = 1$。連立して $a + b = 3$、$a - b = 1$、辺々加えて $2 a = 4$、**$a = 2$**（このとき $b = 1$）。**Step 9 の構造（除数 $2$ 次 → 余り $1$ 次・$2$ 点代入）と Step 7 の発想（余りから係数を逆算）を合わせ技にする**——剰余の定理は「割り算 → 代入」の翻訳道具として、両向き・複数点で広く効く。$n$ 次方程式の解探索（因数定理を繰り返して因数分解する）まで一気通貫の地続き。",
        },
      ],
      formulaPreview: "P(1) = a + b + 2 = 5, P(−1) = a − b = 1 → a = 2",
    },
  ],
  derivation: `**中心の問い** ｜ 割り算をせずに、整式の「余り」や「因数」を見抜くには？

────────

**整式の「余り」は、ある $1$ 点での「代入値」に化ける——割り算を実行する必要はない。**

整式 $P(x)$ を $1$ 次式 $x - a$ で割ったときの **商** を $Q(x)$、**余り** を $R$（定数）とすると、

$$P(x) = (x - a) Q(x) + R$$

——この等式の右辺で $x = a$ を代入すると、$(a - a) Q(a) = 0$ なので $Q$ の部分が **消え**、

$$P(a) = R$$

つまり **余り $R$ は、$P(x)$ に $x = a$ を代入した値そのもの**。これが [剰余の定理]。

**なぜ嬉しいか**：$P(x)$ の次数が大きいと、実際に割り算を実行するのはとても面倒（$10$ 次なら手計算で泣くレベル）。でも剰余の定理を使えば、**$x = a$ を $1$ 度代入するだけで余りが出る**——「割り算」という重い操作が「$1$ 点での代入」という軽い操作に置き換わる。

**例**：$P(x) = x^3 - 2 x + 5$ を $x - 1$ で割った余り → $P(1) = 1 - 2 + 5 = 4$（Step 1）。$P(x) = 3 x^3 - 2 x^2 + x - 7$ を $x - 2$ で割った余り → $P(2) = 11$（Step 2）。

────────

**特に「余りが $0$」の場合：因数定理**

剰余の定理で **$R = P(a) = 0$** になる場合は、特別な意味を持つ：

$$P(x) = (x - a) Q(x) + 0 = (x - a) Q(x)$$

——つまり **$P(x)$ は $x - a$ で割り切れる**、言い換えると **$x - a$ は $P(x)$ の因数**。さらに $P(a) = 0$ は、**$x = a$ が方程式 $P(x) = 0$ の解** という意味でもある。

| 同じ事柄の $3$ 通りの言い方 |
|---|
| $P(a) = 0$（$1$ 点での値が $0$） |
| $x - a$ が $P(x)$ の **因数**（割り切れる） |
| $x = a$ が $P(x) = 0$ の **解** |

——これらが $3$ つとも **同じ事柄** であることを保証するのが [因数定理]。剰余の定理の特殊化で、**$1$ 点での値（代入）が、整式の大域構造（因数分解・解）を見抜く** という重要な翻訳。

**例**：$P(x) = x^3 + 2 x^2 - 5 x - 6$ → $P(2) = 0$ なので $x - 2$ は因数（Step 4）。実際 $(x - 2)$ で割り算すると $P(x) = (x - 2)(x^2 + 4 x + 3) = (x - 2)(x + 1)(x + 3)$、解は $2, -1, -3$。**$1$ 点で値が $0$ になることを発見できれば、そこから高次方程式の因数分解と解探索が一気に進む**——これが因数定理の威力。

────────

**$1$ 次式 $a x + b$ で割る場合：ゼロ点を代入**

剰余の定理は $x - a$ という「モニックな」（$x$ の係数 $= 1$）$1$ 次式だけでなく、**一般の $1$ 次式 $a x + b$ で割る場合** にも自然に拡張できる。

$$P(x) = (a x + b) Q(x) + R$$

——$a x + b = 0$ となる $x$、つまり $x = -b / a$（**$1$ 次式のゼロ点**）を代入すれば、

$$P\\!\\left(-\\dfrac{b}{a}\\right) = R$$

**例**：$P(x) = 2 x^3 + x^2 - x + 1$ を $2 x - 1$ で割った余り → $2 x - 1 = 0$ から $x = 1/2$、$P(1/2) = 1$（Step 6）。**「割る式のゼロ点を代入する」と一般化** すれば、$x - a$ も $a x + b$ も統一的に扱える。

────────

**両向きに使える：余り → 係数の逆算**

剰余の定理は **両向きに使える** 翻訳道具：

- **整式 → 余り**（Step 1〜6・9）：$P(x)$ と $a$ が与えられ、余り $R = P(a)$ を計算
- **余り → 係数**（Step 7・8・10）：余りが与えられ、$P(x)$ の未知係数を逆算

逆向きはこういう状況で効く——$P(x)$ に未知の係数 $a, b$ が含まれていて、「$x - p$ で割った余り」「$x - q$ で割った余り」が分かっているとき、$P(p) = ?$、$P(q) = ?$ という条件式が立つ。これらを $a, b$ についての連立方程式と見て解けば、係数が決まる。

**例**（Step 8）：$P(x) = x^3 + a x^2 + b x + 6$ が $x - 1$ と $x + 2$ で **割り切れる**（余り $= 0$）とき、$P(1) = a + b + 7 = 0$、$P(-2) = 4 a - 2 b - 2 = 0$。連立して $a = -2, b = -5$。**割り切れる条件は因数定理の言い換え——「$1$ 点で値が $0$」を $2$ 点同時に要求している**。

────────

**除数の次数を上げる：余りが多項式に**

割り算では **「余りの次数は除数の次数より小さい」** が原則。これまでは除数が $1$ 次だから余りは定数だったが、除数が $2$ 次になると **余りは $1$ 次式 $p x + q$** になる。

$$P(x) = (x - a)(x - b) Q(x) + (p x + q)$$

——両辺で $x = a$ と $x = b$ を **両方** 代入すると、$(x - a)(x - b) Q(x)$ は $0$ になるから、

$$P(a) = p a + q, \\quad P(b) = p b + q$$

これは $p, q$ についての $2$ 本の連立方程式。$a$ と $b$ が異なるなら、剰余の定理を **除数のゼロ点ごとに $1$ 回ずつ** 使えばよい（$a = b$ のときは同じ式が $2$ 本並ぶので、これだけでは $p, q$ が決まらない）。

**例**（Step 9）：$P(x) = x^3 + 2 x^2 + 3 x + 4$ を $(x - 1)(x + 2)$ で割った余りは？ $P(1) = 10 = p + q$、$P(-2) = -2 = -2 p + q$、連立して $p = 4, q = 6$、余りは $4 x + 6$。**「$1$ 点の代入」を「異なる $n$ 点の代入」に増やせば、より高次の除数にも翻訳が拡張できる**。

**逆向きの composite**（Step 10）：除数が $(x - 1)(x + 1)$、余りが $2 x + 3$ と分かっているとき、$P(1) = 5$、$P(-1) = 1$ という条件で未知係数を連立——「余り → 係数」の逆向きが、除数 $2$ 次の場合にも同じ枠組みで効く。**「割り算 ⟺ $n$ 点での代入」という翻訳が、両向き・複数点で完成する瞬間**。

────────

**もっと深く** — Lagrange 補間・代数閉体・局所⇄大域

**Lagrange 補間との関係**：剰余の定理を逆向きに使うと、「$n$ 個の点での値が分かっている整式」を **一意に再構成** できる（次数 $\\leq n - 1$ の整式）。$P(x_1) = y_1, \\dots, P(x_n) = y_n$ から $P(x)$ を組み立てる **Lagrange 補間公式** は、剰余の定理を $n$ 点に拡張した姿。整式の世界では「$n$ 点の値 = $n - 1$ 次の整式」が等価。これは数値解析・データフィッティング・暗号（秘密分散）・誤り訂正符号（Reed-Solomon）の土台。

**代数閉体・代数学の基本定理との関係**：因数定理を繰り返し使うと、$n$ 次の整式は **$n$ 個の因子 $(x - \\alpha_i)$ に分解** できる（重根を含めて）——ただし係数の範囲を **複素数** まで広げる必要がある（**代数学の基本定理**）。実数係数の範囲では $x^2 + 1$ は因数分解できないが、複素数の中では $(x - i)(x + i)$ と分解できる。**因数定理 + 代数閉体（複素数）の組合せ** が、$n$ 次方程式の解の存在と因数分解の完備性を保証する。これが [解と係数の関係] の基盤でもある。

**$p$-進評価・局所⇄大域**：「$1$ 点での値で大域構造を見抜く」という剰余の定理の発想は、より高度な代数では **局所環・$p$-進評価** に発展する——「ある場所での挙動」を見て「全体での性質」を判定する手法は数論の根幹。$\\mathbb{Z}/p\\mathbb{Z}$ 上の多項式環でも同じ剰余の定理が成り立ち、これが整数論・暗号理論の基礎の $1$ つ。

**ホーナー法**：実際に $P(a)$ を計算するとき、$x^n + a_{n-1} x^{n-1} + \\cdots + a_0$ をそのまま代入すると重い。$( \\cdots ((a_n x + a_{n-1}) x + a_{n-2}) x + \\cdots ) x + a_0$ と入れ子で書き直すと、$n$ 回の乗算で済む——これが **ホーナー法**。剰余の定理と組み合わせて、高次方程式の解候補（有理解定理で候補を絞り、ホーナー法で代入チェック）を一気に検証する古典的アルゴリズム。

**応用の広がり**：

- **整数係数高次方程式の解探索**：有理解定理で候補を絞り、剰余の定理（因数定理）で値を試して因数を見つける
- **多項式の補間・近似**：少数のサンプル点から関数を再構成
- **誤り訂正符号**：Reed-Solomon 符号は多項式の補間と剰余演算の構造
- **暗号**：Shamir の秘密分散・楕円曲線暗号
- **代数幾何**：「点での値が $0$ ⟺ 多様体に含まれる」という発想は剰余の定理の幾何化

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $2$ 章「複素数と方程式」§ $5$「剰余の定理・因数定理」の節構成（剰余の定理 → 因数定理 → 余りからの逆算 → 高次除数）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「割り算をせずに、整式の「余り」や「因数」を見抜くには？」——その答えが、

**整式の余りは、ある $1$ 点での代入値 $P(a)$ そのもの——割り算を実行する必要はない。さらに「余り $= 0$」なら因数で、「$n$ 点での代入値」から $n$ 次未満の整式が再構成できる。**

これは **多項式の大域的構造（割り算・因数分解・解）が、$1$ 点（あるいは数点）での代入値に化ける** という、整式の世界の基本的な翻訳定理。剰余の定理は両向きに使え（余り → 係数の逆算）、$n$ 次の除数や高次の補間にも自然に拡張される。Lagrange 補間・代数学の基本定理・$p$-進評価・誤り訂正符号——「点での値で大域を見抜く」という $1$ つの発想が、現代数学・情報理論の広い場面に通底する深い射程の入口です。`,
};

/* ===== LO1: 軌跡 ===== */
export const ADV_LOCUS_SERIES: LearnerSeries = {
  id: "adv_locus_01",
  showComparedFigure: true,
  title: "軌跡",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 距離条件を式に翻訳すれば、点 $P$ の軌跡は円・直線・放物線になる。「ある条件を満たしながら動く点が描く図形」を $10$ 問で身につける。",
  patternId: "LO1",
  unit: "advanced",
  revelationLabel:
    "距離条件を $x, y$ の式に書き、両辺を $2$ 乗して整理すれば、軌跡の方程式（円・直線・放物線）が現れる",
  drivingQuestion:
    "動く点が描く図形を、距離の条件から「式」で見抜くには？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "点 $P(x, y)$ が「原点 $O$ からの距離が $3$」という条件を満たしながら動く。$P$ の軌跡は $x^2 + y^2 = N$。$N$ はいくつでしょう？",
      answer: 9,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "条件「$OP = 3$」を、$x$ と $y$ の式に書くとどうなる？",
        },
        {
          layer: 2,
          text:
            "$OP$（原点からの距離）はルートで書ける。書いた式の **両辺はどちらも $0$ 以上** だから、何をするときれいになる？",
        },
        {
          layer: 3,
          text:
            "図の赤い線 $OP$ は、横 $x$、縦 $y$ の直角三角形の斜辺だから、$OP = \\sqrt{x^2 + y^2} = 3$。両辺を $2$ 乗すると $x^2 + y^2 = 9$。$P$ が円のどこにいても、斜辺はいつも $3$。**両辺が非負なので $2$ 乗は同値変形** ——これが [軌跡] の式を出すレシピ。$N = 9$。",
          figure: "<<HGH_adv_locus_01_1>>",
        },
      ],
      formulaPreview: "OP = 3 → √(x²+y²) = 3 → x² + y² = 9",
      figureMarker: "<<LOCUS_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "点 $P(x, y)$ が原点 $O$ から距離 $5$ の条件で動く。軌跡 $x^2 + y^2 = N$ の $N$ は？",
      answer: 25,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        { layer: 1, text: "**前題と比べてみよう**。何が同じで、何が違う？" },
        {
          layer: 2,
          text:
            "中心（原点）も式の形（$\\sqrt{x^2 + y^2}$）も同じ。**変わったのは距離だけ**。$2$ 乗するとどうなる？",
        },
        {
          layer: 3,
          text:
            "図の点線が前題の円（$OP = 3$、右辺 $= 3^2 = 9$）。直角三角形の形はそのままで、赤い斜辺だけが $5$ になった。変わるのは右辺の $2$ 乗だけ：$5^2 = 25$。$N = 25$。",
          figure: "<<HGH_adv_locus_01_2>>",
        },
      ],
      formulaPreview: "OP = 5 → x² + y² = 25",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "点 $P(x, y)$ が「定点 $A(1, 3)$ からの距離が $4$」の条件で動く。軌跡は $(x - 1)^2 + (y - 3)^2 = N$。$N$ は？",
      answer: 16,
      unit: "",
      unknownLabel: "右辺 N",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        { layer: 1, text: "**前題と比べてみよう**。中心の位置と距離が変わった。距離の式はどう変わる？" },
        {
          layer: 2,
          text:
            "原点 $(0, 0)$ から → 点 $(1, 3)$ から。$\\sqrt{}$ の中身の **引き算** に注目すると？",
        },
        {
          layer: 3,
          text:
            "前題は $\\sqrt{x^2 + y^2}$（中心が原点）。今は中心が $A(1, 3)$ なので、図の直角三角形の横は $x - 1$、縦は $y - 3$、赤い斜辺が $AP = \\sqrt{(x - 1)^2 + (y - 3)^2}$。距離 $= 4$ なので両辺 $2$ 乗して $(x-1)^2 + (y-3)^2 = 16$。$N = 16$。",
          figure: "<<HGH_adv_locus_01_3>>",
        },
      ],
      formulaPreview: "AP = 4 → (x−1)² + (y−3)² = 16",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "点 $P$ が「原点 $O$ と点 $A(3, 0)$ からの距離の比が $OP : AP = 2 : 1$」の条件で動く。**距離の比が一定（$1 : 1$ 以外）の点の軌跡は円**（アポロニウスの円）になる。軌跡は中心 $(N, 0)$、半径 $2$ の円。$N$ はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "中心の x 座標",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**Step 3 までは「距離 = 定数」だった。今度は「距離の比 = 一定」**。条件「$OP : AP = 2 : 1$」を **等式** にしてみよう。",
        },
        {
          layer: 2,
          text:
            "前題と変わったのは、決まっているのが距離の値ではなく、$2$ つの距離の関係になったこと。$OP$ と $AP$ は、どちらが長くて、もう一方の何倍？",
        },
        {
          layer: 3,
          text:
            "図の円の上の点 $P$ は、どこでも $OP : AP = 2 : 1$。$x$ 軸の上では赤い点 $(2, 0)$（距離 $2$ と $1$）と $(6, 0)$（距離 $6$ と $3$）がそうで、そのまん中 $(4, 0)$ が円の中心、半径は $2$。式でも同じになる。比を等式に直すと $OP = 2 AP$、つまり $\\sqrt{x^2 + y^2} = 2 \\sqrt{(x-3)^2 + y^2}$ を $2$ 乗して $x^2 + y^2 = 4((x-3)^2 + y^2)$。展開すると $x^2 + y^2 = 4x^2 - 24x + 36 + 4y^2$、整理して $x^2 - 8x + y^2 + 12 = 0$、平方完成すると $(x - 4)^2 + y^2 = 4$。**距離条件 → $2$ 乗 → 展開 → 平方完成、はこれまでと同じレシピ**。$N = 4$。",
          figure: "<<HGH_adv_locus_01_4>>",
        },
      ],
      formulaPreview: "(x−4)² + y² = 4 → 中心 (4, 0)、半径 2",
      figureMarker: "<<LOCUS_STEP4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "点 $P$ が「原点 $O$ と点 $A(0, 8)$ からの距離の比が $OP : AP = k : 1$」（$k$ は正の数）の条件で動いたところ、軌跡は **中心 $(0, 9)$、半径 $3$ の円** になった。もとの条件の $k$ はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "比の値 k",
      variationFromPrevious: "inverse",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。前題で与えられていたものと、求めたものは何だった？ 今はどちらが先に分かっている？",
        },
        {
          layer: 2,
          text:
            "定点 $A$ の位置も変わったが、大きな違いは **向き**——条件から円へ、ではなく、円から条件へ。円の上の点はどれも同じ条件を満たしている。中心と半径が分かっているなら、**いちばん見やすい位置にある点**はどこにありそう？",
        },
        {
          layer: 3,
          text:
            "前題は「比 → 円」の向きだった。今度は逆向き。中心 $(0, 9)$、半径 $3$ の円は $y$ 軸と $(0, 6)$、$(0, 12)$ で交わる。この $2$ 点は軌跡上の点だから、もとの条件を満たしているはず。図の赤い $2$ 本が $(0, 6)$ で測った長さで、$OP = 6$、$AP = |8 - 6| = 2$ なので $OP : AP = 3 : 1$。青い $2$ 本が $(0, 12)$ で測った長さで、$OP = 12$、$AP = 4$、やはり $3 : 1$（**どの点で測っても同じ**なのがアポロニウスの円）。式でも確かめられる：$\\sqrt{x^2 + y^2} = k \\sqrt{x^2 + (y - 8)^2}$ を $2$ 乗して整理すると中心の $y$ 座標は $\\dfrac{8 k^2}{k^2 - 1}$。これが $9$ に等しいから $8k^2 = 9k^2 - 9$、$k^2 = 9$、$k > 0$ より $k = 3$。",
          figure: "<<HGH_adv_locus_01_5>>",
        },
      ],
      formulaPreview: "軌跡上の点 (0, 6) で OP : AP = 6 : 2 → k = 3（8k²/(k²−1) = 9 でも同じ）",
      figureMarker: "<<HGS_adv_locus_01_5>>",
      figureFolded: true,
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "点 $P$ が「$2$ 点 $A(0, 0)$ と $B(6, 0)$ から **等距離**」の条件で動く。**$2$ 点から等距離の軌跡は直線（[垂直二等分線]）**。軌跡の方程式は $x = N$。$N$ はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "x = ?",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**Step 4–5 は「$2$ つの距離の比が一定」の話だった。今は「等距離」。比べてみよう——比が $1 : 1$ になると、何が起きる？**",
        },
        {
          layer: 2,
          text:
            "$AP = BP$ を $2$ 乗すると **$2$ 乗の項が左右で同じ** になる。何が残って何が消える？",
        },
        {
          layer: 3,
          text:
            "図の赤い直線の上なら、どの点 $P$ でも $AP = BP$。この直線は $AB$ のまん中 $(3, 0)$ を通り、$AB$ に垂直。式で確かめると、$\\sqrt{x^2 + y^2} = \\sqrt{(x - 6)^2 + y^2}$ を $2$ 乗して $x^2 + y^2 = (x-6)^2 + y^2$。展開すると $x^2$ と $y^2$ が両辺で消えて、$0 = -12x + 36$ という **$1$ 次式**（直線）が残り、$x = 3$。比 $= 1$ の極限では円が「無限に大きくなって直線に化ける」。$N = 3$。",
          figure: "<<HGH_adv_locus_01_6>>",
        },
      ],
      formulaPreview: "AP = BP → x = 3（線分 AB の垂直二等分線）",
      figureMarker: "<<LOCUS_STEP6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "点 $P$ が「$2$ 点 $A(0, 0)$ と $B(6, 0)$ から等距離」で動くが、**さらに「$A$ からの距離が $5$」という条件も満たす**とする。このとき $P$ は $2$ 個の点に絞られる。そのうち $y$ 座標が正である方の、$y$ 座標はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "P の y 座標",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。$2$ 点も、等距離という条件も、そのまま。違うのは、条件がもう $1$ つ乗っていること。前題で出た図形は、そのぶんどうなる？",
        },
        {
          layer: 2,
          text:
            "変わったのは **条件が $1$ つ増えた** ことだけ。前題の答えの図形の上には点が無限にあるが、増えた条件はその中からどれを選ばせる？ 増えた条件だけを取り出すと、それは Step 1 で出会ったのと同じ仲間の条件。",
        },
        {
          layer: 3,
          text:
            "前題の条件だけなら軌跡は直線 $x = 3$（前題の答え $3$）。増えた条件 $AP = 5$ は、$A$ を中心とする半径 $5$ の円。図のように、両方を満たす点は直線と円の交点の $2$ 個だけ。その点を $(3, y)$ と書くと、直角三角形の横が $3$、斜辺が $5$ だから $\\sqrt{3^2 + y^2} = 5$、$2$ 乗して $9 + y^2 = 25$、$y^2 = 16$、$y = \\pm 4$。$y$ 座標が正の方は、図の赤い高さで $y = 4$。**条件を $1$ つ足すと、軌跡は「直線（無限個の点）」から「$2$ 個の点」に絞られ、符号の指定でついに $1$ 点になる**。$y = 4$。",
          figure: "<<HGH_adv_locus_01_7>>",
        },
      ],
      formulaPreview: "x = 3 かつ AP = 5 → 9 + y² = 25 → y = ±4 → y > 0 で y = 4",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "点 $P$ が「$x$ 軸との距離と、定点 $A(0, 4)$ からの距離が等しい」条件で動く。**直線と定点から等距離の軌跡は放物線**。軌跡 $y = \\dfrac{x^2}{8} + N$ の $N$ はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "頂点の y 座標",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 6–7 は「$2$ 点から等距離」だった。今度は「直線（$x$ 軸）と $1$ 点から等距離」**。距離の式の片方の形が変わる。",
        },
        {
          layer: 2,
          text:
            "$x$ 軸との距離は $\\sqrt{}$ ではなく **$|y|$**。点との距離は今までと同じ $\\sqrt{}$。形が違う $2$ つを等式にして $2$ 乗すると？",
        },
        {
          layer: 3,
          text:
            "図の青い $2$ 本 $PA$ と「$x$ 軸との距離」が等しいから、$|y| = \\sqrt{x^2 + (y-4)^2}$。$2$ 乗すると $y^2 = x^2 + y^2 - 8y + 16$。**$y^2$ が両辺で消えて $x^2$ だけが残る** → $8y = x^2 + 16$ → $y = x^2/8 + 2$。$N$ は放物線の頂点の高さで、図の赤い線のとおり、$A$ と $x$ 軸のまん中の $2$。Step 6–7 では $1$ 次式が残ったが、今は **$2$ 乗の項 $x^2$ が片側だけに残るから放物線**。$N = 2$。",
          figure: "<<HGH_adv_locus_01_8>>",
        },
      ],
      formulaPreview: "y = x²/8 + 2（準線 = x 軸、焦点 = A(0, 4)）",
      figureMarker: "<<HGS_adv_locus_01_8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "点 $P$ が「$x$ 軸との距離と、定点 $A(0, 10)$ からの距離が等しい」条件で動く。軌跡 $y = \\dfrac{x^2}{20} + N$ の $N$ はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "頂点の y 座標",
      variationFromPrevious: "same",
      compareWithStepId: "step8",
      hints: [
        { layer: 1, text: "**前題と比べてみよう**。焦点 $A$ が $(0, 4)$ から $(0, 10)$ に上がった。何が変わる？" },
        {
          layer: 2,
          text:
            "変わったのは、定点 $A$ の高さ。前題の放物線の頂点は、$A$ と $x$ 軸の間の、どのあたりにあった？",
        },
        {
          layer: 3,
          text:
            "$|y| = \\sqrt{x^2 + (y - 10)^2}$ を $2$ 乗して整理：$0 = x^2 - 20 y + 100$ → $y = x^2/20 + 5$。前題 $A(0, 4)$ では頂点 $y = 2$（焦点と準線の中間）。今 $A(0, 10)$ なので、図の赤い線のとおり頂点は $y = 5$（やはり焦点と準線の中間）。**頂点は焦点と準線の中点** という幾何が見える。$N = 5$。",
          figure: "<<HGH_adv_locus_01_9>>",
        },
      ],
      formulaPreview: "y = x²/20 + 5",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "円 $x^2 + y^2 = 4$ 上を点 $Q$ が動く。定点 $A(14, 0)$ と点 $Q$ を結ぶ線分の **中点** $M$ の軌跡は中心 $(N, 0)$、半径 $1$ の円。$N$ はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "中点の軌跡の中心 x",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**これまでは「動く点 $P$ の距離条件」だった。今は「動く点 $Q$ が円上にあり、固定点 $A$ との中点 $M$ の経路」**。$Q$ を $1$ つの変数で書けないか？",
        },
        {
          layer: 2,
          text:
            "前題まで、距離の条件は $P$ 自身に付いていた。今回、条件が付いているのは $Q$ のほうで、$M$ は $Q$ についていく。$Q$ の場所が $1$ つ決まると、$M$ はどこに決まる？",
        },
        {
          layer: 3,
          text:
            "円の上の点は、角度 $\\theta$ を使って $Q = (2\\cos\\theta, 2\\sin\\theta)$ と書ける。$A(14, 0)$ との中点は $M = ((14 + 2\\cos\\theta)/2, \\sin\\theta) = (7 + \\cos\\theta, \\sin\\theta)$。$M = (X, Y)$ とおくと $X - 7 = \\cos\\theta$、$Y = \\sin\\theta$。$\\cos^2 + \\sin^2 = 1$ から $(X - 7)^2 + Y^2 = 1$。これが図の赤い円で、中心 $(7, 0)$ は $O$ と $A$ のまん中、半径 $1$ は $OQ = 2$ の半分。**$\\theta$ を経由しても、最後は同じ「距離 = 一定」の円の式**。$N = 7$。",
          figure: "<<HGH_adv_locus_01_10>>",
        },
      ],
      formulaPreview: "(X − 7)² + Y² = 1 → 中心 (7, 0)、半径 1",
      figureMarker: "<<HGS_adv_locus_01_10>>",
      figureFolded: true,
    },
  ],
  derivation: `**中心の問い** ｜ 動く点が描く図形を、距離の条件から「式」で見抜くには？

────────

**距離条件を $x, y$ の式に翻訳すれば、軌跡の方程式が現れる。**

「**軌跡**」とは、ある条件を満たしながら点が動くとき、その点が描く図形のこと。

たとえば点 $P$ が「原点 $O$ から距離が $1$ である」という条件を満たしながら動くと、$P$ の軌跡は **$O$ を中心とする半径 $1$ の円**。これは直観的に見えますが、**式で求める** とこうなる：

$$OP = 1 \\quad \\Longleftrightarrow \\quad \\sqrt{x^2 + y^2} = 1 \\quad \\Longleftrightarrow \\quad x^2 + y^2 = 1$$

両辺を $2$ 乗するだけで、軌跡の方程式が得られる——「**$P$ の満たすべき条件を $x, y$ の式に書き、それを変形する**」のが軌跡を求める基本手順。

**もう少しトリッキーな例**：原点 $O$ と点 $A(3, 0)$ からの距離の比が $OP : AP = 2 : 1$ である点 $P$ の軌跡は？

条件を式にする：

$$OP = 2 AP \\quad \\Longleftrightarrow \\quad \\sqrt{x^2 + y^2} = 2 \\sqrt{(x - 3)^2 + y^2}$$

両辺を $2$ 乗：

$$x^2 + y^2 = 4 ((x - 3)^2 + y^2)$$

展開して整理（[平方完成] も使う）：

$$3 x^2 - 24 x + 36 + 3 y^2 = 0 \\quad \\Longrightarrow \\quad (x - 4)^2 + y^2 = 4$$

——**中心 $(4, 0)$、半径 $2$ の円**。これが **アポロニウスの円**。距離の比が一定（$1 : 1$ 以外）の点の軌跡は、思いがけず円になっている。

**条件から軌跡へ、変形のレシピ**：

| 条件 | 式 | 軌跡の形 |
|---|---|---|
| 定点 $A$ から距離一定 | $\\sqrt{(x - a)^2 + (y - b)^2} = r$ | 中心 $A$、半径 $r$ の **円** |
| $2$ 定点 $A, B$ から距離の比一定（$\\ne 1 : 1$） | $\\sqrt{\\dots} = k \\sqrt{\\dots}$ | **アポロニウスの円** |
| $2$ 定点 $A, B$ から **等距離**（$1 : 1$） | $\\sqrt{\\dots} = \\sqrt{\\dots}$ | $AB$ の **[垂直二等分線]**（直線） |
| 定点 $F$ と定直線 $\\ell$ から **等距離** | $\\sqrt{\\dots} = \\text{ 距離 }(\\text{ 点, 直線 })$ | **放物線**（焦点 $F$、準線 $\\ell$） |

距離条件が「$1 : 1$（等距離）」のときに直線に **退化** し、「定点と定直線の等距離」のときに放物線になる——同じ「距離の方程式」のレシピから、円・直線・放物線が場合分けで現れる景色。

────────

**もっと深く** — 「両辺を $2$ 乗する」変形の同値性、アポロニウスとケプラー

**「両辺を $2$ 乗する」は同値変形か？**：一般には $A = B$ と $A^2 = B^2$ は **同値ではない**（例：$1^2 = (-1)^2$ だが、$1 \\ne -1$）。

しかし軌跡の問題で扱う $A, B$ は **距離**（または距離を表す式）で、**つねに非負**：$A \\geq 0, B \\geq 0$。このとき $A^2 = B^2 \\iff A = B$ が成り立つ——つまり **両辺を $2$ 乗する変形は必ず同値**。距離 $0$ 以上という保証つきだから、軌跡の方程式に安心してルートを外せる。

**アポロニウスの円の歴史**：「$2$ 点からの距離の比が一定の点の軌跡 → 円」は、古代ギリシャの数学者 **アポロニウス**（紀元前 $200$ 年頃）が幾何的に証明していた性質。彼は「式」を一切使わず、図形の性質だけで証明したそうです。私たちが今「$\\sqrt{(x-a)^2 + (y-b)^2} = k \\sqrt{\\dots}$」と書いて両辺を $2$ 乗する手法は、**$17$ 世紀のデカルト** が「座標系」を発明して初めて可能になった。約 $1800$ 年の時を経て、図形が「式」で扱えるようになった——その威力を体感する単元。

**放物線の幾何的定義**：「焦点 $F$ と準線 $\\ell$ から等距離の点の軌跡 = 放物線」は、ケプラーやガリレオが扱った形と一致します。物体を斜め上に投げると（重力下では）軌道が放物線になる——その「焦点と準線」の幾何が、力学にもつながっている。

**$3$ 次元への拡張**：軌跡の発想は $3$ 次元でも生きる。「定点から距離一定」→ **球**。「定直線から距離一定」→ **円柱**。「$2$ 定点から距離の和が一定」→ **楕円**（$2$ 次元の場合）、**回転楕円体**（$3$ 次元）。距離条件から、$2$ 次曲面の仲間がいくつも出てくる。

**軌跡から「抜ける点」がある**：「軌跡を求める」とは、条件を満たす点を **すべて、それだけ** 集めること。だから式を出したあとに「その式を満たす点は、本当に全部が条件を満たすか」を確かめる一手が要る。たとえば「$2$ 点 $A, B$ から等距離で、しかも $3$ 点 $A, B, P$ が三角形をつくる」という条件なら、軌跡は [垂直二等分線] から **線分 $AB$ の中点 $1$ つを除いた図形**（中点では三角形がつぶれてしまう）。アポロニウスの円でも、比 $OP : AP$ と書いた時点で $AP \\neq 0$ を暗に仮定しているから、点 $A$ 自身は最初から候補の外にいる。**式は「$1$ 点だけ抜けている」ことを自分では教えてくれない**——$x, y$ の式に翻訳したときに落ちてしまった条件を、最後にもう一度拾い直す。ここが軌跡でいちばん間違えやすい場所。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $3$ 章「図形と方程式」§ $4$「軌跡」の節構成（距離条件 → アポロニウスの円 → 垂直二等分線 → 放物線）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「動く点が描く図形を、距離の条件から「式」で見抜くには？」——その答えが、

**距離を $x, y$ の式に翻訳し、両辺を $2$ 乗して整理すれば、軌跡の方程式が現れる。**

「距離一定」なら **円**、「距離の比一定（$1 : 1$ 以外）」なら **アポロニウスの円**、「$2$ 点から等距離」なら **垂直二等分線**、「定点と定直線から等距離」なら **放物線**——条件によって図形は変わるが、**式から見抜く手順は同じ**。これがデカルトの座標系がもたらした「**図形を式で扱う**」哲学の真骨頂。`,
};

/* ===== PA1: 媒介変数表示 ===== */
export const ADV_PARAMETRIC_SERIES: LearnerSeries = {
  id: "adv_parametric_01",
  showComparedFigure: true,
  title: "媒介変数表示",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — $y = f(x)$ の枠を超えて、動く点を $x = f(t), y = g(t)$ で記述する。媒介変数を経由した動きの言語を $10$ 問で身につける。",
  patternId: "PA1",
  unit: "advanced",
  revelationLabel:
    "動く点を $x = f(t), y = g(t)$ で記述すれば、$y = f(x)$ では書けない経路も扱える。$t$ を消去すれば軌跡の方程式に戻り、変域を引き継げば軌跡の一部も扱える",
  drivingQuestion:
    "$y = f(x)$ では書けない動きを、もう $1$ つの変数 $t$ を経由して表すには？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "媒介変数 $t$ で動く点 $P$ が $x = t, \\ y = 7 t + 2$ と表される。$t$ を消去して $y = m x + n$ の形にしたとき、**傾き** $m$ はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "傾き m",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "**媒介変数 $t$ を「消す」とは何だろう？** $x = t$ という式から、$t$ を $x$ で表せないか？",
        },
        {
          layer: 2,
          text:
            "$x = t$ なら、$y$ の式の中の $t$ を $x$ に書き換えるとどうなる？",
        },
        {
          layer: 3,
          text:
            "$y = 7 t + 2$ の $t$ を $x$ に置き換えて $y = 7 x + 2$。これが $t$ を消去した直線。$y = m x + n$ の形と比較して $m = 7$。図の赤い階段でも、$t$ が $1$ ふえると右へ $1$、上へ $7$。**[媒介変数表示] は直線にも使える**——ここから始まる。",
          figure: "<<HGH_adv_parametric_01_1>>",
        },
      ],
      formulaPreview: "x = t → y = 7t + 2 → y = 7x + 2 → m = 7",
      figureMarker: "<<PARAMETRIC_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "$x = 2 t - 1, \\ y = 6 t + 5$ から $t$ を消去すると $y = m x + n$。傾き $m$ はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "傾き m",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。$x$ の式が違う。$t$ を $x$ で表す方法は前題と同じ？",
        },
        {
          layer: 2,
          text:
            "前題は $x = t$ で「そのまま」だった。今は $x = 2 t - 1$。$t$ を $x$ で表すにはどうする？",
        },
        {
          layer: 3,
          text:
            "前題は $t = x$ で一発代入だった。今は $x = 2 t - 1$ を $t = \\dfrac{x + 1}{2}$ と書き換えてから $y$ に代入：$y = 6 \\cdot \\dfrac{x + 1}{2} + 5 = 3(x + 1) + 5 = 3x + 8$、$m = 3$。図の赤い階段でも、$t$ が $1$ ふえると右へ $2$、上へ $6$ だから、傾きは $\\dfrac{6}{2} = 3$。$y$ の $t$ の係数 $6$ が、そのまま傾きになるわけではない。**$x$ の式が違うだけで手順は同じ「$t$ を $x$ で表す → $y$ に代入」**。",
          figure: "<<HGH_adv_parametric_01_2>>",
        },
      ],
      formulaPreview: "t = (x + 1)/2 → y = 3(x+1) + 5 = 3x + 8 → m = 3",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$x = t + 4, \\ y = -t + 1$ から $t$ を消去すると $y = m x + n$。**切片** $n$ はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "切片 n",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。今度は $x = t + 4$。$t$ を $x$ で表すと？",
        },
        {
          layer: 2,
          text:
            "$x$ の式のほかに変わったのは $2$ つ。$t$ にマイナスがついたことと、聞かれているのが傾きから切片に移ったこと。$y$ の式の $1$ は、$t$ を消したあとも切片のまま残る？",
        },
        {
          layer: 3,
          text:
            "$t = x - 4$ を $y = -t + 1$ に代入：$y = -(x - 4) + 1 = -x + 5$、$n = 5$。図の赤い階段は、$t$ が $1$ ふえると右へ $1$、下へ $1$ で、傾きは $-1$。**$y$ の式の $1$ は $t = 0$ のときの高さで、切片ではない**——$t = 0$ の点は $(4, 1)$ で、$y$ 軸の上にいない。切片は $x = 0$ のとき、つまり $t = -4$ のときの高さで $-(-4) + 1 = 5$。前題と同じレシピで $t$ を消してから読めば、まちがえない。",
          figure: "<<HGH_adv_parametric_01_3>>",
        },
      ],
      formulaPreview: "t = x − 4 → y = −x + 5 → n = 5",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "媒介変数 $\\theta$ で動く点 $P$ が $x = 2 + 3 \\cos\\theta, \\ y = 1 + 3 \\sin\\theta$ と表される。$\\theta$ を消去すると、軌跡は中心 $(2, 1)$ の円 $(x - 2)^2 + (y - 1)^2 = r^2$。$r^2$ はいくつでしょう？",
      answer: 9,
      unit: "",
      unknownLabel: "r²",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**ここまで $3$ 問は「$t$ が $x$ で表せる」直線だった。今は $\\cos\\theta, \\sin\\theta$ が混じる。** $\\theta$ を消す方法はどう変わる？",
        },
        {
          layer: 2,
          text:
            "$t$ を $x$ で表して代入、は使えない（$\\cos$ から $\\theta$ を取り出すのは大変）。代わりに **$\\cos^2 + \\sin^2 = 1$** という関係が使える——どう使う？",
        },
        {
          layer: 3,
          text:
            "Step 1–3 の「片方の式から $t$ を取り出して代入」が通用しない。図の直角三角形を見ると、横が $x - 2 = 3\\cos\\theta$、縦が $y - 1 = 3\\sin\\theta$、赤い斜辺が $3$。そこで **両辺 $2$ 乗して足す**：$(x - 2)^2 + (y - 1)^2 = 9 \\cos^2\\theta + 9 \\sin^2\\theta = 9$。$r^2 = 9$。**$\\theta$ の消去には三角恒等式を使う**——直線とは違うレシピが要る。",
          figure: "<<HGH_adv_parametric_01_4>>",
        },
      ],
      formulaPreview: "(x − 2)² + (y − 1)² = 9 → r² = 9",
      figureMarker: "<<PARAMETRIC_STEP4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "円 $(x - 5)^2 + (y + 1)^2 = 49$ の上を動く点を、媒介変数 $\\theta$ を使って $x = 5 + a \\cos\\theta, \\ y = -1 + a \\sin\\theta$ と表したい。$a > 0$ のとき、$a$ はいくつでしょう？",
      answer: 7,
      unit: "",
      unknownLabel: "係数 a",
      variationFromPrevious: "inverse",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。前題は媒介変数表示のほうが先に与えられていた。今はどちらが与えられていて、どちらを求める？",
        },
        {
          layer: 2,
          text:
            "円の中心と大きさも変わったが、大きな違いは **問う向き**。前題では媒介変数表示から円の式へ進んだ。その道を逆向きにたどると、$a$ は円のどの量にあたる？",
        },
        {
          layer: 3,
          text:
            "前題は $x = 2 + 3 \\cos\\theta, y = 1 + 3 \\sin\\theta$ から $(x - 2)^2 + (y - 1)^2 = 9$ を作った。そこでは $\\cos\\theta$ の前の $3$ が半径、$(2, 1)$ が中心になっていた。今回はその道を逆にたどる：$(x - 5)^2 + (y + 1)^2 = 49$ は中心 $(5, -1)$、半径 $\\sqrt{49} = 7$ の円。図の赤い半径が $7$ だから、横は $7\\cos\\theta$、縦は $7\\sin\\theta$ で、$x = 5 + 7 \\cos\\theta, y = -1 + 7 \\sin\\theta$、$a = 7$。（$a = -7$ でも同じ円を描ける——同じ $\\theta$ の点が、円の反対側に来るだけ。だから $a > 0$ と断ってある。）**媒介変数表示と円の式の間の道は、両方向に歩ける**。",
          figure: "<<HGH_adv_parametric_01_5>>",
        },
      ],
      formulaPreview: "中心 (5, −1)、半径² = 49 → a = 7",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$t$ を媒介変数とする放物線 $y = x^2 - 2 (t + 3) x + 2 t$ の **頂点** が描く軌跡を求めたい。頂点を $(X, Y)$ とおき $t$ を消去すると、軌跡も放物線になる。その軌跡の放物線の **頂点の $x$ 座標** はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "軌跡の頂点 x",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–5 は「動く点」の媒介変数表示だった。今は「動く放物線の頂点」の軌跡——係数の中に $t$ が住んでいる**。どこから $X, Y$ の媒介変数表示を取り出す？",
        },
        {
          layer: 2,
          text:
            "頂点を取り出すには [平方完成]。$y = x^2 - 2 (t + 3) x + 2t$ を平方完成すると、頂点はどんな式になる？",
        },
        {
          layer: 3,
          text:
            "$y = (x - (t + 3))^2 - (t + 3)^2 + 2t$ から頂点 $(t + 3, -t^2 - 4t - 9)$。図の灰色の放物線が $t$ とともに動くと、頂点は赤い線の上を進む。頂点を $(X, Y)$ とおいて Step 1–3 と同じレシピで $t$ を消す：$X = t + 3$ → $t = X - 3$ を $Y = -(t + 3)^2 + 2t$ に代入 → $Y = -X^2 + 2(X - 3) = -X^2 + 2X - 6 = -(X - 1)^2 - 5$。これが赤い放物線で、その頂点は $(1, -5)$、$x = 1$。$t + 3$ の $3$ は $t = 0$ のときの頂点の場所にすぎず、軌跡のてっぺんとは別の点。**「式の係数の中の $t$」も媒介変数として扱える**——$t$ の出てくる場所が変わっても同じレシピ。",
          figure: "<<HGH_adv_parametric_01_6>>",
        },
      ],
      formulaPreview: "頂点 (t+3, −t²−4t−9) → y = −(x−1)² − 5 → 頂点 (1, −5)",
      figureMarker: "<<PARAMETRIC_STEP6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$t$ を媒介変数とする放物線 $y = x^2 - 2 (t + 3) x + 2 t$ の **頂点** が描く軌跡を考える。$t \\geq 1$ という **変域制限** がついた場合、軌跡の $x$ が動く範囲は $x \\geq N$。$N$ はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "変域の下限 N",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と同じ放物線。今は $t$ に「$t \\geq 1$」という制限がついた**。軌跡の $x$ の範囲はどう変わる？",
        },
        {
          layer: 2,
          text:
            "変わったのは、$t$ に範囲が付いたこと。前題で、動く頂点の $x$ 座標は $t$ とどんな関係だった？ $t$ が範囲の端の値のとき、頂点はどこにいる？",
        },
        {
          layer: 3,
          text:
            "**媒介変数の変域は消去後の変数の変域に引き継がれる**：$t \\geq 1$ ⟺ $X = t + 3 \\geq 4$、つまり $N = 4$。図では、$t = 1$ の頂点 $(4, -14)$ が出発点で、$t$ がふえると赤い線の上を右へ進む。前題は $t$ がすべての実数で軌跡が放物線全体だったが、制限つきだと放物線の **$x \\geq 4$ の部分のみ**（右側の一部）——制限が「軌跡の一部」を切り出す。",
          figure: "<<HGH_adv_parametric_01_7>>",
        },
      ],
      formulaPreview: "t ≥ 1 ⟹ X = t + 3 ≥ 4 → x ≥ 4",
      figureMarker: "<<HGS_adv_parametric_01_7>>",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "直線 $y = 5 x - 2$ 上を動く点 $Q$ と、定点 $A(0, 0)$ を結ぶ線分の **中点** $M$ の軌跡を求めたい。$Q$ を $(s, 5 s - 2)$ と媒介変数 $s$ で書くと、$M$ の軌跡は直線 $y = m x + n$。**切片** $n$ はいくつでしょう？",
      answer: -1,
      unit: "",
      unknownLabel: "中点軌跡の切片 n",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–7 は「動く点 $1$ つ」の軌跡だった。今は「動く点 $Q$ と固定点 $A$ の中点 $M$」——$2$ つの点の関係から軌跡を作る**。中点 $M$ を媒介変数 $s$ でどう書く？",
        },
        {
          layer: 2,
          text:
            "前題までは、動く点の座標がそのまま $t$ の式だった。今回聞かれているのは $Q$ ではなく $M$ の通り道。$Q$ が動くと、$M$ の座標はどう変わる？ もとの直線の切片は、$M$ の通り道でもそのまま？",
        },
        {
          layer: 3,
          text:
            "$A(0, 0)$ と $Q(s, 5 s - 2)$ の中点だから、$M = (s / 2, (5 s - 2) / 2)$。$X = s / 2$ → $s = 2 X$、$Y = (5 \\cdot 2 X - 2) / 2 = 5 X - 1$。軌跡は $y = 5 x - 1$ で、図の赤い直線。もとの直線を $A$ に向かって半分に縮めたものだから、傾きは $5$ のまま変わらず、切片は $-2$ の半分の $n = -1$ になる。**動く点を媒介変数で書く → 中点を $X, Y$ で書く → 消去** ——「動点の合成」も同じレシピ。",
          figure: "<<HGH_adv_parametric_01_8>>",
        },
      ],
      formulaPreview: "M = (s/2, (5s−2)/2) → y = 5x − 1 → n = −1",
      figureMarker: "<<HGS_adv_parametric_01_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "円 $x^2 + y^2 = 9$ 上を動く点 $Q$ と、定点 $A(12, 0)$ を結ぶ線分の **中点** $M$ の軌跡は、中心 $(N, 0)$ の円。$N$ はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "中点軌跡の中心 x",
      variationFromPrevious: "same",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。$Q$ が動く図形が直線から円に変わった。中点の手順はどう？",
        },
        {
          layer: 2,
          text:
            "直線上の $Q$ は $1$ パラメータ $(s, 5s - 2)$ だった。円上の $Q$ は何で書く？ Step 4 を思い出すと？",
        },
        {
          layer: 3,
          text:
            "Step 4 と同じ円の媒介変数表示：$Q = (3 \\cos\\theta, 3 \\sin\\theta)$。$M = ((12 + 3 \\cos\\theta) / 2, 3 \\sin\\theta / 2) = (6 + (3/2) \\cos\\theta, (3/2) \\sin\\theta)$。Step 4 と同じく $\\cos^2 + \\sin^2 = 1$ で消去：$(X - 6)^2 + Y^2 = 9/4$。これが図の赤い円で、中心 $(6, 0)$ は $O$ と $A$ のまん中、半径 $3/2$ は $OQ = 3$ の半分。$N = 6$。**動く図形が直線から円に変わっても、媒介変数表示 + 消去のレシピは不変**。",
          figure: "<<HGH_adv_parametric_01_9>>",
        },
      ],
      formulaPreview: "(X − 6)² + Y² = 9/4 → 中心 (6, 0)、半径 3/2",
      figureMarker: "<<HGS_adv_parametric_01_9>>",
      figureFolded: true,
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "放物線 $y = x^2$ 上を動く点 $P$ と、定点 $A(0, 2)$ を結ぶ線分の **中点** $M$ の軌跡は放物線 $y = 2 x^2 + N$。$N$ はいくつでしょう？",
      answer: 1,
      unit: "",
      unknownLabel: "中点軌跡の頂点 y",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。$Q$（今度は $P$）が動く図形が今度は放物線。$P$ を媒介変数でどう書く？",
        },
        {
          layer: 2,
          text:
            "変わったのは、動く点が乗っている曲線と、定点 $A$ の位置。前題の円では、点の場所を $\\theta$ $1$ つで表した。放物線の上の点は、何を $1$ つ決めれば決まる？",
        },
        {
          layer: 3,
          text:
            "放物線 $y = x^2$ の上の点は、$x$ 座標を $t$ とおけば $P = (t, t^2)$ と書ける（円のような三角関数は要らない）。$A(0, 2)$ との中点は $M = (t / 2, (t^2 + 2) / 2)$。$X = t / 2$ → $t = 2 X$、$Y = (4 X^2 + 2) / 2 = 2 X^2 + 1$。軌跡は図の赤い放物線 $y = 2 x^2 + 1$。頂点 $(0, 1)$ は、$P$ が $O$ に来たときの $A$ と $O$ の中点。$N = 1$。**直線・円・放物線、どんな曲線上の動点でも「媒介変数で書く → 中点を $X, Y$ で書く → 消去」の同じレシピ**——媒介変数表示の汎用性。",
          figure: "<<HGH_adv_parametric_01_10>>",
        },
      ],
      formulaPreview: "Y = (t² + 2)/2 = 2X² + 1 → 頂点 (0, 1)",
      figureMarker: "<<PARAMETRIC_STEP10>>",
    },
  ],
  derivation: `**中心の問い** ｜ $y = f(x)$ では書けない動きを、もう $1$ つの変数 $t$ を経由して表すには？

────────

**動きを「内側から」記述する——媒介変数 $t$ の発想。**

[軌跡] の単元では「距離条件 → $x, y$ の関係式 → 軌跡の方程式」という流れで、動く点の経路を **外側から見た形**（$F(x, y) = 0$ や $y = f(x)$）として捉えました。

しかし、世界には **$y = f(x)$ で書けない動き** がたくさんある：

- **円の上を回る点**：$x^2 + y^2 = r^2$ は陰関数。$y = \\pm \\sqrt{r^2 - x^2}$ と $2$ つに分けないと関数にできない
- **垂直な直線**：$x = 3$ は $y = f(x)$ では書けない（傾きが無限大）
- **ループや自己交差を持つ曲線**：レムニスケート（$\\infty$ 形）、リサジュー曲線など
- **時刻に応じて動く物体**：物理の質点運動は $x(t), y(t)$ で書くのが自然

そこで発想を変えて、**動く点の $x$ と $y$ をそれぞれ、もう $1$ つの変数 $t$（時刻のイメージ）の関数として書く**：

$$x = f(t), \\quad y = g(t)$$

この $t$ を **媒介変数（パラメータ）** という。この書き方を **媒介変数表示** という。

**$y = f(x)$ と $x = f(t), y = g(t)$ の本質的な違い**：
- $y = f(x)$：$x$ を入力すると $y$ が決まる **外側からの形**
- $x = f(t), y = g(t)$：$t$（時刻）を入力すると **点 $(x, y)$ の位置** が決まる **内側からの動き**

**例 $1$ ：直線の媒介変数表示**：

$$x = t + 1, \\quad y = 2 t - 3$$

$t$ を消去すると、$t = x - 1$ なので $y = 2 (x - 1) - 3 = 2 x - 5$。軌跡は直線 $y = 2 x - 5$。

**例 $2$ ：円の媒介変数表示**：

$$x = r \\cos\\theta, \\quad y = r \\sin\\theta$$

$\\theta$ を消去すると、$\\cos^2\\theta + \\sin^2\\theta = 1$ から $x^2 + y^2 = r^2$。原点中心、半径 $r$ の円。**$\\theta$ は「中心から見た角度」という、円という図形の内側の言葉**。

**例 $3$ ：放物線の頂点の軌跡**（パラメータが係数の中に住んでいる例）：

$y = x^2 - 2 (t + 3) x + 2 t$ の頂点は、平方完成すると $(t + 3, -t^2 - 4t - 9)$。$X = t + 3, Y = -t^2 - 4t - 9$ とおいて $t$ を消去すると、軌跡は $y = -(x - 1)^2 - 5$。**放物線が動くと、その頂点もまた放物線を描く**——媒介変数で繋がる図形たち。

**$t$ を消去すれば軌跡の方程式に戻る**：媒介変数表示と軌跡の方程式 $F(x, y) = 0$ は、**同じ図形の表と裏**。

────────

**もっと深く** — 変域の引き継ぎ、$y = f(x)$ で書けない・書きにくい曲線、媒介変数微分

**変域の引き継ぎ**：媒介変数 $t$ に **変域の制限** がある場合、消去後の $x$（または $y$）の変域にも引き継がれる。

例：上の放物線で $t \\geq 1$ なら $X = t + 3 \\geq 4$ なので、軌跡は $y = -(x - 1)^2 - 5$ の **$x \\geq 4$ の部分のみ**（右側の一部）。$t$ の動く範囲が、軌跡の「見える部分」を決める。

**$y = f(x)$ で書けない、または書きにくい曲線の例**：

| 曲線 | 媒介変数表示 | $x, y$ の関係式 |
|---|---|---|
| 円 | $x = r \\cos\\theta, y = r \\sin\\theta$ | $x^2 + y^2 = r^2$ |
| 楕円 | $x = a \\cos\\theta, y = b \\sin\\theta$ | $x^2/a^2 + y^2/b^2 = 1$ |
| 双曲線 | $x = a / \\cos\\theta, y = b \\tan\\theta$ | $x^2/a^2 - y^2/b^2 = 1$ |
| サイクロイド | $x = r(t - \\sin t), y = r(1 - \\cos t)$ | （簡単な陰関数で書けない） |
| リサジュー曲線 | $x = \\sin(\\alpha t), y = \\sin(\\beta t)$ | （複雑な周期パターン） |

特に **サイクロイド**（回転する車輪上の点が描く曲線）は、$y$ は $x$ の関数ではあるものの、ふつうの式の組み合わせでは $y = f(x)$ の形に書き下せない。それが媒介変数表示なら $2$ 行で書ける——「**動きの内側の言葉**」の威力が最大に出る例。

**物理：質点運動の自然な記述**：放物運動 $x = v_0 t \\cos\\theta, \\ y = v_0 t \\sin\\theta - \\frac{1}{2} g t^2$ のように、時刻 $t$ で位置 $(x, y)$ を記述するのは物理の基本。媒介変数表示は **物理の言語そのもの**。

**媒介変数微分（数Ⅲ）**：$x = f(t), y = g(t)$ で表される曲線の接線の傾きは、$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} = \\dfrac{g'(t)}{f'(t)}$ で計算できる。**$t$ を消去せずに、媒介変数のままで微分する** 道具で、円・楕円・サイクロイドの接線を求めるときに必須。

**ベクトル（数B / 数C）への橋渡し**：媒介変数表示 $(x, y) = (f(t), g(t))$ は、**位置ベクトル** $\\vec{p}(t) = f(t) \\vec{i} + g(t) \\vec{j}$ と同じ書き方。物理・$3$ 次元・関数解析へと自然に拡張する基盤。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $3$ 章「図形と方程式」§ $5$「媒介変数表示」の節構成（直接 $x, y$ で書きにくい軌跡を媒介変数で → 消去で軌跡へ → 変域の引き継ぎ → 動点の合成）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「$y = f(x)$ では書けない動きを、もう $1$ つの変数 $t$ を経由して表すには？」——その答えが、

**$x = f(t), y = g(t)$ という媒介変数表示。**

$t$（時刻のイメージ）を入力すると点の位置が決まる **動きの内側の言語**。$t$ を消去すれば軌跡の方程式に戻り、$t$ の変域を引き継げば軌跡の一部だけも表せる。物理の質点運動・微分・ベクトルへと **同じ発想で広がる「動きを式にする」技法** の入り口。`,
};

/* ===== RG1: 領域 ===== */
export const ADV_REGION_SERIES: LearnerSeries = {
  id: "adv_region_01",
  title: "領域",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 等式が描く境界線を、不等号は『どちら側の広がり』へと育てる。直線の上下／左右、円の内外を距離条件として読む技を $10$ 問で身につける。",
  patternId: "RG1",
  unit: "advanced",
  revelationLabel:
    "等式が境界線、不等号は『どちら側』を選ぶ——直線なら上下／左右、円なら距離条件 $OP \\gtrless r$ として内外を読む",
  drivingQuestion:
    "等式が描く境界線を、不等号は『どちら側の広がり』へとどう育てるのか——点の条件を、平面の領域として描くには？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "直線 $y = x + 1$ の **上側** の [領域] $y > x + 1$ を考える。$x = 3$ のとき、この領域に含まれる $y$ は $y > N$ と書ける。境界の値 $N$ はいくつでしょう？",
      answer: 4,
      unit: "",
      unknownLabel: "境界の値 N",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "**点 $(3, y)$ がこの領域に入るには $y$ がどんな値であればよい？** 境界の直線の式 $y = x + 1$ を $x = 3$ で考えるとどうなる？",
        },
        {
          layer: 2,
          text:
            "境界の直線で $x = 3$ を代入すると $y$ がいくつになる？ 領域は『上側』だから、そこから上か下か？",
        },
        {
          layer: 3,
          text:
            "境界の式 $y = x + 1$ に $x = 3$ を入れて $y = 4$——これが境界の値。図の $x = 3$ の縦線は、高さ $4$ で境界をこえる。領域は **上側** だから、領域に含まれるのは赤い部分の $y > 4$、$N = 4$。**等式が境界線、不等号は『どちら側』を選ぶ**——これが領域の入口。",
          figure: "<<HGH_adv_region_01_1>>",
        },
      ],
      formulaPreview: "y = 3 + 1 = 4 → y > 4 → N = 4",
      figureMarker: "<<REGION_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "同じ直線 $y = x + 1$ の上側 $y > x + 1$ で、$x = 5$ のとき $y > N$。$N$ はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "境界の値 N",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。直線も向き（上側）も同じ。違うのは何？",
        },
        {
          layer: 2,
          text:
            "変わったのは、見ている縦の線の場所。$x$ が $3$ から $5$ へ動くと、境界の高さは前題より上がる？ 下がる？",
        },
        {
          layer: 3,
          text:
            "$x = 5$ → 境界 $y = 5 + 1 = 6$。図の縦線が $x = 5$ へ動いて、赤い部分は高さ $6$ から上。$y > 6$、$N = 6$。**Step 1 と同じレシピで $x$ の値が違うだけ**——『境界の式に代入 → 上下を選ぶ』の繰り返し。",
          figure: "<<HGH_adv_region_01_2>>",
        },
      ],
      formulaPreview: "y = 5 + 1 = 6 → N = 6",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "直線 $y = 2 x - 3$ の上側 $y > 2 x - 3$ で、$x = 4$ のとき $y > N$。$N$ はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "境界の値 N",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。今度は直線の式そのものが違う。手順はどう変わる？",
        },
        {
          layer: 2,
          text:
            "直線の傾きと切片、そして $x$ の値が変わった。前題の境界の値は、どの式から出てきた？",
        },
        {
          layer: 3,
          text:
            "$x = 4$ → 境界 $y = 2 \\cdot 4 - 3 = 5$。図の $x = 4$ の縦線は、高さ $5$ で境界をこえて赤い部分に入る。$y > 5$、$N = 5$。**Step 1–3 はすべて『直線の上側』の同じパターン**——傾きや切片が違っても、境界の式に代入する手順は不変。",
          figure: "<<HGH_adv_region_01_3>>",
        },
      ],
      formulaPreview: "y = 2·4 − 3 = 5 → N = 5",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "不等式 $x > 3$ の表す領域を考える。次の $4$ つの点のうち、この領域に**入る点**の番号をすべて、カンマで区切って答えましょう。\n\n① $(2, 7)$\n\n② $(4, -1)$\n\n③ $(3, 5)$\n\n④ $(5, 0)$",
      answer: 2,
      answerDisplay: "2, 4",
      solutionSet: [2, 4],
      inputAffordances: ["multi"],
      unit: "",
      unknownLabel: "領域に入る点の番号ぜんぶ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**前題までは『上下』の領域だった。今度の不等式には $y$ が出てこない**。境界はどんな線になる？ 『上下』のかわりに、領域は何で分かれる？",
        },
        {
          layer: 2,
          text:
            "前題と変わったのは、境界が縦の直線になって、『上』も『下』もなくなったこと。点が領域に入るかどうかを決めるのは、$2$ つの座標のうちどちら？ 境界の線にちょうど乗っている点は、どうなる？",
        },
        {
          layer: 3,
          text:
            "境界の $x = 3$ は $y$ 軸に平行な縦線で、$x > 3$ はその **右側**、$x < 3$ は **左側**。だから見るのは $x$ 座標で、$y$ 座標は関係ない。① $x = 2$ は左側 ✗。② $x = 4$ は右側 ✓（$y$ が負でもよい）。③ $x = 3$ はちょうど境界の上。$>$ に等号は付いていないので入らない ✗。④ $x = 5$ は右側 ✓。答えは②と④。図の高さ $7$ の横線でも、$x = 3$ をこえた赤い部分が領域の中で、①の $(2, 7)$ はその手前にある。**質的変化：上下から左右へ**——直線の向きが変わると、不等号の意味も『上下』から『左右』に変わる。",
          figure: "<<HGH_adv_region_01_4>>",
        },
      ],
      formulaPreview: "x > 3 は縦線 x = 3 の右側 → 入るのは②(4, −1) と④(5, 0)",
      figureMarker: "<<REGION_STEP4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "不等式 $x < -2$ の表す領域を考える。次の $5$ つの点のうち、この領域に**入る点**の番号をすべて、カンマで区切って答えましょう。\n\n① $(-3, 4)$\n\n② $(-2, 0)$\n\n③ $(-1, -5)$\n\n④ $(-6, 1)$\n\n⑤ $(0, -3)$",
      answer: 1,
      answerDisplay: "1, 4",
      solutionSet: [1, 4],
      inputAffordances: ["multi"],
      unit: "",
      unknownLabel: "領域に入る点の番号ぜんぶ",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。縦の直線で左右の領域——向きは反対だが手順は同じ？",
        },
        {
          layer: 2,
          text:
            "前題は右側、今回は左側で、境界は負の数になった。$y$ 座標が $-5$ や $-3$ の点も混じっている——前題で、$y$ の値は答えに関係した？",
        },
        {
          layer: 3,
          text:
            "境界は縦線 $x = -2$ で、領域はその左側。$x$ 座標を見ると、① $-3$ は $-2$ より左 ✓。② $-2$ はちょうど境界の上 ✗。③ $-1$ は右 ✗。④ $-6$ は左 ✓。⑤ $0$ は右 ✗。③と⑤は $y$ 座標なら $-2$ より小さいけれど、$y$ は関係ない。答えは①と④。図の高さ $4$ の横線では、$x < -2$ の赤い部分が領域の中で、①の $(-3, 4)$ はそこに乗っている。**Step 4 と同じ『左右』レシピ**——値と向きが変わっても、縦線・左右の枠組みは同じ。",
          figure: "<<HGH_adv_region_01_5>>",
        },
      ],
      formulaPreview: "x < −2 は縦線 x = −2 の左側 → 入るのは①(−3, 4) と④(−6, 1)",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "連立 $\\begin{cases} y > x + 1 \\\\ y < 5 \\end{cases}$ の領域を考える。$x = 1$ のとき、$y$ の範囲は $N < y < 5$。境界の下限 $N$ はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "境界の下限 N",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1 の領域に『$y < 5$』という条件が追加された**。$y$ の範囲はどう変わる？",
        },
        {
          layer: 2,
          text:
            "Step 1 の条件だけなら、$y$ に上の限りはなかった。$y < 5$ が加わると、$y$ の範囲には端がもう $1$ つできる。もう一方の下の端は、どの式で決まる？",
        },
        {
          layer: 3,
          text:
            "Step 1 と同じく境界 $y = x + 1$ に $x = 1$ を入れて $y = 1 + 1 = 2$、だから $y > 2$。これに $y < 5$ を **連立** すると $2 < y < 5$、$N = 2$。図の $x = 1$ の縦線では、$2$ と $5$ にはさまれた赤い部分だけが領域の中。**条件追加は領域の『共通部分』を切り出す**——連立は『絞り込み』の道具。",
          figure: "<<HGH_adv_region_01_6>>",
        },
      ],
      formulaPreview: "y > 2 かつ y < 5 → 2 < y < 5 → N = 2",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "ある不等式 $y < a x + b$ の表す領域は、**$2$ 点 $(0, 6)$、$(3, 0)$ を通る直線の下側** であった。$a$ はいくつでしょう？",
      answer: -2,
      unit: "",
      unknownLabel: "係数 a",
      variationFromPrevious: "inverse",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう。前題では何が与えられて、何を聞かれていた？ 今回はどうだろう。**",
        },
        {
          layer: 2,
          text:
            "『下側』は、不等号の向き $<$ のほうに対応している。残るのは境界の直線——今回は式ではなく $2$ 点で与えられている。$a$ は、その直線のどんな量？",
        },
        {
          layer: 3,
          text:
            "境界は $2$ 点 $(0, 6)$、$(3, 0)$ を通る直線で、傾きは $\\dfrac{0 - 6}{3 - 0} = -2$、切片は $6$、つまり $y = -2 x + 6$。下側だから $y < -2 x + 6$ で、$a = -2$。図の赤い階段が境界の傾きで、右へ $1$ 進むと下へ $2$。**境界の式は領域の不等式と『同じ直線』**——与える側と読み取る側が入れ替わっても、関係式は同じ。",
          figure: "<<HGH_adv_region_01_7>>",
        },
      ],
      formulaPreview: "傾き (0 − 6)/(3 − 0) = −2 → 下側は y < −2x + 6 → a = −2",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "円 $x^2 + y^2 = 9$ の **外側** の領域 $x^2 + y^2 > 9$ を考える。境界の円周上で $x$ 軸正の側にある点 $(N, 0)$ の $N$ はいくつでしょう？",
      answer: 3,
      unit: "",
      unknownLabel: "境界の値 N",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–7 は『直線』の領域だった。今は『円』が境界——『上下／左右』では区別できない**。円の領域はどう読む？",
        },
        {
          layer: 2,
          text:
            "中心 $O(0, 0)$ から点 $P(x, y)$ までの距離 $OP$ を考えると、$x^2 + y^2$ は $OP^2$。$x^2 + y^2 > 9$ は何を意味する？",
        },
        {
          layer: 3,
          text:
            "$x^2 + y^2 > 9 \\iff OP^2 > 9 \\iff OP > 3$。図の点 $P$ のように、中心からの距離が **半径より大きい** 点の集合——円の **外側** の領域。境界の円周上で $x$ 軸正側の点は、赤い半径の先の $(3, 0)$、$N = 3$。**距離条件として読むと、内外が見える**——円の領域は距離の不等式と表裏一体。",
          figure: "<<HGH_adv_region_01_8>>",
        },
      ],
      formulaPreview: "x² + y² > 9 ⟺ OP > 3 → 外側 → N = 3",
      figureMarker: "<<HGS_adv_region_01_8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "円 $(x - 2)^2 + (y - 1)^2 = 16$ の **外側** の領域 $(x - 2)^2 + (y - 1)^2 > 16$ を考える。中心から $y$ 軸正方向に半径ぶん進んだ境界上の点 $(2, N)$ の $N$ はいくつでしょう？",
      answer: 5,
      unit: "",
      unknownLabel: "境界の値 N",
      variationFromPrevious: "same",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。円の中心が原点からずれ、半径も変わった。距離の考え方は同じ？",
        },
        {
          layer: 2,
          text:
            "中心 $(0, 0) \\to (2, 1)$、半径 $3 \\to 4$。距離 $OP > r$ の枠組みは同じ。境界の点も同じ要領で計算できる。",
        },
        {
          layer: 3,
          text:
            "中心 $(2, 1)$、半径 $\\sqrt{16} = 4$。図の赤い線のように、中心から $y$ 軸正方向に半径ぶん進むと $y = 1 + 4 = 5$。境界の点 $(2, 5)$、$N = 5$。**中心の場所が変わっても、距離条件として読み解く手順は不変**——内外の概念は『中心からの距離 vs 半径』に集約される。",
          figure: "<<HGH_adv_region_01_9>>",
        },
      ],
      formulaPreview: "中心 (2, 1)、r = 4 → 境界 (2, 5) → N = 5",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "連立 $\\begin{cases} x^2 + y^2 < 25 \\\\ y > x - 1 \\end{cases}$ の領域を考える。$x = 3$ のとき、領域に含まれる $y$ の範囲は $N < y < M$。境界の下限 $N$ はいくつでしょう？",
      answer: 2,
      unit: "",
      unknownLabel: "境界の下限 N",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**円の内外と『直線の上側』と『連立』をすべて合わせる**。$x = 3$ のとき、$y$ の上限と下限はそれぞれどこから出る？",
        },
        {
          layer: 2,
          text:
            "Step 6 では、直線 $2$ 本にはさまれた。今回は片方が円。$x = 3$ の縦線の上で、下の端になるのは円と直線のどちら？",
        },
        {
          layer: 3,
          text:
            "図の $x = 3$ の縦線を見る。直線の条件は $y > 3 - 1 = 2$、円の条件は $9 + y^2 < 25$ から $y^2 < 16$、$-4 < y < 4$。連立すると、残るのは赤い部分の $2 < y < 4$。下は直線、上は円で切れて、$N = 2$、$M = 4$。**$3$ つの道具——円の内外（距離）／ 直線の上下／ 連立（共通部分）——を組み合わせれば、複雑な領域も切り出せる**。次の系列「不等式と領域」では、この領域上で最大最小を考える（線形計画法）。",
          figure: "<<HGH_adv_region_01_10>>",
        },
      ],
      formulaPreview: "y > 2 かつ -4 < y < 4 → 2 < y < 4 → N = 2",
      figureMarker: "<<HGS_adv_region_01_10>>",
    },
  ],
  derivation: `**中心の問い** ｜ 等式が描く境界線を、不等号は『どちら側の広がり』へとどう育てるのか——点の条件を、平面の領域として描くには？

────────

**等式は境界線、不等号は『どちら側の広がり』——領域の発想。**

直線の方程式の単元では「$y = x + 1$ は傾き $1$、切片 $1$ の直線」のように、等式が平面上の **線** を表しました。[円] の単元では「$x^2 + y^2 = 9$ は原点中心、半径 $3$ の円」と、等式が **曲線** を描きました。

しかし、**等号を不等号に書き換える** とどうなるでしょうか？

$y > x + 1$ は、直線 $y = x + 1$ の **上側** にある点 $(x, y)$ の集合。これは線ではなく、平面の **広がり（領域）** です。等式が描いた境界線が、不等号によって「どちら側の半平面」へと育つ——これが領域の発想の核です。

**$3$ つの典型ケース**：

| 境界 | 不等式 | 領域 |
|---|---|---|
| 直線 $y = f(x)$（傾きあり） | $y > f(x)$ / $y < f(x)$ | **上側** / **下側** |
| 縦の直線 $x = k$ | $x > k$ / $x < k$ | **右側** / **左側** |
| 円 $(x-a)^2 + (y-b)^2 = r^2$ | $\\ldots > r^2$ / $\\ldots < r^2$ | **外側** / **内側** |

**なぜ円は『上下』ではなく『内外』なのか？**

円の方程式 $(x - a)^2 + (y - b)^2 = r^2$ は、もともと **中心 $(a, b)$ から点 $P(x, y)$ までの距離が $r$ に等しい** という条件 $\\sqrt{(x-a)^2 + (y-b)^2} = r$ を $2$ 乗したもの。だから：

- $(x - a)^2 + (y - b)^2 > r^2 \\iff$ 中心からの距離が $r$ より大きい $\\iff$ 円の **外側**
- $(x - a)^2 + (y - b)^2 < r^2 \\iff$ 中心からの距離が $r$ より小さい $\\iff$ 円の **内側**

**不等式を『距離の言葉』に翻訳する** と、内外が自然に見えてくる——これが円の領域の核です。

**例 $1$：直線の上側**

$y > x + 1$ の領域は、直線 $y = x + 1$ の上側。点 $(3, 4)$ は境界上（$4 = 3 + 1$）、点 $(3, 5)$ は領域内（$5 > 4$）、点 $(3, 3)$ は領域外。

**例 $2$：円の外側**

$x^2 + y^2 > 9$ の領域は、中心 $(0, 0)$ からの距離が $3$ より遠い点の集合。点 $(4, 0)$ は領域内（$OP = 4 > 3$）、点 $(1, 1)$ は領域外（$OP = \\sqrt{2} < 3$）。

**例 $3$：連立で『共通部分』**

$y > x + 1$ **かつ** $y < 5$ の領域は、直線 $y = x + 1$ の上側 と 直線 $y = 5$ の下側の **両方を同時に満たす** 点の集合——$2$ つの半平面の共通部分。

────────

**もっと深く** — 境界線の含む／含まない、領域から不等式を読む、等高線・最大最小への橋

**境界線の含む／含まない**：不等号に **等号が含まれる**（$\\geq, \\leq$）場合、境界線は領域に **含まれる**（実線で描く）。**含まれない**（$>, <$）場合、境界線は領域に **含まれない**（破線で描く）。図示するときに必ず区別する。

**領域 → 不等式の逆向き**：境界の直線・円の式が分かれば、領域がどちら側かを見て不等号の向きを決めるだけで不等式が読める：

- 「直線 $y = -2 x + 6$ の下側」 $\\to$ $y < -2 x + 6$
- 「円 $(x - 1)^2 + y^2 = 4$ の内側」 $\\to$ $(x - 1)^2 + y^2 < 4$

**等高線——平面上の高低差を読む**：

地図の **等高線** は「標高が同じ場所を結んだ線」。地図上に等高線を書き加えると、高い場所と低い場所が一目で分かるようになります。これは数学の領域とまったく同じ仕組み——$z = f(x, y)$ という $2$ 変数関数で、$z = k$ という等式は等高線、$z > k$ という不等式は『その等高線より高い領域』を表します。

**次への橋——最大最小・線形計画法**：

領域そのものを描くのは入口で、本領は **領域上で何かの値の最大最小を考える** こと。例えば：

- 「$y > x + 1$ かつ $x + y \\leq 6$ の領域上で、$x + 2 y$ が最大となる点は？」
- 「ある工場の生産制約 $2 x + y \\leq 10, \\ x + 3 y \\leq 12, \\ x \\geq 0, \\ y \\geq 0$ のもとで、利益 $300 x + 500 y$ を最大にする組合せは？」

これが次の系列「不等式と領域」で扱う **線形計画法**——領域は最大最小問題を『目で見る』ための強力な道具になります。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $3$ 章「図形と方程式」§ $6$「領域」の節構成（直線の上下 $\\to$ $x = k$ の左右 $\\to$ 円の内外を距離条件として理解 $\\to$ 連立で共通部分）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「等式が描く境界線を、不等号は『どちら側の広がり』へとどう育てるのか——点の条件を、平面の領域として描くには？」——その答えが、

**境界の式（等式）を $1$ 本残し、不等号がどの側を選ぶかを決める——直線なら『上下／左右』、円なら『内外』（距離条件で読む）。連立で共通部分を切り出せば、複雑な領域もこの $3$ つの道具で組み上げられる。**

「点が満たす条件 $\\to$ 平面の広がり」という座標幾何の延長線——線が面へと育つ仕組みが、領域の核です。`,
};

/* ===== LP1: 不等式と領域 / 線形計画法 ===== */
export const ADV_LINEAR_PROGRAMMING_SERIES: LearnerSeries = {
  id: "adv_linear_programming_01",
  showComparedFigure: true,
  title: "不等式と領域",
  subtitle:
    "数Ⅱ・B「図形と方程式」より — 領域に『等高線』を載せて動かす。最大最小は境界との接触点で決まる。線形計画法から直線の通過領域まで $10$ 問で身につける。",
  patternId: "LP1",
  unit: "advanced",
  revelationLabel:
    "領域に乗せた等高線 $f(x, y) = k$ を $k$ の方向に動かす——最大最小は領域の境界・頂点・接点で決まる",
  drivingQuestion:
    "領域に乗せた『等高線』を動かす——最大最小になる『境界との接触点』を、どう見抜くか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "領域 $D : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6$ 上で $z = x + y$ の **最大値** はいくつでしょう？",
      answer: 6,
      unit: "",
      unknownLabel: "z の最大値",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text:
            "**$z = x + y$ の値が同じになる点はどこ？** $z = k$（定数）と置くと、どんな図形になる？",
        },
        {
          layer: 2,
          text:
            "$x + y = k$ は **傾き $-1$ の直線**。$k$ を変えると直線が平行移動する。領域 $D$ と重なる範囲で、$k$ はどこまで大きくできる？",
        },
        {
          layer: 3,
          text:
            "$z = x + y$ の **[等高線]** は傾き $-1$ の直線群。$k$ を大きくすると、図の矢印の向き（右上）に平行移動する。領域 $D$（三角形 $(0,0), (6,0), (0,6)$）の境界 $x + y = 6$ に重なる赤い線が最大——その値が答え。**最大値 $z = 6$**。**領域の問題は、関数の等高線を動かして境界に接する瞬間を捉える**——これが入口。",
          figure: "<<HGH_adv_linear_programming_01_1>>",
        },
      ],
      formulaPreview: "等高線 x + y = k → 境界 x + y = 6 で最大 → z = 6",
      figureMarker: "<<LP_STEP1>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "同じ領域 $D : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6$ 上で $z = 2 x + y$ の **最大値** はいくつでしょう？",
      answer: 12,
      unit: "",
      unknownLabel: "z の最大値",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。領域は同じ。違うのは $z$ の式だけ。等高線の傾きはどう変わる？",
        },
        {
          layer: 2,
          text:
            "$2x + y = k$ の等高線は傾き $-2$ の直線。$k$ を大きくすると直線は右上へ。領域の **どの頂点** で最大になる？",
        },
        {
          layer: 3,
          text:
            "等高線 $2x + y = k$ は傾き $-2$。$k$ を大きくすると、図の赤い線が最後に $(6, 0)$ でふれる。$D$ の頂点 $(0, 0), (6, 0), (0, 6)$ で値を比べても $0, 12, 6$。**最大は $(6, 0)$ で $12$**。傾きが変わると最大値を取る頂点も変わる——前題は対称な $x + y$ だったので $(6, 0)$ と $(0, 6)$ が同点だったが、今は $(6, 0)$ が単独で最大。",
          figure: "<<HGH_adv_linear_programming_01_2>>",
        },
      ],
      formulaPreview: "等高線 2x + y = k → 頂点 (6, 0) で最大 → z = 12",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "領域 $D : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6$ 上で $z = x + 3 y$ の **最大値** はいくつでしょう？",
      answer: 18,
      unit: "",
      unknownLabel: "z の最大値",
      variationFromPrevious: "same",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。今度は係数の比が逆——$y$ の方が重い。等高線の傾きは？",
        },
        {
          layer: 2,
          text:
            "$x + 3y = k$ の傾きは $-\\frac{1}{3}$。横にねた等高線——どの頂点で最大？",
        },
        {
          layer: 3,
          text:
            "等高線 $x + 3y = k$ の傾きは $-\\frac{1}{3}$ で、ねた線になる。上へ動かすと、図の赤い線が最後に $(0, 6)$ でふれる。頂点 $(0, 0), (6, 0), (0, 6)$ で比べても $z = 0, 6, 18$。**最大は $(0, 6)$ で $18$**。前題の $(6, 0)$ から今度は $(0, 6)$ へ——等高線の傾き次第で最大の頂点が切り替わる。",
          figure: "<<HGH_adv_linear_programming_01_3>>",
        },
      ],
      formulaPreview: "等高線 x + 3y = k → 頂点 (0, 6) で最大 → z = 18",
      figureMarker: "<<HGS_adv_linear_programming_01_3>>",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "領域 $D : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6$ 上で $z = -x + 2 y$ の **最小値** はいくつでしょう？",
      answer: -6,
      unit: "",
      unknownLabel: "z の最小値",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text:
            "**今までは『最大』だったが、今は『最小』**。等高線の動かし方はどう変わる？",
        },
        {
          layer: 2,
          text:
            "$-x + 2y = k$ の等高線で $k$ を **小さく** していくと直線はどちらに動く？ 領域から離れる最後の境界点が最小値。",
        },
        {
          layer: 3,
          text:
            "$-x + 2y = k$ の $k$ を小さくすると、図の矢印の向き（右下）に動き、赤い線が最後に $(6, 0)$ でふれる。頂点 $(0, 0), (6, 0), (0, 6)$ で比べても $z = 0, -6, 12$。**最小は $(6, 0)$ で $-6$**。**最大も最小もレシピは同じ——等高線を動かして境界の頂点で値を比べる**。最大は $k$ を大きく、最小は $k$ を小さくする方向の違いだけ。",
          figure: "<<HGH_adv_linear_programming_01_4>>",
        },
      ],
      formulaPreview: "等高線 -x + 2y = k → 頂点 (6, 0) で最小 → z = -6",
      figureMarker: "<<HGS_adv_linear_programming_01_4>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "領域 $D$ に条件をもう $1$ つ足した領域 $E : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6, \\ x \\leq 4$ を考える。この $E$ 上で $z = -x + 2 y$ の **最小値** はいくつでしょう？",
      answer: -4,
      unit: "",
      unknownLabel: "z の最小値",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。求めるもの（最小値）も $z$ の式も同じ。増えたものが $1$ つある——それは領域にどう効く？",
        },
        {
          layer: 2,
          text:
            "変わったのは、領域を決める条件が $1$ つ増えたこと——その $1$ つだけ。前題で最小になっていた頂点は、いまも領域の中に残っている？",
        },
        {
          layer: 3,
          text:
            "条件 $x \\leq 4$ が加わると、領域は図のように三角形から四角形へ狭まる。頂点は $(0, 0), (4, 0), (4, 2), (0, 6)$（$x = 4$ と $x + y = 6$ の交点が $(4, 2)$）。$k$ を小さくしていくと、赤い線が最後に $(4, 0)$ でふれる。頂点で $z = -x + 2 y$ を比べても $0, -4, 0, 12$。**最小は $(4, 0)$ で $-4$**。前題で最小だった $(6, 0)$ は、いまは領域の外——**条件を $1$ つ足すと領域は狭まり、最適の場所は新しい境界へ押し戻される**。前題の頂点をそのまま使ってしまうのが、ここのつまずきどころ。",
          figure: "<<HGH_adv_linear_programming_01_5>>",
        },
      ],
      formulaPreview: "頂点 (0, 0), (4, 0), (4, 2), (0, 6) で z = 0, -4, 0, 12 → 最小値 -4",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "足した条件を外して、はじめの領域 $D : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6$ に戻す。この $D$ 上で $z = x^2 + y^2$ の **最大値** はいくつでしょう？",
      answer: 36,
      unit: "",
      unknownLabel: "z の最大値",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう。領域は Step 4 までの $D$ に戻っている。領域のほかに変わったのは、どこだろう？**",
        },
        {
          layer: 2,
          text:
            "$x^2 + y^2 = k$ は **原点中心、半径 $\\sqrt{k}$ の円**。$k$ を大きくすると円が大きく広がる。領域から外れる直前の境界点が最大値の場所。",
        },
        {
          layer: 3,
          text:
            "等高線は **円**：$x^2 + y^2 = k$。$k$ を大きくすると円が膨らみ、図の赤い円が、領域の **原点から最遠の頂点** に最後に接する。頂点 $(0, 0), (6, 0), (0, 6)$ の原点からの距離はそれぞれ $0, 6, 6$ だから、赤い円の半径は $6$、$z = 6^2 = 36$。**最大は $(6, 0)$ または $(0, 6)$ で $z = 36$**。**等高線が直線から円に変わっても、『動かして境界に接する瞬間を捉える』レシピは同じ**——道具が変わっただけ。",
          figure: "<<HGH_adv_linear_programming_01_6>>",
        },
      ],
      formulaPreview: "等高線 x² + y² = k（円）→ 頂点 (6, 0) または (0, 6) で最大 → z = 36",
      figureMarker: "<<HGS_adv_linear_programming_01_6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "領域 $D : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6$ 上で $z = x^2 + y^2$ の **最小値** はいくつでしょう？",
      answer: 0,
      unit: "",
      unknownLabel: "z の最小値",
      variationFromPrevious: "same",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text:
            "**前題と比べてみよう**。円の等高線で今度は最小。$k$ を小さくするとどうなる？",
        },
        {
          layer: 2,
          text:
            "前題では円をふくらませた。今回は縮める。どこまで縮めても、円は領域と触れていられる？",
        },
        {
          layer: 3,
          text:
            "$k$ を小さくすると、図の円は矢印の向きに縮み、最後は赤い点、原点 $(0, 0)$ だけになる。領域 $D$ はこの点を含む（$x \\geq 0, y \\geq 0, x + y \\leq 6$ をすべて満たす）。だから $z = 0$ も実現可能。**最小は $(0, 0)$ で $z = 0$**。原点が領域に含まれるときは最小値はゼロ——シンプルだが、含まれないときは「円が領域に最初に触れる瞬間」を考える必要がある。",
          figure: "<<HGH_adv_linear_programming_01_7>>",
        },
      ],
      formulaPreview: "等高線 x² + y² = k → 点 (0, 0) で最小 → z = 0",
      figureMarker: "<<HGS_adv_linear_programming_01_7>>",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "領域 $D : x \\geq 0, \\ y \\geq 0, \\ x + y \\leq 6$ で $z = x + a y$ の **最大値が $12$** となるとき、係数 $a$ はいくつでしょう？（$a > 1$ とする）",
      answer: 2,
      unit: "",
      unknownLabel: "係数 a",
      variationFromPrevious: "inverse",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text:
            "**前題までは『関数 $\\to$ 最大値』だった。今は逆——『最大値 $12$ $\\to$ 係数 $a$』**。頂点での値から $a$ をどう逆算する？",
        },
        {
          layer: 2,
          text:
            "等高線は円から直線に戻り、$y$ の係数が空いている。$a > 1$ だから、$y$ のほうが重いのは Step 3 と同じ。Step 3 では、どの頂点で最大になった？",
        },
        {
          layer: 3,
          text:
            "$z$ の値は、図の $(6, 0)$ で $6$、$(0, 6)$ で $6a$。$a > 1$ なら $6a > 6$ なので、等高線が最後にふれるのは赤い点 $(0, 6)$ で、$z = 6 a = 12$ から **$a = 2$**。**与える側（係数）と求める側（最大値）が逆になっても、頂点で値を比べる手順は同じ**——両方向に使える。",
          figure: "<<HGH_adv_linear_programming_01_8>>",
        },
      ],
      formulaPreview: "z(0, 6) = 6a = 12 → a = 2",
      figureMarker: "<<HGS_adv_linear_programming_01_8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$xy$ 平面上の直線 $y = 2 t x - t^2$ が $t$ をすべての実数で動くとき、この直線の **通過領域** は $y \\leq f(x)$ の形で書ける。$x = 3$ における境界の値 $y = N$ はいくつでしょう？",
      answer: 9,
      unit: "",
      unknownLabel: "境界の値 N",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step8",
      hints: [
        {
          layer: 1,
          text:
            "**Step 1–8 は『領域上で値を最大最小』だった。今は『直線がワイパーのように動いてできる領域』そのものを求める**。点 $(X, Y)$ が通過領域に含まれる条件は？",
        },
        {
          layer: 2,
          text:
            "前題までは領域が先にあった。今回は、直線の通った跡が領域になる。$x = 3$ の縦線の上で見ると、$t$ を動かしたとき、直線の高さはどう変わる？ いくらでも上がれる？",
        },
        {
          layer: 3,
          text:
            "直線が点 $(X, Y)$ を通るのは、$Y = 2 t X - t^2$ となる実数 $t$ があるとき。これを $t$ の $2$ 次方程式 $t^2 - 2 X t + Y = 0$ と見る。実数解を持つ $\\iff$ 判別式 $D / 4 = X^2 - Y \\geq 0 \\iff Y \\leq X^2$。**通過領域は $y \\leq x^2$**（放物線 $y = x^2$ の下側）。図でも、どの直線も赤い放物線にふれて、その上には出ない。$x = 3$ の境界は $y = 3^2 = 9$、$N = 9$。**動く直線の [通過領域] は、$t$ の方程式の『解の存在条件』に置き換えると判別式で見抜ける**——図形の問いを $t$ の方程式の問いに置き換えるところが、この問題の山場。",
          figure: "<<HGH_adv_linear_programming_01_9>>",
        },
      ],
      formulaPreview: "t² - 2Xt + Y = 0 が実数解 ⟺ X² - Y ≥ 0 ⟺ y ≤ x² → N = 9",
      figureMarker: "<<HGS_adv_linear_programming_01_9>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "ある工場で製品 A を $x \\mathrm{kg}$、B を $y \\mathrm{kg}$ 作る。原料の制約は $x + 2 y \\leq 14, \\ 5 x + y \\leq 25, \\ x \\geq 0, \\ y \\geq 0$ で、利益は $3 x + 2 y$（万円）。利益の **最大値** はいくつでしょう？",
      answer: 22,
      unit: "",
      unknownLabel: "利益の最大値",
      variationFromPrevious: "composite",
      compareWithStepId: "step9",
      hints: [
        {
          layer: 1,
          text:
            "**これは Step 1–8 の『線形計画法』を実世界に適用する応用**。制約が領域を作り、利益関数が等高線。手順はこれまで通り。",
        },
        {
          layer: 2,
          text:
            "Step 5 では、条件が増えて領域が四角形になった。今回の領域の角はいくつ？ そのうち、座標がすぐに読めないのはどれ？",
        },
        {
          layer: 3,
          text:
            "領域の角は $(0, 0), (5, 0), (0, 7)$ と、$2$ 直線 $5 x + y = 25$、$x + 2 y = 14$ の交点。その交点は、$y = 25 - 5 x$ を $x + 2 y = 14$ に代入 → $x + 50 - 10 x = 14$ → $-9x = -36$ → $x = 4, y = 5$。利益の等高線 $3x + 2y = k$ を右上へ動かすと、図の赤い線が最後にこの $(4, 5)$ でふれる。頂点 $(0, 0), (5, 0), (0, 7), (4, 5)$ での利益を比べても $0, 15, 14, 22$。**最大は $(4, 5)$ で $22$（万円）**。**この問題では、$2$ 種類の制約が同時に効く交点で利益が最大になる**——これが [線形計画法] の核：実世界の最適化問題が、領域の頂点を巡る計算に帰着する。経済学・経営学・工学の出発点。",
          figure: "<<HGH_adv_linear_programming_01_10>>",
        },
      ],
      formulaPreview: "交点 (4, 5) で 3·4 + 2·5 = 22 → 最大値 22",
      figureMarker: "<<HGS_adv_linear_programming_01_10>>",
    },
  ],
  derivation: `**中心の問い** ｜ 領域に乗せた『等高線』を動かす——最大最小になる『境界との接触点』を、どう見抜くか？

────────

**領域に関数を載せる——『等高線』を動かす発想。**

[領域] の単元では、不等式が描く平面の広がりを捉えました。今度はその領域に、$z = f(x, y)$ という **$2$ 変数関数** を乗せます。

例えば $z = x + y$ なら、平面の各点 $(x, y)$ に「高さ $z$」が乗っている地形のような像。$z$ が同じになる点を結ぶと **等高線**——地図で標高が同じ地点を結んだ線と同じ仕組みです。

**$z = x + y$ の等高線**：$x + y = k$ は **傾き $-1$ の直線群**。$k$ が大きいほど直線は右上、小さいほど左下。

**最大最小は『境界との接触点』**：

領域 $D$ 上で $z$ が最大になる点を探したい。$z$ の値が同じになる等高線を、$k$ を大きくする方向（地形でいう「上り坂」）に動かしていくと——

- $k$ が小さいうちは等高線は領域の中を貫いている
- $k$ を大きくすると、いつか領域から **離れる瞬間** が来る
- その「最後に領域と触れる点」が **最大値の場所**

これは「等高線が領域の **境界・頂点** に **接する瞬間** を見抜けばよい」ということ。

**線形関数の場合（多角形領域）**：等高線は直線、領域の境界も直線——だから最大最小は必ず **領域の頂点** で取る。$3$〜$5$ 個の頂点で値を比べるだけで答えが出る。

**$2$ 次関数の場合（円の等高線）**：$z = x^2 + y^2 = k$ の等高線は **原点中心の円**。$k$ を大きくすると円が膨らみ、領域の **原点から最遠の点** に最後に接する瞬間が最大。$k$ を小さくすると円が縮み、領域内に **最も原点に近い点**（または原点が領域内なら原点）が最小。

**例 $1$：三角形領域の線形最大化**

領域 $D: x \\geq 0, y \\geq 0, x + y \\leq 6$（三角形）上で $z = 2 x + y$ の最大値。

頂点 $(0, 0), (6, 0), (0, 6)$ で $z$ を計算 → $0, 12, 6$ → **最大は $(6, 0)$ で $12$**。

**例 $2$：円の等高線**

同じ三角形領域上で $z = x^2 + y^2$ の最大値。等高線は円。頂点までの原点距離は $0, 6, 6$ → 最遠は $(6, 0)$ または $(0, 6)$ → **最大は $z = 36$**。

**例 $3$：制約を $1$ 本足すと、最適の場所が移る**

同じ三角形領域に $x \\leq 4$ という制約をもう $1$ 本足すと、領域は四角形 $(0, 0), (4, 0), (4, 2), (0, 6)$ に狭まります。ここで $z = 2 x + y$ の最大値を頂点で比べると $0, 8, 10, 6$ → **$(4, 2)$ で $10$**。制約を足す前の $12$（頂点 $(6, 0)$）より小さい。

**条件を $1$ つ足すほど領域は狭まり、最適の場所は新しい境界へ移る**——足した制約が最適解を切り落とすとき、その制約は「効いている」といいます。どの制約が効いているかを読むのが、線形計画法の実務そのものです。

────────

**もっと深く** — 線形計画法、通過領域、$2$ 変数関数の世界

**線形計画法（Linear Programming）**：

線形な制約と線形な目的関数の最適化問題は、領域の **頂点を巡る** だけで解ける——これが **線形計画法（LP）**。経済・経営・物流・工学のあらゆる最適化問題の入口です。

**例：工場の最適生産**

製品 A を $x \\mathrm{kg}$、B を $y \\mathrm{kg}$ 作る。原料の制約 $x + 2 y \\leq 14$（原料 X）、$5 x + y \\leq 25$（原料 Y）。利益 $3 x + 2 y$ を最大化したい。

制約から領域は四角形（$(0, 0), (5, 0), (0, 7)$ と $2$ つの制約の交点 $(4, 5)$ で囲まれる）。頂点で利益を比べると $0, 15, 14, 22$ → **交点 $(4, 5)$ で $22$ 万円が最大**。

**$2$ つの制約が同時に効く交点** が最適解になる——どちらか $1$ つの制約だけが効く頂点（$(5, 0)$ や $(0, 7)$）よりも有利。「両方の原料を使い切る配分」が利益最大化、という現実的に納得のいく結果。

**等高線の数学的な深さ——$z = f(x, y)$ の世界**：

$z = f(x, y)$ という $2$ 変数関数は、平面の各点に高さ（または温度・密度など）を乗せた **地形** のような像。等高線 $f(x, y) = k$ はその地形を平面で「輪切り」した断面の境界です。

- $z = x + y$ → 等高線は直線群（平らな斜面）
- $z = x^2 + y^2$ → 等高線は同心円（すり鉢状の谷）
- $z = x y$ → 等高線は双曲線（鞍点を持つ地形）

大学数学の **偏微分** は、$x$ 方向・$y$ 方向それぞれの傾きを測る道具。その $2$ つを並べた **勾配** は、等高線に直交する向きを指します。線形計画法は **シンプレックス法** という代数的アルゴリズムで体系化され、コンピュータ最適化の基盤になっています。

**直線の通過領域——『動く直線』の影絵**：

$y = 2 t x - t^2$ のように **パラメータ $t$ を含む直線** が、$t$ を全実数で動かしたときの **通過領域** はどう求める？

考え方：点 $(X, Y)$ が通過領域に含まれる $\\iff$ ある実数 $t$ が存在して $Y = 2 t X - t^2$ が成り立つ $\\iff$ $t$ の $2$ 次方程式 $t^2 - 2 X t + Y = 0$ が実数解を持つ $\\iff$ 判別式 $\\geq 0$。

判別式 $D / 4 = X^2 - Y \\geq 0 \\iff Y \\leq X^2$。通過領域は **放物線 $y = x^2$ の下側**。

「動く直線」の問題が「$t$ の方程式の **解の存在条件**」に置き換わる——**この発想の置き換えが、この問題のいちばんの山場**。$2$ 次方程式・領域・媒介変数・図形と方程式のすべてが一気に繋がる総決算問題。

**出典**

- 池田洋介（2023）『数学Ⅱ・B 入門問題精講 改訂版』旺文社
  — 第 $3$ 章「図形と方程式」§ $7$「不等式と領域」の節構成（線形計画法の例題 $\\to$ 練習問題 $20$ で円の等高線 $\\to$ 応用問題 $2$ で工場最適化 $\\to$ 応用問題 $3$ で直線の通過領域）を参考。問題の値はオリジナル。

────────

**問いに戻ると**

「領域に乗せた『等高線』を動かす——最大最小になる『境界との接触点』を、どう見抜くか？」——その答えが、

**等高線 $f(x, y) = k$ を、$k$ を変えながら動かし、領域の境界（多角形なら頂点、曲線なら接点）と接する瞬間を捉える。**

線形なら頂点を比べるだけ、円なら原点距離を比べるだけ、動く直線の通過領域なら「$t$ の方程式の解の存在条件」に置き換える——**領域の問題は、いつも『等高線を動かして境界との関係を見抜く』** という $1$ つの幹に集約される。

これが「点の条件 $\\to$ 平面の広がり $\\to$ 広がり上での最大最小」と続いてきた座標幾何の到達点——大学の解析学・線形計画法・最適化の世界への扉です。`,
};

/**
 * 高校 入門カテゴリの系列リスト（教育順で並べる）。
 *
 * 数Ⅰ・A 2 次関数:
 *   1. グラフ → 2. 最小値
 *
 * 数Ⅱ・B 複素数と方程式:
 *   1. 新しい数を作る → 2. 2 次方程式の実数解 → 3. 2 次方程式の解と因数分解
 *   → 4. 解と係数の関係 → 5. 剰余の定理・因数定理
 *
 * 数Ⅱ・B 図形と方程式（入口から順に）:
 *   1. 数直線上の点 → 2. 直線 → 3. 点と直線の距離 → 4. 円 → 5. 円と直線
 *   → 6. 円の接線 → 7. 束の考え方 → 8. 軌跡 → 9. 媒介変数表示 → 10. 領域
 *   → 11. 不等式と領域
 */
export const ADVANCED_SERIES_LIST: LearnerSeries[] = [
  // 旧 数Ⅰ・A 2 次関数（graph/min）は「関数と関数のグラフ」系列3・4へ吸収（SERIES_REDIRECTS）。
  // 数Ⅱ・B 複素数と方程式（図形と方程式の前）
  ADV_COMPLEX_NEW_NUMBER_SERIES,
  ADV_COMPLEX_QUADRATIC_SOLUTIONS_SERIES,
  ADV_COMPLEX_FACTORIZATION_SERIES,
  ADV_COMPLEX_ROOT_COEFFICIENT_SERIES,
  ADV_REMAINDER_THEOREM_SERIES,
  // 数Ⅱ・B 図形と方程式
  ADV_NUMBER_LINE_SERIES,
  ADV_LINE_EQUATION_SERIES,
  ADV_POINT_LINE_DISTANCE_SERIES,
  ADV_CIRCLE_EQUATION_SERIES,
  ADV_CIRCLE_LINE_SERIES,
  ADV_CIRCLE_TANGENT_SERIES,
  ADV_BUNDLE_SERIES,
  ADV_LOCUS_SERIES,
  ADV_PARAMETRIC_SERIES,
  ADV_REGION_SERIES,
  ADV_LINEAR_PROGRAMMING_SERIES,
];
