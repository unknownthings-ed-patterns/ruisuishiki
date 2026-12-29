'use strict';
/* かんがえた あしあと（10こ）：点数や 回数では なく「どう 考えたか」を、1回だけ のこす。記録は S.asi[しるし]。
   save() の たびに asQ が S を 見なおし、新しい ものが あれば、画面が もどってから 小さく 知らせる。
   問題を 解いた ときに しか わからない もの（もどって きた・べつの やりかた など）は uWin から asWin で 知らせる */
const asS=()=>S.asi||(S.asi={}),asW=id=>(WORLDS.find(w=>w[0]===U[id].name)||['',''])[1],asGr=id=>asW(id).split(' ')[0];
/* [しるし, 名前, もらいかた, 絵, なかま] */
const AS=[
 ['mis','まちがいから 見つけた','まちがえても、だいじょうぶ。もう一度 考えて とけたら、ここに のこるよ。','<path d="M-11 9C-11 -9 9 -13 9 1" fill="none"/><path d="M4 -2L9 4L14 -2" fill="none"/><circle cx="-11" cy="10" r="3" fill="#ffd24a"/>',0],
 ['mod','もどって きた','むずかしい ときは、とばして いい。あとで もどって とけたら、ここに のこるよ。','<path d="M-13 9H4A8 8 0 0 0 4 -7H-7" fill="none"/><path d="M-3 -12L-8 -7L-3 -2" fill="none"/><circle cx="-12" cy="9" r="3" fill="#ffd24a"/>',0],
 ['hin','ヒントから 考えた','ヒント1や ヒント2を 読んで、つづきを 自分で 考えて とこう。','<path d="M-5 5C-13 -3 -8 -13 0 -13S13 -3 5 5V8H-5Z" fill="#fff0a8"/><path d="M-4 12H4" fill="none"/>',0],
 ['yar','べつの やりかたでも とけた','といた 問題を、もう一度。図を 動かしたり、頭の 中で 考えたり、前と ちがう やりかたで とこう。','<path d="M-13 8C-6 -12 6 -12 12 6M-13 8C-5 12 5 13 12 6" fill="none"/><circle cx="-13" cy="8" r="3" fill="#ffd24a"/><circle cx="12" cy="6" r="3.500" fill="#ff8f7a"/>',1],
 ['hok','ほかにも あった','10問の あとの 遊びで、同じ めあてに 合う ものを 2つ 見つけよう。','<circle cx="-7" cy="0" r="6" fill="#ffd24a"/><circle cx="8" cy="0" r="6" fill="#8fd0f0"/><path d="M-7 11H8" fill="none"/>',1],
 ['tuk','もんだいを つくった','「もんだいを つくる」で 問題を つくって、先に 自分で といて みよう。','<path d="M-11 11L-9 3L6 -12L12 -6L-3 9Z" fill="#ffd98a"/><path d="M2 -8L8 -2" fill="none"/>',2],
 ['wat','だれかに わたした','つくった 問題を、となりの 人に わたして、といて もらおう。','<path d="M-13 -5H7V9H-13Z" fill="#fffdf6"/><path d="M-13 -5L-3 4L7 -5" fill="none"/><path d="M8 -11H15M12 -14L15 -11L12 -8" fill="none"/>',2],
 ['tsu','じぶんで つないだ','つながりの 地図で、にて いると 思う 2つの 場所に、自分で 線を 引いて のこそう。','<path d="M-9 5Q0 -15 9 5" fill="none" stroke-dasharray="1 4"/><circle cx="-10" cy="7" r="4.500" fill="#b9a2f0"/><circle cx="10" cy="7" r="4.500" fill="#b9a2f0"/>',3],
 ['gak','べつの 学年でも 見つけた','つながりの 地図で、ちがう 学年の 2つの 場所を 線で つなごう。同じ 考え方が かくれて いるよ。','<path d="M-14 12V5H-3V-2H8V-9H14V12Z" fill="#a9dcb4"/><circle cx="-9" cy="-1" r="3" fill="#ffd24a"/><circle cx="3" cy="-8" r="3" fill="#ffd24a"/>',3],
 ['mit','学年を こえて 広がった','つながりの 地図で、1つの 考え方を 3つの 学年で 見つけよう。','<path d="M0 12V2M0 2L-10 -6M0 2V-9M0 2L10 -6" fill="none"/><circle cx="-10" cy="-7" r="4" fill="#ffd24a"/><circle cx="0" cy="-10" r="4" fill="#ff8f7a"/><circle cx="10" cy="-7" r="4" fill="#8fd0f0"/>',3]];
const ASG=[['考え直す','#ffd98a'],['さがす','#bfe0f7'],['つくる','#f7c9bd'],['つなぐ','#cfe9c4']];
const asI=i=>`<svg viewBox="-17 -16 34 32" aria-hidden="true"><g stroke="${INK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${AS[i][3]}</g></svg>`;
/* 答えを 見せる ヒント3の あとは「見つけた」とは いわない */
const asJ=l=>!!l&&!l.skip&&(l.hint||0)<3,asMisOk=l=>asJ(l)&&(l.wrong||[]).length>0,asHinOk=l=>asJ(l)&&l.hint>0,asGakOk=l=>asGr(l[0])!==asGr(l[2]);
/* 考え方の 棚ごとに、線で つないだ 学年。3つより 多い 棚を かえす */
const asMit=()=>TNO.map(j=>[j,[...new Set(TNF[j][3].filter(i=>tnHas(TNL[i])).flatMap(i=>[asGr(TNL[i][0]),asGr(TNL[i][2])]))]]).filter(([,g])=>g.length>2);
let asT=0,asN=[],asD=0;
function asGet(id,d,q){const s=asS();if(s[id])return;s[id]=d;save();if(q)return;asN.push(AS.findIndex(a=>a[0]===id));clearInterval(asT);
 asT=setInterval(()=>{if(G||$('.evs')||$('.asp')||$('.mi'))return;clearInterval(asT);const L=asN;asN=[];document.querySelectorAll('.ast').forEach(e=>e.remove());const e=document.createElement('button');e.className='ast';e.setAttribute('role','status');e.innerHTML=`${asI(L[0])}<span><small>あしあとが のこったよ</small>${L.map(i=>`<b>${AS[i][1]}</b>`).join('')}</span>`;document.body.append(e);tone(660,0,.12,.06);tone(880,.12,.2,.06);const ft=FT,x=setInterval(()=>{if(FT!==ft)cl()},200),y=setTimeout(()=>cl(),7000),cl=()=>{clearInterval(x);clearTimeout(y);e.remove()};e.onclick=()=>{cl();asMap()}},350)}
/* uWin から。old＝前に といた ときの 記録（まだなら undefined） */
function asWin(o,g,old,way){const l=g.log,u=o.id,k=g.i;if(way)l.way=way;if(asMisOk(l))asGet('mis',{u,k,w:l.wrong[0]});if(old&&old.skip&&asJ(l))asGet('mod',{u,k});if(asHinOk(l))asGet('hin',{u,k,h:l.hint});
 if(way&&old&&!old.skip&&asJ(l)){if(!old.way)old.way=way;else if(old.way!==way&&WAYS[old.way]&&WAYS[way])asGet('yar',{u,k,a:old.way,b:way})}}
/* S を 見て わかる もの。q＝だまって うめる（前からの 記録） */
function asScan(q){const s=asS(),log=ok=>{for(const u in U){const L=S[u]&&S[u].log||{},k=Object.keys(L).find(k=>ok(L[k])&&U[u].steps[k]);if(k!==undefined)return[u,+k,L[k]]}};let r;
 if(!s.mis&&(r=log(asMisOk)))asGet('mis',{u:r[0],k:r[1],w:r[2].wrong[0]},q);if(!s.hin&&(r=log(asHinOk)))asGet('hin',{u:r[0],k:r[1],h:r[2].hint},q);
 if(!s.hok)for(const u in U){const B=S[u];if(B&&B.lab&&(B.goal>0||Object.keys(B.lab).some(k=>/^g\d+$/.test(k)&&B.lab[k]&&Object.keys(B.lab[k]).length>1))){asGet('hok',{u},q);break}}
 const m=(S.tn&&S.tn.me||[])[0],p=(S.mk||[])[0];if(!s.tuk&&p)asGet('tuk',{m:JSON.parse(JSON.stringify(p))},q);if(!s.tsu&&m&&U[m[0]]&&U[m[1]])asGet('tsu',{a:m[0],b:m[1]},q);
 if(!s.gak&&(r=TNL.find(l=>tnHas(l)&&asGakOk(l))))asGet('gak',{l:tnK(r)},q);if(!s.mit&&asMit().length)asGet('mit',{},q)}
function asQ(){clearTimeout(asD);asD=setTimeout(()=>asScan(),250)}
/* しるしの 中身：[HTML, [[ボタン, する こと]…]]。うしなわれた ものは null */
const asPic=(id,k,t)=>`<div><span>${k===undefined?U[id].face():U[id].art(k,1)}</span><b>${U[id].name}</b><small>${t}</small></div>`,asGo=(id,k)=>S[id]&&k<=S[id].step?U[id].play(k):U[id].start();
function asB(id){const d=asS()[id];if(!d||d.u&&!U[d.u])return null;const{u,k}=d,p=u&&k!==undefined?U[u].steps[k]:0,one=p?`<div class="asv">${asPic(u,k,`${asGr(u)}・${k+1}問目`)}</div>`:'',ag=[['もう一度 とく',()=>asGo(u,k)]],mq1=()=>`<p class="asq"><b>${R(mq(d.m).q)}</b></p>`,mk=[['もんだいを つくる',()=>mHome()]];
 if(id==='mis')return[`${one}<p class="asq">はじめは「${d.w}」と 答えた。<br>それから、<b>${R(p.eq)}</b></p><p>どこで 気づいたかな。だれかに 話して みよう。</p>`,ag];
 if(id==='mod')return[`${one}<p class="asq"><b>${R(p.eq)}</b></p><p>前は とばした 問題に、もどって きて とけた。何が 見えたから、とけたのかな。</p>`,ag];
 if(id==='hin')return[`${one}<p class="asq"><small>ヒント${d.h}</small>${R(p.h[d.h-1]).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</p><p>ここから 先は、自分で 考えた。ヒントの どの 言葉が 役に 立った？</p>`,ag];
 if(id==='yar')return[`${one}<div class="asw">${[d.a,d.b].map(w=>`<p class="asq"><b>${WAYS[w][0]}</b><br>${WAYS[w][2]}</p>`).join('')}</div><p>どちらが わかりやすかった？ どんな 数の ときに 使いたい？</p>`,ag];
 if(id==='hok')return[`<div class="asv">${asPic(u,undefined,asW(u))}</div><p>答えは 1つとは かぎらない。見つけた ものの、同じ ところは どこかな。</p>`,[['そこへ 行く',()=>U[u].start()]]];
 if(id==='tuk')return[`${mq1()}<p>自分で つくって、自分で といた 問題。ほかの 人は、どう とくかな。</p>`,mk];
 if(id==='wat')return[`${mq1()}<p>わたして、といて もらった 問題。自分と 同じ 考え方だった？</p>`,mk];
 if(id==='tsu')return U[d.a]&&U[d.b]?[`<div class="asv">${asPic(d.a,undefined,asW(d.a))}${asPic(d.b,undefined,asW(d.b))}</div><p>この 2つに、自分で 線を 引いた。どこが にて いると 思った？</p>`,[['地図で 見る',()=>{if(tnGr(d.a)!==tnGr(d.b)&&tnF()>=0)S.hj=6;tnMap(d.a)}]]]:null;
 if(id==='gak'){const l=TNL.find(l=>tnK(l)===d.l);if(!l)return null;const i=TNL.indexOf(l),j=tnFam(i);return[`<div class="asv">${asPic(l[0],l[1],asGr(l[0]))}${asPic(l[2],l[3],asGr(l[2]))}</div><p class="asq"><b>${l[4]}</b><br>考え方の 棚：${TNF[j][0]}</p>`,[['くらべる',()=>tnCard(i,()=>{})],['図で 見る',()=>kgOpen(j,()=>asMap())]]]}
 const M=asMit();return M.length?[`<p>いくつもの 学年で 見つけた 考え方。さわると、図で 見られるよ。</p><div class="asm">${M.map(([j,g])=>`<button class="card" data-j="${j}">${kgI(j)}<span><b>${TNF[j][0]}</b><small>${g.sort((a,b)=>asO(a)-asO(b)).join('・')}</small></span></button>`).join('')}</div>`,[]]:null}
/* 学年の 順（1年→6年→中1→高1） */
function asO(g){return g[0]==='中'?6+ +g[1]:g[0]==='高'?9+ +g[1]:+g[0]}
function asMap(back=kgMap){document.body.classList.remove('tani');FT++;G=null;sky(3);asScan(1);
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>かんがえた あしあと</b></div><button class="pill" id="sn">${sndT()}</button></div><p class="tnw">できた 数では なくて、どう 考えたかが のこる ところ。さわって みよう。</p><div class="asp">${AS.map((a,i)=>`<button class="card ${asB(a[0])?'on':''}" data-a="${i}"><i style="background:${ASG[a[4]][1]}">${ASG[a[4]][0]}</i>${asI(i)}<b>${a[1]}</b></button>`).join('')}</div>`;
 $('#hm').onclick=()=>back();$('#sn').onclick=e=>{e.target.textContent=sndN()};app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>asOpen(+b.dataset.a));scrollTo(0,0)}
/* 1まい：もらった ものは 中身、まだの ものは もらいかた */
function asOpen(i){const a=AS[i],h=asB(a[0]),L=h?h[1]:i>6?[['地図へ 行く',()=>tnMap()]]:i>4?[['もんだいを つくる',()=>mHome()]]:[],e=document.createElement('div');e.className='evs dx';e.setAttribute('role','dialog');e.setAttribute('aria-label',a[1]);
 e.innerHTML=`<div class="card dxc asc"><div class="ash ${h?'on':''}">${asI(i)}<p class="nm">${a[1]}</p></div>${h?h[0]:`<p><small>のこしかた</small>${a[2]}</p>`}<div class="row">${L.map(([n],q)=>`<button class="btn sub" data-f="${q}">${n}</button>`).join('')}<button class="btn lt" id="acl">とじる</button></div></div>`;document.body.append(e);tone(520,0,.08);
 const cl=()=>{e.remove();removeEventListener('keydown',ky);const c=$(`[data-a="${i}"]`);if(c)c.focus({preventScroll:true})},ky=v=>{if(v.key==='Escape')cl()};addEventListener('keydown',ky);e.onclick=v=>{if(v.target===e)cl()};$('#acl',e).onclick=cl;e.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{cl();L[+b.dataset.f][1]()});e.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{cl();kgOpen(+b.dataset.j,()=>asMap())});$('#acl',e).focus({preventScroll:true})}
asScan(1);
