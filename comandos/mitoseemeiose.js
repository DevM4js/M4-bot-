// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'mitoseemeiose',aliases:[],description:'Diferença entre mitose e meiose',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🧬 *MITOSE × MEIOSE*\n\n*Mitose*: 1 célula → 2 células iguais (mesmo nº de cromossomos). Serve pra crescer e reparar o corpo.\n*Meiose*: 1 célula → 4 células com metade dos cromossomos. Forma os gametas (espermatozoide e óvulo).\n_Na fecundação, 23 + 23 = 46 cromossomos: o número da espécie humana se mantém._');
 } };
