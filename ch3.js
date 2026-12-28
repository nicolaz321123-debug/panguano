/* ================= CAPÍTULO 3: PEREIRA (un día en el zoológico) ================= */
Object.assign(INTRO,{
z1:{t:'SAFARI DE FOTOS',s:'Pereira, día de zoológico. Los animales se asoman un segundito… ¡a ver quién les toma la foto primero!',el:'Toca el arbusto donde se asome el animal. El primero gana la foto. Si ves a Charlotte, ¡vale más!',ella:'Toca el arbusto donde se asome el animal. La primera gana la foto. Si ves a Charlotte, ¡vale más!'},
z2:{t:'¿QUÉ ANIMAL SOY?',s:'Uno hace el animal (sin decir el nombre) y el otro adivina. Se turnan. Hablen por llamada.',el:'Si te toca hacerlo: imita la pista. Si te toca adivinar: toca el animal.',ella:'Si te toca hacerlo: imita la pista. Si te toca adivinar: toca el animal.'},
z3:{t:'HORA DE COMER',s:'Ella tiene la lista de qué come cada animal. Él tiene el carrito de comida.',el:'Ella te dice qué comida va. Toca la correcta.',ella:'Busca en tu lista qué come el animal que está en la ventanilla y díselo a él.'},
z4:{t:'EL MONO LADRÓN',s:'¡Un mono le robó las gafas a ella y salió corriendo!',el:'Toca rápido para correr y alcanzar al mono.',ella:'Lánzale BANANOS para frenarlo… o ríete para que corra más (pilatuna).'}});
const ANI=[{n:'Mono',c:'¡Uh uh ah ah! Se rasca la cabeza y salta'},{n:'Jirafa',c:'Estira el cuello larguísimo y mastica hojas'},{n:'Capibara',c:'Se queda quietico, cara de paz total'},{n:'Tigre',c:'¡Grrr! Camina en círculos acechando'},{n:'Loro',c:'¡Hola! ¡Hola! Repite todo lo que oye'},{n:'Oso',c:'Se para en dos patas y bosteza'},{n:'Perezoso',c:'Se mueve… muy… pero muy… despacio'},{n:'Flamenco',c:'Se para en una sola pata, muy elegante'}];
const FOOD=['Banano','Hojas','Pescado','Semillas'];
const ADIET=[0,1,2,2,3,2,1,3];
const AG={
0:["....HH..HH....","...HHHHHHHH...","..HHSSSSSSHH..","..HSEWSSEWSH..","...HSSSSSSH...","....SSmmSS....","...HHHHHHHH...","..HHHHHHHHHH..","..HH.HHHH.HH..","..HH..HH..HH..","....HHH.HHH...","..........H..."],
1:["......YY......","......YY......",".....YYYY.....",".....YEYY.....",".....YYYY.....",".....YY.......",".....YY.......",".....YY.......","...YYYYYYYY...","..YoYYoYYoYY..","..YY......YY..","..YY......YY.."],
2:["..............","...BBBBBBB....","..BBBBBBBBBB..","..BEBBBBBBBBB.","..BBBBBBBBBBB.","..BBmBBBBBBBB.","..BBBBBBBBBBB.","...BBBBBBBBB..","...BB.BB..BB..","...BB.BB..BB..","..............",".............."],
3:["...OO....OO...","..OOOOOOOOOO..","..OEOOOOOOEO..","..OOOOWWOOOO..","..OOOOmmOOOO..","...OOOOOOOO...","..OkOOOOkOOO..","..OOOOkOOOOO..","..OkOOOOOkOO..","..OO.OO.OO.OO.","..OO.OO.OO.OO.",".............."],
4:["....GGGG......","...GGGGGG.....","...GEGGGG.....","...GGGGYY.....","....GGGG......","...RRRRRR.....","..RRRRRRRR....","..RRRRRRRRB...","..RRRRRRRRBB..","...RRRRRR.....","....RRRR......","....yy.yy....."],
5:["...bb....bb...","..bbbbbbbbbb..","..bEbbbbbbEb..","..bbbbnnbbbb..","..bbbbbbbbbb..","...bbbbbbbb...","..bbbbbbbbbb..","..bbbbbbbbbb..","..bbbbbbbbbb..","..bbbbbbbbbb..","..bb.bb..bb.bb","..bb.bb..bb.bb"],
6:["......dddd....",".....dddddd...",".....dEddEd...",".....ddddmd...","......dddd....","....dddddddd..","...dddddddddd.","..dddddddddd..","..dd......dd..","..dd......dd..","..d........d..",".............."],
7:["......PP......",".....PPPP.....",".....PEPP.....","......PP......","......PP......","....PPPPPP....","...PPPPPPPP...","...PPPPPPPP...","....PPPPPP....","......P.......","......P.......","......P......."]};
const AP={H:'#8a5a3a',S:'#e8c39a',E:'#1c1a22',W:'#ffffff',m:'#5a2a2a',Y:'#ffd166',o:'#c9955a',B:'#b58e5e',O:'#ff8c42',k:'#1c1a22',G:'#5fd38d',R:'#ff5d5d',y:'#ffd166',b:'#6b4a3a',n:'#1c1a22',d:'#9a9aa6',P:'#ff8fb3'};
function aniSpr(i,big){const k='ani'+i+(big?'b':'');if(SPR[k])return SPR[k];const g=AG[i];return SPR[k]=mk(big?28:14,big?24:12,R=>{g.forEach((r,j)=>{for(let x=0;x<14;x++){const c=AP[r[x]];if(c){if(big)R(x*2,j*2,2,2,c);else R(x,j,1,1,c);}}});});}
function foodSpr(i){const k='food'+i;if(SPR[k])return SPR[k];return SPR[k]=mk(14,14,R=>{if(i===0){R(3,2,2,2,'#c79a4a');R(4,4,6,6,'#ffd166');R(8,6,4,4,'#ffd166');R(10,9,2,2,'#c79a4a');}else if(i===1){R(2,4,10,6,'#3f9a52');R(4,2,6,2,'#4fb35a');R(6,6,2,6,'#2f7a40');}else if(i===2){R(2,5,8,5,'#5db4ff');R(10,4,3,7,'#5db4ff');R(4,6,2,2,'#1c1a22');R(6,8,3,1,'#9ec8e8');}else{R(3,4,2,2,'#c79a4a');R(7,3,2,2,'#c79a4a');R(5,8,2,2,'#c79a4a');R(9,7,2,2,'#c79a4a');R(2,10,10,2,'#e2c391');}});}
function zooSpr(name){if(SPR[name])return SPR[name];let c;
if(name==='bush')c=mk(34,22,R=>{R(4,6,26,16,'#2f8a3e');R(0,10,34,10,'#2f8a3e');R(8,2,18,6,'#2f8a3e');R(6,6,8,4,'#4fb35a');R(20,9,6,3,'#4fb35a');R(12,16,4,2,'#246d31');});
else if(name==='fence')c=mk(16,14,R=>{R(0,2,16,2,'#8a5a3a');R(0,8,16,2,'#8a5a3a');R(2,0,3,14,'#a86a3c');R(11,0,3,14,'#a86a3c');});
else if(name==='counter')c=mk(60,36,R=>{R(0,10,60,26,'#c9955a');R(0,10,60,4,'#e0b070');R(4,0,52,10,'#ffd166');R(8,2,44,6,'#2b2752');R(20,18,20,14,'#8a5a3a');});
else if(name==='cam')c=mk(14,10,R=>{R(0,2,14,8,'#2b2752');R(4,0,6,3,'#2b2752');R(5,4,4,4,'#5db4ff');R(11,3,2,2,'#ff5d5d');});
else if(name==='glasses')c=mk(12,5,R=>{R(0,0,5,5,'#b5707e');R(7,0,5,5,'#b5707e');R(1,1,3,3,'#9ec8e8');R(8,1,3,3,'#9ec8e8');R(5,2,2,1,'#b5707e');});
else if(name==='banana')c=mk(10,10,R=>{R(1,1,2,2,'#c79a4a');R(2,3,4,4,'#ffd166');R(5,5,4,3,'#ffd166');R(8,7,1,2,'#c79a4a');});
else if(name==='cart')c=mk(30,22,R=>{R(2,2,24,12,'#ff5d5d');R(2,2,24,2,'#ff8fb3');R(4,14,20,2,'#9a9aa6');R(4,16,5,6,'#1c1a22');R(20,16,5,6,'#1c1a22');R(26,0,3,12,'#9a9aa6');});
SPR[name]=c;return c;}
function zooScene(o){o=o||{};const ox=L.ox;cx.fillStyle='#8fd3ff';cx.fillRect(0,SC.wallTop-20,W,SC.floorY-SC.wallTop+20);
cx.fillStyle='#fff7e6';[[20,10],[90,22],[150,6]].forEach(c=>{const x=((c[0]+now/150)%(W+40))-20;cx.fillRect(Math.round(x),SC.wallTop+c[1],22,6);cx.fillRect(Math.round(x+5),SC.wallTop+c[1]-4,12,4);});
cx.fillStyle='#4a9440';for(let i=0;i<6;i++){const x=i*40-10;cx.fillRect(x,SC.wallTop+40,40,30);}cx.fillStyle='#3f8a35';for(let i=0;i<7;i++)cx.fillRect(i*34,SC.wallTop+56,34,30);
for(let i=0;i<Math.ceil(W/16)+1;i++)cx.drawImage(tile('tree'),i*16,SC.wallTop+62);
cx.fillStyle='#6cc15f';cx.fillRect(0,SC.wallTop+86,W,SC.floorY-SC.wallTop-86);
cx.fillStyle='#58a84c';for(let i=0;i<30;i++)cx.fillRect((i*47)%W,SC.wallTop+90+(i*31)%(SC.floorY-SC.wallTop-100),2,1);
if(!o.noFence)for(let x=0;x<W;x+=16)cx.drawImage(zooSpr('fence'),x,SC.floorY-46);
cx.fillStyle='#e2c391';cx.fillRect(0,SC.floorY,W,SC.floorB-SC.floorY);cx.fillStyle='#cfa870';for(let i=0;i<40;i++)cx.fillRect((i*53)%W,SC.floorY+(i*17)%(SC.floorB-SC.floorY),2,1);
cx.fillStyle='#8fd3ff';}
PH.z1={init(G){G.tl=20;G.d={slot:-1,an:-1,isCh:false,show:0,gap:0.8,taken:null,lk:{el:0,ella:0},n:0,fbn:0,fb:'',miss:{el:0,ella:0}};if(!G.album)G.album=[];},
play(G,e,a,dt){const d=G.d;G.tl-=dt;G.clock+=dt;
if(d.show>0){d.show-=dt;const ord=(Math.floor(G.clock*10)%2)?[['el',e],['ella',a]]:[['ella',a],['el',e]];
ord.forEach(([r,x])=>{const k=num(x.k);if(k>d.lk[r]){d.lk[r]=k;const t=clamp(Math.floor(num(x.tool)),0,5);if(t===d.slot&&!d.taken){d.taken=r;G.sc[r]+=d.isCh?25:20;G.album.push({an:d.isCh?-1:d.an,by:r});d.fb='ok:'+r;d.fbn++;}else if(!d.taken){d.miss[r]++;d.fb='miss:'+r;d.fbn++;}}});
if(d.show<=0){d.slot=-1;d.gap=0.5+Math.random()*0.7;}}
else{d.gap-=dt;if(d.gap<=0){d.n++;d.slot=Math.floor(Math.random()*6);d.isCh=d.n%5===4;d.an=Math.floor(Math.random()*8);d.show=1.15;d.taken=null;}}
if(G.tl<=0){const me=G.album.filter(p=>p.by==='el').length,ella=G.album.filter(p=>p.by==='ella').length;done(G,me>ella?'Panguano ganó el safari: '+me+' fotos contra '+ella+'.':ella>me?'Novia ganó el safari: '+ella+' fotos contra '+me+'.':'Empate: '+me+' fotos cada uno.');}},
bot(G,r,dt){const d=G.d;if(d.show>0&&!d.taken&&d.show<0.8&&bt.f!==d.n){bt.f=d.n;if(Math.random()<.6){B.tool=d.slot;B.k++;}}}};
PH.z2={init(G){G.d={round:0,lk:0,fbn:0,fb:'',last:-1};this.pick(G.d);},
pick(d){d.an=Math.floor(Math.random()*8);const o=[d.an];while(o.length<4){const x=Math.floor(Math.random()*8);if(!o.includes(x))o.push(x);}d.opts=shuffle(o);d.holder=d.round%2===0?'ella':'el';d.lk=0;},
play(G,e,a,dt){const d=G.d;G.clock+=dt;const g=d.holder==='el'?a:e;const k=num(g.k);if(k>d.lk){d.lk=k;const t=clamp(Math.floor(num(g.tool)),0,3);d.last=d.opts[t];if(d.opts[t]===d.an){G.sc.el+=30;G.sc.ella+=30;d.fb='ok';}else d.fb='bad';d.fbn++;d.round++;if(d.round>=4)done(G,'Se entienden hasta sin hablar. ¡Fin del juego de mímica!');else this.pick(d);}},
bot(G,r,dt){const d=G.d;if(d.holder!==r&&bt.t>=3){bt.t=0;B.tool=Math.random()<.65?d.opts.indexOf(d.an):Math.floor(Math.random()*4);B.k++;}}};
PH.z3={init(G){G.d={round:0,lk:0,fbn:0,fb:'',lt:-1};this.pick(G.d);},
pick(d){d.an=Math.floor(Math.random()*8);d.list=shuffle([0,1,2,3,4,5,6,7].filter(x=>x!==d.an)).slice(0,3).concat([d.an]);shuffle(d.list);d.fd=ADIET[d.an];d.lk=0;},
play(G,e,a,dt){const d=G.d;G.clock+=dt;const k=num(e.k);if(k>d.lk){d.lk=k;const t=clamp(Math.floor(num(e.tool)),0,3);d.lt=t;if(t===d.fd){G.sc.el+=40;G.sc.ella+=40;d.fb='ok';d.fbn++;d.round++;if(d.round>=3)done(G,'¡Todos comieron! Hasta el tigre quedó contento.');else this.pick(d);}else{d.fb='bad';d.fbn++;}}},
bot(G,r,dt){const d=G.d;if(r==='el'&&bt.t>=3.5){bt.t=0;B.tool=Math.random()<.8?d.fd:Math.floor(Math.random()*4);B.k++;}}};
PH.z4={init(G){G.tl=15;G.d={mx:30,px:0,ln:0,la:[0,0],bananas:0,risas:0,stop:0,boost:0,caught:false,lastB:-1};},
play(G,e,a,dt){const d=G.d;G.tl-=dt;G.clock+=dt;const n=num(e.n);if(n>d.ln){d.px+=Math.min(8,n-d.ln)*2.2;d.ln=n;}
const aa=arr(a.a,2);if(aa[0]>d.la[0]){d.la[0]=aa[0];d.bananas++;d.stop=1;G.sc.ella+=10;}if(aa[1]>d.la[1]){d.la[1]=aa[1];d.risas++;d.boost=1.5;G.sc.ella+=15;}
d.stop=Math.max(0,d.stop-dt);d.boost=Math.max(0,d.boost-dt);if(d.stop<=0)d.mx+=(4+(d.boost>0?7:0))*dt;
if(d.px>=d.mx){d.caught=true;G.sc.el+=80;done(G,'¡Lo alcanzó! Gafas recuperadas. Ella lanzó '+d.bananas+' bananos.');}
else if(d.mx>=100){G.sc.ella+=40;done(G,'El mono se escapó con las gafas. Ella se rió '+d.risas+' veces…');}
else if(G.tl<=0){G.sc.ella+=30;done(G,'Se acabó el tiempo. El mono sigue con las gafas puestas.');}},
bot(G,r,dt){if(r==='el'){bt.f+=dt*4;B.n=Math.floor(bt.f);}else if(bt.t>=2.5){bt.t=0;B.a[Math.random()<.5?0:1]++;}}};

function slotPos(i){const ox=L.ox;return{x:ox+8+(i%3)*62,y:SC.wallTop+100+((i/3)|0)*52};}
PR.z1=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const fbn=num(d.fbn);
if(L.seen.f!==undefined&&fbn>L.seen.f){const [k,r]=String(d.fb).split(':');if(k==='ok'){snd(r===me?'ok':'blip');L.flash=now+150;pop(W/2,SC.wallTop+30,r===me?'¡TU FOTO!':'FOTO DE '+NAMES[r],r==='el'?'#5fd38d':'#ff6b9d');}else if(r===me){snd('bad');pop(W/2,SC.wallTop+30,'MOVIDA…','#b9b3d9');}}L.seen.f=fbn;
sceneClip(()=>{zooScene({noFence:true});const show=num(d.show),slot=clamp(Math.floor(num(d.slot)),-1,5);
for(let i=0;i<6;i++){const p=slotPos(i);if(i===slot&&show>0){const k=Math.min(1,(1.15-show)*4),up=Math.round(k*18);if(d.isCh)cx.drawImage(chSpr(0,false,true),p.x+8,p.y-up+4);else cx.drawImage(aniSpr(clamp(Math.floor(num(d.an)),0,7),true),p.x+3,p.y-up+2);}
cx.drawImage(zooSpr('bush'),p.x,p.y+8);if(play)hit(p.x-4,p.y-20,42,50,'t'+i);}
drawChar('ella',ox+8,SC.charY+10,{face:'happy',arms:'fwd'});cx.drawImage(zooSpr('cam'),ox+42,SC.charY+34);drawChar('el',ox+144,SC.charY+10,{flip:true,face:'happy',arms:'fwd'});cx.drawImage(zooSpr('cam'),ox+128,SC.charY+34);
if(L.flash>now){cx.fillStyle='rgba(255,255,255,0.6)';cx.fillRect(0,SC.top,W,SC.floorB-SC.top);}});
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s',W/2,SC.panelY+4,{align:'center',size:10,color:'#ffd166'});
const al=Array.isArray(st.album)?st.album:[];const fe=al.filter(p=>p.by==='el').length,fa=al.filter(p=>p.by==='ella').length;
T('ÉL '+fe+' FOTOS',8,SC.panelY+22,{color:'#5fd38d'});T('ELLA '+fa+' FOTOS',W-8,SC.panelY+22,{align:'right',color:'#ff6b9d'});
box(8,SC.panelY+36,W-16,H-SC.panelY-42,'#2b2752');T('ÁLBUM',W/2,SC.panelY+41,{align:'center',color:'#b9b3d9'});
al.slice(-8).forEach((p,i)=>{const x=16+(i%4)*Math.floor((W-32)/4),y=SC.panelY+54+((i/4)|0)*30;box(x,y,22,26,'#fff7e6','#120f1f');if(p.an<0)cx.drawImage(chSpr(0,false,false),x+1,y+4,20,20);else cx.drawImage(aniSpr(clamp(Math.floor(num(p.an)),0,7)),x+4,y+6);cx.fillStyle=p.by==='el'?'#5fd38d':'#ff6b9d';cx.fillRect(x+2,y+22,18,2);});
T('toca el arbusto',W/2,H-10,{align:'center',color:'#b9b3d9'});};
PR.z2=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const holder=d.holder==='el'?'el':'ella',an=clamp(Math.floor(num(d.an)),0,7),opts=arr(d.opts,4).map(x=>clamp(Math.floor(x),0,7)),rd=clamp(Math.floor(num(d.round)),0,3);
const fbn=num(d.fbn);if(L.seen.f!==undefined&&fbn>L.seen.f){L.fb={ok:d.fb==='ok',t:now,last:num(d.last)};snd(d.fb==='ok'?'ok':'bad');}L.seen.f=fbn;
sceneClip(()=>{zooScene();const f=((now/300)|0)%2;drawChar('ella',ox+30,SC.charY,{face:'happy',arms:holder==='ella'?(f?'up':'fwd'):'down'});drawChar('el',ox+112,SC.charY,{flip:true,face:'happy',arms:holder==='el'?(f?'up':'fwd'):'down'});cx.drawImage(chSpr(0,false,false),ox+86,SC.floorB-26);
const hx=holder==='ella'?ox+50:ox+132;bubble(hx,SC.charY-6,'…');
if(S.practice&&holder!==me&&play)bubble(hx,SC.charY-6,ANI[an].c,{n:14});
if(L.fb&&L.fb.t+1500>now)T(L.fb.ok?'¡ERA '+ANI[an].n.toUpperCase()+'!':'ERA OTRO…',W/2,SC.wallTop+20,{align:'center',color:L.fb.ok?'#5fd38d':'#ff5d5d',shadow:'#120f1f'});});
panel();T('RONDA '+(rd+1)+' DE 4 · '+(holder===me?'TÚ IMITAS':'TÚ ADIVINAS'),W/2,SC.panelY+5,{align:'center',color:'#ffd166'});
if(holder===me){box(8,SC.panelY+18,W-16,H-SC.panelY-24,'#2b2752');cx.drawImage(aniSpr(an,true),W/2-14,SC.panelY+24);T(ANI[an].n.toUpperCase(),W/2,SC.panelY+52,{align:'center',color:'#ff6b9d'});TW('Haz esto: '+ANI[an].c,16,SC.panelY+66,Math.floor((W-32)/8),{lh:10});T('¡sin decir el nombre!',W/2,H-12,{align:'center',color:'#b9b3d9'});}
else{const bw=Math.floor((W-24)/2),bh=Math.floor((H-SC.panelY-26)/2)-4;opts.forEach((o,i)=>{const x=8+(i%2)*(bw+8),y=SC.panelY+18+((i/2)|0)*(bh+4);btn(x,y,bw,bh,'','t'+i,{color:'#383369',shadow:'#1a1733',disabled:!play});cx.drawImage(aniSpr(o,true),x+bw/2-14,y+4);T(ANI[o].n.toUpperCase(),x+bw/2,y+bh-12,{align:'center'});});}};
PR.z3=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const an=clamp(Math.floor(num(d.an)),0,7),list=arr(d.list,4).map(x=>clamp(Math.floor(x),0,7)),rd=clamp(Math.floor(num(d.round)),0,2);
const REACT=['te lo tira a la cabeza','te ignora olímpicamente','hace cara de asco','se lo come… y lo escupe'];
const fbn=num(d.fbn);if(L.seen.f!==undefined&&fbn>L.seen.f){L.fb={ok:d.fb==='ok',t:now,r:REACT[fbn%4]};snd(d.fb==='ok'?'ok':'bad');}L.seen.f=fbn;
sceneClip(()=>{zooScene({noFence:true});cx.drawImage(zooSpr('counter'),ox+66,SC.floorY-40);cx.drawImage(aniSpr(an,true),ox+82,SC.floorY-30+bob());
drawChar('ella',ox+6,SC.charY,{face:'n',arms:'fwd'});cx.fillStyle='#fff7e6';cx.fillRect(ox+42,SC.charY+26,10,14);drawChar('el',ox+140,SC.charY,{flip:true,face:'n',arms:'fwd'});cx.drawImage(zooSpr('cart'),ox+118,SC.charY+38);cx.drawImage(chSpr(0,false,false),ox+60,SC.floorB-26);
if(S.practice&&me==='el'&&play){const guess=Math.random()<1?ADIET[an]:0;bubble(ox+26,SC.charY-6,'Dale '+FOOD[ADIET[an]].toLowerCase(),{n:10});}
if(L.fb&&L.fb.t+1500>now)T(L.fb.ok?'¡ÑAM!':'El '+ANI[an].n.toLowerCase()+' '+L.fb.r,W/2,SC.wallTop+20,{align:'center',color:L.fb.ok?'#5fd38d':'#ff5d5d',shadow:'#120f1f'});});
panel();T('ANIMAL '+(rd+1)+' DE 3',W/2,SC.panelY+5,{align:'center',color:'#ffd166'});
if(me==='ella'){box(8,SC.panelY+18,W-16,H-SC.panelY-24,'#fff7e6','#c9a373');T('DIETA DEL ZOO',W/2,SC.panelY+24,{align:'center',color:'#6b4a3a'});const rh=Math.floor((H-SC.panelY-50)/4);list.forEach((a,i)=>{const y=SC.panelY+38+i*rh;cx.drawImage(aniSpr(a),14,y);T(ANI[a].n,32,y+2,{color:'#120f1f'});cx.drawImage(foodSpr(ADIET[a]),W-60,y-1);T(FOOD[ADIET[a]],W-44,y+2,{color:'#2b2752'});});}
else{const bw=Math.floor((W-24)/2),bh=Math.floor((H-SC.panelY-26)/2)-4;FOOD.forEach((f,i)=>{const x=8+(i%2)*(bw+8),y=SC.panelY+18+((i/2)|0)*(bh+4);btn(x,y,bw,bh,'','t'+i,{color:'#383369',shadow:'#1a1733',disabled:!play});cx.drawImage(foodSpr(i),x+bw/2-7,y+6);T(f.toUpperCase(),x+bw/2,y+bh-12,{align:'center'});});}};
PR.z4=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const mx=clamp(num(d.mx),0,100),px=clamp(num(d.px),0,100);
const ban=num(d.bananas),ris=num(d.risas);if(L.seen.b!==undefined&&ban>L.seen.b){fx({life:600,draw(k){cx.drawImage(zooSpr('banana'),Math.round(ox+40+(ox+20+mx*1.4-ox-40)*k),Math.round(SC.charY+20-Math.sin(k*Math.PI)*40));}});snd('blip');}L.seen.b=ban;
if(L.seen.r!==undefined&&ris>L.seen.r){L.bubble={t:now+1200,text:'¡JA JA JA!'};snd('bad');}L.seen.r=ris;
sceneClip(()=>{zooScene();const f=((now/100)|0)%2;drawChar('ella',ox+4,SC.charY+4,{face:ris>ban?'happy':'angry',arms:'fwd'});if(L.bubble&&L.bubble.t>now)bubble(ox+24,SC.charY-2,L.bubble.text);
const hx=ox+20+px*1.4,mxx=ox+30+mx*1.4;drawChar('el',hx,SC.charY+4,{legs:play?f+1:0,arms:'fwd',face:'angry'});
cx.save();cx.translate(Math.round(mxx),SC.floorY-20+(num(d.stop)>0?0:Math.round(Math.abs(Math.sin(now/120))*-6)));cx.drawImage(aniSpr(0,true),0,0);cx.drawImage(zooSpr('glasses'),8,6);cx.restore();
if(num(d.stop)>0)bubble(mxx+14,SC.floorY-22,'ñam');else if(num(d.boost)>0)bubble(mxx+14,SC.floorY-22,'¡jiji!');
cx.drawImage(chSpr(((now/120)|0)%2+1,false,false),Math.round(hx-16),SC.floorB-26);});
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s',W/2,SC.panelY+4,{align:'center',size:10,color:'#ffd166'});
box(8,SC.panelY+18,W-16,16,'#12101f');cx.drawImage(aniSpr(0),Math.round(10+(W-34)*mx/100),SC.panelY+20);cx.save();cx.translate(Math.round(10+(W-34)*px/100),SC.panelY+16);cx.scale(.4,.4);cx.drawImage(charSpr('el','angry',0,'fwd'),0,0);cx.restore();
if(me==='el')btn(8,SC.panelY+40,W-16,H-SC.panelY-48,'¡CORRE!','tap',{color:'#5fd38d',shadow:'#2f8f58',size:14,disabled:!play});
else{const bh=Math.floor((H-SC.panelY-48)/2)-2;btn(8,SC.panelY+40,W-16,bh,'BANANO (lo frena) +10','a0',{color:'#ffd166',shadow:'#c79a4a',disabled:!play||L.cd[0]>now});btn(8,SC.panelY+44+bh,W-16,bh,'REÍRTE (corre más) +15','a1',{color:'#ff6b9d',shadow:'#b8456c',disabled:!play||L.cd[1]>now});}};
CH[3]={name:'PEREIRA',order:['z1','z2','z3','z4','q'],clock:c=>Math.floor(c/60)+'m'+String(Math.floor(c%60)).padStart(2,'0'),
setup:{z1:()=>{sceneClip(()=>{zooScene({noFence:true});for(let i=0;i<6;i++){const p=slotPos(i);cx.drawImage(zooSpr('bush'),p.x,p.y+8);}drawChar('ella',L.ox+8,SC.charY+10,{face:'happy'});drawChar('el',L.ox+144,SC.charY+10,{flip:true,face:'happy'});});},z2:()=>{sceneClip(()=>{zooScene();drawChar('ella',L.ox+30,SC.charY,{face:'happy'});drawChar('el',L.ox+112,SC.charY,{flip:true,face:'happy'});});},z3:()=>{sceneClip(()=>{zooScene({noFence:true});cx.drawImage(zooSpr('counter'),L.ox+66,SC.floorY-40);drawChar('ella',L.ox+6,SC.charY);drawChar('el',L.ox+140,SC.charY,{flip:true});});},z4:()=>{sceneClip(()=>{zooScene();drawChar('ella',L.ox+4,SC.charY+4,{face:'scared'});drawChar('el',L.ox+40,SC.charY+4,{face:'angry'});cx.drawImage(aniSpr(0,true),L.ox+120,SC.floorY-20);cx.drawImage(zooSpr('glasses'),L.ox+128,SC.floorY-14);});}},
qbg(){sceneClip(()=>{zooScene();drawChar('ella',L.ox+40,SC.charY+bob(),{face:'happy'});drawChar('el',L.ox+92,SC.charY-bob(),{flip:true,face:'happy'});cx.drawImage(chSpr(0,false,false),L.ox+72,SC.floorB-26);});return{el:L.ox+112,ella:L.ox+60};},
endbg(){sceneClip(()=>{zooScene();drawChar('ella',L.ox+54,SC.charY+bob(),{face:'happy',arms:'hug'});drawChar('el',L.ox+80,SC.charY-bob(),{flip:true,face:'happy',arms:'up'});cx.drawImage(chSpr(0,false,true),L.ox+100,SC.floorB-28);cx.drawImage(aniSpr(2,true),L.ox+140,SC.floorY-22);});},
endTitle:'¡QUÉ DÍA!',endLine:st=>{const al=Array.isArray(st.album)?st.album:[];const cnt={};al.forEach(p=>{if(p.an>=0)cnt[p.an]=(cnt[p.an]||0)+1;});const fav=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];return al.length+' fotos'+(fav!==undefined?' · favorito: '+ANI[+fav].n:'');}};
