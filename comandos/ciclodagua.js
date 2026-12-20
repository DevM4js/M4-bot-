// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'ciclodagua',aliases:[],description:'O ciclo da água explicado',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'💧 *CICLO DA ÁGUA*\n\n1. *Evaporação*: sol esquenta rios, mares e plantas (transpiração) → vapor sobe.\n2. *Condensação*: vapor esfria e vira nuvem.\n3. *Precipitação*: chuva, neve ou granizo.\n4. *Infiltração/escoamento*: água entra no solo (lençol freático) ou corre pros rios e mar.\n_A água que você bebe já foi chuva, rio e nuvem milhões de vezes._');
 } };
