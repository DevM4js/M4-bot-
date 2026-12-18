// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'menufutebol', aliases: ['menufut','futebolmenu'], description: 'Menu só de futebol com seu GOLD',
  run: (sock, msg, args) => futebol.cmdMenuFutebol(sock, msg, args) };
