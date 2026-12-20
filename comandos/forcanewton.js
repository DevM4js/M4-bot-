// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'forcanewton',aliases:[],description:'Força pela 2ª lei de Newton (F = m·a)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$forcanewton 10 3');
const [m,a]=args.map(x=>Number(String(x).replace(',','.')));
if(!(m>0)||!isFinite(a)) return responder(sock,jid,msg,'📌 Use: $forcanewton <massa kg> <aceleração m/s²>\nEx.: $forcanewton 10 3');
return responder(sock,jid,msg,'💪 *FORÇA (F = m·a)*\n\nF = '+m+' kg × '+a+' m/s² = *'+(m*a).toFixed(1).replace('.',',')+' N*');
 } };
