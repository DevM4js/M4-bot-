// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'meutime', aliases: ['time','vertime'], description: 'Foto e elenco do seu time',
  run: (sock, msg, args) => futebol.cmdMeuTime(sock, msg, args) };
