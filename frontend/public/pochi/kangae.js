'use strict';
/* 考え方の ずかん：つながりの 棚（TNF）の 考え方を、1つずつ 大きな 図で 見る。
   1つの つまみで、場面の ちがう 3つの 図が いっしょに 動く。＝同じ 考え方が、べつの 場面にも ある ことが 見える */
const KGC=['#f7937f','#8cc5ee','#9fd08c','#ffd24a','#c7a5e8'],kgS=`stroke="${INK}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"`,
 kgR=(x,y,w,h,c,r=3,o='')=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" rx="${r}" fill="${c}" ${kgS} ${o}/>`,
 kgO=(x,y,r,c,o='')=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" ${kgS} ${o}/>`,
 kgP=(d,c='none',o='')=>`<path d="${d}" fill="${c}" ${kgS} ${o}/>`,
 kgT=(x,y,v,z=22,c=INK,a='middle')=>kanT(x,y,v,z,c,a),
 kgA=(cx,cy,r,a,b)=>{const p=t=>[cx+r*Math.cos(t*Math.PI/180),cy-r*Math.sin(t*Math.PI/180)],[x,y]=p(a),[X,Y]=p(b);return `M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${X.toFixed(1)} ${Y.toFixed(1)}Z`},
 kgN=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
/* 1つ＝{n:つまみの さいご, s:はじめ, q:さそう 文, f(v)→[図,ひとこと]×3, w:身の回りで さがす 文} */
const KG=[
{n:24,s:7,q:'数を ふやして みよう。10に なると、どう なる？',w:'10こ入り、10まいで 1たば。身の回りの「10で 1つ」を さがそう。',f(v){const t=Math.floor(v/10),r=v%10;return[
 [kgN(3,g=>{const m=Math.min(10,Math.max(0,v-g*10)),x=14+g*96;return(m===10?kgR(x-8,8,84,154,'#fff0b8',12):'')+kgN(m,i=>kgO(x+16+(i%2)*36,26+Math.floor(i/2)*29.5,11,m===10?KGC[3]:KGC[0]))}),`${v}こは、10が ${t}つと ${r}こ`],
 [kgR(18,46,v*11,34,KGC[0],2)+kgN(t,g=>kgR(18+g*110,46,110,34,KGC[3],2))+kgP('M18 96H282')+kgN(25,i=>kgP(`M${18+i*11} 96v${i%10?10:24}`))+kgN(3,g=>kgT(18+g*110+(g?0:4),146,g?g+'cm':'0',22)),`${v}mmは、${t}cm ${r}mm`],
 [kgN(3,g=>{const m=Math.min(10,Math.max(0,v-g*10)),x=10+g*97;return kgR(x,40,86,86,'#fffdf6',2)+kgN(m,i=>kgR(x+i*8.6,40,8.6,86,m===10?KGC[3]:KGC[1],0,'style="stroke-width:1.200"'))+(m===10?kgT(x+43,92,'1',30):'')}),`0.1が ${v}こで、${v/10}`]]}},
{n:5,s:2,q:'全部は いつも 12。1つ分の 大きさを かえて みよう。',w:'cmや Lだけで なく、0.1も、5分の1も、10の たばも、「1つ分」に 決めれば <ruby>単位<rt>たんい</rt></ruby>。おかしを 分ける とき、長さを はかる とき、「何を 1つ分に した？」と 聞いて みよう。',f(v){const s=[1,2,3,4,6,12][v],k=12/s,w=s===4?4:s===12?12:6,p=s===12?24:44,h=12/w,y0=85-(h-1)*25,x0=150-(w-1)*p/2,z=Math.min(24,150/s);return[
 [kgN(k,g=>{const c=g*s%w,r=Math.floor(g*s/w);return kgR(x0+c*p-p*.42,y0+r*50-20,(s-1)*p+p*.84,40,'#fff0b8',14)})+kgN(12,i=>kgO(x0+(i%w)*p,y0+Math.floor(i/w)*50,s===12?9:12,KGC[Math.floor(i/s)%2])),`${s}こずつで、${k}つ分`],
 [kgN(k,g=>kgR(18+g*s*22,56,s*22,40,KGC[g%2],2))+kgP('M18 112H282')+kgN(13,i=>kgP(`M${18+i*22} 112v10`))+kgT(22,148,'0',20)+kgT(272,148,'12cm',20),`${s}cmが、${k}つ分`],
 [kgN(k,g=>kgN(s,i=>kgR(150-k*z/2+g*z,85-s*z/2+i*z,z,z,KGC[g%2],0))),`たてに ${s}まい。それが ${k}れつ分`]]}},
{n:20,s:0,q:'動かして みよう。かわる ものと、かわらない ものは？',w:'ねん土、水、おり紙。形を かえても 同じ ものは、なんだろう？',f(v){const t=v/20,W=58+122*t,H=7800/W,d=150*t;return[
 [`<rect x="75" y="35" width="150" height="100" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 6" opacity=".45"/>`+kgP('M75 35H225L165 135H75Z',KGC[2])+kgP(`M${75-0+d} 35L${15+d} 135H${75+d}Z`,KGC[0]),t<1?'切って、動かして…':'へいこう四辺形が 長方形に。広さは 同じ'],
 [kgN(12,i=>kgO(150+(i%6-2.5)*(26+22*t),85+(Math.floor(i/6)-.5)*(28+52*t),11,KGC[3])),t<.5?'つめて ならべても 12こ':'広げて ならべても 12こ'],
 [kgR(150-W/2,152-H,W,H,KGC[1],2)+kgP(`M${150-W/2} ${140-H}V152H${150+W/2}V${140-H}`,'none','style="stroke-width:4"'),t<.5?'細い 入れ物だと、高く なる':'太い 入れ物だと、低く なる。水は 同じ']]}},
{n:6,s:1,q:'1つずつ 進めて みよう。どれだけ ふえた？',w:'かいだん、時計、毎日の 貯金。「1つ進むと いくつ」が いつも 同じ ものを さがそう。',f(v){return[
 [kgP('M20 158H280')+kgN(v,i=>kgN(3*(i+1),j=>kgR(30+i*41,150-j*8,34,8,j>=3*i?KGC[0]:KGC[3],1,'style="stroke-width:1.500"'))),`1だんで 3こずつ。今は ${3*v}こ`],
 [kgO(150,85,74,'#fffdf6')+(v?kgP(kgA(150,85,70,90,90-30*v),KGC[3]):'')+kgN(12,i=>{const a=i*Math.PI/6;return kgP(`M${(150+66*Math.sin(a)).toFixed(1)} ${(85-66*Math.cos(a)).toFixed(1)}L${(150+73*Math.sin(a)).toFixed(1)} ${(85-73*Math.cos(a)).toFixed(1)}`)})+kgP(`M150 85L${(150+62*Math.sin(v*Math.PI/6)).toFixed(1)} ${(85-62*Math.cos(v*Math.PI/6)).toFixed(1)}`,'none','style="stroke-width:6"'),`5分で 30°ずつ。今は ${30*v}°`],
 [kgP('M50 160V8M40 150H285')+(v?kgP(`M50 140${kgN(v,i=>`h36v-20`)}`,'none',`style="stroke:${KGC[0]};stroke-width:4"`):'')+kgP(`M50 140L${50+36*v} ${140-20*v}`,'none','style="stroke:#2f7d8c;stroke-width:4"')+kgN(v+1,i=>kgO(50+36*i,140-20*i,6,KGC[3])),`xが 1ふえると、yは 2ふえる。今は ${2*v+1}`]]}},
{n:3,s:0,q:'何倍かに して みよう。同じ ままの ものは？',w:'ジュースの こさ、地図、写真の 拡大。両方を 同じ数倍して いる ものを さがそう。',f(v){const k=v+1;return[
 [kgR(16,34,67,36,KGC[1],2)+kgT(49,60,'2',24)+kgN(k,i=>kgR(16+i*67,98,67,36,KGC[0],2))+kgT(16+k*33.5,124,2*k,24),k>1?`2の ${k}ばいで、${2*k}`:'もとの 大きさは 2'],
 [kgN(k,i=>{const y=85+(i-(k-1)/2)*39;return kgO(100,y,15,'#3f7fd0')+kgP(`M125 ${y}h12`)+kgO(162,y,15,'#fffdf6')+kgO(198,y,15,'#fffdf6')}),`青${k}と 白${2*k}。${k>1?`両方 ${k}ばいで、`:''}こさは 同じ`],
 [kgP(`M30 156h${60*k}v${-36*k}Z`,KGC[2])+(k>1?kgP('M30 156h60v-36Z',KGC[3]):''),k>1?`どの 辺も ${k}ばい。角は 同じ`:'もとの 三角形']]}},
{n:4,s:0,q:'進めて みよう。帰りは、どんな 順番？',w:'くつ下と くつ、行きの 道と 帰りの 道。あとから した ことを、先に もどして いる ものは？',f(v){const p=[0,1,2,1,0][v],X=[42,150,258],B=['3','6','11'],Q=['さいしょは 3','3を 2ばいして 6','6に 5をたして 11','11から 5をひいて 6','6を 2でわって 3。もどった！'],
  G=[[0,0],[4,0],[4,2],[4,0],[0,0]],g=i=>[62+G[i][0]*44,132-G[i][1]*44],q=g(v),hs=(on,x,X2,y,c)=>`<path d="M${x} ${y}H${X2}m${X2>x?-9:9} -7l${X2>x?9:-9} 7l${X2>x?-9:9} 7" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="${on?1:.18}"/>`;return[
 [X.map((x,i)=>i<=Math.min(2,v)?kgR(x-28,58,56,54,i===p?KGC[3]:'#fffdf6',10)+kgT(x,95,B[i],28):kgR(x-28,58,56,54,'#fffdf6',10,'opacity=".4"')).join('')+hs(v>0,72,120,68,'#2f7d8c')+hs(v>1,180,228,68,'#2f7d8c')+hs(v>2,228,180,102,'#e4572e')+hs(v>3,120,72,102,'#e4572e')+(v>0?kgT(96,48,'×2',22,'#2f7d8c'):'')+(v>1?kgT(204,48,'＋5',22,'#2f7d8c'):'')+(v>2?kgT(204,140,'−5',22,'#b83a16'):'')+(v>3?kgT(96,140,'÷2',22,'#b83a16'):''),Q[v]],
 [kgN(5,i=>kgN(3,j=>`<circle cx="${62+i*44}" cy="${132-j*44}" r="3" fill="${INK}" opacity=".4"/>`))+kgP('M20 136V112L36 96L52 112V136Z',KGC[1])+(v?kgP(`M62 132H${v?238:62}${v>1?'V44':''}`,'none','style="stroke:#2f7d8c;stroke-width:5"'):'')+(v>2?`<path d="M226 44V120${v>3?'H62':''}" fill="none" stroke="#e4572e" stroke-width="5" stroke-dasharray="9 7" stroke-linecap="round"/>`:'')+kgO(q[0],q[1],12,KGC[3]),['家を 出発','右へ 4','上へ 2','帰りは、まず 下へ 2','つぎに 左へ 4。家に ついた'][v]],
 [kgP('M60 154H240')+(v>0&&v<4?kgR(100,92,100,60,KGC[1],5)+kgT(150,130,'本',26):'')+(v===2?kgR(118,38,64,52,KGC[0],8)+kgT(150,73,'はこ',22):''),['つくえの 上に…','先に、本を おく','その 上に、はこを のせる','あとに のせた はこを、先に とる','つぎに、本を とる'][v]]]}},
{n:10,s:0,q:'いらない 分を 取って みよう。のこるのは？',w:'おつり、のこりの 日数、かげ絵。見たい ものの「まわり」から 考えて みよう。',f(v){const t=v/10,o=`opacity="${(1-t*.72).toFixed(2)}"`,a=26*Math.PI/180;return[
 [kgP('M8 20H140V86H228V152H8Z',KGC[2])+kgR(140+58*t,20-8*t,88,66,KGC[0],0,o),t<1?'大きな 長方形から、角を 取ると…':'60−12＝48。のこりの 広さは 48'],
 [kgN(15,i=>{const m=i%5>2;return kgO(40+(i%5)*40+(m?56*t:0),42+Math.floor(i/5)*42,14,m?KGC[0]:KGC[3],m?o:'')}),t<1?'15こから、6こを 取ると…':'15−6＝9。のこりは 9こ'],
 [kgP('M20 140H280')+kgP(kgA(150,140,110,0,50),KGC[3])+`<g transform="translate(${-26*t} ${-14*t})">${kgP(kgA(150,140,110,50,180),KGC[0],o)}</g>`,t<1?'まっすぐは 180°。130°を 取ると…':'180−130＝50。のこりは 50°']]}},
{n:5,s:2,q:'まん中から はなして みよう。右と 左は？',w:'ちょうちょの 羽、シーソー、顔。まん中は どこかな？',f(v){const u=24,x=v*u;return[
 [kgP('M20 100H280')+kgN(11,i=>kgP(`M${30+i*24} 93v14`))+kgT(150,136,'0',24)+(v?kgP(`M150 88Q${150+x/2} ${70-x*.3} ${150+x} 88`,'none',`style="stroke:#e4572e;stroke-width:4"`)+kgP(`M150 88Q${150-x/2} ${70-x*.3} ${150-x} 88`,'none',`style="stroke:#2f7d8c;stroke-width:4"`)+kgT(150+x+(v<2?9:0),136,'＋'+v,v<2?18:22)+kgT(150-x-(v<2?9:0),136,'−'+v,v<2?18:22):'')+kgO(150+x,100,8,KGC[0])+kgO(150-x,100,8,KGC[1]),v?`0から 右へ ${v}、左へ ${v}`:'まん中は 0'],
 [(v?kgP(`M150 20L${150+x} 60L${150+x*.5} 95L${150+x*.8} 145L150 125Z`,KGC[0])+kgP(`M150 20L${150-x} 60L${150-x*.5} 95L${150-x*.8} 145L150 125Z`,KGC[1]):'')+kgP('M150 8V162','none','stroke-dasharray="8 7"'),v?'おり目から、右も 左も 同じ 長さ':'まん中は おり目'],
 [(v?kgO(150,85,v*15,'#fff0b8')+kgP(`M150 85h${v*15}`,'none','style="stroke:#e4572e;stroke-width:5"')+kgP(`M150 85h${-v*15}`,'none','style="stroke:#2f7d8c;stroke-width:5"'):'')+kgO(150,85,5,INK),v?`中心から どちらへも ${v}。はしから はしは ${2*v}`:'まん中は 中心']]}},
{n:20,s:6,q:'少しずつ 動かそう。かわるのは、どこ？',w:'身長で きまる 乗り物、開店の 時こく。「ここから かわる」と いう 所を さがそう。',f(v){const n=100+5*v,X=30+v*12,b=Math.ceil(v/6),a=30+6*v,up=n>=150;return[
 [kgR(30,84,120,12,KGC[1],0)+kgR(150,84,120,12,KGC[0],0)+kgT(34,132,'100',22)+kgT(150,132,'150',22)+kgT(264,132,'200',22)+kgO(X,90,10,KGC[3])+kgT(X,62,n,24)+`<circle cx="${up?270:30}" cy="90" r="17" fill="none" stroke="#e4572e" stroke-width="5"/>`,`${n}は、約${up?200:100}`],
 [kgN(4,g=>{const x=g%2?156:14,y=g>1?94:20,on=g<b;return kgP(`M${x} ${y+8}h130l-14 48h-102Z`,on?KGC[1]:'#fffdf6',on?'':'opacity=".35"')+kgN(6,i=>g*6+i<v?kgO(x+23+i*17,y+18,8,KGC[3]):'')}),v?`6人のり。${v}人なら ${b}そう`:'だれも いないと 0そう'],
 [kgP(kgA(150,146,60,0,a),a<90?KGC[2]:a>90?KGC[0]:KGC[3])+kgP('M150 146V20','none','stroke-dasharray="7 7" opacity=".5"')+kgP(`M280 146H150L${(150+125*Math.cos(a*Math.PI/180)).toFixed(1)} ${(146-125*Math.sin(a*Math.PI/180)).toFixed(1)}`,'none','style="stroke-width:5"'),`${a}°は、${a<90?'直角より 小さい':a>90?'直角より 大きい':'ちょうど 直角'}`]]}},
{n:11,s:0,q:'分ける 数を かえて みよう。両方 ぴったりに なるのは、いくつの とき？',w:'mと cm、ねだんと こ数、分母の ちがう 分数。「何に そろえたら、くらべられる？」と 聞いて みよう。',f(v){const k=v+1,a=k%2===0,b=k%3===0,ab=a&&b,no=(x,y)=>kgP(`M${x-7} ${y-7}l14 14M${x+7} ${y-7}l-14 14`,'none','style="stroke:#d3261a;stroke-width:4"'),
  bar=(y,w,c,ok,s)=>kgR(32,y,240,38,'#fffdf6',2)+kgR(32,y,w,38,ok?KGC[3]:c,0)+kgN(k-1,i=>kgP(`M${32+(i+1)*240/k} ${y}v38`,'none','style="stroke-width:1.500"'))+kgT(15,y+27,s,24)+(ok?'':no(286,y+19)),
  hop=(d,y,c)=>kgP(`M26 ${y}`+kgN(Math.floor(k/d),()=>`q${d*10.25} -44 ${d*20.5} 0`),'none',`style="stroke:${c};stroke-width:4"`),
  shop=(y,d,c,ok,p,s)=>{const m=Math.floor(k/d);return kgT(15,y+21,s,20)+kgN(k,i=>kgR(32+i*20,y,17,26,i<m*d?c:'#fffdf6',2,i<m*d?'':'stroke-dasharray="3 4"'))+kgN(m,i=>kgP(`M${33+i*d*20} ${y+33}h${d*20-6}`,'none','style="stroke-width:4"'))+(ok?kgT(32,y+59,`${p*k/d}円`,20,INK,'start'):no(286,y+13))};return[
 [bar(30,120,KGC[1],a,'½')+bar(98,80,KGC[0],b,'⅓'),ab?`${k}こに 分けると、${k/2}つ分と ${k/3}つ分。たせる！`:k===1?'2分の1と 3分の1。このままでは たせない':`${k}こに 分けると、${a?'3分の1が':b?'2分の1が':'どちらも'} はんぱ`],
 [kgP('M20 85H284')+kgN(13,i=>kgP(`M${26+i*20.5} 80v10`))+hop(2,78,'#2f7d8c')+`<g transform="translate(0 170) scale(1 -1)">${hop(3,78,'#e4572e')}</g>`+kgO(26+k*20.5,85,8,ab?KGC[3]:'#fffdf6')+kgT(26+k*20.5,146,k,24),ab?`2ずつと 3ずつ。${k}で いっしょに なる！`:a?`${k}に とまるのは、2ずつだけ`:b?`${k}に とまるのは、3ずつだけ`:`${k}には、どちらも とまらない`],
 [shop(14,2,KGC[1],a,60,'ア')+shop(94,3,KGC[0],b,75,'イ'),ab?`${k}こに そろえると、イの ほうが 安い`:k===1?'2こ60円の アと、3こ75円の イ。安いのは？':`${k}こ ちょうどは、${a?'イでは':b?'アでは':'どちらでも'} 買えない`]]}},
{n:6,s:0,q:'1つずつ 進めて みよう。「これで ぜんぶ」と、どうして 言える？',w:'じゃんけんの 手の 組、服の 組み合わせ、おとし物を さがす 順番。「1つ決めて、のこりを 順に」で 調べて みよう。',f(v){const T=[['あ','い','う'],['あ','う','い'],['い','あ','う'],['い','う','あ'],['う','あ','い'],['う','い','あ']],Y=i=>21+i*25.5,P=[[70,30],[230,30],[70,140],[230,140]],N='ABCD',Q=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],ln=(a,b,on)=>kgP(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,'none',on?'':'opacity=".18"');return[
 [kgN(6,i=>kgN(7,j=>kgO(34+j*29+(j>i?22:0),Y(i),9.5,i<v?(j>i?'#fffdf6':KGC[0]):'#fffdf6',i<v?'':'opacity=".2"'))+(i<v?kgT(268,Y(i)+7,`${i+1}と${6-i}`,18):'')),v===6?'1から 6まで 見た。ぜんぶで 6とおり':v?`7この わけかた。赤が ${v}こなら、白は ${7-v}こ`:'7こを、赤と 白に わける。どちらも 1こは ある'],
 [kgN(3,g=>{const y=(Y(g*2)+Y(g*2+1))/2,on=v>g*2;return ln([36,85],[82,y],on)+kgN(2,h=>{const i=g*2+h,o=i<v,t=T[i];return ln([104,y],[152,Y(i)],o)+ln([174,Y(i)],[216,Y(i)],o)+(o?kgO(163,Y(i),11.5,KGC[1])+kgT(163,Y(i)+6,t[1],16)+kgO(228,Y(i),11.5,KGC[3])+kgT(228,Y(i)+6,t[2],16):'')})+`<g ${on?'':'opacity=".3"'}>${kgO(93,y,13,KGC[0])}${kgT(93,y+6,T[g*2][0],17)}</g>`})+kgO(28,85,7,'#fffdf6'),v===6?'1番目は 3人とも 調べた。ぜんぶで 6通り':v?`1番目が「${T[v-1][0]}」の とき、${(v-1)%2+1}つ目`:'3人の ならび方。まず、1番目を 決める'],
 [kgN(6,i=>i<v?kgP(`M${P[Q[i][0]].join(' ')}L${P[Q[i][1]].join(' ')}`,'none',`style="stroke:${['#e4572e','#2f7d8c','#7a52b5'][Q[i][0]]};stroke-width:5"`):'')+P.map((p,i)=>kgO(p[0],p[1],17,KGC[i])+kgT(p[0],p[1]+7,N[i],20)).join(''),v===6?'3＋2＋1。どの 2つの組も 1回ずつで 6試合':v?`${N[Q[v-1][0]]}と ${N[Q[v-1][1]]}。${v<4?'Aの 試合を 順に':v<6?'つぎは Bの、まだの 試合':''}`:'4チームの 試合。まず、Aの 試合から']]}}
];
/* 単位の なかま：棚の 番号と、短い 名前 */
const KGU3=[[0,'つくる'],[1,'きめる'],[9,'そろえる']];
const kgI=(j,c='')=>`<svg class="${c}" viewBox="-17 -16 34 32" aria-hidden="true"><g stroke="${INK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${TNF[j][2]}</g></svg>`,kgSn=()=>S.kg||(S.kg=[]);
function kgMap(){document.body.classList.remove('tani');FT++;G=null;sky(3);
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>考え方の ずかん</b></div><button class="pill" id="sn">${sndT()}</button></div><p class="tnw">ちがう 単元なのに、考え方は 同じ。${KG.length}この 考え方を、図で 動かして みよう。</p><div class="kgg">${TNO.map(j=>[TNF[j],j]).map(([f,j])=>`<button class="card ${kgSn().includes(j)?'on':''}" data-k="${j}">${kgI(j)}<b>${f[0]}</b><small>${f[1]}</small></button>`).join('')}</div>`;
 $('#hm').onclick=title;$('#sn').onclick=e=>{e.target.textContent=sndN()};app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{tone(440+b.dataset.k*40,0,.07);kgOpen(+b.dataset.k)});scrollTo(0,0)}
/* その 考え方が 出てくる 単元：といた 問題が あれば その 問題の 姿を 色つきで */
const kgU=j=>{const m=new Map();TNF[j][3].forEach(i=>{const l=TNL[i];[[l[0],l[1]],[l[2],l[3]]].forEach(([id,k])=>{const o=m.get(id);if(!o||!tnOk(id,o[0])&&tnOk(id,k))m.set(id,[k])})});return WO.map(i=>Object.keys(U).find(id=>U[id].name===WORLDS[i][0])).filter(id=>m.has(id)).map(id=>[id,m.get(id)[0]])};
function kgOpen(j,back=kgMap){FT++;G=null;sky(3);const K=KG[j],F=TNF[j],ft=FT;let v=K.s;if(!kgSn().includes(j)){kgSn().push(j);save()}
 app.innerHTML=`<div class="bar"><button class="pill" id="hm">もどる</button><div class="trail"><b>考え方の ずかん　${TNO.indexOf(j)+1}／${KG.length}</b></div><button class="pill" id="sn">${sndT()}</button></div>
 <div class="kgh">${kgI(j)}<div><h2>${F[0]}</h2><p>${K.q}</p></div></div><div class="kg3">${[0,1,2].map(i=>`<div class="card"><svg id="kf${i}" viewBox="0 0 300 170" role="img" aria-labelledby="kc${i}"></svg><p id="kc${i}"></p></div>`).join('')}</div>
 <div class="kgs"><input type="range" id="kr" min="0" max="${K.n}" step="1" value="${v}" aria-label="${tnPl(F)}の 図を 動かす"><button class="btn sub" id="kp">じどうで 動かす</button></div>
 <p class="tnw"><b>同じ ところ</b>　${F[1]}</p><p class="kgw">${K.w}</p>${KGU3.some(x=>x[0]===j)?`<div class="kgn"><b><ruby>単位<rt>たんい</rt></ruby>の なかま</b>${KGU3.map(([i,n])=>`<button class="pill" data-t="${i}" ${i===j?'aria-current="true"':''}>${n}</button>`).join('')}</div>`:''}<h3 class="kgt">この 考え方が 出てくる 単元</h3><div class="kgu">${kgU(j).map(([id,k])=>{const ok=tnOk(id,k),gr=(WORLDS.find(w=>w[0]===U[id].name)||['',''])[1];return `<button class="card" data-u="${id}" data-q="${ok?k:''}"><span>${U[id].art(k,ok?1:0)}</span><b>${U[id].name}</b><small>${gr}</small></button>`}).join('')}</div>
 <div class="row"><button class="btn lt" id="kb">まえの 考え方</button><button class="btn" id="kn">つぎの 考え方</button></div>`;
 const dr=()=>{K.f(v).forEach(([s,t],i)=>{$('#kf'+i).innerHTML=s;$('#kc'+i).textContent=t})},set=n=>{n=Math.max(0,Math.min(K.n,Math.round(n)));if(n===v)return;v=n;$('#kr').value=v;tone(380+v/K.n*380,0,.05);dr()};dr();
 let au=0;const stop=()=>{if(au){clearInterval(au);au=0;if($('#kp'))$('#kp').textContent='じどうで 動かす'}};
 $('#kr').oninput=e=>{stop();set(+e.target.value)};
 $('#kp').onclick=()=>{if(au)return stop();if(v===K.n)set(0);$('#kp').textContent='とめる';au=setInterval(()=>{if(FT!==ft||!$('#kr'))return clearInterval(au);set(v+1);if(v===K.n)stop()},Math.min(900,Math.max(90,4200/K.n)))};
 /* 図の 上を 横に なぞっても 動く */
 const p3=$('.kg3');let h=null;p3.onpointerdown=e=>{stop();h=[e.clientX,v];try{p3.setPointerCapture(e.pointerId)}catch{}};p3.onpointermove=e=>{if(h)set(h[1]+(e.clientX-h[0])/Math.max(9,Math.min(46,300/K.n)))};p3.onpointerup=p3.onpointercancel=()=>{h=null};
 const go=d=>{stop();kgOpen(TNO[(TNO.indexOf(j)+d+KG.length)%KG.length],back)};$('#kb').onclick=()=>go(-1);$('#kn').onclick=()=>go(1);app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{stop();kgOpen(+b.dataset.t,back)});$('#hm').onclick=()=>{stop();back()};$('#sn').onclick=e=>{e.target.textContent=sndN()};
 app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{stop();const u=U[b.dataset.u];b.dataset.q===''?u.start():u.play(+b.dataset.q)});scrollTo(0,0)}
