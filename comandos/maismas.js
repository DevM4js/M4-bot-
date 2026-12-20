// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'maismas',aliases:[],description:'Mais, mas ou más?',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *MAIS × MAS × MÁS*\n\n*mais* = quantidade/oposto de menos: Quero mais café.\n*mas* = porém: Quero ir, mas estou cansado.\n*más* = plural de má (ruim): más notícias, más intenções.\n_Macete: dá pra trocar por "porém"? Então é *mas*. Tem ideia de soma? *mais*._');
 } };
