/**
 * 中学幾何の鎖 前半（体系数学1 幾何編）系列37：平行四辺形と特別な四角形。
 *
 * 背骨設計：docs/middle_geo_taikei1_design.md §0（D1〜D8）・§1・「系列37」（Opus 5.5・2026-12-13）。
 * お手本 mirror：seriesMiddleSqrt20.ts（中学の鎖の書き方・ヘッダ・出典）。
 *
 * 前半のハブ胚細胞：「図形の性質は、少数の約束から定義→定理の順に生えてくる。紙で確かめた事実を、
 * 約束だけから導き直せる」。系列37 はその四角形版＝定義「2 組の対辺が平行」から合同で性質が生え、
 * 性質を逆向きに読むと「平行四辺形になるための条件」になる。逆にしても正しいものと、崩れるもの
 * （1 組の対辺が平行で他の 1 組が等しい＝等脚台形）を分けるのが山。
 *
 * 図：<<MS37_ANGLE>>（step1）・<<MS37_SIDES>>（step4）・<<MS37_TRAPEZOID>>（step5）・
 *     <<MS37_BISECTORS>>（step10・derivation）。
 *     <<MS37_PARTS>> は derivation と辞書「平行四辺形」「対辺」「対角」、
 *     <<MS37_FAMILY>> は derivation と辞書「長方形」「ひし形」「等脚台形」で使う。
 *
 * 背骨から変えた値（目録 inventory_ch3_4.md との衝突回避・機械で検算済み）：
 *   step4  問う角を ∠C（答え 70）→ ∠B（答え 110）。∠C＝∠A は △ABC≡△CDA（3 組の辺）だけで出てしまい、
 *          「平行四辺形になった」ことを使わずに済む。∠B は平行（となり合う角の和 180°）を使わないと出ない
 *   step6  「∠B の二等分線が辺 AD と E で交わる・AB＝7、BC＝11・ED」→「∠A の二等分線が辺 BC と E で
 *          交わる・AB＝8、AD＝13・EC」（答え 4 → 5）。∠B の二等分線が辺 AD に当たる設定は本の確認問題2
 *          （p.130・∠ABE＝∠EBC）と同じ型だったので、頂点と辺を入れかえた
 *
 * 出典: 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学1 幾何編［中学1,2年生用］』数研出版 第4章3節の節構成を参考。
 * 問題の値と図の設定はすべてオリジナル。
 */

import type { LearnerSeries } from "./types";

/** MA37: 平行四辺形と特別な四角形。 */
export const MG_PARALLELOGRAM_SERIES: LearnerSeries = {
  id: "middle_geo_parallelogram_01",
  showComparedFigure: true,
  title: "平行四辺形と特別な四角形",
  subtitle:
    "定義は「$2$ 組の対辺が平行」だけ。そこから対辺・対角・対角線の性質が生え、逆向きに読むと「平行四辺形になるための条件」になる。逆が崩れる等脚台形、長方形・ひし形・正方形の対角線、$4$ つの角の二等分線がつくる長方形まで $10$ 問。",
  patternId: "MA37",
  unit: "middle",
  revelationLabel:
    "平行四辺形の性質は、対角線で 2 つに切った三角形の合同から生える。だから同じ合同を逆向きにたどれば「なるための条件」になる。合同が組めない組み合わせ（1 組は平行・他の 1 組は等しい）では、逆が崩れて等脚台形が割りこむ",
  drivingQuestion:
    "平行四辺形の性質（対辺・対角・対角線）は、逆向きにすると「平行四辺形になるための条件」になる。逆にしても正しいのはなぜで、どこで逆が崩れるのか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "平行四辺形 ABCD で、$\\angle A=118^\\circ$ です。$\\angle B$ は何度でしょう？",
      answer: 62,
      unit: "°",
      unknownLabel: "∠B の大きさ",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "[平行四辺形] の辺 AD と辺 BC は、どんな関係だった？ その関係は、となり合う $2$ つの角 $\\angle A$ と $\\angle B$ のあいだに、どんなつながりを見せてくれる？",
        },
        {
          layer: 2,
          text: "$\\angle A$ と $\\angle B$ は、どちらも辺 AB の端にあって、平行な $2$ 本の直線 AD・BC にはさまれている。系列34 で、平行線と角についてわかったことを思い出そう。",
        },
        {
          layer: 3,
          text: "図のように、辺 BA を A の先へのばした直線上に点 E をとる。AD $\\parallel$ BC なので、赤い $2$ つの角は同位角で等しく、$\\angle EAD=\\angle B$。また $\\angle EAD+\\angle A=180^\\circ$（一直線）。だから $\\angle A+\\angle B=180^\\circ$ で、$\\angle B=180^\\circ-118^\\circ=62^\\circ$。答えは $62^\\circ$。平行四辺形では、となり合う $2$ つの角の和はいつも $180^\\circ$——定義「$2$ 組の対辺が平行」だけから出た。では、向かい合う角 $\\angle A$ と $\\angle C$ はどうなる？ 定義から何がどこまで生えるのか、そしてそれを逆向きにたどれるのか——それがこの系列のテーマ。",
          figure: "<<MGH_37_1>>",
        },
      ],
      formulaPreview: "AD ∥ BC → ∠A + ∠B = 180° → ∠B = 180° − 118° = 62°",
      figureMarker: "<<MS37_ANGLE>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "平行四辺形 ABCD で、$\\mathrm{AB}=7$ cm、$\\mathrm{BC}=10$ cm です。この平行四辺形の周の長さは何 cm でしょう？",
      answer: 34,
      unit: "cm",
      unknownLabel: "周の長さ",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、角ではなく辺の長さを聞いていること。書かれていない $2$ 辺 CD・DA は、書かれている $2$ 辺とどんな関係？",
        },
        {
          layer: 3,
          text: "図のように対角線 AC をひくと、AB $\\parallel$ DC の錯角で $\\angle BAC=\\angle DCA$（$1$ 本の弧）、AD $\\parallel$ BC の錯角で $\\angle BCA=\\angle DAC$（$2$ 本の弧）、AC は共通。$1$ 組の辺とその両端の角がそれぞれ等しいので $\\triangle ABC\\equiv\\triangle CDA$。だから赤い $2$ 辺は $\\mathrm{CD}=\\mathrm{AB}=7$、$\\mathrm{DA}=\\mathrm{BC}=10$。周は $2\\times(7+10)=34$ cm。答えは $34$ cm。平行四辺形の [対辺] は $2$ 組とも等しい——これも定義から合同で生えた性質。同じ合同から $\\angle B=\\angle D$ も出る（[対角] は等しい）。",
          figure: "<<MGH_37_2>>",
        },
      ],
      formulaPreview: "△ABC ≡ △CDA → CD = 7、DA = 10 → 2 × (7 + 10) = 34",
      figureMarker: "<<MGS_37_2>>",
      figureFolded: true,
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "平行四辺形 ABCD の対角線の交点を O とします。$\\mathrm{AC}=14$ cm、$\\mathrm{BD}=10$ cm、$\\mathrm{AB}=8$ cm のとき、$\\triangle$OAB の周の長さは何 cm でしょう？",
      answer: 20,
      unit: "cm",
      unknownLabel: "△OAB の周の長さ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で使った性質は、今も使える？ 何が加わった？",
        },
        {
          layer: 2,
          text: "前題に加わったのは、$2$ 本の対角線。O は、対角線 AC・BD のそれぞれを、どんなふうに分ける点？",
        },
        {
          layer: 3,
          text: "図の色のついた $\\triangle OAB$ と $\\triangle OCD$ で、$\\mathrm{AB}=\\mathrm{CD}$（前題の対辺）、AB $\\parallel$ DC の錯角で $\\angle OAB=\\angle OCD$、$\\angle OBA=\\angle ODC$。$1$ 組の辺とその両端の角がそれぞれ等しいので合同、だから $\\mathrm{OA}=\\mathrm{OC}$、$\\mathrm{OB}=\\mathrm{OD}$（赤い印）。平行四辺形の対角線は、それぞれの中点で交わる。$\\mathrm{OA}=14\\div2=7$、$\\mathrm{OB}=10\\div2=5$ で、周は $7+5+8=20$ cm。答えは $20$ cm。これで性質が $3$ つそろった——対辺、対角、対角線。どれも定義から合同で生えた。",
          figure: "<<MGH_37_3>>",
        },
      ],
      formulaPreview: "OA = 14 ÷ 2 = 7、OB = 10 ÷ 2 = 5 → 7 + 5 + 8 = 20",
      figureMarker: "<<MGS_37_3>>",
      figureFolded: true,
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "四角形 ABCD で、$\\mathrm{AB}=\\mathrm{CD}=6$ cm、$\\mathrm{AD}=\\mathrm{BC}=9$ cm、$\\angle A=70^\\circ$ です。**平行四辺形だとは書いていません**。$\\angle B$ は何度でしょう？",
      answer: 110,
      unit: "°",
      unknownLabel: "∠B の大きさ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "Step 2 と比べてみよう。Step 2 では何がわかっていて、何を出した？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "Step 2 と変わったのは、「平行」がどこにも書かれておらず、聞かれているのが角になったこと。わかっているのは、$2$ 組の対辺がそれぞれ等しいことと、$\\angle A$ の大きさ。",
        },
        {
          layer: 3,
          text: "図のように対角線 AC をひく。$\\triangle ABC$ と $\\triangle CDA$ で、$\\mathrm{AB}=\\mathrm{CD}$、$\\mathrm{BC}=\\mathrm{DA}$、AC は共通。$3$ 組の辺がそれぞれ等しいので合同。だから $\\angle BAC=\\angle DCA$（$1$ 本の弧・錯角が等しい→ AB $\\parallel$ DC）、$\\angle BCA=\\angle DAC$（$2$ 本の弧・錯角が等しい→ AD $\\parallel$ BC）。図の赤い矢印のとおり $2$ 組の対辺が平行なので、この四角形は平行四辺形。Step 1 と同じく $\\angle A+\\angle B=180^\\circ$ で、$\\angle B=180^\\circ-70^\\circ=110^\\circ$。答えは $110^\\circ$。Step 2 の性質「平行四辺形なら対辺が等しい」は、逆向き「対辺が $2$ 組とも等しいなら平行四辺形」も正しかった。逆が正しかった理由は、同じ合同（$\\triangle ABC\\equiv\\triangle CDA$）を反対からたどれたから。",
          figure: "<<MGH_37_4>>",
        },
      ],
      formulaPreview: "3 組の辺 → △ABC ≡ △CDA → 錯角が等しい → 平行四辺形 → ∠B = 180° − 70° = 110°",
      figureMarker: "<<MS37_SIDES>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "四角形 ABCD で、$\\mathrm{AD}\\parallel\\mathrm{BC}$、$\\mathrm{AB}=\\mathrm{DC}$、$\\angle B=73^\\circ$ です。この四角形が**平行四辺形でない**とき、$\\angle C$ は何度でしょう？",
      answer: 73,
      unit: "°",
      unknownLabel: "∠C の大きさ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では、条件から形が $1$ つに決まった。今の条件でも、形は $1$ つに決まる？",
        },
        {
          layer: 2,
          text: "前題では、$2$ 組の対辺がどちらも等しかった。前題と変わったのは、等しいとわかっているのが AB と DC の $1$ 組だけになり、もう $1$ 組の AD と BC は、長さではなく平行だとわかっていること。この条件を満たす四角形は、$1$ 種類だけ？",
        },
        {
          layer: 3,
          text: "AD $\\parallel$ BC で AB $=$ DC の四角形は $2$ 通りある。$1$ つは平行四辺形（このとき $\\angle C=180^\\circ-73^\\circ=107^\\circ$）。もう $1$ つは、D から辺 BC に向かって、AB とは逆向きに同じ長さだけ傾けた形——[等脚台形]（図の ABCD）。図の赤い線は、D を通り AB に平行な直線で、辺 BC との交点が E。四角形 ABED は平行四辺形なので $\\mathrm{DE}=\\mathrm{AB}=\\mathrm{DC}$。$\\triangle DEC$ は二等辺三角形なので $\\angle C=\\angle DEC=\\angle B$（同位角）$=73^\\circ$。答えは $73^\\circ$。「$1$ 組の対辺が平行で、他の $1$ 組の対辺が等しい」は、平行四辺形になるための条件**ではない**。逆が崩れた——等しい辺が平行な組と別の組だと、合同を組む三角形がそろわない。",
          figure: "<<MGH_37_5>>",
        },
      ],
      formulaPreview: "平行四辺形でない → 等脚台形 → ∠C = ∠B = 73°（平行四辺形なら 107°）",
      figureMarker: "<<MS37_TRAPEZOID>>",
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "平行四辺形 ABCD で、$\\mathrm{AB}=8$ cm、$\\mathrm{AD}=13$ cm です。$\\angle A$ の二等分線が辺 BC と交わる点を E とします。線分 EC の長さは何 cm でしょう？",
      answer: 5,
      unit: "cm",
      unknownLabel: "EC の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。Step 1 では、平行な $2$ 辺にはさまれた角を使った。今は何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "Step 1 と変わったのは、角の二等分線が平行な辺 BC にぶつかって、三角形 ABE ができたこと。三角形 ABE は、どんな三角形？",
        },
        {
          layer: 3,
          text: "AE は $\\angle A$ の二等分線なので $\\angle BAE=\\angle EAD$。AD $\\parallel$ BC の錯角で $\\angle EAD=\\angle AEB$（図の赤い角）。だから図の ● は $3$ つとも等しく、$\\angle BAE=\\angle BEA$。$\\triangle ABE$ は $2$ つの角が等しい二等辺三角形（系列36）で、$\\mathrm{BE}=\\mathrm{BA}=8$（赤い辺）。対辺 $\\mathrm{BC}=\\mathrm{AD}=13$ なので $\\mathrm{EC}=13-8=5$ cm。答えは $5$ cm。平行（錯角）と [角の二等分線] が出会うと、二等辺三角形ができる——この組み合わせは、山場でもう一度使う。",
          figure: "<<MGH_37_6>>",
        },
      ],
      formulaPreview: "∠BAE = ∠EAD = ∠AEB → BE = AB = 8 → EC = 13 − 8 = 5",
      figureMarker: "<<MGS_37_6>>",
      figureFolded: true,
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "$4$ つの辺が等しい四角形を [ひし形] といいます。ひし形は $2$ 組の対辺が等しいので平行四辺形で、対角線はたがいに垂直に交わります。対角線の長さが $12$ cm と $16$ cm のひし形の面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 96,
      unit: "cm²",
      unknownLabel: "ひし形の面積",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "Step 3 と比べてみよう。Step 3 でわかった対角線の性質は、今も使える？ 何が加わった？",
        },
        {
          layer: 2,
          text: "Step 3 に加わったのは、対角線が垂直に交わること。",
        },
        {
          layer: 3,
          text: "ひし形は平行四辺形なので、対角線はそれぞれの中点で交わる（Step 3）。半分の長さは $6$ cm と $8$ cm（図の赤い $2$ 本）。垂直に交わるので、ひし形は直角をはさむ $2$ 辺が $6$ cm と $8$ cm の直角三角形 $4$ つに分かれる。面積は $\\dfrac12\\times6\\times8\\times4=96\\ \\mathrm{cm}^2$。まとめると（対角線）$\\times$（対角線）$\\div2=12\\times16\\div2=96$——図の点線の長方形の半分。答えは $96\\ \\mathrm{cm}^2$。なぜ垂直か：$\\mathrm{AB}=\\mathrm{AD}$、$\\mathrm{OB}=\\mathrm{OD}$、AO は共通で $\\triangle ABO\\equiv\\triangle ADO$（$3$ 組の辺）。$\\angle AOB=\\angle AOD$ で、和が $180^\\circ$ だから $90^\\circ$ ずつ。",
          figure: "<<MGH_37_7>>",
        },
      ],
      formulaPreview: "12 × 16 ÷ 2 = 96",
      figureMarker: "<<MGS_37_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$4$ つの角が等しい四角形を [長方形] といいます。長方形 ABCD の対角線の交点を O とします。$\\angle AOB=64^\\circ$ のとき、$\\angle OAB$ は何度でしょう？",
      answer: 58,
      unit: "°",
      unknownLabel: "∠OAB の大きさ",
      variationFromPrevious: "same",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、ひし形が長方形になったこと。対角線に加わる性質も、前題の「垂直」とは別のものになる。",
        },
        {
          layer: 3,
          text: "$\\triangle ABC$ と $\\triangle DCB$ で、$\\mathrm{AB}=\\mathrm{DC}$（対辺）、$\\angle ABC=\\angle DCB=90^\\circ$、BC は共通。$2$ 組の辺とその間の角がそれぞれ等しいので合同、だから $\\mathrm{AC}=\\mathrm{DB}$。長方形の対角線は長さが等しい。対角線はそれぞれの中点で交わる（Step 3）ので、図の赤い $2$ 本は $\\mathrm{OA}=\\mathrm{OB}$。$\\triangle OAB$ は二等辺三角形で、$\\angle OAB=(180^\\circ-64^\\circ)\\div2=58^\\circ$。答えは $58^\\circ$。前題のひし形は「垂直」、長方形は「等しい長さ」——対角線のどの性質が足されるかで、特別な四角形の顔が分かれる。",
          figure: "<<MGH_37_8>>",
        },
      ],
      formulaPreview: "AC = DB → OA = OB → ∠OAB = (180° − 64°) ÷ 2 = 58°",
      figureMarker: "<<MGS_37_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "ある四角形の $2$ 本の対角線は、長さが等しく、垂直に交わり、たがいに相手を $2$ 等分しています。対角線の長さが $10$ cm のとき、この四角形の面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 50,
      unit: "cm²",
      unknownLabel: "四角形の面積",
      variationFromPrevious: "inverse",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "Step 7・8 と比べてみよう。Step 7・8 では、四角形の名前から対角線の性質を出した。今はどちら向き？",
        },
        {
          layer: 2,
          text: "Step 7・8 と変わったのは、向きが逆になったこと。対角線の性質だけがわかっていて、四角形の名前は書かれていない。「たがいに $2$ 等分」「垂直」「等しい」は、それぞれ何を決める？",
        },
        {
          layer: 3,
          text: "図のように、四角形を ABCD、対角線の交点を O とする。対角線がたがいに $2$ 等分しているので、まず平行四辺形（$\\triangle OAB\\equiv\\triangle OCD$：$2$ 組の辺とその間の角＝対頂角）。垂直に交わるので $4$ つの三角形はどれも合同で、赤い $4$ 辺が等しく、ひし形。長さが等しいので $\\mathrm{OA}=\\mathrm{OB}$ で、$4$ つの角がどれも $45^\\circ+45^\\circ=90^\\circ$、長方形でもある。長方形でありひし形でもあるので正方形。面積はひし形と同じく $10\\times10\\div2=50\\ \\mathrm{cm}^2$。答えは $50\\ \\mathrm{cm}^2$。$1$ 辺を $10$ cm と思って $100$ にしてしまうのはよくある誤り——図のとおり $10$ cm は対角線で、赤い辺ではない。",
          figure: "<<MGH_37_9>>",
        },
      ],
      formulaPreview: "2 等分 → 平行四辺形、垂直 → ひし形、等しい → 長方形 → 正方形。10 × 10 ÷ 2 = 50",
      figureMarker: "<<MGS_37_9>>",
      figureFolded: true,
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "平行四辺形 ABCD で、$\\mathrm{AB}=6$ cm、$\\mathrm{BC}=10$ cm です。$4$ つの角 $\\angle A$・$\\angle B$・$\\angle C$・$\\angle D$ の二等分線で囲まれる四角形は、長方形になります。この長方形の対角線の長さは何 cm でしょう？（$\\angle B$ の大きさは書いていません。）",
      answer: 4,
      unit: "cm",
      unknownLabel: "長方形の対角線の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "Step 6 と比べてみよう。Step 6 で効いた組み合わせは、今どこに何回現れている？",
        },
        {
          layer: 2,
          text: "Step 6 と変わったのは、二等分線が $1$ 本ではなく $4$ 本になり、聞かれているのが辺の一部ではなく、二等分線で囲まれた長方形の対角線になったこと。角の大きさが書かれていないのは、Step 6 と同じ。",
        },
        {
          layer: 3,
          text: "長方形になる理由：Step 1 から $\\angle A+\\angle B=180^\\circ$ なので、その半分どうしの和は $90^\\circ$。となり合う $2$ 本の二等分線は直角に交わる。次に長さ。図のように、$\\angle B$ の二等分線と辺 AD の交点を E、$\\angle D$ の二等分線と辺 BC の交点を G とする。Step 6 と同じ理由で $\\triangle ABE$ は二等辺三角形で $\\mathrm{AE}=\\mathrm{AB}=6$、$\\mathrm{ED}=10-6=4$。同じく $\\mathrm{CG}=\\mathrm{CD}=6$、$\\mathrm{BG}=10-6=4$。色のついた四角形 BGDE は、$1$ 組の対辺 BG と ED が平行で長さが等しいので平行四辺形。$\\angle A$ と $\\angle B$ の二等分線の交点 P は、二等辺三角形 ABE の頂角の二等分線が底辺 BE と交わる点なので BE の中点。同じく $\\angle C$ と $\\angle D$ の二等分線の交点 R は DG の中点。平行四辺形 BGDE の向かい合う辺 BE・GD の中点を結ぶ PR は、BG と平行で長さも等しく $4$ cm（図の赤い $3$ 本）。P と R は長方形の向かい合う頂点なので、対角線は $4$ cm。答えは $4$ cm。$\\angle B$ が何度でも、対角線は $\\mathrm{BC}-\\mathrm{AB}=10-6$ で決まる。",
          figure: "<<MGH_37_10>>",
        },
      ],
      formulaPreview: "AE = AB = 6 → ED = 4、BG = 4 → BGDE は平行四辺形 → PR = BG = 4",
      figureMarker: "<<MS37_BISECTORS>>",
    },
  ],
  derivation: `**中心の問い** ｜ 平行四辺形の性質（対辺・対角・対角線）は、逆向きにすると「平行四辺形になるための条件」になる。逆にしても正しいのはなぜで、どこで逆が崩れるのか？

────────

**定義はひとつだけ**

<<MS37_PARTS>>

四角形の向かい合う辺を [対辺]、向かい合う角を [対角] といいます。[平行四辺形] の定義は

> $2$ 組の対辺がそれぞれ平行な四角形

これだけです。「対辺が等しい」も「対角が等しい」も、定義には入っていません。それらは定義から**導いて出す**もの（定理）です。

**性質を導く——対角線で $2$ つに切る**

平行四辺形 ABCD に対角線 AC をひきます。AB $\\parallel$ DC の錯角で $\\angle BAC=\\angle DCA$、AD $\\parallel$ BC の錯角で $\\angle BCA=\\angle DAC$、AC は共通。$1$ 組の辺とその両端の角がそれぞれ等しいので

$$\\triangle ABC\\equiv\\triangle CDA$$

ここから一度に $2$ つ出ます。

- ［1］ $2$ 組の対辺はそれぞれ等しい（$\\mathrm{AB}=\\mathrm{CD}$、$\\mathrm{BC}=\\mathrm{DA}$）
- ［2］ $2$ 組の対角はそれぞれ等しい（$\\angle B=\\angle D$。対角線 BD で切れば $\\angle A=\\angle C$）

対角線の交点を O とすると、［1］ の $\\mathrm{AB}=\\mathrm{CD}$ と錯角 $2$ つから $\\triangle OAB\\equiv\\triangle OCD$。

- ［3］ 対角線はそれぞれの中点で交わる（$\\mathrm{OA}=\\mathrm{OC}$、$\\mathrm{OB}=\\mathrm{OD}$）

もう $1$ つ、Step 1 で使った「となり合う $2$ つの角の和は $180^\\circ$」も、平行線の同位角から出ました。

**ここが胚細胞**：平行四辺形の性質は、どれも「**対角線で切った $2$ つの三角形が合同**」から生えています。だから、**同じ合同を逆向きにたどれれば**、性質は「平行四辺形になるための条件」に裏返ります。

**逆向き——平行四辺形になるための条件**

四角形は、次のどれかが成り立てば平行四辺形です。

- ［1］ $2$ 組の対辺がそれぞれ等しい ⇒ $3$ 組の辺で $\\triangle ABC\\equiv\\triangle CDA$ ⇒ 錯角が等しい ⇒ $2$ 組の対辺が平行（Step 4）
- ［2］ $2$ 組の対角がそれぞれ等しい ⇒ 内角の和 $360^\\circ$ から $2\\angle A+2\\angle B=360^\\circ$、$\\angle A+\\angle B=180^\\circ$ ⇒ 辺 BA の延長と同位角を比べて AD $\\parallel$ BC。同じく AB $\\parallel$ DC
- ［3］ 対角線がそれぞれの中点で交わる ⇒ $2$ 組の辺とその間の角（対頂角）で $\\triangle OAB\\equiv\\triangle OCD$ ⇒ 錯角が等しい ⇒ 平行（Step 9 の最初の一歩）
- ［4］ $1$ 組の対辺が平行で、その長さが等しい（AD $\\parallel$ BC、$\\mathrm{AD}=\\mathrm{BC}$）⇒ 錯角と $2$ 辺で $\\triangle ABC\\equiv\\triangle CDA$ ⇒ AB $\\parallel$ DC（Step 10）

［2］ だけは合同ではなく、角の和で導きます。どれも、性質を導いたときの道を反対からたどっています。

<<MS37_SIDES>>

Step 4 の四角形は「平行」とはひとことも書かれていませんでしたが、［1］ から平行四辺形になり、となり合う角の和 $180^\\circ$ が使えました。

**どこで逆が崩れるか**

<<MS37_TRAPEZOID>>

「$1$ 組の対辺が平行で、**他の** $1$ 組の対辺が等しい」は条件になりません。AD $\\parallel$ BC、$\\mathrm{AB}=\\mathrm{DC}$ を満たす四角形は、平行四辺形のほかに [等脚台形] もあるからです（Step 5）。

崩れる理由は、合同が組めないことです。対角線 AC で切っても、$\\triangle ABC$ と $\\triangle CDA$ でわかっているのは $\\mathrm{AB}=\\mathrm{CD}$・AC 共通・$\\angle BCA=\\angle DAC$——等しい角が、等しい $2$ 辺の**間の角**になっていません。$2$ 辺と間でない $1$ 角では合同は決まらず、実際に $2$ 通りの形ができてしまいます。［4］ との違いは、等しい辺が「平行な組そのもの」か「別の組」かの $1$ 点だけです。

**同じ事実の $2$ つ目の道**：等脚台形で $\\angle B=\\angle C$ になることは、D を通り AB に平行な直線をひいて平行四辺形 ABED をつくると、$\\triangle DEC$ が二等辺三角形になることからも、A・D から辺 BC へ垂線をひいて直角三角形 $2$ つの合同（斜辺と他の $1$ 辺）を使うことからも、確かめられます。

**特別な四角形——対角線に性質を $1$ つ足す**

<<MS37_FAMILY>>

$4$ つの角が等しい四角形を [長方形]、$4$ つの辺が等しい四角形を [ひし形]、$4$ つの角も $4$ つの辺も等しい四角形を正方形といいます。長方形は $2$ 組の対角が等しく（条件 ［2］）、ひし形は $2$ 組の対辺が等しい（条件 ［1］）ので、どれも平行四辺形の特別な場合です。対角線には、平行四辺形の性質 ［3］ に $1$ つずつ足されます。

| 四角形 | 対角線の性質（平行四辺形の ［3］ に加えて） |
|---|---|
| 長方形 | 長さが等しい（Step 8） |
| ひし形 | 垂直に交わる（Step 7） |
| 正方形 | 長さが等しく、垂直に交わる（Step 9） |

逆向きにも読めます。平行四辺形で対角線の長さが等しければ長方形、垂直なら ひし形、両方なら正方形です。Step 9 は、対角線の性質だけから正方形にたどり着く問題でした。

**Step 10：$4$ 本の二等分線（山場）**

<<MS37_BISECTORS>>

となり合う $2$ つの角の和は $180^\\circ$ なので、その半分どうしの和は $90^\\circ$。$4$ 本の二等分線で囲まれた四角形は、$4$ つの角がどれも直角の長方形です。

その大きさは、$\\angle B$ の大きさを知らなくても決まります。$\\angle B$・$\\angle D$ の二等分線が辺 AD・BC と交わる点を E・G とすると、Step 6 の二等辺三角形から $\\mathrm{ED}=\\mathrm{BG}=10-6=4$。条件 ［4］ で四角形 BGDE は平行四辺形。長方形の向かい合う頂点 P・R は BE・GD の中点なので、$\\mathrm{PR}=\\mathrm{BG}=4$。

**同じ事実の $2$ つ目の道**：$\\angle B$ を $90^\\circ$ にした極端な場合——$6\\times10$ の長方形で確かめます。B を原点、BC を横軸、BA を縦軸にとると、二等分線は $45^\\circ$ の直線になり、$\\angle A$・$\\angle B$ の二等分線の交点は $(3,3)$、$\\angle C$・$\\angle D$ の二等分線の交点は $(7,3)$。距離は $7-3=4$ で、同じ $4$ cm になります。反対に $\\mathrm{AB}=\\mathrm{BC}$（ひし形）なら差は $0$ で、二等分線は $1$ 点で交わり、長方形はつぶれて消えます——ひし形の対角線が角の二等分線になっているからです。

────────

**もっと深く**

**紙に書くときの型（$1$ 例）**

Step 4 を証明として書くと、たとえば次のようになります。

> 四角形 ABCD に対角線 AC をひく。$\\triangle ABC$ と $\\triangle CDA$ において、仮定から $\\mathrm{AB}=\\mathrm{CD}$ ……①、$\\mathrm{BC}=\\mathrm{DA}$ ……②。AC は共通 ……③。①②③より、$3$ 組の辺がそれぞれ等しいから $\\triangle ABC\\equiv\\triangle CDA$。合同な図形の対応する角は等しいから $\\angle BAC=\\angle DCA$、$\\angle BCA=\\angle DAC$。錯角が等しいから AB $\\parallel$ DC、AD $\\parallel$ BC。$2$ 組の対辺がそれぞれ平行だから、四角形 ABCD は平行四辺形である。

**崩れる逆はほかにもある**

- 「対角線が垂直に交わる四角形」は平行四辺形とは限らない——たこ形（$\\mathrm{AB}=\\mathrm{AD}$、$\\mathrm{CB}=\\mathrm{CD}$ で、$\\mathrm{AB}\\ne\\mathrm{CB}$）は対角線が垂直だが、対辺は平行でない
- 「対角線の長さが等しい四角形」も平行四辺形とは限らない——等脚台形の対角線は長さが等しい
- 「$1$ 組の対辺が平行で、$1$ 組の対角が等しい」は、実は平行四辺形になるための条件になる（平行な $2$ 辺にはさまれたとなり合う角の和が $180^\\circ$ なので、もう $1$ 組の対角も等しくなり、［2］ に帰着する）

どれも「条件から形が $1$ つに決まるか」を、反例の形を $1$ つかいてみることで確かめられます。

**台形・平行四辺形の親子関係**

$1$ 組の対辺が平行な四角形を台形といいます。この定義では、平行四辺形も台形の特別な場合です。等脚台形を「平行でない $1$ 組の対辺が等しい台形」と決めるだけだと、平行四辺形は $1$ つも入らず、$2$ つの家は重なりません。教科書はこれに「長方形も等脚台形に含める」という約束を足しています（「底角が等しい台形」と決めたのと同じこと）。こうすると、長方形は平行四辺形でもあり等脚台形でもある、ちょうど $2$ つの家の重なりに入ります。定義の言葉の選び方で、図形の家系図の形が変わります。

**忘れても導ける**

平行四辺形の性質や条件を忘れたら、次の $1$ 本に戻ります。

1. 対角線をひいて、$2$ つの三角形に切る
2. 平行がわかっていれば錯角から、辺がわかっていれば辺から、合同を組む
3. 合同から、残りの辺・角・平行を読み取る

性質は「平行 → 合同 → 辺・角」、条件は「辺・角 → 合同 → 平行」。同じ合同を、どちら向きにたどるかの違いです。合同が組めないときは、逆が崩れていないか、反例の形を $1$ つかいてみます。

**この先の景色**

- 次の系列「平行線と面積（等積変形）」——平行な $2$ 辺のあいだで頂点をすべらせても面積は変わらない。平行四辺形の対辺が平行であることが、そのまま面積を運ぶレールになる
- 後半の系列「平行線と線分の比・中点連結定理」——三角形の $2$ 辺の中点を結ぶ線分が残りの辺に平行で半分になること。系列40 では相似から導くが、中点を結ぶ線分をその先へ同じ長さだけのばし、条件 ［3］・［4］ で平行四辺形を $2$ つつくっても証明できる
- 高校「角の二等分線と比」——Step 6・10 の「平行線と二等分線が出会うと二等辺三角形ができる」が、二等分線が向かいの辺を $2$ 辺の比に切ることの証明の要になる
- 高校「ベクトルという量（向きと大きさだけを取り出す）」——平行四辺形は「$2$ つの矢印の和」の形そのもの。条件 ［4］（$1$ 組の対辺が平行で長さが等しい）は、「$\\overrightarrow{\\mathrm{AD}}=\\overrightarrow{\\mathrm{BC}}$」の $1$ 行になる

**出典**

- 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学1 幾何編［中学1,2年生用］』数研出版
  — 第4章「三角形と四角形」3節「平行四辺形」の構成（対辺・対角の用語・定義・性質 $3$ つ・平行四辺形になるための条件・長方形・ひし形・正方形の定義と対角線の性質・台形と等脚台形）を参考。この系列では、性質と条件を「同じ合同を逆向きにたどる」の $1$ 本でつなぎ、逆が崩れる等脚台形を山の $1$ つに置いた。問題の値・場面はすべてオリジナル。

────────

**問いに戻ると**

「性質は逆向きにすると条件になる。逆にしても正しいのはなぜで、どこで逆が崩れるのか？」——平行四辺形の性質は、どれも対角線で切った $2$ つの三角形の合同から生えていました（Step 2・3）。だから、同じ合同を反対からたどれる組み合わせ（$2$ 組の対辺・$2$ 組の対角・対角線の中点・$1$ 組の対辺が平行で等しい）は、そのまま条件になります（Step 4・9・10）。崩れるのは、合同が組めないときです。「$1$ 組は平行・他の $1$ 組は等しい」では、等しい角が等しい $2$ 辺の間に来ず、平行四辺形と等脚台形の $2$ 通りの形ができてしまう（Step 5）。逆が正しいかどうかは、「条件から合同が組めて、形が $1$ つに決まるか」で見分けられます。次の系列では、平行四辺形の平行な $2$ 辺を、面積を運ぶレールとして使います。`,
};
