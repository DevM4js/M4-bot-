// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'diasdomes',
  aliases: [],
  description: 'Quantos dias tem o mês: $diasdomes [mês] [ano]',
  run: (sock, msg, args) => frente6.diasdomes(sock, msg, args),
};
