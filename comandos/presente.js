// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const rpg=require('../utils/rpg');
const prem=require('../utils/premium');
module.exports={name:'presente',aliases:['gift','presentear'],description:'Presenteia alguem com moedas do RPG: $presente @pessoa <quantidade>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u:eu}=rpg.resolverConta(msg,sock);
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); const q=parseInt(args[1]);
  if(!m.length||!q||q<=0){ await responder(sock,jid,msg,'Use: $presente @pessoa <quantidade>\nEx: $presente @Ana 50'); return; }
  if(m[0].split('@')[0].replace(/[^0-9]/g,'')===(msg.key.participant||jid).split('@')[0].replace(/[^0-9]/g,'')){ await responder(sock,jid,msg,'😅 Transferir pra si mesmo não vale (e não duplica moeda, espertinho).'); return; }
  if(!eu){ await responder(sock,jid,msg,'Voce precisa criar uma conta RPG primeiro: $criarconta'); return; }
  if(eu.moedas<q){ await responder(sock,jid,msg,`Voce so tem ${eu.moedas} moedas. Trabalhe com $trabalhar para ganhar mais.`); return; }
  const {id:idOutro,u:outro}=rpg.contaDeIds(await prem.idsDaPessoa(sock,jid,m[0])); if(!outro){ await responder(sock,jid,msg,'Essa pessoa ainda nao tem conta. Ela precisa criar com $criarconta.'); return; }
  const res=rpg.creditar(outro,q); eu.moedas-=res.creditado; eu.karma=(eu.karma||0)+2; rpg.save(id,eu); rpg.save(idOutro,outro);
  await sock.sendMessage(jid,{text:`🎁 *PRESENTE!*\n\nVoce deu *${res.creditado} moedas* para @${m[0].split('@')[0]}!\nSeu saldo: ${eu.moedas} moedas.`,mentions:[m[0]]},{quoted:msg}); } };
