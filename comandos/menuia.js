// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuIa');
module.exports = { name:'menuia', aliases:[], description:'Menu de IA e voz',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
