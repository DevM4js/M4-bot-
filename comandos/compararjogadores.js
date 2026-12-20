// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'compararjogadores',
  aliases: [],
  description: 'Compara dois jogadores da base: $compararjogadores nome1 | nome2',
  run: (sock, msg, args) => frente6.compararjogadores(sock, msg, args),
};
