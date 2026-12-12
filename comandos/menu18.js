// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menu18');
const { travaVip18 } = require('../utils/grupo');
module.exports = { name:'menu18', aliases:['18','nsfw'], description:'Menu +18',
 async run(sock,msg){ if (await travaVip18(sock, msg, 'menu18')) return; await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
