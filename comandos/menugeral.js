// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuGeral');
module.exports = { name:'menugeral', aliases:[], description:'Menu geral',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
