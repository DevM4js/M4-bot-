// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'criarevento',
  aliases: [],
  description: 'Cria evento do grupo: $criarevento nome | quando | local (só ADM)',
  run: (sock, msg, args) => frente6.criarevento(sock, msg, args),
};
