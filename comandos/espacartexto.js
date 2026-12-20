// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'espacartexto',aliases:[],description:'Espaça as letras do texto (e s p a ç a r)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$espacartexto m4 bot');
return responder(sock,jid,msg,'✨ '+[...t].join(' '));
 } };
