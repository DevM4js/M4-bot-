// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'vitaminas',aliases:[],description:'Vitaminas: função e onde encontrar',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🍊 *VITAMINAS*\n\n*A*: visão e pele — cenoura, fígado, gema.\n*B* (complexo): energia e nervos — carnes, ovos, grãos.\n*C*: imunidade e colágeno — laranja, acerola, pimentão.\n*D*: ossos (absorve cálcio) — sol na pele, peixes gordurosos.\n*E*: antioxidante — óleos vegetais, castanhas.\n*K*: coagulação do sangue — folhas verdes escuras.\n_A, D, E e K são lipossolúveis (dissolvem em gordura); B e C, hidrossolúveis._');
 } };
