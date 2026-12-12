// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'casar',aliases:['casamento'],description:'Casa com alguem: $casar @pessoa',
 async run(sock,msg){ const jid=msg.key.remoteJid; const id=msg.key.participant||jid;
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]);
  if(!m.length){ await responder(sock,jid,msg,'Use: $casar @pessoa'); return; }
  if(m[0].split('@')[0].replace(/[^0-9]/g,'')===id.split('@')[0].replace(/[^0-9]/g,'')){ await responder(sock,jid,msg,'😅 Casar consigo mesmo não vale!'); return; }
  const eu=r.get(id); if(!eu){ await responder(sock,jid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(eu.conjuge){ await responder(sock,jid,msg,'Voce ja e casado(a)! Use $divorciar para se separar.'); return; }
  const outro=r.get(m[0]); if(!outro){ await responder(sock,jid,msg,'Essa pessoa ainda nao tem conta. Ela precisa criar com $criarconta.'); return; }
  if(outro.conjuge){ await responder(sock,jid,msg,'Essa pessoa ja e casada com outra pessoa!'); return; }
  eu.conjuge=m[0]; r.save(id,eu); outro.conjuge=id; r.save(m[0],outro);
  await responder(sock,jid,msg,`💍 *CASAMENTO!* 💍\n\n${eu.nome} se casou com ${outro.nome}!\nFelicidades ao casal! 🎉\n\nPara se separar: $divorciar`); } };
