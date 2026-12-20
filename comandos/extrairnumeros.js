// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'extrairnumeros',aliases:[],description:'Extrai os números de um texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$extrairnumeros comprei 3 itens por 25,50 e 2 por 10');
const achados=[...new Set(t.match(/\d+(?:[.,]\d+)?/g)||[])];
if(!achados.length) return responder(sock,jid,msg,'Não achei números nesse texto.');
return responder(sock,jid,msg,'🔎 *NÚMEROS* ('+achados.length+')\n\n'+achados.join('\n'));
 } };
