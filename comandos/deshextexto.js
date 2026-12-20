// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'deshextexto',aliases:[],description:'Hexadecimal de volta pra texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$deshextexto 6f6c61');
const h=t.replace(/\s+/g,'');
if(!/^[0-9a-fA-F]+$/.test(h)||h.length%2) return responder(sock,jid,msg,'❌ Hex válido tem só 0-9/a-f e quantidade par de dígitos. Ex.: $deshextexto 6f6c61');
return responder(sock,jid,msg,'💻 '+Buffer.from(h,'hex').toString('utf8'));
 } };
