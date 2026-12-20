// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'rankdesafio',
  aliases: [],
  description: 'Rank de quem mais cumpriu desafios',
  run: (sock, msg, args) => frente6.rankdesafio(sock, msg, args),
};
