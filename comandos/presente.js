// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const rpg=require('../utils/rpg');
module.exports={name:'presente',aliases:['gift','presentear'],description:'Presenteia alguem com moedas do RPG: $presente @pessoa <quantidade>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const id=msg.key.participant||jid;
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); const q=parseInt(args[1]);
  if(!m.length||!q||q<=0){ await responder(sock,jid,msg,'Use: $presente @pessoa <quantidade>\nEx: $presente @Ana 50'); return; }
  const eu=rpg.get(id); if(!eu){ await responder(sock,jid,msg,'Voce precisa criar uma conta RPG primeiro: $criarconta'); return; }
  if(eu.moedas<q){ await responder(sock,jid,msg,`Voce so tem ${eu.moedas} moedas. Trabalhe com $trabalhar para ganhar mais.`); return; }
  let outro=rpg.get(m[0]); if(!outro) outro=rpg.criar(m[0],'jogador');
  eu.moedas-=q; rpg.save(id,eu); outro.moedas+=q; rpg.save(m[0],outro);
  await responder(sock,jid,msg,`🎁 *PRESENTE!*\n\nVoce deu *${q} moedas* para @${m[0].split('@')[0]}!\nSeu saldo: ${eu.moedas} moedas.`); } };
