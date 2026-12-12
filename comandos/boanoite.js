// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'boanoite',aliases:['goodnight'],description:'Boa noite',
 async run(sock,msg){ await responder(sock,msg.key.remoteJid,msg,`🌙 Boa noite, ${msg.pushName||'amigo(a)'}! Descanse bem! 😴`); } };
