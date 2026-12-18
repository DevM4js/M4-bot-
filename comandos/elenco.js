// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'elenco', aliases: ['meuelenco'], description: 'Elenco separado: principal, reservas e não relacionados',
  run: (sock, msg, args) => futebol.cmdElenco(sock, msg, args) };
