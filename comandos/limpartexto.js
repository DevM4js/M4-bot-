// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'limpartexto',aliases:[],description:'Limpa espaços duplicados e antes da pontuação',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$limpartexto oi ,  tudo   bem ?');
const out=t.replace(/\s+/g,' ').replace(/\s+([,.;:!?])/g,'$1').trim();
return responder(sock,jid,msg,'🧹 '+out);
 } };
