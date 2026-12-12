// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'denunciar',aliases:['denuncia'],description:'Denuncia um membro para os ADMs',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); const motivo=args.slice(1).join(' ');
  if(!m.length||!motivo){ await responder(sock,jid,msg,'Use: $denunciar @pessoa <motivo>'); return; }
  const all=db.read('denuncias.json',{}); const list=all[jid]||[]; list.push({quem:m[0],por:msg.key.participant||msg.pushName||'alguem',motivo:motivo,data:new Date().toLocaleDateString('pt-BR')}); all[jid]=list; db.write('denuncias.json',all);
  await responder(sock,jid,msg,`🚨 *Denuncia registrada!*\n\nOs ADMs vao analisar. Use $denuncias para ver as denuncias (so ADM).`); } };
