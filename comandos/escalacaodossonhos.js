// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'escalacaodossonhos',
  aliases: [],
  description: 'Melhor escalação 4-3-3 da base: $escalacaodossonhos [país]',
  run: (sock, msg, args) => frente6.escalacaodossonhos(sock, msg, args),
};
