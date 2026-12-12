// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'divorciar',aliases:['divorcio'],description:'Se separa do conjuge/namoro: $divorciar',
 async run(sock,msg){ const jid=msg.key.remoteJid; const id=msg.key.participant||jid;
  const eu=r.get(id); if(!eu){ await responder(sock,jid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(!eu.conjuge && !eu.namoro){ await responder(sock,jid,msg,'Voce nao esta casado(a) nem namorando.'); return; }
  const outroId=eu.conjuge||eu.namoro;
  const eraCasamento=!!eu.conjuge;
  const outro=r.get(outroId);
  eu.conjuge=null; eu.namoro=null; r.save(id,eu);
  if(outro){ outro.conjuge=null; outro.namoro=null; r.save(outroId,outro); }
  await responder(sock,jid,msg, eraCasamento ? '💔 Voce se divorciou. Cada um segue sua vida...' : '💔 Voce terminou o namoro. Cada um segue sua vida...'); } };
