// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'vozesverbais',aliases:[],description:'Voz ativa, passiva e reflexiva',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *VOZES VERBAIS*\n\n*Ativa*: sujeito faz a ação. O gato comeu o peixe.\n*Passiva*: sujeito sofre a ação. O peixe foi comido pelo gato. / Vende-se casa (passiva sintética).\n*Reflexiva*: sujeito faz e sofre. Ele se machucou. Ela se olhou no espelho.\n_Na redação, voz ativa costuma deixar o texto mais direto._');
 } };
