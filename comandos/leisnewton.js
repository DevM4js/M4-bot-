// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'leisnewton',aliases:[],description:'As 3 leis de Newton com exemplo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🍎 *LEIS DE NEWTON*\n\n*1ª Inércia*: corpo parado continua parado (e em movimento, continua) se nada empurrar. Por isso o cinto de segurança!\n*2ª F = m·a*: força = massa × aceleração. Empurrar carrinho vazio é mais fácil que cheio.\n*3ª Ação e reação*: toda ação tem reação igual e contrária. O foguete empurra gás pra baixo e sobe.');
 } };
