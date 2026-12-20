// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'temposverbaisingles',aliases:[],description:'Tempos verbais do inglês resumidos com exemplo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *TEMPOS VERBAIS (EN)*\n\n*Present simple* (rotina): I play every day.\n*Present continuous* (agora): I am playing now.\n*Past simple* (acabou): I played yesterday.\n*Past continuous* (estava): I was playing at 8pm.\n*Present perfect* (ligado ao agora): I have played before.\n*Future (will)* (decisão/previsão): I will play tomorrow.\n*Going to* (plano): I am going to play on Sunday.\n*Conditional* (se...): If I had time, I would play.');
 } };
