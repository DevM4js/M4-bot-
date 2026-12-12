// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'inverter',aliases:['reverse'],description:'Inverte um texto',
 async run(sock,msg,args){ const t=args.join(' '); if(!t){ await responder(sock,msg.key.remoteJid,msg,'Use: $inverter ola mundo'); return; } await responder(sock,msg.key.remoteJid,msg,`🔁 ${t.split('').reverse().join('')}`); } };
