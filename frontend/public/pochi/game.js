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
function koeM(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(yomi(t));u.lang='ja-JP';u.rate=.9;speechSynthesis.speak(u)}catch(e){}}

/* ---- そら：1問ごとに 朝から 夜へ ---- */
const SKY=[['#8fd3f4','#fff4d6'],['#7fcaf3','#e9f8ff'],['#74c4f2','#e6f7ff'],['#74c4f2','#eef9ff'],['#7dc3ea','#fdf3d9'],['#8fbfe0','#ffe6bd'],['#a7a9d8','#ffd0a1'],['#7d7fc4','#ffb48f'],['#3f4a92','#c98bb0'],['#1f2a5e','#5d6bb0']];
$('#sky').innerHTML=`<svg class="st" viewBox="0 0 100 50" preserveAspectRatio="none">${Array.from({length:46},(_,i)=>`<circle cx="${(i*37.7)%100}" cy="${(i*17.3)%48}" r="${.14+(i%3)*.07}" fill="#fff"/>`).join('')}</svg><div class="sun"></div><svg viewBox="0 0 1000 400" preserveAspectRatio="none"><path d="M0 170C160 60 300 90 470 160s330 60 530-50v290H0Z" fill="var(--h1)"/><path d="M0 250c180-90 380-40 560 0s300 20 440-50v200H0Z" fill="var(--h2)"/><path d="M0 330c240-60 460-30 640-10s260 0 360-30v110H0Z" fill="var(--h3)"/></svg>`;
function sky(i){i=Math.max(0,Math.min(9,i));const r=document.documentElement.style,n=i>=8;r.setProperty('--s1',SKY[i][0]);r.setProperty('--s2',SKY[i][1]);r.setProperty('--star',i<7?0:(i-6)/3);r.setProperty('--sx',8+i*9+'%');r.setProperty('--sy',16-Math.sin(i/9*3.14)*11+'%');r.setProperty('--sun',n?'#f7f3da':i>5?'#ffd08a':'#fff3b0');r.setProperty('--h1',n?'#4d7a72':'#a8d98a');r.setProperty('--h2',n?'#356559':'#74bd6c');r.setProperty('--h3',n?'#244c43':'#4a9a5b')}

function leaves(x,y,n=16){if(CALM)return;for(let i=0;i<n;i++){const e=document.createElement('div');e.className='leaf';e.style.cssText=`left:${x}px;top:${y}px;background:${['#ffcb47','#69bf5e','#ff7d63','#4aa3e8'][i%4]}`;$('#fx').append(e);const a=i/n*6.28,d=90+(i*37)%80;e.animate([{transform:'scale(.4)'},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${a*200}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d+90}px) rotate(${a*320}deg)`,opacity:0}],{duration:1000,easing:'ease-out'}).onfinish=()=>e.remove()}}
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
async function huddle(els,x,y){if(CALM)return;els.forEach(e=>{const[m,n]=mid(e);e.animate([{translate:'0 0'},{translate:`${(m-x)*.12}px ${(n-y)*.12-14}px`,offset:.35},{translate:`${x-m}px ${y-n}px`,scale:.5}],{duration:FAST?40:620,easing:'ease-in',fill:'forwards'})});await wait(620)}

/* ================= はじめ ================= */
const WORLDS=[['あつまる もり','1年 くりあがり','10ぴきで、トオに しんか！',()=>S['+']?S['+'].step:0,()=>U['+'].start(),()=>`<div class="ten">${pat(9,1).map(k=>`<div>${pochi(k)}</div>`).join('')}</div><span class="ar">→</span><div class="big">${too(pat(9,1))}</div>`],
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
 ['流れ星の 夜空','中2 1次関数','同じ増え方が、一直線になる。',()=>S.sen?S.sen.step:0,()=>U.sen.start(),()=>`<div class="big">${U.sen.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.sen.icon(0,true)}</div>`],
 ['かにの かがみ浜','6年 対しょうな図形','折ると重なる。回すと重なる。',()=>S.sym?S.sym.step:0,()=>U.sym.start(),()=>`<div class="big">${U.sym.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.sym.icon(0,true)}</div>`],
 ['かたつむりの 道','2年 時こくと時間','とおった あとが、時間に なる。',()=>S.toki?S.toki.step:0,()=>U.toki.start(),()=>`<div class="big">${U.toki.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.toki.icon(4,true)}</div>`],
 ['みつばちの 花ばたけ','3年 九九を広げる','切って、あわせて、表の外へ。',()=>S.hiro?S.hiro.step:0,()=>U.hiro.start(),()=>`<div class="big">${U.hiro.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.hiro.icon(2,true)}</div>`],
 ['かめの 石だたみ','4年 面積','しいた石の数が、広さ。',()=>S.men?S.men.step:0,()=>U.men.start(),()=>`<div class="big">${U.men.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.men.icon(0,true)}</div>`],
 ['きりんの つみ木とう','5年 直方体の体積','1だんずつ積むと、体積。',()=>S.tai?S.tai.step:0,()=>U.tai.start(),()=>`<div class="big">${U.tai.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.tai.icon(1,true)}</div>`],
 ['かざぐるま 高原','中3 三平方の定理','三角形を動かすと、見える。',()=>S.pita?S.pita.step:0,()=>U.pita.start(),()=>`<div class="big">${U.pita.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.pita.icon(1,true)}</div>`],
 ['フラミンゴの みずうみ','3年 円と球','回しても、同じ長さ。',()=>S.fla?S.fla.step:0,()=>U.fla.start(),()=>`<div class="big">${U.fla.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.fla.icon(1,true)}</div>`],
 ['もぐらの ねっこ畑','中3 平方根','広さから、1辺へ。',()=>S.mog?S.mog.step:0,()=>U.mog.start(),()=>`<div class="big">${U.mog.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.mog.icon(1,true)}</div>`],
 ['へびの おりみち','2年 分数（半分）','おって かさなる、同じ 大きさ。',()=>S.heb?S.heb.step:0,()=>U.heb.start(),()=>`<div class="big">${U.heb.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.heb.icon(0,true)}</div>`],
 ['ペリカンの 水くみ場','2年 水の かさ','同じ ますの、いくつ分。',()=>S.peri?S.peri.step:0,()=>U.peri.start(),()=>`<div class="big">${U.peri.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.peri.icon(0,true)}</div>`],
 ['きつねの 二本橋','中2 連立方程式','文字を1つ、消してしまおう。',()=>S.kit?S.kit.step:0,()=>U.kit.start(),()=>`<div class="big">${U.kit.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.kit.icon(0,true)}</div>`],
 ['カンガルーの 出会い広場','5年 倍数と約数','どこで、はじめて出会う？',()=>S.kan?S.kan.step:0,()=>U.kan.start(),()=>`<div class="big">${U.kan.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.kan.icon(0,true)}</div>`],
 ['ぞうの のびのび丘','6年 拡大図と縮図','のびても、同じ形でいるには？',()=>S.zou?S.zou.step:0,()=>U.zou.start(),()=>`<div class="big">${U.zou.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.zou.icon(0,true)}</div>`],
 ['ほたるの 小川','3年 小数','1より小さい数は、どう書く？',()=>S.hot?S.hot.step:0,()=>U.hot.start(),()=>`<div class="big">${U.hot.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.hot.icon(0,true)}</div>`],
 ['だんごむしの ころころ山','4年 がい数','およその数は、どう決める？',()=>S.dan?S.dan.step:0,()=>U.dan.start(),()=>`<div class="big">${U.dan.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.dan.icon(0,true)}</div>`],
 ['もちねこの えんがわ','6年 比例と反比例','のびても、変わらない数は？',()=>S.nek?S.nek.step:0,()=>U.nek.start(),()=>`<div class="big">${U.nek.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.nek.icon(0,true)}</div>`],
 ['はりねずみの 三角山','5年 三角形の面積','なぜ、2でわるの？',()=>S.tri?S.tri.step:0,()=>U.tri.start(),()=>`<div class="big">${U.tri.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.tri.icon(0,true)}</div>`],
 ['パンダの つつみやさん','4年 計算のきまり','先に計算するのは、どこ？',()=>S.pan?S.pan.step:0,()=>U.pan.start(),()=>`<div class="big">${U.pan.icon(0,false)}</div><span class="ar">→</span><div class="big">${U.pan.icon(0,true)}</div>`]];
/* はじめの がめんに ならべる 順（学年順） */
const WO=[0,1,2,17,25,24,18,22,3,29,7,19,30,33,27,4,5,32,20,8,13,9,10,12,14,28,31,16,6,11,26,15,23,21];
/* 学年で えらぶ。単元の 学年は WORLDS の ことばから 読む（単元を 足しても 直さなくて いい） */
const HGR=[['1・2年',/^[12]年/],['3・4年',/^[34]年/],['5年',/^5年/],['6年',/^6年/],['中学',/^中/],['ぜんぶ',/./]],hgI=()=>S.hg===undefined?5:S.hg;
const hgSeg=()=>`<div class="seg hg" role="group" aria-label="学年">${HGR.map((g,i)=>`<button aria-pressed="${i===hgI()}" data-hg="${i}">${g[0]}</button>`).join('')}</div>`;
const hgBind=f=>app.querySelectorAll('[data-hg]').forEach(b=>b.onclick=()=>{S.hg=+b.dataset.hg;save();tone(520);f();const e=$(`[data-hg="${S.hg}"]`);if(e)e.focus({preventScroll:true})});
function title(){document.body.classList.remove('tani');FT++;G=null;sky(3);const tr=S.d?S.d.trees:0;
 app.innerHTML=`<div class="center home"><h1>ぽちの もり</h1>${hgSeg()}<div class="trips ${hgI()<5?'few':'all'}">${WO.filter(i=>HGR[hgI()][1].test(WORLDS[i][1])).map(i=>{const w=WORLDS[i],n=w[3]();return `<button class="card trip" data-w="${i}"><span class="evo">${w[5]()}</span><b>${w[0]}</b><small>${w[1]}</small><span class="tp">${w[2]}</span><span class="pr" aria-label="${n}もん できた">${Array.from({length:10},(_,k)=>`<i class="${k<n?'on':''}"></i>`).join('')}</span></button>`}).join('')}<button class="card trip dayc" id="dy"><span class="evo"><svg viewBox="-60 -160 120 165" class="big">${tr>9?bigTree():tree(0)}</svg></span><b>きょうの ひとつ</b><small>1日 3もん</small><span class="tp">${tr?`そだった 木は ${tr}本ぶん`:'といた 日に、木が そだつ。'}</span></button></div><div class="row"><button class="btn sub" id="tn">つながりの 地図</button><button class="btn sub" id="mk">もんだいを つくる</button><button class="btn lt" id="fr">じゆうに あそぶ</button>${WORLDS.some(w=>w[3]())?'<button class="pill" id="re">さいしょから</button>':''}<small class="cre">声：VOICEVOX:猫使ビィ（「水の かさ」の 問題文）</small></div></div>`;
 app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>WORLDS[b.dataset.w][4]());$('#dy').onclick=()=>dHome();$('#tn').onclick=()=>tnMap();$('#mk').onclick=()=>mHome();$('#fr').onclick=()=>free();if($('#re'))$('#re').onclick=reset;hgBind(title);scrollTo(0,0)}
function reset(){app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button></div><div class="center"><p class="card"><b>どこを さいしょから はじめる？</b><br>その ばしょの きろくだけ、なくなるよ。</p><div class="row" style="max-width:760px">${WO.map(i=>WORLDS[i][3]()?`<button class="btn lt" data-w="${i}">${WORLDS[i][0]}</button>`:'').join('')}</div></div>`;$('#hm').onclick=title;
 app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const i=+b.dataset.w;if(!confirm(`${WORLDS[i][0]}を、さいしょから はじめる？`))return;if(i)delete S[['','b','k','r','f','n','z','kaku','mean','iro','eda','eq','waru','haya','maru','sen','sym','toki','hiro','men','tai','pita','fla','mog','heb','peri','kit','kan','zou','hot','dan','nek','tri','pan'][i]];else{delete S['+'];Object.assign(S,{step:0,h:[],t:[],o:[],dex:{},log:{},trial:null})};save();title()})}

/* ================= もんだい ================= */
let G=null;
const say=t=>{const e=$('#say');if(e)e.innerHTML=t};
const lay=()=>{if(G&&G.lay)G.lay()};
const RO=new ResizeObserver(()=>lay(true));document.fonts&&document.fonts.ready.then(()=>lay(true));
function foot(){const f=$('#ft');f.innerHTML=(`<div class="pad ${G.sg||G.dot?'sgp':''} ${G.sg&&G.dot?'sgd':''}"><div class="box" id="bx" aria-live="polite"></div>${G.sg?'<button class="key s" id="sgk" aria-label="符号を変える">＋/−</button>':G.dot?'<button class="key s" id="sgk" aria-label="'+(G.rt?'根号':G.bn?'分数の線':'小数点')+'">'+(G.rt?'√':G.bn?'／':'.')+'</button>':''}${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="key" data-n="${n}">${n}</button>`).join('')}${G.sg&&G.dot?'<button class="key" id="dtk" aria-label="'+(G.rt?'根号':G.bn?'分数の線':'小数点')+'">'+(G.rt?'√':G.bn?'／':'.')+'</button>':''}<button class="key s" id="del">けす</button><button class="btn go" id="ok">こたえる</button></div>`)+'<div class="row" style="margin-top:12px"><button class="pill" id="hi">ヒント</button><button class="pill" id="sk">とばす</button></div>';
 f.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>key(b.dataset.n));if(G.dot)$(G.sg?'#dtk':'#sgk').onclick=()=>key(G.rt?'√':G.bn?'/':'.');if(G.sg)$('#sgk').onclick=()=>{if(G.done||G.busy)return;G.neg=!G.neg;$('#bx').textContent=(G.neg?'−':G.val?'＋':'')+G.val;tone(440,0,.06)};$('#del').onclick=()=>key('d');$('#ok').onclick=()=>G.ok();$('#hi').onclick=hint;$('#sk').onclick=()=>{if(G.busy)return;G.skip()}}
function key(n){if(!G||G.done||G.busy)return;if((n==='.'||n==='/')&&(/[./]/.test(G.val)||!G.val))return;if(n==='√'&&G.val.includes('√'))return;G.val=n==='d'?G.val.slice(0,-1):G.val.length>=(G.mx||2)?G.val:G.val+n;$('#bx').textContent=G.sg?(G.neg?'−':G.val?'＋':'')+G.val:G.val;tone(480,0,.06,.07)}
addEventListener('keydown',e=>{if(!$('#bx')||$('.plain'))return;if(/^[0-9]$/.test(e.key)||e.key==='.'&&G&&G.dot||e.key==='/'&&G&&G.bn)key(e.key);else if(e.key==='Backspace')key('d');else if(e.key==='Enter'&&G.val&&!G.done){e.preventDefault();G.ok()}});
function hint(){if(G.done)return;const n=G.hint=Math.min(3,G.hint+1);G.log.hint=Math.max(G.log.hint,n);showHint(n);if(G.u)uDraw()}
function showHint(n){const t=G.st.h[n-1].replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');$('#hb').innerHTML=`<div class="card hint"><p><span class="lv">ヒント ${n}</span>${t}</p>${n<3?'<button class="btn lt" id="mo">もっと</button>':''}<button class="pill" id="cl">とじる</button></div>`;if(n<3)$('#mo').onclick=hint;$('#cl').onclick=()=>{$('#hb').innerHTML='';lay(true)};lay(true)}
function nope(t){G.log.tries++;sNo();G.val='';if($('#bx'))$('#bx').textContent='';say(t);if(G.log.tries>1)$('#hi').classList.add('pulse')}
/* ================= もり：くらいどりで そだつ ================= */
let FT=0;
async function forest(){const me=++FT,add=pvPend();G=null;sky(2);const v=add.length?add[0].b:{h:S.h,t:S.t,o:S.o},all=PGET.every((_,k)=>dOn(U['+'],k));
 app.innerHTML=`<i id="bgmk" data-t="mori" data-q="1" hidden></i><div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>もりの ようす</b></div></div><div class="card count" style="align-self:center">もりの ぽちは ぜんぶで<span style="white-space:nowrap"><b id="c"></b><span id="cu"></span></span></div><div class="zones"><div class="z h"></div><div class="z t"></div><div class="z o"></div></div><div class="say"><div class="g">${pochi('b')}</div><p id="say" aria-live="polite">${all?'10もん、ぜんぶ できたね！':S.t.length+S.o.length+S.h.length?'もんだいが とけると、ぽちが もりへ くるよ。':'もりは まだ しずか。もんだいを とくと、ぽちが くるよ。'}</p></div>
 <div class="card"><p style="text-align:center;font-weight:700;margin-bottom:6px">トオの もよう ずかん</p><div class="dex">${DEX.map(d=>{const k=d.join('-');return `<div><div>${S.dex[k]?too(pat(d[0],d[1])):too([],true)}</div>${S.dex[k]?`${d[0]}と ${d[1]}`:'？と ？'}</div>`}).join('')}</div></div>
 <div class="row">${all?'<button class="btn" id="bo">ふねの たびへ</button><button class="btn sub" id="tr">ひとりで ためす</button>':''}<button class="btn ${all?'lt':'sub'}" id="fr">じゆうに あそぶ</button></div>`;
 $('#hm').onclick=()=>{FT++;U['+'].map()};$('#fr').onclick=()=>free();if(all){$('#tr').onclick=()=>trial(0);$('#bo').onclick=()=>bStart()}
 const Z={h:$('.z.h'),t:$('.z.t'),o:$('.z.o')},mk=(z,html,pop)=>{const d=document.createElement('div');d.innerHTML=html;if(pop)d.className='pop';Z[z].append(d);return d};let n=0;const c=()=>{$('#c').textContent=n;$('#cu').textContent=hk(n)},ok=()=>me===FT&&!!$('.zones');
 const draw=v=>{for(const k in Z)Z[k].innerHTML='';v.h.forEach(x=>mk('h',hyakku(x)));v.t.forEach(x=>mk('t',too(x)));v.o.forEach(x=>mk('o',pochi(x)));n=v.h.length*100+v.t.length*10+v.o.length;c()};draw(v);scrollTo(0,0);if(!add.length)return;
 for(let i=0;i<add.length;i++){const{b,t,o}=add[i],last=i===add.length-1;if(add.length>2&&!last&&add[i+1].b.h.length===b.h.length){draw(add[i+1].b);sFill(i+1);await wait(330);if(!ok())return;continue}draw(b);
  await wait(350);for(const x of t){if(!ok())return;mk('t',too(x),1);n+=10;c();tone(523);await wait(300)}for(const x of o){if(!ok())return;mk('o',pochi(x),1);n++;c();sFill(Z.o.children.length);await wait(170)}if(!ok())return;say('おかえり！');await wait(450);if(!ok())return;
  if(Z.o.children.length>=10){say('ばらの ぽちが 10ぴき そろった！');await wait(700);if(!ok())return;const e=[...Z.o.children].slice(0,10),[x,y]=mid(Z.o),p=b.o.concat(o).slice(0,10).sort();sEvo();await huddle(e,x,y);if(!ok())return;e.forEach(q=>q.remove());const d=mk('t',too(p),1);leaves(...mid(d));say('もりでも トオに しんか！');await wait(900);if(!ok())return}
  if(Z.t.children.length>=10){say('トオが 10ぴき…？');await wait(1100);if(!ok())return;const e=[...Z.t.children].slice(0,10),[x,y]=mid(Z.t);await huddle(e,x,y);if(!ok())return;e.forEach(q=>q.remove());if(!CALM){const f=document.createElement('div');f.className='flash';$('#fx').append(f);f.animate([{opacity:.9},{opacity:0}],900).onfinish=()=>f.remove()}[392,523,659,784,1047,1319,1568].forEach((q,k)=>tone(q,k*.1,.8,.12));const d=mk('h',hyakku(S.h[S.h.length-1]),1);leaves(...mid(d),30);say('トオが 10ぴきで、<b>ヒャックに しんか！</b> 10が 10こで 100。')}}}

/* ================= じゆうに ================= */
function free(a=6,b=7){G=null;S.free++;save();sky(2);app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button></div><div class="center"><p class="card"><b>すきな かずを 2つ えらぼう</b><br>どんな もようの トオが できるかな？</p><div class="row">${['a','b'].map(k=>`<div class="card"><div style="width:110px;height:110px;margin:auto">${pochi(k)}</div><div class="send"><button class="rd" data-k="${k}" data-d="-1" aria-label="へらす">−</button><b id="v${k}" style="font-size:44px;min-width:54px"></b><button class="rd" data-k="${k}" data-d="1" aria-label="ふやす">＋</button></div></div>`).join('')}</div><button class="btn" id="go">わくに いれる</button></div>`;
 const v={a,b},r=()=>{$('#va').textContent=v.a;$('#vb').textContent=v.b};r();app.querySelectorAll('.rd').forEach(x=>x.onclick=()=>{const k=x.dataset.k;v[k]=Math.max(1,Math.min(9,v[k]+ +x.dataset.d));r();tone(400+v[k]*40,0,.08)});
 $('#hm').onclick=()=>S['+']&&S['+'].step>0?forest():title();$('#go').onclick=()=>{const w=[v.a,v.b];U['+'].play(-1,{st:qAdd(...w,'move'),sky:2,label:'じゆうに あそぶ',home:()=>free(...w),next:()=>free(...w),done(way){wayCard(way,false,null);nextBtn('ちがう かずで あそぶ',()=>free(...w))}})}}

/* ================= ためし：いきものなし ================= */
const TA={list:TRIAL,op:'＋',f:(a,b)=>a+b,get:()=>S.trial,set:v=>S.trial=v,back:()=>forest()};
function trial(i,T=TA){if(i===0)T.set([]);const R=T.get();if(i>=T.list.length){const ok=R.filter(x=>x.ok).length;save();app.innerHTML=`<div class="plain"><div class="in"><p class="f">${ok} もん できた</p>${R.map(x=>`<p style="text-align:center;font-size:30px;font-weight:700">${x.a}${T.op}${x.b}＝${x.ok?x.v:'　'} ${x.ok?'○':''}</p>`).join('')}<div class="row"><button class="btn" id="b">もりへ もどる</button></div></div></div>`;$('#b').onclick=T.back;return}
 const[a,b]=T.list[i];let v='';app.innerHTML=`<div class="plain"><div class="in"><p style="text-align:center">ぽちは おやすみ。${i+1}もんめ</p><p class="f">${a}${T.op}${b}</p><div class="pad"><div class="box" id="tb"></div>${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="key" data-n="${n}">${n}</button>`).join('')}<button class="key s" id="d">けす</button><button class="btn go" id="ok">こたえる</button></div></div></div>`;
 app.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{if(v.length<2)v+=x.dataset.n;$('#tb').textContent=v});$('#d').onclick=()=>{v=v.slice(0,-1);$('#tb').textContent=v};$('#ok').onclick=()=>{if(!v)return;R.push({a,b,v:+v,ok:+v===T.f(a,b)});trial(i+1,T)}}
