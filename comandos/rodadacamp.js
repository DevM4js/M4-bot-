// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'rodadacamp', aliases: [], description: 'ADM roda a próxima rodada do campeonato',
  run: (sock, msg, args) => futebol.cmdRodadaCamp(sock, msg, args) };
