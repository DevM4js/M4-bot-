// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'ban',aliases:['kick'],description:'Remove do grupo (so admin)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; } const meta=await sock.groupMetadata(jid); const sender=msg.key.participant; if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; } const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); if(!m.length){ await responder(sock,jid,msg,'Use: $ban @pessoa'); return; } await sock.groupParticipantsUpdate(jid,m,'remove'); await responder(sock,jid,msg,'Pronto! Essa pessoa foi removida do grupo. 👋'); } };
