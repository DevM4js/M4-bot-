// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'eventosgp',
  aliases: [],
  description: 'Eventos marcados do grupo',
  run: (sock, msg, args) => frente6.eventosgp(sock, msg, args),
};
