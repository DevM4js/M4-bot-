// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'addregra',aliases:['addrule'],description:'Adiciona uma regra ao grupo (so admin)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const texto=args.join(' '); if(!texto){ await responder(sock,jid,msg,'Use: $addregra <regra>'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const all=db.read('regras.json',{}); const list=all[jid]||['Respeite todo mundo','Sem spam','Sem link sem permissao','Sem conteudo +18 sem consentimento']; list.push(texto); all[jid]=list; db.write('regras.json',all);
  await responder(sock,jid,msg,`✅ Regra ${list.length} adicionada:\n${texto}\n\nVeja todas com $regras`); } };
