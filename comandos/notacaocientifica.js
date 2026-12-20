// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'notacaocientifica',aliases:[],description:'Número em notação científica',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$notacaocientifica 4500000');
const v=Number(t.replace(/\./g,'').replace(',','.'));
if(!isFinite(v)||v===0) return responder(sock,jid,msg,'📌 Ex.: $notacaocientifica 4500000');
const exp=Math.floor(Math.log10(Math.abs(v)));
const mantissa=v/Math.pow(10,exp);
return responder(sock,jid,msg,'🔬 *'+v.toLocaleString('pt-BR')+'* = *'+mantissa.toFixed(2).replace('.',',')+' × 10^'+exp+'*');
 } };
