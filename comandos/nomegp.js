// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
module.exports={name:'nomegp',aliases:['nomegrupo'],description:'Muda o nome do grupo (so admin)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const nome=args.join(' '); if(!nome){ await responder(sock,jid,msg,'Use: $nomegp <novo nome>'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  try{ await sock.groupUpdateSubject(jid,nome); await responder(sock,jid,msg,`✅ Nome do grupo mudado para: *${nome}*`); }
  catch(e){ await responder(sock,jid,msg,vida.erro('mudar o nome do grupo.')); } } };
