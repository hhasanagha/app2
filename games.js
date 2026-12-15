/* OYUNLAR — hamısı barmaqla (toxun / sürüşdür) */
const msg=t=>{$('#gt').innerHTML=t},tm0=()=>0;
function bst(g,s){let b={};try{b=JSON.parse(localStorage.fzBest||'{}')}catch(e){}let r=' · Rekord: '+Math.max(s,b[g]||0);if(s>(b[g]||0)){b[g]=s;try{localStorage.fzBest=JSON.stringify(b)}catch(e){}r=' 🏆 Yeni rekord!'}return r}
function initGames(){stop();$('#gm').hidden=false;$('#gz').hidden=true}
function play(g){stop();$('#gm').hidden=true;$('#gz').hidden=false;const c=$('#cv');c.hidden=['xo','mem'].includes(g);$('#ox').hidden=g!='xo';$('#mm').hidden=g!='mem';c.onpointerdown=c.onpointermove=c.onpointerup=null;$('#gt').onclick=null;({snake,xo,tet,bal,ctch,mem}[g])()}
const cw=()=>Math.min(innerWidth-24,360),ch=()=>Math.max(260,Math.min(innerHeight-210,520));

function snake(){const c=$('#cv'),x=c.getContext('2d'),N=13,S=Math.floor(cw()/N);c.width=c.height=S*N;let s,d,nd,f,sc,over,sx,sy;
const nf=()=>{do f=[R(N),R(N)];while(s.some(p=>p[0]==f[0]&&p[1]==f[1]))},
dr=()=>{x.fillStyle='#d9f7c8';x.fillRect(0,0,c.width,c.height);s.forEach((p,i)=>{x.fillStyle=i?'#37b24d':'#1b7a2f';x.beginPath();x.arc(p[0]*S+S/2,p[1]*S+S/2,S/2-1,0,7);x.fill()});x.font=S*.85+'px serif';x.fillText('🍎',f[0]*S,f[1]*S+S*.85)},
rs=()=>{s=[[6,6],[5,6]];d=nd=[1,0];sc=0;over=0;nf();msg('👆 Barmağınla istiqaməti göstər<br>🐍 0');dr()},
st=()=>{if(over)return;d=nd;const h=[(s[0][0]+d[0]+N)%N,(s[0][1]+d[1]+N)%N];if(s.some(p=>p[0]==h[0]&&p[1]==h[1])){over=1;msg('Oyun bitdi! 🐍 '+sc+bst('snake',sc)+'<br>Yenidən: ekrana toxun');return}s.unshift(h);if(h[0]==f[0]&&h[1]==f[1]){sc++;msg('🐍 '+sc);nf()}else s.pop();dr()};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);if(over){rs();return}sx=e.clientX;sy=e.clientY};
c.onpointermove=e=>{if(sx==null)return;const a=e.clientX-sx,b=e.clientY-sy;if(Math.hypot(a,b)>16){const v=Math.abs(a)>Math.abs(b)?[Math.sign(a),0]:[0,Math.sign(b)];if(v[0]+d[0]||v[1]+d[1])nd=v;sx=e.clientX;sy=e.clientY}};
c.onpointerup=()=>{sx=null};rs();T(st,210)}

function xo(){const o=$('#ox'),L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];let b,end;
const w=p=>L.some(l=>l.every(i=>b[i]==p)),dr=()=>{o.innerHTML=b.map((v,i)=>`<button class="xc" onclick="X(${i})">${v}</button>`).join('')},
rs=()=>{b=Array(9).fill('');end=0;msg('Sən ❌ oynayırsan. Xanaya toxun!<br><small>Yenidən başlamaq: bura toxun</small>');dr()},
f=p=>{for(const l of L){const e=l.filter(i=>!b[i]);if(e.length==1&&l.filter(i=>b[i]==p).length==2)return e[0]}},
cm=()=>{let m=Math.random()<.25?null:f('⭕');if(m==null&&Math.random()<.6)m=f('❌');if(m==null&&!b[4]&&Math.random()<.7)m=4;if(m==null){const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);m=e[R(e.length)]}b[m]='⭕'};
window.X=i=>{if(end||b[i])return;b[i]='❌';if(w('❌')){end=1;msg('Əhsən, sən qazandın! 🏆');conf()}else if(b.every(v=>v)){end=1;msg('Bərabərə! 🤝')}else{cm();if(w('⭕')){end=1;msg('Mən qazandım! Yenə cəhd et 😄')}else if(b.every(v=>v)){end=1;msg('Bərabərə! 🤝')}}dr()};
$('#gt').onclick=rs;rs()}

function tet(){const c=$('#cv'),x=c.getContext('2d'),W=10,H=20,S=Math.max(12,Math.min(30,Math.floor(Math.min((innerWidth-24)/W,(innerHeight-210)/H))));c.width=S*W;c.height=S*H;
const SH=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]],CL=['#4dabf7','#ffd23f','#cc5de8','#ff922b','#339af0','#51cf66','#ff5d8f'];let g,p,px,py,k,sc,over,sx,sy,lx,t0,mv;
const ok=(m,a,b)=>m.every((r,j)=>r.every((v,i)=>!v||(a+i>=0&&a+i<W&&b+j<H&&!g[b+j][a+i]))),
dr=()=>{x.fillStyle='#1d2a44';x.fillRect(0,0,c.width,c.height);const f=(i,j,q)=>{x.fillStyle=q;x.fillRect(i*S+1,j*S+1,S-2,S-2)};g.forEach((r,j)=>r.forEach((v,i)=>v&&f(i,j,v)));if(!over)p.forEach((r,j)=>r.forEach((v,i)=>v&&f(px+i,py+j,CL[k])))},
nw=()=>{k=R(7);p=SH[k];px=3;py=0;if(!ok(p,px,py)){over=1;msg('Oyun bitdi! 🧱 '+sc+bst('tet',sc)+'<br>Yenidən: ekrana toxun')}},
rs=()=>{g=Array.from({length:H},()=>Array(W).fill(0));sc=0;over=0;msg('👆 toxun: çevir · ↔ sürüşdür: yana · ⬇ sürüşdür: aşağı<br>🧱 0');nw();dr()},
dn=()=>{if(over)return;if(ok(p,px,py+1))py++;else{p.forEach((r,j)=>r.forEach((v,i)=>{if(v)g[py+j][px+i]=CL[k]}));let n=0;g=g.filter(r=>r.some(v=>!v)||(n++,false));while(g.length<H)g.unshift(Array(W).fill(0));sc+=n*10+(n>1?n*5:0);msg('🧱 '+sc);nw()}dr()};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);if(over){rs();sx=null;return}sx=lx=e.clientX;sy=e.clientY;t0=Date.now();mv=0};
c.onpointermove=e=>{if(sx==null||over)return;let a=e.clientX-lx;while(Math.abs(a)>S){const d=Math.sign(a);if(ok(p,px+d,py))px+=d;lx+=d*S;a=e.clientX-lx;mv=1}if(e.clientY-sy>S*1.3&&Math.abs(e.clientX-sx)<S*3){dn();sy+=S*1.3;mv=1}dr()};
c.onpointerup=e=>{if(sx==null||over)return;const a=e.clientX-sx,b=e.clientY-sy;if(!mv&&Math.abs(a)<10&&Math.abs(b)<10){const r=p[0].map((_,i)=>p.map(q=>q[i]).reverse());for(const o of[0,-1,1])if(ok(r,px+o,py)){px+=o;p=r;break}}else if(b>S*3&&Date.now()-t0<250&&Math.abs(a)<S*2){while(ok(p,px,py+1))py++;dn()}sx=null;dr()};
rs();T(dn,700)}

function bal(){const c=$('#cv'),x=c.getContext('2d');c.width=cw();c.height=ch();let a,sc,tm,run,lt;
const rs=()=>{a=[];sc=0;tm=30;run=1;lt=0},
tk=()=>{if(run){tm-=.03;if(Math.random()<.05+(30-tm)/700)a.push({x:30+R(c.width-60),y:c.height+40,r:26+R(12),v:1.4+Math.random()*1.5+(30-tm)/20,c:['#ff5d8f','#ffd23f','#4dabf7','#7bdc65','#cc5de8'][R(5)]});a.forEach(b=>b.y-=b.v);a=a.filter(b=>b.y>-70);const s=Math.ceil(tm);if(s!=lt){lt=s;msg(`🎈 Şarlara toxun! ${sc} · ⏱ ${s}`)}if(tm<=0){run=0;msg(`⏰ Vaxt bitdi! 🎈 ${sc}`+bst('bal',sc)+'<br>Yenidən: ekrana toxun')}}
x.fillStyle='#bfeaff';x.fillRect(0,0,c.width,c.height);x.lineWidth=2;x.strokeStyle='#1d2a44';a.forEach(b=>{x.beginPath();x.moveTo(b.x,b.y+b.r);x.lineTo(b.x,b.y+b.r+30);x.stroke();x.fillStyle=b.c;x.beginPath();x.ellipse(b.x,b.y,b.r*.85,b.r,0,0,7);x.fill();x.stroke()})};
c.onpointerdown=e=>{if(!run){rs();return}const r=c.getBoundingClientRect(),px=(e.clientX-r.left)*c.width/r.width,py=(e.clientY-r.top)*c.height/r.height;for(let i=a.length-1;i>=0;i--){const b=a[i];if(Math.hypot(b.x-px,b.y-py)<b.r+10){a.splice(i,1);sc++;lt=0;break}}};
rs();T(tk,30)}

function ctch(){const c=$('#cv'),x=c.getContext('2d');c.width=cw();c.height=ch();let it,sc,tm,run,bx,lt;
const rs=()=>{it=[];sc=0;tm=30;run=1;bx=c.width/2;lt=0},
mx=e=>{const r=c.getBoundingClientRect();bx=Math.max(30,Math.min(c.width-30,(e.clientX-r.left)*c.width/r.width))},
tk=()=>{if(run){tm-=.03;if(Math.random()<.07)it.push({x:20+R(c.width-40),y:-20,v:2.4+Math.random()*2+(30-tm)/12,e:['🎁','⭐','🍬','🎁','💣'][R(5)]});it.forEach(i=>i.y+=i.v);it=it.filter(i=>{if(i.y>c.height-55&&i.y<c.height-10&&Math.abs(i.x-bx)<38){sc=Math.max(0,sc+(i.e=='💣'?-3:1));lt=0;return false}return i.y<c.height+30});const s=Math.ceil(tm);if(s!=lt){lt=s;msg(`🧺 Hədiyyəni tut, 💣-dan qaç! ${sc} · ⏱ ${s}`)}if(tm<=0){run=0;msg(`⏰ Vaxt bitdi! 🎁 ${sc}`+bst('ctch',sc)+'<br>Yenidən: ekrana toxun')}}
x.fillStyle='#ffe9a8';x.fillRect(0,0,c.width,c.height);x.font='32px serif';it.forEach(i=>x.fillText(i.e,i.x-16,i.y));x.font='44px serif';x.fillText('🧺',bx-22,c.height-12)};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);if(!run){rs();return}mx(e)};c.onpointermove=e=>{if(run&&e.buttons)mx(e)};
rs();T(tk,30)}

function mem(){const m=$('#mm');let a,o,mt,mv,lk;
const dr=()=>{m.innerHTML=a.map((e,i)=>`<button class="mc ${mt[i]?'ok':''}" onclick="M(${i})">${o.includes(i)||mt[i]?e:'❓'}</button>`).join('')},
rs=()=>{a=['🐶','🐱','🦁','🐸','🦄','🚗'].flatMap(e=>[e,e]).sort(()=>Math.random()-.5);o=[];mt=[];mv=0;lk=0;msg('🧠 Eyni şəkilləri tap!<br><small>Yenidən: bura toxun</small>');dr()};
window.M=i=>{if(lk||mt[i]||o.includes(i))return;o.push(i);dr();if(o.length==2){mv++;lk=1;const[p,q]=o;setTimeout(()=>{if(a[p]==a[q])mt[p]=mt[q]=1;o=[];lk=0;dr();if(a.every((_,i)=>mt[i])){msg(`🎉 Əhsən! ${mv} gedişdə tapdın!`);conf()}},700)}};
$('#gt').onclick=rs;rs()}
