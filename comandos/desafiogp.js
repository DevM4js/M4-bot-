// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'desafiogp',
  aliases: [],
  description: 'Desafio atual do grupo e quem já cumpriu',
  run: (sock, msg, args) => frente6.desafiogp(sock, msg, args),
};
