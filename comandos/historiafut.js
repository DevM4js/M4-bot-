// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'historiafut',
  aliases: [],
  description: 'Linha do tempo da história do futebol',
  run: (sock, msg, args) => frente6.historiafut(sock, msg, args),
};
