// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const frente6 = require('../utils/frente6');

module.exports = {
  name: 'ticketgp',
  aliases: [],
  description: 'Abre ticket de suporte: $ticketgp <problema>',
  run: (sock, msg, args) => frente6.ticketgp(sock, msg, args),
};
