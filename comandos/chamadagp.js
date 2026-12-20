// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'chamadagp',
  aliases: [],
  description: 'Status da chamada de presença aberta',
  run: (sock, msg, args) => frente6.chamadagp(sock, msg, args),
};
