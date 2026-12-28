/* ================= CAPÍTULO 2: CALI (el aguacero) ================= */
Object.assign(INTRO,{
c1:{t:'LA DECISIÓN',s:'Centro comercial en Cali. Afuera se nubla. Panguano ya pidió el Uber… ¿qué va a hacer?',el:'Elige qué hacer. Ella apuesta en secreto qué vas a escoger.',ella:'Apuesta: ¿qué va a hacer él? Si adivinas, ganas puntos.'},
c2:{t:'LA CARRERA',s:'Salieron… y se vino el aguacero. ¡Corran a buscar el Uber!',el:'Toca SALTAR para esquivar charcos y carros. Las bolsas y cartones los tapan un rato.',ella:'Toca SALTAR para esquivar charcos y carros. Las bolsas y cartones los tapan un rato.'},
c3:{t:'¿DÓNDE ESTÁ EL UBER?',s:'Entre la lluvia todos los carros se parecen. Ella tiene el celular, él mira la calle.',el:'Ella te dice el color y la placa. Toca el carro correcto.',ella:'Tú ves el mapa: dile a él el color y la placa del Uber. Si el conductor cancela, pídelo de nuevo.'},
c4:{t:'EL REGAÑO',s:'Empapados los dos. Ella se desquita.',el:'Cambia de carril para esquivar lo que te lanza. Pide PERDÓN para sumar puntos.',ella:'Lánzale gotas y sombrillas rotas al carril donde esté. Cada golpe suma.'}});
const C1OPT=['Esperar adentro','Salir cuando llegue','Salir ya mismo'];
const CCOL=[['Gris','#9a9aa6'],['Rojo','#ff5d5d'],['Azul','#5db4ff'],['Blanco','#f3f0e6'],['Negro','#2b2752'],['Amarillo','#ffd166']];
function plate(){const L='ABCDEFGHJKLMNPRSTUVWXYZ';return L[Math.floor(Math.random()*23)]+L[Math.floor(Math.random()*23)]+L[Math.floor(Math.random()*23)]+'-'+(100+Math.floor(Math.random()*900));}
PH.c1={init(G){G.d={ae:null,aa:null};},
play(G,e,a,dt){const v=x=>['0','1','2'].includes(x);if(v(e.q)&&v(a.q)){G.d.ae=e.q;G.d.aa=a.q;if(e.q===a.q){G.sc.ella+=50;done(G,'¡Ella lo conoce! Adivinó: "'+C1OPT[+e.q]+'". +50 para ella. Y claro… salieron. Empezó a llover.',5);}else{G.sc.el+=30;done(G,'Impredecible: él eligió "'+C1OPT[+e.q]+'". +30 para él. Y claro… salieron. Empezó a llover.',5);}}},
bot(G,r,dt){if(bt.t>=2&&!B.q)B.q=String(Math.floor(Math.random()*3));}};
PH.c2={init(G){G.tl=22;const objs=[];let x=150;const ks=['charco','carro','charco','bolsa','charco','carro','carton','charco','carro','hoja','charco','charco','carro','bolsa','charco','carro'];for(let i=0;i<16;i++){x+=50+Math.random()*45;objs.push({x,k:ks[i],done:false});}G.d={moj:0,objs,jump:{el:0,ella:0},lj:{el:0,ella:0},shield:0,chUsed:false,lk:0,hits:0,gets:0};},
play(G,e,a,dt){const d=G.d,sp=58;G.tl-=dt;G.clock+=dt;d.shield=Math.max(0,d.shield-dt);
[['el',e],['ella',a]].forEach(([r,x])=>{const n=num(x.n);if(n>d.lj[r]){d.lj[r]=n;if(d.jump[r]<=0)d.jump[r]=0.7;}d.jump[r]=Math.max(0,d.jump[r]-dt);});
const k=num(e.k)+num(a.k);if(k>d.lk){d.lk=k;if(!d.chUsed){d.chUsed=true;d.shield=8;}}
d.objs.forEach(o=>{o.x-=sp*dt;if(o.done)return;[['el',66],['ella',42]].forEach(([r,px])=>{if(o.done)return;if(Math.abs(o.x-px)<7){const air=d.jump[r]>0.12&&d.jump[r]<0.62;if(o.k==='charco'||o.k==='carro'){if(!air){o.done=true;o.hit=r;if(d.shield<=0){d.moj=clamp(d.moj+12,0,100);d.hits++;}}}else{o.done=true;o.got=r;d.shield=Math.max(d.shield,3);d.moj=clamp(d.moj-5,0,100);d.gets++;}}});});
if(G.tl<=0){const bonus=Math.round(100-d.moj);G.sc.el+=bonus;G.sc.ella+=bonus;done(G,d.moj>=70?'Llegaron como esponjas: '+Math.round(d.moj)+'% mojados.':d.moj>=35?'Mojados pero vivos: '+Math.round(d.moj)+'%.':'¡Casi secos! Solo '+Math.round(d.moj)+'% mojados.');}},
bot(G,r,dt){const px=r==='el'?66:42;const o=G.d.objs.find(o=>!o.done&&(o.k==='charco'||o.k==='carro')&&o.x>px&&o.x<px+22);if(o&&G.d.jump[r]<=0&&Math.random()<.85)B.n++;}};
PH.c3={init(G){G.d={round:0,lk:0,fbn:0,fb:'',cancel:false,la:0,lt:-1};this.cars(G.d);},
cars(d){const cs=shuffle(CCOL.slice()).slice(0,4);d.cars=cs.map(c=>({c:c[0],col:c[1],p:plate()}));d.target=Math.floor(Math.random()*4);},
play(G,e,a,dt){const d=G.d;const ra=num(a.a[0]);if(d.cancel){if(ra>d.la){d.la=ra;d.cancel=false;this.cars(d);}return;}d.la=ra;
const k=num(e.k);if(k>d.lk){d.lk=k;const t=clamp(Math.floor(num(e.tool)),0,3);d.lt=t;if(t===d.target){G.sc.el+=40;G.sc.ella+=40;d.round++;d.fb='ok';d.fbn++;if(d.round>=3)done(G,'¡Ese era! Se subieron empapados… pero se subieron.');else{this.cars(d);if(d.round===1)d.cancel=true;}}else{G.clock+=5;d.fb='bad';d.fbn++;}}},
bot(G,r,dt){const d=G.d;if(r==='ella'){if(d.cancel&&bt.t>=1.5){bt.t=0;B.a[0]++;}}else if(!d.cancel&&bt.t>=3.5){bt.t=0;B.tool=Math.random()<.8?d.target:Math.floor(Math.random()*4);B.k++;}}};
PH.c4={init(G){G.tl=15;G.d={drops:[],lk:0,ln:0,hits:0,dodge:0,sorry:0,lane:1};},
play(G,e,a,dt){const d=G.d;G.tl-=dt;G.clock+=dt;d.lane=clamp(Math.floor(num(e.a[0])),0,2);
const k=num(a.k);if(k>d.lk){d.lk=k;d.drops.push({lane:clamp(Math.floor(num(a.tool)),0,2),t:1.1,k:Math.random()<.3?'somb':'gota'});}
const n=num(e.n);if(n>d.ln){d.ln=n;G.sc.el+=3;d.sorry++;}
d.drops.forEach(o=>{o.t-=dt;if(o.t<=0&&!o.done){o.done=true;if(o.lane===d.lane){o.hit=true;d.hits++;G.sc.ella+=10;}else{d.dodge++;G.sc.el+=5;}}});
d.drops=d.drops.filter(o=>o.t>-0.6);
if(G.tl<=0)done(G,d.hits>d.dodge?'Ella lo empapó más todavía: '+d.hits+' golpes.':'Panguano esquivó casi todo y pidió perdón '+d.sorry+' veces.');},
bot(G,r,dt){if(r==='ella'){if(bt.t>=1){bt.t=0;B.tool=Math.floor(Math.random()*3);B.k++;}}else{if(bt.t>=0.9){bt.t=0;B.a[0]=Math.floor(Math.random()*3);if(Math.random()<.4)B.n++;}}}};

/* ---- Cali art ---- */
function caliSpr(name){if(SPR[name])return SPR[name];let c;
if(name==='cristo')c=mk(40,34,R=>{R(0,22,40,12,'#3f9a52');R(6,18,28,6,'#4fb35a');R(17,14,6,6,'#9a9aa6');R(18,2,4,12,'#f3f0e6');R(12,5,16,2,'#f3f0e6');R(19,0,2,3,'#f3f0e6');});
else if(name==='torre')c=mk(16,70,R=>{R(6,0,4,20,'#ff5d5d');R(6,4,4,2,'#f3f0e6');R(6,12,4,2,'#f3f0e6');R(4,20,8,6,'#9a9aa6');R(3,26,10,44,'#cfd8dc');for(let y=30;y<68;y+=6)R(5,y,6,2,'#5db4ff');});
else if(name==='ermita')c=mk(30,54,R=>{R(2,30,26,24,'#f3f0e6');R(10,10,10,20,'#f3f0e6');R(12,0,6,12,'#5db4ff');R(14,-2,2,4,'#ffd166');R(4,34,4,8,'#5db4ff');R(22,34,4,8,'#5db4ff');R(12,40,6,14,'#6b4a3a');R(13,14,4,6,'#5db4ff');R(0,30,30,2,'#b9b9c6');});
else if(name==='gato')c=mk(22,24,R=>{R(2,8,16,12,'#ff8c42');R(4,4,4,5,'#ff8c42');R(12,4,4,5,'#ff8c42');R(6,10,2,2,'#1c1a22');R(12,10,2,2,'#1c1a22');R(9,13,2,1,'#1c1a22');R(16,12,5,3,'#ff8c42');R(18,8,3,5,'#ff8c42');R(0,20,22,4,'#9a9aa6');R(5,15,10,1,'#d9682a');});
else if(name==='car')c=mk(44,22,R=>{R(2,8,40,9,'#ff5d5d');R(10,2,22,8,'#ff5d5d');R(12,3,8,5,'#9ec8e8');R(22,3,8,5,'#9ec8e8');R(0,10,4,5,'#ffd166');R(40,10,4,4,'#ff8c42');R(6,15,8,7,'#1c1a22');R(30,15,8,7,'#1c1a22');R(8,17,4,3,'#9a9aa6');R(32,17,4,3,'#9a9aa6');});
else if(name==='puddle')c=mk(20,6,R=>{R(2,1,16,4,'#5db4ff');R(0,2,20,2,'#5db4ff');R(4,2,6,1,'#9ec8e8');},false);
else if(name==='bolsa')c=mk(14,16,R=>{R(2,4,10,12,'#f3f0e6');R(4,0,2,5,'#f3f0e6');R(8,0,2,5,'#f3f0e6');R(4,8,6,4,'#5db4ff');});
else if(name==='carton')c=mk(18,14,R=>{R(0,0,18,14,'#c9955a');R(2,2,14,10,'#e0b070');R(4,5,10,1,'#8a5a3a');R(4,8,8,1,'#8a5a3a');});
else if(name==='hoja')c=mk(18,14,R=>{R(2,4,14,6,'#3f9a52');R(0,6,18,3,'#3f9a52');R(6,2,8,2,'#4fb35a');R(8,6,6,1,'#2f7a40');R(0,13,4,1,'#8a5a3a');});
else if(name==='umbrella')c=mk(26,22,R=>{R(2,6,22,4,'#ff6b9d');R(5,3,16,3,'#ff6b9d');R(9,0,8,3,'#ff6b9d');R(12,10,2,12,'#1c1a22');R(14,20,3,2,'#1c1a22');R(7,6,4,2,'#ffd166');R(15,6,4,2,'#ffd166');});
else if(name==='gota')c=mk(8,12,R=>{R(3,0,2,4,'#5db4ff');R(2,4,4,4,'#5db4ff');R(1,6,6,4,'#5db4ff');R(2,10,4,2,'#5db4ff');R(2,6,1,2,'#9ec8e8');});
else if(name==='somb')c=mk(20,16,R=>{R(2,4,16,3,'#2b2752');R(5,1,10,3,'#2b2752');R(0,7,4,2,'#2b2752');R(16,7,4,2,'#2b2752');R(9,7,2,9,'#1c1a22');R(12,0,6,4,'#6b668f');});
else if(name==='phone')c=mk(60,90,R=>{R(0,0,60,90,'#1c1a22');R(3,6,54,78,'#f3f0e6');R(24,2,12,2,'#6b668f');});
else if(name==='mall')c=mk(192,100,R=>{R(0,0,192,100,'#d9d9de');for(let x=8;x<192;x+=24)R(x,10,16,80,'#9ec8e8');R(0,0,192,8,'#5db4ff');R(60,2,72,12,'#2b2752');R(64,4,64,8,'#ffd166');});
SPR[name]=c;return c;}
function caliSky(rain){const g=cx.createLinearGradient?null:null;cx.fillStyle=rain?'#4a4f6b':'#8fd3ff';cx.fillRect(0,SC.wallTop-20,W,SC.floorY-SC.wallTop+20);}
function caliBuildings(off,rain){const base=SC.floorY-30,ox=L.ox;const cols=rain?['#5a5f80','#50557a','#464b70']:['#c9b7e0','#b9a6d6','#a894c8'];
for(let i=0;i<8;i++){const x=((i*54-off*0.3)%(W+60)+W+60)%(W+60)-60,h=40+(i*37)%50,w=36+(i*13)%20;cx.fillStyle=cols[i%3];cx.fillRect(Math.round(x),base-h,w,h);cx.fillStyle=rain?'#ffd166':'#fff7e6';for(let yy=base-h+6;yy<base-6;yy+=10)for(let xx=x+4;xx<x+w-4;xx+=8)if((i+yy+xx)%3)cx.fillRect(Math.round(xx),yy,3,4);}
const lx=((-off*0.15)%(W+200)+W+200)%(W+200)-100;cx.drawImage(caliSpr('cristo'),Math.round(lx),base-80);cx.drawImage(caliSpr('torre'),Math.round(lx+70),base-96);cx.drawImage(caliSpr('ermita'),Math.round(lx+110),base-66);
cx.fillStyle=rain?'#3a3f5c':'#9a9aa6';cx.fillRect(0,base-30,W,30);cx.fillStyle=rain?'#2f3350':'#6b6b80';cx.fillRect(0,base-2,W,2);}
function rainFx(dens){cx.strokeStyle='rgba(157,214,255,0.7)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<dens;i++){const x=((i*37+now/4)%(W+40))-20,y=((i*53+now/2.2)%(SC.floorB-SC.wallTop+20))+SC.wallTop-20;cx.moveTo(x,y);cx.lineTo(x-3,y+8);}cx.stroke();}
function caliStreet(off,rain){caliSky(rain);caliBuildings(off,rain);
cx.fillStyle=rain?'#6b6b80':'#cfd8dc';cx.fillRect(0,SC.floorY-30,W,30);cx.fillStyle=rain?'#4a4a5e':'#9a9aa6';cx.fillRect(0,SC.floorY-30,W,2);
cx.fillStyle='#3a3a4a';cx.fillRect(0,SC.floorY,W,SC.floorB-SC.floorY);cx.fillStyle='#ffd166';for(let x=((-off)%40+40)%40-40;x<W;x+=40)cx.fillRect(Math.round(x),SC.floorY+20,20,2);
cx.fillStyle='#b9b9c6';for(let x=((-off)%24+24)%24-24;x<W;x+=24)cx.fillRect(Math.round(x),SC.floorY-30,12,1);}
function runner(who,x,y,jump,o){o=o||{};const f=((now/110)|0)%2+1;const h=jump>0?Math.round(Math.sin(Math.PI*(0.7-jump)/0.7)*26):0;drawChar(who,x,y-h,{legs:jump>0?1:f,arms:'fwd',face:o.face||'n'});if(jump>0){cx.fillStyle='rgba(255,255,255,0.5)';cx.fillRect(x+14,y+56,12,2);}}

PR.c1=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;
sceneClip(()=>{cx.fillStyle='#e8e4f0';cx.fillRect(0,SC.wallTop,W,SC.floorY-SC.wallTop);cx.drawImage(caliSpr('mall'),ox,SC.wallTop);
cx.fillStyle='#4a4f6b';cx.fillRect(0,SC.wallTop,W,SC.wallTop>0?14:0);
cx.fillStyle='#cfd8dc';cx.fillRect(0,SC.floorY-30,W,30);for(let y=SC.floorY-30;y<SC.floorB;y+=10){cx.fillStyle=((y/10)|0)%2?'#e8e4da':'#d9d9de';cx.fillRect(0,y,W,10);}
rainFx(40);
const f=((now/400)|0)%2;drawChar('ella',ox+36,SC.charY+bob(),{face:play?'n':'happy',legs:0});drawChar('el',ox+106,SC.charY,{flip:true,face:'n',arms:'fwd'});cx.drawImage(caliSpr('phone'),ox+96,SC.charY+18,14,22);cx.drawImage(chSpr(0,false,false),ox+80,SC.floorB-26);
if(st.sub==='done'){bubble(ox+126,SC.charY-6,C1OPT[+d.ae]||'…',{n:10});bubble(ox+56,SC.charY-6,C1OPT[+d.aa]||'…',{n:10});}else{bubble(ox+126,SC.charY-6,'Mmm…');bubble(ox+56,SC.charY-6,'¿Qué hará?');}});
panel();const mine=S.inp.ph==='c1'?S.inp.q:null;T(me==='el'?'¿QUÉ HACES?':'¿QUÉ VA A HACER ÉL?',W/2,SC.panelY+5,{align:'center',color:'#ff6b9d'});
const bh=Math.floor((H-SC.panelY-30)/3)-4;C1OPT.forEach((o,i)=>{btn(8,SC.panelY+18+i*(bh+4),W-16,bh,o,'q-'+i,{color:mine===String(i)?'#ffd166':(me==='el'?'#5fd38d':'#ff6b9d'),shadow:me==='el'?'#2f8f58':'#b8456c',disabled:!play||!!mine});});
if(mine&&play)T('Esperando a '+NAMES[other(me)]+'…',W/2,H-10,{align:'center',color:'#b9b3d9'});};
PR.c2=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const off=play?(22-num(st.tl))*58:0;const jump=d.jump||{},shield=num(d.shield)>0;
const hits=num(d.hits),gets=num(d.gets);if(L.seen.hi!==undefined&&hits>L.seen.hi){pop(ox+60,SC.charY-10,'¡SPLASH!','#5db4ff');snd('bad');L.shake=now+300;}L.seen.hi=hits;if(L.seen.ge!==undefined&&gets>L.seen.ge){pop(ox+60,SC.charY-10,'¡TAPADOS!','#5fd38d');snd('ok');}L.seen.ge=gets;
const sh=L.shake>now?Math.round(Math.sin(now/20)*2):0;
sceneClip(()=>{cx.save();cx.translate(0,sh);caliStreet(off,true);
(d.objs||[]).forEach(o=>{const x=ox+num(o.x);if(x<-40||x>W+40)return;if(o.k==='charco'){cx.drawImage(caliSpr('puddle'),Math.round(x-10),SC.floorY+22);if(o.hit){}}else if(o.k==='carro'){cx.drawImage(caliSpr('car'),Math.round(x-22),SC.floorY-4);if(!o.done){cx.fillStyle='rgba(157,214,255,0.8)';cx.fillRect(Math.round(x-30),SC.floorY+8+Math.round(Math.sin(now/60)*3),6,2);}}else if(!o.done)cx.drawImage(caliSpr(o.k),Math.round(x-8),SC.floorY-16+Math.round(Math.sin(now/200+x)*3));});
runner('ella',ox+22,SC.charY,num(jump.ella),{face:shield?'happy':'scared'});runner('el',ox+46,SC.charY,num(jump.el),{face:shield?'happy':'scared'});
cx.drawImage(chSpr(((now/120)|0)%2+1,false,false),ox+6,SC.floorB-26);
if(shield){cx.drawImage(caliSpr('umbrella'),ox+34,SC.charY-26);cx.drawImage(caliSpr('umbrella'),ox+10,SC.charY-20);}
rainFx(70);cx.restore();});
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s',W/2,SC.panelY+4,{align:'center',size:10,color:'#ffd166'});
meter(8,SC.panelY+18,W-16,14,num(d.moj)/100,'#5db4ff','MOJADOS '+Math.round(num(d.moj))+'%');
btn(8,SC.panelY+38,W-16,H-SC.panelY-72,'¡SALTAR!','tap',{color:'#5fd38d',shadow:'#2f8f58',size:14,disabled:!play});
btn(8,H-30,W-16,24,d.chUsed?'CHARLOTTE YA AYUDÓ':'SOMBRILLA DE CHARLOTTE','k',{color:'#ffd166',shadow:'#c79a4a',disabled:!play||!!d.chUsed});};
PR.c3=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const cars=Array.isArray(d.cars)?d.cars:[],tg=clamp(Math.floor(num(d.target)),0,3),rd=clamp(Math.floor(num(d.round)),0,2);
const fbn=num(d.fbn);if(L.seen.f!==undefined&&fbn>L.seen.f){L.fb={ok:d.fb==='ok',t:now};snd(d.fb==='ok'?'ok':'bad');}L.seen.f=fbn;
sceneClip(()=>{caliStreet(0,true);cars.forEach((c,i)=>{const x=ox+8+i*46;cx.drawImage(carSpr(c.col),x,SC.floorY-6);T(String(c.p||''),x+22,SC.floorY+18,{align:'center',color:'#fff7e6',shadow:'#120f1f'});});
drawChar('ella',ox+10,SC.charY-50,{face:'n'});drawChar('el',ox+140,SC.charY-50,{flip:true,face:'scared',arms:'fwd'});cx.drawImage(chSpr(0,false,false),ox+60,SC.charY-20);
if(L.fb&&L.fb.t+1200>now)T(L.fb.ok?'¡ESE ES!':'¡NO ES! +5 min',W/2,SC.wallTop+20,{align:'center',color:L.fb.ok?'#5fd38d':'#ff5d5d',shadow:'#120f1f'});
if(S.practice&&me==='el'&&play&&!d.cancel&&cars[tg])bubble(ox+30,SC.charY-54,'Es el '+cars[tg].c.toLowerCase()+' '+cars[tg].p,{n:12});
if(d.cancel)bubble(ox+30,SC.charY-54,'¡Canceló!');rainFx(50);});
panel();T('INTENTO '+(rd+1)+' DE 3',W/2,SC.panelY+5,{align:'center',color:'#ffd166'});
if(me==='ella'){const pw=Math.min(150,W-16),px=(W-pw)/2,ph=H-SC.panelY-22;box(px,SC.panelY+16,pw,ph,'#f3f0e6','#1c1a22');cx.fillStyle='#bfe3b4';cx.fillRect(px+6,SC.panelY+22,pw-12,Math.max(20,ph-70));cx.fillStyle='#e2c391';cx.fillRect(px+6,SC.panelY+34,pw-12,6);cx.fillRect(px+pw/2-3,SC.panelY+22,6,Math.max(20,ph-70));
if(cars[tg]){cx.drawImage(carSpr(cars[tg].col),px+pw/2-22,SC.panelY+28,44,22);
if(d.cancel){T('EL CONDUCTOR',px+pw/2,SC.panelY+ph-44,{align:'center',color:'#ff5d5d'});T('CANCELÓ',px+pw/2,SC.panelY+ph-33,{align:'center',color:'#ff5d5d'});btn(px+8,SC.panelY+ph-20,pw-16,20,'PEDIR DE NUEVO','a0',{color:'#5fd38d',shadow:'#2f8f58',disabled:!play});}
else{T('TU UBER:',px+8,SC.panelY+ph-44,{color:'#120f1f'});T(cars[tg].c.toUpperCase(),px+8,SC.panelY+ph-33,{color:'#2b2752'});T('PLACA '+cars[tg].p,px+8,SC.panelY+ph-22,{color:'#2b2752'});T('díselo a él',px+8,SC.panelY+ph-11,{color:'#6b668f'});}}}
else{const bw=Math.floor((W-24)/2),bh=Math.floor((H-SC.panelY-24)/2)-4;cars.forEach((c,i)=>{const x=8+(i%2)*(bw+8),y=SC.panelY+16+((i/2)|0)*(bh+4);btn(x,y,bw,bh,'','t'+i,{color:'#383369',shadow:'#1a1733',disabled:!play||!!d.cancel});cx.drawImage(carSpr(c.col),x+bw/2-16,y+3,32,16);T(c.c.toUpperCase(),x+bw/2,y+bh-20,{align:'center'});T(String(c.p),x+bw/2,y+bh-10,{align:'center',color:'#b9b3d9'});});
if(d.cancel)T('Ella pide otro…',W/2,H-10,{align:'center',color:'#b9b3d9'});}};
function carSpr(col){const k='car'+col;if(SPR[k])return SPR[k];return SPR[k]=mk(44,22,R=>{R(2,8,40,9,col);R(10,2,22,8,col);R(12,3,8,5,'#9ec8e8');R(22,3,8,5,'#9ec8e8');R(0,10,4,5,'#ffd166');R(40,10,4,4,'#ff8c42');R(6,15,8,7,'#1c1a22');R(30,15,8,7,'#1c1a22');R(8,17,4,3,'#9a9aa6');R(32,17,4,3,'#9a9aa6');});}
PR.c4=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const lane=clamp(Math.floor(num(d.lane)),0,2),ly=[SC.charY-34,SC.charY-12,SC.charY+10];
const hits=num(d.hits),dodge=num(d.dodge),sorry=num(d.sorry);if(L.seen.hi!==undefined&&hits>L.seen.hi){pop(ox+150,ly[lane]-10,'¡PLAF!','#5db4ff');snd('bad');}L.seen.hi=hits;if(L.seen.do!==undefined&&dodge>L.seen.do){pop(ox+150,ly[lane]-10,'¡UY!','#5fd38d');snd('blip');}L.seen.do=dodge;
if(L.seen.so!==undefined&&sorry>L.seen.so){L.bubble={t:now+1200,text:'¡Perdón mi amor!'};snd('heart');}L.seen.so=sorry;
sceneClip(()=>{caliStreet(0,true);cx.fillStyle='rgba(255,255,255,0.08)';[0,1,2].forEach(i=>cx.fillRect(ox+100,ly[i]+40,90,16));
drawChar('ella',ox+10,SC.charY-12,{face:'angry',arms:'fwd'});cx.drawImage(chSpr(0,false,false),ox+40,SC.floorB-26);
(d.drops||[]).forEach(o=>{const k=1-clamp(num(o.t),0,1.1)/1.1;const x=ox+48+k*100,y=ly[o.lane]+30-Math.sin(k*Math.PI)*40;if(num(o.t)>0)cx.drawImage(caliSpr(o.k==='somb'?'somb':'gota'),Math.round(x),Math.round(y));});
drawChar('el',ox+130,ly[lane],{flip:true,face:'scared'});if(L.bubble&&L.bubble.t>now)bubble(ox+150,ly[lane]-6,L.bubble.text);rainFx(40);});
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s · GOLPES '+hits,W/2,SC.panelY+4,{align:'center',color:'#ffd166'});
const names=['ARRIBA','MEDIO','ABAJO'],bh=Math.floor((H-SC.panelY-50)/3)-3;
if(me==='ella'){names.forEach((n,i)=>btn(8,SC.panelY+18+i*(bh+3),W-16,bh,'LANZAR '+n,'t'+i,{color:'#ff6b9d',shadow:'#b8456c',disabled:!play||L.cd[0]>now}));}
else{const mine=S.inp.ph==='c4'?clamp(num(S.inp.a[0]),0,2):1;names.forEach((n,i)=>btn(8,SC.panelY+18+i*(bh+3),W-16,bh,n,'lane'+i,{color:mine===i?'#ffd166':'#5fd38d',shadow:'#2f8f58',disabled:!play}));
btn(8,H-26,W-16,22,'¡PERDÓN MI AMOR!','tap',{color:'#ff6b9d',shadow:'#b8456c',disabled:!play||L.cd[1]>now});}};
CH[2]={name:'CALI',order:['c1','c2','c3','c4','q'],clock:c=>Math.round(c)+' min',
setup:{c1:()=>PR.c1({sub:'intro',d:{}},inputs()),c2:()=>{sceneClip(()=>{caliStreet(0,true);runner('ella',L.ox+22,SC.charY,0,{face:'scared'});runner('el',L.ox+46,SC.charY,0,{face:'scared'});rainFx(70);});},c3:()=>{sceneClip(()=>{caliStreet(0,true);drawChar('ella',L.ox+10,SC.charY-50);drawChar('el',L.ox+140,SC.charY-50,{flip:true});rainFx(50);});},c4:()=>{sceneClip(()=>{caliStreet(0,true);drawChar('ella',L.ox+10,SC.charY-12,{face:'angry'});drawChar('el',L.ox+130,SC.charY-12,{flip:true,face:'scared'});rainFx(40);});}},
qbg(){sceneClip(()=>{caliStreet(0,false);cx.drawImage(caliSpr('gato'),L.ox+150,SC.floorY-52);drawChar('ella',L.ox+40,SC.charY+bob(),{face:'happy'});drawChar('el',L.ox+92,SC.charY-bob(),{flip:true,face:'happy'});cx.drawImage(chSpr(0,false,false),L.ox+72,SC.floorB-26);});return{el:L.ox+112,ella:L.ox+60};},
endbg(){sceneClip(()=>{caliStreet(0,false);cx.drawImage(caliSpr('gato'),L.ox+150,SC.floorY-52);drawChar('ella',L.ox+54,SC.charY+bob(),{face:'happy',arms:'hug'});drawChar('el',L.ox+80,SC.charY-bob(),{flip:true,face:'happy',arms:'up'});cx.drawImage(chSpr(0,false,true),L.ox+100,SC.floorB-28);});},
endTitle:'¡EMPAPADOS!',endLine:st=>'Mojados '+Math.round(num(st.clock))+' min'+(num(st.clock)<20?' · ¡menos que la vida real!':' · como la vida real')};
