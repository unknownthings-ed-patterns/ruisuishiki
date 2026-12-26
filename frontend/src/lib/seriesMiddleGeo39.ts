/**
 * 中学幾何の鎖 後半（体系数学2 幾何編）系列39：相似な図形と相似条件。
 *
 * 背骨設計：docs/middle_geo_taikei2_design.md「系列39」（共通事項 D1〜D8 は docs/middle_geo_taikei1_design.md §0）
 * （Opus 5.5・2026-12-13）。お手本 mirror：seriesMiddleSqrt20.ts（中学の鎖の書き方）・seriesGeometry.ts（図形の書き方）・
 * seriesMiddleGeo36.ts（兄弟）。
 *
 * 後半のハブ胚細胞：「合同の『等しい』を『比が等しい』にゆるめると相似になり、相似は平行線・円・直角三角形のなかに
 * 隠れている」。系列39 はその入口。相似条件は、大きさを先にそろえれば合同条件に帰る——だから 3 つで足りる。
 *
 * 図：<<MS39_PAIR>>（step1）・<<MS39_RIGHT_FOOT>>（step4・質的変化）・<<MS39_ALTITUDE>>（step10・山場。「CH は？」で終える）。
 *     <<MS39_SWAP>> は derivation と辞書「相似条件」、<<MS39_CENTER>> は derivation と辞書「相似の位置」で使う。
 *     step に置く図には、問うている値を書かない。
 *
 * 背骨から変えた値（目録 inventory_ch1_2.md 第1章 1.・2. と照合。p.12〜13 は実物 pages/p7.png も確認）：
 *   step7  AB＝6・AC＝9（→ AD＝4、DC＝5）→ AB＝12・AC＝18（→ AD＝8）。
 *          背骨の値は本の練習9(2)（AC 上の点 D、AB＝6・AD＝4・DC＝5）と図の設定も値も同じだった。
 *          AB＝12・AD＝9 も練習10 にあるので避けた。
 *   step8  AD＝3・DC＝9（→ AB＝6）→ AD＝5・DC＝15（→ AB＝10）。step7 を変えたのに合わせ、本の AB＝6 とも離した。
 *   ほかの step は値も設定も本と重ならない（step4 の 6・8・10 の直角三角形は、本の練習32 の 12・16・20 と形が同じだが、
 *   本は相似比と面積比を問い、こちらは BH を問う。値は別）。
 *   step7 は型（共通の角＋等しい角 1 組 → 辺の比）が本の練習10 と同じで、AB＝12 も同じ（Round 4 監査 m9）。
 *   型はこの単元の基本形なので残し、与える辺（AC＝18）と問う辺（AD）を本と違えている。全 step の答えを python で検算済み（step5・7 は座標でも確認）。
 *   合同条件・相似条件の番号は、角括弧が用語リンクに食われる（precommit [9]）ので ①②③ を使った。
 *
 * 出典: 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学2 幾何編［中学2,3年生用］』数研出版 第1章1節・2節の
 * 節構成を参考（書誌は奥付で確認）。問題の値と図の設定はすべてオリジナル。
 */

import type { LearnerSeries } from "./types";

/** MA39: 相似な図形と相似条件。 */
export const MG_SIMILAR_SERIES: LearnerSeries = {
  id: "middle_geo_similar_01",
  showComparedFigure: true,
  title: "相似な図形と相似条件",
  subtitle:
    "形が同じで大きさのちがう図形——対応する辺の比はすべて等しく、角はそのまま。合同条件の「等しい」を「比が等しい」にゆるめた $3$ つの相似条件で、直角三角形の中に隠れた相似を見つけ、直接は測れない高さを出すまで $10$ 問。",
  patternId: "MA39",
  unit: "middle",
  revelationLabel:
    "相似な図形は、一方を拡大・縮小すると他方と合同になる図形。だから大きさを先にそろえれば、相似条件は合同条件に帰る——3 組の辺の比、2 組の辺の比とその間の角、2 組の角。角は大きさによらないので、2 組の角だけで形が決まる",
  drivingQuestion:
    "合同条件の「辺が等しい」を「辺の比が等しい」にゆるめるだけで、形が同じで大きさのちがう図形の条件になる。大きさを捨てても、なぜ $3$ つの条件で形は決まるのか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "図の $\\triangle ABC$ と $\\triangle DEF$ は、形が同じで大きさがちがいます。A と D、B と E、C と F が対応し、対応する辺の長さの比はどれも $2:5$ です。このことを $\\triangle ABC\\backsim\\triangle DEF$ と書き、$2:5$ を相似比といいます。$AB=6$ cm のとき、$DE$ は何 cm でしょう？",
      answer: 15,
      unit: "cm",
      unknownLabel: "DE の長さ",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "$\\triangle DEF$ は、$\\triangle ABC$ を何倍に拡大した形だろう？ 辺 $AB$ と、それに対応する辺 $DE$ の長さの比は、どう書ける？（[比例式]）",
        },
        {
          layer: 2,
          text: "見るのは、対応する $1$ 組の辺 $AB$ と $DE$ だけ。その $2$ つの長さの比が $2:5$ になっている。",
        },
        {
          layer: 3,
          text: "$AB:DE=2:5$ なので $6:DE=2:5$。外側どうしの積＝内側どうしの積から $2\\times DE=6\\times 5=30$、$DE=15$。答えは $15$ cm。図の赤い目もり（$1$ つ $3$ cm）で見ると、AB は $2$ つ分、DE は $5$ つ分。言いかえると、$\\triangle DEF$ は $\\triangle ABC$ を $\\dfrac{5}{2}$ 倍に拡大した形で、$6\\times\\dfrac{5}{2}=15$。小6 の「拡大図」と同じ考え方——形が同じなら、対応する辺はどれも同じ倍率でのびる。では、どの辺とどの角がそろえば「形が同じ」と言い切れるのか？——それがこの系列のテーマ。",
          figure: "<<MGH_39_1>>",
        },
      ],
      formulaPreview: "AB : DE = 2 : 5 → 6 : DE = 2 : 5 → DE = 15",
      figureMarker: "<<MS39_PAIR>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "図の $\\triangle ABC$ と $\\triangle DEF$ は $\\triangle ABC\\backsim\\triangle DEF$ で、相似比は $2:5$ です。$\\angle B=48°$ のとき、$\\angle E$ は何度でしょう？",
      answer: 48,
      unit: "°",
      unknownLabel: "∠E の大きさ",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で求めたものと、今求めるものは、どこが同じで、どこが違う？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、聞かれているのが辺の長さではなく、対応する**角**になったこと。拡大したとき、角の開き方は変わる？",
        },
        {
          layer: 3,
          text: "$\\angle B$ と $\\angle E$ は対応する角。図のように $\\triangle ABC$ を E の角に重ねるとぴったり合う——拡大・縮小しても角の開き方は変わらないので、$\\angle E=\\angle B=48°$。答えは $48$ 度。$48\\times\\dfrac{5}{2}$ としてしまうのは誤り——相似比がかかるのは長さだけ。相似な図形では、対応する辺の比はすべて等しく、対応する角はそれぞれ等しい。",
          figure: "<<MGH_39_2>>",
        },
      ],
      formulaPreview: "対応する角は等しい → ∠E = ∠B = 48°",
      figureMarker: "<<MGS_39_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$\\triangle ABC\\backsim\\triangle DEF$ で、$AB=6$ cm、$DE=15$ cm であることがわかっています。辺 $DE$ の長さは、辺 $AB$ の長さの何倍でしょう？",
      answer: 5 / 2,
      answerDisplay: "5/2",
      unit: "倍",
      unknownLabel: "何倍か",
      variationFromPrevious: "inverse",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。Step 1 では何がわかっていて、何を求めた？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "Step 1 と変わったのは、向きが逆になったこと。$2$ つの長さがわかっていて、倍率（相似比）のほうを聞いている。",
        },
        {
          layer: 3,
          text: "図のように DE の上に AB をならべると、$2$ つ分と半分。式では $DE\\div AB=15\\div 6=\\dfrac{5}{2}$。答えは $\\dfrac{5}{2}$ 倍。相似比で書けば $AB:DE=6:15=2:5$ で、Step 1 の相似比に戻った。対応する $1$ 組の辺がわかれば相似比が決まり、相似比が決まれば、ほかの辺は全部それで決まる。",
          figure: "<<MGH_39_3>>",
        },
      ],
      formulaPreview: "15 ÷ 6 = 5/2 → AB : DE = 2 : 5",
      figureMarker: "<<MGS_39_3>>",
      figureFolded: true,
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "図のように、$\\angle A=90°$ の直角三角形 ABC で、頂点 A から辺 BC に垂線 AH をひきます。$AB=6$ cm、$BC=10$ cm のとき、$BH$ は何 cm でしょう？",
      answer: 18 / 5,
      answerDisplay: "18/5",
      unit: "cm",
      unknownLabel: "BH の長さ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 までと比べてみよう。Step 1 までのやり方は、今もそのまま届く？ まだ書かれていないものは何？",
        },
        {
          layer: 2,
          text: "Step 1 までと変わったのは、どの三角形とどの三角形が相似なのか、問題が教えてくれないこと。",
        },
        {
          layer: 3,
          text: "$\\triangle ABC$ と $\\triangle HBA$ で、$\\angle B$ は共通、$\\angle BAC=\\angle BHA=90°$。$2$ 組の角がそれぞれ等しいので $\\triangle ABC\\backsim\\triangle HBA$（A と H、B と B、C と A が対応）。図の下の段は、この $2$ つを抜き出して同じ向きにそろえたもの。同じ色の辺が対応するので $AB:HB=BC:BA$、つまり $6:BH=10:6$。$10\\times BH=36$ で $BH=\\dfrac{18}{5}$。答えは $\\dfrac{18}{5}$ cm。$2$ 組の角が等しいと、残りの角も等しくなる（三角形の角の和は $180°$）。だから辺の比を $1$ つも測らずに、角だけで相似が言えた。相似な三角形は、図の中に隠れていることがある——見つけるのは角から。",
          figure: "<<MGH_39_4>>",
        },
      ],
      formulaPreview: "∠B 共通・∠BAC = ∠BHA = 90° → △ABC ∽ △HBA → 6 : BH = 10 : 6 → BH = 18/5",
      figureMarker: "<<MS39_RIGHT_FOOT>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$\\triangle ABC$ の辺 AB 上に点 D、辺 AC 上に点 E があります。$AD=4$ cm、$AB=10$ cm、$AE=5$ cm、$AC=8$ cm、$BC=12$ cm のとき、$DE$ は何 cm でしょう？",
      answer: 6,
      unit: "cm",
      unknownLabel: "DE の長さ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で効いた方針——隠れた相似を見つける——は、今はどう効く？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、直角がなく、書かれているのが辺の長さばかりなこと。$\\triangle ADE$ と $\\triangle ABC$ で、等しいとわかる角はいくつある？",
        },
        {
          layer: 3,
          text: "$AD:AC=4:8=1:2$、$AE:AB=5:10=1:2$。$\\angle A$ は共通。$2$ 組の辺の比とその間の角がそれぞれ等しいので、$\\triangle ADE\\backsim\\triangle ACB$（A と A、D と C、E と B が対応）。図の下の段のように同じ向きにそろえると、同じ色の辺が対応する。相似比は $1:2$ なので $DE:CB=1:2$、$DE=12\\div 2=6$。答えは $6$ cm。よくある誤りは、D が AB 上にあるからと $AD$ と $AB$ を対応させ、$DE=12\\times\\dfrac{4}{10}=\\dfrac{24}{5}$ とすること。$AD:AB=4:10$ と $AE:AC=5:8$ は等しくないので、その組では相似にならない。対応は「どの辺の上にあるか」ではなく、比が等しい組で決まる——このとき三角形は裏返った向きで重なる。",
          figure: "<<MGH_39_5>>",
        },
      ],
      formulaPreview: "AD : AC = AE : AB = 1 : 2、∠A 共通 → △ADE ∽ △ACB → DE = 12 ÷ 2 = 6",
      figureMarker: "<<MGS_39_5>>",
      figureFolded: true,
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "$3$ 辺の長さが $4$ cm、$6$ cm、$7$ cm の三角形があります。これと相似な三角形で、いちばん短い辺が $10$ cm のとき、いちばん長い辺は何 cm でしょう？",
      answer: 35 / 2,
      answerDisplay: "35/2",
      unit: "cm",
      unknownLabel: "いちばん長い辺",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "Step 1 と変わったのは、頂点の名前がなく、「いちばん短い」「いちばん長い」で対応を決めること。",
        },
        {
          layer: 3,
          text: "相似な三角形では、短い辺には短い辺が、長い辺には長い辺が対応する（図の同じ色の辺）。どの辺も同じ倍率でのびるので、長さの順は変わらない。相似比は $4:10=2:5$。いちばん長い辺は $7\\times\\dfrac{5}{2}=\\dfrac{35}{2}$。答えは $\\dfrac{35}{2}$ cm。もう $1$ つの辺は $6\\times\\dfrac{5}{2}=15$ cm。$3$ 組の辺の比 $4:10=6:15=7:\\dfrac{35}{2}$ がすべて等しい——これが $1$ つめの相似条件。",
          figure: "<<MGH_39_6>>",
        },
      ],
      formulaPreview: "4 : 10 = 7 : x → x = 35/2",
      figureMarker: "<<MGS_39_6>>",
      figureFolded: true,
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$\\triangle ABC$ の辺 AC 上に点 D があり、$\\angle ABD=\\angle C$ です。$AB=12$ cm、$AC=18$ cm のとき、$AD$ は何 cm でしょう？",
      answer: 8,
      unit: "cm",
      unknownLabel: "AD の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "Step 4 と比べてみよう。Step 4 で相似を見つけた手がかりは、今も使える？",
        },
        {
          layer: 2,
          text: "Step 4 と変わったのは、直角がなく、等しい角の $1$ 組が問題文で与えられていること。もう $1$ 組の等しい角は、図のどこにある？",
        },
        {
          layer: 3,
          text: "$\\triangle ABD$ と $\\triangle ACB$ で、$\\angle ABD=\\angle ACB$（仮定）、$\\angle A$ は共通。$2$ 組の角がそれぞれ等しいので $\\triangle ABD\\backsim\\triangle ACB$（A と A、B と C、D と B が対応）。図の下の段で、赤い辺どうし、青い辺どうしが対応するので $AB:AC=AD:AB$、つまり $12:18=AD:12$。$18\\times AD=144$ で $AD=8$。答えは $8$ cm。Step 4 の「$1$ つの角が共通」と Step 5 の「対応が入れかわる」が、$1$ 問に重なっている。大きい三角形 ABC と、その中の小さい三角形 ABD は、共通の角 A をもとに裏返って重なる。",
          figure: "<<MGH_39_7>>",
        },
      ],
      formulaPreview: "∠ABD = ∠C・∠A 共通 → △ABD ∽ △ACB → 12 : 18 = AD : 12 → AD = 8",
      figureMarker: "<<MGS_39_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "図のように、$\\triangle ABC$ の辺 AC 上に点 D があり、$\\angle ABD=\\angle C$ です。$AD=5$ cm、$DC=15$ cm のとき、$AB$ は何 cm でしょう？",
      answer: 10,
      unit: "cm",
      unknownLabel: "AB の長さ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では何がわかっていて、何を求めた？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、$AB$ のほうを聞いていることと、辺 AC の長さが $AD$ と $DC$ の $2$ つに分けて書かれていること。",
        },
        {
          layer: 3,
          text: "前題と同じ相似 $\\triangle ABD\\backsim\\triangle ACB$ から、図の下の段の赤い辺どうし、青い辺どうしの比をとって $AB:AC=AD:AB$。$AC=AD+DC=5+15=20$。$AB\\times AB=AD\\times AC=5\\times 20=100$。$2$ 乗して $100$ になる正の数は $10$ なので $AB=10$。答えは $10$ cm。比例式を「外側の積＝内側の積」に直すと、$AB$ が $2$ 回出てくる——$AB^2=AD\\times AC$。共通の角をもつこの形では、$AB$ の $2$ 乗が、$AD$ と $AC$ の積に等しい。",
          figure: "<<MGH_39_8>>",
        },
      ],
      formulaPreview: "AB : AC = AD : AB → AB² = 5 × 20 = 100 → AB = 10",
      figureMarker: "<<MGS_39_8>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "点 O を中心にして、$\\triangle ABC$ を $3$ 倍に拡大した $\\triangle A'B'C'$ をかきます（$OA'=3OA$、$OB'=3OB$、$OC'=3OC$ で、A′ は半直線 OA の上、B′・C′ も同じようにとる）。$OA=4$ cm のとき、$AA'$ は何 cm でしょう？",
      answer: 8,
      unit: "cm",
      unknownLabel: "AA′ の長さ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。Step 1 で使った「何倍か」は、今はどこに現れている？",
        },
        {
          layer: 2,
          text: "Step 1 に加わったのは、拡大の中心 O。倍率は、三角形の辺だけでなく、O から頂点までの距離にもかかる。",
        },
        {
          layer: 3,
          text: "$OA'=3\\times OA=12$ cm。A′ は O から見て A と同じ側にあるので、$AA'=OA'-OA=12-4=8$（図の赤い部分）。答えは $8$ cm。$12$ と答えてしまうのは、$OA'$ と $AA'$ の取りちがえ。このように、対応する点を結ぶ直線がすべて $1$ 点 O を通り、O から対応する点までの距離の比がすべて等しいとき、$2$ つの図形は相似の位置にあるといい、O を相似の中心という。$OA:OA'=1:3$ は、相似比そのもの。",
          figure: "<<MGH_39_9>>",
        },
      ],
      formulaPreview: "OA' = 3 × 4 = 12 → AA' = 12 − 4 = 8",
      figureMarker: "<<MGS_39_9>>",
      figureFolded: true,
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "図のように、$\\angle C=90°$ の直角三角形 ABC で、頂点 C から辺 AB に垂線 CH をひきます。$AH=4$ cm、$HB=9$ cm のとき、高さ $CH$ は何 cm でしょう？",
      answer: 6,
      unit: "cm",
      unknownLabel: "CH の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "Step 4 と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "Step 4 と変わったのは、わかっているのが大きい三角形の辺の長さではなく、垂線が斜辺を分けた $2$ つの部分 AH と HB の長さになったこと。その $2$ つを、それぞれ辺にもつ三角形はどれ？",
        },
        {
          layer: 3,
          text: "$\\triangle ACH$ と $\\triangle CBH$ で、$\\angle AHC=\\angle CHB=90°$。$\\angle ACH=90°-\\angle A$、$\\angle B=90°-\\angle A$ なので $\\angle ACH=\\angle CBH$。$2$ 組の角が等しいので（残りの角も等しく、図の $1$ 本の弧がその $\\angle\\mathrm{A}$ と $\\angle\\mathrm{BCH}$）、 $\\triangle ACH\\backsim\\triangle CBH$（A と C、C と B、H と H が対応）。図の下の段で、赤い辺どうし、青い辺どうしが対応するので $AH:CH=CH:BH$、つまり $4:CH=CH:9$。$CH\\times CH=4\\times 9=36$ で $CH=6$。答えは $6$ cm。素朴に「AH と HB のまん中くらい」と $\\dfrac{4+9}{2}=6.5$ と見積もると外れる。CH は $2$ 乗が $AH\\times HB$ になる長さ。直接は測れない高さも、隠れた $2$ つの相似が教えてくれた——大きさのちがう $3$ つの三角形 ABC・ACH・CBH は、どれも同じ形。",
          figure: "<<MGH_39_10>>",
        },
      ],
      formulaPreview: "△ACH ∽ △CBH → 4 : CH = CH : 9 → CH² = 36 → CH = 6",
      figureMarker: "<<MS39_ALTITUDE>>",
    },
  ],
  derivation: `**中心の問い** ｜ 合同条件の「辺が等しい」を「辺の比が等しい」にゆるめるだけで、形が同じで大きさのちがう図形の条件になる。大きさを捨てても、なぜ $3$ つの条件で形は決まるのか？

────────

**形が同じで、大きさがちがう**

<<MS39_PAIR>>

一方の図形を拡大または縮小したものが、もう一方と [合同] になるとき、$2$ つの図形は **相似** であるといい、記号 $\\backsim$ を使って $\\triangle ABC\\backsim\\triangle DEF$ と書きます（合同 の $\\equiv$ と同じく、対応する頂点を同じ順に並べる）。裏返して重なる場合も相似に入れます。

相似な図形では

- 対応する線分の長さの比は、すべて等しい
- 対応する角の大きさは、それぞれ等しい

対応する線分の長さの比を **相似比** といいます。$\\triangle ABC\\backsim\\triangle DEF$ で相似比 $2:5$ なら、$AB=6$ のとき $DE=15$（Step 1）。角は拡大しても変わらないので $\\angle E=\\angle B$（Step 2）。合同は、相似比 $1:1$ の相似です。

**相似の位置**

<<MS39_CENTER>>

点 O から各頂点までの距離を同じ倍率でのばす（または縮める）と、拡大図（縮図）がかけます。対応する点を結ぶ直線がすべて O を通り、$OA:OA'=OB:OB'=OC:OC'$ のとき、$2$ つの図形は **相似の位置** にあるといい、O を **相似の中心** といいます。O からの距離の比は相似比に等しい（Step 9）。O をはさんで反対側にかくこともできます。

**三角形の相似条件——合同条件の「等しい」を「比が等しい」に**

$2$ つの三角形は、次のどれかが成り立てば相似です。

| | 合同条件（系列「三角形の合同と証明のしくみ」） | 相似条件 |
|---|---|---|
| ① | $3$ 組の辺がそれぞれ等しい | $3$ 組の辺の比がすべて等しい |
| ② | $2$ 組の辺とその間の角がそれぞれ等しい | $2$ 組の辺の比とその間の角がそれぞれ等しい |
| ③ | $1$ 組の辺とその両端の角がそれぞれ等しい | $2$ 組の角がそれぞれ等しい |

①②は「辺が等しい」を「辺の比が等しい」に置きかえただけ。③だけ形が変わって、辺が消えています。

**ここが胚細胞**：相似条件が $3$ つで足りるのは、**大きさを先にそろえれば、合同条件に帰る**からです。

**忘れても導ける——相似条件③の証明**

$\\triangle ABC$ と $\\triangle A'B'C'$ で $\\angle B=\\angle B'$、$\\angle C=\\angle C'$ だとします。

1. 倍率 $k=\\dfrac{B'C'}{BC}$ で $\\triangle ABC$ を拡大（または縮小）した三角形を $\\triangle PQR$ とする。$\\triangle PQR\\backsim\\triangle ABC$ で、$QR=k\\times BC=B'C'$
2. 拡大しても角は変わらないので $\\angle Q=\\angle B=\\angle B'$、$\\angle R=\\angle C=\\angle C'$
3. $\\triangle PQR$ と $\\triangle A'B'C'$ は、$1$ 組の辺 $QR=B'C'$ とその両端の角が等しい——合同条件③で $\\triangle PQR\\equiv\\triangle A'B'C'$
4. $\\triangle A'B'C'$ は $\\triangle ABC$ を拡大した図形と合同。つまり $\\triangle ABC\\backsim\\triangle A'B'C'$

合同条件③の「$1$ 組の辺」は、相似条件では**倍率 $k$ を決めるのに使い切られて**しまいます。だから相似条件③には辺が出てこない。大きさを捨てると、残るのは角だけ——角は大きさによらないからです。①②も同じ道で、倍率 $k$ で大きさをそろえれば、合同条件①②がそのまま使えます。

**隠れた相似を見つける（Step 4〜8）**

相似条件③は辺を $1$ つも測らずに使えるので、図の中に隠れた相似を見つけるときにいちばん働きます。

- **直角と共通の角**（Step 4）：$\\angle A=90°$ の $\\triangle ABC$ で垂線 AH をひくと、$\\angle B$ が共通で直角どうしが等しく、$\\triangle ABC\\backsim\\triangle HBA$。$AB:HB=BC:BA$ から $BH=\\dfrac{18}{5}$
- **共通の角と、与えられた等しい角**（Step 7・8）：辺 AC 上の D で $\\angle ABD=\\angle C$ なら $\\triangle ABD\\backsim\\triangle ACB$。比例式から $AB^2=AD\\times AC$

**対応を取りちがえない（Step 5）**

<<MS39_SWAP>>

$AD=4$、$AB=10$、$AE=5$、$AC=8$ のとき、「D は AB の上にあるから AD と AB が対応する」と考えると、$AD:AB=4:10$ と $AE:AC=5:8$ は等しくないので、その組では相似になりません。比が等しいのは $AD:AC=AE:AB=1:2$ のほう。$\\triangle ADE\\backsim\\triangle ACB$ で、小さい三角形は**裏返って**大きい三角形に重なります。対応は、点がどの辺の上にあるかではなく、**比が等しい組**で決まります。記号 $\\backsim$ の両側で頂点の順をそろえて書くと、対応を取りちがえにくくなります。

**Step 10：直接は測れない高さ（山場）**

<<MS39_ALTITUDE>>

$\\angle C=90°$ の $\\triangle ABC$ で垂線 CH をひくと、$\\triangle ABC$・$\\triangle ACH$・$\\triangle CBH$ の $3$ つは、どれも直角と $1$ つの角を共有して相似です。とくに $\\triangle ACH\\backsim\\triangle CBH$ から

$$AH:CH=CH:BH\\qquad\\text{つまり}\\qquad CH^2=AH\\times BH$$

$AH=4$、$HB=9$ なら $CH^2=36$、$CH=6$。「まん中くらい」の $\\dfrac{4+9}{2}=6.5$ にはなりません。

**同じ事実の $2$ つ目の道**：$\\triangle ACH\\backsim\\triangle ABC$ から $AC^2=AH\\times AB=4\\times 13=52$、$\\triangle CBH\\backsim\\triangle ABC$ から $BC^2=BH\\times AB=9\\times 13=117$。一方、$\\triangle ABC$ の面積を $2$ 通りに書くと $\\dfrac{1}{2}\\times AC\\times BC=\\dfrac{1}{2}\\times AB\\times CH$ なので $AC\\times BC=13\\times CH$。両辺を $2$ 乗すると $52\\times 117=169\\times CH^2$、$6084=169\\times CH^2$、$CH^2=36$。こちらの道でも $CH=6$ に着きます。

────────

**もっと深く**

**相似条件①の証明も同じ道で**

$AB:A'B'=BC:B'C'=CA:C'A'=1:k$ なら、$\\triangle ABC$ を $k$ 倍した $\\triangle PQR$ の $3$ 辺は $A'B'$・$B'C'$・$C'A'$ にそれぞれ等しい。合同条件①で $\\triangle PQR\\equiv\\triangle A'B'C'$。だから相似。②も、倍率 $k$ で $2$ 辺をそろえ、間の角が変わらないことを使えば、合同条件②に帰ります。どれも「大きさをそろえる → 合同条件」の $2$ 段です。

**なぜ「辺 $1$ 組と角 $1$ つ」では足りないのか**

合同条件では辺と角を合わせて $3$ つそろえました。相似では、そのうち $1$ つ分が「倍率」に回るので、形を決めるのに使えるのは残りの $2$ つ分。③の「$2$ 組の角」は角 $2$ つで $2$ つ分。①は辺の比 $2$ つ（$a:a'=b:b'$ と $b:b'=c:c'$）で $2$ つ分。②は辺の比 $1$ つと角 $1$ つで $2$ つ分。辺 $1$ 組の比だけでは「$1$ つ分」——倍率を決めるだけで、形は決まりません。

**証明を紙に書くときの型（$1$ 例）**

Step 7 の相似を書くと、たとえば次のようになります。

> $\\triangle ABD$ と $\\triangle ACB$ において
> 仮定から $\\angle ABD=\\angle ACB$ …(1)
> 共通な角だから $\\angle BAD=\\angle CAB$ …(2)
> (1)、(2) より、$2$ 組の角がそれぞれ等しいから $\\triangle ABD\\backsim\\triangle ACB$

**忘れても導ける**

相似条件を忘れたら、合同条件に戻ります。

1. 倍率を $1$ つ決めて、片方を拡大（縮小）して大きさをそろえる
2. そろえた三角形ともう片方が、合同条件のどれかで合同かを見る
3. 合同なら相似。合同条件で「辺が等しい」と言っていたところが「辺の比が等しい」に、倍率を決めるのに使った辺は消える

**この先の景色**

- 次の系列「平行線と線分の比・中点連結定理」——平行線があると、相似を描かなくても比がそのまま運ばれる
- 系列「相似な図形の面積比と体積比」——相似比 $2:5$ なら、面積は $2^2:5^2$。長さの比と面積の比はちがう
- 系列「三平方の定理」——Step 10 の $AC^2=AH\\times AB$ と $BC^2=BH\\times AB$ を足すと $AC^2+BC^2=(AH+BH)\\times AB=AB^2$。隠れた相似から、三平方の定理が生える
- 高校「角の二等分線と比」「方べきの定理」——どちらも、隠れた相似から辺の比を引き出す
- 高校「タンジェントと比（測量の入口）」——直角三角形の形は $1$ つの鋭角で決まる（相似条件③）。だから辺の比に名前をつけられる

**出典**

- 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学2 幾何編［中学2,3年生用］』数研出版
  — 第1章「図形と相似」1節「相似な図形」・2節「三角形の相似条件」の構成（相似の定義・相似比・相似の位置・相似比 $1:2$ の三角形をかく道から相似条件を合同条件に重ねる導入）を参考。この系列では、直角三角形の中の隠れた相似で高さを出す問題を山場に置いた。問題の値と図の設定はすべてオリジナル。

────────

**問いに戻ると**

「大きさを捨てても、なぜ $3$ つの条件で形は決まるのか？」——大きさを先にそろえれば、合同条件に帰るからでした。倍率を $1$ つ決めて拡大すれば、相似条件①②は合同条件①②そのもの。合同条件③の「$1$ 組の辺」は倍率を決めるのに使い切られ、残った「$2$ 組の角」だけが相似条件③になります。角は大きさによらない——だから辺を $1$ つも測らずに、直角三角形の中に隠れた相似を見つけられ（Step 4・7・10）、直接は測れない高さまで出せました。次の系列では、平行線の中に隠れた相似を、比のまま運んでいきます。`,
};
