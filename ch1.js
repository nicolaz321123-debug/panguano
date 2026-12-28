/* ================= CAPÍTULO 1: UNIVERSIDAD (encerrado en el baño) ================= */
const TOOLS=['Destornillador','Llave','Gancho','Tarjeta'];
const SY=[{t:'Estrella roja',c:'#ff5d5d',sh:'star'},{t:'Estrella azul',c:'#5db4ff',sh:'star'},{t:'Cruz roja',c:'#ff5d5d',sh:'cross'},{t:'Cruz verde',c:'#5fd38d',sh:'cross'},{t:'Círculo azul',c:'#5db4ff',sh:'circle'},{t:'Triángulo verde',c:'#5fd38d',sh:'tri'}];
Object.assign(INTRO,{
f1:{t:'LA TRAVESURA',s:'Él entró al baño… y ella empezó a jugar con la chapa.',el:'Toca la puerta rápido para ABRIRLA.',ella:'Toca la puerta rápido para TRABARLA.'},
f2:{t:'EL PÁNICO',s:'La chapa se dañó y a Panguano le entró el miedo. Ella lo calma desde afuera: respiren juntos.',el:'Toca RESPIRAR cuando el círculo llene el aro. Si tocan los dos en el mismo latido, ¡se sincronizan!',ella:'Toca RESPIRAR cuando el círculo llene el aro. Si tocan los dos en el mismo latido, ¡se sincronizan!'},
f3:{t:'EL RESCATE',s:'Hay que desarmar la chapa entre los dos. Hablen por llamada.',el:'Mira la pieza de la chapa y dile a ella su forma y color.',ella:'Busca en el manual qué herramienta va y pásasela.'},
f4:{t:'CHARLOTTE AL RESCATE',s:'La última pieza solo pasa por debajo de la puerta… con Charlotte.',el:'Toca para LLAMARLA. Solo avanza si tocan los dos. Si se distrae, ¡quieto!',ella:'Toca para tirarle SEMILLAS. Solo avanza si tocan los dos. Si se distrae, ¡quieto!'}});
function newRound(d){d.map=[0,1,2,3,4,5].map(()=>Math.floor(Math.random()*4));d.target=Math.floor(Math.random()*6);}
PH.f1={init(G){G.tl=10;G.d={bar:50};},
play(G,e,a,dt){const d=G.d;d.bar=clamp(50+(num(e.n)-num(a.n))*2.5,0,100);G.tl-=dt;G.clock+=dt;
if(G.tl<=0||d.bar<=0||d.bar>=100){if(d.bar>50){G.sc.el+=100;done(G,'Panguano ganó el forcejeo… ¡pero la chapa se dañó! Quedó encerrado.');}
else if(d.bar<50){G.sc.ella+=100;done(G,'¡Novia trabó la puerta! Panguano quedó encerrado.');}else done(G,'Empate… y la chapa se dañó. Panguano quedó encerrado.');}},
bot(G,r,dt){bt.f+=dt*5;B.n=Math.floor(bt.f);}};
PH.f2={init(G){G.tl=24;G.d={s:55,lb:{el:-1,ella:-1},sb:-1,sync:0,le:[0,0],la:[0,0],hits:{el:0,ella:0}};},
play(G,e,a,dt){const d=G.d,ea=arr(e.a,2),aa=arr(a.a,2);
const dbe=delta(ea[1]-d.le[1]),dba=delta(aa[1]-d.la[1]);d.le=ea;d.la=aa;
d.s=clamp(d.s+2.5*dt+3*(dbe+dba),0,100);
[['el',e],['ella',a]].forEach(([r,x])=>{const b=Math.floor(num(x.b));if(b>=0&&b!==d.lb[r]){d.lb[r]=b;d.hits[r]++;d.s=clamp(d.s-4,0,100);G.sc[r]+=5;}});
if(d.lb.el>=0&&d.lb.el===d.lb.ella&&d.sb!==d.lb.el){d.sb=d.lb.el;d.sync++;d.s=clamp(d.s-10,0,100);G.sc.el+=15;G.sc.ella+=15;}
G.tl-=dt;G.clock+=dt;
if(G.tl<=0){const bonus=Math.round(100-d.s);G.sc.el+=bonus;G.sc.ella+=bonus;done(G,d.s>=70?'Muertos del susto los dos. Se sincronizaron '+d.sync+' veces.':d.s>=35?'Más o menos calmados. Se sincronizaron '+d.sync+' veces.':'¡Calma total! Se sincronizaron '+d.sync+' veces.');}},
bot(G,r,dt){const ph=(now-L.brT0)%2400,beat=Math.floor((now-L.brT0)/2400);if(ph>1000&&ph<1400&&B.b!==beat&&bt.f!==beat){bt.f=beat;if(Math.random()<.75){B.b=beat;B.a[0]++;}else B.a[1]++;}}};
PH.f3={init(G){G.d={round:0,fb:'',fbn:0,lk:0,lt:-1};newRound(G.d);},
play(G,e,a,dt){const d=G.d;G.clock+=dt;const k=num(a.k);
if(k>d.lk){d.lk=k;const tool=clamp(Math.floor(num(a.tool)),0,3);d.lt=tool;
if(tool===d.map[d.target]){G.sc.el+=40;G.sc.ella+=40;d.round++;d.fb='ok';d.fbn++;if(d.round>=3)done(G,'¡Chapa desarmada! Solo falta la última pieza…');else newRound(d);}
else{G.clock+=15;d.fb='bad';d.fbn++;}}},
bot(G,r,dt){if(r==='ella'&&bt.t>=3.5){bt.t=0;B.tool=Math.random()<.8?G.d.map[G.d.target]:Math.floor(Math.random()*4);B.k++;}}};
PH.f4={init(G){G.d={p:0,dis:0,nx:3+Math.random()*2,le:0,la:0,be:0,ba:0};},
play(G,e,a,dt){const d=G.d;G.clock+=dt;const de=delta(num(e.n)-d.le),da=delta(num(a.n)-d.la);d.le=num(e.n);d.la=num(a.n);
if(d.dis>0){d.p=Math.max(0,d.p-(de+da)*2);d.dis-=dt;if(d.dis<=0){d.dis=0;d.nx=2.5+Math.random()*3;}}
else{d.be+=de;d.ba+=da;const pr=Math.min(d.be,d.ba);d.p+=pr*5;d.be=Math.min(3,d.be-pr);d.ba=Math.min(3,d.ba-pr);d.nx-=dt;if(d.nx<=0)d.dis=1.5;}
if(d.p>=100){d.p=100;G.sc.el+=50;G.sc.ella+=50;done(G,'¡Charlotte llegó con la pieza! La puerta se abrió.');}},
bot(G,r,dt){if(!(G.d.dis>0)){bt.f+=dt*3;B.n=Math.floor(bt.f);}}};

/* ---- house scene ---- */
function drawScene(o){o=o||{};const ox=L.ox;const bathDark=!!o.bathDark;
cx.fillStyle='#e3c39a';cx.fillRect(0,SC.wallTop,ox+SC.doorX,SC.floorY-SC.wallTop);
cx.fillStyle='#d4ab7a';for(let y=SC.wallTop+8;y<SC.floorY;y+=24)for(let x=(y/24|0)%2*12;x<ox+SC.doorX;x+=24)cx.fillRect(x,y,3,3);
cx.fillStyle='#c9a373';cx.fillRect(0,SC.floorY-22,ox+SC.doorX,22);cx.fillStyle='#b58e5e';cx.fillRect(0,SC.floorY-22,ox+SC.doorX,2);
cx.fillStyle='#a86a3c';cx.fillRect(0,SC.floorY,ox+SC.doorX,SC.floorB-SC.floorY);cx.fillStyle='#8a5430';for(let x=0;x<ox+SC.doorX;x+=18)cx.fillRect(x,SC.floorY,1,SC.floorB-SC.floorY);for(let y=SC.floorY+10;y<SC.floorB;y+=12)cx.fillRect(0,y,ox+SC.doorX,1);
cx.fillStyle='#b8405a';cx.fillRect(ox+22,SC.floorY+24,50,8);cx.fillStyle='#ffd166';cx.fillRect(ox+26,SC.floorY+26,42,1);cx.fillRect(ox+26,SC.floorY+30,42,1);
cx.drawImage(propSpr('frame'),ox+12,SC.wallTop+32);cx.drawImage(propSpr('plant'),ox+2,SC.floorY-28);cx.drawImage(propSpr('lamp'),ox+46,SC.wallTop+2);cx.drawImage(propSpr('switch'),ox+72,SC.wallTop+64);
cx.fillStyle='#6b4a3a';cx.fillRect(ox+SC.doorX,SC.wallTop,SC.doorW,SC.floorY-SC.wallTop+2);cx.fillStyle='#4e3428';cx.fillRect(ox+SC.doorX,SC.wallTop,2,SC.floorY-SC.wallTop);cx.fillRect(ox+SC.doorX+SC.doorW-2,SC.wallTop,2,SC.floorY-SC.wallTop);
const bx=ox+SC.doorX+SC.doorW;
cx.fillStyle=bathDark?'#1a2a33':'#cdeaf0';cx.fillRect(bx,SC.wallTop,W-bx,SC.floorY-SC.wallTop);
cx.fillStyle=bathDark?'#142128':'#a8d2db';for(let x=bx;x<W;x+=12)cx.fillRect(x,SC.wallTop,1,SC.floorY-SC.wallTop);for(let y=SC.wallTop;y<SC.floorY;y+=12)cx.fillRect(bx,y,W-bx,1);
for(let y=SC.floorY;y<SC.floorB;y+=8)for(let x=bx;x<W;x+=8){cx.fillStyle=((x-bx+y)/8|0)%2?(bathDark?'#1c1c26':'#f3f0e6'):(bathDark?'#15151e':'#cfd8dc');cx.fillRect(x,y,8,8);}
cx.drawImage(propSpr('shower'),ox+170,SC.wallTop+8);cx.drawImage(propSpr('mirror'),ox+136,SC.wallTop+30);cx.drawImage(propSpr('sink'),ox+134,SC.floorY-70);cx.drawImage(propSpr('toilet'),ox+104,SC.floorY-52);cx.drawImage(propSpr('towel'),ox+120,SC.wallTop+50);
cx.drawImage(propSpr(bathDark?'bulboff':'bulb'),ox+124,SC.wallTop);
if(bathDark){cx.fillStyle='rgba(0,0,8,0.78)';cx.fillRect(bx,SC.wallTop,W-bx,SC.floorB-SC.wallTop);}
const dsh=L.doorShake>now?Math.round(Math.sin(now/25)*2):0;
if(o.doorOpen){cx.fillStyle='#8a5a3a';cx.fillRect(ox+SC.doorX-12,SC.wallTop+2,10,SC.floorY-SC.wallTop-2);cx.fillStyle='#6b4a3a';cx.fillRect(ox+SC.doorX-10,SC.wallTop+12,6,60);cx.fillRect(ox+SC.doorX-10,SC.wallTop+90,6,70);cx.fillStyle='#f2c94c';cx.fillRect(ox+SC.doorX-11,SC.floorY-84,2,3);}
else{const dx=ox+SC.doorX+2+dsh;cx.fillStyle='#9a6a44';cx.fillRect(dx,SC.wallTop+2,SC.doorW-4,SC.floorY-SC.wallTop-2);cx.fillStyle='#7d5435';cx.fillRect(dx+2,SC.wallTop+12,SC.doorW-8,60);cx.fillRect(dx+2,SC.wallTop+90,SC.doorW-8,70);cx.fillStyle='#f2c94c';cx.fillRect(dx-1,SC.floorY-84,3,3);cx.fillRect(dx+SC.doorW-6,SC.floorY-84,3,3);if(o.gap){cx.fillStyle='#120f1f';cx.fillRect(dx,SC.floorY-6,SC.doorW-4,6);}}
cx.fillStyle='#8a5a3a';cx.fillRect(ox+SC.doorX,SC.floorY,SC.doorW,SC.floorB-SC.floorY);cx.fillStyle='#6b4a3a';cx.fillRect(ox+SC.doorX+4,SC.floorY,6,SC.floorB-SC.floorY);}
function darkEyes(x,y){cx.fillStyle='#ffffff';cx.fillRect(x+15,y+17,3,2);cx.fillRect(x+22,y+17,3,2);}
const HER=()=>L.ox+48,HIM=()=>L.ox+98;
function toolSlide(i,ok,ox){fx({life:900,draw(k){cx.drawImage(propSpr('tool'+i),Math.round(ox+54+54*Math.min(1,k*1.4)),SC.floorB-18);},then(){L.fb={ok,t:now};}});}

PR.f1=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play';
['el','ella'].forEach(r=>{const n=num(I[r].n);if(L.seen['n'+r]!==undefined&&n>L.seen['n'+r]){L.doorShake=now+200;pop(L.ox+SC.doorX+7,SC.wallTop+40,r==='el'?'¡UMPF!':'¡JA!',r==='el'?'#5fd38d':'#ff6b9d');if(r===me)snd('tap');else snd('knock');}L.seen['n'+r]=n;});
drawScene();const f=((now/150)|0)%2;drawChar('ella',HER(),SC.charY,{arms:play?'fwd':'down',face:play?'happy':'n',legs:play?(f?1:0):0});drawChar('el',HIM(),SC.charY,{flip:true,arms:play?'fwd':'down',face:play?'angry':'n',legs:play?(f?2:0):0});
if(play)hit(L.ox+SC.doorX-20,SC.wallTop,SC.doorW+40,SC.floorY-SC.wallTop,'tap');
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s',W/2,SC.panelY+6,{align:'center',size:12,color:'#ffd166'});
meter(8,SC.panelY+24,W-16,14,num(d.bar)/100,'#5fd38d');T('TRABADA',8,SC.panelY+41,{color:'#ff6b9d'});T('ABIERTA',W-8,SC.panelY+41,{align:'right',color:'#5fd38d'});
btn(8,SC.panelY+54,W-16,H-SC.panelY-62,me==='el'?'¡ABRIR!':'¡TRABAR!','tap',{color:me==='el'?'#5fd38d':'#ff6b9d',shadow:me==='el'?'#2f8f58':'#b8456c',size:14,disabled:!play});};
PR.f2=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',s=clamp(num(d.s),0,100),ox=L.ox;
if(play&&!isHost()&&Number.isFinite(num(st.tl))){const est=now-(24-num(st.tl))*1000;L.brT0=L.brT0*0.9+est*0.1;}
const hits=d.hits||{};['el','ella'].forEach(r=>{const h=num(hits[r]);if(L.seen['h'+r]!==undefined&&h>L.seen['h'+r]){const x=r==='ella'?HER()+20:HIM()+20;fx({life:600,draw(k){cx.strokeStyle='#5db4ff';cx.globalAlpha=1-k;cx.lineWidth=2;cx.strokeRect(x-20-k*8,SC.charY-k*8,40+k*16,60+k*16);cx.globalAlpha=1;}});}L.seen['h'+r]=h;});
const sy=num(d.sync);if(L.seen.sy!==undefined&&sy>L.seen.sy){pop(ox+SC.doorX+7,SC.wallTop+40,'¡SINCRO!','#ff6b9d');for(let i=0;i<4;i++)heart(ox+70+i*14,SC.charY-10+(i%2)*8);L.bubble={t:now+1400,text:'Respira amor'};snd('heart');}L.seen.sy=sy;
drawScene();const ph=(now-L.brT0)%2400,k=0.5-0.5*Math.cos(2*Math.PI*ph/2400);const br=play?Math.round(k*2):0;
drawChar('ella',HER(),SC.charY-br,{face:play?'happy':'n',arms:'fwd'});
const tr=play?Math.round(Math.sin(now/40)*s/40):0;drawChar('el',HIM()+tr,SC.charY-br,{flip:true,face:s>=45?'scared':'n'});
if(L.bubble&&L.bubble.t>now)bubble(ox+68,SC.charY-6,L.bubble.text);
panel();T(Math.max(0,Math.ceil(num(st.tl)))+' s',W/2,SC.panelY+4,{align:'center',size:10,color:'#ffd166'});
meter(8,SC.panelY+18,W-16,14,s/100,'#ff5d5d','SUSTO '+Math.round(s)+'%');
const R0=Math.min(30,Math.floor((H-SC.panelY-64)/2)),r=Math.round(R0*0.3+R0*0.7*k),cyy=SC.panelY+44+R0;
cx.strokeStyle='#fff7e6';cx.lineWidth=2;cx.strokeRect(W/2-R0-2,cyy-R0-2,R0*2+4,R0*2+4);cx.fillStyle=k>0.86?'#ff6b9d':'#5db4ff';cx.fillRect(W/2-r,cyy-r,r*2,r*2);
const beat=Math.floor((now-L.brT0)/2400),lb=d.lb||{};
[['el','ÉL',8],['ella','ELLA',W-8]].forEach(([rr,name,x])=>{const hit=num(lb[rr])===beat;T(name,x,cyy-4,{align:rr==='el'?'left':'right',color:hit?'#5fd38d':'#6b668f'});if(hit)T('✓',x,cyy+8,{align:rr==='el'?'left':'right',color:'#5fd38d'});});
if(L.fb&&L.fb.t+800>now)T(L.fb.ok?'¡BIEN!':'TARDE',8,SC.panelY+35,{color:L.fb.ok?'#5fd38d':'#ff5d5d'});
T('SINCRO x'+sy,W-8,SC.panelY+35,{align:'right',color:'#ff6b9d'});
if(play)hit(0,SC.panelY+34,W,H-SC.panelY-34,'breath');T('toquen juntos al llenar',W/2,H-12,{align:'center',color:'#b9b3d9'});};
PR.f3=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',ox=L.ox;const tg=clamp(Math.floor(num(d.target)),0,5),mp=arr(d.map,6).map(x=>clamp(Math.floor(x),0,3)),rd=clamp(Math.floor(num(d.round)),0,2);
const fbn=num(d.fbn);if(L.seen.f!==undefined&&fbn>L.seen.f){toolSlide(clamp(Math.floor(num(d.lt)),0,3),d.fb==='ok',ox);snd(d.fb==='ok'?'ok':'bad');if(d.fb==='ok')L.doorShake=now+200;}L.seen.f=fbn;
drawScene({gap:true});drawChar('ella',HER(),SC.charY+bob(),{arms:'fwd',face:'n'});drawChar('el',HIM(),SC.charY,{flip:true,arms:'fwd',face:'n'});
if(L.fb&&L.fb.t+1200>now){const ok=L.fb.ok;T(ok?'¡ESA ERA!':'¡NO ES!',ox+SC.doorX+7,SC.wallTop+30,{align:'center',color:ok?'#5fd38d':'#ff5d5d',shadow:'#120f1f'});if(!ok)T('+30 min',ox+SC.doorX+7,SC.wallTop+42,{align:'center',color:'#ff5d5d',shadow:'#120f1f'});}
if(S.practice&&me==='ella'&&play)bubble(ox+118,SC.charY-6,'Veo: '+SY[tg].t.toLowerCase(),{n:12});
panel();T('PIEZA '+(rd+1)+' DE 3',W/2,SC.panelY+5,{align:'center',color:'#ffd166'});
if(me==='el'){const pw=Math.min(140,W-20),px=(W-pw)/2,ph=H-SC.panelY-46;box(px,SC.panelY+18,pw,ph,'#6b6b80','#b9b9c6');cx.fillStyle='#4a4a5e';[[px+5,SC.panelY+23],[px+pw-9,SC.panelY+23],[px+5,SC.panelY+ph+9],[px+pw-9,SC.panelY+ph+9]].forEach(p=>cx.fillRect(p[0],p[1],4,4));
const sc=Math.max(3,Math.min(6,Math.floor((ph-30)/8)));const sp=shapeSpr(SY[tg].sh,SY[tg].c,sc);cx.drawImage(sp,Math.round(W/2-sp.width/2),SC.panelY+24);cx.fillStyle='#120f1f';cx.fillRect(W/2-5,SC.panelY+ph-6,10,10);
T(SY[tg].t,W/2,H-14,{align:'center',color:SY[tg].c});}
else{const mw=Math.min(100,W/2-6);box(4,SC.panelY+16,mw,H-SC.panelY-20,'#fff7e6','#c9a373');T('MANUAL',4+mw/2,SC.panelY+21,{align:'center',color:'#6b4a3a'});
const rh=Math.max(11,Math.floor((H-SC.panelY-40)/6));SY.forEach((y,i)=>{const yy=SC.panelY+32+i*rh;cx.drawImage(shapeSpr(y.sh,y.c,1),9,yy);T(TOOLS[mp[i]].slice(0,Math.floor((mw-22)/8)),20,yy+1,{color:'#120f1f'});cx.fillStyle=y.c;cx.fillRect(9,yy+10,mw-14,1);});
const tx=mw+10,tw=Math.floor((W-tx-6)/2),th=Math.floor((H-SC.panelY-26)/2);TOOLS.forEach((t,i)=>{const x=tx+(i%2)*(tw+2),y=SC.panelY+18+((i/2)|0)*(th+4);btn(x,y,tw-2,th,'','t'+i,{color:'#383369',shadow:'#1a1733',disabled:!play});cx.drawImage(propSpr('tool'+i),x+Math.round(tw/2)-9,y+4);T(t.slice(0,Math.floor((tw-4)/8)),x+tw/2-1,y+th-12,{align:'center'});});}};
PR.f4=function(st,I){const d=st.d||{},me=S.role,play=st.sub==='play',p=clamp(num(d.p),0,100),dis=num(d.dis)>0,ox=L.ox;
const ne=num(I.el.n),na=num(I.ella.n);
if(L.seen.e!==undefined&&ne>L.seen.e){L.bubble={who:'el',t:now+600,text:'¡Charlotte!'};if(me==='el')snd('blip');}L.seen.e=ne;
if(L.seen.a!==undefined&&na>L.seen.a){seedThrow(ox+70,SC.charY+30,ox+36+p*0.9,SC.floorB-8);if(me==='ella')snd('blip');}L.seen.a=na;
if(L.seen.p!==undefined&&p<L.seen.p-0.5){pop(ox+40+p,SC.floorY-10,'¡NO!','#ff5d5d');snd('bad');}L.seen.p=p;
drawScene({gap:true});drawChar('ella',HER(),SC.charY+bob(),{arms:play?'fwd':'down',face:dis?'scared':'happy'});drawChar('el',HIM(),SC.charY,{flip:true,arms:'fwd',face:dis?'scared':'n'});
if(L.bubble&&L.bubble.t>now)bubble(ox+118,SC.charY-6,L.bubble.text);
const chx=ox+34+p*0.9;cx.drawImage(chSpr(dis?0:((now/120)|0)%2+1,true,false),Math.round(chx),SC.floorB-26);if(dis)bubble(chx+10,SC.floorB-28,'?');
panel();meter(8,SC.panelY+8,W-16,14,p/100,'#ffd166');cx.drawImage(chSpr(0,true,false),Math.round(8+(W-36)*p/100),SC.panelY);
T(dis?'¡SE DISTRAJO! QUIETOS':'¡JUNTOS! TOQUEN LOS DOS',W/2,SC.panelY+28,{align:'center',color:dis?'#ff5d5d':'#5fd38d'});
btn(8,SC.panelY+42,W-16,H-SC.panelY-50,me==='el'?'¡CHARLOTTE!':'¡SEMILLA!','tap',{color:dis?'#ff5d5d':'#ffd166',shadow:dis?'#a33636':'#c79a4a',size:12,disabled:!play});};
CH[1]={name:'UNIVERSIDAD',order:['f1','f2','f3','f4','q'],clock:c=>fmtClock(c),
setup:{f1:()=>{drawScene();drawChar('ella',HER(),SC.charY+bob());drawChar('el',HIM(),SC.charY,{flip:true});},f2:()=>{drawScene();drawChar('ella',HER(),SC.charY+bob());drawChar('el',HIM(),SC.charY,{flip:true,face:'scared'});},f3:()=>{drawScene({gap:true});drawChar('ella',HER(),SC.charY+bob());drawChar('el',HIM(),SC.charY,{flip:true});},f4:()=>{drawScene({gap:true});drawChar('ella',HER(),SC.charY+bob());drawChar('el',HIM(),SC.charY,{flip:true});cx.drawImage(chSpr(0,true,false),L.ox+34,SC.floorB-26);}},
qbg(){drawScene({doorOpen:true});drawChar('ella',L.ox+40,SC.charY+bob(),{face:'happy'});drawChar('el',L.ox+92,SC.charY-bob(),{flip:true,face:'happy'});cx.drawImage(chSpr(0,false,false),L.ox+72,SC.floorB-26);return{el:L.ox+112,ella:L.ox+60};},
endbg(){drawScene({doorOpen:true});drawChar('ella',L.ox+54,SC.charY+bob(),{face:'happy',arms:'hug'});drawChar('el',L.ox+80,SC.charY-bob(),{flip:true,face:'happy',arms:'up'});cx.drawImage(chSpr(0,false,true),L.ox+100,SC.floorB-28);},
endTitle:'¡PUERTA ABIERTA!',endLine:st=>'Encerrado '+fmtClock(st.clock)};
