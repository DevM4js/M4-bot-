// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'mute',aliases:['mutar'],description:'Silencia o grupo, so ADM fala (so admin)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  await sock.groupSettingUpdate(jid,'announcement'); await responder(sock,jid,msg,'🔇 Grupo silenciado. So ADM pode falar agora.\nPara liberar: $desmute'); } };
