/* ================= estado, sincronización y pantallas generales ================= */
function newInp(ph){return{ph:ph,ok:null,n:0,a:[0,0,0],k:0,tool:-1,q:null,lvl:null,pos:null,b:-1};}
const S={view:'title',role:null,practice:false,room:null,peers:[],inp:newInp(null),G:null,snd:true,unl:1,trip:null,tot:{el:0,ella:0}};
try{const u=+localStorage.getItem('pang_unl');if(u>=1&&u<=4)S.unl=u;const t=JSON.parse(localStorage.getItem('pang_tot')||'null');if(t&&typeof t==='object')S.tot={el:num(t.el),ella:num(t.ella)};}catch(e){}
function save(){try{localStorage.setItem('pang_unl',String(S.unl));localStorage.setItem('pang_tot',JSON.stringify(S.tot));}catch(e){}}
let B=newInp(null),bt={t:0,f:0},BOTP=null,pubN=0;
function peer(){if(!S.role)return null;const o=other(S.role);return S.peers.find(p=>!(p.isMe&&p.sameTab)&&p.presence&&p.presence.role===o)||null;}
function taken(r){return S.peers.some(p=>!(p.isMe&&p.sameTab)&&p.presence&&p.presence.role===r);}
function online(){return !S.practice&&!!peer();}
function isHost(){return S.practice||S.role==='el';}
function state(){if(isHost())return S.G;const p=peer();const st=p&&p.presence.st;if(!st||typeof st!=='object'||!CH[st.ch])return null;if(st.ph!=='end'&&!CH[st.ch].order.includes(st.ph))return null;return st;}
function inputs(){const me=S.role,o=other(me),r={};r[me]=S.inp;if(S.practice)r[o]=B;else{const p=peer();const i=p&&p.presence.inp;r[o]=(i&&typeof i==='object')?i:newInp(null);}return r;}
function pub(){if(!S.room)return;const st=(!S.practice&&S.role==='el'&&S.G)?JSON.parse(JSON.stringify(S.G)):null;
try{S.room.presence({role:S.practice?null:S.role,inp:JSON.parse(JSON.stringify(S.inp)),st:st,unl:S.unl}).catch(()=>{});}catch(e){}}
function done(G,res,t){G.sub='done';G.res=res;G.dt=t||3.5;}
function next(G){const o=CH[G.ch].order,i=o.indexOf(G.ph);if(i<o.length-1){G.ph=o[i+1];G.sub='intro';G.d={};G.res='';}else{G.ph='end';G.sub='end';}}
PH.q={init(G){G.d={qi:Math.floor(Math.random()*QS.length)};},
play(G,e,a,dt){const v=x=>x==='el'||x==='ella';if(v(e.q)&&v(a.q)){G.d.ae=e.q;G.d.aa=a.q;
if(e.q===a.q){G.sc.el+=50;G.sc.ella+=50;done(G,'¡Coincidieron! Los dos dijeron: '+NAMES[e.q]+'. +50 para cada uno.',4.5);}else done(G,'No coincidieron: cada uno dijo algo distinto. A conversarlo…',4.5);}},
bot(G,r,dt){if(bt.t>=2.5&&!B.q)B.q=Math.random()<.5?'el':'ella';}};
INTRO.q={t:'PREGUNTA SORPRESA',s:'Respondan sin decirse nada. Si coinciden, ganan los dos.',el:'Elige: ¿él o ella?',ella:'Elige: ¿él o ella?'};
function startGame(ch){const o=CH[ch].order;S.G={id:Math.random().toString(36).slice(2,8),ch,ph:o[0],sub:'intro',sc:{el:0,ella:0},clock:0,tl:0,res:'',dt:0,d:{},album:[]};B=newInp(null);}
function bot(dt){const G=S.G,r=other(S.role);if(B.ph!==G.ph){B=newInp(G.ph);bt={t:0,f:0};}B.ok=G.ph;if(G.sub!=='play')return;bt.t+=dt;const p=PH[G.ph];if(p&&p.bot)p.bot(G,r,dt);}
function tick(dt){const G=S.G;if(!G||G.ph==='end')return;if(S.practice)bot(dt);
const I=inputs(),el=I.el,ella=I.ella,ok=i=>!!i&&i.ph===G.ph;
if(G.sub==='intro'){if(ok(el)&&el.ok===G.ph&&ok(ella)&&ella.ok===G.ph){G.sub='play';PH[G.ph].init(G);}return;}
if(G.sub==='done'){G.dt-=dt;if(G.dt<=0)next(G);return;}
PH[G.ph].play(G,ok(el)?el:newInp(G.ph),ok(ella)?ella:newInp(G.ph),dt);}
function loop(){if(!S.role)return;
if(!S.practice){const p=peer();if(p&&Number.isFinite(+p.presence.unl)&&+p.presence.unl>S.unl&&S.role!=='el'){S.unl=clamp(Math.floor(+p.presence.unl),1,4);save();}}
if(S.view==='world'||S.view==='game'){
if(isHost()&&!S.G&&S.view==='world'){const I=inputs();const n=S.practice?S.inp.lvl:(I.el.lvl&&I.el.lvl===I.ella.lvl?I.el.lvl:null);if(n&&CH[n]&&n<=S.unl){startGame(n);S.inp=newInp(S.G.ph);S.view='game';L.lastKey='';pub();}}
if(isHost()&&S.G)tick(0.1);const st=state();
if(st){if(S.view==='world'){S.view='game';L.lastKey='';}if(S.inp.ph!==st.ph){S.inp=newInp(st.ph);L.typed='';pub();}L.lastPh=st.ph;L.lastCh=st.ch;}
else if(S.view==='game'){if(L.lastPh==='end'&&L.lastCh){const ch=L.lastCh;L.lastPh=null;if(ch<4)startTrip(ch);else S.view='final';}else S.view='world';S.inp=newInp(null);S.inp.pos=P.pos();pub();}
if(!S.practice&&S.role==='el'&&S.G&&(++pubN%2===0))pub();}}

/* ---- screens ---- */
function screenTitle(){cx.fillStyle='#1d1a33';cx.fillRect(0,0,W,H);
for(let i=0;i<50;i++){const x=(i*73)%W,y=(i*41)%(H*0.55);cx.fillStyle=((now/400+i)|0)%3?'#fff7e6':'#5db4ff';cx.fillRect(x,y,i%4?1:2,i%4?1:2);}
const mx=W-40,my=30;cx.fillStyle='#ffd166';cx.beginPath();cx.arc(mx,my,12,0,7);cx.fill();cx.fillStyle='#1d1a33';cx.beginPath();cx.arc(mx+6,my-4,11,0,7);cx.fill();
const ty=Math.round(H*0.14);T('EL',W/2,ty,{align:'center',size:16,color:'#ffd166',shadow:'#b8456c'});T('PANGUANO',W/2,ty+26,{align:'center',size:W>=230?22:16,color:'#ffd166',shadow:'#b8456c'});
cx.fillStyle='#ff6b9d';cx.fillRect(W/2-40,ty+58,80,2);
const gy=Math.round(H*0.62);cx.fillStyle='#2f7a40';cx.fillRect(0,gy-30,W,30);for(let x=0;x<W;x+=12){cx.fillStyle='#3f9a52';cx.fillRect(x+4,gy-30+(x/12|0)%2*4,8,6);}
cx.fillStyle='#3f9a52';cx.fillRect(0,gy,W,26);cx.fillStyle='#2f7a40';for(let x=0;x<W;x+=10)cx.fillRect(x+(x/10|0)%2*3,gy,2,4);cx.fillStyle='#2b2752';cx.fillRect(0,gy+26,W,H-gy-26);
const b=Math.round(Math.sin(now/400));const f=((now/220)|0)%2;
drawChar('el',W/2-70,gy-36+b,{face:'happy',arms:'up',legs:f+1});drawChar('ella',W/2+30,gy-36-b,{face:'happy',legs:f===0?2:1});cx.drawImage(chSpr(f+1,false,true),W/2-10,gy+2);
[0,1,2].forEach(i=>{const x=(W/2+Math.sin(now/900+i*2)*50),y=gy-70+Math.cos(now/700+i)*10;cx.drawImage(tile(((now/150)|0)%2?'butterfly':'butterfly2'),Math.round(x),Math.round(y));});
T('Un juego para dos',W/2,ty+72,{align:'center',color:'#b9b3d9'});T('a distancia',W/2,ty+84,{align:'center',color:'#b9b3d9'});
btn(W/2-56,gy+36,112,30,'JUGAR','go-pick',{color:'#5fd38d',shadow:'#2f8f58',size:10});
btn(W/2-56,gy+74,112,22,S.snd?'SONIDO: SÍ':'SONIDO: NO','snd',{color:'#383369',shadow:'#1a1733',text:'#fff7e6'});
if(window.PANG_NEWROOM)btn(W/2-56,gy+100,112,22,'CAMBIAR SALA','sala',{color:'#383369',shadow:'#1a1733',text:'#fff7e6'});
T('v0.5 · 4 capítulos',W-4,H-12,{align:'right',color:'#6b668f'});}
function screenPick(){cx.fillStyle='#1d1a33';cx.fillRect(0,0,W,H);T('¿QUIÉN ERES?',W/2,16,{align:'center',size:12,color:'#ffd166',shadow:'#b8456c'});
const cw=Math.min(100,(W-24)/2),x0=(W-cw*2-8)/2,cy=44,ch=Math.min(200,H-120);
[['el',x0],['ella',x0+cw+8]].forEach(([r,x])=>{const tk=taken(r);box(x,cy,cw,ch,tk?'#1d1a33':'#2b2752','#fff7e6');
cx.fillStyle='#3f9a52';cx.fillRect(x+2,cy+ch-66,cw-4,16);cx.fillStyle='#2b2752';cx.fillRect(x+2,cy+ch-50,cw-4,48);
const f=((now/200)|0)%4,dir=['down','right','up','left'][((now/1200)|0)%4];cx.save();cx.translate(x+cw/2-16,cy+ch-100);cx.scale(2,2);drawTd(r,dir,tk?0:(f%2?1:2),0,0);cx.restore();
T(NAMES[r],x+cw/2,cy+ch-44,{align:'center',color:tk?'#6b668f':'#fff7e6'});T(r==='el'?'el novio':'la novia',x+cw/2,cy+ch-32,{align:'center',color:'#b9b3d9'});
if(tk)T('ya elegido',x+cw/2,cy+ch-18,{align:'center',color:'#ff5d5d'});else btn(x+8,cy+8,cw-16,22,'ELEGIR','pick-'+r,{color:r==='el'?'#5fd38d':'#ff6b9d',shadow:r==='el'?'#2f8f58':'#b8456c'});});
TW('Cada uno elige su personaje en su celular.',12,cy+ch+14,Math.floor((W-24)/8),{color:'#b9b3d9'});
btn(W/2-40,H-34,80,22,'VOLVER','go-title',{color:'#383369',shadow:'#1a1733',text:'#fff7e6'});}
function introCard(st){const t=INTRO[st.ph],me=S.role;panel();cx.fillStyle='rgba(18,15,31,0.7)';cx.fillRect(0,SC.top,W,SC.floorB-SC.top);const pw=Math.min(W-8,300),px=(W-pw)/2,top=SC.wallTop+20;box(px,top,pw,H-top-6,'#2b2752');
T(t.t,W/2,top+9,{align:'center',color:'#ff6b9d'});let y=top+24;const n=Math.floor((pw-16)/8);y+=TW(t.s,px+8,y,n,{lh:11,color:'#b9b3d9'})*11+8;
T('TU MISIÓN:',px+8,y,{color:'#ffd166'});y+=12;y+=TW(t[me],px+8,y,n,{lh:11})*11+10;const f=((now/250)|0)%2;drawChar(me,W/2-20,Math.min(y,H-110),{face:'happy',legs:f?1:2});
const mine=S.inp.ph===st.ph&&S.inp.ok===st.ph;
if(mine)T('Esperando a '+NAMES[other(me)]+'…',W/2,H-24,{align:'center',color:'#b9b3d9'});else btn(W/2-50,H-36,100,26,'¡LISTO!','ok',{color:'#5fd38d',shadow:'#2f8f58'});}
function resultBox(st){if(st.sub!=='done')return;cx.fillStyle='rgba(18,15,31,0.75)';cx.fillRect(0,SC.top,W,SC.floorB-SC.top);const pw=Math.min(W-16,280),px=(W-pw)/2;box(px,110,pw,70,'#2b2752','#ffd166');TW(st.res,px+8,118,Math.floor((pw-16)/8),{lh:10});}
PR.q=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play';const pos=CH[st.ch].qbg();
const mine=S.inp.ph==='q'?S.inp.q:null;
if(st.sub==='done'){if(d.ae)bubble(pos.el,SC.charY-6,d.ae==='el'?'¡Él!':'¡Ella!');if(d.aa)bubble(pos.ella,SC.charY-6,d.aa==='el'?'¡Él!':'¡Ella!');}else{bubble(pos.el,SC.charY-6,'?');bubble(pos.ella,SC.charY-6,'?');}
panel();T('PREGUNTA SORPRESA',W/2,SC.panelY+5,{align:'center',color:'#ff6b9d'});
const n=TW(QS[clamp(Math.floor(num(d.qi)),0,QS.length-1)],8,SC.panelY+18,Math.floor((W-16)/8),{lh:10});
const by=SC.panelY+22+n*10,bh=Math.min(56,H-by-8),bw=Math.floor((W-24)/2);
[['el',8,'#5fd38d','#2f8f58'],['ella',16+bw,'#ff6b9d','#b8456c']].forEach(([r,x,c,sh])=>{btn(x,by,bw,bh,'','q-'+r,{color:mine===r?'#ffd166':c,shadow:sh,disabled:!play||!!mine});
cx.save();cx.translate(x+6,by+bh/2-24);cx.scale(2,2);cx.drawImage(tdSpr(r,'down',0),0,0);cx.restore();T(r==='el'?'ÉL':'ELLA',x+bw/2+12,by+bh/2-4,{align:'center',color:'#120f1f'});});
if(mine&&play)T('Esperando a '+NAMES[other(me)]+'…',W/2,H-12,{align:'center',color:'#b9b3d9'});};
function screenEnd(st){const sc=st.sc||{},ch=CH[st.ch];if(L.seen.conf!==st.id){L.seen.conf=st.id;confetti();snd('open');if(L.totId!==st.id){L.totId=st.id;S.tot.el+=num(sc.el);S.tot.ella+=num(sc.ella);if(isHost()){S.unl=Math.max(S.unl,Math.min(4,st.ch+1));}save();}}
ch.endbg();panel();T(ch.endTitle,W/2,SC.panelY+4,{align:'center',size:10,color:'#ffd166',shadow:'#b8456c'});
T(ch.endLine(st),W/2,SC.panelY+17,{align:'center',color:'#b9b3d9'});
const a=num(sc.el),b=num(sc.ella),bw=Math.floor((W-24)/2);box(8,SC.panelY+27,bw,22,'#2b2752');box(16+bw,SC.panelY+27,bw,22,'#2b2752');
T('ÉL '+Math.round(a),8+bw/2,SC.panelY+34,{align:'center',color:'#5fd38d'});T('ELLA '+Math.round(b),16+bw*1.5,SC.panelY+34,{align:'center',color:'#ff6b9d'});
TW(a>b?'Ganó Panguano: perdonado y ella le debe un premio.':b>a?'Ganó Novia: ella escoge el castigo.':'Empate: se deben un abrazo.',8,SC.panelY+53,Math.floor((W-16)/8),{lh:9,color:'#ffd166'});
if(isHost())btn(W/2-60,H-22,120,18,st.ch<4?'SEGUIR EL VIAJE':'VER EL FINAL','home',{color:'#5db4ff',shadow:'#2a6fa8'});else T('Panguano decide cuándo seguir',W/2,H-16,{align:'center',color:'#b9b3d9'});}
function screenFinal(){cx.fillStyle='#1d1a33';cx.fillRect(0,0,W,H);for(let i=0;i<50;i++){const x=(i*73)%W,y=(i*41)%(H*0.5);cx.fillStyle=((now/400+i)|0)%3?'#fff7e6':'#5db4ff';cx.fillRect(x,y,1,1);}
T('FIN DEL VIAJE',W/2,16,{align:'center',size:12,color:'#ffd166',shadow:'#b8456c'});T('(por ahora)',W/2,34,{align:'center',color:'#b9b3d9'});
['UNIVERSIDAD','CALI','PEREIRA','MEDELLÍN'].forEach((n,i)=>{T((i+1)+'. '+n,W/2,54+i*12,{align:'center',color:'#5fd38d'});});
const a=S.tot.el,b=S.tot.ella,bw=Math.floor((W-24)/2);box(8,108,bw,30,'#2b2752');box(16+bw,108,bw,30,'#2b2752');T('ÉL '+Math.round(a),8+bw/2,119,{align:'center',color:'#5fd38d'});T('ELLA '+Math.round(b),16+bw*1.5,119,{align:'center',color:'#ff6b9d'});
TW(a>b?'Veredicto: Panguano queda perdonado por todas sus panguanadas. Ella le debe un premio.':b>a?'Veredicto: ganó Novia. Ella escoge el castigo del Panguano.':'Veredicto: empate. Se deben un viaje nuevo.',12,146,Math.floor((W-24)/8),{lh:10,color:'#ffd166'});
const gy=Math.round(H*0.62);drawChar('ella',W/2-46,gy-40,{face:'happy',arms:'hug'});drawChar('el',W/2-20,gy-40,{flip:true,face:'happy',arms:'up'});cx.drawImage(chSpr(0,false,true),W/2+2,gy-8);
TW('Gracias por recorrer este mapa conmigo. Cada ciudad fue mejor contigo. Te amo.',12,gy+28,Math.floor((W-24)/8),{lh:10,color:'#fff7e6'});
btn(W/2-60,H-28,120,22,'VOLVER AL MAPA','final-home',{color:'#5db4ff',shadow:'#2a6fa8'});}

/* ---- iluminación por capítulo ---- */
function levelLight(st){cx.save();cx.beginPath();cx.rect(0,SC.top,W,SC.floorB-SC.top);cx.clip();
if(st.ch===1){const t=lightTint();if(t){cx.fillStyle=t;cx.fillRect(0,0,W,H);}glow(L.ox+124+6,SC.wallTop+20,70,'rgba(255,209,102,A)',(st.d&&num(st.d.dark)>0)?0:0.28);glow(L.ox+56,SC.wallTop+10,60,'rgba(255,209,102,A)',0.22);}
else if(st.ch===2){if(L.flashT===undefined)L.flashT=0;if(now>L.flashT&&Math.random()<0.004){L.flashT=now+180;L.flashNext=now+180;}if(L.flashT>now){cx.fillStyle='rgba(255,255,255,'+(0.35*(L.flashT-now)/180).toFixed(2)+')';cx.fillRect(0,0,W,H);}}
else if(st.ch===3){sunRays(W*0.6,SC.wallTop-10,SC.floorB-SC.wallTop+10,0.10);cx.fillStyle='rgba(255,230,160,0.08)';cx.fillRect(0,0,W,H);}
else if(st.ch===4){cx.fillStyle='rgba(255,150,90,0.12)';cx.fillRect(0,0,W,H);glow(W-30,SC.wallTop+10,90,'rgba(255,200,120,A)',0.35);}
cx.restore();}
/* ---- render ---- */
let lastT=0;
function render(t){now=performance.now();const dt=Math.min(0.05,(t-lastT)/1000||0);lastT=t;UI=[];cx.fillStyle='#120f1f';cx.fillRect(0,0,W,H);L.ox=Math.floor((W-SC.sw)/2);layoutScene();
const st=state();let key=S.view;if(S.view==='game'&&st)key+='|'+st.id+'|'+st.ph+'|'+(st.sub==='intro'?'i':'p');
if(key!==L.lastKey){const was=L.lastKey;L.lastKey=key;L.seen={};L.fb=null;L.bubble=null;L.brT0=now;L.cd=[0,0,0];L.typed='';FX=[];L.fade=now;if(S.view==='game'&&st&&!/game/.test(was)){L.banner=now+2200;L.bannerT=CH[st.ch].name;L.bannerN=st.ch;}}
if(S.view==='world'){if(S.practice){const d=MAP.doors[(S.unl||1)-1];BOTP={x:d.x+1,y:d.y+1,d:'up'};}P.step(dt);}
MUSIC.play(S.view==='title'||S.view==='pick'?'title':S.view==='world'?'world':S.view==='trip'?'trip':S.view==='final'?'end':(st&&st.ph==='end')?'end':'level');
if(S.view==='title')screenTitle();else if(S.view==='pick')screenPick();else if(S.view==='world')screenWorld();else if(S.view==='trip'&&S.trip)screenTrip();else if(S.view==='final')screenFinal();
else if(S.view==='game'&&st){hud(st);const I=inputs();
if(st.ph==='end')screenEnd(st);
else if(st.sub==='intro'){const su=CH[st.ch].setup[st.ph];if(su)su();else CH[st.ch].qbg();introCard(st);}
else{PR[st.ph](st,I);levelLight(st);resultBox(st);}}
else{cx.fillStyle='#1d1a33';cx.fillRect(0,0,W,H);T('Esperando…',W/2,H/2,{align:'center'});}
FX=FX.filter(f=>{const k=(now-f.t0)/f.life;if(k>=1){if(f.then)f.then();if(f.loop){f.t0=now;return true;}return false;}cx.save();f.draw(k);cx.restore();return true;});
if(L.banner>now){const k=(L.banner-now)/2200;cx.fillStyle='#120f1f';cx.fillRect(0,0,W,40);cx.fillRect(0,H-40,W,40);const a=k>0.85?(1-k)/0.15:k<0.2?k/0.2:1;cx.globalAlpha=a;cx.fillStyle='rgba(18,15,31,0.85)';cx.fillRect(0,H/2-26,W,52);T('CAPÍTULO '+L.bannerN,W/2,H/2-18,{align:'center',color:'#ff6b9d'});T(L.bannerT,W/2,H/2-2,{align:'center',size:12,color:'#ffd166',shadow:'#b8456c'});cx.globalAlpha=1;}
const fk=(now-L.fade)/350;if(fk<1){cx.fillStyle='rgba(18,15,31,'+(1-fk)+')';cx.fillRect(0,0,W,H);}
requestAnimationFrame(render);}

/* ---- input ---- */
function interact(){if(S.view==='trip'){if(S.trip&&(now-S.trip.t0)/S.trip.dur>=0.92)finishTrip();return;}
if(L.msg){L.msg=null;snd('blip');return;}
if(P.lvlNear){const lv=LEVELS[P.lvlNear.lvl-1];if(lv.id<=S.unl){S.inp.lvl=lv.id;snd('ok');pub();}else msg(lv.name+': primero terminen '+LEVELS[S.unl-1].name.toLowerCase()+'. El viaje sigue en orden.');return;}
const f=P.facing();const o=MAP.objs.find(o=>o.k==='sign'&&o.x===f.x&&o.y===f.y);if(o){msg(o.text);snd('blip');return;}
const pp=peerPos();if(pp&&pp.x===f.x&&pp.y===f.y){msg(S.practice?'El robot te saluda. ¡Hola!':NAMES[other(S.role)]+' está aquí contigo. ¡Hola!');snd('heart');heart(f.x*TS+4-cam.x,f.y*TS-10-cam.y);}}
function act(a){const st=state();
if(a.startsWith('pad-')){P.held=a.slice(4);return;}
if(a==='A'){interact();return;}
if(a==='tripskip'){if(S.trip)S.trip.t0=now-0.92*S.trip.dur;return;}
if(a==='tripend'){if(S.trip)finishTrip();return;}
if(a==='final-home'){S.view='world';P.init();S.inp=newInp(null);S.inp.pos=P.pos();pub();return;}
if(a==='sala'){if(window.PANG_NEWROOM)window.PANG_NEWROOM();return;}
if(a==='go-title'){S.view='title';}
else if(a==='snd'){S.snd=!S.snd;snd('blip');}
else if(a==='go-pick'){S.view='pick';if(S.practice){S.practice=false;S.G=null;}S.role=null;S.inp=newInp(null);pub();}
else if(a==='pick-el'||a==='pick-ella'){const r=a.slice(5);if(taken(r))return;S.role=r;S.inp=newInp(null);P.init();S.inp.pos=P.pos();S.view='world';snd('ok');pub();}
else if(a==='prac'){S.practice=!S.practice;S.G=null;S.inp=newInp(null);S.inp.pos=P.pos();pub();}
else if(a==='home'){if(isHost()&&st&&st.ph==='end'){const ch=st.ch;S.unl=Math.max(S.unl,Math.min(4,ch+1));save();S.G=null;S.inp=newInp(null);pub();if(ch<4)startTrip(ch);else S.view='final';}}
else if(!st||S.view!=='game')return;
else if(a==='ok'){S.inp.ok=st.ph;snd('blip');pub();}
else if(st.sub!=='play')return;
else if(a==='tap'){if(st.ph==='c4'){if(L.cd[1]>now)return;L.cd[1]=now+1500;}S.inp.n++;pub();}
else if(a==='k'){S.inp.k++;snd('ok');pub();}
else if(a==='breath'){const t=(now-L.brT0)%2400,beat=Math.floor((now-L.brT0)/2400);const good=Math.abs(t-1200)<=330&&S.inp.b!==beat;if(good)S.inp.b=beat;S.inp.a[good?0:1]++;L.fb={ok:good,t:now};snd(good?'ok':'bad');pub();}
else if(a==='a0'||a==='a1'||a==='a2'){const i=+a[1];if(L.cd[i]>now)return;L.cd[i]=now+(st.ph==='z4'?2500:st.ph==='m3'?500:1500);S.inp.a[i]++;snd('tap');pub();}
else if(a[0]==='t'&&a.length===2){if(st.ph==='c4'){if(L.cd[0]>now)return;L.cd[0]=now+800;}S.inp.tool=+a[1];S.inp.k++;snd('tap');pub();}
else if(a.startsWith('q-')){if(S.inp.q===null||S.inp.q===undefined){S.inp.q=a.slice(2);snd('blip');pub();}}
else if(a.startsWith('lane')){S.inp.a[0]=+a[4];snd('blip');pub();}
else if(a==='up'||a==='down'){let dir=a==='up'?-1:1;if(st.ph==='m3'&&S.role==='el'&&num((st.d||{}).inv)>0)dir=-dir;S.inp.a[0]=clamp(num(S.inp.a[0])+dir,0,2);snd('blip');pub();}
else if(a.startsWith('spd')){S.inp.a[0]=+a[3];snd('blip');pub();}
else if(a[0]==='d'&&a.length===2){let t=L.typed||'';if(a[1]==='x')t=t.slice(0,-1);else if(t.length<4)t+=a[1];L.typed=t;snd('blip');if(t.length===4){S.inp.q=t;pub();}}}
function pt(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
function findUI(p){for(let i=UI.length-1;i>=0;i--){const u=UI[i];if(p.x>=u.x&&p.x<=u.x+u.w&&p.y>=u.y&&p.y<=u.y+u.h)return u;}return null;}
const ptrs={};
cv.addEventListener('pointerdown',e=>{e.preventDefault();ensureAudio();const p=pt(e);const u=findUI(p);if(!u)return;ptrs[e.pointerId]=u.act;pressed=u.act;act(u.act);});
cv.addEventListener('pointermove',e=>{if(!(e.pointerId in ptrs))return;const a=ptrs[e.pointerId];if(!a.startsWith('pad-'))return;const u=findUI(pt(e));if(u&&u.act.startsWith('pad-')&&u.act!==a){ptrs[e.pointerId]=u.act;P.held=u.act.slice(4);}});
const up=e=>{const a=ptrs[e.pointerId];delete ptrs[e.pointerId];if(a&&a.startsWith('pad-')&&!Object.values(ptrs).some(v=>v.startsWith('pad-')))P.held=null;pressed=null;};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('keydown',e=>{const m={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down'}[e.key];if(m&&S.view==='world'){P.held=m;e.preventDefault();}if((e.key==='Enter'||e.key===' '||e.key==='z')&&(S.view==='world'||S.view==='trip')){interact();e.preventDefault();}});
addEventListener('keyup',e=>{const m={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',d:'right',w:'up',s:'down'}[e.key];if(m&&P.held===m)P.held=null;});
cv.addEventListener('contextmenu',e=>e.preventDefault());

/* ---- boot ---- */
function boot(d){if(d&&(d.role==='el'||d.role==='ella')){S.role=d.role;P.init();if(d.pos){P.tx=clamp(num(d.pos.x),0,MW-1);P.ty=clamp(num(d.pos.y),0,MH-1);P.x=P.tx*TS;P.y=P.ty*TS;}S.inp.pos=P.pos();S.view='world';}
setInterval(loop,100);requestAnimationFrame(render);
(async()=>{try{const use=window.claude&&window.claude.use;if(!use)return;const r=await window.claude.use('room');if(!r)return;S.room=r;r.onPeers(ch=>{S.peers=ch.peers;},()=>{S.room=null;S.peers=[];});pub();}catch(e){}})();}
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({role:S.role,pos:P.pos()}));
const start=()=>{if(hot&&hot.ready)hot.ready(boot);else boot((hot&&hot.data)||{});};
if(document.fonts&&document.fonts.load)document.fonts.load('8px "Press Start 2P"').then(start,start);else start();
