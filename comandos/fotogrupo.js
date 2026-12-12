// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { baixarMidia }=require('../utils/midia');
module.exports={name:'fotogrupo',aliases:['fotogp'],description:'Muda a foto do grupo (so admin, responda uma foto)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const direct=msg.message?.imageMessage; const q=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  const media=direct||q?.imageMessage; if(!media){ await responder(sock,jid,msg,'Responda uma foto com $fotogrupo, ou mande a foto com a legenda $fotogrupo'); return; }
  try{ const buf=await baixarMidia(sock,msg,{imageMessage:media}); await sock.updateProfilePicture(jid,buf); await responder(sock,jid,msg,'✅ Foto do grupo atualizada.'); }
  catch(e){ await responder(sock,jid,msg,vida.erro('mudar a foto do grupo.')); } } };
