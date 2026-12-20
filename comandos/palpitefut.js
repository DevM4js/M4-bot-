// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'palpitefut',
  aliases: [],
  description: 'Palpite no bolão: $palpitefut <placar> ex: 2x1',
  run: (sock, msg, args) => frente6.palpitefut(sock, msg, args),
};
