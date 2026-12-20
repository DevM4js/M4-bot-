// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'denuncias',aliases:['verdenuncias'],description:'Lista as denuncias do grupo (so admin)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const all=db.read('denuncias.json',{}); const list=all[jid]||[];
  if(!list.length){ await responder(sock,jid,msg,'🚨 Nenhuma denuncia nesse grupo.'); return; }
  await sock.sendMessage(jid,{text:'🚨 *Denuncias do grupo:*\n\n'+list.map((d,i)=>`${i+1}. @${d.quem.split('@')[0]} — ${d.motivo} (por ${d.por}, ${d.data})`).join('\n'),mentions:list.map(d=>d.quem)},{quoted:msg}); } };
