// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'iniciaisnome',aliases:[],description:'Iniciais de um nome (J. S. S.)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$iniciaisnome Joao da Silva Santos');
const p=t.split(/\s+/).filter(w=>/[\p{L}]/u.test(w));
return responder(sock,jid,msg,'🔤 '+p.map(w=>w[0].toUpperCase()+'.').join(' '));
 } };
