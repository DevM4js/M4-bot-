// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'progressaogeometrica',aliases:[],description:'PG: termo geral e soma',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$progressaogeometrica 2 3 5');
const [a1,q,n]=args.map(x=>Number(String(x).replace(',','.')));
if(!isFinite(a1)||!isFinite(q)||q===0||!Number.isInteger(n)||n<1||n>1000) return responder(sock,jid,msg,'📌 Use: $progressaogeometrica <a1> <razão q> <n>\nEx.: $progressaogeometrica 2 3 5');
const an=a1*Math.pow(q,n-1);
const soma=q===1?a1*n:a1*(Math.pow(q,n)-1)/(q-1);
const termos=Array.from({length:Math.min(n,10)},(_,i)=>a1*Math.pow(q,i)).join(', ')+(n>10?', ...':'');
return responder(sock,jid,msg,'📈 *PG* (a1='+a1+', q='+q+')\n\n'+termos+'\n\na'+n+' = *'+an.toLocaleString('pt-BR')+'*\nSoma dos '+n+' termos = *'+soma.toLocaleString('pt-BR')+'*');
 } };
