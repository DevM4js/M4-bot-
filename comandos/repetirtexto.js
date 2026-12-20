// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'repetirtexto',aliases:[],description:'Repete um texto N vezes (máx. 20)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$repetirtexto 5 gol');
const n=parseInt(args[0]); const txt=args.slice(1).join(' ').trim();
if(!Number.isInteger(n)||n<1||n>20||!txt) return responder(sock,jid,msg,'📌 Use: $repetirtexto <1 a 20> <texto>\nEx.: $repetirtexto 5 gol');
let out=Array(n).fill(txt).join(' ');
if(out.length>2000) out=out.slice(0,2000)+'…';
return responder(sock,jid,msg,'🔁 '+out);
 } };
