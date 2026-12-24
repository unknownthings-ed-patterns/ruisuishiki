'use strict';
/* 問題文の 声（VOICEVOX:猫使ビィ）。先に 作った 音声ファイル koe/単元の名前＋0〜9.mp3 を 鳴らす。
   声が ない 問題（毎日の 問題など）や、鳴らせない ときは、機械の 声で 読む。作り方と 決まりは README の「声」 */
const koeN=u=>u==='+'?'tasu':u;
let koeA=null,koeM1=null;
const koeStop=()=>{try{speechSynthesis.cancel()}catch(e){}if(koeA){koeA.pause();koeA=null}};
function koeOf(q){if(!koeM1){koeM1={};for(const u in U)(U[u].steps||[]).forEach((s,i)=>{koeM1[yomi(R(s.q))]=`koe/${koeN(u)}${i}.mp3`})}return koeM1[yomi(q)]||''}
function speak(q){koeStop();const f=koeOf(q);if(!f)return koeM(q);const a=koeA=new Audio(f),ng=()=>{if(koeA===a){koeA=null;koeM(q)}};a.onerror=ng;a.play().catch(ng)}
