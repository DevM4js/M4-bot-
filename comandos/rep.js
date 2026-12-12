// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'rep',aliases:['reputacao'],description:'Da + ou - reputacao para alguem: $rep + @pessoa ou $rep - @pessoa',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const sinal=args[0];
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]); if(!m.length||!['+','-'].includes(sinal)){ await responder(sock,jid,msg,'Use: $rep + @pessoa (elogio) ou $rep - @pessoa (reclamacao)'); return; }
  const all=db.read('reputacao.json',{}); const key=m[0]; all[key]=(all[key]||0)+(sinal==='+'?1:-1); db.write('reputacao.json',all);
  await responder(sock,jid,msg,`⭐ Reputacao de @${m[0].split('@')[0]}: *${all[key]}* pontos ${sinal==='+'?'👍':'👎'}\n\nVeja o ranking com $toprep`); } };
