// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'curiosidadesfut',
  aliases: [],
  description: 'Curiosidade aleatória do futebol',
  run: (sock, msg, args) => frente6.curiosidadesfut(sock, msg, args),
};
