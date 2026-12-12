// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'rmadv',aliases:['tiraradv'],description:'Remove as advertencias de um membro (so admin)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); if(!m.length){ await responder(sock,jid,msg,'Use: $rmadv @pessoa'); return; }
  const all=db.read('advertencias.json',{}); delete all[jid+':'+m[0]]; db.write('advertencias.json',all);
  await responder(sock,jid,msg,'✅ Advertencias de @'+m[0].split('@')[0]+' removidas.'); } };
