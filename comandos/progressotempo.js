// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'progressotempo',
  aliases: [],
  description: 'Progresso do dia, do mês e do ano em barras',
  run: (sock, msg, args) => frente6.progressotempo(sock, msg, args),
};
