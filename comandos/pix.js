// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const prem=require('../utils/premium');
module.exports={name:'pix',aliases:['transferir'],description:'Transfere moedas para alguem: $pix @pessoa <valor>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u:eu}=r.resolverConta(msg,sock);
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]);
  const q=parseInt(args[1]);
  if(!m.length||!q||q<=0){ await responder(sock,jid,msg,'Use: $pix @pessoa <valor>\nEx: $pix @Ana 50'); return; }
  if(m[0].split('@')[0].replace(/[^0-9]/g,'')===(msg.key.participant||jid).split('@')[0].replace(/[^0-9]/g,'')){ await responder(sock,jid,msg,'😅 Transferir pra si mesmo não vale (e não duplica moeda, espertinho).'); return; }
  if(!eu){ await responder(sock,jid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(q>eu.moedas){ await responder(sock,jid,msg,`Voce so tem ${eu.moedas} moedas.`); return; }
  const {id:idOutro,u:outro}=r.contaDeIds(await prem.idsDaPessoa(sock,jid,m[0])); if(!outro){ await responder(sock,jid,msg,'Essa pessoa ainda nao tem conta. Ela precisa criar com $criarconta.'); return; }
  const res=r.creditar(outro,q); eu.moedas-=res.creditado; eu.karma=(eu.karma||0)+2; r.save(id,eu); r.save(idOutro,outro);
  await sock.sendMessage(jid,{text:`💸 *PIX!*\n\nVoce enviou *${res.creditado} moedas* para @${m[0].split('@')[0]}!\nSeu saldo: ${eu.moedas} moedas.`,mentions:[m[0]]},{quoted:msg}); } };
