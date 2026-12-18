// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'titular', aliases: [], description: 'Coloca jogador no time principal: $titular <nome>',
  run: (sock, msg, args) => futebol.cmdMoverPapel('principal', 'titular')(sock, msg, args) };
