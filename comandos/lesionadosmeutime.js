// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'lesionadosmeutime',
  aliases: [],
  description: 'Lesionados do seu time e data de volta',
  run: (sock, msg, args) => frente6.lesionadosmeutime(sock, msg, args),
};
