// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuRpg');
module.exports = { name:'menurpg', aliases:['rpg'], description:'Menu RPG',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
