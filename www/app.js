(()=>{
'use strict';
const L=window.L,N=L.N,PRO=true,PREMIUM=['daily'];
const $=s=>document.querySelector(s),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const dk=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const open=k=>PRO||!PREMIUM.includes(k);
const GEM=[['🍃','برگ'],['🔥','شعله'],['💧','شبنم'],['🌙','ماه'],['🍄','قارچ']];
const ACH=[['wins',1,'نخستین پیروزی','🌱'],['kills',25,'شکارچی سایه','🗡️'],['kills',200,'نگهبان جنگل','🛡️'],['big',10,'چهارتایی‌ساز','✨'],['five',3,'پنج‌تایی','🌟'],['maxChain',3,'آبشار','🌊'],['maxChain',5,'طوفان زنجیره‌ای','🌪️'],['healed',50,'مرهم درخت','💧'],['perfect',1,'درخت بی‌خراش','🌳'],['boss',3,'اژدهاکُش','🐉'],['streakMax',3,'سه روز پیاپی','🔥'],['lvl',5,'ریشه‌دار','🌿'],['endless',10,'بی‌پایان','🌀']];
const TUT=[['🔄','دو سنگ کنار هم را جابه‌جا کن تا ردیفی سه‌تایی یا بیشتر از یک نوع بسازی. چهار و پنج‌تایی و زنجیره‌ها قوی‌ترند.'],['🍃🔥💧🌙🍄','برگ و شعله به سایه‌ها ضربه می‌زنند، شبنم درخت را درمان می‌کند، ماه حمله‌ها را عقب می‌اندازد و قارچ سپر می‌دهد.'],['⏳','عدد کنار هر سایه می‌گوید چند حرکت دیگر به درخت حمله می‌کند. پیش از صفر شدنش نابودش کن.']];
const DEF={xp:0,lvl:1,cleared:0,stars:{},last:'',streak:0,tut:0,daily:'',set:{snd:1,mus:1,vib:1},ach:{},st:{wins:0,kills:0,big:0,five:0,maxChain:0,healed:0,perfect:0,boss:0,streakMax:0,lvl:1,endless:0,matches:0,games:0}};
let S,G=null,A=null,mg=null,tm=null,nt=0,sp=0,P=null,tt=0;

/* ---------- save ---------- */
function load(){let o={};try{o=JSON.parse(localStorage.getItem('rishe1')||'{}')||{}}catch(e){o={}}
 if(typeof o!=='object')o={};
 S=Object.assign({},DEF,o);
 for(const k of['set','st','ach','stars'])S[k]=Object.assign({},DEF[k],o[k]&&typeof o[k]==='object'?o[k]:{});
 for(const k of['xp','cleared','streak'])if(!(S[k]>=0))S[k]=0;
 S.lvl=S.lvl>=1?Math.floor(S.lvl):1;
 for(const k in S.st)if(!(S.st[k]>=0))S.st[k]=0}
const save=()=>{try{localStorage.setItem('rishe1',JSON.stringify(S))}catch(e){}};

/* ---------- audio ---------- */
function ainit(){try{if(!A){A=new(window.AudioContext||window.webkitAudioContext)();mg=A.createGain();mg.gain.value=.9;mg.connect(A.destination)}A.resume();musicOn()}catch(e){A=null}}
function tone(f,d,ty,v,sl,at,m){if(!A||!(m?S.set.mus:S.set.snd))return;try{const t=at||A.currentTime,o=A.createOscillator(),g=A.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(sl,t+d);g.gain.setValueAtTime(v||.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05)}catch(e){}}
function sfx(n,c){if(!A)return;const T=tone,t=A.currentTime;switch(n){
 case'click':T(660,.06,'square',.04);break;
 case'swap':T(300,.09,'sine',.1,500);break;
 case'bad':T(200,.18,'sawtooth',.06,120);break;
 case'pop':T(392*Math.pow(1.122,Math.min(c||1,10)),.2,'triangle',.16,900);break;
 case'hurt':T(120,.3,'sawtooth',.14,50);break;
 case'kill':T(520,.15,'square',.07,1040);break;
 case'wave':T(262,.4,'triangle',.1,523);break;
 case'ach':[523,659,784,1047].forEach((f,i)=>T(f,.25,'triangle',.1,0,t+i*.09));break;
 case'win':[523,659,784,1047,1319].forEach((f,i)=>T(f,.3,'triangle',.12,0,t+i*.12));break;
 case'lose':[392,330,262,196].forEach((f,i)=>T(f,.4,'sine',.12,0,t+i*.2));break}}
const SC=[0,3,5,7,10,12,15,17],RT=[0,-4,-2,-5];
function sched(){if(!A||A.state!=='running')return;while(nt<A.currentTime+.3){const b=sp%32,r=RT[(b>>3)&3];
 if(b%2===0)tone(220*Math.pow(2,(r+SC[(b*3+((b>>2)&1))%8])/12),.55,'triangle',.045,0,nt,1);
 if(b%8===0)tone(110*Math.pow(2,r/12),1.5,'sine',.08,0,nt,1);
 nt+=.28;sp++}}
function musicOn(){clearInterval(tm);tm=null;if(!A||!S.set.mus)return;nt=A.currentTime+.1;tm=setInterval(sched,60)}
function musicOff(){clearInterval(tm);tm=null}
const vib=n=>{if(S.set.vib)try{navigator.vibrate(n)}catch(e){}};

/* ---------- ui helpers ---------- */
const view=h=>{$('#app').innerHTML=h};
const modal=h=>{const m=$('#modal');m.innerHTML='<div class="card">'+h+'</div>';m.hidden=false};
const close=()=>{$('#modal').hidden=true};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),1700)}
const shake=()=>{try{$('#app').animate([{transform:'translate(0,0)'},{transform:'translate(-7px,3px)'},{transform:'translate(6px,-4px)'},{transform:'translate(0,0)'}],{duration:280})}catch(e){}};
function flt(x,y,t){const s=document.createElement('span');s.className='flt';s.textContent=t;s.style.left=x+'px';s.style.top=y+'px';$('#fx').appendChild(s);try{s.animate([{transform:'translate(-50%,0)',opacity:1},{transform:'translate(-50%,-46px)',opacity:0}],{duration:900}).onfinish=()=>s.remove()}catch(e){s.remove()}}
function burst(x,y,t){for(let i=0;i<4;i++){const s=document.createElement('span');s.className='ptc';s.textContent=t;s.style.left=x+'px';s.style.top=y+'px';$('#fx').appendChild(s);const a=Math.random()*6.28,d=30+Math.random()*30;try{s.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+Math.sin(a)*d+'px)) scale(.2)',opacity:0}],{duration:520}).onfinish=()=>s.remove()}catch(e){s.remove()}}}

/* ---------- progression ---------- */
function touchDay(){const t=dk(new Date());if(S.last===t)return;S.streak=S.last===dk(new Date(Date.now()-864e5))?S.streak+1:1;S.last=t;S.st.streakMax=Math.max(S.st.streakMax,S.streak)}
function chk(){S.st.lvl=S.lvl;ACH.forEach((a,i)=>{if(!S.ach[i]&&S.st[a[0]]>=a[1]){S.ach[i]=1;toast('🏆 '+a[2]);sfx('ach')}})}

/* ---------- screens ---------- */
function intro(){view('<div class="home"><div class="logo glow">🌳</div><h1>ریشه‌بان</h1><p class="sub">سایه‌ها به درخت بزرگ نزدیک می‌شوند.<br>سنگ‌های جنگل را جابه‌جا کن و جلویشان را بگیر.</p><button class="big go" data-a="start">شروع</button></div>')}
function home(){G=null;const nd=L.need(S.lvl),td=S.daily===dk(new Date());
 view(`<div class="home"><div class="logo">🌳</div><h1>ریشه‌بان</h1><p class="sub">نگهبان درخت بزرگ جنگل باش</p>
<div class="lv"><span>سطح ${fa(S.lvl)}</span><div class="bar"><i style="width:${S.xp/nd*100}%"></i></div><small>${fa(S.xp)}/${fa(nd)}</small></div>
<p>🔥 ${fa(S.streak)} روز پیاپی</p>
<button class="big" data-a="camp">سفر<small>مرحله ${fa(S.cleared+1)}</small></button>
<button class="big" data-a="endless">بی‌پایان<small>رکورد ${fa(S.st.endless)} موج</small></button>
<button class="big" data-a="daily">چالش امروز${td?' ✅':''}<small>هر روز یک جنگل تازه</small></button>
<div class="row"><button data-a="prof">👤 پروفایل</button><button data-a="ach">🏆 نشان‌ها</button><button data-a="set">⚙️ تنظیمات</button></div></div>`)}
function tut(i){modal('<div class="em">'+TUT[i][0]+'</div><p>'+TUT[i][1]+'</p><button class="big" data-a="tn" data-i="'+(i+1)+'">'+(i<2?'بعدی':'بزن بریم')+'</button>')}
function setM(){const t=(k,n)=>`<button class="tg ${S.set[k]?'on':''}" data-a="tg" data-k="${k}">${n}: ${S.set[k]?'روشن':'خاموش'}</button>`;
 modal('<h2>تنظیمات</h2>'+t('snd','افکت‌ها')+t('mus','موسیقی')+t('vib','لرزش')+'<button class="dng" data-a="rs1">بازنشانی پیشرفت</button><button data-a="x">بستن</button>')}
function prof(){const s=S.st,nd=L.need(S.lvl),stars=Object.values(S.stars).reduce((a,b)=>a+b,0);
 modal(`<h2>👤 پروفایل</h2><div class="lv"><span>سطح ${fa(S.lvl)}</span><div class="bar"><i style="width:${S.xp/nd*100}%"></i></div></div><ul class="stats"><li>بازی‌ها<b>${fa(s.games)}</b></li><li>پیروزی‌ها<b>${fa(s.wins)}</b></li><li>سایه‌های نابودشده<b>${fa(s.kills)}</b></li><li>بیشترین زنجیره<b>${fa(s.maxChain)}</b></li><li>رکورد بی‌پایان<b>${fa(s.endless)} موج</b></li><li>بیشترین روز پیاپی<b>${fa(s.streakMax)}</b></li><li>ستاره‌ها<b>${fa(stars)} ⭐</b></li></ul><button data-a="x">بستن</button>`)}
function achM(){modal('<h2>🏆 نشان‌ها</h2><div class="ag">'+ACH.map((a,i)=>`<div class="a ${S.ach[i]?'on':''}"><span>${S.ach[i]?a[3]:'🔒'}</span><b>${a[2]}</b></div>`).join('')+'</div><button data-a="x">بستن</button>')}
function pauseM(){modal('<h2>مکث</h2><button class="big" data-a="x">ادامه</button><button data-a="quit">خروج به خانه</button>')}

function act(a,d){sfx('click');switch(a){
 case'start':ainit();home();break;
 case'x':close();break;
 case'home':close();home();break;
 case'camp':close();if(!S.tut)tut(0);else start('camp',S.cleared+1);break;
 case'endless':start('endless',0);break;
 case'daily':if(!open('daily')){modal('<div class="em">🔒</div><h2>نسخه‌ی PRO</h2><p>این بخش با PRO باز می‌شود.</p><button data-a="x">باشه</button>');break}start('daily',0);break;
 case'tn':{const i=+d.i;if(i<3)tut(i);else{S.tut=1;save();close();start('camp',S.cleared+1)}break}
 case'prof':prof();break;
 case'ach':achM();break;
 case'set':setM();break;
 case'tg':S.set[d.k]=S.set[d.k]?0:1;if(d.k==='mus'){if(S.set.mus)musicOn();else musicOff()}save();setM();break;
 case'rs1':modal('<h2>مطمئنی؟</h2><p>همه‌ی پیشرفتت پاک می‌شود.</p><button class="dng" data-a="rs2">بله، پاک کن</button><button data-a="x">نه</button>');break;
 case'rs2':try{localStorage.removeItem('rishe1')}catch(e){}load();save();close();home();break;
 case'pause':pauseM();break;
 case'quit':close();save();home();break;
 case'again':close();start(G.mode,G.n);break}}

/* ---------- game ---------- */
function start(mode,n){close();touchDay();const r=L.rng(mode==='daily'?L.seedOf(dk(new Date())):Date.now()),mx=20+Math.min(20,(S.lvl-1)*2);
 G={mode,n,r,b:L.genBoard(r),e:[],wi:0,kills:0,score:0,over:0,busy:0,sel:null,sh:0,mx,hp:mx,
  W:mode==='camp'?3+Math.min(3,(n/4)|0):mode==='daily'?5:0,
  d:mode==='camp'?n:mode==='daily'?6+((Date.now()/864e5|0)%6):1};
 gview();build();wave();bind();save()}
function gview(){document.documentElement.style.setProperty('--s',Math.floor(Math.min(innerWidth-24,innerHeight*.44)/N)+'px');
 view('<div class="game"><div class="top"><button data-a="pause">⏸</button><div id="wv"></div><div id="sc">۰</div></div><div id="en"></div><div class="tree"><span id="tr">🌳</span><div><div class="hp"><i id="hp"></i><u id="sh"></u></div></div><small id="hpn"></small></div><div id="bd" class="board"></div><div class="legend">'+GEM.map(g=>'<span>'+g[0]+'<small>'+g[1]+'</small></span>').join('')+'</div></div>')}
const pos=(el,x,y)=>{el.style.setProperty('--x',x);el.style.setProperty('--y',y)};
function mk(t,x,y){const el=document.createElement('div');el.className='t g'+t;el.innerHTML='<b>'+GEM[t][0]+'</b>';pos(el,x,y);$('#bd').appendChild(el);return el}
function build(){$('#bd').innerHTML='';G.e=[];for(let y=0;y<N;y++){G.e.push([]);for(let x=0;x<N;x++)G.e[y].push(mk(G.b[y][x],x,y))}}
function sw(a,b){const t=G.b[a.y][a.x];G.b[a.y][a.x]=G.b[b.y][b.x];G.b[b.y][b.x]=t;const e=G.e[a.y][a.x];G.e[a.y][a.x]=G.e[b.y][b.x];G.e[b.y][b.x]=e;pos(G.e[a.y][a.x],a.x,a.y);pos(G.e[b.y][b.x],b.x,b.y)}
function wave(){const last=G.W&&G.wi===G.W-1,boss=G.mode==='camp'?last&&G.n%5===0:G.mode==='daily'?last:G.wi%5===4;
 G.en=L.mkWave(G.mode==='endless'?1+G.wi*.9:G.d,G.r,!!boss);rend();hud();if(boss)toast('🐉 غولِ جنگل آمد!')}
function nextWave(){G.wi++;if(G.W&&G.wi>=G.W)return false;wave();sfx('wave');return true}
function hud(){$('#wv').innerHTML=(G.mode==='camp'?'<b>مرحله '+fa(G.n)+'</b>':G.mode==='daily'?'<b>چالش امروز</b>':'<b>بی‌پایان</b>')+'<small>موج '+fa(G.wi+1)+(G.W?' از '+fa(G.W):'')+'</small>'}
function rend(){$('#en').innerHTML=G.en.map(e=>`<div class="foe${e.t<=1?' warn':''}${e.boss?' boss':''}"><span class="em">${e.e}</span><div class="hp"><i style="width:${Math.max(0,e.hp/e.mx*100)}%"></i></div><b>⏳ ${fa(e.t)}</b><small>${fa(Math.max(0,e.hp))}</small></div>`).join('');
 const r=G.hp/G.mx;$('#hp').style.width=r*100+'%';$('#sh').style.width=G.sh*10+'%';
 $('#hpn').textContent='❤️ '+fa(G.hp)+'/'+fa(G.mx)+(G.sh?'  🛡️ '+fa(G.sh):'');
 $('#tr').style.filter='drop-shadow(0 0 '+(6+14*r)+'px rgba(158,255,170,'+(.25+.55*r)+'))';$('#sc').textContent=fa(G.score)}

function bind(){const bd=$('#bd');
 bd.onpointerdown=e=>{if(!G||G.busy||G.over)return;const r=bd.getBoundingClientRect(),s=r.width/N,c=v=>Math.min(N-1,Math.max(0,Math.floor(v)));P={x:c((e.clientX-r.left)/s),y:c((e.clientY-r.top)/s),cx:e.clientX,cy:e.clientY,s,mv:0};try{bd.setPointerCapture(e.pointerId)}catch(_){}};
 bd.onpointermove=e=>{if(!P||P.mv)return;const dx=e.clientX-P.cx,dy=e.clientY-P.cy;if(Math.hypot(dx,dy)<P.s*.3)return;P.mv=1;const h=Math.abs(dx)>Math.abs(dy);pick(P.x,P.y,P.x+(h?Math.sign(dx):0),P.y+(h?0:Math.sign(dy)))};
 bd.onpointerup=()=>{if(P&&!P.mv)tap(P.x,P.y);P=null};
 bd.onpointercancel=()=>{P=null}}
function pick(x1,y1,x2,y2){if(x2<0||y2<0||x2>=N||y2>=N)return;turn({x:x1,y:y1},{x:x2,y:y2})}
function clearSel(){if(G.sel&&G.e[G.sel.y][G.sel.x])G.e[G.sel.y][G.sel.x].classList.remove('sel');G.sel=null}
function tap(x,y){if(G.busy||G.over)return;const s=G.sel;if(s&&Math.abs(s.x-x)+Math.abs(s.y-y)===1){turn(s,{x,y});return}clearSel();G.sel={x,y};G.e[y][x].classList.add('sel')}

function hit(e,d){if(!e||e.dead)return;e.hp-=d;if(e.hp<=0){e.dead=1;G.kills++;S.st.kills++;G.score+=50;if(e.boss)S.st.boss++;sfx('kill')}}
async function clr(rs,ch){const bd=$('#bd').getBoundingClientRect(),s=bd.width/N,cells=new Set();
 for(const r of rs){const n=r.cells.length,p=n>4?3:n>3?2:1,m=1+.5*(ch-1),c=r.cells[(n/2)|0],cx=bd.left+(c[0]+.5)*s,cy=bd.top+(c[1]+.5)*s;
  S.st.matches++;if(n>3)S.st.big++;if(n>4)S.st.five++;
  switch(r.t){
   case 0:{const d=Math.round(2*p*m);hit(G.en.find(e=>!e.dead),d);flt(cx,cy,'🍃 '+fa(d));break}
   case 1:{const d=Math.round(p*m);G.en.forEach(e=>hit(e,d));flt(cx,cy,'🔥 '+fa(d));break}
   case 2:{const h=Math.min(G.mx-G.hp,2*p);G.hp+=h;S.st.healed+=h;flt(cx,cy,'💧 +'+fa(2*p));break}
   case 3:G.en.forEach(e=>{e.t=Math.min(e.T+2,e.t+p)});flt(cx,cy,'🌙 +'+fa(p));break;
   case 4:G.sh=Math.min(10,G.sh+2*p);flt(cx,cy,'🛡️ +'+fa(2*p));break}
  G.score+=n*10*ch;r.cells.forEach(q=>cells.add(q[0]+','+q[1]))}
 cells.forEach(k=>{const q=k.split(','),x=+q[0],y=+q[1],el=G.e[y][x];el.classList.add('pop');burst(bd.left+(x+.5)*s,bd.top+(y+.5)*s,GEM[G.b[y][x]][0]);G.b[y][x]=-1;G.e[y][x]=null;setTimeout(()=>el.remove(),200)});
 sfx('pop',ch);vib(15+ch*8);if(ch>1)toast('زنجیره ×'+fa(ch));
 G.en=G.en.filter(e=>!e.dead);rend();await sleep(260)}
async function fall(){for(let x=0;x<N;x++){let w=N-1;
  for(let y=N-1;y>=0;y--)if(G.b[y][x]>=0){if(y!==w){G.b[w][x]=G.b[y][x];G.e[w][x]=G.e[y][x];G.b[y][x]=-1;G.e[y][x]=null;pos(G.e[w][x],x,w)}w--}
  let k=0;for(let y=w;y>=0;y--){const t=(G.r()*5)|0,el=mk(t,x,-(++k));G.b[y][x]=t;G.e[y][x]=el;requestAnimationFrame(()=>requestAnimationFrame(()=>pos(el,x,y)))}}
 await sleep(300)}
async function foes(){for(const e of G.en){e.t--;if(e.t<=0){e.t=e.T;let d=e.dmg;const a=Math.min(G.sh,d);G.sh-=a;d-=a;G.hp=Math.max(0,G.hp-d);rend();shake();sfx('hurt');vib([40,30,40]);flt(innerWidth/2,innerHeight*.33,d?'💔 '+fa(d):'🛡️');await sleep(300)}}rend();await sleep(80)}
async function turn(a,b){if(!G||G.busy||G.over)return;G.busy=1;clearSel();
 try{sw(a,b);sfx('swap');await sleep(200);let rs=L.runs(G.b);
  if(!rs.length){sw(a,b);sfx('bad');await sleep(200);G.busy=0;return}
  let ch=0;while(rs.length){ch++;await clr(rs,ch);await fall();rs=L.runs(G.b)}
  S.st.maxChain=Math.max(S.st.maxChain,ch);
  if(!L.hasMove(G.b)){toast('🌀 جنگل جابه‌جا شد');G.b=L.genBoard(G.r);build()}
  if(!G.en.length){await sleep(250);if(!nextWave()){finish(1);return}}else await foes();
  if(G.hp<=0){finish(0);return}
  chk();G.busy=0}catch(e){G.busy=0}}

function finish(win){G.over=1;S.st.games++;const m=G.mode,tdy=dk(new Date());let xp=0,st=0,up=0;
 if(m==='camp'&&win){st=G.hp>=G.mx*.8?3:G.hp>=G.mx*.5?2:1;S.stars[G.n]=Math.max(S.stars[G.n]|0,st);S.cleared=Math.max(S.cleared,G.n);S.st.wins++;if(G.hp>=G.mx)S.st.perfect++;xp=20+st*10+G.kills}
 else if(m==='endless'){S.st.endless=Math.max(S.st.endless,G.wi);xp=G.wi*8+G.kills}
 else if(m==='daily'&&win){S.st.wins++;xp=S.daily===tdy?15:60;S.daily=tdy;if(G.hp>=G.mx)S.st.perfect++}
 else xp=G.kills;
 S.xp+=xp;while(S.xp>=L.need(S.lvl)){S.xp-=L.need(S.lvl);S.lvl++;up++}
 chk();save();sfx(win?'win':'lose');vib(win?[30,40,30,40,60]:120);
 const lu=up?'<p>🎉 به سطح '+fa(S.lvl)+' رسیدی و جان درخت بیشتر شد</p>':'';
 modal(win?'<div class="em">🌳</div><h2>'+(m==='camp'?'درخت نجات پیدا کرد':'چالش امروز تمام شد')+'</h2>'+(st?'<div class="stars">'+'⭐'.repeat(st)+'☆'.repeat(3-st)+'</div>':'')+'<p>+'+fa(xp)+' تجربه</p>'+lu+(m==='camp'?'<button class="big" data-a="camp">مرحله‌ی بعد</button>':'')+'<button data-a="again">دوباره</button><button data-a="home">خانه</button>'
  :'<div class="em">🥀</div><h2>سایه‌ها درخت را گرفتند</h2>'+(m==='endless'?'<p>تا موج '+fa(G.wi+1)+' دوام آوردی، امتیاز '+fa(G.score)+'</p>':'')+'<p>+'+fa(xp)+' تجربه</p>'+lu+'<button class="big" data-a="again">دوباره</button><button data-a="home">خانه</button>')}

/* ---------- boot ---------- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a]');if(b)act(b.dataset.a,b.dataset)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();musicOff();try{A&&A.suspend()}catch(e){}if(G&&!G.over&&$('#modal').hidden)pauseM()}else{try{A&&A.resume()}catch(e){}musicOn()}});
window.RB={get G(){return G},turn,act};
load();intro();
})();
