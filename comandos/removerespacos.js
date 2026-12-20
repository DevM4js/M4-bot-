// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'removerespacos',aliases:[],description:'Remove todos os espaços do texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$removerespacos sem espaco nenhum');
return responder(sock,jid,msg,'🧲 '+t.replace(/\s+/g,''));
 } };
