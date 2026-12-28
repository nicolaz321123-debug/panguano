/* ================= VIAJE EN CARRITO entre ciudades ================= */
const TRIP={1:{to:'CALI',km:120,land:'cane',sky:['#ffb36b','#ff8fb3','#f5d7a1'],sun:'#ffd166'},2:{to:'PEREIRA',km:210,land:'coffee',sky:['#5db4ff','#8fd3ff','#cfeeff'],sun:'#fff1b8'},3:{to:'MEDELLÍN',km:200,land:'mountain',sky:['#6b5fb3','#b58cff','#ffb3c6'],sun:'#ffd166'}};
function tripSpr(name){if(SPR[name])return SPR[name];let c;
if(name==='car')c=mk(52,26,R=>{R(4,10,44,10,'#ff5d5d');R(12,2,26,9,'#ff5d5d');R(14,3,10,6,'#9ec8e8');R(26,3,10,6,'#9ec8e8');R(2,12,4,5,'#ffd166');R(46,12,4,4,'#ff8c42');R(8,18,10,8,'#1c1a22');R(34,18,10,8,'#1c1a22');R(11,21,4,3,'#9a9aa6');R(37,21,4,3,'#9a9aa6');R(4,10,44,2,'#ff8fb3');R(20,10,2,8,'#b8456c');});
else if(name==='palm')c=mk(24,40,R=>{R(10,14,4,26,'#a86a3c');R(9,20,2,20,'#8a5430');const g='#3f9a52';R(0,8,12,4,g);R(12,6,12,4,g);R(2,2,8,6,g);R(14,2,8,5,g);R(6,10,12,5,'#2f7a40');R(4,12,4,2,'#ffd166');});
else if(name==='cane')c=mk(16,30,R=>{for(let i=0;i<16;i+=4){R(i,6+(i%8),2,24,'#9acd5a');R(i+1,2+(i%8),1,6,'#c9d96a');}},false);
else if(name==='coffee')c=mk(18,16,R=>{R(2,4,14,12,'#2f7a40');R(0,8,18,6,'#2f7a40');R(5,2,8,4,'#3f9a52');R(4,8,2,2,'#ff5d5d');R(11,6,2,2,'#ff5d5d');R(8,12,2,2,'#ff5d5d');R(13,11,2,2,'#ff5d5d');});
else if(name==='finca')c=mk(40,30,R=>{R(4,12,32,18,'#f3f0e6');R(0,8,40,6,'#ff5d5d');R(8,2,24,8,'#ff5d5d');R(16,18,8,12,'#6b4a3a');R(6,16,6,6,'#5db4ff');R(28,16,6,6,'#5db4ff');R(0,26,40,4,'#3f9a52');R(0,20,3,10,'#8a5a3a');R(37,20,3,10,'#8a5a3a');});
else if(name==='sign')c=mk(44,36,R=>{R(0,0,44,18,'#2f8f58');R(2,2,40,14,'#3f9a52');R(20,18,4,18,'#9a9aa6');R(0,0,44,1,'#fff7e6');R(0,17,44,1,'#fff7e6');});
else if(name==='viaducto')c=mk(110,70,R=>{R(0,50,110,6,'#cfd8dc');R(0,56,110,2,'#9a9aa6');R(30,10,6,46,'#f3f0e6');R(74,10,6,46,'#f3f0e6');R(28,6,10,4,'#f3f0e6');R(72,6,10,4,'#f3f0e6');for(let i=1;i<6;i++){const dx=i*5;R(33-dx*1.6,12+i*6,1,38-i*6,'#9a9aa6');R(33+dx*1.6,12+i*6,1,38-i*6,'#9a9aa6');R(77-dx*1.6,12+i*6,1,38-i*6,'#9a9aa6');R(77+dx*1.6,12+i*6,1,38-i*6,'#9a9aa6');}R(0,58,110,12,'#5db4ff');});
else if(name==='catedral')c=mk(40,56,R=>{R(4,24,32,32,'#c9955a');R(2,10,10,46,'#c9955a');R(28,10,10,46,'#c9955a');R(4,4,6,6,'#8a5a3a');R(30,4,6,6,'#8a5a3a');R(6,0,2,5,'#ffd166');R(32,0,2,5,'#ffd166');R(16,36,8,20,'#6b4a3a');R(14,26,12,8,'#fff7e6');R(17,28,6,4,'#ffd166');R(5,30,4,8,'#5db4ff');R(31,30,4,8,'#5db4ff');});
else if(name==='escaleras')c=mk(40,40,R=>{for(let i=0;i<8;i++){R(i*5,40-i*5-5,40-i*5,5,'#ff8c42');R(i*5,40-i*5-6,40-i*5,1,'#ffd166');}R(0,0,6,40,'#5db4ff');});
else if(name==='mountain')c=mk(80,40,R=>{for(let i=0;i<40;i++)R(i,40-i,80-2*i,1,'#2f7a40');for(let i=0;i<40;i++)R(20+i,40-i,40-i,1,'#3f9a52');},false);
SPR[name]=c;return c;}
function startTrip(from){if(!TRIP[from])return false;S.trip={from,t0:now,dur:12000,done:false};S.view='trip';L.lastKey='';snd('open');return true;}
function finishTrip(){const to=S.trip.from+1;S.trip=null;S.view='world';const d=MAP.doors[to-1];P.tx=d.x+(S.role==='ella'?1:0);P.ty=d.y+1;P.x=P.tx*TS;P.y=P.ty*TS;P.dir='up';P.trail=[];S.inp=newInp(null);S.inp.pos=P.pos();pub();L.lastKey='';}
function screenTrip(){const tr=S.trip,cfg=TRIP[tr.from];const k=clamp((now-tr.t0)/tr.dur,0,1);const drive=k<0.8?1:Math.max(0,1-(k-0.8)/0.15);const off=(now-tr.t0)*0.12*(0.3+0.7*drive);
const skyH=Math.round(H*0.52),roadY=Math.round(H*0.66);
[0,1,2].forEach(i=>{cx.fillStyle=cfg.sky[i];cx.fillRect(0,Math.round(skyH*i/3),W,Math.round(skyH/3)+1);});
cx.fillStyle=cfg.sun;cx.fillRect(W-50,24,16,16);cx.fillRect(W-46,20,8,24);cx.fillRect(W-54,28,24,8);
cx.fillStyle='rgba(255,255,255,0.85)';for(let i=0;i<5;i++){const x=((i*90-off*0.15)%(W+80)+W+80)%(W+80)-40,y=20+(i*23)%60;cx.fillRect(Math.round(x),y,30,8);cx.fillRect(Math.round(x+6),y-5,16,5);}
for(let i=0;i<4;i++){const x=((i*140-off*0.2)%(W+160)+W+160)%(W+160)-80;cx.drawImage(tripSpr('mountain'),Math.round(x),skyH-36);}
cx.fillStyle='#3f9a52';cx.fillRect(0,skyH,W,roadY-skyH);
if(cfg.land==='cane'){for(let i=0;i<Math.ceil(W/16)+2;i++){const x=((i*16-off*0.6)%(W+32)+W+32)%(W+32)-16;cx.drawImage(tripSpr('cane'),Math.round(x),roadY-30);}for(let i=0;i<3;i++){const x=((i*150+40-off*0.45)%(W+100)+W+100)%(W+100)-50;cx.drawImage(tripSpr('palm'),Math.round(x),skyH-10);}}
else if(cfg.land==='coffee'){for(let r=0;r<3;r++)for(let i=0;i<Math.ceil(W/22)+2;i++){const x=((i*22+r*8-off*(0.35+r*0.12))%(W+44)+W+44)%(W+44)-22;cx.drawImage(tripSpr('coffee'),Math.round(x),skyH+4+r*14);}const fx=((80-off*0.3)%(W+200)+W+200)%(W+200)-100;cx.drawImage(tripSpr('finca'),Math.round(fx),skyH-8);}
else{for(let i=0;i<Math.ceil(W/22)+2;i++){const x=((i*22-off*0.4)%(W+44)+W+44)%(W+44)-22;cx.drawImage(tripSpr('coffee'),Math.round(x),skyH+8);}for(let i=0;i<10;i++){const x=((i*40-off*0.5)%(W+60)+W+60)%(W+60)-30;cx.fillStyle=MDC[i%6];cx.fillRect(Math.round(x),roadY-22,12,10);cx.fillStyle='#8a5a3a';cx.fillRect(Math.round(x),roadY-24,12,2);}}
cx.fillStyle='#3a3a4a';cx.fillRect(0,roadY,W,Math.round(H*0.2));cx.fillStyle='#fff7e6';for(let x=((-off)%40+40)%40-40;x<W;x+=40)cx.fillRect(Math.round(x),roadY+Math.round(H*0.1),20,2);cx.fillStyle='#9a9aa6';cx.fillRect(0,roadY,W,2);
cx.fillStyle='#2b2752';cx.fillRect(0,roadY+Math.round(H*0.2),W,H-roadY-Math.round(H*0.2));
const kmLeft=Math.max(0,Math.round(cfg.km*(1-k/0.8)));const sx=((W+40-(off*0.9)%(W*1.6)));if(sx>-60&&sx<W+10&&k<0.8){cx.drawImage(tripSpr('sign'),Math.round(sx),roadY-40);T(cfg.to,Math.round(sx)+22,roadY-36,{align:'center',size:6});T(kmLeft+' km',Math.round(sx)+22,roadY-28,{align:'center',size:6,color:'#ffd166'});}
if(k>0.7){const cxp=W+40-(k-0.7)/0.3*(W+40+10);const base=roadY-2;cx.save();cx.translate(Math.round(cxp),0);
if(tr.from===1){cx.fillStyle='#3f9a52';cx.fillRect(0,base-60,160,30);cx.drawImage(caliSpr('cristo'),10,base-90);cx.drawImage(caliSpr('torre'),70,base-100);cx.drawImage(caliSpr('ermita'),96,base-84);cx.drawImage(caliSpr('gato'),140,base-26);cx.fillStyle='#b9a6d6';[[40,base-64,22,34],[120,base-50,18,20]].forEach(r=>cx.fillRect(r[0],r[1],r[2],r[3]));}
else if(tr.from===2){cx.drawImage(tripSpr('viaducto'),0,base-72);cx.drawImage(tripSpr('catedral'),120,base-58);cx.drawImage(tripSpr('finca'),166,base-32);cx.drawImage(tripSpr('coffee'),110,base-16);}
else{cx.fillStyle='#4a9440';cx.fillRect(0,base-90,200,50);for(let i=0;i<9;i++){cx.fillStyle=MDC[i%6];cx.fillRect(10+i*18,base-82+(i%3)*8,12,10);}cx.drawImage(mdSpr('pueblito'),150,base-118);cx.fillStyle='#9a9aa6';cx.fillRect(0,base-44,200,4);for(let x=10;x<200;x+=40)cx.fillRect(x,base-40,4,40);cx.drawImage(mdSpr('metro'),40,base-60);cx.drawImage(tripSpr('escaleras'),100,base-40);cx.fillStyle='#1c1a22';cx.fillRect(0,base-120,200,1);cx.drawImage(mdSpr('gondola'),60,base-120);cx.drawImage(mdSpr('gondola'),130,base-120);}
cx.restore();}
const carX=Math.round(W*0.12),bounce=drive>0?Math.round(Math.sin(now/90)*1.5):0,carY=roadY+Math.round(H*0.1)-52+bounce;
if(drive>0){cx.fillStyle='rgba(255,255,255,0.4)';for(let i=0;i<3;i++)cx.fillRect(carX-12-i*10-((now/40)%8|0),carY+44-i*4,6,4);}
cx.drawImage(tripSpr('car'),carX,carY,104,52);
const head=(who,x)=>{cx.save();cx.beginPath();cx.rect(x,carY+5,20,14);cx.clip();cx.drawImage(charSpr(who,'happy',0,'down'),10,3,20,22,x,carY+2,20,22);cx.restore();};head('ella',carX+28);head('el',carX+52);
cx.drawImage(chSpr(0,false,k>0.8),carX+40,carY-30,30,36);cx.fillStyle='#ff6b9d';cx.fillRect(carX+58,carY-16+Math.round(Math.sin(now/80)*2),12,3);
if(drive>0&&((now/600)|0)%2===0)T('♪',carX+100,carY-20-((now/50)%20|0),{color:'#ffd166',size:10});
T(tr.from===1?'DE LA U A CALI':tr.from===2?'DE CALI A PEREIRA':'DE PEREIRA A MEDELLÍN',W/2,8,{align:'center',color:'#120f1f'});
if(k>=0.92){const d=dialog('',H-70,42);T('¡LLEGAMOS A '+cfg.to+'!',W/2,H-60,{align:'center',size:10,color:'#ffd166'});T('A para bajarse',W/2,H-42,{align:'center',color:'#b9b3d9'});hit(0,0,W,H,'tripend');}
else{btn(W-70,H-28,62,20,'SALTAR ▶','tripskip',{color:'#383369',shadow:'#1a1733',text:'#fff7e6'});}}
