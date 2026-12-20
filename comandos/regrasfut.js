// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'regrasfut',
  aliases: [],
  description: 'Menu de regras do futebol explicadas',
  run: (sock, msg, args) => frente6.regrasfut(sock, msg, args),
};
