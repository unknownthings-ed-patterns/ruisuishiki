/**
 * 中学幾何の鎖 前半（体系数学1 幾何編）系列35：三角形の合同と証明のしくみ。
 *
 * 背骨設計：docs/middle_geo_taikei1_design.md §0（D1〜D8）・§1・「系列35」（Opus 5.5・2026-12-13）。
 * お手本 mirror：seriesMiddleSqrt20.ts（中学の鎖の書き方）・seriesMiddleGeo29.ts（兄弟系列の図の書き方）。
 *
 * 前半のハブ胚細胞：「図形の性質は、『動かしても変わらないもの（長さ・角）』と『等しい距離』『平行』
 * という少数の約束から、定義→定理の順に生えてくる」。系列35 はその道具立て＝「3 つそろえば 1 つに決まる」
 * （合同条件）と、決まったことを根拠にして次を言う（証明）。
 * 証明の 3 住所（D2）：① 合同条件がなぜ成り立つか＝derivation（描き方が 1 通り）／② 証明の関節＝step
 * （対応する角・辺の値、使う条件の番号、角の和から等しい角を作る）／③ 作文＝採点しない（derivation「もっと深く」に 1 例）。
 *
 * 図：<<MS35_PAIR>>（step1）・<<MS35_AMBIGUOUS>>（step3・質的変化）・<<MS35_TRAPEZOID>>（step4）・
 *     <<MS35_HOURGLASS>>（step6）・<<MS35_TWO_EQUILATERAL>>（step7）・<<MS35_BISECTOR>>（step8）・
 *     <<MS35_CROSSING>>（step10）。step4・6・7・8 は条件図（裁定①）。
 *     <<MS35_THREE_CONDITIONS>>・<<MS35_PROOF_FLOW>> は derivation と辞書（合同条件・仮定・結論・証明）。
 *
 * 背骨から変えた点（目録 inventory_ch3_4.md 第3章 1〜4 節・確認・演習の全文と照合して）：
 *   step1  ∠B＝40°・∠A＝80° → 37°・82°（40°・80° は本の練習1 の値）。背骨の「AB＝DE＝5、BC＝EF＝7」は
 *          ∠B＝40° と ∠A を同時に与えると矛盾する（5・7・40° なら ∠A≒85.3°）ので、長さの数値は外して印だけにした。
 *   step3  ∠B＝40° → 34°（40° は本の確認1・練習1 に頻出）。答え 2 は不変（8 sin34°≒4.47 < 6 < 8）。
 *   step4  背骨の「AB＝AD、CB＝CD のたこ形」は本の例2（AB＝AC、BD＝CD）と同じ設定、step8 の OPRQ ともたこ形が重なる
 *          → 「辺 BC を共有し、AB＝DC・AC＝DB（対応が B↔C と入れかわる）」の形に変え、∠ABC＝64°・答え 64。
 *   step5  45°・75° → 47°・76°（答え 60 → 57。60° は正三角形の角と紛れるため）。
 *   step8  ∠AOB＝86° → 58°（86° は本の例題3 の値）。答え 43 → 29。
 *   step9  AB＝10 → 14（答え 5 → 7）。
 *   step10 「鋭角」60° → ∠BPD＝120°。本の第4章 練習8（2 辺の外側の正三角形、∠PRQ＝60°）と問いの値が同じになるのを避け、
 *          あわせて「60° と答えたくなる」素朴な読みが外れる値（Q1）にした。
 *   step6  本の練習21（平行線の砂時計で BO＝CO を証明）と設定が同じ。背骨の判断どおり問いを長さ CD に変えて残した。
 *   step8  OPRQ は本 p.86〜87 の証明の例と同じ題材（作図の根拠）。背骨どおり値で問い、角と比率を変えた。
 *          derivation の証明の作文例は本と重ならないよう step6 の砂時計を使った。
 *
 * 縦の鎖（D7）：下＝e5_congruent_figures_01（合同な図形）・系列29（移動）・系列30（作図）・系列34（平行線と角）。
 * 上＝系列36（二等辺三角形）・系列37（平行四辺形）・系列39（相似）。高校＝正弦定理と外接円（2 辺と 1 角で 2 通り）。
 *
 * 出典: 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学1 幾何編［中学1,2年生用］』数研出版
 * 第3章 3節「三角形の合同」・4節「証明」の節構成を参考。問題の値と図の設定はすべてオリジナル。
 */

import type { LearnerSeries } from "./types";

/** MA35: 三角形の合同と証明のしくみ。 */
export const MG_CONGRUENCE_SERIES: LearnerSeries = {
  id: "middle_geo_congruence_01",
  showComparedFigure: true,
  title: "三角形の合同と証明のしくみ",
  subtitle:
    "三角形の $6$ つの辺と角のうち、$3$ つで形が $1$ つに決まる組と、決まらない組がある。決まる組（合同条件）を見つけると、見えない角や長さが「対応するから等しい」と言える——それが証明の道具になる。正三角形 $2$ つの交わる角まで $10$ 問。",
  patternId: "MA35",
  unit: "middle",
  revelationLabel:
    "3 組の辺／2 組の辺とその間の角／1 組の辺とその両端の角——このどれかがそろえば、三角形は 1 通りにしか描けない。だから 2 つの三角形は重なり、対応する残りの辺と角まで等しいと言える。2 辺とその間でない角では、2 通り描けることがある",
  drivingQuestion:
    "三角形の $6$ つの辺と角のうち、どの $3$ つがそろえば形が $1$ つに決まり、どの $3$ つでは決まらないのか？——そして「$1$ つに決まる」ことが、なぜ証明の道具になるのか？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "図の $\\triangle ABC$ と $\\triangle DEF$ で、$AB=DE$、$BC=EF$、$\\angle B=\\angle E=37°$ です。$\\angle A=82°$ のとき、$\\angle D$ は何度でしょう？",
      answer: 82,
      unit: "°",
      unknownLabel: "∠D の大きさ",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "$2$ つの辺の長さと、その $2$ 辺にはさまれた角が決まっている三角形を描くと、何通り描ける？ そう描いた $2$ つの三角形は、[合同] と言える？",
        },
        {
          layer: 2,
          text: "$\\triangle DEF$ を動かして $\\triangle ABC$ に重ねてみよう。E を B に、辺 EF を辺 BC に重ねると、辺 ED はどこに重なる？",
        },
        {
          layer: 3,
          text: "図の △DEF を △ABC に重ねる。等しいのは、赤い $2$ 辺と、その間の角 $37°$。E を B に、EF を BC に重ねる。$EF=BC$ なので F は C にぴったり重なる。$\\angle E=\\angle B$ なので辺 ED は辺 BA と同じ向きに重なり、$ED=BA$ なので D は A に重なる。$3$ つの頂点が全部重なったので、$\\triangle DEF$ と $\\triangle ABC$ は合同。重なった角 $\\angle D$ と $\\angle A$ は等しく、答えは $82°$。「$2$ 辺とその間の角」がそろうと三角形は $1$ 通りにしか描けない——だから重なり、問題に書いていない $\\angle D$ まで決まった。$1$ つに決まることが、見えない角を言い当てる道具になる。",
          figure: "<<MGH_35_1>>",
        },
      ],
      formulaPreview: "AB＝DE、BC＝EF、∠B＝∠E → 重なる → ∠D＝∠A＝82°",
      figureMarker: "<<MS35_PAIR>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "三角形は、次のどれか $1$ つがそろえば $1$ 通りに決まります。\n\n① $3$ 組の辺がそれぞれ等しい\n\n② $2$ 組の辺とその間の角がそれぞれ等しい\n\n③ $1$ 組の辺とその両端の角がそれぞれ等しい\n\n図の $\\triangle ABC$ と $\\triangle DEF$ では、$AB=DE$、$BC=EF$、$\\angle B=\\angle E$ です。この $2$ つが合同と言えるのは、①〜③のどれによるものでしょう？ 番号を数字（$1$・$2$・$3$）で答えましょう。",
      answer: 2,
      unit: "",
      unknownLabel: "条件の番号",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で重ねるときに使った「等しいもの」は、①〜③のどれと同じ顔ぶれ？",
        },
        {
          layer: 2,
          text: "前題で等しかったのは、辺 $2$ 組と角 $1$ 組。その角は、等しい $2$ 辺のあいだにある？ それとも外れたところにある？",
        },
        {
          layer: 3,
          text: "前題で等しかったのは $AB=DE$、$BC=EF$、$\\angle B=\\angle E$。図のように、$\\angle B$ は赤い $2$ 辺 AB と BC にはさまれた角なので、「$2$ 組の辺とその間の角」。答えは $2$。①〜③を [合同条件] という。合同条件は、「その $3$ つで描くと $1$ 通りにしか描けない」組の一覧になっている。",
          figure: "<<MGH_35_2>>",
        },
      ],
      formulaPreview: "辺・角・辺（角が 2 辺の間）→ ②",
      figureMarker: "<<MGS_35_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "$AB=8$ cm、$AC=6$ cm、$\\angle B=34°$ の $\\triangle ABC$ を描きます。形のちがう（合同でない）三角形は、何通り描けるでしょう？",
      answer: 2,
      unit: "通り",
      unknownLabel: "描ける三角形の数",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。ここでも辺 $2$ 組と角 $1$ 組。前題と何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、角の場所。$\\angle B$ は、長さのわかっている $2$ 辺 AB・AC のあいだにある角？ 辺 AC は、どこからどこまで届けばいい？",
        },
        {
          layer: 3,
          text: "B から横に直線をひき、$34°$ の向きに $BA=8$ cm をとって A を決める。C はその直線の上で、A から $6$ cm の点。A を中心に半径 $6$ cm の円をかくと、A から直線 BC への垂線の長さ（$8$ cm より短く、図で測ると $4.5$ cm ほど）より $6$ cm のほうが長く、しかも $AB=8$ cm より短いので、円は B の右側で直線と $2$ 回交わる。だから C は図の C と C′ の $2$ か所にとれて、形のちがう三角形が $2$ 通り描ける。答えは $2$。前題とちがい、$\\angle B$ は $2$ 辺 AB・AC のあいだにない。「$2$ 辺とその間で**ない**角」がそろっても、形は $1$ つに決まらない——合同条件の一覧にこの組が入っていないのは、このため。",
          figure: "<<MGH_35_3>>",
        },
      ],
      formulaPreview: "A 中心・半径 6 cm の円が直線と 2 回交わる → 2 通り",
      figureMarker: "<<MS35_AMBIGUOUS>>",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "図のように、辺 BC を共有する $\\triangle ABC$ と $\\triangle DCB$ があり、A と D は直線 BC の同じ側にあります。$AB=DC$、$AC=DB$、$\\angle ABC=64°$ のとき、$\\angle DCB$ は何度でしょう？",
      answer: 64,
      unit: "°",
      unknownLabel: "∠DCB の大きさ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。$2$ つの三角形で等しいとわかっている辺は何組？ Step 1 と同じだけ、そろっている？",
        },
        {
          layer: 2,
          text: "Step 1 と変わったのは、等しいと書かれていない辺 BC が、$2$ つの三角形の両方に入っていること。$\\triangle ABC$ の辺 BC と、$\\triangle DCB$ の辺 CB は、どんな関係？",
        },
        {
          layer: 3,
          text: "$\\triangle ABC$ と $\\triangle DCB$ で、$AB=DC$、$AC=DB$、そして $BC=CB$（図の赤い線。両方に入っている共通な辺）。$3$ 組の辺がそれぞれ等しいので、合同条件①で $\\triangle ABC\\equiv\\triangle DCB$。対応は A↔D、B↔C、C↔B と入れかわっている。$\\angle ABC$ に対応するのは $\\angle DCB$ なので、$\\angle DCB=64°$。答えは $64$。問題文に書かれていない「共通な辺」が、$3$ つ目の条件になった。辺 $3$ 組がそろえば三角形は $1$ 通り——だから見えない角まで決まる。",
          figure: "<<MGH_35_4>>",
        },
      ],
      formulaPreview: "AB＝DC、AC＝DB、BC 共通 → ① → ∠DCB＝∠ABC＝64°",
      figureMarker: "<<MS35_TRAPEZOID>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "$\\triangle ABC$ と $\\triangle DEF$ で、$AB=DE$、$\\angle A=\\angle D=47°$、$\\angle C=\\angle F=76°$ です。合同条件③「$1$ 組の辺とその両端の角」で $\\triangle ABC\\equiv\\triangle DEF$ と言うには、辺 AB の両端の角 $\\angle A$ と $\\angle B$ について、$\\angle B=\\angle E$ がわかればよい。$\\angle E$ は何度でしょう？",
      answer: 57,
      unit: "°",
      unknownLabel: "∠E の大きさ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題は、そろっているものから「合同だ」と言った。今は、向きがどう変わった？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、言いたい結論が先にあって、そのために足りないものを探す向きになったこと。$\\triangle DEF$ の $3$ つの角のうち、$2$ つはもうわかっている。",
        },
        {
          layer: 3,
          text: "三角形の角の和は $180°$ なので $\\angle E=180°-47°-76°=57°$。同じく $\\angle B=180°-47°-76°=57°$ で、$\\angle B=\\angle E$。これで、図の赤いところ「辺 AB と DE、その両端の角 $\\angle A=\\angle D$、$\\angle B=\\angle E$」がそろい、合同条件③で $\\triangle ABC\\equiv\\triangle DEF$。答えは $57$。証明では、結論から逆にたどって「何がわかればよいか」を先に決めると道が見える。ただし、$3$ つの角が等しいだけでは合同とは言えない（大きさのちがう同じ形がいくらでも描ける）。辺が $1$ 組も入っていない組は、形を $1$ つに決めない。",
          figure: "<<MGH_35_5>>",
        },
      ],
      formulaPreview: "∠E ＝ 180° − 47° − 76° ＝ 57°（∠B も 57°）→ ③",
      figureMarker: "<<MGS_35_5>>",
      figureFolded: true,
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "図のように、$AB\\parallel CD$ で、線分 AD と線分 BC が点 M で交わっています。M は線分 AD の中点です。$AB=9$ cm のとき、CD は何 cm でしょう？",
      answer: 9,
      unit: "cm",
      unknownLabel: "CD の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題は「辺 $1$ 組とその両端の角」をそろえにいった。ここで CD を辺にもつ三角形と、AB を辺にもつ三角形は、どれだけそろっている？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、等しい角が数で書かれていないこと。M で交わる $2$ 本の線分がつくる角と、平行線にはさまれた角に目を向けると？",
        },
        {
          layer: 3,
          text: "$\\triangle ABM$ と $\\triangle DCM$ で、$AM=DM$（M は中点）。$\\angle AMB=\\angle DMC$（対頂角）。$AB\\parallel CD$ なので $\\angle BAM=\\angle CDM$（錯角）。図の赤い印のとおり、辺 AM と DM、その両端の角が等しいので、合同条件③で $\\triangle ABM\\equiv\\triangle DCM$。対応する辺 $CD=AB=9$ cm。答えは $9$。系列34 の対頂角と錯角が、合同条件の「等しい角」を作った。平行と中点の $2$ つの約束だけで、測っていない CD が決まる。",
          figure: "<<MGH_35_6>>",
        },
      ],
      formulaPreview: "AM＝DM、対頂角、錯角 → ③ → CD＝AB＝9 cm",
      figureMarker: "<<MS35_HOURGLASS>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "図のように、点 B、C、D がこの順に一直線上にあり、$\\triangle ABC$ と $\\triangle ECD$ は直線の同じ側にある正三角形です。$BE=11$ cm のとき、AD は何 cm でしょう？",
      answer: 11,
      unit: "cm",
      unknownLabel: "AD の長さ",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "Step 1 と比べてみよう。BE を辺にもつ三角形と、AD を辺にもつ三角形を探すと、Step 1 と同じ形でそろっていない？",
        },
        {
          layer: 2,
          text: "Step 1 と変わったのは、「間の角」が等しいことを、数ではなく角のたし算で言わなければならないこと。$\\angle BCE$ と $\\angle ACD$ は、どちらも $\\angle ACE$ に何をたした角？",
        },
        {
          layer: 3,
          text: "図の $\\triangle BCE$（青）と $\\triangle ACD$（赤）で、$BC=AC$（正三角形 ABC の辺）、$CE=CD$（正三角形 ECD の辺）。$\\angle BCE=\\angle BCA+\\angle ACE=60°+\\angle ACE$、$\\angle ACD=\\angle ACE+\\angle ECD=\\angle ACE+60°$ なので $\\angle BCE=\\angle ACD$。$2$ 組の辺とその間の角が等しいので、合同条件②で $\\triangle BCE\\equiv\\triangle ACD$。対応する辺 $AD=BE=11$ cm。答えは $11$。$\\angle ACE$ がいくつかわからなくても、「同じものに $60°$ をたした」だけで等しいと言えた。BC・CD の長さが変わっても、この合同はくずれない。",
          figure: "<<MGH_35_7>>",
        },
      ],
      formulaPreview: "BC＝AC、CE＝CD、∠BCE＝60°＋∠ACE＝∠ACD → ② → AD＝BE＝11 cm",
      figureMarker: "<<MS35_TWO_EQUILATERAL>>",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "系列30 の角の二等分線の作図です。$\\angle AOB=58°$。O を中心とする円が OA、OB と交わる点を P、Q とし（$OP=OQ$）、P、Q を中心とする同じ半径の円の交点を R とします（$PR=QR$）。$\\angle POR$ は何度でしょう？",
      answer: 29,
      unit: "°",
      unknownLabel: "∠POR の大きさ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "Step 4 と比べてみよう。何が同じで、何が違う？ Step 4 で効いた見方は、ここでもそのまま効く？",
        },
        {
          layer: 2,
          text: "Step 4 と変わったのは、合同が言えたあと、対応する $2$ つの角の和のほうがわかっていること。",
        },
        {
          layer: 3,
          text: "$\\triangle OPR$ と $\\triangle OQR$ で、$OP=OQ$、$PR=QR$、OR は共通（図の赤い線）。合同条件①で $\\triangle OPR\\equiv\\triangle OQR$。対応する角 $\\angle POR=\\angle QOR$。$2$ つ合わせて $\\angle AOB=58°$ なので、$\\angle POR=58°\\div 2=29°$。答えは $29$。作図の手順は「等しい長さを $2$ 回写す」だけ。それで角がちょうど $2$ 等分されるのは、合同条件①で $2$ つの三角形が $1$ 通りに決まり、重なるから——作図が正しい理由も、合同から言える。",
          figure: "<<MGH_35_8>>",
        },
      ],
      formulaPreview: "OP＝OQ、PR＝QR、OR 共通 → ① → ∠POR＝58°÷2＝29°",
      figureMarker: "<<MS35_BISECTOR>>",
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "$AB=14$ cm、$\\angle B=30°$ の $\\triangle ABC$ を描きます。辺 AC の長さによって、条件にあう三角形が $2$ 通り描けたり、$1$ つも描けなかったりします。条件にあう三角形がちょうど $1$ 通りに決まる AC の長さのうち、$14$ cm より短いものは何 cm でしょう？",
      answer: 7,
      unit: "cm",
      unknownLabel: "AC の長さ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "Step 3 と比べてみよう。Step 3 は AC の長さから「何通り」を数えた。今はその向きがどうなった？",
        },
        {
          layer: 2,
          text: "Step 3 と変わったのは、「何通り」が先に $1$ 通りと決められていて、AC を探す向きになったこと。",
        },
        {
          layer: 3,
          text: "A を中心とする円が直線 BC に $1$ 点だけでふれるのは、半径 AC が A から直線 BC への垂線の長さと等しいとき。図の赤い線がそのときの AC。$\\angle C=90°$ で、$\\angle B=30°$ の直角三角形。$30°$・$60°$・$90°$ の三角形は、図の点線のように折り返すと正三角形になる、ちょうど半分の形なので、$AC$（$30°$ の向かいの辺）は斜辺 AB の半分。$AC=14\\div 2=7$ cm。答えは $7$。AC がこれより短いと三角形は描けず、$7$ cm より長く $14$ cm より短いと $2$ 通り描ける。「$2$ 辺とその間でない角」は、ちょうど境目でだけ形を $1$ つに決める。",
          figure: "<<MGH_35_9>>",
        },
      ],
      formulaPreview: "円が直線にふれる → ∠C＝90° → AC＝14÷2＝7 cm",
      figureMarker: "<<MGS_35_9>>",
      figureFolded: true,
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "図のように、点 B、C、D がこの順に一直線上にあり、$\\triangle ABC$ と $\\triangle ECD$ は直線の同じ側にある正三角形です。線分 AD と線分 BE の交点を P とします。$\\angle BPD$ は何度でしょう？（BC、CD の長さは決めていません）",
      answer: 120,
      unit: "°",
      unknownLabel: "∠BPD の大きさ",
      variationFromPrevious: "composite",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で合同と言えた $2$ つの三角形から、長さのほかに、何が等しいとわかる？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、知りたいものが、合同な $2$ つの三角形の外にある角 $\\angle BPD$ になったこと。$\\triangle PBD$ の残り $2$ つの角は、合同な三角形のどの角と同じ？",
        },
        {
          layer: 3,
          text: "前題で $\\triangle BCE\\equiv\\triangle ACD$ なので、対応する角 $\\angle CBE=\\angle CAD$（図の B と A の赤い弧）。赤い $\\triangle PBD$ で、$\\angle PBD=\\angle CBE=\\angle CAD$、$\\angle PDB=\\angle ADC$。$\\triangle ACD$ の角の和から $\\angle CAD+\\angle ADC=180°-\\angle ACD$。$\\angle ACD=\\angle ACE+60°$ で、一直線の $180°$ を $60°$・$\\angle ACE$・$60°$ で分けているので $\\angle ACE=60°$、$\\angle ACD=120°$。よって $\\angle PBD+\\angle PDB=60°$、$\\angle BPD=180°-60°=120°$。答えは $120$。正三角形が $2$ つで「$60°$」と答えたくなるが、それは $\\angle BPD$ の外側（となり）の角。BC・CD の長さによらず $120°$——合同で決まった角が、長さを変えても動かない角を作った。",
          figure: "<<MGH_35_10>>",
        },
      ],
      formulaPreview: "∠PBD＋∠PDB＝∠CAD＋∠ADC＝180°−120°＝60° → ∠BPD＝120°",
      figureMarker: "<<MS35_CROSSING>>",
    },
  ],
  derivation: `**中心の問い** ｜ 三角形の $6$ つの辺と角のうち、どの $3$ つがそろえば形が $1$ つに決まり、どの $3$ つでは決まらないのか？——そして「$1$ つに決まる」ことが、なぜ証明の道具になるのか？

────────

**$6$ つ全部をくらべなくてよい**

<<MS35_PAIR>>

[合同] な $2$ つの三角形は、動かすとぴったり重なり、対応する $3$ 組の辺と $3$ 組の角がすべて等しくなります。けれども、$6$ つ全部を確かめる必要はありません。小学校で合同な三角形をかいたとき、$3$ つの長さや角だけで描けました。

$3$ つで描けて、しかも**描き方が $1$ 通りしかない**なら、同じ $3$ つをもつ三角形はどれも重なるはずです。描き方が $1$ 通りに決まる $3$ つの組が、次の [合同条件] です。

<<MS35_THREE_CONDITIONS>>

- ① $3$ 組の辺がそれぞれ等しい
- ② $2$ 組の辺とその間の角がそれぞれ等しい
- ③ $1$ 組の辺とその両端の角がそれぞれ等しい

**ここが胚細胞**：「その $3$ つで描くと $1$ 通りにしか描けない」から「その $3$ つが等しい三角形は重なる」が出て、重なるから「対応する残りの辺と角も等しい」が出ます。合同条件は、描き方の一意性を、等しさの道具に言いかえたものです。

**忘れても導ける——合同条件はなぜその $3$ つか**

合同条件の一覧を忘れたら、「描いてみて、$1$ 通りか」を確かめればよいのです。

- ① $3$ 辺：辺 BC を引き、B を中心に半径 AB、C を中心に半径 AC の円をかく。$2$ つの円は BC の片側で $1$ 点だけで交わるので、A は $1$ か所（反対側の点は裏返しで重なる）
- ② $2$ 辺とその間の角：辺 BC を引き、B に角をとって、その向きに長さ AB をとる。A の位置は $1$ か所（Step 1 の重ね方）
- ③ $1$ 辺とその両端の角：辺 BC を引き、B と C で角をとった $2$ 本の半直線は $1$ 点で交わる。A は $1$ か所（Step 6）

**決まらない組（Step 3・5・9）**

- **$2$ 辺とその間でない角**：B に角をとった向きの直線の上に C を探すと、A を中心とする円が直線と $2$ 回交わることがある。Step 3（$AB=8$、$AC=6$、$\\angle B=34°$）は $2$ 通り。円がちょうど直線にふれるときだけ $1$ 通りで、Step 9 はその境目（$\\angle C=90°$）
- **$3$ つの角**：大きさのちがう同じ形がいくらでも描ける。角の和が $180°$ なので、$3$ つ目の角はじつは新しい情報をもっていない。この「形は同じで大きさがちがう」関係は、系列39 の相似につながる

<<MS35_AMBIGUOUS>>

**証明のしくみ——$1$ つに決まることを根拠にする**

<<MS35_PROOF_FLOW>>

「○○ならば△△」の○○を [仮定]、△△を [結論] といいます。仮定から出発し、すでに正しいとわかっている事柄（根拠）だけを使って結論を導くことを [証明] といいます。

合同をつかう証明は、たいてい次の $2$ 段です。

1. 仮定から、$2$ つの三角形で合同条件の $3$ つをそろえる（根拠：対頂角・錯角・共通な辺・角のたし算など）
2. 合同から、対応する辺や角が等しいと言う（根拠：合同な図形の性質）

この系列の step は、その「関節」を値で確かめてきました。

- **共通な辺**（Step 4・8）：問題文に書いていない辺が $3$ つ目の条件になる。対応が B↔C と入れかわることもある
- **対頂角と錯角**（Step 6）：系列34 の角の性質が、等しい角を作る
- **同じものに同じだけたす**（Step 7）：$\\angle BCE=60°+\\angle ACE=\\angle ACD$。角の大きさがわからなくても等しいと言える
- **結論から逆にたどる**（Step 5）：言いたい合同のために、何がわかればよいかを先に決める
- **作図が正しい理由**（Step 8）：角の二等分線の作図は「等しい長さを $2$ 回写す」だけ。合同条件①で $\\triangle OPR\\equiv\\triangle OQR$ となるので、角がちょうど $2$ 等分される

**Step 10：長さを変えても動かない角（山場）**

<<MS35_CROSSING>>

正三角形 ABC・ECD の大きさをどう変えても、Step 7 の合同 $\\triangle BCE\\equiv\\triangle ACD$ はくずれません。だから $\\angle CBE=\\angle CAD$ もいつも成り立ち、$\\triangle PBD$ の $2$ つの角の和は $\\triangle ACD$ の $2$ つの角の和（$180°-120°=60°$）と同じ。$\\angle BPD=120°$ です。

**同じ事実の $2$ つ目の道**：$\\triangle ACD$ を、C を中心に $60°$ 回すと、A は B に、D は E に重なります（$CA=CB$、$CD=CE$ で、どちらも $60°$ ずつ回る）。回転移動（系列29）では、図形のどの部分も同じ角だけ向きを変えるので、もとの線分 AD と移った線分 BE のなす角は、回した角と同じ $60°$。直線 AD と BE が $60°$ で交わるので、そのとなりの $\\angle BPD$ は $180°-60°=120°$。合同を、「回すと重なる」と見ても同じ角に着きます。

────────

**もっと深く**

**証明を紙に書くときの型（$1$ 例）**

Step 6 を、紙に書く形にすると次のようになります（ここは採点しません。形を見ておくだけ）。

> $\\triangle ABM$ と $\\triangle DCM$ において
> 仮定から　$AM=DM$　……(1)
> 対頂角は等しいから　$\\angle AMB=\\angle DMC$　……(2)
> $AB\\parallel CD$ で、錯角は等しいから　$\\angle BAM=\\angle CDM$　……(3)
> (1)、(2)、(3) より、$1$ 組の辺とその両端の角がそれぞれ等しいから　$\\triangle ABM\\equiv\\triangle DCM$
> 合同な図形では、対応する辺の長さは等しいから　$AB=DC$

どの三角形に目をつけるか、等しいものを $1$ つずつ根拠つきで並べる、使った合同条件を書く、最後に結論——という順です。記号 $\\equiv$ を使うときは、対応する頂点を同じ順に並べます（$\\triangle ABM\\equiv\\triangle DCM$ で A↔D、B↔C、M↔M）。

**定義と定理**

「$2$ 辺が等しい三角形を二等辺三角形という」のように、ことばの意味をはっきり決めたものを **定義**、証明された事柄のうちよく使われるものを **定理** といいます。対頂角が等しいこと、三角形の角の和が $180°$ であること、合同条件——どれも、この先の証明の根拠として使える定理です。

**四角形には「$4$ 辺」の合同条件がない**

$4$ 組の辺が等しくても、四角形はちょうつがいのように形を変えられます（ひし形を押しつぶすと、辺の長さはそのままで角が変わる）。三角形が「$3$ 辺で $1$ 通り」に決まるのは特別なことで、だから橋やタワーの骨組みは三角形で組まれます。

────────

**この先の景色**

- 系列36「二等辺三角形と直角三角形」——「$2$ 辺が等しい」から底角が等しいことを、合同で導く。直角三角形には、斜辺を使った合同条件が加わる（Step 9 の「$2$ 辺とその間でない角」が、直角のときだけ $1$ 通りに決まることと同じ理由）
- 系列37「平行四辺形と特別な四角形」——対角線で $2$ つに分けた三角形の合同から、対辺・対角が等しいことを導く
- 系列39「相似」——Step 5 の「$3$ つの角が等しい」は、合同にはならないが相似にはなる。「等しい」を「比が等しい」に広げる
- 高校「正弦定理と外接円」——Step 3 の「$2$ 辺とその間でない角で $2$ 通り」が、正弦定理で角を求めるとき $2$ つの答えになる場面として、もう一度現れる

**出典**

- 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学1 幾何編［中学1,2年生用］』数研出版
  — 第3章 3節「三角形の合同」（合同な図形の性質・三角形の合同条件・合同条件の使い方）と 4節「証明」（仮定と結論・証明のしくみと手順・結論から逆にたどる方針・定義と定理）の構成を参考。この系列では、合同条件を「描き方が $1$ 通りに決まる組」として導き、証明の関節を値で問う形に組みかえた。問題の値と図の設定はすべてオリジナル。

────────

**問いに戻ると**

「どの $3$ つがそろえば形が $1$ つに決まり、どの $3$ つでは決まらないのか？ そして、なぜそれが証明の道具になるのか？」——$3$ 辺、$2$ 辺とその間の角、$1$ 辺とその両端の角。この $3$ つの組だけが、三角形を $1$ 通りにしか描かせません（Step 1・2）。$2$ 辺とその間でない角では $2$ 通り描けることがあり（Step 3）、ちょうど境目でだけ $1$ 通りになる（Step 9）。$3$ つの角では大きさが決まらない（Step 5）。$1$ 通りにしか描けないからこそ、条件のそろった $2$ つの三角形は重なり、問題に書かれていない角や長さまで「対応するから等しい」と言えました（Step 4・6・7・8）。そうして決まった角は、図形の大きさを変えても動かない（Step 10）。「$1$ つに決まる」は、見えないものを、測らずに言い当てるための根拠なのです。`,
};
