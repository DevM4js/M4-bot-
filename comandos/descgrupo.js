// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
module.exports={name:'descgrupo',aliases:['descgp'],description:'Muda a descricao do grupo (so admin)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const desc=args.join(' '); if(!desc){ await responder(sock,jid,msg,'Use: $descgrupo <nova descricao>'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  try{ await sock.groupUpdateDescription(jid,desc); await responder(sock,jid,msg,'✅ Descricao do grupo atualizada.'); }
  catch(e){ await responder(sock,jid,msg,vida.erro('mudar a descricao do grupo.')); } } };
