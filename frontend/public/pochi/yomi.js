'use strict';
/* 読み上げの 読み：問題文（HTML）を、声に 出す とおりの ことばに 直す。
   単位・分数・式の 記号は、機械の 声に まかせると 読みちがえる（dL を「ディーエル」など）ので、ここで かなに する */
const YUNI={'km²':'へいほうキロメートル','cm²':'へいほうセンチメートル','m²':'へいほうメートル','cm³':'りっぽうセンチメートル','m³':'りっぽうメートル',km:'キロメートル',cm:'センチメートル',mm:'ミリメートル',m:'メートル',kg:'キログラム',mg:'ミリグラム',g:'グラム',dL:'デシリットル',mL:'ミリリットル',kL:'キロリットル',L:'リットル',ha:'ヘクタール',a:'アール','°C':'ど','°':'ど','%':'パーセント','％':'パーセント'};
function yomi(q){let t=q.replace(/<ruby>[^<]*<rt>(.*?)<\/rt><\/ruby>/g,'$1').replace(/<rt>.*?<\/rt>/g,'').replace(/<span class="fq"><span>([\s\S]*?)<\/span><span>([\s\S]*?)<\/span><\/span>/g,(_,a,b)=>`｟${b}ぶんの${a}｠`).replace(/\{([^{}\/|]+)\/([^{}|]+)\}/g,(_,a,b)=>`｟${b}ぶんの${a}｠`).replace(/<br\s*\/?>/g,'。').replace(/<[^>]+>/g,'').replace(/\*\*/g,'').replace(/&nbsp;/g,' ').replace(/\u2060/g,'').replace(/=/g,'＝').replace(/\+/g,'＋').replace(/℃/g,'°C').replace(/①/g,'、まるいち').replace(/②/g,'、まるに').replace(/…、(?=まる)/g,'、').replace(/(\d|\)),\s*(?=[−\d□])/g,'$1、').replace(/, ?…?/g,'、').replace(/[-–](?=[\dx-z｟])/g,'−');
 const ar=/アール|何a/.test(t),alg=/[xy]/.test(t);
 /* 単位：2文字より 長い ものは いつでも、1文字の ものは 数・何・□・分数の うしろだけ */
 t=t.replace(/km²|cm²|cm³|(?<![A-Za-z])m²|(?<![A-Za-z])m³|(?<![A-Za-z])(?:km|cm|mm|kg|mg|dL|mL|kL)(?![A-Za-z²³])/g,u=>YUNI[u]).replace(/([\d何□｠]|[xy] ?|[□｠] )(ha|m|g|L|°C|°|%|％)(?![A-Za-z²³])/g,(_,a,u)=>a+YUNI[u]).replace(/（(m|g|L)）/g,(_,u)=>`（${YUNI[u]}）`);
 if(ar)t=t.replace(/([\d何□])a(?![A-Za-z])/g,'$1アール');
 /* ＋と−：前に 数や 文字が あれば「たす・ひく」、なければ「プラス・マイナス」 */
 t=t.replace(/([\d□A-Za-z｠)）²])\s*＋/g,'$1 たす ').replace(/([\d□A-Za-z｠)）²])\s*−/g,'$1 ひく ').replace(/＋/g,'プラス').replace(/−/g,'マイナス').replace(/×/g,' かける ').replace(/÷/g,' わる ').replace(/＝/g,alg?' イコール ':' は ').replace(/≦/g,' しょうなりイコール ').replace(/＜/g,' しょうなり ').replace(/＞/g,' だいなり ').replace(/√/g,'ルート').replace(/²/g,'のにじょう').replace(/³/g,'のさんじょう').replace(/([\d□xy｠])\s*[:：]\s*(?=[\d□xy｟])/g,'$1 たい ').replace(/[：:]/g,'、').replace(/〜|~/g,'から').replace(/□/g,' しかく ').replace(/x/g,'エックス').replace(/y/g,'ワイ');
 /* 漢字の 読みわけ */
 t=t.replace(/(\d|何)はい(?![るっ])/g,'$1杯');
 return t.replace(/何分の/g,'なんぶんの').replace(/何分/g,'なんぷん').replace(/(つ|こ|個|まい|ぴき|ひき)分(?!け|か)/g,'$1ぶん').replace(/人分(?!け|か)/g,'にんぶん').replace(/半分/g,'はんぶん').replace(/1辺/g,'いっぺん').replace(/(?<![底斜周])辺(?!形)/g,'へん').replace(/1組/g,'ひとくみ').replace(/[｟｠]/g,'').replace(/[「」（）()]/g,' ').replace(/[ 　]+/g,' ').replace(/(^| )(\d*(?:[ァ-ヶー]*リットル|[ァ-ヶー]*メートル|[ァ-ヶー]*グラム)) \2(?= |$)/g,'$1$2').trim()}
