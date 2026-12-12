// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'loja',aliases:[],description:'RPG',
 async run(sock,msg,args){ await responder(sock,msg.key.remoteJid,msg,'🛒 *Loja*\n1. espada - 50 moedas\n2. escudo - 40 moedas\n3. pocao - 20 moedas\n4. armadura - 80 moedas\nUse: $comprar espada'); } };
