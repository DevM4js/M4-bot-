// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const rpg=require('../utils/rpg');
module.exports={name:'diario',aliases:['daily','recompensa'],description:'Recompensa diaria do RPG (1x por dia, +100 moedas)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=rpg.get(id);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,'Voce precisa criar uma conta RPG primeiro: $criarconta'); return; }
  const hoje=new Date().toDateString();
  if(u.ultimoDiario===hoje){ await responder(sock,msg.key.remoteJid,msg,'⏰ Voce ja pegou sua recompensa diaria hoje. Volta amanha!'); return; }
  u.ultimoDiario=hoje; u.moedas+=100; rpg.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`🎁 *RECOMPENSA DIARIA!*\n\n+100 moedas! Seu saldo: *${u.moedas}* moedas.\nVolta amanha para pegar de novo.`); } };
