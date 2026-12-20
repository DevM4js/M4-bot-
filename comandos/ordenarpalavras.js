// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'ordenarpalavras',aliases:[],description:'Ordena as palavras em ordem alfabética',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$ordenarpalavras banana abacaxi cereja');
const p=[...new Set(t.split(/[\s,;]+/).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
return responder(sock,jid,msg,'🔠 *ORDEM ALFABÉTICA* ('+p.length+')\n\n'+p.join('\n'));
 } };
