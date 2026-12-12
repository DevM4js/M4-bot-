// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'delregra',aliases:['delrule'],description:'Remove uma regra do grupo (so admin)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const n=parseInt(args[0]); const all=db.read('regras.json',{}); const list=all[jid]||[];
  if(!n||n<1||n>list.length){ await responder(sock,jid,msg,'Use: $delregra <numero da regra>\nVeja os numeros com $regras'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const removida=list.splice(n-1,1)[0]; all[jid]=list; db.write('regras.json',all);
  await responder(sock,jid,msg,`🗑️ Regra removida: ${removida}`); } };
