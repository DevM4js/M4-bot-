// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'fonteriscado',aliases:[],description:'Texto riscado t̶e̶x̶t̶o̶',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$fonteriscado apagado');
return responder(sock,jid,msg,'✍️ '+[...t].map(c=>c===' '?c:c+'\u0336').join(''));
 } };
