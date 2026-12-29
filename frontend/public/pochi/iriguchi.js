'use strict';
/* 入り口：はじめて 来た 子には 学年だけを 聞き、3つの 中から えらんで すぐ 始める。
   ?u=単元の id で、その 単元を じかに ひらく（くりあがりの id「+」は URL で plus と 書く）。
   先生・おうちの方の ページは、単元ごとの リンクと QRコードを 出す。どこにも 送信しない */
const IGUU='https://unknownthings-ed-patterns.github.io/ruisuishiki/pochi/';
/* 学年ごとの さいしょの 3つ：開いて すぐ 指で 動かせる 単元。並びは HGR と 同じ */
const IGUF=[['ttm','kin','but'],['hiro','wak','r'],['men','kaku','cam'],['dak','n','mean'],['maru','iro','sym'],['z','eq','mee']];
const iguW=id=>WORLDS.findIndex(w=>w[0]===U[id].name),iguId=i=>Object.keys(U).find(k=>U[k].name===WORLDS[i][0]);
const iguGo=id=>{const i=iguW(id);if(S.hj===undefined&&S.hg===undefined)S.hj=HGR.findIndex(g=>g[1].test(WORLDS[i][1]));S.lt=i;save();U[id].start()};
const iguNew=()=>S.hj===undefined&&S.hg===undefined&&!S.d&&!WORLDS.some(w=>w[3]());
const iguTop=()=>{ygSet();document.body.classList.remove('tani');FT++;G=null;sky(3)};
/* 1まい目：なんねんせい？ */
function iguFirst(){iguTop();
 app.innerHTML=`<div class="center home ir"><h1>ぽちの もり</h1><p class="irq">なんねんせい？</p><div class="irg">${IGUF.map((L,k)=>`<button class="card" data-k="${k}"><span class="evo">${iguPic(L[0])}</span><b>${HGR[k][0]}</b></button>`).join('')}</div><div class="irs"><button class="pill" id="al">ぜんぶ 見る</button><button class="pill" id="ow">先生・おうちの方へ</button></div></div>`;
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{tone(520);iguPick(+b.dataset.k)});$('#al').onclick=()=>{S.hj=6;save();title()};$('#ow').onclick=()=>iguAdult(0,iguFirst);scrollTo(0,0)}
const iguPic=id=>{const w=WORLDS[iguW(id)];return(w[6]||w[5])()};
/* 2まい目：3つの 中から 1つ。えらぶと、すぐ 1問目 */
function iguPick(k){iguTop();
 app.innerHTML=`<div class="center home ir"><p class="irq">どれで あそぶ？</p><div class="irg ir3">${IGUF[k].map(id=>{const i=iguW(id),w=WORLDS[i];return`<button class="card" data-u="${id}"><span class="evo">${iguPic(id)}</span><b>${wName(i,k===0||k===5)}</b><small>${w[2]}</small></button>`}).join('')}</div><div class="irs"><button class="pill" id="bk">もどる</button><button class="pill" id="al">ほかの ばしょも 見る</button></div></div>`;
 app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const id=b.dataset.u;tone(660);S.hj=k;iguGo(id);U[id].play(0)});$('#bk').onclick=iguFirst;$('#al').onclick=()=>{S.hj=k;save();title()};scrollTo(0,0)}
/* 先生・おうちの方の ページ */
/* id が なければ はじめの 画面。q＝音なしで 始める */
const iguUrl=(id,q,n)=>IGUU+[id?'u='+(id==='+'?'plus':id):'',q?'oto=0':'',id&&n?'made='+n:''].filter(Boolean).join('&').replace(/^(?=.)/,'?');
let iguQ=true;
function iguAdult(k,back=title){iguTop();
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>先生・おうちの方へ</b></div></div><div class="card ira"><p>単元を選ぶと、リンクとQRコードが出ます。子どもが開くと、その単元から始まります。</p><p><small>名前の入力はなく、記録はどこにも送られません。記録は、使った端末のブラウザーの中だけに残ります。</small></p></div><div class="irx"><button class="btn sub" id="itp">はじめの画面のQRコード</button><button class="btn sub" id="imi">この端末の あゆみを見る</button></div><div class="seg irh" role="group" aria-label="学年">${HGR.slice(0,6).map((g,i)=>`<button aria-pressed="${i===k}" data-g="${i}">${g[0]}</button>`).join('')}</div><div class="irl">${WO.filter(i=>HGR[k][1].test(WORLDS[i][1])).map(i=>`<button class="card" data-u="${iguId(i)}"><span>${U[iguId(i)].face()}</span><b>${wName(i,k===0||k===5)}</b></button>`).join('')}</div>`;
 $('#hm').onclick=()=>back();$('#itp').onclick=e=>iguCard('',e.currentTarget);$('#imi').onclick=()=>miMap(()=>iguAdult(k,back));app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{iguAdult(+b.dataset.g,back);$(`[data-g="${b.dataset.g}"]`).focus({preventScroll:true})});app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>iguCard(b.dataset.u,b));scrollTo(0,0)}
function iguCard(id,from){const w=id?WORLDS[iguW(id)]:['学年を選ぶところから始まります','はじめの画面'];let url=iguUrl(id,iguQ);const e=document.createElement('div');e.className='evs dx';e.setAttribute('role','dialog');e.setAttribute('aria-label',w[1]);
 e.innerHTML=`<div class="card dxc irc"><b>${w[1]}</b><small>${w[0]}</small><div id="iqr">${qrSvg(url)}</div><p class="iru">${url}</p><label class="irt"><input type="checkbox" id="iot" ${iguQ?'checked':''}>音なしで始める（「よむ」の声は出ます）</label>${id?`<label class="irt">どこまで <select id="imd" class="irs2"><option value="0">10問とも</option>${[1,2,3,4,5,6,7,8,9].map(n=>`<option value="${n}">${n}問目まで</option>`).join('')}</select></label>`:''}<div class="row"><button class="btn sub" id="icp">リンクをコピー</button><button class="btn sub" id="igo">ひらく</button><button class="btn lt" id="icl">とじる</button></div></div>`;document.body.append(e);
 const cl=()=>{e.remove();removeEventListener('keydown',ky);if(from&&from.isConnected)from.focus({preventScroll:true})},ky=v=>{if(v.key==='Escape')cl()};addEventListener('keydown',ky);e.onclick=v=>{if(v.target===e)cl()};
 $('#icl',e).onclick=cl;const up=()=>{iguQ=$('#iot',e).checked;url=iguUrl(id,iguQ,$('#imd',e)?+$('#imd',e).value:0);$('#iqr',e).innerHTML=qrSvg(url);$('.iru',e).textContent=url;$('#icp',e).textContent='リンクをコピー'};$('#iot',e).onchange=up;if($('#imd',e))$('#imd',e).onchange=up;$('#igo',e).onclick=()=>{const n=$('#imd',e)?+$('#imd',e).value:0;cl();if(id)iguM=n?{id,n}:null;if(iguQ){S.snd=false;save()}id?iguGo(id):iguFirst()};$('#icp',e).onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(url)}catch(x){ok=false;const r=document.createRange();r.selectNodeContents($('.iru',e));const s=getSelection();s.removeAllRanges();s.addRange(r)}$('#icp',e).textContent=ok?'コピーしました':'上の文字をコピーしてください'};$('#icl',e).focus({preventScroll:true})}
/* QRコード（型番5・誤り訂正M・8ビット、84バイトまで）。外の 部品は 使わない */
function qrMat(txt){const N=37,by=[...new TextEncoder().encode(txt)];if(by.length>84)throw Error('QR: 長すぎる');
 const X=[],Lg=[];for(let i=0,v=1;i<255;i++){X[i]=v;Lg[v]=i;v<<=1;if(v>255)v^=285}const mul=(a,b)=>a&&b?X[(Lg[a]+Lg[b])%255]:0;
 let bs='0100'+by.length.toString(2).padStart(8,'0')+by.map(b=>b.toString(2).padStart(8,'0')).join('')+'0000';bs=bs.slice(0,688);while(bs.length%8)bs+='0';const D=bs.match(/.{8}/g).map(b=>parseInt(b,2));for(let p=236;D.length<86;p=p===236?17:236)D.push(p);
 let g=[1];for(let i=0;i<24;i++){const n=Array(g.length+1).fill(0);g.forEach((c,j)=>{n[j]^=c;n[j+1]^=mul(c,X[i])});g=n}
 const rs=d=>{const r=[...d,...Array(24).fill(0)];for(let i=0;i<d.length;i++){const c=r[i];if(c)g.forEach((a,j)=>r[i+j]^=mul(a,c))}return r.slice(d.length)},A=D.slice(0,43),B=D.slice(43),ea=rs(A),eb=rs(B),W=[];A.forEach((v,i)=>W.push(v,B[i]));ea.forEach((v,i)=>W.push(v,eb[i]));
 const M=Array.from({length:N},()=>Array(N).fill(0)),F=Array.from({length:N},()=>Array(N).fill(0)),set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N){M[y][x]=v?1:0;F[y][x]=1}};
 for(let i=0;i<N;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const[cx,cy]of[[3,3],[N-4,3],[3,N-4]])for(let y=-4;y<5;y++)for(let x=-4;x<5;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,d!==2&&d!==4)}
 for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)set(30+x,30+y,Math.max(Math.abs(x),Math.abs(y))!==1);
 const fmt=(m,k)=>{let r=k;for(let i=0;i<10;i++)r=r<<1^(r>>9)*0x537;const b=(k<<10|r)^0x5412,q=(x,y,i)=>{m[y][x]=b>>i&1;F[y][x]=1};for(let i=0;i<6;i++)q(8,i,i);q(8,7,6);q(8,8,7);q(7,8,8);for(let i=9;i<15;i++)q(14-i,8,i);for(let i=0;i<8;i++)q(N-1-i,8,i);for(let i=8;i<15;i++)q(8,N-15+i,i);m[N-8][8]=1;F[N-8][8]=1};fmt(M,0);
 let n=0;for(let r=N-1;r>0;r-=2){if(r===6)r=5;for(let v=0;v<N;v++)for(let j=0;j<2;j++){const x=r-j,y=(r+1&2)===0?N-1-v:v;if(!F[y][x]){M[y][x]=n<1072?W[n>>3]>>7-(n&7)&1:0;n++}}}
 const K=[(x,y)=>(x+y)%2,(x,y)=>y%2,x=>x%3,(x,y)=>(x+y)%3,(x,y)=>((x/3|0)+(y/2|0))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
 const pen=m=>{let s=0,d=0;const L=[...m,...m[0].map((_,x)=>m.map(r=>r[x]))].map(r=>r.join(''));L.forEach(r=>{(r.match(/0{5,}|1{5,}/g)||[]).forEach(v=>s+=v.length-2);for(let i=0;i<N-10;i++)if(/^(00001011101|10111010000)/.test(r.slice(i,i+11)))s+=40});for(let y=0;y<N;y++)for(let x=0;x<N;x++){d+=m[y][x];if(x&&y&&m[y][x]===m[y-1][x]&&m[y][x]===m[y][x-1]&&m[y][x]===m[y-1][x-1])s+=3}return s+Math.floor(Math.abs(d/N/N-.5)*20)*10};
 return K.map((f,k)=>{const m=M.map((r,y)=>r.map((v,x)=>F[y][x]?v:v^(f(x,y)===0?1:0)));fmt(m,k);return m}).sort((a,b)=>pen(a)-pen(b))[0]}
const qrSvg=t=>{const m=qrMat(t);let p='';m.forEach((r,y)=>r.forEach((v,x)=>{if(v)p+=`M${x+4} ${y+4}h1v1h-1z`}));return`<svg class="qr" viewBox="0 0 45 45" role="img" aria-label="QRコード" shape-rendering="crispEdges"><path d="M0 0H45V45H0Z" fill="#fff"/><path d="${p}" fill="#000"/></svg>`};
/* ひらく とき：リンクの 単元 → はじめての 子 → いつもの 画面 */
function iguBoot(){const Q=new URLSearchParams(location.search),q=Q.get('u');if(Q.get('oto')==='0'){S.snd=false;save()}const id=q==='plus'?'+':q;const md=+Q.get('made');if(id&&Object.hasOwn(U,id)&&iguW(id)>=0){if(Number.isInteger(md)&&md>0&&md<10)iguM={id,n:md};iguGo(id)}else if(iguNew())iguFirst();else title()}
/* 「きょうは ここまで」：?u=tak&made=3 で 開いた ときだけ、その 単元は 3問目で 止まる。つぎの 問題の かわりに 問いかけを 出す。リンクに ない ときは 何も 変わらない */
let iguM=null;
const IGUQ={tak:{2:'200円の半額と、100円の半額。同じ0.5なのに、どうして代金がちがうのかな？',3:'200円の半額と、100円の半額。同じ0.5なのに、どうして代金がちがうのかな？',4:'9÷20と、20÷9。どちらでわるかは、どうやって決めたかな？',5:'8回多く入ったのは、Aさん。それでも「Bさんのほうが、よく入った」と言えるのは、どうして？',6:'68人を、85%と表した。100%は、何人のこと？',7:'割合が100%をこえるのは、どんなとき？ ほかの例も見つけよう。',8:'3割引きのとき、0.3ではなく0.7をかけてもいいのは、どうして？',9:'960円の20%をたしても、もとのねだんにもどらないのは、どうして？'}};
const iguStop=(id,k)=>!!iguM&&iguM.id===id&&k>=iguM.n;
/* 単元の 地図を 描いた あとに よぶ */
function iguEnd(o){const b=S[o.id],nx=$('#nx');if(!b||b.step>9||!nx||!iguStop(o.id,b.step))return;const lo=ygOf(o)<3,q=(IGUQ[o.id]||{})[iguM.n]||(lo?'きょう わかった ことを、となりの 人に はなして みよう。':'今日わかったことを、となりの人に話してみよう。');
 $('#say').innerHTML=`<b>${lo?'きょうは、ここまで。':'今日は、ここまで。'}</b>${yg(q)}`;nx.textContent=lo?'きょうの あゆみを 見る':'今日の あゆみを見る';nx.onclick=()=>miOne(o.id,()=>o.map())}
