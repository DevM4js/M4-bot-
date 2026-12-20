// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'simplificarfracao',aliases:[],description:'Simplifica uma fração (12/18 = 2/3)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$simplificarfracao 12/18');
const m=t.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
if(!m||+m[2]===0) return responder(sock,jid,msg,'📌 Ex.: $simplificarfracao 12/18');
let a=+m[1],b=+m[2]; if(b<0){a=-a;b=-b;}
const mdc=(x,y)=>y?mdc(y,x%y):Math.abs(x); const d=mdc(a,b)||1;
const sa=a/d,sb=b/d;
return responder(sock,jid,msg,'🧮 *'+a+'/'+b+'* = *'+sa+(sb===1?'':'/'+sb)+'*'+(d>1?' (dividi por '+d+')':' (já estava simplificada)')+'\n= '+(a/b).toFixed(4).replace('.',',')+' em decimal');
 } };
