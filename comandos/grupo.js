// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'grupo',aliases:['groupinfo'],description:'Info do grupo',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; } const meta=await sock.groupMetadata(jid); await responder(sock,jid,msg,`${meta.subject}\nParticipantes: ${meta.participants.length}`); } };
