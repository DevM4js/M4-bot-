// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'fontesublinhado',aliases:[],description:'Texto sublinhado t̲e̲x̲t̲o̲',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$fontesublinhado importante');
return responder(sock,jid,msg,'✍️ '+[...t].map(c=>c===' '?c:c+'\u0332').join(''));
 } };
