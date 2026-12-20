// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="alvo10segundos";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"alvo10segundos",aliases:[],description:"Pare o cronômetro o mais perto de 10 segundos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='parar'){ if(!e){ await responder(sock,chat,msg,'Manda $alvo10segundos pra começar.'); return; }
    const seg=(Date.now()-e.inicio)/1000; const erro=Math.abs(seg-10); salvar(chat,null);
    await responder(sock,chat,msg,'⏱️ *'+nomeDe(msg)+' parou em '+seg.toFixed(2)+'s* (erro de '+erro.toFixed(2)+'s) '+(erro<0.3?'🎯 Precisão absurda!':erro<1?'Muito perto!':'Treina mais!')); return; }
  e={inicio:Date.now()}; salvar(chat,e);
  await responder(sock,chat,msg,'🎯 *ALVO 10 SEGUNDOS*\nConte mentalmente até 10 e mande $alvo10segundos parar na hora certa. Valendo!');

 }};
