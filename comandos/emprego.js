// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
const EMPREGOS={ferreiro:'🔨 Ferreiro — +10 moedas ao trabalhar',pescador:'🎣 Pescador — +10 moedas ao trabalhar',cacador:'🏹 Caçador — +10 moedas ao trabalhar',cozinheiro:'👨‍🍳 Cozinheiro — +10 moedas ao trabalhar e +10 de vida ao cozinhar'};
module.exports={name:'emprego',aliases:['job','trabalho'],description:'Escolhe seu emprego no RPG',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  const e=(args[0]||'').toLowerCase();
  if(!e){ const atual=u.emprego?`Seu emprego: ${EMPREGOS[u.emprego]||u.emprego}`:'Você ainda não tem emprego!'; await responder(sock,msg.key.remoteJid,msg,`💼 *EMPREGOS*\n\n${atual}\n\n${Object.entries(EMPREGOS).map(([k,v])=>`• ${v}`).join('\n')}\n\nEscolhe um com: $emprego <nome>\nEx: $emprego ferreiro`); return; }
  if(!EMPREGOS[e]){ await responder(sock,msg.key.remoteJid,msg,'Esse emprego não existe 😅\nTem ferreiro, pescador, caçador e cozinheiro.'); return; }
  u.emprego=e; r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`${EMPREGOS[e].split(' — ')[0]} Você virou ${e}! 🎉\n\n${EMPREGOS[e].split(' — ')[1]}`); } };
