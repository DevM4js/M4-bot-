// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'adv',aliases:['advertir'],description:'Da uma advertencia para um membro (so admin)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); if(!m.length){ await responder(sock,jid,msg,'Use: $adv @pessoa <motivo>'); return; }
  const motivo=args.slice(1).join(' ')||'Sem motivo';
  const all=db.read('advertencias.json',{}); const key=jid+':'+m[0]; const list=all[key]||[]; list.push({motivo:motivo,data:new Date().toLocaleDateString('pt-BR')}); all[key]=list; db.write('advertencias.json',all);
  await sock.sendMessage(jid,{text:`⚠️ *Advertencia ${list.length}/3*\n\n@${m[0].split('@')[0]} recebeu uma advertencia.\nMotivo: ${motivo}\n\nCom 3 advertencias, fala com um ADM.`,mentions:[m[0]]},{quoted:msg}); } };
