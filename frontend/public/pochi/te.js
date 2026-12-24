'use strict';
/* ================= 手ざわり：指で動かす・音・曲・進化の場面・図鑑 =================
   単元に deep:1 を つけると 使える。 o={hold(g,s,x,y)→{m(x,y),e()}, dex:[{n:名前,w:わかったこと}], art(k,すがた), tune} */
/* ---- 音 ---- */
let BUS=null;
function aCtx(){try{AC=AC||new (window.AudioContext||webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function noise(t,d,v,f0,f1,q=1){if(!S.snd)return;const c=aCtx();if(!c)return;const n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),T=c.currentTime+t;s.buffer=b;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,T);f.frequency.exponentialRampToValueAtTime(f1,T+d);g.gain.value=v;s.connect(f).connect(g).connect(c.destination);s.start(T)}
const sCut=()=>{noise(0,.12,.35,3800,1400,1.4);tone(1180,.03,.09,.05,'sine')},sWhoosh=up=>noise(0,.32,.16,up?420:1500,up?1700:380,.9),sSnap=()=>{tone(880,0,.06,.09,'sine');tone(1320,.04,.12,.07,'sine')},sPut=()=>{tone(250,0,.1,.14,'sine');noise(0,.05,.12,900,500)};
/* 声：高さの ちがう「きゅっ」 */
function sVoice(k,happy=true){if(!S.snd)return;const c=aCtx();if(!c)return;const b=[520,610,470,680,560,740,430,640,500,580][k%10];(happy?[0,.13]:[0]).forEach((t,i)=>{const o=c.createOscillator(),g=c.createGain(),T=c.currentTime+t,f=b*(1+i*.26);o.type='triangle';o.frequency.setValueAtTime(f*.82,T);o.frequency.exponentialRampToValueAtTime(f*1.32,T+.07);o.frequency.exponentialRampToValueAtTime(f,T+.14);g.gain.setValueAtTime(.001,T);g.gain.exponentialRampToValueAtTime(.14,T+.02);g.gain.exponentialRampToValueAtTime(.001,T+.17);o.connect(g).connect(c.destination);o.start(T);o.stop(T+.19)})}
/* ---- 曲：地図では うたう。問題の あいだは、しずかに ばんそうだけ。#bgmk が ある 画面だけで 鳴る ---- */
const NT=n=>440*2**((n-69)/12);
const TUNE={sato:{bpm:92,ch:[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59],[48,55,60,64],[41,48,57,60],[43,50,53,59],[48,55,60,64]],me:'76 . 79 . 81 79 76 . 74 . 76 . 72 . . . 69 . 72 . 74 76 74 . 67 . . . 69 . 71 . 72 . 76 . 79 76 74 . 77 . 76 . 74 . 72 . 74 . 71 . 74 . 77 . 76 . . . 72 . . .'.split(' ')}};
let bgT=0,bgI=0;
function bgNote(f,T,d,v,p=0){const c=AC,o=c.createOscillator(),g=c.createGain();o.type=p?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+.012);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g).connect(BUS);o.start(T);o.stop(T+d+.02)}
setInterval(()=>{const m=$('#bgmk');if(!m||!S.snd||S.nob||document.hidden||!AC||AC.state!=='running'||FAST){bgT=0;return}
 if(!BUS){BUS=AC.createBiquadFilter();BUS.type='lowpass';BUS.frequency.value=2600;BUS.connect(AC.destination)}
 const t=TUNE[m.dataset.t]||TUNE.sato,st=30/t.bpm,sing=m.dataset.q!=='1';if(!bgT||bgT<AC.currentTime){bgT=AC.currentTime+.1;if(!sing||bgI%64)bgI-=bgI%8}
 while(bgT<AC.currentTime+.3){const i=bgI%64,c=t.ch[i>>3],k=i%8;if(k===0)bgNote(NT(c[0]),bgT,st*3.6,.05,1);if(k===4)bgNote(NT(c[1]),bgT,st*3,.034,1);if(k%2)bgNote(NT(c[1+(k>>1)%3]+12),bgT,st*1.4,sing?.014:.009,1);const n=+t.me[i];if(sing&&n){bgNote(NT(n),bgT,st*2.2,.036);bgNote(NT(n+12),bgT,st*.8,.009,1)}bgT+=st;bgI++}},90);
addEventListener('pointerdown',()=>{if(S.snd)aCtx()},{passive:true});
const sndT=()=>!S.snd?'おと なし':S.nob?'曲 なし':'おと あり',sndN=()=>{if(!S.snd){S.snd=true;S.nob=false}else if(!S.nob)S.nob=true;else S.snd=false;save();return sndT()};
/* ---- 指で うごかす。#stage で うけて、いまの 図の 中の 位置に 直す ---- */
function uTouch(){const g0=G,e=$('#stage');if(!g0.u.hold)return;e.classList.add('tch');e.style.cursor='grab';let h=null,rf=0,id;const at=v=>{const f=$('#stage .fd');if(!f)return[0,0];const r=f.getBoundingClientRect(),b=f.viewBox.baseVal;return[(v.clientX-r.left)*b.width/r.width,(v.clientY-r.top)*b.height/r.height]};
 const pt=()=>{if(!rf)rf=requestAnimationFrame(()=>{rf=0;if(G===g0)uDraw()})};
 e.onpointerdown=v=>{const g=G;if(g!==g0||g.busy||g.done||!g.open||h)return;h=g.u.hold(g,g.st,...at(v));if(!h)return;v.preventDefault();id=v.pointerId;try{e.setPointerCapture(id)}catch(_){}e.style.cursor='grabbing';g.hld=true;pt()};
 e.onpointermove=v=>{if(!h||v.pointerId!==id)return;h.m(...at(v));pt()};
 /* iPad：図は うごかすたびに かき直すので、さわった図形が 消える。消えると ページの スクロールが はじまるため、さわった時に 止める */
 e.addEventListener('touchstart',v=>{if(h)v.preventDefault();v.target.addEventListener('touchmove',m=>{if(h&&m.cancelable)m.preventDefault()},{passive:false})},{passive:false});
 const end=async v=>{if(!h||v.pointerId!==id)return;const q=h,g=g0;h=null;e.style.cursor='grab';g.hld=false;if(G!==g||g.done)return;g.busy=true;const m=await q.e(...at(v));if(G!==g)return;g.busy=false;uDraw();uCtl();if(typeof m==='string')say(R(m))};e.onpointerup=end;e.onpointercancel=end}
/* 1画面に おさまっている 問題の 画面では、どこを なぞっても ページを うごかさない（2本指の 拡大は できる） */
document.addEventListener('touchmove',v=>{if(!G||!$('#stage')||v.touches.length>1||!v.cancelable||(window.visualViewport&&visualViewport.scale>1.01)||v.target.closest&&v.target.closest('.zm,.rep,.evs'))return;if(document.documentElement.scrollHeight-innerHeight<5)v.preventDefault()},{passive:false});
/* なめらかに うごかす */
async function uMove(ms,f){const g=G,n=FAST||CALM?1:Math.max(3,Math.round(ms/22));for(let i=1;i<=n;i++){const t=i/n;f(t<.5?2*t*t:1-(2-2*t)**2/2);uDraw();if(n>1){await wait(22);if(G!==g)return false}}return true}
/* さいしょの 1回だけ 出る「ここを こう」の 指 */
const hand=(x,y,X,Y,bend=0)=>{const mx=(x+X)/2,my=(y+Y)/2-bend,p=`M${x} ${y}Q${mx} ${my} ${X} ${Y}`;return `<g pointer-events="none"><path d="${p}" fill="none" stroke="#6a3fd0" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" opacity=".7"/><g transform="${CALM?`translate(${X} ${Y})`:''}"><path d="M-6 0a6 6 0 0 1 12 0v13q12 1 13 10v9q-1 12-14 12h-4q-8 0-13-9l-7-13q2-6 9-3l4 4Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${CALM?'':`<animateMotion path="${p}" dur="1.9s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;.15;.75;1" calcMode="linear"/>`}</g></g>`};
/* ---- 1画面に おさめる：はみ出す分だけ 図を 小さく、あいている分だけ 大きく ---- */
function uFit(){const g=G,s=$('#stage'),k=$('#stage .kf');if(!g||!s||!k)return;g.dh=0;uDraw();const ov=document.documentElement.scrollHeight-innerHeight,free=s.clientHeight-$('#stage .kf').offsetHeight-10;g.dh=ov>0?-ov-2:g.u.deep&&free>0?free:0;if(g.dh)uDraw()}
addEventListener('resize',()=>{if(G&&G.u&&!G.done&&$('#stage'))uFit()});
/* ---- 進化の 場面 ---- */
async function evoScene(o,k){const d=o.dex[k],e=document.createElement('div');e.className='evs';e.setAttribute('role','dialog');e.setAttribute('aria-label',`${d.n}に進化`);e.innerHTML=`<div class="ray"></div><div class="evb a">${o.art(k,0)}</div><div class="evt"><p class="nm">？</p><p class="wk"></p><button class="btn" id="evok" disabled>なかまにする</button></div>`;document.body.append(e);const me=FT,ok=()=>FT===me&&e.isConnected,b=$('.evb',e),W=async ms=>{await wait(CALM?ms/4:ms);return ok()};
 const close=()=>{e.remove();sVoice(k);const c=$(`[data-c="${k}"]`);if(c){c.classList.add('pop');c.focus({preventScroll:true})}};$('#evok',e).onclick=close;
 if(!await W(350))return e.remove();for(let i=0;i<3;i++){b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk');tone(300+i*90,0,.12,.1,'sine');sVoice(k,false);if(!await W(520-i*90))return e.remove()}
 e.classList.add('lit');sWhoosh(true);if(!await W(420))return e.remove();b.innerHTML=o.art(k,1);b.className='evb b';e.classList.add('go');sEvo();[392,523,659].forEach(f=>tone(f,.5,.9,.06));if(!CALM&&!FAST)leaves(innerWidth/2,innerHeight*.36,26);
 $('.nm',e).textContent=d.n;$('.wk',e).innerHTML=`<small>わかったこと</small>${R(d.w)}`;$('#evok',e).disabled=false;$('#evok',e).focus({preventScroll:true});await W(500);if(ok())sVoice(k)}
/* ---- 図鑑の 1まい ---- */
function dexCard(o,k){const d=o.dex[k],p=o.steps[k],l=S[o.id].log[k]||{},e=document.createElement('div');e.className='evs dx';e.setAttribute('role','dialog');e.setAttribute('aria-label',d.n);e.innerHTML=`<div class="card dxc"><div class="dxp">${o.art(k,1)}</div><p class="nm">${d.n}</p><p class="wk"><small>わかったこと</small>${R(d.w)}</p><p class="dq">${p.q}</p><p class="kb2">${R(p.eq)}</p><div class="row"><button class="btn sub" id="dag">もう一度とく</button><button class="btn lt" id="dcl">とじる</button></div></div>`;document.body.append(e);sVoice(k);
 const cl=()=>{e.remove();removeEventListener('keydown',ky);const c=$(`[data-c="${k}"]`);if(c)c.focus({preventScroll:true})},ky=v=>{if(v.key==='Escape')cl()};addEventListener('keydown',ky);$('#dcl',e).onclick=cl;e.onclick=v=>{if(v.target===e)cl()};$('#dag',e).onclick=()=>{cl();o.play(k)};$('.dxp',e).onclick=()=>{sVoice(k);const a=$('.dxp',e);a.classList.remove('shk');void a.offsetWidth;a.classList.add('shk')};$('#dcl',e).focus({preventScroll:true})}
/* ---- みんなが くらす 地図。とばした問題の子は、まだ ねむっている ---- */
const dOn=(o,k)=>k<S[o.id].step&&!(S[o.id].log[k]||{}).skip;
function deepMap(o,just){const b=S[o.id],nxt=b.step<10;const zen=b.step>9&&o.P.every((_,k)=>dOn(o,k));b.dex=b.dex||{};
 app.innerHTML=`<i id="bgmk" data-t="${o.tune||'sato'}" hidden></i><div class="bar"><button class="pill" id="hm">はじめの がめん</button><div class="trail">${o.P.map((_,k)=>`<i class="${k<b.step?'on':''}"></i>`).join('')}</div><button class="pill" id="sn">${sndT()}</button></div><div class="sato">${o.P.map((p,k)=>{const on=dOn(o,k);return `<button class="ani ${on?'on':''} ${zen?'all':''}" data-c="${k}" style="--i:${k}" aria-label="${on?o.dex[k].n:'まだ まるまっている'}"><span>${o.art(k,on?1:0)}</span><b>${on?o.dex[k].n:'？'}</b></button>`}).join('')}</div><div class="say"><div class="g">${o.face()}</div><p id="say" aria-live="polite">${!nxt&&!zen?'まだ、ねむっている子がいるよ。さわると、その問題に行けるよ。':o.mapSay[!b.step?0:nxt?1:2]}</p></div><div class="row">${nxt?`<button class="btn" id="nx">${b.step?'次の問題':'はじめる'}</button>`:`<button class="btn" id="lb">${o.labName}</button><button class="btn lt" id="ad">おとなの かたへ</button>`}</div>`;
 $('#sn').onclick=e=>{e.target.textContent=sndN()};$('#hm').onclick=title;app.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{const k=+e.dataset.c;if(dOn(o,k))return dexCard(o,k);if(k<S[o.id].step)return o.play(k);tone(260,0,.12,.1,'sine');const s=e.firstChild;s.classList.remove('shk');void s.offsetWidth;s.classList.add('shk');say(k===S[o.id].step?'次の問題がわかると、この子がのびてくるよ。':'まだ、ねむっているみたい。')});
 if(nxt)$('#nx').onclick=()=>o.play(b.step);else{$('#lb').onclick=()=>{FT++;G=null;o.lab()};$('#ad').onclick=()=>uAdult(o)}scrollTo(0,0);if(just!==undefined&&!b.dex[just]){b.dex[just]=1;save();evoScene(o,just)}}
