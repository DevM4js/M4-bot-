// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'capitaofut',
  aliases: [],
  description: 'Capitão do seu time: $capitaofut [nome do jogador]',
  run: (sock, msg, args) => frente6.capitaofut(sock, msg, args),
};
