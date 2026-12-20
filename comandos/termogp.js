// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'termogp',
  aliases: [],
  description: 'Significado de um termo: $termogp <termo>',
  run: (sock, msg, args) => frente6.termogp(sock, msg, args),
};
