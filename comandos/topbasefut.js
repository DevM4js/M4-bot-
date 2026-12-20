// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'topbasefut',
  aliases: [],
  description: 'Top 10 da base de jogadores: $topbasefut [posição/raridade/país]',
  run: (sock, msg, args) => frente6.topbasefut(sock, msg, args),
};
