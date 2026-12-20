// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'craquesbrasilfut',
  aliases: [],
  description: 'Maiores craques brasileiros da base do bot',
  run: (sock, msg, args) => frente6.craquesbrasilfut(sock, msg, args),
};
