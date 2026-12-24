'use strict';
/* ふねの たび：くりさがり。ひく かず＝ふねの せき。たりなければ トオが ほどける。
   もりの 144ひきから ふねが でて、しまへ。ぜんぶ おわったら しまから よびもどす（合計は いつも 同じ） */
const mori0=()=>S.h.length*100+S.t.length*10+S.o.length===144?JSON.parse(JSON.stringify({h:S.h,t:S.t,o:S.o})):{h:[[...Array(4).fill(pat(9,1)),...Array(4).fill(pat(8,2)),pat(7,3),pat(5,5)]],t:[pat(9,1),pat(8,2),pat(7,3),pat(6,4)],o:pat(0,4)};
const num=m=>(m.h||[]).length*100+m.t.length*10+m.o.length;
function bStart(){if(!S.b){S.b={step:0,m:mori0(),i:{t:[],o:[]},log:{},trial:null,back:false};save();return bForest()}S.b.step>9?bForest():bPlay(S.b.step)}
const sLoose=()=>[784,659,523,392].forEach((f,i)=>tone(f,i*.06,.25,.1));

/* ================= もんだい ================= */
function bPlay(i,cx){const st=cx?cx.st:BSTEPS[i];sky(cx?cx.sky:i);try{speechSynthesis.cancel()}catch(e){}
 const cov=st.mode==='num',two=st.mode!=='pick',seats=st.keep?10:st.b;
 G={b:true,i,st,cx,ps:[],evo:[null,null],ten:two&&st.mode!=='back',busy:false,done:false,val:'',n:1,hint:0,open:!cov,lay:bLay,ok:()=>st.mode==='pick'?bPick():bAnswer(),
  skip(){if(cx)return cx.next(null,true);S.b.log[i]={...G.log,skip:true};S.b.step=Math.max(S.b.step,i+1);save();i<9?bPlay(i+1):bForest()},log:{tries:0,hint:0,called:false,first:null,wrong:[]}};
 app.innerHTML=`<div class="bar"><button class="pill" id="home">もり</button>${cx?`<div class="trail"><b>${cx.label}</b></div>`:`<div class="trail" role="img" aria-label="${i+1}もんめ。ぜんぶで 10もん">${BSTEPS.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')}</div>`}<button class="pill" id="rd">よむ</button><button class="pill" id="sn">${S.snd?'おと あり':'おと なし'}</button></div>
 <div class="card q ${st.q.length>45?'long':''}">${i>0?`<div class="prev">まえは<b>${BSTEPS[i-1].show}</b></div>`:''}<p class="${st.q.length<26?'big':''}">${st.q}</p></div><div id="hb"></div>
 <div class="stage bst" id="stage">${two?[0,1].map(k=>`<div class="fr" data-f="${k}">${'<span></span>'.repeat(10)}${cov?`<div class="cov"><b>${st.story?'？':k?st.a-10:10}</b></div>`:''}</div>`).join('')+`<div class="brk"></div><div class="boat ${st.white?'wh':''}" id="boat"><div class="seats">${Array(seats).fill(`<i>${st.white?pochi('w'):''}</i>`).join('')}</div></div>`:`<div class="picks">${st.cards.map((c,k)=>`<button class="pk" aria-pressed="false" data-k="${k}">${c[0]}−${c[1]}<div class="mini"></div></button>`).join('')}</div>`}</div>
 <div class="say"><div class="g">${pochi('b')}</div><p id="say" aria-live="polite"></p></div><div id="ctl"></div><div id="ft"></div>`;
 $('#home').onclick=()=>cx?cx.home():bForest();$('#rd').onclick=()=>speak(st.q.replace(/−/g,' ひく '));$('#sn').onclick=e=>{S.snd=!S.snd;save();e.target.textContent=S.snd?'おと あり':'おと なし'};
 if(two){if(st.mode==='back'){for(let k=0;k<6;k++)bAdd('b',1);for(let k=0;k<8;k++)bAdd('a',2)}else bFill()}
 else app.querySelectorAll('.pk').forEach(b=>b.onclick=()=>{if(G.busy||G.done)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');$('.mini',b).innerHTML='';tone(520)});
 bCtl();foot();RO.disconnect();if(two){RO.observe($('#stage'));app.querySelectorAll('.fr,.boat').forEach(e=>RO.observe(e))}bLay(true);scrollTo(0,0);
 say({ride:i===0?'ぽちを さわると、ふねに のるよ。9ひき のれるかな？':'トオを さわると、ほどけるよ。どこから のせる？',send:'どこから なんびき のせるか、さきに きめよう。',back:'8ひき のって、6ひき のこったよ。はじめは なんびき いた？',num:st.story?'ぽちが かわりに なるよ。よばなくても いいよ。':'ぽちは はっぱの した。あたまの なかで のせられるかな？',pick:'トオに ほどけて もらうのは どれ？'}[st.mode])}
function bFill(){for(let k=0;k<10;k++)bAdd('a',0);for(let k=0;k<G.st.a-10;k++)bAdd('b',1);if(G.ten)bTie()}
function bTie(){const f=$('.fr[data-f="0"]');G.ps.filter(p=>p.f===0).forEach(p=>p.e.style.visibility='hidden');const t=document.createElement('button');t.className='too';t.setAttribute('aria-label','トオ。さわると 10ぴきに ほどける');t.innerHTML=too(pat(10,0));t.onclick=()=>{if(G.busy||G.done||G.st.mode!=='ride')return;bLoose()};f.append(t)}
function bLoose(){if(!G.ten)return;G.ten=false;const t=$('.fr[data-f="0"] .too');if(t){leaves(...mid(t),10);t.remove()}G.ps.forEach(p=>p.e.style.visibility='');bLay();sLoose();say('トオが ほどけて、10ぴきに なったよ。')}
function bAdd(k,f){const e=document.createElement('button');e.className='p';e.setAttribute('aria-label',(k==='a'?'あかい':'あおい')+' ぽち');e.style.setProperty('--d',-(G.ps.length*.53%3)+'s');e.innerHTML=pochi(k);const p={k,f,home:f,e};G.ps.push(p);$('#stage').append(e);
 let on=false,mv=false,sx,sy;
 e.onpointerdown=v=>{if(!bCan())return;on=true;mv=false;sx=v.clientX;sy=v.clientY;try{e.setPointerCapture(v.pointerId)}catch(_){}};
 e.onpointermove=v=>{if(!on||(!mv&&Math.hypot(v.clientX-sx,v.clientY-sy)<8))return;mv=true;e.classList.add('drag');const s=$('#stage').getBoundingClientRect();e.style.transform=`translate(${v.clientX-s.left}px,${v.clientY-s.top}px)`};
 e.onpointerup=v=>{if(!on)return;on=false;e.classList.remove('drag');if(!mv)return;p.skip=true;setTimeout(()=>p.skip=false,60);const r=(p.f===2?$('#boat'):$(`.fr[data-f="${p.f}"]`)).getBoundingClientRect(),out=v.clientX<r.left||v.clientX>r.right||v.clientY<r.top||v.clientY>r.bottom;out?bTap(p):bLay()};
 e.onpointercancel=()=>{on=false;e.classList.remove('drag');bLay()};e.onclick=()=>{if(!p.skip&&bCan())bTap(p)};return p}
const bCan=()=>G&&!G.busy&&!G.done&&['ride','back'].includes(G.st.mode);
function bPos(f,i){const s=$('#stage').getBoundingClientRect(),c=f===2?$('.seats').children:$(`.fr[data-f="${f}"]`).children,r=c[Math.min(i,(f===2?c.length:10)-1)].getBoundingClientRect();return[r.left-s.left+r.width/2+(f===2&&G.st.white?r.width*.2:0),r.top-s.top+r.height/2]}
function bLay(now){if(!G||!G.b||G.st.mode==='pick'||!$('#boat')||G.sail)return;[0,1,2].forEach(f=>G.ps.filter(p=>p.f===f).forEach((p,i)=>{if(p.e.classList.contains('drag'))return;const[x,y]=bPos(f,i);if(now)p.e.style.transition='none';p.e.style.transform=`translate(${x}px,${y}px) scale(${f===2?.74:1})`;if(now){p.e.offsetWidth;p.e.style.transition=''}}))}
const bGo=(p,f)=>{G.ps.splice(G.ps.indexOf(p),1);p.f=f;G.ps.push(p);bLay()};
async function bTap(p){const g=G;
 if(g.st.mode==='back'){if(g.evo[0]&&p.f<2){bLay();return}const to=p.f===0?1:g.evo[0]?1:0;if(cnt(to)>=10){sNo();bLay();return}bGo(p,to);sFill(cnt(to));if(g.log.first===null)g.log.first=p.home===2?'ふねから もどした':'のこりから うごかした';if(cnt(0)===10&&!g.evo[0]){g.busy=true;await wait(380);await evolve(0);if(g!==G)return;g.busy=false;say(cnt(2)?'トオに しんか！ まだ ふねに いるよ。':'トオに しんか！ ぜんぶで いくつ？')}return}
 if(p.f===2){bGo(p,p.home);tone(330);say('もどって きたよ。');return}
 if(cnt(2)>=g.st.b){sNo();bLay();say('ふねは もう いっぱい。のこりは なんびき？');return}
 if(g.log.first===null)g.log.first=p.f?'ばらから':'トオから';bGo(p,2);sFill(cnt(2));const m=g.st.b-cnt(2);
 if(!m)say('ふねが いっぱい！ のこりは なんびき？');else if(cnt(1)===0&&g.ten)say(`ばらは もう いない。あと ${hiki(m)}。どうする？`);else say(`あと ${hiki(m)} のれるよ。`)}
function bCtl(){const c=$('#ctl'),m=G.st.mode;c.innerHTML='';if(G.done||m==='pick'||m==='back')return;
 if(!G.open){c.innerHTML='<div class="send"><button class="btn sub" id="call">ぽちを よぶ</button></div>';$('#call').onclick=async()=>{if(G.busy)return;const g=G;g.busy=true;g.log.called=true;await bOpen();if(g!==G)return;g.busy=false;bCtl();say(g.st.keep?'のこりが 6わに なるまで のせて みよう。':g.st.white?'しろの となりに あかを のせよう。しろは 7こ。':'どこから なんびき のせる？')};return}
 const un='<button class="pill" id="un">もどす</button>';
 if(m==='ride')c.innerHTML=`<div class="send">${un}</div>`;
 else{c.innerHTML=`<div class="send"><button class="btn sub" id="s0">トオから</button><div class="n">のせる かず <button class="rd" id="mi" aria-label="へらす">−</button><b id="sn2">${G.n}</b><button class="rd" id="pl" aria-label="ふやす">＋</button></div><button class="btn sub" id="s1">ばらから</button>${un}</div>`;const up=d=>{G.n=Math.max(1,Math.min(9,G.n+d));$('#sn2').textContent=G.n;tone(400+G.n*30,0,.08)};$('#mi').onclick=()=>up(-1);$('#pl').onclick=()=>up(1);$('#s0').onclick=()=>bSend(0);$('#s1').onclick=()=>bSend(1)}
 $('#un').onclick=()=>{if(G.busy||G.done)return;G.ps.forEach(p=>{p.f=p.home});if(!G.ten){G.ten=true;bTie()}bLay();tone(330);say('はじめに もどったよ。')}}
async function bOpen(){G.open=true;app.querySelectorAll('.cov').forEach(c=>c.classList.add('off'));tone(600);tone(800,.1);await wait(560)}
async function bMove(f,n){const g=G;for(let k=0;k<n;k++){const p=g.ps.filter(p=>p.f===f).pop();if(!p)return;bGo(p,2);sFill(Math.min(10,cnt(2)));await wait(170);if(g!==G)return}}
async function bSend(f){const g=G;if(g.busy||g.done)return;const st=g.st,cap=st.keep?10:st.b,room=cap-cnt(2),have=cnt(f),u=st.keep?'わ':'';if(room<=0){sNo();say('ふねは もう いっぱい。のこりは いくつ？');return}
 if(!have){sNo();say(f?'ばらは もう いないよ。':'ここには もう いないよ。');return}
 if(g.log.first===null)g.log.first=`${f?'ばら':'トオ'}から ${g.n}${st.keep?'':!f&&g.n===st.b?'（ちょうど）':''}`;
 g.busy=true;if(f===0&&g.ten){bLoose();await wait(420)}if(g!==G)return;const go=Math.min(g.n,have,room);await bMove(f,go);if(g!==G)return;await wait(260);g.busy=false;
 const left=cnt(0)+cnt(1),m=cap-cnt(2);
 if(st.keep){say(left===st.keep?'6わ のこった！ とんで いったのは なんわ？':left<st.keep?'のこりが 6わより すくなく なったよ。「もどす」で やりなおせるよ。':`まだ ${left}わ いるよ。`);return}
 if(!m)say(g.n>room?`せきは ${room}だけ。${hiki(g.n-room)}は のれずに のこったよ。`:'ぴったり！ ふねが いっぱい。のこりは いくつ？');
 else say(g.n>have?`${f?'ばら':'ここ'}には ${hiki(have)}しか いなかったよ。あと ${m} のれるね。`:`あと ${m} のれるよ。`)}
function bAnswer(){const g=G,st=g.st;if(g.busy||g.done)return;if(!g.val){say('かずを いれてね。');return}const v=+g.val;if(v===st.ans)return bWin();g.log.wrong.push(v);
 nope(st.mode==='back'?'うーん、ちがうみたい。ふねの 8ひきを もどして たしかめよう。':st.mode==='num'&&!g.open?'うーん、ちがうみたい。ぽちを よんで たしかめても いいよ。':'うーん、ちがうみたい。ふねに のせて たしかめよう。')}
async function bWin(){const g=G,st=g.st,live=()=>g===G,F1=g.log.first||'',way=cnt(2)===st.b&&F1?F1.startsWith('ばら')?'B':'T':!F1&&!g.log.tries?'H2':null;g.busy=g.done=true;bCtl();$('#ft').innerHTML='';$('#hb').innerHTML='';bLay(true);tone(784);tone(1047,.1,.3);say('せいかい！');
 if(!g.open){await wait(300);await bOpen();await wait(300)}if(!live())return;
 if(st.mode==='back'){while(cnt(2)&&!g.evo[0]&&cnt(0)<10){bGo(g.ps.filter(p=>p.f===2).pop(),0);sFill(cnt(0));await wait(150);if(!live())return}
  while(cnt(0)<10){bGo(g.ps.filter(p=>p.f===1).pop(),0);sFill(cnt(0));await wait(190);if(!live())return}if(!g.evo[0]){await wait(300);await evolve(0);if(!live())return}
  while(cnt(2)){bGo(g.ps.filter(p=>p.f===2).pop(),1);sFill(cnt(1));await wait(150);if(!live())return}
  say('10と 4で 14。　<b>14−8＝6</b>');await wait(1500);if(!live())return;say('そして もう いちど、8ひきが しゅっぱつ！');$('.fr[data-f="0"] .too')?.remove();g.evo=[null,null];g.ps.forEach(p=>p.e.style.visibility='');bLay();sLoose();await wait(500);if(!live())return;await bMove(0,8)}
 else{const over=cnt(2)-st.b;if(over>0)for(let k=0;k<over;k++){const p=g.ps.filter(p=>p.f===2).pop();bGo(p,p.home);await wait(120);if(!live())return}
  let m=st.b-cnt(2);if(m>0&&(st.b<5||st.b<=st.a-10||m<=cnt(1)&&!g.ten&&cnt(0)===0)){const k=Math.min(m,cnt(1));await bMove(1,k);m-=k;if(!live())return}
  if(m>0){if(g.ten){await wait(250);bLoose();await wait(600)}if(!live())return;const k=Math.min(m,cnt(0));await bMove(0,k);m-=k;if(m>0)await bMove(1,m)}}
 if(!live())return;await wait(300);const x=cnt(0),y=cnt(1);
 say(st.keep?`のこりは ${x}と ${y}で 6わ。　<b>14−8＝6、6＋8＝14</b>`:`のこりは ${y&&x?`${x}と ${y}で `:''}${x+y}。　<b>${st.a}−${st.b}＝${x+y}</b>`);
 await wait(900);if(!live())return;await bSail();if(!live())return;if(g.cx)return g.cx.done(way);bFinish([st.b])}
async function bSail(){G.sail=true;tone(330,0,.5,.1,'sine');tone(330,.55,.7,.1,'sine');if(CALM){return}const w=innerWidth;[$('#boat'),...G.ps.filter(p=>p.f===2).map(p=>p.e)].forEach(e=>e.animate([{translate:'0 0'},{translate:`${w*.3}px -7px`,offset:.35},{translate:`${w*.6}px 4px`,offset:.65},{translate:`${w}px 0`}],{duration:FAST?60:1700,easing:'ease-in',fill:'forwards'}));await wait(1700)}
async function bPick(){const g=G;if(g.busy||g.done)return;const b=[...app.querySelectorAll('.pk')],on=b.filter(x=>x.getAttribute('aria-pressed')==='true');if(!on.length){say('さわって えらんでね。');return}
 const C=x=>g.st.cards[+x.dataset.k],need=x=>C(x)[1]>C(x)[0]-10,show=x=>{const[p,q]=C(x),o=p-10;$('.mini',x).innerHTML=Array.from({length:Math.max(o,q)},(_,k)=>`<u class="${k>=o?'no':k<q?'b out':'b'}"></u>`).join('')};
 const bad=on.filter(x=>!need(x)),miss=b.filter(x=>need(x)&&!on.includes(x));
 if(bad.length){g.log.wrong.push(bad.map(x=>x.textContent.trim()).join(' '));bad.forEach(x=>{show(x);x.setAttribute('aria-pressed','false')});nope(bad.some(x=>C(x)[0]===16)?'16−6は、ばらの 6ぴきで ちょうど たりるよ。トオは そのままで いいね。':'ばらだけで たりる ものが あったよ。');return}
 if(miss.length){g.log.wrong.push('まだある');nope('えらんだ ものは あって いるよ。まだ ほかにも あるかも。');return}
 g.done=g.busy=true;$('#ft').innerHTML='';$('#hb').innerHTML='';for(const x of b){show(x);tone(500+C(x)[1]*40);await wait(320);if(g!==G)return}say('ばらが たりないのは 3つ。<b>たりない ときだけ、10を つかう。</b>');bFinish([5,9,4])}
/* もりから n ひき へらす。たりなければ ほどく。うごきの じゅんを かえす */
function bTake(B,n){const m=B.m,r={n,from:num(m),ops:[]};if(num(m)<n)return null;if(m.o.length<n){r.few=m.o.length;if(!m.t.length){const x=m.h.pop();m.t.push(...x);r.ops.push(['h',x])}const y=m.t.pop();m.o.push(...y);r.ops.push(['t',y])}
 const g=m.o.splice(-n);B.i.o.push(...g);if(B.i.o.length>=10){B.i.t.push(B.i.o.splice(0,10).sort());r.evo=true}r.to=num(m);r.isle=JSON.parse(JSON.stringify(B.i));return r}
function bFinish(list){const B=S.b;B.log[G.i]=G.log;const first=B.step<=G.i,snap=JSON.parse(JSON.stringify({m:B.m,i:B.i}));B.step=Math.max(B.step,G.i+1);const mv=first?list.map(n=>bTake(B,n)).filter(Boolean):[];save();
 $('#ft').innerHTML='<div class="row"><button class="btn pulse" id="nx">もりへ かえる</button></div>';$('#nx').onclick=()=>bForest(snap,mv);$('#nx').focus({preventScroll:true})}

/* ================= もりと しま ================= */
async function bForest(snap,mv=[]){const me=++FT,B=S.b;G=null;const v=snap||{m:B.m,i:B.i},nxt=B.step<10,fin=!nxt&&!B.back,start=B.step===0;let n=num(v.m);
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">はじめの がめん</button><div class="trail">${BSTEPS.map((_,k)=>`<i class="${k<B.step?'on':''}"></i>`).join('')}</div></div><div class="card count" style="align-self:center">もりの ぽちは<b id="c"></b><span id="cu"></span></div><div class="zones"><div class="z h"></div><div class="z t"></div><div class="z o"></div></div><div class="say"><div class="g">${pochi('b')}</div><p id="say" aria-live="polite">${start?'もりに 144ひき。となりの しまへ、ふねの たびに でよう！':B.back?'みんな そろったね。':fin?'しまの みんなを よんで みよう。':'つぎの ふねが まって いるよ。'}</p></div><div class="card isle"><b>となりの しま</b><div class="iz"></div><b id="ic"></b></div><div class="row" id="fb"></div>`;
 $('#hm').onclick=()=>{FT++;title()};const Z={h:$('.z.h'),t:$('.z.t'),o:$('.z.o')},mk=(z,html,pop)=>{const d=document.createElement('div');d.innerHTML=html;if(pop)d.className='pop';Z[z].append(d);return d},ok=()=>me===FT&&!!$('.isle');
 const c=()=>{$('#c').textContent=n;$('#cu').textContent=hk(n)},isle=(i,pop)=>{$('.iz').innerHTML=i.t.map((x,k)=>`<div class="it ${pop&&k===i.t.length-1?'pop':''}">${too(x)}</div>`).join('')+i.o.map(x=>`<div>${pochi(x)}</div>`).join('');$('#ic').textContent=hiki(num(i))};
 const draw=m=>{for(const k in Z)Z[k].innerHTML='';m.h.forEach(x=>mk('h',hyakku(x)));m.t.forEach(x=>mk('t',too(x)));m.o.forEach(x=>mk('o',pochi(x)))};draw(v.m);isle(v.i);c();scrollTo(0,0);
 const btns=()=>{$('#fb').innerHTML=(nxt?`<button class="btn" id="nx">${start?'しゅっぱつ':'つぎの もんだい'}</button>`:fin?'<button class="btn pulse" id="cb">おーい、かえって おいで！</button>':'<button class="btn" id="tr">ひとりで ためす</button>')+(nxt?'':'<button class="btn lt" id="ad">おとなの かたへ</button>');
  if(nxt)$('#nx').onclick=()=>{FT++;bPlay(B.step)};else{$('#ad').onclick=()=>{FT++;bAdult()};if(fin)$('#cb').onclick=home;else $('#tr').onclick=()=>trial(0,{list:BTRIAL,op:'−',f:(a,b)=>a-b,get:()=>B.trial,set:x=>B.trial=x,back:()=>bForest()})}};
 btns();
 const big=async(els,then)=>{const[x,y]=mid(els[0].parentNode);await huddle(els,x,y);if(!ok())return;els.forEach(e=>e.remove());return then()};
 const flash=()=>{if(CALM)return;const f=document.createElement('div');f.className='flash';$('#fx').append(f);f.animate([{opacity:.9},{opacity:0}],900).onfinish=()=>f.remove()};
 for(const r of mv){await wait(500);if(!ok())return;say(`もりから ${hiki(r.n)}が しまへ。　<b>${r.from}−${r.n}</b>`);await wait(1100);if(!ok())return;
  if(r.ops.length){say(r.few?`ばらは ${hiki(r.few)}。${r.n}には たりない！`:'ばらが いない！');await wait(1100);if(!ok())return;
   for(const[k,x]of r.ops){if(k==='h'){say('トオも いない…。<b>ヒャック、おねがい！</b>');await wait(1400);if(!ok())return;const d=Z.h.lastElementChild,p=mid(d);d.remove();flash();leaves(...p,30);[1047,784,659,523,392].forEach((f,q)=>tone(f,q*.09,.6,.12));x.forEach(y=>mk('t',too(y),1));say('ヒャックが ほどけて、<b>トオが 10ぴき！</b>');await wait(1700)}
    else{const d=Z.t.lastElementChild;leaves(...mid(d),10);d.remove();sLoose();x.forEach(y=>mk('o',pochi(y),1));say('トオが ほどけて、ばらが 10ぴき ふえた。');await wait(1100)}if(!ok())return}}
  for(let k=0;k<r.n;k++){const e=Z.o.lastElementChild;if(!e)break;e.remove();n--;c();tone(700-k*30,0,.1,.09);await wait(130);if(!ok())return}
  isle(r.isle,r.evo);if(r.evo)sEvo();say(`<b>${r.from}−${r.n}＝${r.to}</b>${r.evo?'　しまでは トオに しんか！':''}`);await wait(700)}
 async function home(){if(B.back)return;const a=num(B.m),b=num(B.i),m=JSON.parse(JSON.stringify(B.m)),add=B.i;const dm=JSON.parse(JSON.stringify(m));m.t.push(...add.t);m.o.push(...add.o);const o10=m.o.length>=10?m.o.splice(0,10).sort():null;if(o10)m.t.push(o10);const t10=m.t.length>=10?m.t.splice(0,10):null;if(t10)m.h.push(t10);B.m=m;B.i={t:[],o:[]};B.back=true;save();$('#fb').innerHTML='';draw(dm);
  say(`しまから ${hiki(b)}が かえって くる。　<b>${a}＋${b}</b>`);await wait(900);if(!ok())return;isle({t:[],o:[]});
  for(const x of add.t){mk('t',too(x),1);n+=10;c();tone(523+n);await wait(240);if(!ok())return}for(const x of add.o){mk('o',pochi(x),1);n++;c();sFill(Math.min(10,Z.o.children.length));await wait(170);if(!ok())return}
  await wait(500);if(!ok())return;if(o10){await big([...Z.o.children].slice(0,10),()=>{sEvo();leaves(...mid(mk('t',too(o10),1)))});await wait(700);if(!ok())return}
  if(t10){say('トオが 10ぴき…！');await wait(1000);if(!ok())return;await big([...Z.t.children].slice(0,10),()=>{flash();[392,523,659,784,1047,1319,1568].forEach((q,k)=>tone(q,k*.1,.8,.12));leaves(...mid(mk('h',hyakku(t10),1)),30)});if(!ok())return}
  say(`おかえり、ヒャック！　<b>${a}＋${b}＝${a+b}</b>　ひきざんの ぎゃくは、たしざん。`);$('#fb').innerHTML='<button class="btn" id="tr">ひとりで ためす</button><button class="btn lt" id="ad">おとなの かたへ</button>';$('#tr').onclick=()=>trial(0,{list:BTRIAL,op:'−',f:(p,q)=>p-q,get:()=>B.trial,set:x=>B.trial=x,back:()=>bForest()});$('#ad').onclick=()=>{FT++;bAdult()}}}

function bAdult(){const B=S.b,L=B.log;app.innerHTML=`<div class="plain"><div class="rep"><h2>おとなの方へ：ふねの たび（この端末だけの記録）</h2><p>点数ではなく、「10から引く」「ばらから先に引く」を数を見て選べたかを見るための記録です。名前は残しません。外へも送りません。</p><div class="w"><table><tr><th>問題</th><th>はじめの一手</th><th>まちがえた答え</th><th>ヒント</th><th>よんだ</th></tr>${BSTEPS.map((s,i)=>{const l=L[i];return `<tr><td>${i+1}　${s.show}</td>${l?(l.skip?'<td colspan="4">とばした</td>':`<td>${s.mode==='pick'?'—':l.first||'動かさずに答えた'}</td><td>${l.wrong.join('、')||'なし'}</td><td>${l.hint||'なし'}</td><td>${s.mode==='num'?(l.called?'はい':'よばずに'):'—'}</td>`):'<td colspan="4">まだ</td>'}</tr>`}).join('')}</table></div><p><b>見どころ</b>　2〜4問目が「トオから」なら10から引く見方（減加法）、「ばらから」なら先にばらを引く見方（減々法）です。どちらも正しい方法です。6問目（11−2）で「ばらから」に変わったら、数を見て選んでいます。</p><p><b>まちがえた答えの読み方</b>　1問目の14や2問目の13は、「大きい方から小さい方を引く」（9−5＝4、9−6＝3）つまずきかもしれません。</p><p><b>いきものなしのためし</b>　${B.trial&&B.trial.length?B.trial.map(x=>`${x.a}−${x.b}→${x.v}${x.ok?'（正）':'（誤）'}`).join('　'):'まだ'}</p><p>問題とヒントは ruisuishiki「くりさがりの ある ひきざん」と同じ順・同じ数です。1・6問目は場面の言葉を船に合わせ、9問目は数を答える形から選ぶ形に変えています。</p><div class="row"><button class="btn" id="b">もりへ もどる</button></div></div></div>`;$('#b').onclick=()=>bForest()}
