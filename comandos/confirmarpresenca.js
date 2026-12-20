// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'confirmarpresenca',
  aliases: [],
  description: 'Responde a chamada: $confirmarpresenca sim/nao/talvez',
  run: (sock, msg, args) => frente6.confirmarpresenca(sock, msg, args),
};
