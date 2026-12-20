// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'textozalgo',aliases:[],description:'Texto zalgo leve (efeito glitch)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$textozalgo medo');
const marcas=['\u0300','\u0301','\u0302','\u0303','\u0308','\u0313','\u0334','\u034f'];
const out=[...t].map(c=>c===' '?c:c+marcas[Math.floor(Math.random()*marcas.length)]+marcas[Math.floor(Math.random()*marcas.length)]).join('');
return responder(sock,jid,msg,'👹 '+out);
 } };
