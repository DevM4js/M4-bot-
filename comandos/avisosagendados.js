// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'avisosagendados',
  aliases: [],
  description: 'Lista os avisos agendados do grupo (só ADM)',
  run: (sock, msg, args) => frente6.avisosagendados(sock, msg, args),
};
