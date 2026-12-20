// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'arrumarpontuacao',aliases:[],description:'Arruma espaços e maiúsculas da pontuação',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$arrumarpontuacao oi ,tudo bem ?sim .');
let out=t.replace(/\s+/g,' ').replace(/\s+([,.;:!?])/g,'$1').replace(/([,.;:!?])(?=[^\s])/g,'$1 ').trim();
out=out.replace(/(^|[.!?]\s+)([a-zà-ÿ])/g,(m,a,b)=>a+b.toUpperCase());
return responder(sock,jid,msg,'✏️ '+out);
 } };
