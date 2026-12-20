// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'desbinario',aliases:[],description:'Binário de volta pra texto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$desbinario 01101111 01101001');
const grupos=t.trim().split(/\s+/).filter(Boolean);
let bytes=[];
if(grupos.length===1&&/^[01]+$/.test(grupos[0])&&grupos[0].length%8===0){ for(let i=0;i<grupos[0].length;i+=8) bytes.push(parseInt(grupos[0].slice(i,i+8),2)); }
else if(grupos.every(g=>/^[01]{1,8}$/.test(g))){ bytes=grupos.map(g=>parseInt(g,2)); }
else return responder(sock,jid,msg,'❌ Manda grupos de 0 e 1, ex.: $desbinario 01101111 01101001');
return responder(sock,jid,msg,'💻 '+Buffer.from(bytes).toString('utf8'));
 } };
