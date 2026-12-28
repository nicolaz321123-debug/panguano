/* ================= conexión independiente (Firebase Realtime Database) ================= */
/* Reemplaza la "sala" de Claude por una base de datos de Firebase. Los dos celulares entran con el mismo código de sala. */
(function(){
const cfg=window.PANG_FIREBASE;
let db=null,code=null,role=null,me=null,peers=[],cbs=[],lastSend=0,pending=null,timer=null;
const myId=Math.random().toString(36).slice(2,10);
function load(){try{code=localStorage.getItem('pang_sala')||'';}catch(e){code='';}}
function ask(){return new Promise(res=>{const d=document.createElement('div');d.id='sala';d.style.cssText='position:fixed;inset:0;background:#1d1a33;color:#fff7e6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:"Press Start 2P",monospace;font-size:12px;text-align:center;padding:20px;z-index:9';
d.innerHTML='<div style="color:#ffd166;font-size:16px;line-height:1.6">EL<br>PANGUANO</div><div style="font-size:9px;color:#b9b3d9;line-height:1.8">Escriban los dos el MISMO<br>código de sala</div><input id="salain" maxlength="20" autocapitalize="none" style="font:inherit;font-size:14px;padding:12px;width:220px;max-width:80vw;border:3px solid #fff7e6;border-radius:6px;background:#2b2752;color:#fff7e6;text-align:center" placeholder="ej: charlotte"><button id="salabtn" style="font:inherit;font-size:12px;padding:14px 22px;background:#5fd38d;border:0;border-radius:6px;box-shadow:0 4px 0 #2f8f58;color:#120f1f">ENTRAR</button><div id="salaerr" style="font-size:8px;color:#ff5d5d;min-height:12px"></div>';
document.body.appendChild(d);const inp=d.querySelector('#salain');inp.value=code||'';const go=()=>{const v=inp.value.trim().toLowerCase().replace(/[^a-z0-9_-]/g,'');if(v.length<3){d.querySelector('#salaerr').textContent='mínimo 3 letras o números';return;}code=v;try{localStorage.setItem('pang_sala',code);}catch(e){}d.remove();res(code);};
d.querySelector('#salabtn').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go();};inp.focus();});}
function fire(){cbs.forEach(cb=>{try{cb({peers:peers.slice(),joined:[],left:[],updated:[]});}catch(e){}});}
function listen(){db.ref('salas/'+code).on('value',snap=>{const v=snap.val()||{};const t=Date.now();peers=Object.keys(v).filter(k=>k!==myId).map(k=>{const p=v[k]||{};return{peer:k,by:null,isMe:false,sameTab:false,kind:'viewer',guest:false,presence:p,updatedAt:t,stale:!(p.t&&t-p.t<15000)};}).filter(p=>!p.stale);fire();});}
function send(obj){if(!db||!code)return;const now=Date.now();pending=Object.assign({},obj,{t:now,id:myId});if(now-lastSend<120){if(!timer)timer=setTimeout(()=>{timer=null;flush();},120-(now-lastSend));return;}flush();}
function flush(){if(!pending)return;lastSend=Date.now();const ref=db.ref('salas/'+code+'/'+myId);ref.set(pending).catch(()=>{});pending=null;}
const room={
presence(patch){try{send(patch);}catch(e){}return Promise.resolve();},
onPeers(cb){cbs.push(cb);setTimeout(()=>cb({peers:peers.slice(),joined:peers.slice(),left:[],updated:[]}),0);return()=>{cbs=cbs.filter(c=>c!==cb);};},
peers(){return peers;},connected(){return !!db;},onConnection(cb){setTimeout(()=>cb(!!db),0);return()=>{};},
emit(){return Promise.resolve();},on(){return()=>{};}};
window.claude={use:async name=>{if(name!=='room')return null;if(!cfg||!cfg.apiKey||cfg.apiKey.indexOf('PEGA')===0){console.warn('Falta config.js de Firebase: el juego funciona solo en modo práctica.');return null;}
try{if(!firebase.apps.length)firebase.initializeApp(cfg);db=firebase.database();load();if(!code)await ask();const ref=db.ref('salas/'+code+'/'+myId);ref.onDisconnect().remove();setInterval(()=>{if(pending)flush();else ref.update({t:Date.now()}).catch(()=>{});},5000);listen();return room;}catch(e){console.warn('Firebase no disponible',e);return null;}}};
window.PANG_NEWROOM=async()=>{if(!db)return;try{await db.ref('salas/'+code+'/'+myId).remove();}catch(e){}code='';await ask();db.ref('salas/'+code+'/'+myId).onDisconnect().remove();listen();};
})();
