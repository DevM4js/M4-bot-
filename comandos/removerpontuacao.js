// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'removerpontuacao',aliases:[],description:'Remove a pontuação do texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$removerpontuacao oi, tudo bem?');
const out=t.replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s{2,}/g,' ').trim();
return responder(sock,jid,msg,'✂️ '+(out||'(ficou vazio)'));
 } };
