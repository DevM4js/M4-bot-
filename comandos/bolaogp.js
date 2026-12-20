// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'bolaogp',
  aliases: [],
  description: 'Status do bolão do grupo',
  run: (sock, msg, args) => frente6.bolaogp(sock, msg, args),
};
