// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'sairfila',
  aliases: [],
  description: 'Sai da fila de espera',
  run: (sock, msg, args) => frente6.sairfila(sock, msg, args),
};
