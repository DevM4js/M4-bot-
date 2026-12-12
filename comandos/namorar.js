// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'namorar',aliases:['namoro'],description:'Namora com alguem: $namorar @pessoa',
 async run(sock,msg){ const jid=msg.key.remoteJid; const id=msg.key.participant||jid;
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]);
  if(!m.length){ await responder(sock,jid,msg,'Use: $namorar @pessoa'); return; }
  const eu=r.get(id); if(!eu){ await responder(sock,jid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(eu.namoro){ await responder(sock,jid,msg,'Voce ja esta namorando! Termine antes de namorar outra pessoa.'); return; }
  const outro=r.get(m[0]); if(!outro){ await responder(sock,jid,msg,'Essa pessoa ainda nao tem conta. Ela precisa criar com $criarconta.'); return; }
  if(outro.namoro){ await responder(sock,jid,msg,'Essa pessoa ja esta namorando outra pessoa!'); return; }
  eu.namoro=m[0]; r.save(id,eu); outro.namoro=id; r.save(m[0],outro);
  await responder(sock,jid,msg,`❤️ *NAMORO!* ❤️\n\n${eu.nome} esta namorando ${outro.nome}!\nQue o amor dure! 💕`); } };
