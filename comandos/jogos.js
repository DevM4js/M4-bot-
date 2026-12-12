// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuJogos');
module.exports = { name:'jogos', aliases:['games','menuplay'], description:'Menu de jogos',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
