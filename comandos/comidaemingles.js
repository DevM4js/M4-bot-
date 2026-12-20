// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'comidaemingles',aliases:[],description:'Vocabulário de comida em inglês',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *COMIDA EM INGLÊS*\n\n• arroz = rice\n• feijão = beans\n• carne = meat\n• frango = chicken\n• peixe = fish\n• pão = bread\n• queijo = cheese\n• leite = milk\n• ovo = egg\n• maçã = apple\n• banana = banana\n• laranja = orange\n• bolo = cake\n• sorvete = ice cream\n• café = coffee\n• água = water');
 } };
