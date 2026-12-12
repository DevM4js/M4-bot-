// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuFerramentas');
module.exports = { name:'ferramentas', aliases:['tools','utilidades'], description:'Menu de ferramentas',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
