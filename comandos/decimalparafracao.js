// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'decimalparafracao',aliases:[],description:'Decimal vira fração (0,75 = 3/4)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$decimalparafracao 0,75');
const v=Number(t.replace(',','.'));
if(!isFinite(v)||Math.abs(v)>1000000||!/^-?\d+([.,]\d+)?$/.test(t)) return responder(sock,jid,msg,'📌 Ex.: $decimalparafracao 0,75');
const casas=(t.split(/[.,]/)[1]||'').length;
let num=Math.round(v*Math.pow(10,casas)), den=Math.pow(10,casas);
const mdc=(x,y)=>y?mdc(y,x%y):Math.abs(x); const d=mdc(num,den)||1; num/=d; den/=d;
return responder(sock,jid,msg,'🧮 *'+t+'* = *'+num+(den===1?'':'/'+den)+'*');
 } };
