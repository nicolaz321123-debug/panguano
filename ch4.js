/* ================= CAPÍTULO 4: MEDELLÍN (en patineta) ================= */
Object.assign(INTRO,{
m1:{t:'DESBLOQUEAR',s:'Medellín. Las patinetas eléctricas esperan, pero el código está partido en dos.',el:'Tú ves la primera mitad del código. Ella la segunda. Dígansela y escriban los 4 números.',ella:'Tú ves la segunda mitad del código. Él la primera. Dígansela y escriban los 4 números.'},
m2:{t:'EL RECORRIDO',s:'A rodar por la ciudad: huecos, conos, motos, palomas y vendedores de mango. Recojan corazones.',el:'ARRIBA y ABAJO cambian de carril. Esquiva y recoge corazones. Charlotte tiene un escudo.',ella:'ARRIBA y ABAJO cambian de carril. Esquiva y recoge corazones. Charlotte tiene un escudo.'},
m3:{t:'LA CARRERA',s:'Pique final. El que llegue más lejos gana.',el:'Toca ACELERAR sin parar y cambia de carril. Lánzale una cáscara para frenarla.',ella:'Toca ACELERAR sin parar y cambia de carril. Lánzale una cáscara… o usa tu carta: INVERTIR sus controles.'},
m4:{t:'BATERÍA BAJA',s:'Una patineta se quedó sin carga. Toca ir los dos en una sola.',el:'Tú manejas: ARRIBA y ABAJO para esquivar.',ella:'Tú controlas la velocidad: FRENA en los semáforos en rojo y ACELERA en las rampas.'}});
function mdSpr(name){if(SPR[name])return SPR[name];let c;
if(name==='metro')c=mk(56,16,R=>{R(0,2,56,12,'#f3f0e6');R(0,2,56,4,'#ff8c42');R(0,12,56,2,'#2b2752');for(let x=4;x<54;x+=10)R(x,7,6,4,'#5db4ff');R(0,4,3,8,'#2b2752');});
else if(name==='gondola')c=mk(12,16,R=>{R(5,0,2,5,'#1c1a22');R(1,5,10,10,'#5fd38d');R(2,7,8,4,'#9ec8e8');R(1,13,10,2,'#2f8f58');});
else if(name==='house')c=mk(14,14,R=>{R(0,0,14,14,'#f7f7f7');});
else if(name==='scooter')c=mk(28,18,R=>{R(2,12,20,3,'#2b2752');R(20,2,2,11,'#9a9aa6');R(17,2,8,2,'#9a9aa6');R(2,14,5,4,'#1c1a22');R(18,14,5,4,'#1c1a22');R(4,10,16,2,'#ff8c42');});
else if(name==='cono')c=mk(10,14,R=>{R(4,0,2,4,'#ff8c42');R(3,4,4,4,'#ff8c42');R(2,8,6,4,'#ff8c42');R(0,12,10,2,'#ff8c42');R(3,6,4,1,'#f3f0e6');});
else if(name==='hueco')c=mk(22,8,R=>{R(2,0,18,8,'#1c1a22');R(0,2,22,4,'#1c1a22');R(4,2,6,2,'#3d3a4d');},false);
else if(name==='moto')c=mk(26,18,R=>{R(4,8,18,5,'#ff5d5d');R(14,2,6,6,'#d9a074');R(13,0,8,3,'#2b2752');R(8,4,6,4,'#ff5d5d');R(2,12,6,6,'#1c1a22');R(18,12,6,6,'#1c1a22');R(0,6,4,2,'#ffd166');});
else if(name==='paloma')c=mk(12,10,R=>{R(3,4,7,4,'#9a9aa6');R(8,2,3,3,'#9a9aa6');R(11,3,1,1,'#ffd166');R(1,5,3,2,'#6b6b80');R(5,8,1,2,'#ff8c42');R(7,8,1,2,'#ff8c42');});
else if(name==='vendedor')c=mk(22,30,R=>{R(0,16,22,12,'#ffd166');R(0,14,22,2,'#ff8c42');R(2,18,18,3,'#ff8c42');R(4,22,4,4,'#ff8c42');R(10,22,4,4,'#ff8c42');R(16,22,4,4,'#ff8c42');R(2,28,20,2,'#9a9aa6');R(0,8,22,2,'#5fd38d');R(10,0,2,10,'#9a9aa6');});
else if(name==='corazon')c=mk(12,11,R=>{const h='#ff5d5d';R(2,0,3,1,h);R(7,0,3,1,h);R(1,1,10,3,h);R(2,4,8,2,h);R(3,6,6,1,h);R(4,7,4,1,h);R(5,8,2,1,h);R(2,1,2,1,'#ff8fb3');});
else if(name==='semaforo')c=mk(12,40,R=>{R(5,16,2,24,'#9a9aa6');R(2,0,8,16,'#1c1a22');R(4,2,4,4,'#ff5d5d');R(4,7,4,4,'#3d3a4d');R(4,12,4,3,'#3d3a4d');});
else if(name==='rampa')c=mk(30,14,R=>{for(let i=0;i<30;i++)R(i,14-Math.floor(i/30*14)-1,1,Math.floor(i/30*14)+1,'#9a9aa6');R(0,13,30,1,'#6b6b80');R(14,6,2,2,'#ffd166');});
else if(name==='pueblito')c=mk(30,30,R=>{R(2,14,26,16,'#f3f0e6');R(0,12,30,3,'#ff5d5d');R(11,2,8,12,'#f3f0e6');R(10,0,10,3,'#ff5d5d');R(14,-2,2,3,'#ffd166');R(13,20,4,10,'#6b4a3a');R(5,18,4,4,'#5db4ff');R(21,18,4,4,'#5db4ff');});
else if(name==='peel')c=mk(10,8,R=>{R(2,2,6,4,'#ffd166');R(0,4,3,3,'#ffd166');R(7,4,3,3,'#ffd166');R(4,0,2,3,'#c79a4a');});
SPR[name]=c;return c;}
const MDC=['#ff6b9d','#5db4ff','#ffd166','#5fd38d','#ff8c42','#b58cff'];
function mdScene(off){const ox=L.ox,base=SC.floorY-30;cx.fillStyle='#9fdcff';cx.fillRect(0,SC.wallTop-20,W,SC.floorY-SC.wallTop+20);
cx.fillStyle='#4a9440';for(let i=0;i<5;i++){const x=((i*90-off*0.1)%(W+120)+W+120)%(W+120)-60;cx.fillRect(Math.round(x),base-96,110,60);cx.fillRect(Math.round(x+20),base-110,70,16);}
cx.fillStyle='#5fb35a';for(let i=0;i<4;i++){const x=((i*110+40-off*0.15)%(W+120)+W+120)%(W+120)-60;cx.fillRect(Math.round(x),base-70,90,40);}
for(let i=0;i<26;i++){const x=((i*23-off*0.2)%(W+40)+W+40)%(W+40)-20,y=base-62+(i*7)%26;cx.fillStyle=MDC[i%6];cx.fillRect(Math.round(x),y,10,8);cx.fillStyle='#8a5a3a';cx.fillRect(Math.round(x),y-2,10,2);cx.fillStyle='#120f1f';cx.fillRect(Math.round(x+3),y+2,2,2);}
cx.drawImage(mdSpr('pueblito'),Math.round(((60-off*0.1)%(W+120)+W+120)%(W+120)-60),base-124);
cx.fillStyle='#1c1a22';cx.fillRect(0,SC.wallTop+6,W,1);for(let i=0;i<4;i++){const x=((i*70-now/40)%(W+30)+W+30)%(W+30)-15;cx.drawImage(mdSpr('gondola'),Math.round(x),SC.wallTop+6);}
cx.fillStyle='#9a9aa6';cx.fillRect(0,base-30,W,4);for(let x=10;x<W;x+=40)cx.fillRect(x,base-26,4,26);const tx=((now/12)%(W+120))-60;cx.drawImage(mdSpr('metro'),Math.round(tx),base-46);
cx.fillStyle='#cfd8dc';cx.fillRect(0,base,W,30);cx.fillStyle='#b9b9c6';for(let x=((-off)%24+24)%24-24;x<W;x+=24)cx.fillRect(Math.round(x),base,12,1);
cx.fillStyle='#3a3a4a';cx.fillRect(0,SC.floorY,W,SC.floorB-SC.floorY);cx.fillStyle='#ffd166';for(let x=((-off)%40+40)%40-40;x<W;x+=40){cx.fillRect(Math.round(x),SC.floorY+12,18,2);cx.fillRect(Math.round(x),SC.floorY+30,18,2);}
cx.fillStyle='#f3f0e6';cx.fillRect(0,SC.floorY,W,1);}
const LY=()=>[SC.floorY-22,SC.floorY-4,SC.floorY+14];
function rider(who,x,y,o){o=o||{};cx.drawImage(mdSpr('scooter'),Math.round(x),Math.round(y)+22);cx.save();cx.translate(Math.round(x)+2,Math.round(y)-6);cx.scale(.6,.6);cx.drawImage(charSpr(who,o.face||'n',0,'fwd'),0,0);cx.restore();if(o.ch)cx.drawImage(chSpr(0,false,false),Math.round(x)+14,Math.round(y)+10,12,14);}
function genObjs(n,kinds,gap){const objs=[];let x=170;for(let i=0;i<n;i++){x+=gap+Math.random()*50;objs.push({x,lane:Math.floor(Math.random()*3),k:kinds[Math.floor(Math.random()*kinds.length)],done:false});}return objs;}
PH.m1={init(G){G.d={code:[0,1,2,3].map(()=>Math.floor(Math.random()*10)),ok:{el:false,ella:false},lq:{el:'',ella:''},fbn:0,fb:''};},
play(G,e,a,dt){const d=G.d;G.clock+=dt;const code=d.code.join('');[['el',e],['ella',a]].forEach(([r,x])=>{const q=typeof x.q==='string'?x.q:'';if(q.length===4&&q!==d.lq[r]&&!d.ok[r]){d.lq[r]=q;if(q===code){d.ok[r]=true;G.sc[r]+=20;d.fb='ok:'+r;}else d.fb='bad:'+r;d.fbn++;}});
if(d.ok.el&&d.ok.ella)done(G,'¡Patinetas desbloqueadas! A rodar.');},
bot(G,r,dt){if(bt.t>=3&&!G.d.ok[r]){bt.t=0;B.q=G.d.code.join('');}}};
PH.m2={init(G){G.tl=25;G.d={objs:genObjs(18,['hueco','cono','moto','paloma','vendedor','corazon','corazon','corazon'],40),lane:{el:1,ella:1},hearts:0,hits:0,shield:0,chUsed:false,lk:0,hn:0};},
play(G,e,a,dt){const d=G.d,sp=70;G.tl-=dt;G.clock+=dt;d.shield=Math.max(0,d.shield-dt);d.lane.el=clamp(Math.floor(num(e.a[0])),0,2);d.lane.ella=clamp(Math.floor(num(a.a[0])),0,2);
const k=num(e.k)+num(a.k);if(k>d.lk){d.lk=k;if(!d.chUsed){d.chUsed=true;d.shield=6;}}
d.objs.forEach(o=>{o.x-=sp*dt;if(o.done)return;[['el',70],['ella',40]].forEach(([r,px])=>{if(o.done)return;if(Math.abs(o.x-px)<9&&o.lane===d.lane[r]){o.done=true;o.by=r;if(o.k==='corazon'){d.hearts++;G.sc.el+=10;G.sc.ella+=10;}else if(d.shield<=0){d.hits++;d.hn++;}else o.blocked=true;}});});
if(G.tl<=0){const b=Math.max(0,50-d.hits*8);G.sc.el+=b;G.sc.ella+=b;done(G,'Recogieron '+d.hearts+' corazones y se estrellaron '+d.hits+' veces.');}},
bot(G,r,dt){const px=r==='el'?70:40,d=G.d;const o=d.objs.find(o=>!o.done&&o.x>px&&o.x<px+30);if(o&&bt.t>=0.3){bt.t=0;if(o.k==='corazon')B.a[0]=o.lane;else if(o.lane===B.a[0])B.a[0]=(o.lane+1)%3;}}};
PH.m3={init(G){G.tl=20;G.d={objs:genObjs(16,['hueco','cono','moto','paloma'],45),lane:{el:1,ella:1},dist:{el:0,ella:0},slow:{el:0,ella:0},ln:{el:0,ella:0},lb:{el:0,ella:0},peel:{el:0,ella:0},inv:0,li:0,invN:0};},
play(G,e,a,dt){const d=G.d,sp=70;G.tl-=dt;G.clock+=dt;d.inv=Math.max(0,d.inv-dt);const ai=num(a.a[2]);if(ai>d.li){d.li=ai;if(d.invN<1){d.invN++;d.inv=4;}}
[['el',e],['ella',a]].forEach(([r,x])=>{d.lane[r]=clamp(Math.floor(num(x.a[0])),0,2);d.slow[r]=Math.max(0,d.slow[r]-dt);const n=num(x.n);if(n>d.ln[r]){if(d.slow[r]<=0)d.dist[r]+=Math.min(6,n-d.ln[r])*1.6;d.ln[r]=n;}if(d.slow[r]<=0)d.dist[r]+=1.5*dt;
const b=num(x.a[1]);if(b>d.lb[r]){d.lb[r]=b;if(d.peel[r]<=0){d.peel[r]=4;d.slow[other(r)]=Math.max(d.slow[other(r)],1);}}d.peel[r]=Math.max(0,d.peel[r]-dt);});
d.objs.forEach(o=>{o.x-=sp*dt;if(o.done)return;[['el',70],['ella',40]].forEach(([r,px])=>{if(Math.abs(o.x-px)<9&&o.lane===d.lane[r]&&!o['h'+r]){o['h'+r]=true;d.slow[r]=Math.max(d.slow[r],1);}});if(o.x<-40)o.done=true;});
if(G.tl<=0){const w=d.dist.el>d.dist.ella?'el':d.dist.ella>d.dist.el?'ella':null;if(w){G.sc[w]+=100;G.sc[other(w)]+=30;done(G,'¡Ganó '+NAMES[w]+' la carrera! '+Math.round(d.dist[w])+' m contra '+Math.round(d.dist[other(w)])+' m.');}else{G.sc.el+=60;G.sc.ella+=60;done(G,'¡Empate exacto! Llegaron juntos.');}}},
bot(G,r,dt){const px=r==='el'?70:40,d=G.d;bt.f+=dt*4;B.n=Math.floor(bt.f);const o=d.objs.find(o=>!o.done&&o.x>px&&o.x<px+30);if(o&&o.lane===B.a[0]&&bt.t>=0.3){bt.t=0;B.a[0]=(o.lane+1)%3;}if(Math.random()<dt*0.15)B.a[1]++;if(r==='ella'&&G.tl<12&&!B.a[2])B.a[2]=1;}};
PH.m4={init(G){G.tl=20;const objs=genObjs(10,['hueco','cono','moto','paloma'],60);let x=200;for(let i=0;i<6;i++){x+=110+Math.random()*60;objs.push({x,lane:-1,k:i%2?'semaforo':'rampa',done:false});}objs.sort((p,q)=>p.x-q.x);G.d={objs,lane:1,speed:1,hits:0,good:0};},
play(G,e,a,dt){const d=G.d;G.tl-=dt;G.clock+=dt;d.lane=clamp(Math.floor(num(e.a[0])),0,2);d.speed=clamp(Math.floor(num(a.a[0])),0,2);const sp=[25,60,100][d.speed];
d.objs.forEach(o=>{o.x-=sp*dt;if(o.done)return;const px=60;if(o.lane<0){if(Math.abs(o.x-px)<6){o.done=true;const ok=o.k==='semaforo'?d.speed===0:d.speed===2;if(ok){d.good++;G.sc.el+=10;G.sc.ella+=10;}else{d.hits++;o.bad=true;}}}else if(Math.abs(o.x-px)<9&&o.lane===d.lane){o.done=true;o.bad=true;d.hits++;}});
if(G.tl<=0){const b=Math.max(0,100-d.hits*15);G.sc.el+=b;G.sc.ella+=b;done(G,d.hits<=1?'¡Llegaron perfecto, como un solo equipo!':'Llegaron con '+d.hits+' sustos, pero llegaron.');}},
bot(G,r,dt){const d=G.d;const o=d.objs.find(o=>!o.done&&o.x>45&&o.x<120);if(!o){if(r==='ella')B.a[0]=1;return;}if(r==='el'){if(o.lane>=0&&o.lane===B.a[0]&&bt.t>=0.3){bt.t=0;B.a[0]=(o.lane+1)%3;}}else{if(o.lane<0)B.a[0]=o.k==='semaforo'?0:2;else B.a[0]=1;}}};

function drawObj(o,ox,off){const x=ox+num(o.x);if(x<-40||x>W+40)return;const ly=LY();if(o.lane<0){if(o.k==='semaforo')cx.drawImage(mdSpr('semaforo'),Math.round(x),SC.floorY-54);else cx.drawImage(mdSpr('rampa'),Math.round(x-10),SC.floorY+6);return;}
const y=ly[o.lane];if(o.done&&o.k!=='corazon'&&!o.blocked)return;if(o.done&&o.k==='corazon')return;
if(o.k==='hueco')cx.drawImage(mdSpr('hueco'),Math.round(x-11),y+16);else if(o.k==='corazon')cx.drawImage(mdSpr('corazon'),Math.round(x-6),y+4+Math.round(Math.sin(now/150+x)*2));else if(o.k==='paloma')cx.drawImage(mdSpr('paloma'),Math.round(x-6),y+8+Math.round(Math.sin(now/100)*3));else if(o.k==='vendedor')cx.drawImage(mdSpr('vendedor'),Math.round(x-11),y-8);else if(o.k==='moto')cx.drawImage(mdSpr('moto'),Math.round(x-13),y+4);else cx.drawImage(mdSpr('cono'),Math.round(x-5),y+8);}
function laneBtns(me,play,inv){const mine=clamp(num(S.inp.a[0]),0,2);const bw=Math.floor((W-24)/2);btn(8,SC.panelY+36,bw,H-SC.panelY-44,inv?'▼ (invertido)':'▲ ARRIBA','up',{color:'#5db4ff',shadow:'#2a6fa8',disabled:!play||mine===0});btn(16+bw,SC.panelY+36,bw,H-SC.panelY-44,inv?'▲ (invertido)':'▼ ABAJO','down',{color:'#5db4ff',shadow:'#2a6fa8',disabled:!play||mine===2});}
PR.m1=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const code=arr(d.code,4),ok=d.ok||{};
const fbn=num(d.fbn);if(L.seen.f!==undefined&&fbn>L.seen.f){const [k,r]=String(d.fb).split(':');if(r===me){L.fb={ok:k==='ok',t:now};snd(k==='ok'?'ok':'bad');if(k!=='ok'){L.typed='';S.inp.q='';pub();}}}L.seen.f=fbn;
sceneClip(()=>{mdScene(0);cx.drawImage(mdSpr('scooter'),ox+20,SC.floorY-12);cx.drawImage(mdSpr('scooter'),ox+140,SC.floorY-12);drawChar('ella',ox+40,SC.charY,{face:'n',arms:'fwd'});drawChar('el',ox+100,SC.charY,{flip:true,face:'n',arms:'fwd'});cx.drawImage(chSpr(0,false,false),ox+86,SC.floorB-26);
if(ok.el)T('✓',ox+118,SC.charY-10,{color:'#5fd38d',size:12});if(ok.ella)T('✓',ox+58,SC.charY-10,{color:'#5fd38d',size:12});
if(S.practice&&play){const o=other(me);bubble(o==='el'?ox+120:ox+60,SC.charY-6,'Mi mitad: '+(o==='el'?code[0]+''+code[1]:code[2]+''+code[3]),{n:12});}});
panel();const typed=L.typed||'';const show=[0,1,2,3].map(i=>(me==='el'?i<2:i>=2)?String(code[i]):'?').join(' ');
T('TU MITAD: '+show,W/2,SC.panelY+5,{align:'center',color:'#ffd166'});
box(W/2-40,SC.panelY+16,80,16,'#12101f');T((typed.padEnd(4,'_')).split('').join(' '),W/2,SC.panelY+20,{align:'center',color:L.fb&&L.fb.t+800>now?(L.fb.ok?'#5fd38d':'#ff5d5d'):'#fff7e6'});
if(ok[me]){T('¡LISTO! Esperando a '+NAMES[other(me)],W/2,SC.panelY+50,{align:'center',color:'#5fd38d'});}
else{const kw=Math.floor((W-24)/3),kh=Math.floor((H-SC.panelY-40)/4)-3;['1','2','3','4','5','6','7','8','9','x','0'].forEach((k,i)=>{const x=8+(i%3)*(kw+4),y=SC.panelY+36+((i/3)|0)*(kh+3);btn(x,y,kw,kh,k==='x'?'⌫':k,'d'+k,{color:k==='x'?'#ff5d5d':'#383369',shadow:k==='x'?'#a33636':'#1a1733',text:k==='x'?'#120f1f':'#fff7e6',size:10,disabled:!play});});}};
PR.m2=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const off=play?(25-num(st.tl))*70:0,lane=d.lane||{el:1,ella:1},ly=LY(),shield=num(d.shield)>0;
const hn=num(d.hn),he=num(d.hearts);if(L.seen.h!==undefined&&hn>L.seen.h){snd('bad');L.shake=now+300;pop(ox+70,SC.charY,'¡AUCH!','#ff5d5d');}L.seen.h=hn;if(L.seen.he!==undefined&&he>L.seen.he){snd('heart');heart(ox+60,SC.charY);}L.seen.he=he;
const sh=L.shake>now?Math.round(Math.sin(now/20)*2):0;
sceneClip(()=>{cx.save();cx.translate(0,sh);mdScene(off);const objs=Array.isArray(d.objs)?d.objs:[];objs.filter(o=>o.lane===0).forEach(o=>drawObj(o,ox));rider('ella',ox+28,ly[clamp(num(lane.ella),0,2)],{face:shield?'happy':'n'});objs.filter(o=>o.lane===1).forEach(o=>drawObj(o,ox));rider('el',ox+58,ly[clamp(num(lane.el),0,2)],{face:shield?'happy':'n',ch:true});objs.filter(o=>o.lane===2).forEach(o=>drawObj(o,ox));
if(shield){cx.strokeStyle='#ffd166';cx.lineWidth=2;cx.strokeRect(ox+22,ly[clamp(num(lane.ella),0,2)]-10,34,50);cx.strokeRect(ox+52,ly[clamp(num(lane.el),0,2)]-10,34,50);}cx.restore();});
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s · ♥ '+he+' · GOLPES '+num(d.hits),W/2,SC.panelY+5,{align:'center',color:'#ffd166'});
btn(8,SC.panelY+16,W-16,16,d.chUsed?'ESCUDO USADO':'ESCUDO DE CHARLOTTE','k',{color:'#ffd166',shadow:'#c79a4a',disabled:!play||!!d.chUsed});laneBtns(me,play,false);};
PR.m3=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const off=play?(20-num(st.tl))*70:0,lane=d.lane||{el:1,ella:1},ly=LY(),dist=d.dist||{el:0,ella:0},slow=d.slow||{},inv=num(d.inv)>0;
const pe=num((d.lb||{}).el),pa=num((d.lb||{}).ella);if(L.seen.pe!==undefined&&pe>L.seen.pe){fx({life:500,draw(k){cx.drawImage(mdSpr('peel'),Math.round(ox+70-k*40),Math.round(SC.charY+10-Math.sin(k*Math.PI)*20));}});snd('blip');}L.seen.pe=pe;if(L.seen.pa!==undefined&&pa>L.seen.pa){fx({life:500,draw(k){cx.drawImage(mdSpr('peel'),Math.round(ox+40+k*40),Math.round(SC.charY+10-Math.sin(k*Math.PI)*20));}});snd('blip');}L.seen.pa=pa;
if(L.seen.inv!==inv){L.seen.inv=inv;if(inv){snd('bad');pop(W/2,SC.wallTop+30,'¡CONTROLES INVERTIDOS!','#ff6b9d');}}
sceneClip(()=>{mdScene(off);const objs=Array.isArray(d.objs)?d.objs:[];objs.filter(o=>o.lane===0).forEach(o=>drawObj(o,ox));const sx=r=>num(slow[r])>0?Math.round(Math.sin(now/30)*2):0;rider('ella',ox+28+sx('ella'),ly[clamp(num(lane.ella),0,2)],{face:num(slow.ella)>0?'scared':'angry'});objs.filter(o=>o.lane===1).forEach(o=>drawObj(o,ox));rider('el',ox+58+sx('el'),ly[clamp(num(lane.el),0,2)],{face:num(slow.el)>0?'scared':'angry',ch:true});objs.filter(o=>o.lane===2).forEach(o=>drawObj(o,ox));});
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s',W/2,SC.panelY+4,{align:'center',color:'#ffd166'});
const mx=Math.max(60,num(dist.el),num(dist.ella));meter(8,SC.panelY+15,W-16,8,num(dist.el)/mx,'#5fd38d');meter(8,SC.panelY+25,W-16,8,num(dist.ella)/mx,'#ff6b9d');
const bw=Math.floor((W-24)/2);laneBtnsSmall(play,inv&&me==='el');
btn(8,H-54,bw,24,'¡ACELERAR!','tap',{color:'#5fd38d',shadow:'#2f8f58',disabled:!play});btn(16+bw,H-54,bw,24,'CÁSCARA','a1',{color:'#ffd166',shadow:'#c79a4a',disabled:!play||num((d.peel||{})[me])>0});
if(me==='ella')btn(8,H-26,W-16,22,num(d.invN)>=1?'CARTA USADA':'CARTA: INVERTIR SUS CONTROLES','a2',{color:'#ff6b9d',shadow:'#b8456c',disabled:!play||num(d.invN)>=1});else T(inv?'¡te invirtió los controles!':'toca sin parar',W/2,H-14,{align:'center',color:inv?'#ff6b9d':'#b9b3d9'});};
function laneBtnsSmall(play,inv){const mine=clamp(num(S.inp.a[0]),0,2);const bw=Math.floor((W-24)/2);btn(8,SC.panelY+36,bw,H-SC.panelY-96,inv?'▼':'▲ ARRIBA','up',{color:'#5db4ff',shadow:'#2a6fa8',disabled:!play||mine===0});btn(16+bw,SC.panelY+36,bw,H-SC.panelY-96,inv?'▲':'▼ ABAJO','down',{color:'#5db4ff',shadow:'#2a6fa8',disabled:!play||mine===2});}
PR.m4=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const speed=clamp(num(d.speed),0,2),lane=clamp(num(d.lane),0,2),ly=LY();if(L.seen.off===undefined)L.seen.off=0;if(play)L.seen.off+=[25,60,100][speed]*0.016;const off=L.seen.off;
const hi=num(d.hits),go=num(d.good);if(L.seen.hi!==undefined&&hi>L.seen.hi){snd('bad');L.shake=now+300;pop(ox+60,SC.charY,'¡UY!','#ff5d5d');}L.seen.hi=hi;if(L.seen.go!==undefined&&go>L.seen.go){snd('ok');pop(ox+60,SC.charY,'¡BIEN!','#5fd38d');}L.seen.go=go;
const sh=L.shake>now?Math.round(Math.sin(now/20)*2):0;
sceneClip(()=>{cx.save();cx.translate(0,sh);mdScene(off);const objs=Array.isArray(d.objs)?d.objs:[];objs.filter(o=>o.lane<=0).forEach(o=>drawObj(o,ox));const y=ly[lane];cx.drawImage(mdSpr('scooter'),ox+46,y+22);cx.save();cx.translate(ox+40,y-6);cx.scale(.6,.6);cx.drawImage(charSpr('ella','n',0,'hug'),0,0);cx.restore();cx.save();cx.translate(ox+52,y-8);cx.scale(.6,.6);cx.drawImage(charSpr('el',speed===2?'scared':'n',0,'fwd'),0,0);cx.restore();cx.drawImage(chSpr(0,false,false),ox+66,y+10,12,14);
objs.filter(o=>o.lane>0).forEach(o=>drawObj(o,ox));cx.restore();});
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s · SUSTOS '+hi,W/2,SC.panelY+4,{align:'center',color:'#ffd166'});
T('VELOCIDAD: '+['FRENANDO','NORMAL','¡RÁPIDO!'][speed],W/2,SC.panelY+18,{align:'center',color:['#ff5d5d','#fff7e6','#5fd38d'][speed]});
if(me==='el')laneBtns(me,play,false);else{const mine=clamp(num(S.inp.a[0]),0,2);const bh=Math.floor((H-SC.panelY-44)/3)-3;[['FRENAR (semáforo)','#ff5d5d','#a33636'],['NORMAL','#383369','#1a1733'],['ACELERAR (rampa)','#5fd38d','#2f8f58']].forEach(([l,c,s],i)=>btn(8,SC.panelY+36+i*(bh+3),W-16,bh,l,'spd'+i,{color:mine===i?'#ffd166':c,shadow:s,text:i===1&&mine!==1?'#fff7e6':'#120f1f',disabled:!play}));}};
CH[4]={name:'MEDELLÍN',order:['m1','m2','m3','m4','q'],clock:c=>Math.floor(c/60)+'m'+String(Math.floor(c%60)).padStart(2,'0'),
setup:{m1:()=>{sceneClip(()=>{mdScene(0);cx.drawImage(mdSpr('scooter'),L.ox+20,SC.floorY-12);cx.drawImage(mdSpr('scooter'),L.ox+140,SC.floorY-12);drawChar('ella',L.ox+40,SC.charY);drawChar('el',L.ox+100,SC.charY,{flip:true});});},m2:()=>{sceneClip(()=>{mdScene(0);rider('ella',L.ox+28,LY()[1]);rider('el',L.ox+58,LY()[1],{ch:true});});},m3:()=>{sceneClip(()=>{mdScene(0);rider('ella',L.ox+28,LY()[0],{face:'angry'});rider('el',L.ox+58,LY()[2],{face:'angry',ch:true});});},m4:()=>{sceneClip(()=>{mdScene(0);cx.drawImage(mdSpr('scooter'),L.ox+46,LY()[1]+22);drawChar('ella',L.ox+30,SC.charY);drawChar('el',L.ox+70,SC.charY,{flip:true});});}},
qbg(){sceneClip(()=>{mdScene(0);drawChar('ella',L.ox+40,SC.charY+bob(),{face:'happy'});drawChar('el',L.ox+92,SC.charY-bob(),{flip:true,face:'happy'});cx.drawImage(chSpr(0,false,false),L.ox+72,SC.floorB-26);});return{el:L.ox+112,ella:L.ox+60};},
endbg(){sceneClip(()=>{mdScene(0);drawChar('ella',L.ox+54,SC.charY+bob(),{face:'happy',arms:'hug'});drawChar('el',L.ox+80,SC.charY-bob(),{flip:true,face:'happy',arms:'up'});cx.drawImage(chSpr(0,false,true),L.ox+100,SC.floorB-28);});},
endTitle:'¡LLEGARON!',endLine:st=>'Rodaron '+CH[4].clock(st.clock)+' por Medellín'};
