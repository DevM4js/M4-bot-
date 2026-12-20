// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'resumogp',
  aliases: [],
  description: 'Resumo do grupo: membros, ADMs, meta, votação e mais',
  run: (sock, msg, args) => frente6.resumogp(sock, msg, args),
};
