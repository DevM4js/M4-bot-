// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'menutime', aliases: [], description: 'Ver seu time: foto, elenco e força',
  run: (sock, msg, args) => futebol.cmdMeuTime(sock, msg, args) };
