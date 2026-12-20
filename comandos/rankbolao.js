// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'rankbolao',
  aliases: [],
  description: 'Rank geral de pontos do bolão do grupo',
  run: (sock, msg, args) => frente6.rankbolao(sock, msg, args),
};
