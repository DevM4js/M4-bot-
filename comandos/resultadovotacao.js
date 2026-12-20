// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'resultadovotacao',
  aliases: [],
  description: 'Resultado parcial da votação com porcentagens',
  run: (sock, msg, args) => frente6.resultadovotacao(sock, msg, args),
};
