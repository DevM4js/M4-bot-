// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'anuncio',aliases:['aviso','announce'],description:'Anuncio para o grupo (so admin)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; } const meta=await sock.groupMetadata(jid); const sender=msg.key.participant; if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode anunciar.'); return; } await responder(sock,jid,msg,`📢 *ANUNCIO*\n\n${args.join(' ')||'Atencao, pessoal!'}`); } };
