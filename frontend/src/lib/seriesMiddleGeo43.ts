/**
 * 中学幾何の鎖 後半（体系数学2 幾何編）系列43：円周角の定理。
 *
 * 背骨設計：docs/middle_geo_taikei2_design.md「系列43」（共通事項 D1〜D8 は docs/middle_geo_taikei1_design.md §0）。
 * お手本 mirror：seriesMiddleSqrt20.ts（中学の鎖の書き方）・seriesGeometry.ts（図形の書き方）・seriesMiddleGeo36.ts（兄弟）。
 *
 * 後半のハブ胚細胞：「合同の『等しい』を『比が等しい』にゆるめると相似になり、相似は平行線・円・直角三角形のなかに隠れている」。
 * 系列43 は円の入口。円周角が中心角の半分になるのは約束ではなく、「半径はみな等しい」（二等辺三角形）と
 * 「外角は隣り合わない 2 つの内角の和」（系列34）の 2 枚だけから生える。高校「円周角と中心角」（geo_inscribed_01）は
 * 「半分」から始まるので、本系列はその前の段＝半分になる理由を見つける段。
 *
 * 図：<<MS43_DIAMETER>>（step1）・<<MS43_CENTER_INSIDE>>（step4・質的変化）・<<MS43_CONVERSE>>（step9・円を描かない 4 点）・
 *     <<MS43_CIRCUM>>（step10・山場。「∠OBC は？」で終える）。<<MS43_THREE_CASES>> は derivation だけ（中心が辺上・内・外）。
 *     D1（裁定①）により step10 にも条件を与える図を置いた。問うている値は書かない。
 *
 * 背骨から変えた値（目録 inventory_ch3_4.md 第3章2節・高校 geo_inscribed_01・既存辞書「円周角」「中心角」と照合）：
 *   step1  ∠OPB 26° → 21°（step10 の答えを 26° にしたので重複を避けた）
 *   step2  33° → 28°（33°→66° は既存辞書「中心角」の例そのもの）
 *   step3  ∠BOA 80° → 76°（80°・40° は本の例2・練習6(3)・練習7 に出る値）
 *   step4  「中心角 110° → ∠APB 55°」→「∠OAP 24°・∠OBP 31° → ∠AOB 110°」（55° は本の練習7・練習13 に出る。
 *          また中心角を与えると Step 1〜3 の「半分」を当てはめるだけで済み、直径で 2 つに分ける質的変化が起きないため、
 *          底角を 2 つ与えて step1 を 2 回使わないと届かない形にした）
 *   step7  12 等分・弧 3 つ → 45°  を  10 等分・弧 4 つ → 72° に（45° は本の例2 の答え）
 *   step8  ∠APB 124° → 127°（124° は高校 step8 の弧 DA の値）
 *   step9  38°・50° → 34°・52°（50° は本の練習13・練習6(3) に出る。練習13 は同じ型＝四角形の対角線と円周角の定理の逆）
 *   step10 ∠A 58° → 64°（∠A＝58°・∠OBC＝32° は高校 step10 の問題をちょうど逆にしたものだった）
 *   全 step の答えと、与えた条件どうしが矛盾しないことを、座標で python 検算済み（scratchpad/geo/check43.py）。
 *   本の設定「弦が交わる 4 点・X 字」は使っていない。
 *
 * Round 4 監査（2026-12-16・G4）：ヒント L1/L2 の言いすぎを外した（step4・7・8・9・10。中身は L3 へ）。derivation の「次の系列」から
 *   系列44 にない「相似」の予告を外した。図はキャプションを条件の読み取りにし、step4 の補助線 OP・step10 の OC を外した。
 *
 * 出典: 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学2 幾何編［中学2,3年生用］』数研出版 第3章2節の節構成を参考。
 * 問題の値と図の設定はすべてオリジナル。
 */

import type { LearnerSeries } from "./types";

/** MA43: 円周角の定理。 */
export const MG_INSCRIBED_SERIES: LearnerSeries = {
  id: "middle_geo_inscribed_01",
  showComparedFigure: true,
  title: "円周角の定理",
  subtitle:
    "円周の点から弧を見込む角は、中心角のちょうど半分——その「半分」を、半径が等しいこと（二等辺三角形）と外角だけから見つける。同じ弧なら場所によらないこと、半円は直角、$180^\\circ$ をこえる中心角、円を描かずに $4$ 点が同じ円の上にあると見ぬく逆まで $10$ 問。",
  patternId: "MA43",
  unit: "middle",
  revelationLabel:
    "円周角が中心角の半分なのは、半径がみな等しい（二等辺三角形ができる）ことと、三角形の外角の性質から導ける。半分なのだから、同じ弧を見込む円周角は場所によらず等しい。逆に、等しい角で見込む点は同じ円の上にある",
  drivingQuestion:
    "円周のどこから見ても、同じ弧を見込む角は変わらない。しかもそれは中心角のちょうど半分——なぜ『半分』で、なぜ場所によらないのか？ 二等辺三角形と外角だけで説明できるのでは？",
  steps: [
    {
      id: "step1",
      position: 1,
      questionText:
        "円 $O$ に直径 $PA$ をひき、円周上に点 $B$ をとります。$\\angle OPB = 21^\\circ$ のとき、$\\angle BOA$ は何度でしょう？",
      answer: 42,
      unit: "°",
      unknownLabel: "∠BOA の大きさ",
      variationFromPrevious: null,
      compareWithStepId: null,
      hints: [
        {
          layer: 1,
          text: "$OP$ と $OB$ は、円のどんな線だった？ 長さはどうなっている？ だとすると、△$OPB$ はどんな三角形と言える？ そして、$\\angle BOA$ は △$OPB$ のどこにできる角だろう？（[二等辺三角形]・[外角]）",
        },
        {
          layer: 2,
          text: "問題文に書かれている角は $\\angle OPB$ の $1$ つだけ。$OP$ と $OB$ の長さのことから、△$OPB$ のほかの角について何か言える？",
        },
        {
          layer: 3,
          text: "図の青い $2$ 本は $OP = OB$（どちらも半径）。だから △$OPB$ は二等辺三角形で、底角は等しく $\\angle OBP = \\angle OPB = 21^\\circ$。$\\angle BOA$ は △$OPB$ の頂点 $O$ の外角なので、隣り合わない $2$ つの内角の和：$\\angle BOA = 21^\\circ + 21^\\circ = 42^\\circ$。答えは $42^\\circ$。図の赤い弧 $AB$ を中心 $O$ から見込む角（中心角）$42^\\circ$ は、円周の点 $P$ から見込む角（円周角）$21^\\circ$ のちょうど $2$ 倍になった。「$2$ 倍」は、底角が $2$ つ同じ大きさだから。では $P$ を動かしても、いつも $2$ 倍なのだろうか？——それがこの系列のテーマ。",
          figure: "<<MGH_43_1>>",
        },
      ],
      formulaPreview: "OP = OB → ∠OBP = 21°、∠BOA = 21° + 21° = 42°",
      figureMarker: "<<MS43_DIAMETER>>",
    },
    {
      id: "step2",
      position: 2,
      questionText:
        "図のように、円 $O$ に直径 $PA$ をひき、円周上に点 $B$ をとります。$\\angle OPB = 28^\\circ$ のとき、$\\angle BOA$ は何度でしょう？",
      answer: 56,
      unit: "°",
      unknownLabel: "∠BOA の大きさ",
      variationFromPrevious: "same",
      compareWithStepId: "step1",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。図の形は同じ？ 変わったのはどこ？ 前題の道はそのまま使える？",
        },
        {
          layer: 2,
          text: "前題と変わったのは $\\angle OPB$ の大きさだけ。半径が等しいことも、外角の性質も、そのまま。",
        },
        {
          layer: 3,
          text: "図の青い $2$ 本は前題と同じく $OP = OB$。だから $\\angle OBP = \\angle OPB = 28^\\circ$。外角は $\\angle BOA = 28^\\circ + 28^\\circ = 56^\\circ$。答えは $56^\\circ$。$\\angle OPB$ が何度でも、外角は底角 $2$ つ分なので $\\angle BOA = 2 \\times \\angle OPB$。$P$ から見た角が、中心から見た角のちょうど半分になるのは、偶然ではなかった。",
          figure: "<<MGH_43_2>>",
        },
      ],
      formulaPreview: "∠BOA = 28° × 2 = 56°",
      figureMarker: "<<MGS_43_2>>",
    },
    {
      id: "step3",
      position: 3,
      questionText:
        "図のように、円 $O$ に直径 $PA$ をひき、円周上に点 $B$ をとります。$\\angle BOA = 76^\\circ$ のとき、$\\angle OPB$ は何度でしょう？",
      answer: 38,
      unit: "°",
      unknownLabel: "∠OPB の大きさ",
      variationFromPrevious: "inverse",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では何がわかっていて、何を求めた？ 今はどちら向き？",
        },
        {
          layer: 2,
          text: "前題と変わったのは向きだけ。わかっているのが外角のほうになり、求めるのが底角になった。",
        },
        {
          layer: 3,
          text: "図の外角 $\\angle BOA$ は、前題で見たように底角 $2$ つ分。青い $2$ 本が等しく、底角も等しいので、$\\angle OPB = 76^\\circ \\div 2 = 38^\\circ$。答えは $38^\\circ$。中心角から円周角へは「半分」、円周角から中心角へは「$2$ 倍」。同じ $1$ つの関係を、どちら向きにも読める。",
          figure: "<<MGH_43_3>>",
        },
      ],
      formulaPreview: "2 × ∠OPB = 76° → ∠OPB = 38°",
      figureMarker: "<<MGS_43_3>>",
    },
    {
      id: "step4",
      position: 4,
      questionText:
        "円 $O$ の周上に $3$ 点 $A$、$B$、$P$ があり、中心 $O$ は $\\angle APB$ の内側にあります。今度は $PA$ も $PB$ も直径ではありません。$\\angle OAP = 24^\\circ$、$\\angle OBP = 31^\\circ$ のとき、中心角 $\\angle AOB$ は何度でしょう？",
      answer: 110,
      unit: "°",
      unknownLabel: "∠AOB の大きさ",
      variationFromPrevious: "qualitative",
      compareWithStepId: "step2",
      hints: [
        {
          layer: 1,
          text: "Step 1・2 と比べてみよう。図のどこが同じで、どこが違う？ Step 1・2 で使えた道は、今の図のままで使える？",
        },
        {
          layer: 2,
          text: "Step 1 と変わったのは、円周角の $2$ 本の辺がどちらも直径でない（中心 $O$ が角の内側にある）ことだけ。",
        },
        {
          layer: 3,
          text: "Step 1 の形には、円周角の頂点 $P$ を通る直径が要った。それが図にないなら、自分でひけばよい。$P$ から直径 $PQ$（図の赤い点線）をひく。図の左側では、△$OAP$ は $OA = OP$ の二等辺三角形なので $\\angle OPA = \\angle OAP = 24^\\circ$、外角 $\\angle AOQ = 24^\\circ + 24^\\circ = 48^\\circ$（Step 1 と同じ形）。右側でも同じく、△$OBP$ で $\\angle OPB = 31^\\circ$、$\\angle BOQ = 31^\\circ + 31^\\circ = 62^\\circ$。合わせて $\\angle AOB = 48^\\circ + 62^\\circ = 110^\\circ$。答えは $110^\\circ$。このとき円周角は $\\angle APB = 24^\\circ + 31^\\circ = 55^\\circ$ で、中心角 $110^\\circ$ はやはりその $2$ 倍。直径を $1$ 本ひけば Step 1 が $2$ 回使えるので、中心が円周角の内側にあっても「中心角は円周角の $2$ 倍」は崩れない。中心が外側にあるときは、$2$ つの形を足すかわりに引けばよい（公式の景色）。",
          figure: "<<MGH_43_4>>",
        },
      ],
      formulaPreview: "∠AOQ = 24° × 2 = 48°、∠BOQ = 31° × 2 = 62° → ∠AOB = 48° + 62° = 110°",
      figureMarker: "<<MS43_CENTER_INSIDE>>",
    },
    {
      id: "step5",
      position: 5,
      questionText:
        "線分 $AB$ は円 $O$ の直径で、点 $C$ は円周上にあります。$\\angle CAB = 37^\\circ$ のとき、$\\angle ABC$ は何度でしょう？",
      answer: 53,
      unit: "°",
      unknownLabel: "∠ABC の大きさ",
      variationFromPrevious: "plus_alpha",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "前題と比べてみよう。前題では $PA$ も $PB$ も直径ではなかった。今の図では、中心 $O$ はどこにある？",
        },
        {
          layer: 2,
          text: "前題と変わったのは、弦 $AB$ が円の直径になったこと。角の値は $1$ つしか書かれていないけれど、$AB$ が直径だということから決まる角は、ほかにない？",
        },
        {
          layer: 3,
          text: "$\\angle ACB$ が見込むのは、図の赤い半円の弧。その中心角は一直線の $180^\\circ$ で、円周角はその半分なので $\\angle ACB = 90^\\circ$。△$ABC$ の内角の和は $180^\\circ$ だから、$\\angle ABC = 180^\\circ - 90^\\circ - 37^\\circ = 53^\\circ$。答えは $53^\\circ$。半円の弧に対する円周角は、$C$ をどこに置いても直角——「中心角の半分」の、いちばんくっきりした姿。",
          figure: "<<MGH_43_5>>",
        },
      ],
      formulaPreview: "∠ACB = 180° ÷ 2 = 90° → ∠ABC = 180° − 90° − 37° = 53°",
      figureMarker: "<<MGS_43_5>>",
      figureFolded: true,
    },
    {
      id: "step6",
      position: 6,
      questionText:
        "円周上に $4$ 点 $A$、$B$、$C$、$D$ があり、$C$ と $D$ は直線 $AB$ について同じ側にあります。弧 $AB$ に対する円周角 $\\angle ACB = 41^\\circ$ のとき、$\\angle ADB$ は何度でしょう？",
      answer: 41,
      unit: "°",
      unknownLabel: "∠ADB の大きさ",
      variationFromPrevious: "same",
      compareWithStepId: "step4",
      hints: [
        {
          layer: 1,
          text: "Step 4 と比べてみよう。あのときは円周角から中心角を出した。今は中心角が出てこない。$C$ から見た角と $D$ から見た角は、どちらも何を仲立ちにして決まっている？",
        },
        {
          layer: 2,
          text: "Step 4 と変わったのは、円周上から弧を見る点が $P$ の $1$ つから $C$ と $D$ の $2$ つになり、中心 $O$ が図にかかれていないこと。$C$ と $D$ は場所が違う。それでも $2$ つの角に共通しているものは何？",
        },
        {
          layer: 3,
          text: "Step 4 で見たように、円周角は同じ弧に対する中心角の半分。図の $\\angle ACB$ も $\\angle ADB$ も同じ赤い弧 $AB$ を見込むので、どちらも中心角 $\\angle AOB$（$= 41^\\circ \\times 2 = 82^\\circ$）の半分。だから $\\angle ADB = \\angle ACB = 41^\\circ$。答えは $41^\\circ$。角を決めているのは点 $C$ や $D$ の場所ではなく、見込んでいる弧。だから同じ弧に対する円周角は、どこから見ても等しい。",
          figure: "<<MGH_43_6>>",
        },
      ],
      formulaPreview: "同じ弧 AB → ∠ADB = ∠ACB = 41°",
      figureMarker: "<<MGS_43_6>>",
      figureFolded: true,
    },
    {
      id: "step7",
      position: 7,
      questionText:
        "円周を $10$ 等分する点をとります。となり合う $2$ 点の間の弧を「$1$ 区切り」とします。$4$ 区切り分の弧を、その弧の上にない円周上の点から見込む円周角は何度でしょう？",
      answer: 72,
      unit: "°",
      unknownLabel: "円周角の大きさ",
      variationFromPrevious: "composite",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "前題までと比べてみよう。前題までは、角がはじめから $1$ つは書かれていた。今は角が $1$ つも書かれていない。かわりにわかっているのは何？",
        },
        {
          layer: 2,
          text: "前題までと変わったのは、角のかわりに「弧が円周の何分のいくつか」がわかっていることだけ。",
        },
        {
          layer: 3,
          text: "中心のまわりは $360^\\circ$ なので、$1$ 区切りの中心角は $360^\\circ \\div 10 = 36^\\circ$。図の赤い弧は $4$ 区切り分なので、中心角は $36^\\circ \\times 4 = 144^\\circ$。円周角はその半分で $144^\\circ \\div 2 = 72^\\circ$。答えは $72^\\circ$。$1$ 区切りの円周角は $18^\\circ$ で、弧が $4$ 倍なら円周角も $4$ 倍——円周角は弧の長さに比例する。見込む点が弧の外のどこにあっても同じ（前題）なので、点の場所は言わなくてよかった。",
          figure: "<<MGH_43_7>>",
        },
      ],
      formulaPreview: "360° ÷ 10 × 4 = 144° → 144° ÷ 2 = 72°",
      figureMarker: "<<MGS_43_7>>",
      figureFolded: true,
    },
    {
      id: "step8",
      position: 8,
      questionText:
        "円 $O$ の周上に $2$ 点 $A$、$B$ があり、点 $P$ は小さいほうの弧 $AB$ の上にあります。$\\angle APB = 127^\\circ$ のとき、$P$ をふくまないほうの弧 $AB$（大きいほうの弧）に対する中心角は何度でしょう？",
      answer: 254,
      unit: "°",
      unknownLabel: "大きいほうの弧に対する中心角",
      variationFromPrevious: "inverse",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "Step 3 と比べてみよう。Step 3 では何がわかっていて、何を求めた？ 今はどちら向き？ そして、$P$ が見込んでいるのは、どちらの弧？",
        },
        {
          layer: 2,
          text: "Step 3 と変わったのは、わかっているのが円周角のほうになったことと、その円周角が $90^\\circ$ をこえていること。このとき、$P$ が見込む弧は半円とくらべてどうなっている？",
        },
        {
          layer: 3,
          text: "$P$ は小さいほうの弧の上にいるので、見込んでいるのは反対側の大きいほうの弧（図の赤い弧）。中心角は円周角の $2$ 倍なので $127^\\circ \\times 2 = 254^\\circ$。答えは $254^\\circ$。中心角は $180^\\circ$ をこえてもよい（ふつうの角の感覚で $180^\\circ$ 以下だと思いこむと、ここでつまずく）。小さいほうの弧の中心角は $360^\\circ - 254^\\circ = 106^\\circ$ で、$\\angle AOB$ と書くとふつうはこちらを指すので、どちらの弧の中心角かを必ず確かめる。",
          figure: "<<MGH_43_8>>",
        },
      ],
      formulaPreview: "127° × 2 = 254°（小さいほうの弧は 360° − 254° = 106°）",
      figureMarker: "<<MGS_43_8>>",
      figureFolded: true,
    },
    {
      id: "step9",
      position: 9,
      questionText:
        "四角形 $ABCD$ に対角線 $AC$、$BD$ をひきました。円はかかれていません。$\\angle ABD = \\angle ACD = 34^\\circ$、$\\angle BAC = 52^\\circ$ のとき、$\\angle BDC$ は何度でしょう？",
      answer: 52,
      unit: "°",
      unknownLabel: "∠BDC の大きさ",
      variationFromPrevious: "composite",
      compareWithStepId: "step6",
      hints: [
        {
          layer: 1,
          text: "Step 6 と比べてみよう。あのときは「同じ円の上にある」とわかっていて、等しい角を見つけた。今は円がない。何が同じで、何が違う？ 等しい $2$ つの角 $34^\\circ$ は、何を見込んでいる？",
        },
        {
          layer: 2,
          text: "Step 6 と変わったのは、円が与えられていないことだけ。Step 6 では「同じ円の上」から「等しい角」へ進んだ。今わかっているのは、等しい角のほう。",
        },
        {
          layer: 3,
          text: "$B$、$C$ は直線 $AD$ について同じ側にあり、$\\angle ABD = \\angle ACD$（図の青い $2$ つの角）。円周角の定理の逆により、$4$ 点 $A$、$B$、$C$、$D$ は $1$ つの円周上にある（図の点線の円）。するとその円で、$\\angle BAC$ と $\\angle BDC$ はどちらも赤い弧 $BC$ を見込む円周角なので等しく、$\\angle BDC = 52^\\circ$。答えは $52^\\circ$。円がかかれていなくても、等しい角が「この $4$ 点は同じ円の上」と教えてくれる。いったん円が見えれば、Step 6 の道具がそのまま使える。",
          figure: "<<MGH_43_9>>",
        },
      ],
      formulaPreview: "∠ABD = ∠ACD → A, B, C, D は同じ円周上 → ∠BDC = ∠BAC = 52°",
      figureMarker: "<<MS43_CONVERSE>>",
    },
    {
      id: "step10",
      position: 10,
      questionText:
        "△$ABC$ が円 $O$ に内接しています（$3$ つの頂点がみな円 $O$ の周上にあります）。$\\angle BAC = 64^\\circ$ のとき、$\\angle OBC$ は何度でしょう？",
      answer: 26,
      unit: "°",
      unknownLabel: "∠OBC の大きさ",
      variationFromPrevious: "composite",
      compareWithStepId: "step3",
      hints: [
        {
          layer: 1,
          text: "Step 3 と比べてみよう。あのときは中心角から、二等辺三角形の底角へ向かった。今は何がわかっていて、何を求める？",
        },
        {
          layer: 2,
          text: "Step 3 と変わったのは、中心角が書かれておらず、わかっているのが円周角 $\\angle BAC$ であることと、直径がひかれていないこと。$\\angle OBC$ をもつ二等辺三角形から見て、中心角はどこにある？ Step 3 と同じ場所？",
        },
        {
          layer: 3,
          text: "$O$ と $C$ を結ぶ。$\\angle BOC$ は、図の赤い弧 $BC$ に対する中心角なので、円周角 $\\angle BAC$ の $2$ 倍で $64^\\circ \\times 2 = 128^\\circ$。△$OBC$ は $OB = OC$（図の青い $2$ 本・半径）の二等辺三角形なので、$\\angle OBC = (180^\\circ - 128^\\circ) \\div 2 = 26^\\circ$。答えは $26^\\circ$。もう $1$ つの道：$B$ を通る直径 $BD$ をひくと、$\\angle BDC = \\angle BAC = 64^\\circ$（同じ弧 $BC$）、$\\angle BCD = 90^\\circ$（半円）なので、$\\angle OBC = \\angle DBC = 180^\\circ - 90^\\circ - 64^\\circ = 26^\\circ$。$2$ つの道が同じ $26^\\circ$ に着く。中心角の半分と、半径でできる二等辺三角形——この系列の $2$ つの道具だけで、角の値が $1$ つしか書かれていない図の角が決まった。",
          figure: "<<MGH_43_10>>",
        },
      ],
      formulaPreview: "∠BOC = 64° × 2 = 128° → ∠OBC = (180° − 128°) ÷ 2 = 26°",
      figureMarker: "<<MS43_CIRCUM>>",
    },
  ],
  derivation: `**中心の問い** ｜ 円周のどこから見ても、同じ弧を見込む角は変わらない。しかもそれは中心角のちょうど半分——なぜ『半分』で、なぜ場所によらないのか？ 二等辺三角形と外角だけで説明できるのでは？

────────

**円周角と中心角**

円 $O$ の周上に $3$ 点 $A$、$B$、$P$ があるとき、$\\angle APB$ を弧 $AB$ に対する [円周角]、$\\angle AOB$ を弧 $AB$ に対する [中心角] といいます。この系列で見つけたのは、次の $2$ つです（円周角の定理）。

$$\\angle APB = \\dfrac{1}{2}\\,\\angle AOB$$

① $1$ つの弧に対する円周角は、その弧に対する中心角の半分。② 同じ弧に対する円周角は、どこから見ても等しい。② は ① からすぐ出ます。中心角は弧で決まるので、その半分の円周角も弧で決まり、点 $P$ の場所には関係しないからです。

**忘れても導ける——使うカードは $2$ 枚だけ**

$1$ 枚目は「半径はみな等しい」。だから $O$ と円周上の $2$ 点を結ぶと、いつも二等辺三角形になり、底角が等しい。$2$ 枚目は「三角形の外角は、隣り合わない $2$ つの内角の和」（系列「平行線と角・多角形の角」）。

<<MS43_THREE_CASES>>

1. **中心 $O$ が円周角の辺の上にある（Step 1〜3）**：$PB$ の側にできる △$OPB$ は $OP = OB$ の二等辺三角形。$\\angle BOA$ はその外角なので、底角 $2$ つ分。よって $\\angle BOA = 2\\,\\angle OPB$。
2. **中心 $O$ が円周角の内側にある（Step 4）**：$P$ から直径 $PQ$ をひくと、1. の形が $2$ つできる。$\\angle AOQ = 2\\,\\angle APO$、$\\angle BOQ = 2\\,\\angle BPO$ を足して $\\angle AOB = 2(\\angle APO + \\angle BPO) = 2\\,\\angle APB$。
3. **中心 $O$ が円周角の外側にある**：同じく直径 $PQ$ をひくと、今度は $2$ つの形が重なる。大きいほうから小さいほうを引いて $\\angle AOB = \\angle BOQ - \\angle AOQ = 2(\\angle BPQ - \\angle APQ) = 2\\,\\angle APB$。

どの場合も、直径を $1$ 本ひいて 1. に戻すだけ。だから「半分」を忘れても、二等辺三角形と外角からいつでも組み立て直せます。

**半円の弧は直角（Step 5）**

直径を見込む中心角は一直線の $180^\\circ$ なので、半円の弧に対する円周角は $90^\\circ$。直径の両はしと円周上の点を結んだ三角形は、いつも直角三角形です。

**円周角は弧に比例する（Step 7）**

中心角を $2$ 倍、$3$ 倍にすると弧も $2$ 倍、$3$ 倍になり（系列「おうぎ形の弧と面積」）、円周角はその半分なので、円周角も弧の長さに比例します。

**中心角は $180^\\circ$ をこえてもよい（Step 8）**

小さいほうの弧の上にある点は、大きいほうの弧を見込みます。そのとき中心角は $180^\\circ$ より大きく、円周角は $90^\\circ$ より大きい。「$\\angle AOB$ は $180^\\circ$ 以下」と思いこむと、どちらの弧の中心角なのかを取りちがえます。

────────

**もっと深く**

**円周角の定理の逆（Step 9）**

$2$ 点 $C$、$P$ が直線 $AB$ について同じ側にあり、$\\angle APB = \\angle ACB$ ならば、$4$ 点 $A$、$B$、$C$、$P$ は $1$ つの円周上にある。これを [円周角の定理の逆] といいます。逆は「逆だから正しい」のではなく、あらためて証明が要ります。$A$、$B$、$C$ を通る円をかき、$P$ がその円の内部にあれば $\\angle APB$ は $\\angle ACB$ より大きく、外部にあれば小さくなることを、三角形の外角を使って示します。内部でも外部でも角がずれるのだから、角が等しいなら $P$ は円周上——という筋です。とくに $\\angle APB = 90^\\circ$ なら、$P$ は線分 $AB$ を直径とする円の上にあります。

**紙に書くときの型（1 例）**

Step 1 の形を証明として書くと、次のようになります。

> △$OPB$ において、$OP = OB$（半径）だから $\\angle OBP = \\angle OPB$ ……①。
> $\\angle BOA$ は △$OPB$ の外角だから $\\angle BOA = \\angle OPB + \\angle OBP$ ……②。
> ①、② より $\\angle BOA = 2\\,\\angle OPB$。

**この先の景色**

- 前の系列「平行線と角・多角形の角」（外角）と「二等辺三角形と直角三角形」（底角）——この系列の証明は、その $2$ つだけでできている
- 次の系列「円の接線と2つの円」——接線は接点を通る半径に垂直。ここでも半径でできる二等辺三角形と直角三角形が主役になる
- 高校「円周角と中心角」——中学のこの系列を前提に、「半分」から出発して弧を一周たどる角の追跡や、外心との結びつきへ進む
- 高校「内接四角形と接弦定理」——円に内接する四角形の向かい合う角の和が $180^\\circ$ になるのは、$2$ つの円周角が合わせて円一周分の弧を見込むから。円周角の点を接点まで動かすと、接線と弦のつくる角が現れる

**出典**

- 岡部恒治・北島茂樹（編）（2025）『改訂版 体系数学2 幾何編［中学2,3年生用］』数研出版
  — 第3章2節「円周角」（中心角と弧、円周角の定理と中心の位置による場合分け、半円の弧に対する円周角、円周角と弧、円の内部と外部、円周角の定理の逆）の構成を参考。この系列では、証明の作文は問わず、証明の関節（二等辺三角形の底角・外角の値）を値で問い、円をかかない $4$ 点と内接三角形を山場に置いた。問題の値と図の設定はすべてオリジナル。

────────

**問いに戻ると**

なぜ「半分」なのか——半径はみな等しいので、中心と円周上の点を結ぶと二等辺三角形ができ、中心角はその外角＝底角 $2$ つ分になるから（Step 1〜3）。中心が円周角の内側でも外側でも、直径を $1$ 本ひけば同じ形に戻る（Step 4）。なぜ場所によらないのか——円周角は「その弧の中心角の半分」で、中心角は弧だけで決まるから（Step 6）。角を決めているのは点ではなく弧。だから角は弧に比例し（Step 7）、半円なら直角になり（Step 5）、逆に等しい角で見込む点は同じ円の上に集まる（Step 9）。二等辺三角形と外角——この $2$ 枚のカードだけで、円の角はすべて説明できました。`,
};
