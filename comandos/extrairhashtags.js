// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'extrairhashtags',aliases:[],description:'Extrai hashtags e menções de um texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$extrairhashtags #futebol com @amigo #gol');
const achados=[...new Set(t.match(/[#@][\p{L}\p{N}_]+/gu)||[])];
if(!achados.length) return responder(sock,jid,msg,'Não achei hashtags e menções nesse texto.');
return responder(sock,jid,msg,'🔎 *HASHTAGS E MENÇÕES* ('+achados.length+')\n\n'+achados.join('\n'));
 } };
