/**
 * 中学幾何の鎖 前半（体系数学1 幾何編）系列38：平行線と面積（等積変形）。
 *
 * 背骨設計：docs/middle_geo_taikei1_design.md §0（D1〜D8）・§1・「系列38」（Opus 5.5・2026-12-13）。
 * お手本 mirror：seriesMiddleSqrt20.ts（中学の鎖の書き方・ヘッダ・出典）。
 *
 * 前半のハブ胚細胞：「図形の性質は、少数の約束から定義→定理の順に生えてくる。紙で確かめた事実を、
 * 約束だけから導き直せる」。系列38 はその面積版＝三角形の面積は「底辺 × 高さ ÷ 2」ひとつ。
 * 高さは「頂点から底辺の直線までの距離」なので、頂点を底辺に平行な直線の上ですべらせても面積は変わらない。
 * 形も周の長さも変わるのに面積だけが残る——この動かし方で、どんな多角形も三角形に戻せる。
 *
 * 図：<<MS38_SLIDE>>（step1）・<<MS38_TRAPEZOID>>（step4）・<<MS38_QUAD>>（step7）・
 *     <<MS38_QUAD_TWO>>（step9・条件を与える図）・<<MS38_INNER>>（step10・条件を与える図）。derivation でも使う。
 *     <<MS38_BASE_HEIGHT>> は辞書「三角形の面積」用。
 *
 * 背骨から変えた点（目録 inventory_ch3_4.md と本の p.122〜125・p.132 の実物で照合）：
 *   step9  「step7 の四角形を A を通る直線で 2 等分し、BC との交点 F の BF（6）」→
 *          「別の四角形（BC 10・高さ 8・△ACD 20）で、step7 と同じ作図の E について BE（15）」。
 *          もとの型は本の演習問題B7（四角形を、頂点 A と直線 BC 上の点 E を通る直線で 2 等分）と
 *          図形も問いも同じで、数値化しただけになるため。等積変形を逆向き（面積→点の位置）に使う複合に変えた
 *   step5・6 点の名前 P・Q → E・F（本の例3 が □ABCD の辺上の P・Q で △PAB・△QBC を比べる図だった）
 *   step7  問いを「△ABE（＝四角形 ABCD）」→「四角形 ABCD の面積」に。問題文で等積を先に言わないため
 *   step10 背骨メモの「2 つの高さの和＝AD と BC の距離」は「AB と DC の距離」の誤り（△PAB・△PCD の底辺は AB・CD）
 *
 * 出典: 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学1 幾何編［中学1,2年生用］』数研出版 第4章4節の節構成を参考。
 * 問題の値と図の設定はすべてオリジナル。
 */

import type { LearnerSeries } from "./types";

/** MA38: 平行線と面積（等積変形）。 */
export const MG_EQUAL_AREA_SERIES: LearnerSeries = {
  id: "middle_geo_equal_area_01",
  showComparedFigure: true,
  title: "平行線と面積（等積変形）",
  subtitle:
    "三角形の頂点を、底辺に平行な直線の上ですべらせる。形も周の長さも変わるのに、面積だけは変わらない。台形の対角線、平行四辺形の中の三角形、四角形を三角形に直す変形、平行四辺形の内部のどこにとっても和が決まる点まで $10$ 問。",
  patternId: "MA38",
  unit: "middle",
  revelationLabel:
    "三角形の面積は「底辺 × 高さ ÷ 2」。高さは頂点から底辺の直線までの距離だから、頂点を底辺に平行な直線の上で動かしても面積は変わらない。形を変えて量を保つこの動かし方で、多角形は三角形に戻せる",
  drivingQuestion:
    "底辺と高さが同じなら面積は同じ——頂点を平行線の上ですべらせても面積は変わらない。形を変えても量を保つこの動かし方で、どんな多角形も三角形に戻せるのでは？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "図のように、平行な $2$ 直線 $\\ell$ と $m$ があります。線分 AB は直線 $m$ の上に、点 P と点 Q は直線 $\\ell$ の上にあります。$\\triangle\\mathrm{PAB}$ の面積が $18\\,\\mathrm{cm}^2$ のとき、$\\triangle\\mathrm{QAB}$ の面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 18,
      unit: "cm²",
      unknownLabel: "△QAB の面積",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "[三角形の面積] は、何と何で決まった？ 頂点を P から Q へ $\\ell$ の上ですべらせるとき、そのうち変わらないものはある？",
        },
        {
          layer: 2,
          text: "$2$ つの三角形で違うのは、頂点の位置（P か Q か）だけ。頂点が $\\ell$ の上にあるかぎり、頂点から直線 $m$ までの距離は、どこで測っても同じだろうか？",
        },
        {
          layer: 3,
          text: "三角形の面積は「底辺 × 高さ ÷ $2$」。図の $\\triangle\\mathrm{PAB}$ と $\\triangle\\mathrm{QAB}$ は底辺 AB が共通。高さは、頂点から直線 $m$ に下ろした垂線の長さ（赤い点線 $2$ 本）で、$\\ell\\parallel m$ だから P から測っても Q から測っても、$\\ell$ と $m$ の距離に等しい。底辺も高さも同じなので面積も同じ。答えは $18\\,\\mathrm{cm}^2$。$2$ つの三角形は形がまるで違う。角の大きさも、周の長さも違う（$\\triangle\\mathrm{QAB}$ のほうが細長い）。それでも面積だけは変わらない——頂点を底辺に平行な直線の上ですべらせる動かし方は、形を捨てて面積だけを残す。",
          figure: "<<MGH_38_1>>",
        },
      ],
      formulaPreview: "底辺 AB は共通、高さ＝ℓ と m の距離 → △QAB = △PAB",
      figureMarker: "<<MS38_SLIDE>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "図のように、平行な $2$ 直線 $\\ell$ と $m$ があり、線分 AB は $m$ の上にあります。AB $=6$ cm、$\\ell$ と $m$ の距離が $5$ cm のとき、$\\ell$ の上のどこに点 P をとっても、$\\triangle\\mathrm{PAB}$ の面積は同じです。その面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 15,
      unit: "cm²",
      unknownLabel: "△PAB の面積",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、面積の代わりに、底辺 AB の長さと、$\\ell$ と $m$ の距離が与えられたこと。",
        },
        {
          layer: 3,
          text: "前題で、高さは「$\\ell$ と $m$ の距離」だった。図のように P が $\\ell$ の上のどこへ動いても、底辺は $6$ cm、高さは $5$ cm のまま。だから $\\triangle\\mathrm{PAB}=6\\times5\\div2=15\\ (\\mathrm{cm}^2)$。答えは $15\\,\\mathrm{cm}^2$。使う数は AB と $\\ell$ と $m$ の距離の $2$ つだけ——P の位置は面積の計算に一度も出てこない。",
          figure: "<<MGH_38_2>>",
        },
      ],
      formulaPreview: "6 × 5 ÷ 2 = 15",
      figureMarker: "<<MGS_38_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "平行な $2$ 直線 $\\ell$ と $m$ があり、線分 AB は $m$ の上、点 P は $\\ell$ の上にあります。$\\triangle\\mathrm{PAB}=21\\,\\mathrm{cm}^2$、AB $=7$ cm のとき、$\\ell$ と $m$ の距離は何 cm でしょう？",
      answer: 6,
      unit: "cm",
      unknownLabel: "ℓ と m の距離",
      variationFromPrevious: "inverse",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では何がわかっていて、何を求めた？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "前題と変わったのは向き。面積がわかっていて、高さ（$\\ell$ と $m$ の距離）を求める。",
        },
        {
          layer: 3,
          text: "前題は $6\\times5\\div2=15$ と、底辺と高さから面積を出した。今は高さを $h$ cm として $7\\times h\\div2=21$。両辺を $2$ 倍して $7\\times h=42$（図の点線の長方形の面積。三角形の $2$ つ分）なので $h=6$。答えは $6$ cm。この逆向きは「平行」についても言える。P と Q が直線 AB について同じ側にあり、$\\triangle\\mathrm{PAB}=\\triangle\\mathrm{QAB}$ なら、高さが等しいので P と Q は AB から同じ距離にあり、$\\mathrm{PQ}\\parallel\\mathrm{AB}$。面積が等しいことから、平行が言える。",
          figure: "<<MGH_38_3>>",
        },
      ],
      formulaPreview: "7 × h ÷ 2 = 21 → h = 6",
      figureMarker: "<<MGS_38_3>>",
      figureFolded: true,
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "図のように、AD $\\parallel$ BC の台形 ABCD があり、対角線 AC と BD の交点を O とします。$\\triangle\\mathrm{ABC}=30\\,\\mathrm{cm}^2$、$\\triangle\\mathrm{OBC}=18\\,\\mathrm{cm}^2$ のとき、$\\triangle\\mathrm{DOC}$ の面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 12,
      unit: "cm²",
      unknownLabel: "△DOC の面積",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題までと比べてみよう。前題までの見方は、この台形の中のどこに隠れている？",
        },
        {
          layer: 2,
          text: "前題までと変わったのは、求める $\\triangle\\mathrm{DOC}$ には、底辺が共通で頂点が平行線の上にある相手が見当たらないこと。",
        },
        {
          layer: 3,
          text: "Step 1 の形を台形の中に探す。$\\triangle\\mathrm{ABC}$ と $\\triangle\\mathrm{DBC}$ は底辺 BC が共通で、頂点 A と D はどちらも BC に平行な直線 AD の上。A を D まですべらせると（赤い矢印）、面積は変わらず $\\triangle\\mathrm{DBC}=\\triangle\\mathrm{ABC}=30$。$\\triangle\\mathrm{DBC}$ は $\\triangle\\mathrm{OBC}$ と $\\triangle\\mathrm{DOC}$ に分かれるので、$\\triangle\\mathrm{DOC}=30-18=12\\ (\\mathrm{cm}^2)$。答えは $12\\,\\mathrm{cm}^2$。同じように $\\triangle\\mathrm{OAB}=\\triangle\\mathrm{ABC}-\\triangle\\mathrm{OBC}=12$ で、$\\triangle\\mathrm{OAB}=\\triangle\\mathrm{DOC}$。この $2$ つは形が違い、合同ではない。それでも面積は等しい——等しい $2$ つの三角形から、共通な部分（$\\triangle\\mathrm{OBC}$）を引いた残りだから。そのままでは相手のいない三角形も、共通部分を足して大きな三角形にすれば、平行線で比べられる。",
          figure: "<<MGH_38_4>>",
        },
      ],
      formulaPreview: "△DBC = △ABC = 30 → △DOC = 30 − 18 = 12",
      figureMarker: "<<MS38_TRAPEZOID>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "面積が $40\\,\\mathrm{cm}^2$ の平行四辺形 ABCD があります。辺 AD の上に点 E をとるとき、$\\triangle\\mathrm{EBC}$ の面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 20,
      unit: "cm²",
      unknownLabel: "△EBC の面積",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題で効いた見方は、今はどう効く？",
        },
        {
          layer: 2,
          text: "前題に加わったのは、平行な辺の組が $2$ 組ある四角形になり、与えられたのが三角形ではなく四角形全体の面積だということ。",
        },
        {
          layer: 3,
          text: "AD $\\parallel$ BC なので、E を辺 AD の上ですべらせても $\\triangle\\mathrm{EBC}$ の面積は変わらない。E を A まで動かすと（赤い矢印）、赤い $\\triangle\\mathrm{ABC}$ になる。平行四辺形は対角線 AC で合同な $2$ つの三角形に分かれる（AB＝CD、BC＝DA、AC は共通で、$3$ 組の辺がそれぞれ等しい）ので、$\\triangle\\mathrm{ABC}=40\\div2=20$。答えは $20\\,\\mathrm{cm}^2$。E を辺 AD のどこにとっても、平行四辺形のちょうど半分。底辺 BC と高さ（AD と BC の距離）が平行四辺形と同じだから、と言っても同じこと。",
          figure: "<<MGH_38_5>>",
        },
      ],
      formulaPreview: "E → A とすべらせる：△EBC = △ABC = 40 ÷ 2 = 20",
      figureMarker: "<<MGS_38_5>>",
      figureFolded: true,
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "図のように、面積が $40\\,\\mathrm{cm}^2$ の平行四辺形 ABCD の辺 CD の上に点 F をとります。$\\triangle\\mathrm{ABF}$ の面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 20,
      unit: "cm²",
      unknownLabel: "△ABF の面積",
      variationFromPrevious: "same",
      compareWithStepId: "step5",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。何が同じで、何が違う？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、点が辺 CD の上に移り、三角形の底辺が AB になったことだけ。",
        },
        {
          layer: 3,
          text: "前題は AD $\\parallel$ BC を使って E を A まですべらせた。今は AB $\\parallel$ DC を使う。F を辺 CD の上で C まですべらせると（赤い矢印）、赤い $\\triangle\\mathrm{ABC}$ になり、これは平行四辺形の半分。答えは $20\\,\\mathrm{cm}^2$。D まですべらせて $\\triangle\\mathrm{ABD}$（対角線 BD で分けた半分）と見ても同じ $20$。平行四辺形には平行な辺が $2$ 組あるので、すべらせる道も $2$ 通りある。",
          figure: "<<MGH_38_6>>",
        },
      ],
      formulaPreview: "F → C とすべらせる：△ABF = △ABC = 20",
      figureMarker: "<<MGS_38_6>>",
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "図の四角形 ABCD で、頂点 D を通り対角線 AC に平行な直線を引き、辺 BC を C の方へ延ばした直線との交点を E とします。BC $=8$ cm、CE $=4$ cm、点 A と直線 BC の距離が $6$ cm のとき、四角形 ABCD の面積は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 36,
      unit: "cm²",
      unknownLabel: "四角形 ABCD の面積",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題までと比べてみよう。前題までの図形と、この四角形は何が違う？ 前題までの見方は、どこで使える？",
        },
        {
          layer: 2,
          text: "前題までと変わったのは、平行な辺をもたない四角形になったこと。かわりに、問題文が平行線（D を通り AC に平行な直線）を $1$ 本引いている。",
        },
        {
          layer: 3,
          text: "対角線 AC で四角形を $\\triangle\\mathrm{ABC}$ と $\\triangle\\mathrm{ACD}$ に分ける。$\\triangle\\mathrm{ACD}$ と $\\triangle\\mathrm{ACE}$ は底辺 AC が共通で、頂点 D と E はどちらも AC に平行な直線の上（赤い矢印）——Step 1 の形。だから $\\triangle\\mathrm{ACD}=\\triangle\\mathrm{ACE}$。四角形 ABCD $=\\triangle\\mathrm{ABC}+\\triangle\\mathrm{ACD}=\\triangle\\mathrm{ABC}+\\triangle\\mathrm{ACE}=\\triangle\\mathrm{ABE}$（図の赤い線で囲んだ三角形）。$\\triangle\\mathrm{ABE}$ は底辺 BE $=8+4=12$ cm、高さ $6$ cm なので $12\\times6\\div2=36$。答えは $36\\,\\mathrm{cm}^2$。頂点 D を AC に平行にすべらせて直線 BC の上まで運ぶと、頂点が $1$ つ減って、四角形が同じ面積の三角形になった。",
          figure: "<<MGH_38_7>>",
        },
      ],
      formulaPreview: "△ACD = △ACE → 四角形 ABCD = △ABE = 12 × 6 ÷ 2 = 36",
      figureMarker: "<<MS38_QUAD>>",
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "$\\triangle\\mathrm{ABC}$ で、BC $=12$ cm です。頂点 A を通る直線で $\\triangle\\mathrm{ABC}$ の面積を $2$ 等分します。この直線と辺 BC の交点を D とするとき、BD は何 cm でしょう？",
      answer: 6,
      unit: "cm",
      unknownLabel: "BD の長さ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "Step 3 と比べてみよう。Step 3 は何から何を求めた？ 今も同じ向き？",
        },
        {
          layer: 2,
          text: "Step 3 と変わったのは、面積の値がどこにも書かれておらず、「$2$ 等分」とだけわかっていることと、底辺の上の点 D の位置を聞いていること。",
        },
        {
          layer: 3,
          text: "$\\triangle\\mathrm{ABD}$ と $\\triangle\\mathrm{ADC}$ は、どちらも頂点が A で、底辺 BD・DC は同じ直線 BC の上にある。だから高さ（A と直線 BC の距離・図の点線）が共通で、面積は底辺の長さだけで決まる。面積を等しくするには BD $=$ DC（赤い $2$ 本）にすればよく、BD $=12\\div2=6$。答えは $6$ cm。D は辺 BC の中点で、AD は中線。高さが共通な三角形は、底辺の長さの比がそのまま面積の比になる。",
          figure: "<<MGH_38_8>>",
        },
      ],
      formulaPreview: "高さが共通 → BD = DC → BD = 12 ÷ 2 = 6",
      figureMarker: "<<MGS_38_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "図の四角形 ABCD は、Step 7 とは別の四角形です。BC $=10$ cm、点 A と直線 BC の距離が $8$ cm、$\\triangle\\mathrm{ACD}=20\\,\\mathrm{cm}^2$ です。Step 7 と同じように、頂点 D を通り対角線 AC に平行な直線と、辺 BC を C の方へ延ばした直線の交点を E とします。BE は何 cm でしょう？",
      answer: 15,
      unit: "cm",
      unknownLabel: "BE の長さ",
      variationFromPrevious: "composite",
      compareWithStepId: "step7",
      hints: [
        {
          layer: 1,
          text: "Step 7 と比べてみよう。Step 7 では何がわかっていて、何を求めた？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "Step 7 と変わったのは向き。Step 7 は E の位置から面積を出した。今は $\\triangle\\mathrm{ACD}$ の面積から、E の位置を出す。",
        },
        {
          layer: 3,
          text: "Step 7 と同じく、D と E は AC に平行な直線の上（赤い矢印）にあるので $\\triangle\\mathrm{ACE}=\\triangle\\mathrm{ACD}=20$。$\\triangle\\mathrm{ACE}$ は底辺 CE、高さは A と直線 BC の距離 $8$ cm（Step 8 と同じく、頂点 A と、底辺が直線 BC の上にある三角形）。CE $\\times8\\div2=20$ から CE $=5$。BE $=10+5=15$。答えは $15$ cm。確かめ：四角形 ABCD $=\\triangle\\mathrm{ABC}+\\triangle\\mathrm{ACD}=10\\times8\\div2+20=60$、$\\triangle\\mathrm{ABE}=15\\times8\\div2=60$。面積を保つ動かし方は、逆向きにたどれば、等しい面積の三角形の頂点がどこに来るかまで決める。",
          figure: "<<MGH_38_9>>",
        },
      ],
      formulaPreview: "△ACE = △ACD = 20 → CE × 8 ÷ 2 = 20 → CE = 5、BE = 10 + 5 = 15",
      figureMarker: "<<MS38_QUAD_TWO>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "面積が $56\\,\\mathrm{cm}^2$ の平行四辺形 ABCD の内部に点 P をとります。$\\triangle\\mathrm{PAB}$ と $\\triangle\\mathrm{PCD}$ の面積の和は、P をどこにとっても同じです。その和は何 $\\mathrm{cm}^2$ でしょう？",
      answer: 28,
      unit: "cm²",
      unknownLabel: "△PAB と △PCD の面積の和",
      variationFromPrevious: "composite",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "Step 6 と比べてみよう。何が同じで、何が違う？ P がどこにあっても答えが $1$ つに決まるなら、P によらず変わらないものは何だろう？",
        },
        {
          layer: 2,
          text: "Step 6 と変わったのは、動く点 P が平行線の上ではなく、平行四辺形の内部のどこにでもあること。そのかわり、三角形が $2$ つになった。$2$ つの三角形の底辺 AB と CD は、どんな関係にある？",
        },
        {
          layer: 3,
          text: "平行四辺形の対辺なので AB $=$ CD、AB $\\parallel$ DC。AB と DC の距離を $h$ cm とする。P から AB までの距離を $h_1$、P から DC までの距離を $h_2$ とする（図の赤い $2$ 本）。P は AB と DC のあいだにあり、$2$ 本をつなぐと AB から DC までの $1$ 本の垂線になるので $h_1+h_2=h$。$\\triangle\\mathrm{PAB}+\\triangle\\mathrm{PCD}=\\mathrm{AB}\\times h_1\\div2+\\mathrm{AB}\\times h_2\\div2=\\mathrm{AB}\\times h\\div2$。$\\mathrm{AB}\\times h$ は平行四辺形の面積 $56$ なので、和は $56\\div2=28$。答えは $28\\,\\mathrm{cm}^2$。確かめに P を辺 AB に近づけると、$\\triangle\\mathrm{PAB}$ はほとんど $0$ になり、$\\triangle\\mathrm{PCD}$ は Step 6 と同じ「底辺が辺で、頂点が向かいの辺の上」の三角形に近づいて、平行四辺形の半分の $28$——やはり $28$。P は平行線の上をすべるのではなく自由に動くのに、$2$ つの高さが取りあう和が変わらないので、面積の和は保たれる。",
          figure: "<<MGH_38_10>>",
        },
      ],
      formulaPreview: "h₁ + h₂ = h → △PAB + △PCD = AB × h ÷ 2 = 56 ÷ 2 = 28",
      figureMarker: "<<MS38_INNER>>",
    },
  ],
  derivation: `**中心の問い** ｜ 底辺と高さが同じなら面積は同じ——頂点を平行線の上ですべらせても面積は変わらない。形を変えても量を保つこの動かし方で、どんな多角形も三角形に戻せるのでは？

────────

**約束はひとつ：三角形の面積は「底辺 × 高さ ÷ $2$」**

<<MS38_SLIDE>>

小学校で学んだ [三角形の面積] の約束を、もう一度ていねいに読みます。**高さ**とは「頂点から、底辺をふくむ直線までの距離」でした。

平行な $2$ 直線 $\\ell$、$m$ のあいだの距離は、どこで測っても同じです。だから、底辺 AB を $m$ の上に置き、頂点を $\\ell$ の上のどこにとっても、高さは $\\ell$ と $m$ の距離のまま。底辺も高さも変わらないので、面積も変わりません。

**ここが胚細胞**：頂点 P、Q が直線 AB について同じ側にあるとき

$$\\mathrm{PQ}\\parallel\\mathrm{AB}\\quad\\Longleftrightarrow\\quad\\triangle\\mathrm{PAB}=\\triangle\\mathrm{QAB}$$

右向き（平行なら面積が等しい）は上のとおり。左向き（面積が等しいなら平行）は、底辺が共通なので高さが等しく、P と Q が AB から同じ距離にあるから。ここで $\\triangle\\mathrm{PAB}=\\triangle\\mathrm{QAB}$ は「面積が等しい」ことを表しています。合同（ぴったり重なる）とは違います。

**何が変わって、何が残るか**：頂点をすべらせると、角の大きさも、辺の長さも、周の長さも変わります。残るのは面積だけ。このように、面積を変えないで形だけを変えることを [等積変形] といいます。

**Step 4：台形の対角線——共通部分を引く**

<<MS38_TRAPEZOID>>

$\\triangle\\mathrm{ABC}$ と $\\triangle\\mathrm{DBC}$ は底辺 BC が共通で、A と D は BC に平行な直線 AD の上。だから $\\triangle\\mathrm{ABC}=\\triangle\\mathrm{DBC}$。両方から共通の $\\triangle\\mathrm{OBC}$ を引くと

$$\\triangle\\mathrm{OAB}=\\triangle\\mathrm{DOC}$$

$30-18=12$ で、どちらも $12\\,\\mathrm{cm}^2$。$\\triangle\\mathrm{OAB}$ と $\\triangle\\mathrm{DOC}$ は形が違い、合同ではありません。相手の見つからない三角形も、共通な部分を足して大きな三角形にすると、平行線で比べられるようになります。

**Step 5・6：平行四辺形の中の三角形は、いつも半分**

平行四辺形 ABCD の辺 AD 上の点 E について、$\\triangle\\mathrm{EBC}$ は E を A まですべらせて $\\triangle\\mathrm{ABC}$。対角線で分けた半分なので $40\\div2=20$。辺 CD 上の点 F についての $\\triangle\\mathrm{ABF}$ も、AB $\\parallel$ DC を使って $\\triangle\\mathrm{ABC}$ まですべらせれば、同じ $20$。平行な辺が $2$ 組あるので、すべらせる道も $2$ 通りあります。

**Step 7：四角形を三角形に戻す**

<<MS38_QUAD>>

四角形 ABCD を対角線 AC で $\\triangle\\mathrm{ABC}$ と $\\triangle\\mathrm{ACD}$ に分けます。頂点 D を AC に平行にすべらせ、直線 BC の上の点 E まで運ぶと、$\\triangle\\mathrm{ACD}=\\triangle\\mathrm{ACE}$。

$$\\text{四角形 ABCD}=\\triangle\\mathrm{ABC}+\\triangle\\mathrm{ACD}=\\triangle\\mathrm{ABC}+\\triangle\\mathrm{ACE}=\\triangle\\mathrm{ABE}$$

BE $=8+4=12$、高さ $6$ なので $12\\times6\\div2=36$。頂点が $1$ つ減って、四角形が同じ面積の三角形になりました。

**五角形でも、六角形でも**：$n$ 角形の $1$ つの頂点を、となりの $2$ 頂点を結ぶ対角線に平行にすべらせて、となりの辺を延ばした直線の上に乗せると、頂点が $1$ つ減った $(n-1)$ 角形になり、面積は変わりません。これをくり返せば、どんな多角形も、いつかは同じ面積の三角形になります（凹んだところのない多角形なら、いつでもこの手順が使えます）。中心の問いの「戻せるのでは？」への答えは「戻せる」です。

**Step 8・9：逆向き——面積から点の位置へ**

$\\triangle\\mathrm{ABD}$ と $\\triangle\\mathrm{ADC}$ のように、頂点が共通で底辺が同じ直線の上にある三角形は、高さが共通です。だから面積の比は底辺の比になり、面積を $2$ 等分する点 D は BC の中点（BD $=6$）。

<<MS38_QUAD_TWO>>

Step 9 では、Step 7 の作図を逆にたどりました。$\\triangle\\mathrm{ACE}=\\triangle\\mathrm{ACD}=20$ から CE $=5$、BE $=15$。確かめると、四角形 ABCD $=40+20=60$、$\\triangle\\mathrm{ABE}=15\\times8\\div2=60$ で一致します。

**Step 10：自由に動く点でも、和は保たれる（山場）**

<<MS38_INNER>>

P は平行線の上をすべるのではなく、平行四辺形の内部を自由に動きます。それでも、AB と DC の距離を $h$ とすると、P から AB までの距離 $h_1$ と DC までの距離 $h_2$ の和はいつも $h$。AB $=$ CD なので

$$\\triangle\\mathrm{PAB}+\\triangle\\mathrm{PCD}=\\frac12\\,\\mathrm{AB}\\,(h_1+h_2)=\\frac12\\,\\mathrm{AB}\\,h=\\frac{56}{2}=28$$

**同じ事実の $2$ つ目の道**：P を辺 AB に近づけていくと、$\\triangle\\mathrm{PAB}$ は $0$ に近づき、$\\triangle\\mathrm{PCD}$ は「底辺 CD、頂点が辺 AB の上」の三角形——Step 6 と同じ形で、平行四辺形の半分——に近づきます。どちらの道でも $28$。同じ理由で $\\triangle\\mathrm{PAD}+\\triangle\\mathrm{PBC}$ も $28$ です。

────────

**もっと深く**

**紙に書くときの型（$1$ 例）**：Step 4 の「$\\triangle\\mathrm{OAB}=\\triangle\\mathrm{DOC}$」を証明として書くと、たとえば次のようになります。

> AD $\\parallel$ BC だから、底辺 BC が共通な $\\triangle\\mathrm{ABC}$ と $\\triangle\\mathrm{DBC}$ の面積は等しい。……①
> $\\triangle\\mathrm{OAB}=\\triangle\\mathrm{ABC}-\\triangle\\mathrm{OBC}$、$\\triangle\\mathrm{DOC}=\\triangle\\mathrm{DBC}-\\triangle\\mathrm{OBC}$
> ①から　$\\triangle\\mathrm{OAB}=\\triangle\\mathrm{DOC}$

「どの平行から、どの $2$ つの三角形が等しいか」を $1$ 行ずつ言い、共通部分を引く——等積の証明は、たいていこの $2$ 手でできています。

**等積変形で、なぜ「どんな形の面積も測れる」のか**：古代ギリシャの数学をまとめたユークリッドの『原論』第 $1$ 巻にも、「同じ底辺の上にあり、同じ平行線のあいだにある三角形は面積が等しい」という命題があります。そこから、多角形を三角形に、三角形を平行四辺形に、さらに正方形に直していく道がつながっていきます。どんな多角形も、同じ面積の正方形に作図で直せる——面積を「$1$ 辺の長さ」で言えるようになるのです。

**忘れても導ける**

等積の話を忘れたら、約束「三角形の面積は底辺 × 高さ ÷ $2$、高さは頂点から底辺の直線までの距離」に戻ります。

1. 底辺が共通な $2$ つの三角形を探す。頂点が底辺に平行な直線の上にあれば、面積は等しい
2. 相手が見つからなければ、共通な部分を足すか引くかして、相手のいる三角形をつくる
3. 頂点が底辺と同じ直線の上にある三角形どうしなら、高さが共通で、面積の比は底辺の比
4. 位置を聞かれたら、面積の式を逆向きに解く

どれも、同じ $1$ つの約束から出てきます。

**この先の景色**

- 系列34「平行線と角・多角形の角」では、$n$ 角形を対角線で三角形に分けて内角の和を出した。この系列では、三角形に**分ける**のではなく、面積を保ったまま三角形に**まとめる**
- 直前の系列37「平行四辺形と特別な四角形」の性質（対辺が平行で等しい）が、Step 5・6・10 で面積の道具になった
- 系列「立体の表面積と体積」の「同じ底面・同じ高さの錐は、どれも柱の $\\dfrac13$」も、底面積と高さが同じなら形によらず量が同じ、という同じ考え方の立体版
- 系列「相似な図形の面積比と体積比」——Step 8 の「高さが共通なら、面積の比は底辺の比」を、線分の比から面積の比を読む道具として使う
- 系列「放物線と直線（交点は 2 次方程式の解）」——座標平面では「平行」は傾きが等しいこと。放物線と直線でつくる三角形の面積を、等積変形で読みかえる
- 高校「チェバの定理」「メネラウスの定理」——面積の比で線分の比を出す見方が、そのまま証明の道具になる

**出典**

- 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学1 幾何編［中学1,2年生用］』数研出版
  — 第4章 4節「平行線と面積」の構成（底辺を共有する三角形と平行線の定理・その逆・等積変形と「多角形は面積の等しい三角形に変形できる」）を参考。問題の値・図の設定はすべてオリジナル。

────────

**問いに戻ると**

「頂点を平行線の上ですべらせても面積は変わらない。この動かし方で、どんな多角形も三角形に戻せるのでは？」——戻せました。三角形の面積は「底辺 × 高さ ÷ $2$」、高さは平行線の距離。頂点をすべらせると形も周の長さも変わりますが、面積だけは残ります（Step 1〜3）。等しい $2$ つの三角形から共通部分を引けば、形の違う三角形どうしの等積が見え（Step 4）、平行四辺形の中の三角形はいつも半分になり（Step 5・6）、四角形の頂点を $1$ つ平行にすべらせると同じ面積の三角形になりました（Step 7）。逆にたどれば、面積から点の位置が決まり（Step 8・9）、点が自由に動くときでさえ、高さの和が保たれるかぎり面積の和は保たれました（Step 10）。形を捨てて量を残す——それが等積変形です。`,
};
