// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const futebol = require('../utils/futebol');
module.exports = { name: 'rankfutebol', aliases: ['rankingfutebol'], description: 'Ranking dos times mais fortes do futebol',
  run: (sock, msg, args) => futebol.cmdRankFutebol(sock, msg, args) };
