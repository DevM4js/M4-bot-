// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuDono');
module.exports = { name:'menudono', aliases:['owner'], description:'Menu do dono',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
