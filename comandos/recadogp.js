// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'recadogp',
  aliases: [],
  description: 'Deixa recado no mural: $recadogp <recado>',
  run: (sock, msg, args) => frente6.recadogp(sock, msg, args),
};
