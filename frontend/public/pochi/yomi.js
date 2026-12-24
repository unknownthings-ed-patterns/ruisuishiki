'use strict';
/* 読み上げの 読み：問題文（HTML）を、声に 出す とおりの ことばに 直す。
   単位・分数・式の 記号は、機械の 声に まかせると 読みちがえる（dL を「ディーエル」など）ので、ここで かなに する */
const YUNI={'km²':'平方キロメートル','cm²':'平方センチメートル','m²':'平方メートル','cm³':'立方センチメートル','m³':'立方メートル',km:'キロメートル',cm:'センチメートル',mm:'ミリメートル',m:'メートル',kg:'キログラム',mg:'ミリグラム',g:'グラム',dL:'デシリットル',mL:'ミリリットル',kL:'キロリットル',L:'リットル',ha:'ヘクタール',a:'アール','°C':'ど','°':'ど','%':'パーセント','％':'パーセント'};
function yomi(q){let t=q.replace(/<ruby>[^<]*<rt>(.*?)<\/rt><\/ruby>/g,'$1').replace(/<rt>.*?<\/rt>/g,'').replace(/<span class="fq"><span>([\s\S]*?)<\/span><span>([\s\S]*?)<\/span><\/span>/g,(_,a,b)=>`｟${b}ぶんの${a}｠`).replace(/\{([^{}\/|]+)\/([^{}|]+)\}/g,(_,a,b)=>`｟${b}ぶんの${a}｠`).replace(/<br\s*\/?>/g,'。').replace(/<[^>]+>/g,'').replace(/\*\*/g,'').replace(/&nbsp;/g,' ').replace(/\u2060/g,'').replace(/=/g,'＝').replace(/\+/g,'＋').replace(/℃/g,'°C').replace(/①/g,'、まるいち').replace(/②/g,'、まるに').replace(/…、(?=まる)/g,'、').replace(/(\d|\)),\s*(?=[−\d□])/g,'$1、').replace(/, ?…?/g,'、').replace(/[-–](?=[\dx-z｟])/g,'−');
 const ar=/アール|何a/.test(t),alg=/[xy]/.test(t);
 /* 式の（ ）は 読む。(−3) のような 数だけの（ ）は 読まない */
 t=t.replace(/\(([^()]*[\dx-z□｠] ?[＋−×÷][^()]*)\)/g,' かっこ、$1、かっことじる｠ ').replace(/」「/g,'、');
 /* 単位：2文字より 長い ものは いつでも、1文字の ものは 数・何・□・分数の うしろだけ */
 t=t.replace(/km²|cm²|cm³|(?<![A-Za-z])m²|(?<![A-Za-z])m³|(?<![A-Za-z])(?:km|cm|mm|kg|mg|dL|mL|kL)(?![A-Za-z²³])/g,u=>YUNI[u]).replace(/([\d何□｠]|[xy] ?|[□｠] )(ha|m|g|L|°C|°|%|％)(?![A-Za-z²³])/g,(_,a,u)=>a+YUNI[u]).replace(/（(m|g|L)）/g,(_,u)=>`（${YUNI[u]}）`);
 if(ar)t=t.replace(/([\d何□])a(?![A-Za-z])/g,'$1アール');
 /* ＋と−：前に 数や 文字が あれば「たす・ひく」、なければ「プラス・マイナス」 */
 t=t.replace(/([\d□A-Za-z｠)）²])\s*＋/g,'$1 たす ').replace(/([\d□A-Za-z｠)）²])\s*−/g,'$1 ひく ').replace(/＋/g,'プラス').replace(/−/g,'マイナス').replace(/×/g,' かける ').replace(/÷/g,' わる ').replace(/＝/g,alg?' イコール ':' は ').replace(/≦/g,' しょうなりイコール ').replace(/＜/g,' しょうなり ').replace(/＞/g,' だいなり ').replace(/√/g,'ルート').replace(/²/g,'のにじょう').replace(/³/g,'のさんじょう').replace(/([\d□xy｠])\s*[:：]\s*(?=[\d□xy｟])/g,'$1 たい ').replace(/[：:]/g,'、').replace(/〜|~/g,'から').replace(/□/g,' しかく ').replace(/x/g,'エックス').replace(/y/g,'ワイ');
 /* 漢字の 読みわけ */
 t=t.replace(/(\d|何)はい(?![るっ])/g,'$1杯');
 if(/コイン/.test(t))t=t.replace(/表/g,'おもて');
 t=t.replace(/九九/g,'くく').replace(/値(?!段)/g,'あたい').replace(/黄色/g,'きいろ').replace(/オレンジ色/g,'オレンジいろ').replace(/(?<!\d)1回転/g,'いっかいてん').replace(/(\d)ぱい/g,'$1杯').replace(/(^|[^ァ-ヶー])([ア-カ]) ?(?=\d|｟|たて)/g,'$1、$2、').replace(/その間/g,'そのあいだ').replace(/底面積/g,'ていめんせき').replace(/四角柱/g,'しかくちゅう').replace(/上底/g,'じょうてい').replace(/下底/g,'かてい').replace(/はこ(?=[ のにはを、])/g,'ハコ').replace(/多角形/g,'たかくけい').replace(/八角形/g,'はっかくけい').replace(/「？」/g,'はてな').replace(/四角形/g,'しかくけい').replace(/1つ下/g,'ひとつした').replace(/の ?位(?!置)/g,'のくらい').replace(/(?<![地野])球/g,'きゅう').replace(/いくつ分か/g,'いくつぶんか').replace(/何分間/g,'なんぷんかん').replace(/（二分の一）/g,'').replace(/([A-Z])は ?(?=辺|へん)/g,'$1は、').replace(/はこの かたち/g,'箱の かたち').replace(/、れい点一リットル/g,'').replace(/（/g,'、').replace(/）(?=[のをはがでとにもな。、？])/g,'').replace(/）/g,'、');
 return t.replace(/何分の/g,'なんぶんの').replace(/何分/g,'なんぷん').replace(/何(?=[ぁ-んァ-ヶ一-龠])(?![がをもかのはに])/g,'なん').replace(/(つ|こ|個|まい|ぴき|ひき)分(?!け|か)/g,'$1ぶん').replace(/人分(?!け|か)/g,'にんぶん').replace(/半分/g,'はんぶん').replace(/1辺/g,'いっぺん').replace(/(?<![底斜周])辺(?!形)/g,'へん').replace(/1組/g,'ひとくみ').replace(/[｟｠]/g,'').replace(/[「」（）()]/g,' ').replace(/[ 　]+/g,' ').replace(/(\d) (?=\d)/g,'$1、').replace(/(\d|[んるす]) (?=[あ-おア-カ]、)/g,'$1、').replace(/ ?、[、 ]*/g,'、').replace(/、(?=[。？])/g,'').replace(/。、/g,'。').replace(/(\d*(?:平方|立方)?(?:[ァ-ヶー]*リットル|[ァ-ヶー]*メートル|[ァ-ヶー]*グラム|アール))[ 、]+\1(?=[ 、。のをとで]|$)/g,'$1').trim()}
