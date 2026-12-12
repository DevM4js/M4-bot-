// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name:'github', aliases:['git','meugit','meu-git','repo'], description:'Mostra o GitHub do dono',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, `🐙 *Meu GitHub*\n\n👉 https://github.com/DevM4js\n\nRepositorio deste bot:\n👉 https://github.com/DevM4js/M4-bot-\n\nSegue la! ⭐`); } };
