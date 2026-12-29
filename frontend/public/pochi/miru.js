'use strict';
/* あゆみ：先生・おうちの方が、この 端末で どう 考えたかを あとから 見る ところ。点数や 正答数は 出さない。外へも 送らない。
   とちゅうで やめた 問題も S[単元].go[番号]＝{f:はじめの一手,w:[まちがえた 答え],h:見た ヒント,at} に のこす。とけたら けして、前の 回の まちがいは log.pre に うつす */
const miAt=()=>Date.now();
/* 開いた とき・動かした とき・まちがえた とき・ヒントを 見た ときに よぶ */
function miN(){const g=G;if(!g||g.cx||!g.u||g.done||!(g.i>=0))return;const B=S[g.u.id];if(!B||!B.log)return;const l=B.log[g.i];if(l&&!l.skip)return;B.go=B.go||{};
 const nw=g.mb===undefined;if(nw)g.mb=B.go[g.i]||null;const p=g.mb||{w:[],h:0,f:null},o=B.go[g.i],n={f:p.f||g.log.first||null,w:[...p.w,...g.log.wrong].slice(-20),h:Math.max(p.h,g.log.hint||0)};
 if(!nw&&o&&o.f===n.f&&o.h===n.h&&o.w.length===n.w.length)return;n.at=miAt();B.go[g.i]=n;save()}
/* とけた とき（uWin が 記録を しまう 前に よぶ） */
function miW(g){const B=S[g.u.id];if(!B||g.cx)return;g.log.at=miAt();const p=B.go&&B.go[g.i];if(p){if(g.mb&&g.mb.w.length)g.log.pre=g.mb.w;delete B.go[g.i]}}
const miD=t=>{if(!t)return'';const d=new Date(t);return`${d.getMonth()+1}月${d.getDate()}日`};
/* 答えは 子どもが 打った 字なので、そのまま HTML に 入れない */
const miE=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const miRow=(id,i)=>{const B=S[id],l=B.log&&B.log[i],p=B.go&&B.go[i];if(!l&&!p)return null;const ok=l&&!l.skip,x=ok?{f:l.first,w:[...(l.pre||[]),...(l.wrong||[])],h:l.hint||0,at:l.at}:p&&(p.w.length||p.h||p.f||!l)?p:{f:l.first,w:l.wrong||[],h:l.hint||0,at:l.at};
 return{...x,st:ok?'とけた':l?'とばした':x.f||x.w.length||x.h?'とちゅう':'開いただけ',ok}};
const miUn=()=>Object.keys(U).map(id=>{const B=S[id];if(!B)return null;const R0=U[id].steps.map((_,i)=>miRow(id,i)),n=R0.filter(Boolean);return n.length?{id,R0,at:Math.max(0,...n.map(r=>r.at||0))}:null}).filter(Boolean).sort((a,b)=>b.at-a.at);
function miMap(back){iguTop();const L=miUn();
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>この端末の あゆみ</b></div></div><div class="card ira"><p>どう考えたかを、あとから見るための記録です。新しい順に並びます。</p><p><small>この端末だけに残り、どこにも送られません。「1日 3もん」と、10問のあとの遊びは入りません。</small></p></div>${L.length?L.map((u,k)=>{const o=U[u.id];return`<details class="card mi" ${k?'':'open'}><summary><span class="mif">${o.face()}</span><b>${WORLDS[iguW(u.id)][1]}</b><small>${miD(u.at)}</small></summary><div class="miw"><table><tr><th>問題</th><th>ようす</th><th>はじめの一手</th><th>まちがえた答え</th><th>ヒント</th></tr>${u.R0.map((r,i)=>r?`<tr class="${r.ok?'':'mis'}"><td><b>${i+1}</b>　${R(o.steps[i].show)}</td><td>${r.st}</td><td>${r.f?R(r.f):r.ok||r.w.length?'動かさずに答えた':'―'}</td><td>${r.w.length?r.w.map(miE).join(' → '):'―'}</td><td>${r.h?`${r.h}まで`:'―'}</td></tr>`:'').join('')}</table></div>${o.adult?`<p class="mia"><b>見どころ</b>　${o.adult[1]}</p>`:''}</details>`}).join(''):'<p class="card ira">まだ記録がありません。子どもが問題を開くと、ここに残ります。</p>'}`;
 $('#hm').onclick=()=>back();scrollTo(0,0)}
/* きょうの あゆみ：1つの 単元の、きょうの 分だけを 1画面に。子どもが 写真（スクリーンショット）に とって 先生に わたす。見どころ（先生むけ）は 出さない */
const miDay=t=>new Date(t||0).toDateString(),miAn=s=>{if(s.at)return s.at;const t=String(s.ans).replace('-','−');return t.length>7?'とけた':t+(s.pc?'%':'')};
function miOne(id,back){iguTop();document.querySelectorAll('.ast').forEach(e=>e.remove());const o=U[id],lo=ygOf(o)<3,L=o.steps.map((s,i)=>[s,i,S[id]?miRow(id,i):null]).filter(([,,r])=>r&&r.at&&miDay(r.at)===miDay(miAt()));ygSet(o);
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>${lo?'きょうの あゆみ':'今日の あゆみ'}</b></div></div><div class="card mi mi1"><div class="mih"><span class="mif">${o.face()}</span><b>${WORLDS[iguW(id)][1]}</b><small>${miD(miAt())}</small></div>${L.length?`<div class="miw"><table><tr><th>${lo?'もんだい':'問題'}</th><th>はじめの一手</th><th>${lo?'こたえ':'ためした答え'}</th><th>ヒント</th></tr>${L.map(([s,i,r])=>`<tr><td><b>${i+1}</b>　${R(s.show)}</td><td>${r.f?R(r.f):r.ok||r.w.length?lo?'あたまの 中で':'頭の中で':'―'}</td><td>${[...r.w.map(miE),r.ok?`<b>${miAn(s)}</b>`:r.st==='とばした'?'（とばした）':'（とちゅう）'].join(' → ')}</td><td>${r.h?`${r.h}まで`:'―'}</td></tr>`).join('')}</table></div>`:`<p>${lo?'きょうは、まだ 何も ないよ。':'今日は、まだ何もないよ。'}</p>`}</div><p class="mip">${lo?'まちがいも、考えた しるし。この 画面を、先生に 見せよう。':'まちがいも、考えたしるし。この画面を写真にとって、先生にわたそう。'}</p>`;
 $('#hm').onclick=()=>back();scrollTo(0,0)}
