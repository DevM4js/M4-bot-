// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'topfigurinhasgp',
  aliases: [],
  description: 'Top 10 de quem mais manda figurinha no grupo',
  run: (sock, msg, args) => frente6.topfigurinhasgp(sock, msg, args),
};
