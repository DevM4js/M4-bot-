// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'removeremoji',aliases:[],description:'Remove emojis do texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$removeremoji oi 😀 tudo bem?');
const out=t.replace(/\p{Extended_Pictographic}/gu,'').replace(/[\uFE0F\u200D]/g,'').replace(/\s{2,}/g,' ').trim();
return responder(sock,jid,msg,'🧹 '+(out||'(ficou vazio: era só emoji)'));
 } };
