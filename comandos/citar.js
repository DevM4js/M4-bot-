// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'citar',aliases:['cita'],description:'Cita uma mensagem marcando todos de forma invisivel (so ADM)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid);
  const sender=msg.key.participant||'';
  const ehAdmin=await require('../utils/grupo').podeAdmin(sock,msg);
  if(!ehAdmin){ await responder(sock,jid,msg,'So ADM pode usar o $citar.'); return; }
  const texto=args.join(' ');
  if(!texto){ await responder(sock,jid,msg,'Use: $citar <texto>\nEx: $citar Corinthians é campeão'); return; }
  const todos=meta.participants.map(p=>p.id);
  // Se respondeu uma mensagem, cita ela; senao cita o proprio comando.
  const ctx=msg.message?.extendedTextMessage?.contextInfo;
  let quoted=msg;
  if(ctx?.quotedMessage && ctx.stanzaId){
    quoted={key:{remoteJid:jid,id:ctx.stanzaId,participant:ctx.participant,fromMe:(ctx.participant||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,'')===(sock.user?.id||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,'')},message:ctx.quotedMessage};
  }
  await sock.sendMessage(jid,{text:texto,mentions:todos},{quoted});
 } };
