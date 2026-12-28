
'use strict';
/* ================= screen & scale ================= */
const cv=document.getElementById('cv'),cx=cv.getContext('2d');
let W=192,H=400,SCALE=2;
function fit(){const iw=innerWidth,ih=innerHeight;let s=1;for(let k=6;k>=1;k--){if(iw/k>=180&&ih/k>=360){s=k;break;}}
SCALE=s;W=Math.floor(iw/s);H=Math.floor(ih/s);cv.width=W;cv.height=H;cv.style.width=(W*s)+'px';cv.style.height=(H*s)+'px';cx.imageSmoothingEnabled=false;}
addEventListener('resize',fit);fit();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const num=v=>Number.isFinite(+v)?+v:0;
const arr=(v,n)=>Array.from({length:n},(_,i)=>num(Array.isArray(v)?v[i]:0));
const delta=x=>clamp(x,0,8);
const other=r=>r==='el'?'ella':'el';
const NAMES={el:'PANGUANO',ella:'NOVIA'};
/* ================= sprite factory ================= */
const SPR={};
function mk(w,h,draw,outline){const o=document.createElement('canvas');o.width=w;o.height=h;const x=o.getContext('2d');const R=(a,b,ww,hh,c)=>{x.fillStyle=c;x.fillRect(a,b,ww,hh);};draw(R,x);
if(outline!==false){const d=x.getImageData(0,0,w,h).data,out=[];const A=(i,j)=>i<0||j<0||i>=w||j>=h?0:d[(j*w+i)*4+3];
for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!A(i,j)&&(A(i-1,j)||A(i+1,j)||A(i,j-1)||A(i,j+1)))out.push([i,j]);out.forEach(([i,j])=>R(i,j,1,1,'#120f1f'));}
return o;}
function grid(R,rows,pal,ox,oy){rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=pal[r[i]];if(c)R(ox+i,oy+j,1,1,c);}});}
const HC='#1c1a22',HS='#3d3a4d',WH='#ffffff',EY='#1c1a22';
/* ---- side-view (levels) ---- */
function legs(R,m,B,b,SH,SL){R(14,38,12,3,B);const L=m===1?-2:m===2?2:0,Rr=-L,ly=m===1?-2:0,ry=m===2?-2:0;
R(14+L,41,5,13+ly,B);R(21+Rr,41,5,13+ry,B);R(18+L,41,1,13+ly,b);R(21+Rr,41,1,13+ry,b);R(13+L,54+ly,6,3,SH);R(21+Rr,54+ry,6,3,SH);R(13+L,56+ly,6,1,SL);R(21+Rr,56+ry,6,1,SL);}
function arms(R,m,SL,SLs,S,s){
if(m==='up'){R(8,24,4,4,SL);R(28,24,4,4,SL);R(7,12,3,13,S);R(30,12,3,13,S);R(6,10,4,3,S);R(30,10,4,3,S);}
else if(m==='fwd'){R(10,26,4,6,SL);R(10,31,4,1,SLs);R(10,32,3,6,S);R(10,37,3,1,s);R(26,27,6,4,SL);R(31,27,6,3,S);R(36,26,3,4,S);}
else if(m==='hug'){R(10,26,4,6,SL);R(26,26,4,6,SL);R(10,31,4,1,SLs);R(26,31,4,1,SLs);R(10,32,3,6,S);R(27,32,3,6,S);R(13,31,14,3,S);}
else{R(10,26,4,6,SL);R(26,26,4,6,SL);R(10,31,4,1,SLs);R(26,31,4,1,SLs);R(10,32,3,6,S);R(27,32,3,6,S);R(10,37,3,1,s);R(27,37,3,1,s);}}
function face(R,m,M,glasses){
if(m==='happy'){R(15,17,1,1,EY);R(16,18,2,1,EY);R(18,17,1,1,EY);R(21,17,1,1,EY);R(22,18,2,1,EY);R(24,17,1,1,EY);R(17,21,1,1,M);R(18,22,4,1,M);R(22,21,1,1,M);}
else if(m==='scared'){R(15,16,3,4,WH);R(16,17,2,2,EY);R(22,16,3,4,WH);R(23,17,2,2,EY);R(18,21,3,2,M);R(19,22,1,1,'#5a2a2a');R(29,13,2,1,'#5db4ff');R(28,14,3,3,'#5db4ff');R(29,17,1,1,'#5db4ff');}
else if(m==='angry'){R(15,17,1,2,WH);R(16,17,2,2,EY);R(21,17,1,2,WH);R(22,17,2,2,EY);R(14,14,2,1,HC);R(16,15,2,1,HC);R(18,16,1,1,HC);R(21,16,1,1,HC);R(22,15,2,1,HC);R(24,14,2,1,HC);R(18,21,4,1,M);R(17,22,1,1,M);R(22,22,1,1,M);R(28,12,1,1,'#ff5d5d');R(30,12,1,1,'#ff5d5d');R(29,13,1,1,'#ff5d5d');R(29,11,1,1,'#ff5d5d');}
else{R(15,17,1,2,WH);R(16,17,2,2,EY);R(21,17,1,2,WH);R(22,17,2,2,EY);R(18,21,4,1,M);}
if(glasses){const F='#b5707e';R(15,15,3,1,F);R(15,20,3,1,F);R(14,16,1,4,F);R(18,16,1,4,F);R(22,15,3,1,F);R(22,20,3,1,F);R(21,16,1,4,F);R(25,16,1,4,F);R(19,17,2,1,F);}}
function drawEl(R,o){const S='#d9a074',s='#b97f58',G='#1f6b4e',g='#17543d',C='#f3f0e6';
legs(R,o.legs,'#bdb8ad','#9f9a8f','#2b1d1a','#e8e4da');
R(14,26,12,12,G);R(14,36,12,2,g);R(14,27,1,9,g);R(25,27,1,9,g);for(let j=28;j<36;j+=2)for(let i=15;i<25;i+=3)R(i,j,1,1,g);
arms(R,o.arms,G,C,S,s);
R(18,24,4,2,s);R(15,25,4,2,C);R(21,25,4,2,C);R(19,25,2,2,s);R(19,27,2,6,C);R(20,28,1,4,'#b9b6ae');
R(13,11,14,12,S);R(14,23,12,1,S);R(12,16,1,3,S);R(27,16,1,3,S);R(13,22,1,1,s);R(26,22,1,1,s);R(14,23,1,1,s);R(25,23,1,1,s);
if(o.face!=='angry'){R(15,15,4,1,HC);R(21,15,4,1,HC);}
R(19,19,2,1,s);face(R,o.face,'#8a4a3a',false);
R(13,4,14,2,HC);R(11,6,18,2,HC);R(10,8,20,5,HC);R(10,13,3,3,HC);R(27,13,3,3,HC);
R(13,11,14,2,HC);[14,15,18,19,22,23,26].forEach(i=>R(i,13,1,1,HC));[15,19,23].forEach(i=>R(i,14,1,1,HC));
R(15,6,4,1,HS);R(22,8,3,1,HS);R(13,9,2,1,HS);R(18,11,2,1,HS);R(24,11,2,1,HS);}
function drawElla(R,o){const T='#f9dfcd',t='#e6bca6',B='#6f8fc2',b='#56739f',l='#8fabd6',w2='#e2e2ea';
R(12,4,16,2,HC);R(10,6,20,2,HC);R(9,8,22,6,HC);R(8,14,24,16,HC);R(8,30,7,5,HC);R(25,30,7,5,HC);R(9,35,5,2,HC);R(26,35,5,2,HC);R(10,37,2,1,HC);R(28,37,2,1,HC);
R(14,38,12,3,B);const L=o.legs===1?-2:o.legs===2?2:0,Rr=-L,ly=o.legs===1?-2:0,ry=o.legs===2?-2:0;
R(14+L,41,5,7,B);R(21+Rr,41,5,7,B);R(13+L,48,6,6+ly,B);R(21+Rr,48,6,6+ry,B);R(18+L,41,1,13+ly,b);R(21+Rr,41,1,13+ry,b);R(15+L,42,1,10,l);R(24+Rr,42,1,10,l);
R(13+L,54+ly,6,3,'#2b1d1a');R(21+Rr,54+ry,6,3,'#2b1d1a');R(13+L,56+ly,6,1,'#e8e4da');R(21+Rr,56+ry,6,1,'#e8e4da');
R(14,26,12,12,WH);R(14,36,12,2,w2);R(16,31,1,3,w2);R(23,29,1,4,w2);R(18,30,4,3,'#e3c27a');R(19,31,2,1,'#c79a4a');
arms(R,o.arms,WH,w2,T,t);
R(18,24,4,2,t);R(13,11,14,12,T);R(16,9,8,2,T);R(14,23,12,1,T);R(14,23,1,1,t);R(25,23,1,1,t);
R(13,11,2,3,HC);R(25,11,2,3,HC);R(13,9,3,2,HC);R(24,9,3,2,HC);
if(o.face!=='angry'){R(15,13,3,1,HS);R(22,13,3,1,HS);}
R(14,21,2,1,'#f4a3a3');R(24,21,2,1,'#f4a3a3');face(R,o.face,'#b0605a',true);
R(12,24,2,10,HC);R(26,24,2,10,HC);
R(14,6,5,1,HS);R(22,7,4,1,HS);R(10,12,1,14,HS);R(29,14,1,14,HS);R(12,26,1,7,HS);R(27,25,1,7,HS);R(9,31,1,4,HS);R(30,31,1,4,HS);R(11,9,1,4,HS);R(27,9,1,3,HS);}
function charSpr(who,face,legsM,armsM){const k=who+face+legsM+armsM;if(SPR[k])return SPR[k];return SPR[k]=mk(40,60,R=>(who==='el'?drawEl:drawElla)(R,{face,legs:legsM,arms:armsM}));}
const CHG=["...ll......ll...","..lNlLLllLLlNl..","..lLLLLllLLLLl..",".LLLLLLllLLLLLL.",".LLLLLLLLLLLLLL.",".LLLEELLLLEELLL.",".wLLEELLLLEELLw.",".wwwwwwNNwwwwww.",".wwwwwwwwwwwwww.","..wwwNwwwwNwww..","..wwwwwwwwwwww..","...wwwwwwwwww..."];
const CP={L:'#d9d9de',l:'#9a9aa6',w:'#f7f7f7',N:'#f2a0a8',E:'#1c1a22'};
function chSpr(legsM,piece,heart){const k='ch'+legsM+piece+heart;if(SPR[k])return SPR[k];
return SPR[k]=mk(20,24,R=>{grid(R,CHG,CP,2,8);R(6,13,1,1,WH);R(12,13,1,1,WH);const lx=legsM===1?-1:legsM===2?1:0;R(5+lx,20,2,1,'#f2a0a8');R(13-lx,20,2,1,'#f2a0a8');
if(piece){R(8,17,4,3,'#f2c94c');R(9,18,2,1,'#c79a4a');}if(heart){const h='#ff5d5d';R(7,2,2,1,h);R(11,2,2,1,h);R(6,3,8,2,h);R(7,5,6,1,h);R(8,6,4,1,h);R(9,7,2,1,h);}});}
/* ---- top-down (overworld) 16x24 ---- */
const TD={
el:{pal:{H:'#1c1a22',h:'#3d3a4d',S:'#d9a074',s:'#b97f58',E:'#1c1a22',W:'#ffffff',C:'#1f6b4e',c:'#17543d',n:'#f3f0e6',P:'#bdb8ad',p:'#9f9a8f',B:'#2b1d1a',m:'#8a4a3a'},
 down:["......HHHH......","....HHHHHHHH....","...HHHHHHHHHH...","...HHHHHHHHHH...","...HHhHHHHhHH...","...HSSSSSSSSH...","...HSWESSWESH...","...HSSSSSSSSH...","....SSSmmSSS....",".....SSSSSS.....","....CCnnnnCC....","...CCCCnnCCCC...","..SCCCCCCCCCCS..","..SCCcCCCCcCCS..","..SCCCCCCCCCCS..","..sCCcCCCCcCCs..","...CCCCCCCCCC...","....PPPPPPPP....","....PPPPPPPP...."],
 up:["......HHHH......","....HHHHHHHH....","...HHHHHHHHHH...","...HHHHHHHHHH...","...HHHHHHHHHH...","...HHhHHHHhHH...","...HHHHHHHHHH...","....HHHHHHHH....",".....SSSSSS.....",".....SSSSSS.....","....CCCCCCCC....","...CCCCCCCCCC...","..SCCCCCCCCCCS..","..SCCcCCCCcCCS..","..SCCCCCCCCCCS..","..sCCcCCCCcCCs..","...CCCCCCCCCC...","....PPPPPPPP....","....PPPPPPPP...."],
 side:["......HHHH......","....HHHHHHHH....","...HHHHHHHHHH...","...HHHHHHHHHH...","...HHhHHHHHHH...","...HSSSSSHHHH...","...SSWESSHHH....","...HSSSSSSHH....","....SSmSSSS.....",".....SSSSS......","....nnCCCC......","...CCCCCCCCC....","...CCCCCCCCCS...","...CCcCCCCCCS...","...CCCCCCCCCS...","...CCCCCCCCCs...","....CCCCCCCC....","....PPPPPPP.....","....PPPPPPP....."]},
ella:{pal:{H:'#1c1a22',h:'#3d3a4d',S:'#f9dfcd',s:'#e6bca6',E:'#1c1a22',W:'#ffffff',C:'#ffffff',c:'#e2e2ea',n:'#e3c27a',P:'#6f8fc2',p:'#56739f',B:'#2b1d1a',m:'#b0605a',G:'#b5707e',K:'#f4a3a3'},
 down:["......HHHH......","....HHHHHHHH....","...HHHHHHHHHH...","..HHHHHHHHHHHH..","..HHHSSSSSSHHH..","..HHSSSSSSSSHH..","..HHGGGSSGGGHH..","..HHGWEGGWEGHH..","..HHKSSSSSSKHH..","..HHHSSmmSSHHH..","..HHHCCCCCCHHH..","..HHCCCnnCCCHH..","..HHCCCCCCCCHH..","..SHCCcCCcCCHS..","..SHCCCCCCCCHH..","..sCCCCCCCCCCs..","...CCCCCCCCCC...","....PPPPPPPP....","....PPPPPPPP...."],
 up:["......HHHH......","....HHHHHHHH....","...HHHHHHHHHH...","..HHHHHHHHHHHH..","..HHHHHHHHHHHH..","..HHhHHHHHHhHH..","..HHHHHHHHHHHH..","..HHHHHHHHHHHH..","..HHHHHHHHHHHH..","..HHHHHHHHHHHH..","..HHHHHHHHHHHH..","..HHHHHHHHHHHH..","..HHHHHHHHHHHH..","..SHHHHHHHHHHS..","..SHHHHHHHHHHS..","..sCHHHHHHHHCs..","...CCCCCCCCCC...","....PPPPPPPP....","....PPPPPPPP...."],
 side:["......HHHH......","....HHHHHHHH....","...HHHHHHHHHH...","...HHHHHHHHHH...","...HSSSSSHHHHH..","...SSSSSSHHHHH..","...GGGSSSHHHHH..","...GWEGSSHHHHH..","...KSSSSSHHHHH..","....SSmSSHHHHH..","....CCCCCHHHHH..","...CCCCCCCHHHH..","...CCCCCCCCHHS..","...CCcCCCCCHHS..","...CCCCCCCCCHH..","...CCCCCCCCCs...","....CCCCCCCC....","....PPPPPPP.....","....PPPPPPP....."]}};
const LEGS={down:[["....PPP..PPP....","....PPP..PPP....","....BBB..BBB....","....BBB..BBB....","................"],["....PPP..PPP....","....PPP..BBB....","....BBB..BBB....","....BBB.........","................"],["....PPP..PPP....","....BBB..PPP....","....BBB..BBB....",".........BBB....","................"]],
side:[["....PPPPPPP.....","....PPP.PPP.....","....BBB.BBB.....","....BBB.BBB.....","................"],["....PPPPPPP.....","...PPP...PPP....","...BBB...BBB....","..BBB.....BB....","................"],["....PPPPPPP.....",".....PPPPP......",".....BBBBB......",".....BBBB.......","................"]]};
function tdSpr(who,dir,frame){const k='td'+who+dir+frame;if(SPR[k])return SPR[k];const d=TD[who],body=dir==='up'?d.up:dir==='down'?d.down:d.side,lg=(dir==='left'||dir==='right')?LEGS.side[frame]:LEGS.down[frame];
return SPR[k]=mk(16,24,R=>{grid(R,body,d.pal,0,0);grid(R,lg,d.pal,0,19);});}
const CHTD=[["..l....l..",".lLllllLl.",".LLLLLLLL.","LLELLLLELL","wwwwNNwwww",".wwwwwwww.",".NN.ww.NN."],["..l....l..",".lLllllLl.",".LLLLLLLL.","LLELLLLELL","wwwwNNwwww",".wwwwwwww.","NN..ww..NN"]];
function chTd(f){const k='chtd'+f;if(SPR[k])return SPR[k];return SPR[k]=mk(10,7,R=>grid(R,CHTD[f],CP,0,0));}
/* ---- props ---- */
function propSpr(name){if(SPR[name])return SPR[name];let c;
if(name==='plant')c=mk(24,30,R=>{R(3,18,18,12,'#b5533c');R(3,18,18,2,'#d06a4e');R(5,28,14,2,'#8a3c2a');const g='#3f9a52',d='#2f7a40';R(10,8,4,10,d);R(4,6,6,6,g);R(14,4,7,7,g);R(7,12,5,5,g);R(13,11,6,5,g);R(1,10,5,4,g);R(18,9,5,4,g);R(5,7,2,2,'#5fd38d');R(15,5,2,2,'#5fd38d');});
else if(name==='frame')c=mk(30,24,R=>{R(0,0,30,24,'#6b4a3a');R(3,3,24,18,'#9ec8e8');R(3,14,24,7,'#5fd38d');R(19,5,5,5,'#ffd166');R(8,9,6,3,'#ffffff');R(12,12,3,2,'#ffffff');});
else if(name==='toilet')c=mk(34,52,R=>{R(4,0,24,26,'#f7f7f7');R(4,0,24,3,'#e8e4da');R(12,4,8,3,'#cfd8dc');R(0,26,34,10,'#ffffff');R(2,28,30,2,'#e8e4da');R(0,36,34,4,'#e8e4da');R(9,40,16,12,'#f0efe8');R(5,48,24,4,'#e0ded6');});
else if(name==='sink')c=mk(36,70,R=>{R(0,0,36,14,'#ffffff');R(3,3,30,8,'#cfe8f0');R(15,0,6,2,'#b9b9c6');R(10,14,16,56,'#f0efe8');R(10,14,16,3,'#e0ded6');R(6,66,24,4,'#e0ded6');});
else if(name==='mirror')c=mk(30,40,R=>{R(0,0,30,40,'#6b4a3a');R(3,3,24,34,'#bfe3f5');R(6,6,4,22,'#e6f5fb');R(19,8,5,5,'#ffffff');});
else if(name==='shower')c=mk(26,170,R=>{R(0,0,26,3,'#b9b9c6');R(3,3,3,14,'#b9b9c6');R(0,17,12,5,'#b9b9c6');for(let i=0;i<26;i+=5)R(i,3,3,167,'#f7a6c1');for(let i=3;i<26;i+=5)R(i,3,2,167,'#ff6b9d');R(0,3,26,2,'#ffffff');});
else if(name==='towel')c=mk(14,24,R=>{R(0,0,14,24,'#ffd166');R(0,6,14,3,'#ff6b9d');R(0,16,14,3,'#ff6b9d');R(0,0,14,2,'#e0b95c');});
else if(name==='switch')c=mk(10,14,R=>{R(0,0,10,14,'#f3f0e6');R(3,3,4,8,'#cfd8dc');R(3,3,4,4,'#9aa5ab');});
else if(name==='bulb')c=mk(12,22,R=>{R(5,0,2,8,'#8a8a99');R(3,8,6,3,'#9aa5ab');R(1,11,10,8,'#ffd166');R(3,19,6,3,'#ffd166');R(4,13,2,3,'#fff1b8');});
else if(name==='bulboff')c=mk(12,22,R=>{R(5,0,2,8,'#444');R(3,8,6,3,'#555');R(1,11,10,8,'#6b6b80');R(3,19,6,3,'#6b6b80');});
else if(name==='lamp')c=mk(20,34,R=>{R(2,0,16,12,'#ffd166');R(0,12,20,2,'#e0b95c');R(9,14,2,16,'#6b4a3a');R(4,30,12,4,'#6b4a3a');});
else if(name==='tool0')c=mk(16,16,R=>{R(2,12,10,3,'#ff5d5d');R(7,2,2,10,'#b9b9c6');R(6,2,4,2,'#d9d9de');});
else if(name==='tool1')c=mk(16,16,R=>{R(6,4,4,10,'#b9b9c6');R(3,1,10,5,'#b9b9c6');R(6,1,4,3,'#2b2752');R(5,13,6,3,'#b9b9c6');});
else if(name==='tool2')c=mk(16,16,R=>{R(2,6,12,2,'#1c1a22');R(2,9,12,2,'#1c1a22');R(12,7,2,2,'#1c1a22');R(4,6,1,1,'#ff6b9d');});
else if(name==='tool3')c=mk(16,16,R=>{R(1,3,14,10,'#5db4ff');R(1,5,14,2,'#1c1a22');R(3,9,6,2,'#ffffff');});
else if(name==='seed')c=mk(4,4,R=>{R(1,0,2,4,'#c79a4a');R(1,1,1,2,'#e3c27a');});
else if(name==='abtn')c=mk(36,36,R=>{for(let j=0;j<36;j++)for(let i=0;i<36;i++){const dx=i-17.5,dy=j-17.5;if(dx*dx+dy*dy<=17*17)R(i,j,1,1,dy<-9?'#ff8fb3':'#ff6b9d');}},true);
SPR[name]=c;return c;}
function shapeSpr(sh,col,s){const k='sh'+sh+col+s;if(SPR[k])return SPR[k];
const G={star:["...#...","..###..","#######",".#####.","..###..",".##.##.","#.....#"],cross:["..###..","..###..","#######","#######","..###..","..###..","..###.."],circle:[".#####.","#######","#######","#######","#######","#######",".#####."],tri:["...#...","...#...","..###..","..###..",".#####.",".#####.","#######"]}[sh];
return SPR[k]=mk(7*s+2,7*s+2,R=>{G.forEach((r,j)=>{for(let i=0;i<7;i++)if(r[i]==='#')R(1+i*s,1+j*s,s,s,col);});});}


/* ================= sound ================= */
let AC=null;function snd(kind){if(!S.snd)return;try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);
const seq={tap:[[440,.05]],blip:[[660,.04]],ok:[[523,.08],[659,.08],[784,.12]],bad:[[220,.12],[180,.15]],step:[[200,.02]],open:[[392,.1],[523,.1],[659,.1],[784,.2]],knock:[[120,.06],[110,.06]],heart:[[880,.06],[1175,.1]]}[kind]||[[440,.05]];
o.type=kind==='bad'||kind==='knock'?'square':'triangle';let tt=t;seq.forEach(([f,d])=>{o.frequency.setValueAtTime(f,tt);tt+=d;});g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,tt);o.start(t);o.stop(tt+.02);}catch(e){}}


/* ================= música (chiptune procedural) ================= */
const MUSIC={cur:null,next:0,step:0,timer:null,gain:null,
tracks:{
 title:{bpm:112,bass:[48,0,55,0,53,0,55,0,48,0,55,0,53,0,50,0],mel:[72,0,76,79,0,76,72,0,74,0,77,0,76,74,72,0, 72,0,76,79,0,81,79,0,77,0,76,0,74,0,0,0]},
 world:{bpm:120,bass:[48,0,48,0,53,0,53,0,55,0,55,0,53,0,50,0],mel:[76,0,79,76,0,74,72,0,74,76,0,79,0,81,0,79, 77,0,76,74,0,72,74,0,76,0,72,0,67,0,0,0]},
 level:{bpm:132,bass:[45,0,45,0,48,0,48,0,43,0,43,0,47,0,47,0],mel:[69,0,72,0,71,0,69,0,67,0,69,0,71,72,0,0, 69,0,72,0,74,0,72,0,71,0,69,0,67,0,0,0]},
 trip:{bpm:124,bass:[48,0,52,0,55,0,52,0,53,0,57,0,60,0,57,0],mel:[79,0,79,0,81,0,79,0,76,0,0,0,72,74,76,0, 77,0,77,0,76,0,74,0,72,0,0,0,74,76,74,0]},
 end:{bpm:100,bass:[48,0,0,0,53,0,0,0,55,0,0,0,53,0,0,0],mel:[76,0,79,0,84,0,0,0,81,0,79,0,77,0,76,0, 74,0,76,0,77,0,0,0,76,0,74,0,72,0,0,0]}},
play(name){if(this.cur===name)return;this.cur=name;this.step=0;if(!AC)return;this.next=AC.currentTime+0.05;},
stop(){this.cur=null;},
tick(){if(!AC||!this.cur||!S.snd)return;if(!this.gain){this.gain=AC.createGain();this.gain.gain.value=0.035;this.gain.connect(AC.destination);}
const t=this.tracks[this.cur],sp=60/t.bpm/2;while(this.next<AC.currentTime+0.35){const i=this.step%t.mel.length,b=t.bass[this.step%t.bass.length],m=t.mel[i];
if(b)this.note(b,this.next,sp*1.8,'triangle',0.9);if(m)this.note(m,this.next,sp*0.9,'square',0.5);if(this.step%4===0)this.note(36,this.next,0.05,'square',0.3);this.next+=sp;this.step++;}},
note(n,t,d,type,v){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=440*Math.pow(2,(n-69)/12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.connect(g);g.connect(this.gain);o.start(t);o.stop(t+d+0.02);}};
setInterval(()=>MUSIC.tick(),100);
function ensureAudio(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){}}
/* ================= iluminación ================= */
function dayPhase(){return ((Date.now()/1000)%300)/300;}
function lightTint(){const k=dayPhase();const s=Math.sin(k*Math.PI*2-Math.PI/2);if(s>0.3)return null;if(s>-0.2){const a=(0.3-s)/0.5*0.35;return'rgba(255,140,60,'+a.toFixed(3)+')';}const a=0.35+(-0.2-s)/0.8*0.3;return'rgba(20,24,80,'+a.toFixed(3)+')';}
function isNight(){const s=Math.sin(dayPhase()*Math.PI*2-Math.PI/2);return s<-0.2;}
function glow(x,y,r,col,a){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',a));g.addColorStop(1,col.replace('A','0'));cx.fillStyle=g;cx.fillRect(x-r,y-r,r*2,r*2);}
function vignette(){const g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.45,W/2,H/2,Math.max(W,H)*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.35)');cx.fillStyle=g;cx.fillRect(0,0,W,H);}
function sunRays(x0,y0,h,alpha){cx.save();cx.globalAlpha=alpha;for(let i=0;i<5;i++){const off=Math.sin(now/1500+i)*6;cx.fillStyle='#fff7e6';cx.beginPath();cx.moveTo(x0+i*22+off,y0);cx.lineTo(x0+i*22+off+10,y0);cx.lineTo(x0+i*22+off-30,y0+h);cx.lineTo(x0+i*22+off-44,y0+h);cx.closePath();cx.fill();}cx.restore();}
function shadow(x,y,w){cx.fillStyle='rgba(0,0,0,0.22)';cx.beginPath();cx.ellipse(Math.round(x),Math.round(y),w/2,Math.max(2,w/5),0,0,Math.PI*2);cx.fill();}

/* ================= fx, ui helpers ================= */
let FX=[],UI=[],pressed=null,now=0;
const L={brT0:0,lastKey:'',seen:{},fb:null,bubble:null,doorShake:0,cd:[0,0,0],msg:null,fade:0,banner:0,bannerT:'',ox:0};
function fx(o){o.t0=now;FX.push(o);}
function pxHeart(x,y,c){cx.fillStyle=c;[[1,0,2,1],[5,0,2,1],[0,1,8,2],[1,3,6,1],[2,4,4,1],[3,5,2,1]].forEach(r=>cx.fillRect(x+r[0],y+r[1],r[2],r[3]));}
function heart(x,y,col){fx({life:1400,draw(k){cx.globalAlpha=1-k;pxHeart(Math.round(x+Math.sin(k*8)*4),Math.round(y-k*40),col||'#ff5d5d');cx.globalAlpha=1;}});}
function pop(x,y,text,col){fx({life:900,draw(k){cx.globalAlpha=1-k;T(text,x,y-k*18,{align:'center',color:col||'#ffd166',shadow:'#120f1f'});cx.globalAlpha=1;}});}
function puff(x,y){fx({life:400,draw(k){cx.globalAlpha=1-k;cx.fillStyle='#fff7e6';cx.fillRect(x-k*6,y-k*4,2,2);cx.fillRect(x+k*6,y-k*4,2,2);cx.fillRect(x,y-k*8,2,2);cx.globalAlpha=1;}});}
function seedThrow(x0,y0,x1,y1){fx({life:600,draw(k){cx.drawImage(propSpr('seed'),Math.round(x0+(x1-x0)*k),Math.round(y0+(y1-y0)*k-Math.sin(k*Math.PI)*30));}});}
function toolSlide(i,ok,ox){fx({life:900,draw(k){cx.drawImage(propSpr('tool'+i),Math.round(ox+54+54*Math.min(1,k*1.4)),SC.floorB-18);},then(){L.fb={ok,t:now};}});}
function confetti(){for(let i=0;i<40;i++){const x=Math.random()*W,c=['#ff6b9d','#5fd38d','#ffd166','#5db4ff','#ff5d5d'][i%5],sp=1500+Math.random()*1500,ph=Math.random()*6;fx({life:sp,draw(k){cx.fillStyle=c;cx.fillRect(Math.round(x+Math.sin(k*6+ph)*8),Math.round(k*300-10),3,3);},loop:true});}}
function T(s,x,y,o){o=o||{};cx.font=(o.size||8)+'px "Press Start 2P",monospace';cx.fillStyle=o.color||'#fff7e6';cx.textAlign=o.align||'left';cx.textBaseline='top';
if(o.shadow){cx.fillStyle=o.shadow;cx.fillText(s,Math.round(x)+1,Math.round(y)+1);cx.fillStyle=o.color||'#fff7e6';}cx.fillText(s,Math.round(x),Math.round(y));}
function wrap(s,n){const out=[];let line='';String(s).split(' ').forEach(w=>{if((line+' '+w).trim().length>n){out.push(line.trim());line=w;}else line+=' '+w;});if(line.trim())out.push(line.trim());return out;}
function TW(s,x,y,n,o){o=o||{};const ls=wrap(s,n);ls.forEach((l,i)=>T(l,x,y+i*(o.lh||11),o));return ls.length;}
function box(x,y,w,h,fill,border){cx.fillStyle=border||'#fff7e6';cx.fillRect(x,y,w,h);cx.fillStyle=fill||'#2b2752';cx.fillRect(x+2,y+2,w-4,h-4);cx.fillStyle='#120f1f';cx.fillRect(x,y,1,1);cx.fillRect(x+w-1,y,1,1);cx.fillRect(x,y+h-1,1,1);cx.fillRect(x+w-1,y+h-1,1,1);}
function btn(x,y,w,h,label,act,o){o=o||{};const dis=!!o.disabled;const col=dis?'#6b668f':(o.color||'#ff6b9d'),sh=dis?'#4a466b':(o.shadow||'#b8456c');
const dn=pressed===act&&!dis;const yy=dn?y+2:y;cx.fillStyle=sh;cx.fillRect(x,y+3,w,h);cx.fillStyle=col;cx.fillRect(x,yy,w,h);cx.fillStyle='#120f1f';cx.fillRect(x,yy,w,1);cx.fillRect(x,yy,1,h);cx.fillRect(x+w-1,yy,1,h);cx.fillStyle='rgba(255,255,255,0.25)';cx.fillRect(x+1,yy+1,w-2,2);
if(label){const ls=wrap(label,Math.floor((w-6)/(o.size||8)));ls.forEach((l,i)=>T(l,x+w/2,yy+Math.round(h/2)-ls.length*((o.size||8)+2)/2+i*((o.size||8)+2)+1,{align:'center',color:dis?'#2b2752':(o.text||'#120f1f'),size:o.size||8}));}
if(!dis)UI.push({x,y,w,h,act});}
function hit(x,y,w,h,act){UI.push({x,y,w,h,act});}
function fmtClock(c){const m=Math.round(num(c)*2);return Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')+'m';}
function hud(st){cx.fillStyle='#120f1f';cx.fillRect(0,0,W,24);cx.fillStyle='#2b2752';cx.fillRect(0,22,W,2);const sc=st.sc||{};
T('ÉL '+Math.round(num(sc.el)),4,7,{color:S.role==='el'?'#ffd166':'#b9b3d9'});T((CH[st.ch]&&CH[st.ch].clock)?CH[st.ch].clock(st.clock):fmtClock(st.clock),W/2,7,{align:'center'});T('ELLA '+Math.round(num(sc.ella)),W-4,7,{align:'right',color:S.role==='ella'?'#ffd166':'#b9b3d9'});}
function meter(x,y,w,h,v,col,label){box(x,y,w,h,'#12101f');cx.fillStyle=col;cx.fillRect(x+2,y+2,Math.round((w-4)*clamp(v,0,1)),h-4);if(label)T(label,x+w/2,y+Math.round(h/2)-4,{align:'center',shadow:'#120f1f'});}
function bubble(x,y,text,o){o=o||{};const ls=wrap(text,o.n||12);const w=Math.max(...ls.map(l=>l.length))*8+10,h=ls.length*10+8;const bx=clamp(x-w/2,2,W-w-2);
box(bx,y-h,w,h,'#fff7e6','#120f1f');cx.fillStyle='#fff7e6';cx.fillRect(x-3,y,6,3);cx.fillRect(x-1,y+3,2,2);ls.forEach((l,i)=>T(l,bx+5,y-h+5+i*10,{color:'#120f1f'}));}
function dialog(text,y,h){const ww=Math.min(W-8,300),x=(W-ww)/2;box(x,y,ww,h,'#1d1a33','#fff7e6');cx.fillStyle='#ff6b9d';cx.fillRect(x+2,y+2,ww-4,2);return{x,w:ww};}


/* ================= registries ================= */
const INTRO={},PH={},PR={},CH={};
const QS=['¿Quién de los dos se demora más arreglándose?','¿Quién de los dos se queda dormido primero viendo una película?','¿Quién de los dos dijo "te amo" primero?','¿Quién de los dos es más celoso?','¿Quién de los dos cocina mejor?','¿Quién de los dos se pierde más fácil en una ciudad nueva?','¿Quién de los dos gasta más plata en comida?','¿Quién de los dos es más consentido?','¿Quién de los dos pide perdón primero después de una pelea?','¿Quién de los dos toma más fotos en los viajes?','¿Quién de los dos es más desordenado?','¿Quién de los dos consiente más a Charlotte?','¿Quién de los dos canta peor en el carro?','¿Quién de los dos se antoja más de dulces?','¿Quién de los dos es más dormilón?','¿Quién de los dos ronca?','¿Quién de los dos es más terco?','¿Quién de los dos escribe más mensajes?','¿Quién de los dos llora más con películas?','¿Quién de los dos es más panguano?','¿Quién de los dos maneja peor?','¿Quién de los dos es más friolento?','¿Quién de los dos se enoja más rápido?','¿Quién de los dos es más puntual?','¿Quién de los dos baila mejor?','¿Quién de los dos tiene más miedo a los bichos?','¿Quién de los dos come más despacio?','¿Quién de los dos es más chistoso?','¿Quién de los dos pierde más las cosas?','¿Quién de los dos es más romántico?','¿Quién de los dos aguanta más sin celular?','¿Quién de los dos se ríe más fácil?','¿Quién de los dos planea mejor los viajes?','¿Quién de los dos tiene mejor memoria?','¿Quién de los dos es más goloso con el café?','¿Quién de los dos se queja más del frío?','¿Quién de los dos es más competitivo?','¿Quién de los dos madruga más?','¿Quién de los dos tiene peor sentido de orientación?','¿Quién de los dos es más tímido con gente nueva?'];
const LEVELS=[{id:1,name:'UNIVERSIDAD',sub:'Encerrado en el baño'},{id:2,name:'CALI',sub:'El aguacero'},{id:3,name:'PEREIRA',sub:'Un día en el zoológico'},{id:4,name:'MEDELLÍN',sub:'En patineta'}];
const SC={top:24,wallTop:56,floorY:236,floorB:280,doorX:86,doorW:14,panelY:284,charY:205,sw:192};
function layoutScene(){SC.floorB=Math.min(280,H-118);SC.floorY=SC.floorB-44;SC.wallTop=SC.floorB-224;SC.charY=SC.floorB-75;SC.panelY=SC.floorB+4;}
function drawChar(who,x,y,o){o=o||{};const sp=charSpr(who,o.face||'n',o.legs||0,o.arms||'down');cx.save();cx.translate(Math.round(x),Math.round(y));if(o.flip){cx.scale(-1,1);cx.translate(-40,0);}cx.drawImage(sp,0,0);cx.restore();}
function bob(){return Math.round(Math.sin(now/500));}
function panel(){cx.fillStyle='#1d1a33';cx.fillRect(0,SC.floorB,W,H-SC.floorB);cx.fillStyle='#2b2752';cx.fillRect(0,SC.floorB,W,4);}
function sceneClip(fn){cx.save();cx.beginPath();cx.rect(0,SC.top,W,SC.floorB-SC.top);cx.clip();fn();cx.restore();}
function rand(seed){return rng(seed);}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=Math.floor((r?r():Math.random())*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
