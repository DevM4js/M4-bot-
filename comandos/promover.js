// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'promover',aliases:['promote'],description:'Vira admin',
 async run(sock,msg){ const jid=msg.key.remoteJid; const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); if(!m.length){ await responder(sock,jid,msg,'Use: $promover @pessoa'); return; } await sock.groupParticipantsUpdate(jid,m,'promote'); await responder(sock,jid,msg,'Promovido a admin ✅'); } };
