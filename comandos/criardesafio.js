// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'criardesafio',
  aliases: [],
  description: 'Lança desafio pro grupo: $criardesafio <desafio> (só ADM)',
  run: (sock, msg, args) => frente6.criardesafio(sock, msg, args),
};
