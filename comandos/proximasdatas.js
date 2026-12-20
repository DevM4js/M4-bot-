// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'proximasdatas',
  aliases: [],
  description: 'Próximos dias com dia da semana: $proximasdatas [n]',
  run: (sock, msg, args) => frente6.proximasdatas(sock, msg, args),
};
