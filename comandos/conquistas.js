// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const rpg=require('../utils/rpg');
module.exports={name:'conquistas',aliases:['conquista','trofeus'],description:'Suas conquistas no RPG',
 async run(sock,msg){ const {u}=rpg.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,'Voce precisa criar uma conta RPG primeiro: $criarconta'); return; }
  const c=rpg.conquistasDe(u);
  if(!c.length) c.push('🌱 Comece sua jornada: suba de nível, junte moedas e compre itens na $loja!');
  await responder(sock,msg.key.remoteJid,msg,`🏆 *SUAS CONQUISTAS*\n\n${c.join('\n')}\n\nNivel: ${u.level} | XP: ${u.xp} | Moedas: ${u.moedas}`); } };
