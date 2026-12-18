// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'hidetag',aliases:['todos','marcar'],description:'Marca todos (so admin)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 Só ADM do grupo (ou o dono) pode marcar todos escondido 🛡️'); return; }
  const meta=await sock.groupMetadata(jid); await sock.sendMessage(jid,{text:args.join(' ')||'Atencao!',mentions:meta.participants.map(p=>p.id)},{quoted:msg}); } };
