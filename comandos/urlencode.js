// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'urlencode',aliases:[],description:'Codifica texto pra URL (%20 etc.)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$urlencode ola mundo');
return responder(sock,jid,msg,'🔗 '+encodeURIComponent(t));
 } };
