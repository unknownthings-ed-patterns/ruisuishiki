'use strict';
/* かんがえた あしあと（見本 3つ）：点数や 回数では なく「どう 考えたか」を、1回だけ のこす。
   S.asi={mis:{u,k,w,a}, tsu:{a,b}, gak:{l}}。とき おわって 画面が もどってから、小さく 知らせる */
const asS=()=>S.asi||(S.asi={}),asGr=id=>(WORLDS.find(w=>w[0]===U[id].name)||['',''])[1].split(' ')[0];
const AS=[
 ['mis','まちがいから 見つけた','まちがえても、だいじょうぶ。もう一度 考えて とけたら、ここに のこるよ。','<path d="M-11 9C-11 -9 9 -13 9 1" fill="none"/><path d="M4 -2L9 4L14 -2" fill="none"/><circle cx="-11" cy="10" r="3" fill="#ffd24a"/>'],
 ['tsu','じぶんで つないだ','つながりの 地図で、にて いると 思う 2つの 場所に、自分で 線を 引いて のこそう。','<path d="M-9 5Q0 -15 9 5" fill="none" stroke-dasharray="1 4"/><circle cx="-10" cy="7" r="4.500" fill="#b9a2f0"/><circle cx="10" cy="7" r="4.500" fill="#b9a2f0"/>'],
 ['gak','べつの 学年でも 見つけた','つながりの 地図で、ちがう 学年の 2つの 場所を 線で つなごう。同じ 考え方が かくれて いるよ。','<path d="M-14 12V5H-3V-2H8V-9H14V12Z" fill="#a9dcb4"/><circle cx="-9" cy="-1" r="3" fill="#ffd24a"/><circle cx="3" cy="-8" r="3" fill="#ffd24a"/>']];
const asI=(i,c='')=>`<svg class="${c}" viewBox="-17 -16 34 32" aria-hidden="true"><g stroke="${INK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${AS[i][3]}</g></svg>`;
/* 答えを 見せる ヒント3の あとは「見つけた」とは いわない。ヒント1・2は つかって よい */
const asMisOk=l=>!!l&&!l.skip&&(l.wrong||[]).length>0&&(l.hint||0)<3;
const asGakOk=l=>asGr(l[0])!==asGr(l[2]);
let asT=0;
function asGet(id,d,q){const s=asS();if(s[id])return;s[id]=d;save();if(q)return;const i=AS.findIndex(a=>a[0]===id);clearInterval(asT);
 asT=setInterval(()=>{if(G||$('.evs')||$('.asp'))return;clearInterval(asT);const e=document.createElement('button');e.className='ast';e.setAttribute('role','status');e.innerHTML=`${asI(i)}<span><small>あしあとが のこったよ</small><b>${AS[i][1]}</b></span>`;document.body.append(e);tone(660,0,.12,.06);tone(880,.12,.2,.06);const ft=FT,x=setInterval(()=>{if(FT!==ft)cl()},200),y=setTimeout(()=>cl(),7000),cl=()=>{clearInterval(x);clearTimeout(y);e.remove()};e.onclick=()=>{cl();asMap()}},250)}
/* 合図：unit.js の uWin、tunagu.js の「この線をのこす」と「言えたら、見る」から よぶ */
const asMis=(o,g)=>{if(asMisOk(g.log))asGet('mis',{u:o.id,k:g.i,w:g.log.wrong[0]})},asTsu=(a,b)=>asGet('tsu',{a,b}),asGak=l=>{if(asGakOk(l))asGet('gak',{l:tnK(l)})};
/* もう ある 記録からは、だまって うめる */
function asOld(){const s=asS();if(!s.mis)for(const u in U){const L=S[u]&&S[u].log||{},k=Object.keys(L).find(k=>asMisOk(L[k])&&U[u].steps[k]);if(k!==undefined){asGet('mis',{u,k:+k,w:L[k].wrong[0]},1);break}}
 const m=(S.tn&&S.tn.me||[])[0];if(!s.tsu&&m&&U[m[0]]&&U[m[1]])asGet('tsu',{a:m[0],b:m[1]},1);if(!s.gak){const l=TNL.find(l=>tnHas(l)&&asGakOk(l));if(l)asGet('gak',{l:tnK(l)},1)}}
function asMap(back=kgMap){document.body.classList.remove('tani');FT++;G=null;sky(3);asOld();const s=asS(),pic=(id,k,t)=>`<div><span>${k===undefined?U[id].face():U[id].art(k,1)}</span><b>${U[id].name}</b><small>${t}</small></div>`,wn=id=>(WORLDS.find(w=>w[0]===U[id].name)||['',''])[1];
 const gl=s.gak&&TNL.find(l=>tnK(l)===s.gak.l),j=gl?tnFam(TNL.indexOf(gl)):0,go=(id,k)=>S[id]&&k<=S[id].step?U[id].play(k):U[id].start();
 const B={mis:()=>{const{u,k,w}=s.mis,p=U[u].steps[k];return[`<div class="asv">${pic(u,k,`${asGr(u)}・${k+1}問目`)}</div><p class="asq">はじめは「${w}」と 答えた。<br>それから、<b>${R(p.eq)}</b></p><p>どこで 気づいたかな。だれかに 話して みよう。</p>`,[['もう一度 とく',()=>go(u,k)]]]},
  tsu:()=>{const{a,b}=s.tsu;return[`<div class="asv">${pic(a,undefined,wn(a))}${pic(b,undefined,wn(b))}</div><p>この 2つに、自分で 線を 引いた。どこが にて いると 思った？</p>`,[['地図で 見る',()=>{if(tnGr(a)!==tnGr(b)&&tnF()>=0)S.hj=6;tnMap(a)}]]]},
  gak:()=>[`<div class="asv">${pic(gl[0],gl[1],asGr(gl[0]))}${pic(gl[2],gl[3],asGr(gl[2]))}</div><p class="asq"><b>${gl[4]}</b><br>考え方の 棚：${TNF[j][0]}</p>`,[['くらべる',()=>tnCard(TNL.indexOf(gl),()=>{})],['図で 見る',()=>kgOpen(j,asMap)]]]};
 const has=id=>id==='gak'?!!gl:!!s[id]&&(id==='mis'?!!U[s.mis.u]:!!(U[s.tsu.a]&&U[s.tsu.b])),F=[];
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>かんがえた あしあと</b></div><button class="pill" id="sn">${sndT()}</button></div><p class="tnw">できた 数では なくて、どう 考えたかが のこる ところ。</p><div class="asp">${AS.map((a,i)=>{const h=has(a[0]),[t,L]=h?B[a[0]]():[`<p>${a[2]}</p>`,i?[['地図へ 行く',()=>tnMap()]]:[]];return`<section class="card ${h?'on':''}"><h3>${asI(i)}<span>${a[1]}</span></h3>${t}<div class="row">${L.map(([n,f])=>`<button class="btn ${h?'sub':'lt'}" data-f="${F.push(f)-1}">${n}</button>`).join('')}</div></section>`}).join('')}</div>`;
 $('#hm').onclick=()=>back();$('#sn').onclick=e=>{e.target.textContent=sndN()};app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>F[+b.dataset.f]());scrollTo(0,0)}
asOld();
