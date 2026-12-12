// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'tesouro',aliases:[],description:'Caca ao tesouro: acha moedas ou nada (espera 30 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoTesouro||0)<30*60*1000){ const s=Math.ceil((30*60*1000-(agora-u.ultimoTesouro))/60000); await responder(sock,msg.key.remoteJid,msg,`🗺️ Voce ja cacou tesouro! Espere ${s} min para cacar de novo.`); return; }
  u.ultimoTesouro=agora; r.save(id,u);
  if(Math.random()<0.6){ const g=30+Math.floor(Math.random()*121); u.moedas+=g; r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`🗺️ Voce achou um tesouro escondido! *+${g} moedas*! 💰\nSaldo: ${u.moedas} moedas.`); }
  else { await responder(sock,msg.key.remoteJid,msg,'🗺️ Voce cavou, cavou... e nao achou nada dessa vez. 😅\nTenta de novo daqui a 30 min!'); } } };
