'use strict';
const $=(s,e=document)=>e.querySelector(s), app=$('#app');
const wait=ms=>new Promise(r=>setTimeout(r,FAST?ms/12:ms));
const FAST=/[?&]fast/.test(location.search), CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY='pochi_no_mori_v1';
const fresh=()=>({step:0,h:[],t:[],o:[],dex:{},log:{},trial:null,free:0,snd:true});
let S=fresh();try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const total=()=>S.h.length*100+S.t.length*10+S.o.length;
const hk=n=>(n===0?'ひき':[1,6,8].includes(n%10)||n%10===0?'ぴき':n%10===3?'びき':'ひき'), hiki=n=>n+hk(n);

/* ---- おと：わくが うまるほど 高くなり、10で きれいに おわる ---- */
let AC;const SC=[262,294,330,392,440,523,587,659,784,1047];
function tone(f,t=0,d=.18,v=.13,type='triangle'){if(!S.snd)return;try{AC=AC||new (window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
const sFill=n=>tone(SC[Math.min(n,10)-1]||262);
const sEvo=()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.08,.5,.12));
const sNo=()=>{tone(220,0,.2,.09,'sine');tone(196,.13,.26,.09,'sine')};
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/＋/g,' たす ').replace(/＝/g,' は ').replace(/□/g,' しかく '));u.lang='ja-JP';u.rate=.9;speechSynthesis.speak(u)}catch(e){}}

/* ---- そら：1問ごとに 朝から 夜へ ---- */
const SKY=[['#8fd3f4','#fff4d6'],['#7fcaf3','#e9f8ff'],['#74c4f2','#e6f7ff'],['#74c4f2','#eef9ff'],['#7dc3ea','#fdf3d9'],['#8fbfe0','#ffe6bd'],['#a7a9d8','#ffd0a1'],['#7d7fc4','#ffb48f'],['#3f4a92','#c98bb0'],['#1f2a5e','#5d6bb0']];
$('#sky').innerHTML=`<svg class="st" viewBox="0 0 100 50" preserveAspectRatio="none">${Array.from({length:46},(_,i)=>`<circle cx="${(i*37.7)%100}" cy="${(i*17.3)%48}" r="${.14+(i%3)*.07}" fill="#fff"/>`).join('')}</svg><div class="sun"></div><svg viewBox="0 0 1000 400" preserveAspectRatio="none"><path d="M0 170C160 60 300 90 470 160s330 60 530-50v290H0Z" fill="var(--h1)"/><path d="M0 250c180-90 380-40 560 0s300 20 440-50v200H0Z" fill="var(--h2)"/><path d="M0 330c240-60 460-30 640-10s260 0 360-30v110H0Z" fill="var(--h3)"/></svg>`;
function sky(i){i=Math.max(0,Math.min(9,i));const r=document.documentElement.style,n=i>=8;r.setProperty('--s1',SKY[i][0]);r.setProperty('--s2',SKY[i][1]);r.setProperty('--star',i<7?0:(i-6)/3);r.setProperty('--sx',8+i*9+'%');r.setProperty('--sy',16-Math.sin(i/9*3.14)*11+'%');r.setProperty('--sun',n?'#f7f3da':i>5?'#ffd08a':'#fff3b0');r.setProperty('--h1',n?'#4d7a72':'#a8d98a');r.setProperty('--h2',n?'#356559':'#74bd6c');r.setProperty('--h3',n?'#244c43':'#4a9a5b')}

function leaves(x,y,n=16){if(CALM)return;for(let i=0;i<n;i++){const e=document.createElement('div');e.className='leaf';e.style.cssText=`left:${x}px;top:${y}px;background:${['#ffcb47','#69bf5e','#ff7d63','#4aa3e8'][i%4]}`;$('#fx').append(e);const a=i/n*6.28,d=90+(i*37)%80;e.animate([{transform:'scale(.4)'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${a*200}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d+90}px) rotate(${a*320}deg)`,opacity:0}],{duration:1000,easing:'ease-out'}).onfinish=()=>e.remove()}}
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
async function huddle(els,x,y){if(CALM)return;els.forEach(e=>{const[m,n]=mid(e);e.animate([{translate:'0 0'},{translate:`${(m-x)*.12}px ${(n-y)*.12-14}px`,offset:.35},{translate:`${x-m}px ${y-n}px`,scale:.5}],{duration:FAST?40:620,easing:'ease-in',fill:'forwards'})});await wait(620)}

/* ================= はじめ ================= */
const WORLDS=[['あつまる もり','1年 くりあがり','10ぴきで、トオに しんか！',()=>S.step,()=>S.step>9?forest():play(S.step),()=>`<div class="ten">${pat(9,1).map(k=>`<div>${pochi(k)}</div>`).join('')}</div><span class="ar">→</span><div class="big">${too(pat(9,1))}</div>`],
 ['ふねの たび','1年 くりさがり','たりない ときは、トオが ほどける。',()=>S.b?S.b.step:0,()=>bStart(),()=>`<div class="big">${too(pat(10,0))}</div><span class="ar">→</span><div class="ten">${pat(10,0).map(k=>`<div>${pochi(k)}</div>`).join('')}</div>`],
 ['れつむしの のはら','2年 九九を つくる','だんが そろうと、ちょうに なる。',()=>S.k?S.k.step:0,()=>kStart(),()=>`<div class="mf">${field(4,3,'h')}</div><span class="ar">→</span><div class="big">${cho(4)}</div>`],
 ['あまりの えき','3年 あまりのあるわり算','のこった ぽちは、どこへ いく？',()=>S.r?S.r.step:0,()=>rStart(),()=>`<div class="eki s3">${cart([0,1,2,3,4],5,1)}</div><div class="big sm">${pochi('a')}</div><div class="big sm">${pochi('b')}</div>`],
 ['かけらの谷','5年 分数のたし算とひき算','ちょうど1で、りゅうが目ざめる。',()=>S.f?S.f.step:0,()=>fStart(),()=>`<div class="big">${ryu([[3,4,0]],false)}</div><span class="ar">→</span><div class="big">${ryu([[3,4,0],[1,4,1]],true)}</div>`],
 ['ななめの おか','5年 平行四辺形の面積','切って動かすと、目をさます。',()=>S.n?S.n.step:0,()=>nStart(),()=>`<div class="big">${nIcon(0)}</div><span class="ar">→</span><div class="big">${nIcon(1)}</div>`],
 ['ゼロの空','中1 正負の数のたし算・ひき算','ひいたのに、上がる！？',()=>S.z?S.z.step:0,()=>zStart(),()=>`<div class="big sm">${tk(1)}</div><div class="big">${kiq()}</div><div class="big sm">${tk(-1)}</div>`],
 ['くじゃくの みさき','4年 角の大きさ','はねは、どれだけ回ってひらく？',()=>S.kaku?S.kaku.step:0,()=>U.kaku.start(),()=>`<div class="big">${U.kaku.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.kaku.face()}</div>`],
 ['でこぼこ ばし','5年 平均','ならすと、橋がかかる。',()=>S.mean?S.mean.step:0,()=>U.mean.start(),()=>`<div class="big">${U.mean.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.mean.icon(0,true)}</div>`],
 ['いろの いずみ','6年 比','量がちがうのに、同じ色？',()=>S.iro?S.iro.step:0,()=>U.iro.start(),()=>`<div class="big sm">${sizu(cm('b','b',1,1))}</div><div class="big sm">${sizu('#fff')}</div><span class="ar">→</span><div class="big">${U.iro.face()}</div>`],
 ['えだの ジャングル','6年 並べ方と組み合わせ方','1つ決めると、えだが分かれる。',()=>S.eda?S.eda.step:0,()=>U.eda.start(),()=>`<div class="big">${U.eda.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.eda.icon(1,true)}</div>`],
 ['なぞ缶の みなと','中1 方程式','つり合いで、中身がわかる。',()=>S.eq?S.eq.step:0,()=>U.eq.start(),()=>`<div class="big">${U.eq.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.eq.icon(0,true)}</div>`],
 ['りゅうの たき','6年 分数のわり算','「1」にすると、りゅうになる。',()=>S.waru?S.waru.step:0,()=>U.waru.start(),()=>`<div class="big"><svg viewBox="0 0 100 100" class="sv">${koi(54,54,44)}</svg></div><span class="ar">→</span><div class="big">${U.waru.icon(1,true)}</div>`],
 ['かえるの 一本道','5年 速さ','ひととびの長さが、速さになる。',()=>S.haya?S.haya.step:0,()=>U.haya.start(),()=>`<div class="big">${ySvg(otama(64,78,44))}</div><span class="ar">→</span><div class="big">${U.haya.face()}</div>`],
 ['アルマジロの 里','6年 円の面積','円がほどけて、長方形に近づく。',()=>S.maru?S.maru.step:0,()=>U.maru.start(),()=>`<div class="big">${U.maru.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.maru.icon(0,true)}</div>`],
 ['流れ星の 夜空','中2 1次関数','同じ増え方が、一直線になる。',()=>S.sen?S.sen.step:0,()=>U.sen.start(),()=>`<div class="big">${U.sen.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.sen.icon(0,true)}</div>`]];
/* はじめの がめんに ならべる 順（学年順） */
const WO=[0,1,2,3,7,4,5,8,13,9,10,12,14,6,11,15];
function title(){document.body.classList.remove('tani');FT++;G=null;sky(3);const tr=S.d?S.d.trees:0;
 app.innerHTML=`<div class="center home"><h1>ぽちの もり</h1><div class="trips">${WO.map(i=>{const w=WORLDS[i],n=w[3]();return `<button class="card trip" data-w="${i}"><span class="evo">${w[5]()}</span><b>${w[0]}</b><small>${w[1]}</small><span class="tp">${w[2]}</span><span class="pr" aria-label="${n}もん できた">${Array.from({length:10},(_,k)=>`<i class="${k<n?'on':''}"></i>`).join('')}</span></button>`}).join('')}<button class="card trip dayc" id="dy"><span class="evo"><svg viewBox="-60 -160 120 165" class="big">${tr>9?bigTree():tree(0)}</svg></span><b>きょうの ひとつ</b><small>1日 3もん</small><span class="tp">${tr?`そだった 木は ${tr}本ぶん`:'といた 日に、木が そだつ。'}</span></button></div><div class="row"><button class="btn sub" id="mk">もんだいを つくる</button><button class="btn lt" id="fr">じゆうに あそぶ</button>${WORLDS.some(w=>w[3]())?'<button class="pill" id="re">さいしょから</button>':''}</div></div>`;
 app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>WORLDS[b.dataset.w][4]());$('#dy').onclick=()=>dHome();$('#mk').onclick=()=>mHome();$('#fr').onclick=()=>free();if($('#re'))$('#re').onclick=reset;scrollTo(0,0)}
function reset(){app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button></div><div class="center"><p class="card"><b>どこを さいしょから はじめる？</b><br>その ばしょの きろくだけ、なくなるよ。</p><div class="row" style="max-width:760px">${WO.map(i=>WORLDS[i][3]()?`<button class="btn lt" data-w="${i}">${WORLDS[i][0]}</button>`:'').join('')}</div></div>`;$('#hm').onclick=title;
 app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const i=+b.dataset.w;if(!confirm(`${WORLDS[i][0]}を、さいしょから はじめる？`))return;if(i)delete S[['','b','k','r','f','n','z','kaku','mean','iro','eda','eq','waru','haya','maru','sen'][i]];else Object.assign(S,{step:0,h:[],t:[],o:[],dex:{},log:{},trial:null});save();title()})}

/* ================= もんだい ================= */
let G=null;
function play(i,fr,cx){const st=cx?cx.st:fr||STEPS[i];speechSynthesis&&speechSynthesis.cancel();sky(fr?2:cx?cx.sky:i);
 G={i,st,cx,m0:st.mode,skip:cx?()=>cx.next(null,true):null,fr:!!fr,ps:[],evo:[null,null],busy:false,done:false,val:'',n:1,hint:0,moves:0,log:{tries:0,hint:0,called:false,first:null,evoBefore:false,wrong:[]}};
 const pv=!fr&&i>0?STEPS[i-1]:null, cov=['num','tie'].includes(st.mode), two=st.mode!=='pick';
 app.innerHTML=`<div class="bar"><button class="pill" id="home">もり</button>${fr||cx?`<div class="trail"><b>${fr?'じゆうに あそぶ':cx.label}</b></div>`:`<div class="trail" role="img" aria-label="${i+1}もんめ。ぜんぶで 10もん">${STEPS.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')}</div>`}<button class="pill" id="rd">よむ</button><button class="pill" id="sn">${S.snd?'おと あり':'おと なし'}</button></div>
 <div class="card q ${st.q.length>45?'long':''} ${st.q.length>105?'xl':''}">${pv?`<div class="prev">まえは<b>${pv.show}</b></div>`:''}<p class="${st.q.length<26?'big':''}">${st.q}</p></div>
 <div id="hb"></div>
 <div class="stage" id="stage">${two?[0,1].map(k=>{const c=k===0?(cov?(st.story?'？':st.a):null):(cov?(st.story?'？':st.b):st.mode==='hide'?'□':null);return `<div class="fr" data-f="${k}">${'<span></span>'.repeat(10)}${c!==null?`<div class="cov"><b>${c}</b></div>`:''}</div>`}).join(''):`<div class="picks">${st.cards.map((c,k)=>`<button class="pk" aria-pressed="false" data-k="${k}">${c[0]}＋${c[1]}<div class="mini"></div></button>`).join('')}</div>`}${st.mode==='tie'?'<div class="white" id="white" hidden></div>':''}</div>
 <div class="say"><div class="g">${pochi('a')}</div><p id="say" aria-live="polite"></p></div>
 <div id="ctl"></div><div id="ft"></div>`;
 $('#home').onclick=()=>cx?cx.home():fr?title():(S.step>0?forest():title());$('#rd').onclick=()=>speak(st.q);
 $('#sn').onclick=e=>{S.snd=!S.snd;save();e.target.textContent=S.snd?'おと あり':'おと なし'};
 if(two){for(let k=0;k<st.a;k++)add('a',0);if(!cov&&st.mode!=='hide')for(let k=0;k<st.b;k++)add('b',1);lay(true)}
 else app.querySelectorAll('.pk').forEach(b=>b.onclick=()=>{if(G.busy||G.done)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');$('.mini',b).innerHTML='';tone(520)});
 ctl();foot();RO.disconnect();if(two){RO.observe($('#stage'));app.querySelectorAll('.fr').forEach(f=>RO.observe(f))}scrollTo(0,0);
 say(fr?'どちらかの わくを 10に できるかな？':{move:i===0?'ぽちを さわると、となりの わくへ いくよ。':i===5?'どちらの わくを 10に する？':'ぽちを うごかして かんがえよう。',send:'こんどは、なんびき おくるか さきに きめよう。',hide:'みぎの わくに なんびきか かくれて いるよ。',num:st.story?'ぽちが はとの かわりに なるよ。よばなくても いいよ。':'ぽちは はっぱの した。あたまの なかで うごかせるかな？',pick:'さわって えらぼう。',tie:'さいごの もんだい。ゆっくり かんがえよう。'}[st.mode])}
const say=t=>{const e=$('#say');if(e)e.innerHTML=t};
const cnt=f=>G.ps.filter(p=>p.f===f).length;
function add(k,f){const e=document.createElement('button');e.className='p';e.setAttribute('aria-label',(k==='a'?'あかい':'あおい')+' ぽち');e.style.setProperty('--d',-(G.ps.length*.53%3)+'s');e.innerHTML=pochi(k);const p={k,f,e};G.ps.push(p);$('#stage').append(e);drag(p);return p}
function pos(f,i){const s=$('#stage').getBoundingClientRect(),r=$(`.fr[data-f="${f}"]`).children[Math.min(i,9)].getBoundingClientRect();return[r.left-s.left+r.width/2,r.top-s.top+r.height/2]}
function lay(now){if(G&&G.lay)return G.lay(now);if(!G||G.st.mode==='pick'||!$('#stage'))return;[0,1].forEach(f=>G.ps.filter(p=>p.f===f).forEach((p,i)=>{if(p.e.classList.contains('drag'))return;const[x,y]=pos(f,i);if(now)p.e.style.transition='none';p.e.style.transform=`translate(${x}px,${y}px)`;if(now){p.e.offsetWidth;p.e.style.transition=''}}))}
const RO=new ResizeObserver(()=>lay(true));document.fonts&&document.fonts.ready.then(()=>lay(true));
const canMove=()=>G&&!G.busy&&!G.done&&(G.st.mode==='move');
function drag(p){let sx,sy,on=false,mv=false;
 p.e.onpointerdown=e=>{if(!canMove()||G.evo[p.f])return;on=true;mv=false;sx=e.clientX;sy=e.clientY;try{p.e.setPointerCapture(e.pointerId)}catch(_){}};
 p.e.onpointermove=e=>{if(!on)return;if(!mv&&Math.hypot(e.clientX-sx,e.clientY-sy)<8)return;mv=true;p.e.classList.add('drag');const s=$('#stage').getBoundingClientRect();p.e.style.transform=`translate(${e.clientX-s.left}px,${e.clientY-s.top}px)`;const h=over(e);app.querySelectorAll('.fr').forEach(f=>f.classList.toggle('hot',+f.dataset.f===h&&h!==p.f))};
 const over=e=>{let b=-1;app.querySelectorAll('.fr').forEach(f=>{const r=f.getBoundingClientRect();if(e.clientX>r.left-20&&e.clientX<r.right+20&&e.clientY>r.top-20&&e.clientY<r.bottom+20)b=+f.dataset.f});return b};
 p.e.onpointerup=e=>{if(!on)return;on=false;p.e.classList.remove('drag');app.querySelectorAll('.fr').forEach(f=>f.classList.remove('hot'));if(mv){const h=over(e);if(h>=0&&h!==p.f)hop(p,h);else lay();p.skip=true;setTimeout(()=>p.skip=false,60)}};
 p.e.onpointercancel=()=>{on=false;p.e.classList.remove('drag');lay()};
 p.e.onclick=()=>{if(p.skip||!canMove()||G.evo[p.f])return;hop(p,1-p.f)}}
async function hop(p,f){if(G.evo[f]||cnt(f)>=10){sNo();lay();return}
 G.ps.splice(G.ps.indexOf(p),1);p.f=f;G.ps.push(p);G.moves++;lay();sFill(cnt(f));if(G.log.first===null)G.log.first=f?'みぎを10に':'ひだりを10に';
 if(cnt(f)===10){G.busy=true;await wait(380);await evolve(f);G.busy=false;
  say(`${hiki(G.moves)} うごかして、トオに しんか！`+(G.fr?'':' のこりは みえて いるかな？'))}
 else if(G.fr&&cnt(1-f)===0)say(`ぜんぶで ${hiki(cnt(f))}。10には たりないね。`)}
async function evolve(f){const g=G,fr=$(`.fr[data-f="${f}"]`),ps=g.ps.filter(p=>p.f===f).slice(0,10),[x,y]=mid(fr);sEvo();await huddle(ps.map(p=>p.e),x,y);if(g!==G)return;
 const pt=ps.map(p=>p.k).sort();ps.forEach(p=>{p.e.getAnimations().forEach(a=>a.cancel());p.e.style.visibility='hidden'});g.evo[f]=pt;
 const t=document.createElement('button');t.className='too pop';t.setAttribute('aria-label','トオ。10ぴきの まとまり。さわると ほどける');t.innerHTML=too(pt);fr.append(t);leaves(x,y);
 const a=pt.filter(k=>k==='a').length,k=Math.max(a,10-a)+'-'+Math.min(a,10-a);if(!S.dex[k]){S.dex[k]=1;save()}
 t.onclick=()=>{if(!canMove())return;t.remove();g.evo[f]=null;g.moves=0;ps.forEach(p=>p.e.style.visibility='');lay();tone(392);say('ほどけて、10ぴきに もどったよ。')};await wait(420)}

function ctl(){const c=$('#ctl'),m=G.st.mode;c.innerHTML='';if(G.done)return;
 if(m==='send'||m==='open'){c.innerHTML=`<div class="send"><button class="btn sub" id="toL">← ひだりへ</button><div class="n">おくる かず <button class="rd" id="mi" aria-label="へらす">−</button><b id="sn2">${G.n}</b><button class="rd" id="pl" aria-label="ふやす">＋</button></div><button class="btn sub" id="toR">みぎへ →</button></div>`;
  const up=d=>{G.n=Math.max(1,Math.min(9,G.n+d));$('#sn2').textContent=G.n;tone(400+G.n*30,0,.08)};$('#mi').onclick=()=>up(-1);$('#pl').onclick=()=>up(1);$('#toL').onclick=()=>send(0);$('#toR').onclick=()=>send(1)}
 else if((m==='num'||m==='tie')&&!G.log.called){c.innerHTML='<div class="send"><button class="btn sub" id="call">ぽちを よぶ</button></div>';$('#call').onclick=async()=>{if(G.busy)return;G.log.called=true;await uncover();G.st={...G.st,mode:'open'};ctl();say('おくる かずを きめよう。')}}}
async function uncover(){const st=G.st;if(cnt(1)===0){if(cnt(0)===0)for(let k=0;k<st.a;k++)add('a',0);for(let k=0;k<st.b;k++)add('b',1);lay(true)}
 app.querySelectorAll('.cov').forEach(c=>c.classList.add('off'));const w=$('#white');if(w){w.hidden=false;w.innerHTML=`<div class="t">${too(Array(10).fill('w'))}</div>`+`<div>${pochi('w')}</div>`.repeat(st.white-10);lay(true)}tone(600);tone(800,.1);await wait(560)}
async function send(f){if(G.busy||G.done)return;const g=G,o=1-f;if(g.evo[f]||g.evo[o]){say('もう トオが できて いるよ。ぜんぶで いくつ？');return}
 if(g.log.first===null)g.log.first=`${hiki(g.n)}を ${f?'みぎ':'ひだり'}へ（${g.n===10-cnt(f)?'ちょうど':'ずれ'}）`;
 g.busy=true;const have=cnt(o),room=10-cnt(f),go=Math.min(g.n,have,room),over=Math.min(g.n,have)-go;
 for(let k=0;k<go;k++){const p=g.ps.filter(p=>p.f===o).pop();g.ps.splice(g.ps.indexOf(p),1);p.f=f;g.ps.push(p);lay();sFill(cnt(f));await wait(170);if(g!==G)return}
 g.moves+=go;await wait(300);
 if(cnt(f)===10){const was=over;await evolve(f);say(was?`わくは 10で いっぱい。${hiki(was)}は はいれずに もどったよ。`:'ぴったり！ トオに しんか！')}
 else{say(g.n>have?`${hiki(have)}しか いなかったよ。わくは まだ いっぱいに ならないね。`:'わくに まだ あきが あるよ。あと いくつ？')}g.busy=false}

function foot(){const f=$('#ft');if(G.fr){f.innerHTML='<div class="row"><button class="btn lt" id="bk">ちがう かずで あそぶ</button></div>';$('#bk').onclick=()=>free();return}
 const pk=G.st.mode==='pick';f.innerHTML=(pk?'<div class="row"><button class="btn" id="ok">これで きめる</button></div>':`<div class="pad ${G.sg||G.dot?'sgp':''} ${G.sg&&G.dot?'sgd':''}"><div class="box" id="bx" aria-live="polite"></div>${G.sg?'<button class="key s" id="sgk" aria-label="符号を変える">＋/−</button>':G.dot?'<button class="key s" id="sgk" aria-label="'+(G.bn?'分数の線':'小数点')+'">'+(G.bn?'／':'.')+'</button>':''}${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="key" data-n="${n}">${n}</button>`).join('')}${G.sg&&G.dot?'<button class="key" id="dtk" aria-label="'+(G.bn?'分数の線':'小数点')+'">'+(G.bn?'／':'.')+'</button>':''}<button class="key s" id="del">けす</button><button class="btn go" id="ok">こたえる</button></div>`)+'<div class="row" style="margin-top:12px"><button class="pill" id="hi">ヒント</button><button class="pill" id="sk">とばす</button></div>';
 f.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>key(b.dataset.n));if(G.dot)$(G.sg?'#dtk':'#sgk').onclick=()=>key(G.bn?'/':'.');if(G.sg)$('#sgk').onclick=()=>{if(G.done||G.busy)return;G.neg=!G.neg;$('#bx').textContent=(G.neg?'−':G.val?'＋':'')+G.val;tone(440,0,.06)};if(!pk)$('#del').onclick=()=>key('d');$('#ok').onclick=()=>G.ok?G.ok():pk?pick():answer();$('#hi').onclick=hint;$('#sk').onclick=()=>{if(G.busy)return;if(G.skip)return G.skip();G.log.skip=true;S.log[G.i]=G.log;S.step=Math.max(S.step,G.i+1);save();G.i<9?play(G.i+1):forest()}}
function key(n){if(!G||G.done||G.busy)return;if((n==='.'||n==='/')&&(/[./]/.test(G.val)||!G.val))return;G.val=n==='d'?G.val.slice(0,-1):G.val.length>=(G.mx||2)?G.val:G.val+n;$('#bx').textContent=G.sg?(G.neg?'−':G.val?'＋':'')+G.val:G.val;tone(480,0,.06,.07)}
addEventListener('keydown',e=>{if(!$('#bx')||$('.plain'))return;if(/^[0-9]$/.test(e.key)||e.key==='.'&&G&&G.dot||e.key==='/'&&G&&G.bn)key(e.key);else if(e.key==='Backspace')key('d');else if(e.key==='Enter'&&G.val&&!G.done){e.preventDefault();G.ok?G.ok():answer()}});
function hint(){if(G.done)return;const n=G.hint=Math.min(3,G.hint+1);G.log.hint=Math.max(G.log.hint,n);showHint(n);if(G.u)uDraw()}
function showHint(n){const t=G.st.h[n-1].replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');$('#hb').innerHTML=`<div class="card hint"><p><span class="lv">ヒント ${n}</span>${t}</p>${n<3?'<button class="btn lt" id="mo">もっと</button>':''}<button class="pill" id="cl">とじる</button></div>`;if(n<3)$('#mo').onclick=hint;$('#cl').onclick=()=>{$('#hb').innerHTML='';lay(true)};lay(true)}
function nope(t){G.log.tries++;sNo();G.val='';if($('#bx'))$('#bx').textContent='';say(t);if(G.log.tries>1)$('#hi').classList.add('pulse')}
async function answer(){if(G.busy||G.done)return;if(!G.val){say('かずを いれてね。');return}const v=+G.val,g=G,st=g.st;
 if(v===st.ans){win();return}g.log.wrong.push(v);
 if(g.m0==='hide'&&v>0&&v<=10){g.busy=true;nope(`${hiki(v)}だったら…？`);for(let k=0;k<v;k++)add('b',1);lay(true);$('.fr[data-f="1"] .cov').classList.add('off');await wait(900);
  const need=Math.min(v,10-st.a);for(let k=0;k<need;k++){const p=g.ps.filter(p=>p.f===1).pop();g.ps.splice(g.ps.indexOf(p),1);p.f=0;g.ps.push(p);lay();sFill(cnt(0));await wait(170)}await wait(300);if(g!==G)return;if(cnt(0)===10)await evolve(0);
  say(`8と ${v}では、${st.a+v}に なった。15では ないね。`);await wait(2600);if(g!==G)return;$('.fr[data-f="0"] .too')?.remove();g.evo=[null,null];g.ps.forEach(p=>p.e.remove());g.ps=[];$('.fr[data-f="1"] .cov').classList.remove('off');for(let k=0;k<st.a;k++)add('a',0);lay(true);say('もう いちど かんがえよう。');g.busy=false;return}
 nope(st.mode==='num'||st.mode==='tie'?'うーん、ちがうみたい。ぽちを よんで たしかめても いいよ。':'うーん、ちがうみたい。わくを みて たしかめよう。')}
async function win(){const g=G,st=g.st,m=g.m0,way=g.evo[0]?'L':g.evo[1]?'R':!g.moves&&!g.log.tries?'H1':null;g.busy=g.done=true;g.log.evoBefore=!!(g.evo[0]||g.evo[1]);ctl();$('#ft').innerHTML='';$('#hb').innerHTML='';lay(true);tone(784);tone(1047,.1,.3);say('せいかい！');
 if(app.querySelector('.cov:not(.off)')){await wait(300);await uncover();await wait(300)}if(g!==G)return;
 if(st.a+st.b<10&&m!=='hide'){say(`10には たりない。　<b>${st.a}＋${st.b}＝${st.a+st.b}</b>`);if(g.cx)g.cx.done(way);return}
 if(!g.evo[0]&&!g.evo[1]){const f=cnt(1)>cnt(0)?1:0;while(cnt(f)<10){const p=g.ps.filter(p=>p.f!==f).pop();g.ps.splice(g.ps.indexOf(p),1);p.f=f;g.ps.push(p);lay();sFill(cnt(f));await wait(190);if(g!==G)return}await wait(300);await evolve(f)}
 if(g!==G)return;const f=g.evo[0]?0:1,rest=g.ps.filter(p=>p.f!==f),sum=10+rest.length;
 if(m==='tie'){const w=[...$('#white').children];say('トオと トオを むすぶ。');await wait(1100);for(const e of[w[0],$('.too')])e.animate([{},{opacity:.18,scale:.8}],{duration:400,fill:'forwards'});await wait(700);for(let k=0;k<st.white-10;k++){tone(600+k*90);w[k+1].animate([{},{opacity:.12}],{duration:300,fill:'forwards'});rest[rest.length-1-k].e.animate([{},{opacity:.15}],{duration:300,fill:'forwards'});await wait(450)}say('のこったのは 3こ。<b>10を つくると、くらべるのも らく。</b>')}
 else say(`${rest.length?`10と ${rest.length}で ${sum}。`:'ちょうど 10。'}　<b>${m==='hide'?'8＋7＝15':st.a+'＋'+st.b+'＝'+sum}</b>`);
 if(g.cx)return g.cx.done(way);
 finish([g.evo[f]],rest.map(p=>p.k))}
async function pick(){if(G.busy||G.done)return;const g=G,b=[...app.querySelectorAll('.pk')],on=b.filter(x=>x.getAttribute('aria-pressed')==='true');if(!on.length){say('さわって えらんでね。');return}
 const sum=x=>{const c=g.st.cards[+x.dataset.k];return c[0]+c[1]},show=x=>{const c=g.st.cards[+x.dataset.k];$('.mini',x).innerHTML=Array.from({length:Math.max(10,c[0]+c[1])},(_,k)=>`<u class="${k<c[0]?'a':k<c[0]+c[1]?'b':''}"></u>`).join('')};
 const bad=on.filter(x=>sum(x)<=10),miss=b.filter(x=>sum(x)>10&&!on.includes(x));
 if(bad.length){g.log.wrong.push(bad.map(x=>x.textContent.trim()).join(' '));bad.forEach(x=>{show(x);x.setAttribute('aria-pressed','false')});nope(bad.some(x=>sum(x)===10)?'5＋5は ちょうど 10。トオに なるけど、こえては いないね。':'10に とどかない ものが あったよ。あいて いる ところを みてね。');return}
 if(miss.length){g.log.wrong.push('まだある');nope('えらんだ ものは あって いるよ。まだ ほかにも あるかも。');return}
 g.done=g.busy=true;$('#ft').innerHTML='';$('#hb').innerHTML='';for(const x of b){show(x);tone(500+sum(x)*30);await wait(320)}if(g!==G)return;if(!S.dex['5-5'])S.dex['5-5']=1;say('こえるのは 2つ。<b>5＋5は ちょうど 10。</b>');sEvo();finish([pat(7,3),pat(2,8)],['b','a'])}
function finish(t,o){S.log[G.i]=G.log;S.step=Math.max(S.step,G.i+1);const before={h:S.h.slice(),t:S.t.slice(),o:S.o.slice()};
 let T=S.t.concat(t),O=S.o.concat(o),H=S.h.slice();if(O.length>=10){T.push(O.slice(0,10).sort());O=O.slice(10)}if(T.length>=10){H.push(T.slice(0,10));T=T.slice(10)}S.h=H;S.t=T;S.o=O;save();
 $('#ft').innerHTML='<div class="row"><button class="btn pulse" id="nx">みんなで もりへ</button></div>';$('#nx').onclick=()=>forest(before,t,o);$('#nx').focus({preventScroll:true})}

/* ================= もり：くらいどりで そだつ ================= */
let FT=0;
async function forest(b,t,o){const me=++FT,g=G;G=null;const v=b?b:{h:S.h,t:S.t,o:S.o};const nxt=S.step<10;
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">はじめの がめん</button><div class="trail" style="flex:1"></div></div><div class="card count" style="align-self:center">もりの ぽちは ぜんぶで<span style="white-space:nowrap"><b id="c"></b><span id="cu"></span></span></div><div class="zones"><div class="z h"></div><div class="z t"></div><div class="z o"></div></div><div class="say"><div class="g">${pochi('b')}</div><p id="say" aria-live="polite">${nxt?'もりで のんびり して いるよ。':'10もん、ぜんぶ できたね！'}</p></div>
 <div class="card"><p style="text-align:center;font-weight:700;margin-bottom:6px">トオの もよう ずかん</p><div class="dex">${DEX.map(d=>{const k=d.join('-');return `<div><div>${S.dex[k]?too(pat(d[0],d[1])):too([],true)}</div>${S.dex[k]?`${d[0]}と ${d[1]}`:'？と ？'}</div>`}).join('')}</div></div>
 <div class="row">${nxt?'<button class="btn" id="nx">つぎの もんだい</button>':'<button class="btn" id="bo">ふねの たびへ</button><button class="btn sub" id="tr">ひとりで ためす</button>'}<button class="btn sub" id="fr">じゆうに あそぶ</button>${nxt?'':'<button class="btn lt" id="ad">おとなの かたへ</button>'}</div>`;
 $('#hm').onclick=title;$('#fr').onclick=()=>free();if(nxt)$('#nx').onclick=()=>play(S.step);else{$('#tr').onclick=()=>trial(0);$('#bo').onclick=()=>bStart();$('#ad').onclick=adult}
 $('.bar .trail').innerHTML=STEPS.map((_,k)=>`<i class="${k<S.step?'on':''}"></i>`).join('');
 const Z={h:$('.z.h'),t:$('.z.t'),o:$('.z.o')},mk=(z,html,pop)=>{const d=document.createElement('div');d.innerHTML=html;if(pop)d.className='pop';Z[z].append(d);return d};let n=v.h.length*100+v.t.length*10+v.o.length;const c=()=>{if($('#c')){$('#c').textContent=n;$('#cu').textContent=hk(n)}};
 v.h.forEach(x=>mk('h',hyakku(x)));v.t.forEach(x=>mk('t',too(x)));v.o.forEach(x=>mk('o',pochi(x)));c();scrollTo(0,0);if(!b)return;
 const ok=()=>me===FT&&$('.zones');await wait(350);for(const x of t){if(!ok())return;mk('t',too(x),1);n+=10;c();tone(523);await wait(300)}for(const x of o){if(!ok())return;mk('o',pochi(x),1);n++;c();sFill(Z.o.children.length);await wait(170)}
 say('おかえり！');await wait(450);if(!ok())return;
 if(Z.o.children.length>=10){say('ばらの ぽちが 10ぴき そろった！');await wait(700);if(!ok())return;const e=[...Z.o.children].slice(0,10),[x,y]=mid(Z.o),p=v.o.concat(o).slice(0,10).sort();sEvo();await huddle(e,x,y);if(!ok())return;e.forEach(q=>q.remove());const d=mk('t',too(p),1);leaves(...mid(d));say('もりでも トオに しんか！');await wait(900)}
 if(!ok())return;if(Z.t.children.length>=10){say('トオが 10ぴき…？');await wait(1100);if(!ok())return;const e=[...Z.t.children].slice(0,10),[x,y]=mid(Z.t);await huddle(e,x,y);if(!ok())return;e.forEach(q=>q.remove());if(!CALM){const f=document.createElement('div');f.className='flash';$('#fx').append(f);f.animate([{opacity:.9},{opacity:0}],900).onfinish=()=>f.remove()}[392,523,659,784,1047,1319,1568].forEach((q,k)=>tone(q,k*.1,.8,.12));const d=mk('h',hyakku(S.h[S.h.length-1]),1);leaves(...mid(d),30);say('トオが 10ぴきで、<b>ヒャックに しんか！</b> 10が 10こで 100。')}}

/* ================= じゆうに ================= */
function free(a=6,b=7){G=null;S.free++;save();sky(2);app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button></div><div class="center"><p class="card"><b>すきな かずを 2つ えらぼう</b><br>どんな もようの トオが できるかな？</p><div class="row">${['a','b'].map(k=>`<div class="card"><div style="width:110px;height:110px;margin:auto">${pochi(k)}</div><div class="send"><button class="rd" data-k="${k}" data-d="-1" aria-label="へらす">−</button><b id="v${k}" style="font-size:44px;min-width:54px"></b><button class="rd" data-k="${k}" data-d="1" aria-label="ふやす">＋</button></div></div>`).join('')}</div><button class="btn" id="go">わくに いれる</button></div>`;
 const v={a,b},r=()=>{$('#va').textContent=v.a;$('#vb').textContent=v.b};r();app.querySelectorAll('.rd').forEach(x=>x.onclick=()=>{const k=x.dataset.k;v[k]=Math.max(1,Math.min(9,v[k]+ +x.dataset.d));r();tone(400+v[k]*40,0,.08)});
 $('#hm').onclick=()=>S.step>0?forest():title();$('#go').onclick=()=>play(-1,{a:v.a,b:v.b,mode:'move',q:`${v.a}と ${v.b}`,show:''})}

/* ================= ためし：いきものなし ================= */
const TA={list:TRIAL,op:'＋',f:(a,b)=>a+b,get:()=>S.trial,set:v=>S.trial=v,back:()=>forest()};
function trial(i,T=TA){if(i===0)T.set([]);const R=T.get();if(i>=T.list.length){const ok=R.filter(x=>x.ok).length;save();app.innerHTML=`<div class="plain"><div class="in"><p class="f">${ok} もん できた</p>${R.map(x=>`<p style="text-align:center;font-size:30px;font-weight:700">${x.a}${T.op}${x.b}＝${x.ok?x.v:'　'} ${x.ok?'○':''}</p>`).join('')}<div class="row"><button class="btn" id="b">もりへ もどる</button></div></div></div>`;$('#b').onclick=T.back;return}
 const[a,b]=T.list[i];let v='';app.innerHTML=`<div class="plain"><div class="in"><p style="text-align:center">ぽちは おやすみ。${i+1}もんめ</p><p class="f">${a}${T.op}${b}</p><div class="pad"><div class="box" id="tb"></div>${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="key" data-n="${n}">${n}</button>`).join('')}<button class="key s" id="d">けす</button><button class="btn go" id="ok">こたえる</button></div></div></div>`;
 app.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{if(v.length<2)v+=x.dataset.n;$('#tb').textContent=v});$('#d').onclick=()=>{v=v.slice(0,-1);$('#tb').textContent=v};$('#ok').onclick=()=>{if(!v)return;R.push({a,b,v:+v,ok:+v===T.f(a,b)});trial(i+1,T)}}

/* ================= おとなの かたへ ================= */
function adult(){const L=S.log;app.innerHTML=`<div class="plain"><div class="rep"><h2>おとなの方へ（この端末だけの記録）</h2><p>点数ではなく、「10をつくる見方」が使えたかを見るための記録です。名前は残しません。外へも送りません。</p><div class="w"><table><tr><th>問題</th><th>はじめの一手</th><th>まちがえた答え</th><th>ヒント</th><th>よんだ</th><th>答える前に進化</th></tr>${STEPS.map((s,i)=>{const l=L[i];return `<tr><td>${i+1}　${s.show}</td>${l?(l.skip?'<td colspan="5">とばした</td>':`<td>${l.first||'動かさずに答えた'}</td><td>${(l.wrong||[]).join('、')||'なし'}</td><td>${l.hint||'なし'}</td><td>${['num','tie'].includes(s.mode)?(l.called?'はい':'よばずに'):'—'}</td><td>${s.mode==='pick'?'—':l.evoBefore?'はい':'いいえ'}</td>`):'<td colspan="5">まだ</td>'}</tr>`}).join('')}</table></div><p><b>見どころ</b>　3・4問目の「はじめの一手」が「ちょうど」なら、あといくつで10かを先に見ています。7・8問目を「よばずに」解けたら、いきものは役目を終えています。</p><p><b>いきものなしのためし</b>　${S.trial&&S.trial.length?S.trial.map(x=>`${x.a}＋${x.b}→${x.v}${x.ok?'（正）':'（誤）'}`).join('　'):'まだ'}</p><p><b>じゆうに あそぶを開いた回数</b>　${S.free}</p><p>問題とヒントは ruisuishiki「くりあがりの ある たしざん」と同じ順・同じ数です。1・6問目は場面の言葉を、9問目は「いくつ」と数を答える形から「選ぶ」形に変えています。</p><div class="row"><button class="btn" id="b">もりへ もどる</button></div></div></div>`;$('#b').onclick=()=>forest()}
