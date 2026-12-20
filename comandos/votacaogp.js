// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'votacaogp',
  aliases: [],
  description: 'Votação aberta do grupo e como votar',
  run: (sock, msg, args) => frente6.votacaogp(sock, msg, args),
};
