// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const m = require('../menus/menuPremium');
const { isPremium } = require('../utils/premium');
module.exports = { name:'premium', aliases:['prem'], description:'Menu Premium',
 async run(sock,msg){ await responder(sock, msg.key.remoteJid, msg, m.texto(msg,sock)); } };
