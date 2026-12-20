// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'invertercadapalavra',aliases:[],description:'Inverte cada palavra, mantendo a ordem',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$invertercadapalavra gato preto');
return responder(sock,jid,msg,'🪞 '+t.split(/\s+/).map(w=>[...w].reverse().join('')).join(' '));
 } };
