// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuDownload');
module.exports = { name:'download', aliases:['dl','menudown'], description:'Menu de download',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
