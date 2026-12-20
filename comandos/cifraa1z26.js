// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
module.exports={name:'cifraa1z26',aliases:[],description:'Cifra A1Z26 (A=1, B=2... Z=26)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$cifraa1z26 ola');
const out=[...norm(t)].map(c=>c>='a'&&c<='z'?String(c.charCodeAt(0)-96):(c===' '?'/':c)).join('-');
return responder(sock,jid,msg,'🔢 '+out);
 } };
