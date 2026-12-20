// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'cumprirdesafio',
  aliases: [],
  description: 'Marca que cumpriu o desafio do grupo',
  run: (sock, msg, args) => frente6.cumprirdesafio(sock, msg, args),
};
