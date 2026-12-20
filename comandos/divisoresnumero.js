// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'divisoresnumero',aliases:[],description:'Todos os divisores de um número',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$divisoresnumero 36');
const n=parseInt(t);
if(!Number.isInteger(n)||n<1||n>1000000) return responder(sock,jid,msg,'📌 Ex.: $divisoresnumero 36');
const divs=[]; for(let i=1;i*i<=n;i++){ if(n%i===0){ divs.push(i); if(i!==n/i)divs.push(n/i); } }
divs.sort((a,b)=>a-b);
return responder(sock,jid,msg,'🔢 Divisores de *'+n+'* ('+divs.length+'):\n\n'+divs.join(', ')+(divs.length===2&&n>1?'\n\n⭐ '+n+' é *primo* (só divide por 1 e por ele mesmo).':''));
 } };
