// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'metagp',
  aliases: [],
  description: 'Progresso da meta do grupo',
  run: (sock, msg, args) => frente6.metagp(sock, msg, args),
};
