// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'extrairlinks',aliases:[],description:'Extrai os links de um texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$extrairlinks veja https://exemplo.com e www.teste.com.br agora');
const achados=[...new Set(t.match(/https?:\/\/[^\s]+|www\.[^\s]+/gi)||[])];
if(!achados.length) return responder(sock,jid,msg,'Não achei links nesse texto.');
return responder(sock,jid,msg,'🔎 *LINKS* ('+achados.length+')\n\n'+achados.join('\n'));
 } };
