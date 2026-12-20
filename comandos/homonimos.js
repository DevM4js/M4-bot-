// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'homonimos',aliases:[],description:'Mesma palavra, sentidos diferentes (homônimos)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *HOMÔNIMOS*\n\n*manga*: fruta ou parte da camisa\n*banco*: assento ou instituição financeira\n*vela*: de cera, de barco ou do motor\n*capital*: cidade-sede ou dinheiro\n*ponto*: lugar, sinal gráfico ou do ônibus\n*linha*: fio, traço ou rota\n*canto*: esquina ou ato de cantar\n_O sentido se descobre pelo contexto da frase._');
 } };
