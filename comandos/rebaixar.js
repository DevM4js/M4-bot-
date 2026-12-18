// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'rebaixar',aliases:['demote'],description:'Tira admin (so ADM)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 Só ADM do grupo (ou o dono) pode rebaixar alguém 🛡️'); return; }
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); if(!m.length){ await responder(sock,jid,msg,'Use: $rebaixar @pessoa'); return; }
  try{ await sock.groupParticipantsUpdate(jid,m,'demote'); await responder(sock,jid,msg,'Admin removido.'); }
  catch(e){ await responder(sock,jid,msg,'Não consegui rebaixar. Confere se eu sou ADM do grupo. 😅'); } } };
