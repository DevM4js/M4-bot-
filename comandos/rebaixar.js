// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'rebaixar',aliases:['demote'],description:'Tira admin',
 async run(sock,msg){ const jid=msg.key.remoteJid; const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); if(!m.length){ await responder(sock,jid,msg,'Use: $rebaixar @pessoa'); return; } await sock.groupParticipantsUpdate(jid,m,'demote'); await responder(sock,jid,msg,'Admin removido.'); } };
