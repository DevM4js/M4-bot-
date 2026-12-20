// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'maiusculasalternadas',aliases:[],description:'Texto aLtErNaDo (zoeira clássica)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$maiusculasalternadas isso e serio');
let i=0; const out=[...t].map(c=>/[a-zà-ÿ]/i.test(c)?(i++%2?c.toUpperCase():c.toLowerCase()):c).join('');
return responder(sock,jid,msg,'🤪 '+out);
 } };
