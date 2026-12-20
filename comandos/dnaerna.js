// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'dnaerna',aliases:[],description:'DNA × RNA: diferenças',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🧬 *DNA × RNA*\n\n*DNA*: fita dupla, açúcar desoxirribose, bases A-T-C-G. Guarda a informação genética no núcleo.\n*RNA*: fita simples, açúcar ribose, bases A-U-C-G (uracila no lugar da timina). Leva a receita pra fabricar proteínas.\n_Pareamento: A-T (ou A-U no RNA) e C-G._');
 } };
