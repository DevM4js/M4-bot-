// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
const CLASSES={guerreiro:'🛡️ Guerreiro — +15% de chance de vencer duelos',mago:'🧙 Mago — +50% de XP ao treinar',arqueiro:'🏹 Arqueiro — +25% de moedas ao caçar',assassino:'🥷 Assassino — +crítico nas lutas e +chance no roubo',ladino:'🗡️ Ladino — +25% de moedas ao roubar'};
module.exports={name:'classe',aliases:['class'],description:'Escolhe sua classe no RPG',
 async run(sock,msg,args){ const {id,u}=r.resolverConta(msg,sock); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  const c=(args[0]||'').toLowerCase();
  if(!c){ const atual=u.classe?`Sua classe: ${CLASSES[u.classe]||u.classe}`:'Você ainda não tem classe!'; await responder(sock,msg.key.remoteJid,msg,`⚔️ *CLASSES*\n\n${atual}\n\n${Object.entries(CLASSES).map(([k,v])=>`• ${v}`).join('\n')}\n\nEscolhe uma com: $classe <nome>\nEx: $classe mago`); return; }
  if(!CLASSES[c]){ await responder(sock,msg.key.remoteJid,msg,'Essa classe não existe não 😅\nTem guerreiro, mago, arqueiro e assassino.'); return; }
  u.classe=c; r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`${CLASSES[c].split(' — ')[0]} Você virou ${c}! 🎉\n\n${CLASSES[c].split(' — ')[1]}\nUsa sua habilidade com $habilidade`); } };
