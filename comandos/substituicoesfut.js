// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'substituicoesfut',
  aliases: [],
  description: 'Regras das substituições no futebol',
  run: (sock, msg, args) => frente6.substituicoesfut(sock, msg, args),
};
