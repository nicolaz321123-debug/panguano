/* ================= overworld tiles & map ================= */
const TS=16,MW=32,MH=46;
function rng(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function tile(name){if(SPR['t_'+name])return SPR['t_'+name];const r=rng(name.length*977+name.charCodeAt(0)*31);let c;
const G='#6cc15f',g='#58a84c',d='#4a9440';
if(name==='grass')c=mk(16,16,R=>{R(0,0,16,16,G);for(let i=0;i<7;i++){const x=(r()*16)|0,y=(r()*16)|0;R(x,y,2,1,g);}},false);
else if(name==='grass2')c=mk(16,16,R=>{R(0,0,16,16,G);for(let i=0;i<5;i++){const x=(r()*15)|0,y=(r()*15)|0;R(x,y,1,2,g);}R(3,10,2,2,d);},false);
else if(name==='tall')c=mk(16,16,R=>{R(0,0,16,16,G);for(let i=0;i<16;i+=3){R(i,6,1,10,d);R(i+1,4,1,12,g);R(i+2,8,1,8,d);}},false);
else if(name==='flower')c=mk(16,16,R=>{R(0,0,16,16,G);for(let i=0;i<4;i++){const x=(r()*16)|0,y=(r()*16)|0;R(x,y,2,1,g);}[[3,3,'#ff6b9d'],[10,5,'#ffd166'],[6,11,'#ffffff'],[12,12,'#ff6b9d']].forEach(f=>{R(f[0]-1,f[1],3,1,f[2]);R(f[0],f[1]-1,1,3,f[2]);R(f[0],f[1],1,1,'#ffd166');});},false);
else if(name==='path')c=mk(16,16,R=>{R(0,0,16,16,'#e2c391');for(let i=0;i<6;i++){const x=(r()*16)|0,y=(r()*16)|0;R(x,y,2,1,'#cfa870');}R(5,12,3,1,'#f0d7a8');},false);
else if(name==='pathEdge')c=mk(16,16,R=>{R(0,0,16,16,'#e2c391');R(0,0,16,2,G);R(0,2,16,1,'#b8d97a');},false);
else if(name==='water'||name==='water2')c=mk(16,16,R=>{R(0,0,16,16,'#3f8fd8');const o=name==='water2'?4:0;R(2+o,3,5,1,'#7fc3f5');R(9-o,9,5,1,'#7fc3f5');R(0+o,13,3,1,'#2d6fb0');R(12-o,5,3,1,'#2d6fb0');},false);
else if(name==='bridge')c=mk(16,16,R=>{R(0,0,16,16,'#a86a3c');for(let y=0;y<16;y+=4)R(0,y,16,1,'#7d4f2b');R(0,0,2,16,'#6b4a3a');R(14,0,2,16,'#6b4a3a');},false);
else if(name==='tree')c=mk(16,24,R=>{R(6,16,4,8,'#8a5a3a');R(7,17,1,6,'#6b4a3a');R(2,4,12,12,'#2f8a3e');R(4,2,8,2,'#2f8a3e');R(0,6,2,8,'#2f8a3e');R(14,6,2,8,'#2f8a3e');R(4,4,6,4,'#4fb35a');R(3,10,3,2,'#246d31');R(10,12,4,2,'#246d31');R(9,6,3,3,'#4fb35a');});
else if(name==='bush')c=mk(16,12,R=>{R(2,2,12,10,'#2f8a3e');R(0,5,16,6,'#2f8a3e');R(3,3,5,3,'#4fb35a');R(10,6,3,2,'#4fb35a');R(5,9,2,2,'#ff6b9d');});
else if(name==='rock')c=mk(16,12,R=>{R(3,3,10,9,'#9a9aa6');R(1,6,14,6,'#9a9aa6');R(4,4,4,2,'#c4c4cf');R(5,10,8,2,'#6b6b80');});
else if(name==='sign')c=mk(16,16,R=>{R(2,2,12,8,'#c9955a');R(2,2,12,2,'#e0b070');R(7,10,2,6,'#8a5a3a');R(4,5,8,1,'#6b4a3a');R(4,7,6,1,'#6b4a3a');});
else if(name==='busstop')c=mk(16,24,R=>{R(7,6,2,18,'#9a9aa6');R(2,0,12,8,'#5db4ff');R(3,1,10,6,'#2b2752');R(5,3,6,2,'#ffd166');});
else if(name==='butterfly')c=mk(8,6,R=>{R(0,0,3,4,'#ffd166');R(5,0,3,4,'#ffd166');R(1,1,1,1,'#ff6b9d');R(6,1,1,1,'#ff6b9d');R(3,1,2,4,'#1c1a22');},false);
else if(name==='butterfly2')c=mk(8,6,R=>{R(1,1,2,3,'#ffd166');R(5,1,2,3,'#ffd166');R(3,1,2,4,'#1c1a22');},false);
else if(name==='lock')c=mk(10,12,R=>{R(2,0,6,6,'#c4c4cf');R(3,1,4,4,'#120f1f');R(3,2,4,3,'#c4c4cf');R(0,5,10,7,'#ffd166');R(4,7,2,3,'#120f1f');});
else if(name==='mark')c=mk(8,12,R=>{R(2,0,4,8,'#ffd166');R(2,9,4,3,'#ffd166');});
SPR['t_'+name]=c;return c;}
function building(b){const k='b_'+b.type;if(SPR[k])return SPR[k];const w=b.w*TS,h=b.h*TS;let c;
if(b.type==='uni')c=mk(w,h+10,R=>{R(0,10,w,h,'#e8d9b5');R(0,10,w,6,'#b8456c');R(0,4,w,6,'#d8567f');R(w/2-16,0,32,6,'#d8567f');R(w/2-14,1,28,3,'#ffd166');for(let x=6;x<w-6;x+=16){R(x,20,6,h-24,'#fff7e6');R(x,20,6,2,'#c9b48a');}R(w/2-10,h-14,20,24,'#6b4a3a');R(w/2-7,h-10,14,20,'#2b2752');R(w/2-2,h+2,4,2,'#ffd166');for(let x=10;x<w-10;x+=24)R(x,h-26,8,8,'#9ec8e8');});
else if(b.type==='mall')c=mk(w,h+10,R=>{R(0,10,w,h,'#d9d9de');R(0,6,w,6,'#5db4ff');R(0,0,w,6,'#3b7fc4');R(4,2,w-8,2,'#ffd166');for(let x=4;x<w-4;x+=12)for(let y=18;y<h-14;y+=12)R(x,y,8,8,'#bfe3f5');R(w/2-14,h-12,28,22,'#2b2752');R(w/2-12,h-10,24,20,'#5db4ff');R(w/2-1,h-10,2,20,'#2b2752');});
else if(b.type==='zoo')c=mk(w,h+10,R=>{R(0,10,w,h,'#3f9a52');for(let x=0;x<w;x+=8)R(x,10,4,h,'#2f7a40');R(0,10,w,4,'#8a5a3a');R(w/2-20,0,40,12,'#8a5a3a');R(w/2-18,2,36,8,'#ffd166');R(w/2-12,h-10,24,20,'#6b4a3a');R(w/2-10,h-8,20,18,'#e2c391');for(let x=w/2-8;x<w/2+8;x+=4)R(x,h-8,1,18,'#6b4a3a');R(6,h-20,10,6,'#ffd166');R(8,h-22,6,2,'#ffd166');R(w-18,h-20,10,8,'#9a9aa6');});
else if(b.type==='metro')c=mk(w,h+10,R=>{R(0,10,w,h,'#f3f0e6');R(0,4,w,8,'#ff8c42');R(0,0,w,4,'#d9682a');for(let x=6;x<w-6;x+=14)R(x,18,8,10,'#9ec8e8');R(w/2-12,h-10,24,20,'#2b2752');R(w/2-10,h-8,20,18,'#5db4ff');R(w/2-1,h-8,2,18,'#2b2752');R(4,h-4,w-8,2,'#ff8c42');});
SPR[k]=c;return c;}
const MAP={t:[],solid:[],objs:[],bld:[],doors:[]};
function genMap(){const r=rng(2026);MAP.t=[];MAP.solid=[];for(let y=0;y<MH;y++){MAP.t.push([]);MAP.solid.push([]);for(let x=0;x<MW;x++){const v=r();MAP.t[y].push(v<.06?'flower':v<.16?'tall':v<.4?'grass2':'grass');MAP.solid[y].push(false);}}
for(let x=0;x<MW;x++){MAP.t[20][x]='water';MAP.t[21][x]='water2';MAP.solid[20][x]=MAP.solid[21][x]=true;}
const path=(x0,y0,x1,y1)=>{let x=x0,y=y0;const sx=Math.sign(x1-x0),sy=Math.sign(y1-y0);while(x!==x1||y!==y1){for(const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]]){const xx=x+dx,yy=y+dy;if(xx<MW&&yy<MH){MAP.t[yy][xx]=MAP.t[yy][xx].startsWith('water')?'bridge':'path';MAP.solid[yy][xx]=false;}}if(x!==x1)x+=sx;else y+=sy;}};
MAP.bld=[{type:'uni',x:11,y:37,w:9,h:4,lvl:1,name:'UNIVERSIDAD'},{type:'mall',x:2,y:24,w:7,h:4,lvl:2,name:'CALI'},{type:'zoo',x:20,y:13,w:8,h:4,lvl:3,name:'PEREIRA'},{type:'metro',x:11,y:3,w:9,h:4,lvl:4,name:'MEDELLÍN'}];
MAP.doors=MAP.bld.map(b=>({x:b.x+Math.floor(b.w/2),y:b.y+b.h,lvl:b.lvl,name:b.name}));
const D=MAP.doors;path(D[0].x-1,D[0].y,D[0].x-1,31);path(5,31,15,31);path(D[1].x-1,D[1].y,D[1].x-1,31);path(D[0].x-1,31,D[0].x-1,18);path(14,18,D[2].x-1,18);path(D[2].x-1,D[2].y,D[2].x-1,18);path(D[3].x-1,D[3].y,D[3].x-1,18);
MAP.bld.forEach(b=>{for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){MAP.solid[y][x]=true;MAP.t[y][x]='grass';}});
MAP.objs=[];const near=(x,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const yy=y+dy,xx=x+dx;if(yy<0||xx<0||yy>=MH||xx>=MW)continue;const t=MAP.t[yy][xx];if(t==='path'||t==='bridge'||MAP.solid[yy][xx])return true;}return false;};
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const t=MAP.t[y][x];if(t.startsWith('water')||t==='path'||t==='bridge'||MAP.solid[y][x])continue;
const edge=x===0||y===0||x===MW-1||y===MH-1;const v=r();
if(edge||(!near(x,y)&&v<.14)){MAP.objs.push({k:'tree',x,y});MAP.solid[y][x]=true;}
else if(!near(x,y)&&v<.17){MAP.objs.push({k:'bush',x,y});MAP.solid[y][x]=true;}
else if(!near(x,y)&&v<.19){MAP.objs.push({k:'rock',x,y});MAP.solid[y][x]=true;}}
MAP.objs.push({k:'busstop',x:D[0].x+2,y:D[0].y+1});MAP.solid[D[0].y+1][D[0].x+2]=true;
MAP.objs.push({k:'sign',x:D[0].x-3,y:D[0].y+1,text:'¡Bienvenidos! Caminen hasta la puerta de la universidad y toquen A.'});MAP.solid[D[0].y+1][D[0].x-3]=true;
MAP.objs.push({k:'sign',x:17,y:22,text:'Río Cauca. El puente lleva a Pereira y Medellín.'});MAP.solid[22][17]=true;}
genMap();
const BF=[];for(let i=0;i<10;i++)BF.push({x:Math.random()*MW*TS,y:Math.random()*MH*TS,t:Math.random()*100});


/* ================= overworld player ================= */
const P={tx:0,ty:0,x:0,y:0,dir:'down',mv:0,frame:0,walkT:0,trail:[],held:null,lvlNear:null,
init(){const d=MAP.doors[0];this.tx=d.x;this.ty=d.y+2;if(S.role==='ella')this.tx+=1;this.x=this.tx*TS;this.y=this.ty*TS;this.trail=[];},
pos(){return{x:this.tx,y:this.ty,d:this.dir};},
free(x,y){return x>=0&&y>=0&&x<MW&&y<MH&&!MAP.solid[y][x];},
step(dt){const spd=90*dt;if(this.mv>0){this.mv-=spd;const dx={left:-1,right:1}[this.dir]||0,dy={up:-1,down:1}[this.dir]||0;this.x=this.tx*TS-dx*Math.max(0,this.mv);this.y=this.ty*TS-dy*Math.max(0,this.mv);this.walkT+=dt*9;this.frame=1+(Math.floor(this.walkT)%2);if(this.mv<=0){this.mv=0;this.x=this.tx*TS;this.y=this.ty*TS;}}
if(this.mv<=0){if(this.held){this.dir=this.held;const dx={left:-1,right:1}[this.dir]||0,dy={up:-1,down:1}[this.dir]||0;const nx=this.tx+dx,ny=this.ty+dy;
if(this.free(nx,ny)&&!this.blocked(nx,ny)){this.trail.unshift({x:this.tx,y:this.ty});if(this.trail.length>3)this.trail.pop();this.tx=nx;this.ty=ny;this.mv=TS;if(MAP.t[ny][nx]==='tall')puff(this.x+8-cam.x,this.y+22-cam.y);S.inp.pos=this.pos();S.inp.lvl=null;pub();}}else this.frame=0;}
const d=MAP.doors.find(d=>Math.abs(d.x-this.tx)<=1&&(this.ty===d.y||this.ty===d.y+1));this.lvlNear=d||null;},
blocked(x,y){const p=peerPos();return !!(p&&p.x===x&&p.y===y);},
facing(){const dx={left:-1,right:1}[this.dir]||0,dy={up:-1,down:1}[this.dir]||0;return{x:this.tx+dx,y:this.ty+dy};}};
function peerPos(){if(S.practice)return BOTP;const p=peer();const q=p&&p.presence.inp&&p.presence.inp.pos;if(!q||typeof q!=='object')return null;return{x:clamp(Math.floor(num(q.x)),0,MW-1),y:clamp(Math.floor(num(q.y)),0,MH-1),d:['up','down','left','right'].includes(q.d)?q.d:'down'};}
const cam={x:0,y:0};
function msg(text){L.msg={text,t:now};}


function drawTd(who,dir,frame,x,y){const flip=dir==='right';cx.save();cx.translate(Math.round(x),Math.round(y));if(flip){cx.scale(-1,1);cx.translate(-16,0);}cx.drawImage(tdSpr(who,dir==='right'?'left':dir,frame),0,0);cx.restore();}
function screenWorld(){const me=S.role;
cam.x=clamp(Math.round(P.x+8-W/2),0,MW*TS-W);cam.y=clamp(Math.round(P.y+12-H/2+20),0,MH*TS-H);
const x0=Math.floor(cam.x/TS),y0=Math.floor(cam.y/TS),x1=Math.min(MW-1,x0+Math.ceil(W/TS)+1),y1=Math.min(MH-1,y0+Math.ceil(H/TS)+1);
const wf=((now/500)|0)%2;
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let t=MAP.t[y][x];if(t==='water'||t==='water2')t=(x+y+wf)%2?'water':'water2';cx.drawImage(tile(t),x*TS-cam.x,y*TS-cam.y);
if(t==='path'&&y>0&&!['path','bridge'].includes(MAP.t[y-1][x])&&!MAP.solid[y-1][x]){cx.fillStyle='#b8d97a';cx.fillRect(x*TS-cam.x,y*TS-cam.y,TS,1);}}
MAP.doors.forEach(d=>{const open=d.lvl<=S.unl;const zx=(d.x-1)*TS-cam.x,zy=d.y*TS-cam.y;if(zx<-60||zx>W+60||zy<-40||zy>H+40)return;cx.fillStyle=open?'rgba(255,209,102,'+(0.18+0.12*Math.sin(now/400)).toFixed(2)+')':'rgba(120,120,140,0.18)';cx.fillRect(zx,zy,TS*3,TS*2);cx.strokeStyle=open?'#ffd166':'#9a9aa6';cx.lineWidth=1;cx.strokeRect(zx+0.5,zy+0.5,TS*3-1,TS*2-1);});
const ents=[];
MAP.objs.forEach(o=>{if(o.x<x0-1||o.x>x1||o.y<y0-1||o.y>y1+1)return;const sp=tile(o.k);ents.push({y:o.y*TS+TS,draw(){if(o.k==='tree'||o.k==='bush'||o.k==='rock')shadow(o.x*TS+8-cam.x,o.y*TS+TS-2-cam.y,14);cx.drawImage(sp,o.x*TS-cam.x,o.y*TS+TS-sp.height-cam.y);}});});
MAP.bld.forEach(b=>{const sp=building(b);ents.push({y:b.y*TS+b.h*TS-8,draw(){cx.drawImage(sp,b.x*TS-cam.x,b.y*TS-10-cam.y);const open=b.lvl<=S.unl;T(b.name,b.x*TS+b.w*TS/2-cam.x,b.y*TS-22-cam.y,{align:'center',color:open?'#ffd166':'#b9b3d9',shadow:'#120f1f'});
const d=MAP.doors[b.lvl-1];if(!open)cx.drawImage(tile('lock'),d.x*TS+3-cam.x,d.y*TS-14-cam.y);else cx.drawImage(tile('mark'),d.x*TS+4-cam.x,d.y*TS-16+Math.round(Math.sin(now/300)*2)-cam.y);}});});
const pp=peerPos();
if(pp){const o=other(me),f=S.practice?0:((now/200)|0)%2+1;const moving=L.pp&&(L.pp.x!==pp.x||L.pp.y!==pp.y);L.ppT=moving?now:L.ppT||0;L.pp=pp;const fr=(now-(L.ppT||0)<250)?f:0;
ents.push({y:pp.y*TS+TS,draw(){shadow(pp.x*TS+8-cam.x,pp.y*TS+15-cam.y,12);drawTd(o,pp.d,fr,pp.x*TS-cam.x,pp.y*TS-8-cam.y);T(NAMES[o],pp.x*TS+8-cam.x,pp.y*TS-20-cam.y,{align:'center',color:'#b9b3d9',shadow:'#120f1f'});}});}
const tr=P.trail[0]||{x:P.tx,y:P.ty};const cxp=tr.x*TS+(P.mv>0?(P.tx*TS-tr.x*TS)*(1-P.mv/TS):0),cyp=tr.y*TS+(P.mv>0?(P.ty*TS-tr.y*TS)*(1-P.mv/TS):0);
ents.push({y:cyp+TS-1,draw(){cx.drawImage(chTd(P.mv>0?((now/120)|0)%2:0),Math.round(cxp+3-cam.x),Math.round(cyp+8-cam.y));}});
ents.push({y:P.y+TS,draw(){shadow(P.x+8-cam.x,P.y+15-cam.y,12);drawTd(me,P.dir,P.frame,P.x-cam.x,P.y-8-cam.y);}});
ents.sort((a,b)=>a.y-b.y).forEach(e=>e.draw());
BF.forEach((b,i)=>{b.x+=Math.sin(now/700+i)*0.4;b.y+=Math.cos(now/900+i*1.3)*0.3;const sx=b.x-cam.x,sy=b.y-cam.y;if(sx>-8&&sx<W&&sy>-8&&sy<H)cx.drawImage(tile(((now/150+i)|0)%2?'butterfly':'butterfly2'),Math.round(sx),Math.round(sy));});
const tint=lightTint();if(tint){cx.fillStyle=tint;cx.fillRect(0,0,W,H);}
if(isNight()){MAP.doors.forEach(d=>{const lx=d.x*TS+8-cam.x,ly=d.y*TS-10-cam.y;if(lx>-60&&lx<W+60&&ly>-60&&ly<H+60)glow(lx,ly,60,'rgba(255,209,102,A)',0.55);});
for(let i=0;i<14;i++){const fx=((i*131+Math.sin(now/900+i)*20)%(MW*TS)),fy=((i*97+Math.cos(now/1100+i)*14)%(MH*TS));const sx=fx-cam.x,sy=fy-cam.y;if(sx>0&&sx<W&&sy>0&&sy<H&&((now/300+i)|0)%3){cx.fillStyle='#d8ff7a';cx.fillRect(Math.round(sx),Math.round(sy),2,2);}}}
else{const s=Math.sin(dayPhase()*Math.PI*2-Math.PI/2);if(s>0.3)sunRays(W*0.2,0,H*0.6,0.06);}
vignette();
cx.fillStyle='rgba(18,15,31,0.55)';cx.fillRect(0,0,W,18);T(me==='el'?'PANGUANO':'NOVIA',4,5,{color:'#ffd166'});
const on=online();if(on)T('CONECTADOS',W-4,5,{align:'right',color:'#5fd38d'});
if(P.lvlNear&&!S.inp.lvl){const lv=LEVELS[P.lvlNear.lvl-1],open=lv.id<=S.unl;const d=dialog('',H-132,30);T(open?'A: entrar a '+lv.name:lv.name+': aún no',d.x+8,H-132+11,{color:open?'#5fd38d':'#b9b3d9'});}
if(S.inp.lvl){const d=dialog('',H-132,30);T(S.practice?'Entrando…':'Esperando a '+NAMES[other(me)]+' en la puerta…',d.x+8,H-132+11,{color:'#ffd166'});}
drawPad();
if(L.msg){const ls=wrap(L.msg.text,Math.floor((Math.min(W-8,300)-16)/8));const h=ls.length*11+16;const d=dialog('',Math.round(H/2)-h/2,h);ls.forEach((l,i)=>T(l,d.x+8,Math.round(H/2)-h/2+9+i*11));T('A para cerrar',d.x+d.w-8,Math.round(H/2)+h/2-10,{align:'right',color:'#b9b3d9'});}
if(!on){btn(W-78,2,74,14,S.practice?'SALIR':'PRACTICAR','prac',{color:S.practice?'#383369':'#5db4ff',shadow:S.practice?'#1a1733':'#2a6fa8',text:S.practice?'#fff7e6':'#120f1f'});}
hit(0,0,70,18,'go-pick');}
function drawPad(){const c=Math.min(34,Math.floor(W/5.6)),py=H-c*1.6,px=c*1.6;cx.fillStyle='rgba(43,39,82,0.82)';
cx.fillRect(px-c*1.5,py-c/2,c,c);cx.fillRect(px+c/2,py-c/2,c,c);cx.fillRect(px-c/2,py-c*1.5,c,c);cx.fillRect(px-c/2,py+c/2,c,c);cx.fillRect(px-c/2,py-c/2,c,c);
cx.fillStyle='#fff7e6';const tri=(x,y,d)=>{const s=c*0.22;cx.beginPath();if(d==='l'){cx.moveTo(x+s,y-s);cx.lineTo(x-s,y);cx.lineTo(x+s,y+s);}if(d==='r'){cx.moveTo(x-s,y-s);cx.lineTo(x+s,y);cx.lineTo(x-s,y+s);}if(d==='u'){cx.moveTo(x-s,y+s);cx.lineTo(x,y-s);cx.lineTo(x+s,y+s);}if(d==='d'){cx.moveTo(x-s,y-s);cx.lineTo(x,y+s);cx.lineTo(x+s,y-s);}cx.closePath();cx.fill();};
tri(px-c,py,'l');tri(px+c,py,'r');tri(px,py-c,'u');tri(px,py+c,'d');
const hl=P.held;if(hl){cx.fillStyle='rgba(255,209,102,0.5)';const o={left:[px-c*1.5,py-c/2],right:[px+c/2,py-c/2],up:[px-c/2,py-c*1.5],down:[px-c/2,py+c/2]}[hl];cx.fillRect(o[0],o[1],c,c);}
hit(px-c*1.5,py-c/2,c,c,'pad-left');hit(px+c/2,py-c/2,c,c,'pad-right');hit(px-c/2,py-c*1.5,c,c,'pad-up');hit(px-c/2,py+c/2,c,c,'pad-down');
const ar=Math.min(26,c*0.8),ax=W-ar*1.6,ay=H-ar*1.9;cx.fillStyle='#b8456c';cx.beginPath();cx.arc(ax,ay+3,ar,0,7);cx.fill();cx.fillStyle=pressed==='A'?'#ff8fb3':'#ff6b9d';cx.beginPath();cx.arc(ax,ay,ar,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,0.3)';cx.beginPath();cx.arc(ax,ay-ar*0.3,ar*0.6,Math.PI,0);cx.fill();T('A',ax,ay-5,{align:'center',size:12,color:'#120f1f'});hit(ax-ar-6,ay-ar-6,ar*2+12,ar*2+12,'A');}
