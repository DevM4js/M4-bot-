// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'prorrogacaofut',
  aliases: [],
  description: 'Prorrogação e disputa de pênaltis explicadas',
  run: (sock, msg, args) => frente6.prorrogacaofut(sock, msg, args),
};
