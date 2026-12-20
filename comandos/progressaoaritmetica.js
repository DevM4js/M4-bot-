// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'progressaoaritmetica',aliases:[],description:'PA: termo geral e soma',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$progressaoaritmetica 2 3 10');
const [a1,r,n]=args.map(x=>Number(String(x).replace(',','.')));
if(!isFinite(a1)||!isFinite(r)||!Number.isInteger(n)||n<1||n>10000) return responder(sock,jid,msg,'📌 Use: $progressaoaritmetica <a1> <razão> <n>\nEx.: $progressaoaritmetica 2 3 10');
const an=a1+(n-1)*r; const soma=n*(a1+an)/2;
const termos=Array.from({length:Math.min(n,10)},(_,i)=>a1+i*r).join(', ')+(n>10?', ...':'');
return responder(sock,jid,msg,'📈 *PA* (a1='+a1+', r='+r+')\n\n'+termos+'\n\na'+n+' = *'+an+'*\nSoma dos '+n+' termos = *'+soma+'*');
 } };
