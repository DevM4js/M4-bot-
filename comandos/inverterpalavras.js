// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'inverterpalavras',aliases:[],description:'Inverte a ordem das palavras da frase',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$inverterpalavras eu gosto de futebol');
return responder(sock,jid,msg,'🔄 '+t.split(/\s+/).reverse().join(' '));
 } };
