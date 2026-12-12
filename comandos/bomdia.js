// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'bomdia',aliases:['goodmorning'],description:'Bom dia',
 async run(sock,msg){ await responder(sock,msg.key.remoteJid,msg,`☀️ Bom dia, ${msg.pushName||'amigo(a)'}! Que seu dia seja incrivel! 🌻`); } };
