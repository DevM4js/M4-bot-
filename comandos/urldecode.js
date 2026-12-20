// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'urldecode',aliases:[],description:'Decodifica texto de URL (%20 vira espaço)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$urldecode ola%20mundo');
try{ return responder(sock,jid,msg,'🔗 '+decodeURIComponent(t)); }catch(e){ return responder(sock,jid,msg,'❌ Isso não é um texto de URL válido (tem % quebrado).'); }
 } };
