// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'varfut',
  aliases: [],
  description: 'Quando o VAR pode entrar no jogo',
  run: (sock, msg, args) => frente6.varfut(sock, msg, args),
};
