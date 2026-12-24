'use strict';
/* 問題文の 声（VOICEVOX:猫使ビィ）。先に 作った 音声ファイル koe/○○0〜9.mp3 を 鳴らす。
   声が ない 問題（毎日の 問題など）や、文が 変わった 問題、鳴らせない ときは、機械の 声で 読む。
   作り方と 決まりは README の「声」 */
const KOE={peri:()=>PERD};
let koeA=null;
const koeStop=()=>{try{speechSynthesis.cancel()}catch(e){}if(koeA){koeA.pause();koeA=null}};
function koeOf(q){const y=yomi(q);for(const k in KOE){const i=KOE[k]().findIndex(s=>yomi(R(s.q))===y);if(i>=0)return`koe/${k}${i}.mp3`}return''}
function speak(q){koeStop();const f=koeOf(q);if(!f)return koeM(q);const a=koeA=new Audio(f),ng=()=>{if(koeA===a){koeA=null;koeM(q)}};a.onerror=ng;a.play().catch(ng)}
