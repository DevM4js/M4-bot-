// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'pix',aliases:['transferir'],description:'Transfere moedas para alguem: $pix @pessoa <valor>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const id=msg.key.participant||jid;
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]);
  const q=parseInt(args[1]);
  if(!m.length||!q||q<=0){ await responder(sock,jid,msg,'Use: $pix @pessoa <valor>\nEx: $pix @Ana 50'); return; }
  const eu=r.get(id); if(!eu){ await responder(sock,jid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(q>eu.moedas){ await responder(sock,jid,msg,`Voce so tem ${eu.moedas} moedas.`); return; }
  const outro=r.get(m[0]); if(!outro){ await responder(sock,jid,msg,'Essa pessoa ainda nao tem conta. Ela precisa criar com $criarconta.'); return; }
  eu.moedas-=q; r.save(id,eu); outro.moedas+=q; r.save(m[0],outro);
  await responder(sock,jid,msg,`💸 *PIX!*\n\nVoce enviou *${q} moedas* para @${m[0].split('@')[0]}!\nSeu saldo: ${eu.moedas} moedas.`); } };
