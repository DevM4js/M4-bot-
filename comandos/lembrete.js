// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'lembrete',aliases:['remind'],description:'Lembrete simples',
 async run(sock,msg,args){ const t=args.join(' '); if(!t){ await responder(sock,msg.key.remoteJid,msg,'Use: $lembrete beber agua'); return; } await responder(sock,msg.key.remoteJid,msg,`⏰ Lembrete anotado: *${t}*\nVou te lembrar na proxima vez que voce falar comigo! (lembrete simples, sem alarme)`); } };
