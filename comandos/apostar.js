// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const rpg=require('../utils/rpg');
module.exports={name:'apostar',aliases:['aposta','bet'],description:'Aposta moedas do RPG no cara ou coroa: $apostar <valor> <cara|coroa>',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const q=parseInt(args[0]); const escolha=(args[1]||'').toLowerCase();
  if(!q||q<=0||!['cara','coroa'].includes(escolha)){ await responder(sock,msg.key.remoteJid,msg,'Use: $apostar <valor> <cara|coroa>\nEx: $apostar 50 cara'); return; }
  const u=rpg.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Voce precisa criar uma conta RPG primeiro: $criarconta'); return; }
  if(u.moedas<q){ await responder(sock,msg.key.remoteJid,msg,`Voce so tem ${u.moedas} moedas.`); return; }
  const resultado=Math.random()<0.5?'cara':'coroa';
  if(resultado===escolha){ u.moedas+=q; rpg.save(id,u); await responder(sock,msg.key.remoteJid,msg,`🪙 Caiu *${resultado}*! 🎉 VOCE GANHOU ${q} moedas!\nSaldo: *${u.moedas}* moedas.`); }
  else { u.moedas-=q; rpg.save(id,u); await responder(sock,msg.key.remoteJid,msg,`🪙 Caiu *${resultado}*. 😢 Voce perdeu ${q} moedas.\nSaldo: *${u.moedas}* moedas.`); } } };
