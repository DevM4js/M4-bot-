// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
module.exports={name:'del',aliases:['apagar'],description:'Apaga a mensagem respondida (so admin)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const ctx=msg.message?.extendedTextMessage?.contextInfo;
  if(!ctx?.quotedMessage||!ctx?.stanzaId){ await responder(sock,jid,msg,'Responda a mensagem que voce quer apagar com $del'); return; }
  try{ await sock.sendMessage(jid,{delete:{remoteJid:jid,fromMe:false,id:ctx.stanzaId,participant:ctx.participant}}); }
  catch(e){ await responder(sock,jid,msg,vida.erro('apagar essa mensagem.')); } } };
