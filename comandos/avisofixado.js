// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'avisofixado',
  aliases: [],
  description: 'Mostra o aviso fixado do grupo',
  run: (sock, msg, args) => frente6.avisofixado(sock, msg, args),
};
