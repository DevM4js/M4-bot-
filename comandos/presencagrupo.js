// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="presencagrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"presencagrupo",aliases:[],description:"Lista de presença pra evento do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const evento=args.slice(1).join(' ').trim();
    if(!evento){await responder(sock,chat,msg,'Use: $presencagrupo criar Churrasco sábado 15h');return;}
    e={evento,confirmados:[]}; salvar(chat,e);
    await responder(sock,chat,msg,'✅ *'+evento+'*\nConfirme presença: $presencagrupo confirmar'); return; }
  if(!e){ await responder(sock,chat,msg,'✅ Crie: $presencagrupo criar <evento>'); return; }
  if(arg==='confirmar'){ if(e.confirmados.some(c=>c.id===quem(msg))){await responder(sock,chat,msg,'Presença já confirmada, '+nomeDe(msg)+'!');return;}
    e.confirmados.push({id:quem(msg),nome:nomeDe(msg)}); salvar(chat,e);
    await responder(sock,chat,msg,'✅ *'+nomeDe(msg)+' confirmou!* ('+e.confirmados.length+' confirmados pra '+e.evento+')'); return; }
  if(arg==='cancelar'){ e.confirmados=e.confirmados.filter(c=>c.id!==quem(msg)); salvar(chat,e);
    await responder(sock,chat,msg,'❌ '+nomeDe(msg)+' cancelou a presença.'); return; }
  await responder(sock,chat,msg,'✅ *'+e.evento+'*\nConfirmados ('+e.confirmados.length+'): '+(e.confirmados.map(c=>c.nome).join(', ')||'ninguém ainda')+'\n$presencagrupo confirmar');

 }};
