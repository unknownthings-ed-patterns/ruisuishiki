/* ヒントで「○問目と くらべて」と言う 相手を、「まえは」の 札にも 出す。数は どちらも 1から（問題：くらべる 相手） */
const KURAQ={n:{5:3,6:4,7:2,8:3,10:1},mean:{8:5,9:1,10:6},haya:{9:6,10:7},tai:{4:2,7:2,9:7,10:7},kan:{10:7},tri:{4:2,5:3,6:4,9:6},ris:{4:1,6:4,7:5,10:5},wan:{9:5,10:3},kmo:{9:4,10:5},hit:{8:3,10:6},res:{4:1,6:3,7:3,9:7,10:4},sai:{4:2,5:1,6:2,7:2,8:2,10:7},tnk:{4:2,6:2,7:3,8:6,10:2},dak:{7:3,10:3}};
for(const id in KURAQ)for(const i in KURAQ[id]){const s=U[id]&&U[id].steps[i-1];if(s&&s.cmq==null)s.cmq=KURAQ[id][i]-1}
/* 場所が 足りずに 札が かくれた とき、ヒントの 見出しの 行に 相手の 名前を 出す（高さは ふえない。出し入れは style.css の ht2） */
function kuraS(){const e=$('.q .prev'),b=e&&e.querySelector('b');if(!b)return'';const c=b.cloneNode(true);c.querySelectorAll('rt,rp').forEach(x=>x.remove());const j=G.st.cmq!=null?G.st.cmq:G.i-1,p=G.u&&!G.cx&&G.u.P&&G.u.P[j],t=p&&p.show?String(p.show).replace(/<rt>.*?<\/rt>|<[^>]+>/g,'').replace(/[{}]/g,''):c.textContent;return`<span class="kurs">${G.st.cmq!=null?j+1+'問目':'まえは'}「${t}」</span>`}
