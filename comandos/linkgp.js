// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
module.exports={name:'linkgp',aliases:['linkgrupo'],description:'Mostra o link de convite do grupo (so ADM)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 Só ADM do grupo (ou o dono) pode pegar o link de convite 🛡️'); return; }
  try{ const code=await sock.groupInviteCode(jid); await responder(sock,msg.key.remoteJid,msg,`🔗 *Link do grupo:*\n\nhttps://chat.whatsapp.com/${code}`); }
  catch(e){ await responder(sock,jid,msg,vida.erro('pegar o link do grupo.')); } } };
