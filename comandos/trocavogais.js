// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'trocavogais',aliases:[],description:'Troca todas as vogais por uma só (brincadeira)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$trocavogais i a casa e bonita');
const v=(args[0]||'').toLowerCase(); const txt=args.slice(1).join(' ');
if(!'aeiou'.includes(v)||v.length!==1||!txt) return responder(sock,jid,msg,'📌 Use: $trocavogais <vogal> <texto>\nEx.: $trocavogais i a casa e bonita');
const out=txt.replace(/[aeiouáàâãéèêíïóôõöúü]/gi,c=>c===c.toUpperCase()&&c!==c.toLowerCase()?v.toUpperCase():v);
return responder(sock,jid,msg,'🗣️ '+out);
 } };
