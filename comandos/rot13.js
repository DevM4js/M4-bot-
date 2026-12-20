// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'rot13',aliases:[],description:'Cifra ROT13 (aplicar de novo decodifica)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$rot13 segredo');
const out=t.replace(/[a-zA-Z]/g,c=>{const b=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-b+13)%26+b);});
return responder(sock,jid,msg,'🔐 '+out+'\n\n_Aplicar $rot13 de novo volta ao original._');
 } };
