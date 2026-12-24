'use strict';
/* つながりの 地図：前の 単元の 考え方が、べつの 単元で もう一度 出てくる 所を、指で 線にする。
   1本＝[前の単元, 何問目(0から), 後の単元, 何問目, 名前, 前では, 後では, 同じところ]。両方の 問題を とくと、結べる */
const TNL=[
['+',0,'b',0,'10の まとまり','10ぴき そろうと、トオに まとまる。','トオを ほどくと、10ぴきに もどる。','10を 1つの まとまりに 見て いる。まとめると くりあがり、ほどくと くりさがり。'],
['+',9,'z',2,'むすぶと消える','あかと しろを むすぶ。むすんだ ぶんを のけると、あかが 3こ のこる。','＋1と−1を組にする。組は0になって、＋5がのこる。','組にした分は消えて、ちがいだけがのこる。'],
['b',0,'z',5,'たりないときは','ばらは 5ひき。9ひき とれないから、トオを ほどいて 10ぴきと 5ひきに する。','＋3から＋8は取れないから、0の組を5つ入れて、＋8と−5にする。','大きさはそのままで、見え方だけをかえると、取れるようになる。'],
['b',4,'eq',5,'うしろからもどる','8ひき のって、6ひき のこった。のった 8ひきを もどすと、はじめの 14ひき。','xに8をかけて、5をたすと−15。5をひいて、8でわると、xにもどる。','したことを、うしろからもどしていくと、はじめの数がわかる。'],
['k',0,'sen',1,'1ふえるごとに','5×3から 5×4へ。かける 数が 1 ふえると、答えは 5 ふえる。','y＝4x−7。xが1増えると、yは4増える。','1増えるごとに、いつも同じだけ増えていく。'],
['k',7,'r',0,'いくつ分かな','8×□＝40。8の いくつ分で、40に なる？','17こを 5こずつ。5の いくつ分まで 取れる？','どちらも「いくつ分か」を さがして いる。だから、わり算に 九九が 使える。'],
['k',6,'eda',1,'同じ数ずつ','7が 4つ分だから、7×4。','4人のだれが1番目でも、そのあとは3人ずつ。だから、4×3×2×1。','同じ数ずつあるから、1つずつ数えなくても、かけ算でわかる。'],
['r',0,'haya',6,'中にいくつ分','17この中に、5こが いくつ分？ 3つ分と、あまり 2。','1400mの中に、70mがいくつ分？ 20こ分だから、20分。','こ数でも長さでも、「中にいくつ分あるか」は、わり算でわかる。'],
['kaku',6,'haya',5,'時計と自動車','長いはりは、1分で6°回る。25分で、6×25＝150。','自動車は、1時間で45km進む。3時間で、45×3＝135。','同じ時間に、同じだけ回る・進む。だから、時間の数をかければいい。'],
['f',1,'iro',2,'両方に同じ数','{2/5} の分母と分子に2をかけると {4/10}。大きさは同じ。','3:4 の両方に3をかけると 9:12。色は同じ。','両方に同じ数をかけても、変わらないものがある。'],
['f',3,'iro',5,'1つ分をそろえる','{3/4} は {1/12} が9こ、{1/6} は {1/12} が2こ。だから、たせる。','{3/4} は {1/12} が9こ、{2/3} は {1/12} が8こ。だから、9:8。','1つ分の大きさをそろえると、分数も「何こ分」でたしたり、くらべたりできる。'],
['iro',2,'waru',0,'いっしょに3ばい','青3ばいと白4はい。両方を3ばいして、青9はいと白12はい。','{1/3} mで {2/7} kg。両方を3ばいして、1 mで {6/7} kg。','いっしょに変わる2つの量は、両方を同じ数倍しても、関係がくずれない。'],
['n',0,'maru',2,'切ってならべる','平行四辺形を切って動かすと、長方形になる。','円を細かく切ってならべると、長方形に近づく。','切ってならべかえても、広さは同じ。知っている形に直せば、面積がわかる。'],
['mean',6,'haya',7,'まん中ではない','平均12さつの20人と、平均17さつの30人。まん中の14.5さつではなく、15さつ。','行きは時速60km、帰りは時速40km。まん中の50kmではなく、時速48km。','平均どうしのまん中は、使えないことがある。合計にもどしてから、分ける。'],
['haya',1,'waru',9,'1時間分にする','3時間で240km。3でわると、1時間分は80km。','{3/4} 時間で {9/2} km。{3/4} でわると、1時間分は6km。','時間が整数でも分数でも、1時間分を求めるのは、わり算。'],
['haya',5,'sen',4,'ひととびと傾き','1時間進むごとに、道のりは45km増える。','右へ1進むごとに、グラフは3上がる。','「1つ進むごとに、どれだけ変わるか」を見ている。速さは、道のりのグラフの傾きになる。'],
['waru',2,'eq',8,'逆数で1にする','{4/7} に {7/4} をかけると1。わる数が1になる。','−{2/5} に −{5/2} をかけると1。xが1つ分だけになる。','逆数をかけると、1になる。1つ分がわかれば、答えがわかる。'],
['z',3,'eq',2,'0より小さくても','(＋6)＋(−15)＝−9。6より大きい数を引いても、答えがある。','x＋11＝6。両方から11をひくと、x＝6−11＝−5。','0より小さい数を知っているから、小さい数から大きい数もひける。'],
['maru',1,'sym',7,'同じ三角形が4つ','正方形を2本の対角線で切る。直角をはさむ辺が10cmの三角形が4つで、50×4＝200。','紙を2回折って切る。直角をはさむ辺が2cmと3cmの三角形が4つで、3×4＝12。','直角に交わる2本の線で、同じ形が4つに分かれる。1つ分がわかれば、4倍で全部がわかる。'],
['n',0,'sym',9,'動かしても同じ大きさ','左はしの三角形を切って、右へずらす。長方形と同じ広さだとわかる。','片方を180°回すと、もう片方にぴったり重なる。だから、ちょうど半分だとわかる。','ずらしても回しても、形の大きさは変わらない。だから、広さをくらべられる。'],
['+',0,'toki',4,'ちょうどで くぎる','9＋5。9は あと 1で 10。10と、のこりの 4で 14。','9時50分から 10時まで 10分。10時から あと 15分。あわせて 25分。','ちょうどの ところ（10や 10時）で いちど くぎると、のこりが すぐ わかる。'],
['toki',0,'kaku',6,'はりの うごき','長い はりが 20目もり すすむと、20分。','長いはりは、1分で6°回る。25分で、6×25＝150。','同じはりの動きを、時間で見ることも、回った角で見ることもできる。'],
['k',0,'hiro',6,'表の外でも','5×3から 5×4へ。かける 数が 1 ふえると、答えは 5 ふえる。','3×9から3×10へ。かける数が1ふえると、答えは3ふえる。','同じきまりが、九九の表の外でもそのまま使える。'],
['hiro',4,'n',0,'切っても同じ','9×6の花ばたけを、5×6と4×6に切る。あわせると、もとの54。','平行四辺形を切って動かすと、長方形になる。広さはもとのまま。','切り分けても、全体の大きさは変わらない。だから、知っている形や九九に直してよい。'],
['hiro',9,'men',1,'10といくつに分ける','3×14を、3×10と3×4に分けて、30＋12＝42。','7×12を、7×10と7×2に分けて、70＋14＝84。','花の数も石の数も、10れつと、のこりに分ければわかる。'],
['men',9,'n',8,'道をはしへよせる','2本の道をはしへよせると、のこりは1つの長方形。18×28＝504。','ななめの道をのぞいて、左右をよせると、のこりは1つの長方形。12×17＝204。','動かしても、のこりの広さは変わらない。長方形にすれば、1回のかけ算でわかる。'],
['men',6,'tai',7,'100倍が2つ、3つ','1mは100cm。たてと横の2つが100倍で、1m²は100×100＝10000cm²。','1mは100cm。たて・横・高さの3つが100倍で、1m³は100×100×100＝1000000cm³。','長さをかける回数だけ、100倍がくり返される。'],
['tai',0,'sen',1,'1だんごとに','1だんふえるごとに、つみ木は6こずつふえる。4だんで24こ。','y＝4x−7。xが1増えると、yは4増える。','1つ進むごとに、いつも同じだけ増えていく。'],
['n',0,'pita',9,'動かしても広さは同じ','切って動かすと、長方形。底辺5cm、高さ4cmで、5×4＝20。','三角形を動かすと、斜めの正方形が2つの正方形に変わる。3²＋4²＝25。','形は変わっても、広さはふえも、へりもしない。だから、わかる形に直して求められる。'],
['men',5,'pita',0,'かこんで、ひく','かどを切り取った形。大きい長方形から、かけらをひく。8×10−3×4＝68。','斜めの正方形。大きい正方形でかこんで、三角形4つをひく。25−8＝17。','そのままでははかれない形も、はかれる形でかこんで、余分をひけばわかる。'],
['tai',3,'pita',3,'わかっている分から、もどる','10×6×□＝240。240を60でわって、高さは4cm。','12²＋x²＝37²。37²から12²をひいて、x²＝1225。xは35cm。','全体がわかっていれば、式を逆向きにたどって、わからない長さにもどれる。'],
['fla',1,'sym',4,'中心は、まん中','半径9cmの円。中心の左も右も9cmで、直径は18cm。','点対称な図形。AからBまでが18cmなら、中心までは9cm。','中心から両がわまで、同じ長さ。だから、2ばいと半分で行き来できる。'],
['fla',2,'maru',5,'半径がわかれば円がきまる','直径26cmの円は、コンパスを13cm開けばかける。','面積78.5cm²の円。78.5÷3.14＝25、25＝5×5で、半径は5cm。','直径から見ても、面積から見ても、半径にもどれば、どんな円かがきまる。'],
['fla',8,'men',9,'重なりは2回数えない','円を重ねて4つ。10×4の40cmでは、重なりを2回数えてしまう。ほんとうは25cm。','道が2本ある公園。2本の道が重なるところを、2回ひいてしまわないように、はしへよせる。18×28＝504。','重なっているところがあるときは、1回だけ数えるくふうをする。'],
['maru',5,'mog',0,'広さからもどる','面積78.5cm²の円。半径×半径が25だから、半径は5cm。','面積49cm²の正方形。1辺×1辺が49だから、1辺は7cm。','同じ数を2つかけた数がわかれば、もとの長さにもどれる。'],
['sym',4,'mog',7,'0で折り返す','点対称な図形。AからBまでが18cmなら、中心までは9cm。','−√40と√40。0からの長さは、どちらも√40。','まん中から両がわまで、同じ長さ。だから、片方がわかれば、もう片方もわかる。'],
['mog',3,'pita',4,'√で長さを書く','斜めの正方形の広さは10cm²。1辺は√10cm。','2²＋5²＝29。斜辺は√29cm。','2乗した数がわかれば、書き切れない長さも、√を使ってきちんと書ける。'],
['heb',0,'fla',2,'半分にする','8cmの テープを 半分に おる。4×2＝8で、1つ分は 4cm。','直径26cmの円。コンパスを開くのは、その半分の13cm。','2つ分が全体。だから、全体を2つに分ければ、1つ分がわかる。'],
['heb',3,'f',1,'1つ分を半分に','半分を もう 1回 半分に おる。1つ分は {1/4} に なる。','{2/5} の分母と分子に2をかけると {4/10}。大きさは同じ。','1つ分を半分にすると、同じ大きさの中に、2ばいの数が入る。'],
['heb',0,'sym',7,'おって 同じ形','テープを おって かさねる。ぴったり かさなるから、同じ 長さ。','紙を2回折って切る。ひらくと、同じ三角形が4つ。','折ってぴったり重なるものは、同じ形で、同じ大きさ。'],
['+',0,'peri',1,'10で 1つに','10ぴき そろうと、トオに まとまる。','3Lの 水を 1dLの ますへ。1Lが、ちょうど 10ぱいに なる。','10こで、1つ 大きい まとまりに なる。数でも 水でも 同じ。'],
['peri',4,'f',3,'そろえてから','2dLの コップと 5dLの コップ。1dLの ますに そろえると、16と 20で くらべられる。','{3/4} は {1/12} が9こ、{1/6} は {1/12} が2こ。だから、たせる。','1つ分の大きさがちがうままでは、たすことも、くらべることもできない。'],
['peri',0,'men',0,'1つ分のいくつ分','ポットの 水を 1dLの ますへ。6つ分だから、6dL。','1cm²の 正方形を しきつめる。15こ分だから、15cm²。','水でも広さでも、同じ1つ分をきめて、いくつ分かを数える。'],
['eq',0,'kit',2,'両方から同じだけ','天びんの両方の皿から、同じ15gを取る。つり合ったまま、缶だけがのこる。','5x−2y＝19から、2x−2y＝4をひく。左からも右からも等しいものを取るから、等しいまま。','等しいものから等しいものを取っても、等しいまま。だから、消していける。'],
['sen',1,'kit',0,'xが1進むと','y＝4x−7。xが1増えると、yは4増える。','3x＋y＝17の表。xが1増えると、yは3ずつ減る。','文字が2つの式は、表にすると、決まった数ずつ変わっていく。'],
['f',3,'kit',5,'12にそろえる','{3/4} と {1/6}。4と6の最小公倍数の12で、分母をそろえる。','4yと−6y。4と6の最小公倍数の12で、係数をそろえる。','ばらばらな数は、両方がなれるいちばん小さい数にそろえると、たせる。'],
['kan',2,'f',3,'4と6の12','4ずつと6ずつとぶと、12ではじめて出会う。12は4と6の最小公倍数。','{3/4} と {1/6}。分母を12にそろえると、たせる。','はじめて出会う数が、そのまま通分の分母になる。'],
['kan',7,'f',5,'24と36をわる12','24と36を、同じ長さに切り分ける。いちばん長いのは12。','{24/36} の分母と分子を12でわると {2/3}。','どちらもわり切れるいちばん大きい数でわると、約分が1回ですむ。'],
['k',8,'kan',6,'12に なる 数','かけて 12に なる 九九。2と6、3と4が 見つかる。','たて12cmをぴったり切り分ける長さ。1、2、3、4、6、12。','かけて12になる数は、12をわり切る数。九九の表の中に、約数がかくれている。'],
['r',1,'kan',9,'あまりを のぞくと','くりが29こ。4こずつ入れると、1こあまる。入ったのは28こ。','あめが29こで、1こあまった。配ったのは28こ。','あまりをのぞいた数は、ぴったりわり切れる。'],
['iro',2,'zou',3,'たすのではなく、かける','青3ばいと白4はいの水色。青を9はいにするなら、白も3倍して12はい。','4cmの辺が6cmになった。8cmの辺も1.5倍して12cm。','同じ数をたすと、色も形も変わってしまう。同じ倍なら、変わらない。'],
['men',6,'zou',8,'面積は 倍を2回','1mは100cm。でも1m²は、100×100で10000cm²。','長さが3倍の拡大図。面積は、3×3で9倍。','たてにも横にも同じ倍になるから、面積には倍が2回かかる。'],
['zou',4,'sen',5,'かどが 1本の線に','たて4cm、横6cmと同じ形の長方形。かどが1本の直線の上にならぶ。','傾き{3/5}。右へ5進むと、上へ3。どこでも同じ割合で上がる。','たてと横の割合が変わらないと、まっすぐな線になる。'],
['b',0,'hot',9,'10こにほどく','ばらから 9ひき とれない。トオを ほどくと、10ぴきになる。','2Lから0.7Lはとれない。1Lを分けると、0.1Lが10こになる。','とれないときは、大きい1つを10こに分ける。10でも1でも、同じやり方。'],
['heb',1,'hot',0,'同じ大きさに分ける','テープを、同じ長さの2つに分けた1つ分。{1/2}と書く。','1Lを、同じかさの10に分けた1つ分。0.1Lと書く。','1に足りない分は、1を同じ大きさに分けて、そのいくつ分で書く。'],
['hot',8,'f',3,'小さい1つ分で数える','0.6は0.1の6こ分、0.8は8こ分。合わせて0.1の14こ分。','{3/4} は {1/12} が9こ、{1/6} は {1/12} が2こ。だから、たせる。','同じ1つ分の何こ分かで見れば、小数も分数も、整数のように、たせる。'],
['peri',1,'hot',4,'小さいほうで数える','3Lを 1dLの ますへ うつすと、30ぱい。','2.8を0.1に分けると、28こ。','大きい1つを10こに分けると、数は10倍。量は変わらない。'],
['r',6,'dan',8,'足りるように上へ','30人を4人ずつ。7台だと2人乗れないから、8台にする。','340円は400円、240円は300円、440円は500円と見る。','足りないとこまるときは、はんぱがあれば、1つ上の数にする。'],
['hot',7,'dan',2,'1つの位で決まる','1.9と2。小数点の左の1と2だけで、大きさが決まる。','74630。千の位の4だけで、7万のほうへころがるとわかる。','上の位で決まれば、それより下の数字は見なくていい。'],
['r',3,'dan',7,'どこから どこまで','6でわったあまりは、1から5までの5つ。','240になる整数は、235から244までの10こ。','なかまの両はしを見つければ、いくつあるか数えられる。'],
['zou',7,'nek',7,'かげではかる','かげの三角形をのばす。形は同じだから、高さもかげも同じ倍。','高さは、かげの長さに比例する。いつも、かげの{4/3}倍。','同じ時刻なら、大きさがちがっても、高さとかげの割合は変わらない。'],
['haya',7,'nek',4,'道のりは変わらない','行きは時速60km、帰りは時速40km。道のりは同じで、時間がちがう。','時速40kmで3時間、時速50kmで2.4時間。道のりはどちらも120km。','速さ×時間がいつも同じなら、速いほど、時間は短くなる。'],
['nek',2,'sen',5,'まっすぐのわけ','横4、たて10の点。0の点からここまで、たて÷横はいつも2.5。','傾き{3/5}。右へ5進むと、上へ3。どこでも同じ割合で上がる。','決まった数は、グラフの傾き。変わらないから、まっすぐになる。'],
['n',0,'tri',1,'知っている形にかえる','はしを切って動かすと、長方形になる。だから、5×4。','半回転したもう1まいをくっつけると、平行四辺形になる。その半分。','はじめての形は、面積のわかる形に変えて求める。'],
['n',5,'tri',4,'底辺を取りかえる','15×8と10×12。どちらの辺を底辺にしても、120。','6×8÷2と10×4.8÷2。ころがしても、24。','見方を変えても形は同じだから、面積は変わらない。'],
['men',5,'tri',9,'まわりからひく','大きい長方形から、切り取ったかどの長方形をひく。','正方形から、まわりの直角三角形3つをひく。','求めにくい形は、全体から、わかる形をひいて残りを見る。'],
['maru',6,'tri',7,'2倍が2回','直径が2倍の円は、広さが4倍。2まい分ではない。','底辺も高さも2倍の三角形は、広さが4倍。','たての方向でも横の方向でも2倍になるから、面積は2×2倍。'],
['hiro',4,'pan',9,'分けるのも、まとめるのも','9を5と4に分けて、5×6と4×6。あわせて9×6。','28×15と72×15。まとめて、(28＋72)×15。','同じ数をかけているなら、分けても、まとめても、答えは同じ。'],
['pan',9,'tri',8,'同じ底辺でまとめる','28×15＋72×15は、(28＋72)×15。','8×3÷2＋8×5÷2は、8×(3＋5)÷2。','どちらの式にも同じ数がある。だから、先にまとめてから、かけられる。'],
['pan',9,'maru',7,'3.14をまとめる','どちらも15をかけている。まとめて、100×15。','どちらも3.14をかけている。まとめて、(49−9)×3.14。','同じ数をかけているなら、1回のかけ算にまとめられる。'],
['pan',5,'eq',5,'外がわからもどる','(□＋7)×4＝60。先に4でわって、次に7をひく。','8x＋5＝−15。先に5をひいて、次に8でわる。','最後にした計算から、順番にもどしていくと、はじめの数がわかる。'],
['kat',0,'fla',6,'どこから見ても まるい','どこも まるい かたちは、ころがる。','どこから見ても円に見える形を、球という。','大きさや色ではなく、「どこも丸い」ことで、なかまが決まる。'],
['kat',5,'tri',0,'さんかく2まいで 四角','さんかくの いろいた 2まいで、ましかくが 1つ。','底辺×高さ÷2。三角形は、四角形の半分。','三角形を2つ合わせると、四角形になる。'],
['kat',6,'men',9,'重なりは 1回だけ','さかいめの ぼうは、2かい かぞえない。','道の交わる所は、2回数えない。','重なっている所を2回数えたら、1回分をとる。'],
['kat',8,'sym',3,'うごかして 重ねる','まわしたり、うらがえしたり して、ぴったり かさねる。','180°回して、もとの形にぴったり重ねる。','向きがちがって見えても、動かして重なれば同じ形。'],
['kat',7,'bev',2,'ぼうの数で わける','さんかく 1つに、ぼうは 3ぼん。','三角形は 3本ずつ、四角形は 4本ずつ。','1つに何本いるかが決まっているから、何こできるかがわかる。'],
['bev',3,'kaku',1,'直角を ものさしに','三角じょうぎの 直角を、かどに あてて くらべる。','直角は90°。その3つ分で、270°。','かどの大きさは、「直角」をもとにすると、くらべたり、数えたりできる。'],
['bev',6,'hiro',5,'かける前の数','□×4＝36。9の 4つ分で 36。','□×6＝42。7×6＝42。','かけた答えがわかっているとき、九九をぎゃくにたどると、かける前の数がわかる。'],
['bev',4,'sym',1,'おると 重なる','長方形を 半分に おると、むかい合う 辺が 重なる。','長方形を半分に折る折り目が、対称の軸。','折って重なるから、両がわの長さが同じだとわかる。'],
['bev',9,'men',5,'切り取った あと','長方形から 正方形を 切りとって、のこりを 見る。','長方形から小さい長方形を切り取って、のこりを見る。','もとの長さから切った長さをひくと、のこりの辺の長さがわかる。'],
['kaku',0,'ris',0,'まっすぐは 180°','半回転すると、辺はまっすぐ。180°。','三角形の3つの角を集めると、まっすぐ。180°。','まっすぐにならんだら、その角の合計は、いつも180°。'],
['bev',7,'ris',3,'三角形 2つに 切る','長方形を ななめに 切ると、三角形が 2つ。','四角形に対角線を引くと、三角形が2つ。','四角形は、三角形2つ分。三角形を1つ分にすると、角も調べられる。'],
['men',5,'ris',6,'余分をひく','大きい長方形から、切り取った長方形をひく。','6つの三角形の角から、まん中の角をひく。','はじめに多めに数えて、いらない分をひけば、ほしい分がのこる。'],
['k',7,'ris',8,'いくつ分から もどる','8×□＝40。8の 5つ分。','1440°は、180°の8つ分。だから辺は10本。','合計がわかっているとき、「1つ分のいくつ分か」を逆にたどる。'],
['kaku',5,'ris',9,'1まわりのこり','1まわりの360°から、220°をひく。','1まわりの360°から、紙3まい分をひく。','点のまわりは、いつも360°。わかっている角をひけば、のこりがわかる。'],
['tai',0,'pen',0,'1段の いくつ分','直方体を、1cm³の立方体の段に分けて数える。','底面を引き上げると、1cmの段が重なる。','1段分がわかれば、あとは段の数をかけるだけ。'],
['maru',6,'pen',7,'半径の2倍は 2回かかる','直径が2倍のピザは、広さが4まい分。','半径が2倍の円柱は、底面積が4倍。','円の面積では半径を2回かけるから、2倍が2×2の4倍になる。'],
['maru',7,'pen',8,'輪の形','大きい円から、小さい円をひく。','大きい円柱から、くりぬいた円柱をひく。','中がぬけた形は、ぜんぶからぬいた分をひけばいい。'],
['tai',3,'pen',5,'体積から 高さへ','体積240cm³を、たて×横でわると高さ4cm。','体積314cm³を、底面積でわると高さ4cm。','体積は底面積×高さ。だから、体積を底面積でわれば高さにもどる。'],
['tai',8,'pen',9,'水が おしえてくれる','石をしずめて上がった水の分が、石の体積。','入れ物をうつしかえても、水の体積は同じ。','水は形をかえても体積がかわらない。だから、底面積でわれば深さもわかる。'],
['kat',4,'ham',0,'2つずつの 組','さいころに シールを はると、上と 下、右と 左、前と 後ろ。','色紙も、むかい合う 面に 2まいずつ、3組。','むかい合う 2つを 組に すると、見えない ところも わすれずに 数えられる。'],
['kat',6,'ham',1,'1本で 2やく','くっついた ところの ぼうは、1本だけで いい。','はこの 辺は、となり合う 2つの 面の さかい目。','さかい目の 線は、両がわの 形で 分け合う。だから 2回 数えない。'],
['bev',2,'ham',5,'ざいりょうから 数へ','のこりの 直線は 8本。四角形は 4本で 1つ。','ねんど玉は 24こ。はこは 8こで 1つ。','1つ分に いくつ いるかが きまって いると、ざいりょうの 数から 作れる 数が わかる。'],
['tai',1,'ham',3,'3つの 長さ','たて・横・高さの 3つで、体積が きまる。','たて・よこ・高さの 3つで、ひごの 長さが ぜんぶ きまる。','はこの 形は、3つの 長さが わかれば、ほかの ところも ぜんぶ わかる。'],
['bev',5,'ham',4,'1つの 長さで わかる','正方形は、1つの 辺で まわりの 長さが わかる。','さいころの 形は、1つの 辺で 12本 ぜんぶ わかる。','ぜんぶ 同じ 長さなら、1つ わかれば のこりも わかる。']];
const tnK=l=>`${l[0]}${l[1]}-${l[2]}${l[3]}`,tnS=()=>S.tn||(S.tn={f:{},me:[]}),tnOk=(id,k)=>!!S[id]&&dOn(U[id],k),tnCan=l=>tnOk(l[0],l[1])&&tnOk(l[2],l[3]),tnHas=l=>!!tnS().f[tnK(l)];
/* 考え方の 棚：[名前, ひとこと, 絵, TNLの 番号]。どの線も、ちょうど1つの 棚に 入れる（tnk.mjs で たしかめる） */
const TNF=[['10で まとめる','10こで1つ。まとめたり、ほどいたり。','<path d="M-12 -11h7v7h-7zM-12 4h7v7h-7z" fill="#ffd24a"/><path d="M1 -11H12V11H1Z" fill="#ff8f7a"/>',[0,20,24,40,53,56]],['1つ分を きめる','何の、いくつ分？ 1つ分がそろえば、くらべられる。','<path d="M-14 -6H14V6H-14Z" fill="#fff"/><path d="M-14 -6H-5V6H-14Z" fill="#7fc3f0"/><path d="M4.500 -6V6" fill="none"/>',[5,6,7,10,14,38,41,42,45,46,54,55,67,68,69,75,76,81,85,90]],['形を かえても 同じ','動かしても、切っても、大きさは変わらない。','<path d="M-14 9L-7 -9H4L-3 9Z" fill="#a5d08a"/><path d="M6 -4H14V9H6Z" fill="#a5d08a"/>',[2,12,19,23,25,28,63,64,72,74,80,89]],['同じずつ 変わる','1つ進むと、どれだけ変わる？','<path d="M-13 11V5H-6V-1H1V-7H8V-12" fill="none"/><circle cx="9" cy="-10" r="3" fill="#ff8f7a"/>',[4,8,15,21,22,27,44,52,60,61,62]],['何倍で 見る','たすのではなく、かける。両方に同じ数。','<path d="M-13 3H-5V11H-13Z" fill="#c7a6e8"/><path d="M-2 -11H13V11H-2Z" fill="#c7a6e8"/>',[9,11,26,47,50,51,66,86]],['ぎゃくに たどる','わかっている所から、うしろへもどる。','<path d="M12 8A12 12 0 1 0 -9 6M-9 6l-5 -6M-9 6l7 -3" fill="none" stroke="#d3261a"/>',[3,13,16,30,32,34,36,48,70,77,83,88,92]],['とって のこりを見る','いらない分を取ると、見たいものがのこる。','<path d="M-13 -11H13V11H-13Z" fill="#ffd24a"/><path d="M3 -11H13V0H3Z" fill="#fff" stroke-dasharray="3 3"/>',[1,29,33,43,49,65,73,79,82,84,87,91]],['まん中の 両がわ','まん中から見ると、右と左は同じ。','<path d="M0 -13V13" fill="none" stroke-dasharray="4 3"/><path d="M-3 -9V9L-14 9Z" fill="#8fd3c4"/><path d="M3 -9V9L14 9Z" fill="#8fd3c4"/>',[17,18,31,35,37,39,78]],['どこで 決まる？','はしや、決め手の数をさがす。','<path d="M-14 5H14M-10 0V10M10 0V10" fill="none"/><path d="M4 2V-12L13 -8L4 -4" fill="#ff8f7a"/>',[57,58,59,71,93,94]]],tnFam=i=>TNF.findIndex(f=>f[3].includes(i));
/* 場所：[id, 横長のx,y, スマホのx,y, 縦長タブレットのx,y] */
/* 置き場所は、札と札・線と札が 重ならないように 機械で さがした もの */
const TNN=[['ham',.674,.613,.204,.69,.683,.419],['pen',.651,.237,.85,.718,.174,.772],['ris',.407,.418,.488,.603,.701,.189],['bev',.545,.515,.153,.609,.88,.721],['kat',.786,.501,.406,.765,.545,.72],['pan',.761,.085,.227,.957,.549,.589],['tri',.771,.325,.388,.84,.308,.96],['nek',.077,.205,.29,.459,.217,.476],['dan',.212,.682,.87,.206,.733,.066],['hot',.386,.761,.62,.221,.561,.25],['zou',.192,.272,.29,.531,.383,.656],['kan',.388,.925,.448,.373,.708,.299],['kit',.097,.744,.146,.238,.089,.435],['peri',.484,.681,.58,.299,.339,.358],['heb',.802,.895,.09,.442,.909,.598],['+',.297,.142,.145,.063,.098,.056],['b',.55,.113,.602,.072,.417,.242],['k',.17,.937,.681,.507,.869,.457],['r',.292,.58,.837,.281,.899,.113],['kaku',.642,.423,.893,.494,.554,.111],['f',.466,.859,.328,.3,.533,.377],['n',.677,.96,.599,.857,.485,.958],['mean',.06,.392,.714,.382,.69,.548],['haya',.093,.579,.494,.446,.268,.238],['iro',.394,.589,.092,.311,.414,.49],['eda',.272,.858,.889,.417,.863,.252],['waru',.306,.32,.846,.083,.091,.283],['maru',.9,.602,.505,.957,.494,.844],['z',.4,.079,.324,.05,.117,.165],['eq',.452,.247,.439,.118,.278,.126],['sen',.172,.455,.485,.518,.263,.588],['sym',.925,.874,.091,.885,.712,.797],['toki',.178,.077,.177,.156,.41,.057],['hiro',.54,.934,.438,.69,.731,.685],['men',.677,.784,.631,.775,.328,.848],['tai',.542,.305,.706,.622,.14,.661],['pita',.927,.199,.84,.835,.15,.883],['fla',.808,.723,.172,.806,.667,.955],['mog',.927,.382,.817,.936,.815,.912]];
let TNG=null;const tnOn=(l,id)=>l[0]===id||l[2]===id;
function tnMap(on){document.body.classList.remove('tani');FT++;G=null;sky(3);const n=TNL.filter(tnHas).length,can=TNL.filter(l=>tnCan(l)&&!tnHas(l));
 app.innerHTML=`<i id="bgmk" data-t="sora" data-q="1" hidden></i><div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>つながりの 地図</b></div><button class="pill" id="sn">${sndT()}</button></div><div class="tnm" id="tnm" style="--n:${TNN.length}"><svg id="tnv" aria-hidden="true"></svg>${TNN.map(([id])=>{const s=S[id]&&S[id].step,g=can.some(l=>l[0]===id||l[2]===id);return `<button class="tnn ${s?'':'off'} ${g?'glow':''}" data-n="${id}"><span>${id==='mean'||id==='r'?U[id].art(0,1):U[id].face()}</span><b>${U[id].name.replace(' ',' <br>')}</b></button>`}).join('')}</div>
 <div class="say tns"><div class="g">${pochi('b')}</div><p id="say" aria-live="polite">${can.length?'にている考え方がある。光っている場所どうしを、ゆびで線にしてみよう。':n===TNL.length?'ぜんぶの線がつながった！ 場所にさわると、そこの線だけが見えるよ。':n?'場所にさわると、そこの線だけが見えるよ。もっと解くと、また光るよ。':'いろいろな場所の問題を解くと、にている考え方が光りだすよ。'}</p></div><div class="row" id="tnb"></div>`;
 TNG={sel:null,drag:null,nw:null};$('#hm').onclick=title;$('#sn').onclick=e=>{e.target.textContent=sndN()};tnBtns();tnLay();new ResizeObserver(()=>{if($('#tnm'))tnLay()}).observe($('#tnm'));tnBind();scrollTo(0,0);if(on)tnSel(on)}
function tnBtns(go){const n=TNL.filter(tnHas).length;$('#tnb').innerHTML=`${go?`<button class="btn" id="tgo">そこへ行く</button>`:''}<button class="btn sub" id="tdx">ずかん ${n}／${TNL.length}</button><button class="pill" id="thi">ヒント</button>`;if(go)$('#tgo').onclick=()=>U[go].start();$('#tdx').onclick=tnDex;$('#thi').onclick=tnHint}
const tnP=id=>{const e=$('#tnm'),m=TNN.find(v=>v[0]===id),W=e.clientWidth,H=e.clientHeight,s=innerWidth<761?3:innerWidth<innerHeight?5:1;return[m[s]*W,m[s+1]*(H-18)+2]};
function tnPath(a,b,k){const s=innerWidth<761,B=s?8:12,[x,y]=tnP(a),[X,Y]=tnP(b),d=Math.hypot(X-x,Y-y)||1;return `M${x} ${y}Q${(x+X)/2-(Y-y)/d*B*2} ${(y+Y)/2+(X-x)/d*B*2} ${X} ${Y}`}
function tnLay(){const e=$('#tnm');if(!e)return;const T=TNG,W=e.clientWidth,H=e.clientHeight,v=$('#tnv');v.setAttribute('viewBox',`0 0 ${W} ${H}`);v.setAttribute('width',W);v.setAttribute('height',H);
 e.querySelectorAll('.tnn').forEach(b=>{const[x,y]=tnP(b.dataset.n);b.style.left=x+'px';b.style.top=y+'px';const n=b.dataset.n;b.classList.toggle('sel',T.sel===n);b.classList.toggle('far',!!T.sel&&T.sel!==n&&!TNL.some(l=>(tnHas(l)||tnCan(l))&&tnOn(l,T.sel)&&tnOn(l,n))&&!tnS().me.some(m=>m.includes(T.sel)&&m.includes(n)))});const nr=W<560,w1=nr?8:11,w2=nr?4.5:6;
 let o='',o0='';TNL.forEach((l,i)=>{const k=tnK(l),p=tnPath(l[0],l[2],k),C=['#e4572e','#2f7d8c','#a0509a','#c98a12','#3f7fd0','#4a9a5b'][i%6];if(T.sel&&!tnOn(l,T.sel)){if(tnHas(l))o0+=`<path d="${p}" fill="none" stroke="${C}" stroke-width="${w2*.7}" stroke-linecap="round" opacity=".13"/>`;return}if(tnHas(l))o+=`<path d="${p}" fill="none" stroke="#fff" stroke-width="${w1}" stroke-linecap="round" opacity=".9"/><path class="${T.nw===k?'tnw':''}" pathLength="100" d="${p}" fill="none" stroke="${C}" stroke-width="${w2}" stroke-linecap="round"/><path class="hit" data-l="${i}" d="${p}" fill="none" stroke="transparent" stroke-width="30"/>`;else if(tnOk(l[0],l[1])&&!tnOk(l[2],l[3]))o+=`<path d="${p}" pathLength="100" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1.500 3.500 1.500 3.500 1.500 3.500 1.500 200" opacity=".9"/>`});
 tnS().me.forEach(([a,b])=>{o+=`<path d="${tnPath(a,b,'')}" fill="none" stroke="#6a3fd0" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`});
 if(T.drag){const[x,y]=tnP(T.drag.a);o+=`<path d="M${x} ${y}L${T.drag.x} ${T.drag.y}" stroke="#ffb52e" stroke-width="8" stroke-linecap="round"/><circle cx="${T.drag.x}" cy="${T.drag.y}" r="9" fill="#ffb52e"/>`}v.innerHTML=o0+o}
addEventListener('resize',()=>{if($('#tnm'))tnLay()});
function tnBind(){const e=$('#tnm'),at=v=>{const r=e.getBoundingClientRect();return[v.clientX-r.left,v.clientY-r.top]},near=(x,y,R)=>{let b=null,D=R;TNN.forEach(([id])=>{const p=tnP(id),d=Math.hypot(p[0]-x,p[1]-y);if(d<D){D=d;b=id}});return b};let pid=null,mv=false,s0=null,ln=null;
 /* せまい 画面では 地図が 縦に 長い：何も ない 所を なぞると スクロール、場所に さわると 線 */
 e.addEventListener('touchstart',v=>{const q=v.touches[0];if(innerWidth>760||near(...at(q),48))v.preventDefault()},{passive:false});let bl=null;
 e.onpointerdown=v=>{const p=at(v),a=near(...p,48);if(!a){bl=[v.clientX,v.clientY];return}bl=null;{const h=document.elementFromPoint(v.clientX,v.clientY);ln=h&&h.dataset&&h.dataset.l!==undefined?+h.dataset.l:null}v.preventDefault();pid=v.pointerId;mv=false;s0=p;TNG.drag={a,x:p[0],y:p[1]};try{e.setPointerCapture(pid)}catch(_){}tone(440,0,.06)};
 e.onpointermove=v=>{if(v.pointerId!==pid||!TNG.drag)return;const p=at(v);if(!mv&&Math.hypot(p[0]-s0[0],p[1]-s0[1])<10)return;mv=true;TNG.drag.x=p[0];TNG.drag.y=p[1];const n=near(...p,46);e.querySelectorAll('.tnn').forEach(b=>b.classList.toggle('hot',b.dataset.n===n&&n!==TNG.drag.a));tnLay()};
 e.onpointerup=v=>{if(bl){const b0=bl;bl=null;if(Math.hypot(v.clientX-b0[0],v.clientY-b0[1])>10)return;const h=document.elementsFromPoint(...b0).find(q=>q.dataset&&q.dataset.l);if(h)tnCard(+h.dataset.l);else if(TNG.sel){TNG.sel=null;tnLay();tnBtns();say('地図ぜんぶにもどったよ。')}return}if(v.pointerId!==pid||!TNG.drag)return;pid=null;const a=TNG.drag.a,b=near(...at(v),56);TNG.drag=null;e.querySelectorAll('.hot').forEach(q=>q.classList.remove('hot'));if(!mv){if(ln!==null&&!TNG.sel){tnLay();return tnCard(ln)}return tnTap(a)}tnLay();if(b&&b!==a)tnTry(a,b);else say('線は、もう1つの場所まで引いてね。')};
 e.onpointercancel=()=>{bl=null;pid=null;TNG.drag=null;tnLay()};e.onclick=v=>{const b=v.target.closest('.tnn');if(b&&v.detail===0)tnTap(b.dataset.n)}}
const tnTap=id=>{if(TNG.sel&&TNG.sel!==id){const a=TNG.sel;TNG.sel=null;tnLay();tnBtns();return tnTry(a,id)}if(TNG.sel===id){TNG.sel=null;tnLay();tnBtns();return say('場所をえらびなおしてね。')}tnSel(id)};
function tnSel(id){TNG.sel=id;tnLay();tnBtns(id);const m=TNL.filter(l=>(l[0]===id||l[2]===id)&&!tnHas(l)),c=m.filter(tnCan).length;const hs=TNL.map((l,i)=>[l,i]).filter(([l])=>tnOn(l,id)&&tnHas(l)),x=c?`あと${c}本、線が引けるよ。`:m.length?'もっと解くと、また引けるよ。':'';say(hs.length?`<b>${U[id].name}</b>から${hs.length}本。${x||'顔にさわると、くらべられるよ。'}<span class="tnf">${hs.map(([l,i])=>{const q=l[0]===id?l[2]:l[0],k=l[0]===id?l[3]:l[1];return `<button data-c="${i}" aria-label="${l[4]}（${U[q].name}）">${U[q].art(k,1)}</button>`}).join('')}</span>`:`${U[id].name}。${c?`ここから、あと${c}本、線が引けるよ。つなぐ場所にさわろう。`:m.length?'まだねむっている線があるよ。もっと解くと、引けるようになる。':'つなぎたい場所にさわると、線が引けるよ。'}`);$('#say').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>tnCard(+b.dataset.c))}
function tnTry(a,b){const L=TNL.filter(l=>l[0]===a&&l[2]===b||l[0]===b&&l[2]===a),nw=L.find(l=>tnCan(l)&&!tnHas(l)),old=L.find(tnHas);tnBtns();if(nw)return tnCard(TNL.indexOf(nw));
 const w=L.find(l=>!tnCan(l));if(w){const x=tnOk(w[0],w[1])?[w[2],w[3]]:[w[0],w[1]];sSnap();say(`するどい！ ここは、つながりそう。まず「${U[x[0]].name}」の${x[1]+1}問目を解いてみよう。`);return tnBtns(x[0])}
 if(old)return tnCard(TNL.indexOf(old));
 const me=tnS().me,i=me.findIndex(m=>m.includes(a)&&m.includes(b));tone(520,0,.12);if(i>=0){say('自分で引いた線だね。どこがにているか、だれかに話せるかな？');$('#tnb').insertAdjacentHTML('afterbegin','<button class="btn lt" id="tme">線をけす</button>');$('#tme').onclick=()=>{me.splice(i,1);save();tnLay();tnBtns();say('線をけしたよ。')};return}
 say(`「${U[a].name}」と「${U[b].name}」。図鑑にはない線だよ。どこがにていると思った？`);$('#tnb').insertAdjacentHTML('afterbegin','<button class="btn" id="tme">この線をのこす</button>');$('#tme').onclick=()=>{me.push([a,b]);save();sSnap();tnLay();tnBtns();say('自分の線をのこしたよ。どこがにているか、だれかに話してみよう。')}}
function tnHint(){const c=TNL.find(l=>tnCan(l)&&!tnHas(l));$('#tnm').querySelectorAll('.tnn').forEach(b=>b.classList.remove('call'));if(c){[c[0],c[2]].forEach(id=>$(`#tnm [data-n="${id}"]`).classList.add('call'));say(`「${U[c[0]].name}」と「${U[c[2]].name}」。どこがにているかな？ 線を引いてみよう。`);return}
 const need=l=>[[l[0],l[1]],[l[2],l[3]]].filter(x=>!tnOk(...x)),r=TNL.filter(l=>!tnHas(l)).map(l=>({l,n:need(l)})).sort((p,q)=>p.n.length-q.n.length||p.n.reduce((s,x)=>s+Math.max(1,x[1]+1-(S[x[0]]?S[x[0]].step:0)),0)-q.n.reduce((s,x)=>s+Math.max(1,x[1]+1-(S[x[0]]?S[x[0]].step:0)),0))[0];if(!r){say('図鑑の線は、ぜんぶ見つけたね。自分の線をさがしてみよう。');return}const x=r.n[0];say(`「${U[x[0]].name}」の${x[1]+1}問目を解くと、${r.n.length>1?'つながりに近づくよ。':'線が1本、引けるようになるよ。'}`);tnBtns(x[0])}
/* くらべる カード：先に 自分で 考えてから、同じところを 見る */
const tnT=s=>R(s.replace(/([＋−])(?=[\d(])/g,'$1\u2060'));
function tnCard(i,back){const l=TNL[i],had=tnHas(l),e=document.createElement('div'),me=(id,k)=>`<div class="tnh"><div class="tna">${U[id].art(k,1)}</div><b>${U[id].dex[k].n}</b><small>${U[id].name}・${k+1}問目</small></div>`;e.className='evs dx';e.setAttribute('role','dialog');e.setAttribute('aria-label',l[4]);
 e.innerHTML=`<div class="card dxc tnc"><p class="nm">${had?l[4]:'どこが同じ？'}</p><div class="tn2">${me(l[0],l[1])}<svg class="tnbr ${had?'on':''}" viewBox="0 0 80 40" aria-hidden="true"><path d="M4 34Q40 -14 76 34" fill="none" stroke="#ffb52e" stroke-width="8" stroke-linecap="round" pathLength="100"/></svg>${me(l[2],l[3])}<p class="tnl">${tnT(l[5])}</p><p class="tnl r">${tnT(l[6])}</p></div><div class="tnq">${had?'':'<p>2ひきが出会った。考え方のどこが同じか、声に出して言ってみよう。</p>'}</div><div class="row" id="tcb"></div></div>`;document.body.append(e);sVoice(l[1]);setTimeout(()=>sVoice(l[3]),260);
 const cl=()=>{e.remove();removeEventListener('keydown',ky);if(back)back()},ky=v=>{if(v.key==='Escape')cl()};addEventListener('keydown',ky);
 const show=()=>{$('.nm',e).textContent=l[4];$('.tnq',e).innerHTML=`<p class="tnm2"><small>同じところ</small>${R(l[7])}<small class="tnfm">考え方の棚：${TNF[tnFam(i)][0]}</small></p>`;$('#tcb',e).innerHTML=`<button class="btn sub" data-r="0">左をとく</button><button class="btn sub" data-r="2">右をとく</button><button class="btn lt" id="tcl">とじる</button>`;e.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const q=+b.dataset.r;back=null;cl();U[l[q]].play(l[q+1])});$('#tcl',e).onclick=cl;$('#tcl',e).focus({preventScroll:true})};
 if(had)return show();$('#tcb',e).innerHTML='<button class="btn" id="tse">言えたら、見る</button><button class="btn lt" id="tcl">あとで</button>';$('#tcl',e).onclick=cl;$('#tse',e).focus({preventScroll:true});
 $('#tse',e).onclick=()=>{tnS().f[tnK(l)]=1;tnS().fam=tnFam(i);save();$('.tnbr',e).classList.add('on','go');const h=e.querySelectorAll('.tna');if(!CALM)h.forEach((q,j)=>q.animate([{translate:'0 0'},{translate:`${j?-16:16}px -14px`,offset:.4},{translate:'0 0'}],{duration:620,easing:'ease-in-out'}));sEvo();leaves(innerWidth/2,innerHeight*.3,18);show();back=()=>{const k=tnK(l);tnMap();TNG.nw=k;tnLay();const n=TNL.filter(tnHas).length;say(`<b>${l[4]}</b>　線が1本つながった。${n===TNL.length?'これで、ぜんぶ！':''}`)}}}
function tnDex(){FT++;G=null;sky(3);const n=TNL.filter(tnHas).length,hv=f=>f[3].filter(i=>tnHas(TNL[i])).length;let c=tnS().fam;if(c===undefined||!TNF[c])c=Math.max(0,TNF.findIndex(hv));
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">地図へ もどる</button><div class="trail"><b>つながり ずかん　${n}／${TNL.length}</b></div></div><div class="tnk" role="group" aria-label="考え方の棚">${TNF.map((f,j)=>`<button data-k="${j}" class="${hv(f)===f[3].length?'full':''}"><svg viewBox="-17 -16 34 32" aria-hidden="true"><g stroke="${INK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${f[2]}</g></svg><b>${f[0]}</b><small>${hv(f)}／${f[3].length}</small></button>`).join('')}</div><p class="tnw" id="tnw" aria-live="polite"></p><div class="tnd" id="tnd"></div>`;$('#hm').onclick=()=>tnMap();
 const sh=j=>{c=j;tnS().fam=j;save();const F=TNF[j],full=hv(F)===F[3].length;app.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===j));$('#tnw').innerHTML=full?`<b>${F[0]}</b>　ぜんぶそろった！ この棚の考え方を使う場面を、ほかにも思いつくかな？`:`<b>${F[0]}</b>　${F[1]}`;$('#tnw').insertAdjacentHTML('beforeend',' <button class="pill tnz" id="tnz">図で 見る</button>');$('#tnz').onclick=()=>kgOpen(j,tnDex);
  $('#tnd').innerHTML=F[3].map(i=>{const l=TNL[i],h=tnHas(l),f=(id,k)=>`<span>${U[id].art(k,h||tnOk(id,k)?1:0)}</span>`,gr=id=>(WORLDS.find(w=>w[0]===U[id].name)||['',''])[1].split(' ')[0];return `<button class="card ${h?'':'no'}" data-i="${i}"><i>${f(l[0],l[1])}${f(l[2],l[3])}</i><b>${h?l[4]:'？'}</b><small>${gr(l[0])} と ${gr(l[2])}</small></button>`}).join('');
  $('#tnd').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const l=TNL[+b.dataset.i];if(tnHas(l))return tnCard(+b.dataset.i,()=>b.focus({preventScroll:true}));tnMap();if(tnCan(l))say('この線は、もう引けるよ。光っている場所をさがそう。');else{const x=tnOk(l[0],l[1])?[l[2],l[3]]:[l[0],l[1]];say(`「${U[x[0]].name}」の${x[1]+1}問目の考え方が、ヒントになるよ。`);tnBtns(x[0])}})};
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{tone(440+b.dataset.k*40,0,.07);sh(+b.dataset.k)});sh(c);scrollTo(0,0)}
