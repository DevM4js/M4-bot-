// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'silabatonica',aliases:[],description:'Oxítona, paroxítona e proparoxítona',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *SÍLABA TÔNICA*\n\n*Oxítona*: força na última — ca-FÉ, ja-ca-RÉ, tam-BÉM\n*Paroxítona*: força na penúltima — CA-sa, FÁ-cil, LI-vro\n*Proparoxítona*: força na antepenúltima — MÉ-di-co, LÂM-pa-da (todas têm acento)\n_Achar a tônica é o primeiro passo pra acertar o acento ($acentuacao)._');
 } };
