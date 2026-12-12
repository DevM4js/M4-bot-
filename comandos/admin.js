// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuAdmin');
module.exports = { name:'admin', aliases:['menuadm','adm'], description:'Menu de ADM do grupo',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto()); } };
