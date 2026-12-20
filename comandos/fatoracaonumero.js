// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'fatoracaonumero',aliases:[],description:'Fatoração em números primos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$fatoracaonumero 360');
let n=parseInt(t); const original=n;
if(!Number.isInteger(n)||n<2||n>1000000000) return responder(sock,jid,msg,'📌 Ex.: $fatoracaonumero 360');
const fatores=[];
for(let p=2;p*p<=n;p++){ while(n%p===0){ fatores.push(p); n/=p; } }
if(n>1)fatores.push(n);
const agrupado=[...new Set(fatores)].map(p=>{const q=fatores.filter(x=>x===p).length;return q>1?p+'^'+q:String(p);}).join(' × ');
return responder(sock,jid,msg,'🧮 *'+original+'* = '+fatores.join(' × ')+'\n= *'+agrupado+'*');
 } };
