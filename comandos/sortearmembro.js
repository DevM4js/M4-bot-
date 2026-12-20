// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="sortearmembro";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"sortearmembro",aliases:[],description:"Sorteia um membro do grupo de verdade",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  if(!chat.endsWith('@g.us')){ await responder(sock,chat,msg,'🎲 Esse comando funciona dentro de um grupo!'); return; }
  try{ const { metadata }=require('../utils/grupo'); const meta=await metadata(sock,chat);
    const parts=((meta&&meta.participants)||[]);
    if(parts.length<2){ await responder(sock,chat,msg,'Não consegui ler os membros do grupo agora 😅'); return; }
    const { normalizarJid, digitosDe }=require('../utils/identidade');
    const escolhido=sorteia(parts);
    const tel=[escolhido.phoneNumber,escolhido.id,escolhido.participantAlt].map(normalizarJid).find(x=>x&&x.endsWith('@s.whatsapp.net'));
    const jid=tel||normalizarJid(escolhido.id);
    await sock.sendMessage(chat,{text:'🎲 Sorteando um membro do grupo...\n🎉 O escolhido foi @'+digitosDe(jid)+'!',mentions:[jid]},{quoted:msg});
  }catch(err){ await responder(sock,chat,msg,'Não consegui sortear agora 😅 Tenta de novo.'); }

 }};
