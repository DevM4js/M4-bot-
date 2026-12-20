// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'ondeaonde',aliases:[],description:'Onde ou aonde?',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *ONDE × AONDE*\n\n*onde* = lugar fixo (estar): Onde você mora? A casa onde nasci.\n*aonde* = movimento (ir/chegar): Aonde você vai? Não sei aonde ele foi.\n_Macete: verbo de movimento (ir, chegar, voltar) pede *aonde*; verbo parado (estar, morar, ficar) pede *onde*._');
 } };
