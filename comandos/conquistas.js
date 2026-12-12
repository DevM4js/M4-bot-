// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const rpg=require('../utils/rpg');
module.exports={name:'conquistas',aliases:['conquista','trofeus'],description:'Suas conquistas no RPG',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=rpg.get(id);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,'Voce precisa criar uma conta RPG primeiro: $criarconta'); return; }
  const c=[];
  if(u.level>=2) c.push('🏆 Nivel 2 alcancado');
  if(u.level>=5) c.push('👑 Nivel 5 alcancado');
  if(u.level>=10) c.push('💎 Nivel 10 alcancado');
  if(u.moedas>=500) c.push('💰 500 moedas guardadas');
  if(u.moedas>=1000) c.push('🤑 1000 moedas guardadas');
  if((u.inventario||[]).length>=3) c.push('🎒 3 itens no inventario');
  if(u.xp>=500) c.push('⚡ 500 de XP total');
  if(!c.length) c.push('🌱 Comece sua jornada: suba de nivel, junte moedas e compre itens na $loja!');
  await responder(sock,msg.key.remoteJid,msg,`🏆 *SUAS CONQUISTAS*\n\n${c.join('\n')}\n\nNivel: ${u.level} | XP: ${u.xp} | Moedas: ${u.moedas}`); } };
