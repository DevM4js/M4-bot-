// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'cor',aliases:['color'],description:'Cor aleatoria',
 async run(sock,msg){ const c='#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0'); await responder(sock,msg.key.remoteJid,msg,`🎨 Sua cor de hoje: *${c}*`); } };
