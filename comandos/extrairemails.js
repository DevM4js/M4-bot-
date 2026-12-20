// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'extrairemails',aliases:[],description:'Extrai os e-mails de um texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$extrairemails manda pra ana@exemplo.com ou bob@teste.com.br');
const achados=[...new Set(t.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g)||[])];
if(!achados.length) return responder(sock,jid,msg,'Não achei e-mails nesse texto.');
return responder(sock,jid,msg,'🔎 *E-MAILS* ('+achados.length+')\n\n'+achados.join('\n'));
 } };
