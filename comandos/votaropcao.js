// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'votaropcao',
  aliases: [],
  description: 'Vota na votação aberta: $votaropcao <número>',
  run: (sock, msg, args) => frente6.votaropcao(sock, msg, args),
};
